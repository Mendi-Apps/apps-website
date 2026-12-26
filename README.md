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

## Path map

| Path | What it is |
|---|---|
| `/` | Language detector → redirects to `/{lang}/` |
| `/{lang}/` (28: `/de/ /en/ /es/ … /pt/ /pt-pt/ /zh-cn/ /zh-tw/ /he/ …`) | The apps showcase. Same page in every language; the crawler-facing head (`<html lang>`, `<title>`, `<meta description>`, self-canonical) is baked per language, the visible text is swapped client-side by `assets/js/i18n.js`. Generated from `index.html` — see below. |
| `/v2/`, `/v2/{lang}/` | Alternative design of the apps showcase, live side by side with the current one and in an A/B test with it (see "The A/B test"): canonical to the current pages, own analytics events (`v2_*`), not linked from anywhere. Reads the apps from `index.html`. See [`v2/README.md`](v2/README.md). |
| `/tracker/` | Garmin Tracker Data Field companion (reads `?trackId=…`; migrated here from mmendelson.com/tracker, which redirects here preserving the query) |
| `/live_tracker/` | Real-time Garmin LiveTrack map follower (renamed from `/tracker/`; per-user links `/live_tracker/?user=<user>`) |
| `/tracker/<user>` (legacy) | Caught by `404.html` → `/live_tracker/?user=<user>` (old Live Track share links) |
| `/live_tracker/<user>` | Caught by `404.html` → `/live_tracker/?user=<user>` |
| `/privacy_policy/{lang}/` | Canonical localized privacy policy (generated) |
| `/privacy_policy/ /policy/ /privacy/` | Language-detecting redirect stubs → `/privacy_policy/<lang>/` (generated) |
| `/garmin-pricing/` | Redirect stub → KiezelPay checkout (`kiezelpay.com/code/?s=…`). Centralized here so `mmendelson.com/garmin-pricing` and any other site only ever have to hop through this one URL. |
| `/404.html` | Pretty-URL router (per-user tracker links) + fallback |

**Editing the main page.** `index.html` is the single source (it is also the
English root that redirects `/` → `/{lang}/`). Edit it, then regenerate the
28 language copies:

```sh
node scripts/gen-index-pages.js
```

The generator ([`scripts/gen-index-pages.js`](scripts/gen-index-pages.js))
copies `index.html` verbatim into the 28 `{lang}/index.html`, stamping only
four head fields per language: `<html lang>` (plus `dir="rtl"` for `he`), `<title>`, the meta description,
and a self-`canonical` (`https://apps.mmendelson.com/{lang}/`). This gives each
URL a real per-language identity for search engines and social previews while
the runtime i18n (`assets/js/i18n.js`, which reads the language from the URL
path) keeps translating the visible content. The shared `hreflang` cluster is
identical across all copies (reciprocal, as required); the root `/` keeps its
canonical to `https://apps.mmendelson.com/` as the `x-default`. Per-language
`<title>`/description strings live in the generator's `T` table — bump them
there, not in the generated files. **Do not hand-edit the 28 generated
`{lang}/index.html` files.**

## Adding an app

- **Card** in `index.html`: set `data-name` exactly as the row key in the metrics API (Google Apps Script), e.g. `Split Pacer Pro`. The card goes in the section of what the app IS — `#watch-faces` or `#data-fields` — because that section is also its JSON-LD `applicationSubCategory` and its category in the carousel (Demotivation, a watch face, sat in Data Fields from 2026-10-25 to 2026-11-06). The `badge-slot` says what it costs: `<span class="trial" data-i18n="freeTrial">FREE TRIAL</span>` on a paid app, `<span class="free" data-i18n="freeBadge">FREE</span>` on a free one (`isPaid` in `script.js` keys on `.trial`, never on `.free`). Its description goes into `appDesc` in `assets/js/i18n.js` for all 28 languages, keyed by `data-name`, and the English one, word for word, into the card's `<p>` (see **The description**). After editing the cards, run `node scripts/gen-index-pages.js` — it refreshes the `SoftwareApplication` structured data (see "Structured data" below) and the 28 language copies.
- **Thumbnail** in `img/`; for Split Pacer Pro the icon is exported from `../SplitPacerPro/resources/drawables/launcher_icon.svg` (512px PNG as `img/split-pacer-pro.png` — regenerate with the `SplitPacerPro` script `npm run export-launcher-icons` or a one-off `node` + `@resvg/resvg-js` resize if the SVG changes).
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
  3. Run `node v2/build/build.js`, so `/v2/` takes the same text.
- **Time per highlight in the carousel** (owner, 2026-12-23: the time was too long, but must let people read). A highlight stays as long as its text takes to read: 1.3 s for the picture, the label and the name plus 0.05 s a letter, from 3.5 s to 5 s, in each language (`carouselTime` in [`assets/js/i18n.js`](assets/js/i18n.js); a Chinese character counts 3 letters, a kana or a Korean syllable 2). That is where the 74 letters come from: more would not fit in 5 s. After a swipe or a tap it stays 1 s longer (`CAROUSEL_AFTER_TOUCH_MS` in `script.js`), and it does not move while a finger is on it, while the loading screen is up or before the carousel reaches the middle of the screen.

## Checking the pictures and the carousel

No picture may be cut, on any phone, in any language (owner, 2026-12-23). The
check is a page, because only a real browser knows where a picture ends up:

1. Open <https://apps.mmendelson.com/scripts/image-check.html> and press **Run
   the check**. It opens the current site and `/v2/` in the 28 languages, at 26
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

## The A/B test

Current site against `/v2/`: which one sends more people to the store? Started for
the owner on 2026-12-25. The result is on his private page "Métricas do site".

**How a visitor gets a version.** The first script of `index.html` (`<script id="ab">`,
copied to every language page by the generators) draws half and half, once per
browser, and keeps the answer in `localStorage`, key `mm_ab`. So somebody who
comes back sees the same site, which is what makes the two comparable. A visitor
drawn for `/v2/` goes from `/pt/` to `/v2/pt/` before anything is painted; at `/` it is
the one redirect that was already there. The address keeps its campaign
(`?utm_...`) and its section, and the page where the visitor came from is handed on,
so both versions know the origin.

| Case | What happens |
|---|---|
| No JavaScript, storage blocked, page inside a frame | Current site, not in the test |
| `/v2/...` opened directly | Shown as always; counts only if that browser was drawn for it |
| `/pair`, `/live_tracker/`, `/tracker/`, `/privacy_policy/` | Not touched |
| Search engines | `/v2/` points to the current page with `rel="canonical"`, as [Google asks](https://developers.google.com/search/docs/crawling-indexing/website-testing). Not `noindex`: the draw can send a crawler there too, and the current page would leave the results |

**Links for our own browsers.** They work with the test on or off:

| Address | What it does |
|---|---|
| `apps.mmendelson.com/?ab=off` | Takes this browser out of the test for good (current site) |
| `apps.mmendelson.com/?ab=v2`, `?ab=current` | Opens that version as a preview. Its events have the test `preview` and stay out of the result |
| `apps.mmendelson.com/?ab=on` | Back to the draw |

**Events.** `assets/js/ab.js`, the same file on both versions, only for browsers in the
test and only after the cookie bar is accepted. The events each site already had
(`ciq_click`, `v2_ciq_click`...) go on unchanged.

| Event | When | Parameters |
|---|---|---|
| `ab_view` | page opened | `content_type`: `drawn` (the page of the draw) or `kept` |
| `ab_store` | **conversion**: opened an app at the store | `content_id` (app), `method`, `link_id` (place), `link_url`, `link_domain`, `level` (seconds on the site until then: `0-10`, `11-30`, `31-60`, `61-180`, `181+`), `percent_scrolled`, `seconds`, `clicks`, `opens` (first, second... of the visit) |
| `ab_click` | anything pressed | `content_type` (what it is), `content_id` (which), `link_id` (place), `link_url`, `method`, `seconds`, `clicks` |
| `ab_app_view` | an app stayed at least half on screen for a whole second, once per visit and place | `content_id` (app), `link_id`, `seconds` |
| `ab_scroll` | went deeper on the page, once a second at most: 10, 20 ... 100% | `percent_scrolled`, `content_id` (same number) |
| `ab_time` | reached 5, 10, 15, 20, 30, 45, 60, 90, 120, 180, 240, 300, 600 s on the site | `content_id` (seconds), `seconds`, `percent_scrolled` (the deepest mark so far) |
| `ab_search` | stopped typing for 1.2 s | `search_term`, `content_type` (`found`, `nothing_found`), `seconds` |

- Every one carries `content_group` (the version: `current` or `v2`) and `group_id` (the
  test: `v2-1`, or `preview`).
- `method`: `kiezelpay` (the listing with the free trial), `garmin_pay`, `free`,
  `other_version` (Lite, Mirror, Miles).
- `link_id`: `highlight` (carousel or launch card), `list`, `details` (the sheet of `/v2/`),
  `search`, `header`, `footer`, `more`, `cookies`, `page`.
- `content_type` of a click: `store`, `app_details`, `category`, `search`, `language`,
  `language_menu`, `site`, `social`, `contact`, `pair`, `other_versions`, `carousel`, `tag`,
  `privacy`, `cookies`, `close`, `menu`, and `no_action`, a press where nothing answers.
- The clock runs only with the page in sight, after the opening animation, and stops
  after a minute without a sign of the visitor. A visit goes on through a change of
  language and ends after half an hour away. Its state is in `sessionStorage`,
  `mm_ab_visit`.
- **A mark counts for all the smaller ones.** Google's script throws events away when many
  come at once: it takes about 20 together and then a few a second, all the events of the
  page included. A fast scroll on the current site sends some 20 of its own. So `ab_scroll`
  sends only the deepest mark, `ab_time` repeats it, and "reached 50%" is read as any mark
  of 50 or more. Never build a number that needs every mark to arrive.
- **What the page notices by itself waits for room** (`ab_scroll`, `ab_time`,
  `ab_app_view`): `ab.js` counts everything the page sends and lets them out a few a
  second, and all at once when the visitor leaves. A click, the store and a search never
  wait. `seconds` is always the moment it happened, not the moment it left.
- Names were picked among those GA4 already shows in reports. `seconds`, `clicks` and
  `opens` need a custom metric to be read there.

**Changing the test.** The settings are the first line of the script in `index.html`:
`TEST` (its name), `ON`, `SHARE` (% of `/v2/`). After any change:

```sh
node scripts/gen-index-pages.js && node v2/build/build.js
```

- *Stop*: `ON=false`. Everybody is back on the current site within ten minutes (the
  cache of GitHub Pages).
- *Restart, or change either site in a way that matters*: a new `TEST` name, for
  example `v2-2`. Everybody is drawn again and the result starts from zero. Put the
  same name and the start day in the script of the private sheet (`CONFIG.teste`).
- *Everybody on `/v2/` for a while*: a new `TEST` name and `SHARE=100`. To adopt it for
  good see `v2/README.md`, "Leaving or adopting".
- Changed `ab.js`? Raise its `?v=` in `index.html` before running the two generators.

**Checks.**

```sh
mkdir -p /tmp/v2-test && (cd /tmp/v2-test && npm install jsdom)
NODE_PATH=/tmp/v2-test/node_modules node scripts/test-ab.js
```

It follows the draw from every address in every language and compares the events of
the two versions. After publishing, open `/scripts/ab-check.html` and press "Run the
check": in a minute and a half it uses both versions the same way in this browser and
compares what Google's script would send. Nothing is sent, unless the address has
`?send=1`; then the events reach the reports with the test `preview`. `?size=1280x800`
uses a computer's window instead of a phone's, and `?run=1` starts by itself.

## Watch pairing link

Route Silhouette and Premium Route Silhouette show a code on the watch that is
typed at `https://api.mmendelson.com/pair`. People were typing it in the search
of this page, so there is a quiet link to that address (`.pair-link`):

- on the cards of those two apps, below the store badge. An app that starts to
  use the same pairing gets the same line in its card. **Football Matches does
  not**: its codes belong to `/fm-pair/`;
- below the search box, only when nothing matches what was typed.

Texts: `pairLink`, `searchNone` and `pairHint` in `assets/js/i18n.js`, 28
languages. Event: `pair_click`, with `app_name` (`none` from the search) and
`location` (`card` or `search`). The typed text never goes in it.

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

## Privacy policy

- **One policy for every app** (all current and future data fields and watch faces). Same document, localized into the site's 28 languages: `privacy_policy/{lang}/index.html`, each with the site's 🌐 language switcher.
- **Three entry paths, one document.** `/privacy_policy`, `/policy` and `/privacy` are each a small redirect (`<entry>/index.html`) that detects the browser language and forwards to `/privacy_policy/<lang>/` (default `en`). Keep all three in sync — they are generated together (see below). The canonical language pages live only under `/privacy_policy/<lang>/`.
- **Do not hand-edit the 31 generated HTML files** (28 languages + 3 redirect stubs). Edit the text in [`scripts/privacy-translations.js`](scripts/privacy-translations.js) (and the shared template/CSS in [`scripts/gen-privacy-policy.js`](scripts/gen-privacy-policy.js)), then regenerate:

  ```sh
  node scripts/gen-privacy-policy.js
  ```

  This rewrites the 28 localized pages and the three redirect stubs. Bump the "Last updated" date in `privacy-translations.js` when the policy content changes.