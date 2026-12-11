import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, CreditCard, MessageCircle, Truck } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { ProductCard } from "@/components/ProductCard";
import { DealsTicker } from "@/components/LiveBits";
import { ChristmasEdit } from "@/components/xmas/ChristmasEdit";
import { bestDeals, brands, collections, inBrand, inCollection, products } from "@/lib/catalog";
import { site, waLink } from "@/lib/site";
import { T, type Key } from "@/lib/i18n";
import { BeforeAfter } from "@/components/BeforeAfter";

const perks: { icon: typeof Truck; title: Key; text?: Key }[] = [
  { icon: Truck, title: "perk.1", text: "perk.1t" },
  { icon: BadgeCheck, title: "perk.2", text: "perk.2t" },
  { icon: CreditCard, title: "perk.3", text: "perk.3t" },
  { icon: MessageCircle, title: "perk.4" },
];

function Heading({ label, title, href, cta }: { label: Key; title: Key; href?: string; cta?: React.ReactNode }) {
  return (
    <Reveal className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="eyebrow text-accent"><T k={label} /></p>
        <h2 className="display mt-2 text-3xl sm:text-5xl"><T k={title} /></h2>
      </div>
      {href && (
        <Link href={href} className="group inline-flex items-center gap-1.5 text-sm font-semibold hover:text-accent">
          {cta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </Reveal>
  );
}

export default function Home() {
  const deals = bestDeals(8);
  const tiles = collections.map((c) => {
    const items = products.filter((p) => inCollection(p, c));
    return { ...c, count: items.length, product: items.find((p) => p.images[0] && p.inStock)?.images[0] };
  });

  return (
    <>
      <div data-santa>
        <Hero />
      </div>

      <DealsTicker items={bestDeals(14)} />

      {/* Perks */}
      <section className="bg-white">
        <div className="container-x grid grid-cols-2 py-6 lg:grid-cols-4">
          {perks.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-3 py-3 pr-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-paper-2 text-accent"><Icon className="size-5" strokeWidth={1.75} /></span>
              <div className="min-w-0">
                <p className="text-sm font-bold"><T k={title} /></p>
                <p className="truncate text-xs text-mute">{text ? <T k={text} /> : site.phone}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section data-santa className="container-x py-16 sm:py-24">
        <Heading label="cat.label" title="cat.title" href="/shop" cta={<><T k="cat.cta" /> ({products.length})</>} />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {tiles.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 0.06}>
              <Link href={`/shop?c=${c.slug}`} className="group relative block aspect-[4/3] overflow-hidden rounded-2xl" style={{ background: c.swatch }}>
                {c.photo ? (
                  <Image src={c.photo} alt={c.title} fill sizes="(max-width:1024px) 50vw, 33vw" className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110" />
                ) : (
                  c.product && <Image src={c.product} alt={c.title} fill sizes="(max-width:1024px) 50vw, 33vw" className="object-contain p-6 mix-blend-multiply transition-transform duration-700 group-hover:scale-105" />
                )}
                <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-white sm:p-6">
                  <span>
                    <span className="block text-base font-extrabold leading-tight sm:text-2xl">{c.title}</span>
                    <span className="mt-0.5 block text-[11px] text-white/75 sm:text-xs">{c.count} <T k="products" /></span>
                  </span>
                  <span className="hidden size-10 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:-rotate-45 sm:grid">
                    <ArrowRight className="size-4" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Deals */}
      <section data-santa className="bg-white py-16 sm:py-24">
        <div className="container-x">
          <Heading label="deals.label" title="deals.title" href="/shop?sort=discount" cta={<T k="deals.cta" />} />
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {deals.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 0.06}>
                <ProductCard p={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div data-santa>
        <ChristmasEdit />
      </div>

      {/* Before & after */}
      <section data-santa className="container-x pt-16 sm:pt-24">
        <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <BeforeAfter src="/images/insp_sl_living.jpg" alt="Living room before and after painting" colour="#B9CBB8" strength={0.5} className="aspect-[16/10]" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow text-accent"><T k="ba.label" /></p>
            <h2 className="display mt-2 text-3xl sm:text-5xl"><T k="ba.title" /></h2>
            <p className="mt-4 text-ink-2"><T k="ba.text" /></p>
            <Link href="/colour-studio" className="btn-ink mt-6"><T k="ba.cta" /></Link>
          </Reveal>
        </div>
      </section>

      {/* Tropical banner */}
      <section data-santa className="container-x py-16 sm:py-24">
        <Reveal className="relative overflow-hidden rounded-3xl">
          <Image src="/images/insp_sl_villa.jpg" alt="Sri Lankan villa with freshly painted exterior" fill sizes="100vw" className="object-cover" />
          <div className="relative bg-gradient-to-r from-black/75 via-black/45 to-transparent px-6 py-14 text-white sm:px-14 sm:py-24">
            <p className="eyebrow text-white/70"><T k="trop.label" /></p>
            <h2 className="display mt-2 max-w-xl text-3xl sm:text-5xl"><T k="trop.title" /></h2>
            <p className="mt-4 max-w-md text-sm text-white/80 sm:text-base"><T k="trop.text" /></p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/shop?c=exterior" className="btn bg-white text-ink hover:bg-accent hover:text-white"><T k="trop.a" /></Link>
              <Link href="/shop?c=waterproofing" className="btn border border-white/40 hover:border-white"><T k="trop.b" /></Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Inspiration — photos split two-up on mobile */}
      <section data-santa className="container-x pb-16 sm:pb-24">
        <Heading label="insp.label" title="insp.title" />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:grid-rows-2">
          {[
            { src: "/images/insp_sl_living.jpg", alt: "Living room in soft neutrals", cls: "col-span-2 md:row-span-2 aspect-[16/10] md:aspect-auto", label: "Living spaces", href: "/shop?c=interior" },
            { src: "/images/banner_courtyard.jpg", alt: "Courtyard with painted walls", cls: "aspect-square md:aspect-[4/3]", label: "Exteriors", href: "/shop?c=exterior" },
            { src: "/images/room_kitchen.jpg", alt: "Kitchen with a fresh coat of paint", cls: "aspect-square md:aspect-[4/3]", label: "Kitchens", href: "/shop?c=interior" },
            { src: "/images/banner_wood_metal.jpg", alt: "Varnished wood and painted metal", cls: "aspect-square md:aspect-[4/3]", label: "Wood & metal", href: "/shop?c=wood" },
            { src: "/images/room_bedroom.jpg", alt: "Bedroom feature wall", cls: "aspect-square md:aspect-[4/3]", label: "Bedrooms", href: "/colour-studio" },
          ].map((t, i) => (
            <Reveal key={t.src} delay={i * 0.06} className={`group relative overflow-hidden rounded-2xl ${t.cls}`}>
              <Link href={t.href} className="absolute inset-0">
                <Image src={t.src} alt={t.alt} fill sizes="(max-width:768px) 50vw, 25vw" className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-4 pt-12 text-sm font-bold text-white sm:text-lg">{t.label}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Brands */}
      <section data-santa className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <Heading label="brands.label" title="brands.title" />
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {brands.map((b) => (
              <Link key={b.name} href={`/brand/${b.slug}`} className="group flex flex-col justify-between rounded-2xl border border-line p-5 transition-all hover:-translate-y-1 hover:border-ink hover:shadow-lg">
                <span className="text-base font-extrabold sm:text-lg">{b.name}</span>
                <span className="mt-6 flex items-center justify-between text-xs text-mute">
                  {products.filter((p) => inBrand(p, b.name)).length} <T k="products" /> <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
            <Link href="/shop" className="flex flex-col justify-between rounded-2xl bg-accent p-5 text-white transition-colors hover:bg-accent-2">
              <span className="text-base font-extrabold sm:text-lg"><T k="brands.all" /></span>
              <ArrowRight className="mt-6 size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section data-santa className="container-x pt-16 sm:pt-24">
        <Reveal className="relative overflow-hidden rounded-3xl">
          <Image src="/images/banner_showroom.jpg" alt="" fill sizes="100vw" className="object-cover" />
          <div className="relative bg-ink/65 px-6 py-14 text-center text-white sm:py-20">
            <h2 className="display mx-auto max-w-2xl text-3xl sm:text-5xl"><T k="cta.title" /></h2>
            <p className="mx-auto mt-4 max-w-lg text-sm text-white/80 sm:text-base"><T k="cta.text" /></p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href={waLink("Hi Harsh Apex Projects, here is a photo of my wall. What do you recommend?")} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white hover:bg-[#1ebe5a]">
                <MessageCircle className="size-4" /> <T k="cta.wa" />
              </a>
              <a href={site.phoneHref} className="btn border border-white/40 hover:border-white"><T k="cta.call" /> {site.phone}</a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
