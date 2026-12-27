/* The two parts that only the answer about Route Silhouette has: the free version and Premium
   side by side, and what to do when the route does not show up. */
'use strict';
const D = require('./drawings.js');
const ROUTE = require('./route-drawings.js');
const { shot, small } = require('./settings.js');
const kiezel = require('./kiezel.js');

/* What the watch shows in the lines of `trouble` that are about something on its screen. */
const SEEN = {
  code: (S) => shot(small(ROUTE.visit(S), ' large')),
  kzl: () => shot(kiezel())
};

function versions(S) {
  const T = S.versions;
  const one = (k, screen) => `<li>
${screen}
<div><h4>${D.esc(T[k][0])}</h4><ul>${T[k][1].map((x) => `<li>${D.esc(x)}</li>`).join('')}</ul></div>
</li>`;
  return `<section class="versions" id="${S.key}-versions">
<h3>${D.esc(T.title)}</h3>
<ul>
${one('free', ROUTE.two.free())}
${one('premium', ROUTE.two.premium(S))}
</ul>
<p class="note">${D.esc(T.note)}</p>
</section>`;
}

/* say() writes the words of the app, the links and <b>. */
function trouble(S, say) {
  const T = S.trouble;
  return `<section class="fixes" id="${S.key}-trouble">
<h3>${D.esc(T.title)}</h3>
<p>${say(T.intro)}</p>
<ol class="qa">
${Object.entries(T.list).map(([k, [ask, tell]]) => `<li><h4>${D.esc(ask)}</h4><div><p>${say(tell)}</p>${SEEN[k] ? `<div class="shots">${SEEN[k](S)}</div>` : ''}</div></li>`).join('\n')}
</ol>
</section>`;
}

module.exports = { versions, trouble };
