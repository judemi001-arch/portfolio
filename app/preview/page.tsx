import type { Metadata } from "next";
import { privateMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return privateMetadata(
    "Site states",
    "/preview",
    "Private reference page showing interface states.",
  );
}

function SkeletonCard() {
  return (
    <div className="states__card">
      <div className="skeleton" style={{ height: 12, width: "38%" }} />
      <div className="skeleton" style={{ height: 22, width: "72%" }} />
      <div className="skeleton" style={{ height: 10, width: "100%" }} />
      <div className="skeleton" style={{ height: 10, width: "88%" }} />
      <div className="skeleton" style={{ height: 10, width: "54%" }} />
    </div>
  );
}

export default function StatesPage() {
  return (
    <section className="s-milk states">
      <div className="container">
        <p className="mono eyebrow">Reference</p>
        <h1 className="h2">How every state should look</h1>
        <p className="states__lede">
          The moments a site meets people that are not the finished picture:
          while something loads, when there is nothing to show yet, when
          something worked, and when something went wrong. Plain words, no
          jargon.
        </p>

        <div className="states__block">
          <h2>While something is loading</h2>
          <p className="states__note">
            A quiet placeholder in the shape of the content, so the page never
            jumps and nothing feels broken.
          </p>
          <div className="states__grid">
            <SkeletonCard />
            <div className="states__card">
              <div className="skeleton states__thumb" />
              <div className="skeleton" style={{ height: 12, width: "60%" }} />
              <div className="skeleton" style={{ height: 10, width: "90%" }} />
            </div>
            <div className="states__card states__pulse">
              <span className="mono">Loading your work…</span>
            </div>
          </div>
        </div>

        <div className="states__block">
          <h2>When there is nothing yet</h2>
          <p className="states__note">
            Empty is a promise, not a blank space. Say what will appear here and
            what to do next.
          </p>
          <div className="states__grid">
            <div className="states__card states__empty">
              <strong>No messages yet</strong>
              <p>
                When someone writes through the form, their message will appear
                here.
              </p>
            </div>
            <div className="states__card states__empty">
              <strong>No projects on display</strong>
              <p>Upload a picture and the first project will show up here.</p>
            </div>
            <div className="states__card states__empty">
              <strong>Nothing matches that search</strong>
              <p>Try a wider term, or clear the search to see everything.</p>
            </div>
          </div>
        </div>

        <div className="states__block">
          <h2>When something worked</h2>
          <p className="states__note">
            Green, calm, and specific. Say what changed and what happens next.
          </p>
          <div className="states__grid">
            <p className="admin__ok admin__banner" role="status">
              Changes saved and live on the site.
            </p>
            <div className="enquiry__done">
              <p className="mono eyebrow">Received</p>
              <h3>Thank you — your message is in.</h3>
              <p>We reply within one working day at the address you left.</p>
            </div>
            <p className="admin__ok" role="status">
              Image saved and published.
            </p>
          </div>
        </div>

        <div className="states__block">
          <h2>When something went wrong</h2>
          <p className="states__note">
            Red, plain, and honest — what happened, and what a person can do
            about it.
          </p>
          <div className="states__grid">
            <p className="admin__error" role="alert">
              That file could not be read. Try a JPG, PNG or WebP picture.
            </p>
            <p className="enquiry__error" role="alert">
              Please add a little more detail so we can reply properly.
            </p>
            <p className="admin__error" role="alert">
              The server could not be reached. Check your connection and try
              again.
            </p>
          </div>
        </div>

        <div className="states__block">
          <h2>While a button is working</h2>
          <p className="states__note">
            The button keeps its shape and says what is happening, so it is
            clear the click was heard.
          </p>
          <div className="states__actions">
            <button className="btn btn--solid" type="button" disabled>
              <span>Uploading…</span>
            </button>
            <button className="btn" type="button" disabled>
              <span>Checking…</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
