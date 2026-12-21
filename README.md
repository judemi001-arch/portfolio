# khalifa! — studio website

The public site for the khalifa! digital studio, plus the private owner
console (`/portdevfolio`) used to edit copy, imagery, testimonials, enquiries
and traffic stats without touching code.

Built with [Next.js](https://nextjs.org) (App Router), React 19, Tailwind
CSS 4 and TypeScript.

## Quick start

```bash
npm ci
cp .env.example .env.local   # fill in the values
npm run dev                  # http://localhost:3000
```

Other scripts:

```bash
npm run lint   # ESLint
npm run test   # Vitest unit tests
npm run build  # production build (no network access needed — fonts are self-hosted)
```

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | yes | Canonical origin for metadata, sitemap, robots and JSON-LD. |
| `ADMIN_PASSWORD` | yes* | Password for the owner console. After the first change from the console, the hashed override in Blob wins. |
| `BLOB_READ_WRITE_TOKEN` | production | Vercel Blob store — all JSON documents and media live here in production. |
| `RESEND_API_KEY` | recommended | Email notifications for new enquiries (Resend). |
| `RESEND_FROM_EMAIL` | recommended | Sender address for those notifications. |

\* Without `ADMIN_PASSWORD` (and no stored override) the console is locked
and says so on the sign-in screen.

## Architecture notes

- **Data lives in Vercel Blob** (`portfolio-data/` prefix): `site.json`
  (all editable content), `enquiries.json`, `testimonials.json`,
  `analytics.json`, `mail-log.json`, `admin-credentials.json`, plus
  `backups/`. Locally the same documents mirror to `data/` so development
  works without a token; `data/site.json` is the committed seed.
- **Reads vs writes**: rendering reads fall back to the local mirror if
  Blob is briefly unavailable, but writes go through `mutateDoc`
  (`lib/json-doc.ts`) which does a strict read-modify-write under a
  per-process lock — a failed read aborts the write instead of clobbering
  newer data with a stale copy.
- **Media** (images/videos) is stored in Blob when a token is configured,
  otherwise in `public/uploads/` during development. Images are re-encoded
  to WebP through `sharp` on upload. The three tracked files under
  `public/uploads/` are seeds referenced by `data/site.json`; everything
  else there is git-ignored.
- **Owner console** at `/portdevfolio`: password login (throttled),
  content editing, media upload, testimonials approval, enquiries inbox,
  traffic charts, health checks and backups. It is `noindex` and excluded
  from `robots.txt`.
- **Showcase** (`/showcase/[slug]`) and **Playground** (`/playground`)
  are self-contained demo experiences; their styles live in
  `app/showcase-*.css` and `app/playground.css`, namespaced by sample
  prefix (`chp-`, `mk-`, `eg-`, …).

## Docs

- `docs/portfolio.md` — the original build directive for the platform
  (business requirements), kept for context.

## Deployment

Deploys on Vercel. Set the environment variables above, create a Blob
store (Storage → Blob) so `BLOB_READ_WRITE_TOKEN` is populated, and point
`NEXT_PUBLIC_SITE_URL` at the production domain.
