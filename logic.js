/* Merchant Call pure logic (browser + Node tests). No network, no payments. */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; }
  root.MerchantLogic = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var DAY_MS = 86400000;

  function dateKey(d) {
    var y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, '0'), day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }
  function parseKey(key) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(key || '')) return null;
    var p = key.split('-').map(Number);
    var d = new Date(p[0], p[1] - 1, p[2]);
    return dateKey(d) === key ? d : null;
  }
  function dayNumber(d) { // local calendar days since epoch, DST-safe via UTC of y/m/d
    return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY_MS);
  }
  function scenarioIndexForDate(d, count) {
    // stride 37 (coprime with 60) interleaves categories day to day
    var n = dayNumber(d) % count;
    if (n < 0) n += count;
    return (n * 37) % count;
  }
  function addDaysKey(key, delta) {
    var d = parseKey(key); if (!d) return null;
    d.setDate(d.getDate() + delta);
    return dateKey(d);
  }
  // answers: { 'YYYY-MM-DD': {scenarioId, choice, points} }
  function currentStreak(answers, todayKey) {
    var streak = 0, key = todayKey;
    if (!answers[key]) key = addDaysKey(key, -1); // streak survives until today's answer
    while (key && answers[key]) { streak++; key = addDaysKey(key, -1); }
    return streak;
  }
  function bestStreak(answers) {
    var keys = Object.keys(answers).sort(), best = 0, run = 0, prev = null;
    keys.forEach(function (k) {
      run = (prev && addDaysKey(prev, 1) === k) ? run + 1 : 1;
      if (run > best) best = run;
      prev = k;
    });
    return best;
  }
  function totals(answers) {
    var points = 0, played = 0, best = 0;
    Object.keys(answers).forEach(function (k) {
      played++; points += answers[k].points || 0;
      if ((answers[k].points || 0) >= 10) best++;
    });
    return { points: points, played: played, bestCalls: best };
  }
  function sanitizeState(raw, scenarioCount, validLangs) {
    var state = { lang: 'ar', answers: {} };
    if (!raw || typeof raw !== 'object') return state;
    var ok = Array.isArray(validLangs) && validLangs.length ? validLangs : ['ar', 'en'];
    if (typeof raw.lang === 'string' && ok.indexOf(raw.lang) !== -1) state.lang = raw.lang;
    if (raw.answers && typeof raw.answers === 'object') {
      Object.keys(raw.answers).slice(0, 400).forEach(function (k) {
        var a = raw.answers[k];
        if (!parseKey(k) || !a || typeof a !== 'object') return;
        var sid = Number(a.scenarioId), choice = Number(a.choice), points = Number(a.points);
        if (!Number.isInteger(sid) || sid < 1 || sid > scenarioCount) return;
        if (!Number.isInteger(choice) || choice < 0 || choice > 2) return;
        if (!Number.isFinite(points)) return;
        state.answers[k] = { scenarioId: sid, choice: choice, points: Math.max(0, Math.min(10, Math.round(points))) };
      });
    }
    return state;
  }
  function shareText(lang, scenario, choiceIndex, points, streak) {
    var title = scenario.title[lang];
    if (lang === 'ar') {
      return 'قرار التاجر اليوم: «' + title + '» — اخترت قراري وخدت ' + points + '/10 نقاط حكمة، وسلسلتي ' + streak + ' يوم. جرّب قرارك:';
    }
    return 'Today\'s Merchant Call: "' + title + '" — I made my call, scored ' + points + '/10 wisdom points, streak ' + streak + ' day(s). Make your call:';
  }
  /* Practice decisions (rewarded-ad unlock): fully isolated from daily
     answers — never touches streak, points, or history. */
  function pickPracticeIndex(count, excludeIndex, rand) {
    if (!Number.isInteger(count) || count < 2) return 0;
    var r = typeof rand === 'function' ? rand() : Math.random();
    if (!Number.isFinite(r)) r = 0;
    var idx = Math.floor(Math.abs(r) * (count - 1)) % (count - 1);
    if (idx >= excludeIndex) idx++; // skip today's scenario
    return idx;
  }
  function createPractice(scenarioIndex) {
    return { scenarioIndex: scenarioIndex, choice: null, points: null };
  }
  function answerPractice(practice, choice, points) {
    if (!practice || practice.choice !== null) return practice; // one play per unlock
    if (!Number.isInteger(choice) || choice < 0 || choice > 2) return practice;
    return { scenarioIndex: practice.scenarioIndex, choice: choice,
      points: Math.max(0, Math.min(10, Math.round(Number(points) || 0))) };
  }
  function msUntilTomorrow(now) {
    var t = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    return t - now;
  }
  return { dateKey: dateKey, parseKey: parseKey, dayNumber: dayNumber, scenarioIndexForDate: scenarioIndexForDate,
    addDaysKey: addDaysKey, currentStreak: currentStreak, bestStreak: bestStreak, totals: totals,
    sanitizeState: sanitizeState, shareText: shareText, msUntilTomorrow: msUntilTomorrow,
    pickPracticeIndex: pickPracticeIndex, createPractice: createPractice, answerPractice: answerPractice };
});
