export type ArtId =
  | "sneaker"
  | "formal"
  | "handbag"
  | "shoulder"
  | "dress"
  | "shirt"
  | "trousers"
  | "jacket"
  | "watch"
  | "sunglasses"
  | "scarf"
  | "belt";

type ArtProps = { id: ArtId; base: string; accent: string };

function Stage({ children, base }: { children: React.ReactNode; base: string }) {
  return (
    <>
      <rect width="200" height="150" fill="#f6f3ed" />
      <rect width="200" height="150" fill={base} opacity="0.06" />
      <ellipse cx="100" cy="128" rx="62" ry="9" fill="#1c1a17" opacity="0.09" />
      {children}
    </>
  );
}

function Sneaker({ base, accent }: ArtProps) {
  return (
    <g>
      <path d="M34 108 q-6 -20 6 -30 l26 -18 q8 -6 16 -1 l10 7 q22 14 48 20 q22 5 26 14 q3 8 -6 10 z" fill={base} />
      <path d="M30 108 h140 q6 0 6 6 q0 8 -10 8 H40 q-10 0 -10 -8 q0 -6 0 -6 z" fill="#fdfcf9" stroke="#d8d2c4" strokeWidth="1.5" />
      <path d="M66 60 l10 7 q22 14 48 20" stroke={accent} strokeWidth="2" fill="none" opacity="0.6" />
      <path d="M52 82 q10 -8 20 -12 M60 90 q12 -10 24 -14 M68 98 q14 -10 26 -14" stroke="#fdfcf9" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
      <circle cx="58" cy="70" r="4" fill={accent} />
      <path d="M148 84 q14 4 20 12" stroke="#1c1a17" strokeWidth="2" fill="none" opacity="0.25" />
    </g>
  );
}

function Formal({ base, accent }: ArtProps) {
  return (
    <g>
      <path d="M30 106 q-4 -16 8 -24 l30 -18 q10 -6 20 2 l16 12 q20 14 44 18 q18 3 20 10 q2 8 -8 8 z" fill={base} />
      <path d="M28 106 h144 q4 0 4 5 q0 6 -8 6 H36 q-8 0 -8 -6 q0 -5 0 -5 z" fill="#2a2620" />
      <path d="M60 70 q14 -12 26 -14 q6 -1 10 4 l12 14" stroke={accent} strokeWidth="2" fill="none" opacity="0.7" />
      <circle cx="70" cy="80" r="1.6" fill="#fdfcf9" />
      <circle cx="78" cy="86" r="1.6" fill="#fdfcf9" />
      <circle cx="86" cy="92" r="1.6" fill="#fdfcf9" />
      <path d="M110 100 q20 2 34 -2" stroke="#fdfcf9" strokeWidth="1.5" fill="none" opacity="0.35" />
      <ellipse cx="150" cy="92" rx="16" ry="10" fill="#fdfcf9" opacity="0.12" />
    </g>
  );
}

function Handbag({ base, accent }: ArtProps) {
  return (
    <g>
      <path d="M70 44 q0 -18 30 -18 q30 0 30 18" stroke={accent} strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M52 52 h96 l10 62 q1 8 -8 8 H50 q-9 0 -8 -8 z" fill={base} />
      <path d="M52 52 h96 l4 24 H48 z" fill={accent} opacity="0.85" />
      <rect x="92" y="70" width="16" height="12" rx="3" fill="#e6d9be" stroke="#b08d57" strokeWidth="1.5" />
      <path d="M56 96 h88" stroke="#1c1a17" strokeWidth="1" opacity="0.15" />
      <circle cx="100" cy="76" r="2.4" fill="#8a6c3c" />
    </g>
  );
}

function Shoulder({ base, accent }: ArtProps) {
  return (
    <g>
      <path d="M44 60 q56 -44 112 0" stroke={accent} strokeWidth="4" fill="none" />
      <path d="M52 66 q48 -20 96 0 q10 30 -8 46 q-40 16 -80 0 q-18 -16 -8 -46 z" fill={base} />
      <path d="M60 78 q40 -12 80 0" stroke="#fdfcf9" strokeWidth="2" fill="none" opacity="0.35" />
      <circle cx="100" cy="64" r="5" fill="#e6d9be" stroke={accent} strokeWidth="1.5" />
      <path d="M64 108 q36 12 72 0" stroke="#1c1a17" strokeWidth="1" fill="none" opacity="0.18" />
    </g>
  );
}

function Dress({ base, accent }: ArtProps) {
  return (
    <g>
      <path d="M84 26 l16 8 16 -8 6 10 -8 8 2 14 h-32 l2 -14 -8 -8 z" fill={accent} />
      <path d="M80 58 q20 10 40 0 l22 62 q2 8 -6 8 H64 q-8 0 -6 -8 z" fill={base} />
      <path d="M80 58 q20 10 40 0" stroke="#fdfcf9" strokeWidth="2" fill="none" opacity="0.4" />
      <path d="M92 70 q-4 30 -10 54 M108 70 q4 30 10 54 M100 68 v58" stroke="#1c1a17" strokeWidth="1.2" fill="none" opacity="0.14" />
      <circle cx="100" cy="34" r="2" fill="#fdfcf9" opacity="0.8" />
    </g>
  );
}

function Shirt({ base, accent }: ArtProps) {
  return (
    <g>
      <path d="M78 34 l22 10 22 -10 22 14 -8 20 -8 -4 v56 q0 6 -6 6 H78 q-6 0 -6 -6 V64 l-8 4 -8 -20 z" fill={base} />
      <path d="M92 36 l8 8 8 -8 -4 16 h-8 z" fill={accent} />
      <path d="M100 52 v62" stroke="#1c1a17" strokeWidth="1.4" opacity="0.3" />
      <circle cx="100" cy="62" r="1.8" fill={accent} />
      <circle cx="100" cy="78" r="1.8" fill={accent} />
      <circle cx="100" cy="94" r="1.8" fill={accent} />
      <path d="M78 34 l-8 12 M122 34 l8 12" stroke="#1c1a17" strokeWidth="1" opacity="0.2" />
    </g>
  );
}

function Trousers({ base, accent }: ArtProps) {
  return (
    <g>
      <rect x="72" y="26" width="56" height="12" rx="3" fill={accent} />
      <path d="M72 38 h56 l4 74 q0 6 -6 6 h-16 q-5 0 -6 -6 l-8 -52 -8 52 q-1 6 -6 6 H74 q-6 0 -6 -6 z" fill={base} />
      <path d="M100 50 v14 M84 44 l-2 10 M116 44 l2 10" stroke="#1c1a17" strokeWidth="1.4" opacity="0.25" fill="none" />
      <path d="M82 60 q-2 40 -4 76 M118 60 q2 40 4 76" stroke="#fdfcf9" strokeWidth="1.4" opacity="0.3" fill="none" />
      <rect x="96" y="29" width="8" height="6" rx="2" fill="#e6d9be" />
    </g>
  );
}

function Jacket({ base, accent }: ArtProps) {
  return (
    <g>
      <path d="M76 32 l24 8 24 -8 24 16 -10 22 -8 -6 v50 q0 6 -6 6 H76 q-6 0 -6 -6 V64 l-8 6 -10 -22 z" fill={base} />
      <path d="M88 34 l12 30 -6 44 M112 34 l-12 30 6 44" stroke="#1c1a17" strokeWidth="1.6" fill="none" opacity="0.3" />
      <path d="M76 32 l12 32 -14 6 M124 32 l-12 32 14 6" fill={accent} opacity="0.5" />
      <rect x="76" y="86" width="14" height="3" rx="1.5" fill={accent} />
      <rect x="110" y="86" width="14" height="3" rx="1.5" fill={accent} />
      <circle cx="100" cy="76" r="2" fill="#e6d9be" />
    </g>
  );
}

function Watch({ base, accent }: ArtProps) {
  return (
    <g>
      <rect x="88" y="16" width="24" height="42" rx="8" fill={accent} />
      <rect x="88" y="92" width="24" height="42" rx="8" fill={accent} />
      <circle cx="100" cy="75" r="30" fill={base} stroke="#b08d57" strokeWidth="4" />
      <circle cx="100" cy="75" r="24" fill="#fdfcf9" />
      <path d="M100 75 V58 M100 75 l12 8" stroke="#1c1a17" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="100" cy="75" r="2.4" fill={accent} />
      {[0, 90, 180, 270].map((a) => (
        <circle key={a} cx={100 + 20 * Math.cos((a * Math.PI) / 180)} cy={75 + 20 * Math.sin((a * Math.PI) / 180)} r="1.6" fill="#b08d57" />
      ))}
    </g>
  );
}

function Sunglasses({ base, accent }: ArtProps) {
  return (
    <g>
      <path d="M36 62 h128" stroke={accent} strokeWidth="4" strokeLinecap="round" />
      <path d="M44 64 q22 -10 44 0 q4 22 -14 28 q-24 6 -30 -12 q-2 -10 0 -16 z" fill={base} opacity="0.92" />
      <path d="M112 64 q22 -10 44 0 q2 6 0 16 q-6 18 -30 12 q-18 -6 -14 -28 z" fill={base} opacity="0.92" />
      <path d="M88 68 q12 -6 24 0" stroke={accent} strokeWidth="4" fill="none" />
      <path d="M52 70 q14 -6 26 -2" stroke="#fdfcf9" strokeWidth="2.4" opacity="0.5" fill="none" strokeLinecap="round" />
      <path d="M120 70 q14 -6 26 -2" stroke="#fdfcf9" strokeWidth="2.4" opacity="0.5" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Scarf({ base, accent }: ArtProps) {
  return (
    <g>
      <path d="M60 24 q40 16 80 0 l-8 34 q-32 12 -64 0 z" fill={base} />
      <path d="M68 58 l-14 58 q-2 8 6 8 h20 l10 -60 z" fill={accent} opacity="0.9" />
      <path d="M132 58 l14 58 q2 8 -6 8 h-20 l-10 -60 z" fill={base} />
      {[70, 82, 94].map((x) => (
        <line key={x} x1={x} y1="124" x2={x - 2} y2="134" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
      ))}
      <path d="M72 34 q28 10 56 0" stroke="#fdfcf9" strokeWidth="2" fill="none" opacity="0.4" />
      <circle cx="100" cy="46" r="3" fill="#e6d9be" />
    </g>
  );
}

function Belt({ base, accent }: ArtProps) {
  return (
    <g>
      <path d="M40 70 q60 -24 120 0 l-4 18 q-56 -20 -112 0 z" fill={base} />
      <rect x="86" y="58" width="28" height="26" rx="6" fill="none" stroke={accent} strokeWidth="4" />
      <path d="M100 62 v18" stroke={accent} strokeWidth="3" strokeLinecap="round" />
      <circle cx="126" cy="76" r="2" fill="#1c1a17" opacity="0.5" />
      <circle cx="138" cy="78" r="2" fill="#1c1a17" opacity="0.5" />
      <path d="M52 74 q40 -14 78 -4" stroke="#fdfcf9" strokeWidth="1.6" fill="none" opacity="0.35" />
      <path d="M160 70 l10 4 -6 10" fill={accent} opacity="0.8" />
    </g>
  );
}

const SHAPES: Record<ArtId, (p: ArtProps) => React.ReactNode> = {
  sneaker: Sneaker,
  formal: Formal,
  handbag: Handbag,
  shoulder: Shoulder,
  dress: Dress,
  shirt: Shirt,
  trousers: Trousers,
  jacket: Jacket,
  watch: Watch,
  sunglasses: Sunglasses,
  scarf: Scarf,
  belt: Belt,
};

export function ProductArt({ id, base, accent, className }: ArtProps & { className?: string }) {
  const Shape = SHAPES[id];
  return (
    <svg viewBox="0 0 200 150" className={className} role="img" aria-hidden="true">
      <Stage base={base}>
        <Shape id={id} base={base} accent={accent} />
      </Stage>
    </svg>
  );
}