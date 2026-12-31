'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const L = require(path.join(root, 'logic.js'));
const SC = require(path.join(root, 'scenarios.js'));
const I18N = require(path.join(root, 'i18n.js'));
let n = 0; const ok = (c, m) => { assert(c, m); n++; };

// --- scenario bank ---
ok(SC.length === 60, '60 scenarios');
const cats = {};
SC.forEach(s => { cats[s.category] = (cats[s.category] || 0) + 1; });
ok(Object.keys(cats).length === 6 && Object.values(cats).every(v => v === 10), '6 categories x10: ' + JSON.stringify(cats));
SC.forEach(s => {
  ok(s.choices.length === 3, '3 choices #' + s.id);
  ok(s.choices.reduce((a, c) => a + c.simulatedPercent, 0) === 100, 'percents sum 100 #' + s.id);
  ok(Math.max(...s.choices.map(c => c.points)) === 10, 'has 10pt choice #' + s.id);
  ok(s.title.ar && s.title.en && s.situation.ar && s.situation.en && s.explanation.ar && s.explanation.en, 'bilingual #' + s.id);
  s.choices.forEach(c => ok(c.ar && c.en && [2,4,6,10].includes(c.points), 'choice shape #' + s.id));
});
ok(new Set(SC.map(s => s.id)).size === 60, 'unique ids');

// --- daily rotation ---
const d1 = new Date(2026, 11, 31), d2 = new Date(2027, 0, 1);
ok(L.scenarioIndexForDate(d1, 60) !== L.scenarioIndexForDate(d2, 60), 'scenario changes daily');
ok(L.scenarioIndexForDate(new Date(2026, 11, 31, 23, 59), 60) === L.scenarioIndexForDate(d1, 60), 'same day same scenario');
const seen = new Set();
for (let i = 0; i < 60; i++) seen.add(L.scenarioIndexForDate(new Date(2027, 0, 1 + i), 60));
ok(seen.size === 60, '60-day cycle covers all scenarios');

// --- streaks / totals ---
const ans = { '2026-12-29': {scenarioId:1,choice:0,points:10}, '2026-12-30': {scenarioId:2,choice:1,points:6}, '2026-12-31': {scenarioId:3,choice:2,points:4} };
ok(L.currentStreak(ans, '2026-12-31') === 3, 'streak 3');
ok(L.currentStreak(ans, '2027-01-01') === 3, 'streak survives before today answer');
ok(L.currentStreak(ans, '2027-01-02') === 0, 'streak breaks after missed day');
ok(L.bestStreak(ans) === 3, 'best streak');
ok(L.bestStreak({'2026-01-01':{points:1},'2026-01-03':{points:1},'2026-01-04':{points:1}}) === 2, 'best streak with gap');
const tot = L.totals(ans);
ok(tot.points === 20 && tot.played === 3 && tot.bestCalls === 1, 'totals');
ok(L.addDaysKey('2026-12-31', 1) === '2027-01-01', 'year rollover');
ok(L.parseKey('2026-02-30') === null && L.parseKey('x') === null, 'invalid keys rejected');

// --- sanitize (hostile localStorage) ---
const dirty = L.sanitizeState({ lang: 'xx', answers: {
  '2026-12-31': { scenarioId: 5, choice: 1, points: 999 },
  'bad': { scenarioId: 1, choice: 0, points: 10 },
  '2026-12-30': { scenarioId: 999, choice: 0, points: 10 },
  '2026-12-29': { scenarioId: 1, choice: 9, points: 10 },
  '2026-12-28': { scenarioId: 1, choice: 0, points: 'x' },
}}, 60);
ok(dirty.lang === 'ar', 'lang sanitized');
ok(Object.keys(dirty.answers).length === 1 && dirty.answers['2026-12-31'].points === 10, 'answers sanitized+clamped');
ok(L.sanitizeState(null, 60).lang === 'ar', 'null state');
ok(L.sanitizeState('<script>', 60).answers && true, 'string state');

// --- share text ---
ok(L.shareText('ar', SC[0], 0, 10, 3).includes('10/10'), 'share ar');
ok(L.shareText('en', SC[0], 0, 6, 2).includes('6/10'), 'share en');

// --- 51 Pi languages: list, RTL, UI keys, categories, scenario bank ---
const EXPECTED_CODES = ['ar','fa','af','id','ms','ca','cs','da','de','et','en','es','fil','fr','hr','it','ku','lv','lt','hu','nl','no','pl','pt','ru','ro','sq','sl','sk','fi','sv','sw','vi','tr','ur','el','bg','mk','sr','uk','ka','he','ne','hi','bn','ml','th','ko','ja','zh-CN','zh-TW'];
ok(I18N.languages.length === 51, 'exactly 51 languages');
ok(JSON.stringify(I18N.languages.map(x => x[0])) === JSON.stringify(EXPECTED_CODES), 'language codes match Pi list/order');
ok(new Set(EXPECTED_CODES).size === 51, 'unique language codes');
I18N.languages.forEach(([code, name, dir]) => {
  ok(name && name.trim().length > 0, 'native name ' + code);
  ok(dir === 'rtl' || dir === 'ltr', 'dir valid ' + code);
});
const rtl = I18N.languages.filter(x => x[2] === 'rtl').map(x => x[0]).sort();
ok(JSON.stringify(rtl) === JSON.stringify(['ar','fa','he','ku','ur']), 'RTL set = ar,fa,ku,ur,he: ' + rtl);
const UI_KEYS = ['name','tag','pi','piIn','streak','points','best','played','today','choose','yourScore','bestCall','goodCall','weakCall','sim','you','share','copied','next','shop','hist','emptyHist','how','howText','made','privacy','terms','piMissing','piFail','piWelcome','shareTpl','letters'];
const CAT_KEYS = ['pricing','inventory','customer','staff','supplier','marketing'];
EXPECTED_CODES.forEach(code => {
  const ui = I18N.ui[code] || {};
  UI_KEYS.forEach(k => {
    if (k === 'letters') ok(Array.isArray(ui.letters) && ui.letters.length === 3 && ui.letters.every(x => x && x.trim()), `ui letters ${code}`);
    else ok(typeof ui[k] === 'string' && ui[k].trim().length > 0, `ui key ${code}.${k}`);
  });
  ok(ui.shareTpl && ui.shareTpl.includes('{title}') && ui.shareTpl.includes('{points}') && ui.shareTpl.includes('{streak}'), 'shareTpl placeholders ' + code);
  const cats = I18N.cats[code] || {};
  CAT_KEYS.forEach(k => ok(typeof cats[k] === 'string' && cats[k].trim().length > 0, `cat ${code}.${k}`));
  if (code !== 'ar' && code !== 'en') {
    const rows = I18N.scenarios[code] || [];
    ok(rows.length === 60, '60 translated scenarios ' + code + ' got ' + rows.length);
    rows.forEach((row, i) => ok(Array.isArray(row) && row.length === 6 && row.every(x => typeof x === 'string' && x.trim().length > 0), `scenario ${code} #${i + 1} complete`));
  }
});
// translations must not be silent copies of English (spot guard, sim disclosure included)
['fa','de','ja','zh-CN','ur','he','sw','ka'].forEach(code => {
  ok(I18N.ui[code].sim !== I18N.ui.en.sim, 'sim disclosure localized ' + code);
  ok(I18N.scenarios[code][0][0] !== SC[0].title.en, 'scenario title localized ' + code);
});
// sanitize accepts any of the 51, rejects others
ok(L.sanitizeState({ lang: 'fa', answers: {} }, 60, EXPECTED_CODES).lang === 'fa', 'sanitize accepts fa');
ok(L.sanitizeState({ lang: 'zh-TW', answers: {} }, 60, EXPECTED_CODES).lang === 'zh-TW', 'sanitize accepts zh-TW');
ok(L.sanitizeState({ lang: 'xx', answers: {} }, 60, EXPECTED_CODES).lang === 'ar', 'sanitize rejects unknown lang');
ok(L.sanitizeState({ lang: 'fa', answers: {} }, 60).lang === 'ar', 'sanitize default list stays ar/en');

// --- security / honesty static checks on index.html ---
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8') + fs.readFileSync(path.join(root, 'app.js'), 'utf8')
  + fs.readFileSync(path.join(root, 'i18n.js'), 'utf8');
ok(!/createPayment|Pi\.createPayment/.test(html), 'NO Pi payment code anywhere');
ok(/piAccessToken/.test(html) && !/(localStorage|sessionStorage)[^\n]*[Tt]oken/.test(html), 'access token memory-only, never in web storage');
ok(!/console\.(log|info|warn|error)[^\n]*[Tt]oken/.test(html), 'access token never logged');
ok(/Pi\.authenticate\(\['username', 'payments'\]/.test(html), 'username+payments scopes like working Ayad Shop Pro');
ok(/piInFlight/.test(html) && /30000/.test(html) && /10000/.test(html), 'one in-flight + 30s timeout + 10s cooldown');
ok(!/localStorage\.setItem\([^)]*pi/i.test(html), 'no Pi data in localStorage');
ok(html.includes('عينة تجريبية مُحاكاة') && html.includes('simulated sample'), 'simulated percentages disclosed ar+en');
ok(html.includes('لوحة الصدارة العامة') && html.includes('Public leaderboard') && html.includes('/api/leaderboard'), 'real leaderboard UI wired ar+en');
ok(!html.includes('مفيش لوحة صدارة عامة') && !html.includes('no public leaderboard'), 'stale no-leaderboard claim removed');
ok(html.includes('id="langSelect"') && html.includes('i18n.js'), 'language picker + i18n bundle wired');
ok(/I18N\.ui\.en/.test(html) && /sc\.title\.en/.test(html), 'English fallback present for UI and scenarios');
ok(/Content-Security-Policy/.test(html) && /object-src 'none'/.test(html), 'CSP present');
ok(!/eval\(|innerHTML\s*=\s*[^'"]*\+/.test(html.replace(/innerHTML = html|innerHTML = keys|innerHTML = '<div class="empty">'/g, '')), 'no eval / raw user HTML injection');
ok(html.includes('esc('), 'escaping helper used');
['privacy.html', 'terms.html', 'README.md', 'assets/icon.svg'].forEach(f =>
  ok(fs.existsSync(path.join(root, f)), 'exists ' + f));
const priv = fs.readFileSync(path.join(root, 'privacy.html'), 'utf8');
const terms = fs.readFileSync(path.join(root, 'terms.html'), 'utf8');
ok(priv.includes('لا يُخزَّن') && priv.includes('never stored'), 'privacy token statement ar+en');
ok(terms.includes('مُحاكاة') && terms.includes('simulated sample'), 'terms simulated disclosure ar+en');


// --- rewarded ads: i18n keys en+ar, English fallback for the other 49 ---
const AD_KEYS = ['adPractice','adPracticeNote','practiceLabel','practiceDone','adLoading','adUnavailable','adPending','adSignInFirst','adVerifyFail','adNoPi'];
AD_KEYS.forEach(k => {
  ok(typeof I18N.ui.en[k] === 'string' && I18N.ui.en[k].trim(), 'ad ui en.' + k);
  ok(typeof I18N.ui.ar[k] === 'string' && I18N.ui.ar[k].trim(), 'ad ui ar.' + k);
});
ok(I18N.ui.en.adPracticeNote.includes('no Pi is paid'), 'ad note: no Pi paid (en)');
ok(html.includes('adPracticeBtn') && html.includes("Pi.Ads.showAd('rewarded')") && html.includes("Pi.Ads.isAdReady('rewarded')") && html.includes("Pi.Ads.requestAd('rewarded')"), 'rewarded ad flow wired');
ok(html.includes('ad_network') && html.includes('nativeFeaturesList'), 'ad_network feature check');
ok(html.includes('/api/ads/reward') && html.includes('AD_REWARDED') && html.includes('adPending'), 'server verify + pending-approval honesty');
ok(!/createPayment/.test(html), 'still no payment code after ads');
ok(priv.includes('Pi Ads') && priv.includes('مفيش Pi بيتدفع'), 'privacy ads disclosure ar+en');
ok(terms.includes('Pi ads') && terms.includes('no Pi is paid to users'), 'terms ads disclosure ar+en');

// --- practice isolation: never touches daily answers/streak/points/history ---
for (let ex = 0; ex < 60; ex++) {
  const idx = L.pickPracticeIndex(60, ex, () => 0.5);
  ok(idx !== ex && idx >= 0 && idx < 60, 'practice index differs from daily #' + ex);
}
ok(L.pickPracticeIndex(60, 0, () => 0) === 1, 'practice pick skips excluded at start');
ok(L.pickPracticeIndex(60, 59, () => 0.999) === 58, 'practice pick at end');
const before = JSON.stringify(ans);
let pr = L.createPractice(7);
ok(pr.choice === null, 'practice starts unanswered');
pr = L.answerPractice(pr, 2, 10);
ok(pr.choice === 2 && pr.points === 10, 'practice answer recorded in practice only');
ok(L.answerPractice(pr, 0, 2) === pr, 'practice one play per unlock');
ok(L.answerPractice(L.createPractice(3), 9, 10).choice === null, 'practice invalid choice rejected');
ok(JSON.stringify(ans) === before && L.totals(ans).points === 20 && L.currentStreak(ans, '2026-12-31') === 3,
  'daily answers/streak/points untouched by practice');

// --- backend /api/ads/reward validation (mock fetch + env) ---
const rewardHandler = require(path.join(root, 'api', 'ads', 'reward.js'));
function mockRes() {
  return { statusCode: 0, headers: {}, body: null,
    setHeader(k, v) { this.headers[k] = v; },
    end(b) { this.body = JSON.parse(b); } };
}
async function callReward(opts) {
  const res = mockRes();
  await rewardHandler({ method: opts.method || 'POST',
    headers: Object.assign({ authorization: 'Bearer test-token-123456' }, opts.headers || {}),
    body: opts.body }, res);
  return res;
}
(async () => {
  const realFetch = global.fetch;
  delete process.env.PI_SERVER_API_KEY;
  let r = await callReward({ body: { adId: 'ad_12345678' } });
  ok(r.statusCode === 503 && r.body.error === 'ads_not_configured', 'api 503 when key missing');
  process.env.PI_SERVER_API_KEY = 'test-server-key';
  r = await callReward({ method: 'GET', body: { adId: 'ad_12345678' } });
  ok(r.statusCode === 405, 'api POST only');
  r = await callReward({ body: { adId: 'bad id!' } });
  ok(r.statusCode === 400, 'api invalid adId rejected');
  r = await callReward({ body: { adId: 'ad_12345678' }, headers: { authorization: '' } });
  ok(r.statusCode === 401, 'api missing token rejected');
  // happy path: /me ok + ad granted
  const calls = [];
  global.fetch = async (url, opts) => {
    calls.push([url, opts.headers.Authorization]);
    if (url.endsWith('/me')) return { status: 200, json: async () => ({ uid: 'u1', username: 'mando1n' }) };
    return { status: 200, json: async () => ({ identifier: 'ad_12345678', mediator_ack_status: 'granted', mediator_granted_at: '2026-12-31T00:00:00Z', mediator_revoked_at: null }) };
  };
  rewardHandler._internals._reset();
  r = await callReward({ body: { adId: 'ad_12345678' } });
  ok(r.statusCode === 200 && r.body.ok === true && r.body.reward === 'practice', 'api granted unlocks practice');
  ok(calls[0][1] === 'Bearer test-token-123456' && calls[1][1] === 'Key test-server-key', 'api auth headers correct');
  ok(calls[1][0].includes('/ads_network/status/ad_12345678'), 'api verifies ad status endpoint');
  r = await callReward({ body: { adId: 'ad_12345678' } });
  ok(r.statusCode === 409, 'api replay of same adId rejected');
  // not granted
  global.fetch = async (url) => url.endsWith('/me')
    ? { status: 200, json: async () => ({ uid: 'u1' }) }
    : { status: 200, json: async () => ({ identifier: 'ad_87654321', mediator_ack_status: 'failed' }) };
  r = await callReward({ body: { adId: 'ad_87654321' } });
  ok(r.statusCode === 403 && r.body.error === 'ad_not_granted', 'api non-granted ad rejected');
  // bad token
  global.fetch = async () => ({ status: 401, json: async () => ({ error: 'unauthorized' }) });
  r = await callReward({ body: { adId: 'ad_11112222' } });
  ok(r.statusCode === 401, 'api invalid token rejected');
  global.fetch = realFetch;
  delete process.env.PI_SERVER_API_KEY;

  // --- leaderboard API (mock Pi /me + fake Upstash Redis REST) ---
  const LB_KEYS = ['lbTitle','lbRefresh','lbLoading','lbEmpty','lbSignIn','lbUnavailable','lbNote','lbJoined','lbRank','piTimeout','piError','piCooldown'];
  LB_KEYS.forEach(k => {
    ok(typeof I18N.ui.en[k] === 'string' && I18N.ui.en[k].trim(), 'lb ui en.' + k);
    ok(typeof I18N.ui.ar[k] === 'string' && I18N.ui.ar[k].trim(), 'lb ui ar.' + k);
  });
  ok(html.includes('piErrorText') && html.includes("finish(null, 'timeout')") && html.includes('piCooldown'), 'auth diagnostics: error text + timeout + cooldown toast');
  ok(priv.includes('لوحة الصدارة العامة') && priv.includes('Public leaderboard') && priv.includes('Upstash'), 'privacy leaderboard disclosure ar+en');
  ok(terms.includes('لوحة الصدارة العامة فهي حقيقية') && terms.includes('leaderboard, however, is real'), 'terms leaderboard disclosure ar+en');

  const lbHandler = require(path.join(root, 'api', 'leaderboard.js'));
  const LI = lbHandler._internals;
  ok(LI.nextStreak('2026-12-30', 4, '2026-12-31', '2026-12-30') === 5, 'streak continues from yesterday');
  ok(LI.nextStreak('2026-12-28', 4, '2026-12-31', '2026-12-30') === 1, 'streak resets after gap');
  ok(LI.nextStreak(null, 0, '2026-12-31', '2026-12-30') === 1, 'streak starts at 1');
  ok(LI.sanitizeUsername('bad name!<script>') === 'badnamescript', 'username sanitized');
  // server scenario index matches client rotation for the same calendar day
  const probe = new Date(Date.UTC(2026, 11, 31, 12, 0));
  ok(LI.scenarioIndexForUtcDay(probe, 60) === L.scenarioIndexForDate(new Date(2026, 11, 31), 60), 'server scenario = client scenario same day');
  ok(LI.utcDayKey(probe) === '2026-12-31', 'utc day key');

  async function callLb(opts) {
    const res = mockRes();
    await lbHandler({ method: opts.method || 'GET',
      headers: Object.assign({}, opts.token ? { authorization: 'Bearer ' + opts.token } : {}, opts.headers || {}),
      body: opts.body }, res);
    return res;
  }
  // unconfigured -> 503, no fake data
  delete process.env.UPSTASH_REDIS_REST_URL; delete process.env.UPSTASH_REDIS_REST_TOKEN;
  delete process.env.KV_REST_API_URL; delete process.env.KV_REST_API_TOKEN;
  r = await callLb({});
  ok(r.statusCode === 503 && r.body.error === 'leaderboard_not_configured', 'lb 503 when redis env missing');
  r = await callLb({ method: 'POST', token: 'test-token-123456', body: { choice: 1 } });
  ok(r.statusCode === 503, 'lb POST 503 when unconfigured');

  // fake redis
  const store = { kv: new Map(), hash: new Map(), zset: new Map() };
  function redisCmd(cmd) {
    const [op, key] = cmd;
    if (op === 'SET') { // SET k v NX EX s
      if (store.kv.has(key)) return null;
      store.kv.set(key, cmd[2]); return 'OK';
    }
    if (op === 'HGETALL') {
      const h = store.hash.get(key) || {}; const flat = [];
      Object.keys(h).forEach(k => flat.push(k, h[k])); return flat;
    }
    if (op === 'HMSET') {
      const h = store.hash.get(key) || {};
      for (let i = 2; i + 1 < cmd.length; i += 2) h[cmd[i]] = cmd[i + 1];
      store.hash.set(key, h); return 'OK';
    }
    if (op === 'ZADD') { store.zset.set(cmd[3], Number(cmd[2])); return 1; }
    if (op === 'ZREVRANGE') {
      const sorted = [...store.zset.entries()].sort((a, b) => b[1] - a[1]);
      const flat = []; sorted.forEach(([m, s]) => flat.push(m, String(s))); return flat;
    }
    if (op === 'ZREVRANK') {
      const sorted = [...store.zset.entries()].sort((a, b) => b[1] - a[1]).map(e => e[0]);
      const i = sorted.indexOf(cmd[2]); return i === -1 ? null : i;
    }
    throw new Error('fake redis unknown ' + op);
  }
  process.env.UPSTASH_REDIS_REST_URL = 'https://fake-redis.example';
  process.env.UPSTASH_REDIS_REST_TOKEN = 'fake-redis-token';
  const users = { 'tok-mando-123456': { uid: 'u-mando', username: 'mando1n' },
                  'tok-aya-1234567': { uid: 'u-aya', username: 'aya' } };
  global.fetch = async (url, opts) => {
    if (url.endsWith('/me')) {
      const tok = String(opts.headers.Authorization || '').replace('Bearer ', '');
      const u = users[tok];
      return u ? { status: 200, json: async () => u } : { status: 401, json: async () => ({}) };
    }
    if (url === 'https://fake-redis.example/pipeline') {
      ok(opts.headers.Authorization === 'Bearer fake-redis-token', 'redis auth header');
      const cmds = JSON.parse(opts.body);
      return { status: 200, json: async () => cmds.map(c => ({ result: redisCmd(c) })) };
    }
    throw new Error('unexpected fetch ' + url);
  };
  lbHandler._internals._reset();
  // empty board, public GET
  r = await callLb({});
  ok(r.statusCode === 200 && r.body.ok && r.body.top.length === 0 && r.body.me === null, 'lb empty board honest');
  // bad token / bad choice
  r = await callLb({ method: 'POST', token: 'tok-unknown-1234', body: { choice: 1 } });
  ok(r.statusCode === 401, 'lb bad token rejected');
  r = await callLb({ method: 'POST', body: { choice: 1 } });
  ok(r.statusCode === 401, 'lb missing token rejected');
  r = await callLb({ method: 'POST', token: 'tok-mando-123456', body: { choice: 9 } });
  ok(r.statusCode === 400, 'lb invalid choice rejected');
  // server computes points; client-sent points/username ignored
  const todayIdx = LI.scenarioIndexForUtcDay(new Date(), 60);
  const bestChoice = SC[todayIdx].choices.findIndex(c => c.points === 10);
  r = await callLb({ method: 'POST', token: 'tok-mando-123456',
    body: { choice: bestChoice, points: 9999, username: 'hacker', streak: 99 } });
  ok(r.statusCode === 200 && r.body.points === 10 && r.body.total === 10 && r.body.days === 1 && r.body.streak === 1 && r.body.rank === 1,
    'lb server-computed points, client claims ignored: ' + JSON.stringify(r.body));
  // duplicate same UTC day idempotent (even different choice)
  const worstChoice = SC[todayIdx].choices.findIndex(c => c.points === Math.min(...SC[todayIdx].choices.map(c => c.points)));
  r = await callLb({ method: 'POST', token: 'tok-mando-123456', body: { choice: worstChoice } });
  ok(r.statusCode === 200 && r.body.duplicate === true && r.body.total === 10 && r.body.days === 1, 'lb duplicate day idempotent, no double count');
  // second player, lower score -> rank 2; board sorted; own rank via token
  r = await callLb({ method: 'POST', token: 'tok-aya-1234567', body: { choice: worstChoice } });
  ok(r.statusCode === 200 && r.body.rank === 2, 'lb second player rank 2');
  r = await callLb({ token: 'tok-aya-1234567' });
  ok(r.body.top.length === 2 && r.body.top[0].username === 'mando1n' && r.body.top[0].points === 10 &&
     r.body.top[1].username === 'aya' && r.body.me.rank === 2 && r.body.me.username === 'aya',
     'lb top sorted + own rank: ' + JSON.stringify(r.body));
  ok(!JSON.stringify(r.body).includes('u-mando'), 'lb does not leak uids');
  // streak: seed yesterday as lastDay, clear today's marker, resubmit
  const todayKey = LI.utcDayKey(new Date());
  const yKey = LI.utcDayKey(new Date(Date.now() - 86400000));
  store.kv.delete('mc:day:u-mando:' + todayKey);
  const h = store.hash.get('mc:user:u-mando');
  h.lastDay = yKey; h.streak = '4'; h.total = '40'; h.days = '4';
  store.zset.set('u-mando', 40);
  r = await callLb({ method: 'POST', token: 'tok-mando-123456', body: { choice: bestChoice } });
  ok(r.body.streak === 5 && r.body.total === 50 && r.body.days === 5, 'lb streak continues across UTC days: ' + JSON.stringify(r.body));
  global.fetch = realFetch;
  delete process.env.UPSTASH_REDIS_REST_URL; delete process.env.UPSTASH_REDIS_REST_TOKEN;
  console.log('ALL TESTS PASSED:', n, 'assertions');
})().catch(e => { console.error(e); process.exit(1); });

