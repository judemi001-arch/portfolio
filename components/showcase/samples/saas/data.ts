export type Task = {
  id: string;
  title: string;
  project: string;
  done: boolean;
  priority: "high" | "med" | "low";
  due: string;
  assignee: string;
};

export type Member = {
  name: string;
  role: string;
  email: string;
  color: string;
};

export type Note = {
  id: string;
  text: string;
  time: string;
  read: boolean;
};

export type Activity = {
  who: string;
  color: string;
  text: string;
  time: string;
};

export const METRICS = [
  { label: "Active projects", value: "18", delta: "+3 this month", spark: [4, 6, 5, 8, 7, 9, 12, 11, 14], up: true },
  { label: "Tasks completed", value: "142", delta: "+12% vs last week", spark: [10, 12, 9, 14, 13, 16, 15, 18, 21], up: true },
  { label: "Cycle time (days)", value: "3.2", delta: "-0.8 improvement", spark: [6, 5.5, 5.2, 4.8, 4.5, 4.1, 3.8, 3.5, 3.2], up: false },
  { label: "On-time rate", value: "94%", delta: "+2 pts", spark: [88, 89, 88, 90, 91, 90, 92, 93, 94], up: true },
];

export const THROUGHPUT = [
  { m: "Jan", created: 28, done: 22 },
  { m: "Feb", created: 34, done: 30 },
  { m: "Mar", created: 31, done: 33 },
  { m: "Apr", created: 40, done: 35 },
  { m: "May", created: 38, done: 41 },
  { m: "Jun", created: 46, done: 42 },
  { m: "Jul", created: 44, done: 47 },
  { m: "Aug", created: 52, done: 48 },
];

export const REVENUE = [12, 18, 16, 24, 30, 28, 36, 44, 42, 51, 58, 66];

export const WORK_BY_PROJECT = [
  { label: "Akara Foods", value: 34, color: "#6e6bff" },
  { label: "Lagos Metro", value: 24, color: "#22d3ee" },
  { label: "Internal", value: 18, color: "#f59e0b" },
  { label: "Client portal", value: 14, color: "#34d399" },
  { label: "Other", value: 10, color: "#8b93b8" },
];

export const VELOCITY = [
  { s: "S14", v: 18 },
  { s: "S15", v: 24 },
  { s: "S16", v: 21 },
  { s: "S17", v: 29 },
  { s: "S18", v: 33 },
  { s: "S19", v: 31 },
  { s: "S20", v: 38 },
];

export const TASKS: Task[] = [
  { id: "t1", title: "Ship Q4 pipeline automations", project: "Akara Foods", done: false, priority: "high", due: "Dec 12", assignee: "Ayo" },
  { id: "t2", title: "Review client portal permissions", project: "Lagos Metro", done: false, priority: "med", due: "Dec 13", assignee: "Ada" },
  { id: "t3", title: "Draft onboarding email sequence", project: "Internal", done: true, priority: "low", due: "Dec 10", assignee: "Tunde" },
  { id: "t4", title: "Migrate billing webhooks", project: "Akara Foods", done: false, priority: "high", due: "Dec 14", assignee: "Ayo" },
  { id: "t5", title: "Update brand tokens for portal", project: "Client portal", done: true, priority: "med", due: "Dec 9", assignee: "Ada" },
  { id: "t6", title: "Weekly metrics digest", project: "Internal", done: false, priority: "low", due: "Dec 15", assignee: "Kemi" },
  { id: "t7", title: "Fix SSO redirect loop", project: "Lagos Metro", done: false, priority: "high", due: "Dec 11", assignee: "Tunde" },
  { id: "t8", title: "Archive completed Q3 board", project: "Internal", done: true, priority: "low", due: "Dec 8", assignee: "Kemi" },
];

export const TEAM: Member[] = [
  { name: "Ayo Balogun", role: "Admin", email: "ayo@fluxboard.demo", color: "#6e6bff" },
  { name: "Ada Nwosu", role: "Member", email: "ada@fluxboard.demo", color: "#22d3ee" },
  { name: "Tunde Bakare", role: "Member", email: "tunde@fluxboard.demo", color: "#f59e0b" },
  { name: "Kemi Osha", role: "Guest", email: "kemi@fluxboard.demo", color: "#34d399" },
];

export const NOTIFICATIONS: Note[] = [
  { id: "n1", text: "Ayo moved “Ship Q4 pipeline automations” to In review", time: "4m ago", read: false },
  { id: "n2", text: "Automation “Follow-up nudge” ran 12 times today", time: "26m ago", read: false },
  { id: "n3", text: "Ada mentioned you in Lagos Metro", time: "1h ago", read: false },
  { id: "n4", text: "Weekly digest is ready to view", time: "3h ago", read: true },
  { id: "n5", text: "Storage usage at 68% of plan", time: "Yesterday", read: true },
];

export const ACTIVITY: Activity[] = [
  { who: "Ayo", color: "#6e6bff", text: "completed “Pricing page audit” in Akara Foods", time: "2m" },
  { who: "Ada", color: "#22d3ee", text: "commented on “Portal permissions”", time: "14m" },
  { who: "Tunde", color: "#f59e0b", text: "created task “Fix SSO redirect loop”", time: "38m" },
  { who: "Kemi", color: "#34d399", text: "joined workspace “Internal”", time: "1h" },
  { who: "Ayo", color: "#6e6bff", text: "published automation “Renewal reminder”", time: "2h" },
];

export const PLANS = [
  {
    name: "Starter",
    monthly: 0,
    yearly: 0,
    note: "Up to 3 seats",
    items: ["1 board", "Core automations", "Community support"],
  },
  {
    name: "Growth",
    monthly: 24,
    yearly: 19,
    note: "per user / month",
    items: ["Unlimited boards", "Automations + webhooks", "Client portals", "Priority support"],
    featured: true,
  },
  {
    name: "Scale",
    monthly: null,
    yearly: null,
    note: "Annual billing",
    items: ["SSO & audit logs", "Dedicated success manager", "Custom SLAs"],
  },
];