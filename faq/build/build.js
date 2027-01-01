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
const LIVE = require('./live-drawings.js');
const TRACKER = require('./tracker-drawings.js');
const FOOTBALL = require('./football-drawings.js');
const ROUTE = require('./route-drawings.js');
const { settings } = require('./settings.js');
const WHICH = require('./compare.js');
const PARTS = require('./route-sections.js');
const GENERAL = require('./general.js');
const names = require('./names.js');
const site = require('../../v2/build/strings.js');
const Core = require('../../v2/assets/core.js');

/* Open to search engines since 2026-12-26, listed in sitemap.xml and linked from the site.
   `true` tells them to leave the pages alone. */
const REVIEW = false;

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
/* Without the link to this page itself. */
const copyright = (() => {
  const all = block(indexHtml, /<div class="foot-copy"[\s\S]*?<\/div>/, 'the copyright').replace(/<span data-i18n="footer">([^<]*)<\/span>/, '$1');
  return all.replace(block(all, /<a [^>]*class="foot-faq"[^>]*>[^<]*<\/a> · /, 'the FAQ link of the footer'), '');
})();
const consentBar = block(indexHtml, /<div id="consent-bar"[\s\S]*?<\/div>\s*<\/div>/, 'the cookie notice');
const consentJs = block(indexHtml, /<script src="\/assets\/js\/consent\.js\?v=\d+"><\/script>/, 'consent.js');
const analytics = block(read('privacy_policy/en/index.html'), /<!-- Google Analytics[\s\S]*?<script async src="https:\/\/www\.googletagmanager\.com[^>]*><\/script>/, 'the analytics of the privacy policy');
/* Paid apps are twice in the store: one with a free trial (KiezelPay), one paid through Garmin.
   The link of a free one has no method; the ABC test calls it "free" (methodOf in assets/js/ab.js). */
const store = (app, method) => {
  const card = indexHtml.split('<div class="card" data-name="').find((c) => c.startsWith(app + '"'));
  const link = new RegExp(`${method === 'free' ? '<a class="ciq-badge"' : `data-method="${method}"`} href="(https://apps\\.garmin\\.com/apps/[0-9a-f-]+)"`).exec(card || '');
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

/* The apps, their last known figures and the rule that puts them in order: read from the
   page v2/build/build.js wrote, so the questions come in the order of the apps there. */
const home = read('v2/en/index.html');
const site2 = JSON.parse(block(home, /<script type="application\/json" id="v2-data">[\s\S]*?<\/script>/, 'the apps of /v2/en/').replace(/<[^>]+>/g, ''));
const coreJs = block(home, /<script src="\/v2\/assets\/core\.js\?v=[^"]+"><\/script>/, 'core.js in /v2/en/');
const ranked = (() => {
  const m = Core.model(site2.apps, site2.snapshot, site2.config, Date.parse(site2.built + 'T12:00:00Z'));
  return m.watch.concat(m.data).map((a) => a.name);
})();
const kindOf = (store) => site2.apps.find((a) => a.name === store).kind;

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
  return String(x || '').trim() ? 'text' : '(empty)';
}
const text = Object.fromEntries(languages.map((l) => [l.code, require('./text/' + l.code + '.js')]));
must(!JSON.stringify(shape(text.en)).includes('"(empty)"'), 'text/en.js has an empty text');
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
  next: '<path d="M5 12h14M13 6l6 6l-6 6"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  play: '<path d="M8 5l11 7-11 7z"/>',
  again: '<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"/>',
  more: '<path d="M6 9l6 6l6-6"/>',
  down: '<path d="M12 5v14M6 13l6 6l6-6"/>'
};
const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}</a>`;
/* A text may have links, as [words](#part of the page) or [words](https://…). */
const links = (html) => html.replace(/\[([^\]]+)\]\((#[\w-]+|https:\/\/[^)\s]+)\)/g, (_, words, to) => (to[0] === '#' ? `<a href="${to}">${words}</a>` : out(to, words)));
const icon = (k) => `<svg class="i i-${k}" viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
/* The button says what a press does. It starts hidden: without JavaScript nothing moves. */
const toggle = (T, cls) => `<button type="button" class="${cls}" data-toggle hidden aria-label="${esc(T.controls.play)}">${icon('pause')}${icon('play')}</button>`;

/* What moves under the example. In the Pacer, a runner on a flat road, with the distances below it. */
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

/* In Football Matches, the ball rolls along the hours of the day of the match. */
const { KICK, END, RACE: DAY, clock } = FOOTBALL.sums;
const pitch = {
  cls: 'match', road: flat.road,
  pin: '<div class="pin"><svg class="ball" viewBox="-16 -16 32 32" aria-hidden="true"><circle r="14.500" fill="#f4f5f7" stroke="#0e1013"/><path d="M0-6.500L6.200-2L3.800 5.300H-3.800L-6.200-2Z" fill="#17191d"/><path d="M0-6.500V-14M6.200-2L13.500-4.500M3.800 5.300L8.400 11.700M-3.800 5.300L-8.400 11.700M-6.200-2L-13.500-4.500" stroke="#17191d" stroke-width="1.800"/></svg></div>',
  marks: (S) => `<div class="marks goals" aria-hidden="true">${[[KICK, 'kickoff'], [END, 'end']].map(([t, k]) => `<span style="--at:${(t / DAY.distance).toFixed(4)}">${clock(t)}<b>${esc(S.names['see:' + k])}</b></span>`).join('')}</div>`
};
/* In Route Silhouette, the route is drawn on a map. */
const street = { cls: 'street', road: ROUTE.way, pin: '', marks: () => '' };

/* Which app each question is about: its name in the store, its drawings, what moves under
   its example, and its steps, in order. The numbers of the example come from the script sums.
   A free app has one button for the store, and no trial to explain. A watch face is chosen on
   the watch, not added to an activity. Route Silhouette is two apps, and one question.
   The order of the questions is not the one written here: it is the order of their apps
   on the site, worked out from the same figures (`order` here, then faq.js in the page). */
const QUESTIONS = {
  pacer: { store: 'Pacer Data Field', app: D.PACER, sums: 'Pacer', ground: flat, steps: ['install', 'goal', 'add', 'go'] },
  'split-pacer-pro': { store: 'Split Pacer Pro', app: SPLIT, sums: 'Split', ground: hilly, steps: ['install', 'goal', 'splits', 'add', 'go'] },
  'live-time-predictor': { store: 'Live Time Predictor', app: LIVE.TIME, sums: 'LiveTime', ground: flat, free: true, steps: ['install', 'distances', 'add', 'go'] },
  tracker: { store: 'Tracker Data Field', app: TRACKER, sums: 'Tracker', ground: flat, steps: ['install', 'add', 'share', 'follow', 'go'] },
  'live-predictor-premium': { store: 'Live Predictor Premium', app: LIVE.PREMIUM, sums: 'LivePremium', ground: flat, steps: ['install', 'targets', 'add', 'go'] },
  'live-pace-speed-calculator': { store: 'Live Pace Speed Calculator', app: LIVE.GOALS, sums: 'LiveGoals', ground: flat, steps: ['install', 'goals', 'add', 'go'] },
  'football-matches': { store: 'Football Matches', app: FOOTBALL, sums: 'Match', ground: pitch, page: 'https://apps.mmendelson.com/fm-pair/', steps: ['install', 'code', 'teams', 'go'] },
  'route-silhouette': { store: 'Route Silhouette', premium: 'Premium Route Silhouette', app: ROUTE, sums: 'Route', ground: street, page: 'https://mmendelson.com/pair', steps: ['install', 'code', 'strava', 'go'] }
};
/* The apps of a question, by their names in the store. */
const storesOf = (key) => [QUESTIONS[key].store, QUESTIONS[key].premium].filter(Boolean);
const isFace = (key) => kindOf(QUESTIONS[key].store) === 'watch';
/* The file in assets/ with the numbers of each example. pacer.js is always there: the others use it. */
const SUMS = { Pacer: 'pacer.js', Split: 'split.js', LiveTime: 'live.js', LivePremium: 'live.js', LiveGoals: 'live.js', Tracker: 'tracker.js', Match: 'match.js', Route: 'route.js' };

Object.keys(QUESTIONS).forEach((k) => storesOf(k).forEach((name) => must(ranked.includes(name), name + ' is not in index.html')));
const place = (k) => Math.min(...storesOf(k).map((name) => ranked.indexOf(name)));
const order = Object.keys(QUESTIONS).sort((a, b) => place(a) - place(b));
/* What faq.js needs to do the same with the figures of the moment. A place depends on the
   other apps of the category (which is the most downloaded, for one), so they all go. */
const figures = (shown) => {
  const kinds = new Set(shown.map((k) => kindOf(QUESTIONS[k].store)));
  const list = site2.apps.filter((a) => kinds.has(a.kind)), { showFrom, tags } = site2.config;
  return {
    api: site2.api, config: { showFrom, tags },
    apps: list.map((a) => ({ name: a.name, kind: a.kind, links: a.links.free ? { free: 1 } : {} })),
    snapshot: Object.fromEntries(list.filter((a) => site2.snapshot[a.name]).map((a) => [a.name, site2.snapshot[a.name]]))
  };
};

/* The words of an app's screen in one language: those of the page and those of the app itself. */
const wordsOf = (key, T, { code, tag }) => ({
  ...T[key], key, app: QUESTIONS[key].app, lang: tag, rtl: code === 'he', page: names.follower(code), pairing: names.pairing(code),
  names: { ...names.app(key, code), menus: names.menus(code) }, ...(QUESTIONS[key].premium ? { premium: names.app('premium-' + key, code) } : {})
});
const short = (store) => store.replace(' Data Field', '');
const called = (key) => short(QUESTIONS[key].store);

/* {avg}, {live}, {latest}… are what the screen or the settings of the app say, so the words
   beside them say the same. {track} is the button of the page of Tracker, and {page} the
   page where a watch is paired. */
const filler = (words, S, Q = {}) => (s) => s.replace(/\{(\w+)\}/g, (_, k) => {
  if (k === 'track') return S.page.trackBtn;
  if (k === 'page' && Q.page) return out(Q.page, Q.page.replace(/^https:\/\/|\/$/g, ''));
  return must(words[k] || words['see:' + k] || words['is:' + k], 'no word for {' + k + '} in ' + S.key);
});

/* One card of a list: a picture that moves, and the words about it, already as HTML. */
const card = (id, d, words, T) => `<li class="step" id="${id}">
<figure data-scenes="${d.times.join(',')}" data-still="${d.still}">
${d.svg}
${toggle(T, 'mini')}
</figure>
<div class="words">
${words}</div>
</li>`;
const list = (way, lit) => `<ol class="path">${way.map((name, i) => `<li${lit ? ` data-lit="${i}"` : ''}>${esc(name)}</li>`).join('')}</ol>
`;
/* {h} is the hours of the free trial. */
const get = (app, method, name, says) => `<a class="get ciq-badge" href="${store(app, method)}" target="_blank" rel="noopener" data-app="${app}" data-method="${method}"><b>${esc(name)}</b>${says ? ` <span>${esc(says.replace('{h}', trialHours))}</span>` : ''}</a>`;

function question(key, T, lang) {
  const Q = QUESTIONS[key], A = Q.app, X = A.sums, G = Q.ground, both = T.pacer, { code } = lang;
  const S = wordsOf(key, T, lang), W = S.steps;
  /* What the script needs to write the numbers: the words of the screen that change. */
  const words = A.data ? A.data(S) : S.names.avg ? { avg: S.names.avg, now: S.names.now } : {};
  const fill = filler(S.names, S, Q), example = A.race ? A.race(S) : D.raceWatch(S);
  /* What is explained: every number on the screen, unless the app puts some together. */
  const about = [...Object.entries(A.about || Object.fromEntries(Object.keys(A.cells).map((k) => [k, k]))), ...(A.arc ? [['hr', 'hr']] : [])];
  const { hold, run, settings: options, one, iq } = both.steps.add.path, [activities, screens, add] = S.names.menus;
  const face = isFace(key) && must(names.faces(code), 'names.js has no menu of the watch faces in ' + code);
  const way = face ? [hold, face[0], called(key), face[1]] : [hold, activities, run, options, screens, add, one, iq, S.names.name];
  const buttons = Q.premium ? [get(Q.store, 'free', button(code, 'install'), W.install.free), get(Q.premium, 'kiezelpay', button(code, 'try'), W.install.trial), get(Q.premium, 'garmin-pay', button(code, 'gpay'), W.install.buy)]
    : Q.free ? [get(Q.store, 'free', button(code, 'install'))]
      : [get(Q.store, 'kiezelpay', button(code, 'try'), both.steps.install.trial), get(Q.store, 'garmin-pay', button(code, 'gpay'), both.steps.install.buy)];
  const more = {
    install: `<div class="gets">
${buttons.join('\n')}
</div>
${W.install.then ? `<p>${esc(W.install.then)}</p>\n${list(way)}` : ''}`,
    add: list(way, true)
  };
  const step = (k) => card(key + '-' + k, D.step(k, S), `<h4>${esc(W[k].title)}</h4>
<p>${keep(fill(W[k].text))}</p>
${more[k] || ''}${W[k].note ? `<p class="note">${esc(W[k].note)}</p>\n` : ''}`, T);
  /* The parts of the answer: each has a link at the top of it. */
  const optionsOf = (which, S2) => settings(which, short(which === key ? Q.store : Q.premium), S2, T.settings, { keep, fill: filler(S2.names, S2, Q), face });
  const parts = [
    S.versions && ['versions', S.versions.title, PARTS.versions(S)],
    ['steps', W.title, `<section id="${key}-steps">
<h3>${esc(W.title)}</h3>
<ol class="steps">
${Q.steps.map(step).join('\n')}
</ol>
</section>`],
    ['parts', S.parts.title, `<section class="parts" id="${key}-parts">
<h3>${esc(S.parts.title)}</h3>
<div class="cols">
<div class="stay">${A.parts ? A.parts(S) : D.partsWatch(S)}</div>
<ol>
${about.map(([k, cells]) => { const [name, says] = S.parts[k] || both.parts[k]; return `<li><button type="button" data-part="${cells}">${(A.map || D.map)(S, cells)}<span><b>${esc(name)}</b><span>${esc(fill(says))}</span></span></button></li>`; }).join('\n')}
</ol>
</div>
${S.parts.note ? `<p class="note">${esc(S.parts.note)}</p>\n` : ''}</section>`],
    S.trouble && ['trouble', S.trouble.title, PARTS.trouble(S, (s) => links(keep(filler({ ...S.names, ...S.premium }, S, Q)(s))))],
    T.settings && ['settings', { title: T.settings.title, ...T.settings[key] }.title, optionsOf(key, S)],
    T.settings && Q.premium && ['settings', T.settings['premium-' + key].title, optionsOf('premium-' + key, { ...S, names: S.premium }), 'premium-' + key]
  ].filter(Boolean);
  /* On the card of the question, only the ones that say what is in it. */
  const has = parts.filter(([k]) => (S.trouble ? ['steps', 'trouble'] : ['steps', 'parts']).includes(k)).map((p) => esc(p[1])).join(' · ') + (T.settings ? `<span> · ${esc(T.settings.title)}</span>` : '');
  const start = X.view(X.STILL, 0, words), end = X.RACE.distance;
  /* One card for each question. The browser itself opens it and closes the others (they
     share a name), with a finger, a mouse or the keyboard, and with no JavaScript. */
  return `<details class="q" name="faq" data-about="${esc(storesOf(key).join('|'))}">
<summary><img src="${A.icon}" alt="" width="84" height="84"><h2>${esc(S.title)}</h2><span class="has">${has}</span>${icon('more')}</summary>
<article id="${key}">
<div class="lead">
<p>${esc(S.intro)}</p>
<p>${esc(S.sports || S.also)}</p>
</div>
<nav class="jump">${parts.map(([k, title, , of]) => `<a href="#${of || key}-${k}">${esc(title)}${icon('down')}</a>`).join('')}</nav>

<section class="race" id="${key}-race" data-sums="${Q.sums}"${Object.entries(words).map(([k, v]) => ` data-${k}="${esc(v)}"`).join('')}>
${example}
<div class="side">
<h3>${esc(S.race.label)}</h3>
<div class="says">${S.race.says.map((line, i) => `<p${i === X.START ? '' : ' class="off"'}>${esc(line)}</p>`).join('')}</div>
<div class="track${X.road ? ' hill' : G.cls ? ' ' + G.cls : ''}" style="--p:${X.STILL / end}${X.road ? ';--h:' + X.road(X.STILL).toFixed(3) : ''}">${G.road}${G.pin === undefined ? `${D.arch}<div class="pin">${D.runner}</div>` : G.pin}<input type="range" min="0" max="${end}" step="0.05" value="${X.STILL}" aria-label="${esc(S.race.slider || T.controls.distance)}" aria-valuetext="${start.km}" disabled></div>
${typeof G.marks === 'function' ? G.marks(S) : G.marks}
<div class="buttons">${toggle(T, 'big')}<button type="button" class="big" data-again hidden aria-label="${esc(T.controls.again)}">${icon('again')}</button></div>
</div>
</section>

${parts.map((p) => p[2]).join('\n\n')}
</article>
</details>`;
}

/* The question that compares the data fields comes right before the first of them (faq.js
   does the same), once the language has it. */
function data(T, lang, shown) {
  const all = shown.filter((k) => !isFace(k)).map((k) => question(k, T, lang));
  if (!T[WHICH.KEY]) return all;
  WHICH.APPS.forEach((k) => must(shown.includes(k), WHICH.KEY + ': ' + k + ' has no answer in ' + lang.code));
  const apps = Object.fromEntries(WHICH.APPS.map((k) => [k, { name: called(k), A: QUESTIONS[k].app, S: wordsOf(k, T, lang), free: QUESTIONS[k].free }]));
  return [WHICH.compare(T[WHICH.KEY], apps, { icon, keep }), ...all];
}
/* What is for every app comes first, then the watch faces, then the data fields, as on the
   site. A language that has only questions about data fields has no titles between them. */
function questions(T, lang) {
  const shown = order.filter((k) => T[k]);
  if (!T.groups) return data(T, lang, shown).join('\n\n');
  const kit = { T, lang, icon, esc, keep, out, links, card, list, toggle, words: (k) => wordsOf(k, T, lang), button: (k) => button(lang.code, k), trialHours, short, apps: site2.apps, menu: names.faces(lang.code), settings: shown.flatMap((k) => [[called(k), k + '-settings'], ...(QUESTIONS[k].premium ? [[QUESTIONS[k].premium, 'premium-' + k + '-settings']] : [])]) };
  const groups = {
    apps: GENERAL.questions(kit),
    'watch-faces': shown.filter(isFace).map((k) => question(k, T, lang)),
    'data-fields': data(T, lang, shown)
  };
  return `<nav class="jump groups">${Object.keys(groups).map((g) => `<a href="#${g}">${esc(T.groups[g])}${icon('down')}</a>`).join('')}</nav>
${Object.entries(groups).map(([g, cards]) => `<section class="group" id="${g}">
<h2 class="kind">${esc(T.groups[g])}</h2>
${cards.join('\n\n')}
</section>`).join('\n\n')}`;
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
  const shown = order.filter((k) => T[k]);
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
<body>
<header class="bar">
${brand}
${menu}
</header>
<main>
<div class="top">
<h1>${esc(T.page.h1)}</h1>
<p>${esc(T.top.pick)}</p>
</div>
${questions(T, lang)}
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
<script type="application/json" id="figures">${JSON.stringify(figures(shown)).replace(/</g, '\\u003c')}</script>
${consentJs}
${coreJs}
${[...new Set(['pacer.js', ...shown.map((k) => SUMS[QUESTIONS[k].sums]), 'faq.js'])].map((f) => `<script src="${asset(f)}"></script>`).join('\n')}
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
module.exports = { build, languages, text, REVIEW, QUESTIONS, order };
