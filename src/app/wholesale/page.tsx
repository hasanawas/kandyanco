import type { Metadata } from "next";
import { PageHero, CtaBand, WholesaleBand } from "@/components/sections";
import { Reveal } from "@/components/Reveal";
import { site, whatsappLink } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Wholesale & Distribution",
  description:
    "Stock Kandyan crafted milk drinks: 63 bottles per master carton, retail-ready labelling and island-wide distribution across Sri Lanka. Call for bulk orders.",
  alternates: { canonical: "/wholesale" },
};

const why = [
  { t: "High-demand flavours", d: "Badam, falooda and pistachio are drinks Sri Lankan customers already know and ask for." },
  { t: "Strong shelf presence", d: "Coloured drinks in clear glass with a gilded label stand out in any fridge or counter display." },
  { t: "Fast turnover", d: "A single-serve 180ml bottle is an easy impulse buy for shops, cafés, canteens and events." },
];

export default function WholesalePage() {
  const msg = "Hello Kandyan, I'd like to discuss a wholesale order. Business name: , Location: ";
  return (
    <>
      <PageHero
        eyebrow="Wholesale"
        title={
          <>
            Stock <em className="text-gilt">strong.</em>
          </>
        }
        lede="Supermarkets, groceries, cafés, canteens and distributors: partner with Kandyan & Co for a range that moves."
      >
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={whatsappLink(msg)} target="_blank" rel="noopener" className="btn btn-wa">
            <WhatsAppIcon className="size-5" /> Wholesale on WhatsApp
          </a>
          <a href={`tel:${site.phones[0].tel}`} className="btn btn-ghost">
            <PhoneIcon className="size-5" /> {site.phones[0].display}
          </a>
        </div>
      </PageHero>

      <section className="pb-24 sm:pb-32">
        <div className="wrap grid gap-6 md:grid-cols-3">
          {why.map((w, i) => (
            <Reveal key={w.t} delay={i * 90} className="rounded-[28px] border border-cocoa/10 bg-white/70 p-8">
              <p className="display text-4xl text-gilt italic">0{i + 1}</p>
              <h2 className="display mt-6 text-3xl">{w.t}</h2>
              <p className="mt-3 leading-relaxed text-cocoa/70">{w.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <WholesaleBand />

      <section id="distribution" className="scroll-mt-24 py-24 sm:py-32">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative mx-auto grid aspect-square max-w-[480px] place-items-center rounded-[44%_56%_52%_48%/46%_42%_58%_54%] bg-cocoa p-12 text-center text-milk">
              <div>
                <p className="display text-[clamp(40px,5vw,64px)] leading-none italic">Delivering excellence</p>
                <p className="mt-5 text-milk/70">Kandyan crafted milk drinks, island-wide</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow text-gilt">Distribution</p>
            <h2 className="display mt-4 text-[clamp(36px,4.8vw,64px)]">Distributed across Sri Lanka.</h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-cocoa/75">
              Powered by Kandyan &amp; Co logistics, our products are distributed across Sri Lanka with reliable transport and
              secure handling, from our base in Mawanella to your shelves.
            </p>
            <ol className="mt-10 space-y-5">
              {[
                ["Get in touch", "Call or WhatsApp with your business name, location and the flavours you want."],
                ["Confirm your order", "We share pricing, minimums and a delivery date for your area."],
                ["Receive & display", "Cartons arrive retail-ready, labelled and easy to stack."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-5">
                  <span className="display grid size-11 shrink-0 place-items-center rounded-full bg-gilt-soft text-lg">{i + 1}</span>
                  <div>
                    <p className="font-bold">{t}</p>
                    <p className="text-cocoa/70">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
