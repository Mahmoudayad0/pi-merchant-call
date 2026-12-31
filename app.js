'use strict';
var L = window.MerchantLogic, SC = window.MERCHANT_SCENARIOS, I18N = window.MERCHANT_I18N;
var STORE_KEY = 'merchantCall.v1';
var AYAD_URL = 'https://ayadshoppro6857.pinet.com';
var LANGS = I18N.languages; // [code, nativeName, dir] x51
var LANG_CODES = LANGS.map(function(x){ return x[0]; });
var CAT_EMOJI = { pricing:'💰', inventory:'📦', customer:'🧑‍🤝‍🧑', staff:'👥', supplier:'🚚', marketing:'📣' };

function langMeta(code){
  for (var i = 0; i < LANGS.length; i++) if (LANGS[i][0] === code) return LANGS[i];
  return LANGS[10]; // en
}
function detectLang(){
  var prefs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language];
  for (var i = 0; i < prefs.length; i++) {
    var low = String(prefs[i] || '').trim().replace(/_/g, '-').toLowerCase();
    if (!low) continue;
    for (var j = 0; j < LANG_CODES.length; j++)
      if (LANG_CODES[j].toLowerCase() === low) return LANG_CODES[j];
    if (/^zh-(tw|hk|mo|hant)/.test(low)) return 'zh-TW';
    if (low === 'zh' || low.indexOf('zh-') === 0) return 'zh-CN';
    var primary = low.split('-')[0];
    var aliases = { tl:'fil', nb:'no', nn:'no', iw:'he', in:'id', ckb:'ku' };
    var code = aliases[primary] || primary;
    if (LANG_CODES.indexOf(code) !== -1) return code;
  }
  return 'en';
}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

var params = new URLSearchParams(location.search);
var previewMode = params.get('preview'); // in-memory only, never persisted
var hadSaved = false, state;
try {
  var rawSaved = localStorage.getItem(STORE_KEY);
  hadSaved = !!rawSaved;
  state = L.sanitizeState(JSON.parse(rawSaved || 'null'), SC.length, LANG_CODES);
} catch(e){ state = L.sanitizeState(null, SC.length, LANG_CODES); }
if (!hadSaved && !previewMode) state.lang = detectLang();

var today = new Date(), todayKey = L.dateKey(today);
var scenario = SC[L.scenarioIndexForDate(today, SC.length)];
if (previewMode) { // screenshot/demo state, memory only
  var answered = previewMode === 'result';
  if (previewMode === 'result' || previewMode === 'history') state.lang = 'ar';
  else if (LANG_CODES.indexOf(previewMode) !== -1) { state.lang = previewMode; answered = true; }
  if (params.get('answered') === '0') answered = false;
  if (params.get('answered') === '1') answered = true;
  for (var i = 6; i >= 1; i--) {
    var k = L.addDaysKey(todayKey, -i), sc = SC[L.scenarioIndexForDate(L.parseKey(k), SC.length)];
    state.answers[k] = { scenarioId: sc.id, choice: 1, points: [10,6,10,10,4,10][6-i] };
  }
  if (answered) {
    var bestIdx0 = scenario.choices.findIndex(function(c){return c.points===10;});
    state.answers[todayKey] = { scenarioId: scenario.id, choice: bestIdx0, points: 10 };
  }
}
function save(){ if (!previewMode) { try{ localStorage.setItem(STORE_KEY, JSON.stringify(state)); }catch(e){} } }

/* UI strings: selected language merged over English fallback. */
function t(){
  var base = I18N.ui.en || {}, over = I18N.ui[state.lang] || {}, out = {}, k;
  for (k in base) out[k] = base[k];
  for (k in over) if (over[k]) out[k] = over[k];
  if (!Array.isArray(out.letters) || out.letters.length !== 3) out.letters = ['A','B','C'];
  return out;
}
function catLabel(cat){
  var over = (I18N.cats[state.lang] || {})[cat];
  var base = (I18N.cats.en || {})[cat] || cat;
  return CAT_EMOJI[cat] + ' ' + (over || base);
}
/* Scenario text: ar/en from scenarios.js, other languages from i18n.js,
   per-string English fallback so a gap never breaks the game. */
function scRow(sc){
  var rows = I18N.scenarios[state.lang];
  return (rows && rows[sc.id - 1]) || null;
}
function scTitle(sc){ var r = scRow(sc); return (r && r[0]) || sc.title[state.lang] || sc.title.en; }
function scSituation(sc){ var r = scRow(sc); return (r && r[1]) || sc.situation[state.lang] || sc.situation.en; }
function scChoice(sc, i){ var r = scRow(sc); return (r && r[2 + i]) || sc.choices[i][state.lang] || sc.choices[i].en; }
function scExplain(sc){ var r = scRow(sc); return (r && r[5]) || sc.explanation[state.lang] || sc.explanation.en; }

var toastTimer;
function toast(msg, ms){ var el=document.getElementById('toast'); el.textContent=msg; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer=setTimeout(function(){el.classList.remove('show');}, ms || 3200); }

function buildLangSelect(){
  var sel = document.getElementById('langSelect');
  sel.innerHTML = LANGS.map(function(x){
    return '<option value="' + esc(x[0]) + '">' + esc(x[1]) + '</option>';
  }).join('');
  sel.value = state.lang;
}
function render(){
  var lang = state.lang, x = t(), meta = langMeta(lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = meta[2] === 'rtl' ? 'rtl' : 'ltr';
  document.title = x.name + ' — Merchant Call';
  document.getElementById('appName').textContent = x.name;
  document.getElementById('tagline').textContent = x.tag;
  document.getElementById('langSelect').value = lang;
  document.getElementById('lbStreak').textContent = x.streak;
  document.getElementById('lbPoints').textContent = x.points;
  document.getElementById('lbBest').textContent = x.best;
  document.getElementById('lbPlayed').textContent = x.played;
  document.getElementById('lbTitle').textContent = x.lbTitle;
  document.getElementById('lbRefresh').textContent = x.lbRefresh;
  document.getElementById('lbNote').textContent = x.lbNote;
  renderLeaderboard();
  document.getElementById('histTitle').textContent = x.hist;
  document.getElementById('howTitle').textContent = x.how;
  document.getElementById('howText').textContent = x.howText;
  document.getElementById('madeBy').textContent = x.made;
  document.getElementById('privacyLink').textContent = x.privacy;
  document.getElementById('termsLink').textContent = x.terms;
  var tot = L.totals(state.answers);
  document.getElementById('stStreak').textContent = L.currentStreak(state.answers, todayKey);
  document.getElementById('stPoints').textContent = tot.points;
  document.getElementById('stBest').textContent = L.bestStreak(state.answers);
  document.getElementById('stPlayed').textContent = tot.played;
  renderDaily(); renderHistory(); renderPiBtn(); renderPractice();
}
function renderDaily(){
  var x = t(), ans = state.answers[todayKey];
  var bestIdx = scenario.choices.findIndex(function(c){return c.points===10;});
  var html = '<div class="dayline"><span class="chip">' + esc(catLabel(scenario.category)) + '</span>' +
    '<span>' + esc(x.today) + ' · <span dir="ltr">' + esc(todayKey) + '</span></span></div>' +
    '<h2>' + esc(scTitle(scenario)) + '</h2><p class="situation">' + esc(scSituation(scenario)) + '</p>';
  if (!ans) html += '<p class="simlabel">' + esc(x.choose) + '</p>';
  scenario.choices.forEach(function(c, i){
    var cls = 'choice' + (ans && ans.choice === i ? ' picked' : '') + (ans && i === bestIdx ? ' best' : '');
    html += '<button type="button" class="' + cls + '" data-choice="' + i + '"' + (ans ? ' disabled' : '') + '>' +
      '<span class="letter">' + esc(x.letters[i]) + '</span><span>' + esc(scChoice(scenario, i)) + '</span></button>';
  });
  if (ans) {
    var verdict = ans.points >= 10 ? x.bestCall : (ans.points >= 6 ? x.goodCall : x.weakCall);
    html += '<div class="result"><div class="score"><div class="big">' + ans.points + '<small style="font-size:18px">/10</small></div>' +
      '<p><b style="color:var(--text)">' + esc(verdict) + '</b><br>' + esc(x.yourScore) + '</p></div>' +
      '<div class="explain">💡 ' + esc(scExplain(scenario)) + '</div>' +
      '<p class="simlabel">📊 ' + esc(x.sim) + '</p>';
    scenario.choices.forEach(function(c, i){
      html += '<div class="bar-row' + (ans.choice === i ? ' mine' : '') + '"><span>' + esc(x.letters[i]) +
        (ans.choice === i ? ' ✓' : '') + '</span><div class="bar"><i style="width:' + c.simulatedPercent + '%"></i></div>' +
        '<span>' + c.simulatedPercent + '%</span></div>';
    });
    html += '<div class="actions"><button type="button" class="cta" id="shareBtn">📤 ' + esc(x.share) + '</button>' +
      '<a class="ghost" href="' + AYAD_URL + '" target="_blank" rel="noopener">🏪 ' + esc(x.shop) + '</a></div>' +
      '<div class="actions"><button type="button" class="ghost" id="adPracticeBtn">' + esc(x.adPractice) + '</button></div>' +
      '<p class="simlabel" style="margin-top:10px">' + esc(x.adPracticeNote) + '</p>' +
      '<p class="countdown">' + esc(x.next) + ' <b id="countdown">--:--:--</b></p></div>';
  }
  document.getElementById('dailyCard').innerHTML = html;
  document.querySelectorAll('[data-choice]').forEach(function(btn){
    btn.addEventListener('click', function(){ answer(Number(btn.getAttribute('data-choice'))); });
  });
  var sb = document.getElementById('shareBtn');
  if (sb) sb.addEventListener('click', shareResult);
  var ab = document.getElementById('adPracticeBtn');
  if (ab) ab.addEventListener('click', watchRewardedAd);
  tickCountdown();
}
function answer(i){
  if (state.answers[todayKey]) return;
  state.answers[todayKey] = { scenarioId: scenario.id, choice: i, points: scenario.choices[i].points };
  save(); render();
  if (piAccessToken) submitLeaderboard(i);
  else toast(t().lbSignIn, 4500);
}
function shareResult(){
  var ans = state.answers[todayKey]; if (!ans) return;
  var tpl = t().shareTpl || '';
  var text = tpl.replace('{title}', scTitle(scenario))
    .replace('{points}', String(ans.points))
    .replace('{streak}', String(L.currentStreak(state.answers, todayKey)))
    + ' ' + location.origin + location.pathname;
  if (navigator.share) { navigator.share({ title: t().name, text: text }).catch(function(){}); }
  else if (navigator.clipboard) { navigator.clipboard.writeText(text).then(function(){ toast(t().copied); }); }
}
function renderHistory(){
  var keys = Object.keys(state.answers).sort().reverse().slice(0, 14);
  var el = document.getElementById('history');
  if (!keys.length) { el.innerHTML = '<div class="empty">' + esc(t().emptyHist) + '</div>'; return; }
  el.innerHTML = keys.map(function(k){
    var a = state.answers[k], sc = SC[a.scenarioId - 1];
    return '<div class="hist"><div>' + esc(scTitle(sc)) + '<small>' + esc(k) + ' · ' + esc(catLabel(sc.category)) +
      '</small></div><div class="pts">' + a.points + '/10</div></div>';
  }).join('');
}
function tickCountdown(){
  var el = document.getElementById('countdown'); if (!el) return;
  var ms = L.msUntilTomorrow(new Date()), s = Math.floor(ms / 1000);
  el.textContent = [Math.floor(s/3600), Math.floor(s%3600/60), s%60].map(function(n){return String(n).padStart(2,'0');}).join(':');
}
setInterval(tickCountdown, 1000);
document.getElementById('langSelect').addEventListener('change', function(e){
  if (LANG_CODES.indexOf(e.target.value) !== -1) { state.lang = e.target.value; save(); render(); }
});
buildLangSelect();

/* ---- Optional Pi sign-in: button-only, one attempt, timeout, cooldown.
        Access token lives in memory only (never stored or logged) so the
        rewarded-ad reward can be verified server-side. No payments ever. ---- */
var piInFlight = false, piCooldownUntil = 0, piUsername = null, piAccessToken = null;
try {
  var sess = JSON.parse(sessionStorage.getItem('merchantCall.piDisplay') || 'null');
  if (sess && sess.username && sess.exp > Date.now()) piUsername = String(sess.username).slice(0, 40);
} catch(e){}
function piSandbox(){
  try { return location.hostname === 'sandbox.minepi.com' ||
    new URLSearchParams(location.search).get('pi_sandbox') === '1' ||
    document.referrer.indexOf('sandbox.minepi.com') !== -1 ||
    Array.prototype.some.call(location.ancestorOrigins || [], function(o){ return o.indexOf('sandbox.minepi.com') !== -1; });
  } catch(e){ return false; }
}
function renderPiBtn(){
  var btn = document.getElementById('piBtn');
  btn.textContent = piUsername ? t().piIn + piUsername : t().pi;
}
/* Resolves to the in-memory access token, or null. Reuses the token from a
   sign-in earlier in this page session; otherwise runs the sign-in flow. */
/* Sanitized, truncated auth error text for display only — never includes
   any token (long token-like strings are stripped), never stored/logged. */
function piErrorText(err){
  var parts = [];
  try {
    if (err && typeof err === 'object') {
      if (err.code) parts.push(String(err.code));
      if (err.name && err.name !== 'Error') parts.push(String(err.name));
      if (err.message) parts.push(String(err.message));
      if (!parts.length && err.error) parts.push(String(err.error));
    } else if (err) parts.push(String(err));
  } catch(e){}
  var s = parts.join(' — ').replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/[A-Za-z0-9_\-]{32,}/g, '[…]').replace(/\s+/g, ' ').trim();
  return s.slice(0, 140);
}
function ensurePiAuth(){
  if (piAccessToken) return Promise.resolve(piAccessToken);
  if (!window.Pi) { toast(t().piMissing); return Promise.resolve(null); }
  if (piInFlight) return Promise.resolve(null);
  if (Date.now() < piCooldownUntil) {
    toast(t().piCooldown.replace('{s}', String(Math.ceil((piCooldownUntil - Date.now()) / 1000))));
    return Promise.resolve(null);
  }
  piInFlight = true;
  var btn = document.getElementById('piBtn'); btn.disabled = true;
  return new Promise(function(resolve){
    var settled = false;
    var timer = setTimeout(function(){ finish(null, 'timeout'); }, 30000);
    function finish(auth, errKind, err){
      if (settled) return; settled = true; clearTimeout(timer);
      piInFlight = false; btn.disabled = false;
      if (auth && auth.user && auth.user.username && auth.accessToken) {
        piUsername = String(auth.user.username).slice(0, 40);
        piAccessToken = String(auth.accessToken); // memory only
        try { sessionStorage.setItem('merchantCall.piDisplay', JSON.stringify({ username: piUsername, exp: Date.now() + 30*60*1000 })); } catch(e){}
        renderPiBtn(); toast(t().piWelcome + piUsername + ' 👋');
        resolve(piAccessToken);
        var ans = state.answers[todayKey];
        if (ans) submitLeaderboard(ans.choice); // join board with today's call
        else loadLeaderboard();
      } else {
        piCooldownUntil = Date.now() + 10000;
        if (errKind === 'timeout') toast(t().piTimeout, 7000);
        else {
          var detail = piErrorText(err);
          toast(detail ? t().piError + detail : t().piFail, 7000);
        }
        resolve(null);
      }
    }
    try {
      Pi.init({ version: '2.0', sandbox: piSandbox() });
      Pi.authenticate(['username', 'payments'], function(){ /* no payments in this app: nothing to complete */ })
        .then(function(auth){ finish(auth); })
        .catch(function(err){ finish(null, 'error', err); });
    } catch(e){ finish(null, 'error', e); }
  });
}
document.getElementById('piBtn').addEventListener('click', function(){ ensurePiAuth(); });

/* ---- Rewarded ad -> one extra practice decision (isolated from daily
        streak/points/history; reward verified on our server first). ---- */
var adInFlight = false, practice = null;
function withTimeout(promise, ms){
  return Promise.race([promise, new Promise(function(_, reject){
    setTimeout(function(){ reject(new Error('timeout')); }, ms);
  })]);
}
function renderPractice(){
  var el = document.getElementById('practiceCard'); if (!el) return;
  if (!practice) { el.hidden = true; el.innerHTML = ''; return; }
  var x = t(), sc = SC[practice.scenarioIndex];
  var bestIdx = sc.choices.findIndex(function(c){return c.points===10;});
  var done = practice.choice !== null;
  var html = '<div class="dayline"><span class="chip">🎬 ' + esc(x.practiceLabel) + '</span>' +
    '<span>' + esc(catLabel(sc.category)) + '</span></div>' +
    '<h2>' + esc(scTitle(sc)) + '</h2><p class="situation">' + esc(scSituation(sc)) + '</p>';
  sc.choices.forEach(function(c, i){
    var cls = 'choice' + (done && practice.choice === i ? ' picked' : '') + (done && i === bestIdx ? ' best' : '');
    html += '<button type="button" class="' + cls + '" data-practice-choice="' + i + '"' + (done ? ' disabled' : '') + '>' +
      '<span class="letter">' + esc(x.letters[i]) + '</span><span>' + esc(scChoice(sc, i)) + '</span></button>';
  });
  if (done) {
    html += '<div class="result"><div class="score"><div class="big">' + practice.points +
      '<small style="font-size:18px">/10</small></div><p>' + esc(x.practiceDone) + '</p></div>' +
      '<div class="explain">💡 ' + esc(scExplain(sc)) + '</div></div>';
  }
  el.innerHTML = html; el.hidden = false;
  el.querySelectorAll('[data-practice-choice]').forEach(function(btn){
    btn.addEventListener('click', function(){
      var i = Number(btn.getAttribute('data-practice-choice'));
      practice = L.answerPractice(practice, i, sc.choices[i].points); // no state/save: isolated
      renderPractice();
    });
  });
}
function unlockPractice(){
  var dailyIdx = SC.indexOf(scenario);
  practice = L.createPractice(L.pickPracticeIndex(SC.length, dailyIdx));
  renderPractice();
  var el = document.getElementById('practiceCard');
  if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function watchRewardedAd(){
  if (adInFlight) return;
  if (!window.Pi || !Pi.Ads || typeof Pi.Ads.showAd !== 'function') { toast(t().adNoPi); return; }
  adInFlight = true;
  var btn = document.getElementById('adPracticeBtn');
  if (btn) btn.disabled = true;
  function done(){ adInFlight = false; var b = document.getElementById('adPracticeBtn'); if (b) b.disabled = false; }
  ensurePiAuth().then(function(token){
    if (!token) { toast(t().adSignInFirst); done(); return null; }
    var features = (typeof Pi.nativeFeaturesList === 'function')
      ? withTimeout(Pi.nativeFeaturesList(), 10000).catch(function(){ return null; })
      : Promise.resolve(null);
    return features.then(function(list){
      if (Array.isArray(list) && list.indexOf('ad_network') === -1) { toast(t().adUnavailable); done(); return null; }
      toast(t().adLoading);
      var ready = (typeof Pi.Ads.isAdReady === 'function')
        ? withTimeout(Pi.Ads.isAdReady('rewarded'), 15000).catch(function(){ return null; })
        : Promise.resolve(null);
      return ready.then(function(r){
        var isReady = r && (r.ready === true || r.result === 'AD_READY' || r === true);
        if (!isReady && typeof Pi.Ads.requestAd === 'function') {
          return withTimeout(Pi.Ads.requestAd('rewarded'), 30000).catch(function(){ return null; });
        }
        return r;
      }).then(function(){
        return withTimeout(Pi.Ads.showAd('rewarded'), 180000);
      }).then(function(res){
        var result = res && (res.result || res.type);
        if (result !== 'AD_REWARDED') { toast(t().adUnavailable); done(); return null; }
        if (!res.adId) { toast(t().adPending); done(); return null; } // not approved yet: no unlock
        return fetch('/api/ads/reward', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
          body: JSON.stringify({ adId: String(res.adId) })
        }).then(function(r){ return r.json().catch(function(){ return null; }).then(function(data){
          if (r.ok && data && data.ok) unlockPractice();
          else if (data && data.error === 'ads_not_configured') toast(t().adPending);
          else toast(t().adVerifyFail);
          done();
        }); }).catch(function(){ toast(t().adVerifyFail); done(); });
      }).catch(function(){ toast(t().adUnavailable); done(); });
    });
  }).catch(function(){ toast(t().adUnavailable); done(); });
}
/* ---- Public leaderboard: real server data only. If the backend is not
        configured (503) the section shows one honest line, never fake rows.
        Score submission sends only the choice index; the server verifies
        the Pi user and computes points itself. ---- */
var lbState = { status: 'loading', top: [], me: null };
var lbSubmittedDay = null;
function renderLeaderboard(){
  var el = document.getElementById('lbBody'); if (!el) return;
  var x = t();
  if (lbState.status === 'unconfigured') {
    el.innerHTML = '<div class="empty">' + esc(x.lbUnavailable) + '</div>'; return;
  }
  if (lbState.status === 'loading') {
    el.innerHTML = '<div class="empty">' + esc(x.lbLoading) + '</div>'; return;
  }
  if (lbState.status === 'error') {
    el.innerHTML = '<div class="empty">' + esc(x.lbUnavailable) + '</div>'; return;
  }
  var medals = ['🥇', '🥈', '🥉'];
  var html = '';
  if (!lbState.top.length) html += '<div class="empty">' + esc(x.lbEmpty) + '</div>';
  lbState.top.forEach(function(r){
    var mine = lbState.me && lbState.me.username === r.username;
    html += '<div class="lb-row' + (r.rank === 1 ? ' top1' : '') + (mine ? ' me' : '') + '">' +
      '<span class="rank">' + (medals[r.rank - 1] || ('#' + r.rank)) + '</span>' +
      '<span class="who" dir="ltr">@' + esc(r.username) + (mine ? ' (' + esc(x.you) + ')' : '') +
      '<small>🔥 ' + r.streak + ' · ' + r.days + 'd</small></span>' +
      '<span class="pts">' + r.points + '</span></div>';
  });
  if (lbState.me && lbState.me.rank && lbState.me.rank > lbState.top.length) {
    html += '<div class="lb-row me"><span class="rank">#' + lbState.me.rank + '</span>' +
      '<span class="who" dir="ltr">@' + esc(lbState.me.username) + ' (' + esc(x.you) + ')' +
      '<small>🔥 ' + lbState.me.streak + ' · ' + lbState.me.days + 'd</small></span>' +
      '<span class="pts">' + lbState.me.points + '</span></div>';
  }
  if (!piAccessToken) html += '<p class="simlabel" style="margin-top:10px">' + esc(x.lbSignIn) + '</p>';
  el.innerHTML = html;
}
function loadLeaderboard(){
  if (previewMode) { lbState = { status: 'unconfigured', top: [], me: null }; renderLeaderboard(); return; }
  var headers = {};
  if (piAccessToken) headers.Authorization = 'Bearer ' + piAccessToken;
  fetch('/api/leaderboard', { headers: headers })
    .then(function(r){ return r.json().catch(function(){ return null; }).then(function(data){ return { r: r, data: data }; }); })
    .then(function(o){
      if (o.r.status === 503) lbState = { status: 'unconfigured', top: [], me: null };
      else if (o.r.ok && o.data && o.data.ok) lbState = { status: 'ok', top: o.data.top || [], me: o.data.me || null };
      else lbState = { status: 'error', top: [], me: null };
      renderLeaderboard();
    })
    .catch(function(){ lbState = { status: 'error', top: [], me: null }; renderLeaderboard(); });
}
function submitLeaderboard(choice){
  if (!piAccessToken || previewMode || lbSubmittedDay === todayKey) return;
  lbSubmittedDay = todayKey;
  fetch('/api/leaderboard', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + piAccessToken },
    body: JSON.stringify({ choice: choice })
  }).then(function(r){ return r.json().catch(function(){ return null; }).then(function(data){ return { r: r, data: data }; }); })
    .then(function(o){
      if (o.r.status === 503) { lbState = { status: 'unconfigured', top: [], me: null }; renderLeaderboard(); return; }
      if (o.r.ok && o.data && o.data.ok) {
        if (!o.data.duplicate) toast(t().lbJoined + (o.data.rank ? ' #' + o.data.rank : ''), 4500);
        loadLeaderboard();
      } else lbSubmittedDay = null;
    })
    .catch(function(){ lbSubmittedDay = null; });
}
document.getElementById('lbRefresh').addEventListener('click', loadLeaderboard);
render();
loadLeaderboard();
