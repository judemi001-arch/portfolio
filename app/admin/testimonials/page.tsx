import type { Metadata } from "next";
import { AdminRoute } from "@/components/admin/admin-route";

export const metadata: Metadata = {
  title: "Words — Owner console",
  robots: { index: false, follow: false },
};

export default async function AdminWordsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; removed?: string }>;
}) {
  return <AdminRoute section="words" searchParams={searchParams} />;
}
