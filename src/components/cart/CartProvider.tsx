"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct } from "@/lib/products";
import { site } from "@/lib/site";

export type Unit = "bottle" | "carton";

export type CartLine = { slug: string; unit: Unit; qty: number };

type CartContextValue = {
  lines: CartLine[];
  count: number; // total bottles
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (slug: string, unit: Unit, qty: number) => void;
  setQty: (slug: string, unit: Unit, qty: number) => void;
  remove: (slug: string, unit: Unit) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const KEY = "kandyan-enquiry-v1";

export function bottlesFor(line: CartLine) {
  return line.unit === "carton" ? line.qty * site.cartonSize : line.qty;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartLine[];
        setLines(parsed.filter((l) => getProduct(l.slug) && l.qty > 0));
      }
    } catch {
      /* ignore corrupt storage */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const add = useCallback((slug: string, unit: Unit, qty: number) => {
    setLines((prev) => {
      const i = prev.findIndex((l) => l.slug === slug && l.unit === unit);
      if (i === -1) return [...prev, { slug, unit, qty }];
      const next = [...prev];
      next[i] = { ...next[i], qty: Math.min(999, next[i].qty + qty) };
      return next;
    });
    setOpen(true);
  }, []);

  const setQty = useCallback((slug: string, unit: Unit, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => !(l.slug === slug && l.unit === unit))
        : prev.map((l) => (l.slug === slug && l.unit === unit ? { ...l, qty: Math.min(999, qty) } : l)),
    );
  }, []);

  const remove = useCallback((slug: string, unit: Unit) => {
    setLines((prev) => prev.filter((l) => !(l.slug === slug && l.unit === unit)));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + bottlesFor(l), 0),
      open,
      setOpen,
      add,
      setQty,
      remove,
      clear,
    }),
    [lines, open, add, setQty, remove, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

export function describeLine(line: CartLine) {
  const p = getProduct(line.slug);
  const name = p ? `${p.name} (${p.local})` : line.slug;
  const unit =
    line.unit === "carton"
      ? `${line.qty} master carton${line.qty > 1 ? "s" : ""} (${bottlesFor(line)} bottles)`
      : `${line.qty} bottle${line.qty > 1 ? "s" : ""}`;
  return `${name}: ${unit}`;
}
