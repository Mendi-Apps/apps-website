#!/usr/bin/env node
/*
 * test-ab.js: checks the ABC test of the home page without a browser: who gets
 * which version, in every language and at every address, and that the three send
 * the same events, each with its own letter. Needs jsdom, which this repo does
 * not carry:
 *
 *   mkdir -p /tmp/v2-test && (cd /tmp/v2-test && npm install jsdom)
 *   NODE_PATH=/tmp/v2-test/node_modules node scripts/test-ab.js
 */
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');

const ROOT = path.join(__dirname, '..');
const cache = {};
const read = (f) => cache[f] || (cache[f] = fs.readFileSync(path.join(ROOT, f), 'utf8'));
const SITE = 'https://apps.mmendelson.com';
const LANGS = [...read('index.html').matchAll(/<a href="\/([a-z-]+)\/" class="lang-option"/g)].map((x) => x[1]);
const MIN = 60 * 1000;

const tests = [];
const test = (name, fn) => tests.push([name, fn]);

/* ---------- a browser that only runs the scripts at the top of the page ---------- */

const ON = (html) => html.replace(/(var TEST='[^']+',ON=)(?:true|false)/, '$1true');
const OFF = (html) => html.replace(/(var TEST='[^']+',ON=)(?:true|false)/, '$1false');
const TEST_ID = /var TEST='([^']+)'/.exec(read('index.html'))[1];
/* A promise already kept, or already broken, that answers on the spot. */
const kept = (x) => ({ then: (ok) => kept(ok(x)) });
const broken = { then: (ok, no) => (no ? kept(no()) : broken) };

function browser(o = {}) {
  const store = (limit) => {
    const m = new Map();
    return { m, getItem: (k) => { if (limit === 'throws') throw new Error('blocked'); return m.has(k) ? m.get(k) : null; }, setItem: (k, v) => { if (limit === 'throws') throw new Error('blocked'); if (limit !== 'forgets') m.set(k, String(v)); }, removeItem: (k) => m.delete(k) };
  };
  const local = store(o.storage);
  const b = {
    local, session: store(o.storage), clock: Date.UTC(2026, 11, 26, 18), dice: o.dice, asked: [],
    away(ms) { b.clock += ms; return b; },
    tab() { const t = Object.create(b); t.session = store(o.storage); return t; },
    draw: () => JSON.parse(local.getItem('mm_ab')),
    /* Opens an address and says what the visitor ends up seeing, and where. */
    visit(url, from = '', type = 'navigate') {
      let at = new URL(url, SITE), ref = from, hops = 0, nav = type;
      for (;;) {
        const file = (at.pathname === '/index.html' ? '/' : at.pathname).replace(/^\//, '').replace(/index\.html$/, '') + 'index.html';
        const html = (o.off ? OFF : ON)(read(file));
        let to = null, again = false, page = null, loaded = [];
        const loc = { get pathname() { return at.pathname; }, get search() { return at.search; }, get hash() { return at.hash; }, get origin() { return at.origin; }, replace: (u) => { to = new URL(u, at); }, reload: () => { again = true; } };
        const top = {}, win = o.frame ? { name: o.frame === true ? '' : o.frame } : top;
        const performance = { getEntriesByType: () => [{ type: nav }] };
        const fetch = (u) => { b.asked.push(u); const f = u.replace(/^\//, '').replace(/\?.*/, '') + 'index.html'; return o.broken ? broken : kept({ ok: true, text: () => read(f) }); };
        const w = { localStorage: local, sessionStorage: this.session, performance, fetch };
        const doc = {
          referrer: ref, documentElement: { style: {}, setAttribute(k, v) { this[k] = v; } }, hidden: '',
          write: (x) => { if (page === null) doc.hidden += x; else page += x; }, open: () => { page = ''; }, close() {},
          addEventListener: (n, f) => { if (n === 'DOMContentLoaded') loaded.push(f); }
        };
        const env = { window: w, document: doc, location: loc, navigator: { languages: o.langs || ['pt-BR'] }, localStorage: local, sessionStorage: this.session, performance, fetch, history: { replaceState: (s, t, u) => { at = new URL(u, at); } }, self: win, top, setTimeout: () => 1, clearTimeout() {}, Date: { now: () => b.clock }, Math: { abs: Math.abs, floor: Math.floor, random: () => (b.dice === undefined ? Math.random() : b.dice) } };
        const run = (code) => new Function(...Object.keys(env), code)(...Object.values(env));
        const top3 = (x) => [...x.slice(0, x.indexOf('</head>')).matchAll(/<script(?: id="ab")?>([\s\S]*?)<\/script>/g)].map((m) => m[1]).filter((m) => m.includes('mm_ab') || m.includes('location.replace'));
        for (const code of top3(html)) { run(code); if (/<plaintext/.test(doc.hidden)) break; }
        if (file === 'index.html') {
          /* The second redirect of the root, at the end of the page, has to agree. */
          const first = String(to);
          run(read('assets/js/i18n.js'));
          assert.strictEqual(String(to), first, 'i18n.js goes somewhere else');
        }
        loaded.forEach((f) => f());
        if (page) { env.mmAb = w.mmAb; doc.documentElement = { style: {}, setAttribute(k, v) { this[k] = v; } }; top3(page).forEach(run); }
        if (again) { nav = 'reload'; assert(++hops < 4, 'reloads for ever'); continue; }
        if (!to) return {
          path: at.pathname + at.search + at.hash, ab: w.mmAb && { ...w.mmAb }, tag: w.mmAbTag && { ...w.mmAbTag }, referrer: doc.referrer, hops,
          shows: page ? doc.documentElement['data-ab'] : 'A', page: page || html
        };
        assert(++hops < 4, 'goes round in circles from ' + url);
        ref = SITE + at.pathname; at = to; nav = 'navigate';
      }
    }
  };
  return b;
}
const DICE = { A: 0.1, B: 0.5, C: 0.9 }, ALL = ['A', 'B', 'C'];
const G = 'https://www.google.com/';

test('the root and the 28 languages show the version drawn, on the same address', () => {
  assert.strictEqual(LANGS.length, 28);
  ALL.forEach((v) => LANGS.forEach((l) => {
    const tag = { 'pt-pt': 'pt-PT', pt: 'pt-BR', 'zh-cn': 'zh-Hans', 'zh-tw': 'zh-TW', nb: 'no', he: 'iw', id: 'in' }[l] || l;
    [['/' + l + '/', {}], ['/', { langs: [tag] }]].forEach(([from, o]) => {
      const r = browser({ dice: DICE[v], ...o }).visit(from);
      assert.strictEqual(r.path, '/' + l + '/', v + ' ' + l);
      assert.strictEqual(r.shows, v, v + ' ' + l);
      assert.strictEqual(r.ab.version, v);
      assert.deepStrictEqual(r.tag, { content_group: v, group_id: TEST_ID });
      assert(new RegExp('<html lang="' + l + '"', 'i').test(r.page), v + ' ' + l + ' is in another language');
    });
  }));
  assert.strictEqual(browser({ dice: DICE.B, langs: ['xx'] }).visit('/index.html').path, '/en/');
  assert.strictEqual(browser({ dice: DICE.C }).visit('/fr/index.html').shows, 'C');
  assert.strictEqual(browser({ dice: DICE.B }).visit('/').hops, 1);
  const b = browser({ dice: DICE.B });
  b.visit('/pt/');
  assert.deepStrictEqual(b.asked, ['/v2/pt/?v=' + TEST_ID]);
});

test('a third each, drawn again at every visit and never in the middle of one', () => {
  const got = { A: 0, B: 0, C: 0 }, after = {}, n = 1500;
  for (let i = 0; i < n; i++) {
    const b = browser(), one = b.visit('/').ab;
    assert.strictEqual(one.test, TEST_ID);
    assert.deepStrictEqual([one.draw, one.before], [1, '']);
    got[one.version]++;
    /* Reload, another language, the way back, another tab: the same visit. */
    b.away(20 * MIN); assert.deepStrictEqual(b.visit('/pt/', '', 'reload').ab, one);
    b.away(29 * MIN); assert.deepStrictEqual(b.visit('/ja/#data-fields', SITE + '/pt/').ab, one);
    b.away(29 * MIN); assert.deepStrictEqual(b.tab().visit('/?utm_source=x').ab, one);
    b.away(31 * MIN);
    const two = b.visit('/').ab;
    assert.deepStrictEqual([two.draw, two.before], [2, one.version]);
    after[one.version + two.version] = (after[one.version + two.version] || 0) + 1;
  }
  /* Five standard deviations: fails by chance once in two million runs. */
  ALL.forEach((v) => assert(Math.abs(got[v] - n / 3) < 92, v + ' ' + got[v] + ' of ' + n));
  ALL.forEach((x) => ALL.forEach((y) => assert(Math.abs(after[x + y] - n / 9) < 60, x + y + ' ' + after[x + y])));
});

test('deep links, campaign addresses and where the visitor came from survive', () => {
  ALL.forEach((v) => {
    const dice = DICE[v];
    let r = browser({ dice }).visit('/?utm_source=strava&utm_medium=social', G);
    assert.deepStrictEqual([r.path, r.referrer, r.shows], ['/pt/?utm_source=strava&utm_medium=social', G, v]);
    r = browser({ dice }).visit('/pt/?fbclid=1#watch-faces', G);
    assert.deepStrictEqual([r.path, r.referrer, r.shows], ['/pt/?fbclid=1#watch-faces', G, v]);
    assert.strictEqual(browser({ dice }).visit('/#data-fields').path, '/pt/#data-fields');
    /* The address of the previous visit is not handed to the next one. */
    const b = browser({ dice });
    b.visit('/', G);
    assert.strictEqual(b.visit('/', '').referrer, SITE + '/');
  });
});

test('the current page does not run, and is not counted, under B or C', () => {
  const html = read('index.html');
  assert(html.indexOf('<script id="ab">') < html.indexOf("gtag('config'"));
  assert(html.indexOf('<script id="ab">') < html.indexOf('<script src'));
});

test('an old address of /v2/ gets a draw like any other', () => {
  ALL.forEach((v) => {
    const r = browser({ dice: DICE[v] }).visit('/v2/de/?utm_source=x#data', G);
    assert.deepStrictEqual([r.path, r.referrer, r.shows], ['/de/?utm_source=x#data-fields', G, v]);
    assert.strictEqual(browser({ dice: DICE[v] }).visit('/v2/').path, '/pt/');
  });
  /* With the home page of the first test still in the cache, no going round in circles. */
  const b = browser();
  b.local.setItem('mm_ab', 'v2-1:v2');
  const L = { pathname: '/v2/pt/', search: '', hash: '', origin: SITE, replace() {} };
  new Function('document', 'location', 'localStorage', 'sessionStorage', 'window', /<script>\s*(\(function\(\)\{var d=[\s\S]*?)<\/script>/.exec(read('v2/pt/index.html'))[1])({ documentElement: { style: {} }, referrer: '' }, L, b.local, b.session, {});
  assert.strictEqual(b.local.getItem('mm_ab'), 'v2-1:current');
  assert.strictEqual(b.visit('/pt/').ab.draw, 1);
});

test('?ab=a, b or c opens that version, stays out of the results and does not stick', () => {
  ALL.forEach((v) => ['/?ab=' + v.toLowerCase(), '/?ab=' + v, '/en/?a=1&ab=' + v + '&b=2#watch-faces'].forEach((u) => {
    const b = browser({ dice: DICE[v === 'A' ? 'C' : 'A'] });
    let r = b.visit(u);
    assert.deepStrictEqual([r.shows, r.ab.version, r.ab.test, r.tag.group_id], [v, v, 'preview', 'preview'], u);
    assert(!/ab=/i.test(r.path), r.path);
    if (/a=1/.test(u)) assert.strictEqual(r.path, '/en/?a=1&b=2#watch-faces');
    /* It holds while that tab stays in the site, however long it takes. */
    b.away(3 * 60 * MIN);
    assert.strictEqual(b.visit('/pt/', '', 'reload').shows, v);
    assert.strictEqual(b.visit('/de/', SITE + '/pt/').shows, v);
    assert.strictEqual(b.visit('/de/', '', 'back_forward').shows, v);
    /* The address typed again gets a draw, which is not counted either. */
    r = b.visit('/');
    assert.notStrictEqual(r.shows, v);
    assert.deepStrictEqual([r.ab.test, r.ab.draw], ['preview', 1]);
    assert.strictEqual(b.visit('/pt/', '', 'reload').shows, r.shows);
    assert.strictEqual(b.tab().visit('/').ab.test, 'preview');
  }));
});

test('?ab=off takes a browser out for good, ?ab=on brings it back', () => {
  const b = browser({ dice: DICE.B });
  assert.strictEqual(b.visit('/?ab=off').shows, 'A');
  assert.strictEqual(b.away(90 * MIN).visit('/').ab, undefined);
  assert.strictEqual(b.visit('/pt/').tag, undefined);
  assert.strictEqual(b.visit('/?ab=c').shows, 'C');
  assert.deepStrictEqual([b.visit('/').ab, b.visit('/').shows], [undefined, 'A']);
  assert.strictEqual(b.visit('/?ab=on').ab.test, TEST_ID);
  /* What the first test left behind. */
  const old = browser({ dice: DICE.B });
  old.local.setItem('mm_ab', 'off'); assert.strictEqual(old.visit('/').ab, undefined);
  old.local.setItem('mm_ab', 'preview:v2'); assert.strictEqual(old.visit('/').ab.test, 'preview');
  old.local.setItem('mm_ab', 'v2-1:v2'); assert.strictEqual(old.visit('/').ab.test, TEST_ID);
});

test('turning the test off brings everybody back to the current site', () => {
  const b = browser({ dice: DICE.B }), after = browser({ off: true });
  b.visit('/');
  b.local.m.forEach((v, k) => after.local.setItem(k, v));
  assert.deepStrictEqual([after.visit('/').shows, after.visit('/').ab], ['A', undefined]);
  const off = browser({ off: true });
  off.visit('/');
  assert.strictEqual(off.local.m.size, 0);
  assert.strictEqual(off.visit('/pt/?ab=b').shows, 'B');
  assert.strictEqual(off.visit('/pt/?ab=on').ab, undefined);
});

test('another name for the test draws everybody again, from the first', () => {
  const b = browser({ dice: DICE.C });
  b.visit('/'); b.away(40 * MIN).visit('/');
  b.local.setItem('mm_ab', JSON.stringify(Object.assign(b.draw(), { t: 'abc-0' })));
  assert.deepStrictEqual(b.visit('/').ab, { test: TEST_ID, version: 'C', draw: 1, before: '' });
});

test('no storage, no test; inside a frame, no test; without the other page, the current one', () => {
  ['throws', 'forgets'].forEach((storage) => {
    const r = browser({ storage, dice: DICE.B }).visit('/');
    assert.deepStrictEqual([r.path, r.shows, r.ab], ['/pt/', 'A', undefined]);
    assert.strictEqual(browser({ storage }).visit('/pt/?ab=c').shows, 'C');
  });
  const f = browser({ frame: true, dice: DICE.B });
  assert.strictEqual(f.visit('/').shows, 'A');
  assert.strictEqual(f.local.m.size, 0);
  assert.strictEqual(browser({ frame: 'ab-check' }).visit('/pt/?ab=b').shows, 'B');
  const n = browser({ broken: true, dice: DICE.B });
  assert.deepStrictEqual([n.visit('/').shows, n.visit('/pt/').ab], ['A', undefined]);
  assert.strictEqual(n.asked.length, 1);                       // it does not insist during the visit
  n.away(31 * MIN); n.dice = DICE.A;
  assert.strictEqual(n.visit('/').ab.draw, 2);                 // the next one is as good as any
  assert.strictEqual(browser({ broken: true }).visit('/pt/?ab=c').shows, 'A');
});

test('a search engine finds the same page whatever the draw', () => {
  const same = (l) => {
    const now = read(l + '/index.html'), v2 = read('v2/' + l + '/index.html');
    [/<title>[\s\S]*?<\/title>/, /<meta name="description"[^>]*>/, /<link rel="canonical"[^>]*>/].forEach((re) => assert.strictEqual(re.exec(v2)[0], re.exec(now)[0], l + ' ' + re));
    assert.strictEqual(/<link rel="canonical" href="([^"]+)"/.exec(now)[1], SITE + '/' + l + '/');
    const alt = (h) => h.match(/<link rel="alternate" hreflang[^>]*>/g).join();
    assert.strictEqual(alt(v2), alt(now), l);
    const list = (h) => JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(h)[1]);
    assert.deepStrictEqual(list(v2), list(now), l);
    assert(!/noindex/.test(v2), l);
  };
  LANGS.forEach(same);
  assert(!/\/v2\//.test(read('sitemap.xml')));
});

/* ---------- the events, on the real pages ---------- */

async function open(version, o = {}) {
  const v2 = version !== 'A', url = SITE + '/en/';
  const errors = [], vc = new VirtualConsole();
  /* jsdom does not go anywhere: an attempt to reload shows as an error of its own. */
  let reloads = 0;
  vc.on('jsdomError', (e) => { if (/navigation/i.test(e.message)) reloads++; else if (!/scrollTo|not implemented/i.test(e.message)) errors.push(e.message); });
  const dom = new JSDOM(read((v2 ? 'v2/' : '') + 'en/index.html'), { url, runScripts: 'outside-only', virtualConsole: vc, pretendToBeVisual: true });
  const w = dom.window, d = w.document;
  Object.entries(o.cookies || {}).forEach(([k, v]) => { d.cookie = `${k}=${v}; path=/`; });
  let now = Date.UTC(2026, 11, 25, 18), ticks = [];
  w.Date.now = () => now;
  w.scrollTo = () => {};
  w.Element.prototype.scrollIntoView = () => {};
  w.matchMedia = () => ({ matches: false, addEventListener() {}, addListener() {} });
  w.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
  w.HTMLDialogElement.prototype.showModal = function () { this.setAttribute('open', ''); };
  w.HTMLDialogElement.prototype.close = function () { this.removeAttribute('open'); this.dispatchEvent(new w.Event('close')); };
  w.requestIdleCallback = (f) => setTimeout(f, 0);
  w.fetch = () => Promise.reject(new Error('offline'));
  /* A page 5000 px high in a 1000 px window; what is on screen is up to each check. */
  Object.defineProperty(d.documentElement, 'scrollHeight', { value: 5000 });
  Object.defineProperty(d.documentElement, 'clientWidth', { value: 1000 });
  w.innerHeight = 1000;
  const shown = new Set();
  w.Element.prototype.getBoundingClientRect = function () { const y = shown.has(this) ? 100 : 9000; return { left: 0, right: 200, width: 200, top: y, bottom: y + 200, height: 200, x: 0, y }; };
  if (o.ab !== null) {
    w.mmAb = Object.assign({ test: TEST_ID, version, draw: 1, before: '' }, o.ab);
    w.mmAbTag = { content_group: version, group_id: w.mmAb.test };
    if (!w.mmAb.see) w.localStorage.setItem('mm_ab', JSON.stringify(Object.assign({ t: TEST_ID, v: version, n: w.mmAb.draw, p: w.mmAb.before, at: now }, o.record)));
    if (v2) d.documentElement.setAttribute('data-ab', version);
  }
  if (o.visit) w.sessionStorage.setItem('mm_ab_visit', o.visit);
  w.eval(read('assets/js/pairing.js'));
  if (v2) ['v2/assets/core.js', 'v2/assets/v2.js'].forEach((f) => w.eval(read(f)));
  else {
    w.dataLayer = [];
    w.eval('function gtag(){dataLayer.push(arguments);}');
    w.eval(/function mmConsentGet[\s\S]*?\n  \}\n(?=  \/\/ mm_consent_v)/.exec(read('index.html'))[0]);
    ['i18n', 'script', 'consent'].forEach((f) => w.eval(read('assets/js/' + f + '.js')));
    d.getElementById('preloader').classList.add('hide');
  }
  await new Promise((r) => setTimeout(r, 20));
  const setInterval = w.setInterval;
  w.setInterval = (f, ms) => { if (ms === 1000) { ticks.push(f); return -ticks.length; } return setInterval(f, ms); };
  w.clearInterval = (id) => { if (id < 0) ticks[-id - 1] = () => {}; };
  w.eval(read('assets/js/ab.js'));
  const p = {
    w, d, errors, shown,
    pass(s, awake) { for (let i = 0; i < s; i++) { now += 1000; if (awake) d.dispatchEvent(new w.Event('pointermove')); ticks.forEach((f) => f()); } },
    skip(ms) { now += ms; },
    click(el, type = 'click', init = {}) { (typeof el === 'string' ? d.querySelector(el) : el).dispatchEvent(new w.MouseEvent(type, { bubbles: true, cancelable: true, ...init })); },
    scroll(y) { w.pageYOffset = y; w.dispatchEvent(new w.Event('scroll')); },
    all: () => Array.from(w.dataLayer || [], (a) => Array.from(a)).filter((a) => a[0] === 'event').map(([, n, q]) => [n, { ...q }]),
    reloads: () => reloads,
    draw: () => JSON.parse(w.localStorage.getItem('mm_ab')),
    ab: (name) => p.all().filter(([n]) => (name ? n === 'ab_' + name : /^ab_/.test(n))).map(([n, q]) => (name ? q : [n, q])),
    close: () => dom.window.close()
  };
  return p;
}
const YES = { mm_consent: 'granted', mm_consent_v: '2' }, NO = { mm_consent: 'denied', mm_consent_v: '2' };
const each = async (o, fn, which = ALL) => { for (const v of which) { const p = await open(v, o); await fn(p, v); assert.deepStrictEqual(p.errors, [], v); p.close(); } };

test('nothing before a yes, nothing after a no, nothing outside the test', async () => {
  for (const o of [{}, { cookies: NO }]) {
    await each(o, (p, v) => {
      p.pass(70, true); p.scroll(4000); p.pass(2);
      p.click('a[href*="apps.garmin.com"]');
      assert.deepStrictEqual(p.ab(), [], v);
      assert.strictEqual(p.w.sessionStorage.getItem('mm_ab_visit'), null);
    });
  }
  await each({ cookies: YES, ab: null }, (p, v) => {
    p.pass(70, true); p.click('a[href*="apps.garmin.com"]');
    assert.deepStrictEqual(p.ab(), [], v);
  });
});

test('a yes in the cookie bar starts it, a no stops it', async () => {
  await each({}, async (p, v) => {
    p.click(v === 'A' ? '[data-consent="accept"]' : '[data-consent="granted"]');
    await new Promise((r) => setTimeout(r, 10));
    assert.deepStrictEqual(p.ab(), [['ab_view', { content_group: v, group_id: TEST_ID, character: 'first', content_type: 'drawn', method: 'first', level: '1' }]]);
    if (v !== 'A') return;   // there a no reloads the page
    p.click('[data-consent="decline"]');
    await new Promise((r) => setTimeout(r, 10));
    const n = p.ab().length;
    p.pass(30, true); p.click('a[href*="apps.garmin.com"]');
    assert.strictEqual(p.ab().length, n);
  });
});

test('time: only with the page in sight and somebody there', async () => {
  await each({ cookies: YES }, (p, v) => {
    const at = () => p.ab('time').map((q) => q.seconds);
    p.pass(31, true);
    assert.deepStrictEqual(at(), [5, 10, 15, 20, 30], v);
    p.pass(300);                      // gone for five minutes: the minute after the last move counts
    assert.deepStrictEqual(at().pop(), 90);
    Object.defineProperty(p.d, 'visibilityState', { value: 'hidden', configurable: true });
    p.pass(200, true);
    assert.deepStrictEqual(at().pop(), 90);
    delete p.d.visibilityState;
    p.pass(35, true);
    assert.deepStrictEqual(at().pop(), 120);
    assert.strictEqual(p.ab('time')[0].content_id, '5s');   // text: the report drops a content_id of digits only
  });
});

test('another page of the same visit goes on from there, and the visit is counted once', async () => {
  await each({ cookies: YES, ab: { draw: 3, before: 'B' } }, async (p, v) => {
    assert.deepStrictEqual(p.ab('view'), [{ content_group: v, group_id: TEST_ID, character: 'after_b', content_type: 'drawn', method: 'return', level: '3' }]);
    p.pass(12, true); p.scroll(1500); p.pass(1, true);
    p.click('a[href*="apps.garmin.com"]');
    const next = await open(v, { cookies: YES, visit: p.w.sessionStorage.getItem('mm_ab_visit'), ab: { draw: 3, before: 'B' }, record: p.draw() });
    next.skip(20000); next.pass(3, true);
    next.click('a[href*="apps.garmin.com"]');
    assert.deepStrictEqual(next.ab('view').map((q) => q.content_type), ['kept']);
    assert.deepStrictEqual(next.ab('time').map((q) => q.seconds), [15]);
    assert.deepStrictEqual(next.ab('scroll'), []);
    assert.deepStrictEqual([p.ab('convert').length, next.ab('store').length, next.ab('convert').length], [1, 1, 0]);
    next.close();
    /* A new draw, same tab: from zero. */
    const other = await open(v, { cookies: YES, visit: p.w.sessionStorage.getItem('mm_ab_visit'), ab: { draw: 4, before: v } });
    other.pass(6, true); other.click('a[href*="apps.garmin.com"]');
    assert.deepStrictEqual([other.ab('view')[0].content_type, other.ab('time')[0].seconds, other.ab('convert').length], ['drawn', 5, 1]);
    other.close();
  });
});

test('a yes that only comes on the second page still counts the visit', async () => {
  await each({}, async (p, v) => {
    const next = await open(v, { cookies: YES, record: p.draw() });
    assert.strictEqual(next.ab('view')[0].content_type, 'drawn');
    next.close();
  });
});

test('whoever is there keeps the draw; whoever comes back after half an hour gets another', async () => {
  await each({}, (p, v) => {
    const see = (state) => { Object.defineProperty(p.d, 'visibilityState', { value: state, configurable: true }); p.d.dispatchEvent(new p.w.Event('visibilitychange')); };
    const start = p.draw().at;
    p.skip(20 * MIN); p.d.dispatchEvent(new p.w.Event('pointermove'));
    assert.strictEqual(p.draw().at, start + 20 * MIN, v);
    p.skip(5 * MIN); see('hidden');
    assert.strictEqual(p.draw().at, start + 25 * MIN);
    p.skip(29 * MIN); see('visible');
    assert.strictEqual(p.reloads(), 0, v);
    see('hidden'); p.skip(31 * MIN); see('visible');
    assert.strictEqual(p.reloads(), 1, v);
    /* Another tab got another draw: this one follows it, and does not touch its record. */
    const other = JSON.stringify({ t: TEST_ID, v: 'A', n: 9, at: 5 });
    p.w.localStorage.setItem('mm_ab', other);
    see('hidden'); assert.strictEqual(p.w.localStorage.getItem('mm_ab'), other);
    see('visible'); assert.strictEqual(p.reloads(), 2, v);
  });
  /* A version opened by its link stays as long as its tab. */
  await each({ cookies: YES, ab: { see: true, test: 'preview', draw: 0 } }, (p, v) => {
    p.skip(90 * MIN); p.d.dispatchEvent(new p.w.Event('visibilitychange'));
    p.click('a[href*="apps.garmin.com"]'); p.click('a[href*="apps.garmin.com"]');
    assert.deepStrictEqual([p.reloads(), p.ab('view')[0].content_type, p.ab('convert').length, p.w.localStorage.getItem('mm_ab')], [0, 'drawn', 1, null], v);
  });
});

test('depth: only the deepest mark goes out, and the marks of time repeat it', async () => {
  await each({ cookies: YES }, (p) => {
    const at = (n) => p.ab(n).map((q) => q.percent_scrolled);
    p.pass(1); assert.deepStrictEqual(at('scroll'), [20]);
    p.scroll(1500); p.scroll(0); p.pass(2); assert.deepStrictEqual(at('scroll'), [20, 50]);
    p.scroll(1700); p.pass(2, true); assert.deepStrictEqual(at('scroll'), [20, 50]);
    assert.deepStrictEqual(at('time'), [50]);
    p.scroll(4000); p.pass(5, true); assert.deepStrictEqual(at('scroll'), [20, 50, 100]);
    assert.deepStrictEqual(at('time'), [50, 100]);
    assert.strictEqual(p.ab('scroll')[0].content_id, '20');
  });
});

test('what the page notices waits while Google\'s script has no room, and leaves with the visitor', async () => {
  await each({ cookies: YES }, (p, v) => {
    const burst = () => { for (let i = 0; i < 25; i++) p.w.dataLayer.push(['event', 'site_own', {}]); };
    burst(); p.pass(1);
    assert.deepStrictEqual(p.ab('scroll'), [], v);
    p.click('a[href*="apps.garmin.com"]');
    assert.strictEqual(p.ab('store').length, 1);          // a click never waits
    p.scroll(4000); p.pass(6, true);
    assert.deepStrictEqual(p.ab('scroll').map((q) => q.percent_scrolled), [100]);   // the 20% that was waiting is part of it
    /* Twenty apps at once, on top of a burst of the site: all arrive, a few a second. */
    burst();
    const all = [...p.d.querySelectorAll('.app[data-name], .card[data-name]')];
    all.forEach((el) => p.shown.add(el));
    p.pass(2, true);
    const early = p.ab('app_view').length;
    assert(early <= 4, v + ' sends ' + early + ' at once');
    p.pass(2, true);
    assert(p.ab('app_view').length > early && p.ab('app_view').length < all.length, v);
    p.w.dispatchEvent(new p.w.Event('pagehide'));
    assert.deepStrictEqual(p.ab('app_view').map((q) => q.content_id).sort(), all.map((el) => el.dataset.name).sort(), v);
    p.pass(5, true);
    assert.strictEqual(p.ab('app_view').length, all.length);
  });
});

test('the cover of the current site does not count', async () => {
  const p = await open('A', { cookies: YES });
  p.d.getElementById('preloader').classList.remove('hide');
  p.pass(20, true);
  assert.deepStrictEqual(p.ab().map(([n]) => n), ['ab_view']);
  p.close();
});

test('an app is seen after a whole second on screen, once a visit', async () => {
  await each({ cookies: YES }, (p, v) => {
    const el = p.d.querySelector(v === 'A' ? '.card[data-name="Sunwell"]' : '.app[data-name="Sunwell"]');
    p.shown.add(el); p.pass(1); p.shown.delete(el); p.pass(2);
    assert.deepStrictEqual(p.ab('app_view'), []);
    p.shown.add(el); p.pass(5);
    assert.deepStrictEqual(p.ab('app_view').map((q) => [q.content_id, q.link_id]), [['Sunwell', 'list']], v);
  });
});

test('opening the store: app, kind, place and address, the same on the three versions', async () => {
  const seen = {};
  await each({ cookies: YES }, (p, v) => {
    p.pass(12, true);
    if (v === 'C') ['Route Silhouette', 'Sunwell'].forEach((a) => {
      p.click('.only-c[data-open="' + a + '"]');
      p.d.querySelectorAll('.sheet-acts [data-store]').forEach((el) => p.click(el));
      p.d.getElementById('sheet').close();
    });
    else {
      const links = v === 'B'
        ? ['.app [data-store="free"][data-app="Route Silhouette"]', '.app [data-store="trial"][data-app="Sunwell"]', '.app [data-store="garmin_pay"][data-app="Sunwell"]']
        : ['.card[data-name="Route Silhouette"] .ciq-badge', '.card[data-name="Sunwell"] [data-method="kiezelpay"]', '.card[data-name="Sunwell"] [data-method="garmin-pay"]'];
      links.forEach((css) => p.click(p.d.querySelector(css).firstElementChild || css));
    }
    const s = p.ab('store');
    seen[v] = s.map((q) => [q.content_id, q.method, q.link_url, q.link_domain, q.content_type]);
    assert.deepStrictEqual(s.map((q) => q.opens), [1, 2, 3]);
    assert.strictEqual(s[2].link_id, v === 'C' ? 'details' : 'list');
    assert.strictEqual(p.ab('click').filter((q) => q.content_type === 'store').length, 3);
    /* The conversion is the first one, and only that. */
    assert.deepStrictEqual(p.ab('convert'), [s[0]]);
    /* Each version's own event is still there, under its own name. */
    const own = { A: 'ciq_click', B: 'v2b_ciq_click', C: 'v2c_ciq_click' };
    ALL.forEach((x) => assert.strictEqual(p.all().filter(([n]) => n === own[x]).length, x === v ? 3 : 0, v + ' ' + own[x]));
  });
  assert.deepStrictEqual(seen.B, seen.A);
  assert.deepStrictEqual(seen.C, seen.A);
  assert.deepStrictEqual(seen.A.map((x) => x[1]), ['free', 'kiezelpay', 'garmin_pay']);
});

test('the details: who opened them, how, for how long and what came of it', async () => {
  await each({ cookies: YES }, async (p, v) => {
    const wait = () => new Promise((r) => setTimeout(r, 5));
    p.click('.app .open[data-open="Sunwell"]'); await wait();
    p.skip(7000); p.click('#sheet-close'); await wait();
    p.click('.only-c[data-open="Route Silhouette"]'); await wait();
    p.skip(3000); p.click('#sheet [data-pair]'); p.click('#sheet [data-store="free"]');
    p.d.getElementById('sheet').close(); await wait();
    p.click('#launch .only-c'); await wait();
    p.w.dispatchEvent(new p.w.Event('pagehide'));
    const few = (q) => [q.content_id, q.link_id, q.method];
    const news = p.d.querySelector('#launch [data-open]').dataset.open;
    assert.deepStrictEqual(p.ab('details').map(few), [['Sunwell', 'list', 'picture'], ['Route Silhouette', 'list', 'button'], [news, 'highlight', 'button']], v);
    assert.deepStrictEqual(p.ab('details_close').map((q) => [...few(q), q.content_type, q.seconds, q.clicks]),
      [['Sunwell', 'list', 'picture', 'nothing', 7, 0], ['Route Silhouette', 'list', 'button', 'free', 3, 2], [news, 'highlight', 'button', 'nothing', 0, 0]], v);
    assert.strictEqual(p.ab('click').filter((q) => q.content_type === 'app_details')[1].method, 'button');
    p.click('[data-more="watch"]');
    assert.deepStrictEqual([p.ab('click').pop().content_type, p.ab('click').pop().content_id], ['show_more', 'watch']);
  }, ['B', 'C']);
});

test('the wheel button also opens the store, the right one does not', async () => {
  await each({ cookies: YES }, (p) => {
    p.click('a[href*="apps.garmin.com"]', 'auxclick', { button: 1 });
    p.click('a[href*="apps.garmin.com"]', 'auxclick', { button: 2 });
    assert.strictEqual(p.ab('store').length, 1);
  });
});

test('one single download does not turn the data fields of the current site over', async () => {
  const p = await open('A');
  const order = (id, figures) => {
    const grid = p.d.querySelector('#' + id + ' .grid');
    grid.querySelectorAll(':scope > .card').forEach((c) => { const [total, installs, users] = figures[c.dataset.name] || [0, 0, 0]; Object.assign(c.querySelector('.metrics').dataset, { total, installs, users }); });
    p.w.rankCardsInGrid(grid, {});
    return [...grid.querySelectorAll(':scope > .card')].sort((a, b) => a.style.order - b.style.order).map((c) => c.dataset.name);
  };
  const L = 'Live Time Predictor', C = 'Live Pace Speed Calculator';
  const usual = { [L]: [1729, 1, 194], 'Pacer Data Field': [882, 1, 39], 'Tracker Data Field': [722, 1, 36], 'Live Predictor Premium': [356, 1, 25], 'Split Pacer Pro': [86, 0, 16], [C]: [235, 0, 9] };
  const want = [L, 'Pacer Data Field', 'Tracker Data Field', 'Live Predictor Premium', 'Split Pacer Pro', C];
  assert.deepStrictEqual(order('data-fields', usual), want);
  assert.deepStrictEqual(order('data-fields', { ...usual, [C]: [237, 2, 9] }), want, 'two downloads say nothing');
  assert.strictEqual(order('data-fields', { ...usual, [C]: [265, 30, 35] })[0], C, 'thirty do');
  p.close();
});

test('every other thing that can be pressed has a name, the same on the three versions', async () => {
  const names = {};
  await each({ cookies: YES }, (p, v) => {
    const got = {};
    p.d.querySelectorAll('a, button, .indicator, .momentum-tag').forEach((el) => {
      if (el.closest('#consent-bar, #sheet, dialog, [hidden]')) return;
      const n = p.ab('click').length;
      p.click(el);
      const q = p.ab('click')[n];
      assert(q, v + ' misses ' + el.outerHTML.slice(0, 120));
      assert(q.content_type !== 'no_action', v + ' cannot name ' + el.outerHTML.slice(0, 160));
      (got[q.content_type] = got[q.content_type] || new Set()).add(q.content_id);
    });
    p.click(v === 'A' ? 'nav a[href="#data-fields"]' : '[data-tab="data"]');
    assert.deepStrictEqual([p.ab('click').pop().content_id, p.ab('click').pop().link_id], ['data', 'header'], v);
    p.click(p.d.querySelector('h1'));
    assert.strictEqual(p.ab('click').pop().content_type, 'no_action');
    names[v] = got;
  });
  ['language', 'social', 'store'].forEach((k) => ['B', 'C'].forEach((v) => assert.deepStrictEqual([...names[v][k]].sort(), [...names.A[k]].sort(), v + ' ' + k)));
  ['watch', 'data'].forEach((k) => ALL.forEach((v) => assert(names[v].category.has(k), v + ' ' + k)));
  ['home', 'run', 'live_tracker'].forEach((k) => ALL.forEach((v) => assert(names[v].site.has(k), v + ' ' + k)));
});

test('the links to the FAQ are the same on the three versions, in the language of the page', async () => {
  /* The cards with "How to use it" and the question each one leads to. */
  const cards = [...read('index.html').matchAll(/<div class="card" data-name="([^"]+)">(?:(?!<div class="card")[\s\S])*?<a class="help-link" href="\/faq\/en\/(#[a-z-]+)"/g)].map((m) => [m[1], m[2]]);
  assert(cards.length >= 9, 'cards without the link');
  const places = ['', ...new Set(cards.map((c) => c[1]))].sort();
  LANGS.forEach((l) => {
    const links = [...new Set(read(l + '/index.html').match(/href="\/faq\/[^"]*"/g))];
    assert.deepStrictEqual(links.sort(), places.map((h) => `href="/faq/${l}/${h}"`), l);
    assert.deepStrictEqual([...new Set(read('v2/' + l + '/index.html').match(/href="\/faq\/[^"]*"/g))].sort(), links, l);
  });
  const seen = {};
  await each({ cookies: YES }, (p, v) => {
    ['Pacer Data Field', 'Split Pacer Pro'].forEach((app) => {
      if (v !== 'A') p.click((v === 'B' ? '.open' : '.only-c') + '[data-open="' + app + '"]');
      p.click(v === 'A' ? `.card[data-name="${app}"] .help-link` : '#sheet .help');
      if (v !== 'A') p.d.getElementById('sheet').close();
    });
    p.click('.foot-faq');
    const hits = p.ab('click').filter((q) => q.content_type === 'faq');
    seen[v] = hits.map((q) => [q.content_id, q.link_url]);
    assert.deepStrictEqual(hits.map((q) => q.link_id), v === 'A' ? ['list', 'list', 'footer'] : ['details', 'details', 'footer']);
    /* The page's own words stay after the texts of the language are put in. */
    assert.deepStrictEqual([...p.d.querySelectorAll('.foot-copy a')].map((a) => a.textContent), ['FAQ', 'Cookies'], v);
  });
  assert.deepStrictEqual(seen.A.map((x) => x[0]), ['Pacer Data Field', 'Split Pacer Pro', '(none)']);
  assert.deepStrictEqual([seen.B, seen.C], [seen.A, seen.A]);
});

test('the store opened from the FAQ counts for the version the visitor came from', async () => {
  /* The FAQ with what the home page left in the browser. */
  const faq = (o) => {
    const dom = new JSDOM(read('faq/en/index.html').replace(/<script(?![^>]*json)[\s\S]*?<\/script>/g, ''), { url: SITE + '/faq/en/#split-pacer-pro', runScripts: 'outside-only' }), w = dom.window, sent = [];
    w.matchMedia = () => ({ matches: false }); w.IntersectionObserver = class { observe() {} }; w.requestAnimationFrame = () => 0; w.scrollBy = () => {}; w.Element.prototype.scrollIntoView = () => {};
    w.Date.now = () => o.now; w.gtag = (...a) => sent.push(a);
    Object.entries(o.local || {}).forEach(([k, x]) => w.localStorage.setItem(k, x));
    Object.entries(o.session || {}).forEach(([k, x]) => w.sessionStorage.setItem(k, x));
    if (o.consent) w.document.cookie = 'mm_consent=' + o.consent + '; path=/';
    /* Every script of the FAQ's own, in the order of the page. */
    [...read('faq/en/index.html').matchAll(/<script src="\/(faq\/assets\/[\w-]+\.js)/g)].forEach(([, f]) => w.eval(read(f)));
    const open = (m) => w.document.querySelector(`#split-pacer-pro .get[data-method="${m}"]`).dispatchEvent(new w.Event('click'));
    return { w, open, ab: (n) => sent.filter((e) => e[1] === 'ab_' + n).map((e) => e[2]), other: () => sent.filter((e) => !/^ab_/.test(e[1])).length, draw: () => JSON.parse(w.localStorage.getItem('mm_ab')) };
  };
  await each({ cookies: YES, ab: { draw: 2, before: 'C' } }, async (p, v) => {
    p.pass(40, true); p.scroll(1500); p.pass(1, true); p.click('.foot-faq');
    p.w.dispatchEvent(new p.w.Event('pagehide'));
    const left = { local: { mm_ab: p.w.localStorage.getItem('mm_ab') }, session: { mm_ab_visit: p.w.sessionStorage.getItem('mm_ab_visit') }, consent: 'granted', now: p.draw().at + 5 * MIN };
    const f = faq(left);
    assert.strictEqual(f.draw().at, left.now, 'reading an answer keeps the visit');
    f.open('kiezelpay'); f.open('garmin-pay');
    const first = { content_group: v, group_id: TEST_ID, character: 'after_c', content_id: 'Split Pacer Pro', method: 'kiezelpay', link_id: 'faq', link_url: 'https://apps.garmin.com/apps/c3be19e9-b06e-482c-96b4-bbbc576288b2', link_domain: 'apps.garmin.com', content_type: '31-60', percent_scrolled: 50, seconds: 41, clicks: 2, opens: 1 };
    assert.deepStrictEqual(JSON.parse(JSON.stringify(f.ab('store')[0])), first);
    assert.deepStrictEqual(f.ab('store').map((q) => [q.method, q.opens]), [['kiezelpay', 1], ['garmin_pay', 2]]);
    assert.deepStrictEqual(f.ab('convert'), [f.ab('store')[0]]);
    /* The same names the home page sends. */
    p.click('a[href*="apps.garmin.com"]');
    assert.deepStrictEqual(Object.keys(f.ab('store')[0]).sort(), Object.keys(p.ab('store')[0]).sort());
    /* Back on the home page the visit already converted. */
    const back = await open(v, { cookies: YES, visit: f.w.sessionStorage.getItem('mm_ab_visit'), ab: { draw: 2, before: 'C' }, record: f.draw() });
    back.click('a[href*="apps.garmin.com"]');
    assert.deepStrictEqual([back.ab('convert').length, back.ab('store')[0].opens], [0, 3]);
    back.close();
    /* Not counted: no yes, half an hour away, a version opened by its link, out of the test, straight to the FAQ. */
    const draw = JSON.parse(left.local.mm_ab), not = (o) => { const g = faq({ ...left, ...o }); g.open('kiezelpay'); assert.deepStrictEqual([g.ab('store').length, g.ab('convert').length, g.other()], [0, 0, 1], JSON.stringify(o)); };
    not({ consent: 'denied' }); not({ consent: null }); not({ now: left.now + 40 * MIN });
    not({ session: { mm_ab_see: '{"v":"B"}' } }); not({ local: { mm_ab: '{"off":1}' } }); not({ local: { mm_ab: JSON.stringify({ ...draw, out: 1 }) } }); not({ local: {} }); not({ local: { mm_ab: 'v2-1:v2' } });
    /* The owner's own visits stay apart, as on the home page. */
    const own = faq({ ...left, local: { mm_ab: JSON.stringify({ ...draw, own: 1 }) } }); own.open('kiezelpay');
    assert.strictEqual(own.ab('store')[0].group_id, 'preview');
  });
});

test('search: once the typing stops, with whether something was found', async () => {
  await each({ cookies: YES }, async (p, v) => {
    const i = p.d.querySelector('#search, #q');
    const type = (t) => { i.value = t; i.dispatchEvent(new p.w.Event('input', { bubbles: true })); };
    type('sun'); type('Sunw'); await new Promise((r) => setTimeout(r, 1300));
    type('me@example.com'); await new Promise((r) => setTimeout(r, 1300));
    type('zzzz'); await new Promise((r) => setTimeout(r, 1300));
    type('strava'); await new Promise((r) => setTimeout(r, 1300));
    assert.deepStrictEqual(p.ab('search').map((q) => [q.search_term, q.content_type]), [['sunw', 'found'], ['zzzz', 'nothing_found'], ['strava', 'pairing']], v);
  });
});

test('the pairing links of the search: what showed and why, what was opened, never the text', async () => {
  const seen = {}, shows = {};
  await each({ cookies: YES }, async (p, v) => {
    const i = p.d.querySelector('#search, #q');
    const type = (t) => { i.value = t; i.dispatchEvent(new p.w.Event('input', { bubbles: true })); };
    const open = () => p.d.querySelectorAll('#pairing:not([hidden]) a:not([hidden])');
    /* The same answer for the same text, and the same apps. */
    shows[v] = ['strava', 'futebol', 'code', '7k2m', 'ab3cd', 'sunwell', 'xyzwk', ''].map((t) => {
      type(t);
      const cards = [...p.d.querySelectorAll('.card, .app')].filter((c) => c.style.display !== 'none' && !c.hidden).map((c) => c.dataset.name).sort();
      return [t, [...open()].map((a) => a.href), cards, !!p.d.querySelector('#search-none > p:not([hidden]), #none:not([hidden])')];
    });
    assert.deepStrictEqual(p.ab('pair_view'), [], 'nothing before the typing stops');
    type('code '); type('code 7k'); type('code 7k2m');
    p.click(open()[0].querySelector('b'));
    type('futebol'); await new Promise((r) => setTimeout(r, 1300));
    type('ab3cd'); await new Promise((r) => setTimeout(r, 1300));
    p.click(open()[0]);
    type('futebo'); await new Promise((r) => setTimeout(r, 1300));
    seen[v] = [p.ab('pair_view').map((q) => [q.content_id, q.method, q.link_id]), p.ab('click').map((q) => [q.content_type, q.content_id, q.method, q.link_id, q.link_url])];
    /* Each version also tells its own, under its own name. */
    const own = { A: '', B: 'v2b_', C: 'v2c_' };
    ALL.forEach((x) => assert.deepStrictEqual(p.all().filter(([n]) => n === own[x] + 'pair_view').map(([, q]) => [q.content_type, q.method]), x === v ? [['strava', 'code'], ['football_matches', 'name'], ['football_matches', 'code']] : [], v + x));
    assert.deepStrictEqual(p.all().filter(([n]) => n === own[v] + 'pair_click').map(([, q]) => [q.content_type, q.method, q.location || q.link_id]), [['strava', 'code', 'search'], ['football_matches', 'code', 'search']]);
    assert(!/7k|ab3cd/i.test(JSON.stringify(p.all().filter(([n]) => /pair|click/.test(n)))), v);
  });
  const FM = SITE + '/fm-pair/?lang=en', ST = 'https://api.mmendelson.com/pair';
  assert.deepStrictEqual(seen.A, [
    [['strava', 'code', 'search'], ['football_matches', 'name', 'search'], ['football_matches', 'code', 'search']],
    [['pair', 'strava', 'code', 'search', ST], ['pair', 'football_matches', 'code', 'search', FM]]]);
  assert.deepStrictEqual([seen.B, seen.C], [seen.A, seen.A]);
  assert.deepStrictEqual(shows.A.map((x) => [x[0], x[1], x[2].length, x[3]]), [
    ['strava', [ST], 2, false], ['futebol', [FM], 1, false], ['code', [ST, FM], 0, false], ['7k2m', [ST], 0, false], ['ab3cd', [FM], 0, false],
    ['sunwell', [], 1, false], ['xyzwk', [ST, FM], 0, true], ['', [], 20, false]]);
  assert.deepStrictEqual([shows.B, shows.C], [shows.A, shows.A]);
});

test('every event says the version and the test, and no parameter has a name GA4 reads as traffic', async () => {
  await each({ cookies: YES }, (p, v) => {
    p.pass(12, true); p.scroll(3000); p.pass(2); p.click('a[href*="apps.garmin.com"]'); p.click('.lang-option');
    const list = p.ab();
    assert(new Set(list.map(([n]) => n)).size >= 5);
    list.forEach(([n, q]) => {
      assert.strictEqual(q.content_group, v); assert.strictEqual(q.group_id, TEST_ID); assert.strictEqual(q.character, 'first');
      Object.entries(q).forEach(([k, x]) => { assert(!/^(source|medium|campaign)$/.test(k)); assert(x !== undefined && String(x).length <= 100, n + ' ' + k + ' ' + x); });
    });
  });
});

(async () => {
  let bad = 0;
  await Promise.all(tests.map(async ([name, fn]) => {
    try { await fn(); console.log('ok   ' + name); } catch (e) { bad++; console.log('FAIL ' + name + '\n     ' + String(e.stack || e).split('\n').slice(0, 12).join('\n     ')); }
  }));
  console.log(bad ? bad + ' failed' : 'all ' + tests.length + ' passed');
  process.exit(bad ? 1 : 0);
})();
