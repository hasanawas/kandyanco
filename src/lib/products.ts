export type Product = {
  slug: string;
  name: string;
  local: string; // name as printed on the label
  kicker: string; // short role in the range
  headline: string;
  subtitle: string;
  description: string;
  story: string;
  notes: string[]; // what goes into it
  highlights: string[];
  bottle: string; // transparent cut-out
  photo: string; // studio photo on white
  color: {
    base: string; // main flavour colour
    deep: string; // darker shade for text on light
    soft: string; // pale wash
  };
};

export const products: Product[] = [
  {
    slug: "golden-almond",
    name: "Golden Almond",
    local: "Badam",
    kicker: "Our Signature Flavour",
    headline: "A golden blend of natural strength",
    subtitle: "Almond & Cardamom Infused Milk Drink",
    description:
      "Made with real almonds and aromatic cardamom, this rich and creamy blend delivers natural energy, wholesome nutrition and a smooth traditional taste you'll love.",
    story:
      "Badam milk is a staple of celebration tables and evening tea across Sri Lanka. We keep it honest: real almonds, a warm lift of cardamom and creamy milk, bottled so it tastes the same at the first sip and the last.",
    notes: ["Real almonds", "Cardamom", "Creamy milk"],
    highlights: ["180ml glass bottle", "Sterilized", "Premium quality ingredients"],
    bottle: "/images/bottles/golden-almond.webp",
    photo: "/images/photos/golden-almond.jpg",
    color: { base: "#F2B723", deep: "#A86A0C", soft: "#FCEBB4" },
  },
  {
    slug: "royal-falooda",
    name: "Royal Falooda",
    local: "Falooda",
    kicker: "Our Sweet Indulgence",
    headline: "A royal twist of sweet delight",
    subtitle: "Falooda Inspired Milk Drink",
    description:
      "Infused with vermicelli, basil seeds and falooda flavour, this vibrant drink delivers a nostalgic dessert experience in a convenient bottle.",
    story:
      "Falooda is the dessert of seaside evenings and festival stalls: rose, soft vermicelli and basil seeds swirling in cold milk. Royal Falooda brings that glass home in a bottle you can carry anywhere.",
    notes: ["Vermicelli", "Basil seeds", "Rose falooda flavour"],
    highlights: ["180ml glass bottle", "Sterilized", "Flavour inspired blend"],
    bottle: "/images/bottles/royal-falooda.webp",
    photo: "/images/photos/royal-falooda.jpg",
    color: { base: "#EC6F9C", deep: "#B23A68", soft: "#FADBE6" },
  },
  {
    slug: "velvet-pistachio",
    name: "Velvet Pistachio",
    local: "Pista",
    kicker: "Our Nutty Classic",
    headline: "A creamy twist of nutty freshness",
    subtitle: "Pistachio Flavoured Milk Drink",
    description:
      "Blended with the delicate taste of pistachios, this smooth milk drink offers a refreshing nutty experience with every sip.",
    story:
      "Velvet Pistachio is the calm one of the family: gentle, nutty and cool, the drink you reach for on a hot afternoon. Smooth milk carries the delicate taste of pistachio without being heavy.",
    notes: ["Pistachio", "Smooth milk", "Delicately sweet"],
    highlights: ["180ml glass bottle", "Sterilized", "Made with quality ingredients"],
    bottle: "/images/bottles/velvet-pistachio.webp",
    photo: "/images/photos/velvet-pistachio.jpg",
    color: { base: "#8DC95A", deep: "#4F8526", soft: "#E3F3CF" },
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
