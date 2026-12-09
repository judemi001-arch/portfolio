"use client";

import { useEffect, useRef, useState } from "react";
import {
  ACTIVITY, METRICS, NOTIFICATIONS, PLANS, REVENUE, TASKS, TEAM,
  THROUGHPUT, VELOCITY, WORK_BY_PROJECT, type Task,
} from "./data";
import { AreaChart, BarChart, Donut, Sparkline } from "./charts";

type Section = "overview" | "tasks" | "analytics" | "team" | "notifications" | "settings";

const NAV: { id: Section; label: string; icon: string }[] = [
  { id: "overview", label: "Overview", icon: "◧" },
  { id: "tasks", label: "Tasks", icon: "☑" },
  { id: "analytics", label: "Analytics", icon: "◔" },
  { id: "team", label: "Team", icon: "◫" },
  { id: "notifications", label: "Notifications", icon: "◍" },
  { id: "settings", label: "Settings", icon: "⚙" },
];

const PRIORITY_COLOR = { high: "#f87171", med: "#f59e0b", low: "#8b93b8" } as const;

function useDismiss(open: boolean, close: () => void, ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [open, close, ref]);
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    close.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const f = Array.from(
        panel.current.querySelectorAll<HTMLElement>("button, a[href], input, select, [tabindex]:not([tabindex='-1'])")
      ).filter((el) => !el.hasAttribute("disabled"));
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="fxd-modal-layer">
      <button type="button" className="fxd-scrim" aria-label="Close dialog" onClick={onClose} />
      <div ref={panel} className="fxd-modal" role="dialog" aria-modal="true" aria-labelledby="fxd-modal-title">
        <div className="fxd-modal__head">
          <h3 id="fxd-modal-title">{title}</h3>
          <button type="button" ref={close} onClick={onClose} aria-label="Close">×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

const ONBOARD_STEPS = [
  { title: "Your command centre", body: "Everything on one board — metrics, tasks and analytics update as your team works.", anchor: "overview" },
  { title: "Keep tasks moving", body: "Add tasks, filter by project and check things off. Priority and due dates travel with each card.", anchor: "tasks" },
  { title: "Make it yours", body: "Invite teammates, tune settings and upgrade whenever you're ready — this whole demo is fictional.", anchor: "settings" },
];

export function FluxboardApp({ onExit }: { onExit: () => void }) {
  const [section, setSection] = useState<Section>("overview");
  const [tasks, setTasks] = useState<Task[]>(TASKS);
  const [notes, setNotes] = useState(NOTIFICATIONS);
  const [profileOpen, setProfileOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [newTask, setNewTask] = useState("");
  const [onboardStep, setOnboardStep] = useState<number | null>(0);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [team, setTeam] = useState(TEAM);
  const [plan, setPlan] = useState("Starter");
  const [toast, setToast] = useState<string | null>(null);
  const [settings, setSettings] = useState({ name: "Ayo Balogun", email: "ayo@fluxboard.demo", digest: true, mentions: true, sounds: false, publicProfile: false });
  const [savedSettings, setSavedSettings] = useState(settings);
  const profileRef = useRef<HTMLDivElement>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  useDismiss(profileOpen, () => setProfileOpen(false), profileRef);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const advanceTour = () => {
    if (onboardStep === null) return;
    if (onboardStep === 2) {
      setOnboardStep(null);
      return;
    }
    const nextStep = onboardStep + 1;
    setOnboardStep(nextStep);
    setSection(NAV[nextStep].id);
  };

  const flash = (msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  };

  const unread = notes.filter((n) => !n.read).length;
  const projects = ["All", ...Array.from(new Set(tasks.map((t) => t.project)))];
  const shown = tasks.filter((t) => filter === "All" || t.project === filter);

  const go = (s: Section) => {
    setSection(s);
    setSidebarOpen(false);
  };

  const addTask = () => {
    const title = newTask.trim();
    if (!title) return;
    setTasks((ts) => [
      { id: `t${Date.now()}`, title, project: filter === "All" ? "Internal" : filter, done: false, priority: "med", due: "Dec 16", assignee: "You" },
      ...ts,
    ]);
    setNewTask("");
    flash("Task added to the board");
  };

  const toggleTask = (id: string) =>
    setTasks((ts) => ts.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const markAllRead = () => setNotes((ns) => ns.map((n) => ({ ...n, read: true })));

  const invite = () => {
    const email = inviteEmail.trim();
    if (!email.includes("@")) return;
    setTeam((m) => [...m, { name: email.split("@")[0], role: "Guest", email, color: "#f472b6" }]);
    setInviteEmail("");
    setInviteOpen(false);
    flash("Invitation sent (demo only)");
  };

  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <div className="fxd">
      <button type="button" className="fxd-exit" onClick={onExit}>← Back to site</button>

      <div className="fxd-shell">
        {sidebarOpen ? <button type="button" className="fxd-scrim fxd-scrim--side" aria-label="Close menu" onClick={() => setSidebarOpen(false)} /> : null}

        <aside className={`fxd-side${sidebarOpen ? " fxd-side--open" : ""}`} aria-label="Workspace">
          <div className="fxd-side__brand">
            <span aria-hidden="true">◧</span> Fluxboard
            <em>{plan} plan</em>
          </div>
          <nav aria-label="Dashboard sections">
            {NAV.map((n) => (
              <button
                key={n.id}
                type="button"
                aria-current={section === n.id ? "page" : undefined}
                className={`fxd-nav__item${section === n.id ? " is-on" : ""}`}
                onClick={() => go(n.id)}
              >
                <span aria-hidden="true">{n.icon}</span> {n.label}
                {n.id === "notifications" && unread > 0 ? <b className="fxd-pill">{unread}</b> : null}
              </button>
            ))}
          </nav>
          <button type="button" className="fxd-upgrade" onClick={() => setUpgradeOpen(true)}>
            Upgrade plan ↗
          </button>
          <p className="fxd-side__note">Fictional demo data — nothing here is live.</p>
        </aside>

        <div className="fxd-main">
          <header className="fxd-top">
            <button type="button" className="fxd-burger" aria-label="Open menu" aria-expanded={sidebarOpen} onClick={() => setSidebarOpen(true)}>☰</button>
            <h2>{NAV.find((n) => n.id === section)?.label}</h2>
            <div className="fxd-top__right">
              <button type="button" className="fxd-bell" aria-label={`${unread} unread notifications`} onClick={() => go("notifications")}>
                ◍{unread > 0 ? <b>{unread}</b> : null}
              </button>
              <div className="fxd-profile" ref={profileRef}>
                <button type="button" className="fxd-avatar" aria-haspopup="menu" aria-expanded={profileOpen} onClick={() => setProfileOpen((o) => !o)}>
                  {savedSettings.name.split(" ").map((p) => p[0]).join("")}
                </button>
                {profileOpen ? (
                  <div className="fxd-menu" role="menu">
                    <span className="fxd-menu__who">
                      <strong>{savedSettings.name}</strong>
                      {savedSettings.email}
                    </span>
                    <button type="button" role="menuitem" onClick={() => { setProfileOpen(false); go("settings"); }}>Account settings</button>
                    <button type="button" role="menuitem" onClick={() => { setProfileOpen(false); setUpgradeOpen(true); }}>Manage plan</button>
                    <button type="button" role="menuitem" onClick={() => { setProfileOpen(false); flash("Signed out — see you soon (demo)"); }}>Sign out</button>
                  </div>
                ) : null}
              </div>
            </div>
          </header>

          <div className="fxd-content">
            {section === "overview" ? (
              <>
                <div className="fxd-metrics">
                  {METRICS.map((m) => (
                    <article className="fxd-metric" key={m.label}>
                      <span>{m.label}</span>
                      <strong>{m.value}</strong>
                      <p className={m.up ? "fxd-up" : "fxd-down"}>{m.delta}</p>
                      <Sparkline values={m.spark} stroke={m.up ? "#34d399" : "#22d3ee"} />
                    </article>
                  ))}
                </div>
                <div className="fxd-two">
                  <section className="fxd-panel">
                    <h3>Throughput — created vs completed</h3>
                    <AreaChart series={THROUGHPUT} labels />
                  </section>
                  <section className="fxd-panel">
                    <h3>Activity</h3>
                    <ul className="fxd-feed">
                      {ACTIVITY.map((a, i) => (
                        <li key={i}>
                          <i style={{ background: a.color }}>{a.who[0]}</i>
                          <p><strong>{a.who}</strong> {a.text}</p>
                          <time>{a.time}</time>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
              </>
            ) : null}

            {section === "tasks" ? (
              <section className="fxd-panel">
                <div className="fxd-tasks__bar">
                  <div className="fxd-chips" role="group" aria-label="Filter by project">
                    {projects.map((p) => (
                      <button key={p} type="button" className={`fxd-chip${filter === p ? " is-on" : ""}`} aria-pressed={filter === p} onClick={() => setFilter(p)}>{p}</button>
                    ))}
                  </div>
                  <span className="fxd-tasks__count">{doneCount}/{tasks.length} done</span>
                </div>
                <form className="fxd-tasks__add" onSubmit={(e) => { e.preventDefault(); addTask(); }}>
                  <input value={newTask} onChange={(e) => setNewTask(e.target.value)} placeholder="Add a task…" aria-label="New task title" />
                  <button type="submit" className="fxd-btn">Add</button>
                </form>
                <ul className="fxd-tasks">
                  {shown.map((t) => (
                    <li key={t.id} className={t.done ? "is-done" : ""}>
                      <label>
                        <input type="checkbox" checked={t.done} onChange={() => toggleTask(t.id)} aria-label={`Mark ${t.title} ${t.done ? "incomplete" : "complete"}`} />
                        <span className="fxd-tasks__title">{t.title}</span>
                      </label>
                      <span className="fxd-tasks__tags">
                        <em style={{ color: PRIORITY_COLOR[t.priority] }}>● {t.priority}</em>
                        <em>{t.project}</em>
                        <em>due {t.due}</em>
                        <em className="fxd-tasks__who">{t.assignee}</em>
                      </span>
                    </li>
                  ))}
                  {!shown.length ? <li className="fxd-empty">No tasks in this project yet.</li> : null}
                </ul>
              </section>
            ) : null}

            {section === "analytics" ? (
              <>
                <div className="fxd-two">
                  <section className="fxd-panel">
                    <h3>MRR growth ($k)</h3>
                    <BarChart values={REVENUE} labels={["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"]} />
                  </section>
                  <section className="fxd-panel">
                    <h3>Work by project</h3>
                    <Donut slices={WORK_BY_PROJECT} />
                  </section>
                </div>
                <section className="fxd-panel">
                  <h3>Sprint velocity</h3>
                  <AreaChart series={VELOCITY.map((v) => ({ m: v.s, created: v.v, done: Math.round(v.v * 0.88) }))} labels />
                </section>
              </>
            ) : null}

            {section === "team" ? (
              <section className="fxd-panel">
                <div className="fxd-team__bar">
                  <h3>{team.length} members</h3>
                  <button type="button" className="fxd-btn" onClick={() => setInviteOpen(true)}>Invite member</button>
                </div>
                <ul className="fxd-team">
                  {team.map((m) => (
                    <li key={m.email}>
                      <i style={{ background: m.color }}>{m.name.split(" ").map((p) => p[0]).join("").slice(0, 2)}</i>
                      <div>
                        <strong>{m.name}</strong>
                        <span>{m.email}</span>
                      </div>
                      <em className="fxd-role">{m.role}</em>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {section === "notifications" ? (
              <section className="fxd-panel">
                <div className="fxd-team__bar">
                  <h3>{unread} unread</h3>
                  <button type="button" className="fxd-btn fxd-btn--ghost" onClick={markAllRead} disabled={!unread}>Mark all read</button>
                </div>
                <ul className="fxd-notes">
                  {notes.map((n) => (
                    <li key={n.id} className={n.read ? "" : "is-new"}>
                      <p>{n.text}</p>
                      <time>{n.time}</time>
                      {!n.read ? (
                        <button type="button" onClick={() => setNotes((ns) => ns.map((x) => (x.id === n.id ? { ...x, read: true } : x)))}>
                          Mark read
                        </button>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {section === "settings" ? (
              <form
                className="fxd-panel fxd-settings"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSavedSettings(settings);
                  flash("Profile saved");
                }}
              >
                <h3>Profile</h3>
                <label>
                  Display name
                  <input value={settings.name} onChange={(e) => setSettings((s) => ({ ...s, name: e.target.value }))} />
                </label>
                <label>
                  Email
                  <input type="email" value={settings.email} onChange={(e) => setSettings((s) => ({ ...s, email: e.target.value }))} />
                </label>
                <h3>Preferences</h3>
                {([
                  ["digest", "Weekly digest email"],
                  ["mentions", "Mention notifications"],
                  ["sounds", "Interface sounds"],
                  ["publicProfile", "Public profile"],
                ] as const).map(([key, label]) => (
                  <label className="fxd-switch" key={key}>
                    <input
                      type="checkbox"
                      checked={settings[key]}
                      onChange={(e) => setSettings((s) => ({ ...s, [key]: e.target.checked }))}
                    />
                    <i aria-hidden="true" />
                    {label}
                  </label>
                ))}
                <button type="submit" className="fxd-btn">Save changes</button>
              </form>
            ) : null}
          </div>
        </div>
      </div>

      {onboardStep !== null ? (
        <div className="fxd-onboard" role="dialog" aria-modal="true" aria-label="Welcome to Fluxboard demo">
          <div className="fxd-onboard__card">
            <span className="fxd-onboard__step">{onboardStep + 1} / 3</span>
            <h3>{ONBOARD_STEPS[onboardStep].title}</h3>
            <p>{ONBOARD_STEPS[onboardStep].body}</p>
            <div className="fxd-onboard__row">
              <button type="button" className="fxd-btn fxd-btn--ghost" onClick={() => setOnboardStep(null)}>Skip tour</button>
              <button
                type="button"
                className="fxd-btn"
                onClick={() => (onboardStep === 2 ? setOnboardStep(null) : advanceTour())}
              >
                {onboardStep === 2 ? "Start working" : "Next"}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {upgradeOpen ? (
        <Modal title="Choose your plan" onClose={() => setUpgradeOpen(false)}>
          <div className="fxd-plans">
            {PLANS.map((p) => (
              <button
                key={p.name}
                type="button"
                className={`fxd-plan${plan === p.name ? " is-on" : ""}`}
                aria-pressed={plan === p.name}
                onClick={() => setPlan(p.name)}
              >
                <strong>{p.name}</strong>
                <span>{p.monthly === null ? "Custom" : `$${p.monthly}/mo`}</span>
                <ul>{p.items.slice(0, 2).map((i) => <li key={i}>{i}</li>)}</ul>
              </button>
            ))}
          </div>
          <button
            type="button"
            className="fxd-btn fxd-btn--wide"
            onClick={() => {
              setUpgradeOpen(false);
              flash(`You're on the ${plan} plan now (demo)`);
            }}
          >
            Switch to {plan}
          </button>
        </Modal>
      ) : null}

      {inviteOpen ? (
        <Modal title="Invite a teammate" onClose={() => setInviteOpen(false)}>
          <form
            className="fxd-invite"
            onSubmit={(e) => {
              e.preventDefault();
              invite();
            }}
          >
            <label>
              Email address
              <input
                type="email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                placeholder="teammate@company.com"
                autoFocus
                required
              />
            </label>
            <button type="submit" className="fxd-btn fxd-btn--wide">Send invite</button>
            <p className="fxd-fine">Demo only — no email is actually sent.</p>
          </form>
        </Modal>
      ) : null}

      {toast ? <div className="fxd-toast" role="status">{toast}</div> : null}
    </div>
  );
}