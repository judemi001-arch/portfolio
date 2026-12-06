import type { Project } from "@/lib/settings";

export type ProjectMedia =
  | { kind: "image"; src: string }
  | { kind: "video"; src: string }
  | { kind: "mockup" };

/** Uploaded media wins unless the owner pinned the animated mockup. */
export function projectMedia(project: Project): ProjectMedia {
  if (!project.mockup && project.image) return { kind: "image", src: project.image };
  if (!project.mockup && project.video) return { kind: "video", src: project.video };
  return { kind: "mockup" };
}
