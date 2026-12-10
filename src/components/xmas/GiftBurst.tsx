"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const bits = ["#B3202A", "#1F5A3D", "#D4A537", "#ffffff", "#2F7A54", "#ff8fd1", "#6ec6ff", "#D4A537"];

/** Small burst of stars and snow from the cart button whenever the count goes up. */
export function GiftBurst({ count }: { count: number }) {
  const prev = useRef(count);
  const [key, setKey] = useState(0);
  useEffect(() => {
    if (count > prev.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) setKey((k) => k + 1);
    prev.current = count;
  }, [count]);

  return (
    <AnimatePresence>
      {key > 0 && (
        <span key={key} className="pointer-events-none absolute inset-0" aria-hidden>
          {bits.map((c, i) => {
            const a = (i / bits.length) * Math.PI * 2;
            return (
              <motion.span
                key={i}
                className="absolute left-1/2 top-1/2 block"
                initial={{ x: 0, y: 0, scale: 0.4, opacity: 1, rotate: 0 }}
                animate={{ x: Math.cos(a) * 34, y: Math.sin(a) * 34 + 6, scale: 1, opacity: 0, rotate: 180 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                <svg viewBox="0 0 10 10" className="-ml-1.5 -mt-1.5 size-3"><path d="M5 0 6.2 3.8 10 5 6.2 6.2 5 10 3.8 6.2 0 5 3.8 3.8Z" fill={c} /></svg>
              </motion.span>
            );
          })}
        </span>
      )}
    </AnimatePresence>
  );
}
