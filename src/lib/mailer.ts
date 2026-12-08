import nodemailer from "nodemailer";
import { getSmtpConfig } from "./env";

interface SendOtpEmailParams {
  to: string;
  code: string;
  purpose: "EMAIL_VERIFICATION" | "PASSWORD_RESET";
  collegeName: string;
}

export async function sendOtpEmail({
  to,
  code,
  purpose,
  collegeName,
}: SendOtpEmailParams): Promise<{ deliveredVia: "smtp" | "console" }> {
  const smtp = getSmtpConfig();

  const subject =
    purpose === "EMAIL_VERIFICATION"
      ? `${collegeName} Lost & Found — Verify your college email`
      : `${collegeName} Lost & Found — Password reset code`;

  const actionText =
    purpose === "EMAIL_VERIFICATION"
      ? "verify your student account"
      : "reset your password";

  const textBody = [
    `Hello,`,
    ``,
    `Your 6-digit verification code to ${actionText} on ${collegeName} Lost & Found is:`,
    ``,
    `    ${code}`,
    ``,
    `This code expires in 10 minutes. If you did not request this, you can safely ignore this message.`,
  ].join("\n");

  if (!smtp) {
    // Dev/local fallback when SMTP is not configured
    console.log(
      `\n[DEV OTP EMAIL] To: ${to} | Purpose: ${purpose} | Code: ${code} (expires in 10 minutes)\n`
    );
    return { deliveredVia: "console" };
  }

  const transporter = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.secure,
    auth: {
      user: smtp.user,
      pass: smtp.pass,
    },
  });

  await transporter.sendMail({
    from: smtp.from,
    to,
    subject,
    text: textBody,
  });

  return { deliveredVia: "smtp" };
}
