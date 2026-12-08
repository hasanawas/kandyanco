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
    text: "Made with real almonds and aromatic cardamom, this rich and creamy blend delivers natural energy, wholesome nutrition and a smooth traditional taste you'll love.",
    specs: ["180 ml", "Sterilised", "Premium quality ingredients"],
    notes: ["Almond", "Cardamom"],
    photo: "/images/fw/photo-almond.jpg",
    c: "#f2b723", deep: "#9a5f06", soft: "#fdf0c4",
  },
  {
    id: "falooda",
    name: "Royal Falooda",
    type: "Falooda Inspired Milk Drink",
    tag: "Our sweet indulgence",
    text: "Infused with vermicelli, basil seeds and falooda flavour, this vibrant drink delivers a nostalgic dessert experience in a convenient bottle.",
    specs: ["180 ml", "Sterilised", "Flavour inspired blend"],
    notes: ["Rose", "Vermicelli", "Basil seeds"],
    photo: "/images/fw/photo-falooda.jpg",
    c: "#ec6f9c", deep: "#a8275a", soft: "#fde0ea",
  },
  {
    id: "pista",
    name: "Velvet Pistachio",
    type: "Pistachio Flavoured Milk Drink",
    tag: "Our nutty classic",
    text: "Blended with the delicate taste of pistachios, this smooth milk drink offers a refreshing nutty experience with every sip.",
    specs: ["180 ml", "Sterilised", "Made with quality ingredients"],
    notes: ["Pistachio"],
    photo: "/images/fw/photo-pista.jpg",
    c: "#8dc95a", deep: "#3f7a1b", soft: "#e6f4d6",
  },
];

export const about =
  "Inspired by nature's richness, our milk drinks blend wholesome ingredients with smooth, refreshing flavour. From pistachio to badam and falooda, every sip delivers pure natural goodness.";

export const carton = ["63 × 180 ml glass bottles (Milk Collection)", "24 × 250 ml bottles (Seedra)", "Secure packaging", "Retail-ready labelling", "Easy stacking and display"];

// Seedra by Kandyan: basil seed drinks. Photos in public/images/seedra/ are cut from the range photo.
export type SeedraFlavour = { id: string; name: string; line: string; photo: string; c: string; deep: string; soft: string };

export const seedra = {
  name: "Seedra by Kandyan",
  type: "Basil Seed Drink",
  headline: "Little seeds,\nbig refreshment.",
  text: "Seedra is our basil seed drink: a light, fruity sip with soft basil seeds floating in every bottle. Four bright flavours, in a 250 ml bottle made to go wherever you do.",
  specs: ["250 ml", "4 flavours", "With basil seeds"],
  carton: "24 × 250 ml bottles per carton",
  photo: "/images/seedra/range.jpg",
  flavours: [
    { id: "mango", name: "Mango", line: "Sunny, sweet and golden.", photo: "/images/seedra/photo-mango.jpg", c: "#f5a623", deep: "#a15c00", soft: "#fdebc8" },
    { id: "green-apple", name: "Green Apple", line: "Crisp, fresh and bright.", photo: "/images/seedra/photo-green-apple.jpg", c: "#7cc242", deep: "#3d7a12", soft: "#e3f3d3" },
    { id: "grape", name: "Grape", line: "Deep, rich and juicy.", photo: "/images/seedra/photo-grape.jpg", c: "#7b3fa0", deep: "#5b2580", soft: "#ece0f4" },
    { id: "strawberry", name: "Strawberry", line: "Sweet, pink and playful.", photo: "/images/seedra/photo-strawberry.jpg", c: "#e8526f", deep: "#a8203c", soft: "#fbdde3" },
  ] as SeedraFlavour[],
};
