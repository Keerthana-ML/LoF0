"use client";

import { KeyRound, MailCheck, PhoneOff, ShieldCheck } from "lucide-react";
import { TRUST_PILLARS } from "@/lib/constants";
import { ClayCard } from "@/components/ui/ClayCard";
import { FadeInUp } from "@/components/ui/MotionPrimitives";

const PILLAR_ICONS = {
  "college-email": MailCheck,
  "optional-phone": PhoneOff,
  "private-verification": KeyRound,
  "security-desk-rule": ShieldCheck,
} as const;

const TONE_CLASSES = {
  primary: "bg-primary-soft text-primary-dark",
  secondary: "bg-secondary-soft text-secondary-dark",
  lavender: "bg-lavender-soft text-lavender",
  accent: "bg-accent-soft text-accent-dark",
} as const;

export function PrivacyTrustSection() {
  return (
    <section
      id="privacy-trust"
      aria-labelledby="privacy-trust-heading"
      className="py-14 sm:py-20 bg-primary-soft/35 border-y border-border-soft/70"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto">
          <span className="inline-block rounded-full bg-surface px-4 py-1 text-xs font-semibold uppercase tracking-wider text-primary-dark clay-pill">
            Privacy &amp; Trust
          </span>
          <h2
            id="privacy-trust-heading"
            className="mt-3 font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-ink"
          >
            Safe by Design
          </h2>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {TRUST_PILLARS.map((pillar, index) => {
            const Icon = PILLAR_ICONS[pillar.id];
            const toneStyle = TONE_CLASSES[pillar.tone];

            return (
              <FadeInUp key={pillar.id} delay={index * 0.05} className="flex">
                <ClayCard className="p-5 sm:p-6 flex items-start gap-4 w-full">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${toneStyle} clay-pill`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <div>
                    <h3 className="font-heading text-base sm:text-lg font-bold text-ink">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-snug text-ink-muted">
                      {pillar.description}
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
