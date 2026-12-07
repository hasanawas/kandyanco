import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/sections";
import { Gallery, type Shot } from "@/components/Gallery";
import { site } from "@/lib/site";
import { InstagramIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Kandyan Golden Almond, Royal Falooda and Velvet Pistachio in pictures.",
  alternates: { canonical: "/gallery" },
};

const shots: Shot[] = [
  { src: "/images/photos/trio.jpg", alt: "The three Kandyan flavours side by side", w: 988, h: 1280, span: "row-span-2" },
  { src: "/images/photos/poster.jpg", alt: "Kandyan bottles in a milk splash", w: 1280, h: 1190, span: "col-span-2" },
  { src: "/images/photos/logo-paper.jpg", alt: "Kandyan logo on textured paper", w: 1280, h: 1280 },
  { src: "/images/photos/logo-dark.jpg", alt: "Kandyan logo on black", w: 780, h: 1280, span: "row-span-2" },
  { src: "/images/photos/golden-almond.jpg", alt: "Golden Almond bottle", w: 700, h: 1149, fit: "contain", bg: "#FCEBB4" },
  { src: "/images/photos/royal-falooda.jpg", alt: "Royal Falooda bottle", w: 700, h: 1149, fit: "contain", bg: "#FADBE6" },
  { src: "/images/photos/velvet-pistachio.jpg", alt: "Velvet Pistachio bottle", w: 700, h: 1149, fit: "contain", bg: "#E3F3CF" },
  { src: "/images/photos/seedra.jpg", alt: "Seedra by Kandyan logo", w: 1280, h: 1280, fit: "contain", span: "col-span-2" },
  { src: "/images/photos/logo-white.jpg", alt: "Kandyan logo", w: 1280, h: 1280, fit: "contain" },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={
          <>
            Kandyan <em className="text-gilt">in pictures.</em>
          </>
        }
        lede="Bottles, labels and the colours of the collection."
      >
        <a href={site.social.instagram.url} target="_blank" rel="noopener" className="btn btn-ghost mt-8">
          <InstagramIcon className="size-5" /> Follow {site.social.instagram.handle}
        </a>
      </PageHero>
      <section className="pb-24 sm:pb-32">
        <div className="wrap">
          <Gallery shots={shots} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
