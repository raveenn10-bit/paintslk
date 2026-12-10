"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

/** Drag/keyboard comparison: original room on the left, painted version on the right. */
export function BeforeAfter({ src, alt, colour, strength = 0.55, className = "" }: { src: string; alt: string; colour: string; strength?: number; className?: string }) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const move = (clientX: number) => {
    const r = ref.current!.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };
  return (
    <div
      ref={ref}
      className={`relative select-none overflow-hidden rounded-3xl bg-paper-2 touch-pan-y ${className}`}
      onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture?.(e.pointerId); move(e.clientX); }}
      onPointerMove={(e) => e.buttons && move(e.clientX)}
    >
      <Image src={src} alt={alt} fill sizes="(max-width:1024px) 100vw, 70vw" className="object-cover" draggable={false} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        <Image src={src} alt="" fill sizes="(max-width:1024px) 100vw, 70vw" className="object-cover" draggable={false} />
        <motion.div className="absolute inset-0 mix-blend-multiply" animate={{ backgroundColor: colour, opacity: strength }} transition={{ duration: reduce ? 0 : 0.5 }} />
      </div>
      <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 text-xs font-bold text-white">Before</span>
      <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold">After</span>
      <div className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,.35)]" style={{ left: `${pos}%` }}>
        <button
          role="slider"
          aria-label="Compare before and after"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onKeyDown={(e) => { if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5)); if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5)); }}
          className="absolute top-1/2 left-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full bg-white text-ink shadow-xl"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 6-6 6 6 6M15 6l6 6-6 6" /></svg>
        </button>
      </div>
    </div>
  );
}
