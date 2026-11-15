// Small shared UI helpers.
export const WA_NUMBER = '923336875033';
export const WA_URL = `https://wa.me/${WA_NUMBER}`;
export const waLink = (text: string) => `${WA_URL}?text=${encodeURIComponent(text)}`;

// Same WhatsApp glyph as the existing site header.
export const WA_GLYPH =
  '<svg class="wa-ic" viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C9 3 3.5 8.5 3.5 15.5c0 2.4.7 4.6 1.9 6.5L4 29l7.2-1.9c1.8 1 3.9 1.5 6 1.5 7 0 12.5-5.5 12.5-12.5S23 3 16 3zm0 22.8c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-4.3 1.1 1.1-4.2-.2-.4C5.7 19.3 5.2 17.4 5.2 15.5 5.2 9.6 10.1 4.8 16 4.8S26.8 9.6 26.8 15.5 21.9 25.8 16 25.8zm6-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-1.9-.9-3.1-1.6-4.4-3.7-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5 0-.1-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.2 3.4 5.3 4.7 2 .8 2.7.9 3.7.8.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4z"/></svg>';

export const CHECK_ICON =
  '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>';

export const PRINCIPAL_SHORT: Record<string, string> = { reefco: 'REEFCO', lexington: 'Lexington' };

export function principalBadge(slug: string, country: string, cert: string) {
  return `${PRINCIPAL_SHORT[slug] ?? slug} · ${country} · ${cert}`;
}

export function formatDate(value: string | null | undefined) {
  if (!value) return '';
  const d = new Date(value.includes('T') ? value : value.replace(' ', 'T') + 'Z');
  return isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function paragraphs(text: string | null | undefined): string[] {
  return (text ?? '').split(/\n{2,}/).map((s) => s.trim()).filter(Boolean);
}

export function esc(v: unknown): string {
  return String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// Product cards (same markup as /products), built from D1 rows joined with principals.
export function productCardsHTML(rows: any[]): string {
  return rows
    .map(
      (p) => `<a class="product-card reveal" href="/products/${esc(p.slug)}" data-cat="${esc(p.principal_slug)}">
  <span class="product-thumb"><img src="${esc(p.photo_url)}" alt="${esc(p.name)}" loading="lazy"></span>
  <span class="product-body">
    <span class="badge badge-${esc(p.principal_slug)}">${esc(principalBadge(p.principal_slug, p.country, p.certification))}</span>
    <span class="product-name">${esc(p.name)}</span>
    <span class="product-what">${esc(p.tagline)}</span>
    <span class="product-prob">${CHECK_ICON} ${esc(p.packing)}</span>
  </span>
  <span class="product-go">View product <span aria-hidden="true">→</span></span>
</a>`,
    )
    .join('');
}
