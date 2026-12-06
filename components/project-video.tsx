import type { Project } from "@/lib/settings";

/**
 * Uploaded project films: never block page load — metadata preload,
 * muted, looped, inline.
 */
export function ProjectVideo({
  src,
  project,
}: {
  src: string;
  project: Project;
}) {
  return (
    <video
      className="project-video"
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={`${project.title} — film`}
    />
  );
}