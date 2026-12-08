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
              <img className="lg" src={asset("/images/brand/kandyan-logo.webp")} alt="Kandyan" width={900} height={344} />
            </Link>
            <ul className="dk">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link className={isOn(n.href) ? "on" : ""} href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
            <a className="btn mag dk" href={whatsappLink()} target="_blank" rel="noopener">Wholesale enquiry</a>
            <button id="mb" aria-label="Open menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}><i /><i /><i /></button>
          </nav>
        </div>
      </header>
      <div id="mbg" className={open ? "o" : ""} onClick={() => setOpen(false)} aria-hidden="true" />
      <div id="menu" className={open ? "o" : ""} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open}>
        <button className="x" aria-label="Close menu" onClick={() => setOpen(false)}><i /><i /></button>
        <img className="ml" src={asset("/images/brand/kandyan-logo-light.webp")} alt="" width={480} height={183} />
        <nav aria-label="Mobile">
          {nav.map((n, i) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className={isOn(n.href) ? "on" : ""}
              style={{ "--i": i } as React.CSSProperties}>
              <span>0{i + 1}</span>{n.label}
            </Link>
          ))}
        </nav>
        <div className="mth" aria-hidden="true">
          {["/images/fw/photo-almond.webp", "/images/seedra/photo-mango.webp", "/images/fw/photo-falooda.webp", "/images/seedra/photo-grape.webp"].map((src) => (
            <img key={src} src={asset(src)} alt="" loading="lazy" width={720} height={984} />
          ))}
        </div>
        <div className="mf">
          <a className="btn yl" href={whatsappLink()} target="_blank" rel="noopener" onClick={() => setOpen(false)}><IconWhatsApp size={20} />Wholesale enquiry</a>
          {site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}><IconPhone />{p.display}</a>)}
        </div>
      </div>
    </>
  );
}
