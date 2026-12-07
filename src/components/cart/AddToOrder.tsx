"use client";

import { useState } from "react";
import type { Product } from "@/lib/products";
import { site, whatsappLink } from "@/lib/site";
import { useCart, type Unit } from "./CartProvider";
import { QtyStepper } from "./QtyStepper";
import { WhatsAppIcon } from "../icons";

export function AddToOrder({ product }: { product: Product }) {
  const { add } = useCart();
  const [unit, setUnit] = useState<Unit>("carton");
  const [qty, setQty] = useState(1);

  const options: { id: Unit; title: string; sub: string }[] = [
    { id: "carton", title: "Master carton", sub: `${site.cartonSize} × ${site.bottleSize} · for shops & resellers` },
    { id: "bottle", title: "Bottles", sub: `${site.bottleSize} glass bottle · small orders` },
  ];

  const quick = `Hello Kandyan, I'd like to order ${product.name} (${product.local}): ${
    unit === "carton" ? `${qty} master carton${qty > 1 ? "s" : ""}` : `${qty} bottle${qty > 1 ? "s" : ""}`
  }. Please share price and delivery details.`;

  return (
    <div className="rounded-[28px] border border-cocoa/10 bg-white/60 p-5 backdrop-blur sm:p-6">
      <fieldset>
        <legend className="eyebrow mb-3 text-cocoa/60">Order by</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {options.map((o) => (
            <label
              key={o.id}
              className={`cursor-pointer rounded-2xl border-2 p-4 transition ${
                unit === o.id ? "border-cocoa bg-milk" : "border-cocoa/10 hover:border-cocoa/30"
              }`}
            >
              <input
                type="radio"
                name="unit"
                value={o.id}
                checked={unit === o.id}
                onChange={() => setUnit(o.id)}
                className="sr-only"
              />
              <span className="block font-bold">{o.title}</span>
              <span className="mt-1 block text-sm text-cocoa/60">{o.sub}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <QtyStepper value={qty} onChange={setQty} min={1} />
        <button type="button" className="btn btn-ink flex-1" onClick={() => add(product.slug, unit, qty)}>
          Add to order
        </button>
      </div>
      <a href={whatsappLink(quick)} target="_blank" rel="noopener" className="btn btn-wa mt-3 w-full">
        <WhatsAppIcon className="size-5" /> Order this on WhatsApp
      </a>
      <p className="mt-4 text-center text-xs text-cocoa/55">
        Pricing is confirmed on WhatsApp or by phone. Nothing is charged online.
      </p>
    </div>
  );
}
