import type { Metadata } from "next";
import { WishlistGrid, RecentlyViewed } from "@/components/Lists";
import { T } from "@/lib/i18n";

export const metadata: Metadata = { title: "Wishlist", robots: { index: false } };

export default function Wishlist() {
  return (
    <div className="container-x pt-10 sm:pt-16">
      <h1 className="display text-4xl sm:text-6xl"><T k="wish.title" /></h1>
      <WishlistGrid />
      <RecentlyViewed />
    </div>
  );
}
