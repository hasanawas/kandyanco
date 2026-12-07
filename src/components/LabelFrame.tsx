/**
 * The cartouche outline from the Kandyan bottle label: notched corners and a
 * small crown arch top and bottom. Used as a frame around product art.
 */
const PATH =
  "M18 16H118C132 16 138 2 150 2C162 2 168 16 182 16H282A18 18 0 0 0 300 34V366A18 18 0 0 0 282 384H182C168 384 162 398 150 398C138 398 132 384 118 384H18A18 18 0 0 0 0 366V34A18 18 0 0 0 18 16Z";

export function LabelFrame({ color = "currentColor", className = "" }: { color?: string; className?: string }) {
  return (
    <svg
      viewBox="-4 -2 308 404"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    >
      <path d={PATH} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <path
        d={PATH}
        fill="none"
        stroke={color}
        strokeWidth="1"
        strokeOpacity=".5"
        vectorEffect="non-scaling-stroke"
        transform="translate(10 10) scale(.9333 .95)"
      />
    </svg>
  );
}
