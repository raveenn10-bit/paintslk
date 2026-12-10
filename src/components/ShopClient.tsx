"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { motion } from "motion/react";
import { ProductCard } from "./ProductCard";
import { brands, collections, getCollection, inBrand, inCollection, products } from "@/lib/catalog";

const PAGE = 24;
const sorts = [
  { v: "featured", l: "Featured" },
  { v: "discount", l: "Biggest discount" },
  { v: "price-asc", l: "Price: low to high" },
  { v: "price-desc", l: "Price: high to low" },
  { v: "name", l: "Name A–Z" },
];

export function ShopClient() {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const c = sp.get("c") ?? "";
  const b = sp.get("b") ?? "";
  const q = sp.get("q") ?? "";
  const sort = sp.get("sort") ?? "featured";
  const stock = sp.get("stock") === "1";
  const [limit, setLimit] = useState(PAGE);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const set = (k: string, v: string) => {
    const n = new URLSearchParams(sp.toString());
    if (v) n.set(k, v);
    else n.delete(k);
    setLimit(PAGE);
    router.replace(`${pathname}${n.size ? `?${n}` : ""}`, { scroll: false });
  };

  const list = useMemo(() => {
    const col = getCollection(c);
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    const r = products.filter(
      (p) =>
        (!col || inCollection(p, col)) &&
        (!b || inBrand(p, b)) &&
        (!stock || p.inStock) &&
        terms.every((t) => `${p.name} ${p.brand} ${p.cats.join(" ")}`.toLowerCase().includes(t)),
    );
    const s = [...r];
    if (sort === "discount") s.sort((x, y) => y.discount - x.discount);
    else if (sort === "price-asc") s.sort((x, y) => x.price - y.price);
    else if (sort === "price-desc") s.sort((x, y) => y.price - x.price);
    else if (sort === "name") s.sort((x, y) => x.name.localeCompare(y.name));
    else s.sort((x, y) => Number(y.inStock) - Number(x.inStock) || Number(!!y.images[0]) - Number(!!x.images[0]));
    return s;
  }, [c, b, q, sort, stock]);

  const col = getCollection(c);
  const active = [col && { k: "c", l: col.title }, b && { k: "b", l: b }, q && { k: "q", l: `“${q}”` }, stock && { k: "stock", l: "In stock" }].filter(Boolean) as { k: string; l: string }[];

  const Filters = (
    <div className="space-y-8">
      <div>
        <p className="eyebrow mb-3">Collection</p>
        <div className="flex flex-wrap gap-2 lg:flex-col lg:items-start lg:gap-1">
          <button aria-pressed={!c} onClick={() => set("c", "")} className="chip lg:border-0 lg:bg-transparent lg:px-0 lg:aria-pressed:bg-transparent lg:aria-pressed:text-accent">All products</button>
          {collections.map((x) => (
            <button key={x.slug} aria-pressed={c === x.slug} onClick={() => set("c", c === x.slug ? "" : x.slug)} className="chip gap-2 lg:border-0 lg:bg-transparent lg:px-0 lg:aria-pressed:bg-transparent lg:aria-pressed:text-accent">
              <span className="size-3 rounded-sm" style={{ background: x.swatch }} /> {x.title}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="eyebrow mb-3">Brand</p>
        <div className="flex flex-wrap gap-2">
          {brands.map((x) => (
            <button key={x.name} aria-pressed={b === x.name} onClick={() => set("b", b === x.name ? "" : x.name)} className="chip">{x.name}</button>
          ))}
        </div>
      </div>
      <label className="flex min-h-11 items-center gap-3 text-sm font-medium">
        <input type="checkbox" checked={stock} onChange={(e) => set("stock", e.target.checked ? "1" : "")} className="size-5 accent-[var(--color-accent)]" />
        In stock only
      </label>
    </div>
  );

  return (
    <div className="container-x pb-10 pt-10 sm:pt-16">
      <header className="border-b border-line pb-8">
        <p className="eyebrow">Shop</p>
        <h1 className="display mt-2 text-4xl sm:text-6xl">{col?.title ?? (b || "All products")}</h1>
        {col && <p className="mt-3 text-ink-2">{col.blurb}</p>}
        <label className="relative mt-6 block max-w-xl">
          <span className="sr-only">Search products</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-mute" />
          <input key={q} defaultValue={q} autoFocus={!c && !b && !q} onKeyDown={(e) => e.key === "Enter" && set("q", (e.target as HTMLInputElement).value.trim())} onBlur={(e) => e.target.value.trim() !== q && set("q", e.target.value.trim())} placeholder="Search paints, brands, tools…" className="field rounded-full pl-11" />
        </label>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[230px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-28">{Filters}</div>
        </aside>

        <div>
          <div className="flex flex-wrap items-center gap-3">
            <button onClick={() => setFiltersOpen(true)} className="chip gap-2 lg:hidden"><SlidersHorizontal className="size-4" /> Filters</button>
            <p className="text-sm text-mute" aria-live="polite">{list.length} products</p>
            {active.map((a) => (
              <button key={a.k} onClick={() => set(a.k, "")} className="chip gap-1.5 border-ink bg-ink text-paper" aria-label={`Remove filter ${a.l}`}>
                {a.l} <X className="size-3.5" />
              </button>
            ))}
            <label className="ml-auto flex items-center gap-2 text-sm">
              <span className="text-mute">Sort</span>
              <select value={sort} onChange={(e) => set("sort", e.target.value === "featured" ? "" : e.target.value)} className="h-10 rounded-full border border-line bg-white px-3 text-sm">
                {sorts.map((s) => <option key={s.v} value={s.v}>{s.l}</option>)}
              </select>
            </label>
          </div>

          {list.length === 0 ? (
            <div className="py-24 text-center">
              <p className="display text-2xl">No products match.</p>
              <button onClick={() => router.replace(pathname)} className="btn-ink mt-6">Clear filters</button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3">
              {list.slice(0, limit).map((p, i) => (
                <motion.div key={p.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: Math.min(i % PAGE, 11) * 0.03 }}>
                  <ProductCard p={p} />
                </motion.div>
              ))}
            </div>
          )}
          {list.length > limit && (
            <div className="mt-14 flex flex-col items-center gap-3">
              <p className="text-sm text-mute">Showing {limit} of {list.length}</p>
              <button onClick={() => setLimit((l) => l + PAGE)} className="btn-ghost">Load more</button>
            </div>
          )}
        </div>
      </div>

      {filtersOpen && (
        <div className="fixed inset-0 z-[80] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button className="absolute inset-0 bg-ink/40" aria-label="Close filters" onClick={() => setFiltersOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[85svh] overflow-y-auto rounded-t-3xl bg-paper p-6">
            <div className="mb-6 flex items-center justify-between">
              <p className="display text-xl">Filters</p>
              <button onClick={() => setFiltersOpen(false)} className="grid size-11 place-items-center rounded-full" aria-label="Close filters"><X className="size-5" /></button>
            </div>
            {Filters}
            <button onClick={() => setFiltersOpen(false)} className="btn-ink mt-8 w-full">Show {list.length} products</button>
          </div>
        </div>
      )}
    </div>
  );
}
