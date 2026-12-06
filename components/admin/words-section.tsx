"use client";

import { deleteWords, publishWords } from "@/app/portdevfolio/actions";
import type { Testimonial } from "@/lib/testimonials";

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

export function WordsSection({ words }: { words: Testimonial[] }) {
  const pending = words.filter((word) => word.status === "pending");
  const published = words.filter((word) => word.status === "published");

  return (
    <>
      <div className="admin__section-head">
        <div>
          <h2 className="admin__section-title">Waiting for you</h2>
          <p className="admin__hint">
            Nothing here is public. Read each one, confirm it with the person,
            then publish it. Published words stay as they are.
          </p>
        </div>
        <span className="mono">{pending.length} waiting</span>
      </div>

      {pending.length === 0 ? (
        <p className="admin__empty">
          Nothing waiting. When someone sends their words, they land here first.
        </p>
      ) : (
        <ul className="admin__words">
          {pending.map((word) => (
            <li className="admin__word" key={word.id}>
              <blockquote>{word.quote}</blockquote>
              <p className="admin__word-meta">
                <strong>{word.name}</strong>
                {word.role ? <span>{word.role}</span> : null}
                <a href={`mailto:${word.email}`}>{word.email}</a>
                <span className="mono">{formatDate(word.createdAt)}</span>
 {word.editedAt ? (
 <span className="admin__word-edited mono">
 Edited {formatDate(word.editedAt)}
 </span>
 ) : null}
              </p>
              <div className="admin__word-actions">
                <form action={publishWords}>
                  <input type="hidden" name="id" value={word.id} />
                  <button className="btn btn--solid" type="submit">
                    <span>Publish these words</span>
                  </button>
                </form>
                <form action={deleteWords}>
                  <input type="hidden" name="id" value={word.id} />
                  <button className="admin__link-btn" type="submit">
                    Delete
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="admin__section-head">
        <div>
          <h2 className="admin__section-title">Live on the site</h2>
          <p className="admin__hint">
            These appear in the Words section of the homepage.
          </p>
        </div>
        <span className="mono">{published.length} published</span>
      </div>

      {published.length === 0 ? (
        <p className="admin__empty">
          Nothing published yet. The homepage only shows words you have approved.
        </p>
      ) : (
        <ul className="admin__words">
          {published.map((word) => (
            <li className="admin__word" key={word.id}>
              <blockquote>{word.quote}</blockquote>
              <p className="admin__word-meta">
                <strong>{word.name}</strong>
                {word.role ? <span>{word.role}</span> : null}
                <span className="mono">
                  Published {formatDate(word.approvedAt || word.createdAt)}
                </span>
 {word.editedAt ? (
 <span className="admin__word-edited mono">
 Edited {formatDate(word.editedAt)}
 </span>
 ) : null}
              </p>
              <div className="admin__word-actions">
                <form action={deleteWords}>
                  <input type="hidden" name="id" value={word.id} />
                  <button className="admin__link-btn" type="submit">
                    Remove from the site
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
