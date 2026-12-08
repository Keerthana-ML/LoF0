import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  createSessionForStudent,
  getActiveCollege,
  getClientIp,
  verifyCsrfOrigin,
} from "@/lib/auth";
import { verifyPassword } from "@/lib/crypto";
import { getResendCooldownRemainingSeconds, issueOtpCode } from "@/lib/otp";
import { checkRateLimit } from "@/lib/rateLimit";
import { logActivity } from "@/lib/activityLog";
import { loginSchema } from "@/lib/validation/auth";

// Dummy bcrypt hash (cost 12) used when user is not found to avoid timing differences
const DUMMY_HASH = "$2b$12$C6UzMDM.H6dfI/f/IKcEeO4V0uQ7v8T6bG5h2K4m9N1p3Q5r7S9tW";

export async function POST(request: NextRequest) {
  if (!verifyCsrfOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 400 });
  }

  const { email, password } = parsed.data;
  const ip = getClientIp(request);

  const ipLimit = checkRateLimit(`login:ip:${ip}`, 20, 15 * 60 * 1000);
  const emailLimit = checkRateLimit(`login:email:${ip}:${email}`, 8, 15 * 60 * 1000);
  if (!ipLimit.allowed || !emailLimit.allowed) {
    const retryAfter = Math.max(ipLimit.retryAfterSeconds, emailLimit.retryAfterSeconds);
    return NextResponse.json(
      { error: `Too many login attempts. Please try again in ${retryAfter}s.` },
      { status: 429 }
    );
  }

  const student = await prisma.student.findUnique({
    where: { email },
    select: {
      id: true,
      email: true,
      passwordHash: true,
      status: true,
      emailVerifiedAt: true,
    },
  });

  if (!student) {
    await verifyPassword(password, DUMMY_HASH);
    await logActivity({
      action: "LOGIN_FAILED",
      email,
      ipAddress: ip,
      metadata: { reason: "invalid_credentials" },
    });
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  const passwordValid = await verifyPassword(password, student.passwordHash);
  if (!passwordValid) {
    await logActivity({
      studentId: student.id,
      action: "LOGIN_FAILED",
      email: student.email,
      ipAddress: ip,
      metadata: { reason: "invalid_credentials" },
    });
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  if (student.status === "SUSPENDED") {
    await logActivity({
      studentId: student.id,
      action: "LOGIN_FAILED",
      email: student.email,
      ipAddress: ip,
      metadata: { reason: "suspended" },
    });
    return NextResponse.json(
      { error: "Your account is currently suspended. Please contact campus support." },
      { status: 403 }
    );
  }

  if (!student.emailVerifiedAt) {
    const cooldown = await getResendCooldownRemainingSeconds(
      student.email,
      "EMAIL_VERIFICATION"
    );
    let devCode: string | undefined;
    if (cooldown === 0) {
      const college = await getActiveCollege();
      const issued = await issueOtpCode({
        studentId: student.id,
        email: student.email,
        purpose: "EMAIL_VERIFICATION",
        collegeName: college.name,
      });
      devCode = issued.devCode;
    }

    return NextResponse.json(
      {
        error: "Please verify your college email before logging in.",
        code: "EMAIL_UNVERIFIED",
        email: student.email,
        cooldownSeconds: cooldown || 60,
        ...(devCode ? { devCode } : {}),
      },
      { status: 403 }
    );
  }

  await createSessionForStudent(student.id, {
    userAgent: request.headers.get("user-agent"),
    ipAddress: ip,
  });

  await logActivity({
    studentId: student.id,
    action: "LOGIN_SUCCESS",
    email: student.email,
    ipAddress: ip,
  });

  return NextResponse.json({ ok: true, redirectTo: "/dashboard" });
}
