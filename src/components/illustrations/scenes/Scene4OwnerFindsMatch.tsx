"use client";

import { motion } from "framer-motion";
import { ClayStudentLoser } from "../ClayCharacters";
import { ClayDevice } from "../ClayObjects";
import { SceneBackdrop } from "./SceneBackdrop";

export function Scene4OwnerFindsMatch() {
  return (
    <SceneBackdrop
      namespace="scene4"
      ariaLabel="The owner logs in and spots the matching headphones listing"
    >
      {(prefix, prefersReduced) => (
        <>
          <rect x="64" y="64" width="472" height="248" rx="30" fill="#FFFDF9" opacity="0.72" />

          <motion.g
            animate={prefersReduced ? undefined : { y: [-3, 3, -3] }}
            transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
          >
            <ClayDevice prefix={prefix} x={212} y={185} scale={1.08} rotate={-3} mode="match" />
          </motion.g>

          <motion.g
            animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ClayStudentLoser
              prefix={prefix}
              x={414}
              y={226}
              scale={1.02}
              flipX={true}
              mood="excited"
              withBackpack={false}
            />
          </motion.g>

          <motion.g
            animate={prefersReduced ? undefined : { y: [-4, 3, -4], scale: [1, 1.04, 1] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
          >
            <g transform="translate(332, 108)" filter={`url(#${prefix}-softShadow)`}>
              <rect x="-64" y="-18" width="128" height="36" rx="18" fill={`url(#${prefix}-lavender)`} />
              <text
                x="0"
                y="5"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="11"
                fontWeight="700"
                fontFamily="sans-serif"
              >
                THAT&apos;S MINE!
              </text>
            </g>
          </motion.g>
        </>
      )}
    </SceneBackdrop>
  );
}
