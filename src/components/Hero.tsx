"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { ChevronDown, ChevronUp, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Snowfall } from "./xmas/Snowfall";
import { FairyLights } from "./xmas/FairyLights";
import { useChristmas } from "./xmas/Seasonal";
import { SantaIntro } from "./xmas/SantaIntro";

type Slide = {
  word: string;
  tag: string;
  price: string;
  desc: string;
  inner: string;
  outer: string;
  image: string;
  href: string;
  alt: string;
};

/* Backdrop colours are sampled from each campaign image so the photo melts into the stage. */
const slides: Slide[] = [
  {
    word: "DULUX",
    tag: "Premium Interior Matte · 4L",
    price: "From LKR 2,810",
    desc: "Washable luxury matte emulsion engineered for bright, lasting Sri Lankan interiors.",
    inner: "#2a47a6",
    outer: "#0e1d60",
    image: "/images/hero/dulux-hero.webp",
    href: "/shop?b=Dulux",
    alt: "Dulux premium interior matte paint, 4 litres",
  },
  {
    word: "NIPPON",
    tag: "The Coatings Expert · 4L",
    price: "From LKR 2,390",
    desc: "High-coverage silk emulsion with superior anti-fungal protection and rich colour retention.",
    inner: "#a31d27",
    outer: "#5b0a11",
    image: "/images/hero/nippon-hero.webp",
    href: "/shop?b=Nippon%20Paint",
    alt: "Nippon Paint silk emulsion, 4 litres",
  },
  {
    word: "MULTILAC",
    tag: "Luxury Emulsion · 4L",
    price: "From LKR 1,940",
    desc: "Low-VOC, lead-safe interior and exterior finishes crafted for tropical weather.",
    inner: "#737b3d",
    outer: "#393f1b",
    image: "/images/hero/multilac-hero.webp",
    href: "/shop?b=Multilac",
    alt: "Multilac premium emulsion, 4 litres",
  },
  {
    word: "CAUSEWAY",
    tag: "Premium Emulsion · 4L",
    price: "From LKR 2,150",
    desc: "Smooth architectural coverage with vibrant earthy tones and effortless washability.",
    inner: "#963220",
    outer: "#51150b",
    image: "/images/hero/causeway-hero.webp",
    href: "/shop?b=Asian%20Paints%20Causeway",
    alt: "Asian Paints Causeway premium emulsion, 4 litres",
  },
];

const EASE = [0.76, 0, 0.24, 1] as const;
const DURATION = 0.85;
const AUTO_MS = 5500;

export function Hero() {
  const [[index, dir], setState] = useState<[number, 1 | -1]>([0, 1]);
  const [playing, setPlaying] = useState(true);
  const reduce = useReducedMotion();
  const lock = useRef(false);
  const root = useRef<HTMLElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const slide = slides[index];
  const xmas = useChristmas();

  const go = useCallback((d: 1 | -1) => {
    if (lock.current) return;
    lock.current = true;
    setTimeout(() => (lock.current = false), DURATION * 1000);
    setState(([i]) => [(i + d + slides.length) % slides.length, d]);
  }, []);

  // Auto advance
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => go(1), AUTO_MS);
    return () => clearTimeout(t);
  }, [index, playing, go]);

  // Keyboard (only while the hero is on screen)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const r = root.current?.getBoundingClientRect();
      if (!r || r.bottom < 100 || r.top > 100) return;
      if (e.key === "ArrowDown") { e.preventDefault(); go(1); }
      if (e.key === "ArrowUp") { e.preventDefault(); go(-1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  // Wheel: change slide, but let the page scroll on after the last slide / before the first
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let acc = 0;
    let last = 0;
    const onWheel = (e: WheelEvent) => {
      if (window.scrollY > 4) return;
      const d = e.deltaY > 0 ? 1 : -1;
      if (d === 1 && index === slides.length - 1) return;
      if (d === -1 && index === 0) return;
      e.preventDefault();
      const now = performance.now();
      if (now - last > 400) acc = 0;
      last = now;
      acc += Math.abs(e.deltaY);
      if (acc > 40) { acc = 0; go(d as 1 | -1); }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [go, index]);

  // Mouse parallax (desktop only)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const packX = useTransform(sx, (v) => v * 12);
  const packY = useTransform(sy, (v) => v * 12);
  const textX = useTransform(sx, (v) => v * -12);
  const textY = useTransform(sy, (v) => v * -12);

  const onMove = (e: React.MouseEvent) => {
    if (reduce || window.matchMedia("(pointer: coarse)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };

  const vertical = (from: number) => (reduce ? { opacity: 0 } : { y: `${from * 105}%`, opacity: 0, scale: from > 0 ? 0.9 : 0.88 });

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label="Featured paint brands"
      className="relative h-svh min-h-[640px] max-h-[960px] w-full overflow-hidden text-white"
      onMouseMove={onMove}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
      onTouchEnd={(e) => {
        if (!touch.current) return;
        const dx = e.changedTouches[0].clientX - touch.current.x;
        const dy = e.changedTouches[0].clientY - touch.current.y;
        touch.current = null;
        const m = Math.abs(dx) > Math.abs(dy) ? dx : dy;
        if (Math.abs(m) > 50) go(m < 0 ? 1 : -1);
      }}
    >
      {/* Colour wash */}
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.word + "-bg"}
          className="absolute inset-0"
          style={{ background: `radial-gradient(circle at 50% 48%, ${slide.inner} 0%, ${slide.outer} 100%)` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
      </AnimatePresence>

      {xmas && (
        <>
          <Snowfall paused={!playing} density={90} className="z-[15]" />
          <SantaIntro />
          <FairyLights bulbs={34} className="absolute inset-x-0 top-[68px] z-[25] text-white sm:top-[72px]" />
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="absolute left-1/2 top-[118px] z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] backdrop-blur-md sm:text-[11px]"
          >
            <span className="text-shimmer">✦ Merry Christmas<span className="hidden sm:inline"> · Festive offers island-wide</span> ✦</span>
          </motion.div>
        </>
      )}

      {/* Stage: headline (z-10) behind the pack (z-20) */}
      <div className="absolute inset-0 flex items-center justify-center pt-10 pb-40 md:pb-16">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={slide.word}
            custom={dir}
            className="absolute inset-0 flex items-center justify-center"
            initial="enter"
            animate="center"
            exit="exit"
          >
            <motion.h1
              aria-hidden
              style={{ x: textX, y: textY, ["--fs" as string]: `${Math.min(27, 104 / (slide.word.length * 0.72))}vw` }}
              className="pointer-events-none absolute z-10 select-none whitespace-nowrap font-sans text-[length:var(--fs)] font-black uppercase leading-none tracking-[-0.04em] text-white max-md:-translate-y-10 md:text-[clamp(3.6rem,13vw,12rem)]"
              variants={{
                enter: (d: number) => (reduce ? { opacity: 0 } : { y: d * 160, opacity: 0 }),
                center: { y: 0, opacity: 1, transition: { duration: DURATION, ease: EASE } },
                exit: (d: number) => (reduce ? { opacity: 0 } : { y: d * -160, opacity: 0, transition: { duration: DURATION * 0.9, ease: EASE } }),
              }}
            >
              {slide.word}
            </motion.h1>

            <motion.div
              className="relative z-20 aspect-[16/9] w-[min(132vw,1320px)] max-md:w-[300vw] max-md:-translate-y-10"
              style={{ x: packX, y: packY }}
              variants={{
                enter: (d: number) => vertical(d),
                center: { y: 0, opacity: 1, scale: 1, transition: { duration: DURATION, ease: EASE, delay: 0.06 } },
                exit: (d: number) => ({ ...vertical(-d), transition: { duration: DURATION, ease: EASE } }),
              }}
            >
              <motion.div
                className="absolute inset-0"
                animate={playing && !reduce ? { y: [-8, 8, -8] } : { y: 0 }}
                transition={playing && !reduce ? { duration: 5.5, repeat: Infinity, ease: "easeInOut" } : { duration: 0.4 }}
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 768px) 300vw, 1320px"
                  className="object-cover"
                  style={{
                    WebkitMaskImage: "radial-gradient(ellipse 27% 47% at 50% 52%, #000 62%, transparent 100%)",
                    maskImage: "radial-gradient(ellipse 27% 47% at 50% 52%, #000 62%, transparent 100%)",
                  }}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom-left copy */}
      <div className="absolute inset-x-0 bottom-0 z-30">
        <div className="container-x flex items-end justify-between gap-6 pb-8 sm:pb-12">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={slide.word + "-copy"}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.45, delay: 0.12 } }}
              exit={{ opacity: 0, y: -10, transition: { duration: 0.25 } }}
              className="max-w-sm"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">{slide.tag}</p>
              <div className="mt-3 flex items-center gap-4">
                <Link href={slide.href} className="btn bg-white text-ink transition-transform hover:scale-105">Buy Now</Link>
                <span className="text-sm font-semibold tabular-nums tracking-wide">{slide.price}</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/85">{slide.desc}</p>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex shrink-0 flex-col items-center gap-2.5">
            <span className="mb-1 text-[11px] font-semibold tabular-nums tracking-widest text-white/80" aria-live="polite">
              {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
            <div className="relative h-10 w-px bg-white/25" aria-hidden>
              <motion.span className="absolute inset-x-0 top-0 bg-white" animate={{ height: `${((index + 1) / slides.length) * 100}%` }} transition={{ duration: 0.6, ease: EASE }} />
            </div>
            {[
              { label: "Previous slide", icon: <ChevronUp className="size-4" />, on: () => go(-1) },
              { label: "Next slide", icon: <ChevronDown className="size-4" />, on: () => go(1) },
              { label: playing ? "Pause" : "Play", icon: playing ? <Pause className="size-4" /> : <Play className="size-4" />, on: () => setPlaying((p) => !p) },
            ].map((b) => (
              <button
                key={b.label}
                onClick={b.on}
                aria-label={b.label}
                className="grid size-11 place-items-center rounded-full border border-white/35 bg-white/10 backdrop-blur-md transition-colors hover:bg-white hover:text-ink"
              >
                {b.icon}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
