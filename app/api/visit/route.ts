import { NextResponse } from "next/server";
import { recordVisit } from "@/lib/analytics";

export async function POST(request: Request) {
  let body: { path?: unknown; referrer?: unknown } = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const path =
    typeof body.path === "string" && body.path.startsWith("/")
      ? body.path.slice(0, 120)
      : "/";
  const referrer = typeof body.referrer === "string" ? body.referrer : "";

  try {
    await recordVisit(path, referrer);
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
