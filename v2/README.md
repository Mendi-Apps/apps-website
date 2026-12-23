# /v2/: the alternative design

`apps.mmendelson.com/v2/` is a second design of the apps page, live next to the
current one. The current site is not touched: nothing outside this folder
belongs to it, nothing on the current site links or redirects here, and every
page here is `noindex`, so search engines keep only the current site.

- `/v2/` detects the language and goes to `/v2/{lang}/`, with the same detector
  and the same 28 languages as `/`.
- One tap from the first screen to the store. Two lists that never overlap,
  Watch faces and Data fields. Real numbers on every app.

## Files

| File | What it is |
|---|---|
| `config.json` | The choices: blue button, from which numbers on things show, tag rules |
| `snapshot.json` | Last known total and launch date of each app, for when the live service is down |
| `assets/core.js` | Rules and markup, the same code in the builder and in the browser |
| `assets/v2.js` | Runtime: live numbers, search, details, cookies, events |
| `assets/v2.css` | Phone first, computer from 760 px |
| `build/strings.js` | The 24 texts that exist only here, in 28 languages |
| `build/build.js` | Generates `index.html` and `{lang}/index.html`. **Do not edit those by hand** |
| `build/test.js` | Tests, no browser needed |
| `build/events-check.html` | Check of the events against Google's real script, and a phone preview |
| `build/pictures-check.html` | Measures that no picture of an app is cut, on 13 widths and in every language |

## Rebuild

```sh
node v2/build/build.js             # after changing anything here
node v2/build/build.js --numbers   # same, and refreshes snapshot.json from the live service
```

There is no build on GitHub: run it, commit the result.

## Adding an app

Nothing to do here. Add it to the current site as always (card in `index.html`,
texts in `assets/js/i18n.js`). Every visit to `/v2/` compares its list with the
cards of the live `index.html` and, if they differ, takes the new one, with name,
picture, links and texts. The same goes for a changed link or a removed app.

Running `node v2/build/build.js` and committing puts the app in the page from
the first moment instead of a second after it opens. Worth doing, not required.

## Choices in config.json

- `blueButton`: `"trial"` puts the 24 hour free trial (KiezelPay listing) on the
  blue button and the Garmin Pay listing on the quiet link. `"garmin_pay"` swaps
  the two. Rebuild after changing it.
- `show`: totals show from 100 downloads, weekly installs and active users from
  10. Below that the app shows its launch date, if it is recent, or nothing.
- `tags`: one per app at most, in this order: first of the week, most downloaded,
  new (30 days), rising (10 or more installs in the week, 100 or more in total,
  and the week worth at least 15% of the total).

The order of each list uses the same weights as `RANK_WEIGHTS` in the current
`script.js`, so a comparison between the two sites measures the design. If they
change there, change them in `core.js` too.

## Numbers

Same public service as the current site; the address is read from
`assets/js/script.js` at build time. If it does not answer, the page keeps the
total and launch date of `snapshot.json` and hides weekly figures and the tags
that depend on them.

## Events

Same Google Analytics property (`G-0MHS4QK452`), names of their own. Nothing is
loaded or sent before the visitor accepts the cookie notice. The answer is shared
with the whole mmendelson.com family (`mm_consent`, `mm_consent_v`), so whoever
already answered is not asked again. Everything else kept in the browser is
called `v2_`.

| Event | When | Parameters |
|---|---|---|
| `v2_page_view` | page opened | |
| `v2_ciq_click` | **conversion**: opened an app at the store | `link_url`, `link_domain`, `content_id` (app), `method` (`trial`, `garmin_pay`, `free`), `link_id` (`launch`, `top`, `list`, `sheet`: where the button was) |
| `v2_version_click` | opened another version of an app (Lite, Mirror, Miles) | `link_url`, `link_domain`, `content_id`, `link_text`, `link_id` |
| `v2_app_open` | opened the details of an app | `content_id`, `link_id` |
| `v2_tab_click` | tapped a category | `content_type` (`watch`, `data`) |
| `v2_section_view` | a list reached the middle of the screen, once per page | `content_type` |
| `v2_search` | stopped typing for 1.2 s | `search_term`, `results` |
| `v2_language_change` | picked a language | `content_id` (language) |
| `v2_link_click` | any other link | `link_url`, `link_domain` |
| `v2_contact_click` | tapped the e-mail button | |

All of them also carry `content_group` = `v2`, `ui_lang`, `ui_theme` and
`display_mode`. The parameters are ones Google Analytics already knows, except
`results`, which needs a custom metric to show in reports.

`search_term` goes in lower case, 40 characters at most, and is not sent when it
has an `@` or six digits in a row. ANALYTICS_TRACKING.md in the hub repo says to
never send the text of a search; the current site already does, and it is what
shows which apps people look for and do not find.

**What Google counts by itself.** The automatic `scroll`, outbound `click` and
the like are held back here (`ownEventsOnly` in `assets/v2.js`), because they
would carry the same names as on the current site. `session_start`, `first_visit` and `user_engagement` cannot be renamed or
turned off for one page: they do exist for `/v2/`, and are told apart by the
address (`/v2/`) or by the content group `v2`. So totals of users and sessions
of the whole property include `/v2/`; filter by one of the two. Only a second
property would split them for good.

## Checks

```sh
# Tests. jsdom is not kept in this repo.
mkdir -p /tmp/v2-test && (cd /tmp/v2-test && npm install jsdom)
NODE_PATH=/tmp/v2-test/node_modules node v2/build/test.js
```

After publishing:

1. `/v2/build/events-check.html`, button "Run the check": uses a real page the way
   a visitor would and lists every event that Google's script tries to send. The
   hits are read and held there, so reports are not affected.
2. `/v2/build/events-check.html?view=390x844&lang=pt,en,he`: the pages at phone
   size, side by side.
3. `/v2/build/pictures-check.html`: runs by itself in a minute or two and says
   "All good" or which picture is cut, covered, dimmed or stretched, and where. It
   opens every language on 13 widths, from 320 to 1920 px, with a search, the
   details of every app and every app in the launch card, since any may be the next
   launch. Nothing goes to Google. To measure a copy before
   publishing, add `?at=/path/{lang}.html`.

## Leaving or adopting

To drop the design, delete `/v2/` and its line in the path map of the main
README. To adopt it, the pages need what the current ones have for search
engines (canonical, hreflang, description, structured data) and no `noindex`.
