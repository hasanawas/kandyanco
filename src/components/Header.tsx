"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export function Header() {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const dark = pathname.startsWith("/seedra");

  useEffect(() => setMenu(false), [pathname]);

  const ink = dark && !menu ? "text-milk" : "text-cocoa";

  return (
    <header className={`absolute inset-x-0 top-0 z-50 ${menu ? "bg-milk" : ""}`}>
      <div className={`wrap flex h-[84px] items-center justify-between gap-6 ${ink}`}>
        <Link href="/" className="relative block h-10 w-[110px] shrink-0" aria-label="Kandyan home">
          <Image
            src={dark && !menu ? "/images/brand/kandyan-logo-light.png" : "/images/brand/kandyan-logo.png"}
            alt="Kandyan"
            fill
            priority
            sizes="110px"
            className="object-contain object-left"
          />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-10">
            {nav.map((n) => {
              const active = pathname.startsWith(n.href);
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className={`label transition-opacity hover:opacity-100 ${active ? "opacity-100" : "opacity-60"}`}
                    aria-current={active ? "page" : undefined}
                  >
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener"
            className={`btn !min-h-11 !px-5 ${dark && !menu ? "btn-light" : "btn-ink"}`}
          >
            <WhatsAppIcon className="size-[18px]" />
            <span className="hidden sm:inline">Order on WhatsApp</span>
            <span className="sm:hidden">Order</span>
          </a>
          <button
            className="grid size-11 place-items-center md:hidden"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            onClick={() => setMenu((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              {menu ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 9h16M4 15h16" />}
            </svg>
          </button>
        </div>
      </div>

      {menu && (
        <nav aria-label="Mobile" className="border-t border-cocoa/10 bg-milk shadow-lg md:hidden">
          <ul className="wrap py-6">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="display block py-3 text-4xl">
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
