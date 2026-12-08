// Central place for business details. Edit here and the whole site updates.

export const site = {
  name: "Kandyan",
  legalName: "Kandyan & Co (Pvt) Ltd",
  // Public address of the site, used for SEO links. Set NEXT_PUBLIC_SITE_URL when hosting elsewhere.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.kandyanco.com",
  description:
    "Kandyan & Co, Mawanella, Sri Lanka. Home of the Kandyan Milk Collection and Seedra by Kandyan.",
  locality: "Mawanella",
  country: "Sri Lanka",
  countryCode: "LK",
  phones: [
    { display: "+94 74 088 3625", tel: "+94740883625" },
    { display: "+94 76 131 7177", tel: "+94761317177" },
  ],
  // Number that receives WhatsApp orders, digits only with country code.
  whatsapp: "94740883625",
  instagram: { handle: "@kandyan_co", url: "https://www.instagram.com/kandyan_co" },
  // Add the Facebook page URL here and the icon appears automatically.
  facebook: "",
} as const;

export function whatsappLink(message = "Hello Kandyan, I would like to place an order.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: "/milk", label: "Milk Collection" },
  { href: "/seedra", label: "Seedra" },
  { href: "/contact", label: "Contact" },
] as const;
