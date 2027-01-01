#!/usr/bin/env node
/*
 * test.js: checks /v2/, designs B and C, without a browser. Needs jsdom, which this repo does not
 * carry: install it in any scratch folder and point NODE_PATH at it.
 *
 *   (cd /tmp/scratch && npm install jsdom)
 *   NODE_PATH=/tmp/scratch/node_modules node v2/build/test.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const { JSDOM, VirtualConsole } = require('jsdom');
const Core = require('../assets/core.js');
const { build, apps, languages, stringsFor, api, config, indexHtml, i18nSrc, familyCss } = require('./build.js');
const { KEYS, T } = require('./strings.js');

const V2 = path.join(__dirname, '..');
const LIVE = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixture-metrics.json'), 'utf8'));
const NOW = Date.parse('2026-12-23T12:00:00Z'); /* the day of fixture-metrics.json */
const files = build('2026-12-23');
const asset = (f) => fs.readFileSync(path.join(V2, 'assets', f), 'utf8');

/* Every event name the current site sends, read from its own code. */
const currentEvents = new Set(['page_view']);
['assets/js/script.js', 'assets/js/consent.js', 'assets/js/i18n.js', 'index.html'].forEach((f) => {
  const src = fs.readFileSync(path.join(V2, '..', f), 'utf8');
  for (const m of src.matchAll(/(?:gtag\(\s*["']event["']\s*,|\btrack\(|mmTrack\()\s*["'](\w+)["']/g)) currentEvents.add(m[1]);
});

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const tests = [];
const test = (name, fn) => tests.push([name, fn]);

/* Opens one language the way a visitor of design B sees it (`o.ab: 'C'` for the
   other), at the address of the home page. */
async function open(lang, o = {}) {
  const errors = [];
  const vc = new VirtualConsole();
  vc.on('jsdomError', (e) => { if (!/navigation|scrollTo/i.test(e.message)) errors.push(e.message); });
  const dom = new JSDOM(files[lang + '/index.html'], { url: 'https://apps.mmendelson.com/' + lang + '/', runScripts: 'outside-only', virtualConsole: vc, pretendToBeVisual: true });
  const w = dom.window, asked = [], ab = o.ab || 'B';
  if (o.ab !== null) { w.mmAb = { test: 't', version: ab, draw: 1, before: '' }; w.mmAbTag = { content_group: ab, group_id: 't' }; w.document.documentElement.setAttribute('data-ab', ab); }
  Object.entries(o.cookies || {}).forEach(([k, v]) => { w.document.cookie = `${k}=${v}; path=/`; });
  w.scrollTo = () => {};
  w.Date.now = () => NOW;
  w.HTMLDialogElement.prototype.showModal = function () { this.setAttribute('open', ''); };
  w.HTMLDialogElement.prototype.close = function () { this.removeAttribute('open'); this.dispatchEvent(new w.Event('close')); };
  w.fetch = (url) => {
    asked.push(String(url));
    if (url === api && typeof o.metrics === 'function') return o.metrics();
    if (url === api) return o.metrics === 'down' ? Promise.reject(new Error('down')) : o.metrics === 'odd' ? Promise.resolve({ json: async () => ({ error: 'quota' }) }) : Promise.resolve({ json: async () => LIVE });
    if (url === '/index.html') return Promise.resolve({ ok: true, text: async () => o.site || indexHtml });
    if (url === '/assets/js/i18n.js') return Promise.resolve({ text: async () => o.i18n || i18nSrc });
    return Promise.reject(new Error('unexpected ' + url));
  };
  w.requestIdleCallback = (f) => setTimeout(f, 0);
  w.eval(fs.readFileSync(path.join(V2, '..', 'assets/js/pairing.js'), 'utf8'));
  w.eval(asset('core.js'));
  w.eval(asset('v2.js'));
  await wait(30);
  const d = w.document;
  return {
    w, d, asked, errors,
    calls: () => Array.from(w.dataLayer || [], (a) => Array.from(a)),
    events: () => Array.from(w.dataLayer || [], (a) => Array.from(a)).filter((a) => a[0] === 'event').map(([, n, p]) => [n, { ...p }]),
    google: () => d.querySelectorAll('script[src*="googletagmanager"]').length,
    click: (sel) => (typeof sel === 'string' ? d.querySelector(sel) : sel).dispatchEvent(new w.MouseEvent('click', { bubbles: true, cancelable: true })),
    type: (q) => { const i = d.getElementById('q'); i.value = q; i.dispatchEvent(new w.Event('input', { bubbles: true })); },
    /* What a visitor of this design can see and press: v2.css hides the other one's. */
    mine: (sel) => [...d.querySelectorAll(sel)].filter((e) => !e.closest((ab === 'C' ? '.only-b' : '.only-c') + ', [hidden]')),
    /* `true`: only what shows without a tap on "Show more". */
    shown: (now) => [...d.querySelectorAll('.app')].filter((e) => !now || !e.classList.contains('later') || d.body.classList.contains('filtering')).filter((e) => !e.hidden && !e.closest('section').hidden).map((e) => e.dataset.name)
  };
}
const YES = { mm_consent: 'granted', mm_consent_v: '2' }, NO = { mm_consent: 'denied', mm_consent_v: '2' };

test('the committed pages are the ones the builder makes', () => {
  /* The "new" tag depends on the day, so compare with the day they were built. */
  const day = /"built":"([\d-]+)"/.exec(fs.readFileSync(path.join(V2, 'en/index.html'), 'utf8'))[1];
  Object.entries(build(day)).forEach(([f, html]) => assert.strictEqual(fs.readFileSync(path.join(V2, f), 'utf8'), html, f + ' is out of date, run build.js'));
});

test('every card of the current site is there, with the same links', () => {
  const links = (h) => new Set(h.match(/https:\/\/apps\.garmin\.com\/apps\/[0-9a-f-]{36}/g));
  const site = links(indexHtml.replace(/<!--[\s\S]*?-->/g, ''));
  assert.strictEqual(apps.length, (indexHtml.match(/class="card" data-name=/g) || []).length);
  const mine = new Set(apps.flatMap((a) => [...Object.values(a.links), ...a.versions.map((v) => v.url)]));
  assert.deepStrictEqual([...mine].sort(), [...site].sort());
  apps.forEach((a) => {
    assert(a.links.free ? !a.links.trial && !a.links.garmin_pay : a.links.trial && a.links.garmin_pay, a.name + ' has an odd set of links');
    assert(fs.existsSync(path.join(V2, '..', a.img)), a.img);
    assert(a.en, a.name + ' has no description');
    assert(fs.statSync(path.join(V2, '..', a.img)).size <= 1e5, a.img + ' is too heavy for a phone: README.md, "Adding an app"');
  });
  languages.forEach((l) => apps.forEach((a) => assert(files[l.code + '/index.html'].includes(`data-name="${Core.esc(a.name)}"`), l.code + ' misses ' + a.name)));
});

test('28 languages, complete, telling search engines the same as the current site', () => {
  assert.strictEqual(languages.length, 28);
  assert.deepStrictEqual(Object.keys(T).sort(), languages.map((l) => l.code).sort());
  const slots = (s) => (s.match(/\{\w+\}/g) || []).sort().join();
  languages.forEach((l) => {
    const { S } = stringsFor(l.code), html = files[l.code + '/index.html'];
    Object.entries(S).forEach(([k, v]) => assert(v && typeof v === 'string', l.code + ' ' + k));
    KEYS.forEach((k, i) => assert.strictEqual(slots(T[l.code][i]), slots(T.en[i]), l.code + ' ' + k));
    assert(!/undefined|\{(n|h|q|date|title)\}/.test(html.replace(/<script[\s\S]*?<\/script>/g, '')), l.code + ' shows a hole');
    assert(html.includes('<html lang="' + l.tag + '"'));
  });
  Object.entries(files).filter(([f]) => f.endsWith('.html')).forEach(([f, h]) => {
    assert.strictEqual(/<link rel="canonical" href="([^"]+)"/.exec(h)[1], 'https://apps.mmendelson.com/' + f.replace('index.html', ''), f);
    assert(!/noindex/.test(h), f);
    /* The address bar never says which design it is: no link leads to /v2/. */
    assert(!/(?:href|action)="[^"]*\/v2\/(?!assets\/)/.test(h), f);
  });
  assert(files['he/index.html'].includes('dir="rtl"'));
  /* Only the draw at the top of the current page knows this address. */
  assert(!indexHtml.replace(/<!--[\s\S]*?-->/g, '').replace(/<script id="ab">[\s\S]*?<\/script>/, '').includes('/v2/'));
});

test('opened by itself, the page hands over to the home page, same language, section and campaign', () => {
  const go = (f, at) => {
    let to = null;
    const u = new URL(at, 'https://apps.mmendelson.com'), none = { getItem: () => null, setItem() {} };
    new Function('window', 'document', 'location', 'localStorage', 'sessionStorage', /<script>\s*([\s\S]*?)<\/script>/.exec(files[f])[1])({}, { documentElement: { style: {} }, referrer: '' }, { pathname: u.pathname, search: u.search, hash: u.hash, origin: u.origin, replace: (x) => { to = x; } }, none, none);
    return to;
  };
  languages.forEach(({ code }) => assert.strictEqual(go(code + '/index.html', '/v2/' + code + '/'), '/' + code + '/'));
  assert.strictEqual(go('pt/index.html', '/v2/pt/?utm_source=x#watch'), '/pt/?utm_source=x#watch-faces');
  assert.strictEqual(go('he/index.html', '/v2/he/#data'), '/he/#data-fields');
  assert.strictEqual(go('index.html', '/v2/?ab=b'), '/?ab=b');
});

test('before a yes, and after a no, only the anonymous counts of the current site', async () => {
  const site = /gtag\('consent', 'default', (\{[\s\S]*?\})\);/.exec(indexHtml);
  assert(site, 'the consent of the current site was not found in index.html');
  const theirs = new Function('return ' + site[1])();
  for (const cookies of [{}, NO]) {
    const p = await open('pt', { cookies });
    assert.strictEqual(p.d.getElementById('consent-bar').hidden, cookies === NO);
    p.click('a[data-store]');
    const calls = p.calls();
    assert.strictEqual(p.google(), 1);
    /* Everything denied, and said before anything else: nothing is stored on the device. */
    assert.deepStrictEqual([calls[0][0], ...calls[1].slice(0, 2), { ...calls[1][2] }], ['js', 'consent', 'default', theirs]);
    assert(Object.entries(theirs).every(([k, v]) => v === 'denied' || k === 'wait_for_update'));
    assert(!calls.some((c) => c[0] === 'consent' && c[1] === 'update'));
    assert.deepStrictEqual(p.events().map((e) => e[0]), ['v2b_page_view', 'v2b_ciq_click']);
    assert.deepStrictEqual(p.errors, []);
  }
});

test('a no after a yes counts from that moment on', async () => {
  const p = await open('pt', { cookies: YES });
  p.click('[data-consent="reset"]'); p.click('[data-consent="denied"]');
  assert.deepStrictEqual(p.calls().filter((c) => c[0] === 'consent').map((c) => [c[1], c[2].analytics_storage, c[2].ad_storage]), [['default', 'denied', 'denied'], ['update', 'granted', 'granted'], ['update', 'denied', 'denied']]);
  assert.strictEqual(p.events().length, 1, 'the page is not counted twice');
});

test('a yes is for the whole family, and the page is not counted twice', async () => {
  const p = await open('en');
  p.click('[data-consent="granted"]');
  assert.strictEqual(p.google(), 1);
  assert.strictEqual(p.w.localStorage.getItem('mm_consent'), 'granted');
  assert.strictEqual(p.w.localStorage.getItem('mm_consent_v'), '2');
  assert(p.d.getElementById('consent-bar').hidden);
  const conf = p.calls().find((c) => c[0] === 'config');
  assert.strictEqual(conf[1], 'G-0MHS4QK452');
  assert.strictEqual(conf[2].send_page_view, false);
  assert.deepStrictEqual([conf[2].content_group, conf[2].group_id], ['B', 't']);
  assert.deepStrictEqual(p.events().map((e) => e[0]), ['v2b_page_view']);
  /* Without the draw (the page seen by itself for a moment) nothing starts. */
  assert.strictEqual((await open('en', { cookies: YES, ab: null })).google(), 0);
  /* Accepted the older banner: analytics only, and asked again. */
  const old = await open('en', { cookies: { mm_consent: 'granted' } });
  assert(!old.d.getElementById('consent-bar').hidden);
  assert.deepStrictEqual(old.calls().filter((c) => c[1] === 'update').map((c) => [c[2].analytics_storage, c[2].ad_storage]), [['granted', 'denied']]);
});

test('every event has a name of its own, and says which design it came from', async () => {
  for (const ab of ['B', 'C']) {
    const p = await open('pt', { cookies: YES, ab }), pre = 'v2' + ab.toLowerCase() + '_';
    const app = (n) => `.app[data-name="${n}"] `, tap = (sel) => { const [el] = p.mine(sel); assert(el, ab + ' has no ' + sel); p.click(el); };
    if (ab === 'B') ['Meridian', 'Route Silhouette'].forEach((n) => p.mine(app(n) + '[data-store]').forEach((el) => p.click(el)));
    else assert.strictEqual(p.mine('main [data-store]').length, 0, 'C shows a store button outside the details');
    tap(app('Meridian') + '.open');
    p.click('#sheet [data-store="garmin_pay"]'); p.click('#sheet [data-store="trial"]');
    p.click('#sheet-close');
    if (ab === 'C') { tap(app('Meridian') + '.cta'); p.click('#sheet-close'); }
    tap(app('Pacer Data Field') + '[data-open]');
    p.click('#sheet [data-store="other_version"]');
    p.click('#sheet-close');
    p.click('[data-more="watch"]');
    p.click('[data-tab="data"]');
    p.click('.foot-social a');
    p.click('footer a[href^="mailto"]');
    p.click('.site-switch a:first-child');
    p.click('.foot-switch a:last-child');
    p.click('.foot-switch .active');
    p.type('Futebol '); await wait(1300);
    p.click('.lang-btn');
    p.click('.lang-option[href="/he/"]');
    const ev = p.events(), names = new Set(ev.map((e) => e[0])), of = (n) => ev.filter((e) => e[0] === pre + n).map((e) => e[1]);
    assert.deepStrictEqual([...names].sort(), ['app_open', 'ciq_click', 'contact_click', 'language_change', 'link_click', 'page_view', 'pair_view', 'search', 'show_more', 'site_switch_click', 'tab_click', 'version_click'].map((n) => pre + n));
    assert(currentEvents.size > 12, 'the names of the current site were not read');
    names.forEach((n) => assert(!currentEvents.has(n), n));
    const clicks = of('ciq_click'), m = apps.find((a) => a.name === 'Meridian');
    if (ab === 'B') assert.deepStrictEqual(clicks[0], { link_url: m.links.trial, link_domain: 'apps.garmin.com', content_id: 'Meridian', link_id: 'list', method: 'trial' });
    assert.deepStrictEqual(clicks.map((c) => c.method + ' ' + c.link_id), (ab === 'B' ? ['trial list', 'garmin_pay list', 'free list'] : []).concat(['garmin_pay sheet', 'trial sheet']));
    assert.strictEqual(clicks[clicks.length - 2].link_url, m.links.garmin_pay);
    assert.deepStrictEqual(of('app_open').map((q) => q.content_id + ' ' + q.link_id + ' ' + q.method), (ab === 'B' ? ['Meridian list picture'] : ['Meridian list picture', 'Meridian list button']).concat('Pacer Data Field list picture'));
    assert.deepStrictEqual(of('show_more'), [{ content_type: 'watch', results: 12 }]);
    assert.deepStrictEqual(of('site_switch_click'), [{ to_site: 'home', location: 'header' }, { to_site: 'run', location: 'footer' }]);
    assert.deepStrictEqual(of('language_change'), [{ to_lang: 'he', method: 'globe' }]);
    assert.deepStrictEqual(of('search'), [{ search_term: 'futebol', results: 1 }]);
    assert.deepStrictEqual(p.errors, []);
  }
});

test('what Google counts by itself stays out', async () => {
  const p = await open('pt', { cookies: YES }), layer = p.w.dataLayer, read = [];
  /* The way Google's script takes over dataLayer when it loads. */
  const before = layer.push;
  layer.push = function (...m) { read.push(...m); return before.apply(layer, m); };
  ['gtm.js', 'gtm.init', 'gtm.init_consent', 'gtm.dom', 'gtm.load', 'gtm.scrollDepth', 'gtm.linkClick', 'gtm.click', 'gtm.historyChange-v2', 'gtm.formSubmit'].forEach((event) => assert(layer.push({ event }) !== false));
  p.click('.foot-social a');
  assert.deepStrictEqual(read.map((m) => m.event || m[1]), ['gtm.js', 'gtm.init', 'gtm.init_consent', 'gtm.dom', 'gtm.load', 'v2b_link_click']);
});

test('it leaves nothing the current site reads as its own', async () => {
  const p = await open('pt', { cookies: YES });
  p.type('strava'); await wait(1300);
  const keys = (s) => Object.keys({ ...s });
  assert.deepStrictEqual(keys(p.w.localStorage), []);
  assert.deepStrictEqual(keys(p.w.sessionStorage), ['v2_metrics']);
  assert.strictEqual(p.w.document.cookie.split('; ').map((c) => c.split('=')[0]).sort().join(), 'mm_consent,mm_consent_v');
});

test('contacts and numbers typed in the search are not sent', async () => {
  const p = await open('pt', { cookies: YES });
  for (const q of ['someone@example.com', '11987654321', 'v']) { p.type(q); await wait(1250); }
  assert(!p.events().some((e) => e[0] === 'v2b_search'));
});

test('live numbers show, with the rules of the design', async () => {
  const p = await open('pt', { cookies: NO });
  const t = (sel) => p.d.querySelector(sel).textContent.replace(/\s+/g, ' ').trim();
  assert.match(t('#stats'), /^[\d.]+downloads\+\d+em 7 dias$/);
  const label = (n) => p.d.querySelector(`.app[data-name="${n}"] .opens`).getAttribute('aria-label');
  /* The total on one line, the last 7 days and the active users on the next. */
  const lines = (n) => [...p.d.querySelectorAll(`.app[data-name="${n}"] .proof > span`)].map((e) => (e.children[0].tagName === 'SPAN' ? [...e.children] : [e]).map((x) => x.textContent.replace(/\s+/g, ' ')).join(' | '));
  assert.deepStrictEqual(lines('Route Silhouette'), ['1.026 downloads', '+135 em 7 dias | 174 ativos']);
  assert.strictEqual(label('Route Silhouette').replace(/\s+/g, ' '), 'Ver Route Silhouette, Nº 1 da semana, 1.026 downloads, +135 em 7 dias, 174 usuários ativos (7 dias)');
  /* Each category has its own first of the week. */
  assert.match(t('.app[data-name="Live Time Predictor"] .open'), /^Nº 1 da semana/);
  /* Each figure from 7 up, as on the current site, whatever the other two are. */
  assert.deepStrictEqual(lines('Football Matches'), ['70 downloads']);
  assert.deepStrictEqual(lines('Split Pacer Pro'), ['86 downloads', '19 ativos']);
  assert.deepStrictEqual(lines('Nightfield'), ['7 downloads', '+7 em 7 dias | 7 ativos']);
  assert.deepStrictEqual(lines('Sunwell'), []);
  assert.strictEqual(label('Sunwell'), 'Ver Sunwell, Lançamento');
  assert.strictEqual(p.d.querySelector('#launch .proof').textContent, '');
  p.click('.app[data-name="Pacer Data Field"] [data-open]');
  assert.match(t('#sheet-body'), /881downloads36Usuários ativos \(7 dias\)Testar grátis por 24 hComprar direto/);
});

test('the figures of a card follow the floor of the current site, and nothing else', () => {
  const current = fs.readFileSync(path.join(V2, '..', 'assets/js/script.js'), 'utf8');
  assert.deepStrictEqual([...current.matchAll(/\$\{(total|installs|users)\s*>= (\d+)/g)].map((x) => x[1] + +x[2]), ['total', 'installs', 'users'].map((k) => k + config.showFrom));
  const m = Core.model(apps, LIVE, config, NOW);
  languages.forEach(({ code, tag }) => {
    const V = Core.view({ S: stringsFor(code).S, tag, config }), nf = new Intl.NumberFormat(tag);
    m.apps.forEach((a) => {
      const got = [...new JSDOM(V.proof(a)).window.document.querySelectorAll('span:not(.now)')].map((e) => [e.querySelector('b').textContent, e.textContent]);
      const want = [[a.n.total, ''], [a.n.week, '+'], [a.n.users, '']].filter(([n]) => n >= 7).map(([n, plus]) => plus + nf.format(n));
      assert.deepStrictEqual(got.map((x) => x[0]), want, code + ' ' + a.name);
      got.forEach(([n, line]) => assert(/\p{L}{2}|\p{Script=Han}/u.test(line.replace(n, '')) && !/[{}]/.test(line), code + ' "' + line + '" has no word beside the figure'));
    });
  });
});

test('figures that arrive while someone is using the page go in their place, the launch included', async () => {
  let answer;
  const p = await open('pt', { cookies: NO, metrics: () => new Promise((ok) => { answer = ok; }) });
  const launch = p.d.querySelector('#launch [data-open]'), first = p.d.querySelector('.app'), name = launch.dataset.open;
  assert(p.d.body.classList.contains('waiting'), 'the cards keep the place of the figures to come');
  p.click('h1');
  answer({ json: async () => ({ ...LIVE, [name]: { ...LIVE[name], total_downloads: 40, installs_7_days: 12, users_7_days: 6 } }) });
  await wait(30);
  assert(!p.d.body.classList.contains('waiting'));
  assert.strictEqual(p.d.querySelector('#launch [data-open]'), launch);
  assert.strictEqual(p.d.querySelector('.app'), first);
  assert.strictEqual(launch.querySelector('.proof').textContent, '40 downloads+12 em 7 dias');
  assert.match(launch.querySelector('.opens').getAttribute('aria-label'), /40 downloads, \+12 em 7 dias$/);
  assert.match(p.d.querySelector('.app[data-name="Route Silhouette"] .proof').textContent, /^1\.026 downloads\+135 em 7 dias174 ativos$/);
  assert.deepStrictEqual(p.errors, []);
});

test('details opened before the live figures show them as soon as they come', async () => {
  let answer;
  const p = await open('pt', { cookies: NO, metrics: () => new Promise((ok) => { answer = ok; }) });
  p.click('.app[data-name="Route Silhouette"] [data-open]');
  const cta = p.d.querySelector('#sheet-body .cta');
  assert.strictEqual(p.d.querySelector('#sheet-body .stats').children.length, 1, 'only the total is known at first');
  assert.strictEqual(p.d.querySelector('#sheet-body .tag').className, 'tag soon');
  answer({ json: async () => LIVE });
  await wait(30);
  assert.strictEqual(p.d.querySelector('#sheet-body .stats').children.length, 3);
  assert.strictEqual(p.d.querySelector('#sheet-body .tag').textContent, 'Nº 1 da semana');
  assert.strictEqual(p.d.querySelector('#sheet-body .cta'), cta, 'the buttons are not redrawn under a finger');
  assert.deepStrictEqual(p.errors, []);
});

test('without the numbers the page stays whole', async () => {
  for (const metrics of ['down', 'odd']) {
    const p = await open('pt', { cookies: NO, metrics });
    assert.strictEqual(p.shown().length, 20);
    assert.match(p.d.getElementById('stats').textContent, /^[\d.]+downloads$/);
    assert(!p.d.body.classList.contains('waiting'));
    assert(!/7 dias|Em alta|Nº 1/.test(p.d.querySelector('main').textContent.replace(/\s+/g, ' ')));
    assert.match(p.d.querySelector('.app[data-name="Route Silhouette"] .proof').textContent, /^[\d.]+ downloads$/);
    assert(p.d.querySelectorAll('.app a.cta').length === 20 && p.d.querySelectorAll('.app .only-c').length === 20);
    assert.deepStrictEqual(readOrder(p).slice(0, 2), ['Route Silhouette', 'Premium Route Silhouette'], 'the totals give the order');
    assert.deepStrictEqual(['Route Silhouette', 'Premium Route Silhouette', 'Live Time Predictor', 'Pacer Data Field'].map((n) => p.d.querySelector(`.app[data-name="${n}"] .tag`).textContent), ['O mais baixado', 'Destaque', 'O mais baixado', 'Destaque']);
    assert(!p.d.querySelector('.soon'), 'something still waits for a figure that will not come');
    assert.deepStrictEqual(p.errors, []);
  }
});

/* The rule of the tags and of the top, written a second time from the words of the
   owner's approval (2026-12-26), so that a slip in core.js does not pass as right. */
const rowsAt = (live) => (live ? 'installs_7_days' : 'last_week');
function expected(rows, now, live = true) {
  const list = apps.map((a) => {
    const r = rows[a.name] || {}, week = +r[rowsAt(live)] || 0, total = +r.total_downloads || 0;
    return { name: a.name, kind: a.kind, paid: !a.links.free, week, total, days: r.launch_date_iso ? (now - Date.parse(r.launch_date_iso)) / 864e5 : null };
  });
  const top = (l, ...by) => l.slice().sort((x, y) => by.reduce((d, f) => d || f(y) - f(x), 0))[0];
  const week = (a) => a.week, total = (a) => a.total, fresh = (a) => a.days !== null && a.days <= 30, seen = (a) => (a.week >= 7 ? a.week : 0);
  const first = (l) => top(l.filter((a) => a.week >= 10), week, total), most = (l) => top(l.filter((a) => a.total), total), of = (k) => list.filter((a) => a.kind === k);
  const paid = ['watch', 'data'].map((k) => top(list.filter((a) => a.kind === k && a.paid && a.total), total)).filter(Boolean);
  const grew = (a) => a.week >= 10 && a.total >= 100 && a.week / a.total >= 0.15;
  /* In the lists, the first of the week and the most downloaded are those of the category; at the top, those of the page. */
  const tag = (a, l) => (a === first(l) ? 'first' : a === most(l) ? 'top' : paid.includes(a) ? 'pick' : grew(a) ? 'hot' : fresh(a) ? 'new' : '');
  list.forEach((a) => { a.tag = tag(a, of(a.kind)); a.wide = tag(a, list); });
  const launch = top(list.filter(fresh), (a) => -Math.floor(a.days), week, total) || top(list.filter((a) => a.wide === 'hot'), (a) => a.week / a.total, total) || top(paid, seen, total);
  return { tags: Object.fromEntries(list.map((a) => [a.name, a.tag])), launch };
}

/* The order read off the cards themselves, the way a person would: first of all the
   leader of the list, then the tags one after the other, then the cards without one. In
   each of these steps the downloads of the week go down, after them the people who used
   the app in the week, and after them the totals. */
function readOrder(p) {
  const num = (t) => +t.replace(/\D/g, ''), STEPS = ['pick', 'top', 'hot', 'new', ''];
  ['watch', 'data'].forEach((k) => {
    const cards = [...p.d.querySelectorAll('#' + k + '-grid .app')].map((el) => {
      const last = [...el.querySelectorAll('.proof .now b')].map((b) => b.textContent), all = el.querySelector('.proof > span:not(.now) b'), tag = el.querySelector('.tag');
      return { name: el.dataset.name, week: num(last.find((t) => t[0] === '+') || '0'), users: num(last.find((t) => t[0] !== '+') || '0'), total: all ? num(all.textContent) : 0, tag: tag ? tag.className.replace('tag ', '') : '' };
    });
    const [lead, ...rest] = cards;
    if (cards.some((c) => c.tag === 'first')) assert.strictEqual(lead.tag, 'first', lead.name + ' leads in place of the first of the week');
    else { assert.strictEqual(lead.tag, 'top', lead.name + ' leads in place of the most downloaded'); rest.forEach((c) => assert(lead.total >= c.total, lead.name + ' leads with less than ' + c.name)); }
    rest.slice(1).forEach((c, i) => {
      const b = rest[i], at = b.name + ' before ' + c.name, x = STEPS.indexOf(b.tag), y = STEPS.indexOf(c.tag);
      assert(x >= 0 && y >= 0 && x <= y, at);
      if (x === y) assert(b.week > c.week || (b.week === c.week && (c.tag === 'new' || b.users > c.users || (b.users === c.users && b.total >= c.total))), at);
    });
  });
  return p.shown();
}
const tagsOf = (p) => Object.fromEntries([...p.d.querySelectorAll('.app')].map((el) => { const t = el.querySelector('.tag'); return [el.dataset.name, t ? t.className.replace('tag ', '') : '']; }));
const aged = (rows, days) => Object.fromEntries(Object.entries(rows).map(([k, r]) => [k, { ...r, launch_date_iso: new Date(Date.parse(r.launch_date_iso) - days * 864e5).toISOString().slice(0, 10) }]));
const service = (rows) => () => Promise.resolve({ json: async () => rows });

test('the order can be read off the cards, and each tag is the right one, whatever the figures are', async () => {
  const p = await open('pt', { cookies: NO });
  assert.deepStrictEqual(readOrder(p), ['Route Silhouette', 'Premium Route Silhouette', 'Meridian', 'Nightfield', 'Backsweep', 'Sunwell',
    'Demotivation', 'Discomfort', 'Cutout', 'Time Across The Galaxy', 'Dynamic Hours', 'Volty', 'Solve for X', 'Football Matches',
    'Live Time Predictor', 'Pacer Data Field', 'Tracker Data Field', 'Live Predictor Premium', 'Split Pacer Pro', 'Live Pace Speed Calculator']);
  assert.deepStrictEqual(tagsOf(p), expected(LIVE, NOW).tags);
  /* Other weeks, drawn at random but the same on every run. */
  let seed = 7;
  const draw = (n) => { seed = (seed * 48271) % 2147483647; return seed % n; }, tops = new Set(), leads = new Set();
  for (let run = 0; run < 40; run++) {
    const old = run % 4 === 0 ? 31 : 0, slow = run % 8 === 0;
    const other = Object.fromEntries(Object.entries(LIVE).map(([k, r]) => {
      const total = draw(3) ? draw(2000) : draw(30);
      return [k, { ...r, total_downloads: total, installs_7_days: Math.min(total, slow || draw(3) ? draw(12) : draw(200)), users_7_days: Math.min(total, draw(90)), launch_date_iso: new Date(NOW - (old + draw(120)) * 864e5).toISOString().slice(0, 10) }];
    }));
    const q = await open(languages[run % languages.length].code, { cookies: NO, metrics: service(other) }), want = expected(other, NOW);
    readOrder(q);
    assert.deepStrictEqual(tagsOf(q), want.tags, 'run ' + run);
    assert.strictEqual(q.d.querySelector('#launch [data-open]').dataset.open, want.launch.name, 'run ' + run);
    const at = want.launch.days <= 30 ? 'new' : want.launch.wide;
    assert.strictEqual(q.d.querySelector('#launch .tag').className, 'tag ' + at, 'run ' + run);
    tops.add(q.d.querySelector('#launch .tag').className); q.d.querySelectorAll('.app:first-child .tag').forEach((t) => leads.add(t.className));
  }
  assert(tops.has('tag new') && tops.has('tag hot') && tops.size > 2 && leads.has('tag first') && leads.has('tag top'), 'the figures drawn do not cover the cases: ' + [...tops, ...leads]);
});

test('the top of the page always has an app: a launch, a rising one or the paid one people download', async () => {
  const at = async (rows) => { const p = await open('pt', { cookies: NO, metrics: service(rows) }); readOrder(p); assert.deepStrictEqual(p.errors, []); return ['.name', '.tag'].map((k) => p.d.querySelector('#launch ' + k).textContent).join(', '); };
  const calm = (rows) => ({ ...rows, Meridian: { ...rows.Meridian, installs_7_days: 12 } });
  assert.strictEqual(await at(LIVE), 'Backsweep, Lançamento');
  assert.strictEqual(await at(calm(LIVE)), 'Backsweep, Lançamento', 'a launch needs no rising app');
  /* A month later, with nothing new. */
  assert.strictEqual(await at(aged(LIVE, 31)), 'Meridian, Em alta');
  assert.strictEqual(await at({ ...aged(LIVE, 31), Cutout: { ...LIVE.Cutout, installs_7_days: 60 } }), 'Cutout, Em alta', 'the one that grew the most');
  assert.strictEqual(await at(aged(calm(LIVE), 31)), 'Premium Route Silhouette, Destaque');
  /* A data field gets there by the same rule, with the tag that is true of the whole page and not only of its list. */
  const field = { ...aged(LIVE, 31), 'Split Pacer Pro': { ...LIVE['Split Pacer Pro'], total_downloads: 140, installs_7_days: 40 } };
  assert.strictEqual(await at(field), 'Split Pacer Pro, Em alta');
  assert.strictEqual(tagsOf(await open('pt', { cookies: NO, metrics: service(field) }))['Split Pacer Pro'], 'first');
  /* The launch tag ends with the first month, at the top as on the card. */
  const only = (days) => aged({ ...calm(LIVE), ...Object.fromEntries(['Backsweep', 'Sunwell'].map((n) => [n, { ...LIVE[n], launch_date_iso: '2026-10-01' }])), Nightfield: { ...LIVE.Nightfield, launch_date_iso: '2026-12-23' } }, days);
  assert.strictEqual(await at(only(29)), 'Nightfield, Lançamento');
  assert.strictEqual(await at(only(31)), 'Premium Route Silhouette, Destaque');
  /* A launch at the top is a launch there, even when it is first of the week in the list. */
  const p = await open('pt', { cookies: NO, metrics: service({ ...LIVE, Sunwell: { ...LIVE.Sunwell, launch_date_iso: '2026-12-23', total_downloads: 300, installs_7_days: 300 } }) });
  assert.deepStrictEqual(['#launch .tag', '.app[data-name="Sunwell"] .tag'].map((k) => p.d.querySelector(k).textContent), ['Lançamento', 'Nº 1 da semana']);
  assert.match(p.d.querySelector('#launch .opens').getAttribute('aria-label'), /^Ver Sunwell, Lançamento, /);
  /* And with next to nothing known, the page still opens with one. */
  assert.strictEqual(Core.model(apps, { Sunwell: { total_downloads: 1, launch_date_iso: '2026-12-23' } }, config, NOW).launch.name, 'Sunwell');
  assert(Core.model(apps, {}, config, NOW).launch.name);
});

test('an app moves by itself as its figures change, and no tag stands behind a card without one', () => {
  const place = (row, now) => Core.model(apps, { ...LIVE, Sunwell: { launch_date_iso: '2026-12-22', users_7_days: 0, ...row } }, config, now).watch.findIndex((a) => a.name === 'Sunwell') + 1;
  assert.strictEqual(place({ total_downloads: 3, installs_7_days: 3 }, NOW), 6);
  assert.strictEqual(place({ total_downloads: 27, installs_7_days: 27 }, NOW), 4, 'first of the launches');
  assert.strictEqual(place({ total_downloads: 110, installs_7_days: 110 }, NOW), 3, 'rising');
  assert.strictEqual(place({ total_downloads: 400, installs_7_days: 300 }, NOW), 1, 'first of the week');
  assert.strictEqual(place({ total_downloads: 800, installs_7_days: 3 }, NOW), 2, 'the most downloaded paid one');
  assert.strictEqual(place({ total_downloads: 30, installs_7_days: 2 }, NOW + 40 * 864e5), 13, 'one of the others after a month');
  /* "Most downloaded" that is not first of the week comes third, right after the paid one. */
  const two = Core.model(apps, { ...LIVE, 'Route Silhouette': { ...LIVE['Route Silhouette'], total_downloads: 3120, installs_7_days: 5 } }, config, NOW);
  assert.deepStrictEqual(two.watch.slice(0, 4).map((a) => a.name + ' ' + a.tag), ['Meridian first', 'Premium Route Silhouette pick', 'Route Silhouette top', 'Nightfield new']);
  assert.deepStrictEqual(two.data.slice(0, 2).map((a) => a.name + ' ' + a.tag), ['Live Time Predictor first', 'Pacer Data Field pick']);
  /* Without a good week, the most downloaded of the category leads and says so. */
  const quiet = Core.model(apps, { ...LIVE, 'Live Time Predictor': { ...LIVE['Live Time Predictor'], installs_7_days: 4 } }, config, NOW);
  assert.deepStrictEqual(quiet.data.slice(0, 3).map((a) => a.name + ' ' + a.tag), ['Live Time Predictor top', 'Pacer Data Field pick', 'Tracker Data Field null']);
  /* Data fields move too, though few of them are downloaded in a week: first by the people who use them, and to the front with a good week. */
  const fields = (row) => Core.model(apps, { ...LIVE, 'Live Time Predictor': { ...LIVE['Live Time Predictor'], installs_7_days: 4 }, 'Split Pacer Pro': { ...LIVE['Split Pacer Pro'], total_downloads: 90, installs_7_days: 0, users_7_days: 16, ...row } }, config, NOW).data.map((a) => a.name).indexOf('Split Pacer Pro') + 1;
  assert.strictEqual(fields({ users_7_days: 5 }), 6, 'a figure the card hides decides nothing');
  assert.strictEqual(fields({ users_7_days: 60 }), 3, 'the most used of the others');
  assert.strictEqual(fields({ installs_7_days: 7 }), 3, 'a week that shows comes before the people using it');
  assert.strictEqual(fields({ installs_7_days: 12 }), 1, 'first of the week among data fields');
});

test('the page opens in the last known order, says nothing of it, and settles when the figures come', async () => {
  const baked = new JSDOM(files['pt/index.html']).window.document;
  const names = (d) => [...d.querySelectorAll('#watch-grid .app')].map((e) => e.dataset.name);
  const last = JSON.parse(fs.readFileSync(path.join(V2, 'snapshot.json'), 'utf8'));
  const shows = (n) => last[n].last_week >= config.showFrom;
  /* The same order that those figures would give if they were today's. */
  const asLive = Object.fromEntries(Object.entries(last).map(([k, r]) => [k, { ...r, installs_7_days: r.last_week, users_7_days: r.last_users }]));
  const then = Date.parse('2026-12-23'), sure = expected(last, then, false).tags;
  assert.deepStrictEqual(names(baked), Core.model(apps, asLive, config, then).watch.map((a) => a.name));
  /* A tag that no week can change is there from the start. One that hangs on the old week only has its place kept. */
  baked.querySelectorAll('#lists .app').forEach((el) => {
    const tag = el.querySelector('.tag'), key = sure[el.dataset.name];
    assert.strictEqual(tag ? tag.className : '', !key ? '' : key === 'first' || key === 'hot' ? 'tag soon' : 'tag ' + key, el.dataset.name);
    if (key === 'first' || key === 'hot') assert(tag.textContent === '' && !/Nº 1|Em alta/.test(el.querySelector('.opens').getAttribute('aria-label')), el.dataset.name);
  });
  assert.strictEqual(Object.values(sure).filter((k) => k === 'first' || k === 'hot').length, baked.querySelectorAll('.tag.soon').length);
  /* The old figures stay off the page. The cards that had them say what is coming, on the line where it will be. */
  baked.querySelectorAll('#lists .app').forEach((el) => {
    const n = el.dataset.name, soon = [...el.querySelectorAll('.now > .soon')].map((x) => x.textContent.trim());
    assert.deepStrictEqual(soon, [shows(n) && 'em 7 dias', last[n].last_users >= config.showFrom && 'ativos'].filter(Boolean), n);
    assert.strictEqual(el.querySelectorAll('.now > :not(.soon)').length, 0, n);
    assert(!el.querySelector('.proof').textContent.includes('+'), 'an old weekly figure is on the page');
  });

  /* Scrolled down, or after answering the cookie notice: the cards still take their places, the same ones, not new copies. */
  let answer;
  const later = () => new Promise((ok) => { answer = () => ok({ json: async () => LIVE }); });
  const p = await open('pt', { metrics: later });
  const cards = new Map([...p.d.querySelectorAll('.app')].map((el) => [el.dataset.name, el]));
  p.click('[data-consent="denied"]');
  Object.defineProperty(p.w, 'pageYOffset', { value: 700, configurable: true });
  answer(); await wait(30);
  readOrder(p);
  assert.deepStrictEqual(p.shown().slice(0, 3), ['Route Silhouette', 'Premium Route Silhouette', 'Meridian']);
  p.d.querySelectorAll('.app').forEach((el) => assert.strictEqual(el, cards.get(el.dataset.name)));

  /* With an app open or a search under way the list keeps still, with the figures in place. */
  for (const use of [(q) => q.click('.app [data-open]'), (q) => q.type('e'), (q) => q.d.querySelector('.app .opens').focus()]) {
    const q = await open('pt', { cookies: NO, metrics: later }), before = names(q.d);
    use(q); answer(); await wait(30);
    assert.deepStrictEqual(names(q.d), before);
    assert.strictEqual(q.d.querySelectorAll('.soon').length, 0);
    assert.match(q.d.querySelector('.app[data-name="Meridian"] .proof').textContent, /\+28 em 7 dias/);
    assert.deepStrictEqual(q.errors, []);
    if (q.d.getElementById('q').value) { q.type(''); readOrder(q); assert.notDeepStrictEqual(names(q.d), before); }
  }
});

test('search finds by name, text, section and free, in the language of the page', async () => {
  const find = async (lang, q) => { const p = await open(lang, { cookies: NO }); p.type(q); return p.shown().sort(); };
  assert.deepStrictEqual(await find('pt', 'futebol'), ['Football Matches']);
  assert.deepStrictEqual(await find('en', 'soccer'), ['Football Matches']);
  assert.deepStrictEqual(await find('he', 'כדורגל'), ['Football Matches']);
  assert.deepStrictEqual(await find('pt', 'strava'), ['Premium Route Silhouette', 'Route Silhouette']);
  assert.deepStrictEqual(await find('pt', 'gratis'), apps.filter((a) => a.links.free).map((a) => a.name).sort());
  assert.strictEqual((await find('ja', 'データフィールド')).length, 6);
  const p = await open('pt', { cookies: NO });
  p.type('xyzw');
  assert.strictEqual(p.shown().length, 0);
  assert.strictEqual(p.d.getElementById('none').textContent, 'Nenhum app com “xyzw”.');
  p.click('#none-clear');
  assert.strictEqual(p.shown().length, 20);
});

test('an app added to the current site shows up here with nothing to do', async () => {
  const card = `<div class="card" data-name="Test &amp; Face"><img class="thumb" src="/img/volty.png"/><h3>x</h3><p>Brand new.</p>
<a class="ciq-badge" data-method="garmin-pay" href="https://apps.garmin.com/apps/11111111-1111-1111-1111-111111111111"></a>
<div class="pay-alt"><a class="ciq-badge" data-method="kiezelpay" href="https://apps.garmin.com/apps/22222222-2222-2222-2222-222222222222"></a></div></div>\n`;
  const at = indexHtml.indexOf('<div class="card" data-name=');
  const site = indexHtml.slice(0, at) + card + indexHtml.slice(at);
  const i18n = i18nSrc.replace(/'Volty':/g, "'Test & Face': 'Novinho em folha.', 'Volty':");
  const p = await open('pt', { cookies: NO, site, i18n });
  assert.strictEqual(p.shown().length, 21);
  const el = p.d.querySelector('[data-name="Test & Face"]');
  assert(el.querySelector('[data-store="trial"]').href.includes('22222222'));
  assert.strictEqual(p.d.querySelector('[data-count="watch"]').textContent, '15');
  p.click(el.querySelector('[data-open]'));
  assert.match(p.d.getElementById('sheet-body').textContent, /Novinho em folha\./);
  /* Same list: nothing is redrawn and the texts are not even fetched. */
  const same = await open('pt', { cookies: NO });
  assert(!same.asked.includes('/assets/js/i18n.js'));
});

test('what each design puts on a card, and nothing said twice', async () => {
  for (const { code } of languages) {
    const { S } = stringsFor(code), d = new JSDOM(files[code + '/index.html']).window.document;
    d.querySelectorAll('.app, #launch').forEach((el) => {
      const a = apps.find((x) => x.name === el.querySelector('.open').dataset.open), at = code + ' ' + a.name;
      const read = (sel) => [...el.querySelectorAll(sel)].map((e) => [e.textContent, e.getAttribute('href')]);
      /* B: the store, one blue button and, on paid apps, the other listing as a link. C: one button to the details. */
      assert.deepStrictEqual(read('.only-b.acts a'), a.links.free ? [[S.install, a.links.free]] : [[S.try, a.links.trial], [S.gpay, a.links.garmin_pay]], at);
      assert.deepStrictEqual(read('.only-c'), [[S.details, null]], at);
      /* Besides them, the name opens the details (a tap anywhere on the card too), and it says so. */
      const mine = [...el.querySelectorAll('a, button')].filter((e) => !e.closest('[hidden]'));
      assert.strictEqual(mine.length, el.querySelectorAll('.only-b.acts a').length + 2, at);
      assert.deepStrictEqual([...el.querySelectorAll((el.id === 'launch' ? 'h2' : 'h3') + ' .opens')].map((e) => [e.textContent, e.getAttribute('aria-label').includes(a.name)]), [[a.name, true]], at);
      assert.strictEqual(el.querySelector('.only-c').dataset.open, a.name);
      assert(el.querySelectorAll('.tag').length <= 1);
      const baked = at + ' has a weekly figure baked in, which would grow old';
      assert(el.querySelectorAll('.proof > span:not(.now)').length <= 1 && !el.querySelector('.now > :not(.soon)'), baked);
      el.querySelectorAll('.proof .soon').forEach((w) => assert([S.week, S.active_short].some((t) => w.innerHTML === t.replace('{n}', '<b></b>')), baked));
    });
    assert(!d.querySelector('main').textContent.includes(S.opens), code + ' shows "' + S.opens + '" on a card');
  }
  /* The styles hide one of the two, and only through these classes. */
  assert(asset('v2.css').includes('html[data-ab="C"] .only-b,html:not([data-ab="C"]) .only-c{display:none}') || /html\[data-ab="C"\] \.only-b,\s*html:not\(\[data-ab="C"\]\) \.only-c\s*\{\s*display:\s*none/.test(asset('v2.css')));
});

test('"Show more": six of each list, six more a tap, on the same page; a search looks at them all', async () => {
  for (const ab of ['B', 'C']) {
    const p = await open('pt', { cookies: NO, ab }), n = () => [p.shown(true).length, ...['watch', 'data'].map((k) => p.d.getElementById(k + '-more').hidden)];
    assert.deepStrictEqual(n(), [12, false, true]);
    assert.deepStrictEqual(p.shown(true), p.shown().filter((x) => p.d.querySelector(`#watch-grid [data-name="${x}"]`)).slice(0, 6).concat(p.shown().slice(14)), 'the first of each list');
    p.click('#watch-more');
    assert.deepStrictEqual(n(), [18, false, true]);
    assert.strictEqual(p.d.activeElement.closest('[data-open]').dataset.open, p.shown()[6], 'the keyboard goes on from the first new one');
    p.type('volty'); assert.deepStrictEqual(p.shown(true), ['Volty']); p.type('');
    assert.strictEqual(p.shown(true).length, 18, 'a search does not undo it');
    p.click('#watch-more');
    assert.deepStrictEqual(n(), [20, true, true]);
    assert.deepStrictEqual(p.errors, []);
  }
  /* Baked in too, so that nothing jumps when the script arrives. */
  languages.forEach(({ code }) => {
    const d = new JSDOM(files[code + '/index.html']).window.document;
    assert.deepStrictEqual([d.querySelectorAll('.app:not(.later)').length, d.getElementById('watch-more').hidden, d.getElementById('data-more').hidden], [12, false, true], code);
  });
});

test('an app has one description, the current site\'s, wherever it is shown', () => {
  languages.forEach(({ code }) => {
    const d = new JSDOM(files[code + '/index.html']).window.document, { site } = stringsFor(code);
    const data = JSON.parse(d.getElementById('v2-data').textContent);
    const inSheet = new JSDOM('').window.document.createElement('div'), view = Core.view(data);
    apps.forEach((a) => {
      const text = site.appDesc[a.name];
      assert(text, `${a.name} has no description in ${code}`);
      assert.strictEqual(data.desc[a.name], text, code + ' ' + a.name);
      const card = d.querySelector(`.app[data-name="${a.name}"] .text`);
      assert.strictEqual(card.textContent, text, code + ' card of ' + a.name);
      assert(card.classList.contains('only-b'), 'in C the text waits in the details');
      inSheet.innerHTML = view.sheet(Core.model(apps, data.snapshot, data.config, NOW).apps.find((x) => x.name === a.name));
      assert.strictEqual(inSheet.querySelector('.sheet-text').textContent, text, code + ' sheet of ' + a.name);
    });
    const top = d.querySelector('#launch [data-open]').dataset.open;
    assert.strictEqual(d.querySelector('#launch .text').textContent, site.appDesc[top], code + ' launch');
  });
});

test('the two family cards end alike, and the descriptions too, in every language', () => {
  languages.forEach(({ code }) => {
    const d = new JSDOM(files[code + '/index.html']).window.document;
    const ends = (sel) => [...new Set([...d.querySelectorAll(sel)].map((e) => (/[.。]$/.exec(e.textContent.trim()) || [''])[0]))];
    const family = ends('.more span'), lines = ends('.app .text, .launch .text');
    assert.strictEqual(family.length, 1, code + ' family'); assert.strictEqual(lines.length, 1, code + ' lines');
    assert.strictEqual(family[0], lines[0], code);
  });
});

test('nothing in the first screen can push the launch past the edge', () => {
  assert(/\.hero\{[^}]*grid-template-columns:minmax\(0,1fr\)/.test(asset('v2.css')));
});

/* Which words bring which link is in scripts/test-pairing.js. */
test('the pairing links: in the details of two apps, and in the search', async () => {
  const PAIR = 'https://api.mmendelson.com/pair', TEAMS = 'https://apps.mmendelson.com/fm-pair/?lang=pt';
  assert.deepStrictEqual(apps.filter((a) => a.pair).map((a) => a.name).sort(), ['Premium Route Silhouette', 'Route Silhouette']);
  for (const { code } of languages) {
    const { S } = stringsFor(code), links = [...new JSDOM(files[code + '/index.html'], { url: 'https://apps.mmendelson.com/' + code + '/' }).window.document.querySelectorAll('[data-pair]')];
    assert.deepStrictEqual(links.filter((a) => a.closest('#pairing[hidden]')).map((a) => [a.href, a.querySelector('small').textContent]), [[PAIR, 'Route Silhouette'], ['https://apps.mmendelson.com/fm-pair/?lang=' + code, 'Football Matches']], code);
    assert.deepStrictEqual(links.filter((a) => !a.closest('#pairing')).map((a) => [a.href, a.textContent, !!a.closest('.links[hidden]'), a.closest('.app').dataset.name]).sort((x, y) => (x[3] < y[3] ? -1 : 1)), ['Premium Route Silhouette', 'Route Silhouette'].map((n) => [PAIR, S.pair, true, n]), code);
    if (code !== 'en') assert(S.pair !== stringsFor('en').S.pair, code);
  }
  const p = await open('pt', { cookies: YES });
  for (const [name, n] of [['Football Matches', 0], ['Premium Route Silhouette', 1]]) {
    p.click(`.app[data-name="${name}"] [data-open]`);
    assert.strictEqual(p.d.querySelectorAll('#sheet [data-pair]').length, n, name);
    if (n) p.click('#sheet [data-pair]');
    p.click('#sheet-close');
  }
  /* What shows: the links, the apps, and whether the page says that it found none. */
  const sees = (q) => { p.type(q); return [[...p.d.querySelectorAll('#pairing:not([hidden]) a:not([hidden])')].map((a) => a.href), p.shown().sort(), !p.d.getElementById('none').hidden, !p.d.getElementById('none-clear').hidden]; };
  const TWO = ['Premium Route Silhouette', 'Route Silhouette'];
  assert.deepStrictEqual(sees('sunwell'), [[], ['Sunwell'], false, false]);
  assert.deepStrictEqual(sees('strava'), [[PAIR], TWO, false, false]);
  assert.deepStrictEqual(sees('strav a'), [[PAIR], TWO, false, false]);
  assert.deepStrictEqual(sees('strab'), [[PAIR], TWO, false, false]);
  assert.deepStrictEqual(sees('futebol'), [[TEAMS], ['Football Matches'], false, false]);
  assert.deepStrictEqual(sees('ab3cd'), [[TEAMS], [], false, true]);
  assert.deepStrictEqual(sees('pair device'), [[PAIR, TEAMS], [], false, true]);
  assert.deepStrictEqual(sees('xyzwk'), [[PAIR, TEAMS], [], true, true]);
  assert.deepStrictEqual(sees(''), [[], apps.map((a) => a.name).sort(), false, false]);
  /* The text is never in these events: it may be a code. */
  sees('7k2m');
  p.click('#pairing a:not([hidden])');
  const sent = p.events().filter((e) => /pair/.test(e[0]));
  assert.deepStrictEqual(sent, [
    ['v2b_pair_click', { link_url: PAIR, link_domain: 'api.mmendelson.com', content_id: 'Premium Route Silhouette', link_id: 'sheet', content_type: 'strava' }],
    ['v2b_pair_view', { content_type: 'strava', method: 'code', link_id: 'search' }],
    ['v2b_pair_click', { link_url: PAIR, link_domain: 'api.mmendelson.com', link_id: 'search', content_type: 'strava', method: 'code' }]]);
  assert(!JSON.stringify(sent).includes('7k2m'));
  assert.deepStrictEqual(p.errors, []);
});

test('"How to use it": in the details of the apps the FAQ answers for, in the language of the page', async () => {
  const { QUESTIONS, text } = require('../../faq/build/build.js');
  assert.deepStrictEqual(apps.filter((a) => a.faq).map((a) => [a.name, a.faq]).sort(), Object.entries(QUESTIONS).filter(([k]) => languages.every((l) => text[l.code][k])).flatMap(([k, q]) => [q.store, q.premium].filter(Boolean).map((name) => [name, k])).sort());
  const said = new Set();
  for (const { code } of languages) {
    const { S, site } = stringsFor(code), foot = new JSDOM(files[code + '/index.html']).window.document.querySelector('.foot-faq');
    assert.deepStrictEqual([foot.getAttribute('href'), foot.textContent], ['/faq/' + code + '/', text[code].page.h1], code);
    assert.strictEqual(site.faq, text[code].page.h1, code + ': the footer calls the FAQ by another name');
    said.add(S.how_to);
  }
  assert(said.size >= 25, 'still in English somewhere');
  const p = await open('pt', { cookies: YES });
  for (const { name, faq } of apps) {
    p.click(`.app[data-name="${name}"] [data-open]`);
    const links = [...p.d.querySelectorAll('#sheet .help')];
    assert.deepStrictEqual(links.map((a) => [a.getAttribute('href'), a.textContent]), faq ? [['/faq/pt/#' + faq, stringsFor('pt').S.how_to]] : [], name);
    links.forEach((a) => p.click(a));
    p.click('#sheet-close');
  }
  p.click('.foot-faq');
  const at = { link_url: 'https://apps.mmendelson.com/faq/pt/', link_domain: 'apps.mmendelson.com' };
  assert.deepStrictEqual(p.events().filter((e) => e[0] === 'v2b_faq_click').map((e) => e[1]), [
    ...apps.filter((a) => a.faq).map((a) => ({ ...at, content_id: a.name, link_id: 'sheet' })), { ...at, link_id: 'footer' }]);
});

test('the family look: the current site\'s own header, footer and colors', () => {
  const visual = fs.readFileSync(path.join(V2, '..', 'assets/css/visual.css'), 'utf8'), family = familyCss;
  family.split(/(?=^\/\* =+\n)/m).slice(1).forEach((part) => assert(visual.includes(part.trim()), part.slice(0, 80)));
  const tokens = new Set(family.match(/--[\w-]+(?=:)/g)), own = asset('v2.css').replace(/\/\*[\s\S]*?\*\//g, '');
  assert.deepStrictEqual(own.match(/#[0-9a-f]{3,8}\b(?![^{}]*\{)/gi), null, 'a color outside the tokens');
  own.match(/var\(--[\w-]+/g).forEach((v) => assert(tokens.has(v.slice(4)) || own.includes(v.slice(4) + ':'), v));
  const site = new JSDOM(indexHtml).window.document;
  languages.forEach(({ code }) => {
    const d = new JSDOM(files[code + '/index.html']).window.document;
    ['.site-switch a', '.foot-social a', '.foot-switch a'].forEach((sel) => {
      const read = (doc) => [...doc.querySelectorAll(sel)].map((a) => [a.textContent, a.getAttribute('href').replace(/^\/$/, '#top'), a.className]);
      assert.deepStrictEqual(read(d), read(site), code + ' ' + sel);
    });
    const line = (doc) => [...doc.querySelector('.foot-copy').querySelectorAll('a')].map((a) => a.className);
    assert.deepStrictEqual(line(d), line(site));
    assert(/^© \d{4} M\. Mendelson · .+ · Cookies$/.test(d.querySelector('.foot-copy').textContent), d.querySelector('.foot-copy').textContent);
    const menu = [...d.querySelectorAll('.lang-option')];
    assert.strictEqual(menu.length, 28);
    assert.strictEqual(menu[0].getAttribute('href'), '/' + code + '/');
    assert.strictEqual(d.querySelectorAll('.lang-option.active').length, 1);
  });
});

test('the language menu opens, closes and says so', async () => {
  const p = await open('pt', { cookies: NO }), box = p.d.getElementById('lang'), btn = p.d.querySelector('.lang-btn');
  const state = () => [box.classList.contains('open'), btn.getAttribute('aria-expanded')].join();
  p.click(btn); assert.strictEqual(state(), 'true,true');
  p.click(btn); assert.strictEqual(state(), 'false,false');
  p.click(btn); p.click('h1'); assert.strictEqual(state(), 'false,false');
  p.click(btn); btn.dispatchEvent(new p.w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  assert.strictEqual(state(), 'false,false');
  assert.strictEqual(p.d.activeElement, btn);
  p.click('[data-consent="reset"]');
  assert(!p.d.getElementById('consent-bar').hidden, 'the Cookies link of the footer opens the notice again');
});

/* build/pictures-check.html measures this in a browser; here, only what the styles say. */
/* What a search engine reads in the three versions of the ABC test, from the files
   themselves: a page that writes its text only after running looks poorer to it. */
test('the three versions tell a search engine the same', () => {
  languages.forEach(({ code }) => {
    const root = path.join(V2, '..', code, 'index.html');
    const site = new JSDOM(fs.readFileSync(root, 'utf8')).window.document, mine = new JSDOM(files[code + '/index.html']).window.document;
    const both = (what, read) => assert.deepStrictEqual(read(mine), read(site), code + ': ' + what);
    both('head', (d) => [...d.querySelectorAll('head title, head meta[name="description"], head meta[property], head meta[name^="twitter"], head link[rel="canonical"], head link[hreflang]')].map((e) => [e.tagName, e.getAttribute('name') || e.getAttribute('property') || e.getAttribute('hreflang') || '', e.getAttribute('content') || e.getAttribute('href') || e.textContent].join(' ')).sort());
    both('list of apps', (d) => JSON.parse(d.querySelector('script[type="application/ld+json"]').textContent));
    both('title of the page', (d) => [...d.querySelectorAll('h1')].map((e) => e.textContent));
    assert(!site.querySelector('meta[name="robots"]') && !mine.querySelector('meta[name="robots"]'), code);
    const cards = (d) => [...d.querySelectorAll('.card[data-name], .app')];
    assert.strictEqual(cards(site).length, cards(mine).length);
    cards(site).forEach((a) => {
      const name = a.dataset.name, b = cards(mine).find((e) => e.dataset.name === name), at = code + ' ' + name;
      const same = (what, x, y) => assert.deepStrictEqual(y, x, at + ': ' + what);
      same('name, in a heading', a.querySelector('h3').textContent.trim(), b.querySelector('h3').textContent.trim());
      same('description', a.querySelector('h3 ~ p, h3 + p, p').textContent, b.querySelector('.text').textContent);
      same('name of the picture', a.querySelector('img.thumb').alt, b.querySelector('img').alt);
      same('where the links lead', ...[a, b].map((e) => [...new Set([...e.querySelectorAll('a[href]')].map((l) => l.getAttribute('href')))].sort()));
    });
    [site, mine].forEach((d, i) => {
      d.querySelectorAll('img').forEach((e) => assert(e.hasAttribute('alt'), code + ' ' + 'ab'[i] + ': a picture says nothing, ' + e.outerHTML));
      d.querySelectorAll('a').forEach((e) => assert(e.hasAttribute('href') && (e.textContent.trim() || e.getAttribute('aria-label') || [...e.querySelectorAll('img')].some((x) => x.alt)), code + ' ' + 'ab'[i] + ': a link says nothing, ' + e.outerHTML));
    });
  });
});

test('no page arrives bare: the styles are inside it, and the letters are the ones the browser already asked for', () => {
  const fonts = /<link href="(https:\/\/fonts\.googleapis\.com\/css2[^"]+)"/.exec(indexHtml)[1];
  languages.forEach(({ code }) => {
    const d = new JSDOM(files[code + '/index.html']).window.document, own = d.querySelector('head style').textContent;
    assert.deepStrictEqual([...d.querySelectorAll('link[rel="stylesheet"]')].map((e) => e.getAttribute('href')), [fonts], code);
    ['--accent', '.launch', '.lang-btn', '.consent-bar'].forEach((x) => assert(own.includes(x), code + ' misses ' + x));
    assert(!/<\/?style|\/\*/.test(own), code);
  });
});

test('no style cuts, dims or trims the picture of an app', () => {
  const css = asset('v2.css').replace(/\/\*[\s\S]*?\*\//g, '');
  const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter((m) => /\.pic\b/.test(m[1]));
  assert(rules.length > 3);
  rules.forEach(([, who, what]) => {
    assert(!/(?:inset|margin|top|right|bottom|left)[\w-]*:[^;]*(?<![\w)])-[\d.]/.test(what), who + ' pushes a picture out: ' + what);
    assert(!/opacity|clip-path|mask|object-fit:\s*(?:cover|fill|none)|transform/.test(what), who + ' cuts or dims a picture: ' + what);
  });
  assert(/\.pic\{[^}]*object-fit:contain/.test(css));
  const page = fs.readFileSync(path.join(__dirname, 'pictures-check.html'), 'utf8');
  assert.deepStrictEqual(page.match(/LANGS = \[([^\]]*)\]/)[1].match(/[\w-]+/g).sort(), Object.keys(files).filter((f) => /^[\w-]+\/index\.html$/.test(f)).map((f) => f.split('/')[0]).sort());
});

test('the blue button can be swapped in config.json', () => {
  const m = apps.find((a) => a.name === 'Meridian');
  assert.deepStrictEqual(Core.buttons(m, { blueButton: 'trial' }), { main: 'trial', other: 'garmin_pay' });
  assert.deepStrictEqual(Core.buttons(m, { blueButton: 'garmin_pay' }), { main: 'garmin_pay', other: 'trial' });
  assert(['trial', 'garmin_pay'].includes(config.blueButton));
});

(async () => {
  let bad = 0;
  for (const [name, fn] of tests) {
    try { await fn(); console.log('ok   ' + name); } catch (e) { bad++; console.log('FAIL ' + name + '\n     ' + String(e.message).split('\n').slice(0, 12).join('\n     ')); }
  }
  console.log(bad ? bad + ' failed' : 'all ' + tests.length + ' passed');
  process.exit(bad ? 1 : 0);
})();
