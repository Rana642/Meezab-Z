# V2 handoff (status on 19 Nov 2026)

Read this first if you are a new Claude session or a new machine. History of what was done is in `WORKLOG.md`. Also read the repo-root `CLAUDE.md` and `DESIGN.md`.

## Knowledge graph
**Which tool for what (owner decision, 19 Nov 2026):** use the **codebase-memory** MCP tools for code questions (who calls what, impact of a change, hotspots; index it first with `index_repository` on the repo root, project name `meezab-z`, it lives in the local cache and is not in git). Use **graphify** for everything else (docs, decisions, rules, how pieces relate).

`graphify-out/` (repo root) holds a graphify map of the code and docs (`graph.json`, `GRAPH_REPORT.md`). Query it with `graphify query "<question>"`; after big changes run `/graphify . --update`. Images and old HTML pages are excluded via `.graphifyignore`. On a new machine run `graphify claude install` once (it writes machine-specific hooks into `.claude/settings.json`, which is not committed).

## What V2 is
Astro 7 + Cloudflare Workers + D1 site in `v2/` (branch `v2`). The live cPanel site in the repo root is untouched. Products come only from the ABS KB (project "Ahmed Jahanzaib Shah — Meezab Z International"); see `src/data/products.kb.json`.

## Demo deploy (for the client)
- URL: https://meezab-z-v2.takingmysoulhome.workers.dev (worker `meezab-z-v2`, Cloudflare account of the owner, D1 `meezab-z`, id in `wrangler.jsonc`).
- Redeploy: `cd v2 && npm run deploy:demo` (build + noindex robots/headers + wrangler deploy). Needs `npx wrangler login` on the new machine.
- Demo is noindex on purpose (`DEMO_NOINDEX=1` in `wrangler.jsonc`). Remove it and use plain `astro build` + deploy at the real launch.
- Admin returns 503 until `CF_ACCESS_TEAM_DOMAIN` and `CF_ACCESS_AUD` are set (Cloudflare Access). Email/WhatsApp alerts are off until secrets are set. See `README-V2.md`.
- CSS/JS links carry a build-time `?v=` so browsers never serve stale files (assets are cached for a year).

## Local run
`cd v2 && npm install && npx wrangler d1 migrations apply meezab-z --local && npx astro dev --port 4321`.
Local D1 needs `migrations/0001`, `0002` (products) and `0003` (first job post). The remote D1 already has all three.

## Images (AI + real)
- Page heroes, CTA bands, problems, segments, life, science images are GPT-image generated (`scripts/gen-images.mjs`; reads the OpenAI key at run time from `D:\Work\Projects\graphics-studio\.env.local`, never copy the key into the repo). Rules: no text, logos, faces or products in AI images; real packshots are never regenerated.
- 8 animated loops (GIF made by the API, converted to animated WebP) in `public/assets/img/anim/`, swapped in lazily by `public/assets/js/page-photos.js`. Livestock, pets and aqua loops are NOT made yet (OpenAI credits ran out).
- Product cut-outs: `public/assets/img/packs/<slug>.png` are cut from the KB packshots (KB has no transparent versions). Scripts in `scripts/cutout/` (`cut_one.py` for white backgrounds with hand-set handle-hole seeds, `cut_reevit_e_se.py` for the blue brochure photo). They need Python with Pillow and read the KB URLs from `products.kb.json`. A new product needs its own cut-out and, for jerrycans, a hand-set hole seed.

## Pages and features done
Home (full-width poultry hero, glass nav, trust panels), About, Solutions (scene photo + matched pack cut-outs per problem, "Products by area of health"), Products (only hero, "The full range" with large cut-out cards, CTA), product pages (English + verified Urdu), News, Careers (first job: Area Sales Manager – Faisalabad), a separate apply page `/careers/<slug>/apply` that posts to `/api/inquiry` (`career_form`), contact and distributor forms, admin dashboard (inquiries, leads, contacts, products visibility, news, careers).

## Still to do
1. Cloudflare Access + secrets for the admin; email and WhatsApp alerts.
2. R2 for uploads (CV upload on the job form; news and job images); move packshots off jsDelivr.
3. Livestock, pets and aqua GIFs (OpenAI credits).
4. Solutions page problem-to-product mapping is from the old site; check it against the KB problem tags.
5. Replace remaining old HTML fragments and their non-KB blurbs; news/job delete in the admin.
6. Launch: cPanel backup, MX check, domain switch only with the owner's go-ahead. Remove demo noindex.
