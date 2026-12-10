import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, CreditCard, MessageCircle, Truck } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { ProductCard } from "@/components/ProductCard";
import { ChristmasEdit } from "@/components/xmas/ChristmasEdit";
import { bestDeals, brands, collections, inBrand, inCollection, products } from "@/lib/catalog";
import { waLink } from "@/lib/site";

const perks = [
  { icon: Truck, title: "Island-wide delivery", text: "From Galle to Jaffna, straight to site" },
  { icon: BadgeCheck, title: "Genuine stock", text: "Sourced from authorised distributors" },
  { icon: CreditCard, title: "Pay in 3 with KOKO", text: "Interest-free instalments" },
  { icon: MessageCircle, title: "Real advice", text: "Talk to a painter, not a bot" },
];

export default function Home() {
  const deals = bestDeals(8);
  const tiles = collections.map((c) => {
    const items = products.filter((p) => inCollection(p, c));
    return { ...c, count: items.length, image: items.find((p) => p.images[0] && p.inStock)?.images[0] };
  });

  return (
    <>
      <Hero />

      {/* Perks */}
      <section className="border-b border-line bg-paper">
        <div className="container-x grid grid-cols-2 gap-y-6 py-8 lg:grid-cols-4">
          {perks.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-3 pr-4">
              <Icon className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={1.75} />
              <div>
                <p className="text-sm font-semibold">{title}</p>
                <p className="text-xs text-mute">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Brand marquee */}
      <section aria-label="Brands we stock" className="overflow-hidden border-b border-line py-6">
        <div className="flex w-max animate-marquee gap-16 whitespace-nowrap">
          {[...brands, ...brands, ...brands, ...brands].map((b, i) => (
            <span key={i} className="display text-4xl text-ink/80 sm:text-5xl">
              {b.name}
              <span className="ml-16 text-accent">✦</span>
            </span>
          ))}
        </div>
      </section>

      {/* Collections */}
      <section className="container-x py-20 sm:py-28">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">01 — Shop by surface</p>
            <h2 className="display mt-3 text-5xl sm:text-7xl">Every wall, <em className="text-accent">every</em> finish.</h2>
          </div>
          <Link href="/shop" className="btn-ghost self-start sm:self-auto">Browse all {products.length} products</Link>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {tiles.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 0.06}>
              <Link href={`/shop?c=${c.slug}`} className="group relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-7" style={{ background: c.swatch }}>
                {c.image && (
                  <Image src={c.image} alt="" fill sizes="(max-width:1024px) 50vw, 33vw" className="object-contain object-right-bottom p-4 pl-[38%] mix-blend-multiply transition-transform duration-700 group-hover:scale-105" />
                )}
                <span className={`relative text-xs font-semibold tabular-nums ${["metal", "spray"].includes(c.slug) ? "text-white/80" : "text-ink/60"}`}>{String(i + 1).padStart(2, "0")} · {c.count} items</span>
                <span className="relative">
                  <span className={`display block max-w-[60%] text-2xl sm:text-4xl ${["metal", "spray"].includes(c.slug) ? "text-white" : "text-ink"}`}>{c.title}</span>
                  <span className="mt-3 inline-grid size-9 place-items-center rounded-full bg-ink text-paper transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="size-4" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Editorial split */}
      <section className="bg-ink text-paper">
        <div className="container-x grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src="/images/insp_sl_villa.jpg" alt="Sri Lankan villa painted in warm whites" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow text-paper/50">02 — Made for the tropics</p>
            <h2 className="display mt-3 text-5xl sm:text-7xl">Paint that survives the monsoon.</h2>
            <p className="mt-6 max-w-md leading-relaxed text-paper/70">
              Humidity, salt air and six months of rain are hard on a home. We stock weather-shield emulsions, anti-fungal finishes and proper waterproofing systems — and we&apos;ll tell you honestly which one your wall needs.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop?c=exterior" className="btn bg-paper text-ink hover:bg-accent hover:text-white">Exterior paints</Link>
              <Link href="/shop?c=waterproofing" className="btn border border-paper/25 hover:border-paper">Waterproofing</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Deals */}
      <section className="container-x py-20 sm:py-28">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">03 — This week</p>
            <h2 className="display mt-3 text-5xl sm:text-7xl">Best prices, right now.</h2>
          </div>
          <Link href="/shop?sort=discount" className="btn-ghost self-start sm:self-auto">All offers</Link>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {deals.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 0.06}>
              <ProductCard p={p} />
            </Reveal>
          ))}
        </div>
      </section>

      <ChristmasEdit />

      {/* Colour studio teaser */}
      <section className="container-x pt-20 sm:pt-28">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-paper-2">
          <div className="grid lg:grid-cols-[1.1fr_1fr]">
            <div className="relative min-h-[320px]">
              <Image src="/images/room_bedroom.jpg" alt="Bedroom with a freshly painted feature wall" fill sizes="(max-width:1024px) 100vw, 55vw" className="object-cover" />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-14">
              <p className="eyebrow">04 — Colour studio</p>
              <h2 className="display mt-3 text-5xl sm:text-6xl">Try a colour before you buy a tin.</h2>
              <p className="mt-5 max-w-md leading-relaxed text-ink-2">Preview shades on real rooms, then work out exactly how many litres you need — no more half-used tins in the store room.</p>
              <div className="mt-7 flex flex-wrap gap-2">
                {["#E9DCC9", "#C8D6CF", "#7FA7C4", "#B9825A", "#C8361C", "#3E4C59"].map((c) => (
                  <span key={c} className="size-9 rounded-full ring-2 ring-white" style={{ background: c }} />
                ))}
              </div>
              <Link href="/colour-studio" className="btn-ink mt-8 self-start">Open colour studio</Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Inspiration */}
      <section className="container-x py-20 sm:py-28">
        <Reveal>
          <p className="eyebrow">05 — Inspiration</p>
          <h2 className="display mt-3 max-w-3xl text-5xl sm:text-7xl">Homes painted with Paints.lk.</h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-3 md:grid-rows-2">
          {[
            { src: "/images/insp_sl_living.jpg", alt: "Living room in soft neutrals", cls: "md:col-span-2 md:row-span-2 aspect-[16/10] md:aspect-auto", label: "Living spaces", href: "/shop?c=interior" },
            { src: "/images/banner_courtyard.jpg", alt: "Courtyard with painted exterior walls", cls: "aspect-[16/10]", label: "Courtyards & exteriors", href: "/shop?c=exterior" },
            { src: "/images/banner_wood_metal.jpg", alt: "Varnished wood and painted metal", cls: "aspect-[16/10]", label: "Wood & metal", href: "/shop?c=wood" },
          ].map((t, i) => (
            <Reveal key={t.src} delay={i * 0.08} className={`group relative overflow-hidden rounded-3xl ${t.cls}`}>
              <Link href={t.href} className="absolute inset-0">
                <Image src={t.src} alt={t.alt} fill sizes="(max-width:768px) 100vw, 66vw" className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-6 pt-20 text-white">
                  <span className="display text-3xl">{t.label}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Brands */}
      <section className="border-y border-line bg-white/50">
        <div className="container-x py-20 sm:py-24">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">06 — Brands</p>
              <h2 className="display mt-3 text-5xl sm:text-6xl">The names painters trust.</h2>
            </div>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 border-l border-t border-line sm:grid-cols-4">
            {brands.map((b) => (
              <Link key={b.name} href={`/shop?b=${encodeURIComponent(b.name)}`} className="group flex aspect-[3/2] flex-col justify-between border-b border-r border-line p-5 transition-colors hover:bg-ink hover:text-paper">
                <span className="text-xs tabular-nums text-mute group-hover:text-paper/60">{products.filter((p) => inBrand(p, b.name)).length} products</span>
                <span className="display text-2xl sm:text-3xl">{b.name}</span>
              </Link>
            ))}
            <Link href="/shop" className="flex aspect-[3/2] flex-col justify-between border-b border-r border-line bg-accent p-5 text-white transition-colors hover:bg-accent-2">
              <ArrowUpRight className="size-5" />
              <span className="display text-2xl sm:text-3xl">View everything</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-x pt-20 sm:pt-28">
        <Reveal className="relative overflow-hidden rounded-[2rem]">
          <Image src="/images/banner_showroom.jpg" alt="" fill sizes="100vw" className="object-cover" />
          <div className="relative bg-ink/60 px-8 py-16 text-center text-white sm:py-24">
            <h2 className="display mx-auto max-w-3xl text-5xl sm:text-7xl">Not sure what you need?</h2>
            <p className="mx-auto mt-5 max-w-lg text-white/80">Send us a photo of the wall. We&apos;ll recommend the right primer, paint and quantity — free.</p>
            <a href={waLink("Hi Paints.lk, here is a photo of my wall. What do you recommend?")} target="_blank" rel="noopener noreferrer" className="btn mt-8 bg-white text-ink hover:bg-accent hover:text-white">
              Ask on WhatsApp
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
