import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CheckCircle2, GraduationCap } from "lucide-react";
import { getCurrentStudent } from "@/lib/auth";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ClayCard } from "@/components/ui/ClayCard";
import { LogoutButton } from "@/components/auth/LogoutButton";

export const metadata: Metadata = {
  title: "Student Dashboard — Campus Lost & Found",
  description: "Verified student area for Campus Lost & Found.",
};

async function DashboardBody() {
  const student = await getCurrentStudent();
  if (!student) {
    redirect("/login");
  }

  const emailPrefix = student.email.split("@")[0] || "Student";
  const displayName = student.fullName || emailPrefix;

  return (
    <>
      <Navbar initialAuthenticated={true} />
      <main className="flex-1 flex items-center justify-center px-4 py-14 sm:py-20">
        <ClayCard className="w-full max-w-lg p-7 sm:p-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-primary-dark clay-pill">
            <GraduationCap className="h-7 w-7" aria-hidden="true" />
          </div>

          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3.5 py-1 text-xs font-semibold text-accent-dark clay-pill">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>Account verified</span>
          </div>

          <h1 className="mt-4 font-heading text-2xl sm:text-3xl font-bold text-ink">
            Welcome, {displayName}
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            Signed in as <span className="font-semibold text-ink">{student.email}</span> &middot;{" "}
            {student.collegeName}
          </p>

          <p className="mt-5 rounded-2xl bg-surface-soft p-4 text-xs sm:text-sm text-ink-muted border border-border-soft">
            Student item reporting, matching, and handovers arrive in the next phase.
          </p>

          <div className="mt-7 flex justify-center">
            <LogoutButton variant="primary" />
          </div>
        </ClayCard>
      </main>
      <Footer />
    </>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-canvas">
          <div className="clay-card h-72 w-full max-w-lg animate-pulse rounded-3xl" />
        </div>
      }
    >
      <DashboardBody />
    </Suspense>
  );
}
