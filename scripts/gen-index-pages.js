#!/usr/bin/env node
/*
 * gen-index-pages.js — regenerate the language copies of the apps showcase
 * (one per Connect IQ Store locale — 28) from the canonical source `index.html`.
 *
 * Every copy used to be a *byte-identical* clone of the English HTML — the
 * translation happened only client-side in assets/js/i18n.js. To a crawler
 * that is a set of duplicate English pages: English titles/descriptions in
 * every locale's search results, and no per-URL language signal.
 *
 * This generator stamps into each copy what must be correct *before*
 * JavaScript runs: the language, the title, the meta description, what a
 * shared link shows, a self-canonical, and the text of the page itself.
 * Everything else (layout, GA, the shared hreflang cluster, the runtime i18n)
 * is preserved verbatim from index.html, so there is still exactly one file to
 * edit for structural changes.
 *
 * The text comes from i18n.js, run here once per language, the same strings it
 * writes again in the browser (it derives the language from the URL path,
 * matching the <html lang> stamped here): the visitor sees no difference, and a
 * search engine reads each language before running anything. document.title is
 * NOT touched by i18n.js, so the baked <title> is also what the browser tab
 * shows. The hidden <h1> is the title of the versions B and C of the ABC test
 * (v2/build/strings.js): the three say the same to a search engine.
 *
 * Run after editing index.html (or the strings below):
 *   node scripts/gen-index-pages.js
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const SITE = "https://apps.mmendelson.com";
const V2 = require("../v2/build/strings.js");

// Per-language <title> + <meta name="description">, also in what a shared link shows.
const T = {
  de: {
    title: "Garmin-Apps – M. Mendelson",
    desc: "Garmin Connect IQ Apps von M. Mendelson. Data Fields und Watch Faces im Connect IQ Store.",
  },
  en: {
    title: "Garmin Apps – M. Mendelson",
    desc: "Garmin Connect IQ apps developed by M. Mendelson. Data fields and watch faces available on the Connect IQ Store.",
  },
  es: {
    title: "Apps de Garmin – M. Mendelson",
    desc: "Apps de Garmin Connect IQ desarrolladas por M. Mendelson. Data fields y watch faces disponibles en la Connect IQ Store.",
  },
  fr: {
    title: "Applications Garmin – M. Mendelson",
    desc: "Applications Garmin Connect IQ développées par M. Mendelson. Champs de données et cadrans disponibles sur le Connect IQ Store.",
  },
  pt: {
    title: "Apps para Garmin – M. Mendelson",
    desc: "Apps Garmin Connect IQ desenvolvidos por M. Mendelson. Data fields e watch faces disponíveis na Connect IQ Store.",
  },
  it: {
    title: "App Garmin – M. Mendelson",
    desc: "App Garmin Connect IQ di M. Mendelson. Campi dati e quadranti sul Connect IQ Store.",
  },
  ru: {
    title: "Приложения Garmin – M. Mendelson",
    desc: "Приложения Garmin Connect IQ от M. Mendelson. Поля данных и циферблаты в Connect IQ Store.",
  },
  nl: {
    title: "Garmin-apps – M. Mendelson",
    desc: "Garmin Connect IQ-apps van M. Mendelson. Gegevensvelden en wijzerplaten in de Connect IQ Store.",
  },
  "pt-pt": {
    title: "Aplicações Garmin – M. Mendelson",
    desc: "Aplicações Garmin Connect IQ desenvolvidas por M. Mendelson. Campos de dados e mostradores disponíveis na Connect IQ Store.",
  },
  pl: {
    title: "Aplikacje Garmin – M. Mendelson",
    desc: "Aplikacje Garmin Connect IQ autorstwa M. Mendelsona. Pola danych i tarcze zegarka w sklepie Connect IQ Store.",
  },
  cs: {
    title: "Aplikace pro Garmin – M. Mendelson",
    desc: "Aplikace Garmin Connect IQ od M. Mendelsona. Datová pole a ciferníky v obchodě Connect IQ Store.",
  },
  sk: {
    title: "Aplikácie pre Garmin – M. Mendelson",
    desc: "Aplikácie Garmin Connect IQ od M. Mendelsona. Dátové polia a ciferníky v obchode Connect IQ Store.",
  },
  sl: {
    title: "Aplikacije za Garmin – M. Mendelson",
    desc: "Aplikacije Garmin Connect IQ avtorja M. Mendelsona. Podatkovna polja in številčnice v trgovini Connect IQ Store.",
  },
  hr: {
    title: "Aplikacije za Garmin – M. Mendelson",
    desc: "Garmin Connect IQ aplikacije autora M. Mendelsona. Podatkovna polja i brojčanici u trgovini Connect IQ Store.",
  },
  hu: {
    title: "Garmin-alkalmazások – M. Mendelson",
    desc: "M. Mendelson Garmin Connect IQ-alkalmazásai. Adatmezők és óralapok a Connect IQ Store-ban.",
  },
  el: {
    title: "Εφαρμογές Garmin – M. Mendelson",
    desc: "Εφαρμογές Garmin Connect IQ από τον M. Mendelson. Πεδία δεδομένων και προσόψεις ρολογιού στο Connect IQ Store.",
  },
  da: {
    title: "Garmin-apps – M. Mendelson",
    desc: "Garmin Connect IQ-apps udviklet af M. Mendelson. Datafelter og urskiver i Connect IQ Store.",
  },
  nb: {
    title: "Garmin-apper – M. Mendelson",
    desc: "Garmin Connect IQ-apper utviklet av M. Mendelson. Datafelt og urskiver i Connect IQ Store.",
  },
  sv: {
    title: "Garmin-appar – M. Mendelson",
    desc: "Garmin Connect IQ-appar utvecklade av M. Mendelson. Datafält och urtavlor i Connect IQ Store.",
  },
  fi: {
    title: "Garmin-sovellukset – M. Mendelson",
    desc: "M. Mendelsonin Garmin Connect IQ -sovellukset. Tietokentät ja kellotaulut Connect IQ Storessa.",
  },
  ja: {
    title: "Garmin アプリ – M. Mendelson",
    desc: "M. Mendelson が開発した Garmin Connect IQ アプリ。Connect IQ ストアで入手できるデータフィールドとウォッチフェイス。",
  },
  ko: {
    title: "Garmin 앱 – M. Mendelson",
    desc: "M. Mendelson이 개발한 Garmin Connect IQ 앱. Connect IQ 스토어의 데이터 필드와 워치 페이스.",
  },
  "zh-cn": {
    title: "Garmin 应用 – M. Mendelson",
    desc: "M. Mendelson 开发的 Garmin Connect IQ 应用：Connect IQ 商店中的数据字段和表盘。",
  },
  "zh-tw": {
    title: "Garmin 應用程式 – M. Mendelson",
    desc: "M. Mendelson 開發的 Garmin Connect IQ 應用程式：Connect IQ 商店中的資料欄位與錶面。",
  },
  th: {
    title: "แอป Garmin – M. Mendelson",
    desc: "แอป Garmin Connect IQ ที่พัฒนาโดย M. Mendelson ทั้งฟิลด์ข้อมูลและหน้าปัดนาฬิกาใน Connect IQ Store",
  },
  he: {
    title: "אפליקציות Garmin – M. Mendelson",
    desc: "אפליקציות Garmin Connect IQ שפותחו על ידי M. Mendelson: שדות נתונים ופני שעון ב־Connect IQ Store.",
  },
  id: {
    title: "Aplikasi Garmin – M. Mendelson",
    desc: "Aplikasi Garmin Connect IQ yang dikembangkan oleh M. Mendelson. Bidang data dan tampilan jam di Connect IQ Store.",
  },
  ms: {
    title: "Aplikasi Garmin – M. Mendelson",
    desc: "Aplikasi Garmin Connect IQ yang dibangunkan oleh M. Mendelson. Medan data dan muka jam di Connect IQ Store.",
  },
};

// <html lang> for the URL codes that are not a valid BCP-47 tag as written,
// and the one right-to-left language.
const HTML_LANG = { "pt-pt": "pt-PT", "zh-cn": "zh-CN", "zh-tw": "zh-TW" };
const RTL = new Set(["he"]);

// ---------------------------------------------------------------------------
// SoftwareApplication structured data (ItemList of the app cards).
//
// Each static .card in index.html represents a real Garmin Connect IQ app. We
// emit one schema.org/SoftwareApplication per card so search engines recognize
// the pages as a software catalogue (the query space — "garmin pacer data
// field", "garmin watch face free" — where this markup helps). Everything is
// read from the card markup itself (name, store URL, icon, category from the
// section), so it never drifts from the page and holds no hardcoded values.
//
// Deliberately NOT emitted: aggregateRating and offers/price. The cards carry
// download counts, not real star ratings, and the prices are not on the page —
// inventing either would be a schema-policy violation. Without them Google will
// not render the app *rich result* (stars/price), but the entities are still
// declared correctly for categorization; add rating/price here only when real,
// on-page data exists.
// ---------------------------------------------------------------------------
function buildAppsJsonLd(source) {
  const dataFieldsAt = source.indexOf('id="data-fields"');
  const watchFacesAt = source.indexOf('id="watch-faces"');

  const cardRe = /<div class="card" data-name="([^"]+)">([\s\S]*?)(?=<div class="card"|<\/section>)/g;
  const items = [];
  let m;
  while ((m = cardRe.exec(source)) !== null) {
    const name = m[1];
    const body = m[2];
    const pos = m.index;
    // A card belongs to the nearest section that starts before it, whichever
    // of the two comes first on the page.
    const inWatch = watchFacesAt >= 0 && pos > watchFacesAt;
    const inData = dataFieldsAt >= 0 && pos > dataFieldsAt;
    if (!inWatch && !inData) continue; // skip anything before the catalogue (e.g. featured markup)
    const isWatchFace = inWatch && (!inData || watchFacesAt > dataFieldsAt);

    const store = /<a class="ciq-badge"[^>]*href="([^"]+)"/.exec(body);
    const thumb = /<img class="thumb" src="([^"]+)"/.exec(body);
    if (!store || !thumb) {
      throw new Error(`card "${name}" is missing a store badge or thumbnail`);
    }
    const img = thumb[1].startsWith("http") ? thumb[1] : SITE + thumb[1];

    items.push({
      "@type": "ListItem",
      position: items.length + 1,
      item: {
        "@type": "SoftwareApplication",
        name,
        applicationCategory: "HealthApplication",
        applicationSubCategory: isWatchFace ? "Watch Face" : "Data Field",
        operatingSystem: "Garmin Connect IQ",
        url: store[1],
        image: img,
        author: {
          "@type": "Person",
          name: "Mateus Mendelson",
          url: "https://mmendelson.com/",
        },
      },
    });
  }

  if (!items.length) throw new Error("no app cards found — refusing to emit an empty ItemList");

  const data = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Garmin Connect IQ apps by M. Mendelson",
    itemListElement: items,
  };
  return (
    '<script type="application/ld+json">\n' +
    JSON.stringify(data, null, 2) +
    "\n</script>"
  );
}

let template = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");

// Every app has one description in all 28 languages, short enough for the highlights
// carousel (any app can become a highlight), and the English one in the card is the
// same sentence. i18n.js itself is run once per language, so the text, the way it is
// counted and the limit are the page's.
const strings = {}; // what i18n.js writes on the page, per language
{
  const src = fs.readFileSync(path.join(ROOT, "assets/js/i18n.js"), "utf8");
  const cards = Object.fromEntries(
    [...template.matchAll(/<div class="card" data-name="([^"]+)">[\s\S]*?<p>([\s\S]*?)<\/p>/g)].map((m) => [m[1], m[2].replace(/&amp;/g, "&").trim()])
  );
  const names = Object.keys(cards);
  const wrong = [];
  for (const lang of Object.keys(T)) {
    const win = {};
    new Function("window", "document", "location", "navigator", src)(
      win,
      { readyState: "loading", addEventListener() {} },
      { pathname: `/${lang}/`, replace() {} },
      { languages: [lang], language: lang }
    );
    strings[lang] = win._T;
    for (const name of names) {
      const text = win.carouselText(name);
      const length = win.textLength(text);
      if (!win._T.appDesc[name]) wrong.push(`${name}, ${lang}: no appDesc`);
      else if (length > win.CAROUSEL_TEXT_MAX) wrong.push(`${name}, ${lang}: ${length} letters, the carousel takes ${win.CAROUSEL_TEXT_MAX}: "${text}"`);
      else if (/…|\.\.\./.test(text)) wrong.push(`${name}, ${lang}: the text is cut: "${text}"`);
      else if (lang === "en" && cards[name] !== text) wrong.push(`${name}: the card in index.html says "${cards[name]}", appDesc says "${text}"`);
    }
  }
  if (wrong.length) {
    throw new Error(
      "fix the description of these apps, appDesc in assets/js/i18n.js (README, \"The description\"):\n  " + wrong.join("\n  ")
    );
  }
  console.log(`checked the descriptions of ${names.length} apps in ${Object.keys(T).length} languages`);
}

// Every picture says what it is: the app's name on its own, and on the two images of a
// store button (one per color scheme, one shows) the name of the link. Written into the
// source too, so a new app needs nothing by hand.
template = template.replace(/<div class="card" data-name="([^"]+)">[\s\S]*?(?=<div class="card"|<\/section>)/g, (card, name) =>
  card
    .replace(/<img class="thumb"[^>]*>/, (img) => withAlt(img, name))
    .replace(/<a class="ciq-badge"[^>]*>[\s\S]*?<\/a>/g, (link) =>
      link.replace(/<img [^>]*>/g, (img) =>
        withAlt(img, `${name}${/data-method="garmin-pay"/.test(link) ? " (Garmin Pay)" : ""}, Connect IQ Store`)
      )
    )
);
function withAlt(img, text) {
  return img.replace(/ alt="[^"]*"/, "").replace(/\s*\/?>$/, ` alt="${text}"/>`);
}

template = stampHead(template, T.en, `${SITE}/`);

// Refresh the JSON-LD region in the source, then persist it back to index.html
// so the root page carries current structured data too. The language
// copies inherit the same block (app names/URLs/categories are language-neutral).
{
  const START = "<!-- apps-jsonld:start";
  const END = "<!-- apps-jsonld:end -->";
  const s = template.indexOf(START);
  const e = template.indexOf(END);
  if (s < 0 || e < 0) {
    throw new Error("apps-jsonld markers not found in index.html");
  }
  const startLineEnd = template.indexOf("\n", s) + 1;
  const jsonld = buildAppsJsonLd(template);
  template =
    template.slice(0, startLineEnd) + jsonld + "\n" + template.slice(e);
  fs.writeFileSync(path.join(ROOT, "index.html"), template);
  const count = (jsonld.match(/"@type": "SoftwareApplication"/g) || []).length;
  console.log(`refreshed apps JSON-LD in index.html (${count} SoftwareApplication entries)`);
}

// Sanity-check the four anchors exist exactly once in the source, so a future
// edit that renames them fails loudly instead of silently producing English
// copies.
const anchors = [
  /<html lang="en"/,
  /<title>[^<]*<\/title>/,
  /<meta name="description" content="[^"]*"\s*\/?>/,
  /<link rel="canonical" href="[^"]*"\s*\/?>/,
];
for (const re of anchors) {
  const matches = template.match(new RegExp(re, "g")) || [];
  if (matches.length !== 1) {
    throw new Error(`expected exactly one match for ${re}, found ${matches.length}`);
  }
}

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

// Title, description and address, for the results of a search and for a shared link.
function stampHead(html, t, url) {
  const set = (re, to) => {
    if (!re.test(html)) throw new Error(`${re} not found in index.html`);
    html = html.replace(re, () => to);
  };
  set(/<title>[^<]*<\/title>/, `<title>${esc(t.title)}</title>`);
  set(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(t.desc)}" />`);
  set(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`);
  set(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(t.title)}">`);
  set(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(t.desc)}">`);
  set(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}">`);
  return html;
}

// The text of the page in one language, as applyTranslations() of i18n.js writes it. A
// text it would not find stays in English there, and stops the run here.
function translate(html, lang) {
  const tr = strings[lang];
  const find = (key) => {
    const v = key.split(".").reduce((o, k) => o && o[k], tr);
    if (typeof v !== "string") throw new Error(`no text "${key}" for ${lang} in assets/js/i18n.js`);
    return v;
  };
  let done = 0;
  const out = html
    .replace(/<input\b[^>]*\bdata-i18n="([^"]+)"[^>]*>/g, (tag, key) => {
      done++;
      return tag.replace(/placeholder="[^"]*"/, () => `placeholder="${esc(find(key))}"`);
    })
    .replace(/(<(\w+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)[^<]*(<\/\2>)/g, (all, open, tag, key, close) => {
      done++;
      return open + esc(find(key)) + close;
    })
    .replace(/<[^>]*\bdata-i18n-aria="([^"]+)"[^>]*>/g, (tag, key) => tag.replace(/aria-label="[^"]*"/, () => `aria-label="${esc(find(key))}"`))
    .replace(/(<div class="card" data-name="([^"]+)">[\s\S]*?<p>)[^<]*(<\/p>)/g, (all, open, name, close) => open + esc(tr.appDesc[name]) + close);
  const all = (html.match(/\bdata-i18n="/g) || []).length;
  if (done !== all) throw new Error(`${lang}: ${done} of ${all} texts translated; a data-i18n element may hold only text`);
  return out;
}

const title = V2.KEYS.indexOf("h1");
const H1 = /(<h1 class="visually-hidden">)[^<]*(<\/h1>)/;
if (!H1.test(template)) throw new Error("the hidden <h1> was not found in index.html");

// The styles go inside each language page, as in the v2 pages, so that a phone draws the
// page without waiting for one more file. The root keeps the link.
const STYLES = /<link rel="stylesheet" href="(\/assets\/css\/visual\.css)\?v=\d+" \/>/;
const cssFile = (template.match(STYLES) || [])[1];
if (!cssFile) throw new Error("the link to visual.css was not found in index.html");
const css = fs.readFileSync(path.join(ROOT, cssFile), "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s*\n\s*/g, " ").trim();
if (/url\(\s*["']?\.|<\/style/i.test(css)) throw new Error("visual.css has something that cannot go inside a page");

for (const [lang, t] of Object.entries(T)) {
  const html = translate(stampHead(template, t, `${SITE}/${lang}/`), lang)
    .replace(/<html lang="en"/, `<html lang="${HTML_LANG[lang] || lang}"${RTL.has(lang) ? ' dir="rtl"' : ""}`)
    .replace(H1, (all, open, close) => open + esc(V2.T[lang][title]) + close)
    .replace(STYLES, () => `<style>${css}</style>`)
    // The links to the FAQ open it in the language of the page.
    .replace(/href="\/faq\/en\//g, `href="/faq/${lang}/`)
    .replace(/href="\/fm-pair\/\?lang=en"/g, `href="/fm-pair/?lang=${lang}"`);

  const dir = path.join(ROOT, lang);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
  console.log(`wrote ${lang}/index.html  (lang=${HTML_LANG[lang] || lang}, canonical=${SITE}/${lang}/)`);
}

// The 28 pages in the sitemap, right after the root. The rest of the file is by hand.
{
  const file = path.join(ROOT, "sitemap.xml");
  const xml = fs.readFileSync(file, "utf8");
  const START = "  <!-- languages:start, written by scripts/gen-index-pages.js -->\n";
  const END = "  <!-- languages:end -->\n";
  const s = xml.indexOf(START);
  const e = xml.indexOf(END);
  if (s < 0 || e < 0) throw new Error("the languages markers were not found in sitemap.xml");
  const urls = Object.keys(T).map(
    (lang) => `\n  <url>\n    <loc>${SITE}/${lang}/</loc>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>\n`
  );
  fs.writeFileSync(file, xml.slice(0, s) + START + urls.join("") + "\n" + xml.slice(e));
  console.log(`wrote the ${urls.length} languages in sitemap.xml`);
}

// No page of the site without its icon in the browser.
require("./check-favicons.js").check();
