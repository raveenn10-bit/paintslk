import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Droplets, ShieldCheck, Truck } from "lucide-react";
import { ProductBuy } from "@/components/ProductBuy";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductCard } from "@/components/ProductCard";
import { BundleBox } from "@/components/BundleBox";
import { RecentlyViewed, TrackView, WishButton } from "@/components/Lists";
import { brandSlug, bundleFor, collectionOf, displayBrand, getProduct, products, related } from "@/lib/catalog";

export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return { title: p.name, description: p.desc.slice(0, 155), openGraph: { images: p.images.slice(0, 1) } };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const col = collectionOf(p);
  const desc = /[.!]$/.test(p.desc) || !p.desc ? p.desc : p.desc.replace(/[\s,-]+\S*$/, "") + "…";
  const rel = related(p);
  const bundle = bundleFor(p);
  const bslug = brandSlug(displayBrand(p.brand)) ?? brandSlug(p.brand === "Nippolac" ? "Nippon Paint" : p.brand);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    sku: p.sku,
    image: p.images,
    brand: { "@type": "Brand", name: displayBrand(p.brand) },
    description: p.desc,
    offers: { "@type": "Offer", priceCurrency: "LKR", price: p.price, availability: p.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock" },
  };

  return (
    <div className="container-x pt-6 sm:pt-10">
      <TrackView id={p.id} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs text-mute">
        <Link href="/" className="hover:text-ink">Home</Link><ChevronRight className="size-3" />
        <Link href="/shop" className="hover:text-ink">Shop</Link>
        {col && (<><ChevronRight className="size-3" /><Link href={`/shop?c=${col.slug}`} className="hover:text-ink">{col.title}</Link></>)}
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={p.images} name={p.name} discount={p.discount} />
        <div className="lg:pt-6">
          <div className="flex items-start justify-between gap-4">
            <p className="eyebrow">{bslug ? <Link href={`/brand/${bslug}`} className="text-accent hover:underline">{displayBrand(p.brand)}</Link> : displayBrand(p.brand)} · {p.sku}</p>
            <WishButton id={p.id} name={p.name} className="shrink-0 ring-1 ring-line" />
          </div>
          <h1 className="display mt-3 text-3xl sm:text-4xl">{p.name}</h1>
          <ProductBuy p={p} />
          <div className="mt-10 grid grid-cols-3 gap-3 border-y border-line py-6 text-center text-xs">
            <div><Truck className="mx-auto mb-2 size-5 text-accent" strokeWidth={1.5} />Island-wide delivery</div>
            <div><ShieldCheck className="mx-auto mb-2 size-5 text-accent" strokeWidth={1.5} />100% genuine</div>
            <div><Droplets className="mx-auto mb-2 size-5 text-accent" strokeWidth={1.5} />{p.coverage ? `${p.coverage} / L` : "Expert advice"}</div>
          </div>
          {desc && (
            <div className="mt-8">
              <h2 className="eyebrow">About this product</h2>
              <p className="mt-3 leading-relaxed text-ink-2">{desc}</p>
            </div>
          )}
        </div>
      </div>

      {bundle.length > 0 && <BundleBox main={p} extras={bundle} />}

      {rel.length > 0 && (
        <section className="mt-24">
          <h2 className="display text-2xl sm:text-3xl">You may also need</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {rel.map((r) => <ProductCard key={r.id} p={r} />)}
          </div>
        </section>
      )}
      <RecentlyViewed exclude={p.id} />
    </div>
  );
}
