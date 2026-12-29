/* Hand-drawn marks. Decorative only, so hidden from screen readers. */
type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export const Arrow = ({ className = "" }: P) => (
  <svg {...base} className={`mark ${className}`} viewBox="0 0 120 70" strokeWidth="2">
    <path pathLength="1" d="M4 10C34 2 82 8 103 52" />
    <path pathLength="1" d="M87 45c6 2 12 5 17 10 1-8 3-14 7-19" />
  </svg>
);
export const Underline = ({ className = "" }: P) => (
  <svg {...base} className={`mark ${className}`} viewBox="0 0 300 22" strokeWidth="3" preserveAspectRatio="none">
    <path pathLength="1" d="M4 13C70 6 190 4 296 9M38 18c60-5 130-6 205-3" />
  </svg>
);
export const Circle = ({ className = "" }: P) => (
  <svg {...base} className={`mark ${className}`} viewBox="0 0 200 90" strokeWidth="2" preserveAspectRatio="none">
    <path pathLength="1" d="M118 8C54 0 7 19 9 47s52 39 106 35 82-23 76-44S142 6 76 14" />
  </svg>
);
export const Topo = ({ className = "" }: P) => (
  <svg {...base} className={`topo ${className}`} viewBox="0 0 400 400" strokeWidth="1">
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
      <path key={i} transform={`translate(200 200) scale(${1 - i * 0.12}) rotate(${i * 7}) translate(-200 -200)`}
        vectorEffect="non-scaling-stroke"
        d="M200 18c62-6 98 40 138 74s58 82 34 134-78 52-108 100-92 72-142 38-28-84-72-128S8 138 46 90 138 24 200 18Z" />
    ))}
  </svg>
);
