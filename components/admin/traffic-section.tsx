"use client";

import { resetStats } from "@/app/portdevfolio/actions";

export type TrafficView = {
  views: number;
  today: number;
  week: number;
  month: number;
  lastVisit: string;
  days: { label: string; count: number }[];
  referrers: [string, number][];
  paths: [string, number][];
  firstVisit: string;
};

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function formatDate(iso: string) {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return `${String(date.getDate()).padStart(2, "0")} ${
    MONTHS[date.getMonth()]
  } ${date.getFullYear()}`;
}

export function TrafficSection({ traffic }: { traffic: TrafficView }) {
  const peak = Math.max(1, ...traffic.days.map((day) => day.count));

  return (
    <>
      <div className="admin__stats">
        <div className="admin__stat">
          <span className="admin__stat-label">All time</span>
          <strong>{traffic.views}</strong>
        </div>
        <div className="admin__stat">
          <span className="admin__stat-label">Today</span>
          <strong>{traffic.today}</strong>
        </div>
        <div className="admin__stat">
          <span className="admin__stat-label">Last 7 days</span>
          <strong>{traffic.week}</strong>
        </div>
        <div className="admin__stat">
          <span className="admin__stat-label">Last 30 days</span>
          <strong>{traffic.month}</strong>
        </div>
      </div>

      <div className="admin__card">
        <div className="admin__card-head">
          <h3>Last fourteen days</h3>
          <span className="mono">First since {formatDate(traffic.firstVisit)}</span>
        </div>
        <div className="admin__chart" role="img" aria-label="Visits per day">
          {traffic.days.map((day) => (
            <div className="admin__bar" key={day.label}>
              <span
                className="admin__bar-fill"
                style={{ height: `${Math.max(4, (day.count / peak) * 100)}%` }}
              />
              <span className="admin__bar-label mono">{day.label}</span>
              <span className="admin__bar-count mono">{day.count}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="admin__grid">
        <div className="admin__card">
          <div className="admin__card-head">
            <h3>Where they came from</h3>
            <span className="mono">Cookie-free</span>
          </div>
          <ul className="admin__list">
            {traffic.referrers.length > 0 ? (
              traffic.referrers.map(([name, count]) => (
                <li key={name}>
                  <span>{name}</span>
                  <span className="mono">{count}</span>
                </li>
              ))
            ) : (
              <li>
                <span>Nothing recorded yet</span>
              </li>
            )}
          </ul>
        </div>

        <div className="admin__card">
          <div className="admin__card-head">
            <h3>What they looked at</h3>
            <span className="mono">Pages</span>
          </div>
          <ul className="admin__list">
            {traffic.paths.length > 0 ? (
              traffic.paths.map(([name, count]) => (
                <li key={name}>
                  <span>{name}</span>
                  <span className="mono">{count}</span>
                </li>
              ))
            ) : (
              <li>
                <span>Nothing recorded yet</span>
              </li>
            )}
          </ul>
          <form action={resetStats} className="admin__reset">
            <button className="admin__link-btn" type="submit">
              Reset visit statistics
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
