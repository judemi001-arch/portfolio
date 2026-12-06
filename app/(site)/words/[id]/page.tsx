import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { WordsEdit } from "@/components/words-form";
import { testimonialWithToken } from "@/lib/testimonials";
import { privateMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return privateMetadata(
    "Your words",
    `/words/${id}`,
    "Private page for editing submitted words.",
  );
}

async function EditView({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ token?: string }>;
}) {
  await connection();
  const { id } = await params;
  const { token } = await searchParams;
  const entry = await testimonialWithToken(id, token ?? "");

  if (!entry) {
    return (
      <div className="enquiry__done" role="status">
        <p className="mono eyebrow">Not found</p>
        <h2>That link is not valid.</h2>
        <p>
          The link may have been typed incompletely or the words may have been
          withdrawn. Send them again from the words page if you need to.
        </p>
        <p>
          <Link className="btn" href="/words">
            <span>Add your words</span>
          </Link>
        </p>
      </div>
    );
  }

  return (
    <WordsEdit
      id={entry.id}
      token={token ?? ""}
      name={entry.name}
      role={entry.role}
      quote={entry.quote}
      published={entry.status === "published"}
    />
  );
}

export default function EditWordsPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ token?: string }>;
}) {
  return (
    <section className="s-milk section words-page">
      <div className="container words-page__inner">
        <p className="mono eyebrow">Your words</p>
        <h1 className="words-page__title">
          Change anything before it <em>goes live.</em>
        </h1>
        <Suspense fallback={<p className="small">Loading…</p>}>
          <EditView params={params} searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}
