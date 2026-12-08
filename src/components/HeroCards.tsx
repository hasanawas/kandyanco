"use client";

// Landing page product fan: every flavour as a photo card, fanned out with the active one in front.
// Swipe (or tap the arrows/dots) to bring the next card forward. Moves on its own until touched.
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/image-loader";

export type HeroCard = { id: string; name: string; range: string; photo: string; deep: string };

export function HeroCards({ cards }: { cards: HeroCard[] }) {
  const n = cards.length;
  const [a, setA] = useState(0);
  const touched = useRef(false);
  const start = useRef<{ x: number; y: number } | null>(null);
  const moved = useRef(false);

  const go = (i: number) => setA(((i % n) + n) % n);
  const user = (i: number) => { touched.current = true; go(i); };

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => {
      if (!touched.current && !document.hidden) setA((v) => (v + 1) % n);
    }, 3500);
    return () => clearInterval(t);
  }, [n]);

  const down = (e: React.PointerEvent) => { start.current = { x: e.clientX, y: e.clientY }; moved.current = false; };
  const up = (e: React.PointerEvent) => {
    const s = start.current; start.current = null;
    if (!s) return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { moved.current = true; user(a + (dx < 0 ? 1 : -1)); }
  };

  const cur = cards[a];
  return (
    <div className="sfan" data-r="fade" data-d=".1" onPointerDown={down} onPointerUp={up} onPointerCancel={() => (start.current = null)}
      role="region" aria-roledescription="carousel" aria-label="Our products">
      <div className="stage">
        {cards.map((p, i) => {
          let d = i - a;
          if (d > n / 2) d -= n;
          if (d < -n / 2) d += n;
          const ad = Math.abs(d);
          return (
            <Link key={p.id} href={`/products/#${p.id}`} className="k" aria-hidden={d !== 0} tabIndex={d === 0 ? 0 : -1} draggable={false}
              onClick={(e) => { if (moved.current) { e.preventDefault(); moved.current = false; return; } if (d !== 0) { e.preventDefault(); user(i); } }}
              style={{ transform: `translateX(-50%) translateX(${d * 42}%) translateY(${ad * 14}px) rotate(${d * 9}deg) scale(${1 - ad * 0.07})`, zIndex: 10 - ad, opacity: ad > 2 ? 0 : 1 }}>
              <img src={asset(p.photo)} alt={p.name} width={720} height={984} draggable={false} decoding="async"
                loading={i === 0 || i === 1 || i === n - 1 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} />
            </Link>
          );
        })}
        <button className="ar l" aria-label="Previous product" onClick={() => user(a - 1)}>‹</button>
        <button className="ar r" aria-label="Next product" onClick={() => user(a + 1)}>›</button>
      </div>
      <div className="cap" aria-live="polite">
        <small style={{ color: cur.deep }}>{cur.range}</small>
        <b>{cur.name}</b>
      </div>
      <div className="dots">
        {cards.map((p, i) => (
          <button key={p.id} className={i === a ? "on" : ""} aria-label={`Show ${p.name}`} onClick={() => user(i)} />
        ))}
      </div>
    </div>
  );
}
