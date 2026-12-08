"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ClayDefs, useClayPrefix } from "./ClayDefs";
import { ClayStudentFinder, ClayStudentLoser } from "./ClayCharacters";
import { ClayBackpack, ClayDevice, ClayHeadphones, ClayLibrary } from "./ClayObjects";

export function HeroIllustration() {
  const prefix = useClayPrefix("hero");
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative w-full max-w-[560px] mx-auto select-none">
      <svg
        viewBox="0 0 560 440"
        className="w-full h-auto drop-shadow-sm"
        role="img"
        aria-label="3D clay illustration of two college students reuniting lost headphones in front of the campus library"
      >
        <ClayDefs prefix={prefix} />

        {/* Soft rounded stage backdrop */}
        <rect x="16" y="16" width="528" height="408" rx="44" fill={`url(#${prefix}-sky)`} />

        {/* Puffy clay clouds */}
        <g opacity="0.92" filter={`url(#${prefix}-softShadow)`}>
          <circle cx="110" cy="88" r="24" fill="#FFFFFF" />
          <circle cx="136" cy="82" r="30" fill="#FFFFFF" />
          <circle cx="164" cy="90" r="22" fill="#FFFFFF" />
          <rect x="96" y="92" width="84" height="20" rx="10" fill="#FFFFFF" />
        </g>

        <g opacity="0.9" filter={`url(#${prefix}-softShadow)`}>
          <circle cx="402" cy="76" r="20" fill="#FFFFFF" />
          <circle cx="426" cy="70" r="25" fill="#FFFFFF" />
          <circle cx="448" cy="78" r="18" fill="#FFFFFF" />
          <rect x="390" y="78" width="72" height="18" rx="9" fill="#FFFFFF" />
        </g>

        {/* Campus grass lawn */}
        <path
          d="M 16 320 Q 190 295 360 315 T 544 310 L 544 380 Q 544 424 500 424 L 60 424 Q 16 424 16 380 Z"
          fill={`url(#${prefix}-grass)`}
        />

        {/* Campus curved walkway */}
        <path
          d="M 190 330 Q 275 352 340 424 L 150 424 Q 175 362 190 330 Z"
          fill={`url(#${prefix}-path)`}
          opacity="0.92"
        />

        {/* Campus Library in midground */}
        <ClayLibrary prefix={prefix} x={278} y={214} scale={0.98} />

        {/* Floating clay headphones highlight */}
        <motion.g
          animate={prefersReduced ? undefined : { y: [-5, 5, -5], rotate: [-4, 4, -4] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <circle cx="122" cy="186" r="40" fill="#FFF0EB" stroke="#FFFFFF" strokeWidth="4" filter={`url(#${prefix}-softShadow)`} />
          <ClayHeadphones prefix={prefix} x={122} y={190} scale={0.85} rotate={-10} />
        </motion.g>

        {/* Floating clay phone showing match */}
        <motion.g
          animate={prefersReduced ? undefined : { y: [4, -5, 4] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ClayDevice prefix={prefix} x={450} y={176} scale={0.56} rotate={8} mode="match" />
        </motion.g>

        {/* Floating clay backpack */}
        <motion.g
          animate={prefersReduced ? undefined : { y: [-3, 4, -3], rotate: [2, -3, 2] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ClayBackpack prefix={prefix} x={454} y={310} scale={0.65} rotate={10} />
        </motion.g>

        {/* Two students */}
        <ClayStudentLoser
          prefix={prefix}
          x={178}
          y={292}
          scale={0.98}
          mood="happy"
          withBackpack={true}
          withHeadphonesOnNeck={true}
        />

        <ClayStudentFinder
          prefix={prefix}
          x={354}
          y={295}
          scale={0.98}
          flipX={true}
          mood="happy"
        />

        {/* Joyful verified badge between them */}
        <g transform="translate(266, 260)" filter={`url(#${prefix}-softShadow)`}>
          <rect x="-46" y="-16" width="92" height="32" rx="16" fill="#FFFFFF" />
          <circle cx="-28" cy="0" r="10" fill={`url(#${prefix}-sweaterMint)`} />
          <path d="M -32 0 L -29 3 L -24 -3" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <text x="10" y="4" textAnchor="middle" fill="#1E2433" fontSize="10" fontWeight="700" fontFamily="sans-serif">
            RETURNED
          </text>
        </g>
      </svg>
    </div>
  );
}
