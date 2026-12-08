import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSessionForStudent, getClientIp, verifyCsrfOrigin } from "@/lib/auth";
import { verifyAndConsumeOtp } from "@/lib/otp";
import { checkRateLimit } from "@/lib/rateLimit";
import { logActivity } from "@/lib/activityLog";
import { verifyEmailSchema } from "@/lib/validation/auth";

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

  const parsed = verifyEmailSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid verification details." },
      { status: 400 }
    );
  }

  const { email, code } = parsed.data;
  const ip = getClientIp(request);

  const limit = checkRateLimit(`verify:${ip}:${email}`, 12, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many verification attempts. Try again in ${limit.retryAfterSeconds}s.` },
      { status: 429 }
    );
  }

  const student = await prisma.student.findUnique({
    where: { email },
    select: { id: true, email: true, status: true, emailVerifiedAt: true },
  });

  if (!student || student.status !== "ACTIVE") {
    return NextResponse.json(
      { error: "Verification code is invalid or expired." },
      { status: 400 }
    );
  }

  if (student.emailVerifiedAt) {
    return NextResponse.json({
      ok: true,
      alreadyVerified: true,
      redirectTo: "/login",
    });
  }

  const result = await verifyAndConsumeOtp({
    email,
    purpose: "EMAIL_VERIFICATION",
    code,
  });

  if (!result.ok) {
    if (result.reason === "EXPIRED") {
      return NextResponse.json(
        { error: "This code has expired. Please request a new code." },
        { status: 400 }
      );
    }
    if (result.reason === "EXHAUSTED") {
      return NextResponse.json(
        { error: "Too many wrong attempts. This code was invalidated—please request a new one." },
        { status: 400 }
      );
    }
    if (result.reason === "INVALID_CODE") {
      return NextResponse.json(
        {
          error: `Incorrect code. ${result.attemptsRemaining} attempt${
            result.attemptsRemaining === 1 ? "" : "s"
          } remaining.`,
        },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Verification code is invalid or expired. Please request a new code." },
      { status: 400 }
    );
  }

  await prisma.student.update({
    where: { id: student.id },
    data: { emailVerifiedAt: new Date() },
  });

  await createSessionForStudent(student.id, {
    userAgent: request.headers.get("user-agent"),
    ipAddress: ip,
  });

  await logActivity({
    studentId: student.id,
    action: "EMAIL_VERIFIED",
    email: student.email,
    ipAddress: ip,
  });

  return NextResponse.json({ ok: true, redirectTo: "/dashboard" });
}
