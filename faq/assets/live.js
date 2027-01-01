/* The sums of the three apps with a grid of targets, as in their *View.mc files, and the
   activity of each example on the FAQ page. Used by the page and by build.js:
     LiveTime     Live Time Predictor
     LivePremium  Live Predictor Premium
     LiveGoals    Live Pace Speed Calculator */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./pacer.js'));
  else { var all = factory(root.Pacer), k; for (k in all) root[k] = all[k]; }
})(this, function (Pacer) {
  'use strict';
  var whole = Pacer.whole, time = Pacer.time, elapsed = Pacer.elapsed;
  var GREEN = '#00FF00', RED = '#FF0000', WHITE = '#fff';

  function pace(s) { return time(whole(s) % 3600) + '/km'; }
  function clamp(km, race) { return Math.max(0, Math.min(race.distance, km)); }
  function now(km, race) { return race.legs.filter(function (leg) { return km <= leg.to; })[0].pace; }
  /* How a target is called on the screen: 5km, 21.1km, 30:00. */
  function name(goal) { return goal.km ? (goal.km % 1 ? goal.km.toFixed(1) : goal.km) + 'km' : time(goal.secs); }
  /* How far the runner is after so many seconds. */
  function reached(secs, race) {
    var t = 0, from = 0, km = null;
    race.legs.forEach(function (leg) {
      var more = (leg.to - from) * leg.pace;
      if (km === null && secs <= t + more) km = from + (secs - t) / leg.pace;
      t += more; from = leg.to;
    });
    return km;
  }
  /* The colour of the pace: faster than the average, slower, or the same (as at the start). */
  function moving(km, race) {
    var more = km > 0 ? now(km, race) - elapsed(km, race) / km : 0;
    return Math.abs(more) < 1e-6 ? WHITE : more < 0 ? GREEN : RED;
  }

  /* A target of the two predictors after so many km. A distance shows the time it will take at
     the average pace; a time shows how far that pace goes. Done, both lines stay as they were. */
  function look(goal, km, race) {
    var t = elapsed(km, race), avg = km > 0 ? t / km : now(0, race);
    if (goal.km) {
      if (km >= goal.km - 1e-9) return { name: name(goal), value: time(elapsed(goal.km, race)), done: true };
      return { name: name(goal), value: time(goal.km * avg), done: false };
    }
    if (t >= goal.secs - 1e-6) return { name: name(goal), value: reached(goal.secs, race).toFixed(2) + 'km', done: true };
    return { name: name(goal), value: (goal.secs / avg).toFixed(2) + 'km', done: false };
  }
  function predictor(race) {
    return function (km) {
      km = clamp(km, race);
      var t = elapsed(km, race), avg = km > 0 ? t / km : now(0, race);
      return {
        dist: km.toFixed(2) + ' km', time: time(t),
        pace: pace(avg), now: pace(now(km, race)), color: moving(km, race),
        goals: race.goals.map(function (g) {
          var v = look(g, km, race);
          return { name: v.name, value: v.value, color: v.done ? GREEN : WHITE };
        })
      };
    };
  }
  /* What faq.js writes in the drawing. `who` is the word above the pace. */
  function paint(v, who, own) {
    var text = { dist: v.dist, time: v.time, own: own }, set = { own: { fill: v.color }, who: { fill: v.color } };
    if (who !== null) text.who = who;
    v.goals.forEach(function (g, i) {
      text['n' + (i + 1)] = g.name; text['v' + (i + 1)] = g.value;
      set['n' + (i + 1)] = set['v' + (i + 1)] = { fill: g.color };
    });
    return { km: v.dist, text: text, set: set, off: {}, heart: null };
  }

  /* ---------- Live Time Predictor: 10 km with the five distances it comes with ---------- */

  var TIME = Pacer.race({
    distance: 10, goals: [{ km: 5 }, { km: 10 }, { km: 15 }, { km: 21.097 }, { km: 42.195 }],
    legs: [
      { to: 1, pace: 320, by: [3, -11, 8] },
      { to: 3, pace: 335, by: [7, -18, 10, -20, 9, 12] },
      { to: 5, pace: 300, by: [-7, 9, -10, 8] },
      { to: 6, pace: 300, by: [-8, 8] },
      { to: 7.5, pace: 300, by: [-9, 7, 2] },
      { to: 10, pace: 300, by: [-6, 7, -9, 6, 2] }
    ]
  });
  var timeScreen = predictor(TIME);
  /* The word "Pace" is the app's own, in every language. */
  var LiveTime = {
    RACE: TIME, START: 3, STILL: 6, screen: timeScreen,
    /* from km, to km, how long it takes here, and the numbers it is about */
    MOMENTS: [[0, 3, 7500, 'g2'], [3, 5, 6000, 'g1 g2 g3 g4 g5'], [5, 5, 5000, 'g1'], [5, 7.5, 6500, 'g2'], [7.5, 7.5, 5000, 'g2'], [7.5, 10, 6000, 'g2'], [10, 10, 7000, 'g2']],
    view: function (km) { var v = timeScreen(km); return paint(v, null, v.pace); }
  };

  /* ---------- Live Predictor Premium: two distances and a time ---------- */

  var PREMIUM = Pacer.race({
    distance: 10, goals: [{ km: 5 }, { secs: 1800 }, { km: 10 }],
    legs: [
      { to: 1, pace: 305, by: [4, -9, 5] },
      { to: 4, pace: 325, by: [-8, 7, -14, 9, -11, 5, 12] },
      { to: 5, pace: 290, by: [-8, 10, -2] },
      { to: 5.4, pace: 290, by: [6, -6] },
      { to: 5 + 230 / 290, pace: 290, by: [-7, 7] },  /* 30 minutes */
      { to: 10, pace: 290, by: [-9, 6, -7, 9, -8, 5, -4, 8] }
    ]
  });
  var HALF = reached(1800, PREMIUM);
  var premiumScreen = predictor(PREMIUM);
  var LivePremium = {
    RACE: PREMIUM, START: 3, STILL: 5.4, screen: premiumScreen, HALF: HALF,
    MOMENTS: [[0, 4, 8000, 'g3'], [4, 5, 5000, 'g1 g2 g3'], [5, 5, 5000, 'g1'], [5, HALF, 5500, 'g2'], [HALF, HALF, 5000, 'g2'], [HALF, 10, 7000, 'g3'], [10, 10, 7000, 'g1 g2 g3']],
    view: function (km, clock, words) { var v = premiumScreen(km); return paint(v, words.avg || '', v.pace); }
  };

  /* ---------- Live Pace Speed Calculator: 10 km with three goals ---------- */

  var GOALS = Pacer.race({
    distance: 10, goals: [{ km: 5, secs: 1560 }, { km: 10, secs: 3120 }, { km: 10, secs: 3000 }],
    legs: [
      { to: 3, pace: 320, by: [5, -5, 9, -7, 6, -8] },
      { to: 5, pace: 290, by: [-3, 1, -1, 1, 1, 1] },
      { to: 7, pace: 306, by: [6, -8, 7, -5] },
      { to: 5 + 1460 / 306, pace: 306, by: [-6, 8, -9, 5, -7, 9] },  /* 50 minutes */
      { to: 10, pace: 306, by: [0] }
    ]
  });
  var LATE = reached(3000, GOALS);
  /* A goal is a distance and a time. It shows the pace that still gets there: white if the pace
     of the moment is enough, red if not. It ends green when the distance comes first, with the
     time it took, and red when the time is up first, with the distance covered. */
  function goal(g, km, race) {
    var t = elapsed(km, race), there = elapsed(g.km, race), late = there > g.secs;
    if (late && t >= g.secs - 1e-6) return { km: time(g.secs), secs: time(g.secs), value: reached(g.secs, race).toFixed(2) + ' km', color: RED, done: true };
    if (!late && km >= g.km - 1e-9) return { km: g.km + 'km', secs: g.km + 'km', value: time(there), color: GREEN, done: true };
    var need = (g.secs - t) / (g.km - km);
    return { km: g.km + 'km', secs: time(g.secs), value: pace(need), need: whole(need), color: now(km, race) <= need ? WHITE : RED, done: false };
  }
  function goalsScreen(km) {
    km = clamp(km, GOALS);
    var t = elapsed(km, GOALS), avg = km > 0 ? t / km : now(0, GOALS);
    return {
      dist: km.toFixed(2) + ' km', time: time(t),
      pace: pace(avg), now: pace(now(km, GOALS)), color: now(km, GOALS) <= avg + 1e-6 ? WHITE : RED,
      goals: GOALS.goals.map(function (g) { return goal(g, km, GOALS); })
    };
  }
  var LiveGoals = {
    RACE: GOALS, START: 3, STILL: 7, screen: goalsScreen, LATE: LATE,
    MOMENTS: [[0, 3, 8000, 'g1 g2 g3'], [3, 5, 6500, 'g1 g2 g3'], [5, 5, 5500, 'g1'], [5, LATE, 11000, 'g2 g3'], [LATE, LATE, 6000, 'g3'], [LATE, 10, 3500, 'g2'], [10, 10, 7000, 'g1 g2 g3']],
    /* Every three seconds the names go from the distance to the time, and the pace from the
       average to the one of the moment. */
    view: function (km, clock, words) {
      var v = goalsScreen(km), other = Math.floor(clock / 3000) % 2 === 1;
      v.goals.forEach(function (g) { g.name = other ? g.secs : g.km; });
      return paint(v, (other ? words.now : words.avg) || '', other ? v.now : v.pace);
    }
  };

  return { LiveTime: LiveTime, LivePremium: LivePremium, LiveGoals: LiveGoals };
});
