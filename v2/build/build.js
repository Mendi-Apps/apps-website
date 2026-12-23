#!/usr/bin/env node
/*
 * build.js: bakes /v2/ out of the current site. Run it from anywhere:
 *
 *   node v2/build/build.js              pages only, numbers kept as they are
 *   node v2/build/build.js --numbers    also refreshes v2/snapshot.json from the live service
 *
 * It only reads the current site and only writes inside /v2/. There is no list
 * of apps here on purpose: names, pictures and links come from the cards of
 * index.html and the texts from assets/js/i18n.js.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const V2 = path.join(__dirname, '..');
const ROOT = path.join(V2, '..');
const Core = require('../assets/core.js');
const { KEYS, T, SECTIONS } = require('./strings.js');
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

/* The detector of the current home page, pointed at /v2/. */
const detector = (() => {
  const src = must(/<script>\s*(\(function\(\)\{var p=location\.pathname;[\s\S]*?\}\)\(\);)\s*<\/script>/.exec(indexHtml), 'no language detector in index.html')[1];
  const out = src.replace("if(p!=='/'&&p!=='/index.html')return;", '').replace("location.replace('/'+(l||'en')+'/')", "location.replace('/v2/'+(l||'en')+'/'+location.search)");
  must(!out.includes("p!=='/'") && out.includes("'/v2/'+(l||'en')"), 'the language detector of index.html changed shape');
  return out;
})();

/* ---------- one language ---------- */

const clean = (s) => String(s || '').replace(/[▾→←]/g, '').replace(/\s*[:：]\s*$/, '').trim();

function stringsFor(lang) {
  const site = must(Core.readStrings(i18nSrc, lang), 'no strings for ' + lang);
  const own = must(T[lang], 'strings.js has no ' + lang);
  must(own.length === KEYS.length && own.every(Boolean), 'strings.js is incomplete in ' + lang);
  const S = Object.fromEntries(KEYS.map((k, i) => [k, own[i]]));
  Object.assign(S, {
    watch: site.navWatchFaces, data: site.navDataFields,
    users: clean(site.metrics.activeUsers), tag_new: site.featuredReasons.new.badge.word,
    view: site.viewApp, versions: clean(site.moreVersions), search: site.searchPlaceholder
  }, SECTIONS[lang]);
  return { site, S };
}

const ICONS = {
  out: '<path d="M7 17 17 7"/><path d="M9 7h8v8"/>',
  up: '<path d="M4 16l6-6 4 4 6-7"/><path d="M15 7h5v5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  close: '<path d="M6 6l12 12"/><path d="M18 6 6 18"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3 3 3 15 0 18c-3-3-3-15 0-18"/>'
};
const sprite = '<svg class="sprite" aria-hidden="true">' + Object.entries(ICONS).map(([k, d]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${d}</symbol>`).join('') + '</svg>';
const LOGO = '<svg width="22" height="22" viewBox="0 0 48 48" fill="none" aria-hidden="true"><g transform="translate(2 0)" stroke="currentColor" stroke-width="4"><path d="M6 7H23V25H38V42"/><path d="M6 13H17V30H34V42"/></g></svg>';
const social = [...must(/<div class="foot-social"[\s\S]*?<\/div>/.exec(indexHtml), 'no social links in index.html')[0]
  .matchAll(/<a href="([^"]+)"[^>]*>([^<]+)<\/a>/g)].map(([, url, name]) => `<a href="${url}" target="_blank" rel="noopener">${name}</a>`).join('');

const version = (f) => f + '?v=' + crypto.createHash('sha256').update(fs.readFileSync(path.join(V2, 'assets', f))).digest('hex').slice(0, 8);
const head = `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- An alternative design under test: search engines keep only the current site. -->
<meta name="robots" content="noindex">`;

function page(lang, rows, now) {
  const { site, S } = stringsFor(lang.code);
  const versionNames = Object.fromEntries(['liteVersion', 'mirrorB', 'mirrorC', 'milesVersion'].map((k) => [k, site[k]]));
  const desc = Object.fromEntries(apps.map((a) => [a.name, (site.appDesc && site.appDesc[a.name]) || a.en]));
  const ctx = { S, tag: lang.tag, config, desc, versionNames };
  const V = Core.view(ctx);
  const m = Core.model(apps, rows, config, now);
  const title = must(/<title>([\s\S]*?)<\/title>/.exec(read(lang.code + '/index.html')), 'no title in ' + lang.code)[1];
  const c = consentTexts[lang.code] || consentTexts.en;
  const data = { built: new Date(now).toISOString().slice(0, 10), lang: lang.code, tag: lang.tag, S, desc, versionNames, config, api, apps, snapshot: rows };
  const count = (k) => `<span class="count" data-count="${k}">${m[k].length}</span>`;
  const section = (k, intro) => `<section id="${k}" aria-labelledby="${k}-h">
<div class="head"><h2 id="${k}-h">${esc(S[k])}</h2>${count(k)}
<p>${intro ? esc(intro) + ' ' : ''}<span id="${k}-line">${V.sectionLine(m[k])}</span></p></div>
<div class="grid" id="${k}-grid">
${m[k].map(V.tile).join('\n')}
</div>
</section>`;

  return `<!DOCTYPE html>
<html lang="${lang.tag}"${/^(he|ar|fa|ur)$/.test(lang.code) ? ' dir="rtl"' : ''}>
<head>
${head}
<title>${title}</title>
<meta name="theme-color" content="#111111">
<link rel="icon" href="/assets/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png">
<link rel="apple-touch-icon" href="/assets/favicon-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Serif:wght@600&family=IBM+Plex+Sans:wght@400;600&family=IBM+Plex+Mono:wght@500&display=swap">
<link rel="stylesheet" href="/v2/assets/${version('v2.css')}">
</head>
<body>
${sprite}
<header class="bar"><div class="wrap">
<a class="logo" href="https://mmendelson.com" aria-label="mmendelson.com">${LOGO}</a>
<nav aria-label="mmendelson.com"><a href="https://mmendelson.com">Home</a><a href="#top" aria-current="page">Apps</a><a href="https://run.mmendelson.com">Run</a></nav>
<label class="lang">${icon('globe', 18)}<span class="hide">${esc(site.langLabel)}</span><select id="lang" autocomplete="off">${languages.map((l) =>
    `<option value="${l.code}" lang="${l.tag}"${l.code === lang.code ? ' selected' : ''}>${l.name}</option>`).join('')}</select></label>
</div></header>
<main id="top">
<div class="hero wrap">
<div class="intro">
<h1>${esc(S.h1)}</h1>
<div class="stats" id="stats">${V.stats(m)}</div>
<article class="card top-app" id="top-app">${V.top(m.top)}</article>
<p class="trust">${icon('out', 16)}<span>${esc(S.trust)}</span></p>
</div>
<article class="card launch" id="launch">${V.launch(m.launch)}</article>
</div>
<div class="tools" id="tools"><div class="wrap">
<nav class="tabs" aria-label="${esc(S.categories)}"><a href="#watch" data-tab="watch" aria-current="true"><span>${esc(S.watch)}</span>${count('watch')}</a><a href="#data" data-tab="data"><span>${esc(S.data)}</span>${count('data')}</a></nav>
<label class="field">${icon('search', 18)}<span class="hide">${esc(S.search)}</span><input id="q" type="search" placeholder="${esc(S.search)}" autocomplete="off" enterkeyhint="search"></label>
<button type="button" class="round" id="search-open" aria-label="${esc(S.search)}">${icon('search', 20)}</button>
<button type="button" class="round" id="search-close" aria-label="${esc(S.clear)}">${icon('close', 20)}</button>
</div></div>
<div class="wrap" id="lists">
${section('watch', '')}
${section('data', site.dataFieldsDesc)}
<div class="none-found" id="none" role="status" hidden><p id="none-text"></p><button type="button" class="ghost" id="none-clear">${esc(S.clear)}</button></div>
</div>
<div class="wrap more">
<a href="/live_tracker/"><strong>${esc(site.navTracker)}</strong><span class="text">${esc(site.trackerWebDesc)}</span><span class="go">${esc(clean(site.trackerWebBtn))}${icon('out', 14)}</span></a>
<a href="https://run.mmendelson.com"><strong>${esc(site.navRun)}</strong><span class="text">${esc(site.runWebDesc)}</span><span class="go">${esc(clean(site.runWebBtn))}${icon('out', 14)}</span></a>
</div>
</main>
<footer><div class="wrap">
<div class="contact"><p>${esc(site.contactText)}</p><a class="ghost" href="mailto:apps@mmendelson.com">${esc(site.contactBtn)}</a></div>
<nav aria-label="M. Mendelson">${social}</nav>
<div class="copy"><span>${esc(site.footer)}</span><button type="button" class="cookies" data-consent="reset">Cookies</button></div>
</div></footer>
<dialog class="sheet" id="sheet" aria-labelledby="sheet-name"><button type="button" class="round" id="sheet-close" aria-label="${esc(S.close)}">${icon('close', 20)}</button><div id="sheet-body"></div></dialog>
<div class="consent" id="consent" role="region" aria-label="Cookies" hidden><p>${esc(c.t)} <a href="/privacy_policy/${consentTexts[lang.code] ? lang.code : 'en'}/">${esc(c.p)}</a></p><div><button type="button" data-consent="denied">${esc(c.d)}</button><button type="button" data-consent="granted">${esc(c.a)}</button></div></div>
<script type="application/json" id="v2-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
<script src="/v2/assets/${version('core.js')}"></script>
<script src="/v2/assets/${version('v2.js')}"></script>
</body>
</html>
`;
}

const detectorPage = `<!DOCTYPE html>
<html lang="en">
<head>
${head}
<title>Garmin Apps – M. Mendelson</title>
<script>
${detector}
</script>
</head>
<body><noscript><a href="/v2/en/">Garmin Apps</a></noscript></body>
</html>
`;

/* ---------- numbers baked in the page ---------- */

/* Only what stays true as time goes by: totals, which only grow, and launch
   dates. Weekly figures are never stored, so an old one can never be shown. */
async function refreshNumbers() {
  const live = await (await fetch(api)).json();
  const kept = JSON.parse(fs.readFileSync(snapshotFile, 'utf8'));
  const out = {};
  apps.forEach((a) => {
    const row = live[a.name], was = kept[a.name] || {};
    out[a.name] = {
      total_downloads: Math.max(Number(row && row.total_downloads) || 0, was.total_downloads || 0),
      launch_date_iso: (row && row.launch_date_iso) || was.launch_date_iso || null
    };
  });
  must(Object.values(out).some((r) => r.total_downloads > 0), 'the service answered without numbers, nothing was changed');
  fs.writeFileSync(snapshotFile, JSON.stringify(out, null, 1) + '\n');
}

function build(day = new Date().toISOString().slice(0, 10)) {
  const now = Date.parse(day + 'T12:00:00Z');
  const rows = JSON.parse(fs.readFileSync(snapshotFile, 'utf8'));
  const files = { 'index.html': detectorPage };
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
  })().catch((e) => { console.error(e.message || e); process.exit(1); });
}

module.exports = { build, apps, languages, stringsFor, api, config, indexHtml, i18nSrc };
