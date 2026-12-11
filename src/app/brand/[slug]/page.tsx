import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { brandBySlug, brands, collections, formatLKR, inBrand, inCollection, products } from "@/lib/catalog";

export const dynamicParams = false;
export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const b = brandBySlug((await params).slug);
  return b ? { title: `${b.name} paints in Sri Lanka`, description: `Shop genuine ${b.name} paints and coatings online at Harsh Apex Projects with island-wide delivery.` } : {};
}

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const b = brandBySlug((await params).slug);
  if (!b) notFound();
  const list = products.filter((p) => inBrand(p, b.name)).sort((x, y) => Number(y.inStock) - Number(x.inStock) || y.discount - x.discount);
  const cats = collections.map((c) => ({ c, n: list.filter((p) => inCollection(p, c)).length })).filter((x) => x.n);
  const cheapest = Math.min(...list.filter((p) => p.price > 0).map((p) => p.price));
  const best = Math.max(...list.map((p) => p.discount));
  const visual = b.hero ?? list.find((p) => p.images[0])?.images[0];

  return (
    <>
      <section className="relative overflow-hidden text-white" style={{ background: `radial-gradient(circle at 70% 50%, ${b.inner} 0%, ${b.outer} 100%)` }}>
        <div className="container-x relative grid min-h-[420px] items-center gap-8 py-14 md:grid-cols-2">
          <Reveal>
            <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-white/60">
              <Link href="/" className="hover:text-white">Home</Link><ChevronRight className="size-3" />
              <Link href="/shop" className="hover:text-white">Brands</Link>
            </nav>
            <h1 className="mt-4 text-5xl font-black uppercase tracking-[-0.04em] sm:text-7xl">{b.name}</h1>
            <p className="mt-4 max-w-md text-white/80">{b.blurb}</p>
            <dl className="mt-8 flex gap-8">
              <div><dt className="text-xs text-white/60">Products</dt><dd className="text-2xl font-extrabold">{list.length}</dd></div>
              <div><dt className="text-xs text-white/60">From</dt><dd className="text-2xl font-extrabold">{formatLKR(cheapest)}</dd></div>
              {best > 0 && <div><dt className="text-xs text-white/60">Save up to</dt><dd className="text-2xl font-extrabold">{best}%</dd></div>}
            </dl>
          </Reveal>
          {visual && (
            <Reveal delay={0.15} className="relative aspect-[16/10]">
              <Image src={visual} alt={`${b.name} paint`} fill priority sizes="(max-width:768px) 100vw, 50vw"
                className={b.hero ? "object-cover" : "object-contain p-6"}
                style={b.hero ? { WebkitMaskImage: "radial-gradient(ellipse 45% 50% at 50% 52%, #000 60%, transparent 100%)", maskImage: "radial-gradient(ellipse 45% 50% at 50% 52%, #000 60%, transparent 100%)" } : undefined} />
            </Reveal>
          )}
        </div>
      </section>

      <div className="container-x pt-10">
        {cats.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
            {cats.map(({ c, n }) => (
              <Link key={c.slug} href={`/shop?b=${encodeURIComponent(b.name)}&c=${c.slug}`} className="chip shrink-0 gap-2 whitespace-nowrap">
                <span className="size-2.5 rounded-full" style={{ background: c.swatch }} />{c.title} <span className="text-mute">{n}</span>
              </Link>
            ))}
          </div>
        )}
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
          {list.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </div>
    </>
  );
}
