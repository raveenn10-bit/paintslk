import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = { title: "About us", description: "Harsh Apex Projects by Harsh Apex Projects — Sri Lanka's online paint and hardware store." };

export default function About() {
  return (
    <div className="container-x pt-10 sm:pt-16">
      <p className="eyebrow">About Harsh Apex Projects</p>
      <h1 className="display mt-2 max-w-5xl text-4xl sm:text-6xl">Say goodbye to the hardware shop queue.</h1>
      <div className="mt-14 grid gap-12 lg:grid-cols-2">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl">
          <Image src="/images/banner_showroom.jpg" alt="Harsh Apex Projects showroom" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
        </Reveal>
        <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-ink-2">
          <p>Harsh Apex Projects is an online paint and hardware store based on Biyagama Road, Kelaniya. We bring the paints Sri Lankan painters already trust — Dulux, Nippon, Asian Paints Causeway, Multilac, Robbialac, Selleys and JAT — together in one place, with fair prices and delivery across the island.</p>
          <p>Behind the website is a team that knows paint. Send us a photo of a damp wall, a rusty gate or a tired door and we&apos;ll tell you the right primer, finish and quantity — before you spend a rupee.</p>
          <div className="grid grid-cols-3 gap-4 border-t border-line pt-8">
            {[["250+", "products"], ["7", "leading brands"], ["Island", "-wide delivery"]].map(([n, l]) => (
              <div key={l}><p className="display text-3xl text-ink">{n}</p><p className="text-sm text-mute">{l}</p></div>
            ))}
          </div>
          <Link href="/shop" className="btn-ink">Start shopping</Link>
        </Reveal>
      </div>

      <section className="mt-20 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="eyebrow text-accent">FAQ</p>
          <h2 className="display mt-2 text-3xl sm:text-4xl">Good to know</h2>
          <a href={waLink("Hi Harsh Apex Projects, I have a question.")} target="_blank" rel="noopener noreferrer" className="btn mt-6 bg-[#25D366] text-white hover:bg-[#1ebe5a]">Ask on WhatsApp</a>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {[
            ["How do I order?", "Add products to your basket and tap “Order on WhatsApp”, or call our hotline on " + site.phone + ". We confirm stock, sizes and the final total before dispatch."],
            ["Do you deliver island-wide?", "Yes — paints and supplies are delivered to your door anywhere in Sri Lanka."],
            ["Can I pay in instalments?", "Yes, KOKO lets you split eligible purchases into 3 interest-free payments."],
            ["Which brands do you stock?", "Dulux, Nippon Paint & Nippolac, Asian Paints Causeway, Multilac, Robbialac, Selleys and JAT / Sayerlack — plus tools, primers and waterproofing."],
            ["Can you help me choose?", "Send a photo of your wall or surface on WhatsApp and we’ll recommend the right primer, paint and quantity."],
            ["Where are you located?", site.company + ", " + site.address + "."],
          ].map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold">
                {q}<span className="text-xl text-accent transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-2">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
