import type { Metadata } from "next";
import { AdminRoute } from "@/components/admin/admin-route";

export const metadata: Metadata = {
  title: "Enquiries — Owner console",
  robots: { index: false, follow: false },
};

export default async function AdminEnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; removed?: string }>;
}) {
  return <AdminRoute section="enquiries" searchParams={searchParams} />;
}
