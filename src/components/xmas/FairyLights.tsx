"use client";

import { useReducedMotion } from "motion/react";

const colors = ["#ff4d4d", "#ffd166", "#5ee38a", "#6ec6ff", "#ff8fd1"];

/** A sagging wire of fairy-light bulbs that twinkle in a travelling wave. */
export function FairyLights({ bulbs = 24, className = "" }: { bulbs?: number; className?: string }) {
  const reduce = useReducedMotion();
  const W = 1000, H = 46;
  const sag = (x: number) => 6 + Math.sin(((x % (W / 4)) / (W / 4)) * Math.PI) * 18;
  const path = Array.from({ length: 101 }, (_, i) => {
    const x = (i / 100) * W;
    return `${i ? "L" : "M"}${x.toFixed(1)},${sag(x).toFixed(1)}`;
  }).join(" ");

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden className={`pointer-events-none h-10 w-full ${className}`}>
      <path d={path} fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
      {Array.from({ length: bulbs }, (_, i) => {
        const x = ((i + 0.5) / bulbs) * W;
        const c = colors[i % colors.length];
        return (
          <g key={i} transform={`translate(${x} ${sag(x) + 2})`}>
            <rect x="-2.2" y="-1" width="4.4" height="4" rx="1" fill="currentColor" fillOpacity="0.6" />
            <ellipse cx="0" cy="9" rx="3.6" ry="6" fill={c}
              style={reduce ? undefined : { animation: `twinkle 2.4s ease-in-out ${((i * 0.16) % 2.4).toFixed(2)}s infinite`, filter: `drop-shadow(0 0 4px ${c})` }} />
          </g>
        );
      })}
    </svg>
  );
}
