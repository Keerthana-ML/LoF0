"use client";

import React, { type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ClayDefs, useClayPrefix } from "../ClayDefs";

interface SceneBackdropProps {
  namespace: string;
  ariaLabel: string;
  children: (prefix: string, prefersReduced: boolean) => ReactNode;
}

export function SceneBackdrop({ namespace, ariaLabel, children }: SceneBackdropProps) {
  const prefix = useClayPrefix(namespace);
  const prefersReduced = Boolean(useReducedMotion());

  return (
    <svg
      viewBox="0 0 600 360"
      className="w-full h-auto select-none"
      role="img"
      aria-label={ariaLabel}
    >
      <ClayDefs prefix={prefix} />
      {/* Rounded sky backdrop */}
      <rect x="8" y="8" width="584" height="344" rx="34" fill={`url(#${prefix}-sky)`} />

      {/* Gently drifting clay clouds */}
      <motion.g
        opacity="0.9"
        filter={`url(#${prefix}-softShadow)`}
        animate={prefersReduced ? undefined : { x: [-8, 10, -8] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle cx="98" cy="64" r="18" fill="#FFFFFF" />
        <circle cx="120" cy="58" r="22" fill="#FFFFFF" />
        <circle cx="142" cy="65" r="16" fill="#FFFFFF" />
        <rect x="86" y="66" width="68" height="14" rx="7" fill="#FFFFFF" />
      </motion.g>

      <motion.g
        opacity="0.85"
        filter={`url(#${prefix}-softShadow)`}
        animate={prefersReduced ? undefined : { x: [10, -10, 10] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle cx="448" cy="56" r="15" fill="#FFFFFF" />
        <circle cx="468" cy="51" r="19" fill="#FFFFFF" />
        <circle cx="488" cy="58" r="14" fill="#FFFFFF" />
        <rect x="438" y="58" width="60" height="12" rx="6" fill="#FFFFFF" />
      </motion.g>

      {/* Soft distant hills & lawn */}
      <path
        d="M 8 258 Q 160 228 320 250 T 592 246 L 592 318 Q 592 352 558 352 L 42 352 Q 8 352 8 318 Z"
        fill={`url(#${prefix}-grass)`}
      />

      {/* Soft campus pathway */}
      <path
        d="M 48 318 Q 280 282 552 320 L 552 352 L 48 352 Z"
        fill={`url(#${prefix}-path)`}
        opacity="0.88"
      />

      {children(prefix, prefersReduced)}
    </svg>
  );
}
