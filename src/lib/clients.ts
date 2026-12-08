// Shops and supermarkets that stock Kandyan. To add one: put the logo in
// public/images/clients/ (transparent PNG works best) and add a line below.
export type Client = { name: string; logo: string; url?: string };

export const clients: Client[] = [
  { name: "Odera Hyper Market", logo: "/images/clients/odera.webp" },
  { name: "The Good Farmer", logo: "/images/clients/the-good-farmer.webp" },
];
