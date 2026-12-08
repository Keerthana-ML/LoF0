import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getActiveCollege, getClientIp, verifyCsrfOrigin } from "@/lib/auth";
import { getResendCooldownRemainingSeconds, issueOtpCode } from "@/lib/otp";
import { checkRateLimit } from "@/lib/rateLimit";
import { logActivity } from "@/lib/activityLog";
import { forgotPasswordSchema } from "@/lib/validation/auth";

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

  const parsed = forgotPasswordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const { email } = parsed.data;
  const ip = getClientIp(request);

  const limit = checkRateLimit(`forgot:${ip}:${email}`, 8, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many requests. Try again in ${limit.retryAfterSeconds}s.` },
      { status: 429 }
    );
  }

  const student = await prisma.student.findUnique({
    where: { email },
    select: { id: true, email: true, status: true },
  });

  let devCode: string | undefined;
  let cooldownSeconds = 60;

  if (student && student.status === "ACTIVE") {
    const remaining = await getResendCooldownRemainingSeconds(
      student.email,
      "PASSWORD_RESET"
    );
    if (remaining === 0) {
      const college = await getActiveCollege();
      const issued = await issueOtpCode({
        studentId: student.id,
        email: student.email,
        purpose: "PASSWORD_RESET",
        collegeName: college.name,
      });
      devCode = issued.devCode;

      await logActivity({
        studentId: student.id,
        action: "PASSWORD_RESET_REQUESTED",
        email: student.email,
        ipAddress: ip,
      });
    } else {
      cooldownSeconds = remaining;
    }
  }

  // Always return a uniform response without revealing whether the email exists
  return NextResponse.json({
    ok: true,
    message:
      "If an active account exists for that college email, we sent a 6-digit password reset code.",
    cooldownSeconds,
    ...(devCode ? { devCode } : {}),
  });
}
