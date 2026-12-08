"use client";

// Landing page product cards.
// Laptop/tablet: the first four cards fanned out (1-2 inner pair in front, 3-4 outer pair behind).
// Phone: every flavour in a swipeable row at the top of the page, with dots and a gentle auto-advance.
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/image-loader";

export type HeroCard = { id: string; name: string; range: string; photo: string; c: string };

export function HeroCards({ cards }: { cards: HeroCard[] }) {
  const row = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const touched = useRef(false);


  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const mq = matchMedia("(max-width: 880px)");
    const items = () => Array.from(el.children) as HTMLElement[];
    const onScroll = () => {
      if (!mq.matches) return;
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0, d = Infinity;
      items().forEach((it, i) => {
        const c = it.offsetLeft + it.offsetWidth / 2;
        if (Math.abs(c - mid) < d) { d = Math.abs(c - mid); best = i; }
      });
      setActive(best);
    };
    const stop = () => { touched.current = true; };
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("pointerdown", stop);
    el.addEventListener("touchstart", stop, { passive: true });
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setInterval(() => {
      if (!mq.matches || touched.current || reduce || document.hidden) return;
      const list = items();
      const mid = el.scrollLeft + el.clientWidth / 2;
      const cur = list.findIndex((it) => it.offsetLeft <= mid && mid < it.offsetLeft + it.offsetWidth + 14);
      const i = (Math.max(cur, 0) + 1) % list.length;
      el.scrollTo({ left: list[i].offsetLeft - (el.clientWidth - list[i].offsetWidth) / 2, behavior: "smooth" });
    }, 3200);
    return () => { el.removeEventListener("scroll", onScroll); el.removeEventListener("pointerdown", stop); el.removeEventListener("touchstart", stop); clearInterval(t); };
  }, []);

  const go = (i: number) => {
    const el = row.current; if (!el) return;
    touched.current = true;
    const it = el.children[i] as HTMLElement;
    el.scrollTo({ left: it.offsetLeft - (el.clientWidth - it.offsetWidth) / 2, behavior: "smooth" });
  };

  return (
    <div className="f4" data-r="scale" data-d=".2">
      <div className="f4r" ref={row}>
        {cards.map((p) => (
          <Link key={p.id} className="fc" href={`/products/#${p.id}`} style={{ "--c": p.c } as React.CSSProperties}>
            <img src={asset(p.photo)} alt={p.name} width={900} height={1230} />
            <span><small>{p.range}</small>{p.name.replace("Seedra ", "")}</span>
          </Link>
        ))}
      </div>
      <div className="dots" aria-hidden="true">
        {cards.map((p, i) => (
          <button key={p.id} tabIndex={-1} className={active === i ? "on" : ""} onClick={() => go(i)} />
        ))}
      </div>
      <div className="lb">
        <span className="gl" style={{ "--c": "#f2b723" } as React.CSSProperties}><i />Milk Collection</span>
        <span className="gl" style={{ "--c": "#7cc242" } as React.CSSProperties}><i />Seedra</span>
      </div>
    </div>
  );
}
