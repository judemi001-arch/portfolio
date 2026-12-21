import type { Metadata } from "next";
import Link from "next/link";
import { getSettings, refreshSettings } from "@/lib/settings";
import { ThemeToggle } from "@/components/theme-toggle";
import { privateMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return privateMetadata(
    "Owner console",
    "/portdevfolio",
    "Private owner console for the studio site.",
  );
}

export default async function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  await refreshSettings();
  const site = getSettings();

  return (
    <div className="admin-shell s-milk">
      <header className="admin-bar">
        <div className="admin-bar__inner">
          <Link href="/" className="admin-bar__brand">
            {site.name}
          </Link>
          <span className="mono admin-bar__tag">Owner console</span>
          <div className="admin-bar__actions">
            <ThemeToggle />
            <Link href="/" className="admin-bar__link">
              View site <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </header>

      <main id="main">{children}</main>

      <footer className="admin-foot">
        <div className="container admin-foot__inner">
          <p className="mono">© {site.name}</p>
          <p className="mono">Private · not indexed</p>
        </div>
      </footer>
    </div>
  );
}
