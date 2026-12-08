"use client";

import { useId } from "react";

export function useClayPrefix(namespace = "clay") {
  const raw = useId();
  return `${namespace}-${raw.replace(/[^a-zA-Z0-9_-]/g, "")}`;
}

export function ClayDefs({ prefix }: { prefix: string }) {
  return (
    <defs>
      {/* Soft 3D clay drop shadow */}
      <filter id={`${prefix}-shadow`} x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#1E2433" floodOpacity="0.14" />
      </filter>

      <filter id={`${prefix}-softShadow`} x="-25%" y="-25%" width="150%" height="160%">
        <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#1E2433" floodOpacity="0.11" />
      </filter>

      <filter id={`${prefix}-glow`} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      {/* Sky & ground gradients */}
      <linearGradient id={`${prefix}-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#E9F2FF" />
        <stop offset="65%" stopColor="#FFF7EB" />
        <stop offset="100%" stopColor="#FFFDF9" />
      </linearGradient>

      <linearGradient id={`${prefix}-grass`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#7AE2AE" />
        <stop offset="100%" stopColor="#35C085" />
      </linearGradient>

      <linearGradient id={`${prefix}-path`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFF6E5" />
        <stop offset="100%" stopColor="#EDE0C8" />
      </linearGradient>

      {/* Clay material gradients (top-left light source) */}
      <radialGradient id={`${prefix}-skinA`} cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FFD8BE" />
        <stop offset="65%" stopColor="#F4B28C" />
        <stop offset="100%" stopColor="#DF926A" />
      </radialGradient>

      <radialGradient id={`${prefix}-skinB`} cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#E8B28E" />
        <stop offset="65%" stopColor="#C8875E" />
        <stop offset="100%" stopColor="#A96944" />
      </radialGradient>

      <radialGradient id={`${prefix}-hairDark`} cx="35%" cy="25%" r="75%">
        <stop offset="0%" stopColor="#4A526B" />
        <stop offset="65%" stopColor="#2B3145" />
        <stop offset="100%" stopColor="#1B1F2E" />
      </radialGradient>

      <radialGradient id={`${prefix}-hoodieBlue`} cx="30%" cy="25%" r="75%">
        <stop offset="0%" stopColor="#6D97FF" />
        <stop offset="60%" stopColor="#3B6EF5" />
        <stop offset="100%" stopColor="#244BB8" />
      </radialGradient>

      <radialGradient id={`${prefix}-sweaterMint`} cx="30%" cy="25%" r="75%">
        <stop offset="0%" stopColor="#56E0AF" />
        <stop offset="60%" stopColor="#18B882" />
        <stop offset="100%" stopColor="#0E8B61" />
      </radialGradient>

      <radialGradient id={`${prefix}-coral`} cx="30%" cy="25%" r="75%">
        <stop offset="0%" stopColor="#FFA087" />
        <stop offset="60%" stopColor="#FF7A59" />
        <stop offset="100%" stopColor="#DC5232" />
      </radialGradient>

      <radialGradient id={`${prefix}-amber`} cx="30%" cy="25%" r="75%">
        <stop offset="0%" stopColor="#FFE07D" />
        <stop offset="60%" stopColor="#F5B727" />
        <stop offset="100%" stopColor="#D18E0D" />
      </radialGradient>

      <radialGradient id={`${prefix}-lavender`} cx="30%" cy="25%" r="75%">
        <stop offset="0%" stopColor="#B09EFF" />
        <stop offset="60%" stopColor="#7E63F4" />
        <stop offset="100%" stopColor="#5A40CC" />
      </radialGradient>

      <radialGradient id={`${prefix}-cream`} cx="30%" cy="25%" r="75%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="65%" stopColor="#F5EFE4" />
        <stop offset="100%" stopColor="#DDD1BE" />
      </radialGradient>

      <radialGradient id={`${prefix}-slate`} cx="30%" cy="25%" r="75%">
        <stop offset="0%" stopColor="#596480" />
        <stop offset="65%" stopColor="#343D54" />
        <stop offset="100%" stopColor="#1E2433" />
      </radialGradient>

      <linearGradient id={`${prefix}-brick`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFEAD7" />
        <stop offset="100%" stopColor="#F3CFB3" />
      </linearGradient>

      <linearGradient id={`${prefix}-roof`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FF967A" />
        <stop offset="100%" stopColor="#D85538" />
      </linearGradient>

      <linearGradient id={`${prefix}-wood`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#E6B88A" />
        <stop offset="100%" stopColor="#B88354" />
      </linearGradient>
    </defs>
  );
}
