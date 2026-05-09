"use client";

import { useMemo } from "react";

interface Star {
  cx: number;
  cy: number;
  r: number;
  delay: number;
  duration: number;
  opacity: number;
}

/**
 * Starlight roof effect — randomised twinkling pinpoints over a deep
 * black background. Used as the hero backdrop to evoke the brand's
 * signature starlight headliner installs.
 */
export default function Starlight({
  density = 140,
  className = "",
}: {
  density?: number;
  className?: string;
}) {
  const stars = useMemo<Star[]>(() => {
    // Deterministic-ish generation using a seeded random would be nicer
    // but Math.random is fine for a decorative layer
    return Array.from({ length: density }, () => ({
      cx: Math.random() * 100,
      cy: Math.random() * 100,
      r: Math.random() * 0.9 + 0.2,
      delay: Math.random() * 5,
      duration: Math.random() * 5 + 3,
      opacity: Math.random() * 0.5 + 0.4,
    }));
  }, [density]);

  return (
    <svg
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <defs>
        <radialGradient id="starGlow">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="60%" stopColor="#ffffff" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {stars.map((s, i) => (
        <circle
          key={i}
          cx={s.cx}
          cy={s.cy}
          r={s.r}
          fill="url(#starGlow)"
          opacity={s.opacity}
        >
          <animate
            attributeName="opacity"
            values={`${s.opacity * 0.3};${s.opacity};${s.opacity * 0.3}`}
            dur={`${s.duration}s`}
            begin={`${s.delay}s`}
            repeatCount="indefinite"
          />
        </circle>
      ))}
    </svg>
  );
}
