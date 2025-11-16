import React from "react";

/* --- Inline SVGs (small, crisp) --- */

export const FlagUSD = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 7410 3900" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="US">
    <rect width="7410" height="3900" fill="#b22234" />
    <g fill="#fff">
      <rect width="7410" height="300" y="300" />
      <rect width="7410" height="300" y="900" />
      <rect width="7410" height="300" y="1500" />
      <rect width="7410" height="300" y="2100" />
      <rect width="7410" height="300" y="2700" />
      <rect width="7410" height="300" y="3300" />
    </g>
    <rect width="2964" height="2100" fill="#3c3b6e" />
  </svg>
);

export const FlagINR = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 900 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IN">
    <rect width="900" height="200" fill="#FF9933" />
    <rect width="900" height="200" y="200" fill="#fff" />
    <rect width="900" height="200" y="400" fill="#138808" />
    <circle cx="450" cy="300" r="60" stroke="#000080" strokeWidth="6" fill="none" />
  </svg>
);

export const FlagEUR = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 810 540" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="EU">
    <rect width="810" height="540" fill="#003399" />
    <g fill="#FFCC00">
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const cx = 405 + 170 * Math.cos(angle);
        const cy = 270 + 170 * Math.sin(angle);
        return <circle key={i} cx={cx} cy={cy} r="20" />;
      })}
    </g>
  </svg>
);

export const FlagGBP = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 60 30" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GB">
    <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
    <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
    <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="4" />
    <path stroke="#fff" strokeWidth="10" d="M30,0 v30 M0,15 h60" />
    <path stroke="#C8102E" strokeWidth="6" d="M30,0 v30 M0,15 h60" />
  </svg>
);

export const FlagJPY = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 900 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="JP">
    <rect width="900" height="600" fill="#fff" />
    <circle cx="450" cy="300" r="180" fill="#bc002d" />
  </svg>
);

/* Fallback flag (simple neutral glyph) */
export const FlagFallback = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="flag">
    <rect width="64" height="64" rx="8" fill="#e2e8f0" />
    <text x="32" y="38" fontSize="28" textAnchor="middle" fill="#1f2937">🏳️</text>
  </svg>
);

/* --- map currency code to component --- */
const map = {
  usd: FlagUSD,
  inr: FlagINR,
  eur: FlagEUR,
  gbp: FlagGBP,
  jpy: FlagJPY,
  // add more mapping if you add more flags
};

export function Flag({ code = "usd", className = "w-6 h-6" }) {
  const Cmp = map[(code || "").toLowerCase()] || FlagFallback;
  return <Cmp className={className} />;
}
