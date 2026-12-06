import type { Metadata } from "next";
import { AdminRoute } from "@/components/admin/admin-route";

export const metadata: Metadata = {
  title: "Offering — Owner console",
  robots: { index: false, follow: false },
};

export default async function AdminOfferingPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  return <AdminRoute section="offering" searchParams={searchParams} />;
}
