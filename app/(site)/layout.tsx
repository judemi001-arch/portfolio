import { Suspense } from "react";
import { getSettings, refreshSettings } from "@/lib/settings";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Motion } from "@/components/motion";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { TrackVisit } from "@/components/track-visit";
import { MaintenancePage } from "@/components/maintenance-page";

export default async function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  await refreshSettings();
  const site = getSettings();

 if (site.maintenance) return <MaintenancePage site={site} />;

  return (
    <>
      <Suspense fallback={<header className="site-header" />}>
        <SiteHeader site={site} />
      </Suspense>
      <main id="main">{children}</main>
      <SiteFooter site={site} />
      <WhatsAppButton site={site} />
      <TrackVisit />
      <Suspense fallback={null}>
        <Motion />
      </Suspense>
    </>
  );
}
