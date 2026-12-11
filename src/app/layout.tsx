import type { Metadata, Viewport } from "next";
import "@fontsource-variable/montserrat";
import "./globals.css";
import { CartProvider } from "@/components/cart";
import { LangProvider } from "@/lib/i18n";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { ScrollProgress } from "@/components/LiveBits";
import { SantaTour } from "@/components/xmas/SantaTour";


export const metadata: Metadata = {
  metadataBase: new URL("https://paintslk-eight.vercel.app"),
  title: { default: "Harsh Apex Projects — Sri Lanka's online paint store", template: "%s · Harsh Apex Projects" },
  description: "Shop Dulux, Nippon, Asian Paints Causeway, Multilac, Robbialac and more. Genuine paints, primers, waterproofing and tools with island-wide delivery.",
  openGraph: { type: "website", siteName: "Harsh Apex Projects", images: ["/images/hero/dulux-hero.webp"] },
};

export const viewport: Viewport = { themeColor: "#151311", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LangProvider>
        <CartProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">Skip to content</a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
          <WhatsAppFloat />
          <ScrollProgress />
          <SantaTour />
        </CartProvider>
        </LangProvider>
      </body>
    </html>
  );
}
