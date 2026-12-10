import type { Metadata } from "next";
import { Facebook, MessageCircle, Phone } from "lucide-react";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "Call or WhatsApp Paints.lk on +94 76 674 8648." };

export default function Contact() {
  const cards = [
    { icon: MessageCircle, title: "WhatsApp", text: "Fastest reply — send photos, get quotes", cta: "Start chat", href: waLink("Hi Paints.lk!"), ext: true },
    { icon: Phone, title: "Hotline", text: site.phone, cta: "Call now", href: site.phoneHref, ext: false },
    { icon: Facebook, title: "Facebook", text: "Offers, projects and new arrivals", cta: "Follow us", href: site.facebook, ext: true },
  ];
  return (
    <div className="container-x pt-10 sm:pt-16">
      <p className="eyebrow">Contact</p>
      <h1 className="display mt-2 max-w-4xl text-6xl sm:text-8xl">Talk to a real painter.</h1>
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {cards.map(({ icon: Icon, ...c }) => (
          <a key={c.title} href={c.href} {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex min-h-64 flex-col rounded-3xl border border-line bg-white/60 p-8 transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            <Icon className="size-7 text-accent" strokeWidth={1.5} />
            <p className="display mt-6 text-4xl">{c.title}</p>
            <p className="mt-2 text-sm text-mute group-hover:text-paper/70">{c.text}</p>
            <span className="mt-auto pt-6 text-sm font-semibold underline-offset-4 group-hover:underline">{c.cta} →</span>
          </a>
        ))}
      </div>
    </div>
  );
}
