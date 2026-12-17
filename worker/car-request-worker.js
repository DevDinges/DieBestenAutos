/**
 * Die besten Autos — Car Request Cloudflare Worker (DSGVO-Clean & Spam-Protected)
 *
 * Bindings required in Cloudflare Dashboard / wrangler.toml:
 * - KV Namespace: RATE_LIMIT_KV
 * - Environment Variables (plain):
 *     GITHUB_OWNER = "<your-github-username>"
 *     GITHUB_REPO  = "CarDuel-requests"   (dedicated PRIVATE repo)
 * - Secrets:
 *     GITHUB_TOKEN    = "<fine-grained PAT with Issues: Read & write ONLY on CarDuel-requests>"
 *     RATE_LIMIT_SALT = "<random 32+ char secret string>"
 */

const ALLOWED_ORIGINS = new Set([
  'https://diebestenautos.de',
  'https://www.diebestenautos.de',
  // Keep legacy domain during transition; remove after cutover
  'https://autoduel.de',
  'https://www.autoduel.de'
]);

const MAX_REQUESTS_PER_HOUR = 3;
const MIN_COOLDOWN_SECONDS = 60;
const MIN_FILL_MS = 2000;
const MAX_BODY_BYTES = 4096;

function corsHeaders(origin) {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
}

function jsonResponse(data, status, origin, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders(origin),
      ...extraHeaders
    }
  });
}

function sanitizeField(val, maxLen) {
  if (typeof val !== 'string') return '';
  return val
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/```/g, "'''")
    .trim()
    .slice(0, maxLen);
}

async function hashIpDaily(ip, salt) {
  const utcDay = new Date().toISOString().slice(0, 10);
  const data = new TextEncoder().encode(`${ip}:${utcDay}:${salt || 'autoduel-default-salt'}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const devOrigin = env.ALLOWED_DEV_ORIGIN || '';
    const isAllowedOrigin = ALLOWED_ORIGINS.has(origin) || (devOrigin && origin === devOrigin);

    if (request.method === 'OPTIONS') {
      if (!isAllowedOrigin) return new Response('Forbidden', { status: 403 });
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (request.method !== 'POST') {
      return new Response('Method Not Allowed', { status: 405 });
    }

    if (!isAllowedOrigin) {
      return jsonResponse({ error: 'Origin not allowed' }, 403, origin || 'https://diebestenautos.de');
    }

    const rawText = await request.text();
    if (rawText.length > MAX_BODY_BYTES) {
      return jsonResponse({ error: 'Payload too large' }, 413, origin);
    }

    let payload;
    try {
      payload = JSON.parse(rawText);
    } catch {
      return jsonResponse({ error: 'Invalid JSON' }, 400, origin);
    }

    // Honeypot check: pretend success silently for bots
    if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
      return jsonResponse({ ok: true }, 200, origin);
    }

    const elapsedMs = Number(payload.elapsedMs) || 0;
    if (elapsedMs > 0 && elapsedMs < MIN_FILL_MS) {
      return jsonResponse({ error: 'Submitted too quickly' }, 400, origin);
    }

    const brand = sanitizeField(payload.brand, 60);
    const model = sanitizeField(payload.model, 80);
    const year = sanitizeField(payload.year, 30);
    const code = sanitizeField(payload.code, 40);
    const oemColor = sanitizeField(payload.oemColor, 60);
    const message = sanitizeField(payload.message, 500);
    const lang = sanitizeField(payload.lang, 5) || 'de';

    if (!brand || !model || !year) {
      return jsonResponse({ error: 'Brand, model, and year are required' }, 400, origin);
    }

    // DSGVO-clean hashed-IP rate limit via Cloudflare KV
    if (env.RATE_LIMIT_KV) {
      const clientIp = request.headers.get('CF-Connecting-IP') || 'unknown';
      const ipHash = await hashIpDaily(clientIp, env.RATE_LIMIT_SALT);
      const kvKey = `rl:${ipHash}`;
      const now = Date.now();
      const existing = await env.RATE_LIMIT_KV.get(kvKey, { type: 'json' });

      if (existing) {
        const secondsSinceLast = Math.floor((now - existing.lastAt) / 1000);
        if (secondsSinceLast < MIN_COOLDOWN_SECONDS) {
          return jsonResponse(
            { error: 'Please wait a minute before sending another request' },
            429,
            origin,
            { 'Retry-After': String(MIN_COOLDOWN_SECONDS - secondsSinceLast) }
          );
        }
        if (existing.count >= MAX_REQUESTS_PER_HOUR) {
          return jsonResponse(
            { error: 'Hourly request limit reached' },
            429,
            origin,
            { 'Retry-After': '3600' }
          );
        }
        await env.RATE_LIMIT_KV.put(
          kvKey,
          JSON.stringify({ count: existing.count + 1, lastAt: now }),
          { expirationTtl: 3600 }
        );
      } else {
        await env.RATE_LIMIT_KV.put(
          kvKey,
          JSON.stringify({ count: 1, lastAt: now }),
          { expirationTtl: 3600 }
        );
      }
    }

    if (!env.GITHUB_TOKEN || !env.GITHUB_OWNER || !env.GITHUB_REPO) {
      return jsonResponse({ error: 'Worker missing GitHub configuration' }, 500, origin);
    }

    const issueTitle = `[Car Request] ${brand} ${model} (${year})`;
    const issueBody = [
      '### Vehicle Request',
      `- **Brand:** ${brand}`,
      `- **Model:** ${model}`,
      `- **Year:** ${year}`,
      `- **Chassis / Code:** ${code || '—'}`,
      `- **Favourite OEM Color:** ${oemColor || '—'}`,
      `- **UI Language:** ${lang.toUpperCase()}`,
      '',
      '### Personal Message',
      message ? message : '_No message provided._'
    ].join('\n');

    const ghRes = await fetch(
      `https://api.github.com/repos/${env.GITHUB_OWNER}/${env.GITHUB_REPO}/issues`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${env.GITHUB_TOKEN}`,
          'Accept': 'application/vnd.github+json',
          'User-Agent': 'DieBestenAutos-CarRequest-Worker',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          title: issueTitle,
          body: issueBody,
          labels: ['car-request']
        })
      }
    );

    if (!ghRes.ok) {
      return jsonResponse({ error: 'Upstream issue creation failed' }, 502, origin);
    }

    return jsonResponse({ ok: true }, 201, origin);
  }
};
