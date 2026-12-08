"use client";

import { motion } from "framer-motion";
import { ClaySecurityDesk } from "../ClayObjects";
import { SceneBackdrop } from "./SceneBackdrop";

export type HandoverChoiceId = "direct" | "security-desk" | "representative";

export function Scene6SafeHandover({
  selectedOption = "security-desk",
}: {
  selectedOption?: HandoverChoiceId;
}) {
  return (
    <SceneBackdrop
      namespace="scene6"
      ariaLabel="Both choose a safe handover: direct handover, college security desk, or authorised representative"
    >
      {(prefix, prefersReduced) => (
        <>
          <rect x="34" y="42" width="532" height="278" rx="30" fill="#FFFDF9" opacity="0.82" />

          <motion.g
            animate={prefersReduced ? undefined : { y: [-2, 2, -2] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <ClaySecurityDesk prefix={prefix} x={300} y={150} scale={0.92} />
          </motion.g>

          {/* Direct */}
          <g transform="translate(122, 266)" filter={`url(#${prefix}-softShadow)`}>
            <rect
              x="-74"
              y="-32"
              width="148"
              height="64"
              rx="18"
              fill={selectedOption === "direct" ? "#EAF0FF" : "#FFFFFF"}
              stroke={selectedOption === "direct" ? "#3B6EF5" : "none"}
              strokeWidth={selectedOption === "direct" ? "2.5" : "0"}
            />
            <circle cx="-46" cy="0" r="14" fill={`url(#${prefix}-hoodieBlue)`} />
            <circle cx="-46" cy="-2" r="5" fill="#FFFFFF" />
            <text x="-22" y="-3" fill="#1E2433" fontSize="10" fontWeight="700" fontFamily="sans-serif">
              Direct
            </text>
            <text x="-22" y="12" fill="#525D73" fontSize="9" fontFamily="sans-serif">
              Campus spot
            </text>
          </g>

          {/* Security Desk */}
          <g transform="translate(300, 266)" filter={`url(#${prefix}-softShadow)`}>
            <rect
              x="-78"
              y="-34"
              width="156"
              height="68"
              rx="18"
              fill={selectedOption === "security-desk" ? "#E6FBF3" : "#FFFFFF"}
              stroke={selectedOption === "security-desk" ? "#18B882" : "none"}
              strokeWidth={selectedOption === "security-desk" ? "2.5" : "0"}
            />
            <circle cx="-48" cy="0" r="14" fill={`url(#${prefix}-sweaterMint)`} />
            <path
              d="M -53 0 L -49 4 L -42 -4"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x="-24" y="-3" fill="#11986A" fontSize="10" fontWeight="700" fontFamily="sans-serif">
              Security Desk
            </text>
            <text x="-24" y="12" fill="#1E2433" fontSize="9" fontFamily="sans-serif">
              Safe drop-off
            </text>
          </g>

          {/* Authorised Rep */}
          <g transform="translate(478, 266)" filter={`url(#${prefix}-softShadow)`}>
            <rect
              x="-74"
              y="-32"
              width="148"
              height="64"
              rx="18"
              fill={selectedOption === "representative" ? "#F0ECFF" : "#FFFFFF"}
              stroke={selectedOption === "representative" ? "#7E63F4" : "none"}
              strokeWidth={selectedOption === "representative" ? "2.5" : "0"}
            />
            <circle cx="-46" cy="0" r="14" fill={`url(#${prefix}-lavender)`} />
            <circle cx="-46" cy="0" r="5" fill="#FFFFFF" />
            <text x="-22" y="-3" fill="#1E2433" fontSize="10" fontWeight="700" fontFamily="sans-serif">
              Authorised Rep
            </text>
            <text x="-22" y="12" fill="#525D73" fontSize="9" fontFamily="sans-serif">
              Trusted friend
            </text>
          </g>
        </>
      )}
    </SceneBackdrop>
  );
}
