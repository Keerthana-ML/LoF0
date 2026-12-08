"use client";

import { motion } from "framer-motion";
import { ClayStudentFinder } from "../ClayCharacters";
import { ClayDevice } from "../ClayObjects";
import { SceneBackdrop } from "./SceneBackdrop";

export function Scene3ReportFound() {
  return (
    <SceneBackdrop
      namespace="scene3"
      ariaLabel="The finder logs in, taps Report Found, and uploads a photo of the headphones"
    >
      {(prefix, prefersReduced) => (
        <>
          <rect x="64" y="64" width="472" height="248" rx="30" fill="#FFFDF9" opacity="0.72" />

          <motion.g
            animate={prefersReduced ? undefined : { y: [0, -3, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ClayStudentFinder
              prefix={prefix}
              x={190}
              y={228}
              scale={1.02}
              mood="happy"
              holdingHeadphones={false}
            />
          </motion.g>

          <motion.g
            animate={prefersReduced ? undefined : { y: [-3, 3, -3] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ClayDevice prefix={prefix} x={392} y={185} scale={1.08} rotate={3} mode="report" />
          </motion.g>

          <motion.g
            animate={prefersReduced ? undefined : { y: [-4, 2, -4], scale: [1, 1.03, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <g transform="translate(274, 114)" filter={`url(#${prefix}-softShadow)`}>
              <rect x="-56" y="-16" width="112" height="32" rx="16" fill={`url(#${prefix}-hoodieBlue)`} />
              <text
                x="0"
                y="4"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="sans-serif"
              >
                PHOTO UPLOADED
              </text>
            </g>
          </motion.g>
        </>
      )}
    </SceneBackdrop>
  );
}
