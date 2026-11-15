# DESIGN.md — Meezab Z. International website

Design tokens and layout rules. Source: `:root` in `assets/css/style.css`. Keep this file and the CSS in sync.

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
- Radius: **16px** (`--radius`) for cards and panels. Buttons are pill-shaped (999px).
- Buttons: `.btn`, bold 700, 0.98rem, 13px × 22px padding, 2px border.
- Keep the page usable at phone width. Avoid horizontal scroll (`overflow-x: hidden` is set on body, but fix the cause, not the symptom).

## Accessibility
- Focus ring: 3px solid `--bright`, 2px offset.
- Skip link is present (`.skip`).
- Images need alt text.

## Content and voice
- Follow the locked rules in `CLAUDE.md` (importer and distributor, no product count, no "approved", no Urdu, WhatsApp as the main call to action).
- Product copy and claims come from the ABS knowledge base. Quote verbatim.

## Logo
- Use the official logo files from the ABS knowledge base (stacked, horizontal light, horizontal dark). Do not recolour or redraw.
