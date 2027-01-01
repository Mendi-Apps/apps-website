# apps-website

## Visual identity

This site is one of three sibling sites (mmendelson.com hub,
apps.mmendelson.com, run.mmendelson.com) sharing a standardized visual
identity — same fonts, token structure and brand-bar/footer pattern, each
site keeping its own accent color and its own menus/sections. The plan,
decisions, and phase checklist live in
[`website/BRAND_STANDARDIZATION.md`](https://github.com/mendelson/website/blob/main/BRAND_STANDARDIZATION.md)
(the hub repo).

- **Fonts**: IBM Plex Serif (display headings), IBM Plex Sans (body),
  IBM Plex Mono (wordmark/chrome and numeric surfaces), via Google Fonts.
- **Tokens** (`assets/css/visual.css`, top `:root` block): `--bg #111`,
  `--bg2 #1a1a1a`, `--bg3 #444`, `--bg3-hover #555`, `--fg #eee`,
  `--muted #9a9a9a`, `--line #333`, `--accent #3b82f6` (+ `--accent-dim`,
  `--accent-ink`). The accent is **blue** — it was already the de-facto
  accent of `/tracker/`, `/live_tracker/` and the privacy pages.
  `live_tracker`'s internal orange/blue map colors are functional
  semantics (athlete dot vs. user dot), not brand, and stay as they are.
- **Family chrome**: a slim brand bar (staircase mark + Home/Apps/Run
  switcher — no URL wordmark) above the app's own header/nav, and a
  structured footer (social row + site switcher + localized copyright).
  Both are classed `div`s, deliberately not bare `<header>/<nav>` elements —
  `visual.css` styles those element selectors for the app's own sticky nav.
  The brand bar is static (scrolls away) so the app nav keeps sticky
  `top: 0`. The footer's copyright line keeps `data-i18n="footer"`.
- **Favicon**: `assets/favicon.ico` + `favicon-{32,180,192,512}.png`,
  all derived (resize-only) from the staircase brand image.
  Every HTML file carries the same four icon lines, redirects and check pages
  included (owner, 2026-12-30: no site without its icon in the browser), and
  `/favicon.ico` at the root answers for whatever has no lines, such as a picture.
  The generators fail if a page lacks them; by itself:
  `node scripts/check-favicons.js`.

## Path map

| Path | What it is |
|---|---|
| `/` | Language detector → redirects to `/{lang}/` |
| `/{lang}/` (28: `/de/ /en/ /es/ … /pt/ /pt-pt/ /zh-cn/ /zh-tw/ /he/ …`) | The apps showcase. Same page in every language; what a search engine reads (language, title, description, self-canonical, what a shared link shows, and the text of the page) is baked per language; `assets/js/i18n.js` writes the same texts again in the browser. Generated from `index.html` — see below. |
| `/v2/`, `/v2/{lang}/` | Source of versions B and C of the ABC test (see "The ABC test"). Visitors see them at `/{lang}/`; opened directly, these addresses hand over to it. Canonical to the current pages, not linked from anywhere. Reads the apps from `index.html`. See [`v2/README.md`](v2/README.md). |
| `/tracker/` | Garmin Tracker Data Field companion (reads `?trackId=…`; migrated here from mmendelson.com/tracker, which redirects here preserving the query) |
| `/live_tracker/` | Real-time Garmin LiveTrack map follower (renamed from `/tracker/`; per-user links `/live_tracker/?user=<user>`) |
| `/tracker/<user>` (legacy) | Caught by `404.html` → `/live_tracker/?user=<user>` (old Live Track share links) |
| `/live_tracker/<user>` | Caught by `404.html` → `/live_tracker/?user=<user>` |
| `/privacy_policy/{lang}/` | Canonical localized privacy policy (generated) |
| `/privacy_policy/ /policy/ /privacy/` | Language-detecting redirect stubs → `/privacy_policy/<lang>/` (generated) |
| `/faq/{lang}/` | The FAQ of the apps, one page per language, one address per question (`#pacer`). Linked from the footer and from the apps it answers for. Generated, see "FAQ" below. |
| `/faq/` | Redirect stub → `/faq/<lang>/` in the visitor's language, or English while that language has no page (generated) |
| `/garmin-pricing/` | Redirect stub → KiezelPay checkout (`kiezelpay.com/code/?s=…`). Centralized here so `mmendelson.com/garmin-pricing` and any other site only ever have to hop through this one URL. |
| `/404.html` | Pretty-URL router (per-user tracker links) + fallback |

**Editing the main page.** `index.html` is the single source (it is also the
English root that redirects `/` → `/{lang}/`). Edit it, then regenerate the
28 language copies:

```sh
node scripts/gen-index-pages.js
```

The same after a change in `assets/css/visual.css`: the language pages carry the styles
inside them (the root keeps the link).

The generator ([`scripts/gen-index-pages.js`](scripts/gen-index-pages.js))
copies `index.html` into the 28 `{lang}/index.html` and puts in each one, in its
language: `<html lang>` (plus `dir="rtl"` for `he`), `<title>`, the meta description,
a self-`canonical` (`https://apps.mmendelson.com/{lang}/`), the `og:` tags a shared link
shows, the hidden `<h1>` (the title of versions B and C of the ABC test, from
`v2/build/strings.js`) and every text marked `data-i18n`, plus the descriptions of the
apps. The texts are the ones of `assets/js/i18n.js`, which the generator runs once per
language and the page runs again in the browser (it reads the language from the URL
path). A `data-i18n` element may hold only text; the generator stops otherwise, or
when a text is missing. It also writes back into `index.html` the names of the pictures
(`alt`, from `data-name`) and the structured data, and lists the 28 pages in
`sitemap.xml`, between the `languages` markers. The shared `hreflang` cluster is
identical across all copies (reciprocal, as required); the root `/` keeps its
canonical to `https://apps.mmendelson.com/` as the `x-default`. Per-language
`<title>`/description strings live in the generator's `T` table — bump them
there, not in the generated files. **Do not hand-edit the 28 generated
`{lang}/index.html` files.**

## Adding an app

- **Card** in `index.html`: set `data-name` exactly as the row key in the metrics API (Google Apps Script), e.g. `Split Pacer Pro`. The card goes in the section of what the app IS — `#watch-faces` or `#data-fields` — because that section is also its JSON-LD `applicationSubCategory` and its category in the carousel (Demotivation, a watch face, sat in Data Fields from 2026-10-25 to 2026-11-06). The `badge-slot` says what it costs: `<span class="trial" data-i18n="freeTrial">FREE TRIAL</span>` on a paid app, `<span class="free" data-i18n="freeBadge">FREE</span>` on a free one (`isPaid` in `script.js` keys on `.trial`, never on `.free`). Its description goes into `appDesc` in `assets/js/i18n.js` for all 28 languages, keyed by `data-name`, and the English one, word for word, into the card's `<p>` (see **The description**). After editing the cards, run `node scripts/gen-index-pages.js` — it refreshes the `SoftwareApplication` structured data (see "Structured data" below) and the 28 language copies.
- **Thumbnail** in `img/`, 100 KB at most: a heavy picture is what makes the page slow on a phone (Sunwell, at 180 KB and at the top of versions B and C, took 6 s to show on 2026-12-27). Save a watch face as a PNG with a palette (466 px) and a data field as a JPEG up to 800 px. The generator writes its `alt`. For Split Pacer Pro the icon is exported from `../SplitPacerPro/resources/drawables/launcher_icon.svg` (512px PNG as `img/split-pacer-pro.png` — regenerate with the `SplitPacerPro` script `npm run export-launcher-icons` or a one-off `node` + `@resvg/resvg-js` resize if the SVG changes).
- **Featured carousel**: first slide uses API field **`app_age_approx_days`** (computed in Apps Script, same rules as the sheet text) or falls back to parsing `app_age` in the browser. **Not** `launch_date`. Ties → higher 7‑day installs, then total downloads. Alongside the all‑time favorite (top app by `total_downloads`), the carousel also features the top app of the **other** category — top data field if the favorite is a watch face, and vice‑versa (`topDataField` / `topWatchFace` reasons, category read from the `#data-fields` / `#watch-faces` section) — so both categories are always represented. Config: [`assets/js/script.js`](assets/js/script.js) (`buildFeaturedCarousel`); reason copy in [`assets/js/i18n.js`](assets/js/i18n.js) (`featuredReasons`). The web app must be **redeployed** after editing [`scripts/garmin-metrics-cache-sync.gs`](scripts/garmin-metrics-cache-sync.gs); run `updateCache()` so the cache sheet matches the source.
- **The description** (owner, 2026-12-25 and 2026-12-26: it sells, it does not describe; short, clear, and the same on both sites). Each app has one short text per language, `appDesc` in [`assets/js/i18n.js`](assets/js/i18n.js): the card, the carousel and [`/v2/`](v2/README.md) all show it, so there is nothing else to keep in step.
  - **Tone.** Speak to the person about a moment they know, with the app's own attitude: a question, a tease, a joke (Football Matches: "Stuck in a meeting? Your team’s score is on your wrist."). A sentence that only lists what the app shows or how it works is too dry. Take the idea from the store listing (`Connect IQ details/` in its repo) and promise only what the app really does.
  - **Limits.** One or two short sentences, at most 74 letters, ending in a full stop (none in Thai); no price.
  - **Two that are easy to get wrong.** Time Across The Galaxy nods to a famous film series and must never name it: use the phrase people know for "a galaxy far, far away" in that language. The pacers (Pacer Data Field, Split Pacer Pro, Live Pace Speed Calculator) must say that pace and speed adjust live to the person's goal and to the result so far.
  - **Languages.** Carry the idea and the joke into each language, not the words.
  - **Approval.** Show the owner the full numbered list in Portuguese and publish only the texts he approves; the approved Portuguese goes in word for word.

  Step by step, for a new app or a new text:
  1. Write `appDesc` in the 28 languages and the same English text in the card's `<p>` in `index.html`. If the site is already live with another text, add 1 to `i18n.js?v=` at the end of `index.html`, or returning visitors keep the old one.
  2. Run `node scripts/gen-index-pages.js`. It stops and lists each language where the text is missing, longer than 74 letters or cut short, and the card whose English differs.
  3. Run `node v2/build/build.js`, so versions B and C take the same text.
- **Time per highlight in the carousel** (owner, 2026-12-23: the time was too long, but must let people read). A highlight stays as long as its text takes to read: 1.3 s for the picture, the label and the name plus 0.05 s a letter, from 3.5 s to 5 s, in each language (`carouselTime` in [`assets/js/i18n.js`](assets/js/i18n.js); a Chinese character counts 3 letters, a kana or a Korean syllable 2). That is where the 74 letters come from: more would not fit in 5 s. After a swipe or a tap it stays 1 s longer (`CAROUSEL_AFTER_TOUCH_MS` in `script.js`), and it does not move while a finger is on it, while the loading screen is up or before the carousel reaches the middle of the screen.

## Checking the pictures and the carousel

No picture may be cut, on any phone, in any language (owner, 2026-12-23). The
check is a page, because only a real browser knows where a picture ends up:

1. Open <https://apps.mmendelson.com/scripts/image-check.html> and press **Run
   the check**. It opens the three versions of the site (A, B and C) in the 28 languages, at 26
   screen sizes from 240 px wide, shows every highlight, and repeats everything
   as it looks after a tap and with larger text. Widths under 360 px are ordinary
   phones with a larger display or page zoom, which narrows the page.
2. Each line that starts with `WRONG` names the picture, what cuts it, the widths
   and by how many pixels. The last line sums it up.
3. To try a change before publishing it, push the branch (named `claude/…`) and
   add `?ref=claude/the-branch` to the address: the pages are then built with the
   files of that branch.

`?view=320,360&lang=pt&slide=2` shows the pages instead of measuring them, and
`?times=1&lang=pt` times the highlights on a real run. Adding `&run=1` starts the
measuring without the button. The other options are at the top of
[`scripts/image-check.html`](scripts/image-check.html). It leaves Google
Analytics out of the pages it opens, so running it adds nothing to the reports.

## The ABC test

Which version of the home page sends more people to the store? Asked for by the owner
on 2026-12-26, in place of the A/B test of the day before (`v2-1`, whose numbers are not
mixed in). The result is on his private page "Métricas do site".

| Version | What it is |
|---|---|
| **A** | The current site |
| **B** | The new design with the store buttons on every card: "Testar grátis" and, under it, the link "Comprar direto". A tap on the picture or the name opens the details |
| **C** | The new design with a button "Detalhes" on every card. The description, the store buttons, the pairing link and the other versions are in the details it opens |

B and C differ only in what the card carries. Both show 6 apps of each category and 6 more
at each "Ver mais" (see [`v2/README.md`](v2/README.md)).

**How a visitor gets a version.** The first script of `index.html` (`<script id="ab">`,
copied to every language page by the generator) draws one of the three, with equal
chances, **at every visit**. A visit ends after half an hour away, so a reload, another
language or a second tab keeps the version, and whoever comes back later gets a new draw.
It lives in `localStorage`, key `mm_ab`.

**One address for the three.** The visitor is always at `/pt/` (or their language). For A
the page goes on as it is. For B and C the script turns the rest of the page into a text
nobody sees, so nothing of it runs or is counted, fetches `/v2/pt/` and writes it in place.
The language menu, the back button, `#data-fields`, the campaign (`?utm_...`) and the page
the visitor came from work the same in the three. Somebody who receives a shared link gets
their own draw.

| Case | What happens |
|---|---|
| No JavaScript, storage blocked, page inside a frame | Current site, not in the test |
| B or C does not arrive within 8 seconds | Current site; that visit leaves the test |
| `/v2/...` opened directly (old links) | Goes to the same language at `/{lang}/`, which draws |
| `/pair`, `/live_tracker/`, `/tracker/`, `/privacy_policy/` | Not touched |
| Search engines | They are drawn like anyone else, as [Google asks](https://developers.google.com/search/docs/crawling-indexing/website-testing), and read the same in the three. See "The same for Google" below |

**Links to open one version.** They work with the test on or off, in any language
(`/en/?ab=b`):

| Address | What it does |
|---|---|
| `apps.mmendelson.com/?ab=a`, `?ab=b`, `?ab=c` | Opens that version. The `?ab=` leaves the address at once, and the version stays on in that tab through reloads and languages. Opening the site afresh draws again |
| `apps.mmendelson.com/?ab=off` | Takes this browser out of the test for good (current site) |
| `apps.mmendelson.com/?ab=on` | Forgets all of that: this browser becomes an ordinary visitor |

A browser that opened one of the three is ours: from then on its visits have the test
`preview` and never enter the result, even when it gets an ordinary draw.

**Events.** Every event of the page, on the three versions, says where it came from:
`content_group` is the version (`A`, `B` or `C`) and `group_id` the test (`abc-1`, or
`preview`). On top of that, each version has its own names for its own events: A keeps
`ciq_click`, `search`..., B sends `v2b_ciq_click`, `v2b_search`..., C sends
`v2c_ciq_click`, `v2c_search`... (list in `v2/README.md`).

And the three send the same `ab_*` set, from the same file (`assets/js/ab.js`), only after
the cookie bar is accepted. These are the ones to compare:

| Event | When | Parameters |
|---|---|---|
| `ab_view` | page opened | `content_type`: `drawn` (**once per visit, the unit of the test**) or `kept` (its other pages), `method`: `first` or `return`, `level`: which visit of this browser it is |
| `ab_convert` | **conversion**: the first app opened at the store in the visit | those of `ab_store` |
| `ab_store` | every app opened at the store | `content_id` (app), `method`, `link_id` (place), `link_url`, `link_domain`, `content_type` (seconds on the site until then: `0-10`, `11-30`, `31-60`, `61-180`, `181+`), `percent_scrolled`, `seconds`, `clicks`, `opens` (first, second... of the visit) |
| `ab_details` | details of an app opened (B and C) | `content_id` (app), `link_id` (place), `method`: `button` ("Detalhes") or `picture`, `seconds`, `clicks` |
| `ab_details_close` | details closed, or the visitor left from them | the same, `content_type`: what came of it (`kiezelpay`, `garmin_pay`, `free`, `other_version`, `pair`, `faq` or `nothing`), `seconds` they stayed open |
| `ab_click` | anything pressed | `content_type` (what it is), `content_id` (which), `link_id` (place), `link_url`, `method`, `seconds`, `clicks` |
| `ab_app_view` | an app stayed at least half on screen for a whole second, once per visit and place | `content_id` (app), `link_id`, `seconds` |
| `ab_scroll` | went deeper on the page, once a second at most: 10, 20 ... 100% | `percent_scrolled`, `content_id` (same number) |
| `ab_time` | reached 5, 10, 15, 20, 30, 45, 60, 90, 120, 180, 240, 300, 600 s on the site | `content_id` (`5s`, `10s`...: GA4 leaves out a `content_id` made only of digits), `seconds`, `percent_scrolled` (the deepest mark so far) |
| `ab_search` | stopped typing for 1.2 s | `search_term`, `content_type` (`found`, `nothing_found`, `pairing`: answered with the page where the watch's code is typed), `seconds` |
| `ab_pair_view` | the search showed the way to one of those pages | `content_id` (`strava`, `football_matches`), `method` (why, see "Watch pairing link"), `link_id`, `seconds` |

- `character`, on all of them: the version of the visit before in the same browser
  (`first`, `after_a`, `after_b`, `after_c`). It tells whether somebody who has already
  seen another version behaves differently.
- `method` of a store: `kiezelpay` ("Testar grátis"), `garmin_pay` ("Comprar direto"),
  `free`, `other_version` (Lite, Mirror, Miles).
- `link_id`: `highlight` (carousel or launch card), `list` (the card), `details`,
  `search`, `header`, `footer`, `more`, `cookies`, `page`, and `faq` for a store opened
  from the FAQ. So a store opened from the card and one opened from the details are told
  apart.
- `content_type` of a click: `store`, `app_details`, `show_more`, `category`, `search`,
  `language`, `language_menu`, `site`, `social`, `contact`, `pair`, `faq`, `other_versions`,
  `carousel`, `tag`, `privacy`, `cookies`, `close`, `menu`, and `no_action`, a press where
  nothing answers.
- The clock runs only with the page in sight, after the opening animation, and stops
  after a minute without a sign of the visitor. What a visit already sent is in
  `sessionStorage`, `mm_ab_visit`; the `drawn` view and `ab_convert` are kept with the
  draw, so they go out once in a visit whatever the pages and tabs.
- **A mark counts for all the smaller ones.** Google's script throws events away when many
  come at once: it takes about 20 together and then a few a second, all the events of the
  page included. A fast scroll on the current site sends some 20 of its own. So `ab_scroll`
  sends only the deepest mark, `ab_time` repeats it, and "reached 50%" is read as any mark
  of 50 or more. Never build a number that needs every mark to arrive.
- **What the page notices by itself waits for room** (`ab_scroll`, `ab_time`,
  `ab_app_view`): `ab.js` counts everything the page sends and lets them out a few a
  second, and all at once when the visitor leaves. A click, the store and a search never
  wait. `seconds` is always the moment it happened, not the moment it left.
- **The FAQ is part of the visit.** Whoever goes from the home page to the FAQ and opens
  the store there counts for the version they came from: `faq/assets/faq.js` sends the same
  `ab_store` and, if it is the first of the visit, `ab_convert`, by the same rules and with
  the place `faq`. Without this, a link that explains an app would look like a lost
  visitor. Whoever came straight to the FAQ has no version and does not count.
- Names were picked among those GA4 already shows in reports. `seconds`, `clicks` and
  `opens` need a custom metric to be read there.

**The same for Google** (owner, 2026-12-27: the three equally good for SEO, for Google and
for the tracking). `v2/build/test.js` compares the pages of A with the ones of B and C in
the 28 languages and fails when one of these differs:

| What | How it is kept the same |
|---|---|
| Address, title, description, languages, shared link, structured data | B and C copy the head of A (`describe` in `v2/build/build.js`); `/v2/` names the current page as `canonical` |
| Title of the page, name of each app as a heading, its description, the name of its picture | In the HTML of the three, in the language of the page, before anything runs |
| Links | Each app leads to the same places in the three. What B and C only show in the details is also in the card, hidden (`links` in `v2/assets/core.js`): the details exist only after a tap, and a search engine does not tap |
| Counting | The same rules for cookies: before a yes, and after a no, only Google's anonymous signals; a yes or a no holds from that moment on. `ab_*` only after a yes, on the three |
| Speed | The styles are inside the pages of the three (`gen-index-pages.js` for A, `v2/build/build.js` for B and C), so a phone draws without waiting for one more file. A keeps the place of the highlights while its loading screen is up |

What stays different on purpose: the names of the events, one set per version, and the
events Google makes by itself (`scroll`, `click`), held back on B and C because they would
mix with A's. `ab_*` measures the same things on the three.

After a change that could touch any of this, open the three (`/pt/?ab=a`, `?ab=b`,
`?ab=c`) in [PageSpeed Insights](https://pagespeed.web.dev/) and in the
[Rich Results Test](https://search.google.com/test/rich-results). PageSpeed on a
phone, before and after 2026-12-27: A 79 to 88, B 75 to 92, C 52 to 92, and 100 in SEO for
the three (the number moves 2 or 3 points from one run to the next). A stays behind because of its loading screen, which is part of its design.

**Changes on the three while the test runs.** On the same day on A, B and C, so that they
stay comparable:

- 2027-01-01: the search answers with the pairing pages ("Watch pairing link"). From then
  on `ab_search` has the value `pairing`, which used to be counted in `nothing_found`.

**Changing the test.** The settings are the first line of the script in `index.html`:
`TEST` (its name), `ON`, `AWAY` (how long away ends a visit). After any change:

```sh
node scripts/gen-index-pages.js && node v2/build/build.js
```

- *Stop*: `ON=false`. Everybody is back on the current site within ten minutes (the
  cache of GitHub Pages). The links that open one version go on working.
- *Restart, or change a version in a way that matters*: a new `TEST` name, for example
  `abc-2`. The result starts from zero. Put the same name and the start day in the script
  of the private sheet (`CONFIG.teste`).
- *Adopt one of them*: see `v2/README.md`, "Leaving or adopting".
- Changed `ab.js`? Raise its `?v=` in `index.html` before running the two generators.

**Checks.**

```sh
mkdir -p /tmp/v2-test && (cd /tmp/v2-test && npm install jsdom)
NODE_PATH=/tmp/v2-test/node_modules node scripts/test-ab.js
```

It follows the draw from every address in every language, through reloads, tabs and
returns, and compares the events of the three versions. After publishing, open
`/scripts/ab-check.html` and press "Run the check": in about two minutes it uses the three
versions the same way in this browser and compares what Google's script would send.
Nothing is sent, unless the address has `?send=1`; then the events reach the reports with
the test `preview`. `?size=1280x800` uses a computer's window instead of a phone's,
`?ab=b,c` only those versions, and `?run=1` starts by itself.

To look at B and C side by side: `/v2/build/events-check.html?view=390x844&lang=pt,en,he`.

## Watch pairing link

Two kinds of app show a code on the watch, and each code is typed on its own page:

| Code of | Page | Size | Apps |
|---|---|---|---|
| Strava | `https://api.mmendelson.com/pair` | 4 | Route Silhouette, Premium Route Silhouette |
| Football Matches | `/fm-pair/?lang={language}` | 5 | Football Matches |

People look for these pages in the search of this site, or type the code itself in it
(owner, 2026-12-30: "preciso que vc bole a forma ideal para as pessoas encontrarem esse
link facilmente"). So the search answers with the way in, right under the box, on the
three versions of the page:

| Typed | What shows |
|---|---|
| "strava", or something close to it | The Strava shortcut, and the apps that use it |
| football, its words (team, match...) or "football matches" | The Football Matches shortcut, and the app |
| "code", "pair", "connect" and the like | Both shortcuts |
| Something that looks like a code | The shortcut of the app whose code has that size |
| A name that no app has | "No app with that name." and both shortcuts |
| The name of another app | Nothing extra |

The words are known in the 28 languages, and any of them answers on any page: many people
type in English on a page in their own language. Accents, capitals, an unfinished word and
a slip in a long word are forgiven.

There is also a quiet link (`.pair-link`) on the cards of the two Strava apps, below the
store badge.

**Where each thing is.**

| What | Where |
|---|---|
| Words, sizes of the codes, which shortcut shows | `assets/js/pairing.js`, one file for the three versions |
| The shortcuts | `#pairing` in `index.html`. `v2/build/build.js` copies them to B and C |
| Texts, 28 languages | `pairHint`, `pairLink`, `pairTeams`, `searchNone` in `assets/js/i18n.js` |
| Look | "PAIRING SHORTCUT" in `assets/css/visual.css`, copied to B and C by the build |
| Tests | `scripts/test-pairing.js` |

**Adding an app that uses a code.**

1. *An app that uses the Strava page*: add its name to `apps` of `strava` in
   `assets/js/pairing.js`, and the line `.pair-link` to its card in `index.html`. Go to 5.
2. *A page of its own*: add an entry to `PAIRINGS` in `assets/js/pairing.js`: `id` (goes in
   the events), `page` (a piece of the address that only this link has), `apps` (the names on the
   cards), `code` (how long it is) and `words` (what people call the subject, a line for
   each language). Two apps with codes of the same size: the first of the list answers for
   a code, so show both or change the size.
3. Add its link to `#pairing` in `index.html`, like the other two, with the picture and the
   name of the app.
4. Add its text to `assets/js/i18n.js` in the 28 languages, as short as the other two: it
   has to fit a small phone.
5. Raise the `?v=` of the files you changed in `index.html` and run the generators:

   ```sh
   node scripts/gen-index-pages.js && node v2/build/build.js
   ```

6. Add what people would type to `scripts/test-pairing.js` and run the tests:

   ```sh
   NODE_PATH=/tmp/v2-test/node_modules node scripts/test-pairing.js
   NODE_PATH=/tmp/v2-test/node_modules node v2/build/test.js
   NODE_PATH=/tmp/v2-test/node_modules node scripts/test-ab.js
   ```

7. After publishing, open `/pt/?ab=a`, `?ab=b` and `?ab=c` on a phone and search for it, and
   run `/scripts/image-check.html` and `/v2/build/pictures-check.html`.

**To add a word** people use, only the lines `words` (one app) or `ANY` (any app) in
`assets/js/pairing.js`, then steps 5 and 6. The searches that found nothing are on the
private page "Métricas do site". Some of them are real codes: never copy one to this
repository, which is public. Tests use made-up ones.

**Events.** The typed text never goes in these, because it may be a code. Names and
parameters by version:

| Event | When | A | B and C | The three, `ab_*` |
|---|---|---|---|---|
| `pair_view` | a shortcut stayed for 1.2 s, or was clicked before that; once per page for each reason | `content_type`, `method` | `v2b_pair_view`, `v2c_pair_view`: the same | `ab_pair_view`: `content_id`, `method`, `link_id` (`search`), `seconds` |
| `pair_click` | a pairing page was opened | `content_type`, `method`, `app_name` (`none` from the search), `location` (`card`, `search`) | `v2b_pair_click`, `v2c_pair_click`: `content_type`, `method`, `content_id` (app, only from the details), `link_id` (`sheet`, `search`) | `ab_click` with `content_type` `pair`: `content_id`, `method`, `link_id` |

- Which pairing: `strava` or `football_matches`.
- `method`, why it showed: `name` (Strava or football was typed), `word` (code, pair...),
  `code` (looks like a code), `nothing` (no app has that name). A link on a card or in the
  details has none.

## Links to the FAQ

Since 2026-12-26, the same three links in A, B and C, always in the language of the page:

- **"How to use it"** (`.help-link`) on the card of every app with a question of its own in
  the FAQ (the six data fields, Football Matches, Route Silhouette and its Premium), below
  the store badges, straight to that question. B and C show it in the details, where the
  pairing link also is: `v2/assets/core.js` reads it from the card, so there is nothing to
  set there. `v2/build/test.js` fails when an app with a question has no link;
- **"FAQ"** (`.foot-faq`) in the footer, to the whole page.

In `index.html` they point to `/faq/en/`, and `scripts/gen-index-pages.js` puts the
language in. Texts: `howTo` and `faq` in `assets/js/i18n.js`, 28 languages; `faq` is the
title of the FAQ in each one, and `v2/build/test.js` fails if they differ. They are quieter
than the store badges on purpose. Event: `faq_click`, with `app_name` (`none` from the
footer) and `location` (`card` or `footer`).

For a store description, use the address without a language, which picks it by itself:

| App | Address |
|---|---|
| Live Time Predictor | <https://apps.mmendelson.com/faq/#live-time-predictor> |
| Pacer | <https://apps.mmendelson.com/faq/#pacer> |
| Tracker | <https://apps.mmendelson.com/faq/#tracker> |
| Live Predictor Premium | <https://apps.mmendelson.com/faq/#live-predictor-premium> |
| Split Pacer Pro | <https://apps.mmendelson.com/faq/#split-pacer-pro> |
| Live Pace Speed Calculator | <https://apps.mmendelson.com/faq/#live-pace-speed-calculator> |
| Football Matches | <https://apps.mmendelson.com/faq/#football-matches> |
| Route Silhouette and Premium Route Silhouette | <https://apps.mmendelson.com/faq/#route-silhouette> |
| Any other app | <https://apps.mmendelson.com/faq/> |

## Structured data

The home page carries an `ItemList` of `schema.org/SoftwareApplication`
entries — one per app card — so search engines read the pages as a software
catalogue (the query space where this markup helps). It is generated by
[`scripts/gen-index-pages.js`](scripts/gen-index-pages.js), which reads each
`.card` in `index.html` (name, Connect IQ store URL, icon, and category from
the `#data-fields` / `#watch-faces` section) and rewrites the block between the
`<!-- apps-jsonld:start -->` / `<!-- apps-jsonld:end -->` markers. Nothing is
hardcoded — re-run the generator after adding or editing a card. The same block
is language-neutral, so it is copied into all 28 localized pages.

**Deliberately omitted:** `aggregateRating` and `offers`/`price`. The cards show
download counts, not real star ratings, and prices aren't on the page — so
Google won't render the app *rich result* (stars/price) yet, but the entities
are declared correctly. Add rating/price to the generator **only** when real,
on-page data exists (never invent them — it violates schema policy).

## Sitemap and Google

`sitemap.xml` lists the pages that Google should show: the root, the 28 languages, the 28 FAQ
pages and the privacy policy in English. `gen-index-pages.js` writes the 28 languages; the rest
is by hand. List only an address that opens by itself: one that sends the reader elsewhere
(`/faq/`, `/privacy_policy/`, `/policy/`) stays out, and so do the tools (`/tracker/`,
`/live_tracker/`, `/fm-pair/`).

Google reads the file by itself once it was submitted, so a new page needs no new submission.
To submit it again, or after moving the site:

1. Open Google Search Console, property `mmendelson.com`, **Sitemaps**.
2. Paste `https://apps.mmendelson.com/sitemap.xml` and press **Enviar**.
3. The list below shows the status and how many pages were found. The count must match
   `grep -c '<loc>' sitemap.xml` (58 on 2027-01-01).

## FAQ

Answers for people who use the apps, with drawings that move. Each question has an address of its own (`https://apps.mmendelson.com/faq/en/#pacer`), to send to a user or to put in a store description; `/faq/#pacer` picks the language by itself.

The questions come in three groups, with a link to each one at the top of the page:

- **All apps:** what is the same for every app. `#not-showing`, `#look-and-options`, `#trial-or-not`, `#purchase-and-trial`, `#bundle`, `#internet`, `#usage-data`, always in this order;
- **Watch faces:** `#route-silhouette` (the free one and Premium in one answer, because they are set up the same way) and `#football-matches`;
- **Data fields:** `#which-data-field`, and one for each data field: `#live-time-predictor`, `#pacer`, `#tracker`, `#live-predictor-premium`, `#split-pacer-pro`, `#live-pace-speed-calculator`.

The address of each one is its key in `QUESTIONS`, in `build.js`; the ones about every app have theirs in `IDS`, in `general.js`. A new question may start in English only, until the owner validates it: `build.js` leaves it out of a language that does not have it yet, and says which ones lack it. Open since 2026-12-26: search engines may list it, the 28 pages are in `sitemap.xml`, and the site links to it ("Links to the FAQ" above).

It draws no version of the ABC test and looks the same to everyone. It only counts a store opened here for the version the visitor came from ("The ABC test" above, "The FAQ is part of the visit").

**The questions open and close.** The page starts as a short list of questions, one card each, all closed. Pressing one opens its answer right there and closes the other. The question stays on top while its answer is read, so one press closes it from anywhere. `/faq/en/#pacer` opens with that question open, and so does the address of any part of it (`#pacer-goal`). It is the browser's own `<details name="faq">`, so it works with the keyboard, with a screen reader and without JavaScript; `faq.js` only keeps the pressed question in its place and writes its address in the bar.

| File | What it is |
|---|---|
| `faq/build/text/{lang}.js` | All the words of one language, and nothing else |
| `faq/build/names.js` | The words inside the drawings: the ones of the app and of the watch menus, never ours |
| `faq/build/app-strings.json` | The app's own words, copied from its source by `app-strings.js`. **Do not edit by hand** |
| `faq/build/drawings.js` | The drawings: watch, phone, runner, and the screen of the Pacer. No words in it |
| `faq/build/split-drawings.js` | The screen and the settings of Split Pacer Pro |
| `faq/build/live-drawings.js` | The screens and the settings of the three with a grid of targets: Live Time Predictor, Live Predictor Premium and Live Pace Speed Calculator |
| `faq/build/tracker-drawings.js` | The page the followers of the Tracker see, and its steps |
| `faq/build/football-drawings.js` | The screens of Football Matches, its page to pick the teams and its steps |
| `faq/build/route-drawings.js` | The screens of Route Silhouette and of Premium, the map, and the steps |
| `faq/build/route-sections.js` | The two parts only Route Silhouette has: "Free or Premium?" and what to do when the route does not show up |
| `faq/build/general.js` | The questions about every app, and `OFFLINE`, the apps that do not ask for the internet |
| `faq/build/kiezel.js` | The screen with the code of Kiezel Pay, shown at the end of the free trial, and the four steps to unlock an app with a bundle already bought |
| `faq/build/letters.js` | How wide each letter is, so that a text never leaves its box in a drawing: the longer ones get smaller letters or a second line |
| `faq/build/settings.js` | "What each setting does", the last part of each answer: the settings of each app in its own order, what each one comes set to and how it looks on the watch |
| `faq/build/compare.js` | "Which data field should I use?", the six side by side |
| `faq/build/settings-drawing.js` | The settings on the phone, a long list that scrolls as it is filled in |
| `faq/build/build.js` | Puts the page together and writes `faq/index.html`, `faq/{lang}/index.html` and `faq/assets/family.css`. **Do not edit those by hand** |
| `faq/assets/pacer.js`, `split.js`, `live.js`, `tracker.js`, `match.js`, `route.js` | The numbers of each example, with the same sums as the app. A page only loads the ones its questions need |
| `faq/assets/faq.js`, `faq.css` | Movement and layout |
| `faq/build/test.js` | Checks without a browser |
| `faq/build/check.html` | Checks in a browser, on phone and desktop sizes |

After any change:

```sh
(mkdir -p /tmp/scratch && cd /tmp/scratch && npm install jsdom)
node faq/build/build.js && NODE_PATH=/tmp/scratch/node_modules node faq/build/test.js
```

The 28 pages are big, so the tests take about a minute. `test.js 1/4` runs only the first of
four parts, and the four can run side by side.

Then open <https://apps.mmendelson.com/faq/build/check.html> once it is live. It opens every language at 15 widths, from 280 to 1280 px, six pages at a time, and lists what is cut, sticks out, does not fit or is too small to read, with every question closed and with each one open. Then it opens and closes them one after the other, and drags the runner while paused and lists what lost its words or kept moving. With `?view=320,360,412&lang=en&at=pacer-goal` it shows the page at those widths, side by side. With `&ref=claude/some-branch` it does the same with a branch, before it is live.

The bar, the footer, the cookie notice, the analytics and the store links are read from `index.html`, `assets/css/visual.css` and `privacy_policy/en/`, and the hours of the free trial from `v2/config.json`. After changing one of those there, run `build.js` again; `test.js` says when the FAQ is out of date.

**How the drawings move.** Each drawing is one SVG with scenes. `data-scenes` on its `<figure>` has the time of each scene; `data-on` says in which scenes a part shows, `data-move` where it goes, `data-lit` when a name of the path lights up. A drawing only moves while it is on the screen, and each one has a pause button. The page is written in the scene that explains the most (`data-still`), so it is complete without JavaScript and for visitors who asked their phone for less movement.

**The pace is never the same.** Whoever looks at a drawing has to see that the average and the pace of the moment are two things, so the runner of each example speeds up and slows down: `RACE` in `faq/assets/pacer.js`, `split.js` and `live.js` says by how many seconds (`by`) at each part of the way. (The followers of the Tracker only see the average.) The average, the time and the finish come from the distance already run, as in the app. `test.js` fails when the two numbers are equal for most of an example.

**The order of the questions**, inside the watch faces and inside the data fields, is the order of their apps on the site, by the rule of versions B and C (`v2/README.md`, "Tags and order of the cards"), and an app without a question is skipped. An answer about two apps goes where the first of them is. Nothing is chosen by hand, except the questions about every app, which stay first and in their own order. `build.js` writes the order of the last known figures, read from `/v2/en/`, and `faq.js` works it out again with the figures of the moment, from the same service and the same rule (`v2/assets/core.js`). Figures that come late move a question only while nobody scrolled, pressed or opened anything; if they do not come, the last known order stays. So the FAQ is built after `/v2/`: `node v2/build/build.js && node faq/build/build.js`.

**Store buttons.** A paid app has two, always together and in this order: "Try it free" goes to the listing with the free trial (`kiezelpay` in `index.html`) and "Buy now" to the one paid through Garmin (`garmin-pay`). The app is the same in both, and the page says that either one will do. No prices. The names are the ones of the home page, read from `try` and `gpay` in `v2/build/strings.js`.

**Drawing rules.** Whole watch always, never cut. No Garmin logo or artwork. What the screen shows comes from the source of the data field, not from memory: names from its `strings.xml`, sums from its view.

**Colors of the screen.** Green and red mean what they mean on the watch. In Split Pacer Pro the pace turns red only when it is too slow for the goal, and "--" shows only when the goal is out of reach. In the other data fields: Live Time Predictor and Live Predictor Premium show a distance in green once it is behind, and the pace in green when it is faster than the average, in red when it is slower and in the color of the rest when it is the same; Live Pace Speed Calculator shows a goal in white when the pace of the moment is enough, red when it is not, and green once it is reached. The finish of Split Pacer Pro is the one of version 107: done in time, it shows the pace of the goal and stays green. (Version 106 shows "--" and red at every finish.) `test.js` checks every 10 meters of the example.

**Words inside a drawing.** Only what the app and the watch really write in that language. The data fields have 5 languages (English, French, German, Portuguese, Russian; Live Time Predictor only English and Portuguese, and its word "Pace" is English in both); in the others they write in English, so the drawing does too. The Tracker is the exception: what its followers see is `/tracker/`, a page of this site in the 28 languages, and the drawing takes its words from there. Split Pacer Pro also has Dutch and Spanish. Its words are read from the edition with the free trial, because the two editions word some settings in different ways; the Dutch and the Spanish ones come from the one paid through Garmin. The menus of the watch come from Garmin's manuals. A name that no source confirms is a picture (the runner for Run, the runner and a gear for Run Settings, a circle with a 1 for one field). `test.js` fails when a drawing has any other word.

When the app gets a new language or changes a word:

```sh
node faq/build/app-strings.js <key of the question> <source of the app> && node faq/build/build.js
```

A language that is new in the app also needs its line in `APP`, in `names.js`.

**The settings of an app.** Every setting has its line, in the order of the app and by the name the app gives it (`app-strings.json`), so people can go from one screen to the other. `SETTINGS` in `settings.js` has the order, what each one comes set to and a small piece of the screen where it helps; `settings` in `text/<lang>.js` has what it does, with `same` for what two apps or more have in common. It says what the setting is meant to do. When the app gains or loses a setting, change `IDS` in `app-strings.js`, run it, and `test.js` says what is missing. The values it comes with are in `properties.xml` of the app; when the two editions differ, the text says both.

**Which data field to use.** One question compares the six by what someone wants to know during the activity (when will I finish, how fast do I need to go, can others follow me). It comes right before the first data field, wherever the figures put it. A new data field goes in one of the `GROUPS` of `compare.js`, with two short sentences in the texts: what it does and when to use it. All of them are treated alike: the free one says it is free, and none is pushed.

**What the FAQ says is how the apps are meant to work**, as plain fact. It never says that something is being fixed or is still to come. When the code does something else, the code is what changes: report it, and write the answer for the right behavior.

**The questions about every app.** Read the source again before changing one of them, because most of what they say is not ours: Garmin's and Kiezel Pay's own help pages (refunds, ways to pay, codes, installing again), the pages of Kiezel Pay where a bundle unlocks an app (`#bundle`, drawn in `kiezel.js` with the words those pages have, always in English), the manifests of the apps (which ones ask for the internet: `OFFLINE`) and `/privacy_policy/` (usage data, where the FAQ only sums it up and sends people there). The two ways to pay are treated alike, with no prices, and "Garmin Pay" is explained once, because it is also the name of the wallet on the watch.

**To write to us: Contact Developer, never Report a Problem.** Both buttons are side by side on an app's page in the Connect IQ store, under "Additional Information". Report a Problem complains to Garmin, so no text for users ever sends anyone there, in any language and with no exception. The texts write `<b>{contact}</b>`, and `names.js` has the name the store gives that button in each language. `test.js` stops a text that sends people to report a problem.

**What Garmin solves with the buyer is not explained here.** The FAQ says who to ask for a refund and until when, with no steps, and never speaks of receipts. How to put an app on the watch and how to change its options stay, because that is about using the apps.

**Links and names inside a text.** `[words](#pacer-settings)` goes to a part of this page and `[words](https://...)` out of it. `{name}` is filled in by `build.js` with a word of the app, of the site or of the settings (`{try}`, `{gpay}`, `{h}`, `{page}`, `{free}`, `{contact}`), so it is never typed twice. A name that does not exist stops the build.

**Texts.** Nobody reviews the 28 languages after us, so write each one as a runner of that country would say it, not word by word from the English, and read it again later without the English beside it. Use the names of the Garmin menus in that language for "activity" and "data screen", talk to the reader in the same way (formal or not) as the rest of the site does, and never make the trial sound like it ends in a charge. The field works in any activity with distance: the example is a run, the text is not only for runners.

### Adding a question

English always comes first, and the owner validates it before any other language is written. `build.js` allows that: a language without the new block leaves the question out of its page, and `build.js` says which ones still lack it.

A question about every app needs only its texts, in `general` of the texts, and its key in `general.js`. For one about an app:

1. In `faq/build/text/en.js`, add a block next to `pacer` with the title and the texts. What is the same for every app (the words of the store buttons, the path on the watch, the colored arc) is read from `pacer`.
2. Draw what is new. The watch, the phone, the menu and the pressed button of `drawings.js` are ready to use. For another data field, make a file like `split-drawings.js`, and for a watch face one like `football-drawings.js` (its screen, its settings, the shape of each number; `about` says when one explanation is about several numbers) and one like `split.js` in `faq/assets/` (its sums, taken from the view of the app, and the moments of its example).
3. Add the app to `IDS` in `faq/build/app-strings.js`, with every setting it has, and run it, so the page uses the app's own words. Then list the settings in `settings.js` and say what each one does in `settings`, in the texts.
4. In `faq/build/build.js`, add the question to `QUESTIONS`. Its key becomes the address (`#key`). Its place on the page comes by itself, from the figures of its app.
5. Add its checks to `faq/build/test.js`.
6. Keep the English on a branch, look at it with `check.html?lang=en&view=400,1280&ref=claude/some-branch`, send the owner that link and wait. The FAQ is open, so what is published is seen by everyone. What he asks to change is changed in English only.
7. After he validates it, do the same block in every other language that already has a page, and read each one again later without the English beside it.
8. Once it is in the 28 languages, add the "How to use it" link to the card of the app in `index.html`, copied from the one of the Pacer, and run the three generators: `node scripts/gen-index-pages.js && node v2/build/build.js && node faq/build/build.js`.

### Adding a language

1. Copy `faq/build/text/en.js` to `faq/build/text/{code}.js`, with the codes of the privacy policy (`pt`, `pt-pt`, `zh-cn`, `he`...), and translate it.
2. In `faq/build/names.js`, add the names of the watch menus from Garmin's manual in that language, and the app's own language to `APP` if it has it.
3. Run `build.js`. The language menu, `/faq/` and the `hreflang` links take the new page by themselves.
4. Open `check.html?lang={code}` and look at it with `?view=`. Longer words are what breaks.

### Hiding it from search engines

Set `REVIEW` to `true` in `faq/build/build.js`, run it and take the pages out of `sitemap.xml`. `test.js` fails when the two disagree.

## Privacy policy

- **One policy for every app** (all current and future data fields and watch faces). Same document, localized into the site's 28 languages: `privacy_policy/{lang}/index.html`, each with the site's 🌐 language switcher.
- **Three entry paths, one document.** `/privacy_policy`, `/policy` and `/privacy` are each a small redirect (`<entry>/index.html`) that detects the browser language and forwards to `/privacy_policy/<lang>/` (default `en`). Keep all three in sync — they are generated together (see below). The canonical language pages live only under `/privacy_policy/<lang>/`.
- **Do not hand-edit the 31 generated HTML files** (28 languages + 3 redirect stubs). Edit the text in [`scripts/privacy-translations.js`](scripts/privacy-translations.js) (and the shared template/CSS in [`scripts/gen-privacy-policy.js`](scripts/gen-privacy-policy.js)), then regenerate:

  ```sh
  node scripts/gen-privacy-policy.js
  ```

  This rewrites the 28 localized pages and the three redirect stubs. Bump the "Last updated" date in `privacy-translations.js` when the policy content changes.
- **Section 5 says what Route Silhouette's server keeps.** It is `sStravaTitle` and `sStravaBody1` to `sStravaBody3`, plus the last sentence of `sIdBody`, in the 28 languages. It is the only section about an account login, and it has to match the server (`strava-backend`). Change it in the same piece of work as any of these:
  - what the server stores or reads from Strava, or who can open the drawing of the route;
  - the 30 days without a watch asking for the route, after which the data is deleted, or what stays after that;
  - how the user deletes the data, or where the server and its database are hosted.
- **Sections cite each other by number.** `sIdBody` cites sections 3 (live tracking), 4 (tide) and 5 (Strava). When a section comes in or goes out, renumber the titles and check those citations in every language.
