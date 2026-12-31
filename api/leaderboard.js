'use strict';
/* Merchant Call public leaderboard (real data only, no simulation).
   GET  /api/leaderboard            -> top 20 + own rank if Bearer token sent
   POST /api/leaderboard {choice}   -> Bearer Pi access token required.
        Server verifies the user via Pi Platform API GET /me, computes
        today's scenario (UTC day) and points itself from scenarios.js —
        client-sent points/streak/username are never trusted. One scored
        entry per user per UTC day (idempotent repeat returns existing).
   Storage: Upstash Redis REST. Env: UPSTASH_REDIS_REST_URL +
   UPSTASH_REDIS_REST_TOKEN (aliases KV_REST_API_URL / KV_REST_API_TOKEN).
   Missing env -> 503 leaderboard_not_configured. Tokens/keys never logged
   or stored. */
const SC = require('../scenarios.js');

const PI_API = 'https://api.minepi.com/v2';
const DAY_MS = 86400000;
const BOARD_KEY = 'mc:board';
const RATE_WINDOW_MS = 60 * 1000;
const RATE_MAX = 20;
const rateHits = new Map();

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
function redisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || process.env.STORAGE_KV_REST_API_URL || process.env.STORAGE_UPSTASH_REDIS_REST_URL || '';
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || process.env.STORAGE_KV_REST_API_TOKEN || process.env.STORAGE_UPSTASH_REDIS_REST_TOKEN || '';
  if (!/^https:\/\//.test(url) || !token) return null;
  return { url: url.replace(/\/+$/, ''), token };
}
async function fetchJson(url, opts) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    const r = await fetch(url, Object.assign({}, opts, { signal: ctrl.signal }));
    let data = null;
    try { data = await r.json(); } catch (e) { /* non-JSON */ }
    return { status: r.status, data };
  } finally { clearTimeout(timer); }
}
/* Run Redis commands through the Upstash REST pipeline endpoint.
   commands: array of arrays, e.g. [['HGETALL','mc:user:u1']].
   Returns array of results; throws on transport/Redis error. */
async function redis(cfg, commands) {
  const r = await fetchJson(cfg.url + '/pipeline', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + cfg.token, 'Content-Type': 'application/json' },
    body: JSON.stringify(commands),
  });
  if (r.status !== 200 || !Array.isArray(r.data)) throw new Error('redis_http_' + r.status);
  return r.data.map(item => {
    if (!item || item.error) throw new Error('redis_error');
    return item.result;
  });
}
function utcDayKey(date) {
  return date.getUTCFullYear() + '-' +
    String(date.getUTCMonth() + 1).padStart(2, '0') + '-' +
    String(date.getUTCDate()).padStart(2, '0');
}
/* Same rotation as logic.js scenarioIndexForDate, on the UTC calendar day. */
function scenarioIndexForUtcDay(date, count) {
  const dayNum = Math.floor(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) / DAY_MS);
  let n = dayNum % count;
  if (n < 0) n += count;
  return (n * 37) % count;
}
function nextStreak(lastDay, prevStreak, todayKey, yesterdayKey) {
  if (lastDay === todayKey) return Math.max(1, prevStreak || 1);
  if (lastDay === yesterdayKey) return (prevStreak || 0) + 1;
  return 1;
}
function sanitizeUsername(raw) {
  const u = String(raw || '').replace(/[^A-Za-z0-9_.\-]/g, '').slice(0, 40);
  return u || 'pioneer';
}
function parseHash(flat) {
  const out = {};
  if (Array.isArray(flat)) for (let i = 0; i + 1 < flat.length; i += 2) out[flat[i]] = flat[i + 1];
  return out;
}
function publicRow(hash, fallbackScore) {
  return {
    username: sanitizeUsername(hash.username),
    points: Number(hash.total) || Number(fallbackScore) || 0,
    days: Number(hash.days) || 0,
    streak: Number(hash.streak) || 0,
  };
}
function bearerToken(req) {
  const auth = String((req.headers && req.headers.authorization) || '');
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  return (token.length >= 10 && token.length <= 4096) ? token : '';
}
async function verifyPiUser(token) {
  const me = await fetchJson(PI_API + '/me', { headers: { Authorization: 'Bearer ' + token } });
  const uid = me.data && typeof me.data.uid === 'string' ? me.data.uid : '';
  if (me.status !== 200 || !uid || uid.length > 128) return null;
  return { uid, username: sanitizeUsername(me.data.username) };
}
function parseBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string' && req.body.length <= 4096) {
    try { return JSON.parse(req.body); } catch (e) { return null; }
  }
  return null;
}

async function handleGet(req, res, cfg) {
  let flat;
  try {
    [flat] = await redis(cfg, [['ZREVRANGE', BOARD_KEY, '0', '49', 'WITHSCORES']]);
  } catch (e) { return send(res, 502, { ok: false, error: 'leaderboard_unavailable' }); }
  const entries = [];
  if (Array.isArray(flat)) for (let i = 0; i + 1 < flat.length; i += 2) entries.push([String(flat[i]), Number(flat[i + 1]) || 0]);
  let rows = [];
  if (entries.length) {
    try {
      const hashes = await redis(cfg, entries.map(([uid]) => ['HGETALL', 'mc:user:' + uid]));
      rows = entries.map(([uid, score], i) => Object.assign({ uid }, publicRow(parseHash(hashes[i]), score)));
    } catch (e) { return send(res, 502, { ok: false, error: 'leaderboard_unavailable' }); }
  }
  rows.sort((a, b) => b.points - a.points || b.days - a.days || b.streak - a.streak);
  const top = rows.slice(0, 20).map((r, i) => ({
    rank: i + 1, username: r.username, points: r.points, days: r.days, streak: r.streak,
  }));

  let me = null;
  const token = bearerToken(req);
  if (token) {
    let user = null;
    try { user = await verifyPiUser(token); } catch (e) { user = null; }
    if (user) {
      try {
        const [rank0, hashFlat] = await redis(cfg, [
          ['ZREVRANK', BOARD_KEY, user.uid],
          ['HGETALL', 'mc:user:' + user.uid],
        ]);
        const hash = parseHash(hashFlat);
        if (hash.username || rank0 !== null && rank0 !== undefined) {
          me = Object.assign(publicRow(hash, 0), {
            rank: (rank0 === null || rank0 === undefined) ? null : Number(rank0) + 1,
          });
        }
      } catch (e) { me = null; }
    }
  }
  return send(res, 200, { ok: true, top, me });
}

async function handlePost(req, res, cfg) {
  const token = bearerToken(req);
  if (!token) return send(res, 401, { ok: false, error: 'missing_token' });
  const body = parseBody(req);
  const choice = body ? body.choice : null;
  if (!Number.isInteger(choice) || choice < 0 || choice > 2) {
    return send(res, 400, { ok: false, error: 'invalid_choice' });
  }
  const ip = String((req.headers && req.headers['x-forwarded-for']) || '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip, Date.now())) return send(res, 429, { ok: false, error: 'rate_limited' });

  let user;
  try { user = await verifyPiUser(token); }
  catch (e) { return send(res, 502, { ok: false, error: 'pi_unreachable' }); }
  if (!user) return send(res, 401, { ok: false, error: 'invalid_token' });
  if (rateLimited('u:' + user.uid, Date.now())) return send(res, 429, { ok: false, error: 'rate_limited' });

  const now = new Date();
  const todayKey = utcDayKey(now);
  const yesterdayKey = utcDayKey(new Date(now.getTime() - DAY_MS));
  const scenario = SC[scenarioIndexForUtcDay(now, SC.length)];
  const points = scenario.choices[choice].points; // server-computed, never client-sent
  const userKey = 'mc:user:' + user.uid;
  const dayKey = 'mc:day:' + user.uid + ':' + todayKey;

  try {
    // Claim today's scored entry atomically; repeat same day is idempotent.
    const [claimed] = await redis(cfg, [['SET', dayKey, String(points), 'NX', 'EX', '172800']]);
    const [hashFlat] = await redis(cfg, [['HGETALL', userKey]]);
    const hash = parseHash(hashFlat);
    if (claimed !== 'OK') {
      const [rank0] = await redis(cfg, [['ZREVRANK', BOARD_KEY, user.uid]]);
      return send(res, 200, {
        ok: true, duplicate: true, day: todayKey,
        points: Number(hash.lastPoints) || 0,
        total: Number(hash.total) || 0, days: Number(hash.days) || 0,
        streak: Number(hash.streak) || 0,
        rank: (rank0 === null || rank0 === undefined) ? null : Number(rank0) + 1,
      });
    }
    const total = (Number(hash.total) || 0) + points;
    const days = (Number(hash.days) || 0) + 1;
    const streak = nextStreak(hash.lastDay, Number(hash.streak) || 0, todayKey, yesterdayKey);
    await redis(cfg, [
      ['HMSET', userKey,
        'username', user.username, 'total', String(total), 'days', String(days),
        'streak', String(streak), 'lastDay', todayKey,
        'lastPoints', String(points), 'lastChoice', String(choice)],
      ['ZADD', BOARD_KEY, String(total), user.uid],
    ]);
    const [rank0] = await redis(cfg, [['ZREVRANK', BOARD_KEY, user.uid]]);
    return send(res, 200, {
      ok: true, duplicate: false, day: todayKey, points, total, days, streak,
      rank: (rank0 === null || rank0 === undefined) ? null : Number(rank0) + 1,
    });
  } catch (e) {
    return send(res, 502, { ok: false, error: 'leaderboard_unavailable' });
  }
}

async function handler(req, res) {
  const cfg = redisConfig();
  if (!cfg) return send(res, 503, { ok: false, error: 'leaderboard_not_configured' });
  if (req.method === 'GET') return handleGet(req, res, cfg);
  if (req.method === 'POST') return handlePost(req, res, cfg);
  return send(res, 405, { ok: false, error: 'method_not_allowed' });
}

module.exports = handler;
module.exports._internals = {
  redisConfig, utcDayKey, scenarioIndexForUtcDay, nextStreak,
  sanitizeUsername, parseHash, _reset() { rateHits.clear(); },
};
