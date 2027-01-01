/* What moves on the FAQ. The drawings are in the page already; this file changes the
   scene, the numbers and what is lit. Nothing moves out of sight, and nothing starts by
   itself for who asked their device for less movement: they press play. */
(function () {
  'use strict';
  var P = window.Pacer;
  var words = JSON.parse(document.getElementById('words').textContent);
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var each = function (list, f) { Array.prototype.forEach.call(list, f); };

  /* ---------- play, pause and only while on the screen ---------- */

  var players = [], before = 0, asked = false;
  function loop(now) {
    asked = false;
    var step = Math.min(100, now - before);
    before = now;
    players.forEach(function (p) { if (p.plays && p.seen) p.tick(step); });
    wake();
  }
  function wake() {
    if (asked || !players.some(function (p) { return p.plays && p.seen; })) return;
    asked = true;
    requestAnimationFrame(loop);
  }
  var watcher = 'IntersectionObserver' in window && new IntersectionObserver(function (list) {
    list.forEach(function (e) {
      players.forEach(function (p) { if (p.el === e.target) { p.seen = e.isIntersecting; show(p); } });
    });
    wake();
  }, { threshold: 0.35 });
  function show(p) {
    p.el.classList.toggle('playing', p.plays && p.seen);
    if (!p.button) return;
    p.button.classList.toggle('stops', p.plays);
    p.button.setAttribute('aria-label', p.plays ? words.pause : words.play);
  }
  function player(el, tick) {
    var p = { el: el, tick: tick, plays: !calm, seen: !watcher, button: el.querySelector('[data-toggle]') };
    if (p.button) {
      p.button.hidden = false;
      p.button.addEventListener('click', function () { p.set(!p.plays); });
    }
    p.set = function (on) { p.plays = on; show(p); wake(); };
    players.push(p);
    if (watcher) watcher.observe(el);
    show(p);
    wake();
    return p;
  }

  /* ---------- drawings made of scenes ---------- */

  function inside(list, n) {
    return list.split(',').some(function (part) {
      var r = part.split('-').map(Number);
      return n >= r[0] && n <= (r.length > 1 ? r[1] : r[0]);
    });
  }
  each(document.querySelectorAll('[data-scenes]'), function (figure) {
    var times = figure.dataset.scenes.split(',').map(Number);
    var all = figure.closest('.step') || figure;
    var there = all.querySelectorAll('[data-on]'), lit = all.querySelectorAll('[data-lit]'), moves = all.querySelectorAll('[data-move]');
    var scene = -1, spent = 0;
    function go(n) {
      scene = n;
      each(there, function (g) { g.classList.toggle('off', !inside(g.dataset.on, n)); });
      each(lit, function (g) { g.classList.toggle('lit', inside(g.dataset.lit, n)); });
      each(moves, function (g) {
        var to = g.dataset.move.split(';').map(function (m) { return m.split(':'); }).filter(function (m) { return +m[0] <= n; }).pop()[1].split(' ');
        g.style.transform = 'translate(' + to[0] + 'px,' + to[1] + 'px)';
      });
    }
    player(figure, function (ms) {
      if (scene < 0) return go(0);
      spent += ms;
      if (spent < times[scene]) return;
      spent -= times[scene];
      go((scene + 1) % times.length);
    });
  });

  /* ---------- the race ---------- */

  /* data-sums says whose race it is: the name of what pacer.js, split.js, live.js or tracker.js makes. */
  each(document.querySelectorAll('.race'), function (race) {
    var app = window[race.dataset.sums], PARTS = app.MOMENTS;
    var svg = race.querySelector('.watch'), slider = race.querySelector('input'), track = race.querySelector('.track');
    var lines = race.querySelectorAll('.says p'), part = app.START, spent = 0, clock = 0, last = {};
    var k = {};
    each(svg.querySelectorAll('[data-k]'), function (el) { k[el.dataset.k] = el; });
    function put(name, text) { if (last[name] !== text) { last[name] = text; k[name].textContent = text; } }

    function draw(km) {
      var v = app.view(km, clock, race.dataset), h = v.heart, name, a;
      for (name in v.text) put(name, v.text[name]);
      for (name in v.set) for (a in v.set[name]) k[name].setAttribute(a, v.set[name][a]);
      for (name in v.off) k[name].classList.toggle('off', v.off[name]);
      if (h) {  /* the arc of the heart rate, in the apps that have it */
        put('bpm', String(h.bpm));
        a = h.angle * Math.PI / 180;
        k.bubble.setAttribute('transform', 'translate(' + (94.5 * Math.cos(a)).toFixed(2) + ' ' + (-94.5 * Math.sin(a)).toFixed(2) + ')');
        k.bubble.firstElementChild.setAttribute('fill', P.BRIGHT[h.zone]);
        each(svg.querySelectorAll('[data-zone]'), function (z, i) { z.setAttribute('stroke', i === h.zone ? P.BRIGHT[i] : P.DIM[i]); });
      }
      if (last.part !== part) {
        last.part = part;
        each(lines, function (line, i) { line.classList.toggle('off', i !== part); });
        each(svg.querySelectorAll('[data-cell]'), function (c) { c.classList.toggle('on', PARTS[part][3].split(' ').indexOf(c.dataset.cell) >= 0); });
        race.classList.toggle('stopped', PARTS[part][0] === PARTS[part][1]);
        race.classList.toggle('fast', pace(part) < pace(0));
        race.classList.toggle('done', part === PARTS.length - 1);
      }
      track.style.setProperty('--p', km / app.RACE.distance);
      if (app.road) track.style.setProperty('--h', app.road(km).toFixed(3));
      slider.value = km;
      slider.setAttribute('aria-valuetext', v.km);
    }
    /* How fast the example goes in that moment. */
    function pace(n) { return app.RACE.legs.filter(function (leg) { return PARTS[n][1] <= leg.to; })[0].pace; }
    function here() {
      var p = PARTS[part];
      return p[0] + (p[1] - p[0]) * Math.min(1, spent / p[2]);
    }
    var started = false;
    var p = player(race, function (ms) {
      if (!started) { started = true; part = 0; spent = 0; clock = 0; }
      else { spent += ms; clock += ms; }
      if (spent >= PARTS[part][2]) { spent = 0; part = (part + 1) % PARTS.length; }
      draw(here());
    });

    slider.disabled = false;
    slider.addEventListener('input', function () {
      var km = +slider.value;
      started = true;
      PARTS.some(function (x, i) {
        if (!(km < x[1] || (km === x[0] && x[0] === x[1]))) return false;
        part = i;
        spent = x[1] > x[0] ? (km - x[0]) / (x[1] - x[0]) * x[2] : 0;
        return true;
      });
      p.set(false);
      draw(km);
    });
    var again = race.querySelector('[data-again]');
    again.hidden = false;
    again.addEventListener('click', function () { started = false; p.set(true); });
    draw(app.STILL);
  });

  /* ---------- what each number tells ---------- */

  each(document.querySelectorAll('.parts'), function (box) {
    var svg = box.querySelector('.watch'), stay = box.querySelector('.stay');
    var buttons = box.querySelectorAll('[data-part]'), list = box.querySelector('ol');
    var narrow = matchMedia('(max-width: 759px)'), chosen = -1, spent = 0;
    function pick(n) {
      if (n === chosen) return;
      chosen = n;
      var about = buttons[n].dataset.part.split(' ');
      svg.classList.add('picked');
      each(buttons, function (b, i) { b.setAttribute('aria-pressed', i === n); });
      each(svg.querySelectorAll('[data-cell]'), function (c) { c.classList.toggle('on', about.indexOf(c.dataset.cell) >= 0); });
    }
    /* Side by side, it goes through the numbers by itself until someone picks one. */
    var p = player(box, function (ms) {
      if (narrow.matches) return;
      spent += ms;
      if (chosen < 0 || spent > 3200) { spent = 0; pick((chosen + 1) % buttons.length); }
    });
    each(buttons, function (b, i) {
      b.addEventListener('click', function () { p.set(false); pick(i); });
    });
    /* On a phone the watch stays on top, and the number being read lights up. */
    var waiting = false;
    function follow() {
      waiting = false;
      if (!narrow.matches || !box.offsetHeight) return;  /* no height: its answer is closed */
      var top = stay.getBoundingClientRect().bottom, r = list.getBoundingClientRect();
      if (r.top > innerHeight || r.bottom < top) return;
      var line = top + (innerHeight - top) * 0.3, n = 0;
      each(buttons, function (b, i) { if (b.getBoundingClientRect().top <= line) n = i; });
      pick(n);
    }
    addEventListener('scroll', function () { if (!waiting) { waiting = true; requestAnimationFrame(follow); } }, { passive: true });
  });

  /* ---------- the questions ---------- */

  /* The browser opens and closes them by itself, one at a time. This keeps the one pressed
     where it was, although a long answer closes above it, brings it up when it is low on the
     screen, and puts it in the address, so the link copied from there opens it. */
  var questions = document.querySelectorAll('.q'), root = document.documentElement;
  /* Where an answer begins. Its question may be lower than that, while it stays on top. */
  function start(q) { return q.getBoundingClientRect().top; }
  function only(chosen) {
    each(questions, function (q) { if (q !== chosen) q.open = false; });
    if (chosen) chosen.open = true;
    room();
  }
  /* The watch that follows the reader and the links inside an answer stop below the question. */
  function room() {
    each(questions, function (q) { if (q.open) root.style.setProperty('--head', q.firstElementChild.offsetHeight + 'px'); });
  }
  function move(by, how) { if (by) scrollBy({ top: by, behavior: how || 'instant' }); }
  function address(hash) { try { history.replaceState(null, '', location.pathname + location.search + hash); } catch (e) { /* inside check.html there is none */ } }
  each(questions, function (q) {
    var question = q.firstElementChild, answer = q.lastElementChild;
    question.addEventListener('click', function (e) {
      e.preventDefault();
      var was = Math.max(0, question.getBoundingClientRect().top);  /* 0: pressed from outside the screen, as a screen reader can */
      only(q.open ? null : q);
      move(start(q) - was);
      if (q.open && start(q) > innerHeight * 0.45) move(start(q), calm ? 'instant' : 'smooth');
      address(q.open ? '#' + answer.id : '');
    });
    /* A browser that does not know they share a name, or that opened one to show what was searched for. */
    q.addEventListener('toggle', function () { if (q.open) only(q); });
  });
  /* #pacer opens the Pacer, and #pacer-goal opens it at that step. */
  function follow() {
    var id = location.hash.slice(1), el = id && document.getElementById(id), q = el && el.closest('.q');
    if (!q) return;
    only(q);
    if (el === q.lastElementChild) move(start(q)); else el.scrollIntoView({ behavior: 'instant' });
  }

  /* They come in the order of their apps on the site, which changes with the figures, by
     the same rule (v2/assets/core.js) and the same cache (v2/assets/v2.js). The page has
     the order of the last known ones. A figure that comes late only moves a question while
     nobody has touched the page. */
  var CACHE = 'v2_metrics', FRESH = 10 * 60e3, touched = false;
  function arrange(rows) {
    var F = JSON.parse(document.getElementById('figures').textContent), all = {}, k;
    for (k in F.snapshot) all[k] = Object.assign({}, F.snapshot[k], { last_week: null, last_users: null });
    var m = window.V2Core.model(F.apps, Object.assign(all, rows), F.config, Date.now());
    var names = m.watch.concat(m.data).map(function (a) { return a.name; });
    /* The question about a whole kind of app comes right before the first app of that kind. One
       about two apps goes where the first of them is, and one about every app stays put. */
    var place = function (q) {
      if (q.dataset.kind) return names.indexOf(m[q.dataset.kind][0].name) - 0.5;
      return Math.min.apply(null, q.dataset.about.split('|').map(function (name) { return names.indexOf(name); }));
    };
    var now = Array.prototype.slice.call(document.querySelectorAll('.q[data-about], .q[data-kind]'));
    var next = now.slice().sort(function (a, b) { return place(a) - place(b); });
    /* Each one stays in its group: the watch faces, the data fields. */
    var groups = now.map(function (q) { return q.parentNode; }).filter(function (g, i, all) { return all.indexOf(g) === i; });
    var move = function () { next.forEach(function (q) { q.parentNode.appendChild(q); }); };
    if (groups.every(function (g) {
      var inside = function (q) { return q.parentNode === g; }, was = now.filter(inside);
      return next.filter(inside).every(function (q, i) { return q === was[i]; });
    })) return;
    if (document.startViewTransition && !calm && document.readyState === 'complete') document.startViewTransition(move); else move();
  }
  function figures() {
    var kept = null;
    try { kept = JSON.parse(sessionStorage.getItem(CACHE)); } catch (e) {}
    if (kept && Date.now() - kept.at < FRESH) return arrange(kept.rows);
    if (window.top !== window || !window.fetch) return;  /* check.html opens hundreds of these */
    ['pointerdown', 'keydown', 'scroll'].forEach(function (e) { addEventListener(e, function () { touched = true; }, { passive: true, once: true }); });
    fetch(JSON.parse(document.getElementById('figures').textContent).api).then(function (r) { return r.json(); }).then(function (rows) {
      if (!Object.keys(rows).some(function (k) { return Number(rows[k].total_downloads) > 0; })) return;
      try { sessionStorage.setItem(CACHE, JSON.stringify({ at: Date.now(), rows: rows })); } catch (e) {}
      if (!touched && !document.querySelector('.q[open]')) arrange(rows);
    }).catch(function () { /* the last known order stays */ });
  }
  if (questions.length > 1 && window.V2Core) figures();

  if (questions.length) {
    follow();
    addEventListener('hashchange', follow);
    addEventListener('resize', room);
    /* The letters can arrive after the page, and then a question takes more or less room. The
       one in the address goes back to its place, unless the reader has already moved. */
    var still = true;
    ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach(function (e) { addEventListener(e, function () { still = false; }, { passive: true, once: true }); });
    if (document.fonts) document.fonts.ready.then(function () { room(); if (still) follow(); });
  }

  /* ---------- store and languages ---------- */

  each(document.querySelectorAll('.get'), function (a) {
    a.addEventListener('click', function () {
      if (typeof gtag !== 'function') return;
      gtag('event', 'ciq_click', { app_name: a.dataset.app, ciq_url: a.href });
      forTheTest(a);
    });
  });

  /* The ABC test of the home page counts who opens the store. Whoever comes here from a
     version of it and opens the store here counts for that version, as on the home page:
     same events, same rules (assets/js/ab.js), with `faq` as the place. Whoever came
     straight here, or opened a version by its link, has no draw and does not count. */
  function kept(store, k) { try { return JSON.parse(window[store].getItem(k)); } catch (e) { return null; } }
  function draw() {
    var d = kept('localStorage', 'mm_ab');
    return d && /^[ABC]$/.test(d.v) && !d.off && !d.out && Math.abs(Date.now() - d.at) < 30 * 60e3 && !kept('sessionStorage', 'mm_ab_see') ? d : null;
  }
  function keepDraw(d) { d.at = Date.now(); try { localStorage.setItem('mm_ab', JSON.stringify(d)); } catch (e) {} }
  function forTheTest(a) {
    var d = draw(), yes = document.cookie.match(/(?:^|; )mm_consent=([^;]*)/);
    if (!d || (yes ? yes[1] : (function () { try { return localStorage.getItem('mm_consent'); } catch (e) {} })()) !== 'granted') return;
    var test = d.own ? 'preview' : d.t, visit = kept('sessionStorage', 'mm_ab_visit');
    if (!visit || visit.test !== [test, d.v, d.n].join(':')) visit = null;
    var v = visit || { secs: 0, depth: 0, clicks: 0, opens: 0 };
    v.clicks++;
    v.opens++;
    var s = v.secs, o = {
      content_group: d.v, group_id: test, character: d.p ? 'after_' + d.p.toLowerCase() : 'first',
      content_id: a.dataset.app, method: a.dataset.method.replace('-', '_'), link_id: 'faq', link_url: a.href, link_domain: a.hostname,
      content_type: s <= 10 ? '0-10' : s <= 30 ? '11-30' : s <= 60 ? '31-60' : s <= 180 ? '61-180' : '181+',
      percent_scrolled: v.depth, seconds: s, clicks: v.clicks, opens: v.opens
    };
    gtag('event', 'ab_store', o);
    if (!d.store) gtag('event', 'ab_convert', o);
    d.store = 1;
    keepDraw(d);
    if (visit) { visit.store = 1; visit.last = Date.now(); try { sessionStorage.setItem('mm_ab_visit', JSON.stringify(visit)); } catch (e) {} }
  }
  /* Reading an answer is still the same visit. */
  if (draw()) keepDraw(draw());

  var menu = document.querySelector('.lang-selector');
  if (menu) {
    var open = function (on) { menu.classList.toggle('open', on); menu.firstElementChild.setAttribute('aria-expanded', on); };
    menu.firstElementChild.addEventListener('click', function (e) { e.stopPropagation(); open(!menu.classList.contains('open')); });
    document.addEventListener('click', function () { open(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') open(false); });
  }
})();
