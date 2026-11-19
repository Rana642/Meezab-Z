# Meezab Z. V2 work log

Newest at the bottom. Dates are 2026. Decisions come from the owner unless noted.

## 16 Nov — setup, audit, V2 start
- Compared the GitHub repo with the project folder (same). Cloned into `D:\Work\Projects\Meezab Z`.
- Rule set by the owner: the ABS knowledge base is the approved source for all product facts, claims, photos and literature. Nothing is added to the site before it is approved in the KB.
- Created `CLAUDE.md`, `DESIGN.md` and memory notes. Found that the repo `*.html` files differ from `build.py` output, so `build.py` must never be run inside the repo.
- Code, visual and industry audit of the old site (11 open fixes: wording, unproven claims, unused PNGs, domain apex vs www, title dash bug, "Pakistan., currently").
- V2 decided: Astro 7 + Cloudflare Workers, D1, R2, Cloudflare Access; same repo, branch `v2`, folder `v2/`; live cPanel site untouched. Supabase not needed for 1–3 users.
- Ported all 21 old pages as HTML fragments, then built dynamic data: D1 schema (principals, products, news, jobs, contacts, inquiries, leads), 9 KB products, product pages in English and verified Urdu, News and Careers with empty states.
- Forms (contact, distributor) with honeypot, same-origin check, rate limits and consent; admin dashboard behind Cloudflare Access JWT checks (fail closed); email and WhatsApp alert code (off until secrets are set). Privacy page rewritten.
- Design requests: no pill shapes, everything sharp and rectangular; gradients instead of flat colours; slim nav (transparent over hero, white glass on scroll); principals removed from prominent places; hero shortened, then replaced by a full-width poultry image (A3/A4 prompts saved in the KB) with white text and no logo in the badge; trust panels moved below the hero.
- Commits on branch `v2`: "Add V2: Astro + Cloudflare site…" and "V2 design pass…". Branch pushed.

## 18 Nov — images, demo deploy, cut-outs, pages
- Demo deployed to Cloudflare: https://meezab-z-v2.takingmysoulhome.workers.dev (remote D1 created, schema and products applied, noindex on, admin returns 503 until Access is set up). Security headers added in middleware for server-rendered pages.
- Images everywhere with the GPT image API (key read at run time from graphics-studio): page heroes, CTA bands, problem cards, segment cards, lifestyle and science illustrations; laboratory look removed; real KB packshots used with relevance.
- GIFs: the API can output GIF; 8 loops made (heat stress, poor growth, water hygiene, feed storage, vaccination, brooding, eggs/layers, poultry), converted to animated WebP and swapped in lazily. Livestock, pets and aqua loops not made (OpenAI credits ran out).
- Product cut-outs: KB packshots have no transparency, so cut-outs were made from them (`scripts/cutout/`): white background and floor reflection removed, handle holes cleared by hand-set seeds, blue brochure photo keyed separately. Audited at 2x–3x on magenta; fixes for stray white pieces, label holes and a clipped can corner.
- Products page trimmed to: hero, "The full range" with large cut-out cards (3 columns, 380 px thumbnails, like the tadpharma.pk reference), CTA. The problem and area-of-health sections moved to the Solutions page.
- Solutions page: scene photo plus matched pack cut-outs per problem, new "Products by area of health" section.
- Careers: first job post "Area Sales Manager (ASM) – Faisalabad" (migration `0003`), job page with headings and lists, separate apply page `/careers/<slug>/apply` posting to `/api/inquiry` as `career_form` (CV link field; no file upload until R2 exists). Tested on the live site; the test rows were deleted.
- CSS/JS links now carry a build-time `?v=` because assets are cached for a year.
- Static files cannot be served stale any more; hard refresh no longer needed after deploys.

## 19 Nov — handoff
- Added `v2/HANDOFF.md`, this work log, `scripts/cutout/`, the job seed migration, and a pointer in `CLAUDE.md`.
- Committed everything from 18–19 Nov to branch `v2` (not pushed): commit "V2: images, GIF loops, product cut-outs…".
- Built the graphify knowledge graph (`graphify-out/`, 315 nodes, 14 communities) and committed it with `.graphifyignore`; added a graphify section to `CLAUDE.md`.
- `DESIGN.md` updated with a "V2 overrides" section (sharp edges, gradients, glass nav, photo heroes, large product cards) so it no longer contradicts V2.
