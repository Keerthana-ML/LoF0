import type { Metadata } from "next";
import { AuthCardShell } from "@/components/auth/AuthCardShell";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Forgot Password — Campus Lost & Found",
  description: "Request a 6-digit reset code for your student account.",
};

export default function ForgotPasswordPage() {
  return (
    <AuthCardShell
      badge="Password Reset"
      title="Forgot Password?"
      subtitle="Enter your college email and we'll send a 6-digit code."
    >
      <ForgotPasswordForm />
    </AuthCardShell>
  );
}
