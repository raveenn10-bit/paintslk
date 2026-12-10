import type { Metadata } from "next";
import { ColourStudio } from "@/components/ColourStudio";
import { PaintCalculator } from "@/components/PaintCalculator";

export const metadata: Metadata = { title: "Colour studio, shade finder & paint calculator", description: "Find a shade, compare before and after on real rooms, and calculate how many litres of paint you need." };

export default function Page() {
  return (
    <div className="container-x pt-10 sm:pt-16">
      <p className="eyebrow">Colour studio</p>
      <h1 className="display mt-2 max-w-4xl text-4xl sm:text-6xl">See it on the wall first.</h1>
      <ColourStudio />
      <section id="calculator" className="mt-24 scroll-mt-28">
        <p className="eyebrow">Paint calculator</p>
        <h2 className="display mt-2 text-3xl sm:text-4xl">How much paint do I need?</h2>
        <PaintCalculator />
      </section>
    </div>
  );
}
