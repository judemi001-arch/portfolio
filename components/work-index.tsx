
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/settings";
import { projectMedia } from "@/lib/project-media";
import { ProjectMock } from "@/components/project-mocks";
import { ProjectVideo } from "@/components/project-video";

function WorkMedia({
  item,
  variant,
}: {
  item: Project;
  variant: "thumb" | "preview";
}) {
  const media = projectMedia(item);

  if (media.kind === "image") {
    return (
      <Image
        src={media.src}
        alt=""
        fill
        sizes={variant === "thumb" ? "64px" : "280px"}
      />
    );
  }

  if (media.kind === "video") {
    return <ProjectVideo src={media.src} project={item} />;
  }

  return <ProjectMock project={item} variant={variant} />;
}

export function WorkIndex({ items }: { items: Project[] }) {
  const [active, setActive] = useState<Project | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  function move(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;

    const el = previewRef.current;
    if (!el) return;

    el.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
  }

  return (
    <div onPointerMove={move} onPointerLeave={() => setActive(null)}>
      <div className="work__list">
        {items.map((item, i) => (
          <Link
            key={`${item.title}-${i}`}
            className="work-row"
            href={`/work/${item.slug}`}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setActive(item);
            }}
          >
            <span className="work-row__index">
              {String(i + 1).padStart(2, "0")}
            </span>

            <div className="work-row__main">
              <h3 className="work-row__title">{item.title}</h3>
              <p className="work-row__summary">{item.summary}</p>
            </div>

            <p className="work-row__discipline">{item.discipline}</p>

            <span className="work-row__thumb" aria-hidden="true">
              <WorkMedia item={item} variant="thumb" />
            </span>

            <span className="work-row__arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        ))}
      </div>

      <div
        className="work-preview"
        data-visible={active !== null}
        aria-hidden="true"
        ref={previewRef}
      >
        <div className="work-preview__frame">
          {active ? <WorkMedia item={active} variant="preview" /> : null}
        </div>

        <div className="work-preview__cap">
          <span>
            {active?.title ?? ""} — {active?.discipline ?? ""}
          </span>
          <span>Explore project</span>
        </div>
      </div>
    </div>
  );
}
