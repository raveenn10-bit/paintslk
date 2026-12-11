import type { Metadata } from "next";
import { Facebook, MapPin, MessageCircle, Phone } from "lucide-react";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: `Call or WhatsApp Harsh Apex Projects on ${site.phone}. ${site.address}.` };

export default function Contact() {
  const cards = [
    { icon: MessageCircle, title: "WhatsApp", text: "Send photos, get quotes and order", cta: "Start chat", href: waLink("Hi Harsh Apex Projects!"), ext: true },
    { icon: Phone, title: "Hotline", text: site.phone, cta: "Call now", href: site.phoneHref, ext: false },
    { icon: MapPin, title: "Visit us", text: site.address, cta: "Get directions", href: site.maps, ext: true },
    { icon: Facebook, title: "Facebook", text: "Offers and new arrivals", cta: "Follow us", href: site.facebook, ext: true },
  ];
  return (
    <div className="container-x pt-10 sm:pt-16">
      <p className="eyebrow text-accent">Contact</p>
      <h1 className="display mt-2 max-w-3xl text-4xl sm:text-6xl">Talk to a real painter.</h1>
      <p className="mt-4 max-w-xl text-ink-2">{site.company} · Island-wide delivery across Sri Lanka.</p>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {cards.map(({ icon: Icon, ...c }) => (
          <a key={c.title} href={c.href} {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex min-h-48 flex-col rounded-2xl border border-line bg-white p-5 transition-colors hover:border-ink hover:bg-ink hover:text-paper sm:p-7">
            <Icon className="size-6 text-accent" strokeWidth={1.75} />
            <p className="mt-5 text-lg font-extrabold">{c.title}</p>
            <p className="mt-1 text-sm text-mute group-hover:text-paper/70">{c.text}</p>
            <span className="mt-auto pt-5 text-sm font-semibold">{c.cta} →</span>
          </a>
        ))}
      </div>
      <div className="mt-6 overflow-hidden rounded-2xl border border-line">
        <iframe title="Harsh Apex Projects location map" src={site.mapEmbed} className="h-[360px] w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
    </div>
  );
}
