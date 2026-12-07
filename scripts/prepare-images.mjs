// Builds web-ready images in public/ from the original brand files in brand/.
// Run with: npm run images
import sharp from "sharp";
import { mkdir, copyFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..", "brand"); // original brand files
const pub = path.resolve(here, "..", "public");
const out = (...p) => path.join(pub, ...p);

for (const d of ["images/bottles", "images/photos", "images/brand"]) await mkdir(out(d), { recursive: true });

/**
 * Cut a bottle out of its white studio background: flood-fill near-white
 * pixels from the image border, then soften the mask edge.
 */
async function cutout(src, dest) {
  const { data, info } = await sharp(path.join(root, src))
    .extract({ left: 1900, top: 0, width: 2600, height: 4267 })
    .resize({ width: 1000 })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const isBg = (i) => {
    const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
    const mn = Math.min(r, g, b), mx = Math.max(r, g, b);
    return mn > 228 && mx - mn < 14;
  };
  const mask = new Uint8Array(w * h); // 1 = background
  const stack = [];
  for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1);
  while (stack.length) {
    const i = stack.pop();
    if (mask[i] || !isBg(i)) continue;
    mask[i] = 1;
    const x = i % w, y = (i / w) | 0;
    if (x > 0) stack.push(i - 1);
    if (x < w - 1) stack.push(i + 1);
    if (y > 0) stack.push(i - w);
    if (y < h - 1) stack.push(i + w);
  }
  // alpha with a small box blur for anti-aliased edges
  const alpha = new Uint8Array(w * h);
  const R = 1;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let s = 0, n = 0;
      for (let dy = -R; dy <= R; dy++)
        for (let dx = -R; dx <= R; dx++) {
          const xx = x + dx, yy = y + dy;
          if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
          s += mask[yy * w + xx] ? 0 : 255;
          n++;
        }
      alpha[y * w + x] = Math.round(s / n);
    }
  const rgba = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    rgba[i * 4] = data[i * 3];
    rgba[i * 4 + 1] = data[i * 3 + 1];
    rgba[i * 4 + 2] = data[i * 3 + 2];
    rgba[i * 4 + 3] = alpha[i];
  }
  await sharp(rgba, { raw: { width: w, height: h, channels: 4 } })
    .trim({ threshold: 1 })
    .resize({ height: 1200, withoutEnlargement: true })
    .png({ compressionLevel: 9, palette: false })
    .toFile(out("images/bottles", dest));
  console.log("bottle", dest);
}

const bottles = {
  "bottle-golden-almond.png": "golden-almond",
  "bottle-royal-falooda.png": "royal-falooda",
  "bottle-velvet-pistachio.png": "velvet-pistachio",
};
for (const [src, name] of Object.entries(bottles)) {
  await cutout(src, `${name}.png`);
  // lighter WebP for the site (PNG is kept for building the sharing image)
  await sharp(out("images/bottles", `${name}.png`)).resize({ height: 1000 }).webp({ quality: 82, alphaQuality: 90 }).toFile(out("images/bottles", `${name}.webp`));
  // studio photo on white, for galleries and social sharing
  await sharp(path.join(root, src))
    .extract({ left: 1900, top: 0, width: 2600, height: 4267 })
    .resize({ width: 700 })
    .flatten({ background: "#ffffff" })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(out("images/photos", `${name}.jpg`));
}

// Photos, resized for the web (max widths match the sizes used in the pages)
const photos = {
  "trio.jpg": ["trio.jpg", 1000],
  "poster.jpg": ["poster.jpg", 1280],
  "logo-paper.jpg": ["logo-paper.jpg", 1280],
  "logo-dark.jpg": ["logo-dark.jpg", 780],
  "logo-white.jpg": ["logo-white.jpg", 1280],
  "seedra-square.jpg": ["seedra.jpg", 1280],
};
for (const [from, [to, w]] of Object.entries(photos)) {
  await sharp(path.join(root, from))
    .resize({ width: w, withoutEnlargement: true })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(out("images/photos", to));
}

// Logos (originals are large transparent PNGs)
await sharp(path.join(root, "kandyan-logo.png")).trim().resize({ width: 900 }).png().toFile(out("images/brand/kandyan-logo.png"));
await sharp(path.join(root, "seedra-logo.png")).trim().resize({ width: 700 }).png().toFile(out("images/brand/seedra-logo.png"));// Cream version of the Kandyan logo for dark backgrounds
{
  const { data, info } = await sharp(out("images/brand/kandyan-logo.png")).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    data[i] = 0xfb; data[i + 1] = 0xf0; data[i + 2] = 0xdc;
  }
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toFile(out("images/brand/kandyan-logo-light.png"));
}

await copyFile(path.join(root, "kandyan-catalogue.pdf"), out("kandyan-catalogue.pdf"));

// Open Graph image: three bottles on milk with arches
{
  const W = 1200, H = 630;
  const arches = [
    ["#FADBE6", "#EC6F9C"],
    ["#FCEBB4", "#F2B723"],
    ["#E3F3CF", "#8DC95A"],
  ];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs>${arches.map((a, i) => `<linearGradient id="g${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a[0]}"/><stop offset="1.4" stop-color="${a[1]}"/></linearGradient>`).join("")}</defs>
    <rect width="100%" height="100%" fill="#FBF5EC"/>
    ${[0, 1, 2].map((i) => `<path d="M${680 + i * 170} ${H} V${i === 1 ? 150 : 210} a75 75 0 0 1 150 0 V${H} Z" fill="url(#g${i})"/>`).join("")}
    <text x="70" y="250" font-family="Georgia, serif" font-size="62" fill="#3B2714">Milk, crafted</text>
    <text x="70" y="320" font-family="Georgia, serif" font-size="62" fill="#3B2714">the <tspan font-style="italic" fill="#C9952B">Kandyan</tspan> way.</text>
    <text x="72" y="390" font-family="Arial, sans-serif" font-size="22" letter-spacing="5" fill="#5C4324">FRESH &#183; TASTY &#183; PREMIUM</text>
  </svg>`;
  const bottle = async (f, hgt) => sharp(out("images/bottles", f)).resize({ height: hgt }).toBuffer({ resolveWithObject: true });
  const b = await Promise.all([bottle("royal-falooda.png", 400), bottle("golden-almond.png", 470), bottle("velvet-pistachio.png", 400)]);
  const centers = [755, 925, 1095];
  await sharp(Buffer.from(svg))
    .composite(b.map((x, i) => ({ input: x.data, left: Math.round(centers[i] - x.info.width / 2), top: H - x.info.height - 20 })))
    .jpeg({ quality: 86 })
    .toFile(out("images", "og.jpg"));
}

// Favicons: cream K on cocoa
const iconSvg = (s) => `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="22" fill="#3B2714"/>
  <text x="50" y="72" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="68" fill="#F3D98D">K</text></svg>`;
await sharp(Buffer.from(iconSvg(512))).png().toFile(path.resolve(here, "..", "src", "app", "icon.png"));
await sharp(Buffer.from(iconSvg(180))).png().toFile(path.resolve(here, "..", "src", "app", "apple-icon.png"));

console.log("done");
