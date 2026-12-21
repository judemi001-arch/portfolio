"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Settings } from "@/lib/settings";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader({ site }: { site: Settings }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [tone, setTone] = useState<"dark" | "light">("dark");
  const [open, setOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();
  const home = pathname === "/";
  const link = (href: string) =>
    href.startsWith("#") && !home ? `/${href}` : href;

  // Track paint colours cheaply: the section list and each section's
  // background are cached, and the cache is dropped when the theme flips.
  useEffect(() => {
    let raf = 0;
    let cache: WeakMap<HTMLElement, string> | null = null;

    const dropCache = () => {
      cache = null;
    };
    const themeObserver = new MutationObserver(dropCache);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const measure = () => {
      raf = 0;
      const headerHeight =
        document.querySelector(".site-header")?.clientHeight ?? 78;
      let next: "dark" | "light" = "dark";
      for (const section of document.querySelectorAll<HTMLElement>(
        "section.s-milk, section.s-ink",
      )) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= headerHeight && rect.bottom > headerHeight) {
          if (!cache) cache = new WeakMap();
          let color = cache.get(section);
          if (!color) {
            color = getComputedStyle(section).backgroundColor;
            cache.set(section, color);
          }
          const rgb = color.match(/[\d.]+/g);
          if (rgb) {
            const [r, g, b] = rgb.map(Number);
            const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
            next = lum > 0.55 ? "light" : "dark";
          }
          break;
        }
      }
      setTone(next);
    };

    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < lastY - 6) setHidden(false);
      else if (y > lastY + 6 && y > 220) setHidden(true);
      lastY = y;
      // Coalesce layout reads into one frame.
      if (!raf) raf = requestAnimationFrame(measure);
    };

    // Reading progress — a thin line under the header. Kept in the same
    // scroll handler so it costs no extra listener.
    const progress = () => {
      const el = progressRef.current;
      if (!el) return;
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${ratio})`;
    };
    window.addEventListener("scroll", progress, { passive: true });
    progress();

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", progress);
      themeObserver.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      const inside = document.querySelector(".site-header")?.contains(target);
      if (!inside) setHidden(false);
      const menu = document.querySelector(".menu");
      if (menu && target === menu) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  useEffect(() => {
    document.body.dataset.menu = open ? "open" : "closed";
    if (!open) return;

    const menu = document.getElementById("mobile-menu");
    const restoreTo = menuBtnRef.current;

    // Move focus into the dialog, then keep Tab inside it until it closes.
    // The panel starts `visibility: hidden` and fades in, so focus can be
    // rejected on the first frame — retry once it is actually visible.
    const focusFirst = () => {
      const target = menu?.querySelector<HTMLElement>("a[href], button");
      target?.focus();
      return menu?.contains(document.activeElement) ?? false;
    };
    let focusRetry = 0;
    if (!focusFirst()) focusRetry = window.setTimeout(focusFirst, 220);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab" || !menu) return;
      const focusable = Array.from(
        menu.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const inside = menu.contains(active);
      if (e.shiftKey && (active === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(focusRetry);
      // Give focus back to the button that opened the menu.
      restoreTo?.focus();
    };
  }, [open]);

  return (
    <>
      <header
        className="site-header"
        data-scrolled={scrolled}
        data-hidden={hidden && !open}
        data-tone={tone}
      >
        <div className="container header__inner">
          <a
            href={home ? "#top" : "/"}
            className="wordmark"
            aria-label={`${site.name} — home`}
          >
            {site.name}
          </a>

          <nav className="header__nav" aria-label="Primary">
            {site.nav.map((item) => (
              <a key={item.href} href={link(item.href)}>
                {item.label}
              </a>
            ))}
            <Link href="/showcase">Showcase</Link>
            <Link href="/playground">Playground</Link>
            {/* Words is desktop-only here (≥1080px in CSS); below that the
                nav has no room, but the menu always lists it. */}
            <Link className="nav__words" href="/words">
              Words
            </Link>
          </nav>

          <div className="header__actions">
            <ThemeToggle showLabel />
            <a className="header__cta" href="/start">
              Start a project <span aria-hidden="true">↗</span>
            </a>
            <button
              ref={menuBtnRef}
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => {
                setHidden(false);
                setOpen((v) => !v);
              }}
            >
              <span className="menu-btn__lines" aria-hidden="true">
                <i />
                <i />
              </span>
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
        <span className="header__progress" ref={progressRef} aria-hidden="true" />
      </header>

      <div
        className="menu"
        id="mobile-menu"
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        inert={!open}
      >
        <nav className="menu__links" aria-label="Mobile">
          {site.nav.map((item, i) => (
            <a
              key={item.href}
              href={link(item.href)}
              style={{ "--i": i } as React.CSSProperties}
              onClick={() => setOpen(false)}
            >
              <span>{String(i + 1).padStart(2, "0")}</span>
              {item.label}
            </a>
          ))}
          <Link
            href="/showcase"
            style={{ "--i": site.nav.length } as React.CSSProperties}
            onClick={() => setOpen(false)}
          >
            <span>{String(site.nav.length + 1).padStart(2, "0")}</span>
            Showcase
          </Link>
          <Link
            href="/playground"
            style={{ "--i": site.nav.length + 1 } as React.CSSProperties}
            onClick={() => setOpen(false)}
          >
            <span>{String(site.nav.length + 2).padStart(2, "0")}</span>
            Playground
          </Link>
          <Link
            href="/words"
            style={{ "--i": site.nav.length + 2 } as React.CSSProperties}
            onClick={() => setOpen(false)}
          >
            <span>{String(site.nav.length + 3).padStart(2, "0")}</span>
            Add your words
          </Link>
          <a
            href="/start"
            style={{ "--i": site.nav.length + 3 } as React.CSSProperties}
            onClick={() => setOpen(false)}
          >
            <span>{String(site.nav.length + 4).padStart(2, "0")}</span>
            Start a project
          </a>
        </nav>
        <div className="menu__theme">
          <ThemeToggle textOnly />
        </div>
      </div>
    </>
  );
}
