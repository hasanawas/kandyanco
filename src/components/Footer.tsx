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
            <a className="btn yl mag" href={whatsappLink()} target="_blank" rel="noopener">Wholesale enquiry</a>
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
            Built by <b>{b.name}</b>
            <a href={`tel:${b.phone.tel}`}><IconPhone size={15} />{b.phone.display}</a>
            <a href={b.linkedin} target="_blank" rel="noopener"><IconLinkedIn size={15} />LinkedIn</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
