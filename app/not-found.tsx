import type { Metadata } from "next";
import { NotFoundView } from "@/components/not-found-view";
import { privateMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return privateMetadata(
    "Page not found",
    "/404",
    "The address may have moved, or it never existed.",
  );
}

export default function NotFound() {
  return <NotFoundView />;
}
