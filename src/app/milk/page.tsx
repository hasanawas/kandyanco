import type { Metadata } from "next";
import Image from "next/image";
import { flavours } from "@/lib/products";
import { Reveal } from "@/components/Reveal";
import { OrderButton } from "@/components/OrderButton";

export const metadata: Metadata = {
  title: "Kandyan Milk Collection",
  description: "Golden Almond, Royal Falooda and Velvet Pistachio. Sri Lankan milk drinks in 180ml glass bottles by Kandyan & Co.",
  alternates: { canonical: "/milk/" },
};

export default function MilkPage() {
  return (
    <section className="bg-milk pt-[140px] pb-24 sm:pt-[170px]">
      <div className="wrap">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="label rise flex items-center gap-3 text-cocoa/60">
              <span className="text-gilt">01</span> The original
            </p>
            <h1 className="display rise mt-6 text-[clamp(48px,7vw,104px)] font-light" style={{ "--d": "100ms" } as React.CSSProperties}>
              Kandyan <em className="font-normal">Milk Collection</em>
            </h1>
          </div>
          <p className="rise max-w-xs text-cocoa/65 md:text-right" style={{ "--d": "200ms" } as React.CSSProperties}>
            Three flavours, each in a 180ml glass bottle.
          </p>
        </div>

        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {flavours.map((f, i) => (
            <Reveal as="li" key={f.slug} delay={i * 120}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[28px]" style={{ background: f.color.soft }}>
                <div className="relative flex h-[440px] items-end justify-center pt-10 sm:h-[500px]">
                  <div
                    className="absolute bottom-8 h-24 w-48 rounded-[50%] opacity-50 blur-2xl"
                    style={{ background: f.color.base }}
                  />
                  <Image
                    src={f.bottle}
                    alt={`Kandyan ${f.name} bottle`}
                    width={330}
                    height={1000}
                    className="relative h-[92%] w-auto drop-shadow-[0_24px_28px_rgb(59_39_20/0.22)] transition-transform duration-700 ease-[var(--ease-pour)] group-hover:-translate-y-2"
                  />
                </div>
                <div className="flex flex-1 items-end justify-between gap-4 p-7">
                  <div>
                    <p className="label" style={{ color: f.color.deep }}>
                      {f.local}
                    </p>
                    <h2 className="display mt-2 text-4xl font-light">{f.name}</h2>
                    <p className="mt-2 text-cocoa/65">{f.line}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        <div className="mt-16 flex justify-center">
          <OrderButton />
        </div>
      </div>
    </section>
  );
}
