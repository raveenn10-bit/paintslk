"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useState } from "react";

const WALK = "/images/santa-walk.webp";

type Phase = "idle" | "walk" | "rest" | "poof" | "gone";

/** Deterministic pseudo-random so the cloud is stable across renders. */
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

/**
 * Cinematic Christmas entrance: Santa (keyed from green screen, transparent WebP)
 * walks in from the left edge of the hero, pauses, then a magic smoke cloud
 * rises from beneath his feet and he vanishes inside it with a sparkle burst.
 */
export function SantaIntro() {
  const reduce = useReducedMotion();
  const [src, setSrc] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    if (reduce) return; // purely decorative: skipped for reduced motion
    let url: string | null = null;
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms));
    // Fresh blob URL so the one-shot animation always starts from frame 1 when shown.
    fetch(WALK)
      .then((r) => r.blob())
      .then((b) => {
        if (cancelled) return;
        url = URL.createObjectURL(b);
        at(1400, () => {
          setSrc(url);
          setPhase("walk");
          at(2600, () => setPhase("rest"));
          at(3900, () => setPhase("poof"));
          at(6400, () => setPhase("gone"));
        });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      if (url) URL.revokeObjectURL(url);
    };
  }, [reduce]);

  const puffs = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        x: (rand(i + 1) - 0.5) * 70,
        rise: 40 + rand(i + 20) * 120,
        size: 30 + rand(i + 40) * 45,
        delay: rand(i + 60) * 0.45,
        dur: 1.4 + rand(i + 80) * 0.9,
        tint: rand(i + 100) > 0.7 ? "255,236,200" : "255,255,255",
      })),
    [],
  );

  const sparks = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2 + rand(i + 7) * 0.4;
        const d = 60 + rand(i + 9) * 70;
        return { x: Math.cos(a) * d, y: Math.sin(a) * d - 40, delay: 0.25 + rand(i + 11) * 0.3, c: ["#ffd166", "#ffffff", "#ff8fd1", "#6ec6ff"][i % 4] };
      }),
    [],
  );

  if (!src || phase === "gone") return null;
  const poof = phase === "poof";

  return (
    <motion.div
      className="pointer-events-none absolute bottom-[24%] left-0 z-[25] h-[150px] sm:left-[1vw] md:bottom-[20%] md:h-[min(44vh,400px)]"
      initial={{ x: "-38%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ x: { duration: 1.7, ease: [0.22, 0.61, 0.36, 1] }, opacity: { duration: 0.5 } }}
      aria-hidden
    >
      {/* Warm stage light */}
      <motion.span
        className="absolute left-[60%] top-1/2 -z-10 size-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(255,214,140,.28) 0%, rgba(255,214,140,0) 62%)" }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: poof ? 0 : phase === "rest" ? 1 : 0.4, scale: poof ? 1.6 : 1 }}
        transition={{ duration: poof ? 1.2 : 1.4 }}
      />
      {/* Contact shadow */}
      <motion.span
        className="absolute bottom-[1%] left-[60%] h-[5%] w-[55%] -translate-x-1/2 rounded-[50%] bg-black/45 blur-md"
        initial={{ opacity: 0, scaleX: 0.5 }}
        animate={{ opacity: poof ? 0 : phase === "rest" ? 1 : 0.5, scaleX: poof ? 0.2 : 1 }}
        transition={{ duration: poof ? 0.8 : 1.2, delay: poof ? 0.4 : 0 }}
      />

      {/* Santa glows, lifts slightly and dissolves inside the smoke */}
      <motion.img
        src={src}
        alt=""
        draggable={false}
        className="relative h-full w-auto select-none drop-shadow-[0_18px_30px_rgba(0,0,0,0.35)]"
        style={{ transformOrigin: "60% 90%" }}
        animate={
          poof
            ? { opacity: [1, 1, 0], scale: [1, 1.04, 0.82], y: [0, -6, -18], filter: ["blur(0px) brightness(1)", "blur(1px) brightness(1.6)", "blur(10px) brightness(2.2)"] }
            : { opacity: 1, scale: 1, y: 0, filter: "blur(0px) brightness(1)" }
        }
        transition={poof ? { duration: 1.1, delay: 0.35, times: [0, 0.35, 1], ease: "easeIn" } : { duration: 0.3 }}
      />

      <AnimatePresence>
        {poof && (
          <motion.div key="smoke" className="absolute inset-0" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {/* Magic ring flash at his feet */}
            <motion.span
              className="absolute bottom-0 left-[60%] h-[10%] w-[70%] -translate-x-1/2 rounded-[50%] border-2 border-[#ffe7a8]"
              style={{ boxShadow: "0 0 24px 6px rgba(255,215,130,.55)" }}
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{ scale: [0.2, 1.4, 1.9], opacity: [0, 1, 0] }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            />
            {/* Smoke rising from under his feet */}
            {puffs.map((p, i) => (
              <motion.span
                key={i}
                className="absolute bottom-0 rounded-full"
                style={{
                  left: `calc(60% + ${p.x}%)`,
                  width: `${p.size}%`,
                  aspectRatio: "1",
                  translate: "-50% 50%",
                  background: `radial-gradient(circle at 40% 40%, rgba(${p.tint},.95) 0%, rgba(${p.tint},.55) 35%, rgba(${p.tint},0) 70%)`,
                  filter: "blur(6px)",
                }}
                initial={{ opacity: 0, scale: 0.2, y: "0%" }}
                animate={{ opacity: [0, 0.95, 0.85, 0], scale: [0.2, 1.1, 1.6, 2.1], y: ["0%", `-${p.rise * 0.5}%`, `-${p.rise}%`, `-${p.rise * 1.4}%`] }}
                transition={{ duration: p.dur, delay: p.delay, times: [0, 0.25, 0.6, 1], ease: "easeOut" }}
              />
            ))}
            {/* Sparkle burst */}
            {sparks.map((s, i) => (
              <motion.span
                key={`s${i}`}
                className="absolute left-[60%] top-[55%] block"
                initial={{ x: 0, y: 0, scale: 0, opacity: 0, rotate: 0 }}
                animate={{ x: s.x, y: s.y, scale: [0, 1.2, 0], opacity: [0, 1, 0], rotate: 220 }}
                transition={{ duration: 1.1, delay: s.delay, ease: [0.16, 1, 0.3, 1] }}
              >
                <svg viewBox="0 0 10 10" className="-ml-2 -mt-2 size-4" style={{ filter: `drop-shadow(0 0 4px ${s.c})` }}>
                  <path d="M5 0 6.2 3.8 10 5 6.2 6.2 5 10 3.8 6.2 0 5 3.8 3.8Z" fill={s.c} />
                </svg>
              </motion.span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
