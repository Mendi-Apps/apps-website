#!/usr/bin/env node
/* Checks the FAQ without a browser. Needs jsdom, which this repo does not carry:

     (mkdir -p /tmp/scratch && cd /tmp/scratch && npm install jsdom)
     NODE_PATH=/tmp/scratch/node_modules node faq/build/test.js

   What only a browser can tell (nothing cut, nothing too small, on every phone) is
   measured by faq/build/check.html. */
'use strict';
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const { JSDOM } = require('jsdom');
const Pacer = require('../assets/pacer.js');
const { build, languages, REVIEW, QUESTIONS } = require('./build.js');
const names = require('./names.js');

const FAQ = path.join(__dirname, '..');
const ROOT = path.join(FAQ, '..');
const files = build();
const asset = (f) => fs.readFileSync(path.join(FAQ, 'assets', f), 'utf8');
const tests = [];
const test = (name, fn) => tests.push([name, fn]);

/* Opens a page with a clock of its own: run(ms) lets that much time go by. */
function open(lang, o = {}) {
  const html = files[lang + '/index.html'].replace(/<script(?![^>]*json)[\s\S]*?<\/script>/g, '');
  const w = new JSDOM(html, { runScripts: 'outside-only', url: 'https://apps.mmendelson.com/faq/' + lang + '/' }).window;
  let queue = [], now = 0, seen;
  w.matchMedia = (q) => ({ matches: /reduced-motion/.test(q) ? !!o.calm : !!o.narrow });
  w.IntersectionObserver = function (f) { seen = f; this.observe = () => {}; };
  w.requestAnimationFrame = (f) => queue.push(f);
  w.sent = [];
  w.gtag = (...a) => w.sent.push(a);
  w.eval(asset('pacer.js'));
  w.eval(asset('faq.js'));
  return {
    w, d: w.document, $: (q) => w.document.querySelector(q),
    see: (el, on = true) => seen([{ target: el, isIntersecting: on }]),
    run(ms) { for (const end = now + ms; now < end;) { now += 50; const q = queue; queue = []; q.forEach((f) => f(now)); } },
    waiting: () => queue.length
  };
}
const shown = (el) => !el.classList.contains('off');
const field = (p) => Object.fromEntries([...p.d.querySelectorAll('#race [data-k]')].map((e) => [e.dataset.k, e.textContent]));

test('the sums are the ones of the app', () => {
  const at = (km) => { const v = Pacer.screen(km); return [v.time, v.avg, v.left, v.eta, v.need, v.gap, v.ahead]; };
  assert.deepStrictEqual(at(5), ['26:00', '5:12/km', '5km', '52:00', '4:48/km', '+2:00', false]);
  assert.deepStrictEqual(at(8), ['40:00', '5:00/km', '2km', '50:00', '5:00/km', '+0:00', true]);
  assert.deepStrictEqual(at(9), ['44:40', '4:57/km', '1km', '49:37', '5:20/km', '-0:22', true]);
  /* At the end the middle shows the result: distance, time, average pace and difference. */
  assert.deepStrictEqual(at(10), ['49:20', '4:56/km', '10km', '49:20', '4:56/km', '-0:40', true]);
  assert.strictEqual(Pacer.screen(0.62).left, '9.38km');
  assert.strictEqual(Pacer.screen(6.1).left, '3.9km');
  for (let km = 0; km <= 10; km += 0.01) Object.values(Pacer.screen(km)).forEach((x) => assert(!/NaN|Infinity|undefined/.test(x), km + ': ' + x));
});

test('the pages in the repo are the ones build.js writes', () => {
  Object.entries(files).forEach(([f, body]) => assert.strictEqual(fs.readFileSync(path.join(FAQ, f), 'utf8'), body, f + ' is old: run build.js'));
});

languages.forEach(({ code, tag }) => test(code + ': the page is complete and stays out of the ABC test', () => {
  const html = files[code + '/index.html'], { d } = open(code);
  assert.strictEqual(d.documentElement.lang, tag);
  assert.strictEqual(/name="robots" content="noindex"/.test(html), REVIEW);
  assert(!/undefined|NaN|\[object/.test(html));
  assert(!/ab\.js|id="ab"|mmAb/.test(html), 'the FAQ must not take part in the test');
  assert.strictEqual(html.match(/G-0MHS4QK452/g).length, 2);
  Object.keys(QUESTIONS).forEach((q) => assert(d.getElementById(q), 'no address for ' + q));
  const ids = [...d.querySelectorAll('[id]')].map((e) => e.id);
  assert.strictEqual(new Set(ids).size, ids.length, 'the same id twice');
  [...html.matchAll(/url\(#([^)]+)\)/g)].forEach(([, id]) => assert(ids.includes(id), 'no ' + id));
  d.querySelectorAll('main svg:not([aria-hidden])').forEach((s) => assert(s.getAttribute('aria-label')));
  d.querySelectorAll('button').forEach((b) => assert(b.textContent.trim() || b.getAttribute('aria-label') || b.dataset.consent));
  d.querySelectorAll('a').forEach((a) => assert(a.getAttribute('href')));
  html.match(/(?:src|href)="\/[^"/][^"]*"/g).map((x) => /"\/([^"?#]*)/.exec(x)[1]).filter((f) => /\.\w+$/.test(f)).forEach((f) => assert(fs.existsSync(path.join(ROOT, f)), 'no file ' + f));
}));

test('the race goes slow, on goal, ahead and done, and starts again', () => {
  const p = open('en'), race = p.$('#race'), says = [...race.querySelectorAll('.says p')];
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

test('the field changes between average and instant every two seconds', () => {
  const p = open('en'), names = new Set();
  p.see(p.$('#race'));
  for (let t = 0; t < 4500; t += 500) { p.run(500); names.add(field(p).who); }
  assert.deepStrictEqual([...names], ['Avg', 'Instant']);
});

test('the runner can be dragged, and play goes on from there', () => {
  const p = open('en'), race = p.$('#race'), slider = race.querySelector('input'), button = race.querySelector('[data-toggle]');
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
  const p = open('en'), box = p.$('#parts'), pressed = () => [...box.querySelectorAll('button')].findIndex((b) => b.getAttribute('aria-pressed') === 'true');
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

test('nothing starts by itself for who asked for less movement', () => {
  const p = open('en', { calm: true });
  p.d.querySelectorAll('#race, #parts, [data-scenes]').forEach((e) => p.see(e));
  p.run(3000);
  assert.strictEqual(field(p).dist, '5.00 km');
  assert(!p.$('.playing'));
  p.$('#race [data-toggle]').click();
  p.run(1000);
  assert.notStrictEqual(field(p).dist, '5.00 km');
});

test('the two store buttons go where the ones of the home page go, and are counted like them', () => {
  const card = new JSDOM(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8')).window.document.querySelector('.card[data-name="Pacer Data Field"]');
  const home = (method) => card.querySelector(`[data-method="${method}"]`).href;
  const p = open('en'), gets = [...p.d.querySelectorAll('.get')];
  assert.deepStrictEqual(gets.map((a) => a.href), [home('kiezelpay'), home('garmin-pay')]);
  const { trialHours } = JSON.parse(fs.readFileSync(path.join(ROOT, 'v2/config.json'), 'utf8'));
  assert(gets[0].textContent.includes(trialHours) && !p.$('.gets').textContent.includes('{'));
  gets.forEach((a) => a.dispatchEvent(new p.w.Event('click')));
  assert.deepStrictEqual(JSON.parse(JSON.stringify(p.w.sent)), gets.map((a) => ['event', 'ciq_click', { app_name: 'Pacer Data Field', ciq_url: a.href }]));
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
test('the drawings only show words that the app and the watch really show', () => {
  const NUMBER = /^[+-]?[\d:.]+( ?km|\/km)?$/;
  languages.forEach(({ code }) => {
    const p = open(code), real = [...Object.values(names.app(code)), ...names.menus(code), 'Connect IQ'];
    const words = [...p.d.querySelectorAll('svg[role="img"]')].flatMap((svg) => {
      const menus = [...svg.querySelectorAll('.menu')];
      return [...menus.map((g) => [...g.querySelectorAll('text')].map((t) => t.textContent).join(' ')), ...[...svg.querySelectorAll('text')].filter((t) => !t.closest('.menu')).map((t) => t.textContent)];
    });
    assert(words.length > 40, code + ' has only ' + words.length + ' words');
    words.filter(Boolean).forEach((w) => assert(NUMBER.test(w) || real.includes(w), code + ' shows "' + w + '", and neither the app nor the watch does'));
    const { avg, now } = names.app(code), own = p.$('#pacer .parts').textContent;
    assert(own.includes(avg) && own.includes(now), code + ' explains the pace with words that are not on the screen');
  });
});

let bad = 0;
tests.forEach(([name, fn]) => {
  try { fn(); console.log('ok   ' + name); } catch (e) { bad++; console.log('FAIL ' + name + '\n     ' + (e.message || e).split('\n').slice(0, 12).join('\n     ')); }
});
console.log(bad ? bad + ' of ' + tests.length + ' failed' : 'all ' + tests.length + ' passed');
process.exit(bad ? 1 : 0);
