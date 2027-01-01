#!/usr/bin/env node
/*
 * build.js: bakes /v2/ out of the current site. Run it from anywhere:
 *
 *   node v2/build/build.js              pages only, numbers kept as they are
 *   node v2/build/build.js --numbers    also refreshes v2/snapshot.json from the live service
 *
 * It only reads the current site and only writes inside /v2/. There is no list
 * of apps here on purpose: names, pictures and links come from the cards of
 * index.html and the texts from assets/js/i18n.js. The header, the footer and
 * the cookie bar are the current site's own blocks and rules, copied at build
 * time, so the family looks the same without a second version.
 *
 * These pages are the versions B and C of the test and are never visited by
 * themselves: the script at the top of the home page puts them in the place of
 * the current one, on the same address. README.md, "The ABC test".
 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const V2 = path.join(__dirname, '..');
const ROOT = path.join(V2, '..');
const Core = require('../assets/core.js');
const { KEYS, T, SECTIONS } = require('./strings.js');
const icons = require('../../scripts/check-favicons.js');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const must = (ok, msg) => { if (!ok) throw new Error('build.js: ' + msg); return ok; };
const { esc, icon } = Core;

/* ---------- the current site, read once ---------- */

const indexHtml = read('index.html');
const i18nSrc = read('assets/js/i18n.js');
const consentSrc = read('assets/js/consent.js');
const config = JSON.parse(read('v2/config.json'));
const snapshotFile = path.join(V2, 'snapshot.json');

const apps = Core.parseSite(indexHtml);
must(apps.length && apps.length === (indexHtml.match(/<div class="card" data-name=/g) || []).length, 'some cards of index.html could not be read');

const api = must(/https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec/.exec(read('assets/js/script.js')), 'no address of the numbers in script.js')[0];

const languages = [...indexHtml.matchAll(/<a href="\/([a-z-]+)\/" class="lang-option" lang="([^"]+)"[^>]*>([^<]+)<\/a>/g)]
  .map(([, code, tag, name]) => ({ code, tag, name }));
must(languages.length >= 28, 'the language menu of index.html could not be read');

const consentTexts = (() => {
  const start = must(consentSrc.indexOf('var I18N = {') + 1, 'no texts in consent.js') - 1;
  const end = consentSrc.indexOf('\n  };', start);
  return new Function(consentSrc.slice(start, end) + '\n  }; return I18N;')();
})();

/* The header, footer and cookie bar of the current site. The mark and "Apps" stay on this page. */
const block = (re, what) => must(re.exec(indexHtml), 'no ' + what + ' in index.html')[0];
const here = (html) => html.replace(/href="\/"/g, 'href="#top"');
const brand = here(block(/<a class="brand-logo"[\s\S]*?<\/a>/, 'brand mark') + '\n' + block(/<div class="site-switch"[\s\S]*?<\/div>/, 'site switch'));
const social = block(/<div class="foot-social"[\s\S]*?<\/div>/, 'social links');
const footSwitch = here(block(/<div class="foot-switch"[\s\S]*?<\/div>/, 'footer switch'));
const copyright = block(/<div class="foot-copy"[\s\S]*?<\/div>/, 'copyright').replace(/<span data-i18n="footer">([^<]*)<\/span>/, '$1');
const faqLink = must(/<a href="\/faq\/en\/" class="foot-faq" data-i18n="faq">[^<]*<\/a>/.exec(copyright), 'no FAQ link in the footer of index.html')[0];
must(/data-consent="reset"/.test(copyright), 'no cookies link in the footer of index.html');

const FAMILY = ['DESIGN TOKENS', 'PAIRING SHORTCUT', 'LANGUAGE SELECTOR', 'FAMILY CHROME', 'CONSENT BAR'];
const familyCss = (() => {
  const parts = read('assets/css/visual.css').split(/(?=^\/\* =+\n)/m);
  return FAMILY.map((title) => {
    const found = parts.filter((x) => x.split('\n')[1].trim().startsWith(title));
    must(found.length === 1, 'the part "' + title + '" of visual.css could not be read');
    return found[0].trim();
  }).join('\n\n') + '\n';
})();

/* The way in for who has a code on the watch, off the current page in the same language:
   scripts/gen-index-pages.js runs first. */
const pairing = (lang) => must(/<div class="pairing" id="pairing" hidden>[\s\S]*?<\/div>/.exec(read(lang + '/index.html')), 'no #pairing in ' + lang + '/index.html, run scripts/gen-index-pages.js')[0];

/* The same files on the three versions: when a pairing link shows, and the events of the test. */
const script = (f) => must(new RegExp('<script src="/assets/js/' + f + '\\.js\\?v=\\d+"></script>').exec(indexHtml), 'no ' + f + '.js in index.html')[0];
const pairingRules = script('pairing'), abEvents = script('ab');

/* First thing on a page. In the place of the current one (window.mmAb is there), it
   says which design to show. Opened by its own address, an old link or a page kept by
   the browser, it hands the visitor to the home page, which makes the draw.
   ":v2" is how the first test (v2-1) wrote its draw: with a home page of that time still
   in the browser's cache, the two would send the visitor to each other for ever. */
const SECTION_HASH = { '#watch': '#watch-faces', '#data': '#data-fields' };
const enter = `<script>
(function(){var d=document.documentElement,L=location,m=/^[/]v2[/](?:([a-z-]+)[/])?/.exec(L.pathname);
if(!m){if(window.mmAb)d.setAttribute('data-ab',mmAb.version);return;}
d.style.visibility='hidden';
try{var s=localStorage.getItem('mm_ab')||'',r=document.referrer;
if(/:v2$/.test(s))localStorage.setItem('mm_ab',s.replace(/v2$/,'current'));
sessionStorage.setItem('mm_ab_go',JSON.stringify({r:r.indexOf(L.origin+'/')===0?'':r}));}catch(e){}
L.replace('/'+(m[1]?m[1]+'/':'')+L.search+(${JSON.stringify(SECTION_HASH).replace(/"/g, "'")}[L.hash]||L.hash));})();
</script>`;

/* ---------- one language ---------- */

const clean = (s) => String(s || '').replace(/[▾→←]/g, '').replace(/\s*[:：]\s*$/, '').trim();

/* Where a number can stand in front of the site's "Active users (7 days)" as it
   is. Elsewhere the noun would have to change, so the number follows the label. */
const COUNTED = ['en', 'pt', 'pt-pt', 'es', 'fr', 'it', 'de', 'nl', 'da', 'nb', 'sv', 'id', 'ms'];
function activeUsers(lang, text) {
  const label = text.trim().replace(/[(（].*?[)）]/, (days) => days.replace(/ /g, '\u00a0'));
  if (!COUNTED.includes(lang)) return label + (label.endsWith('：') ? '{n}' : ' {n}');
  return '{n} ' + (lang === 'de' ? label[0].toLowerCase() + clean(label).slice(1) : clean(label).toLowerCase());
}

function stringsFor(lang) {
  const site = must(Core.readStrings(i18nSrc, lang), 'no strings for ' + lang);
  const own = must(T[lang], 'strings.js has no ' + lang);
  must(own.length === KEYS.length && own.every(Boolean), 'strings.js is incomplete in ' + lang);
  const S = Object.fromEntries(KEYS.map((k, i) => [k, own[i]]));
  Object.assign(S, {
    watch: site.navWatchFaces, data: site.navDataFields,
    users: clean(site.metrics.activeUsers), active: activeUsers(lang, site.metrics.activeUsers), tag_new: site.featuredReasons.new.badge.word,
    tag_pick: site.featuredReasons.spotlight.badge.word,
    view: site.viewApp, versions: clean(site.moreVersions), search: site.searchPlaceholder,
    pair: site.pairLink, how_to: must(site.howTo, 'no howTo in ' + lang)
  }, SECTIONS[lang]);
  return { site, S };
}

const ICONS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  close: '<path d="M6 6l12 12"/><path d="M18 6 6 18"/>',
  down: '<path d="m6 9 6 6 6-6"/>'
};
const sprite = '<svg class="sprite" aria-hidden="true">' + Object.entries(ICONS).map(([k, d]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${d}</symbol>`).join('') + '</svg>';

const version = (f) => f + '?v=' + crypto.createHash('sha256').update(fs.readFileSync(path.join(V2, 'assets', f))).digest('hex').slice(0, 8);

/* The styles go inside the page. As files they came a moment after it: a browser does not
   hold the first drawing for the styles of a page written in the place of another, so the
   visitor saw it bare and then jump (2026-12-27: layout shift 0.9 to 1.2 in PageSpeed). */
const styles = (familyCss + '\n' + read('v2/assets/v2.css')).replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s+/gm, '').trim();
/* The very same address of the current page: its browser has already asked for it. */
const fonts = must(/<link href="(https:\/\/fonts\.googleapis\.com\/css2[^"]+)" rel="stylesheet">/.exec(indexHtml), 'no fonts in index.html')[1];
/* A search engine can be drawn too, and gets B or C on the address of the current page.
   So what describes the page to it is the current page's own, word for word: title,
   description, canonical, the 28 languages, what a shared link shows and the list of
   apps. Never noindex: it could
   take that for an order to drop the page.
   https://developers.google.com/search/docs/crawling-indexing/website-testing */
function describe(code) {
  const html = read(code + '/index.html');
  const one = (re, what) => must(re.exec(html), 'no ' + what + ' in ' + code)[0];
  const alternates = html.match(/<link rel="alternate" hreflang="[^"]+"\s+href="[^"]+"\s*\/?>/g) || [];
  must(alternates.length === languages.length + 1, 'the languages of ' + code + ' could not be read');
  const shared = html.match(/<meta (?:property="og:|name="twitter:)[^>]+>/g) || [];
  must(shared.length >= 8, 'what a shared link shows could not be read in ' + code);
  const list = must(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html), 'no list of apps in ' + code)[1];
  return [one(/<title>[\s\S]*?<\/title>/, 'title'), one(/<meta name="description"[^>]*>/, 'description'),
    one(/<link rel="canonical"[^>]*>/, 'canonical'), ...shared, ...alternates,
    `<script type="application/ld+json">${JSON.stringify(JSON.parse(list))}</script>`].join('\n');
}
const META = `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">`;

function page(lang, rows, now) {
  const { site, S } = stringsFor(lang.code);
  const versionNames = Object.fromEntries(['liteVersion', 'mirrorB', 'mirrorC', 'milesVersion'].map((k) => [k, site[k]]));
  const desc = Object.fromEntries(apps.map((a) => [a.name, (site.appDesc && site.appDesc[a.name]) || a.en]));
  const ctx = { S, lang: lang.code, tag: lang.tag, config, desc, versionNames };
  const V = Core.view(ctx);
  const m = Core.model(apps, rows, config, now);
  const c = consentTexts[lang.code] || consentTexts.en;
  /* The two cards of the family end alike: the tracker's text takes the full stop of its neighbor. */
  const trackerLine = site.trackerWebDesc.split(/[:：]/)[0].trim().replace(/[.。]$/, '') + (/[.。]$/.exec(site.runWebDesc) || [''])[0];
  const data = { built: new Date(now).toISOString().slice(0, 10), lang: lang.code, tag: lang.tag, S, desc, versionNames, config, api, apps, snapshot: rows };
  const count = (k) => `<span class="count" data-count="${k}">${m[k].length}</span>`;
  const section = (k) => `<section id="${k}" aria-labelledby="${k}-h">
<h2 id="${k}-h">${esc(S[k])}</h2>
<div class="grid" id="${k}-grid">
${m[k].map(V.tile).join('\n')}
</div>
<button type="button" class="ghost show-more" id="${k}-more" data-more="${k}" aria-label="${esc(S.more + ': ' + S[k])}"${m[k].length <= config.more ? ' hidden' : ''}>${esc(S.more)}${icon('down', 18)}</button>
</section>`;
  /* The language in use comes first, as on the current site. */
  const menu = [lang, ...languages.filter((l) => l !== lang)].map((l) =>
    `<a href="/${l.code}/" class="lang-option${l === lang ? ' active' : ''}" lang="${l.tag}"${l === lang ? ' aria-current="true"' : ''}>${l.name}</a>`).join('');

  return `<!DOCTYPE html>
<html lang="${lang.tag}"${/^(he|ar|fa|ur)$/.test(lang.code) ? ' dir="rtl"' : ''}>
<head>
${META}
${enter}
${describe(lang.code)}
<meta name="theme-color" content="#111111">
${icons.LINES.join('\n')}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${fonts}">
<style>
${styles}
</style>
</head>
<body class="waiting">
${sprite}
<header class="bar">
${brand}
<div class="lang-selector" id="lang"><button type="button" class="lang-btn" aria-label="${esc(site.langLabel)}" aria-expanded="false" aria-controls="lang-menu">🌐</button><div class="lang-dropdown" id="lang-menu">${menu}</div></div>
</header>
<main id="top">
<div class="hero wrap">
<div class="intro">
<h1>${esc(S.h1)}</h1>
<div class="stats" id="stats">${V.stats(m)}</div>
</div>
<article class="launch" id="launch">${V.launch(m.launch)}</article>
</div>
<div class="tools" id="tools"><div class="wrap">
<nav class="tabs" aria-label="${esc(S.categories)}"><a href="#watch" data-tab="watch" aria-current="true"><span>${esc(S.watch)}</span>${count('watch')}</a><a href="#data" data-tab="data"><span>${esc(S.data)}</span>${count('data')}</a></nav>
<label class="field">${icon('search', 18)}<span class="hide">${esc(S.search)}</span><input id="q" type="search" placeholder="${esc(S.search)}" autocomplete="off" enterkeyhint="search"></label>
<button type="button" class="round" id="search-open" aria-label="${esc(S.search)}">${icon('search', 20)}</button>
<button type="button" class="round" id="search-close" aria-label="${esc(S.clear)}">${icon('close', 20)}</button>
</div></div>
<div class="wrap" id="lists">
<div class="answer" id="answer" role="status">
<p id="none" hidden></p>
${pairing(lang.code)}
<button type="button" class="ghost" id="none-clear" hidden>${esc(S.clear)}</button>
</div>
${section('watch')}
${section('data')}
</div>
<div class="wrap more">
<a href="/live_tracker/"><strong>${esc(site.navTracker)}</strong><span>${esc(trackerLine)}</span></a>
<a href="https://run.mmendelson.com"><strong>${esc(site.navRun)}</strong><span>${esc(site.runWebDesc)}</span></a>
</div>
</main>
<footer class="site-footer">
<div class="footer-inner">
<a class="contact" href="mailto:apps@mmendelson.com">${esc(site.contactTitle)}</a>
${social}
${footSwitch}
</div>
${copyright.replace(faqLink, `<a href="/faq/${lang.code}/" class="foot-faq">${esc(site.faq)}</a>`)}
</footer>
<dialog class="sheet" id="sheet" aria-labelledby="sheet-name"><button type="button" class="round" id="sheet-close" aria-label="${esc(S.close)}">${icon('close', 20)}</button><div id="sheet-body"></div></dialog>
<div class="consent-bar" id="consent-bar" role="dialog" aria-live="polite" aria-label="Cookies" hidden><p class="consent-text">${esc(c.t)} <a href="/privacy_policy/${consentTexts[lang.code] ? lang.code : 'en'}/">${esc(c.p)}</a></p><div class="consent-actions"><button type="button" class="consent-btn consent-btn--ghost" data-consent="denied">${esc(c.d)}</button><button type="button" class="consent-btn" data-consent="granted">${esc(c.a)}</button></div></div>
<script type="application/json" id="v2-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
${pairingRules}
<script src="/v2/assets/${version('core.js')}"></script>
<script src="/v2/assets/${version('v2.js')}"></script>
${abEvents}
</body>
</html>
`;
}

const oldAddress = `<!DOCTYPE html>
<html lang="en">
<head>
${META}
${enter}
<title>Garmin Apps – M. Mendelson</title>
<link rel="canonical" href="https://apps.mmendelson.com/">
${icons.LINES.join('\n')}
</head>
<body><noscript><a href="/en/">Garmin Apps</a></noscript></body>
</html>
`;

/* ---------- numbers baked in the page ---------- */

/* What a page may show from here is only what stays true as time goes by: totals,
   which only grow, and launch dates. `last_week` puts the lists in order until the
   live figures arrive and, with `last_users`, keeps their places on the cards. They
   have names of their own so they are never shown. */
async function refreshNumbers() {
  const live = await (await fetch(api)).json();
  const kept = JSON.parse(fs.readFileSync(snapshotFile, 'utf8'));
  const out = {};
  apps.forEach((a) => {
    const row = live[a.name], was = kept[a.name] || {};
    out[a.name] = {
      total_downloads: Math.max(Number(row && row.total_downloads) || 0, was.total_downloads || 0),
      launch_date_iso: (row && row.launch_date_iso) || was.launch_date_iso || null,
      last_week: Number(row ? row.installs_7_days : was.last_week) || 0,
      last_users: Number(row ? row.users_7_days : was.last_users) || 0
    };
  });
  must(Object.values(out).some((r) => r.total_downloads > 0), 'the service answered without numbers, nothing was changed');
  fs.writeFileSync(snapshotFile, JSON.stringify(out, null, 1) + '\n');
}

function build(day = new Date().toISOString().slice(0, 10)) {
  const now = Date.parse(day + 'T12:00:00Z');
  const rows = JSON.parse(fs.readFileSync(snapshotFile, 'utf8'));
  const files = { 'index.html': oldAddress };
  languages.forEach((l) => { files[l.code + '/index.html'] = page(l, rows, now); });
  return files;
}

if (require.main === module) {
  (async () => {
    if (process.argv.includes('--numbers')) await refreshNumbers();
    const files = build();
    for (const [f, html] of Object.entries(files)) {
      fs.mkdirSync(path.dirname(path.join(V2, f)), { recursive: true });
      fs.writeFileSync(path.join(V2, f), html);
    }
    console.log(`v2: ${languages.length} languages, ${apps.length} apps`);
    icons.check();
  })().catch((e) => { console.error(e.message || e); process.exit(1); });
}

module.exports = { build, apps, languages, stringsFor, api, config, indexHtml, i18nSrc, familyCss };
