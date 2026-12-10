"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useChristmas } from "./Seasonal";
import { Snowfall } from "./Snowfall";
import { FairyLights } from "./FairyLights";

const shades = [
  { name: "Pine Needle", hex: "#1F5A3D", note: "Deep, calm green for feature walls" },
  { name: "Cranberry", hex: "#9E1B2A", note: "Rich festive red for doors & accents" },
  { name: "Gilded Gold", hex: "#C9962E", note: "Warm metallic for trims and frames" },
  { name: "First Snow", hex: "#F3EEE4", note: "Soft white to brighten every room" },
];

/** Hanging bauble that swings on its string. */
function Bauble({ color, x, len, delay }: { color: string; x: string; len: number; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <div className="pointer-events-none absolute top-0 origin-top" style={{ left: x, animation: reduce ? undefined : `sway ${3.6 + delay}s ease-in-out ${delay}s infinite` }} aria-hidden>
      <div className="mx-auto w-px bg-white/40" style={{ height: len }} />
      <div className="mx-auto -mt-px h-2 w-3 rounded-t-sm bg-[#d4a537]" />
      <div className="relative size-10 rounded-full shadow-[inset_-6px_-8px_14px_rgba(0,0,0,.35)]" style={{ background: color }}>
        <span className="absolute left-2 top-2 size-2.5 rounded-full bg-white/60 blur-[1px]" />
      </div>
    </div>
  );
}

export function ChristmasEdit() {
  const on = useChristmas();
  const reduce = useReducedMotion();
  if (!on) return null;

  return (
    <section className="relative overflow-hidden bg-[#0f2a1e] text-[#f3eee4]" aria-labelledby="xmas-title">
      <Snowfall density={55} />
      <FairyLights bulbs={30} className="absolute inset-x-0 top-0 text-[#f3eee4]" />
      <div className="hidden md:block">
        <Bauble color="#9E1B2A" x="7%" len={70} delay={0} />
        <Bauble color="#C9962E" x="15%" len={120} delay={0.6} />
        <Bauble color="#2F7A54" x="86%" len={90} delay={0.3} />
        <Bauble color="#9E1B2A" x="93%" len={140} delay={0.9} />
      </div>

      <div className="container-x relative py-24 sm:py-32">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-[#f3eee4]/60">The Christmas Colour Edit</p>
          <h2 id="xmas-title" className="display mt-4 text-6xl sm:text-8xl">
            Paint the <span className="text-shimmer italic">season</span> in.
          </h2>
          {/* Brush stroke that paints itself under the headline */}
          <svg viewBox="0 0 600 40" className="mx-auto mt-2 h-6 w-72 sm:w-96" aria-hidden>
            <motion.path
              d="M8 26 C 120 8, 240 34, 340 18 S 520 12, 592 22"
              fill="none" stroke="#9E1B2A" strokeWidth="10" strokeLinecap="round"
              initial={(reduce ? false : { pathLength: 0 }) as never} whileInView={{ pathLength: 1 } as never} viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1], delay: 0.3 }}
            />
          </svg>
          <p className="mx-auto mt-6 max-w-lg text-[#f3eee4]/75">Four shades our painters reach for every December. Refresh a room before the family arrives — delivered island-wide in time for the holidays.</p>
        </motion.div>

        <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {shades.map((s, i) => (
            <motion.div
              key={s.hex}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, rotate: i % 2 ? 4 : -4 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: 0.15 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={reduce ? undefined : { y: -10, rotate: i % 2 ? 1.5 : -1.5 }}
              className="group rounded-2xl bg-[#f3eee4] p-3 text-ink shadow-xl shadow-black/30"
            >
              {/* Paint pours down the chip on hover */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl" style={{ background: s.hex }}>
                <span className="absolute inset-x-0 top-0 h-0 origin-top transition-[height] duration-700 ease-[cubic-bezier(.65,0,.35,1)] group-hover:h-full" style={{ background: `linear-gradient(${s.hex}, color-mix(in srgb, ${s.hex} 70%, #000))` }} />
                <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-6 w-full opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden>
                  <path d="M0 0 H100 V6 C92 6 92 16 86 16 C80 16 80 6 72 6 C64 6 66 12 58 12 C50 12 52 6 40 6 C30 6 32 18 24 18 C16 18 18 6 10 6 C4 6 4 10 0 10 Z" fill={s.hex} />
                </svg>
              </div>
              <div className="px-1 pb-1 pt-3">
                <p className="display text-2xl">{s.name}</p>
                <p className="mt-0.5 text-xs text-mute">{s.note}</p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-mute">{s.hex}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-3">
          <Link href="/shop?sort=discount" className="btn bg-[#9E1B2A] text-white hover:bg-[#7A1621]">Shop Christmas offers</Link>
          <Link href="/colour-studio" className="btn border border-[#f3eee4]/30 hover:border-[#f3eee4]">Try these colours</Link>
        </div>
      </div>
    </section>
  );
}
