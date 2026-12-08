"use client";

import Link from "next/link";
import { ArrowDown, ArrowRight, ShieldCheck } from "lucide-react";
import { HeroIllustration } from "@/components/illustrations/HeroIllustration";
import { FadeInUp } from "@/components/ui/MotionPrimitives";

export function HeroSection() {
  const scrollToHowItWorks = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById("how-it-works");
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary-soft/65 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 -right-24 h-72 w-72 rounded-full bg-secondary-soft/75 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6 text-center lg:text-left">
          <FadeInUp>
            <div className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-4 py-1.5 text-xs sm:text-sm font-semibold text-accent-dark clay-pill">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Student-Only College Community</span>
            </div>

            <h1
              id="hero-heading"
              className="mt-5 font-heading text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold leading-[1.15] tracking-tight text-ink"
            >
              Lost it on campus?{" "}
              <span className="text-primary">Let a classmate</span> bring it back.
            </h1>

            <p className="mt-4 max-w-lg mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed text-ink-muted">
              A friendly lost &amp; found for our college—report items fast, verify privately, and hand over safely.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <Link
                href="/register"
                className="clay-button-primary inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-white transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href="#how-it-works"
                onClick={scrollToHowItWorks}
                className="clay-button-secondary inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-ink transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>How It Works</span>
                <ArrowDown className="h-4 w-4 text-primary" aria-hidden="true" />
              </a>
            </div>
          </FadeInUp>
        </div>

        <div className="lg:col-span-6">
          <FadeInUp delay={0.08}>
            <HeroIllustration />
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}
