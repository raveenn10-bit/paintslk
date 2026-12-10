"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { isChristmasSeason } from "@/lib/season";

const WALK = "/images/santa-walk.webp";

function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

type Run = { id: number; url: string; side: "left" | "right" };
type Phase = "walk" | "rest" | "poof";

/**
 * Christmas: every time a new `[data-santa]` section scrolls into view, Santa walks in
 * at the bottom of the screen — alternating from the left and the right — pauses,
 * then vanishes in a magic puff of smoke. One appearance per section per page view.
 */
export function SantaTour() {
  const [run, setRun] = useState<Run | null>(null);
  const [phase, setPhase] = useState<Phase>("walk");
  const blob = useRef<Blob | null>(null);
  const busy = useRef(false);
  const count = useRef(0);
  const queue = useRef<Element[]>([]);

  useEffect(() => {
    if (!isChristmasSeason() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let alive = true;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const seen = new WeakSet<Element>();

    const play = () => {
      if (busy.current || !blob.current || !queue.current.length || !alive) return;
      queue.current.shift();
      busy.current = true;
      const side = count.current++ % 2 === 0 ? "left" : "right";
      const url = URL.createObjectURL(blob.current); // fresh URL restarts the one-shot animation
      setPhase("walk");
      setRun({ id: count.current, url, side });
      timers.push(setTimeout(() => setPhase("rest"), 2500));
      timers.push(setTimeout(() => setPhase("poof"), 3500));
      timers.push(
        setTimeout(() => {
          setRun(null);
          URL.revokeObjectURL(url);
          timers.push(setTimeout(() => { busy.current = false; play(); }, 700));
        }, 5900),
      );
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !seen.has(e.target)) {
            seen.add(e.target);
            queue.current = [e.target]; // only the latest section matters
            play();
          }
        }
      },
      { threshold: 0.35 },
    );

    fetch(WALK)
      .then((r) => r.blob())
      .then((b) => {
        if (!alive) return;
        blob.current = b;
        timers.push(setTimeout(() => {
          document.querySelectorAll("[data-santa]").forEach((el) => io.observe(el));
        }, 1200));
      })
      .catch(() => {});

    return () => {
      alive = false;
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  const puffs = useMemo(
    () => Array.from({ length: 14 }, (_, i) => ({
      x: (rand(i + 1) - 0.5) * 70, rise: 40 + rand(i + 20) * 110, size: 32 + rand(i + 40) * 42,
      delay: rand(i + 60) * 0.4, dur: 1.3 + rand(i + 80) * 0.8, tint: rand(i + 100) > 0.7 ? "255,236,200" : "255,255,255",
    })),
    [],
  );
  const sparks = useMemo(
    () => Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      const d = 55 + rand(i + 9) * 60;
      return { x: Math.cos(a) * d, y: Math.sin(a) * d - 40, delay: 0.25 + rand(i + 11) * 0.3, c: ["#ffd166", "#ffffff", "#ff8fd1", "#6ec6ff"][i % 4] };
    }),
    [],
  );

  const poof = phase === "poof";
  const right = run?.side === "right";

  return (
    <AnimatePresence>
      {run && (
        <motion.div
          key={run.id}
          aria-hidden
          className={`pointer-events-none fixed bottom-0 z-[45] h-[150px] md:h-[min(36vh,320px)] ${right ? "right-0 md:right-[2vw]" : "left-0 md:left-[2vw]"}`}
          initial={{ x: right ? "38%" : "-38%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ x: { duration: 1.7, ease: [0.22, 0.61, 0.36, 1] }, opacity: { duration: 0.4 } }}
        >
          <div className="relative h-full" style={{ transform: right ? "scaleX(-1)" : undefined }}>
            <motion.span
              className="absolute bottom-[1%] left-[60%] h-[5%] w-[55%] -translate-x-1/2 rounded-[50%] bg-black/35 blur-md"
              animate={{ opacity: poof ? 0 : 1, scaleX: poof ? 0.2 : 1 }}
              transition={{ duration: 0.8, delay: poof ? 0.4 : 0 }}
            />
            <motion.img
              src={run.url}
              alt=""
              draggable={false}
              className="relative h-full w-auto select-none drop-shadow-[0_14px_24px_rgba(0,0,0,0.3)]"
              style={{ transformOrigin: "60% 90%" }}
              animate={poof
                ? { opacity: [1, 1, 0], scale: [1, 1.04, 0.82], y: [0, -6, -18], filter: ["blur(0px) brightness(1)", "blur(1px) brightness(1.6)", "blur(10px) brightness(2.2)"] }
                : { opacity: 1, scale: 1, y: 0, filter: "blur(0px) brightness(1)" }}
              transition={poof ? { duration: 1.1, delay: 0.35, times: [0, 0.35, 1], ease: "easeIn" } : { duration: 0.3 }}
            />
            {poof && (
              <div className="absolute inset-0">
                <motion.span
                  className="absolute bottom-0 left-[60%] h-[10%] w-[70%] -translate-x-1/2 rounded-[50%] border-2 border-[#ffe7a8]"
                  style={{ boxShadow: "0 0 24px 6px rgba(255,215,130,.55)" }}
                  initial={{ scale: 0.2, opacity: 0 }}
                  animate={{ scale: [0.2, 1.4, 1.9], opacity: [0, 1, 0] }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                />
                {puffs.map((p, i) => (
                  <motion.span
                    key={i}
                    className="absolute bottom-0 rounded-full"
                    style={{
                      left: `calc(60% + ${p.x}%)`, width: `${p.size}%`, aspectRatio: "1", translate: "-50% 50%", filter: "blur(6px)",
                      background: `radial-gradient(circle at 40% 40%, rgba(${p.tint},.95) 0%, rgba(${p.tint},.55) 35%, rgba(${p.tint},0) 70%)`,
                    }}
                    initial={{ opacity: 0, scale: 0.2, y: "0%" }}
                    animate={{ opacity: [0, 0.95, 0.85, 0], scale: [0.2, 1.1, 1.6, 2.1], y: ["0%", `-${p.rise * 0.5}%`, `-${p.rise}%`, `-${p.rise * 1.4}%`] }}
                    transition={{ duration: p.dur, delay: p.delay, times: [0, 0.25, 0.6, 1], ease: "easeOut" }}
                  />
                ))}
                {sparks.map((s, i) => (
                  <motion.span
                    key={`s${i}`}
                    className="absolute left-[60%] top-[55%] block"
                    initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                    animate={{ x: s.x, y: s.y, scale: [0, 1.2, 0], opacity: [0, 1, 0], rotate: 220 }}
                    transition={{ duration: 1.1, delay: s.delay, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <svg viewBox="0 0 10 10" className="-ml-2 -mt-2 size-4" style={{ filter: `drop-shadow(0 0 4px ${s.c})` }}>
                      <path d="M5 0 6.2 3.8 10 5 6.2 6.2 5 10 3.8 6.2 0 5 3.8 3.8Z" fill={s.c} />
                    </svg>
                  </motion.span>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
