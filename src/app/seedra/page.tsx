import type { Metadata } from "next";
import Image from "next/image";
import { OrderButton } from "@/components/OrderButton";

export const metadata: Metadata = {
  title: "Seedra by Kandyan",
  description: "Seedra by Kandyan, the newest from Kandyan & Co, Mawanella, Sri Lanka.",
  alternates: { canonical: "/seedra/" },
};

export default function SeedraPage() {
  return (
    <section className="relative flex min-h-dvh items-center overflow-hidden bg-cocoa-2 pt-[120px] pb-24 text-milk">
      <div className="absolute top-1/2 left-1/2 size-[min(90vw,760px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gilt/10 blur-3xl" />
      <div className="wrap relative text-center">
        <p className="label rise flex items-center justify-center gap-3 text-milk/60">
          <span className="text-gilt-soft">02</span> The newest
        </p>
        <Image
          src="/images/brand/seedra-logo.png"
          alt="Seedra by Kandyan"
          width={700}
          height={402}
          priority
          className="rise mx-auto mt-10 w-[min(80vw,520px)]"
          style={{ "--d": "150ms" } as React.CSSProperties}
        />
        <h1 className="display rise mt-12 text-[clamp(36px,4.6vw,64px)] font-light" style={{ "--d": "300ms" } as React.CSSProperties}>
          A new chapter <em className="font-normal text-gilt-soft">from Kandyan.</em>
        </h1>
        <p className="rise mx-auto mt-5 max-w-md text-milk/70" style={{ "--d": "400ms" } as React.CSSProperties}>
          From the makers of the Kandyan Milk Collection, with the same care.
        </p>
        <div className="rise mt-10" style={{ "--d": "500ms" } as React.CSSProperties}>
          <OrderButton tone="light" message="Hello Kandyan, I would like to know more about Seedra." />
        </div>
      </div>
    </section>
  );
}
