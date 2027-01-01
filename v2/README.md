# /v2/: the new design, versions B and C of the ABC test

This folder holds the second design of the apps page. Visitors never see its address: the
home page draws one of three versions at each visit and, for B and C, writes the page of
this folder in its own place, at `/{lang}/` (`README.md` at the root, "The ABC test").
Opened directly, `/v2/...` hands over to the same language of the home page. Every page
here names its current page as `canonical`, so search engines keep only one address.

**One page, two versions.** The generated page carries both; `<html data-ab="B">` or `"C"`,
set before anything is painted, shows one of them. The only difference is what a card has
under its figures (`acts` and `text` in `assets/core.js`):

| | B | C |
|---|---|---|
| Card | the selling line, "Testar grátis" and, on paid apps, the link "Comprar direto" | the button "Detalhes" |
| App at the top | the same as its cards | the same as its cards |
| Details, opened by the picture, the name or (C) the button | description, both store buttons side by side, pairing link, "How to use it", other versions | the same |

- Same 28 languages and same language detector as `/`.
- Two lists that never overlap, Watch faces and Data fields, 6 apps at first and 6 more
  at each "Ver mais" (`more` in `config.json`; owner, 2026-12-26: the site grows with each
  app). The search finds every app, shown or not.
- It sells, it does not explain, and it names no price.
- The figures are on every card, without a tap: downloads and, on a second line, the last
  7 days and the active users (owner, 2026-12-23). The app at the top and the details
  show the same three.

This folder follows the standard of the mmendelson.com family:
`BRAND_STANDARDIZATION.md` and `ANALYTICS_TRACKING.md` in the hub repo
(`mendelson/website`). Read both before changing the look or the events here. The
header, footer, language menu, cookie bar and colors are not written here: the
build copies them from the current site, so a change there arrives with the next
rebuild.

## Files

| File | What it is |
|---|---|
| `config.json` | The choices: blue button, apps per "Ver mais", from which numbers on things show, tag rules |
| `snapshot.json` | Last known total and launch date of each app, for when the live service is down |
| `assets/core.js` | Rules and markup, the same code in the builder and in the browser |
| `assets/v2.js` | Runtime: live numbers, search, details, cookies, events |
| `assets/v2.css` | What is only of this design. Phone first, computer from 760 px. The build puts it inside each page, after the family blocks and tokens it copies from `assets/css/visual.css`: as files, the styles came after the first drawing and the page jumped |
| `build/strings.js` | The 20 texts that exist only here, in 28 languages. The tags "new" and "pick" use the current site's words |
| `build/build.js` | Generates `index.html` and `{lang}/index.html`. **Do not edit those by hand** |
| `build/test.js` | Tests, no browser needed |
| `build/events-check.html` | Check of the events of B and C against Google's real script, and both side by side on a phone |
| `build/order-check.html` | Reads the order and the app at the top off the cards of the published pages |
| `build/pictures-check.html` | Measures that no picture of an app is cut, on 13 widths and in every language |

## Rebuild

```sh
node v2/build/build.js             # after changing anything here
node v2/build/build.js --numbers   # same, and refreshes snapshot.json from the live service
```

There is no build on GitHub: run it, commit the result.

## Adding an app

Nothing to do here. Add it to the current site as always (card in `index.html`,
texts in `assets/js/i18n.js`). Every visit to B or C compares its list with the
cards of the live `index.html` and, if they differ, takes the new one, with name,
picture, links and texts. The same goes for a changed link or a removed app.

Running `node v2/build/build.js` and committing puts the app in the page from
the first moment instead of a second after it opens. Worth doing, not required.

**Description.** The one from the current site (`appDesc`), on the cards of B and in the
details of every app. There is no second text
here on purpose (owner, 2026-12-25: the descriptions must be the same on both
sites). How to write one: README.md at the root, "The description". After changing
one there, rebuild here, or this design keeps the old text.

**Pairing.** The pages where the code of the watch is typed (Strava, Football Matches) show
right under the search, by the same rules and with the same links as the current site: the
build copies them from `/{lang}/index.html`, and `assets/js/pairing.js` at the root says when
each one shows. Nothing to set here: README.md at the root, "Watch pairing link". The sheet
of the apps that use Strava also has the link, from the `.pair-link` of the app's card.

## Choices in config.json

- `blueButton`: `"trial"` puts the free trial (KiezelPay listing) on the blue button and
  the Garmin Pay listing as the link under it, or as the second button of the details.
  `"garmin_pay"` swaps the two. Rebuild after changing it.
- `more`: how many apps each category shows at first and adds at each "Ver mais".
- `trialHours`: how long the trial lasts, written on the sheet's button.
- `showFrom`: from which number on a figure shows, 7 as on the current site. Each
  of the three stands by itself: an app with 74 downloads and 2 active users shows
  only the downloads.
- `tags`: from when an app is new (`newDays`), first of the week (`hotWeek`) or rising
  (`hotWeek`, `hotTotal`, `hotShare`). See the next section.

## Tags and order of the cards

The order follows the tags, and the tags follow the figures, so the order can be checked
by looking (owner, 2026-12-26: a launch at each end of the list and a rising app behind
less relevant ones read as disorder, and the paid Route Silhouette belongs near the top).
Nothing is chosen by hand: it is all worked out again, from the figures of that moment,
each time someone opens the page. Watch faces and data fields go by the same rule, each
category by itself (owner, 2026-12-26: the same care for both, in highlights, tags and
order), so each list has its own first of the week and its own most downloaded. A card has
one tag at most, the first that fits:

| Place in the list | Tag, in Portuguese | Which app |
|---|---|---|
| 1 | Nº 1 da semana (`first`) | the most downloaded of its category in the last 7 days, from 10 up |
| 2 | Destaque (`pick`) | the most downloaded paid app of each category |
| 3, or 1 without a first of the week | O mais baixado (`top`) | the most downloaded of its category, when it is not its first of the week |
| 4 | Em alta (`hot`) | 10 or more in the week, 100 or more in total, and the week worth 15% or more of the total |
| 5 | Lançamento (`new`) | the first 30 days |
| 6 | no tag | the others |

- Inside a step: more downloads in the last 7 days first, then the newest launch, then more
  people using it in the last 7 days, then more in total. The first and the third count from
  `showFrom` up, as on the card, so nothing hidden decides a place.
- People using it come before the total because the total only grows: data fields have a
  handful of downloads a week, and by the total alone their order would never change.
- The floors (10 in the week, 100 in total, 15%) are the same in both categories. A data
  field gets "Nº 1 da semana" or "Em alta" when it earns it, not to fill the list.
- "Destaque" is the current site's own word for it (`featuredReasons.spotlight`).

**The top of the page** has one app, always (owner, 2026-12-26: there will not always be a
launch), and no carousel. It can be of either category, by the same rule. It is the first
that exists of:

1. the newest launch, for its first 30 days;
2. the rising app ("Em alta") that grew the most;
3. the paid app: of the two with the tag "Destaque", the one with more downloads in the
   last 7 days.

It is chosen again when the live figures arrive, unless the visitor already scrolled or
opened something: then the app they were shown stays there. It stands under no category, so
there "Nº 1 da semana" and "O mais baixado" mean the whole page (`wide` in `core.js`), and
the first of the week of a category is "Em alta" there if it fits.

The current site (A) keeps its own order (`RANK_WEIGHTS` in `script.js`), its tags and its
carousel, which already treat both categories alike. In its order the week weighs 35%; when
no card of the category has 7 downloads in the week, the people using each app in the week
take that place (`MIN_CREDIBLE_WEEK`), so that one download does not turn the list over.

The questions of the FAQ follow the order of the lists here ("FAQ" in the main README).

**Until the live figures arrive** the page opens in the order of the last known ones
(`last_week` in `snapshot.json`). They are never shown: grey bars keep the place of the
numbers and of the two tags that depend on the week, "Nº 1 da semana" and "Em alta". The
other tags are there from the start. When the figures come the cards glide to their new
places, unless the visitor is reading an app or searching at that moment. If they do not
come, the bars go away, those two tags do not show and the totals give the order.

## Numbers

Same public service as the current site; the address is read from
`assets/js/script.js` at build time. If it does not answer, the page keeps the
total and launch date of `snapshot.json` and hides weekly figures and the tags
that depend on them. `node v2/build/build.js --numbers` refreshes that file.

## Events

Same Google Analytics property (`G-0MHS4QK452`), names of their own for each version: B
sends `v2b_...` and C sends `v2c_...`. Cookies follow the family's rule, the same as on the
current site (Consent Mode v2, `ANALYTICS_TRACKING.md`): before a yes, and after a no,
only anonymous signals with no cookie, which is what the notice says; a yes or a no holds
from that moment on. Until 2026-12-27 nothing at all was sent here without a yes, so the
current site counted visits that this design did not. The answer is shared with the whole mmendelson.com family (`mm_consent`,
`mm_consent_v`), so whoever already answered is not asked again. Outside the test (this
page opened in some other way) nothing is counted.

| Event, after `v2b_` or `v2c_` | When | Parameters |
|---|---|---|
| `page_view` | page opened | |
| `ciq_click` | **conversion**: opened an app at the store | `link_url`, `link_domain`, `content_id` (app), `method` (`trial`, `garmin_pay`, `free`), `link_id` (`launch`, `list`, `sheet`: where the button was) |
| `version_click` | opened another version of an app (Lite, Mirror, Miles) | `link_url`, `link_domain`, `content_id`, `link_text`, `link_id` |
| `app_open` | opened the details of an app | `content_id`, `link_id`, `method` (`button`, `picture`) |
| `show_more` | pressed "Ver mais" | `content_type` (`watch`, `data`), `results` (apps showing by then) |
| `tab_click` | tapped a category | `content_type` (`watch`, `data`) |
| `section_view` | a list reached the middle of the screen, once per page | `content_type` |
| `search` | stopped typing for 1.2 s | `search_term`, `results` |
| `faq_click` | opened the FAQ | `link_url`, `link_domain`, `content_id` (app, only from the details), `link_id` (`sheet`, `footer`) |
| `pair_view` | the search showed the way to a pairing page, once per page for each reason | `content_type` (`strava`, `football_matches`), `method` (`name`, `word`, `code`, `nothing`), `link_id` (`search`) |
| `pair_click` | opened a pairing page | `link_url`, `link_domain`, `content_type` (`strava`, `football_matches`), `content_id` (app, only from the details), `method` (why it showed, only from the search), `link_id` (`sheet`, `search`) |
| `language_change` | picked a language | `to_lang`, `method` (`globe`) |
| `site_switch_click` | went to Home or Run | `to_site` (`home`, `run`), `location` (`header`, `footer`) |
| `link_click` | any other link | `link_url`, `link_domain` |
| `contact_click` | tapped the e-mail button | |

The three versions also send the same `ab_*` events, which are the ones to compare:
`README.md` at the root. All of them carry `content_group` (`B` or `C`), `group_id` (the
test), `ui_lang`, `ui_theme` and `display_mode`. `results`, `to_lang`, `to_site` and
`location` need a custom metric or dimension to show in reports; the others Google
Analytics already knows. Until 2026-12-26 this design had one version, `v2_...`, with the
content group `v2`.

`search_term` goes in lower case, 40 characters at most, and is not sent when it
has an `@` or six digits in a row. It shows which apps people look for and do not
find. The family rule against sending the text of a search has an exception for
the apps site, written in `ANALYTICS_TRACKING.md` (privacy rule 3).

**What Google counts by itself.** The automatic `scroll`, outbound `click` and
the like are held back here (`ownEventsOnly` in `assets/v2.js`), because they
would carry the same names as on the current site. `session_start`, `first_visit`
and `user_engagement` cannot be renamed or turned off for one page. The address is the
same in the three versions, so only the content group (`A`, `B`, `C`) tells them apart.

## Checks

```sh
# Tests. jsdom is not kept in this repo.
mkdir -p /tmp/v2-test && (cd /tmp/v2-test && npm install jsdom)
NODE_PATH=/tmp/v2-test/node_modules node v2/build/test.js
```

After publishing:

1. `/v2/build/events-check.html`, button "Run the check": uses B and then C the way
   a visitor would and lists every event that Google's script tries to send. The
   hits are read and held there, so reports are not affected.
2. `/v2/build/events-check.html?view=390x844&lang=pt,en,he`: B and C at phone size, side
   by side. `&ab=c` shows one, `&y=900` scrolls them, `&open=Meridian` opens an app.
3. `/v2/build/pictures-check.html`: runs by itself in a few minutes and says
   "All good" or which picture is cut, covered, dimmed or stretched, and where. It
   opens B and C in every language on 13 widths, from 320 to 1920 px, with every app
   showing, a search, the details of every app and every app at the top of the page, since
   any may be the next one there. Nothing goes to Google. `?ab=b&lang=pt,he` measures less.
4. `/v2/build/order-check.html`: runs by itself in under a minute. Reads the order
   and the app at the top off the cards with the live figures, with made-up ones (a launch,
   no launch, nothing rising either, and figures that arrive after the visitor scrolled)
   and with none at all. Says "All good" or which card is out of place, and writes
   today's order too.

## Leaving or adopting

Turn the test off first (`ON=false`, README at the root). To drop the design, delete
`/v2/` and its line in the path map of the main README. To adopt B or C, its page takes the
place of the current one at `/{lang}/`: the title, description and structured data are
already the same, and what is left is to make `build.js` write there, with the version
fixed and its own canonical.
