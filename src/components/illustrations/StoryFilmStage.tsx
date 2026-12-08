"use client";

import type { EvaluatedFilmState } from "@/lib/storyTimeline";
import { VERIFY_DEMO_ANSWER } from "@/lib/storyTimeline";
import { ClayDefs, useClayPrefix } from "./ClayDefs";
import { ClayStudentFinder, ClayStudentLoser } from "./ClayCharacters";
import { ClayHeadphones, ClayLibrary, ClaySecurityDesk } from "./ClayObjects";

function ClayTree({ prefix, x, y, scale = 1 }: { prefix: string; x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} filter={`url(#${prefix}-softShadow)`}>
      <rect x="-8" y="18" width="16" height="46" rx="8" fill={`url(#${prefix}-wood)`} />
      <g className="film-leaf-sway">
        <circle cx="0" cy="-6" r="32" fill={`url(#${prefix}-sweaterMint)`} />
        <circle cx="-20" cy="8" r="22" fill={`url(#${prefix}-sweaterMint)`} />
        <circle cx="20" cy="8" r="22" fill={`url(#${prefix}-sweaterMint)`} />
        <ellipse cx="-10" cy="-18" rx="9" ry="5" fill="#FFFFFF" opacity="0.2" />
      </g>
    </g>
  );
}

function CampusBench({ prefix, x, y }: { prefix: string; x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`} filter={`url(#${prefix}-softShadow)`}>
      <rect x="-46" y="-12" width="92" height="12" rx="6" fill={`url(#${prefix}-wood)`} />
      <rect x="-40" y="0" width="10" height="20" rx="5" fill={`url(#${prefix}-slate)`} />
      <rect x="30" y="0" width="10" height="20" rx="5" fill={`url(#${prefix}-slate)`} />
    </g>
  );
}

export function StoryFilmStage({
  state,
  isPaused,
}: {
  state: EvaluatedFilmState;
  isPaused: boolean;
}) {
  const prefix = useClayPrefix("film");
  const { cx, cy, zoom } = state.camera;
  const cameraTransform = `translate(400, 210) scale(${zoom.toFixed(4)}) translate(${-cx.toFixed(2)}, ${-cy.toFixed(2)})`;

  const typedAnswer = VERIFY_DEMO_ANSWER.slice(0, state.verifyTypedLength);

  return (
    <div data-film-paused={isPaused ? "true" : "false"} className="w-full">
      <svg
        viewBox="0 0 800 420"
        className="w-full h-auto select-none block"
        role="img"
        aria-label={`Campus Lost and Found animated story — ${state.scene.title}: ${state.scene.caption}`}
      >
        <ClayDefs prefix={prefix} />

        {/* Single Camera Wrapper */}
        <g transform={cameraTransform} style={{ willChange: "transform" }}>
          {/* Seamless oversized Sky & Grass so pan/zoom never reveals blank edges */}
          <rect x="-240" y="-160" width="1280" height="740" fill={`url(#${prefix}-sky)`} />

          {/* Drifting clay clouds */}
          <g className="film-cloud" opacity="0.92" filter={`url(#${prefix}-softShadow)`}>
            <circle cx="110" cy="68" r="22" fill="#FFFFFF" />
            <circle cx="136" cy="60" r="27" fill="#FFFFFF" />
            <circle cx="164" cy="69" r="20" fill="#FFFFFF" />
            <rect x="96" y="70" width="82" height="16" rx="8" fill="#FFFFFF" />
          </g>

          <g className="film-cloud-slow" opacity="0.88" filter={`url(#${prefix}-softShadow)`}>
            <circle cx="485" cy="56" r="19" fill="#FFFFFF" />
            <circle cx="510" cy="49" r="24" fill="#FFFFFF" />
            <circle cx="534" cy="58" r="17" fill="#FFFFFF" />
            <rect x="472" y="59" width="74" height="14" rx="7" fill="#FFFFFF" />
          </g>

          <g className="film-cloud" opacity="0.82" filter={`url(#${prefix}-softShadow)`}>
            <circle cx="715" cy="80" r="18" fill="#FFFFFF" />
            <circle cx="738" cy="74" r="22" fill="#FFFFFF" />
            <rect x="702" y="82" width="52" height="13" rx="6.5" fill="#FFFFFF" />
          </g>

          {/* Campus lawn */}
          <path
            d="M -240 278 Q 160 250 440 272 T 1040 266 L 1040 580 L -240 580 Z"
            fill={`url(#${prefix}-grass)`}
          />

          {/* Campus walkway */}
          <path
            d="M -240 318 Q 220 296 520 316 T 1040 310 L 1040 375 Q 520 382 140 372 L -240 376 Z"
            fill={`url(#${prefix}-path)`}
            opacity="0.92"
          />

          {/* Shared Campus Props (rendered once) */}
          <ClayTree prefix={prefix} x={32} y={228} scale={0.96} />
          <CampusBench prefix={prefix} x={105} y={304} />
          <ClayLibrary prefix={prefix} x={242} y={196} scale={0.96} />
          <CampusBench prefix={prefix} x={368} y={302} />
          <ClayTree prefix={prefix} x={492} y={224} scale={0.9} />

          {/* Security Desk with Scene 6 highlight glow */}
          {state.securityDeskGlow && (
            <ellipse cx="635" cy="284" rx="108" ry="26" fill="#18B882" opacity="0.22" />
          )}
          <ClaySecurityDesk prefix={prefix} x={635} y={248} scale={0.84} />
          <ClayTree prefix={prefix} x={776} y={232} scale={0.95} />

          {/* === ACTORS & SINGLE HEADPHONES OBJECT === */}

          {/* Student 1 (Owner) */}
          <ClayStudentLoser
            prefix={prefix}
            x={state.student1.x}
            y={state.student1.y}
            scale={state.student1.scale}
            flipX={state.student1.flipX}
            opacity={state.student1.opacity}
            pose={state.student1.pose}
            headTurn={state.student1.headTurn}
            withBackpack={state.student1.withBackpack}
          />

          {/* Student 2 (Finder) */}
          <ClayStudentFinder
            prefix={prefix}
            x={state.student2.x}
            y={state.student2.y}
            scale={state.student2.scale}
            flipX={state.student2.flipX}
            opacity={state.student2.opacity}
            pose={state.student2.pose}
            headTurn={state.student2.headTurn}
            noticeBubble={state.student2.noticeBubble}
          />

          {/* Single Shared Headphones */}
          <g opacity={state.headphones.opacity}>
            <ClayHeadphones
              prefix={prefix}
              x={state.headphones.x}
              y={state.headphones.y}
              scale={state.headphones.scale}
              rotate={state.headphones.rotation}
            />
          </g>

          {/* === SCENE 3: LAPTOP MOCK ("Report Found" -> photo upload -> submit tick) === */}
          {state.laptopOpacity > 0.01 && (
            <g transform="translate(432, 232)" opacity={state.laptopOpacity} filter={`url(#${prefix}-shadow)`}>
              {/* Laptop body */}
              <rect x="-72" y="-58" width="144" height="96" rx="14" fill={`url(#${prefix}-slate)`} />
              <rect x="-64" y="-50" width="128" height="80" rx="9" fill="#FFFDF9" />
              <rect x="-82" y="38" width="164" height="10" rx="5" fill="#9AA5BC" />

              {/* Top bar */}
              <rect x="-58" y="-44" width="116" height="14" rx="6" fill={`url(#${prefix}-hoodieBlue)`} />
              <text x="0" y="-34" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="700" fontFamily="sans-serif">
                REPORT FOUND
              </text>

              {/* Tap highlight pulse on Report Found button */}
              {state.laptopTapProgress > 0 && state.laptopTapProgress < 1 && (
                <circle
                  cx="0"
                  cy="-37"
                  r={8 + state.laptopTapProgress * 14}
                  fill="#FF7A59"
                  opacity={1 - state.laptopTapProgress}
                />
              )}

              {/* Photo upload card */}
              <rect x="-54" y="-24" width="108" height="34" rx="8" fill="#FFF0EB" stroke="#FFD2C5" strokeWidth="1.5" />
              <g
                transform={`translate(0, ${-7 + (1 - state.laptopPhotoProgress) * 14}) scale(${
                  0.35 + state.laptopPhotoProgress * 0.2
                })`}
                opacity={state.laptopPhotoProgress}
              >
                <ClayHeadphones prefix={prefix} />
              </g>

              {/* Submit button & tick */}
              <rect
                x="-48"
                y="14"
                width="96"
                height="13"
                rx="6.5"
                fill={state.laptopSubmitted ? `url(#${prefix}-sweaterMint)` : `url(#${prefix}-coral)`}
              />
              <text x="0" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="700" fontFamily="sans-serif">
                {state.laptopSubmitted ? "SUBMITTED ✓" : "SUBMIT REPORT"}
              </text>
            </g>
          )}

          {/* === SCENE 4: OWNER PHONE/LAPTOP MATCH LISTING === */}
          {state.ownerDeviceOpacity > 0.01 && (
            <g transform="translate(182, 224)" opacity={state.ownerDeviceOpacity} filter={`url(#${prefix}-shadow)`}>
              <rect x="-66" y="-64" width="132" height="114" rx="18" fill={`url(#${prefix}-slate)`} />
              <rect x="-58" y="-54" width="116" height="94" rx="12" fill="#FFFDF9" />
              <rect x="-52" y="-48" width="104" height="14" rx="6" fill={`url(#${prefix}-hoodieBlue)`} />
              <text x="0" y="-38" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="700" fontFamily="sans-serif">
                CAMPUS FEED
              </text>

              {/* Clipped scrolling list */}
              <clipPath id={`${prefix}-feedClip`}>
                <rect x="-52" y="-30" width="104" height="64" rx="8" />
              </clipPath>
              <g clipPath={`url(#${prefix}-feedClip)`}>
                <g transform={`translate(0, ${state.listingScrollOffset})`}>
                  {/* Top dummy listing */}
                  <rect x="-48" y="-26" width="96" height="24" rx="7" fill="#F4F1EA" />
                  <circle cx="-34" cy="-14" r="6" fill="#9AA5BC" />
                  <rect x="-22" y="-18" width="52" height="5" rx="2.5" fill="#B6BED0" />
                  <rect x="-22" y="-10" width="34" height="4" rx="2" fill="#D2D7E2" />

                  {/* Matching Headphones card */}
                  <rect
                    x="-48"
                    y="6"
                    width="96"
                    height="36"
                    rx="9"
                    fill={state.matchHighlighted ? "#E6FBF3" : "#F4F7FF"}
                    stroke={state.matchHighlighted ? "#18B882" : "#D5E2FF"}
                    strokeWidth="2"
                  />
                  <g transform="translate(-28, 24) scale(0.36)">
                    <ClayHeadphones prefix={prefix} />
                  </g>
                  <text x="-8" y="21" fill="#1E2433" fontSize="7.5" fontWeight="700" fontFamily="sans-serif">
                    Headphones
                  </text>
                  <text
                    x="-8"
                    y="33"
                    fill={state.matchHighlighted ? "#11986A" : "#525D73"}
                    fontSize="7"
                    fontWeight="700"
                    fontFamily="sans-serif"
                  >
                    {state.matchHighlighted ? "MATCH FOUND!" : "Near Library"}
                  </text>
                </g>
              </g>
            </g>
          )}

          {/* === SCENE 5: MOCK VERIFICATION CARD === */}
          {state.verifyCardOpacity > 0.01 && (
            <g transform="translate(186, 214)" opacity={state.verifyCardOpacity} filter={`url(#${prefix}-shadow)`}>
              <rect x="-86" y="-62" width="172" height="122" rx="18" fill="#FFFFFF" stroke="#E7DFD1" strokeWidth="2" />
              <rect x="-74" y="-52" width="148" height="16" rx="8" fill="#FEF6DC" />
              <text x="0" y="-41" textAnchor="middle" fill="#9A6B06" fontSize="7" fontWeight="700" fontFamily="sans-serif">
                ILLUSTRATION ONLY, NOT REAL LOGIN
              </text>

              <text x="-72" y="-18" fill="#1E2433" fontSize="8.5" fontWeight="700" fontFamily="sans-serif">
                What sticker is inside the case?
              </text>

              {/* Typing input box */}
              <rect x="-72" y="-8" width="144" height="24" rx="9" fill="#F6F1E7" stroke="#D7CEBE" strokeWidth="1.5" />
              <text x="-62" y="7" fill="#1E2433" fontSize="8.5" fontWeight="600" fontFamily="sans-serif">
                {typedAnswer || "Typing answer..."}
              </text>

              {/* Verified badge */}
              <rect
                x="-72"
                y="24"
                width="144"
                height="24"
                rx="12"
                fill={state.verifySuccess ? `url(#${prefix}-sweaterMint)` : "#E9F0FF"}
              />
              <text
                x="0"
                y="39"
                textAnchor="middle"
                fill={state.verifySuccess ? "#FFFFFF" : "#3B6EF5"}
                fontSize="8.5"
                fontWeight="700"
                fontFamily="sans-serif"
              >
                {state.verifySuccess ? "VERIFIED ✓" : "CHECKING..."}
              </text>
            </g>
          )}

          {/* === SCENE 6: AUTHORISED REP MINI BADGE === */}
          {state.repBadgeOpacity > 0.01 && (
            <g transform="translate(495, 198)" opacity={state.repBadgeOpacity} filter={`url(#${prefix}-softShadow)`}>
              <rect x="-64" y="-18" width="128" height="36" rx="18" fill="#F0ECFF" stroke="#7E63F4" strokeWidth="2" />
              <text x="0" y="4" textAnchor="middle" fill="#5A40CC" fontSize="9.5" fontWeight="700" fontFamily="sans-serif">
                AUTHORISED REP ✓
              </text>
            </g>
          )}

          {/* === SCENE 7: SPARKLES & SUCCESSFULLY RETURNED BADGE === */}
          {state.sparklesOpacity > 0.01 && (
            <g opacity={state.sparklesOpacity}>
              <circle cx="315" cy="182" r="5" fill="#F5B727" className="film-sparkle" />
              <circle cx="492" cy="176" r="5.5" fill="#FF7A59" className="film-sparkle" />
              <circle cx="404" cy="152" r="4.5" fill="#18B882" className="film-sparkle" />
            </g>
          )}

          {state.successBadgeOpacity > 0.01 && (
            <g transform="translate(405, 174)" opacity={state.successBadgeOpacity} filter={`url(#${prefix}-shadow)`}>
              <rect x="-92" y="-20" width="184" height="40" rx="20" fill="#FFFFFF" />
              <circle cx="-68" cy="0" r="11" fill={`url(#${prefix}-sweaterMint)`} />
              <path
                d="M -73 0 L -69 4 L -63 -4"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text x="12" y="4" textAnchor="middle" fill="#1E2433" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                Successfully returned
              </text>
            </g>
          )}
        </g>

        {/* In-frame Caption Pill (fades in & out within the same frame) */}
        <g transform="translate(400, 386)" opacity={state.captionOpacity}>
          <rect
            x="-310"
            y="-22"
            width="620"
            height="36"
            rx="18"
            fill="#1E2433"
            fillOpacity="0.82"
          />
          <text
            x="0"
            y="1"
            textAnchor="middle"
            fill="#FFFDF9"
            fontSize="13.5"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            {state.scene.caption}
          </text>
        </g>
      </svg>
    </div>
  );
}
