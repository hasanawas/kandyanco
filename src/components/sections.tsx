import Image from "next/image";
import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";
import { Reveal } from "./Reveal";
import { ArrowIcon, Flourish, PhoneIcon, WhatsAppIcon } from "./icons";

export function PageHero({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="grain relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-20">
      <div className="pointer-events-none absolute -top-48 left-1/2 size-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#fff_0%,#f6e6cc_50%,transparent_72%)]" />
      <div className="wrap relative text-center">
        <p className="eyebrow text-gilt">{eyebrow}</p>
        <h1 className="display mx-auto mt-5 max-w-4xl text-[clamp(44px,7vw,96px)] font-medium">{title}</h1>
        {lede && <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-cocoa/75">{lede}</p>}
        <Flourish className="mx-auto mt-10 w-32 text-gilt" />
        {children}
      </div>
    </section>
  );
}

export const pillars = [
  {
    n: "01",
    title: "Sterilized for safety",
    body: "Every bottle is sterilized after filling, so each drink stays fresh, stable and safe to enjoy straight from the shelf or chilled.",
  },
  {
    n: "02",
    title: "Sealed in glass",
    body: "We bottle in 180ml glass with a crown cap. Glass keeps the taste clean and pure, and it looks as good on a shop shelf as it does on your table.",
  },
  {
    n: "03",
    title: "Real, quality ingredients",
    body: "Real almonds and cardamom, vermicelli and basil seeds, the delicate taste of pistachio. Recipes built around ingredients you can name.",
  },
  {
    n: "04",
    title: "Retail-ready by design",
    body: "Clear labels in English, Sinhala and Tamil, secure master cartons of 63 bottles and packaging that stacks and displays easily.",
  },
];

export function QualityPillars({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`grid gap-px overflow-hidden rounded-[32px] bg-cocoa/10 ${compact ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2"}`}>
      {pillars.map((p, i) => (
        <Reveal key={p.n} delay={i * 90} className="bg-milk p-8 sm:p-10">
          <p className="display text-5xl text-gilt italic">{p.n}</p>
          <h3 className="display mt-6 text-2xl sm:text-[28px]">{p.title}</h3>
          <p className="mt-3 leading-relaxed text-cocoa/70">{p.body}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function WholesaleBand() {
  return (
    <section className="relative overflow-hidden bg-[#e7bb8c] py-24 sm:py-32" aria-labelledby="ws-title">
      {/* kraft carton texture lines */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background:repeating-linear-gradient(90deg,#3b2714_0_1px,transparent_1px_7px)]" />
      <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <p className="eyebrow text-cocoa/70">For shops, cafés &amp; distributors</p>
          <h2 id="ws-title" className="display mt-4 text-[clamp(48px,7vw,104px)] text-milk [text-shadow:0_2px_0_rgb(59_39_20/0.15)]">
            Stock strong.
          </h2>
          <p className="display mt-4 text-[clamp(22px,2.4vw,32px)] leading-snug italic">
            High-demand flavours. Strong shelf presence. Fast turnover.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/wholesale" className="btn btn-ink">
              Wholesale details <ArrowIcon className="size-4" />
            </Link>
            <a href={`tel:${site.phones[0].tel}`} className="btn btn-ghost !border-cocoa/40">
              <PhoneIcon className="size-5" /> {site.phones[0].display}
            </a>
          </div>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div className="relative rounded-[32px] bg-milk p-8 shadow-[0_40px_80px_-40px_rgb(59_39_20/0.6)] sm:p-10">
            <p className="eyebrow text-gilt">Master carton</p>
            <p className="display mt-2 flex items-baseline gap-3 text-[clamp(88px,12vw,150px)] leading-none">
              {site.cartonSize}
              <span className="text-2xl italic">bottles</span>
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {["63 × 180ml glass bottles", "Secure packaging", "Retail-ready labelling", "Easy stacking & display"].map((x) => (
                <li key={x} className="flex items-center gap-3 font-semibold">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-cocoa text-[11px] text-milk">✓</span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-cocoa py-24 text-milk sm:py-28">
      <div className="pointer-events-none absolute -right-20 -bottom-40 size-[520px] rounded-full bg-gilt/15 blur-3xl" />
      <div className="wrap relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="eyebrow text-gilt-soft">Order today</p>
          <h2 className="display mt-4 text-[clamp(40px,5.5vw,76px)]">
            Bring Kandyan to your <em className="text-gilt-soft">shelf</em>, or your table.
          </h2>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">
          <a href={whatsappLink("Hello Kandyan, I'd like to place an order.")} target="_blank" rel="noopener" className="btn btn-wa">
            <WhatsAppIcon className="size-5" /> Order on WhatsApp
          </a>
          <a href={`tel:${site.phones[0].tel}`} className="btn border border-milk/30 text-milk hover:bg-milk/10">
            <PhoneIcon className="size-5" /> Call {site.phones[0].display}
          </a>
        </div>
      </div>
    </section>
  );
}

export function TrioPhoto({ className = "" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[32px] shadow-[0_40px_80px_-40px_rgb(59_39_20/0.5)] ${className}`}>
      <Image
        src="/images/photos/trio.jpg"
        alt="Golden Almond, Royal Falooda and Velvet Pistachio bottles with almonds, a rose and pistachios"
        width={988}
        height={1280}
        sizes="(max-width: 1024px) 100vw, 520px"
        className="h-full w-full object-cover"
      />
    </div>
  );
}
