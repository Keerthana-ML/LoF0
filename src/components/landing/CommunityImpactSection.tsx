"use client";

import { HeartHandshake } from "lucide-react";
import { ClayCard } from "@/components/ui/ClayCard";
import { FadeInUp } from "@/components/ui/MotionPrimitives";

export function CommunityImpactSection() {
  return (
    <section
      id="community"
      aria-labelledby="community-heading"
      className="py-14 sm:py-20 bg-surface-soft/65 border-y border-border-soft/70"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <FadeInUp>
          <ClayCard className="p-7 sm:p-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-soft text-accent-dark clay-pill">
              <HeartHandshake className="h-7 w-7" aria-hidden="true" />
            </div>

            <span className="mt-4 inline-block rounded-full bg-surface-soft px-4 py-1 text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Community Impact
            </span>

            <h2
              id="community-heading"
              className="mt-2 font-heading text-2xl sm:text-3xl font-bold text-ink"
            >
              A Kinder Campus, Together
            </h2>

            <p className="mt-3 mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-ink-muted">
              Most lost items on campus are found by classmates who just need an easy way to reach the
              owner. One shared, student-only space turns small acts of care into everyday campus life.
            </p>
          </ClayCard>
        </FadeInUp>
      </div>
    </section>
  );
}
