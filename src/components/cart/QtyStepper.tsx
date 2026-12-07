"use client";

export function QtyStepper({
  value,
  onChange,
  min = 0,
  small = false,
}: {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  small?: boolean;
}) {
  const size = small ? "size-9" : "size-12";
  return (
    <div className="inline-flex items-center rounded-full border border-cocoa/20 bg-white/70">
      <button
        type="button"
        className={`${size} grid place-items-center rounded-full text-lg font-bold hover:bg-cocoa/5 disabled:opacity-30`}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <input
        aria-label="Quantity"
        inputMode="numeric"
        className={`${small ? "w-9 text-sm" : "w-12"} bg-transparent text-center font-bold outline-none`}
        value={value}
        onChange={(e) => {
          const n = parseInt(e.target.value.replace(/\D/g, "") || "0", 10);
          onChange(Math.max(min, Math.min(999, n)));
        }}
      />
      <button
        type="button"
        className={`${size} grid place-items-center rounded-full text-lg font-bold hover:bg-cocoa/5`}
        onClick={() => onChange(Math.min(999, value + 1))}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
