import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { FlavourShowcase } from "@/components/home/FlavourShowcase";
import { CtaBand, QualityPillars, TrioPhoto, WholesaleBand } from "@/components/sections";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon } from "@/components/icons";
import { products } from "@/lib/products";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <FlavourShowcase />

      {/* Collection story */}
      <section className="py-24 sm:py-32">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <TrioPhoto className="mx-auto max-w-[520px]" />
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow text-gilt">The collection</p>
            <h2 className="display mt-4 text-[clamp(36px,4.8vw,64px)]">
              Natural goodness and smooth flavour, <em className="text-gilt">in every bottle.</em>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cocoa/75">
              Inspired by nature&apos;s richness, our milk drinks blend wholesome ingredients with smooth, refreshing flavour.
              From pistachio to badam and falooda, every sip delivers pure natural goodness.
            </p>
            <ul className="mt-9 divide-y divide-cocoa/10 border-y border-cocoa/10">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}`} className="group flex items-center gap-5 py-5">
                    <span className="size-4 rounded-full" style={{ background: p.color.base }} />
                    <span className="display flex-1 text-2xl sm:text-3xl">{p.name}</span>
                    <span className="text-sm font-semibold text-cocoa/50">{p.local}</span>
                    <ArrowIcon className="size-5 -translate-x-2 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Quality */}
      <section className="bg-milk-2 py-24 sm:py-32">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <p className="eyebrow text-gilt">Quality &amp; standards</p>
              <h2 className="display mt-4 max-w-2xl text-[clamp(36px,4.8vw,64px)]">Made with care, from Mawanella.</h2>
            </Reveal>
            <Link href="/quality" className="btn btn-ghost self-start md:self-auto">
              Our standards <ArrowIcon className="size-4" />
            </Link>
          </div>
          <div className="mt-14">
            <QualityPillars compact />
          </div>
        </div>
      </section>

      <WholesaleBand />

      {/* Distribution + family */}
      <section className="py-24 sm:py-32">
        <div className="wrap grid gap-6 lg:grid-cols-2">
          <Reveal className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[32px] bg-cocoa p-10 text-milk">
            <svg viewBox="0 0 200 200" className="absolute -top-10 -right-10 w-[340px] text-milk/10" aria-hidden="true">
              <circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" strokeDasharray="2 6" />
              <circle cx="100" cy="100" r="64" fill="none" stroke="currentColor" strokeDasharray="2 6" />
              <circle cx="100" cy="100" r="30" fill="none" stroke="currentColor" strokeDasharray="2 6" />
              <circle cx="100" cy="100" r="5" fill="currentColor" />
            </svg>
            <p className="eyebrow text-gilt-soft">Island-wide distribution</p>
            <h2 className="display mt-4 text-[clamp(34px,4vw,54px)]">From Mawanella to your shelves.</h2>
            <p className="mt-4 max-w-md text-milk/75">
              Powered by Kandyan &amp; Co logistics, our drinks travel across Sri Lanka with reliable transport and secure handling.
            </p>
            <Link href="/wholesale#distribution" className="mt-8 inline-flex items-center gap-2 font-bold text-gilt-soft hover:underline">
              How distribution works <ArrowIcon className="size-4" />
            </Link>
          </Reveal>

          <Reveal delay={120} className="flex min-h-[420px] flex-col justify-between rounded-[32px] bg-white p-10">
            <div>
              <p className="eyebrow text-gilt">The Kandyan &amp; Co family</p>
              <h2 className="display mt-4 text-[clamp(34px,4vw,54px)]">Two brands, one standard.</h2>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="relative aspect-[3/2]">
                <Image src="/images/brand/kandyan-logo.png" alt="Kandyan" fill sizes="240px" className="object-contain" />
              </div>
              <div className="relative aspect-[3/2]">
                <Image src="/images/brand/seedra-logo.png" alt="Seedra by Kandyan" fill sizes="240px" className="object-contain" />
              </div>
            </div>
            <Link href="/about#family" className="mt-8 inline-flex items-center gap-2 font-bold hover:underline">
              Meet the family <ArrowIcon className="size-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
