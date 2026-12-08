import type { Metadata } from "next";
import { products, carton, seedra } from "@/lib/products";
import { whatsappLink } from "@/lib/site";
import { asset } from "@/lib/image-loader";
import { Split } from "@/components/Split";

export const metadata: Metadata = {
  title: "Products",
  description: "Golden Almond, Royal Falooda and Velvet Pistachio flavoured milk drinks in 180 ml glass bottles, plus Seedra basil seed drinks in Mango, Green Apple, Grape and Strawberry, and wholesale cartons. Made in Sri Lanka.",
  alternates: { canonical: "/products/" },
};

export default function Products() {
  return (
    <>
      <section className="ph1 w" data-now>
        <h1 data-split><Split text="Our products" /></h1>
        <p data-r="up" data-d=".3">The Kandyan Milk Collection and Seedra basil seed drinks, made in Sri Lanka.</p>
        <div className="chips" data-r="up" data-d=".4" data-s>
          {products.map((p) => <a key={p.id} href={`#${p.id}`} style={{ color: p.deep }}>{p.name}</a>)}
          {seedra.flavours.map((f) => <a key={f.id} href={`#${f.id}`} style={{ color: f.deep }}>Seedra {f.name}</a>)}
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

      <section className="w sec sdw" id="seedra">
        <div className="sd">
          <div className="tx">
            <img className="sl" src={asset("/images/brand/seedra-logo.png")} alt="Seedra by Kandyan" data-r="fade" />
            <h2 data-split><Split text={seedra.headline} /></h2>
            <div className="ty" data-r="up">{seedra.type}</div>
            <p data-r="up">{seedra.text}</p>
            <div className="three" data-r="up" data-s>{[...seedra.specs, seedra.carton].map((x) => <span key={x}>{x}</span>)}</div>
          </div>
          <div className="ph"><img src={asset(seedra.photo)} alt="Seedra basil seed drinks in mango, green apple, grape and strawberry" data-p=".12" loading="lazy" /></div>
        </div>
        <div className="sfl" data-r="up" data-s>
          {seedra.flavours.map((f) => (
            <article key={f.id} id={f.id} className="sf" style={{ "--k": f.c, "--s": f.soft, "--d": f.deep } as React.CSSProperties}>
              <div className="im"><img src={asset(f.photo)} alt={`Seedra ${f.name} bottle`} loading="lazy" width={472} height={1116} /></div>
              <h3>{f.name}</h3>
              <p>{f.line}</p>
              <a className="btn" href={whatsappLink(`Hello, I would like to order Seedra ${f.name}`)} target="_blank" rel="noopener">Order {f.name}</a>
            </article>
          ))}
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
