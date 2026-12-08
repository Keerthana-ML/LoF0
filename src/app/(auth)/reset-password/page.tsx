import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthCardShell } from "@/components/auth/AuthCardShell";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Reset Password — Campus Lost & Found",
  description: "Choose a new password using your 6-digit reset code.",
};

export default function ResetPasswordPage() {
  return (
    <AuthCardShell
      badge="New Password"
      title="Reset Password"
      subtitle="Enter your 6-digit code and choose a new password."
    >
      <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-surface-soft" />}>
        <ResetPasswordForm />
      </Suspense>
    </AuthCardShell>
  );
}
