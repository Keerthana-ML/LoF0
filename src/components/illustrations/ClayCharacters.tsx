import React from "react";
import type { ActorPose } from "@/lib/storyTimeline";
import { ClayBackpack, ClayHeadphones } from "./ClayObjects";

interface StudentProps {
  prefix: string;
  x?: number;
  y?: number;
  scale?: number;
  flipX?: boolean;
  opacity?: number;
  mood?: "walking" | "worried" | "excited" | "happy" | "noticing" | "posting";
  pose?: ActorPose;
  headTurn?: number;
  noticeBubble?: boolean;
  withBackpack?: boolean;
  withHeadphonesOnNeck?: boolean;
  holdingHeadphones?: boolean;
}

export function ClayStudentLoser({
  prefix,
  x = 0,
  y = 0,
  scale = 1,
  flipX = false,
  opacity = 1,
  mood = "walking",
  pose,
  headTurn = 0,
  withBackpack = true,
  withHeadphonesOnNeck = false,
}: StudentProps) {
  const sx = flipX ? -scale : scale;
  const activePose: ActorPose =
    pose ?? (mood === "walking" ? "walking" : mood === "worried" ? "worried" : mood === "excited" || mood === "happy" ? "celebrating" : "idle");

  const isWalking = activePose === "walking";
  const isSitting = activePose === "sitting" || activePose === "typing";
  const isCelebrating = activePose === "celebrating";
  const isThankYou = activePose === "thankyou";
  const isBending = activePose === "bending";

  const upperBodyTransform = isBending
    ? "rotate(26 0 28)"
    : isThankYou
    ? "rotate(14 0 36)"
    : undefined;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${sx}, ${scale})`}
      opacity={opacity}
      filter={`url(#${prefix}-shadow)`}
    >
      {/* Ground shadow */}
      <ellipse cx="0" cy="86" rx="30" ry="8" fill="#1E2433" opacity="0.14" />

      <g className={isCelebrating ? "film-jump" : undefined}>
        {/* Legs & Sneakers */}
        {isSitting ? (
          <g>
            <rect x="-15" y="42" width="13" height="24" rx="6.5" fill={`url(#${prefix}-slate)`} transform="rotate(-55 -9 44)" />
            <rect x="4" y="42" width="13" height="24" rx="6.5" fill={`url(#${prefix}-slate)`} transform="rotate(-55 10 44)" />
            <rect x="6" y="54" width="20" height="11" rx="5.5" fill={`url(#${prefix}-coral)`} />
            <rect x="16" y="54" width="20" height="11" rx="5.5" fill={`url(#${prefix}-coral)`} />
          </g>
        ) : (
          <g>
            <g className={isWalking ? "film-leg-a" : undefined}>
              <rect x="-15" y="42" width="13" height="36" rx="6.5" fill={`url(#${prefix}-slate)`} />
              <rect x="-21" y="72" width="22" height="12" rx="6" fill={`url(#${prefix}-coral)`} />
            </g>
            <g className={isWalking ? "film-leg-b" : undefined}>
              <rect x="4" y="42" width="13" height="36" rx="6.5" fill={`url(#${prefix}-slate)`} />
              <rect x="2" y="72" width="22" height="12" rx="6" fill={`url(#${prefix}-coral)`} />
            </g>
          </g>
        )}

        {/* Upper body */}
        <g transform={upperBodyTransform}>
          {/* Backpack behind torso */}
          {withBackpack && (
            <g transform="translate(-24, 16) scale(0.75) rotate(-8)">
              <ClayBackpack prefix={prefix} />
            </g>
          )}

          {/* Back Arm */}
          <g className={isWalking ? "film-arm-a" : undefined}>
            <rect x="-34" y="0" width="13" height="34" rx="6.5" fill={`url(#${prefix}-hoodieBlue)`} transform="rotate(14 -28 2)" />
            <circle cx="-32" cy="34" r="6.5" fill={`url(#${prefix}-skinA)`} />
          </g>

          {/* Torso (Cobalt Hoodie) */}
          <rect x="-24" y="-8" width="48" height="58" rx="22" fill={`url(#${prefix}-hoodieBlue)`} />
          <ellipse cx="-8" cy="6" rx="8" ry="14" fill="#FFFFFF" opacity="0.2" />
          <rect x="-14" y="24" width="28" height="16" rx="8" fill="#2A54C9" opacity="0.55" />

          {/* Front Arm */}
          {activePose === "typing" ? (
            <g className="film-typing-arm">
              <rect x="18" y="4" width="13" height="32" rx="6.5" fill={`url(#${prefix}-hoodieBlue)`} />
              <circle cx="24" cy="36" r="6.5" fill={`url(#${prefix}-skinA)`} />
            </g>
          ) : isCelebrating || activePose === "excited" ? (
            <g className={isCelebrating ? "film-wave-arm" : undefined}>
              <rect x="20" y="0" width="13" height="34" rx="6.5" fill={`url(#${prefix}-hoodieBlue)`} transform="rotate(-135 26 6)" />
              <circle cx="42" cy="-22" r="6.5" fill={`url(#${prefix}-skinA)`} />
            </g>
          ) : isThankYou ? (
            <g>
              <rect x="20" y="2" width="13" height="32" rx="6.5" fill={`url(#${prefix}-hoodieBlue)`} transform="rotate(-55 26 4)" />
              <circle cx="44" cy="18" r="6.5" fill={`url(#${prefix}-skinA)`} />
            </g>
          ) : (
            <g className={isWalking ? "film-arm-b" : undefined}>
              <rect x="21" y="0" width="13" height="34" rx="6.5" fill={`url(#${prefix}-hoodieBlue)`} transform="rotate(-14 28 2)" />
              <circle cx="32" cy="34" r="6.5" fill={`url(#${prefix}-skinA)`} />
            </g>
          )}

          {/* Headphones around neck if worn */}
          {withHeadphonesOnNeck && (
            <g transform="translate(0, -10) scale(0.58)">
              <ClayHeadphones prefix={prefix} />
            </g>
          )}

          {/* Head */}
          <g className={isWalking ? "film-head-bob" : undefined} transform={`translate(${headTurn * 3}, 0)`}>
            <circle cx="0" cy="-34" r="24" fill={`url(#${prefix}-skinA)`} />
            <path
              d="M -25 -34 C -26 -62, 26 -62, 25 -34 C 22 -42, 12 -46, 0 -44 C -10 -42, -19 -42, -25 -34 Z"
              fill={`url(#${prefix}-hairDark)`}
            />
            <circle cx="-18" cy="-45" r="9" fill={`url(#${prefix}-hairDark)`} />
            <ellipse cx="-8" cy="-50" rx="6" ry="3" fill="#FFFFFF" opacity="0.18" />

            {/* Cheeks */}
            <circle cx="-11" cy="-28" r="4" fill="#FF8C7A" opacity="0.45" />
            <circle cx="11" cy="-28" r="4" fill="#FF8C7A" opacity="0.45" />

            {/* Eyes */}
            <circle cx={-7 + headTurn * 2} cy="-33" r="3" fill="#1E2433" />
            <circle cx={7 + headTurn * 2} cy="-33" r="3" fill="#1E2433" />
            <circle cx={-8 + headTurn * 2} cy="-34" r="1" fill="#FFFFFF" />
            <circle cx={6 + headTurn * 2} cy="-34" r="1" fill="#FFFFFF" />

            {/* Mouth */}
            {activePose === "worried" || mood === "worried" ? (
              <path d="M -5 -22 Q 0 -26 5 -22" fill="none" stroke="#1E2433" strokeWidth="2.4" strokeLinecap="round" />
            ) : (
              <path d="M -6 -24 Q 0 -18 6 -24" fill="none" stroke="#1E2433" strokeWidth="2.5" strokeLinecap="round" />
            )}
          </g>
        </g>
      </g>
    </g>
  );
}

export function ClayStudentFinder({
  prefix,
  x = 0,
  y = 0,
  scale = 1,
  flipX = false,
  opacity = 1,
  mood = "happy",
  pose,
  headTurn = 0,
  noticeBubble = false,
  holdingHeadphones = false,
}: StudentProps) {
  const sx = flipX ? -scale : scale;
  const activePose: ActorPose =
    pose ?? (mood === "walking" ? "walking" : mood === "noticing" ? "idle" : "idle");

  const isWalking = activePose === "walking";
  const isSitting = activePose === "sitting" || activePose === "typing";
  const isBending = activePose === "bending";
  const isCelebrating = activePose === "celebrating";

  const upperBodyTransform = isBending ? "rotate(28 0 28)" : undefined;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${sx}, ${scale})`}
      opacity={opacity}
      filter={`url(#${prefix}-shadow)`}
    >
      {/* Ground shadow */}
      <ellipse cx="0" cy="86" rx="30" ry="8" fill="#1E2433" opacity="0.14" />

      <g className={isCelebrating ? "film-jump" : undefined}>
        {/* Legs & Sneakers */}
        {isSitting ? (
          <g>
            <rect x="-14" y="42" width="13" height="24" rx="6.5" fill={`url(#${prefix}-slate)`} transform="rotate(-55 -8 44)" />
            <rect x="4" y="42" width="13" height="24" rx="6.5" fill={`url(#${prefix}-slate)`} transform="rotate(-55 10 44)" />
            <rect x="6" y="54" width="20" height="11" rx="5.5" fill={`url(#${prefix}-amber)`} />
            <rect x="16" y="54" width="20" height="11" rx="5.5" fill={`url(#${prefix}-amber)`} />
          </g>
        ) : (
          <g>
            <g className={isWalking ? "film-leg-a" : undefined}>
              <rect x="-15" y="42" width="13" height="36" rx="6.5" fill={`url(#${prefix}-slate)`} />
              <rect x="-21" y="72" width="22" height="12" rx="6" fill={`url(#${prefix}-amber)`} />
            </g>
            <g className={isWalking ? "film-leg-b" : undefined}>
              <rect x="4" y="42" width="13" height="36" rx="6.5" fill={`url(#${prefix}-slate)`} />
              <rect x="2" y="72" width="22" height="12" rx="6" fill={`url(#${prefix}-amber)`} />
            </g>
          </g>
        )}

        {/* Upper body */}
        <g transform={upperBodyTransform}>
          {/* Back Arm */}
          <g className={isWalking ? "film-arm-a" : undefined}>
            <rect x="-34" y="0" width="13" height="34" rx="6.5" fill={`url(#${prefix}-sweaterMint)`} transform="rotate(14 -28 2)" />
            <circle cx="-32" cy="34" r="6.5" fill={`url(#${prefix}-skinB)`} />
          </g>

          {/* Torso (Mint Sweater) */}
          <rect x="-24" y="-8" width="48" height="58" rx="22" fill={`url(#${prefix}-sweaterMint)`} />
          <ellipse cx="-8" cy="6" rx="8" ry="14" fill="#FFFFFF" opacity="0.22" />

          {/* Front Arm */}
          {holdingHeadphones ? (
            <>
              <rect x="20" y="-4" width="13" height="34" rx="6.5" fill={`url(#${prefix}-sweaterMint)`} transform="rotate(-48 26 2)" />
              <circle cx="44" cy="14" r="6.5" fill={`url(#${prefix}-skinB)`} />
              <g transform="translate(52, 22) scale(0.55) rotate(12)">
                <ClayHeadphones prefix={prefix} />
              </g>
            </>
          ) : activePose === "typing" ? (
            <g className="film-typing-arm">
              <rect x="18" y="4" width="13" height="32" rx="6.5" fill={`url(#${prefix}-sweaterMint)`} />
              <circle cx="24" cy="36" r="6.5" fill={`url(#${prefix}-skinB)`} />
            </g>
          ) : isBending ? (
            <>
              <rect x="18" y="8" width="13" height="34" rx="6.5" fill={`url(#${prefix}-sweaterMint)`} transform="rotate(-24 24 10)" />
              <circle cx="36" cy="40" r="6.5" fill={`url(#${prefix}-skinB)`} />
            </>
          ) : isCelebrating ? (
            <g className="film-wave-arm">
              <rect x="20" y="0" width="13" height="34" rx="6.5" fill={`url(#${prefix}-sweaterMint)`} transform="rotate(-135 26 6)" />
              <circle cx="42" cy="-22" r="6.5" fill={`url(#${prefix}-skinB)`} />
            </g>
          ) : (
            <g className={isWalking ? "film-arm-b" : undefined}>
              <rect x="21" y="0" width="13" height="34" rx="6.5" fill={`url(#${prefix}-sweaterMint)`} transform="rotate(-16 28 2)" />
              <circle cx="32" cy="34" r="6.5" fill={`url(#${prefix}-skinB)`} />
            </g>
          )}

          {/* Head */}
          <g className={isWalking ? "film-head-bob" : undefined} transform={`translate(${headTurn * 3}, 0)`}>
            <circle cx="0" cy="-34" r="24" fill={`url(#${prefix}-skinB)`} />
            {/* Warm Amber Beanie */}
            <path d="M -25 -38 C -25 -64, 25 -64, 25 -38 Z" fill={`url(#${prefix}-amber)`} />
            <rect x="-27" y="-42" width="54" height="11" rx="5.5" fill="#F8C84A" />
            <circle cx="0" cy="-60" r="6" fill="#FFE07D" />

            {/* Glasses */}
            <circle cx={-8 + headTurn * 2} cy="-32" r="7" fill="#FFFFFF" fillOpacity="0.2" stroke="#1E2433" strokeWidth="2.2" />
            <circle cx={8 + headTurn * 2} cy="-32" r="7" fill="#FFFFFF" fillOpacity="0.2" stroke="#1E2433" strokeWidth="2.2" />
            <line x1={-1 + headTurn * 2} y1="-32" x2={1 + headTurn * 2} y2="-32" stroke="#1E2433" strokeWidth="2.2" />

            {/* Eyes */}
            <circle cx={-8 + headTurn * 2} cy="-32" r="2.6" fill="#1E2433" />
            <circle cx={8 + headTurn * 2} cy="-32" r="2.6" fill="#1E2433" />

            {/* Mouth */}
            {mood === "noticing" || noticeBubble ? (
              <circle cx={headTurn * 2} cy="-21" r="3.5" fill="#1E2433" />
            ) : (
              <path d="M -6 -22 Q 0 -16 6 -22" fill="none" stroke="#1E2433" strokeWidth="2.5" strokeLinecap="round" />
            )}
          </g>
        </g>
      </g>

      {/* Small "!" notice bubble (counter-flipped so text stays upright) */}
      {noticeBubble && (
        <g transform={`translate(0, -82) scale(${flipX ? -1 : 1}, 1)`} filter={`url(#${prefix}-softShadow)`}>
          <circle cx="0" cy="0" r="14" fill="#FFFFFF" />
          <text x="0" y="5" textAnchor="middle" fill="#FF7A59" fontSize="16" fontWeight="800" fontFamily="sans-serif">
            !
          </text>
        </g>
      )}
    </g>
  );
}
