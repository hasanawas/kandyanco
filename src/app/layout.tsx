import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WaFab } from "@/components/WaFab";
import { Motion } from "@/components/Motion";
import { JsonLd, organizationLd } from "@/components/JsonLd";

const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-outfit", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Kandyan Milk Collection & Seedra | Made in Sri Lanka",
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
    "Seedra by Kandyan",
  ],
  openGraph: {
    type: "website",
    siteName: "Kandyan",
    locale: "en_LK",
    url: "/",
    title: "Kandyan Milk Collection",
    description: site.description,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Kandyan Golden Almond, Royal Falooda and Velvet Pistachio bottles" }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#fff8ec",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={outfit.variable}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Motion />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WaFab />
        <JsonLd data={organizationLd()} />
      </body>
    </html>
  );
}
