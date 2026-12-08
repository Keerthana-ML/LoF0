"use client";

import { ClayDefs, useClayPrefix } from "./ClayDefs";

export type StepIconKind =
  | "report-lost"
  | "report-found"
  | "discover-match"
  | "verify-ownership"
  | "return-item";

export function StepClayIcon({ kind }: { kind: StepIconKind }) {
  const prefix = useClayPrefix(`step-${kind}`);

  return (
    <svg viewBox="0 0 80 80" className="h-16 w-16 shrink-0" aria-hidden="true">
      <ClayDefs prefix={prefix} />
      <rect x="6" y="6" width="68" height="68" rx="22" fill={`url(#${prefix}-cream)`} filter={`url(#${prefix}-softShadow)`} />

      {kind === "report-lost" && (
        <g transform="translate(40, 40)">
          <circle cx="0" cy="-2" r="18" fill={`url(#${prefix}-coral)`} />
          <circle cx="0" cy="-2" r="10" fill="#FFFDF9" />
          <text x="0" y="3" textAnchor="middle" fill="#E6603F" fontSize="15" fontWeight="800" fontFamily="sans-serif">
            ?
          </text>
          <rect x="10" y="10" width="12" height="6" rx="3" transform="rotate(45 10 10)" fill={`url(#${prefix}-slate)`} />
        </g>
      )}

      {kind === "report-found" && (
        <g transform="translate(40, 40)">
          <rect x="-18" y="-14" width="36" height="28" rx="9" fill={`url(#${prefix}-hoodieBlue)`} />
          <rect x="-8" y="-19" width="16" height="7" rx="3.5" fill={`url(#${prefix}-hoodieBlue)`} />
          <circle cx="0" cy="0" r="8.5" fill="#FFFFFF" />
          <circle cx="0" cy="0" r="4.5" fill={`url(#${prefix}-amber)`} />
          <circle cx="13" cy="-8" r="2.5" fill="#FFE07D" />
        </g>
      )}

      {kind === "discover-match" && (
        <g transform="translate(40, 40)">
          <circle cx="-7" cy="2" r="13" fill={`url(#${prefix}-lavender)`} />
          <circle cx="8" cy="-2" r="13" fill={`url(#${prefix}-sweaterMint)`} opacity="0.92" />
          <path d="M -3 0 L 2 4 L 11 -6" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {kind === "verify-ownership" && (
        <g transform="translate(40, 40)">
          <path
            d="M 0 -20 L 16 -13 L 16 1 C 16 12, 0 20, 0 20 C 0 20, -16 12, -16 1 L -16 -13 Z"
            fill={`url(#${prefix}-amber)`}
          />
          <rect x="-6" y="-4" width="12" height="10" rx="3" fill="#FFFFFF" />
          <path d="M -3.5 -4 L -3.5 -8.5 C -3.5 -11, 3.5 -11, 3.5 -8.5 L 3.5 -4" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )}

      {kind === "return-item" && (
        <g transform="translate(40, 40)">
          <circle cx="0" cy="0" r="18" fill={`url(#${prefix}-sweaterMint)`} />
          <path d="M -8 0 L -2 6 L 9 -6" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
}
