import type { Settings } from "@/lib/settings";

export function MaintenancePage({ site }: { site: Settings }) {
 const email = site.email.includes("@") ? site.email : "";
 return (
 <div className="maintenance">
 <div className="maintenance__glow" aria-hidden="true" />
 <div className="maintenance__inner">
 <p className="mono eyebrow">
 {site.name} — {site.tagline}
 </p>
 <h1 className="maintenance__title">
 We&apos;re making
 <br />
 improvements.
 </h1>
 <p className="maintenance__lede">
 The studio is briefly offline while we fine-tune things behind the
 scenes. Everything returns shortly — nothing is lost, and the work
 keeps moving.
 </p>
 {email ? (
 <a className="btn maintenance__btn" href={`mailto:${email}`}>
 <span>Write to us — {email}</span>
 </a>
 ) : null}
 <div className="maintenance__status" role="status">
 <span className="maintenance__pulse" aria-hidden="true" />
 <span>Back online soon</span>
 </div>
 </div>
 </div>
 );
}