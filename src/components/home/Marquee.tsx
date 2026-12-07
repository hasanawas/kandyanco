const words = ["Fresh", "Tasty", "Premium", "180ml glass", "Sterilized", "Made in Sri Lanka"];

export function Marquee({ tone = "dark" }: { tone?: "dark" | "gilt" }) {
  const row = [...words, ...words];
  return (
    <div
      className={`overflow-hidden py-5 ${tone === "dark" ? "bg-cocoa text-milk" : "bg-gilt-soft text-cocoa"}`}
      aria-label="Fresh, tasty, premium"
    >
      <div className="marquee flex w-max" aria-hidden="true">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((w, i) => (
              <span key={`${k}-${i}`} className="display flex items-center px-6 text-2xl whitespace-nowrap italic sm:text-3xl">
                {w}
                <span className="ml-12 text-base text-gilt not-italic">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
