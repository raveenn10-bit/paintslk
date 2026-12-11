"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Menu, Phone, Search, ShoppingBag, X } from "lucide-react";
import { LangToggle, useT, type Key } from "@/lib/i18n";
import { WISH, useIdList } from "@/lib/lists";
import { useEffect, useState } from "react";
import { useCart } from "./cart";
import { GiftBurst } from "./xmas/GiftBurst";
import { useChristmas } from "./xmas/Seasonal";
import { collections } from "@/lib/catalog";
import { site, waLink } from "@/lib/site";

const nav: { href: string; k: Key }[] = [
  { href: "/shop", k: "nav.shop" },
  { href: "/colour-studio", k: "nav.studio" },
  { href: "/about", k: "nav.about" },
  { href: "/contact", k: "nav.contact" },
];

export function Header() {
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [mega, setMega] = useState(false);
  const [q, setQ] = useState("");
  const pathname = usePathname();
  const router = useRouter();
  const xmas = useChristmas();
  const t = useT();
  const wish = useIdList(WISH);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > (window.location.pathname === "/" ? window.innerHeight * 0.75 : 12));
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    setMenu(false);
    setMega(false);
  }, [pathname]);

  const home = pathname === "/";
  const overlay = home && !scrolled && !mega;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/shop${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`);
    setMenu(false);
  };

  return (
    <>
      <div className={`bg-ink text-paper ${home ? "hidden" : ""}`}>
        <div className="container-x flex h-9 items-center justify-between text-[12px]">
          <p className="truncate">{xmas ? <span className="text-shimmer font-semibold">{t("top.xmas")}</span> : t("top.bar")}</p>
          <a href={site.phoneHref} className="hidden items-center gap-1.5 sm:flex hover:text-white/80">
            <Phone className="size-3.5" /> {site.phone}
          </a>
        </div>
      </div>

      <header
        className={`${home ? "fixed inset-x-0" : "sticky"} top-0 z-50 transition-[background-color,color,border-color] duration-300 ${
          overlay ? "border-b border-transparent bg-transparent text-white" : scrolled || mega ? "border-b border-line bg-paper/95 text-ink backdrop-blur-md" : "border-b border-transparent bg-paper text-ink"
        }`}
        onMouseLeave={() => setMega(false)}
      >
        <div className="container-x flex h-[72px] items-center gap-2 lg:gap-3">
          <button className="grid size-11 place-items-center rounded-full lg:hidden -ml-2" onClick={() => setMenu(true)} aria-label="Open menu">
            <Menu className="size-5" />
          </button>

          <Link href="/" className="mr-auto shrink-0 lg:mr-0" aria-label="Paints.lk home">
            <Image src={overlay ? "/images/paints_logo_white.png" : "/images/paints_logo.png"} alt="Paints.lk — Your Painting Partner" width={638} height={174} priority className="h-9 w-auto sm:h-10" />
          </Link>

          <nav className={`hidden items-center gap-1 rounded-full p-1 lg:flex ${home ? "absolute left-1/2 -translate-x-1/2" : "ml-6"} ${overlay ? "border border-white/25 bg-white/10 backdrop-blur-md" : ""}`} aria-label="Main">
            <button
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${overlay ? "hover:bg-white/15" : "hover:bg-paper-2"} ${mega ? "bg-paper-2" : ""}`}
              onMouseEnter={() => setMega(true)}
              onClick={() => setMega((v) => !v)}
              aria-expanded={mega}
            >
              {t("nav.collections")}
            </button>
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onMouseEnter={() => setMega(false)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${overlay ? "hover:bg-white/15" : "hover:bg-paper-2"} ${pathname === n.href ? "text-accent" : ""}`}
              >
                {t(n.k)}
              </Link>
            ))}
          </nav>

          <form onSubmit={submit} className={`ml-auto hidden w-full max-w-[240px] md:block lg:hidden ${home ? "" : "2xl:block"}`} role="search">
            <label className="relative block">
              <span className="sr-only">Search products</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-mute" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search paints, brands, tools" className={`field h-11 rounded-full pl-11 ${overlay ? "border-white/30 bg-white/10 text-white placeholder:text-white/70 focus:border-white" : "bg-white"}`} />
            </label>
          </form>

          <Link href="/shop" aria-label="Search products" className={`ml-auto hidden size-11 place-items-center rounded-full transition-colors lg:grid ${home ? "" : "2xl:hidden"} ${overlay ? "hover:bg-white/15" : "hover:bg-paper-2"}`}>
            <Search className="size-[18px]" />
          </Link>
          <LangToggle className="hidden lg:flex" />
          <Link href="/wishlist" aria-label={`${t("nav.wishlist")}, ${wish.ids.length}`} className={`relative hidden size-11 place-items-center rounded-full transition-colors sm:grid ${overlay ? "hover:bg-white/15" : "hover:bg-paper-2"}`}>
            <Heart className="size-[18px]" />
            {wish.ids.length > 0 && <span className="absolute right-0.5 top-0.5 grid min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] font-bold leading-4 text-white">{wish.ids.length}</span>}
          </Link>
          <a href={waLink("Hi Paints.lk!")} target="_blank" rel="noopener noreferrer" className={`hidden h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors ${home ? "" : "2xl:flex"} ${overlay ? "bg-white/10 hover:bg-white/20" : "bg-[#25D366] text-white hover:bg-[#1ebe5a]"}`}>
            <Phone className="size-4" /> WhatsApp
          </a>
          <button onClick={() => setOpen(true)} className={`relative grid size-11 place-items-center rounded-full transition-colors md:ml-0 ${overlay ? "bg-white text-ink hover:bg-white/85" : "bg-ink text-paper hover:bg-accent"}`} aria-label={`Open cart, ${count} items`}>
            <ShoppingBag className="size-[18px]" />
            <GiftBurst count={count} />
            {count > 0 && (
              <motion.span key={count} initial={{ scale: 0.4 }} animate={{ scale: 1 }} className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold leading-5 text-white">
                {count}
              </motion.span>
            )}
          </button>
        </div>

        {!overlay && (
          <nav aria-label="Categories" className="border-t border-line/70">
            <div className="container-x flex gap-1 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <Link href="/shop" className="shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-semibold hover:bg-paper-2">{t("nav.all")}</Link>
              {collections.map((c) => (
                <Link key={c.slug} href={`/shop?c=${c.slug}`} className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium text-ink-2 hover:bg-paper-2 hover:text-ink">
                  <span className="size-2.5 rounded-full" style={{ background: c.swatch }} />
                  {c.title}
                </Link>
              ))}
            </div>
          </nav>
        )}

        <AnimatePresence>
          {mega && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="absolute inset-x-0 top-full hidden border-b border-line bg-paper lg:block"
            >
              <div className="container-x grid grid-cols-3 gap-x-10 gap-y-1 py-8">
                {collections.map((c) => (
                  <Link key={c.slug} href={`/shop?c=${c.slug}`} className="group flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-white">
                    <span className="size-10 shrink-0 rounded-lg ring-1 ring-black/5 transition-transform duration-300 group-hover:-rotate-6" style={{ background: c.swatch }} />
                    <span>
                      <span className="block text-sm font-semibold">{c.title}</span>
                      <span className="block text-xs text-mute">{c.blurb}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {menu && (
          <div className="fixed inset-0 z-[80] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
            <motion.button className="absolute inset-0 bg-ink/40" aria-label="Close menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMenu(false)} />
            <motion.div
              className="absolute left-0 top-0 flex h-full w-[86%] max-w-sm flex-col overflow-y-auto bg-paper"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", ease: [0.16, 1, 0.3, 1], duration: 0.4 }}
            >
              <div className="flex items-center justify-between px-5 py-4">
                <Image src="/images/paints_logo.png" alt="Paints.lk" width={638} height={174} className="h-8 w-auto" />
                <button onClick={() => setMenu(false)} className="grid size-11 place-items-center rounded-full" aria-label="Close menu"><X className="size-5" /></button>
              </div>
              <form onSubmit={submit} className="px-5" role="search">
                <label className="relative block">
                  <span className="sr-only">Search products</span>
                  <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-mute" />
                  <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" className="field rounded-full pl-11" />
                </label>
              </form>
              <nav className="mt-4 px-5" aria-label="Mobile">
                {nav.map((n) => (
                  <Link key={n.href} href={n.href} className="display block border-b border-line py-3 text-xl">{t(n.k)}</Link>
                ))}
                <LangToggle className="mt-5 w-max" />
                <p className="eyebrow mt-6 mb-2">{t("nav.collections")}</p>
                {collections.map((c) => (
                  <Link key={c.slug} href={`/shop?c=${c.slug}`} className="flex min-h-11 items-center gap-3 text-[15px]">
                    <span className="size-4 rounded" style={{ background: c.swatch }} /> {c.title}
                  </Link>
                ))}
              </nav>
              <a href={site.phoneHref} className="btn-ink m-5 mt-auto"><Phone className="size-4" /> {site.phone}</a>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
