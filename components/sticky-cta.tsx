"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * A slim call-to-action bar for phones. It slides up once the opening
 * hero has scrolled away and tucks itself back when the contact section
 * (or the footer) comes into view, so it never competes with the form.
 */
export function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".hero, .showcase-hero");
    const end = document.querySelector<HTMLElement>("#contact, .site-footer");
    if (!hero) return;

    let raf = 0;
    const measure = () => {
      raf = 0;
      const heroGone = hero.getBoundingClientRect().bottom < 8;
      const endNear = end
        ? end.getBoundingClientRect().top < window.innerHeight - 60
        : false;
      setShow(heroGone && !endNear);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="sticky-cta" data-show={show} aria-hidden={!show} inert={!show}>
      <span className="sticky-cta__text">Have something in mind?</span>
      <Link className="sticky-cta__btn" href="/start">
        Start a project <span aria-hidden="true">↗</span>
      </Link>
    </div>
  );
}
