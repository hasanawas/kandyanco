"use client";

import { useEffect, useRef } from "react";
import { clients } from "@/lib/clients";
import { asset } from "@/lib/image-loader";

// Logo strip that drifts slowly on its own and can be swiped or dragged.
// The list is rendered twice so it loops without a gap.
export function Stockists() {
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = el.current;
    if (!s || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, pausedUntil = 0, x = s.scrollLeft, visible = false;
    const pause = (ms = 2500) => { pausedUntil = performance.now() + ms; };
    const loop = (t: number) => {
      const half = s.scrollWidth / 2;
      if (visible && t > pausedUntil) {
        x += 0.45;
        if (x >= half) x -= half;
        s.scrollLeft = x;
      } else {
        x = s.scrollLeft;
        if (x >= half) { x -= half; s.scrollLeft = x; }
        if (x <= 0 && t > pausedUntil) { x += half; s.scrollLeft = x; }
      }
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(s);
    const hold = () => pause(60000);
    const release = () => pause(2500);
    s.addEventListener("pointerdown", hold);
    s.addEventListener("pointerup", release);
    s.addEventListener("touchstart", hold, { passive: true });
    s.addEventListener("touchend", release, { passive: true });
    s.addEventListener("mouseenter", hold);
    s.addEventListener("mouseleave", release);
    s.addEventListener("wheel", () => pause(), { passive: true });
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  const row = (dup: boolean) =>
    clients.map((c) => (
      <li key={(dup ? "d-" : "") + c.name} aria-hidden={dup || undefined}>
        <img src={asset(c.logo)} alt={dup ? "" : c.name} loading="lazy" draggable={false} />
      </li>
    ));

  return (
    <div className="stk" ref={el} role="region" aria-label="Stores that stock Kandyan" tabIndex={0}>
      <ul>{row(false)}{row(true)}</ul>
    </div>
  );
}
