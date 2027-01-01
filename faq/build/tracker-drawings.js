/* The drawings of the Tracker Data Field. The watch shows only the Track ID: the numbers are
   on the page /tracker/, on the phone of who follows, so that is what the example shows. Its
   words come from the page itself (names.js), its numbers from assets/tracker.js. */
'use strict';
const Tracker = require('../assets/tracker.js');
const D = require('./drawings.js');
const { wrap } = require('./settings-drawing.js');
const { BLUE, FACE, on, width, word, watch, small, say, phone, fitted, STEPS } = D.parts;

const ID = '7K2QX', ADDRESS = 'apps.mmendelson.com/tracker';

/* ---------- the watch ---------- */

const field = () => `<g ${FACE} fill="#fff">${word(0, 0, 25, 'Track Id: ' + ID)}</g>`;

/* ---------- the page of who follows ---------- */

const PAGE = '#0f0f11', CARD = '#17171a', INK = '#ededed', GREY = '#a5a29a', LINE = '#2c2c30';
const SIZE = 12, ROW = 22, STEP = 13.5;
/* Each number to explain, and its rows on the page: the label and what is beside it. */
const ROWS = {
  clock: [['f_time', ['day', 'clock']]], elapsed: [['f_elapsed', ['elapsed']]], pace: [['f_pace', ['pace']], ['f_speed', ['speed']]],
  dist: [['f_distance', ['dist']]], heart: [['f_hr', ['heart']]], laps: [['f_laps', ['laps']]], status: [['f_status', ['status']]]
};
const KEYS = ['next', ...Object.keys(ROWS)];
/* Of these, in Hebrew, the words begin on the right; the rest are numbers and begin on the left. */
const WORDS = ['day', 'clock', 'status'];

const data = (S) => ({ next: S.page.next, lang: S.lang });
const numbers = (S, km) => { const v = Tracker.view(km, 0, data(S)); return { ...v.text, day: v.day, done: !v.off.stopped }; };

const side = (S, x, w, y, text, more = '', size = SIZE) => (S.rtl ? say(x + w, y, size, text, ` text-anchor="end"${more}`) : say(x, y, size, text, more));
const box = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
const ring = (k, x, y, w, h) => `<rect class="ring" data-cell="${k}" x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/>`;

/* What is beside a label, and in how many lines. The day and the status are words, and a
   long one takes two. The status is written twice, and only one of them shows. */
function lines(S, text, key, room) {
  const split = (t) => { const x = fitted(t, room, SIZE, 11, 3); return Object.assign(x.list, { size: x.size }); };
  if (key === 'day') return [split(text.day)];
  if (key === 'status') return [['recording', !text.done], ['stopped', text.done]].map(([k, now]) => Object.assign(split(S.page['s_' + k]), { k, now }));
  return [[text[key]]];
}

/* The numbers, on a card so wide. In the example they change (`live`); in the steps they
   don't, and the page goes on below the phone, so only the rows before `end` are drawn. */
function card(S, x, y, w, text, live, end = Infinity) {
  const label = Math.round((w - 20) * 0.53), value = w - 20 - label - 8, k = (name) => (live ? ` data-k="${name}"` : '');
  const left = S.rtl ? x + 10 + value + 8 : x + 10, right = S.rtl ? x + 10 : x + 10 + label + 8;
  const row = (at, n) => (at + 15 + n * STEP).toFixed(1);
  const put = (key, from, at, n) => lines(S, text, key, value).filter((list) => live || list.now !== false).map((list) => {
    const more = ` fill="${INK}"${['day', 'status'].includes(key) ? '' : k(key)}`;
    const all = list.map((t, i) => (S.rtl && !WORDS.includes(key) ? say(from, row(at, n + i), SIZE, t, more) : side(S, from, value, row(at, n + i), t, more, list.size))).join('');
    return list.length > 1 || (list.k && live) ? `<g${list.k ? k(list.k) : ''} class="label${list.now === false ? ' off' : ''}">${all}</g>` : all;
  }).join('');
  const high = (key) => Math.max(...lines(S, text, key, value).map((list) => list.length));
  let at = y + 6, body = '', rings = '';
  Object.entries(ROWS).forEach(([cell, rows]) => {
    const from = at;
    let inside = '';
    rows.forEach(([name, keys]) => {
      const words = wrap(S.page[name], label / SIZE), tall = ROW + (Math.max(words.length, keys.reduce((n, key) => n + high(key), 0)) - 1) * STEP;
      if (at + tall > end) { end = 0; return; }
      if (at > y + 6) body += `<path d="M${x + 10} ${at}H${x + w - 10}" stroke="${LINE}"/>`;
      inside += `<g class="fit">${box(left, at, label, tall)}<g class="label">${words.map((l, i) => side(S, left, label, row(at, i), l, ` fill="${GREY}"`)).join('')}</g></g>
<g class="fit">${box(right, at, value, tall)}${keys.map((key, i) => put(key, right, at, keys.slice(0, i).reduce((n, other) => n + high(other), 0))).join('')}</g>`;
      at += tall;
    });
    body += live ? `<g data-cell="${cell}">${inside}</g>` : inside;
    rings += ring(cell, x + 3, from + 1, w - 6, at - from - 2);
  });
  const h = (end ? at + 6 : 400) - y;
  return { h, body: `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${CARD}" stroke="${LINE}"/>${body}`, rings };
}
/* The countdown over the card. */
const next = (S, x, y, w, text, live) => {
  const body = `<g class="fit">${box(x, y - 13, w, 18)}${side(S, x, w, y, text, ` fill="#6ea3f9"${live ? ' data-k="next"' : ''}`, Math.min(SIZE, Math.floor(w / width(text) * 10) / 10))}</g>`;
  return live ? `<g data-cell="next">${body}</g>` : body;
};
const nextRing = (x, y, w) => ring('next', x - 7, y - 15, w + 14, 22);

/* Where the Track ID goes and the button. `typed` is what is in the box. */
function ask(S, x, y, w, typed) {
  const label = S.page.trackBtn, wide = Math.max(56, Math.round(width(label) * 13 + 24)), gap = 7, field = w - wide - gap;
  const a = S.rtl ? x + wide + gap : x, b = S.rtl ? x : x + field + gap;
  return {
    body: `<rect x="${a}" y="${y}" width="${field}" height="30" rx="8" fill="${PAGE}" stroke="#55555c"/>${typed(a + 10, y + 20)}
<g class="fit"><rect x="${b}" y="${y}" width="${wide}" height="30" rx="8" fill="${BLUE}"/>${say(b + wide / 2, y + 19.5, 13, label, ' text-anchor="middle" font-weight="600" fill="#fff"')}</g>`,
    button: [b + wide / 2, y + 15]
  };
}
const address = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="20" rx="10" fill="#26262b"/>${say(x + w / 2, y + 14, 12, ADDRESS, ` text-anchor="middle" fill="${INK}"`)}`;
const id = (x, y) => say(x, y, 14, ID, ` font-weight="600" fill="${INK}"`);

function race(S) {
  const w = 240, inner = w - 32, text = numbers(S, Tracker.STILL);
  const c = card(S, 16, 115, inner, text, true), h = Math.max(300, 115 + c.h + 14);
  return `<svg viewBox="-6 -6 ${w + 12} ${h + 12}" class="watch follower" role="img" aria-label="${D.esc(S.race.alt)}" xmlns="http://www.w3.org/2000/svg">${
    phone(0, 0, w, h, address(16, 24, inner) + ask(S, 16, 52, inner, id).body + next(S, 18, 104, inner - 4, text.next, true) + c.body + nextRing(18, 104, inner - 4) + c.rings, PAGE)}</svg>`;
}
/* The same card, alone: there is a lot to read beside it. */
function parts(S) {
  const text = numbers(S, Tracker.STILL), c = card(S, 8, 32, 248, text, true);
  return `<svg viewBox="0 0 264 ${c.h + 40}" class="watch follower" role="img" aria-label="${D.esc(S.parts.alt)}" xmlns="http://www.w3.org/2000/svg"><rect width="264" height="${c.h + 40}" rx="16" fill="${PAGE}" stroke="${LINE}"/>${
    next(S, 16, 22, 232, text.next, true)}${c.body}${nextRing(16, 22, 232)}${c.rings}</svg>`;
}
const map = (S, k) => `<svg class="map" viewBox="-116 -116 232 232" aria-hidden="true"><rect x="-78" y="-110" width="156" height="220" rx="26"/>${
  KEYS.map((name, i) => { const y = -80 + i * 23; return name === k ? `<rect class="here" x="-62" y="${y - 14}" width="124" height="28" rx="6"/>` : `<path d="M-50 ${y}H50" stroke-width="5" stroke-opacity=".55"/>`; }).join('')}</svg>`;

/* ---------- the steps ---------- */

/* The ID goes from the watch to a friend, with the address of the page. */
function share(S) {
  const still = 2;
  const left = small(88, 135, 0.6, watch(field(), { strap: 30, over: on('0-1', still, `<rect x="8" y="-20" width="79" height="40" rx="12" fill="none" stroke="${BLUE}" stroke-width="4"/>`) }));
  const bubble = (y, h, body) => `<g class="fit"><rect x="14" y="${y}" width="120" height="${h}" rx="13" fill="${BLUE}"/>${body}</g>`;
  const right = phone(168, 24, 146, 222, `
<rect x="14" y="30" width="78" height="26" rx="13" fill="#d9dde2"/><rect x="14" y="62" width="54" height="26" rx="13" fill="#d9dde2"/>
${on('2', still, bubble(100, 62, say(74, 118, 12, 'apps.mmendelson', ' text-anchor="middle" fill="#fff"') + say(74, 133, 12, '.com/tracker', ' text-anchor="middle" fill="#fff"') + say(74, 154, 17, ID, ' text-anchor="middle" font-weight="700" fill="#fff"')), 'menu')}
<rect x="14" y="184" width="118" height="24" rx="12" fill="#fff" stroke="#b9bfc7"/>`);
  return { still, times: [1400, 1500, 3600], body: left + right + on('1', still, [0, 1, 2].map((i) => `<circle class="fly" style="animation-delay:${i * 0.22}s" cx="162" cy="135" r="4" fill="${BLUE}"/>`).join('')) };
}

/* On the other side: the page, the ID, and numbers that change by themselves. */
function follow(S) {
  const still = 9, w = 232, inner = w - 28, n = ID.length;
  const typed = (x, y) => [...ID].map((_, i) => on(i === n - 1 ? `${n}-9` : String(i + 1), still, say(x, y, 14, ID.slice(0, i + 1), ` font-weight="600" fill="${INK}"`))).join('') +
    on(`0-${n}`, still, `<g data-move="${Array.from({ length: n + 1 }, (_, i) => `${i}:${i * 9.2} 0`).join(';')}" style="transform:translate(${n * 9.2}px,0px)"><path class="caret" d="M${x + 1} ${y - 13}v17" stroke="${BLUE}" stroke-width="2"/></g>`);
  const top = ask(S, 14, 50, inner, typed);
  const at = (km, list) => { const text = numbers(S, km); return on(list, still, next(S, 16, 98, inner - 4, text.next) + card(S, 14, 106, inner, text, false, 252).body); };
  const page = `<clipPath id="followers"><path d="M6 20H${w - 6}V243q0 15-15 15H21q-15 0-15-15Z"/></clipPath>
<g clip-path="url(#followers)">${address(14, 23, inner)}${top.body}${at(Tracker.FIRST, '7')}${at(3, '8')}${at(Tracker.STILL, '9')}</g>
${on('6', still, `<circle class="tap" cx="${top.button[0]}" cy="${top.button[1]}" r="15" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-width="2"/>`)}`;
  return { still, times: [1300, 260, 220, 220, 220, 700, 700, 2200, 2200, 3200], body: phone(44, 3, w, 264, page, PAGE) };
}

const cells = Object.fromEntries(KEYS.map((k) => [k, true]));
module.exports = {
  sums: Tracker, km: Tracker.STILL, field, cells, race, parts, map, data,
  icon: '/img/tracker.jpeg', size: 0.74, strap: 50,
  steps: { install: STEPS.install, add: STEPS.add, share, follow, go: STEPS.go }
};
