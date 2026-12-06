"use client";

import { deleteEnquiryFrom, readEnquiries } from "@/app/portdevfolio/actions";
import type { Enquiry } from "@/lib/enquiries";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function formatDate(iso: string) {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  const day = String(date.getDate()).padStart(2, "0");
  const time = `${String(date.getHours()).padStart(2, "0")}:${String(
    date.getMinutes(),
  ).padStart(2, "0")}`;
  return `${day} ${MONTHS[date.getMonth()]} ${date.getFullYear()}, ${time}`;
}

export function EnquiriesSection({ enquiries }: { enquiries: Enquiry[] }) {
  return (
    <>
      <div className="admin__section-head">
        <div>
          <h2 className="admin__section-title">Every enquiry</h2>
          <p className="admin__hint">
            Messages sent through the “Start a project” form. Replies go to the
            address each person left.
          </p>
        </div>
        <div className="admin__section-tools">
          <span className="mono">
            {enquiries.length} in total ·{" "}
            {enquiries.filter((item) => !item.read).length} new
          </span>
          {enquiries.some((item) => !item.read) ? (
            <form action={readEnquiries}>
              <button className="admin__link-btn" type="submit">
                Mark all as read
              </button>
            </form>
          ) : null}
        </div>
      </div>

      {enquiries.length === 0 ? (
        <p className="admin__empty">
          Nothing yet. When someone completes the form, their message appears
          here within a moment.
        </p>
      ) : (
        <ul className="admin__enquiries">
          {enquiries.map((item) => (
            <li className="admin__enquiry" key={item.id} data-unread={!item.read}>
              <div className="admin__enquiry-head">
                <div>
                  <a href={`/portdevfolio/enquiries/${item.id}`}>
                    <strong>{item.name}</strong>
                  </a>
                  {!item.read ? <span className="admin__tag">New</span> : null}
                  <span className="admin__enquiry-meta mono">
                    {formatDate(item.createdAt)}
                  </span>
                </div>
                <div className="admin__enquiry-actions">
                  <a className="admin__link-btn" href={`/portdevfolio/enquiries/${item.id}`}>
                    Open
                  </a>
                  <form action={deleteEnquiryFrom}>
                    <input type="hidden" name="id" value={item.id} />
                    <button className="admin__link-btn" type="submit">
                      Delete
                    </button>
                  </form>
                </div>
              </div>
              <p className="admin__enquiry-contact">
                <a href={`mailto:${item.email}`}>{item.email}</a>
                {item.company ? <span>{item.company}</span> : null}
                {item.timeline ? <span>{item.timeline}</span> : null}
              </p>
              <p className="admin__enquiry-message admin__enquiry-message--clamp">
                {item.message}
              </p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
