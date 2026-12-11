"use client";

const colors = ["#ff4d4d", "#ffd166", "#5ee38a", "#6ec6ff", "#ff8fd1"];
const W = 1000, H = 46;
const sag = (x: number) => 6 + Math.sin(((x % (W / 4)) / (W / 4)) * Math.PI) * 18;
const path = Array.from({ length: 101 }, (_, i) => {
  const x = (i / 100) * W;
  return `${i ? "L" : "M"}${x.toFixed(1)},${sag(x).toFixed(1)}`;
}).join(" ");

/**
 * Fairy-light wire. Bulbs are plain HTML elements whose glow is static and whose
 * twinkle animates opacity only, so it runs on the compositor with no repaints.
 */
export function FairyLights({ bulbs = 24, className = "" }: { bulbs?: number; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none relative h-10 w-full ${className}`}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d={path} fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
      </svg>
      {Array.from({ length: bulbs }, (_, i) => {
        const x = ((i + 0.5) / bulbs) * W;
        const c = colors[i % colors.length];
        return (
          <span key={i} className="absolute -translate-x-1/2" style={{ left: `${(x / W) * 100}%`, top: `${((sag(x) + 1) / H) * 100}%` }}>
            <span className="mx-auto block h-1 w-1 rounded-[1px] bg-current opacity-60" />
            <span
              className="block h-3 w-2 rounded-full motion-safe:animate-[twinkle_2.4s_ease-in-out_infinite] [will-change:opacity]"
              style={{ background: c, boxShadow: `0 0 6px 1px ${c}`, animationDelay: `${((i * 0.16) % 2.4).toFixed(2)}s` }}
            />
          </span>
        );
      })}
    </div>
  );
}
