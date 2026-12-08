"use client";

import dynamic from "next/dynamic";

const StorySectionClient = dynamic(
  () => import("./StorySection").then((mod) => mod.StorySection),
  {
    ssr: true,
    loading: () => (
      <section
        id="story"
        aria-label="Loading campus story"
        className="py-14 sm:py-20 bg-surface-soft/55 border-y border-border-soft/70"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="clay-card rounded-3xl p-6 sm:p-8 min-h-[480px] animate-pulse" />
        </div>
      </section>
    ),
  }
);

export function LazyStorySection() {
  return <StorySectionClient />;
}
