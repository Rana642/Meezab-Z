import type { APIRoute } from 'astro';
import { getDB } from '../../lib/db';
import { notifyNewInquiry } from '../../lib/notify';

export const prerender = false;

const SOURCES = ['contact_form', 'distributor_form', 'career_form'] as const;
const clean = (v: FormDataEntryValue | null, max: number) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}

export const POST: APIRoute = async ({ request }) => {
  // Same-origin only. A cross-site form post is rejected.
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return json({ ok: false, error: 'Request blocked.' }, 403);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: 'Invalid form.' }, 400);
  }

  // Honeypot: bots fill the hidden field. Pretend success and store nothing.
  if (clean(form.get('company_website'), 200)) return json({ ok: true });

  const source = clean(form.get('source'), 40) as (typeof SOURCES)[number];
  if (!SOURCES.includes(source)) return json({ ok: false, error: 'Invalid form.' }, 400);

  const name = clean(form.get('name'), 120);
  const phone = clean(form.get('phone'), 30);
  const city = clean(form.get('city'), 80);
  const email = clean(form.get('email'), 160);
  const message = clean(form.get('message'), 2000);
  const experience = clean(form.get('experience'), 40);
  const position = clean(form.get('position'), 160);
  const cvLink = clean(form.get('cv_link'), 300);
  const consent = form.get('consent') === 'on';

  const digits = phone.replace(/\D/g, '');
  if (name.length < 2) return json({ ok: false, error: 'Please enter your full name.' }, 400);
  if (digits.length < 7 || digits.length > 15) return json({ ok: false, error: 'Please enter a valid phone or WhatsApp number.' }, 400);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ ok: false, error: 'Please enter a valid email address.' }, 400);
  if (source === 'contact_form' && message.length < 3) return json({ ok: false, error: 'Please write your message.' }, 400);
  if (source === 'distributor_form' && city.length < 2) return json({ ok: false, error: 'Please enter your city or area.' }, 400);
  if (source === 'career_form' && city.length < 2) return json({ ok: false, error: 'Please enter your city.' }, 400);
  if (cvLink && !/^https?:\/\/\S+$/i.test(cvLink)) return json({ ok: false, error: 'The CV link must start with http:// or https://' }, 400);
  if (!consent) return json({ ok: false, error: 'Please tick the box to agree to us storing your details.' }, 400);

  const db = getDB();

  // Simple abuse limits: per phone number and overall.
  const perPhone: any = await db.prepare(`SELECT COUNT(*) AS c FROM inquiries WHERE phone = ? AND created_at > datetime('now','-10 minutes')`).bind(phone).first();
  const overall: any = await db.prepare(`SELECT COUNT(*) AS c FROM inquiries WHERE created_at > datetime('now','-10 minutes')`).first();
  if ((perPhone?.c ?? 0) >= 3 || (overall?.c ?? 0) >= 60) {
    return json({ ok: false, error: 'Too many requests. Please try again in a few minutes or message us on WhatsApp.' }, 429);
  }

  // Reuse the contact if the phone number is already known.
  let contactId: number;
  const existing: any = await db.prepare(`SELECT id, email FROM contacts WHERE phone = ? LIMIT 1`).bind(phone).first();
  if (existing) {
    contactId = existing.id;
    await db.prepare(`UPDATE contacts SET updated_at = datetime('now'), email = COALESCE(email, ?), city = COALESCE(city, ?) WHERE id = ?`).bind(email || null, city || null, contactId).run();
  } else {
    const ins = await db
      .prepare(`INSERT INTO contacts (name, phone, whatsapp, email, city, type, consent_at) VALUES (?, ?, ?, ?, ?, ?, datetime('now'))`)
      .bind(name, phone, phone, email || null, city || null, source === 'distributor_form' ? 'distributor' : source === 'career_form' ? 'candidate' : 'other')
      .run();
    contactId = ins.meta.last_row_id as number;
  }

  const fullMessage = [position ? `Position: ${position}` : '', experience ? `Experience: ${experience}` : '', cvLink ? `CV link: ${cvLink}` : '', message].filter(Boolean).join('\n\n');
  const inq = await db
    .prepare(`INSERT INTO inquiries (contact_id, source, name, phone, email, city, message) VALUES (?, ?, ?, ?, ?, ?, ?)`)
    .bind(contactId, source, name, phone, email || null, city || null, fullMessage || null)
    .run();
  const inquiryId = inq.meta.last_row_id as number;

  // A distributor application is a sales lead from the start.
  if (source === 'distributor_form') {
    await db.prepare(`INSERT INTO leads (contact_id, inquiry_id, stage, source) VALUES (?, ?, 'new', 'distributor_form')`).bind(contactId, inquiryId).run();
  }

  const sent = await notifyNewInquiry({ id: inquiryId, source, name, phone, city, email, message: fullMessage });
  if (sent.email || sent.whatsapp) {
    await db.prepare(`UPDATE inquiries SET notified_at = datetime('now') WHERE id = ?`).bind(inquiryId).run();
  }

  // Plain browser post without JavaScript: send the visitor to a thank-you page.
  if (!(request.headers.get('accept') ?? '').includes('application/json')) {
    return new Response(null, { status: 303, headers: { Location: '/thank-you' } });
  }
  return json({ ok: true });
};
