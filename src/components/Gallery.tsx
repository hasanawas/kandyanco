"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type Shot = { src: string; alt: string; w: number; h: number; span?: string; fit?: "cover" | "contain"; bg?: string };

export function Gallery({ shots }: { shots: Shot[] }) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % shots.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + shots.length) % shots.length));
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, shots.length]);

  return (
    <>
      <div className="grid auto-rows-[220px] grid-cols-2 gap-4 sm:auto-rows-[260px] lg:grid-cols-4">
        {shots.map((s, i) => (
          <button
            key={s.src}
            onClick={() => setOpen(i)}
            className={`group relative overflow-hidden rounded-[24px] ${s.span ?? ""}`}
            style={{ background: s.bg ?? "#fff" }}
            aria-label={`View ${s.alt}`}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className={`transition-transform duration-700 ease-[var(--ease-pour)] group-hover:scale-105 ${
                s.fit === "contain" ? "object-contain p-6" : "object-cover"
              }`}
            />
          </button>
        ))}
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={shots[open].alt}
          className="fixed inset-0 z-[70] grid place-items-center bg-[#1e140a]/90 p-4 sm:p-10"
          onClick={() => setOpen(null)}
        >
          <Image
            src={shots[open].src}
            alt={shots[open].alt}
            width={shots[open].w}
            height={shots[open].h}
            sizes="90vw"
            className="max-h-[86vh] w-auto rounded-2xl object-contain"
          />
          <p className="mt-4 text-center text-sm text-milk/70">{shots[open].alt}</p>
          <button className="absolute top-5 right-5 grid size-12 place-items-center rounded-full bg-milk/10 text-milk" aria-label="Close">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
