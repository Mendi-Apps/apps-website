/*
 * core.js: reads the apps out of the current site and renders them for /v2/.
 *
 * Shared on purpose by build.js (Node, bakes the pages) and v2.js (the browser,
 * refreshes the numbers and picks up apps the baked page does not have yet), so
 * there is one parser, one set of rules and one markup. No DOM in here.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.V2Core = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var DAY = 864e5;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function unesc(s) {
    return String(s || '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
      .replace(/&#0?39;|&apos;/g, "'").replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
  }

  /* ---------- reading the current site ---------- */

  /* The cards of the current index.html are the only list of apps there is.
     The regex mirrors the one in scripts/gen-index-pages.js. */
  function parseSite(html) {
    html = html.replace(/<!--[\s\S]*?-->/g, '');
    var re = /<div class="card" data-name="([^"]+)">([\s\S]*?)(?=<div class="card"|<\/section>)/g;
    var apps = [], m;
    while ((m = re.exec(html))) {
      var before = html.slice(0, m.index), body = m[2];
      var isData = before.lastIndexOf('id="data-fields"') > before.lastIndexOf('id="watch-faces"');
      var links = {}, versions = [], a;
      var anchor = /<a\b([^>]*)>([\s\S]*?)<\/a>/g;
      while ((a = anchor.exec(body))) {
        var href = attr(a[1], 'href');
        if (!/^https:\/\/apps\.garmin\.com\/apps\/[0-9a-f-]{36}$/i.test(href)) continue;
        if (/\bciq-badge\b/.test(attr(a[1], 'class'))) {
          var method = attr(a[1], 'data-method');
          links[method === 'kiezelpay' ? 'trial' : method === 'garmin-pay' ? 'garmin_pay' : 'free'] = href;
        } else {
          versions.push({ key: attr(a[1], 'data-i18n'), label: unesc(a[2].replace(/<[^>]+>/g, '')).trim(), url: href });
        }
      }
      var img = /<img[^>]*class="thumb"[^>]*>/.exec(body);
      var p = /<p>([\s\S]*?)<\/p>/.exec(body);
      var name = unesc(m[1]);
      if (!Object.keys(links).length) continue;
      apps.push({
        name: name,
        kind: isData ? 'data' : 'watch',
        img: img ? attr(img[0], 'src') : '',
        en: p ? unesc(p[1].replace(/<[^>]+>/g, '')).trim() : '',
        links: links,
        versions: versions
      });
    }
    return apps;
  }
  function attr(tag, name) {
    var m = new RegExp('(?:^|\\s)' + name + '="([^"]*)"').exec(tag);
    return m ? unesc(m[1]) : '';
  }

  /* The visible strings of one language, out of the current site's i18n.js.
     The file is a script and not JSON, so it runs against stand-ins: nothing in
     it can reach the real page, its language or its address. */
  function readStrings(src, lang) {
    var win = {};
    var stub = { readyState: 'loading', addEventListener: function () {} };
    new Function('window', 'document', 'location', 'navigator', src)(
      win, stub, { pathname: '/' + lang + '/', replace: function () {} }, { languages: [lang], language: lang });
    return win._T || null;
  }

  /* ---------- numbers and rules ---------- */

  /* One app's numbers, from the live service or from the snapshot in the page.
     The snapshot has only what stays true with time: the total, which only
     grows, and the launch date. */
  function numbersOf(row) {
    if (!row) return { total: 0, week: null, users: null, launched: null };
    var n = function (v) { v = Number(v); return isFinite(v) && v >= 0 ? v : 0; };
    var iso = /^\d{4}-\d\d-\d\d$/.test(row.launch_date_iso || '') ? row.launch_date_iso : null;
    return {
      total: n(row.total_downloads),
      week: row.installs_7_days == null ? null : n(row.installs_7_days),
      users: row.users_7_days == null ? null : n(row.users_7_days),
      launched: iso
    };
  }
  function ageDays(app, now) {
    return app.n.launched ? Math.max(0, (now - Date.parse(app.n.launched + 'T00:00:00Z')) / DAY) : null;
  }

  /* Same weights as RANK_WEIGHTS in the current script.js, so the two sites put
     the apps in the same order and a comparison measures the design. */
  function rank(list, now) {
    var maxWeek = 1, maxLog = 1;
    list.forEach(function (a) {
      maxWeek = Math.max(maxWeek, a.n.week || 0);
      maxLog = Math.max(maxLog, Math.log1p(a.n.total));
    });
    return list.map(function (a, i) {
      var age = ageDays(a, now);
      var score = 0.35 * (a.n.week || 0) / maxWeek
        + 0.20 * Math.log1p(a.n.total) / maxLog
        + 0.15 * (a.n.total >= 25 ? Math.min(1, (a.n.users || 0) / a.n.total) : 0)
        + 0.15 * (age === null ? 0 : Math.max(0, 1 - Math.floor(age) / 90))
        + 0.15 * (a.links.free ? 0 : 1);
      return { a: a, i: i, s: Math.round(score * 100) / 100 };
    }).sort(function (x, y) { return y.s - x.s || x.i - y.i; }).map(function (x) { return x.a; });
  }

  /* Puts everything a render needs in one object. */
  function model(apps, rows, config, now) {
    var live = false;
    var all = apps.map(function (a) {
      var n = numbersOf(rows && rows[a.name]);
      if (n.week !== null) live = true;
      return Object.assign({}, a, { n: n });
    });
    var best = function (pick) {
      return all.reduce(function (b, a) { return pick(a) > (b ? pick(b) : 0) ? a : b; }, null);
    };
    var topTotal = best(function (a) { return a.n.total; });
    var topWeek = live ? best(function (a) { return a.n.week || 0; }) : null;
    if (topWeek && topWeek.n.week < config.show.weekFrom) topWeek = null;
    /* First highlight, always the newest launch (owner, 2026-11-18). Same tie
       rule as the current site: more installs in the week, then more in total. */
    var newest = all.reduce(function (b, a) {
      var x = ageDays(a, now), y = b && ageDays(b, now);
      if (x === null) return b;
      if (!b || x < y) return a;
      if (x > y) return b;
      return ((a.n.week || 0) - (b.n.week || 0) || a.n.total - b.n.total) > 0 ? a : b;
    }, null);
    all.forEach(function (a) {
      var age = ageDays(a, now), t = config.tags;
      a.age = age;
      a.tag = a === topWeek ? 'first'
        : a === topTotal ? 'top'
        : age !== null && age <= t.newDays ? 'new'
        : live && a.n.week >= t.hotWeek && a.n.total >= t.hotTotal && a.n.week / a.n.total >= t.hotShare ? 'hot'
        : null;
    });
    var sum = function (k) { return all.reduce(function (s, a) { return s + (a.n[k] || 0); }, 0); };
    return {
      live: live,
      apps: all,
      watch: rank(all.filter(function (a) { return a.kind === 'watch'; }), now),
      data: rank(all.filter(function (a) { return a.kind === 'data'; }), now),
      total: sum('total'),
      week: live ? sum('week') : null,
      launch: newest || topTotal || all[0],
      top: topTotal
    };
  }

  function priceOf(app, config) {
    var p = config.priceUSD;
    return p.apps[app.name] != null ? p.apps[app.name] : p[app.kind];
  }

  /* Which listing goes on the blue button, and which one is the quiet link. */
  function buttons(app, config) {
    if (app.links.free) return { main: 'free', other: null };
    var first = config.blueButton === 'garmin_pay' ? 'garmin_pay' : 'trial';
    var second = first === 'trial' ? 'garmin_pay' : 'trial';
    if (!app.links[first]) return { main: second, other: null };
    return { main: first, other: app.links[second] ? second : null };
  }

  /* ---------- text ---------- */

  function fill(t, v) {
    return String(t || '').replace(/\{(\w+)\}/g, function (m, k) { return v[k] == null ? m : v[k]; });
  }
  function texts(tag) {
    var nf = new Intl.NumberFormat(tag);
    var date = new Intl.DateTimeFormat(tag, { day: 'numeric', month: 'short', timeZone: 'UTC' });
    var money = new Intl.NumberFormat(tag, { style: 'currency', currency: 'USD', currencyDisplay: 'symbol' });
    return {
      num: function (n) { return nf.format(n); },
      plus: function (n) { return '+' + nf.format(n); },
      date: function (iso) { return date.format(Date.parse(iso + 'T00:00:00Z')); },
      usd: function (n) {
        var s = money.format(n);
        /* Right to left text would scatter the pieces of a price. */
        if (/[\u200e\u200f]/.test(s)) return '\u2066US$ ' + s.replace(/[^\d.,]/g, '') + '\u2069';
        return /US/.test(s) ? s : s.replace('$', 'US$');
      },
      /* "{n} downloads" gives both "1.597 downloads" and the bare label. */
      label: function (t) { return t.replace('{n}', '').replace(/[:：]/g, '').trim(); }
    };
  }
  var ltr = function (s) { return '<bdi dir="ltr">' + s + '</bdi>'; };

  /* ---------- markup ---------- */

  function icon(id, size, cls) {
    return '<svg class="i' + (cls ? ' ' + cls : '') + '" width="' + size + '" height="' + size + '" aria-hidden="true"><use href="#i-' + id + '"></use></svg>';
  }

  function view(ctx) {
    var S = ctx.S, C = ctx.config, T = texts(ctx.tag);
    var MAIN = { trial: S.try, free: S.install, garmin_pay: S.gpay };

    function pic(a, cls, eager) {
      return '<img class="pic ' + a.kind + (cls ? ' ' + cls : '') + '" src="' + esc(a.img) + '" alt="" width="300" height="300"' +
        (eager ? '' : ' loading="lazy"') + ' decoding="async">';
    }
    function tag(a) {
      if (!a.tag) return '';
      return '<span class="tag ' + a.tag + '">' + (a.tag === 'hot' ? icon('up', 12) : '') + esc(S['tag_' + a.tag]) + '</span>';
    }
    function link(a, which, place, cls, label) {
      return '<a class="' + cls + '" href="' + esc(a.links[which]) + '" target="_blank" rel="noopener" data-store="' + which +
        '" data-app="' + esc(a.name) + '" data-place="' + place + '" aria-label="' + esc(label + ': ' + a.name + ' (' + S.opens + ')') + '">';
    }
    function acts(a, place) {
      var b = buttons(a, C);
      return link(a, b.main, place, 'cta', MAIN[b.main]) + '<span>' + esc(MAIN[b.main]) + '</span>' + icon('out', 15) + '</a>' +
        (b.other ? link(a, b.other, place, 'quiet', MAIN[b.other]) + '<span>' + esc(MAIN[b.other]) + '</span>' + icon('out', 13) + '</a>'
          : a.links.free ? '<span class="quiet none">' + esc(S.free) + '</span>' : '');
    }
    function proof(a) {
      if (a.n.total >= C.show.totalFrom) {
        return '<span>' + fill(esc(S.downloads), { n: '<strong>' + ltr(T.num(a.n.total)) + '</strong>' }) + '</span>' +
          (a.n.week !== null && a.n.week >= C.show.weekFrom
            ? '<span class="week">' + fill(esc(S.week), { n: ltr(T.plus(a.n.week)) }) + '</span>' : '');
      }
      if (a.n.launched && a.age !== null && a.age <= 90) return '<span>' + esc(fill(S.launched, { date: T.date(a.n.launched) })) + '</span>';
      return '';
    }
    function opener(a, place, cls, inner) {
      return '<button type="button" class="open ' + cls + '" data-open="' + esc(a.name) + '" data-place="' + place +
        '" aria-label="' + esc(S.view.replace('{title}', a.name)) + '">' + inner + '</button>';
    }
    function name(a) {
      var longest = Math.max.apply(null, a.name.split(/\s+/).map(function (w) { return w.length; }));
      return '<span class="name' + (longest > 9 ? ' long' : '') + '" dir="auto">' + esc(a.name) + '</span>';
    }
    function desc(a) { return (ctx.desc && ctx.desc[a.name]) || a.en; }

    return {
      desc: desc,
      tag: tag,
      proof: proof,
      stats: function (m) {
        var cell = function (n, l) { return '<div><b>' + n + '</b><span>' + esc(l) + '</span></div>'; };
        return (m.total ? cell(ltr(T.num(m.total)), T.label(S.downloads)) : '') +
          (m.week !== null && m.week >= C.show.weekFrom ? cell(ltr(T.plus(m.week)), T.label(S.week)) : '') +
          cell(ltr(T.num(m.apps.length)), T.label(S.apps));
      },
      launch: function (a) {
        var chip = a.n.launched && a.age !== null && a.age <= 90
          ? '<span class="tag new">' + esc(fill(S.launched, { date: T.date(a.n.launched) })) + '</span>' : tag(a);
        return pic(a, 'big', true) +
          opener(a, 'launch', 'launch-text', chip + name(a) + '<span class="text">' + esc(desc(a)) + '</span>') +
          '<div class="acts">' + acts(a, 'launch') + '</div>';
      },
      top: function (a) {
        return opener(a, 'top', 'top-text', pic(a, 'small', true) + '<span class="col"><span class="kicker">' + esc(S.tag_top) + '</span>' +
          name(a) + '<span class="proof">' + proof(a) + '</span></span>') +
          '<div class="acts">' + acts(a, 'top') + '</div>';
      },
      tile: function (a) {
        var slots = '<span class="tagslot" data-slot="tag">' + tag(a) + '</span>';
        var facts = '<span class="proof" data-slot="proof">' + proof(a) + '</span>';
        var inner = a.kind === 'watch'
          ? pic(a) + slots + name(a) + facts
          : pic(a) + '<span class="col"><span class="line">' + name(a) + slots + '</span><span class="text">' + esc(desc(a)) + '</span>' + facts + '</span>';
        return '<article class="app ' + a.kind + '" data-name="' + esc(a.name) + '">' + opener(a, 'list', '', inner) +
          '<div class="acts">' + acts(a, 'list') + '</div></article>';
      },
      sectionLine: function (list) {
        var paid = list.filter(function (a) { return a.links.trial; }).map(function (a) { return priceOf(a, C); });
        if (!paid.length) return '';
        var min = Math.min.apply(null, paid), max = Math.max.apply(null, paid);
        return esc(fill(min === max ? S.paid : S.paid_from, { h: T.num(C.trialHours), price: T.usd(min) }));
      },
      sheet: function (a) {
        var b = buttons(a, C), cells = '';
        var cell = function (n, l) { return '<div><b>' + n + '</b><span>' + esc(l) + '</span></div>'; };
        if (a.n.total >= C.show.totalFrom) {
          cells += cell(ltr(T.num(a.n.total)), T.label(S.downloads));
          if (a.n.week !== null && a.n.week >= C.show.weekFrom) cells += cell(ltr(T.plus(a.n.week)), T.label(S.week));
          if (a.n.users !== null && a.n.users >= C.show.usersFrom) cells += cell(ltr(T.num(a.n.users)), T.label(S.users));
        }
        var NOTE = {
          trial: fill(S.trial_note, { h: T.num(C.trialHours), price: T.usd(priceOf(a, C)) }),
          free: S.free_note, garmin_pay: S.gpay_note
        };
        var big = function (which, cls) {
          return link(a, which, 'sheet', cls, MAIN[which]) + '<span class="col"><strong>' + esc(MAIN[which]) + '</strong><span>' +
            esc(NOTE[which]) + '</span></span>' + icon('out', 20) + '</a>';
        };
        return '<div class="sheet-head">' + pic(a, '', true) + '<div class="col"><span class="kind">' + esc(a.kind === 'watch' ? S.watch : S.data) + '</span>' +
          '<h2 id="sheet-name" dir="auto">' + esc(a.name) + '</h2>' + tag(a) + '</div></div>' +
          '<p class="sheet-text">' + esc(desc(a)) + '</p>' +
          (cells ? '<div class="stats boxed">' + cells + '</div>' : '') +
          '<div class="sheet-acts">' + big(b.main, 'big-cta') + (b.other ? big(b.other, 'big-other') : '') + '</div>' +
          (a.versions.length ? '<p class="versions"><span>' + esc(S.versions) + '</span>' + a.versions.map(function (v) {
            var label = (ctx.versionNames && ctx.versionNames[v.key]) || v.label;
            return '<a href="' + esc(v.url) + '" target="_blank" rel="noopener" data-store="other_version" data-app="' + esc(a.name) +
              '" data-place="sheet">' + esc(label) + icon('out', 13) + '</a>';
          }).join('') + '</p>' : '') +
          '<p class="small">' + (a.n.launched ? esc(fill(S.launched, { date: T.date(a.n.launched) + (a.age > 300 ? ' ' + a.n.launched.slice(0, 4) : '') })) + '. ' : '') +
          esc(S.trust) + '</p>';
      }
    };
  }

  /* Text for the search box: lower case, no accents, Hebrew and Asian scripts kept. */
  function plain(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l').replace(/ø/g, 'o').replace(/ß/g, 'ss');
  }
  function searchText(a, ctx) {
    var S = ctx.S;
    return plain([
      a.name, a.en, ctx.desc && ctx.desc[a.name],
      a.kind === 'watch' ? S.watch + ' watch face' : S.data + ' data field',
      a.links.free ? S.free + ' ' + S.free_words : '',
      a.name === 'Football Matches' ? S.football + ' soccer' : ''
    ].join(' '));
  }

  /* What decides whether the baked list is still the current one. */
  function signature(apps) {
    return JSON.stringify(apps.map(function (a) { return [a.name, a.kind, a.img, a.links, a.versions.map(function (v) { return v.url; })]; }));
  }

  return {
    esc: esc, fill: fill, icon: icon, parseSite: parseSite, readStrings: readStrings, model: model, view: view,
    buttons: buttons, priceOf: priceOf, plain: plain, searchText: searchText, signature: signature
  };
});
