"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Info,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { HANDOVER_OPTIONS, SITE_INFO } from "@/lib/constants";
import {
  evaluateTimeline,
  FILM_DURATION_MS,
  TIMELINE_SCENES,
} from "@/lib/storyTimeline";
import { ClayCard } from "@/components/ui/ClayCard";
import { StoryFilmStage } from "@/components/illustrations/StoryFilmStage";
import type { HandoverChoiceId } from "@/components/illustrations/scenes/Scene6SafeHandover";

const MINI_ANIM_DURATION_MS = 2400;

export function StorySection() {
  const prefersReduced = Boolean(useReducedMotion());

  // Master timeline clock (ms)
  const [t, setT] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);

  // Reduced-motion static scene index
  const [staticSceneIndex, setStaticSceneIndex] = useState(0);

  // Handover chip mini-animation override
  const [handoverDemo, setHandoverDemo] = useState<{
    option: HandoverChoiceId;
    progress: number;
  } | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const hasAutoStartedRef = useRef(false);
  const userPausedRef = useRef(false);
  const isSeekingRef = useRef(false);

  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);

  const miniRafRef = useRef<number | null>(null);
  const resumeAfterMiniRef = useRef(false);

  // Effective time: static preview timestamp in reduced motion, live clock otherwise
  const effectiveT = prefersReduced
    ? TIMELINE_SCENES[staticSceneIndex]?.staticPreviewMs ?? 0
    : t;

  const filmState = useMemo(
    () => evaluateTimeline(effectiveT, handoverDemo),
    [effectiveT, handoverDemo]
  );

  // Clean up animation frames on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (miniRafRef.current !== null) cancelAnimationFrame(miniRafRef.current);
    };
  }, []);

  // Main requestAnimationFrame clock
  useEffect(() => {
    if (prefersReduced || !isPlaying || handoverDemo !== null) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastFrameRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const delta = Math.min(64, now - lastFrameRef.current);
      lastFrameRef.current = now;

      setT((prev) => {
        const next = prev + delta;
        if (next >= FILM_DURATION_MS) {
          setIsPlaying(false);
          setHasEnded(true);
          return FILM_DURATION_MS;
        }
        return next;
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastFrameRef.current = null;
    };
  }, [isPlaying, prefersReduced, handoverDemo]);

  // IntersectionObserver: autostart once at ~50% visibility, pause on leave, resume on return
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReduced || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          if (!hasAutoStartedRef.current) {
            hasAutoStartedRef.current = true;
            userPausedRef.current = false;
            setHasEnded(false);
            setIsPlaying(true);
          } else if (!userPausedRef.current) {
            setT((current) => {
              if (current < FILM_DURATION_MS) {
                setIsPlaying(true);
              }
              return current;
            });
          }
        } else {
          setIsPlaying(false);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReduced]);

  const handleTogglePlay = () => {
    if (prefersReduced) return;
    if (handoverDemo) {
      if (miniRafRef.current !== null) cancelAnimationFrame(miniRafRef.current);
      setHandoverDemo(null);
    }

    if (isPlaying) {
      userPausedRef.current = true;
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      if (t >= FILM_DURATION_MS) {
        setT(0);
        setHasEnded(false);
      }
      setIsPlaying(true);
    }
  };

  const handleReplay = () => {
    if (prefersReduced) {
      setStaticSceneIndex(0);
      return;
    }
    if (miniRafRef.current !== null) cancelAnimationFrame(miniRafRef.current);
    setHandoverDemo(null);
    userPausedRef.current = false;
    setHasEnded(false);
    setT(0);
    setIsPlaying(true);
  };

  const seekToTime = useCallback(
    (targetMs: number) => {
      if (prefersReduced) return;
      const clamped = Math.max(0, Math.min(FILM_DURATION_MS, targetMs));
      setT(clamped);
      setHasEnded(clamped >= FILM_DURATION_MS);
      if (clamped >= FILM_DURATION_MS) {
        setIsPlaying(false);
      }
    },
    [prefersReduced]
  );

  const seekFromClientX = useCallback(
    (clientX: number) => {
      const bar = progressBarRef.current;
      if (!bar) return;
      const rect = bar.getBoundingClientRect();
      if (rect.width <= 0) return;
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      seekToTime(ratio * FILM_DURATION_MS);
    },
    [seekToTime]
  );

  const handleBarPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    isSeekingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    seekFromClientX(e.clientX);
  };

  const handleBarPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isSeekingRef.current || prefersReduced) return;
    seekFromClientX(e.clientX);
  };

  const handleBarPointerUp = () => {
    isSeekingRef.current = false;
  };

  const handleBarKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      seekToTime(t + 2000);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      seekToTime(t - 2000);
    }
  };

  // Clickable Scene 6 handover chip mini-animation
  const handleHandoverChipClick = (optionId: HandoverChoiceId) => {
    if (prefersReduced) {
      setStaticSceneIndex(5);
      setHandoverDemo({ option: optionId, progress: 1 });
      return;
    }

    // Move timeline cleanly into Scene 6 frame if currently outside Scene 6
    if (t < 32000 || t >= 39500) {
      setT(34800);
      setHasEnded(false);
    }

    resumeAfterMiniRef.current = isPlaying && !userPausedRef.current;
    setIsPlaying(false);

    if (miniRafRef.current !== null) {
      cancelAnimationFrame(miniRafRef.current);
    }

    let start: number | null = null;
    const runMini = (now: number) => {
      if (start === null) start = now;
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / MINI_ANIM_DURATION_MS);
      setHandoverDemo({ option: optionId, progress });

      if (progress < 1) {
        miniRafRef.current = requestAnimationFrame(runMini);
      } else {
        miniRafRef.current = null;
        setHandoverDemo(null);
        if (resumeAfterMiniRef.current) {
          setIsPlaying(true);
        }
      }
    };

    miniRafRef.current = requestAnimationFrame(runMini);
  };

  const progressPercent = (effectiveT / FILM_DURATION_MS) * 100;
  const activeHandover = filmState.activeHandoverDemo;
  const activeHandoverNote =
    HANDOVER_OPTIONS.find((opt) => opt.id === activeHandover)?.note ??
    HANDOVER_OPTIONS[1].note;

  return (
    <section
      ref={sectionRef}
      id="story"
      aria-labelledby="story-heading"
      className="py-12 sm:py-18 bg-surface-soft/55 border-y border-border-soft/70"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto">
          <span className="inline-block rounded-full bg-secondary-soft px-4 py-1 text-xs font-semibold uppercase tracking-wider text-secondary-dark clay-pill">
            Campus Story
          </span>
          <h2
            id="story-heading"
            className="mt-3 font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-ink"
          >
            How a Lost Item Finds Its Way Back
          </h2>
        </div>

        <ClayCard className="mt-7 sm:mt-8 p-4 sm:p-6">
          {/* Top bar: current scene tag + subtle controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-primary-soft px-3.5 py-1 text-xs font-semibold text-primary-dark">
                {filmState.scene.tag}: {filmState.scene.title}
              </span>
            </div>

            {!prefersReduced && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={isPlaying ? "Pause story animation" : "Play story animation"}
                  className="clay-button-secondary inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-ink transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      <span>Play</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleReplay}
                  aria-label="Replay story from the beginning"
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    hasEnded
                      ? "clay-button-primary text-white"
                      : "clay-button-secondary text-ink"
                  }`}
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Replay</span>
                </button>
              </div>
            )}
          </div>

          {/* Continuous animated stage */}
          <div className="relative overflow-hidden rounded-3xl bg-canvas border border-border-soft/80">
            <StoryFilmStage
              state={filmState}
              isPaused={prefersReduced || (!isPlaying && handoverDemo === null)}
            />
          </div>

          {/* Accessible live caption announcement */}
          <p className="sr-only" aria-live="polite">
            {filmState.scene.tag}: {filmState.scene.caption}
          </p>

          {/* Progress bar with thin clickable scene markers (normal mode) */}
          {!prefersReduced ? (
            <div className="mt-4">
              <div
                ref={progressBarRef}
                role="slider"
                tabIndex={0}
                aria-label="Story timeline progress"
                aria-valuemin={0}
                aria-valuemax={Math.round(FILM_DURATION_MS / 1000)}
                aria-valuenow={Math.round(effectiveT / 1000)}
                onPointerDown={handleBarPointerDown}
                onPointerMove={handleBarPointerMove}
                onPointerUp={handleBarPointerUp}
                onKeyDown={handleBarKeyDown}
                className="relative h-3.5 w-full cursor-pointer rounded-full bg-surface-soft border border-border-soft/80 overflow-hidden touch-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary via-lavender to-accent"
                  style={{ width: `${progressPercent}%` }}
                />

                {/* Thin scene markers */}
                {TIMELINE_SCENES.slice(1).map((scene) => {
                  const leftPct = (scene.startMs / FILM_DURATION_MS) * 100;
                  return (
                    <span
                      key={scene.id}
                      aria-hidden="true"
                      style={{ left: `${leftPct}%` }}
                      className="pointer-events-none absolute top-0 bottom-0 w-px bg-ink/20"
                    />
                  );
                })}
              </div>
            </div>
          ) : (
            /* Reduced-motion static fallback controls (Previous / Next + scene dots) */
            <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border-soft pt-4">
              <button
                type="button"
                onClick={() => setStaticSceneIndex((i) => Math.max(0, i - 1))}
                disabled={staticSceneIndex === 0}
                className="clay-button-secondary inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-ink disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <div role="tablist" aria-label="Story scenes" className="flex items-center gap-1.5">
                {TIMELINE_SCENES.map((scene, idx) => (
                  <button
                    key={scene.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === staticSceneIndex}
                    aria-label={`Scene ${idx + 1}: ${scene.title}`}
                    onClick={() => setStaticSceneIndex(idx)}
                    className="flex h-8 w-8 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span
                      className={`block h-2.5 rounded-full transition-all ${
                        idx === staticSceneIndex ? "w-6 bg-primary" : "w-2.5 bg-border-soft"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  setStaticSceneIndex((i) => Math.min(TIMELINE_SCENES.length - 1, i + 1))
                }
                disabled={staticSceneIndex === TIMELINE_SCENES.length - 1}
                className="clay-button-primary inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-white disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Clickable Handover Option Chips (auto-demonstrated in Scene 6 & always interactive) */}
          <div className="mt-4 rounded-2xl bg-primary-soft/35 border border-border-soft/80 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2 px-1">
              <span className="text-xs font-semibold text-ink">
                Handover Options (click to preview):
              </span>
              <span className="text-xs text-ink-muted">{activeHandoverNote}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {HANDOVER_OPTIONS.map((option) => {
                const isActive =
                  (filmState.showHandoverChips || handoverDemo !== null) &&
                  activeHandover === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleHandoverChipClick(option.id)}
                    aria-pressed={isActive}
                    className={`rounded-2xl px-3.5 py-2 text-left transition-all border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isActive
                        ? "bg-surface border-primary shadow-sm ring-1 ring-primary/30"
                        : "bg-surface/75 border-border-soft hover:bg-surface"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-heading text-xs sm:text-sm font-bold text-ink">
                        {option.label}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          isActive
                            ? "bg-accent-soft text-accent-dark"
                            : "bg-surface-soft text-ink-muted"
                        }`}
                      >
                        {option.badge}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </ClayCard>

        <p className="mt-3.5 flex items-center justify-center gap-1.5 text-xs sm:text-sm text-ink-muted text-center">
          <Info className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>{SITE_INFO.storyDisclaimer}</span>
        </p>
      </div>
    </section>
  );
}
