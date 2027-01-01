/* The settings of an app on the phone: a long list that goes up as it is filled in. Used by
   the drawings of every app with more settings than fit on one screen. */
'use strict';
const { BLUE, on, moved, width, say, phone, fitted } = require('./drawings.js').parts;
const { breaks, part } = require('./letters.js');

const LABEL = 12, LINE = 14.5;
function wrap(text, most) {
  const out = [], cuts = [...breaks(text), text.length];
  let from = 0;
  cuts.forEach((end, i) => {
    const next = cuts[i + 1];
    if (next && width(part(text, from, next)) <= most) return;
    out.push(part(text, from, end));
    from = end;
  });
  return out;
}

/* rows    [name, label, what it has at first, "list" or "switch" if it is one]
   script  one scene each: how long it takes, and { at: goes up to that row, in: the row being
           filled in, is: what it has now ("on" for a switch) } */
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
  /* A switch is off, and on in the scenes where it has "on". */
  const flipped = (k, top) => {
    const list = when((s) => s.has[k] === 'on');
    return list && on(list, still, `<rect x="146" y="${top + 2}" width="36" height="20" rx="10" fill="${BLUE}"/><circle cx="172" cy="${top + 12}" r="8" fill="#fff"/>`);
  };
  const body = rows.map(([k, label, , kind]) => {
    const p = place[k], top = p.y + p.lines.length * LINE;
    const text = '<g class="label">' + p.lines.map((l, i) => say(14, (p.y + 11 + i * LINE).toFixed(1), LABEL, l, ' fill="#4a5058"')).join('') + '</g>';
    if (kind === 'switch') return `<g class="fit"><rect x="14" y="${p.y}" width="168" height="${p.h}" fill="none"/>${text}<rect x="146" y="${p.y + 2}" width="36" height="20" rx="10" fill="#b9bfc7"/><circle cx="156" cy="${p.y + 12}" r="8" fill="#fff"/>${
      flipped(k, p.y)}</g>`;
    const all = [...new Set(scenes.map((s) => s.has[k]))];
    const values = all.map((v) => on(when((s) => s.has[k] === v), still, v ? say(21, top + 21, 15, v, ' font-weight="600" fill="#15171a"') : '')).join('');
    const carets = kind ? '' : all.map((v) => [v, when((s) => s.focus === k && s.has[k] === v)]).filter((x) => x[1]).map(([v, list]) => on(list, still, `<path class="caret" d="M${22.5 + v.length * 9} ${top + 8}v17" stroke="${BLUE}" stroke-width="2"/>`)).join('');
    const focus = when((s) => s.focus === k);
    return `<g class="fit"><rect x="14" y="${p.y}" width="168" height="${p.h}" fill="none"/>${text}<rect x="14" y="${top + 3}" width="168" height="27" rx="6" fill="#fff" stroke="#b9bfc7"/>${
      kind === 'list' ? `<path d="M164 ${top + 14}l5 5l5-5" fill="none" stroke="#4a5058" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` : ''}${
      focus ? on(focus, still, `<rect x="14" y="${top + 3}" width="168" height="27" rx="6" fill="none" stroke="${BLUE}" stroke-width="2.5"/>`) : ''}${values}${carets}</g>`;
  }).join('\n');
  const moves = scenes.map((s, i) => [i, 0, -s.up]).filter((m, i, list) => !i || m[2] !== list[i - 1][2]);
  const id = S.key + '-' + rows[0][0] + '-list';  /* an app can have two of these lists */
  return phone(12, 6, 196, 258, `
${title(S.names.name)}
<clipPath id="${id}"><path d="M6 47H190V237q0 15-15 15H21q-15 0-15-15Z"/></clipPath><path d="M6 46.5H190" stroke="#d9dde2"/>
<g clip-path="url(#${id})"><g transform="translate(0 47)">${moved(moves, still, body)}</g></g>`);
}
/* The name of the app, over the list. A long one takes two lines. */
function title(name) {
  const t = fitted(name, 165, 14, 11.5);
  const all = t.list.map((l, i) => say(14, t.list.length > 1 ? 28.5 + i * 13 : 37, t.list.length > 1 ? Math.min(12, t.size) : t.size, l, ' font-weight="600" fill="#15171a"')).join('');
  return t.list.length > 1 ? `<g class="label">${all}</g>` : all;
}
const type = (k, value) => [[250, { in: k, is: '' }], ...[...value].map((_, i) => [i === value.length - 1 ? 650 : 160, { in: k, is: value.slice(0, i + 1) }])];
const times = (script) => script.map((s) => s[0]);

module.exports = { settings, type, times, wrap };
