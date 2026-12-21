import { NextResponse } from "next/server";
import { recordVisit } from "@/lib/analytics";
import { clientKey, overLimit } from "@/lib/throttle";

// Counting visits is nice-to-have, so this endpoint stays cheap and boring:
// same-origin POSTs only, lightly throttled per client, one write per call.

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // non-browser clients carry no Origin
  try {
    const host = request.headers.get("host");
    return !!host && new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }
  if (overLimit("visit", clientKey(request.headers), 40, 60 * 60 * 1000)) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  let body: { path?: unknown; referrer?: unknown } = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const path =
    typeof body.path === "string" && body.path.startsWith("/") && !body.path.startsWith("//")
      ? body.path.slice(0, 120)
      : "/";
  const referrer =
    typeof body.referrer === "string" && /^https?:\/\//.test(body.referrer)
      ? body.referrer.slice(0, 400)
      : "";

  try {
    await recordVisit(path, referrer);
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
