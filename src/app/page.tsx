import Image from "next/image";
import Link from "next/link";
import { flavours } from "@/lib/products";
import { ArrowIcon, Flourish } from "@/components/icons";
import { Reveal } from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <section className="bg-milk px-3 pt-[84px] pb-3 sm:px-4 sm:pb-4">
        <div className="grid gap-3 sm:gap-4 md:h-[calc(100dvh-100px)] md:min-h-[620px] md:grid-cols-2">
          {/* 01: the original */}
          <Link
            href="/milk"
            className="group relative flex min-h-[560px] flex-col overflow-hidden rounded-[28px] bg-milk-2 p-7 text-cocoa sm:p-10"
          >
            <p className="label rise flex items-center gap-3 text-cocoa/60">
              <span className="text-gilt">01</span> The original
            </p>

            <div className="relative flex flex-1 items-end justify-center py-6">
              <div className="absolute bottom-[12%] h-[38%] w-[70%] rounded-[50%] bg-cream/80 blur-2xl" />
              <div className="relative flex h-full max-h-[420px] items-end justify-center">
                {flavours.map((f, i) => (
                  <div
                    key={f.slug}
                    className="rise relative h-full transition-transform duration-700 ease-[var(--ease-pour)] group-hover:-translate-y-2"
                    style={
                      {
                        "--d": `${150 + i * 120}ms`,
                        zIndex: i === 1 ? 2 : 1,
                        marginInline: i === 1 ? "-4%" : 0,
                        height: i === 1 ? "100%" : "88%",
                      } as React.CSSProperties
                    }
                  >
                    <Image
                      src={f.bottle}
                      alt={`Kandyan ${f.name}`}
                      width={330}
                      height={1000}
                      priority
                      className="h-full w-auto drop-shadow-[0_24px_30px_rgb(59_39_20/0.22)]"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="rise flex items-end justify-between gap-6" style={{ "--d": "400ms" } as React.CSSProperties}>
              <div>
                <h2 className="display text-[clamp(38px,4.4vw,64px)] font-light">
                  Kandyan
                  <br />
                  <em className="font-normal">Milk Collection</em>
                </h2>
                <p className="mt-3 text-cocoa/65">Golden Almond · Royal Falooda · Velvet Pistachio</p>
              </div>
              <span className="grid size-14 shrink-0 place-items-center rounded-full border border-cocoa/25 transition-colors duration-300 group-hover:bg-cocoa group-hover:text-milk">
                <ArrowIcon className="size-5" />
              </span>
            </div>
          </Link>

          {/* 02: the newest */}
          <Link
            href="/seedra"
            className="group relative flex min-h-[560px] flex-col overflow-hidden rounded-[28px] bg-cocoa-2 p-7 text-milk sm:p-10"
          >
            <p className="label rise flex items-center gap-3 text-milk/60" style={{ "--d": "120ms" } as React.CSSProperties}>
              <span className="text-gilt-soft">02</span> The newest
            </p>

            <div className="relative flex flex-1 items-center justify-center py-6">
              <div className="absolute size-[70%] max-w-[460px] rounded-full bg-gilt/10 blur-3xl" />
              <Image
                src="/images/brand/seedra-logo.png"
                alt="Seedra by Kandyan"
                width={700}
                height={402}
                priority
                className="rise relative w-[78%] max-w-[440px] transition-transform duration-700 ease-[var(--ease-pour)] group-hover:scale-[1.03]"
                style={{ "--d": "300ms" } as React.CSSProperties}
              />
            </div>

            <div className="rise flex items-end justify-between gap-6" style={{ "--d": "500ms" } as React.CSSProperties}>
              <div>
                <h2 className="display text-[clamp(38px,4.4vw,64px)] font-light">
                  Seedra
                  <br />
                  <em className="font-normal">by Kandyan</em>
                </h2>
                <p className="mt-3 text-milk/65">New from the Kandyan family</p>
              </div>
              <span className="grid size-14 shrink-0 place-items-center rounded-full border border-milk/30 transition-colors duration-300 group-hover:bg-milk group-hover:text-cocoa">
                <ArrowIcon className="size-5" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      <section className="bg-milk py-28 text-center sm:py-36">
        <Reveal className="wrap">
          <Flourish className="mx-auto w-28 text-gilt" />
          <p className="display mx-auto mt-10 max-w-3xl text-[clamp(32px,4.2vw,58px)] font-light">
            One family, two stories.
            <br />
            <em className="text-cocoa-2">Made in Mawanella, Sri Lanka.</em>
          </p>
          <p className="label mt-10 text-cocoa/50">Fresh · Tasty · Premium</p>
        </Reveal>
      </section>
    </>
  );
}
