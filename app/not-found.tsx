import type { Metadata } from "next";
import Link from "next/link";
import { privateMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
 return privateMetadata(
 "Page not found",
 "/404",
 "The address may have moved, or it never existed."
 );
}

export default function NotFound() {
  return (
    <section className="s-ink notfound">
      <div className="container notfound__inner">
        <p className="mono eyebrow">Error 404</p>
        <h1 className="notfound__title">
          This page has no <em>place</em> here.
        </h1>
        <p className="notfound__copy">
          The address may have moved, or it never existed. The studio is still
          one click away.
        </p>
        <Link className="btn" href="/">
          <span>Return home</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
