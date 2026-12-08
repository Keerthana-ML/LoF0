"use client";

import { HOW_IT_WORKS_STEPS } from "@/lib/constants";
import { ClayCard } from "@/components/ui/ClayCard";
import { FadeInUp } from "@/components/ui/MotionPrimitives";
import { StepClayIcon, type StepIconKind } from "@/components/illustrations/StepIcons";

export function HowItWorksSection() {
  return (
    <section id="how-it-works" aria-labelledby="how-it-works-heading" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto">
          <span className="inline-block rounded-full bg-primary-soft px-4 py-1 text-xs font-semibold uppercase tracking-wider text-primary-dark clay-pill">
            5 Quick Steps
          </span>
          <h2
            id="how-it-works-heading"
            className="mt-3 font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-ink"
          >
            How It Works
          </h2>
        </div>

        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <li key={step.id} className="flex">
              <FadeInUp delay={index * 0.05} className="w-full flex">
                <ClayCard className="p-5 flex flex-col items-start w-full transition-transform duration-200 hover:-translate-y-1">
                  <div className="flex w-full items-center justify-between gap-3">
                    <StepClayIcon kind={step.id as StepIconKind} />
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${step.accentClass}`}
                    >
                      Step {step.stepNumber}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-base sm:text-lg font-bold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-snug text-ink-muted">{step.description}</p>
                </ClayCard>
              </FadeInUp>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
