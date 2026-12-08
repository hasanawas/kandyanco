// Central place for business details. Edit here and the whole site updates.

export const site = {
  name: "Kandyan",
  legalName: "Kandyan & Co (Pvt) Ltd",
  // Public address of the site, used for SEO links. Set NEXT_PUBLIC_SITE_URL when hosting elsewhere.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.kandyanco.com",
  description:
    "Kandyan Milk Collection (Golden Almond, Royal Falooda, Velvet Pistachio) and Seedra basil seed drinks (Mango, Green Apple, Grape, Strawberry). Made in Sri Lanka by Kandyan & Co.",
  country: "Sri Lanka",
  countryCode: "LK",
  phones: [
    { display: "+94 74 088 3625", tel: "+94740883625" },
    { display: "+94 76 131 7177", tel: "+94761317177" },
  ],
  // Number that receives WhatsApp orders, digits only with country code.
  whatsapp: "94740883625",
  instagram: { handle: "@kandyan_co", url: "https://www.instagram.com/kandyan_co" },
  // Add the Facebook page URL here and it appears in the footer automatically.
  facebook: "https://www.facebook.com/share/1AG4Za1kwQ/",
} as const;

export function whatsappLink(message = "Hello Kandyan, I would like to place an order.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: "/", label: "Home" },
  { href: "/products/", label: "Products" },
  { href: "/products/#wholesale", label: "Wholesale" },
  { href: "#contact", label: "Contact" },
] as const;
