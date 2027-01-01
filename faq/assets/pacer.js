/* The sums of the Pacer Data Field, as in PacerDataFieldView.mc (version 207), and
   the race of the example on the FAQ page. Used by the page and by build.js. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Pacer = factory();
})(this, function () {
  'use strict';

  /* Nobody runs at one pace, and the pace of the moment is not the average. So each leg of an
     example has a pace, the one its text tells, and `by`: how many seconds above or below it
     the runner goes, in stretches of the same length. Each `by` adds up to zero, so at the end
     of the leg the time and the average are the ones of its pace. */
  function race(r) {
    var from = 0;
    r.plan = r.legs;
    r.legs = [];
    r.plan.forEach(function (leg) {
      leg.by.forEach(function (more, i) {
        r.legs.push({ to: i + 1 < leg.by.length ? from + (leg.to - from) * (i + 1) / leg.by.length : leg.to, pace: leg.pace + more });
      });
      from = leg.to;
    });
    return r;
  }

  /* 10 km in 50:00. The first half at 5:12 per km, the second at 4:40. */
  var RACE = race({
    distance: 10, target: 3000,
    legs: [
      { to: 5, pace: 312, by: [2, -7, 10, -5, -12, 9, -8, 12, -9, 8] },
      { to: 8, pace: 280, by: [-6, 8, -9, 5, -5, 7] },
      { to: 10, pace: 280, by: [-7, 6, -4, 5] }
    ]
  });

  /* The app cuts the decimals off. The little extra keeps 4:48 from turning into
     4:47 because of the way a computer keeps 287.99999. */
  function whole(x) { return Math.floor(x + 1e-6); }
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function time(s) {
    s = whole(s);
    var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60);
    return h ? h + ':' + two(m) + ':' + two(s % 60) : m + ':' + two(s % 60);
  }
  function pace(s) { return time(whole(s) % 3600) + '/km'; }
  function left(km) {
    var m = Math.round(km * 1000);
    if (m % 1000 === 0) return m / 1000 + 'km';
    return (m % 100 === 0 ? (m / 1000).toFixed(1) : (m / 1000).toFixed(2)) + 'km';
  }

  function elapsed(km, race) {
    var t = 0, from = 0;
    race.legs.forEach(function (leg) {
      if (km > from) t += (Math.min(km, leg.to) - from) * leg.pace;
      from = leg.to;
    });
    return t;
  }

  /* What the field shows after so many km. */
  function screen(km, race) {
    race = race || RACE;
    km = Math.max(0, Math.min(race.distance, km));
    var t = elapsed(km, race), done = km >= race.distance, rest = race.distance - km;
    var now = race.legs.filter(function (leg) { return km <= leg.to; })[0].pace;
    var avg = km > 0 ? t / km : now, eta = avg * race.distance, gap = eta - race.target;
    if (Math.abs(gap) < 1e-6) gap = 0;
    return {
      done: done,
      dist: km.toFixed(2) + ' km',
      avg: pace(avg),
      now: pace(now),
      left: left(done ? race.distance : rest),
      eta: time(eta),
      need: pace(done ? avg : t < race.target ? (race.target - t) / rest : 0),
      gap: (gap < 0 ? '-' : '+') + time(Math.abs(gap)),
      ahead: gap <= 0,
      time: time(t)
    };
  }

  /* The heart rate of the example, and where the app draws it: five zones of 60
     degrees, clockwise from the lower left, open at the bottom. It stays between 156 and 158, where the
     mark covers no other number. */
  var ZONES = [95, 114, 133, 152, 171, 190];
  var DIM = ['#555555', '#1F5A8A', '#1E5C23', '#6B4310', '#6B1A1A'];
  var BRIGHT = ['#AAAAAA', '#2E9BE6', '#35B844', '#FF9A1F', '#E53935'];
  function pulse(bpm) {
    var z = 0;
    while (z < 4 && bpm >= ZONES[z + 1]) z++;
    return { bpm: bpm, zone: z, angle: 240 - 60 * (z + (bpm - ZONES[z]) / (ZONES[z + 1] - ZONES[z])) };
  }
  function heart(km) { return pulse(Math.round(156 + km * 0.2)); }

  /* The moments of the race: from km, to km, how long it takes here, and the numbers it is about. */
  var MOMENTS = [[0, 5, 10000, 'own'], [5, 5, 5500, 'need'], [5, 8, 7500, 'gap'], [8, 8, 3500, 'gap'], [8, 10, 5500, 'left'], [10, 10, 7000, '']];

  /* What faq.js writes in the drawing after so many km: texts, attributes and what is not there.
     The field changes between average and instant every two seconds. */
  function view(km, clock, words) {
    var v = screen(km), instant = Math.floor(clock / 2000) % 2 === 1;
    return {
      km: v.dist,
      text: { dist: v.dist, who: instant ? words.now : words.avg, own: instant ? v.now : v.avg, left: v.left, eta: v.eta, need: v.need, gap: v.gap, time: v.time },
      set: { box: { fill: v.ahead ? '#00FF00' : '#FF0000' } },
      off: {},
      heart: heart(km)
    };
  }

  return {
    RACE: RACE, MOMENTS: MOMENTS, START: 1, STILL: 5, DIM: DIM, BRIGHT: BRIGHT,
    race: race, screen: screen, heart: heart, pulse: pulse, view: view, elapsed: elapsed, time: time, whole: whole
  };
});
