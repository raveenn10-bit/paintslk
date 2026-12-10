"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export function ProductGallery({ images, name, discount }: { images: string[]; name: string; discount: number }) {
  const [i, setI] = useState(0);
  return (
    <div className="lg:sticky lg:top-28 lg:self-start">
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-white ring-1 ring-line/70">
        <AnimatePresence mode="wait">
          {images[i] && (
            <motion.div key={images[i]} className="absolute inset-0" initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
              <Image src={images[i]} alt={name} fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-contain p-8 sm:p-12" />
            </motion.div>
          )}
        </AnimatePresence>
        {discount > 0 && <span className="absolute left-5 top-5 rounded-full bg-accent px-3 py-1.5 text-xs font-bold text-white">Save {discount}%</span>}
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex gap-3">
          {images.slice(0, 5).map((src, k) => (
            <button key={src} onClick={() => setI(k)} aria-label={`Show image ${k + 1}`} aria-pressed={k === i} className={`relative size-20 overflow-hidden rounded-xl bg-white ring-2 ${k === i ? "ring-ink" : "ring-transparent"}`}>
              <Image src={src} alt="" fill sizes="80px" className="object-contain p-1.5" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
