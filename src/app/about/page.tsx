import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "About us", description: "Paints.lk by ASG Paints & Hardware — Sri Lanka's online paint and hardware store." };

export default function About() {
  return (
    <div className="container-x pt-10 sm:pt-16">
      <p className="eyebrow">About Paints.lk</p>
      <h1 className="display mt-2 max-w-5xl text-6xl sm:text-8xl">Say goodbye to the hardware shop queue.</h1>
      <div className="mt-14 grid gap-12 lg:grid-cols-2">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl">
          <Image src="/images/banner_showroom.jpg" alt="Paints.lk showroom" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
        </Reveal>
        <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-ink-2">
          <p>Paints.lk is the online store of ASG Paints &amp; Hardware. We bring the paints Sri Lankan painters already trust — Dulux, Nippon, Asian Paints Causeway, Multilac, Robbialac, Selleys and JAT — together in one place, with fair prices and delivery across the island.</p>
          <p>Behind the website is a team that knows paint. Send us a photo of a damp wall, a rusty gate or a tired door and we&apos;ll tell you the right primer, finish and quantity — before you spend a rupee.</p>
          <div className="grid grid-cols-3 gap-4 border-t border-line pt-8">
            {[["250+", "products"], ["7", "leading brands"], ["25", "districts served"]].map(([n, l]) => (
              <div key={l}><p className="display text-5xl text-ink">{n}</p><p className="text-sm text-mute">{l}</p></div>
            ))}
          </div>
          <Link href="/shop" className="btn-ink">Start shopping</Link>
        </Reveal>
      </div>
    </div>
  );
}
