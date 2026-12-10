"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { useCart } from "./cart";
import { WishButton } from "./Lists";
import { displayBrand, formatLKR, type Product, sortOptions } from "@/lib/catalog";
import { useT } from "@/lib/i18n";

export function ProductCard({ p }: { p: Product }) {
  const { add } = useCart();
  const t = useT();
  const opts = p.attrs[0] ? sortOptions(p.attrs[0].options) : [];
  const from = p.type === "variable";

  return (
    <article className="group relative flex flex-col">
      <div className="relative">
        <Link href={`/product/${p.slug}`} className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-white ring-1 ring-line/70 transition-shadow group-hover:shadow-xl group-hover:shadow-black/5">
          {p.images[0] ? (
            <Image src={p.images[0]} alt={p.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" loading="lazy"
              className="object-contain p-5 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]" />
          ) : (
            <span className="absolute inset-0 grid place-items-center text-sm text-mute">No image</span>
          )}
          <span className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
            {p.discount > 0 && <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold text-white">−{p.discount}%</span>}
            {!p.inStock && <span className="rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-white">Out of stock</span>}
          </span>
        </Link>
        <WishButton id={p.id} name={p.name} className="absolute right-3 top-3" />
        {p.inStock && (
          <button
            onClick={() => add({ id: p.id, slug: p.slug, name: p.name, image: p.images[0], option: opts[0], unitPrice: p.price, priceIsFrom: from })}
            className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-full bg-ink text-paper shadow-md transition-all hover:bg-accent sm:translate-y-1 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 focus-visible:opacity-100"
            aria-label={`${t("card.add")}: ${p.name}${opts[0] ? ` (${opts[0]})` : ""}`}
          >
            <Plus className="size-4" />
          </button>
        )}
      </div>
      <div className="mt-3.5 px-0.5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-mute">{displayBrand(p.brand)}</p>
        <Link href={`/product/${p.slug}`} className="mt-1 line-clamp-2 text-[15px] font-semibold leading-snug hover:text-accent">{p.name}</Link>
        <p className="mt-1.5 flex items-baseline gap-2 text-sm">
          {from && <span className="text-mute">{t("card.from")}</span>}
          <span className="font-bold">{formatLKR(p.price)}</span>
          {p.regular > p.price && <s className="text-xs text-mute">{formatLKR(p.regular)}</s>}
        </p>
        {opts.length > 1 && <p className="mt-1 text-xs text-mute">{opts.length} sizes · {opts[0]}–{opts[opts.length - 1]}</p>}
      </div>
    </article>
  );
}
