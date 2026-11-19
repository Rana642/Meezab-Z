// Protects /admin and /api/admin with Cloudflare Access.
// Cloudflare Access signs a JWT for every logged-in request. We verify the signature, audience,
// issuer and expiry ourselves. The request is refused if Access is not configured (fail closed).
import { defineMiddleware } from 'astro:middleware';
import { env } from 'cloudflare:workers';

type Jwk = JsonWebKey & { kid?: string };
let certCache: { at: number; keys: Jwk[] } | null = null;

function b64url(input: string): Uint8Array {
  const s = input.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(s.padEnd(Math.ceil(s.length / 4) * 4, '='));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

async function accessKeys(team: string): Promise<Jwk[]> {
  if (certCache && Date.now() - certCache.at < 60 * 60 * 1000) return certCache.keys;
  const res = await fetch(`https://${team}.cloudflareaccess.com/cdn-cgi/access/certs`);
  if (!res.ok) throw new Error('Could not load Access certificates');
  const data: any = await res.json();
  certCache = { at: Date.now(), keys: data.keys ?? [] };
  return certCache.keys;
}

async function verifyAccessJwt(token: string, team: string, aud: string): Promise<string | null> {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [h, p, sig] = parts;
  const header = JSON.parse(new TextDecoder().decode(b64url(h)));
  if (header.alg !== 'RS256') return null;
  const jwk = (await accessKeys(team)).find((k) => k.kid === header.kid);
  if (!jwk) return null;
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const valid = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64url(sig), new TextEncoder().encode(`${h}.${p}`));
  if (!valid) return null;
  const payload = JSON.parse(new TextDecoder().decode(b64url(p)));
  const now = Math.floor(Date.now() / 1000);
  if (typeof payload.exp !== 'number' || payload.exp < now) return null;
  if (typeof payload.nbf === 'number' && payload.nbf > now + 60) return null;
  const audiences = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
  if (!audiences.includes(aud)) return null;
  if (payload.iss !== `https://${team}.cloudflareaccess.com`) return null;
  return payload.email || payload.sub || null;
}

// Static files get these from public/_headers. Server-rendered pages do not, so they are added here.
const SECURITY_HEADERS: Record<string, string> = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'geolocation=(), microphone=(), camera=(), payment=(), usb=()',
  'Content-Security-Policy':
    "default-src 'self'; base-uri 'self'; object-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https://cdn.jsdelivr.net; frame-src https://www.openstreetmap.org; connect-src 'self'; form-action 'self'; frame-ancestors 'self'; upgrade-insecure-requests",
};

function decorate(res: Response): Response {
  try {
    for (const [k, v] of Object.entries(SECURITY_HEADERS)) res.headers.set(k, v);
    // Demo deploys (a workers.dev link for a client) must not be indexed. Remove DEMO_NOINDEX from wrangler.jsonc at launch.
    if ((env as any).DEMO_NOINDEX === '1') res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  } catch {
    // some responses have immutable headers; ignore
  }
  return res;
}

export const onRequest = defineMiddleware(async (context, next) => {
  const path = context.url.pathname;
  const isAdmin = path === '/admin' || path.startsWith('/admin/') || path.startsWith('/api/admin');
  if (!isAdmin) return decorate(await next());

  let email: string | null = null;
  if (import.meta.env.DEV) {
    email = 'dev@localhost'; // local development only
  } else {
    const team = String((env as any).CF_ACCESS_TEAM_DOMAIN ?? '').replace(/\.cloudflareaccess\.com$/, '');
    const aud = String((env as any).CF_ACCESS_AUD ?? '');
    if (!team || !aud) return decorate(new Response('Admin is not configured.', { status: 503 }));
    const token = context.request.headers.get('Cf-Access-Jwt-Assertion');
    if (!token) return decorate(new Response('Sign in required.', { status: 401 }));
    try {
      email = await verifyAccessJwt(token, team, aud);
    } catch {
      email = null;
    }
    if (!email) return decorate(new Response('Forbidden.', { status: 403 }));
  }

  // Block cross-site posts (the Access cookie is sent automatically by browsers).
  const method = context.request.method;
  if (method !== 'GET' && method !== 'HEAD') {
    const origin = context.request.headers.get('origin');
    if (!origin || origin !== context.url.origin) return decorate(new Response('Forbidden.', { status: 403 }));
  }

  (context.locals as any).adminEmail = email;
  const res = await next();
  res.headers.set('Cache-Control', 'no-store');
  res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return decorate(res);
});
