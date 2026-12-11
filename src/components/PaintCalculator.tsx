"use client";

import { useMemo, useState } from "react";
import { waLink } from "@/lib/site";

const SQFT_PER_M2 = 10.7639;

export function PaintCalculator() {
  const [length, setLength] = useState(12);
  const [width, setWidth] = useState(10);
  const [height, setHeight] = useState(10);
  const [doors, setDoors] = useState(1);
  const [windows, setWindows] = useState(2);
  const [coats, setCoats] = useState(2);
  const [coverage, setCoverage] = useState(120); // sq ft per litre per coat

  const r = useMemo(() => {
    const walls = 2 * (length + width) * height;
    const net = Math.max(0, walls - doors * 21 - windows * 15);
    const litres = (net * coats) / coverage;
    const withWaste = litres * 1.1;
    // Pack suggestion using 20L / 10L / 4L / 1L tins
    let left = Math.ceil(withWaste);
    const packs: string[] = [];
    for (const size of [20, 10, 4, 1]) {
      const n = Math.floor(left / size);
      if (n) { packs.push(`${n} × ${size}L`); left -= n * size; }
    }
    return { walls, net, litres: withWaste, packs, m2: net / SQFT_PER_M2 };
  }, [length, width, height, doors, windows, coats, coverage]);

  const Num = ({ label, value, set, unit, min = 0, max = 200 }: { label: string; value: number; set: (n: number) => void; unit?: string; min?: number; max?: number }) => (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <span className="relative mt-1.5 block">
        <input type="number" inputMode="decimal" min={min} max={max} value={value} onChange={(e) => set(Math.min(max, Math.max(min, Number(e.target.value) || 0)))} className="field pr-12" />
        {unit && <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-mute">{unit}</span>}
      </span>
    </label>
  );

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_400px]">
      <div className="grid gap-5 rounded-3xl border border-line bg-white/60 p-6 sm:grid-cols-3 sm:p-8">
        <Num label="Room length" value={length} set={setLength} unit="ft" />
        <Num label="Room width" value={width} set={setWidth} unit="ft" />
        <Num label="Wall height" value={height} set={setHeight} unit="ft" />
        <Num label="Doors" value={doors} set={setDoors} max={20} />
        <Num label="Windows" value={windows} set={setWindows} max={30} />
        <Num label="Coats" value={coats} set={setCoats} min={1} max={4} />
        <label className="block sm:col-span-3">
          <span className="text-sm font-medium">Coverage per litre · {coverage} sq ft</span>
          <input type="range" min={60} max={160} step={5} value={coverage} onChange={(e) => setCoverage(+e.target.value)} className="mt-3 w-full accent-[var(--color-accent)]" />
          <span className="mt-1 block text-xs text-mute">Check the tin — most emulsions cover 100–140 sq ft per litre per coat.</span>
        </label>
      </div>
      <div className="flex flex-col rounded-3xl bg-ink p-8 text-paper">
        <p className="eyebrow text-paper/50">You&apos;ll need about</p>
        <p className="display mt-2 text-6xl tabular-nums">{r.litres.toFixed(1)}<span className="text-4xl"> L</span></p>
        <p className="mt-2 text-sm text-paper/70">For {Math.round(r.net)} sq ft ({r.m2.toFixed(1)} m²) of wall, {coats} coat{coats > 1 ? "s" : ""}, incl. 10% extra.</p>
        {r.packs.length > 0 && <p className="mt-6 text-sm">Suggested tins: <strong>{r.packs.join(" + ")}</strong></p>}
        <a className="btn mt-auto bg-paper pt-0 text-ink hover:bg-accent hover:text-white" style={{ marginTop: "2rem" }} target="_blank" rel="noopener noreferrer"
          href={waLink(`Hi Harsh Apex Projects, I need about ${r.litres.toFixed(1)}L of paint for ${Math.round(r.net)} sq ft (${coats} coats). Can you recommend a product?`)}>
          Get a quote on WhatsApp
        </a>
      </div>
    </div>
  );
}
