/* The questions that are about every app, not about one: it does not show on the watch, how to
   change its look, the two buttons of the store, purchases, a bundle, the internet, usage data. Their
   words are in `general` of text/<lang>.js; what the watch and the phone show is drawn with
   the pieces of the apps, so it is the same as in their own answers. */
'use strict';
const D = require('./drawings.js');
const ROUTE = require('./route-drawings.js');
const kiezel = require('./kiezel.js');
const { settings, times } = require('./settings-drawing.js');
const { shot } = require('./settings.js');
const names = require('./names.js');
const { BLUE, FACE, on, word, watch, press, small, tick, lines } = D.parts;

/* The Garmin editions that do not ask for the internet: their manifest.xml has no
   Communications permission. The editions with a free trial all ask for it. */
const OFFLINE = ['Pacer Data Field', 'Split Pacer Pro', 'Live Predictor Premium', 'Live Pace Speed Calculator', 'Cutout', 'Meridian'];

const SIGNS = {
  'not-showing': '<rect x="5.500" y="6" width="13" height="12" rx="3"/><path d="M9 6V3h6v3M9 18v3h6v-3M10.200 10.600a1.900 1.900 0 1 1 2.500 1.800c-.5.2-.7.5-.7.900M12 15.300v.1"/>',
  'look-and-options': '<path d="M4 7h7M17 7h3M4 17h3M13 17h7"/><circle cx="14" cy="7" r="2.600"/><circle cx="10" cy="17" r="2.600"/>',
  'trial-or-not': '<path d="M12 21v-7L5.500 6.500M12 14l6.500-7.500M5 11V6h5M19 11V6h-5"/>',
  'purchase-and-trial': '<rect x="3" y="5.500" width="18" height="13" rx="2.500"/><path d="M3 10h18M6.500 14.500h4"/>',
  bundle: '<path d="M12 2.800l8 4.600v9.200l-8 4.600l-8-4.600V7.400ZM4 7.400l8 4.600l8-4.600M12 12v9.200M8 5.100l8 4.600"/>',
  internet: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.600 4 3.600 14 0 18M12 3c-3.600 4-3.600 14 0 18"/>',
  'usage-data': '<path d="M12 3l7.500 3v5.500c0 4.800-3 7.900-7.500 9.500c-4.500-1.600-7.500-4.700-7.500-9.500V6ZM8.800 12l2.400 2.400l4-4.300"/>'
};

/* ---------- the pictures ---------- */

const large = (screens, over = '') => small(160, 135, 0.96, watch(screens, { strap: 16, over }));
const clock = `<g ${FACE} fill="#fff">${word(0, 0, 62, '10:09')}</g>`;
const item = (body) => `<g class="menu fit"><rect x="-104" y="-27" width="208" height="54" rx="8" fill="${BLUE}"/><path d="M-46-62H46M-32-88H32M-46 62H46M-32 88H32" stroke="#5a626b" stroke-width="9" stroke-linecap="round"/><g ${FACE} fill="#fff">${body}</g></g>`;
/* The button with the options of a face, where no manual says what the watch calls it. */
const SLIDERS = '<path d="M-26-9H4M20-9H26M-26 9H-14M2 9H26" stroke="#fff" stroke-width="4" stroke-linecap="round"/><g fill="none" stroke="#fff" stroke-width="4"><circle cx="12" cy="-9" r="6"/><circle cx="-6" cy="9" r="6"/></g>';
const preview = (screen) => `<g transform="scale(.7)">${screen}</g><circle r="77" fill="none" stroke="#5a626b" stroke-width="3"/>`;
const free = (color) => ROUTE.free(ROUTE.done, false, color);
const WHITE = '#fff';

const PICTURES = {
  /* The menu of the watch, the face among the others, and the button that puts it on. */
  face({ menu }) {
    const still = 4;
    return {
      still, times: [1600, 1400, 1700, 1400, 3600],
      body: large(on('0', still, clock) + on('1', still, item(lines(menu[0]))) + on('2', still, preview(free())) + on('3', still, item(lines(menu[1]))) + on('4', still, free()),
        press('menu', '0', still) + press('start', '1-3', still))
    };
  },
  /* What the watch writes, then what the text says to do: update, and there it is. */
  iq() {
    const still = 0;
    return {
      still, times: [2600, 1900, 1200, 3000],
      body: large(on('0', still, `<g ${FACE} fill="#fff">${word(0, 0, 84, 'IQ!')}</g>`) +
        on('1', still, `<path d="M-40 14A42 42 0 0 1 34-25M40-14A42 42 0 0 1-34 25" fill="none" stroke="${BLUE}" stroke-width="9" stroke-linecap="round"/><path d="M42-46V-17H13ZM-42 46V17H-13Z" fill="${BLUE}"/>`) +
        on('2', still, `<circle r="54" fill="#35B844"/>${tick(0, 1, 3, '#fff')}`) + on('3', still, free()))
    };
  },
  /* The settings on the phone, and the watch after them. */
  phone({ words }) {
    const S = words('route-silhouette'), A = S.names, still = 2, red = A['is:red'], white = A['is:white'];
    const rows = [['seconds', A.seconds, 'on', 'switch'], ['background', A.background, A['is:black'], 'list'], ['numbers', A.numbers, white, 'list'], ['route', A.route, red, 'list']];
    const script = [[1500, {}], [1200, { in: 'route' }], [2200, { in: 'route', is: white }]];
    return {
      still, times: [...times(script), 1100, 3000],
      body: on('0-2', still, `<g transform="translate(50 0)">${settings({ ...S, key: 'options' }, rows, script, still)}</g>`) + on('3-4', still, large(on('3', still, free()) + on('4', still, free(WHITE))))
    };
  },
  /* The same change, right on the watch. */
  watch({ menu, words }) {
    const A = words('route-silhouette').names, still = 6;
    const option = (value) => item(word(0, -11, 21, A.route) + word(0, 13, 19, value));
    return {
      still, times: [1500, 1300, 1500, 1200, 1300, 1600, 1500, 3000],
      body: large(on('0', still, free()) + on('1', still, item(lines(menu[0]))) + on('2', still, preview(free())) + on('3', still, item(lines(menu[1]))) + on('4', still, item(menu[2] ? lines(menu[2]) : SLIDERS)) +
        on('5', still, option(A['is:red'])) + on('6', still, option(A['is:white'])) + on('7', still, free(WHITE)),
      press('menu', '0', still) + press('down', '3', still) + press('start', '1-2,4-5', still))
    };
  }
};

/* ---------- the questions ---------- */

function questions(kit) {
  const { T, icon, esc, keep, out, links, card, list, words, menu, button, trialHours, short, apps } = kit, G = T.general;
  const named = (name) => { if (!apps.some((a) => a.name === name)) throw new Error(name + ' is not on the site'); return short(name); };
  const all = (names) => new Intl.ListFormat(kit.lang.tag, { type: 'conjunction' }).format(names.map(named));
  const tokens = {
    h: trialHours, try: button('try'), gpay: button('gpay'),
    free: all(apps.filter((a) => a.links.free).map((a) => a.name)), offline: all(OFFLINE),
    contact: names.contact(kit.lang.code)
  };
  const say = (s) => links(keep(s.replace(/\{(\w+)\}/g, (_, k) => { if (!tokens[k]) throw new Error('general: no word for {' + k + '}'); return esc(String(tokens[k])); })));
  const note = (s) => (s ? `<p class="note">${say(s)}</p>\n` : '');

  /* A picture and its words. The ones with a picture of an app use its own. */
  const scene = (k, alt) => D.step('it', { app: { steps: { it: () => PICTURES[k](kit) } }, steps: { it: { alt } } });
  const shown = (id, k, picture, way) => {
    const W = G[id].cards[k];
    return card(id + '-' + k, picture(W.alt), `<h4>${say(W.title)}</h4>
<p>${say(W.text)}</p>
${way ? list(way) : ''}${note(W.note)}`, T);
  };
  const cards = (body, cls = ' plain') => `<ol class="steps${cls}">
${body.join('\n')}
</ol>`;
  const rows = (entries, more = {}) => `<ul class="qa">
${Object.entries(entries).map(([k, [ask, tell]]) => `<li><h4>${say(ask)}</h4><div><p>${say(tell)}</p>${more[k] || ''}</div></li>`).join('\n')}
</ul>`;
  const { hold } = T.pacer.steps.add.path, route = words('route-silhouette'), field = words('pacer');
  /* One after the other, so these have numbers. */
  const unlock = (k) => shown('bundle', k, (alt) => D.step(k, { ...field, app: kiezel, steps: { [k]: { alt } } }));
  const install = (alt) => D.step('install', { ...route, steps: { install: { alt } } });
  const add = (alt) => D.step('add', { ...field, steps: { add: { alt } } });
  const { run, settings: options, one, iq } = T.pacer.steps.add.path, [activities, screens, new_] = field.names.menus;
  const jumps = (links) => `<p class="chips">${links.map(([name, id]) => `<a href="#${id}">${esc(name)}</a>`).join('')}</p>`;

  const both = G['trial-or-not'], heads = [tokens.try, tokens.gpay].map((x) => esc(x));
  const BODY = {
    'not-showing': (W) => `${cards([
      shown('not-showing', 'sync', install),
      shown('not-showing', 'face', (alt) => scene('face', alt), [hold, menu[0], short(route.names.name.replace(/ Watch Face$/, '')), menu[1]]),
      shown('not-showing', 'field', add, [hold, activities, run, options, screens, new_, one, iq, field.names.name]),
      shown('not-showing', 'iq', (alt) => scene('iq', alt))
    ])}
${rows(W.list)}`,
    'look-and-options': (W) => `${cards([
      shown('look-and-options', 'phone', (alt) => scene('phone', alt)),
      shown('look-and-options', 'watch', (alt) => scene('watch', alt), [hold, menu[0], W.start, W.customize])
    ])}
${rows(W.list, { each: jumps(kit.settings) })}`,
    'trial-or-not': (W) => `<div class="heads" aria-hidden="true"><span></span><b>${heads[0]}</b><b>${heads[1]}</b></div>
<ul class="versus">
${Object.values(W.list).map(([what, one, two]) => `<li><h4>${say(what)}</h4><p><b>${heads[0]}</b>${say(one)}</p><p><b>${heads[1]}</b>${say(two)}</p></li>`).join('\n')}
</ul>
${W.notes.map(note).join('')}`.trim(),
    'purchase-and-trial': (W) => rows(W.list, { over: `<div class="shots">${shot(kiezel())}</div>` }),
    bundle: (W) => `${cards(Object.keys(W.cards).map(unlock), '')}
${rows(W.list)}`,
    internet: (W) => rows(W.list),
    'usage-data': (W) => `<p class="lone"><a class="read" href="/privacy_policy/${kit.lang.code}/">${say(W.read)}${icon('next')}</a></p>`
  };
  return Object.entries(BODY).map(([id, body]) => {
    const W = G[id];
    return `<details class="q" name="faq">
<summary><svg class="sign" viewBox="0 0 24 24" aria-hidden="true">${SIGNS[id]}</svg><h2>${say(W.title)}</h2>${W.has ? `<span class="has">${say(W.has)}</span>` : ''}${icon('more')}</summary>
<article id="${id}" class="general">
<div class="lead">
${[].concat(W.intro).map((p) => `<p>${say(p)}</p>`).join('\n')}
</div>
${body(W)}
</article>
</details>`;
  });
}

module.exports = { questions, IDS: Object.keys(SIGNS), OFFLINE };
