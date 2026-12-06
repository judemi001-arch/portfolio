"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Settings } from "@/lib/settings";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader({ site }: { site: Settings }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [tone, setTone] = useState<"dark" | "light">("dark");
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const home = pathname === "/";
  const link = (href: string) =>
    href.startsWith("#") && !home ? `/${href}` : href;

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < lastY - 6) setHidden(false);
      else if (y > lastY + 6 && y > 220) setHidden(true);
      lastY = y;
      const headerHeight =
        document.querySelector(".site-header")?.clientHeight ?? 78;
      let next: "dark" | "light" = "dark";
      document
        .querySelectorAll<HTMLElement>("section.s-milk, section.s-ink")
        .forEach((section) => {
          const rect = section.getBoundingClientRect();
          if (rect.top <= headerHeight && rect.bottom > headerHeight) {
            // Read the painted colour, not the class: in the light theme the
            // dark-keyed sections are milk too.
            const rgb = getComputedStyle(section).backgroundColor.match(
              /[\d.]+/g,
            );
            if (rgb) {
              const [r, g, b] = rgb.map(Number);
              const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
              next = lum > 0.55 ? "light" : "dark";
            }
          }
        });
      setTone(next);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      const inside = document
        .querySelector(".site-header")
        ?.contains(target);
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
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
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
          </nav>

          <div className="header__actions">
            <ThemeToggle showLabel />
            <a className="header__cta" href="/start">
              Start a project <span aria-hidden="true">↗</span>
            </a>
            <button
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
