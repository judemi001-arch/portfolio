"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { PlaygroundPreview } from "@/components/playground/preview";
import { PlaygroundMascot } from "@/components/mascots";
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
  // Bumped on every change so the preview remounts and cross-fades
  // instead of snapping to the new look.
  const [pulse, setPulse] = useState(0);

  const set = <K extends keyof DesignPrefs>(key: K) => (value: DesignPrefs[K]) => {
    savePrefs({ ...prefs, [key]: value });
    setPulse((n) => n + 1);
  };

  const stageWidth = device === "tablet" ? 768 : device === "mobile" ? 390 : undefined;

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
              }}
            >
              Start over
            </button>
          </div>
        </div>

        <div className="pg__stage" data-device={device}>
          <div className="pg__frame" style={stageWidth ? { width: stageWidth } : undefined}>
            <div className="pg__scroll">
              <PlaygroundPreview key={pulse} prefs={prefs} />
            </div>
          </div>
        </div>
      </div>

      <aside className="pg__panel" id="pg-controls" aria-label="Design controls">
        <div className="pg__panel-head">
          <div className="pg__mascot" aria-hidden="true">
            <PlaygroundMascot />
          </div>

          <p className="mono eyebrow">Your design</p>
          <p className="pg__panel-note">
            Tap any option below and the preview changes straight away.
            Change whatever you like — there is no wrong answer.
          </p>
          <p className="pg__picks" aria-live="polite">
            {prefsSummary(prefs).join(" · ")}
          </p>
        </div>

        <div className="pg__panel-scroll">
          <section className="pg__section" aria-label="What the website is for">
            <h3 className="pg__section-title">
              <span aria-hidden="true">1</span> What is the website for?
            </h3>
            <Group
              title="Type of website"
              options={CATEGORY_OPTIONS}
              value={prefs.category}
              onChange={set("category")}
            />
          </section>

          <section className="pg__section" aria-label="How the website should look">
            <h3 className="pg__section-title">
              <span aria-hidden="true">2</span> How should it look?
            </h3>
            <Group
              title="Overall style"
              options={WEBSITE_STYLES}
              value={prefs.style}
              onChange={set("style")}
            />
            <Group
              title="Colours"
              options={PALETTES}
              value={prefs.palette}
              onChange={set("palette")}
              swatches={PALETTES.map((p) => p.colors[4])}
            />
            <Group
              title="Headings and text"
              options={TYPOGRAPHY}
              value={prefs.typography}
              onChange={set("typography")}
            />
            <Group
              title="Buttons"
              options={BUTTONS}
              value={prefs.buttons}
              onChange={set("buttons")}
            />
          </section>

          <section className="pg__section" aria-label="How the page should be laid out">
            <h3 className="pg__section-title">
              <span aria-hidden="true">3</span> How should the page be laid out?
            </h3>
            <Group
              title="Opening section (the top of the page)"
              options={HEROES}
              value={prefs.hero}
              onChange={set("hero")}
            />
            <Group
              title="Menu at the top"
              options={NAVS}
              value={prefs.nav}
              onChange={set("nav")}
            />
            <Group
              title="Order of the sections"
              options={ARRANGEMENTS}
              value={prefs.arrangement}
              onChange={set("arrangement")}
            />
          </section>
        </div>

        <div className="pg__panel-foot">
          <Link className="btn btn--solid btn--lg pg__cta" href={prefsHref(prefs)}>
            <span>Let&apos;s build something like this</span>
            <span aria-hidden="true">↗</span>
          </Link>
          <p className="pg__cta-note">Your choices come with you to the project form.</p>
        </div>
      </aside>
    </div>
  );
}
