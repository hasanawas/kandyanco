import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";
import { site } from "@/lib/site";
import { PageHero, CtaBand } from "@/components/sections";
import { Reveal } from "@/components/Reveal";
import { LabelFrame } from "@/components/LabelFrame";
import { ArrowIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Flavours",
  description:
    "The Kandyan Milk Collection: Golden Almond (Badam), Royal Falooda and Velvet Pistachio (Pista) crafted milk drinks in sterilized 180ml glass bottles.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="The Kandyan Milk Collection"
        title={
          <>
            Three flavours, <em className="text-gilt">one family.</em>
          </>
        }
        lede="Every Kandyan drink is sterilized and sealed in a 180ml glass bottle, made to be enjoyed chilled, anytime."
      >
        <a href={site.catalogue} download className="btn btn-ghost mt-8">
          Download the catalogue (PDF)
        </a>
      </PageHero>

      <section className="pb-24 sm:pb-32">
        <div className="wrap grid gap-8 md:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p.slug} delay={i * 100} as="article">
              <Link href={`/products/${p.slug}`} className="group block">
                <div
                  className="relative aspect-[3/4] overflow-hidden rounded-[28px] transition-transform duration-500 ease-[var(--ease-pour)] group-hover:-translate-y-1.5"
                  style={{ background: `linear-gradient(170deg, ${p.color.soft} 10%, ${p.color.base} 160%)` }}
                >
                  <div className="absolute inset-4">
                    <LabelFrame color="rgba(255,255,255,.85)" />
                  </div>
                  <Image
                    src={p.bottle}
                    alt={`Kandyan ${p.name} 180ml bottle`}
                    fill
                    sizes="(max-width: 768px) 90vw, 380px"
                    className="object-contain px-[18%] pt-[12%] pb-[8%] drop-shadow-[0_30px_25px_rgba(59,39,20,0.3)] transition-transform duration-700 ease-[var(--ease-pour)] group-hover:-rotate-3 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-7 left-7 rounded-full bg-white/80 px-3 py-1 text-xs font-bold tracking-wider uppercase">
                    {p.local}
                  </span>
                </div>
                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <h2 className="display text-3xl">{p.name}</h2>
                    <p className="mt-1 text-cocoa/60">{p.subtitle}</p>
                  </div>
                  <span className="mt-1 grid size-11 shrink-0 place-items-center rounded-full border border-cocoa/20 transition group-hover:bg-cocoa group-hover:text-milk">
                    <ArrowIcon className="size-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="wrap mt-20">
          <div className="grid gap-6 rounded-[28px] border border-cocoa/10 bg-white/60 p-8 sm:grid-cols-3 sm:p-10">
            {[
              ["Bottle", "180ml glass, crown cap"],
              ["Process", "Sterilized after filling"],
              ["Master carton", `${site.cartonSize} bottles, retail-ready`],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="eyebrow text-gilt">{k}</p>
                <p className="display mt-2 text-2xl">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
