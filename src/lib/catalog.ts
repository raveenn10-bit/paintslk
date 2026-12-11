import raw from "@/data/catalog.json";

export type Product = {
  id: number;
  name: string;
  slug: string;
  sku: string;
  type: "simple" | "variable";
  brand: string;
  cats: string[];
  price: number;
  regular: number;
  min: number;
  max: number;
  discount: number;
  onSale: boolean;
  inStock: boolean;
  images: string[];
  attrs: { name: string; options: string[] }[];
  desc: string;
  coverage: string;
};

export const products = raw as Product[];

export type Collection = {
  slug: string;
  title: string;
  blurb: string;
  match: string[];
  swatch: string;
  photo?: string;
};

/** Curated shopping collections, mapped onto the original paints.lk category taxonomy. */
export const collections: Collection[] = [
  { slug: "interior", title: "Interior Walls", blurb: "Emulsions for living rooms, bedrooms and kitchens", match: ["Interior Wall Paint"], swatch: "#E9DCC9", photo: "/images/room_bedroom.jpg" },
  { slug: "exterior", title: "Exterior Walls", blurb: "Weather-shield finishes built for monsoon rain", match: ["Exterior Wall Paint"], swatch: "#C8D6CF", photo: "/images/banner_courtyard.jpg" },
  { slug: "primers", title: "Primers & Undercoats", blurb: "Sealers, putty and alkali-resistant primers", match: ["Primers and Undercoats", "Primers And Other Coatings"], swatch: "#DADAD5", photo: "https://paints.lk/wp-content/uploads/2022/02/primer-paint-min.jpg" },
  { slug: "wood", title: "Wood & Furniture", blurb: "Lacquers, stains, preservatives and wood putty", match: ["Wood and Furniture"], swatch: "#B9825A", photo: "https://paints.lk/wp-content/uploads/2022/02/waterbase-min.jpg" },
  { slug: "metal", title: "Metal & Railings", blurb: "Enamels and anti-corrosive coats for gates and grills", match: ["Metal Furniture & Railings"], swatch: "#3E4C59", photo: "/images/banner_wood_metal.jpg" },
  { slug: "waterproofing", title: "Waterproofing", blurb: "Roof, slab and wall waterproofing systems", match: ["Waterproofing"], swatch: "#7FA7C4", photo: "https://paints.lk/wp-content/uploads/2022/02/cementitious-waterproofing-services-500x500-1-2-e1644896720335.jpg" },
  { slug: "spray", title: "Spray Paints", blurb: "Aerosols for quick touch-ups and craft", match: ["Aerosol Spray paint"], swatch: "#D9381E" },
  { slug: "floor-roof", title: "Floor & Roof", blurb: "Tough coatings for floors, roofs and sheets", match: ["Floor Paint", "Roofing Paints"], swatch: "#8C7B6B", photo: "/images/insp_sl_villa.jpg" },
  { slug: "tools", title: "Tools & Sundries", blurb: "Brushes, rollers, tapes, abrasives and adhesives", match: ["Tools and Accessories", "Supplementary", "Ancillaries"], swatch: "#E7B84A", photo: "https://paints.lk/wp-content/uploads/2022/02/GettyImages-1138365767_705x550-e1644896569104.jpg" },
];

export type Brand = { name: string; slug: string; match: string[]; inner: string; outer: string; hero?: string; blurb: string };

export const brands: Brand[] = [
  { name: "Nippon Paint", slug: "nippon-paint", match: ["Nippon Paint", "Nippolac"], inner: "#a31d27", outer: "#5b0a11", hero: "/images/hero/nippon-hero.webp", blurb: "The Coatings Expert — emulsions, enamels and Nippolac finishes with strong anti-fungal protection." },
  { name: "Dulux", slug: "dulux", match: ["Dulux"], inner: "#2a47a6", outer: "#0e1d60", hero: "/images/hero/dulux-hero.webp", blurb: "Premium interior and exterior emulsions, Weathershield and Woodcare from one of the world's best-known paint brands." },
  { name: "Asian Paints Causeway", slug: "asian-paints-causeway", match: ["Asian Paints Causeway"], inner: "#963220", outer: "#51150b", hero: "/images/hero/causeway-hero.webp", blurb: "Smooth, washable architectural coatings in rich earthy tones." },
  { name: "Multilac", slug: "multilac", match: ["Multilac"], inner: "#737b3d", outer: "#393f1b", hero: "/images/hero/multilac-hero.webp", blurb: "Sri Lanka's own household paint brand — primers, emulsions and lead-safe finishes." },
  { name: "Robbialac", slug: "robbialac", match: ["Robbialac"], inner: "#2f6f8f", outer: "#12313f", blurb: "Durable enamels, wood finishes and protective coatings." },
  { name: "Selleys", slug: "selleys", match: ["Selleys"], inner: "#c8361c", outer: "#5e170b", blurb: "Fillers, sealants and adhesives for a perfect surface before you paint." },
  { name: "JAT / Sayerlack", slug: "jat-sayerlack", match: ["JAT / Sayerlack"], inner: "#4a3a2c", outer: "#1c1510", blurb: "Professional wood coatings, lacquers and stains." },
];

export const brandBySlug = (slug: string) => brands.find((b) => b.slug === slug);
export const brandSlug = (name: string) => brands.find((b) => b.name === name)?.slug;


export const inCollection = (p: Product, c: Collection) => p.cats.some((x) => c.match.includes(x));
export const inBrand = (p: Product, brand: string) =>
  (brands.find((b) => b.name === brand)?.match ?? [brand]).includes(p.brand);

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);

export const collectionOf = (p: Product) => collections.find((c) => inCollection(p, c));

export function related(p: Product, n = 4) {
  const c = collectionOf(p);
  return products
    .filter((x) => x.id !== p.id && x.inStock && (c ? inCollection(x, c) : x.brand === p.brand))
    .sort((a, b) => Number(b.brand === p.brand) - Number(a.brand === p.brand))
    .slice(0, n);
}

export const bestDeals = (n = 8) =>
  products.filter((p) => p.inStock && p.discount > 0 && p.images.length).sort((a, b) => b.discount - a.discount).slice(0, n);

export const formatLKR = (v: number) =>
  "Rs " + Math.round(v).toLocaleString("en-LK", { maximumFractionDigits: 0 });

export const displayBrand = (b: string) => (b === "Other Brands" ? "Harsh Apex Select" : b);

/** Sort litre / size options into a natural order (1L, 4L, 10L, 20L). */
export function sortOptions(opts: string[]) {
  const num = (s: string) => parseFloat(s.replace(/[^0-9.]/g, "")) || 0;
  return [...opts].sort((a, b) => num(a) - num(b) || a.localeCompare(b));
}

const PAINT_COLLECTIONS = ["interior", "exterior", "wood", "metal", "floor-roof", "waterproofing"];

/** "Complete the job" companions for a paint: a primer/undercoat, a roller and a brush. */
export function bundleFor(p: Product): Product[] {
  const c = collectionOf(p);
  if (!c || !PAINT_COLLECTIONS.includes(c.slug)) return [];
  const ok = (x: Product) => x.inStock && x.images.length > 0 && x.price > 0 && x.id !== p.id;
  const sameBrandFirst = (a: Product, b: Product) => Number(b.brand === p.brand) - Number(a.brand === p.brand) || a.price - b.price;
  const primerCats = c.slug === "wood" ? ["Wood Putty", "Wood Preservative"] : c.slug === "metal" ? ["Metal", "Anticorrosive"] : ["Wall", "Interior", "Primers and Undercoats"];
  const primer = products.filter((x) => ok(x) && x.cats.some((k) => primerCats.includes(k))).sort(sameBrandFirst)[0];
  const roller = products.filter((x) => ok(x) && x.cats.includes("Rollers")).sort((a, b) => a.price - b.price)[0];
  const brush = products.filter((x) => ok(x) && x.cats.includes("Paint Brush")).sort((a, b) => a.price - b.price)[0];
  return [primer, roller, brush].filter(Boolean) as Product[];
}
