/*
 * v2.js: what the baked page cannot do alone. Live numbers, apps added to the
 * site since the last build, "Show more", search, the details sheet, consent and
 * events.
 *
 * Every event says in its own name which design it came from, `v2b_*` or `v2c_*`.
 * Google counts here under the same rules as on the current site: without a yes to
 * cookies, only anonymous signals. List: v2/README.md.
 */
(function () {
  'use strict';

  var C = window.V2Core;
  var D = JSON.parse(document.getElementById('v2-data').textContent);
  var $ = function (id) { return document.getElementById(id); };
  var GA_ID = 'G-0MHS4QK452';
  /* Which of the two designs the draw at the top of the home page gave (mm_ab). */
  var DESIGN = (window.mmAb || {}).version === 'C' ? 'C' : 'B', EVENTS = 'v2' + DESIGN.toLowerCase() + '_';

  /* ---------- consent: one answer for the whole mmendelson.com family ---------- */

  function consentGet(k) {
    var m = document.cookie.match('(^|; )' + k + '=([^;]*)');
    if (m) return decodeURIComponent(m[2]);
    try { return localStorage.getItem(k); } catch (e) { return null; }
  }
  function consentSet(k, v) {
    try { localStorage.setItem(k, v); } catch (e) {}
    try { document.cookie = k + '=' + v + '; domain=.mmendelson.com; path=/; max-age=15552000; SameSite=Lax; Secure'; } catch (e) {}
  }

  /* ---------- events ---------- */

  var on = false;
  function gtag() { window.dataLayer.push(arguments); }

  /* Consent Mode v2, as on the current site and the whole family: everything denied
     until a yes, and what goes before it, or after a no, carries no cookie
     (ANALYTICS_TRACKING.md, mendelson/website). The bar says so to the visitor. */
  function consentUpdate(analytics, ads) {
    gtag('consent', 'update', { analytics_storage: analytics, ad_storage: ads, ad_user_data: ads, ad_personalization: ads });
  }
  function startAnalytics() {
    if (on || !window.mmAb) return;
    on = true;
    var is = function (q) { return !!(window.matchMedia && matchMedia(q).matches); };
    window.dataLayer = window.dataLayer || [];
    ownEventsOnly(window.dataLayer);
    gtag('js', new Date());
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', wait_for_update: 500 });
    /* Only banner version 2 names the demographic signals. */
    if (consentGet('mm_consent') === 'granted') consentUpdate('granted', consentGet('mm_consent_v') === '2' ? 'granted' : 'denied');
    /* send_page_view: page_view belongs to the current site. mmAbTag (the design
       and the test) and the next three ride along on every event, Google's own
       included. */
    gtag('config', GA_ID, Object.assign({
      send_page_view: false,
      ui_lang: document.documentElement.lang,
      ui_theme: is('(prefers-color-scheme: dark)') ? 'dark' : 'light',
      display_mode: is('(display-mode: standalone)') ? 'standalone' : 'browser'
    }, window.mmAbTag));
    track('page_view');
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }
  function track(name, params) {
    if (on) gtag('event', EVENTS + name, params || {});
  }

  /* Google's script also counts by itself: scrolling, outbound clicks, address
     changes, forms. Those carry the names of the current site, and arrive through
     dataLayer as `gtm.something`. Only the stages of its own start get in here.
     Google swaps `push` for its own when it loads, hence the gate on the property. */
  function ownEventsOnly(layer) {
    var push = layer.push;
    Object.defineProperty(layer, 'push', {
      configurable: true,
      get: function () { return push; },
      set: function (next) {
        push = function (m) {
          if (m && /^gtm\.(?!js$|init|dom$|load$)/.test(m.event)) return true;
          return next.apply(layer, arguments);
        };
      }
    });
  }

  function linkParams(a) {
    return { link_url: a.href.split(/[?#]/)[0], link_domain: a.hostname };
  }
  function trackLink(a) {
    var p = linkParams(a), d = a.dataset;
    if (d.store) {
      p.content_id = d.app;
      p.link_id = d.place;
      if (d.store === 'other_version') { p.link_text = a.textContent.trim(); track('version_click', p); }
      else { p.method = d.store; track('ciq_click', p); }
    } else if (a.closest('.site-switch, .foot-switch')) {
      track('site_switch_click', { to_site: a.hostname === 'run.mmendelson.com' ? 'run' : 'home', location: a.closest('.foot-switch') ? 'footer' : 'header' });
    } else if (a.classList.contains('lang-option')) {
      track('language_change', { to_lang: a.pathname.split('/')[1], method: 'globe' });
    } else if ('pair' in d) {
      /* Never what was typed in the search: it may be a pairing code. */
      if (d.app) p.content_id = d.app;
      p.link_id = d.place;
      p.content_type = window.Pairing.of(a.href);
      if (a.closest('.pairing')) p.method = a.closest('.pairing').getAttribute('data-by');
      track('pair_click', p);
    } else if (a.matches('a[href^="/faq/"]')) {
      if (d.app) p.content_id = d.app;
      p.link_id = d.place || 'footer';
      track('faq_click', p);
    } else if (a.protocol === 'mailto:') track('contact_click');
    else track('link_click', p);
  }

  /* ---------- the page ---------- */

  var ctx = { S: D.S, lang: D.lang, tag: D.tag, config: D.config, desc: D.desc, versionNames: D.versionNames };
  var V = C.view(ctx);
  var apps = D.apps, rows = D.snapshot, model = null, haystack = {};
  var sheet = $('sheet'), input = $('q'), tools = $('tools');
  var touched = false;

  function findApp(name) { return model.apps.filter(function (a) { return a.name === name; })[0]; }

  function setModel() {
    model = C.model(apps, rows, D.config, Date.now());
    model.apps.forEach(function (a) { haystack[a.name] = C.searchText(a, ctx); });
  }

  /* Whole page again. */
  function render() {
    $('launch').innerHTML = V.launch(model.launch);
    ['watch', 'data'].forEach(function (k) {
      $(k + '-grid').innerHTML = model[k].map(V.tile).join('');
    });
    cut();
    renderNumbers();
    if (input.value) filter();
  }
  /* Only the figures, each in its place: what the visitor sees does not move. */
  function renderNumbers() {
    $('stats').innerHTML = V.stats(model);
    document.querySelectorAll('.open').forEach(function (el) {
      var a = findApp(el.dataset.open);
      if (!a) return;
      el.querySelectorAll('[data-slot]').forEach(function (s) { s.innerHTML = V[s.dataset.slot](a, el.dataset.place); });
      el.querySelector('.opens').setAttribute('aria-label', V.label(a, el.dataset.place));
    });
    ['watch', 'data'].forEach(function (k) {
      document.querySelectorAll('[data-count="' + k + '"]').forEach(function (el) { el.textContent = model[k].length; });
    });
  }

  /* The first cards of each list, and `more` others at each tap on "Show more"
     (owner, 2026-12-26: the page grew with every new app). A search looks at all. */
  var shown = { watch: D.config.more, data: D.config.more };
  function cut() {
    ['watch', 'data'].forEach(function (k) {
      var cards = $(k + '-grid').children;
      for (var i = 0; i < cards.length; i++) cards[i].classList.toggle('later', i >= shown[k]);
      $(k + '-more').hidden = cards.length <= shown[k];
    });
  }
  function showMore(k) {
    var first = $(k + '-grid').children[shown[k]];
    shown[k] += D.config.more;
    cut();
    first.querySelector('.opens').focus({ preventScroll: true });
    track('show_more', { content_type: k, results: Math.min(shown[k], model[k].length) });
  }

  /* Each list in the order of its figures. The cards move, they are not drawn
     again, and glide when they are on the screen. Whoever is reading an app,
     searching or on a card with the keyboard keeps the list as it is. */
  function arrange() {
    if (sheet.open || input.value) return;
    ['watch', 'data'].forEach(function (k) {
      var grid = $(k + '-grid'), cards = [].slice.call(grid.children), order = {};
      model[k].forEach(function (a, i) { order[a.name] = i; });
      var next = cards.slice().sort(function (x, y) { return order[x.dataset.name] - order[y.dataset.name]; });
      if (next.every(function (el, i) { return el === cards[i]; }) || grid.contains(document.activeElement)) return;
      var box = grid.getBoundingClientRect();
      var glide = !reduced && grid.animate && box.top < window.innerHeight && box.bottom > 0;
      var from = glide && cards.map(function (el) { return el.getBoundingClientRect(); });
      next.forEach(function (el) { grid.appendChild(el); });
      cut();
      if (glide) cards.forEach(function (el, i) {
        var to = el.getBoundingClientRect();
        if (!from[i].width || !to.width) return; /* behind "Show more", before or now */
        var x = from[i].left - to.left, y = from[i].top - to.top;
        if (x || y) el.animate([{ transform: 'translate(' + x + 'px,' + y + 'px)' }, { transform: 'none' }], { duration: 400, easing: 'ease-out' });
      });
    });
  }

  /* ---------- live numbers ---------- */

  var CACHE = 'v2_metrics', FRESH = 10 * 60 * 1000;

  function loadNumbers() {
    try {
      var kept = JSON.parse(sessionStorage.getItem(CACHE));
      if (kept && Date.now() - kept.at < FRESH) return useNumbers(kept.rows);
    } catch (e) {}
    var stop = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (stop) stop.abort(); }, 15000);
    fetch(D.api, stop ? { signal: stop.signal } : {}).then(function (r) { return r.json(); }).then(function (data) {
      clearTimeout(timer);
      if (!apps.some(function (a) { return data && data[a.name] && Number(data[a.name].total_downloads) > 0; })) throw new Error('no figures');
      useNumbers(data);
      try { sessionStorage.setItem(CACHE, JSON.stringify({ at: Date.now(), rows: data })); } catch (e) {}
    }).catch(function () {
      /* Totals and launch dates stay, and with them the order they give. Weekly
         figures and their tags do not show. */
      useNumbers({});
    });
  }
  function useNumbers(data) {
    /* Until now each card kept the place of its figures, so nothing jumps under a finger. */
    document.body.classList.remove('waiting');
    /* An app the service left out keeps its last known total. */
    rows = {};
    Object.keys(D.snapshot).forEach(function (k) { rows[k] = Object.assign({}, D.snapshot[k], { last_week: null, last_users: null }); });
    Object.assign(rows, data);
    setModel();
    if (!touched && !sheet.open && !window.pageYOffset) $('launch').innerHTML = V.launch(model.launch);
    renderNumbers();
    /* Details opened before the live figures came show them now, in the same places. */
    if (sheet.open && opened) {
      var fresh = document.createElement('div');
      fresh.innerHTML = V.sheet(findApp(opened));
      ['.stats', '[data-slot="tag"]'].forEach(function (k) {
        var was = $('sheet-body').querySelector(k), now = fresh.querySelector(k);
        if (was && now) was.replaceWith(now);
      });
    }
    arrange();
  }

  /* ---------- apps added to the site after this page was built ---------- */

  function checkForNewApps() {
    fetch('/index.html').then(function (r) { return r.ok ? r.text() : ''; }).then(function (html) {
      var now = C.parseSite(html);
      if (!now.length || C.signature(now) === C.signature(apps)) return;
      var unknown = now.some(function (a) { return !D.desc[a.name]; });
      return (unknown ? fetch('/assets/js/i18n.js').then(function (r) { return r.text(); }) : Promise.resolve('')).then(function (src) {
        try { if (src) Object.assign(D.desc, (C.readStrings(src, D.lang) || {}).appDesc); } catch (e) {}
        var apply = function () { apps = now; setModel(); render(); };
        if (sheet.open) sheet.addEventListener('close', apply, { once: true }); else apply();
      });
    }).catch(function () {});
  }

  /* ---------- search ---------- */

  var searchTimer, lastSearch = '';

  function filter() {
    var words = C.plain(input.value).split(/\s+/).filter(Boolean);
    var names = [].map.call(document.querySelectorAll('.app'), function (el) { return el.dataset.name; });
    var hits = names.filter(function (n) { return words.every(function (w) { return (haystack[n] || '').indexOf(w) >= 0; }); });
    /* The pairing page, for who looks for it here or types the code of the watch: pairing.js
       says when its links show. Strava and football also bring their apps. */
    var pairing = window.Pairing.show($('pairing'), input.value, names, hits.length);
    hits = hits.concat(pairing.apps.filter(function (n) { return names.indexOf(n) >= 0 && hits.indexOf(n) < 0; }));
    ['watch', 'data'].forEach(function (k) {
      var here = 0;
      document.querySelectorAll('#' + k + '-grid .app').forEach(function (el) {
        el.hidden = hits.indexOf(el.dataset.name) < 0;
        if (!el.hidden) here++;
      });
      $(k).hidden = !here;
    });
    var found = hits.length;
    document.body.classList.toggle('filtering', words.length > 0);
    $('none').hidden = found > 0 || pairing.sure;
    $('none').textContent = C.fill(D.S.none, { q: input.value.trim() });
    $('none-clear').hidden = found > 0;
    arrange(); /* figures may have come during a search that is now over */
    return found;
  }
  function onSearch() {
    var found = filter();
    toTools(false);
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () { sendSearch(found); }, 1200);
  }
  /* A pairing link showed in the search: which and why, never the text. */
  document.addEventListener('pairing', function (e) { track('pair_view', { content_type: e.detail.id, method: e.detail.by, link_id: 'search' }); });

  /* The word is what shows which apps people look for and do not find. Anything
     that looks like a contact or a document number stays out of it. */
  function sendSearch(found) {
    var term = input.value.trim().toLowerCase().replace(/\s+/g, ' ').slice(0, 40);
    if (term.length < 2 || term === lastSearch || /@|\d{6}/.test(term)) return;
    lastSearch = term;
    track('search', { search_term: term, results: found });
  }
  function toTools(smooth) {
    var y = $('lists').getBoundingClientRect().top + window.pageYOffset - tools.offsetHeight;
    if (window.pageYOffset > y || smooth) window.scrollTo({ top: y, behavior: smooth && !reduced ? 'smooth' : 'auto' });
  }
  function searchMode(open) {
    tools.classList.toggle('searching', open);
    if (open) { toTools(true); input.focus({ preventScroll: true }); }
    else { input.value = ''; lastSearch = ''; filter(); }
  }
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- details ---------- */

  var opened = '';
  function openApp(name, place, by) {
    var a = findApp(name);
    if (!a) return;
    opened = name;
    $('sheet-body').innerHTML = V.sheet(a);
    sheet.showModal();
    sheet.scrollTop = 0;
    track('app_open', { content_id: name, link_id: place, method: by });
  }

  /* ---------- language menu, as on the current site ---------- */

  function langMenu(open) {
    $('lang').classList.toggle('open', open);
    $('lang').firstElementChild.setAttribute('aria-expanded', String(open));
  }

  /* ---------- sections ---------- */

  function jump(id, smooth) {
    var y = id === 'top' ? 0 : $(id).getBoundingClientRect().top + window.pageYOffset - tools.offsetHeight + 1;
    window.scrollTo({ top: y, behavior: smooth && !reduced ? 'smooth' : 'auto' });
  }
  /* The address is the current site's, and so are the names of its sections. */
  function fromAddress() {
    var id = { '#watch-faces': 'watch', '#data-fields': 'data' }[location.hash];
    if (id) jump(id);
  }

  /* ---------- wiring ---------- */

  document.body.addEventListener('click', function (e) {
    touched = true;
    var el = e.target.closest('[data-open]') || e.target.closest('a, button');
    if (e.target === sheet) return sheet.close();
    var inMenu = $('lang').contains(e.target);
    langMenu(!!el && el.className === 'lang-btn' && !$('lang').classList.contains('open') || inMenu && !el);
    if (!el || el.className === 'lang-btn') return;
    if (el.dataset.consent) { e.preventDefault(); return onConsent(el.dataset.consent); }
    if (el.tagName === 'A') {
      if (el.hash && el.getAttribute('href').charAt(0) === '#') {
        /* In-page jumps leave the address alone. */
        e.preventDefault();
        jump(el.hash.slice(1), true);
        if (el.dataset.tab) track('tab_click', { content_type: el.dataset.tab });
        return;
      }
      trackLink(el);
      return;
    }
    if (el.dataset.open) openApp(el.dataset.open, el.dataset.place, el.dataset.by);
    else if (el.dataset.more) showMore(el.dataset.more);
    else if (el.id === 'sheet-close') sheet.close();
    else if (el.id === 'search-open') searchMode(true);
    else if (el.id === 'search-close' || el.id === 'none-clear') searchMode(false);
  });
  input.addEventListener('input', onSearch);
  input.addEventListener('focus', function () { touched = true; });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') input.blur();
    if (e.key === 'Escape') searchMode(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !$('lang').classList.contains('open')) return;
    langMenu(false);
    $('lang').firstElementChild.focus();
  });

  function onConsent(answer) {
    var bar = $('consent-bar');
    if (answer === 'reset') { bar.hidden = false; return; }
    consentSet('mm_consent', answer);
    consentSet('mm_consent_v', '2');
    bar.hidden = true;
    if (on) consentUpdate(answer, answer);
  }

  /* Which list is on screen: lights its tab, and is reported once per visit to the page. */
  var seen = {};
  function sawList(k) {
    if (!seen[k]) { seen[k] = true; track('section_view', { content_type: k }); }
  }
  function watchLists() {
    if (!window.IntersectionObserver) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var k = en.target.id;
        document.querySelectorAll('[data-tab]').forEach(function (t) {
          if (t.dataset.tab === k) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
        });
        sawList(k);
      });
    }, { rootMargin: '-45% 0px -54% 0px' });
    io.observe($('watch'));
    io.observe($('data'));
  }

  window.addEventListener('hashchange', fromAddress);

  setModel();
  fromAddress();
  renderNumbers(); /* a "new" tag baked weeks ago may be old by now */
  if (consentGet('mm_consent_v') !== '2') $('consent-bar').hidden = false;
  startAnalytics();
  watchLists();
  loadNumbers();
  (window.requestIdleCallback || function (f) { setTimeout(f, 1500); })(checkForNewApps);
})();
