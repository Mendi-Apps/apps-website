/* The drawings of Route Silhouette, the free watch face and the Premium one: one question for
   both. What the watch writes in every language ("Pace", "Time", "Wait for pair code...") is
   written in English inside the app, and the page mmendelson.com/pair is in English too, so
   the drawings show them like that. The routes are made up; the backgrounds are simpler than
   the real ones. */
'use strict';
const Route = require('../assets/route.js');
const D = require('./drawings.js');
const { R, BLUE, FACE, on, word, cell, watch, small, say, phone, svg, tick, width, fresh, STEPS } = D.parts;

const CODE = 'K7P2', GREY = '#aaaaaa', AMBER = '#F6A54A', RED = '#FF0000';
/* The two routes, each in a box of 72 by 62. */
const PATH = 'M8 52C2 40 6 26 18 22C28 18 26 8 36 5C48 1 60 8 64 18C67 27 58 30 56 37C54 46 62 50 56 56C48 62 38 52 28 55C20 58 12 60 8 52Z';
const BEFORE = 'M12 8C24 4 30 12 42 9C54 6 62 14 58 24C54 33 40 28 36 38C33 46 44 50 40 57C30 62 18 56 20 44C22 32 6 20 12 8Z';
const route = (path, x, y, k, color, thick = 3.2) => `<path d="${path}" transform="translate(${x} ${y}) scale(${k})" fill="none" stroke="${color}" stroke-width="${(thick / k).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round"/>`;
const at = (x, y, size, text, side, more = '') => `<text x="${x}" y="${(y + size * 0.355).toFixed(1)}" font-size="${size}" text-anchor="${side}"${more}>${D.esc(text)}</text>`;

/* ---------- the free face ---------- */

const DATE = 'Sat - 26 Dec 2026', HOUR = '10:13.15';
const LINE = '<path d="M0 38V82" stroke="#fff" stroke-width="1.2"/>';
function free(v, live, color = RED) {
  const k = (name) => (live ? ` data-k="${name}"` : '');
  const both = live
    ? `<g data-k="old"${v.off.old ? ' class="off"' : ''}>${route(BEFORE, -84, -48, 1.12, color)}</g><g data-k="new"${v.off.new ? ' class="off"' : ''}>${route(PATH, -84, -48, 1.12, color)}</g>`
    : v.text.dist ? route(PATH, -84, -48, 1.12, color) : '';
  return `<g ${FACE} fill="#fff"><g data-cell="clock">${word(0, -88, 17, v.text.clock, k('clock'))}</g><g data-cell="date">${word(0, -66, 15.5, DATE)}</g>
<g data-cell="route">${both}</g><g data-cell="dist">${word(43, -14, 24, v.text.dist, k('dist'))}</g>
<g data-cell="pace">${word(-43, 47, 14, 'Pace')}${word(-43, 67, 18, v.text.pace, k('pace'))}</g>
<g data-cell="time">${word(43, 47, 14, 'Time')}${word(43, 67, 18, v.text.time, k('time'))}</g>${LINE}</g>`;
}
const done = { off: {}, text: { clock: HOUR, ...Route.NEW } };
const empty = { off: {}, text: { clock: HOUR, dist: '', pace: 'No data', time: 'No data' } };

/* ---------- the Premium face, in its three layouts ---------- */

/* Its first background: dark metal, with two wheels. */
const wheel = (x, y, r) => `<g transform="translate(${x} ${y})" fill="none" stroke="#8a5a1c" stroke-opacity=".5"><circle r="${r}" stroke-width="7" stroke-dasharray="4 4"/><circle r="${r - 7}" stroke-width="1.4"/><path d="M0 0V-${r - 8}M0 0L${(r * 0.76).toFixed(1)} ${(r * 0.44).toFixed(1)}M0 0L-${(r * 0.76).toFixed(1)} ${(r * 0.44).toFixed(1)}" stroke-width="1.4"/></g>`;
const copper = () => {
  const id = fresh();
  return `<radialGradient id="${id}" cx=".3" cy=".3" r=".8"><stop offset="0" stop-color="#3a3f44"/><stop offset="1" stop-color="#0c0d0e"/></radialGradient><circle r="${R}" fill="url(#${id})"/>${wheel(76, -70, 62)}${wheel(-84, 80, 46)}`;
};
const BACK = {
  copper,
  ocean: () => `<circle r="${R}" fill="#0c0e17"/><circle cx="44" cy="-56" r="17" fill="#4a4c57"/><path d="M-108-8H108V108H-108Z" fill="#191b27"/><path d="M-96 14H-20M10 26H92M-70 46H6M-20 66H70M-52 84H20" stroke="#4d5164" stroke-width="3.5" stroke-linecap="round"/>`,
  alpine: () => `<circle r="${R}" fill="#2f6485"/><circle cx="40" cy="-50" r="20" fill="#e9dcae"/><path d="M-108 22L-66-14L-34 14L4-22L48 16L78-8L108 20V108H-108Z" fill="#46617c"/><path d="M-108 52L-62 14L-22 44L26 10L66 42L108 22V108H-108Z" fill="#4a3f2a"/><path d="M-108 76H108V108H-108Z" fill="#8a6a3c"/>`,
  obsidian: () => `<circle r="${R}" fill="#0f0e0c"/>${[-70, -34, 2, 38, 74].map((y) => `<path d="M-108 ${y}C-60 ${y + 12} -30 ${y - 14} 20 ${y - 6}S80 ${y + 8} 108 ${y - 4}" fill="none" stroke="#8a5a1c" stroke-width="2.4" stroke-opacity=".8"/>`).join('')}`
};
const bat = (x, y) => `<rect x="${x - 7}" y="${y - 4}" width="12" height="8" rx="1.5" fill="none" stroke="#fff" stroke-width="1.4"/><path d="M${x - 4.6} ${y}h4M${x + 6.6} ${y - 1.5}v3" stroke="#fff" stroke-width="3"/>`;
const LAYOUT = {
  vertical: (S) => `<g data-cell="date">${word(0, -89, 14, `${S.premium['see:day']} 26`, ` fill="${AMBER}"`)}</g><g data-cell="clock">${word(0, -63, 34, '10:13')}</g>
<g data-cell="fields" fill="${AMBER}">${at(-86, -31, 19, '8.20', 'start')}${at(-86, -5, 19, '5:30', 'start')}${at(-86, 21, 19, '45.06', 'start')}${at(-20, -30, 13, 'km', 'end', ` fill="${GREY}"`)}${at(-20, -4, 13, '/km', 'end', ` fill="${GREY}"`)}</g>
<path d="M-13-40V32M-84 40H84" stroke="${AMBER}" stroke-width="1.3"/><g data-cell="route">${route(PATH, 7, -40, 1.02, AMBER)}</g>
<g data-cell="bottom">${[[-50, S.premium['see:bpm']], [0, S.premium['see:bat']], [50, S.premium['see:body']]].map(([x, t]) => word(x, 55, 13.5, t, ` fill="${GREY}"`)).join('')}${word(-50, 74, 15.5, '64')}${bat(-14, 74)}${word(8, 74, 15.5, '81%')}${word(50, 74, 15.5, '72')}</g>`,
  sport: (S) => `<g>${word(0, -88, 14, `${S.premium['see:day']} 26`, ` fill="${AMBER}"`)}${word(0, -58, 38, '10:13')}
${word(-68, -14, 21, '8.20', ` fill="${AMBER}"`)}${word(-68, 6, 14, 'km', ` fill="${GREY}"`)}${word(68, -14, 21, '5:30', ` fill="${AMBER}"`)}${word(68, 6, 14, '/km', ` fill="${GREY}"`)}${route(PATH, -34, -34, 0.94, AMBER)}
${[[-50, S.premium['see:bpm']], [0, S.premium['see:bat']], [50, S.premium['see:body']]].map(([x, t]) => word(x, 48, 14, t, ` fill="${GREY}"`)).join('')}${word(-50, 69, 17, '64')}${word(0, 69, 17, '81%')}${word(50, 69, 17, '72')}</g>`,
  classic: () => `<g>${word(0, -86, 14, DATE, ' fill="#c0c0c0"')}${word(0, -58, 32, '10:13')}${route(PATH, -76, -36, 1.05, AMBER)}${word(46, -8, 28, '8.20')}${word(46, 16, 14, 'km', ` fill="#c0c0c0"`)}
<path d="M0 42V84" stroke="#c0c0c0" stroke-width="1.3"/>${word(-44, 50, 14, '/km', ` fill="#c0c0c0"`)}${word(-44, 71, 18, '5:30')}<path d="M44 54c-3-5-10-2.300-8 3c1.200 3 5 5.500 8 8c3-2.500 6.800-5 8-8c2-5.300-5-8-8-3Z" fill="#fff" transform="translate(0 -8)"/>${word(44, 71, 18, '64')}</g>`
};
const premium = (S, layout = 'vertical', back = 'copper') => `${BACK[back]()}<g ${FACE} fill="#fff">${LAYOUT[layout](S)}</g>`;

/* ---------- what the watch says before the route ---------- */

const talk = (rows) => `<g ${FACE} fill="#fff">${rows.map(([y, size, text]) => word(0, y, size, text)).join('')}</g>`;
const WAIT = talk([[-10, 17, 'Wait for pair code...'], [13, 17, '(up to 5 minutes)']]);
/* The lines of the app are cut where its text cuts them. */
const visit = (S) => { const list = S.premium['see:visit'].split('\\n'), n = list.length; return talk([...list.map((t, i) => [-38 + (i - (n - 1) / 2) * 19, Math.min(16.5, 190 / width(t)).toFixed(1), t]), [44, 40, CODE]]); };
const syncing = (S) => talk([[0, Math.min(20, 190 / width(S.premium['see:syncing'])).toFixed(1), S.premium['see:syncing']]]);

/* ---------- the example ---------- */

const recording = `<path d="M-93.53-36H93.53M-93.53 36H93.53" stroke="#fff" stroke-width=".9"/><g ${FACE} fill="#fff"><path d="M-40-81c-6-9-20-2-13 8l13 13l13-13c7-10-7-17-13-8Z" fill="#E53935"/>${word(16, -70, 38, '152')}`;
function race(S) {
  const v = Route.view(Route.STILL), group = (name, body) => `<g data-k="${name}"${v.off[name] ? ' class="off"' : ''}>${body}</g>`;
  return svg('-150 -174 300 348', S.race.alt, watch(
    group('recording', `${recording}${word(0, 0, 48, v.text.going, ' data-k="going"')}${word(0, 68, 32, v.text.far, ' data-k="far"')}</g>`) +
    group('saved', `<circle r="60" fill="#35B844"/>${tick(0, 1, 3.4, '#fff')}`) +
    group('face', free(v, true))
  ), 'watch');
}
/* Beside it, the map: the route is drawn as the activity goes. */
const way = `<svg class="way" viewBox="0 0 320 132" aria-hidden="true"><path class="streets" d="M-6 34L330 12M-6 88L330 116M52-6L74 140M250-6L232 140M112-6C118 40 96 90 104 140M190-6L198 140M-6 62C60 54 260 78 330 60"/><path class="water" d="M330 86C300 80 286 104 262 108C242 112 236 124 240 140H330Z"/><g transform="translate(88 5) scale(1.96)"><path class="whole" d="${PATH}"/><path class="gone" pathLength="1" d="${PATH}"/><path class="here" pathLength="1" d="${PATH}"/></g></svg>`;

const RINGS = [['clock', -46, -98, 92, 20], ['date', -72, -76, 144, 20], ['route', -90, -50, 88, 80], ['dist', -2, -32, 92, 36], ['pace', -82, 36, 76, 44], ['time', 6, 36, 76, 44]];
const parts = (S) => svg('-150 -152 300 304', S.parts.alt, watch(free(done) + RINGS.map(([k, x, y, w, h]) => `<rect class="ring" data-cell="${k}" x="${x}" y="${y}" width="${w}" height="${h}" rx="7" style="stroke-width:3.5"/>`).join(''), { strap: 24 }), 'watch');
const map = (S, k) => `<svg class="map" viewBox="-116 -116 232 232" aria-hidden="true">${
  RINGS.map(([name, x, y, w, h]) => (k.split(' ').includes(name) ? `<rect class="here" x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/>` : `<path d="M${x + 14} ${y + h / 2}H${x + w - 14}" stroke-width="5" stroke-opacity=".55"/>`)).join('')}<circle r="${R}"/></svg>`;

/* The two of them, for the part that says what is only in Premium. */
const face = (screen) => `<svg class="watch" viewBox="-150 -152 300 304" aria-hidden="true">${watch(screen, { strap: 24 })}</svg>`;
const two = { free: () => face(free(done)), premium: (S) => face(premium(S)) };

/* ---------- the steps ---------- */

const large = (screens) => small(160, 135, 0.96, watch(screens, { strap: 16 }));
function code(S) {
  const still = 1;
  return { still, times: [2200, 4200], body: large(on('0', still, WAIT) + on('1', still, visit(S))) };
}
/* The page of the code, then Strava asking, then done. Of Strava there is only the name. */
const INK = '#333333', LINK = '#007BFF';
function strava(S) {
  const still = 7, w = 200, mid = w / 2, n = CODE.length;
  const typed = [...CODE].map((_, i) => on(i === n - 1 ? `${n}-5` : String(i + 1), still, say(mid, 141, 24, CODE.slice(0, i + 1), ` text-anchor="middle" font-weight="600" letter-spacing="3" fill="${INK}"`))).join('');
  const tap = (list, y) => on(list, still, `<circle class="tap" cx="${mid}" cy="${y}" r="15" fill="#15171a" fill-opacity=".2" stroke="#15171a" stroke-width="2"/>`);
  const button = (y, fill, text) => `<rect x="24" y="${y}" width="${w - 48}" height="34" rx="8" fill="${fill}"/>${say(mid, y + 22, 14, text, ' text-anchor="middle" font-weight="600" fill="#fff"')}`;
  const box = (y, long) => `<rect x="26" y="${y}" width="17" height="17" rx="4" fill="${BLUE}"/>${tick(34.5, y + 8.5, 0.55, '#fff')}<path d="M54 ${y + 8.5}h${long}" stroke="#c9ced4" stroke-width="6" stroke-linecap="round"/>`;
  return {
    still, times: [1000, 300, 300, 300, 700, 800, 1800, 1500, 2400],
    body: phone(60, 6, w, 258, `<rect x="14" y="26" width="${w - 28}" height="20" rx="10" fill="#e3e6ea"/>${on('0-5', still, say(mid, 40, 12, 'mmendelson.com/pair', ` text-anchor="middle" fill="${INK}"`))}${on('6-7', still, say(mid, 40, 12, 'strava.com', ` text-anchor="middle" fill="${INK}"`))}${on('8', still, say(mid, 40, 12, 'mmendelson.com', ` text-anchor="middle" fill="${INK}"`))}
${on('0-5', still, `${say(mid, 80, 18, 'Pair Watch', ` text-anchor="middle" font-weight="600" fill="${INK}"`)}${say(24, 105, 13, 'Watch code:', ` fill="${INK}"`)}<rect x="24" y="112" width="${w - 48}" height="40" rx="8" fill="#fff" stroke="#b9bfc7"/>${typed}${button(166, LINK, 'Next')}`)}
${on('6-7', still, `${say(mid, 82, 18, 'Strava', ` text-anchor="middle" font-weight="600" fill="${INK}"`)}${box(102, 100)}${box(130, 84)}${button(170, '#C2410C', 'Authorize')}`)}
${on('8', still, `<circle cx="${mid}" cy="120" r="27" fill="#35B844"/>${tick(mid, 121, 1.5, '#fff')}${say(mid, 176, 15, 'Paired Successfully', ` text-anchor="middle" font-weight="600" fill="${INK}"`)}`)}
${tap('5', 183)}${tap('7', 187)}`)
  };
}
function go(S) {
  const still = 1;
  return { still, times: [2400, 4400], body: large(on('0', still, free(empty)) + on('1', still, free(done))) };
}

module.exports = {
  sums: Route, km: Route.STILL, icon: '/img/route-silhouette.png', race, parts, map, way, two, free, premium, done, empty, WAIT, visit, syncing, BACK, route, PATH, BEFORE, CODE, talk,
  about: { route: 'route', dist: 'dist', pace: 'pace', time: 'time', clock: 'clock date' },
  steps: { install: STEPS.install, code, strava, go }
};
