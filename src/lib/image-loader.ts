// Static hosting has no image optimizer, so images are served as-is from public/.
// This only adds the base path (e.g. /kandyanco on GitHub Pages).
export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (!src.startsWith("/")) return src;
  return `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${src}?w=${width}`;
}

export function asset(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;
}
