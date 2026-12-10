"use client";

import { Heart } from "lucide-react";
import { useEffect } from "react";
import { motion } from "motion/react";
import { ProductCard } from "./ProductCard";
import { products } from "@/lib/catalog";
import { RECENT, WISH, useIdList } from "@/lib/lists";
import { T } from "@/lib/i18n";

export function WishButton({ id, name, className = "" }: { id: number; name: string; className?: string }) {
  const { has, toggle } = useIdList(WISH);
  const on = has(id);
  return (
    <motion.button
      whileTap={{ scale: 0.8 }}
      onClick={(e) => { e.preventDefault(); toggle(id); }}
      aria-pressed={on}
      aria-label={on ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      className={`grid size-10 place-items-center rounded-full bg-white/90 shadow-sm backdrop-blur transition-colors hover:text-accent ${on ? "text-accent" : "text-ink-2"} ${className}`}
    >
      <motion.span key={String(on)} initial={{ scale: on ? 0.4 : 1 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 12 }}>
        <Heart className="size-[18px]" fill={on ? "currentColor" : "none"} />
      </motion.span>
    </motion.button>
  );
}

export function TrackView({ id }: { id: number }) {
  const { push } = useIdList(RECENT, 12);
  useEffect(() => { push(id); }, [id, push]);
  return null;
}

export function RecentlyViewed({ exclude }: { exclude?: number }) {
  const { ids } = useIdList(RECENT, 12);
  const list = ids.filter((i) => i !== exclude).map((i) => products.find((p) => p.id === i)).filter(Boolean).slice(0, 4);
  if (!list.length) return null;
  return (
    <section className="mt-20">
      <h2 className="display text-2xl sm:text-3xl"><T k="recent" /></h2>
      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
        {list.map((p) => <ProductCard key={p!.id} p={p!} />)}
      </div>
    </section>
  );
}

export function WishlistGrid() {
  const { ids } = useIdList(WISH);
  const list = ids.map((i) => products.find((p) => p.id === i)).filter(Boolean);
  if (!list.length)
    return (
      <div className="py-20 text-center">
        <Heart className="mx-auto size-10 text-mute" strokeWidth={1.25} />
        <p className="mt-4 text-mute"><T k="wish.empty" /></p>
      </div>
    );
  return (
    <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
      {list.map((p) => <ProductCard key={p!.id} p={p!} />)}
    </div>
  );
}
