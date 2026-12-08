"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site, whatsappLink } from "@/lib/site";
import { IconPhone, IconWhatsApp, IconInstagram, IconFacebook } from "./Icons";
import { asset } from "@/lib/image-loader";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);
  useEffect(() => setOpen(false), [path]);

  const isOn = (href: string) => (href === "/" ? path === "/" : href === "/products/" && path.startsWith("/products"));

  return (
    <>
      <header className={scrolled ? "s" : ""}>
        <div className="tb">
          <div className="w">
            <a href={`tel:${site.phones[0].tel}`}><IconPhone />{site.phones[0].display}</a>
            <a className="dk" href={`tel:${site.phones[1].tel}`}>{site.phones[1].display}</a>
            <a href={whatsappLink()} target="_blank" rel="noopener"><IconWhatsApp />WhatsApp</a>
            <span className="so">
              <a href={site.instagram.url} target="_blank" rel="noopener" aria-label="Instagram"><IconInstagram /></a>
              {site.facebook && <a href={site.facebook} target="_blank" rel="noopener" aria-label="Facebook"><IconFacebook /></a>}
            </span>
          </div>
        </div>
        <div className="w">
          <nav aria-label="Main">
            <Link href="/" aria-label="Kandyan home">
              <img className="lg" src={asset("/images/brand/kandyan-logo.png")} alt="Kandyan" width={900} height={344} />
            </Link>
            <ul className="dk">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link className={isOn(n.href) ? "on" : ""} href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
            <a className="btn mag dk" href={whatsappLink()} target="_blank" rel="noopener">Wholesale enquiry</a>
            <button id="mb" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}>Menu</button>
          </nav>
        </div>
      </header>
      <div id="menu" className={open ? "o" : ""} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open}>
        <button className="x" onClick={() => setOpen(false)}>Close</button>
        {nav.map((n) => (
          <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</Link>
        ))}
        <a href={whatsappLink()} target="_blank" rel="noopener" onClick={() => setOpen(false)}>WhatsApp</a>
      </div>
    </>
  );
}
