"use client";

// Site-wide motion: page curtain, scroll reveals, split headings, parallax, counters, magnetic buttons.
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { asset } from "@/lib/image-loader";

const V: Record<string, gsap.TweenVars> = {
  up: { y: 40, opacity: 0 }, fade: { opacity: 0 }, scale: { scale: 0.88, opacity: 0 },
  mask: { clipPath: "inset(100% 0% 0% 0%)" },
};

export function Motion() {
  const path = usePathname();
  const router = useRouter();
  const pt = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  // smooth scrolling (mouse and trackpad; phones keep native touch scrolling)
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -90 }, prevent: (n) => !!n.closest?.("#menu") });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); delete (window as unknown as { __lenis?: Lenis }).__lenis; };
  }, []);

  // curtain: cover on internal link click, reveal on every new page
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onClick = (e: MouseEvent) => {
      if (reduce || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      e.preventDefault();
      pt.current?.classList.remove("out");
      pt.current?.classList.add("in");
      const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
      setTimeout(() => router.push(url.pathname.replace(base, "") + url.hash), 350);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [router]);

  useEffect(() => {
    const el = pt.current;
    // no veil on the first visit: the page shows straight away. Only internal page changes fade.
    if (el && !first.current) { el.classList.remove("in"); void el.offsetWidth; el.classList.add("out"); }
    first.current = false;
    (window as unknown as { __lenis?: Lenis }).__lenis?.scrollTo(0, { immediate: true });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll<HTMLElement>("[data-n]").forEach((c) => (c.textContent = c.dataset.n || ""));
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    const E = "expo.out";
    const ctx = gsap.context(() => {
      document.querySelectorAll<HTMLElement>("[data-r]").forEach((el) => {
        const now = el.closest("[data-now]");
        const kids = el.hasAttribute("data-s") ? Array.from(el.children) : [el];
        gsap.from(kids, {
          ...(V[el.dataset.r || "up"] || V.up),
          duration: el.dataset.r === "mask" ? 1.1 : 0.9, ease: E, stagger: 0.07, force3D: true,
          delay: now ? 0.3 + Number(el.dataset.d || 0) : 0,
          scrollTrigger: now ? undefined : { trigger: el, start: "top 88%" },
          onStart() { this.targets().forEach((t: HTMLElement) => (t.style.transition = "none")); },
          onComplete() { this.targets().forEach((t: HTMLElement) => (t.style.transition = "")); },
        });
      });
      document.querySelectorAll<HTMLElement>("[data-split]").forEach((h) => {
        const now = h.closest("[data-now]");
        gsap.from(h.querySelectorAll(".sw>span"), { yPercent: 115, duration: 1, ease: E, stagger: 0.05, force3D: true,
          delay: now ? 0.25 : 0, scrollTrigger: now ? undefined : { trigger: h, start: "top 88%" } });
      });
      document.querySelectorAll<HTMLElement>("[data-p]").forEach((el) => {
        const k = Number(el.dataset.p);
        gsap.fromTo(el, { yPercent: -k * 50 }, { yPercent: k * 50, ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
      document.querySelectorAll<HTMLElement>("[data-n]").forEach((c) => {
        const o = { v: 0 }, n = Number(c.dataset.n);
        gsap.to(o, { v: n, duration: 1.8, ease: "power2.out", scrollTrigger: { trigger: c, start: "top 92%" },
          onUpdate: () => { c.textContent = String(Math.round(o.v)); }, onComplete: () => { c.textContent = String(n); } });
      });
    });
    const off: Array<() => void> = [];
    if (matchMedia("(pointer:fine)").matches) {
      document.querySelectorAll<HTMLElement>(".mag").forEach((b) => {
        const mv = (e: MouseEvent) => { const r = b.getBoundingClientRect();
          gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4 }); };
        const lv = () => gsap.to(b, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1,.4)" });
        b.addEventListener("mousemove", mv); b.addEventListener("mouseleave", lv);
        off.push(() => { b.removeEventListener("mousemove", mv); b.removeEventListener("mouseleave", lv); });
      });
    }
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => { ctx.revert(); off.forEach((f) => f()); window.removeEventListener("load", refresh); };
  }, [path]);

  return (
    <div id="pt" ref={pt} aria-hidden="true">
      <img src={asset("/images/brand/kandyan-logo.webp")} alt="" width={900} height={344} />
    </div>
  );
}
