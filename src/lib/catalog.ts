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

export const brands = [
  { name: "Nippon Paint", match: ["Nippon Paint", "Nippolac"] },
  { name: "Dulux", match: ["Dulux"] },
  { name: "Asian Paints Causeway", match: ["Asian Paints Causeway"] },
  { name: "Multilac", match: ["Multilac"] },
  { name: "Robbialac", match: ["Robbialac"] },
  { name: "Selleys", match: ["Selleys"] },
  { name: "JAT / Sayerlack", match: ["JAT / Sayerlack"] },
];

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

export const displayBrand = (b: string) => (b === "Other Brands" ? "Paints.lk Select" : b);

/** Sort litre / size options into a natural order (1L, 4L, 10L, 20L). */
export function sortOptions(opts: string[]) {
  const num = (s: string) => parseFloat(s.replace(/[^0-9.]/g, "")) || 0;
  return [...opts].sort((a, b) => num(a) - num(b) || a.localeCompare(b));
}
