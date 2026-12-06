"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { copyText } from "@/lib/clipboard";
import { PlaygroundPreview } from "@/components/playground/preview";
import {
  ARRANGEMENTS,
  BUTTONS,
  CATEGORY_OPTIONS,
  DEFAULT_PREFS,
  DEVICES,
  HEROES,
  NAVS,
  PALETTES,
  TYPOGRAPHY,
  WEBSITE_STYLES,
  prefsHref,
  prefsSummary,
  type DesignPrefs,
  type Option,
} from "@/lib/playground";

const STORAGE_KEY = "khalifa-playground-prefs";
const PREFS_EVENT = "khalifa-prefs-change";

const STEPS = [
  { id: "foundation", number: "01", label: "Foundation", title: "What are we building?" },
  { id: "look", number: "02", label: "Look & feel", title: "How should it feel?" },
  { id: "structure", number: "03", label: "Structure", title: "How should it flow?" },
] as const;

type StepId = (typeof STEPS)[number]["id"];

function subscribePrefs(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(PREFS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(PREFS_EVENT, callback);
  };
}

function prefsSnapshot() {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function serverPrefsSnapshot() {
  return "";
}

function parsePrefs(raw: string): DesignPrefs {
  if (!raw) return DEFAULT_PREFS;
  try {
    const saved = JSON.parse(raw) as Partial<DesignPrefs>;
    const pick = <K extends keyof DesignPrefs>(
      key: K,
      options: Option<string>[]
    ) => {
      const value = saved[key];
      return typeof value === "string" && options.some((o) => o.value === value)
        ? (value as DesignPrefs[K])
        : DEFAULT_PREFS[key];
    };
    return {
      category: pick("category", CATEGORY_OPTIONS),
      style: pick("style", WEBSITE_STYLES),
      palette: pick("palette", PALETTES),
      typography: pick("typography", TYPOGRAPHY),
      hero: pick("hero", HEROES),
      nav: pick("nav", NAVS),
      buttons: pick("buttons", BUTTONS),
      arrangement: pick("arrangement", ARRANGEMENTS),
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

function savePrefs(prefs: DesignPrefs) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Storage can be disabled; the studio still works for this visit.
  }
  window.dispatchEvent(new Event(PREFS_EVENT));
}

function Group<T extends string>({
  title,
  options,
  value,
  onChange,
  swatches,
}: {
  title: string;
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
  swatches?: (string | undefined)[];
}) {
  return (
    <fieldset className="pg-group">
      <legend>{title}</legend>
      <div className="pg-group__options">
        {options.map((option, i) => (
          <button
            key={option.value}
            type="button"
            className="pg-option"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
          >
            {swatches && swatches[i] ? (
              <span className="pg-swatch" aria-hidden="true" style={{ background: swatches[i] }} />
            ) : null}
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function Playground() {
  const saved = useSyncExternalStore(subscribePrefs, prefsSnapshot, serverPrefsSnapshot);
  const prefs = useMemo(() => parsePrefs(saved), [saved]);
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [step, setStep] = useState<StepId>("foundation");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (copyTimer.current) clearTimeout(copyTimer.current);
  }, []);

  const set = <K extends keyof DesignPrefs>(key: K) => (value: DesignPrefs[K]) =>
    savePrefs({ ...prefs, [key]: value });

  const stageWidth = device === "tablet" ? 768 : device === "mobile" ? 390 : undefined;
  const stepIndex = STEPS.findIndex((s) => s.id === step);
  const activeStep = STEPS[stepIndex];

  const moveStep = (direction: -1 | 1) => {
    const next = STEPS[stepIndex + direction];
    if (next) setStep(next.id);
  };

  const onStepKey = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const keys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const nextIndex =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? STEPS.length - 1
          : (stepIndex + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1) + STEPS.length) % STEPS.length;
    setStep(STEPS[nextIndex].id);
    const tabs = e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("[role=tab]");
    tabs?.[nextIndex]?.focus();
  };

const copyChoices = async () => {
 const ok = await copyText(prefsSummary(prefs).join(String.fromCharCode(10)));
 setCopyStatus(ok ? "copied" : "failed");
 if (copyTimer.current) clearTimeout(copyTimer.current);
 copyTimer.current = setTimeout(() => setCopyStatus("idle"), 2600);
};
  return (
    <div className="pg">
      <div className="pg__stage-pane">
        <div className="pg__stage-bar">
          <div className="pg__devices" role="group" aria-label="Preview size">
            {DEVICES.map((d) => (
              <button
                key={d.value}
                type="button"
                aria-pressed={device === d.value}
                onClick={() => setDevice(d.value)}
              >
                {d.label}
              </button>
            ))}
          </div>
          <div className="pg__stage-tools">
            <a className="pg__edit" href="#pg-controls">Edit design ↓</a>
            <button
              type="button"
              className="pg__reset"
              onClick={() => {
                savePrefs(DEFAULT_PREFS);
                setDevice("desktop");
                setStep("foundation");
              }}
            >
              Reset design
            </button>
          </div>
        </div>

        <div className="pg__stage" data-device={device}>
          <div className="pg__frame" style={stageWidth ? { width: stageWidth } : undefined}>
            <div className="pg__scroll">
              <PlaygroundPreview prefs={prefs} />
            </div>
          </div>
        </div>
      </div>

      <aside className="pg__panel" id="pg-controls" aria-label="Design controls">
        <div className="pg__panel-head">
          <p className="mono eyebrow">Design controls</p>
          <p className="pg__panel-note">
            Three short steps. Every choice updates the preview as you go.
          </p>
        </div>

        <div className="pg__steps" role="tablist" aria-label="Design control steps">
          {STEPS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              id={`pg-tab-${s.id}`}
              aria-selected={step === s.id}
              aria-controls={`pg-panel-${s.id}`}
              tabIndex={step === s.id ? 0 : -1}
              className="pg__step"
              onClick={() => setStep(s.id)}
              onKeyDown={onStepKey}
            >
              <span className="pg__step-num">{s.number}</span>
              <span>{s.label}</span>
              <span className="pg__step-check" aria-hidden="true">{i < stepIndex ? "✓" : ""}</span>
            </button>
          ))}
        </div>

        <div
          className="pg__panel-scroll"
          role="tabpanel"
          id={`pg-panel-${step}`}
          aria-labelledby={`pg-tab-${step}`}
          tabIndex={0}
        >
          <p className="pg__step-title">{activeStep.title}</p>
          {step === "foundation" ? (
            <>
              <Group title="Website type" options={CATEGORY_OPTIONS} value={prefs.category} onChange={set("category")} />
              <Group title="Website style" options={WEBSITE_STYLES} value={prefs.style} onChange={set("style")} />
            </>
          ) : null}
          {step === "look" ? (
            <>
              <Group title="Colour palette" options={PALETTES} value={prefs.palette} onChange={set("palette")} swatches={PALETTES.map((p) => p.colors[4])} />
              <Group title="Typography" options={TYPOGRAPHY} value={prefs.typography} onChange={set("typography")} />
              <Group title="Buttons" options={BUTTONS} value={prefs.buttons} onChange={set("buttons")} />
            </>
          ) : null}
          {step === "structure" ? (
            <>
              <Group title="Hero layout" options={HEROES} value={prefs.hero} onChange={set("hero")} />
              <Group title="Navigation" options={NAVS} value={prefs.nav} onChange={set("nav")} />
              <Group title="Section arrangement" options={ARRANGEMENTS} value={prefs.arrangement} onChange={set("arrangement")} />
            </>
          ) : null}
        </div>

        <div className="pg__panel-foot">
          <div className="pg__step-nav">
            <button type="button" onClick={() => moveStep(-1)} disabled={stepIndex === 0}>
              ← Back
            </button>
            <span>{stepIndex + 1} of {STEPS.length}</span>
            <button type="button" onClick={() => moveStep(1)} disabled={stepIndex === STEPS.length - 1}>
              Next →
            </button>
          </div>
          <button type="button" className="pg__copy" onClick={copyChoices}>
            {copyStatus === "copied" ? "Copied your choices" : copyStatus === "failed" ? "Copy unavailable — try again" : "Copy my choices"}
          </button>
          <p className="pg__copy-note" role="status" aria-live="polite">
            {copyStatus === "copied" ? "Ready to paste anywhere." : "Saved on this device as you go."}
          </p>
          <Link className="btn btn--solid btn--lg pg__cta" href={prefsHref(prefs)}>
            <span>Let&apos;s build something like this</span>
            <span aria-hidden="true">↗</span>
          </Link>
          <p className="pg__cta-note">Your choices travel with you to the project form.</p>
        </div>
      </aside>
    </div>
  );
}
