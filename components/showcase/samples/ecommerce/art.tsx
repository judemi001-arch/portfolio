import type { Variant } from "./data";

export function DishArt({ id, variant }: { id: string; variant: Variant }) {
  const g = `chp-${id}`;
  return (
    <svg viewBox="0 0 200 140" className="chp-dish" role="img" aria-hidden="true">
      <defs>
        <linearGradient id={`${g}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff7ef" />
          <stop offset="1" stopColor="#ffe3cc" />
        </linearGradient>
        <radialGradient id={`${g}-food`} cx="0.35" cy="0.3" r="0.9">
          <stop offset="0" stopColor="#f5871f" />
          <stop offset="1" stopColor="#c2410c" />
        </radialGradient>
        <radialGradient id={`${g}-red`} cx="0.4" cy="0.35" r="0.9">
          <stop offset="0" stopColor="#e35d2b" />
          <stop offset="1" stopColor="#8a2600" />
        </radialGradient>
      </defs>
      <rect width="200" height="140" fill={`url(#${g}-bg)`} />
      <circle cx="176" cy="18" r="30" fill="#ffd9b3" opacity="0.6" />
      <ellipse cx="100" cy="116" rx="80" ry="13" fill="#e8c9a8" opacity="0.5" />

      {variant === "bowl" ? (
        <g>
          <path d="M30 78 a70 34 0 0 0 140 0 z" fill="#fffdf8" stroke="#e2b98f" strokeWidth="2" />
          <ellipse cx="100" cy="76" rx="58" ry="26" fill={`url(#${g}-food)`} />
          <circle cx="78" cy="70" r="4" fill="#2e7d32" />
          <circle cx="108" cy="64" r="4" fill="#facc15" />
          <circle cx="126" cy="76" r="4" fill="#2e7d32" />
          <circle cx="92" cy="82" r="3.4" fill="#fef3c7" />
          <path d="M56 58 q10 -8 18 -2" stroke="#7c2d12" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M84 34 q6 -12 0 -22 M104 38 q6 -12 0 -22" stroke="#d4a373" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8" />
        </g>
      ) : null}

      {variant === "skewers" ? (
        <g>
          {[64, 100, 136].map((x) => (
            <g key={x}>
              <rect x={x - 2.5} y="26" width="5" height="86" rx="2.5" fill="#8a5a33" />
              {[40, 56, 72, 88].map((y, i) => (
                <rect key={y} x={x - 11} y={y} width="22" height="13" rx="6" fill={i % 2 ? "#9a3412" : "#7c2d12"} stroke="#431407" strokeWidth="1" />
              ))}
            </g>
          ))}
          <circle cx="76" cy="46" r="2" fill="#dc2626" />
          <circle cx="104" cy="78" r="2" fill="#dc2626" />
          <circle cx="140" cy="60" r="2" fill="#dc2626" />
          <circle cx="52" cy="96" r="7" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
        </g>
      ) : null}

      {variant === "swallow" ? (
        <g>
          <ellipse cx="70" cy="88" rx="40" ry="18" fill="#fffdf8" stroke="#e2b98f" strokeWidth="2" />
          <circle cx="62" cy="74" r="17" fill="#faf7f0" stroke="#e7dcc8" strokeWidth="2" />
          <circle cx="86" cy="78" r="12" fill="#faf7f0" stroke="#e7dcc8" strokeWidth="2" />
          <path d="M118 74 a30 26 0 0 0 60 0 z" fill="#fffdf8" stroke="#e2b98f" strokeWidth="2" />
          <ellipse cx="148" cy="72" rx="26" ry="10" fill="#3f6212" />
          <circle cx="140" cy="68" r="2.4" fill="#84cc16" />
          <circle cx="156" cy="70" r="2.4" fill="#a3e635" />
          <path d="M36 52 q8 -10 18 -4" stroke="#65a30d" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      ) : null}

      {variant === "drink" ? (
        <g>
          <path d="M78 30 h44 l-6 84 h-32 z" fill="#ffffff" opacity="0.75" stroke="#e5c9b3" strokeWidth="2" />
          <path d="M82 52 h36 l-4.5 58 h-27 z" fill="#9f1239" />
          <rect x="92" y="60" width="12" height="12" rx="3" fill="#ffffff" opacity="0.65" />
          <rect x="104" y="80" width="10" height="10" rx="3" fill="#ffffff" opacity="0.5" />
          <rect x="100" y="14" width="5" height="52" rx="2.5" fill="#16a34a" transform="rotate(12 102 40)" />
          <circle cx="128" cy="46" r="9" fill="#facc15" stroke="#eab308" strokeWidth="2" />
          <circle cx="128" cy="46" r="3" fill="#fef9c3" />
          <path d="M60 96 q-8 10 2 16" stroke="#fb7185" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      ) : null}

      {variant === "snacks" ? (
        <g>
          {[
            [70, 84, 15], [95, 76, 17], [122, 84, 15], [82, 60, 12], [112, 58, 12], [100, 96, 13],
          ].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={`url(#${g}-food)`} stroke="#9a3412" strokeWidth="1.5" />
          ))}
          <circle cx="90" cy="70" r="3" fill="#fff7ed" opacity="0.7" />
          <circle cx="118" cy="82" r="3" fill="#fff7ed" opacity="0.7" />
          <ellipse cx="152" cy="98" rx="18" ry="8" fill="#65a30d" opacity="0.75" />
        </g>
      ) : null}

      {variant === "grill" ? (
        <g>
          <path d="M40 78 q40 -34 96 -20 q30 8 26 20 q-6 18 -50 22 q-52 4 -72 -22 z" fill="#94a3b8" />
          <path d="M162 78 l24 -14 v28 z" fill="#64748b" />
          <path d="M58 70 q30 -16 74 -8" stroke="#334155" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M56 84 q34 -10 80 -2" stroke="#334155" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="52" cy="52" r="10" fill="#facc15" stroke="#eab308" strokeWidth="2" />
          <path d="M120 100 q10 12 26 6" stroke="#dc2626" strokeWidth="5" fill="none" strokeLinecap="round" />
          <circle cx="34" cy="98" r="8" fill="#dc2626" opacity="0.85" />
        </g>
      ) : null}
    </svg>
  );
}

export function Heart({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="chp-heart" aria-hidden="true">
      <path
        d="M12 21s-7.5-4.9-10-9.6C.6 8.6 2.3 5 5.7 5c2 0 3.4 1.1 4.3 2.6h4C15 6.1 16.3 5 18.3 5c3.4 0 5.1 3.6 3.7 6.4C19.5 16.1 12 21 12 21z"
        transform="translate(1 0) scale(0.92)"
        fill={filled ? "#ff5a00" : "none"}
        stroke={filled ? "#ff5a00" : "currentColor"}
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function EmptyArt({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 160 100" className="chp-empty__art" role="img" aria-label={label}>
      <g className="m-bob">
        <circle cx="80" cy="52" r="34" fill="#ffe3cc" />
        <circle cx="80" cy="52" r="24" fill="#fff7ef" stroke="#f0b27a" strokeWidth="2" strokeDasharray="5 5" />
        <path d="M70 52 a10 10 0 0 1 20 0" stroke="#e8955c" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <g className="m-eyes">
          <circle cx="73" cy="45" r="2" fill="#e8955c" />
          <circle cx="87" cy="45" r="2" fill="#e8955c" />
        </g>
        <path d="M52 84 q28 10 56 0" stroke="#f0b27a" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}