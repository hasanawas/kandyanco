// Shops and supermarkets that stock Kandyan. To add one: put the logo in
// public/images/clients/ (WebP or PNG, trimmed) and add a line below.
export type Client = { name: string; logo: string; url?: string };

export const clients: Client[] = [
  { name: "SPAR", logo: "/images/clients/spar.webp" },
  { name: "Odera Hyper Market", logo: "/images/clients/odera.webp" },
  { name: "The Good Farmer", logo: "/images/clients/the-good-farmer.webp" },
  { name: "Supun Super Center", logo: "/images/clients/supun-super-center.webp" },
  { name: "My Market", logo: "/images/clients/my-market.webp" },
  { name: "MKB", logo: "/images/clients/mkb.webp" },
  { name: "Jinnah Bakers", logo: "/images/clients/jinnah-bakers.webp" },
  { name: "Dark Dine", logo: "/images/clients/dark-dine.webp" },
];
