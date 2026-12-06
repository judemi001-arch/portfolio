import type { Metadata } from "next";
import { AdminRoute } from "@/components/admin/admin-route";

export const metadata: Metadata = {
  title: "Site copy — Owner console",
  robots: { index: false, follow: false },
};

export default async function AdminCopyPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  return <AdminRoute section="copy" searchParams={searchParams} />;
}
