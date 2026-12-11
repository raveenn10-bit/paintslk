"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { useCart } from "./cart";
import { formatLKR, type Product, sortOptions } from "@/lib/catalog";
import { waLink } from "@/lib/site";
import { useT } from "@/lib/i18n";

export function ProductBuy({ p }: { p: Product }) {
  const { add } = useCart();
  const t = useT();
  const attr = p.attrs[0];
  const opts = attr ? sortOptions(attr.options) : [];
  const [opt, setOpt] = useState(opts[0]);
  const [qty, setQty] = useState(1);
  const variable = p.type === "variable";
  const isBase = !variable || opt === opts[0];

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-baseline gap-3">
        {variable && !isBase && <span className="text-sm text-mute">Price on confirmation · range</span>}
        <span className="display text-2xl">
          {variable && !isBase ? `${formatLKR(p.min)} – ${formatLKR(p.max)}` : formatLKR(p.price)}
        </span>
        {isBase && p.regular > p.price && <s className="text-mute">{formatLKR(p.regular)}</s>}
      </div>
      {variable && <p className="mt-1 text-xs text-mute">Shown price is for the smallest size ({opts[0]}). We confirm larger sizes on WhatsApp before dispatch.</p>}

      {opts.length > 0 && (
        <fieldset className="mt-7">
          <legend className="eyebrow mb-3">{attr.name}: <span className="text-ink">{opt}</span></legend>
          <div className="flex flex-wrap gap-2">
            {opts.map((o) => (
              <button key={o} type="button" aria-pressed={o === opt} onClick={() => setOpt(o)} className="chip min-w-16 justify-center">{o}</button>
            ))}
          </div>
        </fieldset>
      )}

      <div className="mt-7 flex flex-wrap gap-3">
        <div className="flex items-center rounded-full border border-line bg-white">
          <button className="grid size-11 place-items-center" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus className="size-4" /></button>
          <span className="w-8 text-center tabular-nums" aria-live="polite">{qty}</span>
          <button className="grid size-11 place-items-center" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(99, q + 1))}><Plus className="size-4" /></button>
        </div>
        <button
          disabled={!p.inStock}
          onClick={() => add({ id: p.id, slug: p.slug, name: p.name, image: p.images[0], option: opt, unitPrice: isBase ? p.price : p.min, priceIsFrom: variable && !isBase }, qty)}
          className="btn-ink flex-1"
        >
          {p.inStock ? t("buy.add") : "Out of stock"}
        </button>
      </div>
      <a href={waLink(`Hi Harsh Apex Projects, I'm interested in ${p.name}${opt ? ` (${opt})` : ""} × ${qty}. Is it available?`)} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-3 w-full">
        {p.inStock ? t("buy.ask") : "Notify me on WhatsApp"}
      </a>
    </div>
  );
}
