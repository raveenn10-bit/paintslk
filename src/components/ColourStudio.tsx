"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";

const rooms = [
  { id: "bedroom", label: "Bedroom", src: "/images/room_bedroom.jpg" },
  { id: "kitchen", label: "Kitchen", src: "/images/room_kitchen.jpg" },
  { id: "living", label: "Living room", src: "/images/insp_sl_living.jpg" },
];

const palette = [
  { name: "Ivory Lace", hex: "#EFE6D2" },
  { name: "Sandstone", hex: "#D9C3A0" },
  { name: "Sage Mist", hex: "#B9CBB8" },
  { name: "Lagoon", hex: "#7FA7C4" },
  { name: "Monsoon Grey", hex: "#8E9499" },
  { name: "Terracotta", hex: "#C0623F" },
  { name: "Cinnamon", hex: "#9A5B34" },
  { name: "Temple Red", hex: "#A6302A" },
  { name: "Tea Estate", hex: "#4E6B45" },
  { name: "Ocean Ink", hex: "#26405E" },
  { name: "Turmeric", hex: "#E0A93A" },
  { name: "Charcoal", hex: "#3A3A3C" },
];

export function ColourStudio() {
  const [room, setRoom] = useState(rooms[0]);
  const [colour, setColour] = useState(palette[3]);
  const [strength, setStrength] = useState(55);

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_340px]">
      <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-paper-2">
        <Image src={room.src} alt={`${room.label} preview`} fill priority sizes="(max-width:1024px) 100vw, 70vw" className="object-cover" />
        <motion.div className="absolute inset-0 mix-blend-multiply" animate={{ backgroundColor: colour.hex, opacity: strength / 100 }} transition={{ duration: 0.5 }} />
        <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold backdrop-blur">
          {colour.name} <span className="font-normal text-mute">{colour.hex}</span>
        </div>
      </div>
      <div>
        <p className="eyebrow mb-3">Room</p>
        <div className="flex flex-wrap gap-2">
          {rooms.map((r) => (
            <button key={r.id} aria-pressed={r.id === room.id} onClick={() => setRoom(r)} className="chip">{r.label}</button>
          ))}
        </div>
        <p className="eyebrow mb-3 mt-8">Colour</p>
        <div className="grid grid-cols-6 gap-2">
          {palette.map((c) => (
            <button key={c.hex} onClick={() => setColour(c)} aria-label={c.name} aria-pressed={c.hex === colour.hex}
              className={`aspect-square rounded-xl ring-offset-2 ring-offset-paper transition-transform hover:scale-110 ${c.hex === colour.hex ? "ring-2 ring-ink" : "ring-1 ring-black/10"}`} style={{ background: c.hex }} />
          ))}
        </div>
        <label className="mt-8 block">
          <span className="eyebrow">Tint strength · {strength}%</span>
          <input type="range" min={15} max={85} value={strength} onChange={(e) => setStrength(+e.target.value)} className="mt-3 w-full accent-[var(--color-accent)]" />
        </label>
        <p className="mt-6 text-xs leading-relaxed text-mute">Screen colours are a guide only. Ask us for the closest shade code from Dulux, Nippon or Causeway fan decks.</p>
        <Link href="/shop?c=interior" className="btn-ink mt-6 w-full">Shop interior paints</Link>
      </div>
    </div>
  );
}
