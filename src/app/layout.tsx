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
  metadataBase: new URL("https://paints.lk"),
  title: { default: "Paints.lk — Sri Lanka's online paint store", template: "%s · Paints.lk" },
  description: "Shop Dulux, Nippon, Asian Paints Causeway, Multilac, Robbialac and more. Genuine paints, primers, waterproofing and tools with island-wide delivery.",
  openGraph: { type: "website", siteName: "Paints.lk", images: ["/images/hero/dulux-hero.webp"] },
  icons: { icon: "https://paints.lk/wp-content/uploads/2022/06/cropped-fav-270x270.png" },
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
