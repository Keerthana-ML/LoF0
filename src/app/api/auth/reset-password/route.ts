import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  getClientIp,
  invalidateAllStudentSessions,
  verifyCsrfOrigin,
} from "@/lib/auth";
import { hashPassword } from "@/lib/crypto";
import { verifyAndConsumeOtp } from "@/lib/otp";
import { checkRateLimit } from "@/lib/rateLimit";
import { logActivity } from "@/lib/activityLog";
import { resetPasswordSchema } from "@/lib/validation/auth";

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

  const parsed = resetPasswordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Please check your reset details." },
      { status: 400 }
    );
  }

  const { email, code, newPassword } = parsed.data;
  const ip = getClientIp(request);

  const limit = checkRateLimit(`reset:${ip}:${email}`, 10, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many reset attempts. Try again in ${limit.retryAfterSeconds}s.` },
      { status: 429 }
    );
  }

  const student = await prisma.student.findUnique({
    where: { email },
    select: { id: true, email: true, status: true, emailVerifiedAt: true },
  });

  if (!student || student.status !== "ACTIVE") {
    return NextResponse.json(
      { error: "Invalid or expired reset code." },
      { status: 400 }
    );
  }

  const result = await verifyAndConsumeOtp({
    email,
    purpose: "PASSWORD_RESET",
    code,
  });

  if (!result.ok) {
    if (result.reason === "EXPIRED") {
      return NextResponse.json(
        { error: "This reset code has expired. Please request a new one." },
        { status: 400 }
      );
    }
    if (result.reason === "EXHAUSTED") {
      return NextResponse.json(
        { error: "Too many wrong attempts. Please request a new reset code." },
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
      { error: "Invalid or expired reset code." },
      { status: 400 }
    );
  }

  const passwordHash = await hashPassword(newPassword);

  await prisma.student.update({
    where: { id: student.id },
    data: {
      passwordHash,
      emailVerifiedAt: student.emailVerifiedAt ?? new Date(),
    },
  });

  await invalidateAllStudentSessions(student.id);

  await logActivity({
    studentId: student.id,
    action: "PASSWORD_RESET_COMPLETED",
    email: student.email,
    ipAddress: ip,
  });

  return NextResponse.json({
    ok: true,
    message: "Password updated. Please log in with your new password.",
    redirectTo: "/login",
  });
}
