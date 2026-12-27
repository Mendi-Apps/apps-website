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
      var links = {}, versions = [], pair = '', faq = '', a;
      var anchor = /<a\b([^>]*)>([\s\S]*?)<\/a>/g;
      while ((a = anchor.exec(body))) {
        var href = attr(a[1], 'href');
        if (/\bpair-link\b/.test(attr(a[1], 'class')) && /^https:\/\/([\w-]+\.)*mmendelson\.com\//.test(href)) pair = href;
        /* Its question in the FAQ. The language comes from the page that shows the link. */
        if (/\bhelp-link\b/.test(attr(a[1], 'class'))) faq = (/^\/faq\/[a-z-]+\/#([a-z0-9-]+)$/.exec(href) || [])[1] || '';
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
        versions: versions,
        pair: pair,
        faq: faq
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
     The snapshot shows only what stays true with time: the total, which only
     grows, and the launch date. Its weekly figures are for the order and for
     keeping the place of the live ones. */
  function numbersOf(row) {
    if (!row) return { total: 0, week: null, lastWeek: null, users: null, lastUsers: null, launched: null };
    var n = function (v) { v = Number(v); return isFinite(v) && v >= 0 ? v : 0; };
    var iso = /^\d{4}-\d\d-\d\d$/.test(row.launch_date_iso || '') ? row.launch_date_iso : null;
    return {
      total: n(row.total_downloads),
      week: row.installs_7_days == null ? null : n(row.installs_7_days),
      lastWeek: row.last_week == null ? null : n(row.last_week),
      users: row.users_7_days == null ? null : n(row.users_7_days),
      lastUsers: row.last_users == null ? null : n(row.last_users),
      launched: iso
    };
  }
  function ageDays(app, now) {
    return app.n.launched ? Math.max(0, (now - Date.parse(app.n.launched + 'T00:00:00Z')) / DAY) : null;
  }

  /* The order of a list follows the tags on its cards (owner, 2026-12-26), so it can
     be checked by looking. The tags are worked out inside each category, so data fields
     get them by the same rule as watch faces (owner, the same day):
       1. the leader: the first of the week or, without one, the most downloaded;
       2. the most downloaded paid app, tag "pick";
       3. the most downloaded, when it is not the leader: no app with a tag stands
          behind one without;
       4. rising, 5. launches of the last `newDays`, 6. the others.
     Inside a step: the largest figure of the week, then the newest launch, then the
     people using it in the last 7 days, then the total. The total comes last because it
     only grows: where the week is too small to say anything, as with data fields, it
     would keep the oldest app first for good. A figure counts from `showFrom` up, as on
     the card, so no hidden number decides a place. */
  function rank(list) {
    var by = function (x, y) {
      return y.shows - x.shows || (x.tag === 'new' && y.tag === 'new' ? x.age - y.age : 0) || y.using - x.using || y.n.total - x.n.total;
    };
    var lead = list.filter(function (a) { return a.tag === 'first'; })[0] || list.filter(function (a) { return a.top; })[0];
    var step = function (a) { return a === lead ? 6 : a.pick ? 5 : { top: 4, hot: 3, 'new': 2 }[a.tag] || 0; };
    return list.map(function (a, i) { return { a: a, i: i, s: step(a) }; }).sort(function (x, y) {
      return y.s - x.s || by(x.a, y.a) || x.i - y.i;
    }).map(function (x) { return x.a; });
  }

  /* Puts everything a render needs in one object. Until the live figures arrive, the
     last known weekly ones give the order. What they say is never written: the tags
     that depend on them are marked `wait`, and show as an empty pill (`view.tag`). */
  function model(apps, rows, config, now) {
    var t = config.tags, live = false;
    var all = apps.map(function (a) {
      var n = numbersOf(rows && rows[a.name]);
      if (n.week !== null) live = true;
      return Object.assign({}, a, { n: n });
    });
    all.forEach(function (a) {
      a.age = ageDays(a, now);
      a.week = (live ? a.n.week : a.n.lastWeek) || 0;
      a.shows = a.week >= config.showFrom ? a.week : 0;
      a.using = (live ? a.n.users : a.n.lastUsers) || 0;
      if (a.using < config.showFrom) a.using = 0;
      a.growth = a.n.total ? a.week / a.n.total : 0;
    });
    /* The one with the largest `value`; of equals, the one with more in total. */
    var best = function (list, value) {
      return list.reduce(function (b, a) {
        var x = value(a), y = b ? value(b) : 0;
        return x > y || (b && x === y && a.n.total > b.n.total) ? a : b;
      }, null);
    };
    var total = function (a) { return a.n.total; }, week = function (a) { return a.shows; };
    var watch = all.filter(function (a) { return a.kind === 'watch'; }), data = all.filter(function (a) { return a.kind === 'data'; });
    var ofWeek = function (l) { return best(l.filter(function (a) { return a.week >= t.hotWeek; }), function (a) { return a.week; }); };
    var picks = [watch, data].map(function (l) { return best(l.filter(function (a) { return !a.links.free; }), total); }).filter(Boolean);
    var tagIn = function (a, first, top) {
      return a === first ? 'first'
        : a === top ? 'top'
        : a.pick ? 'pick'
        : a.week >= t.hotWeek && a.n.total >= t.hotTotal && a.growth >= t.hotShare ? 'hot'
        : a.isNew ? 'new'
        : null;
    };
    all.forEach(function (a) {
      a.pick = picks.indexOf(a) >= 0;
      a.isNew = a.age !== null && a.age <= t.newDays;
    });
    /* `tag`: on the card, true of the category it is listed in. `wide`: true of the whole
       page, for the app at the top, which stands under no category. */
    var pageFirst = ofWeek(all), topTotal = best(all, total);
    [watch, data].forEach(function (l) {
      var first = ofWeek(l), top = best(l, total);
      l.forEach(function (a) {
        a.top = a === top;
        a.tag = tagIn(a, first, top);
        a.wide = tagIn(a, pageFirst, topTotal);
        a.wait = !live;
      });
    });
    /* The top of the page: one app, always (owner, 2026-12-26). The newest launch (of the
       same day, the one with the better week); without one, the rising app that grew the
       most; without one, the paid pick with the better week. */
    var newest = best(all.filter(function (a) { return a.isNew; }), function (a) { return 1e6 * (1 + t.newDays - Math.floor(a.age)) + a.week; });
    var rising = best(all.filter(function (a) { return a.wide === 'hot'; }), function (a) { return a.growth; });
    var pick = best(picks, week) || best(picks, total);
    var sum = function (k) { return all.reduce(function (s, a) { return s + (a.n[k] || 0); }, 0); };
    return {
      live: live,
      apps: all,
      watch: rank(watch),
      data: rank(data),
      total: sum('total'),
      week: live ? sum('week') : null,
      launch: newest || rising || pick || topTotal || all[0]
    };
  }

  /* Which listing the blue button opens, and which one waits in the details. */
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
    return {
      num: function (n) { return nf.format(n); },
      plus: function (n) { return '+' + nf.format(n); },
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

    function pic(a, eager) {
      return '<img class="pic ' + a.kind + '" src="' + esc(a.img) + '" alt="' + esc(a.name) + '" width="300" height="300"' +
        (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
    }
    /* The top of the page says "new" of a launch, whatever else it is, and of another
       app only what is true of the whole page. */
    function tagOf(a, place) { return place !== 'launch' ? a.tag : a.isNew ? 'new' : a.wide; }
    var waits = function (a, key) { return a.wait && (key === 'first' || key === 'hot'); };
    function tag(a, place) {
      var key = tagOf(a, place);
      return !key ? '' : waits(a, key) ? '<span class="tag soon"><b></b></span>' : '<span class="tag ' + key + '">' + esc(S['tag_' + key]) + '</span>';
    }
    function button(a, which, place, cls, label) {
      return '<a class="' + cls + '" href="' + esc(a.links[which]) + '" target="_blank" rel="noopener" data-store="' + which +
        '" data-app="' + esc(a.name) + '" data-place="' + place + '" aria-label="' + esc(label + ': ' + a.name + ' (' + S.opens + ')') + '">' +
        esc(label) + '</a>';
    }
    function act(a, place) {
      var main = buttons(a, C).main;
      return button(a, main, place, 'cta', MAIN[main]);
    }
    /* The way to the other listing: a small link under the blue button, so that one
       action leads and nobody has to choose between two equal ones (owner, 2026-12-26). */
    function buy(a, place) {
      var b = buttons(a, C);
      return b.other ? button(a, b.other, place, 'buy', MAIN[b.other]) : '';
    }
    /* The two designs under test differ in this and in the text of the card, nowhere
       else. Both are in the page; `data-ab` on <html> says which one shows (v2.css).
         B  the store buttons on the card, under the app's text
         C  one button to the details, which hold the text and the stores */
    function acts(a, place) {
      return '<div class="acts only-b">' + act(a, place) + buy(a, place) + '</div>' +
        '<button type="button" class="cta only-c" data-open="' + esc(a.name) + '" data-place="' + place + '" data-by="button" aria-label="' +
        esc(S.details + ': ' + a.name) + '">' + esc(S.details) + '</button>';
    }
    function text(a) { return '<p class="text only-b">' + esc(desc(a)) + '</p>'; }

    /* The three figures of an app, each with its words, in the open on every card
       (owner, 2026-12-23): downloads, downloads in 7 days, active users in 7 days.
       Each one stands by itself, from the same number as on the current site. */
    var shows = function (n) { return n !== null && n >= C.showFrom; };
    function figures(a) {
      return [
        { k: 'total', text: S.downloads, card: S.downloads, name: T.label(S.downloads), n: T.num },
        { k: 'week', text: S.week, card: S.week, name: T.label(S.week), n: T.plus },
        { k: 'users', text: S.active, card: S.active_short, name: S.users, n: T.num }
      ].filter(function (f) { return shows(a.n[f.k]); })
        .map(function (f) { return { k: f.k, n: f.n(a.n[f.k]), text: f.text, card: f.card, name: f.name }; });
    }
    /* On a card: the total on one line, the last 7 days on the next. Until the live
       figures come, a bar keeps the place of each one that was there last time:
       totals alone would make the order look random, and the page would jump. */
    function proof(a) {
      var line = function (cls, t, n) { return '<span' + cls + '>' + fill(esc(t), { n: '<b>' + n + '</b>' }) + '</span>'; };
      var all = figures(a).map(function (f) { return { k: f.k, html: line('', f.card, ltr(f.n)) }; });
      var soon = (a.n.week === null && shows(a.n.lastWeek) ? line(' class="soon"', S.week, '') : '') +
        (a.n.users === null && shows(a.n.lastUsers) ? line(' class="soon"', S.active_short, '') : '');
      var of = function (total) { return all.filter(function (f) { return (f.k === 'total') === total; }).map(function (f) { return f.html; }).join(''); };
      var now = soon + of(false);
      return of(true) + (now ? '<span class="now">' + now + '</span>' : '');
    }
    function label(a, place) {
      var key = tagOf(a, place);
      return [S.view.replace('{title}', a.name), key && !waits(a, key) && S['tag_' + key]]
        .concat(figures(a).map(function (f) { return fill(f.text, { n: f.n }); })).filter(Boolean).join(', ');
    }
    /* The whole block opens the details at a tap. For a search engine, a screen reader
       and the keyboard it is what it looks like: a picture with a name, a heading with
       the app's name (the button is in it) and a text, as on the current site. */
    function opener(a, place, inner) {
      return '<div class="open" data-open="' + esc(a.name) + '" data-place="' + place + '" data-by="picture">' + inner + '</div>';
    }
    function name(a, place) {
      var longest = Math.max.apply(null, a.name.split(/\s+/).map(function (w) { return w.length; }));
      var h = place === 'launch' ? 'h2' : 'h3'; // the one at the top comes before the sections
      return '<' + h + ' class="name' + (longest > 9 ? ' long' : '') + '" dir="auto"><button type="button" class="opens" aria-label="' +
        esc(label(a, place)) + '">' + esc(a.name) + '</button></' + h + '>';
    }
    /* What only the details show: the pairing page, the question about the app in the FAQ
       and its other versions. The cards carry the same links, hidden (`links`): the
       details exist only after a tap, and a search engine does not tap. */
    function linksOf(a, place) {
      return (a.pair ? '<a class="pair" href="' + esc(a.pair) + '" data-pair data-app="' + esc(a.name) + '" data-place="' + place + '">' + esc(S.pair) + '</a>' : '') +
        (a.faq ? '<a class="help" href="/faq/' + ctx.lang + '/#' + a.faq + '" data-app="' + esc(a.name) + '" data-place="' + place + '">' + esc(S.how_to) + '</a>' : '') +
        (a.versions.length ? '<p class="versions"><span>' + esc(S.versions) + '</span>' + a.versions.map(function (v) {
          var text = (ctx.versionNames && ctx.versionNames[v.key]) || v.label;
          return '<a href="' + esc(v.url) + '" target="_blank" rel="noopener" data-store="other_version" data-app="' + esc(a.name) +
            '" data-place="' + place + '">' + esc(text) + '</a>';
        }).join('') + '</p>' : '');
    }
    function links(a, place) {
      var all = linksOf(a, place);
      return all && '<div class="links" hidden>' + all + '</div>';
    }
    /* The site's own description: one text per app, the same in both designs. */
    function desc(a) { return (ctx.desc && ctx.desc[a.name]) || a.en; }
    function slot(a) { return '<span class="proof" data-slot="proof">' + proof(a) + '</span>'; }
    function cell(n, l) { return '<div><b>' + n + '</b><span>' + esc(l) + '</span></div>'; }

    return {
      tag: tag,
      proof: proof,
      label: label,
      stats: function (m) {
        return (m.total ? cell(ltr(T.num(m.total)), T.label(S.downloads)) : '') +
          (m.week !== null && m.week >= C.showFrom ? cell(ltr(T.plus(m.week)), T.label(S.week)) : '');
      },
      launch: function (a) {
        return opener(a, 'launch', pic(a, true) + '<div class="col">' +
          '<span data-slot="tag">' + tag(a, 'launch') + '</span>' + name(a, 'launch') +
          text(a) + slot(a) + '</div>') + acts(a, 'launch');
      },
      /* `i`: the place in its list. From `config.more` on, a card waits for "Show more". */
      tile: function (a, i) {
        return '<article class="app ' + a.kind + (i >= C.more ? ' later' : '') + '" data-name="' + esc(a.name) + '">' +
          opener(a, 'list', '<div class="shot">' + pic(a) + '<span data-slot="tag">' + tag(a) + '</span></div><div class="col">' + name(a, 'list') +
            text(a) + slot(a) + '</div>') +
          acts(a, 'list') + links(a, 'list') + '</article>';
      },
      sheet: function (a) {
        var b = buttons(a, C);
        var cells = figures(a).map(function (f) { return cell(ltr(f.n), f.name); }).join('');
        var LONG = Object.assign({}, MAIN, { trial: fill(S.try_sheet, { h: T.num(C.trialHours) }) });
        return '<div class="shot">' + pic(a, true) + '<span data-slot="tag">' + tag(a) + '</span></div><h2 id="sheet-name" dir="auto">' + esc(a.name) + '</h2>' +
          '<p class="sheet-text">' + esc(desc(a)) + '</p>' +
          (cells ? '<div class="stats boxed">' + cells + '</div>' : '') +
          '<div class="sheet-acts">' + button(a, b.main, 'sheet', 'cta', LONG[b.main]) +
          (b.other ? button(a, b.other, 'sheet', 'ghost', LONG[b.other]) : '') + '</div>' +
          linksOf(a, 'sheet');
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
      a.links.free ? S.free_words : '',
      a.name === 'Football Matches' ? S.football + ' soccer' : '',
      a.pair ? 'strava' : ''
    ].join(' '));
  }

  /* What decides whether the baked list is still the current one. */
  function signature(apps) {
    return JSON.stringify(apps.map(function (a) { return [a.name, a.kind, a.img, a.links, a.versions.map(function (v) { return v.url; }), a.pair, a.faq]; }));
  }

  return {
    esc: esc, fill: fill, icon: icon, parseSite: parseSite, readStrings: readStrings, model: model, view: view,
    buttons: buttons, plain: plain, searchText: searchText, signature: signature
  };
});
