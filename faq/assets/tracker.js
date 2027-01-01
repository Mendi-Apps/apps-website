/* What the followers of the Tracker Data Field see during the example of the FAQ page: the
   numbers the watch sends every 5 minutes (TrackerDataFieldView.mc), written as the page
   /tracker/ writes them. Used by the page and by build.js. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./pacer.js'));
  else root.Tracker = factory(root.Pacer);
})(this, function (Pacer) {
  'use strict';
  var EVERY = 300;  /* seconds from one update to the next */
  /* 10 km on a Sunday morning, from 7:00. The first 4 km at 5:15 per km, then 4:55. */
  var RACE = { distance: 10, start: Date.UTC(2027, 0, 10, 7), legs: [{ to: 4, pace: 315 }, { to: 10, pace: 295 }] };
  var END = Pacer.elapsed(RACE.distance, RACE);

  function at(secs) {
    var t = 0, from = 0, km = RACE.distance;
    RACE.legs.some(function (leg) {
      var more = (leg.to - from) * leg.pace;
      if (secs <= t + more) { km = from + (secs - t) / leg.pace; return true; }
      t += more; from = leg.to;
      return false;
    });
    return km;
  }
  function number(x, digits, lang) {
    return new Intl.NumberFormat(lang, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(x);
  }

  /* What is on the page when the runner is at so many km: the last update, not the moment.
     At the finish it is the update after it, with the activity stopped. */
  function screen(km, lang) {
    km = Math.max(0, Math.min(RACE.distance, km));
    var t = Pacer.elapsed(km, RACE), done = km >= RACE.distance;
    var sent = done ? END : Math.floor((t + 1e-6) / EVERY) * EVERY, far = at(sent), next = (Math.floor(END / EVERY) + 1) * EVERY;
    return {
      sent: sent, done: done,
      left: Pacer.time(done ? EVERY : EVERY - (t - sent)),
      clock: RACE.start + (done ? next : sent) * 1000,
      elapsed: Pacer.time(sent),
      pace: Pacer.time(far ? sent / far : 0) + '/km',
      speed: number(sent ? far / sent * 3600 : 0, 1, lang) + ' km/h',
      dist: number(far, 2, lang) + ' km',
      heart: Math.round(158 - 38 * Math.exp(-sent / 420)) + ' bpm',
      laps: String(Math.min(RACE.distance, 1 + Math.floor(far + 1e-6)))
    };
  }
  /* The day and the time of the watch, in two lines. */
  function clock(ms, lang) {
    function format(o) { o.timeZone = 'UTC'; return new Intl.DateTimeFormat(lang, o).format(new Date(ms)); }
    var hour = format({ hour: '2-digit', minute: '2-digit', second: '2-digit' });
    var all = format({ year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' });
    return [all.slice(0, all.lastIndexOf(hour)).trim(), hour];
  }

  var FIRST = at(300), LATER = at(1500);
  return {
    RACE: RACE, EVERY: EVERY, START: 3, STILL: LATER, FIRST: FIRST, screen: screen, clock: clock,
    /* from km, to km, how long it takes here, and the numbers it is about */
    MOMENTS: [[0, FIRST, 6000, ''], [FIRST, FIRST, 5500, 'elapsed dist'], [FIRST, LATER, 9000, 'next'], [LATER, LATER, 6000, 'pace'], [LATER, 10, 9000, 'next'], [10, 10, 7000, 'elapsed dist status']],
    /* `words` are the ones of /tracker/ in the language of the page: the countdown, and the language. */
    view: function (km, _, words) {
      var v = screen(km, words.lang), c = clock(v.clock, words.lang);
      return {
        km: km.toFixed(2) + ' km',
        text: {
          next: words.next.replace('{time}', v.left), clock: c[1], elapsed: v.elapsed, pace: v.pace, speed: v.speed,
          dist: v.dist, heart: v.heart, laps: v.laps
        },
        /* These two can take more than one line, so the drawing has them ready. */
        day: c[0], set: {}, off: { recording: v.done, stopped: !v.done }, heart: null
      };
    }
  };
});
