#!/usr/bin/env node
/* Writes the FAQ: /faq/<lang>/index.html, one page for each file in text/, and /faq/,
   which sends each visitor to the page in their language.

     node faq/build/build.js && node faq/build/test.js

   The bar, the footer, the cookie notice and the analytics are read from index.html and
   privacy_policy/en/, so they stay the same as on the rest of the site. */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const D = require('./drawings.js');
const SPLIT = require('./split-drawings.js');
const names = require('./names.js');
const site = require('../../v2/build/strings.js');

/* While the owner reviews it, search engines are told to leave the page alone. Turn this
   off to open it, and then add the pages to sitemap.xml and link them from the site. */
const REVIEW = true;

const ROOT = path.join(__dirname, '..', '..');
const FAQ = path.join(ROOT, 'faq');
const SITE = 'https://apps.mmendelson.com';
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
/* A number and its unit stay on the same line: 10 km, 6 公里. */
const keep = (html) => html.replace(/(\d) (?=km|км|χλμ|ק״מ|กม|公里)/g, '$1\u00a0'), esc = (s) => keep(D.esc(s));
function must(x, why) { if (!x) throw new Error(why); return x; }
const block = (html, re, what) => must(re.exec(html), 'could not find ' + what)[0];

/* ---------- the parts shared with the site ---------- */

const indexHtml = read('index.html');
const brand = block(indexHtml, /<a class="brand-logo"[\s\S]*?<\/a>/, 'the brand mark') + '\n' + block(indexHtml, /<div class="site-switch"[\s\S]*?<\/div>/, 'the site switch');
const social = block(indexHtml, /<div class="foot-social"[\s\S]*?<\/div>/, 'the social links');
const footSwitch = block(indexHtml, /<div class="foot-switch"[\s\S]*?<\/div>/, 'the footer switch');
const copyright = block(indexHtml, /<div class="foot-copy"[\s\S]*?<\/div>/, 'the copyright').replace(/ data-i18n="[^"]*"/, '');
const consentBar = block(indexHtml, /<div id="consent-bar"[\s\S]*?<\/div>\s*<\/div>/, 'the cookie notice');
const consentJs = block(indexHtml, /<script src="\/assets\/js\/consent\.js\?v=\d+"><\/script>/, 'consent.js');
const analytics = block(read('privacy_policy/en/index.html'), /<!-- Google Analytics[\s\S]*?<script async src="https:\/\/www\.googletagmanager\.com[^>]*><\/script>/, 'the analytics of the privacy policy');
/* Paid apps are twice in the store: one with a free trial (KiezelPay), one paid through Garmin. */
const store = (app, method) => {
  const card = indexHtml.split('<div class="card" data-name="').find((c) => c.startsWith(app + '"'));
  const link = new RegExp(`data-method="${method}" href="(https://apps\\.garmin\\.com/apps/[0-9a-f-]+)"`).exec(card || '');
  return must(link, `no ${method} link of ${app} in index.html`)[1];
};
const { trialHours } = JSON.parse(read('v2/config.json'));

const FAMILY = ['DESIGN TOKENS', 'LANGUAGE SELECTOR', 'FAMILY CHROME', 'CONSENT BAR'];
const familyCss = (() => {
  const parts = read('assets/css/visual.css').split(/(?=^\/\* =+\n)/m);
  return '/* Made by faq/build/build.js from assets/css/visual.css. Do not edit. */\n\n' + FAMILY.map((title) => {
    const found = parts.filter((x) => x.split('\n')[1].trim().startsWith(title));
    must(found.length === 1, 'the part "' + title + '" of visual.css could not be read');
    return found[0].trim();
  }).join('\n\n') + '\n';
})();
const asset = (f) => '/faq/assets/' + f + '?v=' + crypto.createHash('sha256').update(f === 'family.css' ? familyCss : fs.readFileSync(path.join(FAQ, 'assets', f))).digest('hex').slice(0, 8);

/* ---------- languages ---------- */

const ALL = [...read('privacy_policy/en/index.html').matchAll(/<a href="\/privacy_policy\/([a-z-]+)\/" class="lang-option[^"]*" lang="([^"]+)">([^<]+)<\/a>/g)]
  .map(([, code, tag, name]) => ({ code, tag, name }));
must(ALL.length >= 28, 'the languages of the privacy policy could not be read');
const languages = ALL.filter((l) => fs.existsSync(path.join(__dirname, 'text', l.code + '.js')));

/* Every language has the same texts as the English one. What is still being reviewed in
   English may be missing in the others: without a question, their pages leave it out;
   without "top", they keep the look from before the questions opened and closed. */
function shape(x) {
  if (Array.isArray(x)) return x.map(shape);
  if (x && typeof x === 'object') return Object.fromEntries(Object.keys(x).sort().map((k) => [k, shape(x[k])]));
  return String(x || '').trim() ? 'text' : 'nothing';
}
const text = Object.fromEntries(languages.map((l) => [l.code, require('./text/' + l.code + '.js')]));
must(!JSON.stringify(shape(text.en)).includes('"nothing"'), 'text/en.js has an empty text');
languages.forEach(({ code }) => {
  Object.keys(text[code]).forEach((k) => must(JSON.stringify(shape(text[code][k])) === JSON.stringify(shape(text.en[k])), 'text/' + code + '.js does not have the same texts as text/en.js in "' + k + '"'));
  ['page', 'controls', 'pacer'].forEach((k) => must(text[code][k], 'text/' + code + '.js has no "' + k + '"'));
});

/* Words the site already has are read from there: the names of the two store buttons, and
   how the apps are called in the title of the privacy policy. */
const button = (code, k) => must(site.T[code] && site.T[code][site.KEYS.indexOf(k)], 'no ' + k + ' in ' + code + ' in v2/build/strings.js');
const apps = (code) => must(/<title>[^<]* – ([^<]+)<\/title>/.exec(read('privacy_policy/' + code + '/index.html')), 'the title of the privacy policy in ' + code)[1];

/* ---------- pieces ---------- */

const ICON = {
  pause: '<path d="M8 5v14M16 5v14"/>',
  play: '<path d="M8 5l11 7-11 7z"/>',
  again: '<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"/>',
  more: '<path d="M6 9l6 6l6-6"/>',
  down: '<path d="M12 5v14M6 13l6 6l6-6"/>'
};
const icon = (k) => `<svg class="i i-${k}" viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
/* The button says what a press does. It starts hidden: without JavaScript nothing moves. */
const toggle = (T, cls) => `<button type="button" class="${cls}" data-toggle hidden aria-label="${esc(T.controls.play)}">${icon('pause')}${icon('play')}</button>`;

/* The runner's road under the example. In the Pacer it is flat, with the distances below it. */
const km = (n) => `<bdi dir="ltr">${n} km</bdi>`;
const flat = {
  road: '<div class="lane"><i></i></div>',
  marks: `<div class="marks" aria-hidden="true"><span>0</span><span>5</span><span>${km(10)}</span></div>`
};
/* In Split Pacer Pro it goes up and down, with a flag at each split and its goal below it. */
const hilly = (() => {
  const { RACE, road } = SPLIT.sums, points = Array.from({ length: 101 }, (_, i) => (i * 10) + ' ' + (100 - 100 * road(i / 10)).toFixed(1));
  const line = (cls) => `<svg class="${cls}" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path d="M${points.join('L')}"/></svg>`;
  const at = (x, more = '') => ` style="--at:${x.at / RACE.distance}${more}"`;
  const stops = [...RACE.splits, { at: RACE.distance, target: RACE.target }];
  return {
    road: `<svg class="land" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100L${points.join('L')}V100Z"/></svg><div class="lane"><i></i></div>${line('path-all')}${line('path-done')}${
      RACE.splits.map((x) => `<svg class="post" viewBox="0 0 20 40"${at(x, ';--up:' + road(x.at))} aria-hidden="true"><path d="M10 2V40"/><path class="flag" d="M10 3H20L16.5 8.5L20 14H10Z"/></svg>`).join('')}`,
    marks: `<div class="marks goals" aria-hidden="true"><span style="--at:0">0</span>${stops.map((x) => `<span${at(x)}>${km(x.at)}<b>${D.time(x.target)}</b></span>`).join('')}</div>`
  };
})();

/* Which app each question is about: its name in the store, its drawings, where the runner
   goes, and its steps, in order. The numbers of the example come from the script sums. */
const QUESTIONS = {
  pacer: { store: 'Pacer Data Field', app: D.PACER, sums: 'Pacer', ground: flat, steps: ['install', 'goal', 'add', 'go'] },
  'split-pacer-pro': { store: 'Split Pacer Pro', app: SPLIT, sums: 'Split', ground: hilly, steps: ['install', 'goal', 'splits', 'add', 'go'] }
};

function question(key, T, code) {
  const Q = QUESTIONS[key], A = Q.app, X = A.sums, both = T.pacer;
  const S = { ...T[key], app: A, names: { ...names.app(key, code), menus: names.menus(code) } }, W = S.steps;
  /* {avg} and {now} are what the screen says, so the words beside it say the same. */
  const fill = (s) => s.replace(/\{(avg|now)\}/g, (_, k) => S.names[k]);
  const { hold, run, settings, one, iq } = both.steps.add.path, [activities, screens, add] = S.names.menus;
  const way = [hold, activities, run, settings, screens, add, one, iq, S.names.name];
  const get = (name, about, method) => `<a class="get ciq-badge" href="${store(Q.store, method)}" target="_blank" rel="noopener" data-app="${Q.store}"><b>${esc(name)}</b> <span>${esc(about.replace('{h}', trialHours))}</span></a>`;
  const more = {
    install: `<div class="gets">
${get(button(code, 'try'), both.steps.install.trial, 'kiezelpay')}
${get(button(code, 'gpay'), both.steps.install.buy, 'garmin-pay')}
</div>
`,
    add: `<ol class="path">${way.map((name, i) => `<li data-lit="${i}">${esc(name)}</li>`).join('')}</ol>
`
  };
  const step = (k) => {
    const d = D.step(k, S);
    return `<li class="step" id="${key}-${k}">
<figure data-scenes="${d.times.join(',')}" data-still="${d.still}">
${d.svg}
${toggle(T, 'mini')}
</figure>
<div class="words">
<h4>${esc(W[k].title)}</h4>
<p>${keep(W[k].text)}</p>
${more[k] || ''}${W[k].note ? `<p class="note">${esc(W[k].note)}</p>\n` : ''}</div>
</li>`;
  };
  const start = X.view(X.STILL, 0, {}), end = X.RACE.distance;
  const answer = `<article id="${key}">
<div class="lead">
${T.top ? '' : `<h2>${esc(S.title)}</h2>\n`}<p>${esc(S.intro)}</p>
<p>${esc(S.sports)}</p>
</div>
${T.top ? `<nav class="jump"><a href="#${key}-steps">${esc(W.title)}${icon('down')}</a><a href="#${key}-parts">${esc(S.parts.title)}${icon('down')}</a></nav>\n` : ''}
<section class="race" id="${key}-race" data-sums="${Q.sums}"${S.names.avg ? ` data-avg="${esc(S.names.avg)}" data-now="${esc(S.names.now)}"` : ''}>
${D.raceWatch(S)}
<div class="side">
<h3>${esc(S.race.label)}</h3>
<div class="says">${S.race.says.map((line, i) => `<p${i === X.START ? '' : ' class="off"'}>${esc(line)}</p>`).join('')}</div>
<div class="track${X.road ? ' hill' : ''}" style="--p:${X.STILL / end}${X.road ? ';--h:' + X.road(X.STILL).toFixed(3) : ''}">${Q.ground.road}${D.arch}<div class="pin">${D.runner}</div><input type="range" min="0" max="${end}" step="0.05" value="${X.STILL}" aria-label="${esc(T.controls.distance)}" aria-valuetext="${start.km}" disabled></div>
${Q.ground.marks}
<div class="buttons">${toggle(T, 'big')}<button type="button" class="big" data-again hidden aria-label="${esc(T.controls.again)}">${icon('again')}</button></div>
</div>
</section>

<section id="${key}-steps">
<h3>${esc(W.title)}</h3>
<ol class="steps">
${Q.steps.map(step).join('\n')}
</ol>
</section>

<section class="parts" id="${key}-parts">
<h3>${esc(S.parts.title)}</h3>
<div class="cols">
<div class="stay">${D.partsWatch(S)}</div>
<ol>
${[...Object.keys(A.cells), 'hr'].map((k) => { const [name, about] = S.parts[k] || both.parts[k]; return `<li><button type="button" data-part="${k}">${D.map(S, k)}<span><b>${esc(name)}</b><span>${esc(fill(about))}</span></span></button></li>`; }).join('\n')}
</ol>
</div>
${S.parts.note ? `<p class="note">${esc(S.parts.note)}</p>\n` : ''}</section>
</article>`;
  /* One card for each question. The browser itself opens it and closes the others (they
     share a name), with a finger, a mouse or the keyboard, and with no JavaScript. */
  return T.top ? `<details class="q" name="faq">
<summary><img src="${A.icon}" alt="" width="84" height="84"><h2>${esc(S.title)}</h2><span class="has">${esc(W.title)} · ${esc(S.parts.title)}</span>${icon('more')}</summary>
${answer}
</details>` : answer;
}

/* ---------- pages ---------- */

const icons = `<link rel="icon" href="/assets/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png">
<link rel="icon" type="image/png" sizes="192x192" href="/assets/favicon-192.png">
<link rel="apple-touch-icon" href="/assets/favicon-180.png">`;
const robots = REVIEW ? '<meta name="robots" content="noindex">\n' : '';

function page(lang) {
  D.newPage();
  const T = text[lang.code];
  const alternates = languages.length < 2 ? '' : languages.map((l) => `<link rel="alternate" hreflang="${l.tag}" href="${SITE}/faq/${l.code}/">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${SITE}/faq/">\n`;
  const menu = languages.length < 2 ? '' : `<div class="lang-selector"><button type="button" class="lang-btn" aria-label="Language" aria-expanded="false" aria-controls="lang-menu">🌐</button><div class="lang-dropdown" id="lang-menu">${
    [lang, ...languages.filter((l) => l !== lang)].map((l) => `<a href="/faq/${l.code}/" class="lang-option${l === lang ? ' active' : ''}" lang="${l.tag}"${l === lang ? ' aria-current="true"' : ''}>${l.name}</a>`).join('')}</div></div>`;
  const names = Object.keys(QUESTIONS).filter((k) => T[k]);
  const top = T.top ? `<div class="top">\n<h1>${esc(T.page.h1)}</h1>\n<p>${esc(T.top.pick)}</p>\n</div>` : `<h1>${esc(T.page.h1)}</h1>`;
  const list = T.top || names.length < 2 ? '' : `<ul class="list">${names.map((k) => `<li><a href="#${k}">${esc(T[k].title)}</a></li>`).join('')}</ul>\n`;
  return `<!DOCTYPE html>
<html lang="${lang.tag}"${lang.code === 'he' ? ' dir="rtl"' : ''}>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(T.page.h1 + ' – ' + apps(lang.code))}</title>
<meta name="description" content="${esc(T.page.description)}">
${robots}<link rel="canonical" href="${SITE}/faq/${lang.code}/">
${alternates}<meta name="theme-color" content="#111111">
${icons}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Serif:wght@500&family=IBM+Plex+Sans:wght@400;600&family=IBM+Plex+Mono:wght@400;500&family=Roboto+Condensed:wght@700&display=swap">
<link rel="stylesheet" href="${asset('family.css')}">
<link rel="stylesheet" href="${asset('faq.css')}">
${analytics}
</head>
<body${T.top ? '' : ' class="old"'}>
<header class="bar">
${brand}
${menu}
</header>
<main>
${top}
${list}${names.map((k) => question(k, T, lang.code)).join('\n\n')}
</main>
<footer class="site-footer">
<div class="footer-inner">
${social}
${footSwitch}
</div>
${copyright}
</footer>
${consentBar}
<script type="application/json" id="words">${JSON.stringify(T.controls).replace(/</g, '\\u003c')}</script>
${consentJs}
<script src="${asset('pacer.js')}"></script>
${T['split-pacer-pro'] ? `<script src="${asset('split.js')}"></script>\n` : ''}<script src="${asset('faq.js')}"></script>
</body>
</html>
`;
}

/* The language detector of /privacy_policy/, with the languages the FAQ has. It keeps the
   question of the address, so /faq/#pacer can be sent to anyone. */
function door() {
  let js = block(read('privacy_policy/index.html'), /<script>[\s\S]*?<\/script>/, 'the language detector');
  const swap = (from, to) => { must(js.split(from).length === 2, 'the language detector changed: ' + from); js = js.replace(from, () => to); };
  swap(/var s=\[[^\]]*\]/.exec(js)[0], 'var s=' + JSON.stringify(languages.map((l) => l.code)).replace(/"/g, "'"));
  swap('l=t(n[i]);', 'l=t(n[i]);if(s.indexOf(l)<0)l=null;');
  swap("location.replace('/privacy_policy/'+(l||'en')+'/')", "location.replace('/faq/'+(l||'en')+'/'+location.search+location.hash)");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(text.en.page.h1 + ' – ' + apps('en'))}</title>
${robots}<link rel="canonical" href="${SITE}/faq/en/">
<link rel="icon" href="/assets/favicon.ico" sizes="any">
${js}
<noscript><meta http-equiv="refresh" content="0; url=/faq/en/"></noscript>
</head>
<body style="font-family:system-ui,sans-serif;background:#111;color:#eee;padding:24px">
<p><a href="/faq/en/" style="color:#3b82f6">FAQ</a></p>
</body>
</html>
`;
}

/* Everything this script writes, by the name of the file inside /faq/. */
function build() {
  return Object.fromEntries([['assets/family.css', familyCss], ['index.html', door()], ...languages.map((l) => [l.code + '/index.html', page(l)])]);
}

if (require.main === module) {
  Object.entries(build()).forEach(([file, body]) => {
    fs.mkdirSync(path.dirname(path.join(FAQ, file)), { recursive: true });
    fs.writeFileSync(path.join(FAQ, file), body);
  });
  console.log('FAQ written: ' + languages.map((l) => l.code).join(', ') + (REVIEW ? ' (hidden from search engines)' : ''));
  Object.keys(QUESTIONS).forEach((k) => {
    const missing = languages.filter((l) => !text[l.code][k]).map((l) => l.code);
    if (missing.length) console.log('"' + k + '" is not in ' + missing.join(', '));
  });
}
module.exports = { build, languages, text, REVIEW, QUESTIONS };
