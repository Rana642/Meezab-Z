# DESIGN.md — Meezab Z. International website

Design tokens and layout rules. Source: `:root` in `assets/css/style.css` (current site) and `v2/public/assets/css/v2.css` (V2, loaded after the old stylesheet). Keep this file and the CSS in sync.

**Two sets of rules:** the sections below describe the current live site. **V2 (`v2/`) overrides some of them; see "V2 overrides" at the end. If you work in `v2/`, the V2 section wins.**

## Colour tokens

| Token | Hex | Use |
|---|---|---|
| `--bright` | `#01B1AE` | Accent, focus outline, highlights |
| `--teal` | `#047887` | Primary buttons, links |
| `--deep` / `--ink` | `#03333B` | Headings, body text, footer |
| `--soft` | `#D3F0F0` | Light panels |
| `--wash` | `#F1FBFB` | Section backgrounds |
| `--white` | `#FFFFFF` | Page background |
| `--muted` | `#46707A` | Secondary text |
| `--line` | `#C5E8E8` | Borders and dividers |
| `--grad` | teal → deep, 135° | Hero and feature accents |

**Rule:** teal family and white only. No other colours, including no beige, cream, or warm tones.

Shadows: `--shadow` (large) and `--shadow-sm` (small), both tinted with `rgba(3,51,59,…)`.

## Typography
- Font: **Inter**, falling back to `system-ui`, Arial, sans-serif.
- Body: line-height 1.6, antialiased.
- Headings (h1–h4): colour `--deep`, weight 800, line-height 1.18, letter-spacing −0.01em.

## Layout
- Container max width: **1140px** (`--maxw`), padding 22px each side.
- Current site: radius **16px** (`--radius`) for cards and panels. Buttons are pill-shaped (999px). **Not in V2** (V2 is fully sharp, see below).
- Buttons: `.btn`, bold 700, 0.98rem, 13px × 22px padding, 2px border.
- Keep the page usable at phone width. Avoid horizontal scroll (`overflow-x: hidden` is set on body, but fix the cause, not the symptom).

## Accessibility
- Focus ring: 3px solid `--bright`, 2px offset.
- Skip link is present (`.skip`).
- Images need alt text.

## Content and voice
- Follow the locked rules in `CLAUDE.md` (importer and distributor, no product count, no "approved", WhatsApp as the main call to action; no Urdu on the current site, but V2 product pages show the verified Urdu text from the ABS KB).
- Product copy and claims come from the ABS knowledge base. Quote verbatim.

## Logo
- Use the official logo files from the ABS knowledge base (stacked, horizontal light, horizontal dark). Do not recolour or redraw.

## V2 overrides (`v2/`)
Source: `v2/public/assets/css/v2.css`. Owner decisions, 16–18 Nov 2026.
- **Sharp edges everywhere.** No pills, no rounded corners: buttons, badges, chips, tabs, cards, inputs and nav links are all rectangular. `v2.css` sets `border-radius: 0 !important` on everything. New V2 UI must stay sharp.
- **Gradients, not flat fills.** Panels, buttons, cards and the header use soft teal gradients (`--grad-light`, `--grad-wash`) with some transparency instead of hard solid colours. Palette is still teal family and white only.
- **Header:** slim. Transparent over the home hero, turns white glass (blur) after about 60 px of scroll. All nav and hero text over photos is pure white.
- **Hero:** full-width poultry photo that replaces the old teal hero (no frame, no dots, thin shade only). The logo is not repeated in the hero badge (it is in the nav). Trust panels sit below the hero.
- **Photos everywhere:** page heroes, CTA bands, problem and segment cards use photo banners (`.page-hero.has-photo`, `.cta-band.has-photo`), wired by `public/assets/js/page-photos.js` from `<body data-page>`. Without the file the teal gradient shows.
- **Image rules:** AI images are illustrative only (no text, logos, faces, products, no laboratory look; healthy animals only). Real KB packshots are never regenerated. Product cut-outs live in `public/assets/img/packs/<slug>.png`.
- **Product cards:** large (3 columns, 380 px thumbnails, cut-out filling the frame, soft teal-white gradient behind). Used on Home Top Sellers and the Products page.
- **Motion:** animated WebP loops swap in lazily on scroll; off for reduced motion and data saver.
- **Typography, colour tokens, focus ring and accessibility rules above still apply.**
