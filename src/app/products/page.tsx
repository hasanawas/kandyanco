import type { Metadata } from "next";
import { products, carton } from "@/lib/products";
import { whatsappLink } from "@/lib/site";
import { asset } from "@/lib/image-loader";
import { Split } from "@/components/Split";

export const metadata: Metadata = {
  title: "Products",
  description: "Golden Almond, Royal Falooda and Velvet Pistachio flavoured milk drinks in 180 ml glass bottles, plus Seedra by Kandyan and wholesale cartons. Made in Sri Lanka.",
  alternates: { canonical: "/products/" },
};

export default function Products() {
  return (
    <>
      <section className="ph1 w" data-now>
        <h1 data-split><Split text="Our products" /></h1>
        <p data-r="up" data-d=".3">Flavoured milk drinks, crafted in Sri Lanka and bottled in glass.</p>
        <div className="chips" data-r="up" data-d=".4" data-s>
          {products.map((p) => <a key={p.id} href={`#${p.id}`} style={{ color: p.deep }}>{p.name}</a>)}
          <a href="#seedra">Seedra</a>
          <a href="#wholesale">Wholesale</a>
        </div>
      </section>

      <div className="w">
        {products.map((p) => (
          <article key={p.id} className="pr" id={p.id} style={{ "--k": p.c, "--s": p.soft, "--d": p.deep } as React.CSSProperties}>
            <div className="pim" data-r="mask">
              <img src={asset(p.photo)} alt={`${p.name} bottle with ${p.notes.join(", ").toLowerCase()}`} loading="lazy" width={900} height={1230} />
            </div>
            <div>
              <span className="tag" data-r="fade">{p.tag}</span>
              <h2 data-split><Split text={p.name} /></h2>
              <div className="ty" data-r="up">{p.type}</div>
              <p data-r="up">{p.text}</p>
              <div className="spec" data-r="up" data-s>{p.specs.map((s) => <span key={s}>{s}</span>)}</div>
              <a className="btn mag" data-r="up" href={whatsappLink(`Hello, I would like to order ${p.name}`)} target="_blank" rel="noopener">
                Order {p.name}
              </a>
            </div>
          </article>
        ))}
      </div>

      <section className="w sec">
        <div className="seed" id="seedra">
          <img src={asset("/images/brand/seedra-logo.png")} alt="Seedra by Kandyan logo" data-r="scale" />
          <div>
            <h2 data-split><Split text="Seedra by Kandyan" /></h2>
            <p data-r="up">Product photos are coming soon. Message us to hear what&apos;s in the range.</p>
            <a className="btn mag" data-r="up" href={whatsappLink("Hello, I would like to know about Seedra")} target="_blank" rel="noopener">Ask about Seedra</a>
          </div>
        </div>
      </section>

      <section className="w sec ws" id="wholesale">
        <img src={asset("/images/fw/carrier.jpg")} alt="Kandyan carrier with all three flavours" data-r="mask" loading="lazy" />
        <div>
          <span className="eb" data-r="fade"><i />Wholesale</span>
          <h2 data-split><Split text="Stock strong." /></h2>
          <p style={{ color: "var(--mu)", fontSize: 19, marginTop: 14 }} data-r="up">
            High-demand flavours. Strong shelf presence. Fast turnover. Each master carton includes:
          </p>
          <ul data-r="up" data-s>{carton.map((c) => <li key={c}>{c}</li>)}</ul>
          <a className="btn mag" href={whatsappLink("Hello, I would like to place a bulk order")} target="_blank" rel="noopener">Call for bulk orders</a>
        </div>
      </section>
    </>
  );
}
