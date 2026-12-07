import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { CartProvider } from "@/components/cart/CartProvider";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { JsonLd, organizationLd } from "@/components/JsonLd";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Kandyan Milk Collection | Authentic Sri Lankan Crafted Milk Drinks",
    template: "%s | Kandyan",
  },
  description: site.description,
  keywords: [
    "Kandyan",
    "Kandyan & Co",
    "badam milk Sri Lanka",
    "falooda drink",
    "pistachio milk",
    "flavoured milk Sri Lanka",
    "Mawanella",
    "wholesale milk drinks",
  ],
  openGraph: {
    type: "website",
    siteName: "Kandyan",
    locale: "en_LK",
    url: "/",
    title: "Kandyan Milk Collection",
    description: "Authentic Sri Lankan crafted milk drinks. Fresh, tasty, premium.",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Kandyan Golden Almond, Royal Falooda and Velvet Pistachio bottles" }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#fbf5ec",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="min-h-dvh">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-cocoa focus:px-5 focus:py-3 focus:text-milk">
          Skip to content
        </a>
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
          <WhatsAppFab />
        </CartProvider>
        <JsonLd data={organizationLd()} />
      </body>
    </html>
  );
}
