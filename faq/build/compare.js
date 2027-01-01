/* "Which data field should I use?": what each one is for, side by side. They come by what
   someone wants to know during the activity, not by the order of the site. */
'use strict';
const D = require('./drawings.js');

const KEY = 'which-data-field';
const GROUPS = {
  finish: ['live-time-predictor', 'live-predictor-premium'],
  pace: ['pacer', 'split-pacer-pro', 'live-pace-speed-calculator'],
  fans: ['tracker']
};
const APPS = Object.values(GROUPS).flat();
/* The four on the card of the question, whose icons say more than one would. */
const FACES = ['live-time-predictor', 'pacer', 'live-pace-speed-calculator', 'tracker'];

/* T is this question in text/<lang>.js, and apps has, by key, the app of each one: its name,
   what draws its screen (A), the words of the screen (S), and whether it is free. */
function compare(T, apps, { icon, keep }) {
  const one = (key) => {
    const { name, A, S, free } = apps[key], [does, when] = T.apps[key];
    const watch = D.parts.watch(A.field(S, A.km, { heart: true }), { strap: 24 });
    return `<li>
<svg class="watch" viewBox="-150 -152 300 304" aria-hidden="true">${watch}</svg>
<div class="it"><h4>${D.esc(name)}${free ? ` <span class="free">${D.esc(T.free)}</span>` : ''}</h4><p>${keep(D.esc(does))}</p></div>
<div class="when"><p><b>${D.esc(T.when)}</b> ${keep(D.esc(when))}</p><a href="#${key}">${D.esc(T.how)}${icon('next')}</a></div>
</li>`;
  };
  return `<details class="q" name="faq" data-kind="data">
<summary><span class="four">${FACES.map((k) => `<img src="${apps[k].A.icon}" alt="" width="40" height="40">`).join('')}</span><h2>${D.esc(T.title)}</h2><span class="has">${D.esc(T.has)}</span>${icon('more')}</summary>
<article id="${KEY}" class="which">
<div class="lead">
<p>${D.esc(T.intro)}</p>
</div>
${Object.entries(GROUPS).map(([g, keys]) => `<section id="${KEY}-${g}">
<h3>${D.esc(T.groups[g])}</h3>
<ul>
${keys.map(one).join('\n')}
</ul>
${(T.notes || {})[g] ? `<p class="note">${D.esc(T.notes[g])}</p>\n` : ''}</section>`).join('\n')}
</article>
</details>`;
}

module.exports = { compare, KEY, APPS };
