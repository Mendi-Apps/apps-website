/* The match day of the Football Matches example on the FAQ page: what its watch face shows
   at each minute, by the rules of FootballMatchesView.mc. The teams, the league and the
   players are made up. Used by the page and by build.js. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Match = factory();
})(this, function () {
  'use strict';
  /* Everything is in minutes after 15:00, where the example begins. */
  var FROM = 15 * 60, SOON = 30, KICK = 60, HALF = 105, SECOND = 120, END = 165, GONE = 195, LAST = 210;
  /* News comes every 5 minutes, so a goal shows up on the first of them after it. */
  var GOALS = [
    { seen: 25, home: 1, away: 0, who: 'Costa', at: 23 },
    { seen: 60, home: 1, away: 1, who: 'Reed', at: 58 },
    { seen: 85, home: 2, away: 1, who: 'Costa', at: 81 }
  ];
  var RACE = { distance: LAST, legs: [{ to: LAST, pace: 1 }] };
  /* from, to, how long it takes on the page, what to look at */
  var MOMENTS = [
    [0, SOON, 4200, 'next'],
    [SOON, KICK, 4600, 'tag minute'],
    [KICK, HALF, 7000, 'minute goal'],
    [HALF, SECOND, 3000, 'state'],
    [SECOND, END, 7600, 'score goal'],
    [END, GONE, 4000, 'state score'],
    [GONE, LAST, 4600, 'previous']
  ];

  function two(n) { return (n < 10 ? '0' : '') + n; }
  function clock(m) { var t = FROM + Math.floor(m); return two(Math.floor(t / 60)) + ':' + two(t % 60); }
  /* The minute of play, as it is written: the first one is 1. */
  function minute(m) {
    if (m < HALF) return Math.min(45, Math.floor(m - KICK + 1e-6) + 1);
    return Math.min(90, 45 + Math.floor(m - SECOND + 1e-6) + 1);
  }
  function screen(m, w) {
    m = Math.max(0, Math.min(LAST, m));
    var playing = m >= KICK && m < END, still = m >= HALF && m < SECOND;
    var v = { clock: clock(m), first: m < SOON, card: m >= SOON && m < GONE, after: m >= GONE, tags: m < END, live: playing, minute: '', goal: null, home: 0, away: 0 };
    var now = m >= END ? 90 : m >= HALF && m < SECOND ? 45 : playing ? minute(m) : 0;
    GOALS.forEach(function (g) { if (now >= g.seen) { v.home = g.home; v.away = g.away; v.goal = g; } });
    if (m < KICK) { v.minute = Math.ceil(KICK - m - 1e-6) + 'M'; v.state = w.kickoff + ' ' + clock(KICK); }
    else if (playing) { v.minute = still ? '' : now + '\''; v.state = w.league + ' · ' + (still ? w.half : m < HALF ? w.first : w.second); }
    else { v.state = w.end; v.goal = null; }
    return v;
  }
  function view(m, _, w) {
    var v = screen(m, w), t = v.clock;
    return {
      km: t,
      text: {
        clock1: t, clock2: t, clock3: t, live: v.live ? w.live : w.soon, minute: v.minute, state: v.state,
        score: v.home + '–' + v.away, who: v.goal ? v.goal.who + ' ' + v.goal.at + '\'' : ''
      },
      set: { live: { fill: v.live ? '#CA5551' : '#259ED6' }, dot: { fill: v.live ? '#CA5551' : '#259ED6' } },
      off: { first: !v.first, card: !v.card, after: !v.after, tags: !v.tags, score: m < KICK, vs: m >= KICK, goal: !v.goal }
    };
  }

  return { RACE: RACE, MOMENTS: MOMENTS, START: 4, STILL: 160, KICK: KICK, HALF: HALF, END: END, GONE: GONE, clock: clock, screen: screen, view: view };
});
