#!/usr/bin/env node
/* Copies the words of the Pacer Data Field from its own source, one set for each language
   the app has, so the drawings show what the app shows and never a translation of ours.
   That repo is private, so what is read is kept in app-strings.json.

     node faq/build/app-strings.js <source of the app>           writes app-strings.json
     node faq/build/app-strings.js <source of the app> --check   only says if the app changed */
'use strict';
const fs = require('fs');
const path = require('path');

/* The name of each word here, and its id in strings.xml. */
const IDS = { name: 'AppName', avg: 'avg', now: 'instant', time: 'time_text', distance: 'distance', hours: 'hours', minutes: 'minutes', seconds: 'seconds' };

function read(app) {
  const file = (f) => fs.readFileSync(path.join(app, f), 'utf8');
  const plain = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
  const words = (dir) => {
    const xml = file(dir + '/strings/strings.xml');
    return Object.fromEntries(Object.entries(IDS).map(([k, id]) => {
      const found = new RegExp(`<string id="${id}"[^>]*>([^<]*)</string>`).exec(xml);
      if (!found) throw new Error(dir + ' has no ' + id);
      return [k, plain(found[1])];
    }));
  };
  const others = [...file('monkey.jungle').matchAll(/^base\.lang\.(\w+)\s*=\s*(\S+)/gm)];
  return Object.fromEntries([['eng', words('resources')], ...others.map(([, lang, dir]) => [lang, words(dir)])]);
}

if (require.main === module) {
  const [app, check] = process.argv.slice(2);
  if (!app) { console.error('Say where the source of the app is.'); process.exit(1); }
  const out = path.join(__dirname, 'app-strings.json'), fresh = JSON.stringify(read(app), null, 2) + '\n';
  if (!check) fs.writeFileSync(out, fresh);
  const same = fs.readFileSync(out, 'utf8') === fresh;
  console.log(same ? 'app-strings.json is the same as the app' : 'The app changed: run this again without --check, then build.js');
  process.exit(same ? 0 : 1);
}
module.exports = { read };
