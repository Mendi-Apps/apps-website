/*
 * Checks the pairing shortcut of the search: assets/js/pairing.js and the block it fills in
 * the 28 languages of the three versions. Nothing to install: node scripts/test-pairing.js
 * What happens on the page (events, what shows) is in v2/build/test.js and scripts/test-ab.js.
 *
 * The codes here are made up. Never put a code of a real watch in a test.
 */
'use strict';
const fs = require('fs'), path = require('path'), assert = require('assert');
const read = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const Pairing = require('../assets/js/pairing.js'), Core = require('../v2/assets/core.js');
const LANGS = fs.readdirSync(path.join(__dirname, '../v2')).filter((d) => /^[a-z]{2}(-[a-z]{2})?$/.test(d));
const index = read('index.html'), i18n = read('assets/js/i18n.js');
const names = [...index.matchAll(/<div class="card" data-name="([^"]+)"/g)].map((m) => m[1]);

/* As version A searches: the text inside the name of the app. */
const look = (q) => Pairing.find(q, names, names.filter((n) => n.toLowerCase().includes(q.trim().toLowerCase())).length);
const is = (q, by, ids, sure = true) => { const a = look(q); assert.deepStrictEqual([a.by, a.ids.join(), a.sure], [by, ids, sure], '"' + q + '"'); };
const S = 'strava', F = 'football_matches', BOTH = S + ',' + F;

let failed = 0;
const test = (name, fn) => { try { fn(); console.log('ok   ' + name); } catch (e) { failed++; console.log('FAIL ' + name + '\n     ' + String(e.message).replace(/\n/g, '\n     ')); } };

test('20 apps, 28 languages', () => { assert.deepStrictEqual([names.length, LANGS.length], [20, 28]); });

test('Strava, in any alphabet, unfinished or with a slip', () => {
  ['strava', 'Strava ', 'STRAVA', 'stra', 'strav', 'strab', 'stravw', 'srtava', 'strva', 'estrava', 'strava code', 'código strava', 'страва', 'στραβα', 'ストラバ', '스트라바', '스트', 'สตราวา', 'סטרבה', 'סטרווה', 'api.mmendelson.com/pair'].forEach((q) => is(q, 'name', S));
});

test('football, in each language', () => {
  const said = {
    de: 'Fußball', en: 'soccer', es: 'fútbol', fr: 'foot', pt: 'futebol', it: 'calcio', ru: 'футбол', nl: 'voetbal', 'pt-pt': 'equipas', pl: 'piłka nożna', cs: 'fotbal', sk: 'futbal',
    sl: 'nogomet', hr: 'utakmica', hu: 'foci', el: 'ποδόσφαιρο', da: 'fodbold', nb: 'fotball', sv: 'fotboll', fi: 'jalkapallo', ja: 'サッカー', ko: '축구', 'zh-cn': '足球', 'zh-tw': '球隊', th: 'ฟุตบอล', he: 'כדורגל', id: 'sepak bola', ms: 'bola sepak'
  };
  assert.deepStrictEqual(Object.keys(said).sort(), LANGS);
  Object.values(said).concat('football matches', 'Football M', 'match', 'times de futebol', 'futebool', 'futbol', 'fm-pair').forEach((q) => is(q, 'name', F));
});

test('the code or the pairing, in each language: both ways in', () => {
  const said = {
    de: 'Kopplungscode', en: 'code', es: 'código', fr: 'appairage', pt: 'parear', it: 'codice', ru: 'код', nl: 'koppelen', 'pt-pt': 'emparelhar', pl: 'parowanie', cs: 'párování', sk: 'párovanie',
    sl: 'koda', hr: 'uparivanje', hu: 'párosítás', el: 'κωδικός', da: 'parring', nb: 'paring', sv: 'parkoppla', fi: 'koodi', ja: 'コード', ko: '코드', 'zh-cn': '配对码', 'zh-tw': '配對', th: 'รหัส', he: 'קוד', id: 'kode', ms: 'kod'
  };
  assert.deepStrictEqual(Object.keys(said).sort(), LANGS);
  Object.values(said).concat('cod', 'pair', 'pairing', 'pair device', 'pair divice', 'code below', 'connect', 'conectar', 'codigo', 'qual o código?', 'הקוד').forEach((q) => is(q, 'word', BOTH));
});

test('the code itself: 4 characters are of Strava, 5 of Football Matches', () => {
  ['7k2m', '7K2M', ' 7k2m ', '7k-2m', '7k 2m', 'code 7k2m', 'código: 7k2m', '-k2m'].forEach((q) => is(q, 'code', S));
  ['ab3cd', 'AB3CD', 'code ab3cd', 'ab0de'].forEach((q) => is(q, 'code', F));
  /* Letters alone, or digits alone, may be just a word: the page still says that it found no app. */
  ['wxyz', '4827'].forEach((q) => is(q, 'code', S, false));
});

test('what finds no app gets the way in under "no app with that name"', () => {
  ['below', 'garmin', 'watch', '10km', 'fr965', 'venu3', 'abcde', '12345', '7k'].forEach((q) => is(q, 'nothing', BOTH, false));
});

test('whoever types the name of an app gets that app and nothing else', () => {
  is('', '', '');
  names.forEach((n) => { for (let i = 1; i <= n.length; i++) { const a = look(n.slice(0, i)); if (a.by) assert.deepStrictEqual([n, a.by, a.ids.join()], ['Football Matches', 'name', F], n.slice(0, i)); } });
  ['pace', 'live', 'route silhouette', 'premium', 'time', 'calculator'].forEach((q) => is(q, '', ''));
});

test('an app that is named comes along, by the name on its card', () => {
  Pairing.PAIRINGS.forEach((p) => p.apps.forEach((n) => assert(names.includes(n), n)));
  assert.deepStrictEqual(look('strava').apps, ['Route Silhouette', 'Premium Route Silhouette']);
  assert.deepStrictEqual(look('code').apps, []);
});

test('the block: one link for each pairing, the same in the three versions, each language with its texts', () => {
  const said = new Set();
  LANGS.forEach((l) => {
    const t = Core.readStrings(i18n, l), block = (f) => /<div class="pairing" id="pairing" hidden>[\s\S]*?<\/div>/.exec(read(f))[0], now = block(l + '/index.html');
    assert.strictEqual(block('v2/' + l + '/index.html'), now, l);
    assert.deepStrictEqual([...now.matchAll(/<a href="([^"]+)"/g)].map((m) => m[1]), ['https://api.mmendelson.com/pair', '/fm-pair/?lang=' + l]);
    assert.deepStrictEqual([...now.matchAll(/<a href="([^"]+)"/g)].map((m) => Pairing.of(m[1])), Pairing.PAIRINGS.map((p) => p.id));
    ['pairHint', 'pairLink', 'pairTeams'].forEach((k) => { assert(t[k] && now.includes('data-i18n="' + k + '">' + t[k] + '<'), l + ' ' + k); });
    said.add(t.pairHint + t.pairLink + t.pairTeams);
    /* The language of the page is one that the page of the teams speaks. */
    assert(new RegExp("^\\s*['\"]?" + l + "['\"]?\\s*:\\s*\\{", 'm').test(read('fm-pair/index.html')), l);
  });
  assert.strictEqual(said.size, LANGS.length);
});

console.log(failed ? failed + ' failed' : 'all passed');
process.exitCode = failed ? 1 : 0;
