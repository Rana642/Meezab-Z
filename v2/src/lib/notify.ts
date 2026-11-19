// Best-effort alerts for new inquiries: email (Resend) and WhatsApp (Meta Cloud API).
// Both are optional. If the secrets are missing, nothing is sent and the inquiry is still saved.
// Neither provider has been tested with real accounts yet.
import { env } from 'cloudflare:workers';

export type InquiryAlert = {
  id: number;
  source: string;
  name: string;
  phone: string;
  city?: string | null;
  email?: string | null;
  message?: string | null;
  product_slug?: string | null;
};

const e = env as any;

export function notificationStatus() {
  return {
    email: Boolean(e.RESEND_API_KEY && e.NOTIFY_EMAIL_TO && e.NOTIFY_EMAIL_FROM),
    whatsapp: Boolean(e.WA_CLOUD_TOKEN && e.WA_PHONE_NUMBER_ID && e.NOTIFY_WA_TO && e.WA_TEMPLATE_NAME),
  };
}

const sourceLabel: Record<string, string> = {
  contact_form: 'Contact form',
  distributor_form: 'Distributor application', career_form: 'Job application',
  product_page: 'Product page',
  career_form: 'Career form',
  whatsapp: 'WhatsApp',
  other: 'Other',
};

function summary(a: InquiryAlert) {
  return [
    `New ${sourceLabel[a.source] ?? a.source} (#${a.id})`,
    `Name: ${a.name}`,
    `Phone: ${a.phone}`,
    a.city ? `City: ${a.city}` : null,
    a.email ? `Email: ${a.email}` : null,
    a.product_slug ? `Product: ${a.product_slug}` : null,
    a.message ? `Message: ${a.message}` : null,
  ]
    .filter(Boolean)
    .join('\n');
}

async function sendEmail(a: InquiryAlert): Promise<boolean> {
  if (!notificationStatus().email) return false;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${e.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: e.NOTIFY_EMAIL_FROM,
      to: String(e.NOTIFY_EMAIL_TO).split(',').map((s) => s.trim()).filter(Boolean),
      subject: `New ${sourceLabel[a.source] ?? 'inquiry'}: ${a.name}`,
      text: summary(a),
    }),
  });
  return res.ok;
}

// Business-initiated WhatsApp messages need an approved template with one text variable ({{1}}).
async function sendWhatsApp(a: InquiryAlert): Promise<boolean> {
  if (!notificationStatus().whatsapp) return false;
  const body = summary(a).replace(/\s*\n\s*/g, ' | ').slice(0, 900);
  const res = await fetch(`https://graph.facebook.com/v21.0/${e.WA_PHONE_NUMBER_ID}/messages`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${e.WA_CLOUD_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to: String(e.NOTIFY_WA_TO).replace(/\D/g, ''),
      type: 'template',
      template: {
        name: e.WA_TEMPLATE_NAME,
        language: { code: e.WA_TEMPLATE_LANG || 'en' },
        components: [{ type: 'body', parameters: [{ type: 'text', text: body }] }],
      },
    }),
  });
  return res.ok;
}

export async function notifyNewInquiry(a: InquiryAlert): Promise<{ email: boolean; whatsapp: boolean }> {
  const out = { email: false, whatsapp: false };
  try { out.email = await sendEmail(a); } catch { /* alerts must never break the form */ }
  try { out.whatsapp = await sendWhatsApp(a); } catch { /* same */ }
  return out;
}
