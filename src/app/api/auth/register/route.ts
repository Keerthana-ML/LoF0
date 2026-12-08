import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getActiveCollege, getClientIp, verifyCsrfOrigin } from "@/lib/auth";
import { hashPassword } from "@/lib/crypto";
import { issueOtpCode } from "@/lib/otp";
import { checkRateLimit } from "@/lib/rateLimit";
import { logActivity } from "@/lib/activityLog";
import { emailMatchesDomain, registerSchema } from "@/lib/validation/auth";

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

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || "Please check your details.";
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  const { fullName, email, password, phone } = parsed.data;
  const ip = getClientIp(request);

  const ipLimit = checkRateLimit(`register:ip:${ip}`, 12, 15 * 60 * 1000);
  const emailLimit = checkRateLimit(`register:email:${ip}:${email}`, 5, 15 * 60 * 1000);
  if (!ipLimit.allowed || !emailLimit.allowed) {
    const retryAfter = Math.max(ipLimit.retryAfterSeconds, emailLimit.retryAfterSeconds);
    return NextResponse.json(
      { error: `Too many registration attempts. Please try again in ${retryAfter}s.` },
      { status: 429 }
    );
  }

  const college = await getActiveCollege();
  if (!emailMatchesDomain(email, college.allowedEmailDomain)) {
    return NextResponse.json(
      {
        error: `Please use your college email ending in @${college.allowedEmailDomain}.`,
      },
      { status: 400 }
    );
  }

  const existing = await prisma.student.findUnique({
    where: { email },
    select: { id: true },
  });

  if (existing) {
    return NextResponse.json(
      {
        error:
          "An account with this college email already exists. Please log in or reset your password.",
      },
      { status: 409 }
    );
  }

  const passwordHash = await hashPassword(password);

  const student = await prisma.student.create({
    data: {
      collegeId: college.id,
      fullName: fullName ?? null,
      email,
      passwordHash,
      phone: phone ?? null,
      status: "ACTIVE",
      role: "STUDENT",
    },
    select: {
      id: true,
      email: true,
    },
  });

  const { devCode } = await issueOtpCode({
    studentId: student.id,
    email: student.email,
    purpose: "EMAIL_VERIFICATION",
    collegeName: college.name,
  });

  await logActivity({
    studentId: student.id,
    action: "REGISTRATION",
    email: student.email,
    ipAddress: ip,
  });

  return NextResponse.json(
    {
      ok: true,
      email: student.email,
      cooldownSeconds: 60,
      ...(devCode ? { devCode } : {}),
    },
    { status: 201 }
  );
}
