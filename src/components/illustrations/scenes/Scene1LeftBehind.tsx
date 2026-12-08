"use client";

import { motion } from "framer-motion";
import { ClayStudentLoser } from "../ClayCharacters";
import { ClayHeadphones, ClayLibrary } from "../ClayObjects";
import { SceneBackdrop } from "./SceneBackdrop";

export function Scene1LeftBehind() {
  return (
    <SceneBackdrop
      namespace="scene1"
      ariaLabel="A student walks past the campus library while their headphones remain behind on a bench"
    >
      {(prefix, prefersReduced) => (
        <>
          <ClayLibrary prefix={prefix} x={190} y={170} scale={0.9} />

          {/* Campus bench near library */}
          <g transform="translate(320, 256)" filter={`url(#${prefix}-softShadow)`}>
            <rect x="-48" y="-12" width="96" height="12" rx="6" fill={`url(#${prefix}-wood)`} />
            <rect x="-42" y="0" width="10" height="20" rx="5" fill={`url(#${prefix}-slate)`} />
            <rect x="32" y="0" width="10" height="20" rx="5" fill={`url(#${prefix}-slate)`} />
          </g>

          {/* Headphones left behind with subtle glint */}
          <motion.g
            animate={prefersReduced ? undefined : { scale: [1, 1.04, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <g transform="translate(322, 232) scale(0.75) rotate(-14)">
              <ClayHeadphones prefix={prefix} />
            </g>
          </motion.g>

          {/* Animated walking trail dots */}
          <motion.circle
            cx="380"
            cy="242"
            r="4"
            fill="#FF7A59"
            animate={prefersReduced ? { opacity: 0.45 } : { opacity: [0.2, 0.75, 0.2] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
          <motion.circle
            cx="398"
            cy="236"
            r="3"
            fill="#FF7A59"
            animate={prefersReduced ? { opacity: 0.3 } : { opacity: [0.15, 0.65, 0.15] }}
            transition={{ duration: 1.4, delay: 0.3, repeat: Infinity }}
          />

          {/* Student walking forward */}
          <motion.g
            animate={prefersReduced ? undefined : { x: [-18, 12, -18], y: [0, -4, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <ClayStudentLoser
              prefix={prefix}
              x={465}
              y={236}
              scale={0.95}
              mood="walking"
              withBackpack={true}
            />
          </motion.g>
        </>
      )}
    </SceneBackdrop>
  );
}
