import type { ArtKind } from "./data";

function uid(prefix: string, s: string) {
  return `eg-${prefix}-${s.replace(/[^a-z0-9]/gi, "")}`;
}

type PlateProps = { item: string; kind: ArtKind; hue: [string, string] };

export function FoodArt({ item, kind, hue }: PlateProps) {
  const g = uid("art", item);
  return (
    <svg viewBox="0 0 220 150" className="eg-food" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`${g}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1d3327" />
          <stop offset="1" stopColor="#10201a" />
        </linearGradient>
        <radialGradient id={`${g}-food`} cx="0.35" cy="0.3" r="0.95">
          <stop offset="0" stopColor={hue[1]} />
          <stop offset="1" stopColor={hue[0]} />
        </radialGradient>
        <radialGradient id={`${g}-glow`} cx="0.5" cy="0.15" r="0.9">
          <stop offset="0" stopColor="#d9a441" stopOpacity="0.35" />
          <stop offset="1" stopColor="#d9a441" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="220" height="150" fill={`url(#${g}-bg)`} />
      <rect width="220" height="150" fill={`url(#${g}-glow)`} />
      <ellipse cx="110" cy="126" rx="86" ry="12" fill="#000" opacity="0.35" />

      {kind === "skewers" && (
        <g>
          {[70, 110, 150].map((x) => (
            <g key={x}>
              <rect x={x - 2} y="22" width="4" height="98" rx="2" fill="#8a5a33" />
              {[42, 58, 74, 90].map((y) => (
                <rect key={y} x={x - 12} y={y} width="24" height="13" rx="6"
                  fill={`url(#${g}-food)`} stroke="#00000055" strokeWidth="1" />
              ))}
              <circle cx={x + 6} cy={60 + (x % 3) * 8} r="1.6" fill="#f87171" />
            </g>
          ))}
          <path d="M40 122 q70 -18 140 0" stroke="#d9a441" strokeWidth="2" fill="none" opacity="0.5" />
        </g>
      )}

      {kind === "bowl" && (
        <g>
          <path d="M42 82 a68 40 0 0 0 136 0 z" fill="#f5efe0" stroke="#d9c9a3" strokeWidth="2" />
          <ellipse cx="110" cy="80" rx="56" ry="26" fill={`url(#${g}-food)`} />
          <circle cx="88" cy="72" r="4" fill="#22c55e" opacity="0.9" />
          <circle cx="118" cy="66" r="4" fill="#facc15" />
          <circle cx="134" cy="80" r="4" fill="#22c55e" opacity="0.9" />
          <circle cx="102" cy="86" r="3" fill="#fff8e1" />
          <path d="M92 36 q6 -12 0 -22 M114 40 q6 -12 0 -22" stroke="#d9a441" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.7" />
        </g>
      )}

      {kind === "soup" && (
        <g>
          <path d="M50 76 a60 34 0 0 0 120 0 z" fill="#f5efe0" stroke="#d9c9a3" strokeWidth="2" />
          <ellipse cx="110" cy="74" rx="50" ry="22" fill={`url(#${g}-food)`} />
          <circle cx="70" cy="94" r="16" fill="#f7f3e8" stroke="#e2d6b8" strokeWidth="2" />
          <circle cx="92" cy="100" r="13" fill="#f7f3e8" stroke="#e2d6b8" strokeWidth="2" />
          <path d="M150 40 q10 8 0 18 q-10 10 0 20" stroke="#d9a441" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7" />
        </g>
      )}

      {kind === "plated" && (
        <g>
          <ellipse cx="110" cy="86" rx="78" ry="38" fill="#f5efe0" stroke="#d9c9a3" strokeWidth="2" />
          <ellipse cx="110" cy="86" rx="58" ry="26" fill="#fbf7ec" />
          <path d="M66 82 q22 -18 58 -10 q26 6 40 14 q-24 14 -56 12 q-30 -2 -42 -16 z" fill={`url(#${g}-food)`} />
          <circle cx="86" cy="76" r="2.5" fill="#dc2626" />
          <circle cx="126" cy="84" r="2.5" fill="#22c55e" />
          <path d="M150 60 q14 -4 16 8 q2 12 -12 10 z" fill="#eab308" opacity="0.9" />
          <path d="M60 56 q4 -10 0 -18" stroke="#d9a441" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
        </g>
      )}

      {kind === "drink" && (
        <g>
          <path d="M86 26 h48 l-7 98 h-34 z" fill="#ffffff" opacity="0.16" stroke="#d9a44166" strokeWidth="1.5" />
          <path d="M90 50 h40 l-5 70 h-30 z" fill={`url(#${g}-food)`} />
          <rect x="98" y="58" width="12" height="12" rx="3" fill="#fff" opacity="0.5" />
          <rect x="112" y="82" width="10" height="10" rx="3" fill="#fff" opacity="0.35" />
          <rect x="118" y="12" width="4" height="56" rx="2" fill="#16a34a" transform="rotate(14 120 40)" />
          <circle cx="150" cy="42" r="10" fill="#eab308" stroke="#ca8a04" strokeWidth="2" />
          <circle cx="150" cy="42" r="3.5" fill="#fef9c3" />
        </g>
      )}

      {kind === "dessert" && (
        <g>
          {[
            [76, 92, 16], [104, 82, 18], [134, 92, 16], [90, 62, 13], [122, 60, 13], [110, 106, 14],
          ].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={`url(#${g}-food)`} stroke="#00000044" strokeWidth="1.5" />
          ))}
          <circle cx="96" cy="76" r="3" fill="#fff7ed" opacity="0.75" />
          <circle cx="126" cy="90" r="3" fill="#fff7ed" opacity="0.75" />
          <path d="M156 108 q14 6 22 -2" stroke="#d9a441" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

export function CourtyardArt() {
  return (
    <svg viewBox="0 0 480 300" className="eg-scene" role="img" aria-label="Illustration of the Eko Grill courtyard at dusk">
      <defs>
        <linearGradient id="eg-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d1b15" />
          <stop offset="0.6" stopColor="#1d3327" />
          <stop offset="1" stopColor="#3a2c14" />
        </linearGradient>
        <radialGradient id="eg-fire" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fbbf24" />
          <stop offset="0.5" stopColor="#f97316" />
          <stop offset="1" stopColor="#f9731600" />
        </radialGradient>
      </defs>
      <rect width="480" height="300" fill="url(#eg-sky)" />
      <circle cx="392" cy="52" r="22" fill="#f5efe0" opacity="0.85" />
      <circle cx="384" cy="46" r="20" fill="#0d1b15" opacity="0.35" />
      {[40, 120, 200, 280, 360].map((x) => (
        <path key={x} d={`M${x} 300 v-96 q22 -34 44 0 v96 z`} fill="#0a1410" stroke="#d9a44133" />
      ))}
      <path d="M0 96 q60 26 120 0 q60 26 120 0 q60 26 120 0 q60 26 120 0" stroke="#d9a441" strokeWidth="1.5" fill="none" opacity="0.55" />
      {[30, 90, 150, 210, 270, 330, 390, 450].map((x) => (
        <circle key={x} cx={x} cy={100 + (x % 60) * 0.25} r="3" fill="#fbbf24" opacity="0.9" />
      ))}
      <ellipse cx="240" cy="252" rx="70" ry="34" fill="url(#eg-fire)" opacity="0.7" />
      <rect x="196" y="236" width="88" height="10" rx="5" fill="#241a0c" />
      {[210, 230, 250, 270].map((x, i) => (
        <path key={x} d={`M${x} 236 q${i % 2 ? 5 : -5} -14 0 -24 q6 10 0 24z`} fill="#f59e0b" opacity={0.7 + (i % 3) * 0.1} />
      ))}
      <rect x="60" y="252" width="120" height="8" rx="4" fill="#2b2114" />
      <rect x="300" y="252" width="120" height="8" rx="4" fill="#2b2114" />
      <ellipse cx="120" cy="248" rx="34" ry="8" fill="#f5efe0" opacity="0.25" />
      <ellipse cx="360" cy="248" rx="34" ry="8" fill="#f5efe0" opacity="0.25" />
    </svg>
  );
}

export function GrillArt() {
  return (
    <svg viewBox="0 0 480 240" className="eg-scene" role="img" aria-label="Illustration of the open grill">
      <defs>
        <linearGradient id="eg-g-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#14251c" />
          <stop offset="1" stopColor="#241a0c" />
        </linearGradient>
        <radialGradient id="eg-g-fire" cx="0.5" cy="0.9" r="0.8">
          <stop offset="0" stopColor="#f97316" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f9731600" />
        </radialGradient>
      </defs>
      <rect width="480" height="240" fill="url(#eg-g-bg)" />
      <rect width="480" height="240" fill="url(#eg-g-fire)" />
      <rect x="70" y="120" width="340" height="26" rx="13" fill="#1a1208" stroke="#d9a44144" />
      {[92, 130, 168, 206, 244, 282, 320, 358].map((x) => (
        <rect key={x} x={x} y="126" width="20" height="4" rx="2" fill="#f59e0b" opacity="0.6" />
      ))}
      {[120, 190, 260, 330].map((x, i) => (
        <g key={x}>
          <rect x={x - 2} y="70" width="4" height="52" rx="2" fill="#8a5a33" />
          {[78, 94].map((y) => (
            <rect key={y} x={x - 12} y={y} width="24" height="12" rx="6" fill={i % 2 ? "#7c2d12" : "#9a3412"} stroke="#00000066" />
          ))}
        </g>
      ))}
      {[140, 220, 300, 380].map((x, i) => (
        <path key={x} d={`M${x} 118 q${i % 2 ? 8 : -8} -22 0 -40 q10 18 0 40z`} fill="#fbbf24" opacity={0.5 + (i % 2) * 0.3} />
      ))}
      <rect x="50" y="160" width="380" height="14" rx="7" fill="#2b2114" />
      <path d="M0 200 q120 -20 240 0 q120 20 240 0" stroke="#d9a44133" strokeWidth="2" fill="none" />
    </svg>
  );
}

export function MapArt() {
  return (
    <svg viewBox="0 0 420 240" className="eg-scene" role="img" aria-label="Stylised map of Lekki Phase 1 with Eko Grill marked">
      <rect width="420" height="240" fill="#0f2419" />
      <path d="M0 190 q90 -34 200 -12 q120 24 220 -30 v92 h-420 z" fill="#16386e" opacity="0.85" />
      <path d="M0 190 q90 -34 200 -12 q120 24 220 -30" stroke="#7fb4ff" strokeWidth="2" fill="none" opacity="0.6" />
      <path d="M40 40 h340 M60 96 h300 M96 20 v140 M210 12 v150 M330 26 v140" stroke="#d9a441" strokeWidth="2" opacity="0.35" fill="none" />
      <rect x="150" y="60" width="40" height="26" rx="4" fill="#1d3327" stroke="#d9a44155" />
      <rect x="250" y="100" width="46" height="24" rx="4" fill="#1d3327" stroke="#d9a44155" />
      <text x="52" y="34" fill="#efe3cd" fontSize="11" opacity="0.8" fontFamily="serif">Admiralty Way</text>
      <text x="300" y="150" fill="#efe3cd" fontSize="11" opacity="0.8" fontFamily="serif">Lekki lagoon</text>
      <g>
        <path d="M210 46 a16 16 0 0 0 -16 16 c0 12 16 26 16 26 s16 -14 16 -26 a16 16 0 0 0 -16 -16z" fill="#d9a441" />
        <circle cx="210" cy="62" r="6" fill="#14251c" />
      </g>
      <text x="230" y="46" fill="#d9a441" fontSize="12" fontWeight="bold" fontFamily="serif">Eko Grill</text>
    </svg>
  );
}