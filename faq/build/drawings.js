/* The drawings of the FAQ, made with code: no picture files, no artwork of others.
   The only words in them are the ones of the app and of the watch, from names.js: what is
   not known for sure is a picture, never a translation of ours.

   A drawing that moves is a row of scenes. These attributes say what each scene shows,
   and faq.js does nothing but change the scene:
     data-on="2-5,7"          only there in these scenes
     data-move="0:0 0;3:0 -30" pushed to that place from that scene on
     data-lit="3"             lit in these scenes (the chips of the path)
   In a group with the class "fit", the texts have to fit in its first rectangle: check.html
   measures it, because a word that fits in English may not fit in another language.
   build.js writes the page in the scene that explains the most, so the page is
   complete without JavaScript and for who asked their device for less movement. */
'use strict';
const Pacer = require('../assets/pacer.js');
const { width, breaks, part } = require('./letters.js');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const FACE = "font-family=\"'Roboto Condensed', 'Arial Narrow', sans-serif\" font-weight=\"700\"";
const SANS = "font-family=\"'IBM Plex Sans', system-ui, sans-serif\"";
const BLUE = '#3b82f6';
const { DIM, BRIGHT } = Pacer;

/* ---------- scenes ---------- */

const inside = (list, n) => String(list).split(',').some((part) => {
  const [a, b] = part.split('-').map(Number);
  return n >= a && n <= (b === undefined ? a : b);
});
function on(list, still, body, cls = '') {
  const all = [cls, inside(list, still) ? '' : 'off'].filter(Boolean).join(' ');
  return `<g data-on="${list}"${all ? ` class="${all}"` : ''}>${body}</g>`;
}
const place = (moves, n) => moves.filter((m) => m[0] <= n).pop();
function moved(moves, still, body) {
  const [, x, y] = place(moves, still);
  return `<g data-move="${moves.map(([s, a, b]) => `${s}:${a} ${b}`).join(';')}" class="slide" style="transform:translate(${x}px,${y}px)">${body}</g>`;
}

/* ---------- the watch ---------- */

/* Half the width of the screen. The lines of the field are at a quarter, a half and
   three quarters of the height, and X is where they meet the edge. */
const R = 108;
const X = 93.53;
const CELLS = {
  dist: `M-${X}-54A${R} ${R} 0 0 1 ${X}-54Z`,
  own: `M0-54H-${X}A${R} ${R} 0 0 0-${R} 0H0Z`,
  left: `M0-54H${X}A${R} ${R} 0 0 1 ${R} 0H0Z`,
  need: `M0 0H-${R}A${R} ${R} 0 0 0-${X} 54H0Z`,
  gap: `M0 0H${R}A${R} ${R} 0 0 1 ${X} 54H0Z`,
  time: `M-${X} 54A${R} ${R} 0 0 0 ${X} 54Z`
};
const ARC = 104.4;
const at = (deg, r) => { const a = deg * Math.PI / 180; return [(r * Math.cos(a)).toFixed(2), (-r * Math.sin(a)).toFixed(2)]; };
const arcPath = (from, to, r) => `M${at(from, r).join(' ')}A${r} ${r} 0 ${from - to > 180 ? 1 : 0} 1 ${at(to, r).join(' ')}`;

const word = (x, y, size, text, extra = '') => `<text x="${x}" y="${(y + size * 0.355).toFixed(1)}" font-size="${size}" text-anchor="middle"${extra}>${esc(text)}</text>`;

const cell = (k, body) => `<g data-cell="${k}">${body}</g>`;
const ringsOf = (cells) => Object.keys(cells).map((k) => `<path class="ring" data-cell="${k}" d="${cells[k]}"/>`).join('');
/* The arc of the heart rate, the same in the Pacer and in Split Pacer Pro. */
function arcOf(h) {
  const [bx, by] = at(h.angle, R - 13.5);
  return `<g data-cell="hr"><path d="${arcPath(240, -60, ARC)}" fill="none" stroke="#000" stroke-width="6.2"/>${
    DIM.map((c, i) => `<path data-zone="${i}" d="${arcPath(239 - 60 * i, 181 - 60 * i, ARC)}" fill="none" stroke="${i === h.zone ? BRIGHT[i] : c}" stroke-width="4.3"/>`).join('')
  }<g data-k="bubble" transform="translate(${bx} ${by})"><circle r="13" fill="${BRIGHT[h.zone]}"/>${word(0, 0, 13.5, h.bpm, ' fill="#000" data-k="bpm"')}</g></g>`;
}

/* What the Pacer shows, in the middle of 0,0. */
function field(S, km, opts = {}) {
  const v = Pacer.screen(km);
  const rings = opts.rings ? ringsOf(CELLS) : '', heart = opts.heart ? arcOf(Pacer.heart(km)) : '';
  return `<g ${FACE} fill="#fff">
<path d="${CELLS.gap}" fill="${v.ahead ? '#00FF00' : '#FF0000'}" data-k="box" data-cell="gap"/>
<path d="M-${X}-54H${X}M-${R} 0H${R}M-${X} 54H${X}M0-54V54" stroke="#fff" stroke-width=".9" fill="none"/>
${cell('dist', word(0, -80, 25, v.dist, ' data-k="dist"'))}
${cell('own', word(-52, -39, 21.5, S.names.avg, ' data-k="who"') + word(-52, -15, 21.5, v.avg, ' data-k="own"'))}
${cell('left', word(48, -39, 21.5, v.left, ' data-k="left"') + word(48, -15, 21.5, v.eta, ' data-k="eta"'))}
${cell('need', word(-52, 27, 25, v.need, ' data-k="need"'))}
${cell('gap', word(48, 27, 25, v.gap, ' fill="#000" data-k="gap"'))}
${cell('time', word(0, 67, 21.5, S.names.time) + word(0, 91, 21.5, v.time, ' data-k="time"'))}
${heart}${rings}</g>`;
}

/* The whole watch: strap, body, buttons and screen. Two on the right, three on the left. */
const BUTTONS = { light: 213, menu: 180, down: 147, start: -33, back: 33 };
let count = 0;
const newPage = () => { count = 0; };
/* A name for what a drawing refers to, never the same twice on a page. */
const fresh = () => 'w' + (++count);
function watch(screen, opts = {}) {
  const id = fresh(), strap = opts.strap || 46, end = 126 + strap;
  const band = (s) => `<path d="M-60 ${s * 92}L-53 ${s * (end - 12)}Q-52 ${s * end}-40 ${s * end}H40Q52 ${s * end} 53 ${s * (end - 12)}L60 ${s * 92}Z" fill="url(#${id}s)"/>
<path d="M-46 ${s * 120}L-42 ${s * (end - 9)}M46 ${s * 120}L42 ${s * (end - 9)}" stroke="#7fb0ff" stroke-opacity=".35" stroke-width="1.2" stroke-dasharray="4 4" fill="none"/>`;
  const holes = (strap < 40 ? [0.5] : [0.35, 0.68]).map((f) => `<rect x="-6" y="${(130 + (strap - 8) * f).toFixed(1)}" width="12" height="5" rx="2.5" fill="#0d1a2e"/>`).join('');
  const button = (k) => `<rect x="121" y="-14" width="16" height="28" rx="5" transform="rotate(${BUTTONS[k]})" fill="#6a717a" stroke="#15171a" stroke-width="1.5"/>`;
  const lug = (s) => `<path d="M-80 ${s * 92}L-68 ${s * 129}Q-67 ${s * 133}-62 ${s * 133}H-56L-52 ${s * 112}H52L56 ${s * 133}H62Q67 ${s * 133} 68 ${s * 129}L80 ${s * 92}Z" fill="#33383e" stroke="#15171a" stroke-width="1.5"/>`;
  const ticks = Array.from({ length: 12 }, (_, i) => `<path d="M0-114.5V-120" transform="rotate(${i * 30})" stroke="#c9ced4" stroke-width="${i % 3 ? 1.4 : 3}" stroke-opacity=".8"/>`).join('');
  return `<defs>
<linearGradient id="${id}s" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#1d4380"/><stop offset=".5" stop-color="#2f66bd"/><stop offset="1" stop-color="#1d4380"/></linearGradient>
<linearGradient id="${id}c" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#6b737c"/><stop offset=".45" stop-color="#3a3f45"/><stop offset="1" stop-color="#24272b"/></linearGradient>
<clipPath id="${id}p"><circle r="${R}"/></clipPath>
</defs>
${band(-1)}${band(1)}${holes}${lug(-1)}${lug(1)}${Object.keys(BUTTONS).map(button).join('')}
<circle r="129" fill="url(#${id}c)" stroke="#0d0e10" stroke-width="1.5"/>
<circle r="121" fill="#17191c" stroke="#828a93" stroke-width="1"/>${ticks}
<circle r="112.5" fill="#000"/>
<g clip-path="url(#${id}p)">${screen}</g>${opts.over || ''}`;
}
/* A finger on a button: a ring that grows. */
function press(k, list, still) {
  const [x, y] = at(-BUTTONS[k], 133);
  return on(list, still, `<circle class="tap" cx="${x}" cy="${y}" r="15" fill="${BLUE}" fill-opacity=".35" stroke="${BLUE}" stroke-width="3"/>`);
}

const svg = (box, label, body, cls = '') => `<svg viewBox="${box}"${cls ? ` class="${cls}"` : ''} role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

/* What changes from one app to the other: the screen, the moment of the example that the
   still drawings show, the shape of each number on the screen and the lines between them,
   whether it has the arc of the heart rate, the icon, and how large the watch is in the steps. */
const PACER = {
  sums: Pacer, field, km: Pacer.STILL, cells: CELLS, lines: `M-${X}-54H${X}M-${R} 0H${R}M-${X} 54H${X}M0-54V54`,
  arc: true, icon: '/img/pacer.jpeg', size: 0.74, strap: 50
};

function raceWatch(S) {
  return svg('-150 -174 300 348', S.race.alt, watch(S.app.field(S, S.app.km, { heart: true, rings: true })), 'watch');
}
function partsWatch(S) {
  return svg('-150 -152 300 304', S.parts.alt, watch(S.app.field(S, S.app.km, { heart: true, rings: true }), { strap: 24 }), 'watch');
}

/* The small map beside each explanation: where on the screen that number is, or those. */
function map(S, k) {
  const arc = `<path class="here-arc" d="${arcPath(240, -60, 100)}"/>`;
  return `<svg class="map" viewBox="-116 -116 232 232" aria-hidden="true">${k === 'hr' ? '' : k.split(' ').map((c) => `<path class="here" d="${S.app.cells[c]}"/>`).join('')}<circle r="${R}"/><path d="${S.app.lines}"/>${k === 'hr' ? arc : ''}</svg>`;
}

/* ---------- the runner: the stick man of the app's own icon ---------- */

const runner = `<svg class="runner" viewBox="0 0 48 56" aria-hidden="true">
<g class="run">
<g class="arm b"><path d="M25 19L18 26L24 31"/></g>
<g class="leg b"><path d="M22 34L20 43"/><g class="shin"><path d="M20 43L12 47"/></g></g>
<path d="M26 17L22 34"/>
<g class="leg a"><path d="M22 34L29 41"/><g class="shin"><path d="M29 41L27 51"/></g></g>
<g class="arm a"><path d="M25 19L30 27L37 23"/></g>
<circle cx="28" cy="10" r="6"/>
</g>
<g class="won">
<path d="M24 18V35M24 21Q13 22 11 9M24 21Q35 22 37 9M24 35L17 52M24 35L31 52"/>
<circle cx="24" cy="11" r="6"/>
</g>
</svg>`;
/* The same man standing still, to put in another drawing. */
const man = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k}) translate(-24 -28)" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"><path d="M25 19L18 26L24 31M22 34L20 43L12 47M26 17L22 34L29 41L27 51M25 19L30 27L37 23"/><circle cx="28" cy="10" r="5" fill="#fff" stroke="none"/></g>`;
const gear = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" fill="none" stroke="#fff"><circle r="9" stroke-width="5"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0-12V-17" stroke-width="6" transform="rotate(${i * 45})"/>`).join('')}</g>`;
const arch = `<svg class="arch" viewBox="0 0 56 72" aria-hidden="true"><path class="flag" d="M5 6H51V18H5Z"/><path d="M5 4V70M51 4V70M5 6H51M5 18H51"/><path class="stripes" d="M13 6l-4 12M23 6l-4 12M33 6l-4 12M43 6l-4 12"/></svg>`;

/* ---------- the steps, all on 320 x 270 ---------- */

const BOX = '0 0 320 270';
const small = (x, y, k, body) => `<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`;
const say = (x, y, size, text, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" ${SANS}${extra}>${esc(text)}</text>`;
const tick = (x, y, k, color) => `<path d="M${x - 9 * k} ${y}l${6.5 * k} ${6.5 * k}L${x + 10 * k} ${y - 7 * k}" fill="none" stroke="${color}" stroke-width="${3.6 * k}" stroke-linecap="round" stroke-linejoin="round"/>`;
const phone = (x, y, w, h, body, page = '#f4f5f7') => `<g class="fit" transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="20" fill="#2b2f34" stroke="#6b737c" stroke-width="1.5"/><rect x="6" y="6" width="${w - 12}" height="${h - 12}" rx="15" fill="${page}"/><rect x="${w / 2 - 16}" y="11" width="32" height="6" rx="3" fill="#2b2f34"/>${body}</g>`;

/* A text in so much room: in one line, or in the two or three closest in size, and smaller
   only when it has to be. `least` is the size at which it takes one more line. */
const cutsOf = (text) => breaks(text).map((i) => [part(text, 0, i), part(text, i)]);
function fitted(text, room, size, least, most = 2, font) {
  const widest = (list) => Math.max(...list.map((t) => width(t, font)));
  const best = (list) => list.sort((a, b) => widest(a) - widest(b))[0];
  const ways = [[text], best(cutsOf(text)), most > 2 && best(cutsOf(text).flatMap(([a, b]) => cutsOf(b).map((c) => [a, ...c])))].filter(Boolean);
  const all = ways.map((list) => ({ list, size: Math.floor(Math.min(size, room / widest(list)) * 10) / 10 }));
  return all.find((x) => x.size >= least) || all.sort((a, b) => b.size - a.size)[0];
}

/* 1. The app goes from the phone to the watch. */
function install(S) {
  const still = 3;
  const icon = (x, y, w) => `<image href="${S.app.icon}" x="${x}" y="${y}" width="${w}" height="${w}"/>`;
  const button = (fill, body) => `<g class="fit"><rect x="16" y="150" width="108" height="34" rx="17" fill="${fill}"/>${body}</g>`;
  const arrow = '<path d="M70 157V173M62.5 166.5L70 174L77.5 166.5M61 178.5H79" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
  /* A long name takes two lines, or three. */
  const name = fitted(S.names.name, 124, 14, 12.5, 3), rows = name.list.length;
  const title = `<g class="label">${name.list.map((text, i) => say(70, 122 + (i - (rows - 1) / 2) * 15.5, name.size, text, ' text-anchor="middle" font-weight="600" fill="#15171a"')).join('')}</g>`;
  const left = phone(10, 14, 140, 242, `
${icon(38, 34, 64)}
${title}
${rows > 2 ? '' : `<path d="M34 ${rows > 1 ? 140 : 136}H106" stroke="#c9ced4" stroke-width="5" stroke-linecap="round"/>`}
${on('0-1', still, button(BLUE, arrow))}
${on('2', still, button('#c9d9f5', '<rect class="fillup" x="16" y="150" width="108" height="34" rx="17" fill="#3b82f6"/>'))}
${on('3', still, button('#dff3e4', tick(70, 167, 1, '#17692f')))}
<path d="M24 204H116M24 218H88" stroke="#d9dde2" stroke-width="5" stroke-linecap="round"/>
${on('1', still, '<circle class="tap" cx="98" cy="172" r="15" fill="#15171a" fill-opacity=".2" stroke="#15171a" stroke-width="2"/>')}`);
  const right = small(238, 134, 0.56, watch(`
${on('0-1', still, `<g ${FACE} fill="#fff">${word(0, 0, 56, '10:09')}</g>`)}
${on('2', still, `<circle r="56" fill="none" stroke="#2a2f36" stroke-width="11"/><g class="spin"><path d="${arcPath(90, 0, 56)}" fill="none" stroke="${BLUE}" stroke-width="11" stroke-linecap="round"/></g>`)}
${on('3', still, `<circle r="60" fill="#35B844"/>${tick(0, 1, 3.4, '#fff')}`)}`));
  const dots = [0, 1, 2].map((i) => `<circle class="fly" style="animation-delay:${i * 0.22}s" cx="156" cy="134" r="4.5" fill="${BLUE}"/>`).join('');
  return { still, times: [1300, 450, 1700, 2600], body: left + right + on('2', still, dots) };
}

/* 2. The goal, typed in the settings of the app on the phone. */
function goal(S) {
  const still = 14;
  const A = S.names;
  const value = (y, steps) => steps.map(([list, text]) => on(list, still, say(20, y, 15, text, ' font-weight="600" fill="#15171a"'))).join('');
  const caret = (list, y, chars) => on(list, still, `<path class="caret" d="M${21.5 + chars * 9} ${y - 13}v17" stroke="${BLUE}" stroke-width="2"/>`);
  const row = (y, label, focus, body) => `${say(14, y, Math.min(12, Math.floor(1580 / width(label)) / 10), label, ' fill="#4a5058"')}
<rect x="14" y="${y + 6}" width="158" height="26" rx="6" fill="#fff" stroke="#b9bfc7"/>${on(focus, still, `<rect x="14" y="${y + 6}" width="158" height="26" rx="6" fill="none" stroke="${BLUE}" stroke-width="2.5"/>`)}${body}`;
  const y = [58, 104, 150, 196];
  const typed = ['1', '10', '100', '1000', '10000'];
  const left = phone(12, 6, 186, 258, `
${say(14, 37, 14, A.name, ' font-weight="600" fill="#15171a"')}
${row(y[0], A.distance, '1-7', value(y[0] + 24, [['0', '42195'], ...typed.map((n, i) => [i === 4 ? '6-14' : String(i + 2), n])]) + caret('1', y[0] + 24, 0) + typed.map((n, i) => caret(i === 4 ? '6-7' : String(i + 2), y[0] + 24, n.length)).join(''))}
${row(y[1], A.hours, '8-9', value(y[1] + 24, [['0-7', '4'], ['9-14', '0']]) + caret('8', y[1] + 24, 0) + caret('9', y[1] + 24, 1))}
${row(y[2], A.minutes, '10-12', value(y[2] + 24, [['0-9', '0'], ['11', '5'], ['12-14', '50']]) + caret('10', y[2] + 24, 0) + caret('11', y[2] + 24, 1) + caret('12', y[2] + 24, 2))}
${row(y[3], A.seconds, '13', value(y[3] + 24, [['0-14', '0']]) + caret('13', y[3] + 24, 1))}`);
  const brace = (a, b) => `<path d="M206 ${a}h5q5 0 5 5v${b - a - 10}q0 5-5 5h-5" fill="none" stroke="${BLUE}" stroke-width="2.5" stroke-linecap="round"/>`;
  const mark = (yy, text) => say(225, yy, 26, text, ' font-weight="600" fill="#eee"');
  return {
    still,
    times: [1200, 350, 170, 170, 170, 170, 200, 1300, 350, 500, 350, 230, 600, 500, 3200],
    body: left +
      on('7-14', still, brace(72, 96) + mark(93, '10 km')) +
      on('14', still, brace(118, 234) + mark(185, '50:00'))
  };
}

/* 3. The menus of the watch, down to Pacer. A long name gets smaller, and then two lines. */
function lines(text) {
  const cuts = cutsOf(text);
  const size = (list) => Math.min(26, 190 / Math.max(...list.map((t) => width(t, 'face'))));
  if (size([text]) >= 20 || !cuts.length) return word(0, 0, size([text]).toFixed(1), text);
  const two = cuts.sort((a, b) => size(b) - size(a))[0], s = Math.min(22, size(two));
  return word(0, -12, s.toFixed(1), two[0]) + word(0, 12, s.toFixed(1), two[1]);
}
function add(S) {
  const still = 8;
  const [activities, screens, add] = S.names.menus;
  const item = (n, body) => on(String(n), still, `<rect x="-104" y="-27" width="208" height="54" rx="8" fill="${BLUE}"/>
<path d="M-46-62H46M-32-88H32M-46 62H46M-32 88H32" stroke="#5a626b" stroke-width="9" stroke-linecap="round"/>
<g ${FACE} fill="#fff">${body}</g>`, 'menu fit');
  const screen = `
${on('0', still, `<g ${FACE} fill="#fff">${word(0, 0, 56, '10:09')}</g>`)}
${item(1, lines(activities))}
${item(2, man(0, 0, 0.8))}
${item(3, man(-20, 0, 0.8) + gear(20, 0, 1.05))}
${item(4, lines(screens))}
${item(5, lines(add))}
${on('6', still, `<circle r="50" fill="none" stroke="#fff" stroke-width="4"/><circle r="38" fill="${BLUE}"/><g ${FACE} fill="#fff">${word(0, 0, 40, '1')}</g>`)}
${item(7, lines('Connect IQ'))}
${item(8, lines(S.names.name))}
${on('9', still, S.app.field(S, S.app.km))}`;
  return {
    still, times: [1600, 1300, 1100, 1100, 1100, 1100, 1500, 1300, 1500, 3200],
    body: small(160, 135, S.app.size, watch(screen, { strap: S.app.strap, over: press('menu', '0', still) + press('start', '1-8', still) }))
  };
}

/* 4. From another data screen to the one of the app. */
const other = `<g ${FACE} fill="#fff"><path d="M-${X}-36H${X}M-${X} 36H${X}" stroke="#fff" stroke-width=".9"/>
<path d="M-40-81c-6-9-20-2-13 8l13 13l13-13c7-10-7-17-13-8Z" fill="#E53935"/>${word(16, -70, 38, '152')}${word(0, 0, 50, '3:07')}${word(0, 68, 32, '0.60 km')}</g>`;
function go(S) {
  const still = 2;
  const screens = moved([[0, 0, 0], [2, 0, -216]], still, other + `<g transform="translate(0 216)">${S.app.field(S, 0.62)}</g>`);
  return {
    still, times: [1500, 800, 3000],
    body: small(160, 135, S.app.size, watch(screens, { strap: S.app.strap, over: press('down', '1', still) }))
  };
}

const STEPS = { install, goal, add, go };
PACER.steps = STEPS;
function step(k, S) {
  const d = S.app.steps[k](S);
  return { still: d.still, times: d.times, svg: svg(BOX, S.steps[k].alt, d.body) };
}

module.exports = {
  PACER, raceWatch, partsWatch, map, runner, arch, step, inside, esc, newPage, time: Pacer.time,
  /* for the drawings of the other apps */
  parts: { R, BLUE, FACE, field, on, moved, width, word, cell, ringsOf, arcOf, watch, press, small, say, phone, other, STEPS, svg, tick, fitted, lines, arcPath, fresh }
};
