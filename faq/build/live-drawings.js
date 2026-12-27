/* The drawings of the three apps with a grid of targets: Live Time Predictor, Live Predictor
   Premium and Live Pace Speed Calculator. They share the screen: the distance on top, the
   time below, and between them the pace and up to five targets, in two or three columns.
   The watch, the phone, the menus and the scenes are the ones of drawings.js. */
'use strict';
const Live = require('../assets/live.js');
const D = require('./drawings.js');
const { settings, type, times } = require('./settings-drawing.js');
const { R, BLUE, FACE, on, moved, width, word, cell, ringsOf, watch, press, small, say, other, STEPS } = D.parts;

/* ---------- the screen ---------- */

const X = 93.53;  /* where the lines at a quarter and at three quarters meet the edge */
const TOP = `M-${X}-54A${R} ${R} 0 0 1 ${X}-54Z`, BOTTOM = `M-${X} 54A${R} ${R} 0 0 0 ${X} 54Z`;
/* The four corners between the lines, up to x on the inside. */
const corner = (side, row, x) => `M${side * x} 0H${side * R}A${R} ${R} 0 0 ${side * row > 0 ? 1 : 0} ${side * X} ${row * 54}H${side * x}Z`;
const middle = (row) => `M-36 0H36V${row * 54}H-36Z`;
const GRID = {
  2: {
    cells: { own: corner(-1, -1, 0), g1: corner(1, -1, 0), g2: corner(-1, 1, 0), g3: corner(1, 1, 0) },
    at: { own: [-50, -1], g1: [48, -1], g2: [-50, 1], g3: [48, 1] },
    size: 21.5, gap: 12, down: 'M0-54V54'
  },
  3: {
    cells: { own: corner(-1, -1, 36), g1: middle(-1), g2: corner(1, -1, 36), g3: corner(-1, 1, 36), g4: middle(1), g5: corner(1, 1, 36) },
    at: { own: [-67, -1], g1: [0, -1], g2: [66, -1], g3: [-67, 1], g4: [0, 1], g5: [66, 1] },
    size: 16, gap: 9.5, down: 'M-36-54V54M36-54V54'
  }
};
const lines = (g) => `M-${X}-54H${X}M-${R} 0H${R}M-${X} 54H${X}${g.down}`;

const screen = (sums, g) => (S, km, opts = {}) => {
  const v = sums.view(km, opts.clock || 0, { avg: S.names.avg, now: S.names.now }), at = (k) => g.at[k];
  const two = (k, a, b, above, below, more) => {
    const [x, row] = at(k), y = row * 27, fill = (key) => ` fill="${v.set[key].fill}" data-k="${key}"`;
    return cell(k, word(x, y - g.gap, g.size, above, fill(a)) + word(x, y + g.gap, g.size, below, fill(b)) + (more || ''));
  };
  const goals = sums.RACE.goals.map((_, i) => two('g' + (i + 1), 'n' + (i + 1), 'v' + (i + 1), v.text['n' + (i + 1)], v.text['v' + (i + 1)])).join('\n');
  return `<g ${FACE} fill="#fff">
<path d="${lines(g)}" stroke="#fff" stroke-width=".9" fill="none"/>
${cell('dist', word(0, -80, 25, v.text.dist, ' data-k="dist"'))}
${two('own', 'who', 'own', v.text.who || 'Pace', v.text.own)}
${goals}
${cell('time', word(0, 67, 21.5, S.names.time) + word(0, 91, 21.5, v.text.time, ' data-k="time"'))}
${opts.rings ? ringsOf(cellsOf(g)) : ''}</g>`;
};
const cellsOf = (g) => ({ dist: TOP, ...g.cells, time: BOTTOM });

/* ---------- the steps ---------- */

/* What was typed, one card under the other, beside the phone. Each is [lines, scenes]. */
function typed(still, cards) {
  const h = Math.min(62, (258 - 8 * (cards.length - 1)) / cards.length), from = 135 - (cards.length * h + (cards.length - 1) * 8) / 2;
  return cards.map(([text, list], i) => {
    const y = from + i * (h + 8), size = text.length > 1 ? 18 : 20;
    return on(list, still, `<g class="fit"><rect x="216" y="${y.toFixed(1)}" width="98" height="${h.toFixed(1)}" rx="12" fill="#17191c" stroke="${BLUE}" stroke-width="2"/>${
      text.map((t, j) => say(265, (y + h / 2 + size * 0.35 + (j - (text.length - 1) / 2) * 23).toFixed(1), size, t, ` text-anchor="middle" font-weight="600" fill="${j ? '#9cc2ff' : '#eee'}"`)).join('')}</g>`, 'pin');
  }).join('');
}

/* Live Time Predictor comes with its distances filled in: the list goes by, one at a time. */
function distances(S) {
  const A = S.names, metres = ['5000', '10000', '15000', '21097', '42195'];
  const rows = [['count', A.count, '5', 'list'], ...metres.map((m, i) => ['d' + (i + 1), A['distance' + (i + 1)], m])];
  const script = [[1300, {}], [1100, { in: 'count' }], ...metres.map((_, i) => [i === 4 ? 3400 : 1000, { in: 'd' + (i + 1), ...(i === 2 ? { at: 'd1' } : i === 3 ? { at: 'd2' } : {}) }])];
  const still = script.length - 1;
  return { still, times: times(script), body: settings(S, rows, script, still) + typed(still, S.app.sums.RACE.goals.map((g, i) => [[(g.km % 1 ? g.km.toFixed(1) : g.km) + ' km'], (i + 2) + '-' + still])) };
}

/* Live Predictor Premium: how many targets, the switch that changes one into a time. */
function targets(S) {
  const A = S.names;
  const one = (n, d) => [['t' + n, A['useTime' + n], '', 'switch'], ['d' + n, A['distance' + n], d], ['h' + n, A.hours, '0'], ['m' + n, A.minutes, '0'], ['s' + n, A.seconds, '0']];
  const rows = [['count', A.count, '5', 'list'], ...one(1, '5000'), ...one(2, '10000'), ...one(3, '15000')];
  const script = [[1200, {}], [700, { in: 'count' }], [900, { in: 'count', is: '3' }], [1500, { in: 'd1' }],
    [900, { at: 't2' }], [1200, { in: 't2', is: 'on' }], [500, { at: 'd2' }], ...type('m2', '30'), [1100, {}],
    [700, { at: 't3' }], ...type('d3', '10000'), [3200, {}]];
  const still = script.length - 1, of = (k, v) => script.findIndex((s) => s[1].in === k && (!v || s[1].is === v));
  return {
    still, times: times(script),
    body: settings(S, rows, script, still) + typed(still, [[['5 km'], of('d1') + '-' + still], [['30:00'], of('m2', '30') + '-' + still], [['10 km'], of('d3', '10000') + '-' + still]])
  };
}

/* Live Pace Speed Calculator: each target is a distance and its time. */
function goals(S) {
  const A = S.names;
  const one = (n, d, h, m) => [['d' + n, A['distance' + n], d], ['h' + n, A['hours' + n], h], ['m' + n, A['minutes' + n], m], ['s' + n, A['seconds' + n], '0']];
  const rows = [['count', A.count, '5', 'list'], ...one(1, '5000', '0', '30'), ...one(2, '10000', '1', '0'), ...one(3, '15000', '1', '30')];
  const script = [[1200, {}], [700, { in: 'count' }], [900, { in: 'count', is: '3' }],
    [700, { at: 'd1' }], ...type('m1', '26'), [900, {}],
    [700, { at: 'd2' }], ...type('h2', '0'), ...type('m2', '52'), [900, {}],
    [700, { at: 'd3' }], ...type('d3', '10000'), ...type('h3', '0'), ...type('m3', '50'), [3200, {}]];
  const still = script.length - 1, of = (k, v) => script.findIndex((s) => s[1].in === k && s[1].is === v);
  return {
    still, times: times(script),
    body: settings(S, rows, script, still) + typed(still, [[['5 km', '26:00'], of('m1', '26') + '-' + still], [['10 km', '52:00'], of('m2', '52') + '-' + still], [['10 km', '50:00'], of('m3', '50') + '-' + still]])
  };
}

/* From another data screen to the one of the app. */
function go(S) {
  const still = 2;
  const screens = moved([[0, 0, 0], [2, 0, -216]], still, other + `<g transform="translate(0 216)">${S.app.field(S, 0.62)}</g>`);
  return {
    still, times: [1500, 800, 3000],
    body: small(160, 135, S.app.size, watch(screens, { strap: S.app.strap, over: press('down', '1', still) }))
  };
}

const app = (sums, columns, icon, own) => ({
  sums, km: sums.STILL, field: screen(sums, GRID[columns]), cells: cellsOf(GRID[columns]), lines: lines(GRID[columns]),
  icon, size: 0.88, strap: 24, steps: { install: STEPS.install, ...own, add: STEPS.add, go }
});

module.exports = {
  TIME: app(Live.LiveTime, 3, '/img/live-time-predictor.jpeg', { distances }),
  PREMIUM: app(Live.LivePremium, 2, '/img/live-predictor-premium.jpeg', { targets }),
  GOALS: app(Live.LiveGoals, 2, '/img/pace-speed-calculator.jpeg', { goals })
};
