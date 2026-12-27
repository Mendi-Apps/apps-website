/* The drawings of Split Pacer Pro: its screen and its settings. The watch, the phone, the
   menus and the scenes are the ones of drawings.js. */
'use strict';
const Split = require('../assets/split.js');
const D = require('./drawings.js');
const { R, BLUE, FACE, on, moved, width, word, cell, ringsOf, arcOf, watch, press, small, say, phone, other, STEPS } = D.parts;

/* ---------- the screen, with the places and sizes of a round color watch ---------- */

const W = 77.75;
const box = (x, y, w, h, r = 4) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1-${r} ${r}h-${w - 2 * r}a${r} ${r} 0 0 1-${r}-${r}v-${h - 2 * r}a${r} ${r} 0 0 1 ${r}-${r}Z`;
const CELLS = {
  seg: box(-62, -78, 124, 21, 10),
  last: box(-60, -57.5, 120, 17),
  gap: box(-38, -41.5, 76, 21.5),
  need: box(-80, -19.5, 79, 20.5),
  now: box(1, -19.5, 79, 20.5),
  eta: box(-80, 3, 79, 22.5),
  time: box(1, 3, 79, 22.5),
  dist: box(-80, 27, 160, 24.5),
  finish: box(-62, 52, 124, 34.5)
};
const LINES = `M-${W} 2H${W}M0-20V25M-${W} 48H${W}M0 52V85`;

function field(S, km, opts = {}) {
  const v = Split.screen(km), f = v.finish || { dist: '', need: '', gap: '', eta: '' };
  const TINY = 13.2, BIG = 17.9;
  const beside = (side, y, k, text) => `<text x="${side * 3}" y="${(y + TINY * 0.355).toFixed(1)}" font-size="${TINY}" text-anchor="${side < 0 ? 'end' : 'start'}" data-k="${k}">${D.esc(text)}</text>`;
  return `<g ${FACE} fill="#fff">
<path d="M-${W} 1.9H${W}M0-20.6V24.8" stroke="#404040" stroke-width=".7"/>
${cell('seg', `<rect x="-60.5" y="-76.6" width="121" height="18" rx="9" fill="#444"/>` + word(0, -67.6, TINY, v.seg, ' data-k="seg"'))}
${cell('last', word(0, -49, TINY, v.last, ' fill="#888" data-k="last"'))}
${cell('gap', word(0, -30.5, 20, v.gap, ` fill="${v.ahead ? Split.GREEN : Split.RED}" data-k="gap"`))}
${cell('need', word(-38.9, -8.6, BIG, v.need, ' data-k="need"'))}
${cell('now', word(38.9, -8.6, BIG, v.now, ` fill="${v.fast ? Split.GREEN : Split.RED}" data-k="now"`))}
${cell('eta', word(-38.9, 14.6, BIG, v.eta, ' data-k="eta"'))}
${cell('time', word(38.9, 14.6, BIG, v.time, ' data-k="time"'))}
${cell('dist', word(0, 37.5, BIG, v.dist, ' data-k="dist"') + `<path d="M-${W} 48.1H${W}" stroke="#404040" stroke-width="2.6"/><rect x="-${W}" y="46.8" width="${(2 * W * v.part).toFixed(1)}" height="2.6" data-k="bar"/>`)}
<g data-k="finish"${v.finish ? '' : ' class="off"'}>${cell('finish', `<path d="M0 51.5V85" stroke="#404040" stroke-width=".7"/>` + beside(-1, 59, 'fdist', f.dist) + beside(1, 59, 'fgap', f.gap) + beside(-1, 76.5, 'fneed', f.need) + beside(1, 76.5, 'feta', f.eta))}</g>
${opts.heart ? arcOf(Split.heart(km)) : ''}${opts.rings ? ringsOf(CELLS) : ''}</g>`;
}

/* ---------- the settings on the phone: a long list that goes up as it is filled in ---------- */

const LABEL = 12, LINE = 14.5;
function wrap(text, most) {
  const out = [''];
  text.split(/ (?![:;?!])/).forEach((w) => {  /* French: the colon stays with its word */
    const now = out[out.length - 1], next = now ? now + ' ' + w : w;
    if (now && width(next) > most) out.push(w); else out[out.length - 1] = next;
  });
  return out;
}

/* rows    [name, label, what it has at first, "list" or "switch" if it is one]
   script  one scene each: how long it takes, and { at: goes up to that row, in: the row being
           filled in, is: what it has now } */
function settings(S, rows, script, still) {
  let y = 4;
  const place = {};
  rows.forEach(([k, label, , kind]) => {
    const lines = wrap(label, (kind === 'switch' ? 120 : 160) / LABEL);
    place[k] = { y, lines, h: lines.length * LINE + (kind === 'switch' ? 14 : 44) };
    y += place[k].h;
  });
  const has = Object.fromEntries(rows.map(([k, , value]) => [k, value])), scenes = [];
  let up = 0;
  script.forEach(([, s]) => {
    if (s.at) up = place[s.at].y - 4;
    if (s.in && s.is !== undefined) has[s.in] = s.is;
    scenes.push({ up, focus: s.in || '', has: { ...has } });
  });
  const when = (test) => scenes.map((s, i) => (test(s) ? i : -1)).filter((i) => i >= 0).join(',');
  const body = rows.map(([k, label, , kind]) => {
    const p = place[k], top = p.y + p.lines.length * LINE;
    const text = '<g class="label">' + p.lines.map((l, i) => say(14, (p.y + 11 + i * LINE).toFixed(1), LABEL, l, ' fill="#4a5058"')).join('') + '</g>';
    if (kind === 'switch') return `<g class="fit"><rect x="14" y="${p.y}" width="168" height="${p.h}" fill="none"/>${text}<rect x="146" y="${p.y + 2}" width="36" height="20" rx="10" fill="#b9bfc7"/><circle cx="156" cy="${p.y + 12}" r="8" fill="#fff"/></g>`;
    const all = [...new Set(scenes.map((s) => s.has[k]))];
    const values = all.map((v) => on(when((s) => s.has[k] === v), still, v ? say(21, top + 21, 15, v, ' font-weight="600" fill="#15171a"') : '')).join('');
    const carets = kind ? '' : all.map((v) => [v, when((s) => s.focus === k && s.has[k] === v)]).filter((x) => x[1]).map(([v, list]) => on(list, still, `<path class="caret" d="M${22.5 + v.length * 9} ${top + 8}v17" stroke="${BLUE}" stroke-width="2"/>`)).join('');
    const focus = when((s) => s.focus === k);
    return `<g class="fit"><rect x="14" y="${p.y}" width="168" height="${p.h}" fill="none"/>${text}<rect x="14" y="${top + 3}" width="168" height="27" rx="6" fill="#fff" stroke="#b9bfc7"/>${
      kind === 'list' ? `<path d="M164 ${top + 14}l5 5l5-5" fill="none" stroke="#4a5058" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` : ''}${
      focus ? on(focus, still, `<rect x="14" y="${top + 3}" width="168" height="27" rx="6" fill="none" stroke="${BLUE}" stroke-width="2.5"/>`) : ''}${values}${carets}</g>`;
  }).join('\n');
  const moves = scenes.map((s, i) => [i, 0, -s.up]).filter((m, i, list) => !i || m[2] !== list[i - 1][2]);
  const id = 'list' + rows[0][0];
  return phone(12, 6, 196, 258, `
${say(14, 37, 14, S.names.name, ' font-weight="600" fill="#15171a"')}
<clipPath id="${id}"><path d="M6 47H190V237q0 15-15 15H21q-15 0-15-15Z"/></clipPath><path d="M6 46.5H190" stroke="#d9dde2"/>
<g clip-path="url(#${id})"><g transform="translate(0 47)">${moved(moves, still, body)}</g></g>`);
}
const type = (k, value) => [[250, { in: k, is: '' }], ...[...value].map((_, i) => [i === value.length - 1 ? 650 : 160, { in: k, is: value.slice(0, i + 1) }])];
const times = (script) => script.map((s) => s[0]);

/* The road beside the phone fills up with what is typed. */
const Y = (km) => 238 - 19.2 * km;
function road(still, marks) {
  const pin = ([km, time, list]) => on(list, still, (km === 10
    ? `<path d="M222 ${Y(km)}V${Y(km) - 22}h17l-5 6l5 6h-17" fill="${BLUE}" stroke="#eee" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`
    : `<circle cx="222" cy="${Y(km)}" r="7.5" fill="${BLUE}" stroke="#eee" stroke-width="2.5"/>`) +
    say(244, Y(km) - 1, 20, km + ' km', ' font-weight="600" fill="#eee"') + (time ? on(time[1], still, say(244, Y(km) + 20, 20, time[0], ' font-weight="600" fill="#9cc2ff"')) : ''), 'pin');
  return `<path d="M222 ${Y(0)}V${Y(10)}" stroke="#4a525b" stroke-width="7" stroke-linecap="round"/><circle cx="222" cy="${Y(0)}" r="6" fill="#8b939c"/>${marks.map(pin).join('')}`;
}

/* 2. The finish. */
function goal(S) {
  const A = S.names;
  const rows = [['distance', A.distance, '42195'], ['usePace', A.usePace, '', 'switch'], ['hours', A.hours, '4'], ['minutes', A.minutes, '20'], ['seconds', A.seconds, '12'], ['paceMinutes', A.paceMinutes, '6']];
  const script = [[1200, {}], ...type('distance', '10000'), [900, { at: 'hours' }], ...type('hours', '0'), ...type('minutes', '50'), ...type('seconds', '0'), [3200, {}]];
  const still = script.length - 1, done = script.findIndex((s) => s[1].at);
  return { still, times: times(script), body: settings(S, rows, script, still) + road(still, [[10, ['50:00', String(still)], done + '-' + still]]) };
}

/* 3. How many splits, and each one. */
function splits(S) {
  const A = S.names;
  const one = (n, d, h, m, s, more) => [['d' + n, A['distance' + n], d], ['p' + n, A['usePace' + n], '', 'switch'], ['h' + n, A['hours' + n], h], ['m' + n, A['minutes' + n], m], ['s' + n, A['seconds' + n], s], ...more];
  const rows = [['count', A.count, '4', 'list'],
    ...one(1, '5000', '0', '30', '50', [['pm1', A.paceMinutes1, '6'], ['ps1', A.paceSeconds1, '10']]),
    ...one(2, '10000', '1', '1', '40', [['pm2', A.paceMinutes2, '6']])];
  const script = [[1200, {}], [700, { in: 'count' }], [1000, { in: 'count', is: '2' }],
    [700, { at: 'd1' }], ...type('d1', '3000'), [700, { at: 'h1' }], ...type('m1', '15'), ...type('s1', '0'), [900, {}],
    [700, { at: 'd2' }], ...type('d2', '6000'), [700, { at: 'h2' }], ...type('h2', '0'), ...type('m2', '30'), ...type('s2', '0'), [3200, {}]];
  const still = script.length - 1, of = (at) => script.findIndex((s) => s[1].at === at);
  return {
    still, times: times(script),
    body: settings(S, rows, script, still) + road(still, [[10, ['50:00', '0-' + still], '0-' + still],
      [3, ['15:00', (of('d2') - 1) + '-' + still], of('h1') + '-' + still], [6, ['30:00', String(still)], of('h2') + '-' + still]])
  };
}

/* 5. From another data screen to this one, and from the first split to the next. */
function go(S) {
  const still = 4;
  const own = on('0-2', still, field(S, 0.62)) + on('3', still, field(S, 2.6)) + on('4', still, field(S, 3.02) + `<path class="ring on" d="${box(-65, -79.5, 130, 40, 11)}"/>`);
  const screens = moved([[0, 0, 0], [2, 0, -216]], still, other + `<g transform="translate(0 216)">${own}</g>`);
  return {
    still, times: [1500, 800, 2200, 1500, 3600],
    body: small(160, 135, S.app.size, watch(screens, { strap: S.app.strap, over: press('down', '1', still) }))
  };
}

module.exports = {
  sums: Split, field, km: Split.STILL, cells: CELLS, lines: LINES, icon: '/img/split-pacer-pro.png', size: 0.88, strap: 24,
  steps: { install: STEPS.install, goal, splits, add: STEPS.add, go }
};
