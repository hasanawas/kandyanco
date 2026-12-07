"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { useCart } from "./cart/CartProvider";
import { BagIcon } from "./icons";

export function Header() {
  const { count, setOpen } = useCart();
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || menu ? "bg-milk/90 shadow-[0_1px_0_rgb(59_39_20/0.08)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="wrap flex h-[76px] items-center justify-between gap-6">
        <Link href="/" className="relative block h-11 w-[120px] shrink-0" aria-label="Kandyan home">
          <Image src="/images/brand/kandyan-logo.png" alt="Kandyan" fill priority sizes="120px" className="object-contain object-left" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.map((n) => {
              const active = pathname === n.href || pathname.startsWith(n.href + "/");
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className={`relative py-2 text-[15px] font-semibold transition-colors hover:text-cocoa ${
                      active ? "text-cocoa" : "text-cocoa/70"
                    }`}
                  >
                    {n.label}
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left rounded bg-gilt transition-transform duration-300 ${
                        active ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setOpen(true)}
            className="btn btn-ink !min-h-11 !px-4 sm:!px-5"
            aria-label={`Open order, ${count} bottles`}
          >
            <BagIcon className="size-5" />
            <span className="hidden sm:inline">Order</span>
            {count > 0 && (
              <span className="grid min-w-6 place-items-center rounded-full bg-gilt-soft px-1.5 text-xs font-extrabold text-cocoa">
                {count}
              </span>
            )}
          </button>
          <button
            className="grid size-11 place-items-center rounded-full hover:bg-cocoa/5 lg:hidden"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            onClick={() => setMenu((v) => !v)}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menu ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      {menu && (
        <nav aria-label="Mobile" className="border-t border-cocoa/10 bg-milk lg:hidden">
          <ul className="wrap py-4">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="display block py-3 text-3xl">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
