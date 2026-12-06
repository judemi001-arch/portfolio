import Link from "next/link";
import type { ShowcaseCategory } from "@/lib/showcase";

export function ShowcaseCard({
  category,
  index,
}: {
  category: ShowcaseCategory;
  index: number;
}) {
  const [c1, c2, c3] = category.swatch;
  return (
    <Link
      className="showcase-card"
      href={`/showcase/${category.slug}`}
    >
      <div
        className="showcase-card__preview"
        style={{ "--c1": c1, "--c2": c2, "--c3": c3 } as React.CSSProperties}
        aria-hidden="true"
      >
        <span className="showcase-card__brand">{category.brand}</span>
      </div>
      <div className="showcase-card__body">
        <p className="mono showcase-card__label">
          {String(index + 1).padStart(2, "0")} — {category.label}
        </p>
        <h2>{category.title}</h2>
        <p>{category.description}</p>
        <span className="showcase-card__cta">
          Explore example <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}