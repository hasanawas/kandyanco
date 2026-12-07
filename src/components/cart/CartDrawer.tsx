"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { getProduct } from "@/lib/products";
import { bottlesFor, useCart } from "./CartProvider";
import { QtyStepper } from "./QtyStepper";

export function CartDrawer() {
  const { lines, open, setOpen, setQty, remove, count } = useCart();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, setOpen]);

  return (
    <div
      className={`fixed inset-0 z-[60] ${open ? "pointer-events-auto" : "pointer-events-none"}`}
      aria-hidden={!open}
    >
      <div
        className={`absolute inset-0 bg-cocoa/40 backdrop-blur-[2px] transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        onClick={() => setOpen(false)}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your order"
        className={`absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-milk shadow-2xl transition-transform duration-500 ease-[var(--ease-pour)] ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-cocoa/10 px-6 py-5">
          <div>
            <p className="eyebrow text-gilt">Your order</p>
            <p className="display mt-1 text-2xl">{count ? `${count} bottles` : "Nothing yet"}</p>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="grid size-11 place-items-center rounded-full hover:bg-cocoa/5"
            aria-label="Close order"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {lines.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-cocoa/70">Pick a flavour and add bottles or master cartons. We confirm price and delivery on WhatsApp.</p>
              <Link href="/products" onClick={() => setOpen(false)} className="btn btn-ink mt-6">
                Browse flavours
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-cocoa/10">
              {lines.map((l) => {
                const p = getProduct(l.slug)!;
                return (
                  <li key={`${l.slug}-${l.unit}`} className="flex gap-4 py-5">
                    <div className="relative h-24 w-16 shrink-0 rounded-2xl" style={{ background: p.color.soft }}>
                      <Image src={p.bottle} alt="" fill sizes="64px" className="object-contain p-1" />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold">{p.name}</p>
                      <p className="text-sm text-cocoa/60">
                        {l.unit === "carton" ? `Master carton · ${bottlesFor(l)} bottles` : "Single bottles · 180ml"}
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <QtyStepper value={l.qty} onChange={(n) => setQty(l.slug, l.unit, n)} small />
                        <button onClick={() => remove(l.slug, l.unit)} className="text-sm font-semibold text-cocoa/60 underline-offset-4 hover:underline">
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t border-cocoa/10 px-6 py-5">
            <p className="mb-4 text-sm text-cocoa/65">No payment online. Send your order and we reply with pricing and delivery.</p>
            <Link href="/order" onClick={() => setOpen(false)} className="btn btn-ink w-full">
              Review &amp; send order
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
