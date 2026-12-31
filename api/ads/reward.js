'use strict';
/* Verify a Pi rewarded ad before the client unlocks a practice decision.
   POST { adId } + Authorization: Bearer <Pi access token>
   - verifies the user via Pi Platform API GET /me (Bearer token)
   - verifies the ad via GET /ads_network/status/:adId (Server API Key)
   - unlocks only when mediator_ack_status === 'granted'
   Server API Key comes from env PI_SERVER_API_KEY only; never hardcoded,
   never logged. Tokens/keys are never logged or stored. */
const PI_API = 'https://api.minepi.com/v2';
const AD_ID_RE = /^[A-Za-z0-9._-]{8,200}$/;
const RATE_WINDOW_MS = 60 * 1000;
const RATE_MAX = 10; // per user+IP per minute
const rateHits = new Map(); // key -> [timestamps]
const usedAdIds = new Set(); // replay guard (per warm instance)

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}
function rateLimited(key, now) {
  const hits = (rateHits.get(key) || []).filter(t => now - t < RATE_WINDOW_MS);
  hits.push(now);
  rateHits.set(key, hits);
  if (rateHits.size > 5000) rateHits.clear();
  return hits.length > RATE_MAX;
}
async function fetchJson(url, headers) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    const r = await fetch(url, { headers, signal: ctrl.signal });
    let data = null;
    try { data = await r.json(); } catch (e) { /* non-JSON */ }
    return { status: r.status, data };
  } finally { clearTimeout(timer); }
}
function parseBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string' && req.body.length <= 4096) {
    try { return JSON.parse(req.body); } catch (e) { return null; }
  }
  return null;
}

async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { ok: false, error: 'method_not_allowed' });
  const serverKey = process.env.PI_SERVER_API_KEY;
  if (!serverKey) return send(res, 503, { ok: false, error: 'ads_not_configured' });

  const auth = String((req.headers && req.headers.authorization) || '');
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  if (!token || token.length < 10 || token.length > 4096) {
    return send(res, 401, { ok: false, error: 'missing_token' });
  }
  const body = parseBody(req);
  const adId = body && typeof body.adId === 'string' ? body.adId.trim() : '';
  if (!AD_ID_RE.test(adId)) return send(res, 400, { ok: false, error: 'invalid_ad_id' });
  if (usedAdIds.has(adId)) return send(res, 409, { ok: false, error: 'ad_already_used' });

  const ip = String((req.headers && (req.headers['x-forwarded-for'] || '')) || '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip, Date.now())) return send(res, 429, { ok: false, error: 'rate_limited' });

  let me;
  try {
    me = await fetchJson(PI_API + '/me', { Authorization: 'Bearer ' + token });
  } catch (e) { return send(res, 502, { ok: false, error: 'pi_unreachable' }); }
  const uid = me.data && typeof me.data.uid === 'string' ? me.data.uid : '';
  if (me.status !== 200 || !uid) return send(res, 401, { ok: false, error: 'invalid_token' });
  if (rateLimited('u:' + uid, Date.now())) return send(res, 429, { ok: false, error: 'rate_limited' });

  let ad;
  try {
    ad = await fetchJson(PI_API + '/ads_network/status/' + encodeURIComponent(adId),
      { Authorization: 'Key ' + serverKey });
  } catch (e) { return send(res, 502, { ok: false, error: 'pi_unreachable' }); }
  if (ad.status !== 200 || !ad.data || typeof ad.data !== 'object') {
    return send(res, 502, { ok: false, error: 'ad_verify_failed' });
  }
  // RewardedAdStatusDTO: { identifier, mediator_ack_status: granted|revoked|failed|null, ... }
  const status = ad.data.mediator_ack_status;
  const identifierOk = !ad.data.identifier || ad.data.identifier === adId;
  if (status !== 'granted' || !identifierOk) {
    return send(res, 403, { ok: false, error: 'ad_not_granted' });
  }
  usedAdIds.add(adId);
  if (usedAdIds.size > 10000) usedAdIds.clear();
  return send(res, 200, { ok: true, reward: 'practice' });
}

module.exports = handler;
module.exports._internals = { AD_ID_RE, rateLimited, parseBody, _reset() { rateHits.clear(); usedAdIds.clear(); } };
