/*
 * ab.js: the events of the A/B test between the current site and /v2/.
 *
 * One file for both, so the two versions are measured with the same names, the
 * same rules and the same clock. It only runs for a browser in the test (the
 * script at the top of index.html decides) and only while the visitor accepts
 * cookies. The other events of each site go on as they were.
 *
 * Every parameter below is one GA4 can already show in a report:
 *   content_group  the version, `current` or `v2`      group_id   the test
 *   content_id     what: an app, a language, seconds   link_id    where on the page
 *   content_type   the kind of thing                   method     the kind of store link
 * The list of events is in README.md, "The A/B test".
 */
(function () {
  'use strict';

  var T = window.mmAb;
  if (!T) return;

  var SECONDS = [5, 10, 15, 20, 30, 45, 60, 90, 120, 180, 240, 300, 600];
  var DEPTHS = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
  var IDLE = 60 * 1000;         // no sign of the visitor for this long stops the clock
  var VISIT = 30 * 60 * 1000;   // and for this long, the next sign is another visit
  var KEEP = 'mm_ab_visit';

  var body = document.body;
  var root = document.documentElement;
  var on = false, alive = Date.now(), deepest = 0, watched = {}, visit, clock;

  /* ---------- sending ---------- */

  function accepted() {
    var m = document.cookie.match(/(?:^|; )mm_consent=([^;]*)/);
    if (m) return m[1] === 'granted';
    try { return localStorage.getItem('mm_consent') === 'granted'; } catch (e) { return false; }
  }
  function gtag() { window.dataLayer.push(arguments); }
  function send(name, params) {
    gtag('event', 'ab_' + name, Object.assign({ content_group: T.version, group_id: T.test }, params));
  }

  /* Google's script throws events away when many come at once (it has room for about 20
     and gets about 5 back a second), and one fast scroll on a wide screen sends that many
     of the site's own. So what the page notices by itself (depth, time, apps seen) waits
     here until there is room, by a count of everything the page sends. What the visitor
     does (a click, the store, a search) goes out at once. */
  var FULL = 20, BACK = 4, SPARE = 6;
  var line = [], room = FULL, counted = Date.now(), newest;

  function count() {
    var now = Date.now(), all = window.dataLayer, i = all.length;
    room = Math.min(FULL, room + (now - counted) / 1000 * BACK);
    counted = now;
    while (i-- && all[i] !== newest) if (all[i] && all[i][0] === 'event') room--;
    newest = all[all.length - 1];
    room = Math.max(0, room);
  }
  function release(everything) {
    count();
    while (line.length && (everything || room > SPARE)) { send.apply(null, line.shift()); count(); }
  }
  /* A mark counts for the smaller ones too, so a new one takes the place of one still waiting. */
  function markSoon(name, params) {
    line = line.filter(function (e) { return e[0] !== name; });
    line.unshift([name, params]);
  }

  /* ---------- the visit: what was already reported, kept through a change of page ---------- */

  function begin() {
    visit = null;
    try { visit = JSON.parse(sessionStorage.getItem(KEEP)); } catch (e) {}
    if (!visit || visit.test !== T.test + ':' + T.version || Date.now() - visit.last > VISIT) {
      visit = { test: T.test + ':' + T.version, last: Date.now(), secs: 0, depth: 0, apps: {}, clicks: 0, opens: 0 };
    }
  }
  function keep() {
    if (!on) return;
    try { sessionStorage.setItem(KEEP, JSON.stringify(visit)); } catch (e) {}
  }
  function start() {
    if (on || !accepted()) return;
    on = true;
    begin();
    /* drawn: the page where this browser got its version. kept: any page after it. */
    send('view', { content_type: T.first ? 'drawn' : 'kept' });
    T.first = false;
    clock = setInterval(second, 1000);
  }
  function stop() {
    on = false;
    line = [];
    clearInterval(clock);
    try { sessionStorage.removeItem(KEEP); } catch (e) {}
  }

  /* ---------- every second: time, depth, apps on screen ---------- */

  /* The current site opens under a cover; nothing counts while it is up. */
  function covered() { return !!document.querySelector('#preloader:not(.hide)'); }

  function lookDown() {
    if (!covered()) deepest = Math.max(deepest, Math.min(100, Math.ceil((window.pageYOffset + window.innerHeight) / root.scrollHeight * 100)));
  }
  function onScreen(el) {
    var r = el.getBoundingClientRect(), area = r.width * r.height;
    if (!area) return false;
    var w = Math.min(r.right, root.clientWidth) - Math.max(r.left, 0), h = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
    return w > 0 && h > 0 && w * h >= area / 2;
  }
  function mark(marks, value) { return marks.filter(function (n) { return n <= value; }).pop() || 0; }
  function second() { tick(); if (on) release(); }
  function tick() {
    if (document.visibilityState !== 'visible' || covered()) return;
    var now = Date.now();
    if (now - alive > IDLE) return;
    if (now - visit.last > VISIT) { release(true); on = false; clearInterval(clock); deepest = 0; watched = {}; return start(); }
    visit.last = now;

    /* Only the deepest mark goes out, and the marks of time repeat it. So a mark counts
       for all the smaller ones, and none is needed for the others to be read right. */
    lookDown();
    var depth = mark(DEPTHS, deepest);
    if (depth > mark(DEPTHS, visit.depth)) markSoon('scroll', { content_id: String(depth), percent_scrolled: depth });
    visit.depth = Math.max(visit.depth, deepest);

    visit.secs++;
    if (SECONDS.indexOf(visit.secs) >= 0) markSoon('time', { content_id: String(visit.secs), seconds: visit.secs, percent_scrolled: mark(DEPTHS, visit.depth) });

    /* An app counts once it stayed at least half on screen for a whole second. */
    var before = watched;
    watched = {};
    document.querySelectorAll('.card[data-name], .app[data-name], .carousel-slide, #launch').forEach(function (el) {
      var app = appOf(el), key = placeOf(el) + '|' + app;
      if (!app || visit.apps[key] || !onScreen(el)) return;
      watched[key] = true;
      if (!before[key]) return;
      visit.apps[key] = 1;
      line.push(['app_view', { content_id: app, link_id: placeOf(el), seconds: visit.secs }]);
    });
    keep();
  }

  /* ---------- clicks ---------- */

  function up(el, css) { return el.closest(css); }
  function appOf(el) {
    var x = up(el, '[data-app][data-store], [data-app][data-pair], [data-open]');
    if (x) return x.dataset.open || x.dataset.app;
    if ((x = up(el, '.card[data-name], .app[data-name]'))) return x.dataset.name;
    if ((x = up(el, '.carousel-slide'))) return x._featuredLinkedCard ? x._featuredLinkedCard.dataset.name : '';
    if ((x = up(el, '#launch'))) return (x.querySelector('[data-open]') || { dataset: {} }).dataset.open || '';
    if (up(el, '#sheet')) return (document.querySelector('#sheet [data-app]') || { dataset: {} }).dataset.app || '';
    return '';
  }
  function placeOf(el) {
    return up(el, '#sheet') ? 'details'
      : up(el, '#launch, #featured') ? 'highlight'
      : up(el, '.card, .app') ? 'list'
      : up(el, '.tabs') ? 'header'
      : up(el, '.search-container, .tools, .none-found') ? 'search'
      : up(el, '.consent-bar') ? 'cookies'
      : up(el, 'footer, #contact') ? 'footer'
      : up(el, '#tracker-web, #run-aggregator, .more') ? 'more'
      : up(el, 'nav, header') ? 'header'
      : 'page';
  }
  /* KP is KiezelPay, whose listing carries the free trial; GP is Garmin Pay. */
  function methodOf(a) {
    if (up(a, '.versions')) return 'other_version';
    var kind = a.dataset.store || a.dataset.method || 'free';
    return { trial: 'kiezelpay', 'garmin-pay': 'garmin_pay' }[kind] || kind;
  }

  /* What each thing on the page is, on either version. The first match wins. */
  var KINDS = [
    ['a[href*="//apps.garmin.com/"]', 'store'],
    ['[data-open], .featured-thumb, .featured-cta', 'app_details'],
    ['.pair-link, [data-pair]', 'pair'],
    ['.lang-option', 'language', function (a) { return a.lang; }],
    ['.lang-btn', 'language_menu'],
    ['.brand-logo', 'site', function () { return 'logo'; }],
    ['.site-switch a, .foot-switch a', 'site', function (a) { return a.classList.contains('active') ? 'apps' : a.hostname.indexOf('run.') === 0 ? 'run' : 'home'; }],
    ['.foot-social a', 'social', function (a) { return a.textContent.trim().toLowerCase(); }],
    ['#emailBtn, a[href^="mailto:"]', 'contact'],
    ['a[href*="live_tracker"]', 'site', function () { return 'live_tracker'; }],
    ['a[href*="//run.mmendelson.com"]', 'site', function () { return 'run'; }],
    ['a[href*="privacy_policy"]', 'privacy'],
    ['[data-consent]', 'cookies', function (a) { return { accept: 'granted', decline: 'denied' }[a.dataset.consent] || a.dataset.consent; }],
    ['a[href^="#"]', 'category', function (a) { return { 'watch-faces': 'watch', 'data-fields': 'data' }[a.hash.slice(1)] || a.hash.slice(1); }],
    ['.versions button', 'other_versions'],
    ['.momentum-tag', 'tag'],
    ['.carousel-nav, .indicator', 'carousel', function (a) { return a.matches('.carousel-prev') ? 'previous' : a.matches('.carousel-next') ? 'next' : 'dot'; }],
    ['#search, #q, #search-open, #search-close, #none-clear', 'search'],
    ['#sheet-close', 'close'],
    ['.nav-hamburger', 'menu']
  ];
  function read(target) {
    for (var i = 0; i < KINDS.length; i++) {
      var el = up(target, KINDS[i][0]);
      if (el) return { el: el, type: KINDS[i][1], id: appOf(el) || (KINDS[i][2] ? KINDS[i][2](el) : '') };
    }
    if (target.id === 'sheet') return { el: target, type: 'close', id: '' };
    /* A tap where nothing answers: often someone who expected it to. */
    return { el: target, type: 'no_action', id: appOf(target) };
  }

  function onClick(e) {
    alive = Date.now();
    if (!on || !e.target.closest || (e.type === 'auxclick' && e.button !== 1)) return;
    var hit = read(e.target), a = hit.el, place = placeOf(a), link = a.tagName === 'A' ? a.href : '';
    var p = { content_type: hit.type, content_id: hit.id || '(none)', link_id: place };
    if (link && link.indexOf('mailto:')) p.link_url = link;
    if (hit.type !== 'no_action') visit.clicks++;
    if (hit.type === 'store') p.method = methodOf(a);
    lookDown();
    p.seconds = visit.secs;
    p.clicks = visit.clicks;
    send('click', p);
    if (hit.type === 'store') {
      visit.opens++;
      send('store', {
        content_id: p.content_id, method: p.method, link_id: place, link_url: link, link_domain: a.hostname,
        level: bracket(visit.secs), percent_scrolled: Math.max(visit.depth, deepest),
        seconds: visit.secs, clicks: visit.clicks, opens: visit.opens
      });
    }
    keep();
  }
  function bracket(s) { return s <= 10 ? '0-10' : s <= 30 ? '11-30' : s <= 60 ? '31-60' : s <= 180 ? '61-180' : '181+'; }

  /* ---------- search: what was typed, once the typing stops ---------- */

  var typing, last = '';
  function onType(e) {
    if (e.target.id !== 'search' && e.target.id !== 'q') return;
    clearTimeout(typing);
    var text = e.target.value.trim().toLowerCase().slice(0, 40);
    typing = setTimeout(function () {
      /* An e-mail or a long number is not a search. */
      if (!on || !text || text === last || /@|\d{6}/.test(text)) return;
      last = text;
      var none = document.querySelector('#search-none p:not([hidden]), #none:not([hidden])');
      send('search', { search_term: text, content_type: none ? 'nothing_found' : 'found', seconds: visit.secs });
    }, 1200);
  }

  /* ---------- start ---------- */

  document.addEventListener('click', onClick, true);
  document.addEventListener('auxclick', onClick, true);
  document.addEventListener('input', onType, true);
  ['pointermove', 'pointerdown', 'keydown', 'touchstart', 'wheel'].forEach(function (n) {
    document.addEventListener(n, function () { alive = Date.now(); }, { passive: true, capture: true });
  });
  window.addEventListener('scroll', function () { alive = Date.now(); if (on) lookDown(); }, { passive: true });
  /* Whoever leaves takes nothing along that was still waiting. */
  function leave() { if (on) { release(true); keep(); } }
  window.addEventListener('pagehide', leave);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') leave(); });

  /* The answer to the cookie bar: read after the page itself has saved it. */
  body.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('[data-consent]')) return;
    setTimeout(function () { if (!accepted()) { if (on) stop(); } else start(); }, 0);
  }, true);

  start();
})();
