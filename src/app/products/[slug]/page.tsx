import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/lib/products";
import { site } from "@/lib/site";
import { AddToOrder } from "@/components/cart/AddToOrder";
import { LabelFrame } from "@/components/LabelFrame";
import { Reveal } from "@/components/Reveal";
import { JsonLd, productLd } from "@/components/JsonLd";
import { ArrowIcon, Flourish } from "@/components/icons";
import { WholesaleBand } from "@/components/sections";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: `${p.name}: ${p.subtitle}`,
    description: `${p.description} 180ml sterilized glass bottle by Kandyan, Sri Lanka.`,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: {
      title: `Kandyan ${p.name}`,
      description: p.description,
      images: [{ url: p.photo, alt: `Kandyan ${p.name} bottle` }],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const others = products.filter((x) => x.slug !== p.slug);

  return (
    <>
      <JsonLd data={productLd(p)} />
      <section className="relative overflow-hidden" style={{ background: `linear-gradient(180deg, ${p.color.soft} 0%, var(--color-milk) 85%)` }}>
        <div className="wrap pt-8 pb-20 sm:pb-28">
          <nav aria-label="Breadcrumb" className="text-sm text-cocoa/60">
            <Link href="/products" className="hover:text-cocoa hover:underline">
              Flavours
            </Link>
            <span className="mx-2">/</span>
            <span className="text-cocoa">{p.name}</span>
          </nav>

          <div className="mt-8 grid items-start gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div className="lg:sticky lg:top-28">
              <div className="relative mx-auto aspect-[3/4] w-full max-w-[520px]">
                <LabelFrame color={p.color.deep} />
                <div
                  className="absolute inset-[7%] rounded-[45%_45%_28px_28px/30%_30%_28px_28px]"
                  style={{ background: `radial-gradient(circle at 50% 30%, #fff 0%, ${p.color.base}66 75%)` }}
                />
                <Image
                  src={p.bottle}
                  alt={`Kandyan ${p.name} ${p.subtitle}, 180ml glass bottle`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 520px"
                  className="float object-contain p-[9%] drop-shadow-[0_40px_35px_rgba(59,39,20,0.3)]"
                  style={{ "--r": "-3deg" } as React.CSSProperties}
                />
              </div>
            </div>

            <div>
              <p className="eyebrow" style={{ color: p.color.deep }}>
                {p.kicker}
              </p>
              <h1 className="display mt-4 text-[clamp(48px,7vw,96px)] font-medium">{p.name}</h1>
              <p className="mt-3 text-xl font-semibold" style={{ color: p.color.deep }}>
                {p.subtitle} · {p.local}
              </p>
              <p className="display mt-8 text-[clamp(24px,2.6vw,34px)] leading-snug italic">&ldquo;{p.headline}.&rdquo;</p>
              <p className="mt-5 text-lg leading-relaxed text-cocoa/75">{p.description}</p>

              <ul className="mt-7 flex flex-wrap gap-2">
                {p.highlights.map((h) => (
                  <li key={h} className="rounded-full border border-cocoa/15 bg-white/70 px-4 py-2 text-sm font-semibold">
                    {h}
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <AddToOrder product={p} />
              </div>

              <div className="mt-14 border-t border-cocoa/10 pt-10">
                <h2 className="eyebrow text-gilt">What goes in</h2>
                <ul className="mt-5 grid gap-4 sm:grid-cols-3">
                  {p.notes.map((n) => (
                    <li key={n} className="rounded-2xl p-5" style={{ background: p.color.soft }}>
                      <span className="display text-xl">{n}</span>
                    </li>
                  ))}
                </ul>
                <h2 className="eyebrow mt-12 text-gilt">The story</h2>
                <p className="mt-4 text-lg leading-relaxed text-cocoa/75">{p.story}</p>

                <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 rounded-[24px] border border-cocoa/10 bg-white/60 p-6 text-sm sm:grid-cols-4">
                  {[
                    ["Volume", site.bottleSize],
                    ["Pack", "Glass bottle"],
                    ["Process", "Sterilized"],
                    ["Carton", `${site.cartonSize} bottles`],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-cocoa/55">{k}</dt>
                      <dd className="mt-1 font-bold">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-sm text-cocoa/55">Best enjoyed chilled.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="wrap">
          <Flourish className="mx-auto w-28 text-gilt" />
          <h2 className="display mt-6 text-center text-[clamp(32px,4vw,52px)]">Complete the trio</h2>
          <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2">
            {others.map((o, i) => (
              <Reveal key={o.slug} delay={i * 100}>
                <Link
                  href={`/products/${o.slug}`}
                  className="group flex items-center gap-6 rounded-[28px] p-6 transition hover:-translate-y-1"
                  style={{ background: o.color.soft }}
                >
                  <div className="relative h-40 w-24 shrink-0">
                    <Image src={o.bottle} alt="" fill sizes="96px" className="object-contain transition group-hover:-rotate-6" />
                  </div>
                  <div>
                    <p className="eyebrow" style={{ color: o.color.deep }}>
                      {o.local}
                    </p>
                    <p className="display mt-2 text-3xl">{o.name}</p>
                    <p className="mt-3 inline-flex items-center gap-2 font-bold">
                      View <ArrowIcon className="size-4" />
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WholesaleBand />
    </>
  );
}
