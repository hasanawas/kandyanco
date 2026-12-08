import Link from "next/link";
import { products, about, carton, seedra } from "@/lib/products";
import { whatsappLink } from "@/lib/site";
import { asset } from "@/lib/image-loader";
import { Split } from "@/components/Split";
import { HeroCards, type HeroCard } from "@/components/HeroCards";

// Hero cards, in swipe order on phones. The first four form the fan on larger screens.
// On phones every card shows in a swipeable row.
const m = (id: string) => products.find((p) => p.id === id)!;
const sd = (id: string) => seedra.flavours.find((f) => f.id === id)!;
const cards: HeroCard[] = [
  { id: "almond", name: "Golden Almond", range: "Milk Collection", photo: m("almond").photo, c: m("almond").c },
  { id: "mango", name: "Seedra Mango", range: "Seedra", photo: sd("mango").photo, c: sd("mango").c },
  { id: "falooda", name: "Royal Falooda", range: "Milk Collection", photo: m("falooda").photo, c: m("falooda").c },
  { id: "strawberry", name: "Seedra Strawberry", range: "Seedra", photo: sd("strawberry").photo, c: sd("strawberry").c },
  { id: "pista", name: "Velvet Pistachio", range: "Milk Collection", photo: m("pista").photo, c: m("pista").c },
  { id: "green-apple", name: "Seedra Green Apple", range: "Seedra", photo: sd("green-apple").photo, c: sd("green-apple").c },
  { id: "grape", name: "Seedra Grape", range: "Seedra", photo: sd("grape").photo, c: sd("grape").c },
];

export default function Home() {
  return (
    <>
      <section className="hero" data-now>
        <div className="w">
          <div>
            <span className="eb" data-r="fade"><i />Made in Sri Lanka</span>
            <h1 data-split><Split text="Kandyan" /><br /><em><Split text="Milk Collection" /></em><br /><Split text="& Seedra" /></h1>
            <p data-r="up" data-d=".3">
              Rich flavoured milks in glass bottles, and Seedra, our fruity basil seed drink. Two ranges, one Kandyan.
            </p>
            <div className="cta" data-r="up" data-d=".4">
              <a className="btn mag" href={whatsappLink()} target="_blank" rel="noopener">Order on WhatsApp</a>
              <Link className="btn l" href="/products/">See the products</Link>
            </div>
          </div>
          <HeroCards cards={cards} />
        </div>
      </section>

      <section className="w line">
        <p data-r="up">
          Creamy <em style={{ color: "#c98a00" }}>almond</em>, <em style={{ color: "#d44f82" }}>falooda</em> and{" "}
          <em style={{ color: "#5d9a2e" }}>pistachio</em> milks, and fruity <em style={{ color: "#6b2f93" }}>Seedra</em> basil seed
          drinks. Made in Sri Lanka.
        </p>
      </section>

      <section className="sec w">
        <span className="eb" data-r="fade"><i />Kandyan Milk Collection</span>
        <div className="hd">
          <h2 data-split><Split text="Three flavours, one bottle" /></h2>
          <p data-r="up">Every Kandyan drink comes sterilised in a 180 ml glass bottle with a gold crown cap.</p>
        </div>
        <div className="cards" data-r="up" data-s>
          {products.map((p) => (
            <Link key={p.id} className="card" href={`/products/#${p.id}`}>
              <div className="im"><img src={asset(p.photo)} alt={`${p.name} bottle with ingredients`} loading="lazy" width={900} height={1230} /></div>
              <div className="tx">
                <small style={{ color: p.deep }}>{p.tag}</small>
                <h3>{p.name}</h3>
                <p>{p.type}</p>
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

      <section className="band">
        <div className="tx">
          <h2 data-split><Split text="Pure natural goodness in every sip" /></h2>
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
          <div className="big"><span data-n="63">63</span></div>
          <h2 data-split><Split text="Bottles in every master carton" /></h2>
          <ul data-r="up" data-s>{carton.map((c) => <li key={c}>{c}</li>)}</ul>
          <Link className="btn mag" href="/products/#wholesale">Wholesale details</Link>
        </div>
      </section>
    </>
  );
}
