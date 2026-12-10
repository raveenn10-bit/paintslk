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

const perks = [
  { icon: Truck, title: "Island-wide delivery", text: "Delivered to your door" },
  { icon: BadgeCheck, title: "Trusted brands", text: "Dulux, Nippon, Causeway & more" },
  { icon: CreditCard, title: "Pay in 3 with KOKO", text: "Interest-free instalments" },
  { icon: MessageCircle, title: "WhatsApp support", text: site.phone },
];

function Heading({ label, title, href, cta }: { label: string; title: string; href?: string; cta?: string }) {
  return (
    <Reveal className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="eyebrow text-accent">{label}</p>
        <h2 className="display mt-2 text-3xl sm:text-5xl">{title}</h2>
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
                <p className="text-sm font-bold">{title}</p>
                <p className="truncate text-xs text-mute">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section data-santa className="container-x py-16 sm:py-24">
        <Heading label="Shop by category" title="Every wall, every finish." href="/shop" cta={`All ${products.length} products`} />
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
                    <span className="mt-0.5 block text-[11px] text-white/75 sm:text-xs">{c.count} products</span>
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
          <Heading label="Up to 60% off" title="Best prices this week" href="/shop?sort=discount" cta="All offers" />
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

      {/* Tropical banner */}
      <section data-santa className="container-x py-16 sm:py-24">
        <Reveal className="relative overflow-hidden rounded-3xl">
          <Image src="/images/insp_sl_villa.jpg" alt="Sri Lankan villa with freshly painted exterior" fill sizes="100vw" className="object-cover" />
          <div className="relative bg-gradient-to-r from-black/75 via-black/45 to-transparent px-6 py-14 text-white sm:px-14 sm:py-24">
            <p className="eyebrow text-white/70">Made for the tropics</p>
            <h2 className="display mt-2 max-w-xl text-3xl sm:text-5xl">Paint that survives the monsoon.</h2>
            <p className="mt-4 max-w-md text-sm text-white/80 sm:text-base">Weather-shield emulsions, anti-fungal finishes and complete waterproofing systems for Sri Lankan homes.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/shop?c=exterior" className="btn bg-white text-ink hover:bg-accent hover:text-white">Exterior paints</Link>
              <Link href="/shop?c=waterproofing" className="btn border border-white/40 hover:border-white">Waterproofing</Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Inspiration — photos split two-up on mobile */}
      <section data-santa className="container-x pb-16 sm:pb-24">
        <Heading label="Inspiration" title="Homes painted with Paints.lk" />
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
          <Heading label="Brands" title="The names painters trust" />
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {brands.map((b) => (
              <Link key={b.name} href={`/shop?b=${encodeURIComponent(b.name)}`} className="group flex flex-col justify-between rounded-2xl border border-line p-5 transition-all hover:-translate-y-1 hover:border-ink hover:shadow-lg">
                <span className="text-base font-extrabold sm:text-lg">{b.name}</span>
                <span className="mt-6 flex items-center justify-between text-xs text-mute">
                  {products.filter((p) => inBrand(p, b.name)).length} products <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
            <Link href="/shop" className="flex flex-col justify-between rounded-2xl bg-accent p-5 text-white transition-colors hover:bg-accent-2">
              <span className="text-base font-extrabold sm:text-lg">View everything</span>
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
            <h2 className="display mx-auto max-w-2xl text-3xl sm:text-5xl">Not sure what you need?</h2>
            <p className="mx-auto mt-4 max-w-lg text-sm text-white/80 sm:text-base">Send us a photo of the wall on WhatsApp. We&apos;ll recommend the right primer, paint and quantity — free.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href={waLink("Hi Paints.lk, here is a photo of my wall. What do you recommend?")} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white hover:bg-[#1ebe5a]">
                <MessageCircle className="size-4" /> Chat on WhatsApp
              </a>
              <a href={site.phoneHref} className="btn border border-white/40 hover:border-white">Call {site.phone}</a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
