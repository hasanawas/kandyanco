import Link from "next/link";
import { products, about, carton, seedra } from "@/lib/products";
import { whatsappLink } from "@/lib/site";
import { clients } from "@/lib/clients";
import { asset } from "@/lib/image-loader";
import { Split } from "@/components/Split";
import { HeroCards, type HeroCard } from "@/components/HeroCards";

// Hero product fan, in swipe order. Alternates the two ranges.
// On phones every card shows in a swipeable row.
const m = (id: string) => products.find((p) => p.id === id)!;
const sd = (id: string) => seedra.flavours.find((f) => f.id === id)!;
const cards: HeroCard[] = [
  { id: "almond", name: "Golden Almond", range: "Milk Collection", photo: m("almond").photo, deep: m("almond").deep },
  { id: "mango", name: "Mango", range: "Seedra", photo: sd("mango").photo, deep: sd("mango").deep },
  { id: "falooda", name: "Royal Falooda", range: "Milk Collection", photo: m("falooda").photo, deep: m("falooda").deep },
  { id: "strawberry", name: "Strawberry", range: "Seedra", photo: sd("strawberry").photo, deep: sd("strawberry").deep },
  { id: "pista", name: "Velvet Pistachio", range: "Milk Collection", photo: m("pista").photo, deep: m("pista").deep },
  { id: "green-apple", name: "Green Apple", range: "Seedra", photo: sd("green-apple").photo, deep: sd("green-apple").deep },
  { id: "grape", name: "Grape", range: "Seedra", photo: sd("grape").photo, deep: sd("grape").deep },
];

export default function Home() {
  return (
    <>
      <section className="hero" data-now>
        <div className="w">
          <HeroCards cards={cards} />
          <div className="htx">
            <span className="eb" data-r="fade"><i />Made in Sri Lanka</span>
            <h1 data-split><Split text="Kandyan" /> <em><Split text="Milk Collection" /></em> <Split text="& Seedra" /></h1>
            <p data-r="up" data-d=".3">
              Flavoured milks and fruity basil seed drinks.
            </p>
            <div className="cta" data-r="up" data-d=".4">
              <a className="btn mag" href={whatsappLink()} target="_blank" rel="noopener">Order on WhatsApp</a>
              <Link className="btn l" href="/products/">See the products</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="w line">
        <p data-r="up">
          <em style={{ color: "#c98a00" }}>Almond.</em> <em style={{ color: "#d44f82" }}>Falooda.</em>{" "}
          <em style={{ color: "#5d9a2e" }}>Pistachio.</em> <em style={{ color: "#6b2f93" }}>Seedra.</em>
        </p>
      </section>

      <section className="sec w">
        <span className="eb" data-r="fade"><i />Kandyan Milk Collection</span>
        <div className="cards" data-r="up" data-s>
          {products.map((p) => (
            <Link key={p.id} className="card" href={`/products/#${p.id}`}>
              <div className="im"><img src={asset(p.photo)} alt={`${p.name} bottle with ingredients`} loading="lazy" width={900} height={1230} /></div>
              <div className="tx">
                <small style={{ color: p.deep }}>{p.tag}</small>
                <h3>{p.name}</h3>
                <span className="go">View product</span>
              </div>
            </Link>
          ))}
        </div>
      </section>


      <section className="w sdw" id="seedra">
        <div className="sd">
          <div className="tx">
            <img className="sl" src={asset("/images/brand/seedra-logo.png")} alt="Seedra by Kandyan" data-r="fade" />
            <h2 data-split><Split text={seedra.headline} /></h2>
            <p data-r="up">{seedra.text}</p>
            <div className="three" data-r="up" data-s>{seedra.specs.map((x) => <span key={x}>{x}</span>)}</div>
            <a className="btn yl mag" data-r="up" href={whatsappLink("Hello, I would like to order Seedra")} target="_blank" rel="noopener">Order Seedra</a>
          </div>
          <div className="ph"><img src={asset(seedra.photo)} alt="Seedra basil seed drinks in mango, green apple, grape and strawberry" loading="lazy" /></div>
        </div>
        <div className="sfl" data-r="up" data-s>
          {seedra.flavours.map((f) => (
            <Link key={f.id} className="sf" href={`/products/#${f.id}`} style={{ "--k": f.c, "--s": f.soft, "--d": f.deep } as React.CSSProperties}>
              <div className="im"><img src={asset(f.photo)} alt={`Seedra ${f.name} bottle`} loading="lazy" width={900} height={1230} /></div>
              <h3>{f.name}</h3>
              <p>{f.line}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="w sec cl" aria-labelledby="cl-h">
        <span className="eb" data-r="fade"><i />Our stockists</span>
        <h2 id="cl-h" data-split><Split text="Find us at" /></h2>
        <ul className="cll" data-r="up" data-s>
          {clients.map((c) => (
            <li key={c.name}>
              <img src={asset(c.logo)} alt={c.name} loading="lazy" />
            </li>
          ))}
        </ul>
        <p data-r="up">And many more stores.</p>
      </section>

      <section className="band">
        <div className="tx">
          <h2 data-split><Split text="Pure goodness in every sip" /></h2>
          <p data-r="up">{about}</p>
          <div className="three" data-r="up" data-s><span>Fresh</span><span>Tasty</span><span>Premium</span></div>
        </div>
        <div className="ph">
          <img src={asset("/images/fw/trio.jpg")} alt="The three Kandyan flavours with almonds, rose and pistachio" data-p=".2" loading="lazy" />
        </div>
      </section>

      <section className="sec w ws">
        <img src={asset("/images/fw/carton.jpg")} alt="A Kandyan master carton full of bottles" data-r="mask" loading="lazy" />
        <div>
          <span className="eb" data-r="fade"><i />For shops and distributors</span>
          <h2 data-split><Split text="Bottles per carton" /></h2>
          <div className="nums" data-r="up" data-s>
            <div><span className="big" data-n="63">63</span><b>Milk Collection</b><small>180 ml glass bottles</small></div>
            <div className="sdn"><span className="big" data-n="24">24</span><b>Seedra</b><small>250 ml bottles</small></div>
          </div>
          <ul data-r="up" data-s>{carton.slice(2).map((c) => <li key={c}>{c}</li>)}</ul>
          <Link className="btn mag" href="/products/#wholesale">Wholesale details</Link>
        </div>
      </section>
    </>
  );
}
