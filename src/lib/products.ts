export type Flavour = {
  slug: string;
  name: string;
  local: string; // name printed on the label
  line: string;
  bottle: string; // transparent cut-out
  color: { base: string; deep: string; soft: string };
};

export const flavours: Flavour[] = [
  {
    slug: "golden-almond",
    name: "Golden Almond",
    local: "Badam",
    line: "Almond and cardamom.",
    bottle: "/images/bottles/golden-almond.webp",
    color: { base: "#F2B723", deep: "#A86A0C", soft: "#FBEBC0" },
  },
  {
    slug: "royal-falooda",
    name: "Royal Falooda",
    local: "Falooda",
    line: "Rose, vermicelli and basil seeds.",
    bottle: "/images/bottles/royal-falooda.webp",
    color: { base: "#EC6F9C", deep: "#B23A68", soft: "#F9DCE6" },
  },
  {
    slug: "velvet-pistachio",
    name: "Velvet Pistachio",
    local: "Pista",
    line: "Smooth, nutty pistachio.",
    bottle: "/images/bottles/velvet-pistachio.webp",
    color: { base: "#8DC95A", deep: "#4F8526", soft: "#E4F2D2" },
  },
];
