import Image from "next/image";
import Link from "next/link";
import { collections, brands } from "@/lib/catalog";
import { site, waLink } from "@/lib/site";
import { T } from "@/lib/i18n";

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-ink text-paper">
      <div className="flex h-2">
        {["#c8361c", "#e7b84a", "#7fa7c4", "#c8d6cf", "#b9825a", "#3e4c59", "#e9dcc9"].map((c) => (
          <span key={c} className="flex-1" style={{ background: c }} />
        ))}
      </div>
      <div className="container-x py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <p className="display text-3xl sm:text-4xl"><T k="f.tag" /></p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/65">
              Harsh Apex Projects brings Sri Lanka&apos;s trusted paint brands to your door — with honest advice, fair prices and island-wide delivery.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={waLink("Hi Harsh Apex Projects, I need some help choosing paint.")} target="_blank" rel="noopener noreferrer" className="btn bg-paper text-ink hover:bg-accent hover:text-white">Chat on WhatsApp</a>
              <a href={site.phoneHref} className="btn border border-paper/25 hover:border-paper">{site.phone}</a>
            </div>
          </div>
          <div>
            <p className="eyebrow text-paper/50"><T k="f.collections" /></p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {collections.map((c) => (
                <li key={c.slug}><Link href={`/shop?c=${c.slug}`} className="text-paper/80 hover:text-white">{c.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-paper/50"><T k="f.brands" /></p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {brands.map((b) => (
                <li key={b.name}><Link href={`/brand/${b.slug}`} className="text-paper/80 hover:text-white">{b.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-paper/50"><T k="f.company" /></p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/about" className="text-paper/80 hover:text-white">About us</Link></li>
              <li><Link href="/contact" className="text-paper/80 hover:text-white">Contact</Link></li>
              <li><Link href="/colour-studio" className="text-paper/80 hover:text-white">Colour studio</Link></li>
              <li><a href={site.maps} target="_blank" rel="noopener noreferrer" className="text-paper/80 hover:text-white">{site.address}</a></li>
              <li><a href={site.facebook} target="_blank" rel="noopener noreferrer" className="text-paper/80 hover:text-white">Facebook</a></li>
            </ul>
            <div className="mt-8 inline-flex items-center gap-3 rounded-xl bg-paper px-4 py-3">
              <Image src="/images/koko_logo.png" alt="KOKO" width={176} height={80} className="h-6 w-auto" />
              <span className="text-xs font-medium text-ink">Buy now, pay in 3</span>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-paper/10 pt-6 text-xs text-paper/50 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.company}. All rights reserved.</p>
          <p>Prices in LKR and subject to stock availability.</p>
        </div>
      </div>
    </footer>
  );
}
