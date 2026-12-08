import React from "react";

interface TransformProps {
  prefix: string;
  x?: number;
  y?: number;
  scale?: number;
  rotate?: number;
}

export function ClayHeadphones({
  prefix,
  x = 0,
  y = 0,
  scale = 1,
  rotate = 0,
}: TransformProps) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`} filter={`url(#${prefix}-softShadow)`}>
      {/* Headband arch */}
      <path
        d="M -26 2 C -28 -30, 28 -30, 26 2"
        fill="none"
        stroke={`url(#${prefix}-coral)`}
        strokeWidth="9"
        strokeLinecap="round"
      />
      {/* Headband glossy highlight */}
      <path
        d="M -20 -10 C -14 -23, 8 -25, 17 -16"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Inner headband cushion */}
      <path
        d="M -16 -17 C -8 -23, 8 -23, 16 -17"
        fill="none"
        stroke={`url(#${prefix}-cream)`}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Left earcup */}
      <rect x="-34" y="-4" width="15" height="24" rx="7.5" fill={`url(#${prefix}-coral)`} />
      <rect x="-25" y="-1" width="7" height="18" rx="3.5" fill={`url(#${prefix}-cream)`} />
      <ellipse cx="-30" cy="3" rx="2.2" ry="5" fill="#FFFFFF" opacity="0.35" />
      {/* Right earcup */}
      <rect x="19" y="-4" width="15" height="24" rx="7.5" fill={`url(#${prefix}-coral)`} />
      <rect x="18" y="-1" width="7" height="18" rx="3.5" fill={`url(#${prefix}-cream)`} />
      <ellipse cx="29" cy="3" rx="2.2" ry="5" fill="#FFFFFF" opacity="0.35" />
    </g>
  );
}

export function ClayBackpack({
  prefix,
  x = 0,
  y = 0,
  scale = 1,
  rotate = 0,
}: TransformProps) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`} filter={`url(#${prefix}-softShadow)`}>
      {/* Top carry loop */}
      <path
        d="M -8 -30 C -8 -40, 8 -40, 8 -30"
        fill="none"
        stroke={`url(#${prefix}-amber)`}
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Main backpack body */}
      <rect x="-24" y="-30" width="48" height="58" rx="18" fill={`url(#${prefix}-coral)`} />
      {/* Top-left clay sheen */}
      <ellipse cx="-10" cy="-16" rx="8" ry="12" fill="#FFFFFF" opacity="0.22" />
      {/* Front pocket */}
      <rect x="-18" y="-2" width="36" height="24" rx="11" fill={`url(#${prefix}-amber)`} />
      <line x1="-11" y1="4" x2="11" y2="4" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="8" cy="7" r="3" fill="#FFFDF9" />
    </g>
  );
}

export function ClayLibrary({ prefix, x = 0, y = 0, scale = 1 }: TransformProps) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} filter={`url(#${prefix}-shadow)`}>
      {/* Plump clay bushes left & right */}
      <circle cx="-112" cy="58" r="24" fill={`url(#${prefix}-sweaterMint)`} />
      <circle cx="-90" cy="64" r="18" fill={`url(#${prefix}-sweaterMint)`} />
      <circle cx="110" cy="60" r="22" fill={`url(#${prefix}-sweaterMint)`} />
      <circle cx="92" cy="66" r="16" fill={`url(#${prefix}-sweaterMint)`} />

      {/* Library steps */}
      <rect x="-78" y="64" width="156" height="14" rx="7" fill={`url(#${prefix}-cream)`} />
      <rect x="-66" y="54" width="132" height="12" rx="6" fill="#EDE4D4" />

      {/* Main building facade */}
      <rect x="-92" y="-36" width="184" height="94" rx="14" fill={`url(#${prefix}-brick)`} />

      {/* Windows */}
      <rect x="-76" y="-12" width="26" height="32" rx="13" fill="#5983F8" />
      <rect x="-71" y="-7" width="8" height="18" rx="4" fill="#A9C4FF" opacity="0.55" />
      <rect x="50" y="-12" width="26" height="32" rx="13" fill="#5983F8" />
      <rect x="55" y="-7" width="8" height="18" rx="4" fill="#A9C4FF" opacity="0.55" />

      {/* Columns */}
      <rect x="-36" y="-22" width="12" height="76" rx="6" fill={`url(#${prefix}-cream)`} />
      <rect x="24" y="-22" width="12" height="76" rx="6" fill={`url(#${prefix}-cream)`} />

      {/* Arched doorway */}
      <path d="M -18 54 L -18 8 C -18 -8, 18 -8, 18 8 L 18 54 Z" fill={`url(#${prefix}-wood)`} />
      <circle cx="9" cy="28" r="3" fill={`url(#${prefix}-amber)`} />

      {/* Terracotta clay roof */}
      <path d="M -108 -30 L 0 -86 L 108 -30 Z" fill={`url(#${prefix}-roof)`} stroke={`url(#${prefix}-roof)`} strokeWidth="10" strokeLinejoin="round" />
      <rect x="-102" y="-36" width="204" height="14" rx="7" fill={`url(#${prefix}-cream)`} />

      {/* Clock medallion on pediment */}
      <circle cx="0" cy="-54" r="14" fill={`url(#${prefix}-cream)`} />
      <circle cx="0" cy="-54" r="10" fill="#FFF8E8" stroke={`url(#${prefix}-amber)`} strokeWidth="2.5" />
      <path d="M 0 -54 L 0 -60 M 0 -54 L 5 -52" stroke="#1E2433" strokeWidth="2.2" strokeLinecap="round" />

      {/* Cute roof sign */}
      <rect x="-36" y="-28" width="72" height="15" rx="7.5" fill={`url(#${prefix}-hoodieBlue)`} />
      <text
        x="0"
        y="-18"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="8.5"
        fontWeight="700"
        fontFamily="sans-serif"
        letterSpacing="0.8"
      >
        LIBRARY
      </text>
    </g>
  );
}

export function ClaySecurityDesk({ prefix, x = 0, y = 0, scale = 1 }: TransformProps) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} filter={`url(#${prefix}-shadow)`}>
      {/* Back kiosk panel */}
      <rect x="-78" y="-64" width="156" height="86" rx="18" fill={`url(#${prefix}-cream)`} />
      <rect x="-78" y="-64" width="156" height="24" rx="12" fill={`url(#${prefix}-hoodieBlue)`} />
      <text
        x="0"
        y="-48"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="10"
        fontWeight="700"
        fontFamily="sans-serif"
        letterSpacing="0.7"
      >
        CAMPUS SECURITY DESK
      </text>

      {/* Shield badge on desk */}
      <path
        d="M -38 -26 L -22 -32 L -6 -26 L -6 -10 C -6 0, -22 8, -22 8 C -22 8, -38 0, -38 -10 Z"
        fill={`url(#${prefix}-sweaterMint)`}
      />
      <path
        d="M -28 -14 L -23 -9 L -15 -18"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Desk counter */}
      <rect x="-92" y="10" width="184" height="58" rx="16" fill={`url(#${prefix}-wood)`} />
      <rect x="-98" y="4" width="196" height="16" rx="8" fill={`url(#${prefix}-cream)`} />

      {/* Collection tray & desk lamp */}
      <rect x="-12" y="-6" width="52" height="12" rx="6" fill={`url(#${prefix}-amber)`} />
      <path d="M 56 4 L 56 -18 L 42 -26" fill="none" stroke={`url(#${prefix}-slate)`} strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="40" cy="-26" rx="10" ry="6" fill={`url(#${prefix}-amber)`} />
    </g>
  );
}

interface ClayDeviceProps extends TransformProps {
  mode: "report" | "match" | "verify";
}

export function ClayDevice({ prefix, x = 0, y = 0, scale = 1, rotate = 0, mode }: ClayDeviceProps) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`} filter={`url(#${prefix}-shadow)`}>
      {/* Plump clay tablet/phone shell */}
      <rect x="-68" y="-92" width="136" height="184" rx="26" fill={`url(#${prefix}-slate)`} />
      <rect x="-60" y="-82" width="120" height="164" rx="18" fill="#FFFDF9" />
      {/* Speaker pill */}
      <rect x="-16" y="-88" width="32" height="4" rx="2" fill="#6D7996" />

      {/* Top App Bar */}
      <rect x="-52" y="-74" width="104" height="22" rx="9" fill={`url(#${prefix}-hoodieBlue)`} />
      <circle cx="-38" cy="-63" r="5" fill="#FFFFFF" opacity="0.9" />
      <rect x="-28" y="-66" width="56" height="6" rx="3" fill="#FFFFFF" opacity="0.9" />

      {mode === "report" && (
        <g>
          {/* Photo upload preview card */}
          <rect x="-48" y="-42" width="96" height="56" rx="12" fill="#FFF0EB" stroke="#FFD2C5" strokeWidth="2" />
          <g transform="translate(0, -14) scale(0.75)">
            <ClayHeadphones prefix={prefix} />
          </g>
          {/* Camera badge */}
          <circle cx="34" cy="-30" r="10" fill={`url(#${prefix}-sweaterMint)`} />
          <path d="M 30 -30 L 33 -27 L 39 -33" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Form lines */}
          <rect x="-48" y="24" width="76" height="8" rx="4" fill="#E9E2D4" />
          <rect x="-48" y="38" width="54" height="8" rx="4" fill="#E9E2D4" />
          {/* Report Found CTA button */}
          <rect x="-48" y="54" width="96" height="20" rx="10" fill={`url(#${prefix}-coral)`} />
          <text x="0" y="67" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="700" fontFamily="sans-serif">
            REPORT FOUND
          </text>
        </g>
      )}

      {mode === "match" && (
        <g>
          {/* Match pill */}
          <rect x="-48" y="-44" width="66" height="16" rx="8" fill={`url(#${prefix}-sweaterMint)`} />
          <text x="-15" y="-33" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="700" fontFamily="sans-serif">
            MATCH FOUND
          </text>
          {/* Listing card */}
          <rect x="-48" y="-22" width="96" height="68" rx="14" fill="#F4F7FF" stroke="#D5E2FF" strokeWidth="2" />
          <g transform="translate(0, 6) scale(0.72)">
            <ClayHeadphones prefix={prefix} />
          </g>
          <rect x="-36" y="28" width="72" height="7" rx="3.5" fill="#B5C7F2" />
          {/* Request Item button */}
          <rect x="-48" y="54" width="96" height="20" rx="10" fill={`url(#${prefix}-hoodieBlue)`} />
          <text x="0" y="67" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="700" fontFamily="sans-serif">
            REQUEST ITEM
          </text>
        </g>
      )}

      {mode === "verify" && (
        <g>
          {/* Lock icon header */}
          <circle cx="0" cy="-26" r="16" fill={`url(#${prefix}-lavender)`} />
          <rect x="-7" y="-26" width="14" height="11" rx="3" fill="#FFFFFF" />
          <path d="M -4 -26 L -4 -31 C -4 -34, 4 -34, 4 -31 L 4 -26" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />

          {/* Private question box */}
          <rect x="-48" y="-2" width="96" height="28" rx="10" fill="#FEF6DC" stroke="#F8DC88" strokeWidth="1.8" />
          <rect x="-40" y="6" width="80" height="5" rx="2.5" fill="#B8861B" opacity="0.65" />
          <rect x="-40" y="15" width="56" height="5" rx="2.5" fill="#B8861B" opacity="0.45" />

          {/* Secret answer dots */}
          <rect x="-48" y="34" width="96" height="16" rx="8" fill="#F0ECFF" />
          <circle cx="-32" cy="42" r="2.8" fill="#7E63F4" />
          <circle cx="-22" cy="42" r="2.8" fill="#7E63F4" />
          <circle cx="-12" cy="42" r="2.8" fill="#7E63F4" />
          <circle cx="-2" cy="42" r="2.8" fill="#7E63F4" />
          <circle cx="8" cy="42" r="2.8" fill="#7E63F4" />

          {/* Verify button */}
          <rect x="-48" y="56" width="96" height="18" rx="9" fill={`url(#${prefix}-sweaterMint)`} />
          <text x="0" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily="sans-serif">
            VERIFY PRIVATELY
          </text>
        </g>
      )}
    </g>
  );
}
