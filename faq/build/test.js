#!/usr/bin/env node
/* Checks the FAQ without a browser. Needs jsdom, which this repo does not carry:

     (mkdir -p /tmp/scratch && cd /tmp/scratch && npm install jsdom)
     NODE_PATH=/tmp/scratch/node_modules node faq/build/test.js

   It takes minutes. In four parts at the same time it takes a quarter of that:

     for p in 1 2 3 4; do NODE_PATH=/tmp/scratch/node_modules node faq/build/test.js $p/4 & done; wait

   What only a browser can tell (nothing cut, nothing too small, on every phone) is
   measured by faq/build/check.html. */
'use strict';
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const { JSDOM } = require('jsdom');
const Pacer = require('../assets/pacer.js');
const Split = require('../assets/split.js');
const { LiveTime, LivePremium, LiveGoals } = require('../assets/live.js');
const Tracker = require('../assets/tracker.js');
const Match = require('../assets/match.js');
const Route = require('../assets/route.js');
const { build, languages, text, REVIEW, QUESTIONS, order } = require('./build.js');
const names = require('./names.js');
const { SETTINGS, called } = require('./settings.js');
const GENERAL = require('./general.js');
const WHICH = require('./compare.js');
const KIEZEL = require('./kiezel.js');

const FAQ = path.join(__dirname, '..');
const ROOT = path.join(FAQ, '..');
const files = build();
const asset = (f) => fs.readFileSync(path.join(FAQ, 'assets', f), 'utf8');
const core = fs.readFileSync(path.join(ROOT, 'v2/assets/core.js'), 'utf8');
const tests = [];
const test = (name, fn) => tests.push([name, fn]);
/* The pages that are open. Each test closes its own, or the memory runs out with 28 languages. */
const opened = [];
const closeAll = () => opened.splice(0).forEach((w) => w.close());
const pause = () => new Promise((r) => setImmediate(r));

/* Opens a page with a clock of its own: run(ms) lets that much time go by. */
function open(lang, o = {}) {
  const html = files[lang + '/index.html'].replace(/<script(?![^>]*json)[\s\S]*?<\/script>/g, '');
  const w = new JSDOM(html, { runScripts: 'outside-only', url: 'https://apps.mmendelson.com/faq/' + lang + '/' + (o.hash || '') }).window;
  opened.push(w);
  let queue = [], now = 0, seen;
  w.matchMedia = (q) => ({ matches: /reduced-motion/.test(q) ? !!o.calm : !!o.narrow });
  w.IntersectionObserver = function (f) { seen = f; this.observe = () => {}; };
  w.requestAnimationFrame = (f) => queue.push(f);
  w.sent = [];
  w.gtag = (...a) => w.sent.push(a);
  w.scrollBy = () => {};
  w.HTMLElement.prototype.scrollIntoView = function () { w.at = this.id; };
  w.fetch = (url) => { w.asked = url; return o.figures ? Promise.resolve({ json: async () => o.figures }) : Promise.reject(new Error('down')); };
  if (o.kept) w.sessionStorage.setItem('v2_metrics', JSON.stringify(o.kept));
  if (o.fonts) Object.defineProperty(w.document, 'fonts', { value: { ready: o.fonts } });
  w.eval(core);
  w.eval(asset('pacer.js'));
  /* The files with the sums of the questions of this page, in the order the page has them. */
  [...files[lang + '/index.html'].matchAll(/src="\/faq\/assets\/(split|live|tracker|match|route)\.js/g)].forEach(([, f]) => w.eval(asset(f + '.js')));
  w.eval(asset('faq.js'));
  return {
    w, d: w.document, $: (q) => w.document.querySelector(q),
    see: (el, on = true) => seen([{ target: el, isIntersecting: on }]),
    run(ms) { for (const end = now + ms; now < end;) { now += 50; const q = queue; queue = []; q.forEach((f) => f(now)); } },
    waiting: () => queue.length
  };
}
/* The apps of a question: Route Silhouette is two, the free one and the premium. */
const stores = (q) => [QUESTIONS[q].store, QUESTIONS[q].premium].filter(Boolean);
const site2 = JSON.parse(/<script type="application\/json" id="v2-data">([\s\S]*?)<\/script>/.exec(fs.readFileSync(path.join(ROOT, 'v2/en/index.html'), 'utf8'))[1]);
const shown = (el) => !el.classList.contains('off');
const field = (p, q = 'pacer') => Object.fromEntries([...p.d.querySelectorAll('#' + q + '-race [data-k]')].map((e) => [e.dataset.k, e.textContent]));

test('the sums are the ones of the app', () => {
  const at = (km) => { const v = Pacer.screen(km); return [v.time, v.avg, v.left, v.eta, v.need, v.gap, v.ahead]; };
  assert.deepStrictEqual(at(5), ['26:00', '5:12/km', '5km', '52:00', '4:48/km', '+2:00', false]);
  assert.deepStrictEqual(at(8), ['40:00', '5:00/km', '2km', '50:00', '5:00/km', '+0:00', true]);
  assert.deepStrictEqual(at(9), ['44:39', '4:57/km', '1km', '49:37', '5:20/km', '-0:22', true]);
  /* At the end the middle shows the result: distance, time, average pace and difference. */
  assert.deepStrictEqual(at(10), ['49:20', '4:56/km', '10km', '49:20', '4:56/km', '-0:40', true]);
  assert.strictEqual(Pacer.screen(0.62).left, '9.38km');
  assert.strictEqual(Pacer.screen(6.1).left, '3.9km');
  for (let km = 0; km <= 10; km += 0.01) Object.values(Pacer.screen(km)).forEach((x) => assert(!/NaN|Infinity|undefined/.test(x), km + ': ' + x));
});

test('the sums of Split Pacer Pro are the ones of the app', () => {
  const at = (km) => { const v = Split.screen(km); return [v.seg, v.last, v.gap, v.ahead, v.need, v.fast, v.eta, v.time]; };
  assert.deepStrictEqual(at(0), ['0km -> 3km', '', '+0:00', true, '5:00/km', true, '15:00', '0:00']);
  assert.deepStrictEqual(at(3), ['3km -> 6km', '3km | 14:45 | -0:15', '-0:30', true, '5:05/km', true, '29:30', '14:45']);
  assert.deepStrictEqual(at(4.5), ['3km -> 6km', '3km | 14:45 | -0:15', '+0:30', false, '4:45/km', false, '30:30', '22:52']);
  assert.deepStrictEqual(Split.screen(4.5).finish, { dist: '10km', need: '4:56/km', gap: '+0:50', eta: '50:50' });
  assert.deepStrictEqual(at(6), ['6km -> 10km', '6km | 31:00 | +1:00', '+1:40', false, '4:45/km', false, '51:40', '31:00']);
  assert.strictEqual(Split.screen(6).finish, null, 'after the last split the finish is the one on top');
  assert.deepStrictEqual([Split.screen(8.9).ahead, Split.screen(9).gap, Split.screen(9).ahead], [false, '+0:00', true]);
  assert.strictEqual(Split.screen(5.9).need, '--', 'no pace gets to 6 km in 30:00 once it is past 30:00');
  assert.deepStrictEqual(at(10), ['6km -> 10km', '6km | 31:00 | +1:00', '-0:20', true, '5:00/km', true, '49:40', '49:40']);
  for (let km = 0; km <= 10; km += 0.01) {
    const v = Split.view(km);
    Object.values(v.text).forEach((x) => assert(!/NaN|Infinity|undefined/.test(x), km + ': ' + x));
    assert(v.set.bar.width >= 0 && v.set.bar.width <= 155.5);
    assert(v.heart.zone === 3 && v.heart.angle < 30, 'the heart rate would cover a number');
  }
});

/* The owner, 2026-12-26: "--" and red only when the goal is not possible any more. */
test('Split Pacer Pro is red only when too slow, and shows "--" only when the goal is out of reach', () => {
  const race = Split.RACE, stops = [...race.splits, { at: race.distance, target: race.target }];
  for (let m = 0; m <= 10000; m += 10) {
    const km = m / 1000, v = Split.screen(km), stop = stops.find((x) => km < x.at) || stops[2], rest = stop.target - Math.floor(Pacer.elapsed(km, race) + 1e-6), done = m === 10000;
    assert.strictEqual(v.need === '--', !done && rest <= 0, 'at ' + km);
    if (!done) assert.strictEqual(v.fast, rest > 0 && race.legs.find((leg) => km <= leg.to).pace <= (m ? Math.floor(rest / (stop.at - km) + 1e-6) : stop.target / stop.at), 'at ' + km);
  }
  /* The same run with a harder goal: it finishes late. */
  const late = Split.screen(10, { ...race, target: 2970 });
  assert.deepStrictEqual([late.need, late.fast, late.gap, late.ahead], ['--', false, '+0:10', false]);
  /* A slow last stretch does not matter once it is done in time. */
  const tired = Split.screen(10, { ...race, legs: [{ to: 9, pace: 280 }, { to: 10, pace: 330 }] });
  assert.deepStrictEqual([tired.need, tired.fast, tired.ahead], ['5:00/km', true, true]);
});

/* What the texts say about the example has to be what the example does. */
test('the words of the Split Pacer Pro example say what its screen shows', () => {
  const T = text.en['split-pacer-pro'], says = T.race.says.join(' '), { need, eta, gap } = Split.screen(4.5);
  Split.RACE.plan.forEach((leg) => assert(says.includes(Pacer.time(leg.pace)), 'no ' + leg.pace));
  [need.slice(0, 4), eta, gap].forEach((x) => assert(T.race.alt.includes(x), 'no ' + x));
  assert(says.includes(Split.screen(6).need.slice(0, 4)) && says.includes(Split.screen(10).time));
  assert.strictEqual(T.race.says.length, Split.MOMENTS.length);
});

/* The owner, 2026-12-27: the pace has to vary, so that people see that the average and the
   pace of the moment are not the same thing. What the texts tell stays true on the way. */
test('the pace varies in every example, and the average and the pace of the moment differ', () => {
  const all = { pacer: [Pacer, Pacer.screen], split: [Split, Split.screen], time: [LiveTime, LiveTime.screen], premium: [LivePremium, LivePremium.screen], goals: [LiveGoals, LiveGoals.screen] };
  const every = (from, to, f) => { for (let m = Math.round(from * 1000) + 10; m <= to * 1000; m += 10) f(m / 1000); };
  const seconds = (s) => s.split(/[:/]/).slice(0, 2).reduce((a, x) => a * 60 + +x, 0);
  Object.entries(all).forEach(([q, [S, screen]]) => {
    const { legs, plan } = S.RACE, paces = (from, to) => legs.filter((l) => l.to > from + 1e-9 && l.to <= to + 1e-9).map((l) => l.pace);
    let from = 0, apart = 0, points = 0;
    plan.forEach((leg) => {
      assert.strictEqual(leg.by.reduce((a, x) => a + x, 0), 0, q + ': the leg to ' + leg.to + ' does not end on its pace');
      assert(Math.abs(Pacer.elapsed(leg.to, S.RACE) - Pacer.elapsed(from, S.RACE) - (leg.to - from) * leg.pace) < 1e-6, q);
      from = leg.to;
    });
    assert(new Set(paces(0, 10)).size >= 10, q + ' goes at too few paces');
    every(0.5, 10, (km) => { const v = screen(km); points++; if (Math.abs(seconds(v.now) - Pacer.elapsed(km, S.RACE) / km) >= 3) apart++; });
    assert(apart / points > 0.75, q + ': the two are the same most of the time');
    /* Long enough to be read: how long each pace stays, in the time of the drawing. */
    S.MOMENTS.filter(([a, b]) => b > a).forEach(([a, b, ms]) => legs.forEach((l, i) => {
      const start = i ? legs[i - 1].to : 0, part = Math.min(b, l.to) - Math.max(a, start);
      if (part > 1e-6 && part < l.to - start + 1e-9) assert(part / (b - a) * ms > 600, q + ': too quick at ' + start);
    }));
  });
  const falls = (S, from, to, what) => { let last = Infinity; every(from, to, (km) => { const now = what(S(km)); assert(now <= last, 'it goes up at ' + km); last = now; }); };
  const late = (v) => seconds(v.gap.slice(1)) * (v.gap[0] === '-' ? -1 : 1);
  every(0, 7.99, (km) => assert(!Pacer.screen(km).ahead, 'pacer at ' + km));
  every(8, 10, (km) => assert(Pacer.screen(km).ahead, 'pacer at ' + km));
  falls(Pacer.screen, 5, 10, late);
  every(0, 3, (km) => assert(Split.screen(km).fast, 'split at ' + km));
  every(3, 6, (km) => assert(!Split.screen(km).fast, 'split at ' + km));
  every(6, 10, (km) => assert(Split.screen(km).fast, 'split at ' + km));
  every(6, 8.9, (km) => assert(!Split.screen(km).ahead, 'split at ' + km));
  every(9, 10, (km) => assert(Split.screen(km).ahead, 'split at ' + km));
  falls(Split.screen, 6, 10, late);
  falls(LiveTime.screen, 3, 10, (v) => seconds(v.goals[1].value));
  falls(LivePremium.screen, 4, 10, (v) => seconds(v.goals[2].value));
  every(0, 3, (km) => assert.strictEqual(colours(LiveGoals.screen(km)), 'red red red', 'goals at ' + km));
  every(3, 4.99, (km) => assert.strictEqual(colours(LiveGoals.screen(km)), 'white white white', 'goals at ' + km));
  every(5, 9.99, (km) => assert.strictEqual(colours(LiveGoals.screen(km)), 'green white red', 'goals at ' + km));
});

const goals = (v) => v.goals.map((g) => (g.km ? g.km + ' ' : g.name + ' ') + g.value);
const colours = (v) => v.goals.map((g) => ({ '#fff': 'white', '#00FF00': 'green', '#FF0000': 'red' }[g.color])).join(' ');
const clean = (S) => { for (let km = 0; km <= 10; km += 0.01) Object.values(S.view(km, 0, { avg: 'Avg', now: 'Instant', next: 'Next {time}', recording: 'R', stopped: 'S', lang: 'en' }).text).forEach((x) => assert(!/NaN|Infinity|undefined/.test(x), km + ': ' + x)); };

test('the sums of the two predictors are the ones of the apps', () => {
  let v = LiveTime.screen(3);
  assert.deepStrictEqual([v.time, v.pace, ...goals(v)], ['16:30', '5:30/km', '5km 27:30', '10km 55:00', '15km 1:22:30', '21.1km 1:56:02', '42.2km 3:52:04']);
  assert.strictEqual(colours(v), 'white white white white white');
  v = LiveTime.screen(10);
  assert.deepStrictEqual([v.time, ...goals(v).slice(0, 3)], ['51:30', '5km 26:30', '10km 51:30', '15km 1:17:15']);
  assert.strictEqual(colours(v), 'green green white white white');
  /* As fast as the average, the pace keeps the colour of the rest. */
  assert.strictEqual(LiveTime.screen(0).color, '#fff');
  assert.strictEqual(LiveTime.screen(2.9).color, '#FF0000');
  assert.strictEqual(LiveTime.screen(3.1).color, '#00FF00');
  v = LivePremium.screen(4);
  assert.deepStrictEqual([v.time, v.pace, ...goals(v)], ['21:20', '5:20/km', '5km 26:40', '30:00 5.63km', '10km 53:20']);
  v = LivePremium.screen(5.5);
  assert.deepStrictEqual([goals(v)[0], colours(v)], ['5km 26:10', 'green white white']);
  v = LivePremium.screen(10);
  assert.deepStrictEqual([v.time, ...goals(v)], ['50:20', '5km 26:10', '30:00 5.79km', '10km 50:20']);
  assert.strictEqual(colours(v), 'green green green');
  [LiveTime, LivePremium].forEach(clean);
});

test('the sums of Live Pace Speed Calculator are the ones of the app', () => {
  let v = LiveGoals.screen(3);
  assert.deepStrictEqual([v.time, v.pace, ...goals(v), colours(v)], ['16:00', '5:20/km', '5km 5:00/km', '10km 5:08/km', '10km 4:51/km', 'red red red']);
  v = LiveGoals.screen(4.5);
  assert.strictEqual(colours(v), 'white white white');
  v = LiveGoals.screen(7);
  assert.deepStrictEqual([...goals(v), colours(v)], ['5km 25:40', '10km 5:22/km', '10km 4:42/km', 'green white red']);
  /* The time of the third goal is up before its distance: it keeps how far the runner got. */
  v = LiveGoals.screen(10);
  assert.deepStrictEqual([v.time, ...goals(v), colours(v)], ['51:10', '5km 25:40', '10km 51:10', '50:00 9.77 km', 'green green red']);
  assert.strictEqual(LiveGoals.screen(LiveGoals.LATE - 0.01).goals[2].color, '#FF0000');
  /* The names and the pace take turns every three seconds. */
  const at = (ms) => { const t = LiveGoals.view(7, ms, { avg: 'Avg', now: 'Instant' }).text; return [t.who, t.own, t.n2, t.n3]; };
  assert.deepStrictEqual([at(0), at(3000), at(6000)], [['Avg', '5:07/km', '10km', '10km'], ['Instant', '5:01/km', '52:00', '50:00'], ['Avg', '5:07/km', '10km', '10km']]);
  clean(LiveGoals);
});

test('the page of the Tracker has the numbers of the last time the watch sent them', () => {
  const words = { next: 'Next {time}', lang: 'en' }, at = (km) => { const v = Tracker.view(km, 0, words), t = v.text; return [t.elapsed, t.dist, t.pace, t.laps, v.off.recording ? 'S' : 'R']; };
  assert.deepStrictEqual(at(Tracker.FIRST), ['5:00', '0.95 km', '5:15/km', '1', 'R']);
  assert.deepStrictEqual(at(1.5), at(Tracker.FIRST), 'nothing moves until the next one');
  assert.deepStrictEqual(at(Tracker.STILL), ['25:00', '4.81 km', '5:11/km', '5', 'R']);
  assert.deepStrictEqual(at(10), ['50:30', '10.00 km', '5:03/km', '10', 'S']);
  clean(Tracker);
});

test('the day of the match goes by the rules of Football Matches', () => {
  const w = names.app('football-matches', 'en'), at = (m) => { const v = Match.screen(m, { kickoff: w['see:kickoff'], league: 'CITY LEAGUE', first: w['see:first'], half: w['see:half'], second: w['see:second'], end: w['see:end'] }); return [v.clock, v.minute, v.state, v.home + '-' + v.away, v.goal ? v.goal.who : '']; };
  assert.deepStrictEqual(at(0), ['15:00', '60M', 'KICK-OFF 16:00', '0-0', '']);
  assert.deepStrictEqual(at(Match.KICK), ['16:00', "1'", 'CITY LEAGUE · 1ST HALF', '0-0', '']);
  /* A goal of minute 23 is on the watch with the news of minute 25. */
  assert.deepStrictEqual([at(Match.KICK + 23.5)[3], at(Match.KICK + 24)[3]], ['0-0', '1-0']);
  assert.deepStrictEqual(at(Match.HALF).slice(1), ['', 'CITY LEAGUE · HALF-TIME', '1-0', 'Costa']);
  assert.deepStrictEqual(at(Match.STILL), ['17:40', "86'", 'CITY LEAGUE · 2ND HALF', '2-1', 'Costa']);
  assert.deepStrictEqual(at(Match.END), ['17:45', '', 'FULL TIME', '2-1', '']);
});

test('the route takes the place of the one before it some minutes after the activity is saved', () => {
  const at = (p) => { const v = Route.view(p); return [v.text.far, v.text.dist, v.text.pace, v.text.time, v.off.recording, v.off.face, v.off.new]; };
  assert.deepStrictEqual(at(0), ['0.00 km', '5.02 km', '5:45', '28.52', false, true, true]);
  assert.deepStrictEqual(at(Route.OUT), ['8.20 km', '5.02 km', '5:45', '28.52', true, true, true]);
  assert.deepStrictEqual(at(Route.SAVED), ['8.20 km', '5.02 km', '5:45', '28.52', true, false, true]);
  assert.deepStrictEqual(at(Route.THERE), ['8.20 km', '8.20 km', '5:30', '45.06', true, false, false]);
});

/* What the texts say about each example has to be what the example does. */
test('the words of the new examples say what their screens show', () => {
  const word = (s) => ' ' + s.replace(/&nbsp;| /g, ' ') + ' ', says = (q) => word(text.en[q].race.says.join(' ')), alt = (q) => word(text.en[q].race.alt);
  const has = (where, list, q) => list.forEach((x) => assert(where.includes(x), q + ' does not say ' + x));
  const speed = (S) => S.RACE.plan.map((leg) => Pacer.time(leg.pace));
  Object.entries(QUESTIONS).forEach(([q, { app }]) => assert.strictEqual(text.en[q].race.says.length, app.sums.MOMENTS.length, q));
  let q = 'live-time-predictor';
  has(says(q), [speed(LiveTime)[2], LiveTime.screen(5).goals[0].value, LiveTime.screen(10).time], q);
  has(alt(q), [LiveTime.screen(6).time, LiveTime.screen(6).goals[0].value, LiveTime.screen(6).goals[1].value], q);
  q = 'live-predictor-premium';
  has(says(q), [speed(LivePremium)[2], LivePremium.screen(5).goals[0].value, LivePremium.HALF.toFixed(2), LivePremium.screen(10).time], q);
  has(alt(q), LivePremium.screen(LivePremium.STILL).goals.map((g) => g.value.replace('km', '')), q);
  q = 'live-pace-speed-calculator';
  has(says(q), [speed(LiveGoals)[1], LiveGoals.screen(5).goals[0].value, LiveGoals.LATE.toFixed(2), LiveGoals.screen(10).time], q);
  has(alt(q), LiveGoals.screen(LiveGoals.STILL).goals.map((g) => g.value.replace('/km', '')), q);
  q = 'football-matches';
  has(alt(q), [Match.clock(Match.STILL), '86', '2', '1'], q);
  q = 'route-silhouette';
  has(alt(q), [Route.NEW.dist, Route.NEW.pace], q);
});

test('the pages in the repo are the ones build.js writes', () => {
  Object.entries(files).forEach(([f, body]) => assert.strictEqual(fs.readFileSync(path.join(FAQ, f), 'utf8'), body, f + ' is old: run build.js'));
});

languages.forEach(({ code, tag }) => test(code + ': the page is complete and draws no version of the ABC test', () => {
  const html = files[code + '/index.html'], { d } = open(code);
  assert.strictEqual(d.documentElement.lang, tag);
  assert.strictEqual(/name="robots" content="noindex"/.test(html), REVIEW);
  /* <b>undefined</b> is what the Tracker's app writes while it has no code. */
  assert(!/undefined|NaN|\[object/.test(html.replace('<b>undefined</b>', '')));
  assert(!/ab\.js|id="ab"|mmAb/.test(html), 'the FAQ must not take part in the test');
  assert.deepStrictEqual([...d.querySelectorAll('.foot-copy a')].map((a) => a.className), ['foot-cookies'], 'the footer links the FAQ from the FAQ');
  assert.strictEqual(fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8').includes('<loc>https://apps.mmendelson.com/faq/' + code + '/</loc>'), !REVIEW, 'sitemap.xml');
  assert.strictEqual(html.match(/G-0MHS4QK452/g).length, 2);
  /* The groups, in the order of the site, and in each one the order of its apps. A language
     that has no questions about every app yet has the data fields alone. */
  const face = (q) => site2.apps.find((a) => a.name === QUESTIONS[q].store).kind === 'watch', all = order.filter((q) => text[code][q]);
  const here = [...(text[code].groups ? GENERAL.IDS : []), ...all.filter(face), ...all.filter((q) => !face(q))], ids = [...d.querySelectorAll('[id]')].map((e) => e.id);
  here.forEach((q) => assert(d.getElementById(q), 'no address for ' + q));
  assert.deepStrictEqual([...d.querySelectorAll('.q > article')].map((a) => a.id).filter((id) => id !== WHICH.KEY), here);
  assert(code === 'en' || text[code].top.pick !== text.en.top.pick, 'still in English');
  d.querySelectorAll('a[href^="#"]').forEach((a) => assert(a.getAttribute('href') === '#' || ids.includes(a.getAttribute('href').slice(1)) || a.closest('footer, #consent-bar, .bar'), 'nothing at ' + a.getAttribute('href')));
  assert.strictEqual(new Set(ids).size, ids.length, 'the same id twice');
  [...html.matchAll(/url\(#([^)]+)\)/g)].forEach(([, id]) => assert(ids.includes(id), 'no ' + id));
  d.querySelectorAll('main svg:not([aria-hidden])').forEach((s) => assert(s.getAttribute('aria-label')));
  d.querySelectorAll('button').forEach((b) => assert(b.textContent.trim() || b.getAttribute('aria-label') || b.dataset.consent));
  d.querySelectorAll('a').forEach((a) => assert(a.getAttribute('href')));
  html.match(/(?:src|href)="\/[^"/][^"]*"/g).map((x) => /"\/([^"?#]*)/.exec(x)[1]).filter((f) => /\.\w+$/.test(f)).forEach((f) => assert(fs.existsSync(path.join(ROOT, f)), 'no file ' + f));
}));

test('one question opens at a time, and its address opens it', () => {
  const now = (p) => [...p.d.querySelectorAll('.q')].filter((q) => q.open).map((q) => q.lastElementChild.id).join();
  const p = open('en'), press = (id) => p.d.getElementById(id).parentElement.firstElementChild.click();
  assert.deepStrictEqual([now(p), p.w.location.hash], ['', '']);
  press('pacer');
  assert.deepStrictEqual([now(p), p.w.location.hash], ['pacer', '#pacer']);
  press('split-pacer-pro');
  assert.deepStrictEqual([now(p), p.w.location.hash], ['split-pacer-pro', '#split-pacer-pro']);
  press('split-pacer-pro');
  assert.deepStrictEqual([now(p), p.w.location.hash], ['', '']);
  assert.strictEqual(new Set([...p.d.querySelectorAll('.q')].map((q) => q.getAttribute('name'))).size, 1, 'the browser itself closes the others');
  assert.strictEqual(now(open('en', { hash: '#split-pacer-pro' })), 'split-pacer-pro');
  const deep = open('en', { hash: '#pacer-goal' });
  assert.deepStrictEqual([now(deep), deep.w.at], ['pacer', 'pacer-goal']);
  assert.strictEqual(now(open('en', { hash: '#nothing' })), '');
});

test('the question of the address goes back to its place when the letters arrive late, unless the reader moved', async () => {
  for (const moved of [false, true]) {
    let arrive;
    const p = open('en', { hash: '#bundle', fonts: new Promise((r) => { arrive = r; }) });
    const head = () => p.d.documentElement.style.getPropertyValue('--head');
    let went = 0, tall = 60;
    p.w.scrollBy = () => { went++; };
    p.w.HTMLElement.prototype.getBoundingClientRect = () => ({ top: 30, height: tall });
    Object.defineProperty(p.w.HTMLElement.prototype, 'offsetHeight', { get: () => tall });
    if (moved) p.w.dispatchEvent(new p.w.Event('wheel'));
    tall = 90; arrive(); await pause();
    assert.strictEqual(head(), '90px');
    assert.strictEqual(went, moved ? 0 : 1);
  }
});
test('the questions come in the order of their apps on the site, and follow the figures', async () => {
  const about = (p) => [...p.d.querySelectorAll('.q[data-about]')].map((q) => q.dataset.about);
  /* In the files: the order of the cards of versions B and C. */
  const has = (code) => Object.keys(QUESTIONS).filter((q) => text[code][q]).map((q) => stores(q));
  languages.forEach(({ code }) => {
    const cards = [...new JSDOM(fs.readFileSync(path.join(ROOT, 'v2', code, 'index.html'), 'utf8')).window.document.querySelectorAll('#lists .app')].map((el) => el.dataset.name);
    /* Two apps in one question: it is where the first of them is. */
    const want = has(code).sort((a, b) => Math.min(...a.map((n) => cards.indexOf(n))) - Math.min(...b.map((n) => cards.indexOf(n))));
    assert.deepStrictEqual(about(open(code)), want.map((x) => x.join('|')), code);
  });
  /* With the figures of the moment: Split Pacer Pro first of the week, then only the most used. */
  const row = (total, week, users) => ({ total_downloads: total, installs_7_days: week, users_7_days: users, launch_date_iso: '2025-01-16' });
  const P = 'Pacer Data Field', S = 'Split Pacer Pro', T = 'Tracker Data Field', L = 'Live Time Predictor';
  const soon = () => new Promise((r) => setTimeout(r, 5));
  /* Only these two have figures that change place below; the others are where the figures put them. */
  const two = (p) => about(p).filter((n) => n === P || n === S);
  const good = { [L]: row(1729, 4, 194), [P]: row(882, 1, 39), [T]: row(722, 1, 36), [S]: row(140, 30, 60) };
  const most = { [L]: row(1729, 4, 194), [P]: row(882, 1, 39), [T]: row(1000, 1, 36), [S]: row(140, 3, 60) };
  const calmer = { ...good, [S]: row(140, 1, 60) };
  for (const [figures, want] of [[good, [S, P]], [most, [S, P]], [calmer, [P, S]]]) {
    const p = open('pt', { figures });
    assert.match(p.w.asked, /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/);
    await soon();
    assert.deepStrictEqual(two(p), want);
    assert.deepStrictEqual(JSON.parse(p.w.sessionStorage.getItem('v2_metrics')).rows, figures, 'kept for the next page');
    /* The questions still open one at a time after they moved. */
    p.d.querySelectorAll('.q summary')[0].click();
    p.d.querySelectorAll('.q summary')[1].click();
    assert.deepStrictEqual([...p.d.querySelectorAll('.q')].map((q) => q.open), [...p.d.querySelectorAll('.q')].map((_, i) => i === 1));
  }
  /* In English they are in groups: each one moves inside its own, and nothing else moves. */
  const grouped = open('en', { figures: calmer }), under = (p) => [...p.d.querySelectorAll('.group')].map((g) => [g.id, [...g.querySelectorAll('.q > article')].map((a) => a.id)]);
  const before = under(grouped);
  await soon();
  assert.deepStrictEqual(under(grouped).map(([g, list]) => [g, [...list].sort()]), before.map(([g, list]) => [g, [...list].sort()]));
  assert.deepStrictEqual(under(grouped)[0], ['apps', GENERAL.IDS]);
  assert.deepStrictEqual(two(grouped), [P, S]);
  /* Nothing moves under somebody who is already reading or pressing. */
  const reading = open('en', { figures: good, hash: '#pacer' }), scrolled = open('en', { figures: good });
  scrolled.w.dispatchEvent(new scrolled.w.Event('scroll'));
  await soon();
  [reading, scrolled].forEach((p) => assert.deepStrictEqual(about(p), about(open('en'))));
  /* Figures the visit already has are used at once, without asking again. */
  const again = open('en', { kept: { at: Date.now(), rows: good }, hash: '#pacer' });
  assert.deepStrictEqual([two(again), again.w.asked, again.$('.q[open]').dataset.about], [[S, P], undefined, P]);
  /* Old ones are not, and a service that is down or answers something else changes nothing. */
  for (const o of [{ kept: { at: Date.now() - 11 * 60e3, rows: good } }, {}, { figures: {} }, { figures: { error: 'x' } }]) {
    const p = open('en', o);
    assert(p.w.asked);
    await soon();
    assert.deepStrictEqual(about(p), about(open('en')));
    if (!o.kept) assert.strictEqual(p.w.sessionStorage.getItem('v2_metrics'), null);
  }
});

test('the race goes slow, on goal, ahead and done, and starts again', () => {
  const p = open('en'), race = p.$('#pacer-race'), says = [...race.querySelectorAll('.says p')];
  const part = () => says.findIndex(shown);
  assert.strictEqual(field(p).need, '4:48/km');
  assert.strictEqual(p.waiting(), 0, 'nothing runs before it is on the screen');
  p.see(race);
  const seen = [];
  for (let t = 0; t < 46000; t += 100) { p.run(100); if (seen[seen.length - 1] !== part()) seen.push(part()); if (part() === 5) assert.strictEqual(field(p).gap, '-0:40'); }
  assert.deepStrictEqual(seen, [0, 1, 2, 3, 4, 5, 0]);
  assert.strictEqual(says.filter(shown).length, 1);
  p.see(race, false);
  const still = JSON.stringify(field(p));
  p.run(5000);
  assert.strictEqual(JSON.stringify(field(p)), still, 'it stops out of sight');
});

test('Split Pacer Pro goes through its splits, and the finish takes the place of the last one', () => {
  const q = 'split-pacer-pro', p = open('en'), race = p.$('#' + q + '-race'), says = [...race.querySelectorAll('.says p')], finish = race.querySelector('[data-k=finish]');
  assert.deepStrictEqual([field(p, q).dist, field(p, q).need, field(p, q).fgap], ['4.50km', '4:45/km', '+0:50']);
  assert(shown(says[Split.START]) && says.filter(shown).length === 1);
  p.see(race);
  const seen = [];
  for (let t = 0; t < 48500; t += 100) {
    p.run(100);
    const n = says.findIndex(shown), f = field(p, q);
    if (seen[seen.length - 1] !== n) seen.push(n);
    assert.strictEqual(shown(finish), parseFloat(f.dist) < 6);
    assert.strictEqual(race.classList.contains('done'), n === 6);
    if (n === 1) assert.strictEqual(f.last, '3km | 14:45 | -0:15');
    if (n === 6) assert.deepStrictEqual([f.gap, f.time, f.need, ...['gap', 'now'].map((k) => race.querySelector(`[data-k=${k}]`).getAttribute('fill'))], ['-0:20', '49:40', '5:00/km', Split.GREEN, Split.GREEN]);
  }
  assert.deepStrictEqual(seen, [0, 1, 2, 3, 4, 5, 6, 0]);
  const slider = race.querySelector('input'), track = race.querySelector('.track');
  [[0, 0, 0], [2.5, 0, 0], [3, 1, 0], [4.5, 2, 0.5], [6, 3, 1], [7, 4], [9, 5], [10, 6, 0]].forEach(([km, n, up]) => {
    slider.value = km;
    slider.dispatchEvent(new p.w.Event('input'));
    assert.strictEqual(field(p, q).dist, km.toFixed(2) + 'km');
    assert.strictEqual(says.findIndex(shown), n, 'at ' + km);
    if (up !== undefined) assert.strictEqual(+track.style.getPropertyValue('--h'), up);
  });
  assert.strictEqual(field(p).dist, '5.00 km', 'the other example stays where it was');
});

test('the field changes between average and instant every two seconds', () => {
  const p = open('en'), names = new Set();
  p.see(p.$('#pacer-race'));
  for (let t = 0; t < 4500; t += 500) { p.run(500); names.add(field(p).who); }
  assert.deepStrictEqual([...names], ['Avg', 'Instant']);
});

test('the runner can be dragged, and play goes on from there', () => {
  const p = open('en'), race = p.$('#pacer-race'), slider = race.querySelector('input'), button = race.querySelector('[data-toggle]');
  p.see(race);
  p.run(1000);
  [[0, 0], [2.5, 0], [5, 1], [6.5, 2], [8, 3], [9, 4], [10, 5]].forEach(([km, n]) => {
    slider.value = km;
    slider.dispatchEvent(new p.w.Event('input'));
    assert.strictEqual(field(p).dist, km.toFixed(2) + ' km');
    assert.strictEqual([...race.querySelectorAll('.says p')].findIndex(shown), n, 'at ' + km);
  });
  assert.strictEqual(button.getAttribute('aria-label'), 'Play');
  slider.value = 6.5;
  slider.dispatchEvent(new p.w.Event('input'));
  button.click();
  p.run(500);
  assert.strictEqual(button.getAttribute('aria-label'), 'Pause');
  assert(parseFloat(field(p).dist) > 6.5 && parseFloat(field(p).dist) < 7);
  race.querySelector('[data-again]').click();
  p.run(100);
  assert(parseFloat(field(p).dist) < 0.2);
});

test('each drawing goes through all its scenes, and each name of the path lights up once', () => {
  const p = open('en');
  p.d.querySelectorAll('[data-scenes]').forEach((f) => {
    const times = f.dataset.scenes.split(',').map(Number), step = f.closest('.step'), names = [...step.querySelectorAll('[data-lit]')];
    const lit = [];
    p.see(f);
    p.run(50);
    times.forEach((ms, i) => {
      p.run(ms / 2);
      assert([...f.querySelectorAll('[data-on], [data-move]')].some(shown), step.id + ' has nothing in scene ' + i);
      names.forEach((n, k) => { if (n.classList.contains('lit')) lit.push(k); });
      p.run(ms / 2);
    });
    assert.deepStrictEqual(lit, names.map((_, k) => k));
    p.see(f, false);
  });
});

test('the numbers explain themselves one by one until someone picks one', () => {
  const p = open('en'), box = p.$('#pacer-parts'), pressed = () => [...box.querySelectorAll('button')].findIndex((b) => b.getAttribute('aria-pressed') === 'true');
  p.see(box);
  p.run(100);
  assert.strictEqual(pressed(), 0);
  p.run(3400);
  assert.strictEqual(pressed(), 1);
  box.querySelector('[data-part=need]').click();
  p.run(9000);
  assert.strictEqual(pressed(), 3);
  assert.deepStrictEqual([...new Set([...box.querySelectorAll('.watch .on')].map((e) => e.dataset.cell))], ['need']);
});

test('an explanation of several numbers lights all of them, and each number has one', () => {
  const p = open('en');
  Object.entries(QUESTIONS).forEach(([q, { app }]) => {
    const box = p.$('#' + q + '-parts'), own = [...box.querySelectorAll('.watch [data-cell], .follower [data-cell]')].map((e) => e.dataset.cell);
    const lit = [...box.querySelectorAll('button[data-part]')].flatMap((b) => {
      b.click();
      const on = [...new Set([...box.querySelectorAll('[data-cell].on')].map((e) => e.dataset.cell))];
      assert.deepStrictEqual(on.sort(), b.dataset.part.split(' ').sort(), q);
      return on;
    });
    assert.deepStrictEqual([...lit].sort(), [...new Set(own)].sort(), q + ': a number is explained twice or not at all');
    assert(Object.values(app.cells ? Object.keys(app.cells) : app.about).every((c) => c.split(' ').every((x) => lit.includes(x))), q);
  });
});

test('nothing starts by itself for who asked for less movement', () => {
  const p = open('en', { calm: true });
  p.d.querySelectorAll('.race, .parts, [data-scenes]').forEach((e) => p.see(e));
  p.run(3000);
  assert.strictEqual(field(p).dist, '5.00 km');
  assert(!p.$('.playing'));
  p.$('#pacer-race [data-toggle]').click();
  p.run(1000);
  assert.notStrictEqual(field(p).dist, '5.00 km');
});

test('the two store buttons go where the ones of the home page go, and are counted like them', () => {
  const site = new JSDOM(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8')).window.document;
  const { trialHours } = JSON.parse(fs.readFileSync(path.join(ROOT, 'v2/config.json'), 'utf8'));
  Object.entries(QUESTIONS).filter(([, { premium }]) => !premium).forEach(([q, { store, free }]) => {
    const home = (which) => site.querySelector(`.card[data-name="${store}"] ${which}`);
    const p = open('en'), gets = [...p.d.querySelectorAll('#' + q + ' .get')];
    /* The free one has a single page in the store, and nothing to try or to pay. */
    assert.strictEqual(!!free, !home('[data-method]'), store);
    assert.deepStrictEqual(gets.map((a) => a.href), (free ? ['.ciq-badge'] : ['[data-method="kiezelpay"]', '[data-method="garmin-pay"]']).map((x) => home(x).href));
    assert(!!free !== gets[0].textContent.includes(trialHours) && !p.$('#' + q + ' .gets').textContent.includes('{'));
    gets.forEach((a) => a.dispatchEvent(new p.w.Event('click')));
    assert.deepStrictEqual(JSON.parse(JSON.stringify(p.w.sent)), gets.map((a) => ['event', 'ciq_click', { app_name: store, ciq_url: a.href }]));
  });
  /* Route Silhouette: the free app, then the two of the premium. */
  Object.entries(QUESTIONS).filter(([, { premium }]) => premium).forEach(([q, { store, premium }]) => {
    const want = [[store, '.ciq-badge'], [premium, '[data-method="kiezelpay"]'], [premium, '[data-method="garmin-pay"]']].map(([app, which]) => [app, site.querySelector(`.card[data-name="${app}"] ${which}`).href]);
    const p = open('en'), gets = [...p.d.querySelectorAll('#' + q + ' .get')];
    assert.deepStrictEqual(gets.map((a) => [a.dataset.app, a.href]), want);
    assert(gets[1].textContent.includes(trialHours));
    gets.forEach((a) => a.dispatchEvent(new p.w.Event('click')));
    assert.deepStrictEqual(JSON.parse(JSON.stringify(p.w.sent)), want.map(([app, url]) => ['event', 'ciq_click', { app_name: app, ciq_url: url }]));
  });
});

test('/faq/ sends each visitor to a language the FAQ has, and keeps the question', () => {
  const js = /<script>([\s\S]*?)<\/script>/.exec(files['index.html'])[1], codes = languages.map((l) => l.code);
  const go = (langs) => { let to; new Function('navigator', 'location', js)({ languages: langs }, { replace: (x) => { to = x; }, search: '', hash: '#pacer' }); return to; };
  const first = (list) => list.find((c) => codes.includes(c)) || 'en';
  assert.strictEqual(go(['en-US']), '/faq/en/#pacer');
  assert.strictEqual(go(['pt-BR', 'en']), '/faq/' + first(['pt', 'en']) + '/#pacer');
  assert.strictEqual(go(['tlh']), '/faq/en/#pacer');
});

/* He has nobody to read 28 languages, so this keeps the drawings honest: each word in them is
   a word of the app or of the watch in that language, never a translation of ours. */
test('the question that compares the data fields comes before them, and leads to each one', async () => {
  const first = (p) => p.d.querySelector('.q[data-kind=data]').nextElementSibling.dataset.about;
  const data = Object.values(QUESTIONS).filter((q) => WHICH.APPS.some((k) => QUESTIONS[k] === q)).map((q) => q.store);
  for (const { code } of languages.filter((l) => text[l.code][WHICH.KEY])) {
    const p = open(code), items = [...p.d.querySelectorAll('.which li')];
    assert(data.includes(first(p)) && p.d.querySelector('.q[data-kind]').previousElementSibling.matches('.kind'), code);
    assert.deepStrictEqual(items.map((li) => li.querySelector('a').getAttribute('href').slice(1)), WHICH.APPS);
    assert.deepStrictEqual([...WHICH.APPS].sort(), Object.keys(text[code][WHICH.KEY].apps).sort(), code + ' compares other apps');
    items.forEach((li, i) => {
      const Q = QUESTIONS[WHICH.APPS[i]];
      assert(Q.store.startsWith(li.querySelector('h4').firstChild.textContent.trim()), code);
      assert.strictEqual(!!li.querySelector('.free'), !!Q.free);
    });
    /* Its links open the other answers, and it moves with the apps. */
    p.w.location.hash = '#tracker';
    await new Promise((r) => setTimeout(r, 5));
    assert.strictEqual(p.d.querySelector('.q[open] article').id, 'tracker');
    const moved = open(code, { kept: { at: Date.now(), rows: { 'Tracker Data Field': { total_downloads: 9e4, installs_7_days: 9e3, users_7_days: 9e3, launch_date_iso: '2025-01-16' } } } });
    assert.strictEqual(first(moved), 'Tracker Data Field');
  }
});

/* The questions about every app: what they say of the apps comes from the list of the site. */
test('the questions about every app name the right apps, and lead to their settings and to the policy', () => {
  const list = site2.apps, short = (n) => n.replace(' Data Field', '');
  languages.filter((l) => text[l.code].general).forEach(({ code }) => {
    const p = open(code), box = (id) => p.d.getElementById(id), says = box('purchase-and-trial').textContent + box('trial-or-not').textContent;
    assert.deepStrictEqual(Object.keys(text[code].general), GENERAL.IDS, code);
    list.filter((a) => a.links.free).forEach((a) => assert(says.includes(short(a.name)), code + ' does not say that ' + a.name + ' is free'));
    GENERAL.OFFLINE.forEach((n) => assert(list.some((a) => a.name === n) && box('internet').textContent.includes(short(n)), n));
    assert.strictEqual(box('usage-data').querySelector('.read').getAttribute('href'), '/privacy_policy/' + code + '/');
    const every = [...p.d.querySelectorAll('.settings')].map((s) => '#' + s.id);
    assert.deepStrictEqual([...box('look-and-options').querySelectorAll('.chips a')].map((a) => a.getAttribute('href')).sort(), every.sort());
    /* His rule: no prices, and neither way of paying is the better one. */
    assert(!/[$€£]\s?\d|\bprice/i.test(p.d.querySelector('main').textContent), code);
    assert(!/\{\w+\}|\]\(/.test(p.d.querySelector('main').textContent), code + ' has a text that was not filled');
  });
});

/* His rule: who wants to reach us presses Contact Developer. "Report a Problem", right beside it
   in the store, complains to Garmin, so no text may send anyone there, in any words. And what
   Garmin solves with the buyer is not explained here. */
const REPORT = {
  en: /report\S* (a|the) problem/, cs: /nahl[áa]\S* problém/, da: /rapporter\S* (et )?problem/, de: /problem\S* (zu )?meld|meld\S* (ein|das) problem/,
  el: /(αναφ[οέ]ρ|δηλώσ)\S* (το |ένα )?πρόβλημα|αναφορά\S* προβλ/, es: /(inform\S* de|report\S*|notific\S*) (un|el) problema/, fi: /ongelma\S* ilmoit|ilmoit\S* ongelma/,
  fr: /signal\S* (un|le) problème/, he: /דו?ו?[חי]\S* על (ה)?בעיה/, hr: /prijav\S* problem/, hu: /hibabejelent|probléma bejelent|jelents\S* be a problém/,
  id: /lapor\S* masalah/, it: /segnala\S* (un|il) problema/, ja: /問題(を|の)報告/, ko: /문제(를)? ?(신고|보고)/, ms: /lapor\S* masalah/,
  nb: /rapporter\S* (et )?problem/, nl: /probleem (te )?meld|(meld|rapporteer)\S* een probleem/, pl: /zg[łl]\S* problem/, 'pt-pt': /(relat|report|comuni)\S* (um|o) problema/,
  pt: /(relat|report|comuni)\S* (um|o) problema/, ru: /сообщ\S* о проблем/, sk: /nahl[áa]\S* problém/, sl: /prijav\S* težav/, sv: /rapporter\S* (ett )?problem/,
  th: /รายงานปัญหา/, 'zh-cn': /报告(一个)?问题/, 'zh-tw': /(回報|報告)(一個)?問題/
};
test('people are sent to Contact Developer, and never to Report a Problem', () => {
  languages.forEach(({ code }) => {
    const p = open(code), button = names.contact(code), box = (id) => p.d.getElementById(id);
    ['not-showing', 'route-silhouette'].forEach((id) => assert.strictEqual([...box(id).querySelectorAll('b')].filter((b) => b.textContent === button).length, 1, code + ', ' + id + ' does not name the button ' + button));
    const says = [p.d.body.textContent, ...[...p.d.querySelectorAll('[aria-label], [alt], [title]')].map((e) => ['aria-label', 'alt', 'title'].map((a) => e.getAttribute(a)).join(' '))].join(' ').replace(/\s+/g, ' ').toLowerCase();
    const found = REPORT[code].exec(says);
    assert(!found, code + ' sends people to Garmin: ' + (found && says.slice(Math.max(0, found.index - 60), found.index + 60)));
    /* No receipts, and a refund only says who to ask and until when. */
    const list = text[code].general['purchase-and-trial'].list;
    assert.deepStrictEqual(Object.keys(list), ['over', 'expired', 'other', 'paid', 'none', 'back', 'free'], code);
    assert(/48/.test(list.back[1]) && !/<b>/.test(list.back[1]), code + ' explains how Garmin gives the money back');
  });
});

test('the answer about an app never calls it by the name of another app', () => {
  const title = Object.fromEntries(Object.keys(QUESTIONS).map((q) => [q, stores(q).map((n) => n.replace(' Data Field', ''))]));
  /* The longest names first, so that "Split Pacer Pro" is not read as "Pacer". Hungarian may end it in "Pró". */
  const all = Object.values(title).flat().sort((a, b) => b.length - a.length);
  const named = (t) => all.filter((n) => { const re = new RegExp(n.replace(/o$/, '[oó]'), 'g'), has = re.test(t); t = t.replace(re, ''); return has; });
  const strings = (x) => (typeof x === 'string' ? [x] : x && typeof x === 'object' ? Object.values(x).flatMap(strings) : []);
  languages.forEach(({ code }) => Object.keys(QUESTIONS).forEach((q) => strings(text[code][q]).concat(strings((text[code].settings || {})[q]))
    .forEach((t) => named(t).forEach((n) => assert(title[q].includes(n), code + ', ' + q + ' speaks of ' + n + ': ' + t)))));
});
test('every setting of an app is explained, by the name the app gives it', () => {
  /* What is not a setting, and what a setting may be. */
  const other = /^(name|avg|now|time|pace|speed|eachMinutes)$|^(is|see):/;
  const plain = (x) => x.replace(/\s+/g, ' ').trim();
  languages.filter((l) => text[l.code].settings).forEach(({ code }) => {
    const p = open(code), T = text[code].settings;
    assert.deepStrictEqual(Object.keys(QUESTIONS).filter((q) => text[code][q]), Object.keys(QUESTIONS).filter((q) => p.$('#' + q + '-settings')));
    Object.keys(QUESTIONS).filter((q) => text[code][q]).flatMap((q) => (QUESTIONS[q].premium ? [q, 'premium-' + q] : [q])).forEach((q) => {
      const box = p.d.getElementById(q + '-settings'), words = names.app(q, code), face = q.startsWith('football') || q.includes('route');
      const told = [...box.querySelectorAll('.named b, h4')].map((el) => plain(el.textContent));
      /* The second target and the ones after it are the first one again; the three fields of a face are not. */
      const all = Object.keys(words).filter((k) => !other.test(k) && !/^(?!field).*[2-9]$/.test(k)).map((k) => plain(called(words[k])));
      assert.deepStrictEqual([...told].sort(), all.sort(), code + ' ' + q);
      told.forEach((t) => assert(t && !/[=:]$|^=/.test(t), t));
      /* The pieces of the screen: numbers, words of the app and the message someone typed. */
      box.querySelectorAll('.lcd span').forEach((el) => {
        const t = el.textContent, real = [words.avg, words.now, words.time + ' | ' + T.drink, 'Track Id: 7K2QX', 'HAR 1–0 OAK', 'HARBOR 1–0 OAKVALE', '5:40 ' + words['see:pm']];
        assert(/^[\d:.]+( ?km| kph| km\/h| ?\/km| mi)?$/.test(t) || real.includes(t), code + ' ' + q + ' shows "' + t + '"');
      });
    });
    /* They are the last links at the top of the answer. */
    Object.entries(QUESTIONS).filter(([q]) => text[code][q]).forEach(([q, { premium }]) => {
      const want = ['#' + q + '-settings', premium && '#premium-' + q + '-settings'].filter(Boolean);
      assert.deepStrictEqual([...p.d.querySelectorAll('#' + q + ' .jump a')].slice(-want.length).map((a) => a.getAttribute('href')), want);
    });
    /* Every text is used, and no app keeps one of a setting it does not have. */
    Object.keys(T).filter((k) => SETTINGS[k]).forEach((q) => Object.keys(T[q]).forEach((k) => assert(['title', 'intro', 'note'].includes(k) || SETTINGS[q].some((x) => x.k === k), q + ' has no setting "' + k + '"')));
    Object.keys(T.same).forEach((k) => assert(Object.keys(SETTINGS).some((q) => SETTINGS[q].some((x) => x.k === k) && !(T[q] || {})[k]), 'nobody uses same.' + k));
  });
});

/* By the widths of the letters (letters.js). It misses nothing in the alphabets of the fonts of
   the page; the other ones are an estimate there, and check.html has the last word. */
test('the texts of the drawings fit in their boxes, in every language', () => {
  const { width } = require('./letters.js');
  /* How a drawing is moved and made smaller inside another one, from left to right. */
  const place = (e, top) => {
    let k = 1, x = 0;
    for (; e && e !== top; e = e.parentNode) {
      const far = /translate\((-?[\d.]+)px/.exec(e.getAttribute('style') || '');
      if (far) x += +far[1];
      for (const [, f, a] of [...(e.getAttribute('transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)].reverse()) {
        const n = parseFloat(a);
        if (f === 'translate') x += n; else if (f === 'scale') { x *= n; k *= n; } else if (n % 360) return null;
      }
    }
    return { k, x };
  };
  const span = (t, top) => {
    const p = place(t, top), font = t.closest('[font-family]');
    if (!p) return [0, 0];
    const w = t.getAttribute('font-size') * width(t.textContent, font && /Roboto/.test(font.getAttribute('font-family')) ? 'face' : 'sans'), anchor = t.getAttribute('text-anchor');
    const x = +t.getAttribute('x') - (anchor === 'middle' ? w / 2 : anchor === 'end' ? w : 0);
    return [p.k * x + p.x, p.k * (x + w) + p.x];
  };
  const bad = new Set();
  languages.forEach(({ code: lang }) => {
    const d = new JSDOM(files[lang + '/index.html']).window.document;
    const inside = (t, top, from, to) => { const [a, b] = span(t, top); if (a < from - 1 || b > to + 1) bad.add(lang + ': ' + t.textContent + ' (' + t.closest('[id]').id + ')'); };
    d.querySelectorAll('main svg[viewBox]').forEach((svg) => { const [x, , w] = svg.getAttribute('viewBox').split(' ').map(Number); svg.querySelectorAll('text').forEach((t) => inside(t, svg, x, x + w)); });
    d.querySelectorAll('.fit').forEach((g) => {
      const box = g.querySelector('rect'), p = place(box, g), x = p.k * box.getAttribute('x') + p.x;
      g.querySelectorAll('text').forEach((t) => inside(t, g, x, x + p.k * box.getAttribute('width')));
    });
    d.defaultView.close();
  });
  assert.deepStrictEqual([...bad], []);
});

test('the drawings only show words that the app and the watch really show', async () => {
  /* Also what the apps write with no words: "3km -> 6km", "3km | 14:45 | -0:15", "--", "21.1km",
     "152 bpm", and what the reader types in the settings, digit by digit. */
  const NUMBER = /^([+-]?[\d:.]+( ?km|\/km| km\/h| bpm)?|\d+km -> \d+km|\d+km \| [\d:]+ \| [+-][\d:]+|--)$/;
  /* What these two write in English in every language, or on a page of this site. */
  const more = {
    'live-time-predictor': () => ['Pace'],
    tracker: (code) => {
      const page = names.follower(code), track = '7K2QX';
      return [...Object.values(page), 'Track Id: ' + track, 'apps.mmendelson.com/tracker', 'apps.mmendelson .com/tracker ' + track, 'apps.mmendelson', '.com/tracker', ...[1, 2, 3, 4, 5].map((n) => track.slice(0, n)),
        ...[Tracker.FIRST, 3, Tracker.STILL].flatMap((km) => { const v = Tracker.view(km, 0, { ...page, lang: languages.find((l) => l.code === code).tag }); return [v.day, v.text.clock, v.text.next]; })];
    },
    /* The teams, the league, the ground and the players are made up; the rest is the app's. */
    'football-matches': (code) => {
      const w = names.app('football-matches', code), join = (...x) => x.join(' · ');
      return [...Object.values(names.pairing(code)), 'Harbor', 'Lakeside', 'Northgate', 'Oakvale', 'HARBOR', 'OAKVALE', 'RIVERTON', 'CITY LEAGUE', 'HARBOR PARK', 'apps.mmendelson.com/fm-pair', ...[1, 2, 3, 4, 5].map((n) => 'ZA8MG'.slice(0, n)), '•', "86'", '2–1', '50%',
        join(w['see:saturday'], '14 ' + w['see:month']), join('CITY LEAGUE', '14 ' + w['see:month']), join(w['see:today'], '16:00'), join(w['see:tomorrow'], '20:30'), join('CITY LEAGUE', w['see:second']), w['see:goal'] + " Costa 81'"];
    },
    /* The free app writes in English in every language, and so does its page. Premium cuts its lines itself. */
    'route-silhouette': (code) => [...ROUTE_WORDS, ...names.app('premium-route-silhouette', code)['see:visit'].split('\\n'), ...[1, 2, 3, 4].map((n) => 'K7P2'.slice(0, n))]
  };
  const ROUTE_WORDS = ['Sat - 26 Dec 2026', 'Pace', 'Time', 'Wait for pair code...', '(up to 5 minutes)', 'Please visit', 'mmendelson.com/pair', 'and enter the code below', 'to pair your device.',
    'strava.com', 'mmendelson.com', 'Pair Watch', 'Watch code:', 'Next', 'Strava', 'Authorize', 'Paired Successfully', 'No data'];
  /* Without the hyphen of a word that goes on in the next line. */
  const bare = (t) => t.replace(/[\s-]/g, '');
  const check = (p, code, q, real) => {
    const words = [...p.d.querySelectorAll('#' + q + ' svg[role="img"]')].flatMap((svg) => {
      /* A long name takes more than one line: the lines of one label count as one. */
      const menus = [...svg.querySelectorAll('.menu, .label')];
      return [...menus.map((g) => [...g.querySelectorAll('text')].map((t) => t.textContent).join(' ')), ...[...svg.querySelectorAll('text')].filter((t) => !t.closest('.menu, .label')).map((t) => t.textContent)];
    });
    assert(words.length > 40, code + ' ' + q + ' has only ' + words.length + ' words');
    /* Only the page of the Tracker writes the decimals of each language. */
    words.filter(Boolean).forEach((w) => assert(NUMBER.test(q === 'tracker' ? w.replace(',', '.') : w) || real.some((r) => r && bare(r) === bare(w)), code + ' ' + q + ' shows "' + w + '", and neither the app nor the watch does'));
  };
  /* Nothing here changes the page, so one is enough for all the questions of a language. */
  for (const { code } of languages) {
   const p = open(code);
   Object.keys(QUESTIONS).filter((q) => text[code][q]).forEach((q) => {
    check(p, code, q, [...Object.values(names.app(q, code)), ...(names.faces(code) || []), ...names.menus(code), 'Connect IQ', ...(more[q] ? more[q](code) : [])]);
    const { avg, now } = names.app(q, code), own = p.$('#' + q + ' .parts').textContent;
    if (avg) assert(own.includes(avg) && own.includes(now), code + ' explains the pace with words that are not on the screen');
   });
   /* The questions about every app show the same screens, and what the watch writes over an app that needs an update. */
   /* The bundle: the screen of the Pacer, the code of Kiezel Pay and its two pages, which are in English for everyone. */
   if (text[code].general) check(p, code, 'bundle', [...Object.values(names.app('pacer', code)), ...KIEZEL.WORDS]);
   if (text[code].general) ['not-showing', 'look-and-options'].forEach((q) => {
    const route = names.app('route-silhouette', code), color = (k) => route.route + ' ' + route['is:' + k];
    check(p, code, q, [...Object.values(route), color('red'), color('white'), ...Object.values(names.app('pacer', code)), ...names.faces(code), ...names.menus(code), 'Connect IQ', 'IQ!', ...ROUTE_WORDS]);
   });
   closeAll();
   await pause();
  }
});

(async () => {
  let bad = 0;
  const [part, parts] = (process.argv[2] || '1/1').split('/').map(Number);
  const mine = tests.filter((t, i) => i % parts === part - 1);
  for (const [name, fn] of mine) {
    try { await fn(); console.log('ok   ' + name); } catch (e) { bad++; console.log('FAIL ' + name + '\n     ' + (e.message || e).split('\n').slice(0, 12).join('\n     ')); }
    closeAll();
    /* Lets go of the pages of this test before the next one opens its own. */
    await pause();
  }
  console.log(bad ? bad + ' of ' + mine.length + ' failed' : 'all ' + mine.length + ' passed');
  process.exit(bad ? 1 : 0);
})();
