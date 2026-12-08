"use client";

import { motion } from "framer-motion";
import { ClayDevice } from "../ClayObjects";
import { SceneBackdrop } from "./SceneBackdrop";

export function Scene5VerifyOwnership({ isVerified = false }: { isVerified?: boolean }) {
  return (
    <SceneBackdrop
      namespace="scene5"
      ariaLabel="The owner answers the finder's private verification question"
    >
      {(prefix, prefersReduced) => (
        <>
          <rect x="44" y="44" width="512" height="272" rx="32" fill="#FFFDF9" opacity="0.82" />

          <motion.g
            animate={prefersReduced ? undefined : { y: [-3, 3, -3] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ClayDevice prefix={prefix} x={216} y={182} scale={1.06} rotate={-2} mode="verify" />
          </motion.g>

          {/* Private question card */}
          <g transform="translate(425, 134)" filter={`url(#${prefix}-softShadow)`}>
            <rect x="-105" y="-42" width="210" height="84" rx="20" fill="#FFFFFF" />
            <rect x="-90" y="-28" width="96" height="18" rx="9" fill="#FEF6DC" />
            <text x="-42" y="-16" textAnchor="middle" fill="#9A6B06" fontSize="8.5" fontWeight="700" fontFamily="sans-serif">
              PRIVATE QUESTION
            </text>
            <text x="-90" y="8" fill="#1E2433" fontSize="10.5" fontWeight="600" fontFamily="sans-serif">
              &ldquo;What sticker is inside the case?&rdquo;
            </text>
            <text x="-90" y="25" fill="#525D73" fontSize="9.5" fontFamily="sans-serif">
              Hidden from public listings
            </text>
          </g>

          {/* Verification status card */}
          <motion.g
            animate={prefersReduced ? undefined : { y: [2, -2, 2] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <g transform="translate(425, 240)" filter={`url(#${prefix}-softShadow)`}>
              <rect
                x="-105"
                y="-36"
                width="210"
                height="72"
                rx="20"
                fill={isVerified ? "#DDF9EE" : "#E6FBF3"}
                stroke={isVerified ? "#18B882" : "none"}
                strokeWidth={isVerified ? "2" : "0"}
              />
              <circle cx="-78" cy="0" r="14" fill={`url(#${prefix}-sweaterMint)`} />
              <path
                d="M -83 0 L -79 4 L -72 -4"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text x="-54" y="-4" fill="#11986A" fontSize="10.5" fontWeight="700" fontFamily="sans-serif">
                {isVerified ? "Answer Matched!" : "Owner-Only Check"}
              </text>
              <text x="-54" y="14" fill="#1E2433" fontSize="9.5" fontFamily="sans-serif">
                {isVerified ? "Ready for safe handover" : "Try the check below"}
              </text>
            </g>
          </motion.g>
        </>
      )}
    </SceneBackdrop>
  );
}
