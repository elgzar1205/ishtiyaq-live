// Ishtiyaq Live — Agora RTC token server (Cloudflare Worker, free tier)
// Implements Agora AccessToken2 ("007") exactly as the official agora-token package:
// signing = HMAC(key=LE32(issueTs), data=cert) then HMAC(key=LE32(salt), data=signing)
// signature = HMAC(key=signing, data=signing_info); content = str(signature)+signing_info; zlib deflate + base64.
// Secrets (Cloudflare dashboard > Worker > Settings > Variables and Secrets):
//   AGORA_APP_ID, AGORA_CERT  (never put them in the code)

const ALLOWED_ORIGIN = 'https://elgzar1205.github.io';
const MAX_EXPIRE = 86400; // 24h cap

function u16(v) { const b = new Uint8Array(2); new DataView(b.buffer).setUint16(0, v, true); return b; }
function u32(v) { const b = new Uint8Array(4); new DataView(b.buffer).setUint32(0, v >>> 0, true); return b; }
function str(s) {
  const b = new TextEncoder().encode(s);
  const out = new Uint8Array(2 + b.length);
  out.set(u16(b.length), 0); out.set(b, 2);
  return out;
}
function cat(...parts) {
  const n = parts.reduce((a, p) => a + p.length, 0);
  const out = new Uint8Array(n);
  let o = 0; for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
}
async function hmac(key, data) {
  const k = await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', k, data));
}
async function deflate(bytes) {
  const cs = new CompressionStream('deflate');
  const stream = new Blob([bytes]).stream().pipeThrough(cs);
  return new Uint8Array(await new Response(stream).arrayBuffer());
}
function b64(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s);
}

async function buildToken(appId, cert, channel, expireSec) {
  const issueTs = Math.floor(Date.now() / 1000);
  const expire = issueTs + expireSec;               // absolute privilege expiry
  const saltArr = new Uint32Array(1);
  crypto.getRandomValues(saltArr);
  const salt = (saltArr[0] % 99999999) + 1;         // (1, 99999999)

  let signing = await hmac(u32(issueTs), new TextEncoder().encode(cert));
  signing = await hmac(u32(salt), signing);

  // RTC service (type 1), privileges in numeric order: join=1, audio=2, video=3, data=4; uid '' = any uid
  const privileges = cat(u16(4), u16(1), u32(expire), u16(2), u32(expire), u16(3), u32(expire), u16(4), u32(expire));
  const service = cat(u16(1), privileges, str(channel), str(''));

  const signingInfo = cat(str(appId), u32(issueTs), u32(expireSec), u32(salt), u16(1), service);
  const signature = await hmac(signing, signingInfo);
  const content = cat(str(signature), signingInfo);
  const compressed = await deflate(content);
  return '007' + b64(compressed);
}

function cors(extra) {
  return Object.assign({
    'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'no-store',
  }, extra || {});
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors() });
    if (url.pathname === '/' || url.pathname === '/health') {
      return new Response('ishtiyaq token ok', { headers: cors({ 'Content-Type': 'text/plain; charset=utf-8' }) });
    }
    if (url.pathname !== '/rtc-token') return new Response('not found', { status: 404, headers: cors() });
    try {
      const channel = (url.searchParams.get('channel') || '').trim();
      if (!/^[A-Za-z0-9 !#$%&()+,\-:;<=>.?@[\]^_{|}~]{1,63}$/.test(channel)) {
        return new Response(JSON.stringify({ error: 'bad channel' }), { status: 400, headers: cors({ 'Content-Type': 'application/json' }) });
      }
      let expire = parseInt(url.searchParams.get('expire') || '3600', 10);
      if (!isFinite(expire) || expire < 60) expire = 3600;
      expire = Math.min(expire, MAX_EXPIRE);
      const token = await buildToken(env.AGORA_APP_ID, env.AGORA_CERT, channel, expire);
      return new Response(JSON.stringify({ token, expire }), { headers: cors({ 'Content-Type': 'application/json' }) });
    } catch (e) {
      return new Response(JSON.stringify({ error: 'token failed' }), { status: 500, headers: cors({ 'Content-Type': 'application/json' }) });
    }
  }
};
