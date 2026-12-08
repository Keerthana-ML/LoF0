"use client";

import { motion } from "framer-motion";
import { ClayStudentFinder } from "../ClayCharacters";
import { ClayHeadphones, ClayLibrary } from "../ClayObjects";
import { SceneBackdrop } from "./SceneBackdrop";

export function Scene2FinderSpots() {
  return (
    <SceneBackdrop
      namespace="scene2"
      ariaLabel="Another student notices the lost headphones near the library bench and picks them up"
    >
      {(prefix, prefersReduced) => (
        <>
          <ClayLibrary prefix={prefix} x={165} y={170} scale={0.84} />

          {/* Bench */}
          <g transform="translate(300, 262)" filter={`url(#${prefix}-softShadow)`}>
            <rect x="-46" y="-12" width="92" height="12" rx="6" fill={`url(#${prefix}-wood)`} />
            <rect x="-40" y="0" width="10" height="18" rx="5" fill={`url(#${prefix}-slate)`} />
            <rect x="30" y="0" width="10" height="18" rx="5" fill={`url(#${prefix}-slate)`} />
          </g>

          {/* Finder stepping closer with headphones */}
          <motion.g
            animate={prefersReduced ? undefined : { x: [14, -6, 14], y: [0, -3, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ClayStudentFinder
              prefix={prefix}
              x={392}
              y={232}
              scale={0.98}
              flipX={true}
              mood="noticing"
              holdingHeadphones={true}
            />
          </motion.g>

          {/* Animated SPOTTED! pill */}
          <motion.g
            animate={prefersReduced ? undefined : { y: [-3, 3, -3] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <g transform="translate(310, 178)" filter={`url(#${prefix}-softShadow)`}>
              <rect x="-48" y="-16" width="96" height="32" rx="16" fill="#FFFFFF" />
              <text
                x="0"
                y="4"
                textAnchor="middle"
                fill="#11986A"
                fontSize="11"
                fontWeight="700"
                fontFamily="sans-serif"
              >
                SPOTTED!
              </text>
            </g>
          </motion.g>

          {/* Soft glow where headphones rested */}
          <motion.circle
            cx="326"
            cy="248"
            r="22"
            fill="#FFE07D"
            animate={prefersReduced ? { opacity: 0.2 } : { opacity: [0.12, 0.34, 0.12] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <g transform="translate(326, 248) scale(0.5) rotate(-8)" opacity="0.22">
            <ClayHeadphones prefix={prefix} />
          </g>
        </>
      )}
    </SceneBackdrop>
  );
}
