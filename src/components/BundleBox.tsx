"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Plus } from "lucide-react";
import { useState } from "react";
import { useCart } from "./cart";
import { formatLKR, type Product, sortOptions } from "@/lib/catalog";
import { useT } from "@/lib/i18n";

export function BundleBox({ main, extras }: { main: Product; extras: Product[] }) {
  const t = useT();
  const { add } = useCart();
  const items = [main, ...extras];
  const [picked, setPicked] = useState(() => new Set(items.map((p) => p.id)));
  const total = items.filter((p) => picked.has(p.id)).reduce((s, p) => s + p.price, 0);
  const toggle = (id: number) => setPicked((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });

  return (
    <section className="mt-20 rounded-3xl border border-line bg-white p-5 sm:p-8">
      <h2 className="display text-2xl sm:text-3xl">{t("bundle.title")}</h2>
      <p className="mt-1 text-sm text-mute">{t("bundle.text")}</p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        {items.map((p, i) => (
          <div key={p.id} className="flex items-center gap-3">
            {i > 0 && <Plus className="size-4 text-mute" />}
            <button
              onClick={() => toggle(p.id)}
              aria-pressed={picked.has(p.id)}
              className={`relative size-24 overflow-hidden rounded-2xl bg-paper ring-2 transition-all sm:size-28 ${picked.has(p.id) ? "ring-ink" : "opacity-40 ring-transparent"}`}
              aria-label={`${picked.has(p.id) ? "Remove" : "Add"} ${p.name}`}
            >
              {p.images[0] && <Image src={p.images[0]} alt="" fill sizes="112px" className="object-contain p-2" />}
              {picked.has(p.id) && <span className="absolute right-1.5 top-1.5 grid size-5 place-items-center rounded-full bg-ink text-white"><Check className="size-3" /></span>}
            </button>
          </div>
        ))}
      </div>
      <ul className="mt-6 space-y-2 text-sm">
        {items.map((p) => (
          <li key={p.id} className={`flex justify-between gap-4 ${picked.has(p.id) ? "" : "text-mute line-through"}`}>
            <Link href={`/product/${p.slug}`} className="line-clamp-1 hover:text-accent">{p.name}</Link>
            <span className="shrink-0 tabular-nums">{p.type === "variable" && <span className="text-mute">{t("card.from")} </span>}{formatLKR(p.price)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
        <p className="text-lg font-extrabold tabular-nums">{formatLKR(total)}</p>
        <button
          disabled={!picked.size}
          onClick={() => items.filter((p) => picked.has(p.id) && p.inStock).forEach((p) =>
            add({ id: p.id, slug: p.slug, name: p.name, image: p.images[0], option: p.attrs[0] ? sortOptions(p.attrs[0].options)[0] : undefined, unitPrice: p.price, priceIsFrom: p.type === "variable" }))}
          className="btn-ink"
        >
          {t("bundle.add")} ({picked.size})
        </button>
      </div>
    </section>
  );
}
