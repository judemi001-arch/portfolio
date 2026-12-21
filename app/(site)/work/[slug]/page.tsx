import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { getSettings, refreshSettings } from "@/lib/settings";
import { projectMedia } from "@/lib/project-media";
import {
  keywords,
  privateMetadata,
  publicMetadata,
  workProjectGraph,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { ProjectMock } from "@/components/project-mocks";
import { ProjectVideo } from "@/components/project-video";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  await refreshSettings();
  const site = getSettings();
  const project = site.projects.find((item) => item.slug === slug);
  if (!project) return privateMetadata("Work", `/work/${slug}`);
  return publicMetadata({
    title: `${project.title} — Selected work`,
    description: project.summary || site.description,
    path: `/work/${slug}`,
    keywords: keywords(
      "selected work",
      project.title,
      ...(project.discipline ? [project.discipline] : []),
    ),
  });
}

async function ProjectView({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  await refreshSettings();
  const site = getSettings();
  const index = site.projects.findIndex((item) => item.slug === slug);

  if (index === -1) notFound();

  const project = site.projects[index];
  const next = site.projects[(index + 1) % site.projects.length];
  const paragraphs = project.body.split(/\n{2,}/).filter(Boolean);

  return (
    <article className="project-page">
    <JsonLd data={workProjectGraph(project)} />
      <header className="project-page__head container">
        <p className="mono eyebrow">
          <Link href="/#work">Selected work</Link> —{" "}
          {String(index + 1).padStart(2, "0")}
        </p>
        <h1 className="project-page__title">{project.title}</h1>
        {project.discipline ? (
          <p className="project-page__discipline mono">{project.discipline}</p>
        ) : null}
        <p className="project-page__summary">{project.summary}</p>
      </header>

      <div className="project-page__frame">
        {(() => {
          const media = projectMedia(project);
          if (media.kind === "image")
            return (
              <Image
                src={media.src}
                alt={`${project.title} — project image`}
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            );
          if (media.kind === "video")
            return <ProjectVideo src={media.src} project={project} />;
          return <ProjectMock project={project} variant="full" />;
        })()}
      </div>

      {paragraphs.length > 0 ? (
        <div className="container project-page__body">
          {paragraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      ) : null}

      <nav className="container project-page__next" aria-label="More work">
        <Link href={`/work/${next.slug}`}>
          <span className="mono">Next project</span>
          <strong>{next.title}</strong>
          <span aria-hidden="true">↗</span>
        </Link>
        <Link className="btn" href="/#work">
          <span>All selected work</span>
        </Link>
      </nav>
    </article>
  );
}

export default function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <section className="s-milk section project-page__wrap">
      <Suspense fallback={<p className="container small">Loading…</p>}>
        <ProjectView params={params} />
      </Suspense>
    </section>
  );
}
