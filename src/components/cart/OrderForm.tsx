"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { getProduct, products } from "@/lib/products";
import { site, whatsappLink } from "@/lib/site";
import { bottlesFor, describeLine, useCart } from "./CartProvider";
import { QtyStepper } from "./QtyStepper";
import { field } from "../ContactForm";
import { PhoneIcon, WhatsAppIcon } from "../icons";

export function OrderForm() {
  const { lines, setQty, remove, add, count, clear } = useCart();
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = [
      "Hello Kandyan, I'd like to place an order:",
      "",
      ...lines.map((l) => `• ${describeLine(l)}`),
      `Total: ${count} bottles`,
      "",
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      f.get("business") ? `Business: ${f.get("business")}` : null,
      `Delivery: ${f.get("address")}`,
      f.get("notes") ? `Notes: ${f.get("notes")}` : null,
      "",
      "Please confirm price and delivery. Thank you!",
    ].filter((x) => x !== null);
    window.open(whatsappLink(msg.join("\n")), "_blank", "noopener");
    setSent(true);
  }

  if (sent) {
    return (
      <div className="mt-12 max-w-xl rounded-[28px] bg-white/70 p-8">
        <h2 className="display text-3xl">WhatsApp should be open now.</h2>
        <p className="mt-3 text-cocoa/70">
          Press send in WhatsApp to deliver your order. If it did not open, call us on{" "}
          <a className="font-bold underline" href={`tel:${site.phones[0].tel}`}>
            {site.phones[0].display}
          </a>
          .
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button className="btn btn-ink" onClick={() => { clear(); setSent(false); }}>
            Done, clear my order
          </button>
          <button className="btn btn-ghost" onClick={() => setSent(false)}>
            Back to order
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <h2 className="eyebrow text-cocoa/60">Bottles ({count})</h2>
        {lines.length === 0 ? (
          <div className="mt-4 rounded-[28px] border border-dashed border-cocoa/25 p-8">
            <p className="text-cocoa/70">Your order is empty. Quick add a master carton:</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {products.map((p) => (
                <button
                  key={p.slug}
                  onClick={() => add(p.slug, "carton", 1)}
                  className="rounded-2xl p-4 text-left transition hover:-translate-y-0.5"
                  style={{ background: p.color.soft }}
                >
                  <span className="display block text-xl">{p.name}</span>
                  <span className="text-sm text-cocoa/60">+ 1 carton ({site.cartonSize})</span>
                </button>
              ))}
            </div>
            <Link href="/products" className="mt-6 inline-block font-bold underline underline-offset-4">
              Or browse the flavours
            </Link>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-cocoa/10 rounded-[28px] border border-cocoa/10 bg-white/60 px-6">
            {lines.map((l) => {
              const p = getProduct(l.slug)!;
              return (
                <li key={`${l.slug}-${l.unit}`} className="flex flex-wrap items-center gap-5 py-5">
                  <div className="relative h-24 w-16 shrink-0 rounded-2xl" style={{ background: p.color.soft }}>
                    <Image src={p.bottle} alt="" fill sizes="64px" className="object-contain p-1" />
                  </div>
                  <div className="min-w-40 flex-1">
                    <p className="display text-2xl">{p.name}</p>
                    <p className="text-sm text-cocoa/60">
                      {l.unit === "carton" ? `Master carton · ${bottlesFor(l)} bottles` : "Single bottles · 180ml"}
                    </p>
                  </div>
                  <QtyStepper value={l.qty} onChange={(n) => setQty(l.slug, l.unit, n)} />
                  <button onClick={() => remove(l.slug, l.unit)} className="text-sm font-semibold text-cocoa/60 hover:underline">
                    Remove
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <form onSubmit={onSubmit} className="h-fit rounded-[32px] bg-milk-2 p-7 sm:p-9 lg:sticky lg:top-28">
        <h2 className="display text-3xl">Your details</h2>
        <div className="mt-6 grid gap-5">
          <label className="text-sm font-bold">
            Name
            <input name="name" required autoComplete="name" className={field} />
          </label>
          <label className="text-sm font-bold">
            Phone
            <input name="phone" required type="tel" autoComplete="tel" placeholder="07X XXX XXXX" className={field} />
          </label>
          <label className="text-sm font-bold">
            Shop / business (optional)
            <input name="business" autoComplete="organization" className={field} />
          </label>
          <label className="text-sm font-bold">
            Delivery address or town
            <input name="address" required autoComplete="street-address" className={field} />
          </label>
          <label className="text-sm font-bold">
            Notes (optional)
            <textarea name="notes" rows={3} className={field} />
          </label>
        </div>
        <button type="submit" disabled={lines.length === 0} className="btn btn-wa mt-7 w-full disabled:cursor-not-allowed disabled:opacity-40">
          <WhatsAppIcon className="size-5" /> Send order on WhatsApp
        </button>
        <a href={`tel:${site.phones[0].tel}`} className="btn btn-ghost mt-3 w-full">
          <PhoneIcon className="size-5" /> Or call {site.phones[0].display}
        </a>
      </form>
    </div>
  );
}
