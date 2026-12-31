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
ok(/Pi\.authenticate\(\['username'\]/.test(html), 'username scope only');
ok(/piInFlight/.test(html) && /30000/.test(html) && /10000/.test(html), 'one in-flight + 30s timeout + 10s cooldown');
ok(!/localStorage\.setItem\([^)]*pi/i.test(html), 'no Pi data in localStorage');
ok(html.includes('عينة تجريبية مُحاكاة') && html.includes('simulated sample'), 'simulated percentages disclosed ar+en');
ok(html.includes('لا توجد لوحة صدارة') || html.includes('no public leaderboard') || html.includes('مفيش لوحة صدارة عامة'), 'no fake leaderboard claim');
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
  console.log('ALL TESTS PASSED:', n, 'assertions');
})().catch(e => { console.error(e); process.exit(1); });

