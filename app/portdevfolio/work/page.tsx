import type { Metadata } from "next";
import { AdminRoute } from "@/components/admin/admin-route";

export const metadata: Metadata = {
  title: "Work — Owner console",
  robots: { index: false, follow: false },
};

export default async function AdminWorkPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  return <AdminRoute section="work" searchParams={searchParams} />;
}
