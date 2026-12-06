import { useId } from "react";
import { cn } from "@/utils/cn";

interface BrandLogoProps {
  className?: string;
}

/**
 * Original interlocking geometric "A" monogram inside a dark obsidian squircle.
 * Inspired by App Store's overlapping-stroke geometry, crafted with sharp
 * architectural chamfers and an emerald-cyan optical crossbar.
 */
export function BrandLogo({ className }: BrandLogoProps) {
  const uid = useId().replace(/:/g, "");
  const bgId = `az-bg-${uid}`;
  const borderId = `az-bd-${uid}`;
  const accentId = `az-ac-${uid}`;
  const lightId = `az-lt-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden
      className={cn("shrink-0", className)}
    >
      <defs>
        <linearGradient id={bgId} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1B212C" />
          <stop offset="55%" stopColor="#0D1016" />
          <stop offset="100%" stopColor="#06070A" />
        </linearGradient>

        <linearGradient id={borderId} x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="50%" stopColor="#34D399" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.12" />
        </linearGradient>

        <linearGradient id={lightId} x1="16" y1="12" x2="48" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>

        <linearGradient id={accentId} x1="14" y1="41" x2="52" y2="41" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="55%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
      </defs>

      {/* Obsidian rounded squircle container */}
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="15"
        fill={`url(#${bgId})`}
        stroke={`url(#${borderId})`}
        strokeWidth="2"
      />

      {/* Right descending architectural strut (behind apex overlap) */}
      <path
        d="M34.6 15.2L49.2 47.4C49.7 48.5 48.9 49.8 47.7 49.8H42.3C41.5 49.8 40.8 49.3 40.5 48.6L29.1 23.1L34.6 15.2Z"
        fill={`url(#${lightId})`}
        opacity="0.88"
      />

      {/* Horizontal emerald-cyan optical crossbar with precision chamfered cut */}
      <path
        d="M15.8 39.2H47.6C48.8 39.2 49.6 40.4 49.1 41.5L47.7 44.6C47.4 45.2 46.8 45.6 46.1 45.6H17.3C16.1 45.6 15.3 44.4 15.8 43.3L15.8 39.2Z"
        fill={`url(#${accentId})`}
      />

      {/* Subtle dark knockout cut for clean interlocking depth */}
      <path
        d="M27.6 37.8L22.5 48.8"
        stroke="#0A0D12"
        strokeWidth="5.4"
        strokeLinecap="round"
      />

      {/* Left ascending primary strut (in front of crossbar for interlocking geometry) */}
      <path
        d="M30.4 14.2C31.1 12.8 33.1 12.8 33.8 14.2L36.2 19.2L23.5 48.6C23.2 49.3 22.5 49.8 21.7 49.8H16.3C15.1 49.8 14.3 48.5 14.8 47.4L30.4 14.2Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
