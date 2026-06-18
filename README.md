# FlashCut ⚡️

A warm, playful landing page for **FlashCut** — a video summarizer. Paste a YouTube
link (or upload a file) and get a crisp, readable summary.

Built with **Next.js (App Router) + Payload CMS v3**, content-managed end to end,
with a **live demo** powered by an **n8n** workflow and deployed on **Vercel**.

- **Frontend + CMS:** Next.js 16 + Payload 3 (admin at `/admin`)
- **Database:** MongoDB Atlas
- **Media:** Vercel Blob
- **Live demo summarizer:** n8n webhook → transcript → Claude
- **Animations:** `motion` (Framer Motion)

---

## 1. Local development

```bash
pnpm install
cp .env.example .env        # then fill in the values
pnpm dev                    # http://localhost:3000  (admin at /admin)
```

The landing page renders out of the box using built-in default content (see
`src/lib/defaults.ts`) even before a database is connected — so you can preview
the design immediately. Connect Mongo and seed it to manage content in the CMS.

### Environment variables

| Variable | What it is |
| --- | --- |
| `DATABASE_URL` | MongoDB Atlas connection string |
| `PAYLOAD_SECRET` | Long random string for signing tokens (`openssl rand -base64 32`) |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob token (media uploads). Leave empty locally to use disk |
| `NEXT_PUBLIC_SERVER_URL` | Site URL (`http://localhost:3000` locally, your domain in prod) |
| `N8N_WEBHOOK_URL` | Your n8n workflow webhook. If empty, the demo shows a sample |
| `N8N_WEBHOOK_SECRET` | Optional shared secret sent as `x-flashcut-secret` to n8n |

---

## 2. MongoDB Atlas

1. Create a free **M0** cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. **Database Access** → add a user; **Network Access** → allow `0.0.0.0/0`
   (or Vercel's egress) so serverless functions can connect.
3. **Connect → Drivers** → copy the SRV string into `DATABASE_URL`
   (append a db name, e.g. `…mongodb.net/flashcut?retryWrites=true&w=majority`).

### Seed the CMS

Once `DATABASE_URL` points at Atlas (or a local Mongo):

```bash
pnpm seed
```

This fills the Hero / How-it-works / Footer globals and the Features / Plans / FAQ
collections. Re-running it is safe (collections are skipped if non-empty).
Create your first admin user the first time you open `/admin`.

---

## 3. Media — Vercel Blob

1. Vercel dashboard → **Storage → Blob → Create store**.
2. Copy the **read-write token** into `BLOB_READ_WRITE_TOKEN`.

On Vercel the token is injected automatically once the store is linked. Locally,
leaving it empty stores uploads on disk (`media/`).

---

## 4. Live demo — n8n

The `#demo` section posts the YouTube URL to `/api/demo`, which proxies to your
n8n webhook (hiding it, rate-limiting, and validating the URL). **If
`N8N_WEBHOOK_URL` is unset, the demo returns a built-in sample** so the page
always works.

1. Spin up n8n ([n8n Cloud](https://n8n.io) free trial, or self-host).
2. **Import** `n8n/flashcut-summarize.workflow.json`.
3. Configure the two placeholders:
   - **Get Transcript** node → point at your transcript provider (any API that
     takes a video URL and returns transcript text).
   - **Summarize with Claude** node → add an *HTTP Header Auth* credential with
     header `x-api-key` = your Anthropic API key.
4. **Activate** the workflow and copy the **Production webhook URL** into
   `N8N_WEBHOOK_URL`.

The workflow returns `{ title, summary, chapters[] }`, which the demo renders.

---

## 5. Deploy to Vercel

1. Push this repo to GitHub and **import** it in Vercel.
2. Add env vars (Project → Settings → Environment Variables):
   `DATABASE_URL`, `PAYLOAD_SECRET`, `NEXT_PUBLIC_SERVER_URL` (your domain),
   `N8N_WEBHOOK_URL`, `N8N_WEBHOOK_SECRET`.
3. Link a **Blob** store (auto-injects `BLOB_READ_WRITE_TOKEN`).
4. Deploy. Admin lives at `https://your-domain/admin`.

> **Note:** uploads must go to Blob (not disk) on Vercel — its filesystem is
> read-only at runtime. That's already wired via `@payloadcms/storage-vercel-blob`,
> which activates whenever `BLOB_READ_WRITE_TOKEN` is present.

---

## Project structure

```
src/
  app/(frontend)/        landing page, styles, /api/demo + /api/waitlist routes
  app/(payload)/         Payload admin + REST/GraphQL (generated)
  collections/           Features, Plans, Faqs, Logos, Signups, Media, Users
  globals/               Hero, HowItWorks, Footer
  components/            Hero, Demo, Features, Pricing, Faq, Waitlist, Footer, …
  lib/defaults.ts        built-in content (fallback + seed source)
  seed.ts                `pnpm seed`
n8n/
  flashcut-summarize.workflow.json   importable demo workflow
```
