import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, CtaBand, TrioPhoto } from "@/components/sections";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Kandyan & Co (Pvt) Ltd is a Sri Lankan beverage company in Mawanella, crafting authentic milk drinks inspired by nature's richness.",
  alternates: { canonical: "/about" },
};

const values = [
  { t: "Fresh", d: "Drinks made to be enjoyed at their best, sterilized and sealed to stay that way." },
  { t: "Tasty", d: "Familiar Sri Lankan flavours, balanced to be smooth, creamy and refreshing." },
  { t: "Premium", d: "Glass bottles, quality ingredients and a label we are proud to put our name on." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title={
          <>
            Rooted in Sri Lanka, <em className="text-gilt">poured with pride.</em>
          </>
        }
        lede={`${site.legalName} is a beverage company based in ${site.address.locality}, crafting authentic Sri Lankan milk drinks inspired by nature's richness.`}
      />

      <section className="pb-24 sm:pb-32">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="eyebrow text-gilt">Why Kandyan</p>
            <h2 className="display mt-4 text-[clamp(34px,4.4vw,56px)]">Flavours people grew up with, made for today.</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-cocoa/75">
              <p>
                Badam milk at celebrations, falooda on warm evenings, a cool pistachio drink on a hot afternoon. These are the
                flavours of Sri Lankan homes and streets, and they deserve to be made well.
              </p>
              <p>
                The Kandyan Milk Collection blends wholesome ingredients with smooth, refreshing flavour, then seals each drink in a
                180ml glass bottle so it is ready whenever you are. From pistachio to badam and falooda, every sip delivers pure
                natural goodness.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <TrioPhoto className="mx-auto max-w-[460px] rotate-2" />
          </Reveal>
        </div>
      </section>

      <section className="bg-cocoa py-24 text-milk sm:py-32">
        <div className="wrap">
          <p className="eyebrow text-center text-gilt-soft">What we stand for</p>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-milk/15">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={i * 100} className="text-center md:px-10">
                <h2 className="display text-[clamp(48px,6vw,84px)] italic">{v.t}</h2>
                <p className="mx-auto mt-4 max-w-xs text-milk/70">{v.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="family" className="scroll-mt-24 py-24 sm:py-32">
        <div className="wrap">
          <div className="text-center">
            <p className="eyebrow text-gilt">Our brands</p>
            <h2 className="display mt-4 text-[clamp(36px,4.8vw,64px)]">The Kandyan &amp; Co family</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <Reveal className="rounded-[32px] bg-white p-10 text-center sm:p-14">
              <div className="relative mx-auto aspect-[2/1] max-w-[320px]">
                <Image src="/images/brand/kandyan-logo.png" alt="Kandyan logo" fill sizes="320px" className="object-contain" />
              </div>
              <h3 className="display mt-8 text-3xl">Kandyan</h3>
              <p className="mx-auto mt-3 max-w-sm text-cocoa/70">
                Crafted milk drinks: Golden Almond, Royal Falooda and Velvet Pistachio.
              </p>
            </Reveal>
            <Reveal delay={120} className="rounded-[32px] bg-white p-10 text-center sm:p-14">
              <div className="relative mx-auto aspect-[2/1] max-w-[320px]">
                <Image src="/images/brand/seedra-logo.png" alt="Seedra by Kandyan logo" fill sizes="320px" className="object-contain" />
              </div>
              <h3 className="display mt-8 text-3xl">Seedra by Kandyan</h3>
              {/* TODO: replace with the Seedra product description when available. */}
              <p className="mx-auto mt-3 max-w-sm text-cocoa/70">
                A brand from the Kandyan &amp; Co family, made to the same standard. Ask us for details.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
