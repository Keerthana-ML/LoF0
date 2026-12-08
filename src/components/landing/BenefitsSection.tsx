"use client";

import { Handshake, Lock, MessageSquareHeart, Sparkles, Users } from "lucide-react";
import { BENEFITS_LIST } from "@/lib/constants";
import { ClayCard } from "@/components/ui/ClayCard";
import { FadeInUp } from "@/components/ui/MotionPrimitives";

const BENEFIT_ICONS = {
  "easy-recovery": Sparkles,
  "college-only": Users,
  "privacy-friendly": MessageSquareHeart,
  "secure-verification": Lock,
  "flexible-handover": Handshake,
} as const;

const TONE_BADGES = {
  primary: "bg-primary-soft text-primary-dark",
  accent: "bg-accent-soft text-accent-dark",
  lavender: "bg-lavender-soft text-lavender",
  sunny: "bg-sunny-soft text-amber-800",
  secondary: "bg-secondary-soft text-secondary-dark",
} as const;

export function BenefitsSection() {
  return (
    <section id="benefits" aria-labelledby="benefits-heading" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto">
          <span className="inline-block rounded-full bg-sunny-soft px-4 py-1 text-xs font-semibold uppercase tracking-wider text-amber-800 clay-pill">
            Benefits
          </span>
          <h2
            id="benefits-heading"
            className="mt-3 font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-ink"
          >
            Built for Real Campus Life
          </h2>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS_LIST.map((benefit, index) => {
            const Icon = BENEFIT_ICONS[benefit.id];
            const badgeStyle = TONE_BADGES[benefit.tone];

            return (
              <FadeInUp
                key={benefit.id}
                delay={index * 0.04}
                className={`flex ${index === 4 ? "sm:col-span-2 lg:col-span-1" : ""}`}
              >
                <ClayCard className="p-5 sm:p-6 flex items-start gap-4 w-full transition-transform duration-200 hover:-translate-y-1">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${badgeStyle} clay-pill`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base sm:text-lg font-bold text-ink">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 text-sm leading-snug text-ink-muted">
                      {benefit.description}
                    </p>
                  </div>
                </ClayCard>
              </FadeInUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
