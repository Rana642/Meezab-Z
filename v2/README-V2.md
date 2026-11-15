# Meezab Z. V2 (Astro + Cloudflare)

Runs on Cloudflare Workers with a D1 database. The live site on cPanel is not affected by anything in this folder.

## Run locally

```bash
cd v2
npm install
npx wrangler d1 migrations apply meezab-z --local
npx astro dev --port 4321
```

Local D1 data lives in `.wrangler/` (not committed). The admin area is open in dev mode only (`astro dev`), signed in as `dev@localhost`.

## What is where

| Area | Path |
|---|---|
| Public pages (old ones kept as HTML fragments) | `src/pages/`, `src/content-html/` |
| Products, news, careers (from D1) | `src/pages/products/`, `news/`, `careers/` |
| Inquiry form endpoint | `src/pages/api/inquiry.ts` |
| Admin dashboard | `src/pages/admin/` (protected by `src/middleware.ts`) |
| Database schema and seed | `migrations/` |
| Product data from the ABS KB | `src/data/products.kb.json` (seed: `node scripts/gen-seed.mjs`) |

Product text comes only from the ABS knowledge base. Products cannot be written in the dashboard.

## Going live (one time)

1. Create the database: `npx wrangler d1 create meezab-z`, then put the returned id into `wrangler.jsonc`.
2. Apply the schema: `npx wrangler d1 migrations apply meezab-z --remote`.
3. Protect the admin: in Cloudflare Zero Trust, add a self-hosted Access application for `/admin*` and `/api/admin*` on the site's domain, allow only the staff email addresses, and copy its **Application Audience (AUD) tag**.
4. Set these secrets/variables on the Worker (never commit them):

| Name | Needed for | Example |
|---|---|---|
| `CF_ACCESS_TEAM_DOMAIN` | Admin login (required) | `yourteam` (from `yourteam.cloudflareaccess.com`) |
| `CF_ACCESS_AUD` | Admin login (required) | the AUD tag from step 3 |
| `RESEND_API_KEY`, `NOTIFY_EMAIL_FROM`, `NOTIFY_EMAIL_TO` | Email alerts (optional) | Resend account and a verified sender |
| `WA_CLOUD_TOKEN`, `WA_PHONE_NUMBER_ID`, `NOTIFY_WA_TO`, `WA_TEMPLATE_NAME`, `WA_TEMPLATE_LANG` | WhatsApp alerts (optional) | WhatsApp Cloud API with an approved template that has one text variable |

If `CF_ACCESS_TEAM_DOMAIN` or `CF_ACCESS_AUD` is missing, every admin request is refused (503). The email and WhatsApp alert code has not been tested with real accounts.

For local tests of alerts, put the same names in `v2/.dev.vars` (ignored by git).

## Rules

- Everything is sharp and rectangular. No pills or rounded corners (`public/assets/css/v2.css`).
- Product photos are hot-linked from the KB mirror on jsDelivr. Allowed in `img-src` in `src/layouts/Base.astro`, `src/layouts/Admin.astro` and `public/_headers`.
- Domain move: take a full cPanel backup and check the MX records first.
