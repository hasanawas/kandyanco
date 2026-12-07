// Central place for business details. Edit here and the whole site updates.
import { asset } from "./image-loader";

export const site = {
  name: "Kandyan",
  legalName: "Kandyan & Co (Pvt) Ltd",
  // Public address of the site, used for SEO links. Set NEXT_PUBLIC_SITE_URL when hosting elsewhere.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.kandyanco.com",
  tagline: "Authentic Sri Lankan Crafted Milk Drinks",
  description:
    "Kandyan Milk Collection: authentic Sri Lankan crafted milk drinks. Golden Almond, Royal Falooda and Velvet Pistachio in sterilized 180ml glass bottles, made by Kandyan & Co (Pvt) Ltd, Mawanella.",
  address: {
    line: "Kandyan & Co (Pvt) Ltd",
    locality: "Mawanella",
    country: "Sri Lanka",
    countryCode: "LK",
  },
  phones: [
    { display: "+94 74 088 3625", tel: "+94740883625" },
    { display: "+94 76 131 7177", tel: "+94761317177" },
  ],
  // Number that receives WhatsApp orders, digits only with country code.
  whatsapp: "94740883625",
  social: {
    instagram: { handle: "@kandyan_co", url: "https://www.instagram.com/kandyan_co" },
    // TODO: replace with the real Facebook page URL when available.
    facebook: { handle: "Kandyan & Co", url: "" },
  },
  cartonSize: 63,
  bottleSize: "180ml",
  catalogue: asset("/kandyan-catalogue.pdf"),
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const nav = [
  { href: "/products", label: "Flavours" },
  { href: "/quality", label: "Quality" },
  { href: "/wholesale", label: "Wholesale" },
  { href: "/about", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;
