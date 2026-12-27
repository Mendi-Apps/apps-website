/* The example of the Route Silhouette question on the FAQ page: from the activity to the
   watch face. What the face writes follows BraggerView.mc of the free app. The route is made
   up. Used by the page and by build.js. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Route = factory();
})(this, function () {
  'use strict';
  /* In hundredths of the example: the activity until OUT, saved until SAVED, the wait until THERE. */
  var OUT = 60, SAVED = 70, THERE = 85, LAST = 100;
  var RACE = { distance: LAST, legs: [{ to: LAST, pace: 1 }] };
  var MOMENTS = [
    [0, OUT, 6500, 'recording'],
    [OUT, SAVED, 2600, ''],
    [SAVED, THERE, 5200, 'clock'],
    [THERE, LAST, 5200, 'route dist pace time']
  ];
  var KM = 8.2, SECS = 2706, START = 9 * 3600 + 20 * 60 + 15;
  function two(n) { return (n < 10 ? '0' : '') + n; }
  /* How each of them writes a time: the watch in an activity, and the watch face. */
  function long(s) { s = Math.round(s); return Math.floor(s / 60) + ':' + two(s % 60); }
  function dotted(s) { s = Math.round(s); return two(Math.floor(s / 60)) + '.' + two(s % 60); }
  function pace(s, km) { return long(Math.floor(s / km)); }
  var OLD = { dist: '5.02 km', pace: pace(1732, 5.02), time: dotted(1732) };
  var NEW = { dist: KM.toFixed(2) + ' km', pace: pace(SECS, KM), time: dotted(SECS) };

  function view(p) {
    p = Math.max(0, Math.min(LAST, p));
    var gone = Math.min(1, p / OUT), there = p >= THERE, now = there ? NEW : OLD;
    /* The face comes a minute after the end, and the route a few minutes later. */
    var t = START + SECS + 60 + Math.max(0, p - SAVED) / (THERE - SAVED) * 420;
    return {
      km: (KM * gone).toFixed(2) + ' km',
      text: {
        far: (KM * gone).toFixed(2) + ' km', going: long(SECS * gone),
        clock: two(Math.floor(t / 3600)) + ':' + two(Math.floor(t / 60) % 60) + '.' + two(Math.floor(t) % 60),
        dist: now.dist, pace: now.pace, time: now.time
      },
      off: { recording: p >= OUT, saved: p < OUT || p >= SAVED, face: p < SAVED, old: there, new: !there }
    };
  }
  return { RACE: RACE, MOMENTS: MOMENTS, START: 3, STILL: LAST, OUT: OUT, SAVED: SAVED, THERE: THERE, NEW: NEW, OLD: OLD, view: view };
});
