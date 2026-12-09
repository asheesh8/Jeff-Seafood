# Jeff's Seafood

Website for Jeff's Seafood in Saint Albans, Vermont: Home (with the interactive menu right under the hero), Our Story, Jobs, and Events & Catering. A password-protected `/admin` editor, built for a non-technical owner, edits the wording, photos, menus with dish prices, hours, job postings, and reads party requests.

**Main repository:** https://github.com/terrijambo/jeff-seafood

The homepage menu has Lunch, Dinner, and Dessert tabs, section filters, dish/ingredient search, and prices. Its starting data contains 81 entries imported from the restaurant’s official 2026 PDFs. Admin → Menus supports adding, editing, hiding, deleting, and reordering menus, sections, and dishes.

## Tech stack

- Next.js 16 (App Router) + React 19 + TypeScript, Tailwind CSS 4
- Content lives in one JSON document instead of hard-coded arrays, behind a small storage driver (`app/lib/store/`):
  - **Vercel Blob** in production on Vercel
  - **Cloudflare R2** when built for Cloudflare Workers (`vinext`)
  - **local disk** in development
- `app/lib/defaults.ts` holds the built-in content, so the public site renders even before any storage is configured.

## Project layout

```
app/page.tsx                 Home page, menus, reviews, and visiting details
app/our-story/               Restaurant story
app/jobs/                    Editable openings and application form
app/parties/                 Event page and party inquiry form
app/admin/                   Admin editor (dashboard, content, menus & prices, jobs, party requests)
app/lib/content.tsx          Reads content with defaults filled in
app/lib/store/               Storage drivers (Vercel Blob, R2, local disk)
app/uploads/[...key]/        Serves uploaded files for hosts without public URLs
ADMIN.md                     Hand-over guide for setting up and using the admin panel
```

## Local setup

Requires Node 22.13+.

```bash
npm install
npm run dev        # Next.js dev server, local-disk storage
npm run lint
npm run dev:cf     # optional: run the Cloudflare Workers build locally
```

## Environment variables

Names only — set values in the hosting project's settings. See `ADMIN.md` for details.

| Variable | Purpose |
|---|---|
| `ADMIN_PASSWORD` | Password for `/admin`. Set this before the site goes live. |
| `ADMIN_SESSION_SECRET` | Optional separate secret for signing the admin session cookie |
| `PARTY_INQUIRY_SECRET` | Stable random secret used to encrypt guest contact details; required for production party inquiries |
| `BLOB_READ_WRITE_TOKEN` | Injected by Vercel when a Blob store is attached; stores content and uploads |

On Cloudflare the same names are bindings, plus an R2 bucket bound as `MEDIA`.

## Deploying

- **Vercel (default):** `vercel.json` pins the framework to Next.js (the repo also has a `vite.config.ts` for Cloudflare). Attach a Blob store, set `ADMIN_PASSWORD` and `PARTY_INQUIRY_SECRET`, redeploy. Pushes to `main` go to production.
- **Cloudflare Workers:** `npm run build:cf`, with the R2 bucket bound as `MEDIA`.

Full steps are in [`ADMIN.md`](ADMIN.md).

## Party inquiries and reviews

Party requests are saved to the admin inbox; they do not send email notifications or automatically confirm bookings. Production acceptance requires storage, a private admin password, and `PARTY_INQUIRY_SECRET`. Preserve this secret: changing it makes older inquiries unreadable. Local development creates a private key inside the ignored `.data/` directory.

Google review quotations are curated excerpts with named reviewers and source links, not a live review feed. See [`CONTENT-SOURCES.md`](CONTENT-SOURCES.md) for photo and review sources. The original Jeff-and-truck photo is intentionally omitted until supplied.

Run inquiry validation checks with `node --test tests/party-inquiries.test.mjs` on Node 22.18+ or Node 24, plus `npm run lint` and `npm run build`.

Menu data, visibility, migration, and validation checks: `node --test tests/menus.test.mjs` (Node 24 recommended).
