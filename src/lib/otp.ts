import type { OtpPurpose } from "@prisma/client";
import { prisma } from "./prisma";
import { generateOtpCode, hashOtpCode, verifyOtpHash } from "./crypto";
import { isDevShowOtpEnabled } from "./env";
import { sendOtpEmail } from "./mailer";

export const OTP_EXPIRY_MS = 10 * 60 * 1000; // 10 minutes
export const OTP_RESEND_COOLDOWN_MS = 60 * 1000; // 60 seconds
export const OTP_MAX_ATTEMPTS = 5;

export async function getResendCooldownRemainingSeconds(
  email: string,
  purpose: OtpPurpose
): Promise<number> {
  const latest = await prisma.otpCode.findFirst({
    where: {
      email: email.toLowerCase(),
      purpose,
    },
    orderBy: { createdAt: "desc" },
    select: { createdAt: true },
  });

  if (!latest) return 0;
  const elapsed = Date.now() - latest.createdAt.getTime();
  if (elapsed >= OTP_RESEND_COOLDOWN_MS) return 0;
  return Math.ceil((OTP_RESEND_COOLDOWN_MS - elapsed) / 1000);
}

export async function issueOtpCode(params: {
  studentId?: string | null;
  email: string;
  purpose: OtpPurpose;
  collegeName: string;
}): Promise<{ devCode?: string }> {
  const normalizedEmail = params.email.trim().toLowerCase();

  // Invalidate any previous active codes for this email & purpose
  await prisma.otpCode.updateMany({
    where: {
      email: normalizedEmail,
      purpose: params.purpose,
      usedAt: null,
      invalidated: false,
    },
    data: { invalidated: true },
  });

  const code = generateOtpCode();
  const codeHash = hashOtpCode(code, normalizedEmail, params.purpose);
  const expiresAt = new Date(Date.now() + OTP_EXPIRY_MS);

  await prisma.otpCode.create({
    data: {
      studentId: params.studentId ?? null,
      email: normalizedEmail,
      purpose: params.purpose,
      codeHash,
      maxAttempts: OTP_MAX_ATTEMPTS,
      expiresAt,
    },
  });

  await sendOtpEmail({
    to: normalizedEmail,
    code,
    purpose: params.purpose,
    collegeName: params.collegeName,
  });

  if (isDevShowOtpEnabled()) {
    return { devCode: code };
  }
  return {};
}

export type VerifyOtpResult =
  | { ok: true; studentId: string | null }
  | {
      ok: false;
      reason: "NOT_FOUND" | "EXPIRED" | "EXHAUSTED" | "INVALID_CODE";
      attemptsRemaining?: number;
    };

export async function verifyAndConsumeOtp(params: {
  email: string;
  purpose: OtpPurpose;
  code: string;
}): Promise<VerifyOtpResult> {
  const normalizedEmail = params.email.trim().toLowerCase();

  const record = await prisma.otpCode.findFirst({
    where: {
      email: normalizedEmail,
      purpose: params.purpose,
      usedAt: null,
      invalidated: false,
    },
    orderBy: { createdAt: "desc" },
  });

  if (!record) {
    return { ok: false, reason: "NOT_FOUND" };
  }

  if (record.expiresAt <= new Date()) {
    await prisma.otpCode.update({
      where: { id: record.id },
      data: { invalidated: true },
    });
    return { ok: false, reason: "EXPIRED" };
  }

  if (record.attempts >= record.maxAttempts) {
    await prisma.otpCode.update({
      where: { id: record.id },
      data: { invalidated: true },
    });
    return { ok: false, reason: "EXHAUSTED" };
  }

  const isMatch = verifyOtpHash(params.code, normalizedEmail, params.purpose, record.codeHash);

  if (!isMatch) {
    const nextAttempts = record.attempts + 1;
    const exhausted = nextAttempts >= record.maxAttempts;
    await prisma.otpCode.update({
      where: { id: record.id },
      data: {
        attempts: nextAttempts,
        invalidated: exhausted,
      },
    });
    if (exhausted) {
      return { ok: false, reason: "EXHAUSTED" };
    }
    return {
      ok: false,
      reason: "INVALID_CODE",
      attemptsRemaining: record.maxAttempts - nextAttempts,
    };
  }

  await prisma.otpCode.update({
    where: { id: record.id },
    data: { usedAt: new Date() },
  });

  return { ok: true, studentId: record.studentId };
}
