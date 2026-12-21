import Link from "next/link";
import { LostMascot } from "@/components/mascots";

/**
 * Shared 404 body. Rendered by the root not-found (routes outside the
 * marketing group) and the (site) not-found (keeps the site header/footer).
 */
export function NotFoundView() {
  return (
    <section className="s-ink notfound">
      <div className="container notfound__inner">
        <div className="notfound__mascot" aria-hidden="true">
          <LostMascot />
        </div>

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
