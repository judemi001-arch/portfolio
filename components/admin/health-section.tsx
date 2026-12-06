"use client";

import { runBackup, sweepUploads } from "@/app/portdevfolio/actions";
import type { HealthCheck } from "@/lib/health";
import type { Backup } from "@/lib/maintenance";

function size(bytes: number) {
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${bytes} B`;
}

export function HealthSection({
  health,
  uploads,
  backups,
  dataSize,
}: {
  health: HealthCheck[];
  uploads: { files: number; bytes: number };
  backups: Backup[];
  dataSize: number;
}) {
  const healthy = health.filter((check) => check.ok).length;

  return (
    <>
      <div className="admin__section-head">
        <div>
          <h2 className="admin__section-title">Checks</h2>
          <p className="admin__hint">
            Everything the site needs in order to run, and how it is doing.
          </p>
        </div>
        <span className="mono">
          {healthy} of {health.length} passing
        </span>
      </div>

      <ul className="admin__health admin__health--page">
        {health.map((check) => (
          <li key={check.label} data-ok={check.ok}>
            <span className="admin__dot" aria-hidden="true" />
            <span className="admin__health-label">{check.label}</span>
            <span className="admin__health-detail">{check.detail}</span>
          </li>
        ))}
      </ul>

      <div className="admin__grid">
        <div className="admin__card">
          <div className="admin__card-head">
            <h3>Storage</h3>
            <span className="mono">{size(uploads.bytes + dataSize)}</span>
          </div>
          <ul className="admin__list">
            <li>
              <span>Pictures and film</span>
              <span className="mono">
                {uploads.files} files · {size(uploads.bytes)}
              </span>
            </li>
            <li>
              <span>Site records</span>
              <span className="mono">{size(dataSize)}</span>
            </li>
            <li>
              <span>Backups kept</span>
              <span className="mono">{backups.length} of 5</span>
            </li>
          </ul>

          <form action={runBackup} className="admin__reset">
            <button className="btn" type="submit">
              <span>Back up everything now</span>
            </button>
          </form>
          <p className="admin__hint">
            Copies the records and every upload into a dated folder on this
            machine, replacing the oldest once there are five.
          </p>
        </div>

        <div className="admin__card">
          <div className="admin__card-head">
            <h3>Tidy up</h3>
            <span className="mono">Unused files</span>
          </div>
          <p className="admin__hint">
            Files that no page points at any more — replaced uploads whose
            removal was interrupted. Anything from the last hour is left alone.
          </p>
          <form action={sweepUploads} className="admin__reset">
            <button className="btn" type="submit">
              <span>Remove unused files</span>
            </button>
          </form>
        </div>
      </div>

      <div className="admin__section-head">
        <div>
          <h2 className="admin__section-title">Recent backups</h2>
          <p className="admin__hint">
            Oldest of the five is replaced. Keep one copy of this folder off the
            machine as well.
          </p>
        </div>
      </div>

      {backups.length === 0 ? (
        <p className="admin__empty">
          No backups yet. The first one takes a moment and covers every record
          and upload.
        </p>
      ) : (
        <ul className="admin__list admin__list--roomy">
          {backups.map((backup) => (
            <li key={backup.name}>
              <span className="mono">{backup.name.replace("T", " · ")}</span>
              <span className="mono">{size(backup.bytes)}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
