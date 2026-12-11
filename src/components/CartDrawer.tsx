"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useEffect } from "react";
import { useCart } from "./cart";
import { formatLKR } from "@/lib/catalog";
import { waLink } from "@/lib/site";
import { useT } from "@/lib/i18n";

export function CartDrawer() {
  const t = useT();
  const { lines, open, setOpen, setQty, remove, subtotal, hasEstimates, count } = useCart();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  const orderText = () =>
    [
      "Hello Harsh Apex Projects, I would like to order:",
      "",
      ...lines.map((l, i) => `${i + 1}. ${l.name}${l.option ? ` (${l.option})` : ""} × ${l.qty}`),
      "",
      `Estimated total: ${formatLKR(subtotal)}${hasEstimates ? " (some sizes to be confirmed)" : ""}`,
      "",
      "Name:",
      "Delivery address:",
    ].join("\n");

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Shopping cart">
          <motion.button
            aria-label="Close cart"
            className="absolute inset-0 bg-ink/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-paper shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", ease: [0.16, 1, 0.3, 1], duration: 0.45 }}
          >
            <header className="flex items-center justify-between border-b border-line px-6 py-5">
              <div>
                <p className="eyebrow">{t("cart.title")}</p>
                <h2 className="display text-xl">{count} {count === 1 ? "item" : "items"}</h2>
              </div>
              <button onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-full hover:bg-paper-2" aria-label="Close cart">
                <X className="size-5" />
              </button>
            </header>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <ShoppingBag className="size-10 text-mute" strokeWidth={1.25} />
                <p className="display text-xl">{t("cart.empty")}</p>
                <p className="text-sm text-mute">Browse 250+ paints, primers and tools from Sri Lanka&apos;s leading brands.</p>
                <Link href="/shop" onClick={() => setOpen(false)} className="btn-ink mt-2">{t("cart.start")}</Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
                  {lines.map((l) => (
                    <li key={l.key} className="flex gap-4 py-5">
                      <Link href={`/product/${l.slug}`} onClick={() => setOpen(false)} className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-white">
                        {l.image && <Image src={l.image} alt={l.name} fill sizes="80px" className="object-contain p-1.5" />}
                      </Link>
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 text-sm font-semibold leading-snug">{l.name}</p>
                        {l.option && <p className="mt-0.5 text-xs text-mute">Size: {l.option}</p>}
                        <p className="mt-1 text-sm">
                          {l.priceIsFrom && <span className="text-mute">from </span>}
                          {formatLKR(l.unitPrice)}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <div className="flex items-center rounded-full border border-line">
                            <button className="grid size-9 place-items-center" aria-label="Decrease quantity" onClick={() => setQty(l.key, l.qty - 1)}><Minus className="size-3.5" /></button>
                            <span className="w-6 text-center text-sm tabular-nums" aria-live="polite">{l.qty}</span>
                            <button className="grid size-9 place-items-center" aria-label="Increase quantity" onClick={() => setQty(l.key, l.qty + 1)}><Plus className="size-3.5" /></button>
                          </div>
                          <button onClick={() => remove(l.key)} className="ml-auto grid size-9 place-items-center rounded-full text-mute hover:text-accent" aria-label={`Remove ${l.name}`}>
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <footer className="border-t border-line bg-white/60 px-6 py-5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm text-mute">{t("cart.sub")}</span>
                    <span className="display text-xl">{formatLKR(subtotal)}</span>
                  </div>
                  {hasEstimates && <p className="mt-1 text-xs text-mute">Larger tin sizes are priced on confirmation. We&apos;ll confirm the final total on WhatsApp.</p>}
                  <a href={waLink(orderText())} target="_blank" rel="noopener noreferrer" className="btn-accent mt-4 w-full">
                    {t("cart.order")}
                  </a>
                  <p className="mt-3 text-center text-xs text-mute">Island-wide delivery · Pay with KOKO in 3 instalments</p>
                </footer>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
