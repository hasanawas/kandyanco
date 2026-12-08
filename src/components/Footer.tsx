import { site, whatsappLink } from "@/lib/site";
import { Split } from "./Split";
import { IconPhone, IconInstagram, IconFacebook, IconLinkedIn } from "./Icons";

export function Footer() {
  const b = site.builtBy;
  return (
    <footer id="contact">
      <div className="w">
        <div className="fc">
          <div>
            <h2 data-split><Split text="Stock Kandyan in your store." /></h2>
            <a className="btn yl mag" href={whatsappLink()} target="_blank" rel="noopener">Enquiry</a>
          </div>
          <div className="tl" data-r="up" data-s>
            {site.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`}><IconPhone size={24} /><small>Call</small>{p.display}</a>
            ))}
            <a href={site.instagram.url} target="_blank" rel="noopener"><IconInstagram size={24} /><small>Instagram</small>{site.instagram.handle}</a>
            {site.facebook && <a href={site.facebook} target="_blank" rel="noopener"><IconFacebook size={24} /><small>Facebook</small>Kandyan</a>}
          </div>
        </div>
        <div className="bt">
          <span>© {new Date().getFullYear()} {site.legalName} · Made in Sri Lanka</span>
          <span className="cr">
            <svg className="cd" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" /></svg>
            <span className="by">Built by</span> <b>{b.name}</b>
            <i className="dv" aria-hidden="true" />
            <a href={b.linkedin} target="_blank" rel="noopener" aria-label={`${b.name} on LinkedIn`}><IconLinkedIn size={15} /></a>
            <a href={`tel:${b.phone.tel}`} aria-label={`Call ${b.name}, ${b.phone.display}`}><IconPhone size={15} /></a>
          </span>
        </div>
      </div>
    </footer>
  );
}
