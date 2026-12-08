import { site, whatsappLink } from "@/lib/site";
import { asset } from "@/lib/image-loader";
import { Split } from "./Split";

export function Footer() {
  return (
    <footer id="contact">
      <div className="w">
        <div className="top">
          <h2 data-split><Split text="Order in one message." /></h2>
          <div className="ct" data-r="up">
            <a className="btn yl mag" href={whatsappLink()} target="_blank" rel="noopener">Order on WhatsApp</a>
            <span id="ph">
              {site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.display}</a>)}
              <a href={site.instagram.url} target="_blank" rel="noopener">Instagram {site.instagram.handle}</a>
              {site.facebook && <a href={site.facebook} target="_blank" rel="noopener">Facebook</a>}
            </span>
          </div>
        </div>
        <div className="bt">
          <span>© {new Date().getFullYear()} {site.legalName} · Made in Sri Lanka</span>
          <img src={asset("/images/brand/kandyan-logo-light.png")} alt="Kandyan" width={900} height={344} style={{ height: 30, width: "auto" }} />
        </div>
      </div>
    </footer>
  );
}
