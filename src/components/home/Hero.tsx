import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";
import { whatsappLink } from "@/lib/site";
import { ArrowIcon, WhatsAppIcon } from "../icons";

const tilt = ["-7deg", "0deg", "7deg"];
// Middle bottle sits forward: order Falooda, Almond, Pistachio like the label trio.
const order = [1, 0, 2];

export function Hero() {
  return (
    <section className="grain relative -mt-[76px] overflow-hidden pt-[76px]">
      {/* warm milk glow */}
      <div className="pointer-events-none absolute -top-40 right-[-10%] size-[900px] rounded-full bg-[radial-gradient(circle,#fff_0%,#f8ead2_45%,transparent_70%)]" />

      <div className="wrap relative grid items-center gap-8 pt-6 pb-16 lg:grid-cols-[1.1fr_1fr] lg:pt-16 lg:pb-24">
        <div className="relative z-10 max-w-2xl">
          <p className="eyebrow text-gilt">Kandyan Milk Collection · Mawanella</p>
          <h1 className="display mt-5 text-[clamp(50px,6.4vw,92px)] font-medium">
            Milk, crafted
            <br />
            the <em className="text-gilt italic">Kandyan</em> way.
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-cocoa/75">
            Golden Almond, Royal Falooda and Velvet Pistachio. Three Sri Lankan favourites, made with wholesome ingredients and
            sealed in 180ml glass bottles.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/products" className="btn btn-ink">
              Explore the flavours <ArrowIcon className="size-4" />
            </Link>
            <a href={whatsappLink("Hello Kandyan, I'd like to place an order.")} target="_blank" rel="noopener" className="btn btn-ghost">
              <WhatsAppIcon className="size-5 text-[#1f9d55]" /> Order on WhatsApp
            </a>
          </div>
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-cocoa/15 pt-6">
            {[
              ["180ml", "Glass bottle"],
              ["63", "Per master carton"],
              ["3", "Signature flavours"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="display text-3xl">{n}</dt>
                <dd className="mt-1 text-sm text-cocoa/60">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* bottle stage */}
        <div className="relative order-first mx-auto flex h-[340px] w-full max-w-[620px] items-end justify-center gap-[2%] sm:h-[520px] lg:order-none lg:h-[640px]">
          {order.map((idx, i) => {
            const p = products[idx];
            const center = i === 1;
            return (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                className={`group relative flex h-full flex-1 flex-col items-center justify-end ${center ? "z-10" : ""}`}
                aria-label={p.name}
              >
                {/* arched pillar like the label trio */}
                <span
                  className={`absolute inset-x-[3%] bottom-0 rounded-t-full transition-transform duration-700 ease-[var(--ease-pour)] group-hover:-translate-y-2 ${
                    center ? "top-[6%]" : "top-[18%]"
                  }`}
                  style={{ background: `linear-gradient(180deg, ${p.color.soft} 0%, ${p.color.base} 140%)` }}
                />
                <span
                  className="float relative z-10 block w-full"
                  style={{ "--r": tilt[i], "--fd": `${i * 0.8}s`, height: center ? "84%" : "70%" } as React.CSSProperties}
                >
                  <Image
                    src={p.bottle}
                    alt={`Kandyan ${p.name} 180ml bottle`}
                    fill
                    priority
                    sizes="(max-width: 640px) 33vw, 220px"
                    className="object-contain object-bottom drop-shadow-[0_30px_25px_rgba(59,39,20,0.28)] transition-transform duration-700 ease-[var(--ease-pour)] group-hover:-translate-y-3 group-hover:scale-[1.03]"
                  />
                </span>
              </Link>
            );
          })}
          {/* shelf */}
          <span className="absolute -bottom-px left-0 right-0 h-3 rounded-full bg-cocoa/10 blur-md" />
        </div>
      </div>
    </section>
  );
}
