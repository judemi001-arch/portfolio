import { Suspense } from "react";
import { connection } from "next/server";
import { AdminPanel, type AdminSection } from "@/components/admin/admin-panel";
import {getSettings, settingsUpdatedAt, refreshSettings } from "@/lib/settings";
import {
  analyticsUpdatedAt,
  getAnalytics,
  viewsLastDays,
  viewsToday,
} from "@/lib/analytics";
import { siteHealth, uploadsUsage } from "@/lib/health";
import { getEnquiries } from "@/lib/enquiries";
import { getTestimonials } from "@/lib/testimonials";
import { dataSize, listBackups } from "@/lib/maintenance";
import { isAuthed } from "@/app/portdevfolio/actions";

function dayLabel(iso: string) {
  const date = new Date(`${iso}T00:00:00`);
  return `${String(date.getDate()).padStart(2, "0")}/${String(
    date.getMonth() + 1,
  ).padStart(2, "0")}`;
}

async function Panel({
  section,
  searchParams,
}: {
  section: AdminSection;
  searchParams: Promise<{ saved?: string; removed?: string }>;
}) {
  await connection();
  const { saved, removed } = await searchParams;
  const authed = await isAuthed();
  await refreshSettings();
  const settings = getSettings();
  const analytics = await getAnalytics();

  const days = Array.from({ length: 14 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (13 - index));
    const key = date.toISOString().slice(0, 10);
    return { label: dayLabel(key), count: analytics.days[key] ?? 0 };
  });

  return (
    <AdminPanel
      section={section}
      settings={settings}
      authed={authed}
      saved={saved}
      removed={removed}
      enquiries={await getEnquiries()}
      words={await getTestimonials()}
      analytics={{
        views: analytics.views,
        today: viewsToday(analytics),
        week: viewsLastDays(analytics, 7),
        month: viewsLastDays(analytics, 30),
        lastVisit: analytics.lastVisit,
        firstVisit: analytics.firstVisit,
        days,
        referrers: Object.entries(analytics.referrers).slice(0, 8),
        paths: Object.entries(analytics.paths).slice(0, 8),
        updatedAt: (await analyticsUpdatedAt())?.toISOString() ?? null,
      }}
      health={await siteHealth(settings)}
      uploads={await uploadsUsage()}
      dataSize={await dataSize()}
      backups={await listBackups()}
      updatedAt={(await settingsUpdatedAt())?.toISOString() ?? null}
    />
  );
}

export function AdminRoute({
  section,
  searchParams,
}: {
  section: AdminSection;
  searchParams: Promise<{ saved?: string; removed?: string }>;
}) {
  return (
    <section className="admin">
      <div className="container admin__inner">
        <Suspense fallback={<p className="admin__lede">Loading console…</p>}>
          <Panel section={section} searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}
