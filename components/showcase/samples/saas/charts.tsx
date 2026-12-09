"use client";

function pathFrom(values: number[], w: number, h: number, min: number, max: number) {
  const span = max - min || 1;
  const step = w / (values.length - 1);
  return values
    .map((v, i) => `${i === 0 ? "M" : "L"}${(i * step).toFixed(1)} ${(h - ((v - min) / span) * h).toFixed(1)}`)
    .join(" ");
}

export function Sparkline({ values, stroke }: { values: number[]; stroke: string }) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const d = pathFrom(values, 80, 26, min, max);
  return (
    <svg viewBox="0 0 80 26" className="fxd-spark" aria-hidden="true" preserveAspectRatio="none">
      <path d={`${d} L80 26 L0 26 Z`} fill={stroke} opacity="0.14" />
      <path d={d} fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function AreaChart({ series, labels }: { series: { m: string; created: number; done: number }[]; labels?: boolean }) {
  const w = 560;
  const h = 180;
  const max = Math.max(...series.flatMap((s) => [s.created, s.done])) * 1.1;
  const mk = (key: "created" | "done") => pathFrom(series.map((s) => s[key]), w, h, 0, max);
  return (
    <div className="fxd-chartwrap">
      <svg viewBox={`0 0 ${w} ${h + 24}`} className="fxd-chart" role="img" aria-label="Tasks created vs completed per month">
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1="0" x2={w} y1={h * f} y2={h * f} stroke="rgba(232,234,246,0.08)" strokeWidth="1" />
        ))}
        <path d={`${mk("created")} L${w} ${h} L0 ${h} Z`} fill="#6e6bff" opacity="0.18" />
        <path d={mk("created")} fill="none" stroke="#6e6bff" strokeWidth="2.5" strokeLinecap="round" />
        <path d={mk("done")} fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1 5" />
        {labels
          ? series.map((s, i) => (
              <text key={s.m} x={(i * w) / (series.length - 1)} y={h + 18} textAnchor="middle" className="fxd-chart__label">
                {s.m}
              </text>
            ))
          : null}
      </svg>
      <div className="fxd-legend">
        <span><i style={{ background: "#6e6bff" }} /> Created</span>
        <span><i style={{ background: "#22d3ee" }} /> Completed</span>
      </div>
    </div>
  );
}

export function BarChart({ values, labels }: { values: number[]; labels?: string[] }) {
  const w = 560;
  const h = 170;
  const max = Math.max(...values) * 1.12;
  const bw = w / values.length;
  return (
    <div className="fxd-chartwrap">
      <svg viewBox={`0 0 ${w} ${h + 22}`} className="fxd-chart" role="img" aria-label="Monthly recurring revenue">
        <defs>
          <linearGradient id="fxd-bar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6e6bff" />
            <stop offset="1" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        {values.map((v, i) => {
          const bh = (v / max) * h;
          return (
            <g key={i}>
              <rect x={i * bw + bw * 0.22} y={h - bh} width={bw * 0.56} height={bh} rx="5" fill="url(#fxd-bar)" opacity={0.55 + (i / values.length) * 0.45} />
              {labels ? (
                <text x={i * bw + bw / 2} y={h + 16} textAnchor="middle" className="fxd-chart__label">
                  {labels[i]}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function Donut({ slices }: { slices: { label: string; value: number; color: string }[] }) {
  const total = slices.reduce((a, s) => a + s.value, 0);
  const r = 52;
  const c = 2 * Math.PI * r;
  const arcs = slices.map((s, i) => ({
    slice: s,
    frac: s.value / total,
    offset: -slices.slice(0, i).reduce((a, p) => a + p.value, 0) / total,
  }));
  return (
    <div className="fxd-donut">
      <svg viewBox="0 0 140 140" role="img" aria-label="Work split by project" className="fxd-donut__svg">
        <circle cx="70" cy="70" r={r} fill="none" stroke="rgba(232,234,246,0.08)" strokeWidth="16" />
        {arcs.map(({ slice: s, frac, offset }) => (
          <circle
            key={s.label}
            cx="70" cy="70" r={r}
            fill="none"
            stroke={s.color}
            strokeWidth="16"
            strokeDasharray={`${frac * c} ${c}`}
            strokeDashoffset={offset * c}
            transform="rotate(-90 70 70)"
          />
        ))}
        <text x="70" y="66" textAnchor="middle" className="fxd-donut__num">{total}%</text>
        <text x="70" y="84" textAnchor="middle" className="fxd-chart__label">tracked</text>
      </svg>
      <ul>
        {slices.map((s) => (
          <li key={s.label}>
            <i style={{ background: s.color }} />
            <span>{s.label}</span>
            <strong>{s.value}%</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}