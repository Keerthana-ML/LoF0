import { z } from "zod";

export const normalizeEmail = (value: string) => value.trim().toLowerCase();

export function emailMatchesDomain(email: string, allowedDomain: string): boolean {
  const parts = normalizeEmail(email).split("@");
  if (parts.length !== 2 || !parts[0] || !parts[1]) return false;
  const domain = parts[1];
  const target = allowedDomain.trim().toLowerCase().replace(/^@/, "");
  return domain === target || domain.endsWith(`.${target}`);
}

export function getPasswordStrength(password: string): {
  score: 0 | 1 | 2 | 3 | 4;
  label: string;
} {
  if (password.length === 0) return { score: 0, label: "Enter at least 8 characters" };
  if (password.length < 8) return { score: 1, label: "Too short (minimum 8 characters)" };

  let checks = 0;
  if (password.length >= 10) checks += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) checks += 1;
  if (/\d/.test(password)) checks += 1;
  if (/[^a-zA-Z0-9]/.test(password)) checks += 1;

  if (checks <= 1) return { score: 2, label: "Fair — add numbers or symbols" };
  if (checks === 2) return { score: 3, label: "Good password" };
  return { score: 4, label: "Strong password" };
}

export const emailSchema = z
  .string()
  .trim()
  .min(3, "Please enter your college email.")
  .max(254, "Email is too long.")
  .email("Please enter a valid email address.")
  .transform(normalizeEmail);

export const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters.")
  .max(128, "Password must be at most 128 characters.");

export const otpCodeSchema = z
  .string()
  .trim()
  .regex(/^\d{6}$/, "Please enter the 6-digit verification code.");

export const registerSchema = z.object({
  fullName: z
    .string()
    .trim()
    .max(100, "Name must be at most 100 characters.")
    .optional()
    .transform((v) => (v && v.length > 0 ? v : undefined)),
  email: emailSchema,
  password: passwordSchema,
  phone: z
    .string()
    .trim()
    .max(25, "Phone number is too long.")
    .optional()
    .transform((v) => (v && v.length > 0 ? v : undefined))
    .refine(
      (v) => !v || /^[+\d\s().-]{7,25}$/.test(v),
      "Please enter a valid phone number or leave it blank."
    ),
});

export const verifyEmailSchema = z.object({
  email: emailSchema,
  code: otpCodeSchema,
});

export const resendOtpSchema = z.object({
  email: emailSchema,
  purpose: z.enum(["EMAIL_VERIFICATION", "PASSWORD_RESET"]).default("EMAIL_VERIFICATION"),
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Please enter your password.").max(128),
});

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

export const resetPasswordSchema = z.object({
  email: emailSchema,
  code: otpCodeSchema,
  newPassword: passwordSchema,
});
