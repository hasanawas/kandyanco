import Link from "next/link";
import { nav, site } from "@/lib/site";
import { FacebookIcon, InstagramIcon } from "./icons";

export function Footer() {
  return (
    <footer className="border-t border-cocoa/10 bg-milk">
      <div className="wrap flex flex-col gap-6 py-10 text-sm text-cocoa/65 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {site.legalName} · {site.locality}, {site.country}
        </p>
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-2">
          {nav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="hover:text-cocoa">
                {n.label}
              </Link>
            </li>
          ))}
          <li className="flex gap-4">
            <a href={site.instagram.url} target="_blank" rel="noopener" aria-label="Instagram" className="hover:text-cocoa">
              <InstagramIcon className="size-5" />
            </a>
            {site.facebook && (
              <a href={site.facebook} target="_blank" rel="noopener" aria-label="Facebook" className="hover:text-cocoa">
                <FacebookIcon className="size-5" />
              </a>
            )}
          </li>
        </ul>
      </div>
    </footer>
  );
}
