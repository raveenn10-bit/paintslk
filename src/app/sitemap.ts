import type { MetadataRoute } from "next";
import { products } from "@/lib/catalog";

const base = "https://paintslk-eight.vercel.app";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/shop", "/colour-studio", "/about", "/contact"].map((p) => ({ url: base + p })),
    ...products.map((p) => ({ url: `${base}/product/${p.slug}` })),
  ];
}
