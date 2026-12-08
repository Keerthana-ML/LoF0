export function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET?.trim();
  if (secret && secret.length >= 16) return secret;
  if (process.env.NODE_ENV === "production") {
    throw new Error("SESSION_SECRET must be set to a strong secret in production.");
  }
  return "dev-fallback-session-secret-change-me";
}

export function getEnvCollegeDefaults() {
  return {
    name: process.env.COLLEGE_NAME?.trim() || "Campus College",
    domain: (process.env.COLLEGE_EMAIL_DOMAIN?.trim() || "student.example.edu")
      .toLowerCase()
      .replace(/^@/, ""),
  };
}

export function isDevShowOtpEnabled(): boolean {
  return process.env.NODE_ENV === "development" && process.env.DEV_SHOW_OTP === "true";
}

export function getSmtpConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  if (!host || !user || !pass) return null;

  const port = Number(process.env.SMTP_PORT || "587");
  const secure = process.env.SMTP_SECURE === "true";
  const from = process.env.SMTP_FROM?.trim() || user;

  return { host, port, secure, user, pass, from };
}
