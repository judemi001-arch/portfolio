import type { Metadata } from "next";
import { AdminRoute } from "@/components/admin/admin-route";

export const metadata: Metadata = {
  title: "Images — Owner console",
  robots: { index: false, follow: false },
};

export default async function AdminImagesPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  return <AdminRoute section="images" searchParams={searchParams} />;
}
