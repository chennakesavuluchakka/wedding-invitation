import type { CSSProperties } from "react";

export function Vinayaka() {
  return (
    <svg className="vinayaka" viewBox="0 0 200 220" role="img" aria-label="Lord Vinayaka">
      <g fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="100" cy="100" r="92" strokeWidth="2" strokeDasharray="1 9" />
        <path fill="#e9b949" d="M70 64L74 40L88 49L100 16L112 49L126 40L130 64Q100 52 70 64Z" />
        <path d="M70 70C35 45 12 85 28 112C38 132 63 132 76 112M130 70C165 45 188 85 172 112C162 132 137 132 124 112" />
        <path d="M70 64Q60 92 79 115Q89 128 88 148C88 186 132 196 148 171C160 150 140 137 131 150C128 157 135 162 140 157M130 64Q140 92 121 115Q111 128 112 148C112 164 122 169 128 162" />
        <path d="M78 116Q70 136 54 132M122 116l12 9" />
        <path d="M76 88q8-7 16 0M108 88q8-7 16 0M92 66q0 20 8 20t8-20M92 128h15M94 142h13" />
        <circle cx="100" cy="74" r="3" fill="#b3202e" stroke="#b3202e" />
      </g>
      <path fill="#d9607a" d="M100 218q-14-12 0-26q14 14 0 26M98 217q-28 4-36-18q26-4 36 18M102 217q28 4 36-18q-26-4-36 18" />
    </svg>
  );
}

export function Flower({ className = "" }: { className?: string }) {
  return (
    <svg className={`flower ${className}`} viewBox="0 0 60 60" aria-hidden="true">
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse key={a} cx="30" cy="15" rx="10" ry="14" fill="#d9607a" transform={`rotate(${a} 30 30)`} />
      ))}
      <circle cx="30" cy="30" r="9" fill="#f2a91f" />
    </svg>
  );
}

const colors = ["#f2a91f", "#e2721b", "#d9607a", "#fff1d0"];

export function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {Array.from({ length: 18 }, (_, i) => (
        <span key={i} style={{ left: `${(i * 37) % 100}%`, background: colors[i % 4], animationDuration: `${7 + (i % 5)}s`, animationDelay: `-${(i * 1.7) % 9}s` } as CSSProperties} />
      ))}
    </div>
  );
}
