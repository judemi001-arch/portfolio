import type { Metadata } from "next";
import { AdminRoute } from "@/components/admin/admin-route";

export const metadata: Metadata = {
  title: "Health — Owner console",
  robots: { index: false, follow: false },
};

export default async function AdminHealthPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; removed?: string }>;
}) {
  return <AdminRoute section="health" searchParams={searchParams} />;
}
