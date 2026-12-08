import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentStudent } from "@/lib/auth";
import { AuthCardShell } from "@/components/auth/AuthCardShell";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Student Login — Campus Lost & Found",
  description: "Sign in to your verified Campus Lost & Found student account.",
};

async function LoginContent() {
  const student = await getCurrentStudent();
  if (student) {
    redirect("/dashboard");
  }
  return <LoginForm />;
}

export default function LoginPage() {
  return (
    <AuthCardShell
      badge="Student Login"
      title="Welcome Back"
      subtitle="Sign in with your verified college email."
    >
      <Suspense fallback={<div className="h-56 animate-pulse rounded-2xl bg-surface-soft" />}>
        <LoginContent />
      </Suspense>
    </AuthCardShell>
  );
}
