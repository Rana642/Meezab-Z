# CLAUDE.md — Meezab Z. International website

Project instructions for Claude Code. Read this before changing anything.

## What this is
Static marketing website for **Meezab Z. International**, an importer and distributor (never "manufacturer") of veterinary and poultry products in Pakistan. No backend, database, or login. Deploys as static HTML (cPanel via `.htaccess`, Netlify/Vercel via `_headers` / `vercel.json`).

## Source of truth
- **Product facts, claims, photos, logos, colours, literature:** use the **ABS connector knowledge base**, project "Ahmed Jahanzaib Shah — Meezab Z International". Treat it as authentic and approved. Use `kb_get_brief` first and quote product claims verbatim from `kb_get_product`. Do not use other sources unless the user asks or the KB lacks the item, and say so first.
- **The `*.html` files in the repo are the real source of the live site.** `build.py` generated them first, but they were edited afterwards (CSP, canonical, og/twitter tags, JSON-LD, minified asset links). A test rebuild (16 Nov 2026) differed from all 21 pages, from `style.css` (68 lines) and from `main.js` (4 lines).
- **Do not run `py build.py` inside the repo folder.** It would overwrite those later changes and `README.md`. To run it safely, copy it with `assets/` to a scratch folder first.
- `build.py` writes `assets/css/style.css` and `assets/js/main.js` from strings inside it, so hand edits to those files are lost if it is ever run in place.

## Build and deploy (current site)
1. Edit the `*.html` files and `assets/css/style.css` / `assets/js/main.js` directly.
2. Minify CSS and JS after editing:
   - CSS: `npx clean-css-cli -o assets/css/style.min.css assets/css/style.css`
   - JS: `npx terser assets/js/main.js -c -m -o assets/js/main.min.js`
3. Pages reference the **`.min` files**. If you skip step 2, the change will not appear on the site.
4. Known bugs found in the repo HTML (not in `build.py`): the `<title>` on index lost its dash ("International  Science That Works."), and og:description reads "Pakistan., currently". Fix both when touching those pages.

## V2 (Astro + Cloudflare)
- **Start with `v2/HANDOFF.md`** (current status, demo deploy, image/cut-out workflow, to-do list).
- Lives in `v2/` on branch `v2`. See memory note `v2-stack-and-plan`. The root site is untouched by V2 work.
- Products, news and jobs are read from Cloudflare D1. Schema is in `v2/migrations/`. Product data comes from `v2/src/data/products.kb.json` (synced from the ABS KB); regenerate the seed with `node scripts/gen-seed.mjs`, then `npx wrangler d1 migrations apply meezab-z --local`.
- Run locally: `cd v2 && npx astro dev --port 4321`.
- V2 product photos are hot-linked from jsDelivr (KB asset mirror). `img-src` in `v2/src/layouts/Base.astro` and `v2/public/_headers` allows `https://cdn.jsdelivr.net`. Move them to R2 when the sync tooling is built.
- Old pages (home, solutions, etc.) are still raw HTML fragments in `v2/src/content-html/`. Their product blurbs and any dosage text are NOT from the KB and must be replaced.

## Locked content rules (from `build.py` header)
- Teal family and white only. No off-palette colours.
- Say "importer and distributor", never "manufacturer".
- Never state a product count.
- Never say "approved" or "Form-7".
- Use "Distributor(s)", never "Dealer(s)".
- No Urdu on the current site. The exception is V2: product pages show the approved Urdu text from the ABS KB next to the English brief (user decision, 16 Nov 2026). Copy Urdu word for word from the KB; never paraphrase.
- Poultry-led, but never poultry-bound. Honest stats only.
- WhatsApp is the primary call to action.

## Security rules
- A Content-Security-Policy is set in **four** places: a `<meta http-equiv>` tag in each page, plus `.htaccess`, `_headers`, and `vercel.json`.
- If you add any external script, font, image, map, or analytics tag, add its origin to the CSP in **all four** places, or the browser will block it.
- Current allowlist: `self`, `fonts.googleapis.com` (CSS), `fonts.gstatic.com` (fonts), `openstreetmap.org` (contact map iframe), `img-src 'self' data:`.
- Product and og images are local.

## SEO and domain
- The code uses the **apex** domain `https://meezabz.com` everywhere (119 references, zero `www`). `build.py` uses `www.meezabz.com` in its `WEBSITE` constant, so the two disagree. Confirm the live domain before changing anything.
- The base URL is hard-coded in `sitemap.xml`, `robots.txt`, every page's canonical, og:url, og:image, and twitter:image, and the JSON-LD. Change all of them together, then regenerate with `build.py`.
- Office coordinates: 30.228898, 71.517139.

## Contact details (from `build.py`)
- Phone: 061-2111031
- WhatsApp: +92 333 6875033 (`https://wa.me/923336875033`)
- Email: info@meezabz.com
- Address: Bukhari, M.A. Jinnah Road, Gulraiz Town, Multan 60000, Pakistan
- Hours: Mon–Sat, 9:00 AM – 6:00 PM

## Local preview
- `.claude/launch.json` starts `.claude/serve.ps1` on port **8123** (name: "meezab").

## Known gaps
- `build.py` refers to `Meezab_Z_Website_Build_Prompt.md`, which is **not** in this repo. Locate it or ask the user before relying on it.
- The old project path `C:\Users\Abdul Ahad\Desktop\Meezab Z` appears in older notes. The current path is `D:\Work\Projects\Meezab Z`.

## Git
- Remote: `origin` → `https://github.com/Rana642/Meezab-Z.git`, branch `main`.
- Do not commit or push unless the user asks. Keep untracked folders `Posts-2026-10/` and `REEVIT E SE 150 MZI ,25-08-2026/` out of commits unless the user says otherwise.
- `live-version` is a separate branch that is live. Do not change it without asking.

See also: `DESIGN.md` for colours, type, and layout.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
