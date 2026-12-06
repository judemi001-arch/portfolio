import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getEnquiries } from "@/lib/enquiries";
import {
  deleteEnquiryFrom,
  isAuthed,
  markEnquiryReadAction,
} from "@/app/portdevfolio/actions";

export const metadata: Metadata = {
  title: "Enquiry — Owner console",
  robots: { index: false, follow: false },
};

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function stamp(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return `${String(date.getDate()).padStart(2, "0")} ${
    MONTHS[date.getMonth()]
  } ${date.getFullYear()}, ${String(date.getHours()).padStart(2, "0")}:${String(
    date.getMinutes(),
  ).padStart(2, "0")}`;
}

async function EnquiryView({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  if (!(await isAuthed())) redirect("/portdevfolio");

  const { id } = await params;
  const enquiry = (await getEnquiries()).find((item) => item.id === id);

  if (!enquiry) {
    return (
      <div className="admin__panel">
        <p className="admin__error" role="alert">
          That enquiry is no longer here. It may have been deleted.
        </p>
        <Link className="btn" href="/portdevfolio/enquiries">
          <span>Back to enquiries</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="admin__panel">
      <div className="admin__head">
        <div>
          <p className="mono eyebrow">
            <Link href="/portdevfolio/enquiries">Enquiries</Link> —{" "}
            {enquiry.read ? "Read" : "New"}
          </p>
          <h1 className="admin__title">{enquiry.name}</h1>
          <p className="admin__lede">
            Sent {stamp(enquiry.createdAt)}
            {enquiry.company ? ` · ${enquiry.company}` : ""}
            {enquiry.timeline ? ` · ${enquiry.timeline}` : ""}
          </p>
        </div>
        <a className="btn" href={`mailto:${enquiry.email}?subject=Your%20project`}>
          <span>Reply by email</span>
        </a>
      </div>

      <div className="admin__card admin__letter">
        <p className="admin__enquiry-contact">
          <a href={`mailto:${enquiry.email}`}>{enquiry.email}</a>
        </p>
        {enquiry.message.split(/\n{2,}/).map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      <div className="admin__row-actions">
        <form action={deleteEnquiryFrom}>
          <input type="hidden" name="id" value={enquiry.id} />
          <button className="admin__link-btn" type="submit">
            Delete this enquiry
          </button>
        </form>
        {enquiry.read ? null : (
          <form action={markEnquiryReadAction}>
            <input type="hidden" name="id" value={enquiry.id} />
            <button className="admin__link-btn" type="submit">
              Mark as read
            </button>
          </form>
        )}
        <Link className="admin__link-btn" href="/portdevfolio/enquiries">
          Back to the list
        </Link>
      </div>
    </div>
  );
}

export default function EnquiryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <section className="admin">
      <div className="container admin__inner">
        <Suspense fallback={<p className="admin__lede">Loading…</p>}>
          <EnquiryView params={params} />
        </Suspense>
      </div>
    </section>
  );
}
