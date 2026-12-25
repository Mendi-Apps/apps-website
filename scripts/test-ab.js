#!/usr/bin/env node
/*
 * test-ab.js: checks the A/B test between the current site and /v2/ without a
 * browser: who gets which version, in every language and at every address, and
 * that both versions send the same events. Needs jsdom, which this repo does not
 * carry:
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

const tests = [];
const test = (name, fn) => tests.push([name, fn]);

/* ---------- a browser that only follows the redirects at the top of the page ---------- */

const ON = (html) => html.replace(/(var TEST='[^']+',ON=)(?:true|false)/, '$1true');
const OFF = (html) => html.replace(/(var TEST='[^']+',ON=)(?:true|false)/, '$1false');
const TEST_ID = /var TEST='([^']+)'/.exec(read('index.html'))[1];

function browser(o = {}) {
  const store = (limit) => {
    const m = new Map();
    return { m, getItem: (k) => { if (limit === 'throws') throw new Error('blocked'); return m.has(k) ? m.get(k) : null; }, setItem: (k, v) => { if (limit === 'throws') throw new Error('blocked'); if (limit !== 'forgets') m.set(k, String(v)); }, removeItem: (k) => m.delete(k) };
  };
  const local = store(o.storage), session = store(o.storage);
  const b = {
    local, session,
    /* Opens an address and returns where the visitor ends up. */
    visit(url, from = '') {
      let at = new URL(url, SITE), ref = from, hops = 0, w;
      for (;;) {
        const file = (at.pathname === '/index.html' ? '/' : at.pathname).replace(/^\//, '').replace(/index\.html$/, '') + 'index.html';
        const html = (o.off ? OFF : ON)(read(file));
        let to = null;
        const loc = { get pathname() { return at.pathname; }, get search() { return at.search; }, get hash() { return at.hash; }, get origin() { return at.origin; }, replace: (u) => { to = new URL(u, at); } };
        const top = {}, win = o.frame ? {} : top;
        w = {};
        const doc = { referrer: ref, documentElement: { style: {} } };
        const env = { window: w, document: doc, location: loc, navigator: { languages: o.langs || ['pt-BR'] }, localStorage: local, sessionStorage: session, history: { replaceState: (s, t, u) => { at = new URL(u, at); } }, self: win, top, setTimeout: () => {}, Math: { random: () => (o.dice === undefined ? Math.random() : o.dice) } };
        const run = (code) => new Function(...Object.keys(env), code)(...Object.values(env));
        const scripts = [...html.slice(0, html.indexOf('</head>')).matchAll(/<script(?: id="ab")?>([\s\S]*?)<\/script>/g)].map((x) => x[1]).filter((x) => x.includes('mm_ab') || x.includes('location.replace'));
        scripts.forEach(run);
        if (file === 'index.html') {
          /* The second redirect of the root, at the end of the page, has to agree. */
          const first = String(to);
          run(read('assets/js/i18n.js'));
          assert.strictEqual(String(to), first, 'i18n.js goes somewhere else');
        }
        if (!to) return { path: at.pathname + at.search + at.hash, ab: w.mmAb && { ...w.mmAb }, referrer: doc.referrer, hops, counted: !w['ga-disable-G-0MHS4QK452'] };
        assert(++hops < 4, 'goes round in circles from ' + url);
        ref = SITE + at.pathname; at = to;
      }
    }
  };
  return b;
}
const V2 = 0.1, CURRENT = 0.9;

test('the root and the 28 languages lead to the version drawn, in the same language', () => {
  assert.strictEqual(LANGS.length, 28);
  LANGS.forEach((l) => {
    assert.deepStrictEqual(browser({ dice: V2 }).visit('/' + l + '/').path, '/v2/' + l + '/');
    assert.deepStrictEqual(browser({ dice: CURRENT }).visit('/' + l + '/').path, '/' + l + '/');
    const tag = { 'pt-pt': 'pt-PT', pt: 'pt-BR', 'zh-cn': 'zh-Hans', 'zh-tw': 'zh-TW', nb: 'no', he: 'iw', id: 'in' }[l] || l;
    assert.strictEqual(browser({ dice: V2, langs: [tag] }).visit('/').path, '/v2/' + l + '/');
    assert.strictEqual(browser({ dice: CURRENT, langs: [tag] }).visit('/').path, '/' + l + '/');
  });
  assert.strictEqual(browser({ dice: V2, langs: ['xx'] }).visit('/index.html').path, '/v2/en/');
  assert.strictEqual(browser({ dice: V2 }).visit('/fr/index.html').path, '/v2/fr/');
  assert.strictEqual(browser({ dice: V2 }).visit('/').hops, 1);
});

test('half and half, and every visitor keeps the version', () => {
  let v2 = 0;
  const n = 1000;
  for (let i = 0; i < n; i++) {
    const b = browser(), one = b.visit('/').ab;
    assert.strictEqual(one.test, TEST_ID);
    assert.strictEqual(one.first, true);
    ['/', '/en/', '/ja/#data-fields', '/?utm_source=x'].forEach((u) => assert.deepStrictEqual(b.visit(u).ab, { ...one, first: false }));
    if (one.version === 'v2') v2++;
  }
  /* Five standard deviations: fails by chance once in two million runs. */
  assert(Math.abs(v2 - n / 2) < 80, v2 + ' of ' + n);
});

test('deep links, campaign addresses and where the visitor came from survive', () => {
  const g = 'https://www.google.com/';
  [[V2, '/v2/pt/'], [CURRENT, '/pt/']].forEach(([dice, to]) => {
    let r = browser({ dice }).visit('/?utm_source=strava&utm_medium=social', g);
    assert.strictEqual(r.path, to + '?utm_source=strava&utm_medium=social');
    assert.strictEqual(r.referrer, g);
    r = browser({ dice }).visit('/pt/?fbclid=1', g);
    assert.strictEqual(r.path, to + '?fbclid=1');
    assert.strictEqual(r.referrer, g);
  });
  assert.strictEqual(browser({ dice: V2 }).visit('/pt/#watch-faces').path, '/v2/pt/#watch');
  assert.strictEqual(browser({ dice: V2 }).visit('/#data-fields').path, '/v2/pt/#data');
  assert.strictEqual(browser({ dice: V2 }).visit('/pt/#contact').path, '/v2/pt/');
  assert.strictEqual(browser({ dice: CURRENT }).visit('/#data-fields').path, '/pt/#data-fields');
  /* The address of the previous visit is not handed to the next one. */
  const b = browser({ dice: V2 });
  b.visit('/', g);
  assert.strictEqual(b.visit('/', '').referrer, SITE + '/');
});

test('a visitor on the way to /v2/ is not counted on the current site', () => {
  const html = read('index.html');
  assert(html.indexOf('<script id="ab">') < html.indexOf("gtag('config'"));
  assert.strictEqual((html.match(/ga-disable-(G-\w+)/) || [])[1], /gtag\('config', '(G-\w+)'/.exec(html)[1]);
});

test('/v2/ opened by itself is shown, and is not part of the test', () => {
  assert.strictEqual(browser().visit('/v2/pt/').ab, undefined);
  const b = browser({ dice: CURRENT });
  b.visit('/pt/');
  assert.strictEqual(b.visit('/v2/pt/').ab, undefined);
  assert.strictEqual(b.visit('/pt/').ab.version, 'current');
  const c = browser({ dice: V2 });
  c.visit('/pt/');
  assert.strictEqual(c.visit('/v2/de/').ab.version, 'v2');
  assert.strictEqual(browser().visit('/v2/').path, '/v2/pt/');
});

test('?ab= takes a browser out, brings it back, and shows either version', () => {
  const b = browser({ dice: V2 });
  assert.strictEqual(b.visit('/?ab=off').path, '/pt/');
  assert.strictEqual(b.visit('/').ab, undefined);
  assert.strictEqual(b.visit('/pt/').path, '/pt/');
  assert.deepStrictEqual(b.visit('/?ab=on').ab, { test: TEST_ID, version: 'v2', first: true });
  assert.deepStrictEqual(b.visit('/?ab=current&utm_source=x').ab, { test: 'preview', version: 'current', first: false });
  assert.strictEqual(b.visit('/en/?a=1&ab=v2&b=2#watch-faces').path, '/v2/en/?a=1&b=2#watch');
  assert.strictEqual(b.visit('/en/').ab.test, 'preview');
  /* Off, the previews still open, and nobody else moves. */
  const off = browser({ off: true, dice: V2 });
  assert.strictEqual(off.visit('/').path, '/pt/');
  assert.strictEqual(off.visit('/').ab, undefined);
  assert.strictEqual(off.local.m.size, 0);
  assert.strictEqual(off.visit('/pt/?ab=v2').ab.version, 'v2');
  assert.strictEqual(off.visit('/pt/?ab=on').ab, undefined);
});

test('turning the test off brings everybody back to the current site', () => {
  const b = browser({ dice: V2 }), after = browser({ off: true });
  b.visit('/');
  b.local.m.forEach((v, k) => after.local.setItem(k, v));
  assert.strictEqual(after.visit('/').path, '/pt/');
  assert.strictEqual(after.visit('/v2/pt/').ab, undefined);
});

test('no storage, no test; inside a frame, no test', () => {
  ['throws', 'forgets'].forEach((storage) => {
    const r = browser({ storage, dice: V2 }).visit('/');
    assert.strictEqual(r.path, '/pt/');
    assert.strictEqual(r.ab, undefined);
  });
  const f = browser({ frame: true, dice: V2 });
  assert.strictEqual(f.visit('/').path, '/pt/');
  assert.strictEqual(f.local.m.size, 0);
});

test('without JavaScript the current site is whole, and only it is for search engines', () => {
  LANGS.forEach((l) => {
    const now = read(l + '/index.html'), v2 = read('v2/' + l + '/index.html');
    const canonical = (h) => /<link rel="canonical" href="([^"]+)"/.exec(h)[1];
    assert.strictEqual(canonical(now), SITE + '/' + l + '/');
    assert.strictEqual(canonical(v2), canonical(now), l);
    assert(!/noindex/.test(v2) && !/hreflang/.test(v2), l);
    assert(/<script id="ab">/.test(now) && /<script id="ab">/.test(v2), l);
    assert.strictEqual(/<script id="ab">[\s\S]*?<\/script>/.exec(now)[0], /<script id="ab">[\s\S]*?<\/script>/.exec(v2)[0], l + ' is out of date');
  });
  assert(!/\/v2\//.test(read('sitemap.xml')));
});

/* ---------- the events, on the real pages ---------- */

async function open(version, o = {}) {
  const v2 = version === 'v2', url = SITE + (v2 ? '/v2' : '') + '/en/';
  const errors = [], vc = new VirtualConsole();
  vc.on('jsdomError', (e) => { if (!/navigation|scrollTo|not implemented/i.test(e.message)) errors.push(e.message); });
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
  w.HTMLDialogElement.prototype.close = function () { this.removeAttribute('open'); };
  w.requestIdleCallback = (f) => setTimeout(f, 0);
  w.fetch = () => Promise.reject(new Error('offline'));
  /* A page 5000 px high in a 1000 px window; what is on screen is up to each check. */
  Object.defineProperty(d.documentElement, 'scrollHeight', { value: 5000 });
  Object.defineProperty(d.documentElement, 'clientWidth', { value: 1000 });
  w.innerHeight = 1000;
  const shown = new Set();
  w.Element.prototype.getBoundingClientRect = function () { const y = shown.has(this) ? 100 : 9000; return { left: 0, right: 200, width: 200, top: y, bottom: y + 200, height: 200, x: 0, y }; };
  if (o.ab !== null) w.mmAb = Object.assign({ test: 'v2-1', version, first: true }, o.ab);
  if (o.visit) w.sessionStorage.setItem('mm_ab_visit', o.visit);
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
    ab: (name) => p.all().filter(([n]) => (name ? n === 'ab_' + name : /^ab_/.test(n))).map(([n, q]) => (name ? q : [n, q])),
    close: () => dom.window.close()
  };
  return p;
}
const YES = { mm_consent: 'granted', mm_consent_v: '2' }, NO = { mm_consent: 'denied', mm_consent_v: '2' };
const BOTH = ['current', 'v2'];
const each = async (o, fn) => { for (const v of BOTH) { const p = await open(v, o); await fn(p, v); assert.deepStrictEqual(p.errors, [], v); p.close(); } };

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
    p.click(v === 'v2' ? '[data-consent="granted"]' : '[data-consent="accept"]');
    await new Promise((r) => setTimeout(r, 10));
    assert.deepStrictEqual(p.ab(), [['ab_view', { content_group: v, group_id: 'v2-1', content_type: 'drawn' }]]);
    if (v === 'v2') return;   // there a no reloads the page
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
    assert.strictEqual(p.ab('time')[0].content_id, '5');
  });
});

test('another page of the same visit goes on from there; half an hour later is a new visit', async () => {
  await each({ cookies: YES }, async (p, v) => {
    p.pass(12, true); p.scroll(1500); p.pass(1, true);
    const kept = p.w.sessionStorage.getItem('mm_ab_visit');
    const next = await open(v, { cookies: YES, visit: kept, ab: { first: false } });
    next.skip(20000); next.pass(3, true);
    assert.deepStrictEqual(next.ab('view').map((q) => q.content_type), ['kept']);
    assert.deepStrictEqual(next.ab('time').map((q) => q.seconds), [15]);
    assert.deepStrictEqual(next.ab('scroll'), []);
    next.skip(31 * 60000); next.pass(6, true);
    assert.strictEqual(next.ab('view').length, 2);
    assert.deepStrictEqual(next.ab('time').map((q) => q.seconds), [15, 5]);
    next.close();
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
  const p = await open('current', { cookies: YES });
  p.d.getElementById('preloader').classList.remove('hide');
  p.pass(20, true);
  assert.deepStrictEqual(p.ab().map(([n]) => n), ['ab_view']);
  p.close();
});

test('an app is seen after a whole second on screen, once a visit', async () => {
  await each({ cookies: YES }, (p, v) => {
    const el = p.d.querySelector(v === 'v2' ? '.app[data-name="Sunwell"]' : '.card[data-name="Sunwell"]');
    p.shown.add(el); p.pass(1); p.shown.delete(el); p.pass(2);
    assert.deepStrictEqual(p.ab('app_view'), []);
    p.shown.add(el); p.pass(5);
    assert.deepStrictEqual(p.ab('app_view').map((q) => [q.content_id, q.link_id]), [['Sunwell', 'list']], v);
  });
});

test('opening the store: app, kind, place and address, the same on both versions', async () => {
  const seen = {};
  await each({ cookies: YES }, (p, v) => {
    p.pass(12, true);
    const links = v === 'v2'
      ? { free: '.app [data-store="free"][data-app="Route Silhouette"]', kiezelpay: '.app [data-store="trial"][data-app="Sunwell"]' }
      : { free: '.card[data-name="Route Silhouette"] .ciq-badge', kiezelpay: '.card[data-name="Sunwell"] [data-method="kiezelpay"]', garmin_pay: '.card[data-name="Sunwell"] [data-method="garmin-pay"]' };
    Object.values(links).forEach((css) => p.click(p.d.querySelector(css).firstElementChild || css));
    if (v === 'v2') { p.click('[data-open="Sunwell"]'); p.click('#sheet [data-store="garmin_pay"]'); }
    const s = p.ab('store');
    seen[v] = s.map((q) => [q.content_id, q.method, q.link_url, q.link_domain, q.level]);
    assert.deepStrictEqual(s.map((q) => q.opens), [1, 2, 3]);
    assert.strictEqual(s[2].link_id, v === 'v2' ? 'details' : 'list');
    assert.deepStrictEqual(p.ab('click').filter((q) => q.content_type === 'store').length, 3);
    /* The events each site already had are still there. */
    assert.strictEqual(p.all().filter(([n]) => n === (v === 'v2' ? 'v2_ciq_click' : 'ciq_click')).length, 3);
  });
  assert.deepStrictEqual(seen.v2, seen.current);
  assert.deepStrictEqual(seen.v2.map((x) => x[1]), ['free', 'kiezelpay', 'garmin_pay']);
});

test('the wheel button also opens the store, the right one does not', async () => {
  await each({ cookies: YES }, (p) => {
    p.click('a[href*="apps.garmin.com"]', 'auxclick', { button: 1 });
    p.click('a[href*="apps.garmin.com"]', 'auxclick', { button: 2 });
    assert.strictEqual(p.ab('store').length, 1);
  });
});

test('every other thing that can be pressed has a name, the same on both versions', async () => {
  const names = {};
  await each({ cookies: YES }, (p, v) => {
    const got = {};
    p.d.querySelectorAll('a, button, .indicator, .momentum-tag').forEach((el) => {
      if (el.closest('#consent-bar, #sheet, dialog')) return;
      const n = p.ab('click').length;
      p.click(el);
      const q = p.ab('click')[n];
      assert(q, v + ' misses ' + el.outerHTML.slice(0, 120));
      assert(q.content_type !== 'no_action', v + ' cannot name ' + el.outerHTML.slice(0, 160));
      (got[q.content_type] = got[q.content_type] || new Set()).add(q.content_id);
    });
    p.click(v === 'v2' ? '[data-tab="data"]' : 'nav a[href="#data-fields"]');
    assert.deepStrictEqual([p.ab('click').pop().content_id, p.ab('click').pop().link_id], ['data', 'header'], v);
    p.click(p.d.querySelector('h1'));
    assert.strictEqual(p.ab('click').pop().content_type, 'no_action');
    names[v] = got;
  });
  ['language', 'social', 'store'].forEach((k) => assert.deepStrictEqual([...names.v2[k]].sort(), [...names.current[k]].sort(), k));
  ['watch', 'data'].forEach((k) => BOTH.forEach((v) => assert(names[v].category.has(k), v + ' ' + k)));
  ['home', 'run', 'live_tracker'].forEach((k) => BOTH.forEach((v) => assert(names[v].site.has(k), v + ' ' + k)));
});

test('search: once the typing stops, with whether something was found', async () => {
  await each({ cookies: YES }, async (p, v) => {
    const i = p.d.querySelector('#search, #q');
    const type = (t) => { i.value = t; i.dispatchEvent(new p.w.Event('input', { bubbles: true })); };
    type('sun'); type('Sunw'); await new Promise((r) => setTimeout(r, 1300));
    type('me@example.com'); await new Promise((r) => setTimeout(r, 1300));
    type('zzzz'); await new Promise((r) => setTimeout(r, 1300));
    assert.deepStrictEqual(p.ab('search').map((q) => [q.search_term, q.content_type]), [['sunw', 'found'], ['zzzz', 'nothing_found']], v);
  });
});

test('every event says the version and the test, and no parameter has a name GA4 reads as traffic', async () => {
  await each({ cookies: YES }, (p, v) => {
    p.pass(12, true); p.scroll(3000); p.pass(2); p.click('a[href*="apps.garmin.com"]'); p.click('.lang-option');
    const list = p.ab();
    assert(new Set(list.map(([n]) => n)).size >= 5);
    list.forEach(([n, q]) => {
      assert.strictEqual(q.content_group, v); assert.strictEqual(q.group_id, 'v2-1');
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
