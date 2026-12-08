// Product copy comes from the Kandyan catalogue. Photos live in public/images/fw/.

export type Product = {
  id: string;
  name: string;
  type: string;
  tag: string;
  text: string;
  specs: string[];
  notes: string[];
  photo: string;
  c: string; // main colour
  deep: string; // darker shade for text
  soft: string; // light shade for backgrounds
};

export const products: Product[] = [
  {
    id: "almond",
    name: "Golden Almond",
    type: "Almond & Cardamom Infused Milk Drink",
    tag: "Our signature flavour",
    text: "Real almonds and cardamom. Rich, creamy and smooth.",
    specs: ["180 ml", "Sterilised", "Premium quality ingredients"],
    notes: ["Almond", "Cardamom"],
    photo: "/images/fw/photo-almond.webp",
    c: "#f2b723", deep: "#9a5f06", soft: "#fdf0c4",
  },
  {
    id: "falooda",
    name: "Royal Falooda",
    type: "Falooda Inspired Milk Drink",
    tag: "Our sweet indulgence",
    text: "Rose, vermicelli and basil seeds. Dessert in a bottle.",
    specs: ["180 ml", "Sterilised", "Flavour inspired blend"],
    notes: ["Rose", "Vermicelli", "Basil seeds"],
    photo: "/images/fw/photo-falooda.webp",
    c: "#ec6f9c", deep: "#a8275a", soft: "#fde0ea",
  },
  {
    id: "pista",
    name: "Velvet Pistachio",
    type: "Pistachio Flavoured Milk Drink",
    tag: "Our nutty classic",
    text: "Smooth, nutty pistachio in every sip.",
    specs: ["180 ml", "Sterilised", "Made with quality ingredients"],
    notes: ["Pistachio"],
    photo: "/images/fw/photo-pista.webp",
    c: "#8dc95a", deep: "#3f7a1b", soft: "#e6f4d6",
  },
];

export const about = "Real ingredients. Smooth taste. Made in Sri Lanka.";

// Quality points shown on the landing page (from the catalogue).
export const quality = ["Premium quality ingredients", "Sterilised", "Secure packaging", "Retail-ready labelling"];

export const carton = ["63 × 180 ml glass bottles (Milk Collection)", "24 × 250 ml bottles (Seedra)", "Secure packaging", "Retail-ready labelling", "Easy stacking and display"];

// Seedra by Kandyan: basil seed drinks. Photos in public/images/seedra/ are cut from the range photo.
export type SeedraFlavour = { id: string; name: string; line: string; photo: string; c: string; deep: string; soft: string };

export const seedra = {
  name: "Seedra by Kandyan",
  type: "Basil Seed Drink",
  headline: "Little seeds,\nbig refreshment.",
  text: "Fruity drinks with soft basil seeds. Four flavours, 250 ml.",
  specs: ["250 ml", "4 flavours", "With basil seeds"],
  carton: "24 × 250 ml bottles per carton",
  photo: "/images/seedra/range.webp",
  flavours: [
    { id: "mango", name: "Mango", line: "Sunny, sweet and golden.", photo: "/images/seedra/photo-mango.webp", c: "#f5a623", deep: "#a15c00", soft: "#fdebc8" },
    { id: "green-apple", name: "Green Apple", line: "Crisp, fresh and bright.", photo: "/images/seedra/photo-green-apple.webp", c: "#7cc242", deep: "#3d7a12", soft: "#e3f3d3" },
    { id: "grape", name: "Grape", line: "Deep, rich and juicy.", photo: "/images/seedra/photo-grape.webp", c: "#7b3fa0", deep: "#5b2580", soft: "#ece0f4" },
    { id: "strawberry", name: "Strawberry", line: "Sweet, pink and playful.", photo: "/images/seedra/photo-strawberry.webp", c: "#e8526f", deep: "#a8203c", soft: "#fbdde3" },
  ] as SeedraFlavour[],
};
