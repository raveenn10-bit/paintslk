"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { useEffect, useState } from "react";

const WALK = "/images/santa-walk.webp";
const STILL = "/images/santa-still.webp";
const KEY = "paintslk-santa-closed";

/**
 * Cinematic Christmas entrance: Santa (keyed from green screen, transparent WebP)
 * walks in from the left edge of the hero, settles in front of the brand word,
 * and a speech bubble pops up with the seasonal offer.
 */
export function SantaIntro() {
  const reduce = useReducedMotion();
  const [src, setSrc] = useState<string | null>(null);
  const [phase, setPhase] = useState<"idle" | "walk" | "rest" | "gone">("idle");

  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY)) return setPhase("gone");
    } catch {}
    if (reduce) {
      setSrc(STILL);
      setPhase("rest");
      return;
    }
    let url: string | null = null;
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    // Fetch as a fresh blob so the one-shot animation always starts from frame 1 when shown.
    fetch(WALK)
      .then((r) => r.blob())
      .then((b) => {
        if (cancelled) return;
        url = URL.createObjectURL(b);
        timers.push(
          setTimeout(() => {
            setSrc(url);
            setPhase("walk");
            timers.push(setTimeout(() => setPhase("rest"), 2600));
          }, 1400),
        );
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      if (url) URL.revokeObjectURL(url);
    };
  }, [reduce]);

  const close = () => {
    setPhase("gone");
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
  };

  return (
    <AnimatePresence>
      {src && phase !== "gone" && (
        <motion.div
          key="santa"
          className="pointer-events-none absolute bottom-[24%] left-0 z-[25] h-[150px] sm:left-[1vw] md:bottom-[20%] md:h-[min(44vh,400px)]"
          initial={reduce ? { opacity: 0 } : { x: "-38%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.92, filter: "blur(6px)", transition: { duration: 0.45 } }}
          transition={{ x: { duration: 1.7, ease: [0.22, 0.61, 0.36, 1] }, opacity: { duration: 0.5 } }}
        >
          {/* Warm stage light behind him */}
          <motion.span
            aria-hidden
            className="absolute left-[60%] top-1/2 -z-10 size-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(255,214,140,.28) 0%, rgba(255,214,140,0) 62%)" }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: phase === "rest" ? 1 : 0.4, scale: 1 }}
            transition={{ duration: 1.4 }}
          />
          {/* Contact shadow */}
          <motion.span
            aria-hidden
            className="absolute bottom-[1%] left-[60%] h-[5%] w-[55%] -translate-x-1/2 rounded-[50%] bg-black/45 blur-md"
            initial={{ opacity: 0, scaleX: 0.5 }}
            animate={{ opacity: phase === "rest" ? 1 : 0.5, scaleX: 1 }}
            transition={{ duration: 1.2 }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt="Santa Claus walking in with Christmas shopping bags"
            className="pointer-events-auto relative h-full w-auto select-none drop-shadow-[0_18px_30px_rgba(0,0,0,0.35)]"
            draggable={false}
          />

          <AnimatePresence>
            {phase === "rest" && (
              <motion.div
                className="pointer-events-auto absolute bottom-[62%] left-[84%] w-max max-w-[160px] origin-bottom-left md:bottom-[78%] md:left-[72%] md:max-w-[260px]"
                initial={{ opacity: 0, scale: 0.5, y: 10, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
              >
                <div className="relative rounded-2xl rounded-bl-sm bg-white px-3 py-2.5 pr-8 md:px-4 md:py-3 md:pr-9 text-ink shadow-2xl shadow-black/30">
                  <p className="font-display text-lg font-semibold leading-none md:text-2xl">Ho ho ho!</p>
                  <p className="mt-1 text-[11px] leading-snug text-ink-2 md:text-[13px]">Christmas paint offers are here.</p>
                  <Link href="/shop?sort=discount" className="mt-2 inline-block text-xs font-bold text-accent underline-offset-4 hover:underline">
                    See the deals →
                  </Link>
                  <button onClick={close} aria-label="Dismiss Santa" className="absolute right-1 top-1 grid size-8 place-items-center rounded-full text-mute hover:bg-paper-2 hover:text-ink">
                    <X className="size-3.5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
