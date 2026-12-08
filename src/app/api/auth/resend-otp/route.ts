import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getActiveCollege, getClientIp, verifyCsrfOrigin } from "@/lib/auth";
import { getResendCooldownRemainingSeconds, issueOtpCode } from "@/lib/otp";
import { checkRateLimit } from "@/lib/rateLimit";
import { resendOtpSchema } from "@/lib/validation/auth";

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

  const parsed = resendOtpSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Please enter a valid college email." },
      { status: 400 }
    );
  }

  const { email, purpose } = parsed.data;
  const ip = getClientIp(request);

  const limit = checkRateLimit(`resend:${ip}:${email}`, 8, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many requests. Try again in ${limit.retryAfterSeconds}s.` },
      { status: 429 }
    );
  }

  const cooldownRemaining = await getResendCooldownRemainingSeconds(email, purpose);
  if (cooldownRemaining > 0) {
    return NextResponse.json(
      {
        error: `Please wait ${cooldownRemaining}s before requesting another code.`,
        retryAfterSeconds: cooldownRemaining,
      },
      { status: 429 }
    );
  }

  const student = await prisma.student.findUnique({
    where: { email },
    select: { id: true, email: true, status: true, emailVerifiedAt: true },
  });

  if (!student || student.status !== "ACTIVE") {
    return NextResponse.json({
      ok: true,
      cooldownSeconds: 60,
      message: "If eligible, a new 6-digit code has been sent.",
    });
  }

  if (purpose === "EMAIL_VERIFICATION" && student.emailVerifiedAt) {
    return NextResponse.json(
      { error: "This account is already verified. Please log in." },
      { status: 400 }
    );
  }

  const college = await getActiveCollege();
  const { devCode } = await issueOtpCode({
    studentId: student.id,
    email: student.email,
    purpose,
    collegeName: college.name,
  });

  return NextResponse.json({
    ok: true,
    cooldownSeconds: 60,
    message: "A new 6-digit code has been sent.",
    ...(devCode ? { devCode } : {}),
  });
}
