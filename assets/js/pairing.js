/*
 * pairing.js: the shortcut in the search for who has a code on the watch.
 *
 * Two apps show a code that is typed on a page of their own. People look for that
 * page in the search box, or type the code itself in there, so the search answers
 * with the way in, right under the box. One file for the three versions of the page:
 * the same words and the same rules. README.md, "Watch pairing link", says what shows
 * for each kind of search and how to add an app that uses a code.
 *
 * The links and their texts are in index.html (#pairing) and assets/js/i18n.js. Here is
 * only when each one shows. What is typed never leaves this file: the event below says
 * which shortcut showed and why, never the text, because it may be a code.
 */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(root);
  else root.Pairing = make(root);
})(typeof self !== 'undefined' ? self : this, function (root) {
  'use strict';

  /* `page` is how the link is recognised, `apps` the names on the cards, `code` how long
     the code is, `words` what people call it: one line for each language, any of them
     answers on any page. Words are compared without accents or capitals. */
  var PAIRINGS = [
    {
      id: 'strava',
      page: '//api.mmendelson.com/pair',
      apps: ['Route Silhouette', 'Premium Route Silhouette'],
      code: 4,
      words: [
        'strava api', /* the address the watch shows begins with "api" */
        'estrava', /* pt es */
        'страва', 'στραβα', /* ru el */
        'ストラバ ストラーバ', '스트라바', 'สตราวา', 'סטרבה סטראבה סטרווה' /* ja ko th he */
      ]
    },
    {
      id: 'football_matches',
      page: '/fm-pair/',
      apps: ['Football Matches'],
      code: 5,
      words: [
        'football soccer match matches team teams league fixtures fm', /* en; "fm" begins its address */
        'futebol partida partidas jogo jogos equipa equipas', /* pt pt-pt */
        'fútbol partido partidos equipo equipos liga', /* es */
        'foot matchs équipe équipes ligue', /* fr */
        'calcio partita partite squadra squadre', /* it */
        'fußball mannschaft mannschaften spiele spielplan bundesliga', /* de */
        'voetbal wedstrijd wedstrijden elftal', /* nl */
        'fodbold fodboldkamp fodboldkampe', 'fotball fotballkamp fotballkamper', 'fotboll fotbollsmatch matcher', /* da nb sv */
        'jalkapallo futis ottelu ottelut joukkue joukkueet', /* fi */
        'piłka nożna mecz mecze drużyna drużyny', /* pl */
        'fotbal zápas zápasy týmy', 'futbal tímy', /* cs sk */
        'nogomet tekma tekme ekipa ekipe', 'utakmica utakmice momčad momčadi', /* sl hr */
        'foci futball labdarúgás meccs meccsek mérkőzés csapat csapatok', /* hu */
        'ποδόσφαιρο αγώνας αγώνες ομάδα ομάδες', /* el */
        'футбол матч матчи команда команды', /* ru */
        'サッカー フットボール 試合 チーム', '축구 경기 팀', /* ja ko */
        '足球 比赛 球队', '比賽 球隊', /* zh */
        'ฟุตบอล บอล ทีม', 'כדורגל משחק משחקים קבוצה קבוצות', /* th he */
        'sepak sepakbola bola pertandingan', 'perlawanan pasukan' /* id ms */
      ]
    }
  ];

  /* What people call the code or the pairing itself: it can be any of the apps. */
  var ANY = [
    'code codes pin pair pairing connect connection link sync synchronize', /* en */
    'código codigos parear pareamento emparelhar emparelhamento conectar conexão vincular sincronizar ligar ligação associar', /* pt pt-pt */
    'vinculación emparejar emparejamiento conexión enlazar', /* es */
    'associer association jumeler jumelage appairer appairage connecter connexion synchroniser', /* fr */
    'codice abbinare abbinamento associare associazione collegare collegamento connettere sincronizzare', /* it */
    'koppeln kopplung kopplungscode verbinden verbindung verknüpfen synchronisieren', /* de */
    'koppelen koppeling koppelcode verbinding synchroniseren', /* nl */
    'kode parring parringskode forbind forbindelse synkroniser', 'paring paringskode koble tilkobling sammenkobling', /* da nb */
    'kod parkoppla parkoppling parkopplingskod koppla ansluta anslut anslutning synka synkronisera', /* sv */
    'koodi pariliitos pariliitoskoodi yhdistä yhdistäminen yhteys synkronoi', /* fi */
    'parowanie parować sparować sparuj połącz połączyć połączenie synchronizacja', /* pl */
    'kód párování párovací spárovat propojit propojení připojit připojení synchronizace', /* cs */
    'párovanie spárovať prepojiť prepojenie pripojiť pripojenie synchronizácia', /* sk */
    'koda kodo seznanjanje seznaniti poveži povezati povezava sinhronizacija', /* sl */
    'kôd uparivanje upariti upari povezivanje povezivanja sinkronizacija', /* hr */
    'párosítás párosítási párosítani csatlakozás csatlakoztatás összekapcsolás kapcsolat szinkronizálás', /* hu */
    'κωδικός κωδικό σύζευξη σύζευξης σύνδεση αντιστοίχιση συγχρονισμός', /* el */
    'код сопряжение сопряжения привязать привязка подключить подключение связать синхронизация', /* ru */
    'コード ペア ペアリング 連携 接続 同期', '코드 페어링 연결 연동 동기화', /* ja ko */
    '码 配对 连接 绑定 同步', '碼 配對 連接 連結 連線 綁定', /* zh */
    'รหัส โค้ด จับคู่ เชื่อมต่อ ซิงค์', 'קוד צימוד לצמד חיבור לחבר התחברות סנכרון', /* th he */
    'kode pemasangan memasangkan hubungkan sambungkan koneksi sinkronkan', 'kod pasangan gandingan sambungan segerakkan' /* id ms */
  ];

  /* Distances and watch models have the size of a code and are not one. */
  var NOT_A_CODE = /^(\d+(km|mi|min|bpm|hr)|(fr|venu|epix|edge|marq|d2|lily|swim|tactix|fenix)\d*[a-z]?)$/;
  /* One slip away from a word above, and a word of its own. */
  var REAL_WORDS = /^(watch\w*)$/;
  var SETTLED = 1200; /* the typing stopped: the same clock as the search events */

  /* ---------- the words ---------- */

  function plain(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l').replace(/ø/g, 'o').replace(/ß/g, 'ss').trim();
  }
  function list(lines) { return plain(lines.join(' ')).split(' '); }
  PAIRINGS.forEach(function (p) { p.terms = list(p.words); });
  var any = list(ANY);

  /* Hebrew, Thai, Chinese, Japanese and Korean join words or glue particles to them, so
     there a word is looked for anywhere in the text. */
  var GLUED = /[\u0590-\u05ff\u0e00-\u0eff\u1100-\u11ff\u3040-\u30ff\u3400-\u9fff]/;

  function has(words, text, terms) {
    return terms.some(function (t) { return GLUED.test(t) ? text.indexOf(t) >= 0 : words.indexOf(t) >= 0; });
  }
  /* Still being typed: at least three letters (two where a letter says more) and half the word. */
  function begins(words, terms) {
    return words.some(function (w) {
      return terms.some(function (t) { return w.length >= (GLUED.test(t) ? 2 : 3) && w.length * 2 >= t.length && t.indexOf(w) === 0; });
    });
  }
  /* One slip (two in a long word), also in a word almost finished. Only in words of six
     letters or more: the short ones are one slip away from too many others. */
  function almost(words, terms) {
    return words.some(function (w) {
      return w.length >= 5 && !REAL_WORDS.test(w) && terms.some(function (t) {
        if (t.length < 6 || GLUED.test(t)) return false;
        return slips(w, t) <= (t.length >= 8 ? 2 : 1) || (t.length > w.length && w.length * 5 >= t.length * 4 && slips(w, t.slice(0, w.length)) <= 1);
      });
    });
  }
  /* Letters to add, drop, change or swap to get from one word to the other. */
  function slips(a, b) {
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) {
      d[i] = [i];
      for (j = 1; j <= b.length; j++) {
        d[i][j] = !i ? j : Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
    return d[a.length][b.length];
  }

  /* ---------- the answer ---------- */

  /* What to show for a text: `ids`, the shortcuts in order, and `by`, the reason.
       name     Strava or football was named
       word     the code or the pairing was named, which can be of any app
       code     the text looks like a code, and its size says of which app
       nothing  no app has that name: the way in for who typed something else
     `sure` is false when it is only a guess, so the page still says that it found no app.
     `names` are the apps of the page, `found` how many of them the text found. */
  function find(text, names, found) {
    var q = plain(text), words = q.split(/[\s.,;:!?()'"/_-]+/).filter(Boolean);
    function answer(by, pairings, sure) {
      return {
        by: by, sure: sure !== false, ids: pairings.map(function (p) { return p.id; }),
        apps: by === 'name' ? pairings.reduce(function (all, p) { return all.concat(p.apps); }, []) : []
      };
    }
    /* Whoever types the name of another app is after that app. */
    function another(own) {
      return names.some(function (n) { return own.indexOf(n) < 0 && plain(n).indexOf(q) >= 0; });
    }
    if (!words.length) return answer('', []);

    var named = PAIRINGS.filter(function (p) { return has(words, q, p.terms) || (!another(p.apps) && begins(words, p.terms)); });
    if (named.length) return answer('name', named);

    /* The code alone or beside a word for it ("code 7k2m"), with or without spaces and dashes. */
    var rest = q.split(/[\s.,;:!?()'"/]+/).filter(function (w) { return w && any.indexOf(w) < 0; });
    var code = rest.length === 1 || rest.every(function (w) { return w.length < 4; }) ? rest.join('') : '';
    var size = code.replace(/[-_]/g, '').length;
    var owner = /^[a-z0-9_-]+$/.test(code) && !NOT_A_CODE.test(code) && PAIRINGS.filter(function (p) { return p.code === code.length || p.code === size; })[0];
    if (owner && /[a-z]/.test(code) && /\d/.test(code) && !another([])) return answer('code', [owner]);

    if (has(words, q, any) || (!another([]) && begins(words, any))) return answer('word', PAIRINGS);
    if (found) return answer('', []);

    /* No app was found. Four letters are far more often a code than a word with a slip. */
    if (owner && code.length === 4) return answer('code', [owner], false);
    named = PAIRINGS.filter(function (p) { return almost(words, p.terms); });
    if (named.length) return answer('name', named);
    if (almost(words, any)) return answer('word', PAIRINGS);
    return answer('nothing', PAIRINGS, false);
  }

  /* Which shortcut a link is. */
  function of(href) {
    return (PAIRINGS.filter(function (p) { return String(href).indexOf(p.page) >= 0; })[0] || { id: '' }).id;
  }

  /* ---------- on the page ---------- */

  var waiting, told = {};

  /* Puts the answer in `box` (#pairing) and gives it back to the search of the page. Once
     the typing stops, or at a click, the page gets one "pairing" event for each shortcut
     that showed, with what each version needs to count it. */
  function show(box, text, names, found) {
    var a = find(text, names, found), links = [].slice.call(box.querySelectorAll('a'));
    links.forEach(function (l) { l.hidden = a.ids.indexOf(of(l.href)) < 0; });
    a.ids.forEach(function (id) { box.appendChild(links.filter(function (l) { return of(l.href) === id; })[0]); });
    box.hidden = !a.ids.length;
    box.setAttribute('data-by', a.by);
    clearTimeout(waiting && waiting.timer);
    waiting = a.ids.length ? { box: box, ids: a.ids, by: a.by, timer: setTimeout(tell, SETTLED) } : null;
    return a;
  }
  function tell() {
    var w = waiting;
    waiting = null;
    if (!w) return;
    clearTimeout(w.timer);
    w.ids.forEach(function (id) {
      if (told[id + w.by]) return;
      told[id + w.by] = true;
      w.box.dispatchEvent(new CustomEvent('pairing', { bubbles: true, detail: { id: id, by: w.by } }));
    });
  }
  /* Before any other script hears of the click, so that "showed" always comes first. */
  if (root.addEventListener) ['click', 'auxclick'].forEach(function (n) {
    root.addEventListener(n, function (e) { if (waiting && waiting.box.contains(e.target)) tell(); }, true);
  });

  return { find: find, of: of, show: show, PAIRINGS: PAIRINGS, ANY: ANY };
});

/* LOOK ONLY, never merged: types ?type= of the check page in the search, and measures. */
(function () {
  var P = new URLSearchParams(parent.location.search), text = P.get('type');
  if (text === null) return;
  var F = window.frameElement;
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  window.addEventListener('load', async function () {
    for (var i = 0; i < 100 && document.getElementById('preloader'); i++) await wait(100);
    await wait(1500);
    var input = document.querySelector('#search, #q'), open = document.getElementById('search-open');
    if (open && open.offsetParent) open.click();
    input.value = text; input.dispatchEvent(new Event('input', { bubbles: true }));
    document.activeElement.blur();
    await wait(600);
    window.scrollTo({ top: input.getBoundingClientRect().top + pageYOffset - 90, behavior: 'instant' });
    if (!P.get('measure')) return;
    var out = parent.document.getElementById('check'); out.hidden = false;
    var say = function (t) { var li = parent.document.createElement('li'); li.textContent = F.title + ': ' + t; parent.document.getElementById('log').appendChild(li); };
    var bad = {}, n = 0, tall = 0;
    var note = function (w, why) { (bad[why] = bad[why] || []).push(w); };
    var all = P.get('measure').split(',').map(Number);
    for (var w of all) {
      F.width = w; await wait(60);
      var page = document.documentElement.clientWidth;
      if (document.documentElement.scrollWidth > page) note(w, 'the page scrolls sideways');
      document.querySelectorAll('#pairing, #pairing p, #pairing a, #pairing img, #pairing span, #pairing b, #pairing small').forEach(function (e) {
        var r = e.getBoundingClientRect(); n++;
        if (!r.width) return note(w, e.tagName + ' does not show');
        if (r.left < 0 || r.right > page) note(w, e.tagName + ' leaves the page');
        if (e.scrollWidth > e.clientWidth + 1 && e.clientWidth) note(w, e.tagName + ' does not fit');
        if (e.tagName === 'IMG' && (Math.round(r.width) !== 48 || Math.round(r.height) !== 48)) note(w, 'picture ' + r.width + 'x' + r.height);
        if (e.tagName === 'A') tall = Math.max(tall, Math.round(r.height));
        if (/^(P|B|SMALL)$/.test(e.tagName)) {
          var t = e.firstChild, range = document.createRange();
          t.data.replace(/\S+/g, function (word, at) {
            range.setStart(t, at); range.setEnd(t, at + word.length);
            var tops = new Set(Array.from(range.getClientRects(), function (c) { return Math.round(c.top); }));
            if (tops.size > 1 && /^[\u0000-\u05ff\u1e00-\u2fff]+$/.test(word)) note(w, 'breaks inside "' + word + '"');
          });
        }
      });
    }
    var keys = Object.keys(bad);
    say((keys.length ? 'WRONG ' + keys.map(function (k) { return k + ' at ' + bad[k].join(' '); }).join('; ') : 'fine') + ' (' + n + ' measured, tallest row ' + tall + ')');
  });
})();
