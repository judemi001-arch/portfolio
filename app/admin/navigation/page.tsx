import type { Metadata } from "next";
import { AdminRoute } from "@/components/admin/admin-route";

export const metadata: Metadata = {
  title: "Navigation — Owner console",
  robots: { index: false, follow: false },
};

export default async function AdminNavigationPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  return <AdminRoute section="navigation" searchParams={searchParams} />;
}
