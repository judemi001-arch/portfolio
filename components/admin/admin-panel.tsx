"use client";

import { useActionState, useRef, useState, useTransition } from "react";
import { useFormStatus } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import {
  clearImage,
  login,
  logout,
  resetStats,
  saveImage,
  saveSite,
  changePassword,
  saveVideo,
  setProjectMockup,
 setMaintenance,
  type FormState,
} from "@/app/portdevfolio/actions";
import type { HealthCheck } from "@/lib/health";
import type { Enquiry } from "@/lib/enquiries";
import type { Settings } from "@/lib/settings";
import type { Testimonial } from "@/lib/testimonials";
import type { Backup } from "@/lib/maintenance";
import { HeroImageSlot } from "@/components/admin/hero-image-slot";
import { EnquiriesSection } from "@/components/admin/enquiries-section";
import { WordsSection } from "@/components/admin/words-section";
import { HealthSection } from "@/components/admin/health-section";
import { TrafficSection, type TrafficView } from "@/components/admin/traffic-section";

const initial: FormState = {};

export type AdminSection =
  | "overview"
  | "enquiries"
  | "words"
  | "traffic"
  | "health"
  | "copy"
  | "offering"
  | "work"
  | "images"
  | "navigation";

type AnalyticsView = TrafficView & {
  updatedAt: string | null;
};

const TABS: { key: AdminSection; label: string; href: string }[] = [
  { key: "overview", label: "Overview", href: "/portdevfolio" },
  { key: "enquiries", label: "Enquiries", href: "/portdevfolio/enquiries" },
  { key: "words", label: "Words", href: "/portdevfolio/testimonials" },
  { key: "traffic", label: "Traffic", href: "/portdevfolio/traffic" },
  { key: "health", label: "Health", href: "/portdevfolio/health" },
  { key: "copy", label: "Copy", href: "/portdevfolio/copy" },
  { key: "offering", label: "Offering", href: "/portdevfolio/offering" },
  { key: "work", label: "Work", href: "/portdevfolio/work" },
  { key: "images", label: "Images", href: "/portdevfolio/images" },
  { key: "navigation", label: "Navigation", href: "/portdevfolio/navigation" },
];

const HEADS: Record<AdminSection, { title: string; lede: string }> = {
  overview: {
    title: "Studio control",
    lede: "Enquiries, traffic and the state of the site.",
  },
  enquiries: {
    title: "Enquiries",
    lede: "Every message sent through the site, newest first.",
  },
  words: {
    title: "Words",
    lede: "Read what people send before anything is published.",
  },
  traffic: {
    title: "Traffic",
    lede: "How many people came, and where they came from.",
  },
  health: {
    title: "Health",
    lede: "Checks, storage, backups and tidying up.",
  },
  copy: {
    title: "Site copy",
    lede: "Identity, contact details, social links and every word on the homepage.",
  },
  offering: {
    title: "Offering",
    lede: "Services, ways to work and the questions people ask.",
  },
  work: {
    title: "Work",
    lede: "The project list. Images for each project live in the Images area.",
  },
  images: {
    title: "Images",
    lede: "Upload, replace or remove pictures and the opening film.",
  },
  navigation: {
    title: "Navigation",
    lede: "The labels and links in the header, the phone menu and the footer.",
  },
};

function Submit({ label, pendingLabel }: { label: string; pendingLabel: string }) {
  const { pending } = useFormStatus();
  return (
    <button className="btn btn--solid" type="submit" disabled={pending}>
      <span>{pending ? pendingLabel : label}</span>
    </button>
  );
}

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

// Built by hand: locale formatting differs between the server and the browser
// and causes hydration mismatches.
function formatDate(iso: string) {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  const day = String(date.getDate()).padStart(2, "0");
  const month = MONTHS[date.getMonth()];
  const time = `${String(date.getHours()).padStart(2, "0")}:${String(
    date.getMinutes(),
  ).padStart(2, "0")}`;
  return `${day} ${month} ${date.getFullYear()}, ${time}`;
}

function MediaSlot({
  target,
  label,
  hint,
  current,
  video = false,
  allowsVideo = false,
}: {
  target: string;
  label: string;
  hint: string;
  current: string;
  video?: boolean;
  allowsVideo?: boolean;
}) {
  const [mode, setMode] = useState<"image" | "video">("image");
  const action = video || mode === "video" ? saveVideo : saveImage;
  const [uploadState, uploadAction] = useActionState(action, initial);
  const [clearState, clearAction] = useActionState(clearImage, initial);
 const [fileError, setFileError] = useState("");
  const accept =
    video || mode === "video"
      ? "video/mp4,video/webm,video/quicktime"
      : "image/*";

  return (
    <div className="admin__image">
      <div className="admin__image-preview" data-empty={!current}>
        {current ? (
          allowsVideo ? (
            <video src={current} muted loop playsInline autoPlay preload="metadata" />
          ) : (
            <Image src={current} alt="" fill sizes="132px" />
          )
        ) : (
          <span className="mono">Nothing yet</span>
        )}
      </div>
      <div className="admin__image-body">
        <h4>{label}</h4>
        <p className="admin__hint">{hint}</p>
        {allowsVideo ? (
          <div className="admin__mode" role="group" aria-label="Media type">
            <button
              type="button"
              data-on={mode === "image"}
              onClick={() => setMode("image")}
            >
              Image
            </button>
            <button
              type="button"
              data-on={mode === "video"}
              onClick={() => setMode("video")}
            >
              Video
            </button>
          </div>
        ) : null}
        <form
 action={uploadAction}
 className="admin__image-form"
 onSubmit={(event) => {
 if (fileError) event.preventDefault();
 }}
 >
 <input type="hidden" name="target" value={target} />
 <input
 type="file"
 name="file"
 accept={accept}
 required
 onChange={(event) => {
 const file = event.target.files?.[0];
 const wantsVideo = video || mode === "video";
 setFileError(
 wantsVideo && file && file.size > 4.5 * 1024 * 1024
 ? `That video is ${(file.size / 1024 / 1024).toFixed(1)} MB. The host rejects uploads over 4.5 MB — pick a shorter or smaller clip.`
 : "",
 )
 }}
 />

          <Submit label="Upload" pendingLabel="Processing…" />
        </form>
        {fileError ? (
 <p className="admin__error" role="alert">
 {fileError}
 </p>
 ) : null}
 {uploadState.error ? (
          <p className="admin__error" role="alert">
            {uploadState.error}
          </p>
        ) : null}
        {current ? (
          <form action={clearAction}>
            <input type="hidden" name="target" value={target} />
            <button className="admin__link-btn" type="submit">
              Remove
            </button>
          </form>
        ) : null}
        {clearState.error ? (
          <p className="admin__error" role="alert">
            {clearState.error}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function MockupToggle({
  target,
  enabled,
}: {
  target: string;
  enabled: boolean;
}) {
  const [, startTransition] = useTransition();
  const ref = useRef<HTMLInputElement>(null);

  function onChange() {
    const form = new FormData();
    form.set("target", target);
    form.set("mockup", ref.current?.checked ? "on" : "off");
    startTransition(() => {
      setProjectMockup(form);
    });
  }

  return (
    <div className="admin__mockup">
      <label>
        <input
          ref={ref}
          type="checkbox"
          defaultChecked={enabled}
          onChange={onChange}
        />
        <span>Show my animated demo on the public site (uploaded media stays saved, just hidden)</span>
      </label>
    </div>
  );
}

function SecurityCard() {
  const [state, action] = useActionState(changePassword, initial);
  return (
    <div className="admin__card">
      <div className="admin__card-head">
        <h3>Security</h3>
        <span className="mono">Change password</span>
      </div>
      <form action={action} className="admin__password">
        <label>
          <span>Current password</span>
          <input type="password" name="current" required autoComplete="current-password" />
        </label>
        <label>
          <span>New password (min. 12 characters)</span>
          <input type="password" name="next" required minLength={12} autoComplete="new-password" />
        </label>
        <label>
          <span>Confirm new password</span>
          <input type="password" name="confirm" required minLength={12} autoComplete="new-password" />
        </label>
        <Submit label="Update password" pendingLabel="Updating…" />
      </form>
      {state.ok ? (
        <p className="admin__hint" role="status">
          Password updated. It is stored as a salted hash on the server.
        </p>
      ) : null}
      {state.error ? (
        <p className="admin__error" role="alert">
          {state.error}
        </p>
      ) : null}
      <p className="admin__hint">
        Recovery: if you ever forget the new password, the ADMIN_PASSWORD
        value in your Vercel environment variables always works — delete
        data/admin-credentials.json on the server to return to it. Login
        attempts are rate-limited to 5 per 15 minutes per IP.
      </p>
    </div>
  );
}

export function AdminPanel({
  settings,
  authed,
  saved,
  analytics,
  health,
  updatedAt,
  enquiries,
  words,
  backups,
  uploads,
  dataSize,
  removed,
  section = "overview",
}: {
  settings: Settings;
  authed: boolean;
  saved?: string;
  removed?: string;
  analytics: AnalyticsView;
  health: HealthCheck[];
  updatedAt: string | null;
  enquiries: Enquiry[];
  words: Testimonial[];
  backups: Backup[];
  uploads: { files: number; bytes: number };
  dataSize: number;
  section?: AdminSection;
}) {
  const [loginState, loginAction] = useActionState(login, initial);
  const [saveState, saveAction] = useActionState(saveSite, initial);

  if (!authed) {
    return (
      <form className="admin__login" action={loginAction}>
        <p className="mono eyebrow">Owner access</p>
        <h1 className="admin__title">Sign in</h1>
        <p className="admin__lede">
          Manage the studio identity, website content, imagery and analytics.
        </p>
        <label className="admin__field">
          <span>Admin password</span>
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            required
            autoFocus
          />
        </label>
        {loginState.error ? (
          <p className="admin__error" role="alert">
            {loginState.error}
          </p>
        ) : null}
        <Submit label="Sign in" pendingLabel="Checking…" />
      </form>
    );
  }

  const healthy = health.filter((item) => item.ok).length;
  const navRows = [
    ...settings.nav,
    ...Array.from({ length: Math.max(0, 8 - settings.nav.length) }, () => ({
      label: "",
      href: "",
    })),
  ];
  const socialRows = [
    ...settings.socials,
    ...Array.from({ length: Math.max(0, 6 - settings.socials.length) }, () => ({
      label: "",
      href: "",
    })),
  ];
  const head = HEADS[section];

  return (
    <div className="admin__panel">
      {saved ? (
        <p className="admin__ok admin__banner" role="status">
          {saved === "image"
            ? "Media saved and published."
            : saved === "stats"
              ? "Visit statistics reset."
              : saved === "enquiry"
                ? "Enquiry list updated."
                : saved === "words"
                  ? "Words updated. The homepage reflects it now."
                  : saved === "maintenance-on"
 ? "Maintenance mode is on. Visitors see the holding page."
 : saved === "maintenance-off"
 ? "Maintenance mode is off. The site is live again."
 : saved === "backup"
                    ? "Backup finished. Records and uploads are copied."
                    : saved === "backup-failed"
                      ? "The backup could not be written. Check the folder permissions."
                      : saved === "clean"
                        ? `Tidy-up finished${removed ? ` — ${removed} unused file${removed === "1" ? "" : "s"} removed` : " — nothing needed removing"}.`
                        : "Changes saved and live on the site."}
        </p>
      ) : null}

      <div className="admin__head">
        <div>
          <p className="mono eyebrow">Owner console</p>
          <h1 className="admin__title">{head.title}</h1>
          <p className="admin__lede">
            {head.lede} Last saved {formatDate(updatedAt ?? "")}.
          </p>
        </div>
        <form action={logout}>
          <button className="btn" type="submit">
            <span>Sign out</span>
          </button>
        </form>
      </div>

      <nav className="admin__tabs" aria-label="Console sections">
        {TABS.map((tab) => (
          <a
            key={tab.key}
            href={tab.href}
            aria-current={section === tab.key ? "page" : undefined}
          >
            {tab.label}
          </a>
        ))}
      </nav>

      {section === "overview" ? (
        <>
          <div className="admin__stats">
            <div className="admin__stat">
              <span className="admin__stat-label">Page views</span>
              <strong>{analytics.views.toLocaleString()}</strong>
            </div>
            <div className="admin__stat">
              <span className="admin__stat-label">Today</span>
              <strong>{analytics.today}</strong>
            </div>
            <div className="admin__stat">
              <span className="admin__stat-label">Last 7 days</span>
              <strong>{analytics.week}</strong>
            </div>
            <div className="admin__stat">
              <span className="admin__stat-label">Last visit</span>
              <strong className="admin__stat-small">
                {formatDate(analytics.lastVisit)}
              </strong>
            </div>
          </div>

          <div className="admin__grid">
            <div className="admin__card">
              <div className="admin__card-head">
                <h3>Site health</h3>
                <span className="mono">
                  {healthy}/{health.length} checks passing
                </span>
              </div>
              <ul className="admin__health">
                {health.map((check) => (
                  <li key={check.label} data-ok={check.ok}>
                    <span className="admin__dot" aria-hidden="true" />
                    <span className="admin__health-label">{check.label}</span>
                    <span className="admin__health-detail">{check.detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="admin__card">
              <div className="admin__card-head">
                <h3>Traffic detail</h3>
                <span className="mono">First-party, cookie-free</span>
              </div>
              <p className="admin__hint">Top referrers</p>
              <ul className="admin__list">
                {analytics.referrers.length > 0 ? (
                  analytics.referrers.map(([name, count]) => (
                    <li key={name}>
                      <span>{name}</span>
                      <span className="mono">{count}</span>
                    </li>
                  ))
                ) : (
                  <li>
                    <span>No visits recorded yet</span>
                  </li>
                )}
              </ul>
              <p className="admin__hint">Pages</p>
              <ul className="admin__list">
                {analytics.paths.length > 0 ? (
                  analytics.paths.map(([name, count]) => (
                    <li key={name}>
                      <span>{name}</span>
                      <span className="mono">{count}</span>
                    </li>
                  ))
                ) : (
                  <li>
                    <span>No pages recorded yet</span>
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

          <div className="admin__card admin__maintenance"
 data-on={settings.maintenance ? "true" : undefined}
>
 <div className="admin__card-head">
 <h3>Maintenance mode</h3>
 <span className="mono">{settings.maintenance ? "Site offline" : "Site live"}</span>
 </div>
 <p className="admin__hint">
 Put a polished holding page in front of the whole public site.
 You stay signed in here the entire time — only visitors are affected.
 </p>
 <form action={setMaintenance} className="admin__maintenance-form">
 <input type="hidden" name="mode" value={settings.maintenance ? "off" : "on"} />
 <button className="btn" type="submit">
 <span>{settings.maintenance ? "Bring the site back online" : "Take the site offline"}</span>
 </button>
 </form>
 </div>

 <SecurityCard />

          <div className="admin__jump">
            <Link className="admin__jump-card" href="/portdevfolio/enquiries">
              <span className="admin__stat-label">Enquiries</span>
              <strong>{enquiries.filter((item) => !item.read).length}</strong>
              <span className="admin__hint">
                new of {enquiries.length} in total
              </span>
            </Link>
            <Link className="admin__jump-card" href="/portdevfolio/testimonials">
              <span className="admin__stat-label">Words</span>
              <strong>
                {words.filter((item) => item.status === "pending").length}
              </strong>
              <span className="admin__hint">
                waiting to be published
              </span>
            </Link>
            <Link className="admin__jump-card" href="/portdevfolio/health">
              <span className="admin__stat-label">Backups</span>
              <strong>{backups.length}</strong>
              <span className="admin__hint">
                {backups.length > 0 ? "kept, newest first" : "none made yet"}
              </span>
            </Link>
          </div>

          <p className="admin__hint admin__reference">
            Want to see every loading, empty, success and error message the site
            can show?{" "}
            <a href="/preview" target="_blank" rel="noreferrer">
              Open the state reference
            </a>
            .
          </p>
        </>
      ) : null}

      {section === "enquiries" ? <EnquiriesSection enquiries={enquiries} /> : null}

      {section === "words" ? <WordsSection words={words} /> : null}

      {section === "traffic" ? <TrafficSection traffic={analytics} /> : null}

      {section === "health" ? (
        <HealthSection
          health={health}
          uploads={uploads}
          backups={backups}
          dataSize={dataSize}
        />
      ) : null}

      {section === "copy" ? (
        <form className="admin__form" action={saveAction}>
          <input type="hidden" name="page" value="copy" />
          <div className="admin__fields">
            <h2 className="admin__section-title">Identity</h2>
            <p className="admin__hint">
              The studio name, tagline and the description search engines show.
            </p>
            <label className="admin__field">
              <span>Studio name</span>
              <input name="name" defaultValue={settings.name} required maxLength={80} />
            </label>
            <label className="admin__field">
              <span>Tagline</span>
              <input name="tagline" defaultValue={settings.tagline} maxLength={160} />
            </label>
            <label className="admin__field">
              <span>Reply time</span>
              <input
                name="replyTime"
                defaultValue={settings.replyTime}
                maxLength={80}
                placeholder="two working days"
              />
              <small>Shown where the site promises a reply.</small>
            </label>
            <label className="admin__field admin__field--wide">
              <span>Search description</span>
              <textarea name="description" defaultValue={settings.description} rows={3} maxLength={400} />
            </label>
            <label className="admin__field admin__field--wide">
              <span>Hero eyebrow</span>
              <input name="eyebrow" defaultValue={settings.eyebrow} maxLength={120} />
            </label>
          </div>

          <div className="admin__fields">
            <h2 className="admin__section-title">Contact details</h2>
            <p className="admin__hint">
              Where people reach you. The WhatsApp number powers the floating
              chat button; leave it blank to hide that button.
            </p>
            <label className="admin__field">
              <span>Business email</span>
              <input type="email" name="email" defaultValue={settings.email} required maxLength={160} />
            </label>
            <label className="admin__field">
              <span>Phone</span>
              <input type="tel" name="phone" defaultValue={settings.phone} maxLength={60} />
            </label>
            <label className="admin__field">
              <span>WhatsApp number</span>
              <input
                name="whatsapp"
                defaultValue={settings.whatsapp}
                maxLength={60}
                placeholder="e.g. 2348012345678"
              />
              <small>International format, digits only.</small>
            </label>
            <label className="admin__field">
              <span>Studio line</span>
              <input name="location" defaultValue={settings.location} maxLength={120} />
            </label>
          </div>

          <div className="admin__fields admin__fields--rows">
            <h2 className="admin__section-title">Social links</h2>
            <p className="admin__hint">
              Up to six links, shown in the footer. Empty rows are ignored.
            </p>
            {socialRows.map((social, i) => (
              <div className="admin__row" key={i}>
                <input
                  name={`socialLabel-${i}`}
                  defaultValue={social.label}
                  placeholder="Label (e.g. Instagram)"
                  maxLength={30}
                />
                <input
                  name={`socialHref-${i}`}
                  defaultValue={social.href}
                  placeholder="https://…"
                  maxLength={200}
                />
              </div>
            ))}
          </div>

          <div className="admin__fields">
            <h2 className="admin__section-title">Homepage copy</h2>
            <p className="admin__hint">
              Every heading and paragraph on the homepage. Write in plain
              sentences; blank paragraphs are left out automatically.
            </p>
            <label className="admin__field admin__field--wide">
              <span>Hero headline</span>
              <textarea name="heroTitle" defaultValue={settings.heroTitle} rows={3} maxLength={240} />
              <small>One line per row. The last line is styled in italic.</small>
            </label>
            <label className="admin__field admin__field--wide">
              <span>Hero introduction</span>
              <textarea name="heroLede" defaultValue={settings.heroLede} rows={3} maxLength={400} />
            </label>
            <label className="admin__field">
              <span>Work heading</span>
              <textarea name="workTitle" defaultValue={settings.workTitle} rows={2} maxLength={160} />
            </label>
            <label className="admin__field">
              <span>Work note</span>
              <textarea name="workNote" defaultValue={settings.workNote} rows={2} maxLength={300} />
            </label>
            <label className="admin__field">
              <span>Studio heading</span>
              <textarea name="studioTitle" defaultValue={settings.studioTitle} rows={2} maxLength={200} />
            </label>
            <label className="admin__field admin__field--wide">
              <span>Studio introduction</span>
              <textarea name="studioBody" defaultValue={settings.studioBody} rows={6} maxLength={2000} />
              <small>Separate paragraphs with a blank line.</small>
            </label>
            <label className="admin__field admin__field--wide">
              <span>Capabilities introduction</span>
              <textarea name="capabilitiesIntro" defaultValue={settings.capabilitiesIntro} rows={3} maxLength={400} />
            </label>
            <label className="admin__field">
              <span>Contact heading</span>
              <textarea name="ctaTitle" defaultValue={settings.ctaTitle} rows={2} maxLength={160} />
            </label>
            <label className="admin__field">
              <span>Contact note</span>
              <textarea name="ctaNote" defaultValue={settings.ctaNote} rows={3} maxLength={400} />
            </label>
          </div>

          <div className="admin__actions">
            <Submit label="Save changes" pendingLabel="Saving…" />
            {saveState.error ? (
              <p className="admin__error" role="alert">
                {saveState.error}
              </p>
            ) : null}
          </div>
        </form>
      ) : null}

      {section === "offering" ? (
        <form className="admin__form" action={saveAction}>
          <input type="hidden" name="page" value="offering" />
          <div className="admin__fields">
            <h2 className="admin__section-title">Services</h2>
            <p className="admin__hint">
              The six disciplines. They fill the capabilities list and the
              scrolling strip under the opening screen.
            </p>
            {settings.capabilities.map((cap, i) => (
              <div className="admin__pair" key={i}>
                <label className="admin__field">
                  <span>Capability {i + 1}</span>
                  <input name={`capTitle-${i}`} defaultValue={cap.title} maxLength={60} />
                </label>
                <label className="admin__field">
                  <span>Description</span>
                  <textarea name={`capCopy-${i}`} defaultValue={cap.copy} rows={2} maxLength={400} />
                </label>
              </div>
            ))}
          </div>

          <div className="admin__fields">
            <h2 className="admin__section-title">Ways to work</h2>
            <p className="admin__hint">
              The packages and their durations. Edit a duration here and the site
              updates — nothing is fixed in the code.
            </p>
            <label className="admin__field admin__field--wide">
              <span>Section introduction</span>
              <textarea
                name="engagementsIntro"
                defaultValue={settings.engagementsIntro}
                rows={3}
                maxLength={400}
              />
            </label>
            {settings.engagements.map((item, i) => (
              <div className="admin__pair" key={i}>
                <label className="admin__field">
                  <span>Package {i + 1} name</span>
                  <input
                    name={`engagementTitle-${i}`}
                    defaultValue={item.title}
                    maxLength={80}
                  />
                </label>
                <label className="admin__field">
                  <span>Duration line</span>
                  <input
                    name={`engagementDetail-${i}`}
                    defaultValue={item.detail}
                    maxLength={80}
                    placeholder="e.g. Usually 4–8 weeks"
                  />
                </label>
                <label className="admin__field admin__field--wide">
                  <span>Description</span>
                  <textarea
                    name={`engagementCopy-${i}`}
                    defaultValue={item.copy}
                    rows={3}
                    maxLength={600}
                  />
                </label>
              </div>
            ))}
          </div>

          <div className="admin__fields">
            <h2 className="admin__section-title">Questions</h2>
            <p className="admin__hint">
              The questions and answers at the bottom of the page. Leave a row
              blank to remove it.
            </p>
            <label className="admin__field admin__field--wide">
              <span>Section introduction</span>
              <textarea
                name="faqsIntro"
                defaultValue={settings.faqsIntro}
                rows={2}
                maxLength={300}
              />
            </label>
            {[
              ...settings.faqs,
              ...Array.from(
                { length: Math.max(0, 8 - settings.faqs.length) },
                () => ({ q: "", a: "" }),
              ),
            ].map((item, i) => (
              <div className="admin__pair" key={i}>
                <label className="admin__field admin__field--wide">
                  <span>Question {i + 1}</span>
                  <input
                    name={`faqQuestion-${i}`}
                    defaultValue={item.q}
                    maxLength={200}
                  />
                </label>
                <label className="admin__field admin__field--wide">
                  <span>Answer</span>
                  <textarea
                    name={`faqAnswer-${i}`}
                    defaultValue={item.a}
                    rows={3}
                    maxLength={1200}
                  />
                </label>
              </div>
            ))}
          </div>

          <div className="admin__actions">
            <Submit label="Save changes" pendingLabel="Saving…" />
            {saveState.error ? (
              <p className="admin__error" role="alert">
                {saveState.error}
              </p>
            ) : null}
          </div>
        </form>
      ) : null}

      {section === "work" ? (
        <form className="admin__form" action={saveAction}>
          <input type="hidden" name="page" value="work" />
          <div className="admin__fields">
            <h2 className="admin__section-title">Projects</h2>
            <p className="admin__hint">
              Four project slots: name, discipline, a short summary and the
              longer story behind it. Images for each slot are uploaded on the
              Images page. The page address is made from the name; leave it
              alone unless you have a reason.
            </p>
            {settings.projects.map((project, i) => (
              <div className="admin__pair" key={i}>
                <label className="admin__field">
                  <span>Project {i + 1} name</span>
                  <input name={`projectTitle-${i}`} defaultValue={project.title} maxLength={80} />
                </label>
                <label className="admin__field">
                  <span>Discipline</span>
                  <input name={`projectDiscipline-${i}`} defaultValue={project.discipline} maxLength={120} />
                </label>
                <label className="admin__field admin__field--wide">
                  <span>Summary</span>
                  <textarea name={`projectSummary-${i}`} defaultValue={project.summary} rows={2} maxLength={400} />
                </label>
                <label className="admin__field admin__field--wide">
                  <span>The full story</span>
                  <textarea
                    name={`projectBody-${i}`}
                    defaultValue={project.body}
                    rows={5}
                    maxLength={4000}
                    placeholder="What the brief was, what you made, what changed. Empty lines split paragraphs."
                  />
                </label>
                <label className="admin__field">
                  <span>Page address</span>
                  <input
                    name={`projectSlug-${i}`}
                    defaultValue={project.slug}
                    maxLength={60}
                    placeholder="atlas"
                  />
                </label>
              </div>
            ))}
          </div>

          <div className="admin__actions">
            <Submit label="Save changes" pendingLabel="Saving…" />
            {saveState.error ? (
              <p className="admin__error" role="alert">
                {saveState.error}
              </p>
            ) : null}
          </div>
        </form>
      ) : null}

      {section === "navigation" ? (
        <form className="admin__form" action={saveAction}>
          <input type="hidden" name="page" value="navigation" />
          <div className="admin__fields admin__fields--rows">
            <h2 className="admin__section-title">Menu links</h2>
            <p className="admin__hint">
              Labels and links in the header, the phone menu and the footer.
              Empty rows are ignored.
            </p>
            {navRows.map((item, i) => (
              <div className="admin__row" key={i}>
                <input
                  name={`navLabel-${i}`}
                  defaultValue={item.label}
                  placeholder="Label"
                  maxLength={40}
                />
                <input
                  name={`navHref-${i}`}
                  defaultValue={item.href}
                  placeholder="#section or /path"
                  maxLength={160}
                />
              </div>
            ))}
          </div>

          <div className="admin__actions">
            <Submit label="Save changes" pendingLabel="Saving…" />
            {saveState.error ? (
              <p className="admin__error" role="alert">
                {saveState.error}
              </p>
            ) : null}
          </div>
        </form>
      ) : null}

      {section === "images" ? (
        <>
          <p className="admin__hint admin__hint--wide">
            Send the original file straight from your phone or camera. Images
            up to 50 MB are accepted and compressed, films up to 4.5 MB (host limit),
            renamed and published automatically.
          </p>

          <div className="admin__card-head">
            <h3>Opening screen</h3>
            <span className="mono">Film first, image as fallback</span>
          </div>
          <MediaSlot
            target="heroVideo"
            label="Hero film"
            hint="Plays muted on a loop where the image would sit. Up to 4.5 MB (the host rejects larger files) — trim the clip before uploading; it is stored as-is."
            current={settings.heroVideo}
            video
          />
          <HeroImageSlot
            label="Hero image"
            hint="Shown on the opening screen, and as the still frame while a film loads. Crop it here before it goes live."
            current={settings.heroImage}
          />

          <div className="admin__card-head">
            <h3>Studio gallery</h3>
            <span className="mono">Up to eight images</span>
          </div>
          <p className="admin__hint">
            Each image stays in the slot you upload it to. Empty slots are
            skipped on the site.
          </p>
          {Array.from({ length: 8 }, (_, slot) => slot).map((slot) => (
            <MediaSlot
              key={`gallery${slot}`}
              target={`gallery${slot}`}
              label={`Studio image ${slot + 1}`}
              hint="Appears in the studio gallery."
              current={settings.studioImages[slot] ?? ""}
            />
          ))}

          <div className="admin__card-head">
            <h3>Project media</h3>
            <span className="mono">Image or short video</span>
          </div>
          <p className="admin__hint">
            Choose an image or a short video (MP4/WebM) for each project.
            With nothing uploaded, the site shows a built-in animated preview
            of the project — tick the box below to keep it even after you
            upload.
          </p>
          {settings.projects.map((project, i) => (
            <div key={i}>
              <MediaSlot
                target={`project${i}`}
                label={`${project.title} media`}
                hint="Shown in the work list thumbnail, hover preview and project page. Videos load lazily and never block the page."
                current={project.image || project.video}
                allowsVideo
              />
              <MockupToggle target={`project${i}`} enabled={project.mockup} />
            </div>
          ))}
        </>
      ) : null}
    </div>
  );
}
