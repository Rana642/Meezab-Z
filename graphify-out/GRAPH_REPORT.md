# Graph Report - Meezab Z  (2026-11-19)

## Corpus Check
- Corpus is ~34,606 words - fits in a single context window. You may not need a graph.

## Summary
- 315 nodes · 589 edges · 14 communities (10 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.65)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Admin dashboard
- Old site builder (build.py)
- Project rules and docs
- Shared UI helpers
- Content pages (about, contact, distributors)
- Dependencies and config
- Home and principal pages
- Deploy and image scripts
- Inquiry alerts (email, WhatsApp)
- Access security middleware
- Cut-out runner
- Vercel headers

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
10. `V2 HANDOFF.md` - 12 edges

## Surprising Connections (you probably didn't know these)
- `Layout rules (1140px container, 16px radius, pill buttons)` --conceptually_related_to--> `Sharp rectangular design rule`  [AMBIGUOUS]
  DESIGN.md → v2/README-V2.md
- `V2 (Astro + Cloudflare) overview` --references--> `V2 HANDOFF.md`  [EXTRACTED]
  CLAUDE.md → v2/HANDOFF.md
- `jsDelivr hot-linked product photos` --conceptually_related_to--> `Content-Security-Policy in four places`  [INFERRED]
  v2/README-V2.md → CLAUDE.md
- `README.md (root, near empty)` --conceptually_related_to--> `CLAUDE.md project instructions`  [INFERRED]
  README.md → CLAUDE.md
- `V2 HANDOFF.md` --references--> `CLAUDE.md project instructions`  [EXTRACTED]
  v2/HANDOFF.md → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **V2 Cloudflare stack (Workers, D1, Access, R2 planned)** — v2_handoff_what_v2_is, v2_readme_v2_d1, v2_readme_v2_cloudflare_access, v2_handoff_demo_deploy [EXTRACTED 0.85]
- **KB-driven content governance** — claude_abs_knowledge_base, claude_locked_content_rules, v2_readme_v2_products_kb_json, design_logo [EXTRACTED 0.85]
- **V2 image and cut-out pipeline** — v2_handoff_image_workflow, v2_handoff_cutout_workflow, v2_readme_v2_jsdelivr [INFERRED 0.75]

## Communities (14 total, 4 thin omitted)

### Community 0 - "Admin dashboard"
Cohesion: 0.09
Nodes (37): nav, Props, dateOrNull(), httpsOrNull(), int(), shortDate(), slugify(), text() (+29 more)

### Community 1 - "Old site builder (build.py)"
Cohesion: 0.14
Nodes (38): complete_website(), cta_band(), doc(), eyebrow(), float_wa(), footer(), header(), icon() (+30 more)

### Community 2 - "Project rules and docs"
Cohesion: 0.07
Nodes (47): CLAUDE.md project instructions, ABS knowledge base (source of truth), Build and deploy (current site): minify CSS/JS, build.py (do not run in repo), Contact details and office location, Content-Security-Policy in four places, Git rules (branches main, live-version, v2), Known gaps (missing build prompt md, old path) (+39 more)

### Community 3 - "Shared UI helpers"
Cohesion: 0.08
Nodes (25): parseJSON(), CHECK_ICON, formatDate(), paragraphs(), PRINCIPAL_SHORT, WA_GLYPH, WA_NUMBER, WA_URL (+17 more)

### Community 4 - "Content pages (about, contact, distributors)"
Cohesion: 0.06
Nodes (24): ../content-html/about.html?raw, ../content-html/about.head.html?raw, ../content-html/contact.html?raw, ../content-html/contact.head.html?raw, ../content-html/distributors.html?raw, ../content-html/distributors.head.html?raw, ../content-html/float-wa.html?raw, ../content-html/footer.html?raw (+16 more)

### Community 5 - "Dependencies and config"
Cohesion: 0.11
Nodes (19): astro, @astrojs/cloudflare, wrangler, dependencies, astro@^7.4.12, @astrojs/cloudflare@^14.4.8, devDependencies, wrangler@^4.162.0 (+11 more)

### Community 6 - "Home and principal pages"
Cohesion: 0.10
Nodes (17): ../content-html/index.html?raw, ../content-html/index.head.html?raw, ../content-html/principal-lexington.html?raw, ../content-html/principal-lexington.head.html?raw, ../content-html/principal-reefco.html?raw, ../content-html/principal-reefco.head.html?raw, esc(), productCardsHTML() (+9 more)

### Community 7 - "Deploy and image scripts"
Cohesion: 0.12
Nodes (12): dir, headers, robots, env, GIF_JOBS, JOBS, names, queue (+4 more)

### Community 8 - "Inquiry alerts (email, WhatsApp)"
Cohesion: 0.21
Nodes (13): e, InquiryAlert, notificationStatus(), notifyNewInquiry(), sendEmail(), sendWhatsApp(), sourceLabel, summary() (+5 more)

### Community 10 - "Access security middleware"
Cohesion: 0.33
Nodes (7): accessKeys(), b64url(), decorate(), Jwk, onRequest, SECURITY_HEADERS, verifyAccessJwt()

## Ambiguous Edges - Review These
- `Layout rules (1140px container, 16px radius, pill buttons)` → `Sharp rectangular design rule`  [AMBIGUOUS]
  DESIGN.md · relation: conceptually_related_to
- `v2 robots.txt (disallow admin and api)` → `Demo deploy (workers.dev, noindex)`  [AMBIGUOUS]
  v2/public/robots.txt · relation: conceptually_related_to

## Knowledge Gaps
- **39 isolated node(s):** `../content-html/header.html?raw`, `../content-html/footer.html?raw`, `../content-html/float-wa.html?raw`, `../content-html/about.html?raw`, `../content-html/about.head.html?raw` (+34 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 141 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `astro` connect `Dependencies and config` to `Inquiry alerts (email, WhatsApp)`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **What connects `../content-html/header.html?raw`, `../content-html/footer.html?raw`, `../content-html/float-wa.html?raw` to the rest of the system?**
  _39 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Admin dashboard` be split into smaller, more focused modules?**
  _Cohesion score 0.08823529411764706 - nodes in this community are weakly interconnected._
- **Why does `all()` connect `Admin dashboard` to `Shared UI helpers`, `Home and principal pages`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `Old site builder (build.py)` be split into smaller, more focused modules?**
  _Cohesion score 0.13652482269503546 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Layout rules (1140px container, 16px radius, pill buttons)` and `Sharp rectangular design rule`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `v2 robots.txt (disallow admin and api)` and `Demo deploy (workers.dev, noindex)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._