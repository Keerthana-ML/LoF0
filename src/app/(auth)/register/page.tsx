import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getActiveCollege, getCurrentStudent } from "@/lib/auth";
import { AuthCardShell } from "@/components/auth/AuthCardShell";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Register — Campus Lost & Found",
  description: "Create your student-only Campus Lost & Found account.",
};

async function RegisterContent() {
  const student = await getCurrentStudent();
  if (student) {
    redirect("/dashboard");
  }

  const college = await getActiveCollege();
  return <RegisterForm collegeName={college.name} allowedDomain={college.allowedEmailDomain} />;
}

export default function RegisterPage() {
  return (
    <AuthCardShell
      badge="Student Sign-Up"
      title="Create Account"
      subtitle="Verify with your college email to join."
    >
      <Suspense fallback={<div className="h-72 animate-pulse rounded-2xl bg-surface-soft" />}>
        <RegisterContent />
      </Suspense>
    </AuthCardShell>
  );
}
