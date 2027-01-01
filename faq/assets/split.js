/* The sums of Split Pacer Pro, as in SplitPacerProView.mc (version 106, but the finish as in
   107), and the race of its example on the FAQ page. Used by the page and by build.js. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./pacer.js'));
  else root.Split = factory(root.Pacer);
})(this, function (Pacer) {
  'use strict';

  /* 10 km in 50:00, passing 3 km at 15:00 and 6 km at 30:00. A fast start, a climb, a descent. */
  var RACE = Pacer.race({
    distance: 10, target: 3000,
    splits: [{ at: 3, target: 900 }, { at: 6, target: 1800 }],
    legs: [
      { to: 3, pace: 295, by: [-6, 4, -8, 5, -3, 8] },
      { to: 4.5, pace: 325, by: [-9, 6, 3] },
      { to: 6, pace: 325, by: [-5, 9, -4] },
      { to: 9, pace: 280, by: [-6, 4, -7, 5, -5, 9] },
      { to: 10, pace: 280, by: [-8, 9, -6, 5] }
    ]
  });
  /* The road of the drawing, from 0 to 1: flat, up to the second split, and down again. */
  function road(km) {
    var x = km <= 3 ? 0 : km <= 6 ? (km - 3) / 3 : (10 - km) / 4;
    return x * x * (3 - 2 * x);
  }

  var whole = Pacer.whole, time = Pacer.time, GREEN = '#00CC00', RED = '#FF0000';
  function offset(s) { return (s < 0 ? '-' : '+') + time(Math.abs(s)); }
  function pace(s) { return s === null ? '--' : time(Math.max(0, Math.min(5999, s))) + '/km'; }

  /* One target of the field after so many km: the time it predicts there, the pace it asks
     for, how far from the goal, and if it is done. Everything is cut to whole seconds.
     There is no pace to ask for (null, "--" on the screen, your pace in red) only when the
     goal is out of reach. Done in time, it keeps the pace of the goal, and yours is green. */
  function look(goal, km, race) {
    var t = Pacer.elapsed(km, race), m = whole(km * 1000), end = goal.at * 1000;
    if (m >= end) {
      var there = whole(Pacer.elapsed(goal.at, race));
      return { at: goal.at, done: true, eta: there, gap: there - goal.target, need: there <= goal.target ? whole(goal.target / goal.at) : null };
    }
    if (!m) return { at: goal.at, done: false, eta: goal.target, gap: 0, need: whole(goal.target / goal.at) };
    var eta = whole(goal.at * t / km), rest = goal.target - whole(t);
    return { at: goal.at, done: false, eta: eta, gap: eta - goal.target, need: rest > 0 ? whole(1000 * rest / (end - m)) : null };
  }

  /* What the field shows after so many km. */
  function screen(km, race) {
    race = race || RACE;
    km = Math.max(0, Math.min(race.distance, km));
    var finish = look({ at: race.distance, target: race.target }, km, race);
    var all = race.splits.map(function (s) { return look(s, km, race); });
    var next = all.filter(function (s) { return !s.done; })[0] || finish;
    var last = all.filter(function (s) { return s.done; }).pop();
    var from = race.splits.reduce(function (a, s) { return s.at < next.at ? s.at : a; }, 0);
    var now = race.legs.filter(function (leg) { return km <= leg.to; })[0].pace;
    return {
      done: finish.done,
      seg: from + 'km -> ' + next.at + 'km',
      last: last ? last.at + 'km | ' + time(last.eta) + ' | ' + offset(last.gap) : '',
      gap: offset(next.gap), ahead: next.gap <= 0,
      need: pace(next.need),
      now: pace(now), fast: next.need !== null && (next.done || now <= next.need),
      eta: time(next.eta),
      time: time(Pacer.elapsed(km, race)),
      dist: km.toFixed(2) + 'km',
      part: (km - from) / (next.at - from),
      /* The finish has lines of its own only while a split is on the screen. */
      finish: next === finish ? null : { dist: race.distance + 'km', need: pace(finish.need), gap: offset(finish.gap), eta: time(finish.eta) }
    };
  }

  /* The heart rate goes up with the climb. From 164 to 169, its mark covers no number. */
  function heart(km) { return Pacer.pulse(Math.round(164 + 5 * road(km))); }

  /* The moments of the race: from km, to km, how long it takes here, and the numbers it is about. */
  var MOMENTS = [
    [0, 3, 6500, 'now'], [3, 3, 5000, 'seg last'], [3, 6, 9000, 'gap'], [6, 6, 6500, 'need'],
    [6, 9, 7500, 'gap'], [9, 10, 5000, 'gap'], [10, 10, 7000, 'gap time']
  ];

  function view(km) {
    var v = screen(km), f = v.finish || { dist: '', need: '', gap: '', eta: '' };
    return {
      km: v.dist,
      text: { seg: v.seg, last: v.last, gap: v.gap, need: v.need, now: v.now, eta: v.eta, time: v.time, dist: v.dist, fdist: f.dist, fneed: f.need, fgap: f.gap, feta: f.eta },
      set: { gap: { fill: v.ahead ? GREEN : RED }, now: { fill: v.fast ? GREEN : RED }, bar: { width: (155.5 * v.part).toFixed(1) } },
      off: { finish: !v.finish },
      heart: heart(km)
    };
  }

  return { RACE: RACE, MOMENTS: MOMENTS, START: 2, STILL: 4.5, GREEN: GREEN, RED: RED, screen: screen, heart: heart, road: road, view: view };
});
