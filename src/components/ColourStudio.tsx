"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { BeforeAfter } from "./BeforeAfter";
import { waLink } from "@/lib/site";

const rooms = [
  { id: "bedroom", label: "Bedroom", src: "/images/room_bedroom.jpg" },
  { id: "kitchen", label: "Kitchen", src: "/images/room_kitchen.jpg" },
  { id: "living", label: "Living room", src: "/images/insp_sl_living.jpg" },
  { id: "villa", label: "Exterior", src: "/images/insp_sl_villa.jpg" },
];

type Shade = { name: string; hex: string; family: string };
const F = (family: string, list: [string, string][]) => list.map(([name, hex]) => ({ name, hex, family }));

/** Harsh Apex Projects reference palette. Names are our own; ask us for the closest brand shade code. */
export const shades: Shade[] = [
  ...F("Whites", [["First Snow", "#F3EEE4"], ["Ivory Lace", "#EFE6D2"], ["Coconut Milk", "#F4EFE3"], ["Pearl Shell", "#EDE6DA"], ["Rice Paper", "#F1EDE4"], ["Cotton Cloud", "#F6F4EF"]]),
  ...F("Neutrals", [["Sandstone", "#D9C3A0"], ["Cinnamon Bark", "#9A5B34"], ["Teak", "#8A5A3B"], ["Clay Pot", "#B9825A"], ["Linen", "#E3D6C1"], ["Mocha", "#7B6152"]]),
  ...F("Greens", [["Sage Mist", "#B9CBB8"], ["Tea Estate", "#4E6B45"], ["Pine Needle", "#1F5A3D"], ["Lime Leaf", "#A7B86A"], ["Olive Grove", "#6F7A3E"], ["Mint Breeze", "#CFE3D4"]]),
  ...F("Blues", [["Lagoon", "#7FA7C4"], ["Ocean Ink", "#26405E"], ["Monsoon Sky", "#A9BFCF"], ["Indigo Night", "#2B3A67"], ["Coral Reef", "#5AA0A8"], ["Morning Haze", "#D3E0E8"]]),
  ...F("Reds & pinks", [["Temple Red", "#A6302A"], ["Terracotta", "#C0623F"], ["Cranberry", "#9E1B2A"], ["Lotus", "#E7B7B4"], ["Rose Quartz", "#E9CFCB"], ["Hibiscus", "#C2415B"]]),
  ...F("Yellows", [["Turmeric", "#E0A93A"], ["Mango", "#F0B550"], ["Gilded Gold", "#C9962E"], ["King Coconut", "#F2C877"], ["Butter", "#F5E3A6"], ["Saffron", "#E3892F"]]),
  ...F("Greys", [["Monsoon Grey", "#8E9499"], ["Charcoal", "#3A3A3C"], ["Granite", "#6B6E70"], ["Fog", "#C9CBCB"], ["Slate", "#55606A"], ["Pebble", "#B4AEA6"]]),
];
const families = ["All", ...Array.from(new Set(shades.map((s) => s.family)))];

export function ColourStudio() {
  const [room, setRoom] = useState(rooms[0]);
  const [colour, setColour] = useState(shades.find((s) => s.name === "Lagoon")!);
  const [strength, setStrength] = useState(55);
  const [fam, setFam] = useState("All");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const t = q.trim().toLowerCase().replace(/^#/, "");
    return shades.filter((s) => (fam === "All" || s.family === fam) && (!t || s.name.toLowerCase().includes(t) || s.hex.toLowerCase().includes(t)));
  }, [fam, q]);

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
      <div>
        <BeforeAfter src={room.src} alt={`${room.label} preview`} colour={colour.hex} strength={strength / 100} className="aspect-[16/10]" />
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm"><span className="mr-2 inline-block size-3 rounded-full align-middle" style={{ background: colour.hex }} /><b>{colour.name}</b> <span className="text-mute">{colour.hex} · {colour.family}</span></p>
          <a href={waLink(`Hi Harsh Apex Projects, which Dulux / Nippon / Causeway shade is closest to "${colour.name}" (${colour.hex})?`)} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-accent hover:underline">Get exact brand code on WhatsApp →</a>
        </div>
      </div>

      <div>
        <p className="eyebrow mb-3">Room</p>
        <div className="flex flex-wrap gap-2">
          {rooms.map((r) => <button key={r.id} aria-pressed={r.id === room.id} onClick={() => setRoom(r)} className="chip">{r.label}</button>)}
        </div>

        <p className="eyebrow mb-3 mt-7">Shade finder</p>
        <label className="relative block">
          <span className="sr-only">Search shades by name or hex</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-mute" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or #hex" className="field rounded-full pl-11" />
        </label>
        <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]">
          {families.map((f) => <button key={f} aria-pressed={f === fam} onClick={() => setFam(f)} className="chip shrink-0 whitespace-nowrap">{f}</button>)}
        </div>
        <div className="mt-4 grid max-h-[260px] grid-cols-6 gap-2 overflow-y-auto pr-1">
          {list.map((c) => (
            <button key={c.hex} onClick={() => setColour(c)} aria-label={`${c.name} ${c.hex}`} aria-pressed={c.hex === colour.hex} title={c.name}
              className={`aspect-square rounded-xl ring-offset-2 ring-offset-paper transition-transform hover:scale-110 ${c.hex === colour.hex ? "ring-2 ring-ink" : "ring-1 ring-black/10"}`} style={{ background: c.hex }} />
          ))}
          {!list.length && <p className="col-span-6 py-6 text-center text-sm text-mute">No shades match.</p>}
        </div>

        <label className="mt-6 block">
          <span className="eyebrow">Tint strength · {strength}%</span>
          <input type="range" min={15} max={85} value={strength} onChange={(e) => setStrength(+e.target.value)} className="mt-3 w-full accent-[var(--color-accent)]" />
        </label>
        <p className="mt-4 text-xs leading-relaxed text-mute">Screen colours are a guide only. We&apos;ll match the closest Dulux, Nippon or Causeway fan-deck code for you.</p>
        <Link href="/shop?c=interior" className="btn-ink mt-5 w-full">Shop interior paints</Link>
      </div>
    </div>
  );
}
