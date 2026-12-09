import type { Variant } from "./data";

const BG: Record<string, [string, string]> = {
  earbuds: ["#eef4f0", "#d8e8de"],
  headphones: ["#f3efe8", "#e4dcc9"],
  phone: ["#eef1f7", "#dbe1ef"],
  sneaker: ["#f5efe6", "#e9dcc4"],
  fabric: ["#f8ecdf", "#efd6b4"],
  handbag: ["#f4ece2", "#e5d3ba"],
  skincare: ["#faeee6", "#f2d8c4"],
  blender: ["#e9f3ef", "#d2e6dd"],
  lamp: ["#f4f0e4", "#e7ddbf"],
  scarf: ["#e8ecf6", "#ccd5ec"],
  espresso: ["#f1ebe2", "#dfd2bc"],
  power: ["#e9f2f4", "#d2e5ea"],
};

export function ProductArt({
  variant,
  id,
}: {
  variant: Variant;
  id: string;
}) {
  const [bgA, bgB] = BG[variant];
  const g = `mk-${id}`;
  return (
    <svg
      viewBox="0 0 200 150"
      className="mk-art"
      role="img"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${g}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={bgA} />
          <stop offset="1" stopColor={bgB} />
        </linearGradient>
        <linearGradient id={`${g}-pop`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff8a00" />
          <stop offset="1" stopColor="#e05a2e" />
        </linearGradient>
        <linearGradient id={`${g}-deep`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#17452f" />
          <stop offset="1" stopColor="#0e2a1c" />
        </linearGradient>
      </defs>
      <rect width="200" height="150" fill={`url(#${g}-bg)`} />
      <circle cx="176" cy="16" r="34" fill="#ffffff" opacity="0.35" />
      <circle cx="16" cy="140" r="26" fill="#ffffff" opacity="0.22" />

      {variant === "earbuds" ? (
        <g>
          <rect x="56" y="58" width="88" height="52" rx="16" fill={`url(#${g}-deep)`} />
          <rect x="56" y="58" width="88" height="12" rx="6" fill="#2ec27e" opacity="0.9" />
          <rect x="90" y="63" width="20" height="3" rx="1.5" fill="#eafff4" opacity="0.8" />
          <circle cx="82" cy="88" r="15" fill="#fbfdfc" />
          <circle cx="118" cy="88" r="15" fill="#fbfdfc" />
          <circle cx="82" cy="88" r="6" fill="#ff8a00" />
          <circle cx="118" cy="88" r="6" fill="#ff8a00" />
          <rect x="76" y="99" width="6" height="16" rx="3" fill="#fbfdfc" />
          <rect x="118" y="99" width="6" height="16" rx="3" fill="#fbfdfc" />
        </g>
      ) : null}

      {variant === "headphones" ? (
        <g>
          <path d="M55 96 v-14 a45 45 0 0 1 90 0 v14" fill="none" stroke={`url(#${g}-deep)`} strokeWidth="11" strokeLinecap="round" />
          <rect x="46" y="86" width="22" height="38" rx="10" fill={`url(#${g}-pop)`} />
          <rect x="132" y="86" width="22" height="38" rx="10" fill={`url(#${g}-pop)`} />
          <rect x="52" y="94" width="10" height="22" rx="5" fill="#fff" opacity="0.45" />
          <rect x="138" y="94" width="10" height="22" rx="5" fill="#fff" opacity="0.45" />
        </g>
      ) : null}

      {variant === "phone" ? (
        <g>
          <rect x="72" y="26" width="56" height="102" rx="12" fill={`url(#${g}-deep)`} />
          <rect x="76" y="31" width="48" height="92" rx="8" fill="#123c5e" />
          <rect x="76" y="31" width="48" height="92" rx="8" fill="#1b5a8a" />
          <path d="M76 95 l48 -26 v54 h-48 z" fill="#2ec27e" opacity="0.5" />
          <circle cx="100" cy="41" r="3" fill="#0b2036" />
          <circle cx="114" cy="41" r="4" fill="#f8fafc" opacity="0.9" />
          <circle cx="114" cy="52" r="4" fill="#f8fafc" opacity="0.7" />
          <circle cx="114" cy="63" r="4" fill="#ff8a00" opacity="0.9" />
        </g>
      ) : null}

      {variant === "sneaker" ? (
        <g>
          <path d="M36 102 q2 -20 16 -26 q10 8 22 10 q20 4 40 4 q34 0 48 8 q6 4 4 10 h-126 q-4 -2 -4 -6 z" fill={`url(#${g}-pop)`} />
          <path d="M36 108 h130 q4 0 4 4 v4 h-138 z" fill="#fbf6ec" />
          <path d="M52 76 q10 8 22 10 l-6 12 q-12 -4 -20 -12 z" fill="#0e2a1c" opacity="0.25" />
          <path d="M84 92 l10 -14 M100 94 l10 -12 M116 95 l10 -10" stroke="#fbf6ec" strokeWidth="3.4" strokeLinecap="round" />
          <circle cx="49" cy="102" r="3" fill="#0e2a1c" opacity="0.4" />
        </g>
      ) : null}

      {variant === "fabric" ? (
        <g>
          <path d="M46 44 h108 v72 h-108 z" fill={`url(#${g}-pop)`} transform="skewY(-3)" />
          <path d="M46 62 q27 14 54 0 t54 0 M46 84 q27 14 54 0 t54 0 M46 106 q27 14 54 0 t54 0" stroke="#ffdd66" strokeWidth="5" fill="none" transform="skewY(-3)" />
          <circle cx="70" cy="52" r="6" fill="#2ec27e" />
          <circle cx="100" cy="50" r="6" fill="#fff" opacity="0.9" />
          <circle cx="130" cy="52" r="6" fill="#2ec27e" />
          <circle cx="85" cy="72" r="5" fill="#0e2a1c" opacity="0.55" />
          <circle cx="115" cy="94" r="5" fill="#0e2a1c" opacity="0.55" />
          <path d="M154 40 q10 40 -4 80" stroke="#c2410c" strokeWidth="3" fill="none" opacity="0.5" />
        </g>
      ) : null}

      {variant === "handbag" ? (
        <g>
          <path d="M62 66 h76 l8 56 h-92 z" fill={`url(#${g}-pop)`} />
          <path d="M62 66 h76 l2 14 h-80 z" fill="#0e2a1c" opacity="0.18" />
          <path d="M78 66 q22 -34 44 0" fill="none" stroke="#8a5a33" strokeWidth="6" strokeLinecap="round" />
          <rect x="90" y="86" width="20" height="14" rx="3" fill="#e9b44c" />
          <path d="M70 96 q14 8 30 8 t32 -8" stroke="#ffdd66" strokeWidth="4" fill="none" opacity="0.8" />
          <circle cx="76" cy="108" r="4" fill="#fff" opacity="0.5" />
          <circle cx="124" cy="108" r="4" fill="#fff" opacity="0.5" />
        </g>
      ) : null}

      {variant === "skincare" ? (
        <g>
          <rect x="84" y="58" width="32" height="64" rx="10" fill="#f6c8a0" />
          <rect x="84" y="58" width="32" height="26" rx="10" fill="#e0642e" />
          <rect x="92" y="34" width="16" height="20" rx="4" fill={`url(#${g}-deep)`} />
          <rect x="89" y="94" width="22" height="18" rx="4" fill="#fff" opacity="0.85" />
          <path d="M95 100 h10 M95 105 h7" stroke="#8a2600" strokeWidth="2" strokeLinecap="round" />
          <circle cx="130" cy="110" r="10" fill="#2ec27e" opacity="0.8" />
          <path d="M130 103 q6 7 0 14 q-6 -7 0 -14" fill="#fff" opacity="0.7" />
          <circle cx="66" cy="112" r="6" fill="#e0642e" opacity="0.7" />
        </g>
      ) : null}

      {variant === "blender" ? (
        <g>
          <path d="M80 36 h40 l-6 60 h-28 z" fill="#e8f2ee" stroke="#9fc4b3" strokeWidth="2" />
          <path d="M84 62 h32 l-4 34 h-24 z" fill="#2ec27e" opacity="0.75" />
          <circle cx="96" cy="80" r="3" fill="#fff" opacity="0.8" />
          <circle cx="106" cy="88" r="2.4" fill="#fff" opacity="0.7" />
          <rect x="78" y="96" width="44" height="18" rx="6" fill={`url(#${g}-deep)`} />
          <circle cx="100" cy="105" r="5" fill="#ff8a00" />
          <rect x="72" y="114" width="56" height="6" rx="3" fill="#0e2a1c" opacity="0.3" />
        </g>
      ) : null}

      {variant === "lamp" ? (
        <g>
          <ellipse cx="100" cy="120" rx="40" ry="7" fill="#0e2a1c" opacity="0.15" />
          <path d="M74 62 a26 22 0 0 1 52 0 z" fill="#c99227" />
          <path d="M74 62 a26 22 0 0 1 52 0 z" fill="#fff" opacity="0.2" />
          <rect x="97" y="62" width="6" height="50" fill="#b07f1f" />
          <path d="M82 112 h36 l-5 8 h-26 z" fill="#8a5f14" />
          <circle cx="100" cy="72" r="5" fill="#ffe9a8" />
          <path d="M60 52 l-14 -8 M140 52 l14 -8 M100 34 v-14" stroke="#e9b44c" strokeWidth="3.4" strokeLinecap="round" opacity="0.75" />
        </g>
      ) : null}

      {variant === "scarf" ? (
        <g>
          <path d="M56 34 q44 22 88 0 l-8 88 q-36 16 -72 0 z" fill="#3b4e9e" />
          <path d="M60 58 q40 20 80 0 M58 84 q42 20 84 0" stroke="#dfe7ff" strokeWidth="5" fill="none" opacity="0.85" />
          <circle cx="80" cy="46" r="5" fill="#9db1ff" />
          <circle cx="100" cy="70" r="5" fill="#9db1ff" opacity="0.8" />
          <circle cx="120" cy="46" r="5" fill="#9db1ff" />
          <path d="M70 122 v10 M92 128 v10 M114 128 v10 M132 122 v10" stroke="#2b3a7a" strokeWidth="3" strokeLinecap="round" />
        </g>
      ) : null}

      {variant === "espresso" ? (
        <g>
          <rect x="72" y="46" width="56" height="46" rx="8" fill="#9a6a3a" />
          <rect x="72" y="46" width="56" height="14" rx="7" fill="#7c5229" />
          <rect x="96" y="92" width="8" height="18" fill="#7c5229" />
          <path d="M82 118 h36 l-4 8 h-28 z" fill="#5c3d1e" />
          <path d="M128 60 q16 4 0 22" fill="none" stroke="#7c5229" strokeWidth="6" strokeLinecap="round" />
          <path d="M92 34 q4 -8 0 -14 M104 34 q4 -8 0 -14" stroke="#a8825a" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="88" cy="70" r="3" fill="#ffdd66" />
          <circle cx="112" cy="70" r="3" fill="#ffdd66" />
        </g>
      ) : null}

      {variant === "power" ? (
        <g>
          <rect x="58" y="52" width="84" height="60" rx="10" fill={`url(#${g}-deep)`} />
          <rect x="66" y="62" width="30" height="40" rx="5" fill="#1e6b48" />
          <circle cx="81" cy="82" r="9" fill="#2ec27e" />
          <path d="M81 76 l-4 7 h8 l-4 7" stroke="#eafff4" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <rect x="104" y="62" width="30" height="9" rx="4" fill="#123322" />
          <rect x="104" y="62" width="22" height="9" rx="4" fill="#2ec27e" />
          <rect x="104" y="78" width="30" height="9" rx="4" fill="#123322" />
          <rect x="104" y="78" width="16" height="9" rx="4" fill="#e9b44c" />
          <rect x="104" y="94" width="30" height="8" rx="4" fill="#123322" />
          <rect x="52" y="112" width="96" height="6" rx="3" fill="#0e2a1c" opacity="0.2" />
        </g>
      ) : null}
    </svg>
  );
}