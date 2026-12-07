import Image from "next/image";
import Link from "next/link";
import { nav, site, whatsappLink } from "@/lib/site";
import { products } from "@/lib/products";
import { FacebookIcon, Flourish, InstagramIcon, WhatsAppIcon } from "./icons";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-cocoa text-milk">
      <div className="wrap pt-20 pb-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="relative h-14 w-40">
              <Image src="/images/brand/kandyan-logo-light.png" alt="Kandyan" fill sizes="160px" className="object-contain object-left" />
            </div>
            <p className="mt-5 max-w-xs text-milk/70">{site.tagline}. Made by {site.legalName}, {site.address.locality}, {site.address.country}.</p>
            <div className="mt-6 flex gap-3">
              <a href={site.social.instagram.url} target="_blank" rel="noopener" aria-label="Instagram" className="grid size-11 place-items-center rounded-full border border-milk/20 hover:bg-milk/10">
                <InstagramIcon className="size-5" />
              </a>
              {site.social.facebook.url && (
                <a href={site.social.facebook.url} target="_blank" rel="noopener" aria-label="Facebook" className="grid size-11 place-items-center rounded-full border border-milk/20 hover:bg-milk/10">
                  <FacebookIcon className="size-5" />
                </a>
              )}
              <a href={whatsappLink()} target="_blank" rel="noopener" aria-label="WhatsApp" className="grid size-11 place-items-center rounded-full border border-milk/20 hover:bg-milk/10">
                <WhatsAppIcon className="size-5" />
              </a>
            </div>
          </div>

          <div>
            <p className="eyebrow text-gilt-soft">Flavours</p>
            <ul className="mt-4 space-y-2.5">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}`} className="text-milk/80 hover:text-milk">
                    {p.name}
                  </Link>
                </li>
              ))}
              <li>
                <a href={site.catalogue} className="text-milk/80 hover:text-milk" download>
                  Catalogue (PDF)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-gilt-soft">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {nav.slice(1).map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-milk/80 hover:text-milk">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-gilt-soft">Bulk orders</p>
            <ul className="mt-4 space-y-2">
              {site.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className="display text-2xl hover:text-gilt-soft">
                    {p.display}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-milk/70">
              {site.address.line}
              <br />
              {site.address.locality}, {site.address.country}
            </p>
          </div>
        </div>

        <Flourish className="mx-auto mt-16 w-40 text-gilt/60" />
        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-sm text-milk/55 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
          <p className="tracking-[0.3em]">FRESH · TASTY · PREMIUM</p>
        </div>
      </div>
    </footer>
  );
}
