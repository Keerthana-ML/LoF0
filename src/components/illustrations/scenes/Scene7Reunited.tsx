"use client";

import { motion } from "framer-motion";
import { ClayStudentFinder, ClayStudentLoser } from "../ClayCharacters";
import { ClayLibrary } from "../ClayObjects";
import { SceneBackdrop } from "./SceneBackdrop";

export function Scene7Reunited() {
  return (
    <SceneBackdrop
      namespace="scene7"
      ariaLabel="The headphones are returned and both students smile outside the library"
    >
      {(prefix, prefersReduced) => (
        <>
          <ClayLibrary prefix={prefix} x={300} y={162} scale={0.86} />

          {/* Celebration sparkles */}
          <motion.g
            animate={prefersReduced ? undefined : { scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <circle cx="144" cy="108" r="5" fill="#F5B727" />
            <circle cx="456" cy="112" r="5" fill="#F5B727" />
            <circle cx="300" cy="64" r="4.5" fill="#FF7A59" />
          </motion.g>

          <motion.g
            animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ClayStudentLoser
              prefix={prefix}
              x={214}
              y={236}
              scale={1}
              mood="happy"
              withBackpack={true}
              withHeadphonesOnNeck={true}
            />
          </motion.g>

          <motion.g
            animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 2.6, delay: 0.35, repeat: Infinity, ease: "easeInOut" }}
          >
            <ClayStudentFinder
              prefix={prefix}
              x={386}
              y={238}
              scale={1}
              flipX={true}
              mood="happy"
            />
          </motion.g>

          <motion.g
            animate={prefersReduced ? undefined : { y: [-3, 3, -3] }}
            transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut" }}
          >
            <g transform="translate(300, 178)" filter={`url(#${prefix}-softShadow)`}>
              <rect x="-78" y="-19" width="156" height="38" rx="19" fill="#FFFFFF" />
              <circle cx="-54" cy="0" r="11" fill={`url(#${prefix}-sweaterMint)`} />
              <path
                d="M -59 0 L -55 4 L -49 -4"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x="12"
                y="4"
                textAnchor="middle"
                fill="#1E2433"
                fontSize="11"
                fontWeight="700"
                fontFamily="sans-serif"
              >
                THANK YOU!
              </text>
            </g>
          </motion.g>
        </>
      )}
    </SceneBackdrop>
  );
}
