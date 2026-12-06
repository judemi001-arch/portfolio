"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/settings";

export type MockVariant = "thumb" | "preview" | "full";

export function StudioFallbackSlot({ slot }: { slot: number }) {
  return (
    <div className="pmk-stage pmk-stage--figure">
      <StudioFallback slot={slot} />
    </div>
  );
}

function KilnStorefront({ interactive }: { interactive: boolean }) {
  const [cart, setCart] = useState(2);
  const [bumped, setBumped] = useState(false);

  function add() {
    if (!interactive) return;
    setCart((n) => n + 1);
    setBumped(true);
    window.setTimeout(() => setBumped(false), 450);
  }

  return (
    <div className="pmk pmk--kiln">
      <div className="pmk__chrome">
        <span className="pmk__dot" />
        <span className="pmk__dot" />
        <span className="pmk__url">kiln.store</span>
        <span className={`pmk__cart${bumped ? " pmk__cart--bump" : ""}`}>
          Bag · {cart}
        </span>
      </div>
      <div className="pmk__kiln-head">
        <strong>KILN</strong>
        <span>Objects for slow mornings</span>
      </div>
      <div className="pmk__kiln-grid">
        {[0, 1, 2, 3].map((i) => (
          <button
            type="button"
            key={i}
            className="pmk__product"
            onClick={add}
            aria-label={`Add product ${i + 1} to the bag`}
          >
            <span className={`pmk__swatch pmk__swatch--${i + 1}`} />
            <span className="pmk__product-name">{["Ember mug", "Ash vase", "Clay carafe", "Slate tray"][i]}</span>
            <span className="pmk__product-price">{["₦42,000", "₦68,000", "₦95,000", "₦30,000"][i]}</span>
            <span className="pmk__add">Add</span>
          </button>
        ))}
      </div>
      <div className="pmk__kiln-foot">
        <span className="pmk__ticker">Free delivery over ₦150,000</span>
      </div>
    </div>
  );
}

function MorrowDashboard() {
  return (
    <div className="pmk pmk--morrow">
      <div className="pmk__chrome">
        <span className="pmk__dot" />
        <span className="pmk__dot" />
        <span className="pmk__url">morrow.app</span>
        <span className="pmk__live">
          <span className="pmk__pulse" /> Live
        </span>
      </div>
      <div className="pmk__morrow-body">
        <div className="pmk__morrow-side">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`pmk__navline${i === 1 ? " pmk__navline--on" : ""}`} />
          ))}
        </div>
        <div className="pmk__morrow-main">
          <div className="pmk__kpis">
            {["Revenue", "Signups", "Churn"].map((label, i) => (
              <span key={label} className="pmk__kpi">
                <em>{label}</em>
                <strong>{["₦8.4m", "1,204", "0.8%"][i]}</strong>
              </span>
            ))}
          </div>
          <div className="pmk__chart">
            {[38, 62, 45, 78, 56, 90, 70, 96].map((h, i) => (
              <span
                key={i}
                className="pmk__bar"
                style={{ "--h": `${h}%`, "--i": i } as React.CSSProperties}
              />
            ))}
          </div>
          <div className="pmk__rows">
            {[0, 1, 2].map((i) => (
              <span key={i} className={`pmk__row${i === 0 ? " pmk__row--fill" : ""}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AtlasBrand() {
  return (
    <div className="pmk pmk--atlas">
      <div className="pmk__chrome">
        <span className="pmk__dot" />
        <span className="pmk__dot" />
        <span className="pmk__url">atlas — brand system</span>
      </div>
      <div className="pmk__atlas-body">
        <strong className="pmk__atlas-mark">Aa</strong>
        <div className="pmk__atlas-swatches">
          {["#292929", "#f5f2ea", "#c8a24b", "#6e6bff", "#17603a"].map((c) => (
            <span key={c} className="pmk__atlas-chip" style={{ background: c }} />
          ))}
        </div>
        <div className="pmk__atlas-type">
          <span style={{ "--i": 0 } as React.CSSProperties}>Headline / 72</span>
          <span style={{ "--i": 1 } as React.CSSProperties}>Body / 17</span>
          <span style={{ "--i": 2 } as React.CSSProperties}>Caption / 13</span>
        </div>
      </div>
    </div>
  );
}

function VesselEditorial() {
  return (
    <div className="pmk pmk--vessel">
      <div className="pmk__chrome">
        <span className="pmk__dot" />
        <span className="pmk__dot" />
        <span className="pmk__url">vessel.journal</span>
      </div>
      <div className="pmk__vessel-body">
        <span className="pmk__vessel-kicker">Issue 04 — Pacing</span>
        <span className="pmk__vessel-line pmk__vessel-line--1" />
        <span className="pmk__vessel-line pmk__vessel-line--2" />
        <span className="pmk__vessel-line pmk__vessel-line--3" />
        <div className="pmk__vessel-cols">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}

function StudioFallback({ slot }: { slot: number }) {
  return (
    <div className={`pmk pmk--studio pmk--studio-${slot + 1}`}>
      <div className="pmk__chrome">
        <span className="pmk__dot" />
        <span className="pmk__dot" />
        <span className="pmk__url">studio — {["craft", "tools", "space"][slot] ?? "work"}</span>
        <span className="pmk__live">
          <span className="pmk__pulse" /> Live
        </span>
      </div>
      <div className="pmk__studio-body">
        <div className="pmk__studio-canvas">
          <span className="pmk__studio-shape pmk__studio-shape--1" />
          <span className="pmk__studio-shape pmk__studio-shape--2" />
          <span className="pmk__studio-shape pmk__studio-shape--3" />
        </div>
        <div className="pmk__studio-lines">
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="pmk__kiln-foot">
        <span className="pmk__ticker">Designed and built in-house — every pixel considered</span>
      </div>
    </div>
  );
}

export function ProjectMock({
  project,
  variant,
}: {
  project: Project;
  variant: MockVariant;
}) {
  const interactive = variant !== "thumb";
  const stageRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (variant !== "full" || !stageRef.current) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
 // Fit inside the frame on both axes; scaling by width alone makes
 // the mock taller than the 16:9 frame and clips its top and bottom.
 setScale(Math.min(width / 400, height / 250));
    });
    ro.observe(stageRef.current);
    return () => ro.disconnect();
  }, [variant]);

  return (
    <div
      ref={stageRef}
      className={`pmk-stage pmk-stage--${variant}`}
      aria-hidden="true"
      style={{ "--pmk-scale": scale } as React.CSSProperties}
    >
      {project.slug === "kiln" ? (
        <KilnStorefront interactive={interactive} />
      ) : project.slug === "morrow" ? (
        <MorrowDashboard />
      ) : project.slug === "atlas" ? (
        <AtlasBrand />
      ) : project.slug === "vessel" ? (
        <VesselEditorial />
      ) : (
        <VesselEditorial />
      )}
    </div>
  );
}