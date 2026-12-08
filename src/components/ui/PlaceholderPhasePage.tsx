import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { ClayCard } from "@/components/ui/ClayCard";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

interface PlaceholderPhasePageProps {
  badge: string;
  title: string;
  description: string;
  alternateLabel: string;
  alternateHref: string;
  alternateActionText: string;
}

export function PlaceholderPhasePage({
  badge,
  title,
  description,
  alternateLabel,
  alternateHref,
  alternateActionText,
}: PlaceholderPhasePageProps) {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-16 sm:py-24">
        <ClayCard className="w-full max-w-lg p-7 sm:p-10 text-center">
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full bg-primary-soft px-4 py-1.5 text-xs font-semibold text-primary-dark clay-pill">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{badge}</span>
          </div>

          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-ink">{title}</h1>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">{description}</p>

          <div className="mt-7 rounded-2xl bg-surface-soft p-4 text-left text-sm text-ink-muted border border-border-soft">
            <p className="font-semibold text-ink">What&apos;s coming in the next phase:</p>
            <ul className="mt-2 space-y-1.5 list-disc list-inside">
              <li>College-email verification for current students</li>
              <li>Private lost &amp; found reporting with photo uploads</li>
              <li>Ownership verification questions &amp; handover tracking</li>
            </ul>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="clay-button-primary inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
            <Link
              href={alternateHref}
              className="clay-button-secondary inline-flex w-full sm:w-auto items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-ink transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {alternateLabel} {alternateActionText}
            </Link>
          </div>
        </ClayCard>
      </main>
      <Footer />
    </>
  );
}
