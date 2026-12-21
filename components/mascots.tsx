/**
 * The studio mascot — one little character, drawn once, posed everywhere.
 *
 * Everything here is plain SVG so the CSS in globals.css can animate it
 * (`.m-bob` breathing, `.m-eyes` blinking, `.m-arm` waving, `.m-prop`
 * tilting). Decorative only: every instance is aria-hidden and carries
 * no interactive parts. Colours are passed in so the character can sit
 * on milk (charcoal line) or on the charcoal slabs (milk line) while
 * keeping the same clay scarf as the brand thread.
 */

type Pose = "wave" | "glass" | "pencil" | "sign" | "map" | "laptop";

type PersonProps = {
  pose: Pose;
  /** Line / feature colour — matches the surface it sits on. */
  line: string;
  /** Sweater fill. */
  cloth: string;
  /** Paper for signs and maps. */
  paper?: string;
  className?: string;
};

function Eyes({ line }: { line: string }) {
  return (
    <g className="m-eyes">
      <circle cx="60" cy="45" r="4.2" fill={line} />
      <circle cx="80" cy="45" r="4.2" fill={line} />
    </g>
  );
}

function Head({ line, accent, wink }: { line: string; accent: string; wink?: boolean }) {
  return (
    <>
      {/* hair */}
      <path
        d="M44 38 q2 -22 26 -22 q24 0 26 22 q-9 -9 -26 -9 q-17 0 -26 9 z"
        fill={line}
      />
      <circle cx="70" cy="47" r="26" fill="none" stroke={line} strokeWidth="3.4" />
      {wink ? (
        <g className="m-wink">
          <path
            d="M56 45 q4 4 8 0"
            stroke={line}
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="80" cy="45" r="4.2" fill={line} />
        </g>
      ) : (
        <Eyes line={line} />
      )}
      <ellipse cx="50" cy="55" rx="5" ry="3" fill={accent} opacity="0.5" />
      <ellipse cx="90" cy="55" rx="5" ry="3" fill={accent} opacity="0.5" />
      <path
        d="M63 59 q7 6.5 14 0"
        stroke={line}
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
    </>
  );
}

function Person({
  pose,
  line,
  cloth,
  paper = "#ebe5d6",
  className,
}: PersonProps) {
  const accent = "#c96f4a";
  const waving = pose === "wave";

  return (
    <svg
      viewBox="0 0 150 176"
      className={`mascot${className ? ` ${className}` : ""}`}
      aria-hidden="true"
      focusable="false"
    >
      <g className="m-bob">
        {/* legs + shoes */}
        <path
          d="M60 128 v22"
          stroke={line}
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M84 128 v22"
          stroke={line}
          strokeWidth="7"
          strokeLinecap="round"
        />
        <ellipse cx="56" cy="153" rx="10" ry="4.5" fill={line} />
        <ellipse cx="88" cy="153" rx="10" ry="4.5" fill={line} />

        {/* sweater */}
        <path
          d="M46 86 q0 -16 29 -16 q29 0 29 16 v26 q0 16 -29 16 q-29 0 -29 -16 z"
          fill={cloth}
          stroke={line}
          strokeWidth="3.2"
        />
        {/* scarf — the brand thread */}
        <path
          d="M50 74 q25 12 50 0 v9 q-25 12 -50 0 z"
          fill={accent}
        />
        <path
          d="M92 82 q9 12 5 26"
          stroke={accent}
          strokeWidth="9"
          strokeLinecap="round"
          fill="none"
        />

        {/* left arm — relaxed */}
        <path
          d="M47 92 q-13 12 -10 28"
          stroke={line}
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="37" cy="122" r="5.5" fill={cloth} stroke={line} strokeWidth="3" />

        {/* right arm — pose-driven */}
        {pose === "wave" || pose === "map" ? (
          <g className={waving ? "m-arm" : undefined}>
            <path
              d="M103 92 q16 -6 19 -26"
              stroke={line}
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            <circle
              cx="123"
              cy="62"
              r="6"
              fill={cloth}
              stroke={line}
              strokeWidth="3"
            />
          </g>
        ) : pose === "laptop" ? (
          <>
            <path
              d="M103 96 q14 6 16 16"
              stroke={line}
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="120" cy="114" r="5.5" fill={cloth} stroke={line} strokeWidth="3" />
          </>
        ) : (
          <>
            <path
              d="M103 94 q14 4 16 14"
              stroke={line}
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="120" cy="110" r="5.5" fill={cloth} stroke={line} strokeWidth="3" />
          </>
        )}

        <Head line={line} accent={accent} wink={pose === "laptop"} />

        {/* props */}
        {pose === "glass" ? (
          <g className="m-prop">
            <circle
              cx="122"
              cy="70"
              r="13"
              fill="none"
              stroke={line}
              strokeWidth="3.4"
            />
            <path
              d="M131 80 l10 11"
              stroke={line}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <circle cx="122" cy="70" r="10" fill={cloth} opacity="0.18" />
          </g>
        ) : null}

        {pose === "pencil" ? (
          <g>
            <g transform="rotate(-38 118 96)">
              <rect
                x="110"
                y="72"
                width="12"
                height="44"
                rx="3"
                fill={accent}
                stroke={line}
                strokeWidth="2.6"
              />
              <path
                d="M110 116 h12 l-6 12 z"
                fill={paper}
                stroke={line}
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <path d="M112 72 h8 v8 h-8 z" fill={line} />
            </g>
          </g>
        ) : null}

        {pose === "sign" ? (
          <g className="m-sway">
            <rect
              x="24"
              y="94"
              width="102"
              height="46"
              rx="7"
              fill={paper}
              stroke={line}
              strokeWidth="3.2"
            />
            <rect x="36" y="106" width="64" height="4.5" rx="2.2" fill={line} opacity="0.55" />
            <rect x="36" y="117" width="78" height="4.5" rx="2.2" fill={line} opacity="0.3" />
            <rect x="36" y="128" width="46" height="4.5" rx="2.2" fill={line} opacity="0.3" />
            {/* hands gripping the sign */}
            <circle cx="30" cy="96" r="6" fill={cloth} stroke={line} strokeWidth="3" />
            <circle cx="120" cy="96" r="6" fill={cloth} stroke={line} strokeWidth="3" />
          </g>
        ) : null}

        {pose === "map" ? (
          <g className="m-sway">
            <path
              d="M18 96 l34 -8 34 8 34 -8 v44 l-34 8 -34 -8 -34 8 z"
              fill={paper}
              stroke={line}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path d="M52 88 v52" stroke={line} strokeWidth="2.4" opacity="0.5" />
            <path d="M86 96 v52" stroke={line} strokeWidth="2.4" opacity="0.5" />
            <path
              d="M30 124 q22 -18 44 -6 q18 9 32 -6"
              stroke={accent}
              strokeWidth="3"
              strokeDasharray="6 6"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M99 104 l8 8 m0 -8 l-8 8"
              stroke={accent}
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </g>
        ) : null}

        {pose === "laptop" ? (
          <g className="m-sway">
            <rect
              x="34"
              y="104"
              width="84"
              height="44"
              rx="6"
              fill={cloth}
              stroke={line}
              strokeWidth="3.2"
            />
            <rect x="42" y="112" width="68" height="28" rx="3" fill={accent} opacity="0.25" />
            <path
              d="M50 122 h30 M50 130 h44 M50 138 h22"
              stroke={line}
              strokeWidth="2.6"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path
              d="M28 152 h96"
              stroke={line}
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>
        ) : null}
      </g>
    </svg>
  );
}

/* ---------- Placement-ready instances ---------- */

export function ContactMascot() {
  return (
    <Person
      pose="wave"
      line="#f5f2ea"
      cloth="#f5f2ea"
      paper="#ebe5d6"
      className="mascot--contact"
    />
  );
}

export function FaqMascot() {
  return <Person pose="glass" line="#292929" cloth="#292929" className="mascot--faq" />;
}

export function StudioMascot() {
  return (
    <Person pose="pencil" line="#292929" cloth="#292929" className="mascot--studio" />
  );
}

export function WordsMascot() {
  return <Person pose="sign" line="#292929" cloth="#292929" className="mascot--words" />;
}

export function LostMascot() {
  return <Person pose="map" line="#292929" cloth="#292929" className="mascot--lost" />;
}

export function FooterMascot() {
  return (
    <Person
      pose="wave"
      line="#f5f2ea"
      cloth="#f5f2ea"
      paper="#ebe5d6"
      className="mascot--footer"
    />
  );
}

export function PlaygroundMascot() {
  return (
    <Person
      pose="laptop"
      line="#f5f2ea"
      cloth="#f5f2ea"
      paper="#ebe5d6"
      className="mascot--playground"
    />
  );
}

/* ---------- Process glyphs (drawn on as the step lights up) ---------- */

export function ProcessGlyph({ kind }: { kind: number }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg
      viewBox="0 0 48 48"
      className="process-glyph"
      aria-hidden="true"
      focusable="false"
    >
      {kind === 0 ? (
        // a conversation
        <>
          <path d="M8 12 a5 5 0 0 1 5 -5 h16 a5 5 0 0 1 5 5 v10 a5 5 0 0 1 -5 5 h-10 l-7 6 v-6 h-4 a5 5 0 0 1 -5 -5 z" {...common} />
          <path d="M34 18 h1 a5 5 0 0 1 5 5 v9 a5 5 0 0 1 -5 5 h-3 v5 l-6 -5 h-6" {...common} opacity="0.55" />
          <path d="M14 15 h10 M14 20 h7" {...common} />
        </>
      ) : kind === 1 ? (
        // agree on the plan
        <>
          <rect x="10" y="7" width="24" height="32" rx="4" {...common} />
          <path d="M16 16 l3 3 l6 -7" {...common} />
          <path d="M16 26 h11" {...common} />
          <path d="M16 32 h8" {...common} />
          <path d="M31 30 l9 -9 l4 4 l-9 9 l-5 1 z" {...common} />
        </>
      ) : kind === 2 ? (
        // work on the design
        <>
          <rect x="7" y="9" width="34" height="24" rx="4" {...common} />
          <path d="M7 17 h34" {...common} />
          <circle cx="12" cy="13" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="17" cy="13" r="1.4" fill="currentColor" stroke="none" />
          <path d="M15 39 h18" {...common} />
          <path d="M24 33 v6" {...common} />
          <path d="M14 24 q5 -6 10 0 q5 6 10 0" {...common} opacity="0.55" />
        </>
      ) : (
        // build and hand over
        <>
          <path d="M24 6 c7 6 10 13 8 22 l-4 6 h-8 l-4 -6 c-2 -9 1 -16 8 -22 z" {...common} />
          <circle cx="24" cy="19" r="4" {...common} />
          <path d="M20 34 l-5 8 l7 -3 M28 34 l5 8 l-7 -3" {...common} />
          <path d="M14 14 q-5 3 -5 9 M34 14 q5 3 5 9" {...common} opacity="0.55" />
        </>
      )}
    </svg>
  );
}
