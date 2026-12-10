import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopClient } from "@/components/ShopClient";

export const metadata: Metadata = { title: "Shop all paints", description: "Browse 250+ paints, primers, waterproofing and tools from Dulux, Nippon, Asian Paints Causeway, Multilac and more." };

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="container-x py-24 text-mute">Loading products…</div>}>
      <ShopClient />
    </Suspense>
  );
}
