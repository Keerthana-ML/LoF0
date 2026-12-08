import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ClayCard } from "@/components/ui/ClayCard";

interface InfoPageShellProps {
  badge: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function InfoPageShell({ badge, title, subtitle, children }: InfoPageShellProps) {
  return (
    <>
      <Navbar />
      <main className="flex-1 px-4 py-12 sm:py-16 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-semibold text-ink-muted border border-border-soft hover:text-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <ClayCard className="mt-6 p-7 sm:p-10">
            <span className="inline-block rounded-full bg-primary-soft px-3.5 py-1 text-xs font-semibold text-primary-dark clay-pill">
              {badge}
            </span>
            <h1 className="mt-3 font-heading text-2xl sm:text-4xl font-bold text-ink">{title}</h1>
            <p className="mt-2.5 text-base text-ink-muted leading-relaxed">{subtitle}</p>

            <div className="mt-8 space-y-6 text-sm sm:text-base leading-relaxed text-ink-muted border-t border-border-soft pt-6">
              {children}
            </div>
          </ClayCard>
        </div>
      </main>
      <Footer />
    </>
  );
}
