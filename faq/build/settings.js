/* The last part of an answer about an app: what each of its settings does, in the order of
   the app. What a setting is called is what the app itself writes (names.js); what it does is
   in text/<lang>.js; what it comes with, and how it looks on the watch, is here. */
'use strict';
const D = require('./drawings.js');
const LIVE = require('./live-drawings.js');
const ROUTE = require('./route-drawings.js');
const { arcOf, FACE, word } = D.parts;
const Pacer = require('../assets/pacer.js');

/* ---------- small pieces of the screen ---------- */

const lcd = (lines, cls = '') => `<bdi class="lcd${cls}" dir="ltr">${[].concat(lines).map((l) => `<span>${D.esc(l)}</span>`).join('')}</bdi>`;
const shot = (what, name) => `<span class="shot">${what}${name ? `<small>${D.esc(name)}</small>` : ''}</span>`;
/* One and then the other: a press of the Lap button, a target that makes room for the next. */
const NEXT = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6l-6 6"/></svg>';
const small = (body, cls = '') => `<svg class="face${cls}" viewBox="-116 -116 232 232" aria-hidden="true"><circle r="114" fill="#000" stroke="#4a525b" stroke-width="3"/>${body}</svg>`;
/* The screen of the predictors with 3 and with 5 targets: the numbers get smaller. */
const grid = (app, size, goals) => small(`<path d="${app.lines}" stroke="#fff" stroke-width="1.4" fill="none"/><g ${FACE} fill="#fff">${goals.map(([x, y, text]) => word(x, y, size, text)).join('')}</g>`);

const SHOTS = {
  unit: (pace, speed) => ({ S }) => shot(lcd(pace), S.names.pace) + shot(lcd(speed), S.names.speed),
  /* The word and the number, as the app writes them. */
  turns: (avg, now) => ({ S }) => shot(lcd([S.names.avg, avg])) + shot(lcd([S.names.now, now])),
  onOff: (off, on) => ({ T }) => shot(lcd(off), T.off) + shot(lcd(on), T.on),
  lap: (from, to) => () => shot(lcd(from)) + NEXT + shot(lcd(to)),
  invert: (text) => ({ T }) => shot(lcd(text), T.off) + shot(lcd(text, ' inv'), T.on),
  heart: () => shot(small(arcOf(Pacer.heart(5)))),
  count: () => shot(grid(LIVE.PREMIUM, 29, [[48, -27, '5km'], [-48, 27, '10km'], [48, 27, '15km']]), '3') +
    shot(grid(LIVE.TIME, 19, [[0, -27, '5km'], [68, -27, '10km'], [-68, 27, '15km'], [0, 27, '21.1km'], [68, 27, '42.2km']]), '5'),
  rotate: () => shot(`${lcd('5km', ' done')}${lcd('10km', ' done')}`) + NEXT + shot(`${lcd('10km', ' done')}${lcd('15km')}`),
  message: ({ S, T }) => shot(lcd([S.names.time + ' | ' + T.drink, '45:00'])),
  /* Two of the choices, called as the app calls them. */
  choices: (...list) => ({ S }) => list.map(([k, text]) => shot(lcd(text), S.names['is:' + k])).join(''),
  color: (...list) => ({ S }) => list.map(([k, back, line]) => shot(small(`<circle r="105" fill="${back}"/><path d="${ROUTE.PATH}" transform="translate(-79 -69) scale(2.2)" fill="none" stroke="${line}" stroke-width="4" stroke-linejoin="round"/>`), S.names['is:' + k])).join(''),
  faces: (...list) => ({ S }) => list.map(([k, layout, back]) => shot(small(ROUTE.premium(S, layout, back), ' large'), S.names['is:' + k])).join('')
};

/* ---------- the settings of each app ---------- */

/* Each one is [its text, the names it explains and what each comes with, how it looks], or the
   title the app gives to what comes next. "on" and "off" are switches, @word is a word of the
   app. When there is one for each target, the names are the ones of the first. */
const row = (k, names, show, more) => ({ k, names: Object.entries(names), show, ...more });
const group = (name) => ({ group: name });
const alerts = (lasts) => [
  row('alert', { alert1: 'off' }, null, { upTo: 3 }),
  row('message', { message: '' }, SHOTS.message),
  row('each', { each: '@eachMinutes' }),
  row('every', { every: '15' }),
  ...lasts
];
const SETTINGS = {
  pacer: [
    row('distance', { distance: '42195' }),
    row('time', { hours: '4', minutes: '0', seconds: '0' }),
    row('unit', { unit: '@pace' }, SHOTS.unit('4:48/km', '12.5 kph')),
    row('window', { window: '3' }),
    row('swap', { swap: '2' }, SHOTS.turns('5:06/km', '4:40/km')),
    row('summary', { summary: 'off' }),
    row('laps', { laps: 'off' }, SHOTS.lap('2.90 km', '3.00 km')),
    row('near', { near: 'off' }, SHOTS.lap('3.10 km', '3.00 km')),
    row('lap', { lap: '1000' }),
    row('countdown', { countdown: 'off' }, SHOTS.onOff('5km', '24:00')),
    row('invert', { invert: 'off' }, SHOTS.invert('4:48/km')),
    row('heart', { heart: 'on' }, SHOTS.heart)
  ],
  'split-pacer-pro': [
    row('distance', { distance: '42195' }),
    row('usePace', { usePace: 'off' }),
    row('time', { hours: '4', minutes: '20', seconds: '12' }),
    row('pace', { paceMinutes: '6', paceSeconds: '10' }),
    row('count', { count: '4' }),
    row('split', { distance1: '5000' }, null, { upTo: 4 }),
    row('splitUsePace', { usePace1: 'off' }, null, { upTo: 4 }),
    row('splitGoal', { hours1: '0', minutes1: '30', seconds1: '50', paceMinutes1: '6', paceSeconds1: '10' }, null, { upTo: 4 }),
    row('unit', { unit: '@pace' }, SHOTS.unit('4:48/km', '12.5 kph')),
    row('invert', { invert: 'off' }, SHOTS.invert('4:48/km')),
    row('heart', { heart: 'on' }, SHOTS.heart)
  ],
  'live-time-predictor': [
    group('tracked'),
    row('record', { record: 'off' }),
    row('rotate', { rotate: 'off' }, SHOTS.rotate),
    row('count', { count: '5' }, SHOTS.count),
    row('distance', { distance1: '5000' }, null, { upTo: 5 }),
    ...alerts([group('lasting'), row('lasts', { lasts: '30' })])
  ],
  tracker: [
    row('id', { id: '' }),
    row('newId', { newId: 'off' }),
    row('invert', { invert: 'off' }, SHOTS.invert('Track Id: 7K2QX'))
  ],
  'live-predictor-premium': [
    group('tracked'),
    row('record', { record: 'off' }),
    row('rotate', { rotate: 'off' }, SHOTS.rotate),
    row('count', { count: '5' }, SHOTS.count),
    row('useTime', { useTime1: 'off' }, null, { upTo: 5 }),
    row('distance', { distance1: '5000' }, null, { upTo: 5 }),
    row('time', { hours: '0', minutes: '0', seconds: '0' }, null, { upTo: 5 }),
    group('alerts'),
    ...alerts([]),
    group('others'),
    row('unit', { unit: '@pace' }, SHOTS.unit('4:48/km', '12.5 km/h')),
    row('window', { window: '10' }),
    row('after', { after: '' }),
    row('lasts', { lasts: '60' }),
    row('mode', { mode: '@avg' }, SHOTS.turns('5:12/km', '4:50/km')),
    row('swap', { swap: '3' }),
    row('noTotal', { noTotal: 'off' }),
    row('nothing', { nothing: 'off' }),
    row('invert', { invert: 'off' }, SHOTS.invert('4:48/km'))
  ],
  'live-pace-speed-calculator': [
    group('tracked'),
    row('rotate', { rotate: 'off' }, SHOTS.rotate),
    row('count', { count: '' }, SHOTS.count),
    row('goal', { distance1: '5000', hours1: '0', minutes1: '30', seconds1: '0' }, null, { upTo: 5 }),
    group('others'),
    row('unit', { unit: '@pace' }, SHOTS.unit('4:48/km', '12.5 kph')),
    row('window', { window: '3' }),
    row('swap', { swap: '3' }, SHOTS.turns('5:12/km', '5:06/km')),
    row('invert', { invert: 'off' }, SHOTS.invert('4:48/km'))
  ],
  'football-matches': [
    row('code', { code: '' }),
    row('competition', { competition: 'on' }),
    row('venue', { venue: 'on' }),
    row('kickoff', { kickoff: 'on' }),
    row('teams', { teams: 'on' }, SHOTS.onOff('HAR 1–0 OAK', 'HARBOR 1–0 OAKVALE')),
    row('seconds', { seconds: 'off' }, SHOTS.onOff('10:13', '10:13.15')),
    row('format', { format: '@is:auto' }, ({ S }) => SHOTS.choices(['24', '17:40'], ['12', '5:40 ' + S.names['see:pm']])({ S })),
    row('previous', { previous: 'on' }),
    row('sides', { left: '@is:heart', right: '@is:battery' })
  ],
  'route-silhouette': [
    row('premium', { premium: '' }),
    row('seconds', { seconds: 'on' }, SHOTS.onOff('10:13', '10:13.15')),
    row('background', { background: '@is:black' }, SHOTS.color(['black', '#000', '#f00'], ['white', '#fff', '#f00'])),
    row('numbers', { numbers: '@is:white' }),
    row('route', { route: '@is:red' }, SHOTS.color(['red', '#000', '#f00'], ['white', '#000', '#fff'])),
    row('units', { units: '@is:km' }, SHOTS.choices(['km', '8.20 km'], ['mi', '5.10 mi'])),
    row('show', { show: '@is:pace' }, SHOTS.choices(['pace', '5:30'], ['speed', '10.91']))
  ],
  'premium-route-silhouette': [
    row('layout', { layout: '@is:vertical' }, SHOTS.faces(['vertical', 'vertical'], ['sport', 'sport'], ['classic', 'classic'])),
    row('activity', { activity: '@is:latest' }),
    row('link', { link: '' }),
    row('fields', { field1: '@is:distance', field2: '@is:paceSpeed', field3: '@is:time' }),
    row('bottom', { left: '@is:heart', center: '@is:battery', right: '@is:body' }),
    row('separators', { vertical: 'on', horizontal: 'on' }),
    row('show', { show: '@is:pace' }, SHOTS.choices(['pace', '5:30 /km'], ['speed', '10.9 km/h'])),
    row('seconds', { seconds: 'off' }, SHOTS.onOff('10:13', '10:13.15')),
    row('always', { aodDate: 'on', aodRoute: 'on', aodFields: 'off', aodBottom: 'off' }),
    row('route', { route: '@is:amber' }, SHOTS.color(['amber', '#000', '#F6A54A'], ['white', '#000', '#fff'])),
    row('numbers', { numbers: '@is:white' }),
    row('labels', { labels: '@is:light' }),
    row('accent', { accent: '@is:amber' }),
    row('low', { low: '@is:full' }),
    row('background', { background: '@is:copper' }, SHOTS.faces(['copper', 'vertical', 'copper'], ['ocean', 'vertical', 'ocean'], ['alpine', 'vertical', 'alpine'], ['obsidian', 'vertical', 'obsidian']))
  ]
};

/* The name as the app writes it, without the marks of a title or of a field, and without the
   explanation some of them have after the first sentence. */
const called = (s) => s.replace(/^[=\s]+|[=\s]+$/g, '').split(/[.!] /)[0].replace(/\s*[:.!]$/, '');

/* `name` is what people call the app, and T is `settings` of text/<lang>.js; keep() lets <b>
   through and fill() writes the words of the app. The options of a watch face can also be
   changed on the watch, so its introduction is another one. */
function settings(key, name, S, T, { keep, fill, face }) {
  const { title, note } = { title: T.title, ...T[key] };
  const intro = (face ? T.faceIntro : T.intro).replace(/\{(\w+)\}/g, (_, k) => D.esc({ name, face: face && face[0], customize: face && face[2] }[k]));
  const says = (k) => {
    const text = (T[key] || {})[k] || T.same[k];
    if (!text) throw new Error('settings: no text for "' + k + '" of ' + key);
    return text;
  };
  const value = (v) => (v === 'on' || v === 'off' ? T[v] : v[0] === '@' ? S.names[v.slice(1)] : v);
  const named = ([k, v]) => {
    if (!S.names[k]) throw new Error('settings: the app has no "' + k + '" in ' + key);
    return `<p><b>${D.esc(called(S.names[k]))}</b>${v ? ` <span class="was">${D.esc(value(v))}</span>` : ''}</p>`;
  };
  const groups = [];
  SETTINGS[key].forEach((x) => {
    if (x.group || !groups.length) groups.push({ title: x.group, rows: [] });
    if (!x.group) groups[groups.length - 1].rows.push(x);
  });
  return `<section class="settings" id="${key}-settings">
<h3>${D.esc(title)}</h3>
<p>${keep(intro)}</p>
${groups.map((g) => `${g.title ? `<h4>${D.esc(called(S.names[g.title]))}</h4>\n` : ''}<ul>
${g.rows.map((x) => `<li>
<div class="named">${x.names.map(named).join('')}${x.upTo ? `<p class="more">${D.esc(T.upTo[x.upTo])}</p>` : ''}</div>
<div class="does"><p>${keep(fill(says(x.k)))}</p>${x.show ? `<div class="shots">${x.show({ S, T })}</div>` : ''}</div>
</li>`).join('\n')}
</ul>`).join('\n')}
${note ? `<p class="note">${D.esc(note)}</p>\n` : ''}</section>`;
}

module.exports = { settings, SETTINGS, called, lcd, shot, small, NEXT };
