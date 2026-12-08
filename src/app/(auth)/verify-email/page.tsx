import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthCardShell } from "@/components/auth/AuthCardShell";
import { VerifyEmailForm } from "@/components/auth/VerifyEmailForm";

export const metadata: Metadata = {
  title: "Verify College Email — Campus Lost & Found",
  description: "Enter your 6-digit verification code to activate your student account.",
};

export default function VerifyEmailPage() {
  return (
    <AuthCardShell
      badge="Email Verification"
      title="Check Your Inbox"
      subtitle="Enter the 6-digit code sent to your college email."
    >
      <Suspense fallback={<div className="h-56 animate-pulse rounded-2xl bg-surface-soft" />}>
        <VerifyEmailForm />
      </Suspense>
    </AuthCardShell>
  );
}
