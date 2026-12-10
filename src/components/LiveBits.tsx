"use client";

import Link from "next/link";
import { motion, useScroll, useSpring } from "motion/react";
import { formatLKR, type Product } from "@/lib/catalog";
import { T } from "@/lib/i18n";

/** Thin brand-coloured reading progress bar at the very top. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX: x }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-[linear-gradient(90deg,#e4007c,#f39200,#ffd000,#3aaa35,#0097d7,#6c2c91)]"
    />
  );
}

/** Running ticker of real catalogue offers with a pulsing live dot. */
export function DealsTicker({ items }: { items: Product[] }) {
  const row = [...items, ...items];
  return (
    <section aria-label="Live offers" className="flex items-stretch overflow-hidden border-y border-line bg-white">
      <div className="z-10 flex shrink-0 items-center gap-2 bg-ink px-4 text-[11px] font-bold uppercase tracking-[0.18em] text-white sm:px-6">
        <span className="relative flex size-2.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#3aaa35] opacity-75" />
          <span className="relative inline-flex size-2.5 rounded-full bg-[#3aaa35]" />
        </span>
        <T k="live" />
      </div>
      <div className="relative flex-1 overflow-hidden py-3.5">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap pl-6 hover:[animation-play-state:paused]">
          {row.map((p, i) => (
            <Link key={i} href={`/product/${p.slug}`} className="flex items-center gap-2 text-sm hover:text-accent">
              <span className="rounded bg-accent px-1.5 py-0.5 text-[11px] font-bold text-white">−{p.discount}%</span>
              <span className="font-medium">{p.name}</span>
              <span className="text-mute">{formatLKR(p.price)}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
