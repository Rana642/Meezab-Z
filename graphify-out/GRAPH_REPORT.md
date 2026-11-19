# Graph Report - Meezab Z  (2026-11-19)

## Corpus Check
- Corpus is ~35,303 words - fits in a single context window. You may not need a graph.

## Summary
- 334 nodes · 611 edges · 15 communities (10 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.75)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Project rules and docs
- Admin dashboard
- Home pages and shared UI
- Old site builder (build.py)
- Content pages (about, contact, distributors)
- Dependencies and config
- Deploy and image scripts
- Inquiry alerts (email, WhatsApp)
- Access security middleware
- V2 setup guide
- Cut-out runner
- Vercel headers
- Live site robots.txt

## God Nodes (most connected - your core abstractions)
1. `page_home()` - 16 edges
2. `main()` - 16 edges
3. `all()` - 16 edges
4. `doc()` - 15 edges
5. `CLAUDE.md project instructions` - 14 edges
6. `eyebrow()` - 13 edges
7. `icon()` - 12 edges
8. `cta_band()` - 12 edges
9. `first()` - 12 edges
10. `v2/HANDOFF.md status on 19 Nov 2026` - 12 edges

## Surprising Connections (you probably didn't know these)
- `V2 architecture: Astro 7 + Cloudflare Workers + D1` --semantically_similar_to--> `V2 (Astro + Cloudflare)`  [INFERRED] [semantically similar]
  v2/HANDOFF.md → CLAUDE.md
- `v2 robots.txt (disallow admin and api)` --conceptually_related_to--> `Demo deploy (workers.dev, noindex)`  [AMBIGUOUS]
  v2/public/robots.txt → v2/HANDOFF.md
- `products.kb.json product data` --references--> `ABS knowledge base (source of truth)`  [EXTRACTED]
  v2/README-V2.md → CLAUDE.md
- `Still to do (6 items)` --references--> `Old HTML fragments in v2/src/content-html`  [EXTRACTED]
  v2/HANDOFF.md → CLAUDE.md
- `Owner design requests (sharp, gradients, poultry hero)` --rationale_for--> `V2 design overrides`  [EXTRACTED]
  v2/WORKLOG.md → DESIGN.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **V2 design overrides** — design_v2_sharp_edges, design_v2_gradients, design_v2_glass_nav, design_v2_photo_heroes, design_v2_large_product_cards [EXTRACTED 1.00]
- **Demo deploy setup** — v2_handoff_demo_deploy, v2_handoff_demo_noindex_flag, v2_handoff_cloudflare_access, v2_handoff_cache_busting [EXTRACTED 1.00]
- **V2 image and cut-out pipeline** — v2_handoff_image_workflow, v2_handoff_cutout_workflow, design_v2_image_rules, design_v2_motion [INFERRED 0.85]

## Communities (15 total, 5 thin omitted)

### Community 0 - "Project rules and docs"
Cohesion: 0.06
Nodes (56): CLAUDE.md project instructions, ABS knowledge base (source of truth), Build and deploy (current site): minify CSS/JS, build.py (do not run in repo), Contact details and office location, D1 product data from products.kb.json, Git rules (no commit unless asked, live-version branch), graphify knowledge graph rules (+48 more)

### Community 1 - "Admin dashboard"
Cohesion: 0.09
Nodes (37): nav, Props, dateOrNull(), httpsOrNull(), int(), shortDate(), slugify(), text() (+29 more)

### Community 2 - "Home pages and shared UI"
Cohesion: 0.05
Nodes (37): ../content-html/index.html?raw, ../content-html/index.head.html?raw, ../content-html/principal-lexington.html?raw, ../content-html/principal-lexington.head.html?raw, parseJSON(), CHECK_ICON, esc(), formatDate() (+29 more)

### Community 3 - "Old site builder (build.py)"
Cohesion: 0.14
Nodes (38): complete_website(), cta_band(), doc(), eyebrow(), float_wa(), footer(), header(), icon() (+30 more)

### Community 4 - "Content pages (about, contact, distributors)"
Cohesion: 0.05
Nodes (29): ../content-html/about.html?raw, ../content-html/about.head.html?raw, ../content-html/contact.html?raw, ../content-html/contact.head.html?raw, ../content-html/distributors.html?raw, ../content-html/distributors.head.html?raw, ../content-html/float-wa.html?raw, ../content-html/footer.html?raw (+21 more)

### Community 5 - "Dependencies and config"
Cohesion: 0.11
Nodes (19): astro, @astrojs/cloudflare, wrangler, dependencies, astro@^7.4.12, @astrojs/cloudflare@^14.4.8, devDependencies, wrangler@^4.162.0 (+11 more)

### Community 6 - "Deploy and image scripts"
Cohesion: 0.12
Nodes (12): dir, headers, robots, env, GIF_JOBS, JOBS, names, queue (+4 more)

### Community 7 - "Inquiry alerts (email, WhatsApp)"
Cohesion: 0.23
Nodes (13): e, InquiryAlert, notificationStatus(), notifyNewInquiry(), sendEmail(), sendWhatsApp(), sourceLabel, summary() (+5 more)

### Community 9 - "Access security middleware"
Cohesion: 0.29
Nodes (7): accessKeys(), b64url(), decorate(), Jwk, onRequest, SECURITY_HEADERS, verifyAccessJwt()

### Community 10 - "V2 setup guide"
Cohesion: 0.25
Nodes (8): v2 robots.txt (disallow admin and api), Admin dashboard, Email (Resend) and WhatsApp Cloud alerts, Cloudflare Access admin protection (503 if unset), Cloudflare D1 database (meezab-z), Inquiry form endpoint /api/inquiry, jsDelivr hot-linked product photos, Sharp rectangular design rule

## Ambiguous Edges - Review These
- `v2 robots.txt (disallow admin and api)` → `Demo deploy (workers.dev, noindex)`  [AMBIGUOUS]
  v2/public/robots.txt · relation: conceptually_related_to

## Knowledge Gaps
- **41 isolated node(s):** `../content-html/header.html?raw`, `../content-html/footer.html?raw`, `../content-html/float-wa.html?raw`, `../content-html/about.html?raw`, `../content-html/about.head.html?raw` (+36 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 143 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `astro` connect `Dependencies and config` to `Inquiry alerts (email, WhatsApp)`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **What connects `../content-html/header.html?raw`, `../content-html/footer.html?raw`, `../content-html/float-wa.html?raw` to the rest of the system?**
  _41 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Project rules and docs` be split into smaller, more focused modules?**
  _Cohesion score 0.05701754385964912 - nodes in this community are weakly interconnected._
- **Why does `all()` connect `Admin dashboard` to `Home pages and shared UI`, `Content pages (about, contact, distributors)`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `Admin dashboard` be split into smaller, more focused modules?**
  _Cohesion score 0.08823529411764706 - nodes in this community are weakly interconnected._
- **Should `Home pages and shared UI` be split into smaller, more focused modules?**
  _Cohesion score 0.05442176870748299 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `v2 robots.txt (disallow admin and api)` and `Demo deploy (workers.dev, noindex)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._