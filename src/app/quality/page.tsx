import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, QualityPillars, CtaBand } from "@/components/sections";
import { Reveal } from "@/components/Reveal";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Quality & Standards",
  description:
    "How Kandyan crafted milk drinks are made: quality ingredients, sterilized after filling, sealed in 180ml glass and packed retail-ready in Mawanella, Sri Lanka.",
  alternates: { canonical: "/quality" },
};

const steps = [
  { t: "Choose", d: "We start from ingredients you can name: real almonds and cardamom, vermicelli and basil seeds, pistachio." },
  { t: "Blend", d: "Each recipe is blended with milk to a smooth, consistent texture and a traditional taste." },
  { t: "Bottle", d: "Drinks are filled into 180ml glass bottles and sealed with a crown cap." },
  { t: "Sterilize", d: "Sealed bottles are sterilized, so every drink is fresh, stable and safe to enjoy." },
  { t: "Pack", d: "Bottles are labelled and packed 63 to a master carton for secure transport and easy display." },
];

export default function QualityPage() {
  return (
    <>
      <PageHero
        eyebrow="Quality & standards"
        title={
          <>
            Pure taste, <em className="text-gilt">carefully kept.</em>
          </>
        }
        lede="Fresh, tasty, premium is more than a tagline. It is the checklist every Kandyan bottle goes through before it leaves Mawanella."
      />

      <section className="pb-24 sm:pb-32">
        <div className="wrap">
          <QualityPillars />
        </div>
      </section>

      <section className="bg-milk-2 py-24 sm:py-32">
        <div className="wrap grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="eyebrow text-gilt">From recipe to shelf</p>
            <h2 className="display mt-4 text-[clamp(36px,4.8vw,64px)]">Five steps, every bottle.</h2>
            <div className="mt-10 flex items-end gap-2">
              {products.map((p, i) => (
                <div key={p.slug} className="relative h-56 flex-1" style={{ transform: `rotate(${(i - 1) * 5}deg)` }}>
                  <Image src={p.bottle} alt="" fill sizes="140px" className="object-contain object-bottom" />
                </div>
              ))}
            </div>
          </Reveal>
          <ol className="relative">
            <span className="absolute top-2 bottom-2 left-[27px] w-px bg-cocoa/15" aria-hidden="true" />
            {steps.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 80} className="relative flex gap-6 pb-10 last:pb-0">
                <span className="display relative z-10 grid size-14 shrink-0 place-items-center rounded-full border border-cocoa/15 bg-milk text-xl italic">
                  {i + 1}
                </span>
                <div className="pt-2">
                  <h3 className="display text-3xl">{s.t}</h3>
                  <p className="mt-2 max-w-lg leading-relaxed text-cocoa/70">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-gilt">Label you can read</p>
            <h2 className="display mt-4 text-[clamp(34px,4.4vw,56px)]">Three languages, one honest label.</h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-cocoa/75">
              Every Kandyan label names the flavour in English, Sinhala and Tamil, along with the drink type and the 180ml volume,
              so every customer knows exactly what they are picking up.
            </p>
          </Reveal>
          <Reveal delay={120} className="grid grid-cols-3 gap-4">
            {products.map((p) => (
              <div key={p.slug} className="overflow-hidden rounded-3xl bg-white">
                <Image
                  src={p.photo}
                  alt={`${p.name} label close-up`}
                  width={700}
                  height={1149}
                  sizes="200px"
                  className="aspect-[3/5] w-full scale-[1.9] object-cover object-[50%_68%]"
                />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
