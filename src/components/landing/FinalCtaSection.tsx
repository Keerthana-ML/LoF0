"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ClayCard } from "@/components/ui/ClayCard";
import { FadeInUp } from "@/components/ui/MotionPrimitives";

export function FinalCtaSection() {
  return (
    <section id="get-started" aria-labelledby="final-cta-heading" className="py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <FadeInUp>
          <ClayCard className="relative overflow-hidden p-8 sm:p-11 text-center bg-gradient-to-br from-primary-soft/65 via-surface to-secondary-soft/65">
            <h2
              id="final-cta-heading"
              className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-ink"
            >
              Ready to Join?
            </h2>
            <p className="mt-2.5 mx-auto max-w-md text-sm sm:text-base text-ink-muted">
              Help keep belongings moving back to their rightful owners across campus.
            </p>

            <div className="mt-6 flex justify-center">
              <Link
                href="/register"
                className="clay-button-primary inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-8 py-3.5 text-base font-semibold text-white transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Register</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </ClayCard>
        </FadeInUp>
      </div>
    </section>
  );
}
