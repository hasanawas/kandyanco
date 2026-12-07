"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { products } from "@/lib/products";
import { LabelFrame } from "../LabelFrame";
import { ArrowIcon } from "../icons";

export function FlavourShowcase() {
  const [i, setI] = useState(0);
  const p = products[i];

  return (
    <section
      id="flavours"
      className="relative overflow-hidden py-24 transition-colors duration-700 sm:py-32"
      style={{ backgroundColor: p.color.soft }}
      aria-labelledby="flavours-title"
    >
      <div className="wrap">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow" style={{ color: p.color.deep }}>
              Three flavours, one family
            </p>
            <h2 id="flavours-title" className="display mt-4 text-[clamp(40px,5.5vw,76px)]">
              Pick your pour.
            </h2>
          </div>
          <div role="tablist" aria-label="Flavours" className="flex flex-wrap gap-2 rounded-full bg-white/60 p-1.5 backdrop-blur">
            {products.map((x, k) => (
              <button
                key={x.slug}
                role="tab"
                aria-selected={k === i}
                aria-controls="flavour-panel"
                onClick={() => setI(k)}
                className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition ${
                  k === i ? "bg-cocoa text-milk" : "text-cocoa/70 hover:text-cocoa"
                }`}
              >
                <span className="size-3 rounded-full" style={{ background: x.color.base }} />
                {x.name}
              </button>
            ))}
          </div>
        </div>

        <div id="flavour-panel" role="tabpanel" className="mt-14 grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[440px]">
            <LabelFrame color={p.color.deep} />
            <div
              className="absolute inset-[7%] rounded-[40%_40%_24px_24px/30%_30%_24px_24px] transition-colors duration-700"
              style={{ background: `radial-gradient(circle at 50% 35%, #fff 0%, ${p.color.base}55 70%)` }}
            />
            {products.map((x, k) => (
              <Image
                key={x.slug}
                src={x.bottle}
                alt={k === i ? `Kandyan ${x.name} bottle` : ""}
                fill
                sizes="(max-width: 1024px) 80vw, 440px"
                className={`object-contain p-[10%] drop-shadow-[0_30px_30px_rgba(59,39,20,0.25)] transition-all duration-700 ease-[var(--ease-pour)] ${
                  k === i ? "translate-y-0 rotate-[-4deg] opacity-100" : "translate-y-8 rotate-[6deg] opacity-0"
                }`}
              />
            ))}
          </div>

          <div key={p.slug} className="animate-[fadeUp_.7s_var(--ease-pour)]">
            <p className="eyebrow" style={{ color: p.color.deep }}>
              {p.kicker} · {p.local}
            </p>
            <h3 className="display mt-4 text-[clamp(34px,4vw,56px)]">{p.headline}</h3>
            <p className="mt-3 text-lg font-semibold" style={{ color: p.color.deep }}>
              {p.subtitle}
            </p>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-cocoa/75">{p.description}</p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {p.notes.map((n) => (
                <li key={n} className="rounded-full border border-cocoa/15 bg-white/70 px-4 py-2 text-sm font-semibold">
                  {n}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={`/products/${p.slug}`} className="btn btn-ink">
                See {p.name} <ArrowIcon className="size-4" />
              </Link>
              <Link href="/products" className="btn btn-ghost">
                All flavours
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
