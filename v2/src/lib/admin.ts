// Small helpers for the admin pages.
export const text = (f: FormData, key: string, max = 500) =>
  String(f.get(key) ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);

export const int = (f: FormData, key: string) => {
  const n = Number(f.get(key));
  return Number.isInteger(n) && n > 0 ? n : 0;
};

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

// Dates from <input type="date"> must look like YYYY-MM-DD.
export const dateOrNull = (v: string) => (/^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null);

// Only allow https links for image URLs (blocks javascript: and data: URLs).
export const httpsOrNull = (v: string) => (/^https:\/\/[^\s"'<>]+$/.test(v) ? v : null);

// wa.me needs an international number. Pakistani numbers starting with 0 get the 92 prefix.
export function waDigits(phone: string | null | undefined): string {
  const d = String(phone ?? '').replace(/\D/g, '');
  if (d.startsWith('00')) return d.slice(2);
  if (d.startsWith('0')) return '92' + d.slice(1);
  return d;
}

export const today = () => new Date().toISOString().slice(0, 10);

export function shortDate(value: string | null | undefined): string {
  if (!value) return '';
  return String(value).slice(0, 16).replace('T', ' ');
}
