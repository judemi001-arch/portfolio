import type { Metadata } from "next";
import { AdminRoute } from "@/components/admin/admin-route";

export const metadata: Metadata = {
  title: "Traffic — Owner console",
  robots: { index: false, follow: false },
};

export default async function AdminTrafficPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; removed?: string }>;
}) {
  return <AdminRoute section="traffic" searchParams={searchParams} />;
}
