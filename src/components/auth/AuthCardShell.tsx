import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ClayCard } from "@/components/ui/ClayCard";

interface AuthCardShellProps {
  badge: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function AuthCardShell({ badge, title, subtitle, children }: AuthCardShellProps) {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-10 sm:py-16">
        <div className="w-full max-w-md">
          <ClayCard className="p-6 sm:p-8">
            <div className="text-center">
              <span className="inline-block rounded-full bg-primary-soft px-3.5 py-1 text-xs font-semibold text-primary-dark clay-pill">
                {badge}
              </span>
              <h1 className="mt-3 font-heading text-2xl sm:text-3xl font-bold text-ink">{title}</h1>
              <p className="mt-1.5 text-sm text-ink-muted">{subtitle}</p>
            </div>

            <div className="mt-6">{children}</div>

            <div className="mt-6 border-t border-border-soft pt-4 text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-primary transition-colors rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to home</span>
              </Link>
            </div>
          </ClayCard>
        </div>
      </main>
      <Footer />
    </>
  );
}
