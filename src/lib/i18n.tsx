"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "si";

const dict = {
  "nav.collections": ["Collections", "එකතු"],
  "nav.shop": ["Shop all", "සියලු භාණ්ඩ"],
  "nav.studio": ["Colour studio", "වර්ණ studio"],
  "nav.about": ["About", "අප ගැන"],
  "nav.contact": ["Contact", "අමතන්න"],
  "nav.all": ["All products", "සියලු භාණ්ඩ"],
  "nav.wishlist": ["Wishlist", "කැමති දේ"],
  "top.bar": ["Island-wide delivery · Trusted paint brands", "දිවයින පුරා බෙදාහැරීම · විශ්වාසනීය paint brands"],
  "top.xmas": ["✦ Christmas offers are live · Island-wide delivery before the holidays", "✦ නත්තල් දීමනා දැන් · නිවාඩුවට කලින් දිවයින පුරා බෙදාහැරීම"],
  "hero.buy": ["Buy Now", "දැන් මිලදී ගන්න"],
  "hero.d0": ["Washable luxury matte emulsion engineered for bright, lasting Sri Lankan interiors.", "දීප්තිමත්, කල් පවතින ලාංකීය ගෘහ අභ්‍යන්තර සඳහා සේදිය හැකි luxury matte emulsion."],
  "hero.d1": ["High-coverage silk emulsion with superior anti-fungal protection and rich colour retention.", "දිලීර ආරක්ෂාව සහ දිගුකල් පවතින වර්ණය සහිත ඉහළ ආවරණ silk emulsion."],
  "hero.d2": ["Low-VOC, lead-safe interior and exterior finishes crafted for tropical weather.", "නිවර්තන කාලගුණයට නිපදවූ, ඊයම් රහිත, low-VOC ඇතුළත සහ පිටත finishes."],
  "hero.d3": ["Smooth architectural coverage with vibrant earthy tones and effortless washability.", "පහසුවෙන් සේදිය හැකි, ජීවමාන පොළොව-වර්ණ සහිත සුමට ආවරණය."],
  "live": ["Live offers", "සජීවී දීමනා"],
  "perk.1": ["Island-wide delivery", "දිවයින පුරා බෙදාහැරීම"],
  "perk.1t": ["Delivered to your door", "ඔබේ දොරකඩටම"],
  "perk.2": ["Trusted brands", "විශ්වාසනීය brands"],
  "perk.2t": ["Dulux, Nippon, Causeway & more", "Dulux, Nippon, Causeway සහ තවත්"],
  "perk.3": ["Pay in 3 with KOKO", "KOKO සමඟ 3 වරකට ගෙවන්න"],
  "perk.3t": ["Interest-free instalments", "පොලී රහිත වාරික"],
  "perk.4": ["WhatsApp support", "WhatsApp සහාය"],
  "cat.label": ["Shop by category", "කාණ්ඩ අනුව"],
  "cat.title": ["Every wall, every finish.", "හැම බිත්තියකටම, හැම finish එකකටම."],
  "cat.cta": ["All products", "සියලු භාණ්ඩ"],
  "products": ["products", "භාණ්ඩ"],
  "deals.label": ["Up to 60% off", "60% දක්වා වට්ටම්"],
  "deals.title": ["Best prices this week", "මේ සතියේ හොඳම මිල"],
  "deals.cta": ["All offers", "සියලු දීමනා"],
  "ba.label": ["Before & after", "පෙර සහ පසු"],
  "ba.title": ["See the difference a colour makes", "පාටකින් වෙන වෙනස බලන්න"],
  "ba.text": ["Drag the handle to compare. Try any colour on real rooms in the colour studio.", "සසඳන්න handle එක අදින්න. වර්ණ studio එකේ ඕනෑම පාටක් ඇත්ත කාමරවල try කරන්න."],
  "ba.cta": ["Open colour studio", "වර්ණ studio විවෘත කරන්න"],
  "trop.label": ["Made for the tropics", "නිවර්තන දේශගුණයට"],
  "trop.title": ["Paint that survives the monsoon.", "මෝසම් වැස්සට ඔරොත්තු දෙන paint."],
  "trop.text": ["Weather-shield emulsions, anti-fungal finishes and complete waterproofing systems for Sri Lankan homes.", "ලාංකීය නිවාස සඳහා weather-shield emulsions, දිලීර-විරෝධී finishes සහ සම්පූර්ණ waterproofing."],
  "trop.a": ["Exterior paints", "පිටත paint"],
  "trop.b": ["Waterproofing", "Waterproofing"],
  "insp.label": ["Inspiration", "අදහස්"],
  "insp.title": ["Homes painted with Harsh Apex Projects", "Harsh Apex Projects වලින් පාට කළ නිවාස"],
  "brands.label": ["Brands", "Brands"],
  "brands.title": ["The names painters trust", "පින්තාරුකරුවන් විශ්වාස කරන නම්"],
  "brands.all": ["View everything", "සියල්ල බලන්න"],
  "cta.title": ["Not sure what you need?", "මොනවද ඕන කියලා විශ්වාස නැද්ද?"],
  "cta.text": ["Send us a photo of the wall on WhatsApp. We'll recommend the right primer, paint and quantity — free.", "බිත්තියේ photo එකක් WhatsApp කරන්න. හරි primer එක, paint එක සහ ප්‍රමාණය නොමිලේ කියන්නම්."],
  "cta.wa": ["Chat on WhatsApp", "WhatsApp කරන්න"],
  "cta.call": ["Call", "අමතන්න"],
  "chat": ["Chat with us", "අපිත් එක්ක chat කරන්න"],
  "card.from": ["from", "සිට"],
  "card.add": ["Add to basket", "කූඩයට දාන්න"],
  "cart.title": ["Your basket", "ඔබේ කූඩය"],
  "cart.empty": ["Your basket is empty", "කූඩය හිස්"],
  "cart.start": ["Start shopping", "මිලදී ගැනීම අරඹන්න"],
  "cart.sub": ["Estimated subtotal", "ඇස්තමේන්තු මුදල"],
  "cart.order": ["Order on WhatsApp", "WhatsApp හරහා order කරන්න"],
  "buy.add": ["Add to basket", "කූඩයට දාන්න"],
  "buy.ask": ["Ask about this on WhatsApp", "WhatsApp එකෙන් අහන්න"],
  "bundle.title": ["Complete the job", "වැඩේ සම්පූර්ණ කරන්න"],
  "bundle.text": ["Everything you need alongside this paint.", "මේ paint එකත් එක්ක ඕන වෙන දේවල්."],
  "bundle.add": ["Add selected to basket", "තෝරාගත් දේ කූඩයට"],
  "recent": ["Recently viewed", "මෑතකදී බැලූ"],
  "wish.title": ["Your wishlist", "ඔබ කැමති දේ"],
  "wish.empty": ["Tap the heart on any product to save it here.", "ඕනෑම භාණ්ඩයක හදවත ඔබලා මෙතන save කරන්න."],
  "f.collections": ["Collections", "එකතු"],
  "f.brands": ["Brands", "Brands"],
  "f.company": ["Company", "සමාගම"],
  "f.tag": ["Say goodbye to the hardware queue.", "Hardware පෝලිමට සමුදෙන්න."],
} as const;

export type Key = keyof typeof dict;

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    try {
      const l = localStorage.getItem("paintslk-lang");
      if (l === "si" || l === "en") setLangState(l);
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "si" ? "si" : "en";
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("paintslk-lang", l); } catch {}
  };
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export function useLang() {
  return useContext(Ctx);
}

export function useT() {
  const { lang } = useContext(Ctx);
  return (k: Key) => dict[k][lang === "si" ? 1 : 0];
}

/** Drop-in translated text, usable inside server components. */
export function T({ k }: { k: Key }) {
  return <>{useT()(k)}</>;
}

export function LangToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label="Language" className={`flex h-9 items-center rounded-full border border-current/20 p-0.5 text-xs font-bold ${className}`}>
      {(["en", "si"] as const).map((l) => (
        <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`h-8 rounded-full px-2.5 transition-colors ${lang === l ? "bg-accent text-white" : "opacity-70 hover:opacity-100"}`}>
          {l === "en" ? "EN" : "සිං"}
        </button>
      ))}
    </div>
  );
}
