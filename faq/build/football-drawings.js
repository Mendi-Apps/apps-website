/* The drawings of the Football Matches watch face. The words are the ones of the watch face
   and of its page /fm-pair/ (names.js), the numbers come from assets/match.js, and the teams,
   the league, the stadium and the players are made up: no real club, no crest. The rows are
   in the places of the watch face, a little larger, so they can be read on this page. */
'use strict';
const Match = require('../assets/match.js');
const D = require('./drawings.js');
const { wrap } = require('./settings-drawing.js');
const { R, BLUE, FACE, on, width, word, watch, small, say, phone, svg, tick, fresh, STEPS } = D.parts;

const HOME = 'HARBOR', AWAY = 'OAKVALE', THIRD = 'RIVERTON', LEAGUE = 'CITY LEAGUE', PLACE = 'HARBOR PARK', CODE = 'ZA8MG';
const TEXT = '#F4F5F7', TEAM = '#DCDEE1', GREY = '#9499A0', BLUES = '#259ED6', RED = '#CA5551';
const SIZE = 13;

const say2 = (x, y, size, text, color, more = '') => word(x, y, size, text, ` fill="${color}"${more}`);
const at = (x, y, size, text, color, side, more = '') => `<text x="${x}" y="${(y + size * 0.355).toFixed(1)}" font-size="${size}" text-anchor="${side}" fill="${color}"${more}>${D.esc(text)}</text>`;
const heart = (x, y) => `<path d="M${x} ${y - 2.4}c-2-3.4-7-1.6-5.4 2.2c.8 2 3.4 3.8 5.4 5.4c2-1.6 4.6-3.4 5.4-5.4c1.6-3.8-3.4-5.6-5.4-2.2Z" fill="${GREY}"/>`;
const battery = (x, y) => `<rect x="${x - 6}" y="${y - 3.5}" width="11" height="7" rx="1.5" fill="none" stroke="${GREY}" stroke-width="1.4"/><path d="M${x - 4} ${y}h3.5M${x + 6.6} ${y - 1.4}v2.8" stroke="${GREY}" stroke-width="2.6"/>`;

/* The dark screen, lighter in the middle. */
const ground = (body) => {
  const id = fresh();
  return `<radialGradient id="${id}"><stop offset="0" stop-color="#252729"/><stop offset="1" stop-color="#020304"/></radialGradient><circle r="${R}" fill="url(#${id})"/><g ${FACE}>${body}</g>`;
};
const band = (from, to, line) => `<rect x="-${R}" y="${from}" width="${2 * R}" height="${to - from}" fill="#1C1E22"/><path d="M-${R} ${from}H${R}M-${R} ${to}H${R}" stroke="${line}" stroke-width="1.2"/>`;

/* The date, the two numbers of the body or of the watch, and the time. */
function top(S, y, clock, size, key) {
  const A = S.names;
  return `<g data-cell="date">${say2(0, y, SIZE, `${A['see:saturday']} · 14 ${A['see:month']}`, GREY)}</g>
<g data-cell="data">${heart(-41, y + 15.5)}${at(-32, y + 15.5, SIZE, '80', GREY, 'start')}${say2(-8, y + 15.5, SIZE, '•', GREY)}${battery(8, y + 15.5)}${at(17, y + 15.5, SIZE, '50%', GREY, 'start')}</g>
<g data-cell="clock">${say2(0, y + 42, size, clock, TEXT, key ? ` data-k="${key}"` : '')}</g>`;
}
const data = (S) => {
  const A = S.names;
  return { live: A['see:live'], soon: A['see:soon'], first: A['see:first'], half: A['see:half'], second: A['see:second'], end: A['see:end'], kickoff: A['see:kickoff'], league: LEAGUE };
};
const off = (yes) => (yes ? ' class="off"' : '');

/* The card of a match: about to start, being played or just over. */
function card(S, m, live) {
  const v = Match.view(m, 0, data(S)), k = (name) => (live ? ` data-k="${name}"` : '');
  const g = (name, body) => (live || !v.off[name] ? `<g${k(name)}${off(v.off[name])}>${body}</g>` : '');
  return `${band(-13, 82, '#33353B')}${top(S, -84, v.text.clock2, 38, live && 'clock2')}
${g('tags', `<g data-cell="tag"><circle cx="-91" cy="1" r="3.6" fill="${v.set.dot.fill}"${k('dot')}/>${at(-84, 1, SIZE, v.text.live, v.set.live.fill, 'start', k('live'))}</g><g data-cell="minute">${at(94, 1, SIZE, v.text.minute, TEXT, 'end', k('minute'))}</g>`)}
<g data-cell="state">${say2(0, 19, SIZE, v.text.state, GREY, k('state'))}</g>
<g data-cell="score"><circle cx="-83" cy="42" r="3.6" fill="${BLUES}"/><circle cx="88" cy="42" r="3.6" fill="${RED}"/>${at(-24, 42, 14, HOME, TEAM, 'end')}${at(24, 42, 14, AWAY, TEAM, 'start')}${g('score', say2(0, 41, 23, v.text.score, TEXT, k('score')))}${live || !v.off.vs ? `<g${k('vs')}${off(v.off.vs)}>${say2(0, 42, SIZE, S.names['see:vs'], GREY)}</g>` : ''}</g>
${g('goal', `<g data-cell="goal"><text x="0" y="69.6" font-size="${SIZE}" text-anchor="middle" fill="${GREY}">${D.esc(S.names['see:goal'])} <tspan fill="${TEXT}"${k('who')}>${v.text.who}</tspan></text></g>`)}`;
}
/* Between matches. `again` is after a match: its result stays, above the next one. */
function idle(S, clock, again, key) {
  const A = S.names, vs = A['see:vs'], line = '#2C6E8C';
  if (!again) {
    return `${band(-21, 89, line)}${top(S, -90, clock, 34, key)}<g data-cell="next">${say2(0, -10, SIZE, A['see:next'], BLUES)}${say2(0, 5.5, 14, HOME, TEXT)}${say2(0, 18, SIZE, vs, GREY)}${say2(0, 31, 14, AWAY, TEXT)}${say2(0, 47, SIZE, LEAGUE, GREY)}${say2(0, 62, SIZE, PLACE, GREY)}${say2(0, 78, SIZE, `${A['see:today']} · ${Match.clock(Match.KICK)}`, TEAM)}</g>`;
  }
  return `${band(6, 91, line)}${top(S, -91, clock, 32, key)}<g data-cell="previous">${say2(0, -25, SIZE, `${LEAGUE} · 14 ${A['see:month']}`, GREY)}${at(-18, -8, 14, HOME, TEXT, 'end')}${say2(0, -8, 14, '2–1', TEAM)}${at(18, -8, 14, AWAY, TEXT, 'start')}</g>
<g data-cell="after">${say2(0, 16, SIZE, A['see:next'], BLUES)}${say2(0, 30, 14, THIRD, TEXT)}${say2(0, 42, SIZE, vs, GREY)}${say2(0, 54, 14, HOME, TEXT)}${say2(0, 68, SIZE, LEAGUE, GREY)}${say2(0, 82, SIZE, `${A['see:tomorrow']} · 20:30`, TEAM)}</g>`;
}
/* The screen that shows the code. */
const pair = (S) => ground(`${say2(0, -40, 17, S.names['see:pair'], BLUES)}${say2(0, -20, SIZE, S.names['see:open'], GREY)}<text x="0" y="1.6" font-size="${SIZE}" text-anchor="middle" fill="${TEXT}">apps.mmendelson.com<tspan fill="${BLUES}">/fm-pair</tspan></text>${say2(0, 15, SIZE, S.names['see:enter'], GREY)}${say2(0, 44, 32, CODE, BLUES, ' letter-spacing="3"')}`);
const waiting = (S) => ground(`${say2(0, -40, 17, S.names['see:pair'], BLUES)}${say2(0, 0, 15, S.names['see:getting'], GREY)}${say2(0, 22, SIZE, S.names['see:wait'], GREY)}`);

/* ---------- the example and the numbers ---------- */

const ring = (k, x, y, w, h) => `<rect class="ring" data-cell="${k}" x="${x}" y="${y}" width="${w}" height="${h}" rx="6" style="stroke-width:3"/>`;
/* The first one is as long as the longer of the two words that show up in it. */
const rings = (S) => ring('tag', -101, -10, Math.round(23 + SIZE * Math.max(width(S.names['see:live']), width(S.names['see:soon']))), 20) + ring('minute', 58, -10, 42, 20) + ring('state', -92, 9, 184, 20) + ring('score', -92, 27, 184, 29) + ring('goal', -64, 55, 128, 20);

function race(S) {
  const v = Match.view(Match.STILL, 0, data(S));
  const group = (name, body) => `<g data-k="${name}"${off(v.off[name])}>${body}</g>`;
  return svg('-150 -174 300 348', S.race.alt, watch(ground(
    group('first', idle(S, v.text.clock1, false, 'clock1') + ring('next', -92, -19, 184, 106)) +
    group('card', card(S, Match.STILL, true) + rings(S)) +
    group('after', idle(S, v.text.clock3, true, 'clock3') + ring('previous', -90, -35, 180, 38))
  )), 'watch');
}
const parts = (S) => svg('-150 -152 300 304', S.parts.alt, watch(ground(card(S, Match.STILL) + ring('date', -72, -94, 144, 19) + ring('data', -56, -78, 114, 19) + ring('clock', -56, -58, 112, 32) + rings(S)), { strap: 24 }), 'watch');
const ROWS = { date: -84, data: -64, clock: -36, tag: 2, minute: 2, state: 24, score: 46, goal: 70 };
const map = (S, k) => `<svg class="map" viewBox="-116 -116 232 232" aria-hidden="true"><circle r="${R}"/>${
  Object.keys(ROWS).map((name) => {
    const [a, b] = { tag: [-90, -40], minute: [48, 90], date: [-46, 46], data: [-36, 36], clock: [-40, 40], goal: [-50, 50] }[name] || [-74, 74];
    return k.split(' ').includes(name) ? `<rect class="here" x="${a - 8}" y="${ROWS[name] - 13}" width="${b - a + 16}" height="26" rx="6"/>` : `<path d="M${a} ${ROWS[name]}H${b}" stroke-width="5" stroke-opacity=".55"/>`;
  }).join('')}</svg>`;

/* ---------- the steps ---------- */

const large = (screens) => small(160, 135, 0.96, watch(screens, { strap: 16 }));

/* The face opens with its code. */
function code(S) {
  const still = 1;
  return { still, times: [2200, 4200], body: large(on('0', still, waiting(S)) + on('1', still, pair(S))) };
}

/* The page where the teams are picked: the code, the teams, their order. */
const PAGE = '#0f0f11', CARD = '#17171a', INK = '#ededed', MUTED = '#a5a29a', LINE = '#3a3a3f';
function teams(S) {
  const still = 11, x = 14, w = 232, inner = w - 28, P = S.pairing, n = CODE.length, mid = w / 2;
  const button = (y, text) => `<g class="fit"><rect x="${x}" y="${y}" width="${inner}" height="34" rx="10" fill="${BLUE}"/>${say(mid, y + 22, Math.min(14, (inner - 16) / width(text)).toFixed(1), text, ' text-anchor="middle" font-weight="600" fill="#fff"')}</g>`;
  const head = (text) => { const list = wrap(text, inner / 15); return `<g class="label">${list.map((l, i) => say(x, 70 + i * 18 - (list.length - 1) * 6, 15, l, ` font-weight="600" fill="${INK}"`)).join('')}</g>`; };
  const tap = (list, cx, cy) => on(list, still, `<circle class="tap" cx="${cx}" cy="${cy}" r="15" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-width="2"/>`);
  const typed = [...CODE].map((_, i) => on(i === n - 1 ? `${n}-6` : String(i + 1), still, say(mid, 125, 25, CODE.slice(0, i + 1), ` text-anchor="middle" font-weight="600" letter-spacing="3" fill="${INK}"`))).join('');
  const row = (i, name, list) => {
    const y = 88 + i * 36;
    return `<path d="M${x} ${y + 36}H${w - x}" stroke="${LINE}"/>${say(x + 34, y + 23, 14, name, ` fill="${INK}"`)}<rect x="${x + 6}" y="${y + 10}" width="17" height="17" rx="4" fill="none" stroke="#77777e" stroke-width="1.5"/>${list ? on(list, still, `<rect x="${x + 6}" y="${y + 10}" width="17" height="17" rx="4" fill="${BLUE}"/>${tick(x + 14.5, y + 18.5, 0.55, '#fff')}`) : ''}`;
  };
  const order = (i, name) => `<rect x="${x}" y="${92 + i * 44}" width="${inner}" height="38" rx="8" fill="${CARD}" stroke="${LINE}"/>${say(x + 12, 116 + i * 44, 13, String(i + 1), ` fill="${MUTED}"`)}${say(x + 32, 116 + i * 44, 14, name, ` fill="${INK}"`)}<path d="M${w - x - 26} ${106 + i * 44}h12m-12 5h12m-12 5h12" stroke="${MUTED}" stroke-width="2"/>`;
  const page = `<clipPath id="teams"><path d="M6 20H${w - 6}V243q0 15-15 15H21q-15 0-15-15Z"/></clipPath><g clip-path="url(#teams)">
<rect x="${x}" y="23" width="${inner}" height="20" rx="10" fill="#26262b"/>${say(mid, 37, 12, 'apps.mmendelson.com/fm-pair', ` text-anchor="middle" fill="${INK}"`)}
${on('0-6', still, `${head(P.step1)}<rect x="${x + 22}" y="96" width="${inner - 44}" height="42" rx="10" fill="${PAGE}" stroke="#77777e" stroke-dasharray="4 4"/>${typed}${button(158, P.continue)}`)}
${on('7-9', still, `${head(P.step2)}${row(0, 'Harbor', '8-9')}${row(1, 'Lakeside')}${row(2, 'Northgate', '9')}${row(3, 'Oakvale')}`)}
${on('10-11', still, `${head(P.step3)}${order(0, 'Harbor')}${order(1, 'Northgate')}${button(192, P.save)}`)}
${on('12', still, `<circle cx="${mid}" cy="112" r="27" fill="#1d5b38"/>${tick(mid, 113, 1.5, '#fff')}<g class="fit"><rect x="${x}" y="154" width="${inner}" height="28" fill="none"/>${say(mid, 174, 17, P.allSet, ` text-anchor="middle" font-weight="600" fill="${INK}"`)}</g>`)}</g>
${tap('6', mid, 175)}${tap('8', x + 14.5, 106.5)}${tap('9', x + 14.5, 178.5)}${tap('11', mid, 209)}`;
  return { still, times: [1000, 260, 260, 260, 260, 700, 700, 1100, 1000, 1400, 2200, 900, 2200], body: phone(44, 6, w, 264, page, PAGE) };
}
/* And the watch has the next match. */
function go(S) {
  const still = 1;
  return { still, times: [2000, 4200], body: large(on('0', still, pair(S)) + on('1', still, ground(idle(S, '15:04', false)))) };
}

module.exports = {
  sums: Match, km: Match.STILL, icon: '/img/football-matches.png', race, parts, map, data, card, idle, ground, pair, top,
  /* The time is explained with the date. */
  about: Object.fromEntries(Object.keys(ROWS).filter((k) => k !== 'clock').map((k) => [k, k === 'date' ? 'date clock' : k])),
  steps: { install: STEPS.install, code, teams, go }
};
