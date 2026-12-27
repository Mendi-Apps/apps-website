#!/usr/bin/env node
/* Copies the words of a data field from its own source, one set for each language the app
   has, so the drawings show what the app shows and never a translation of ours. Those repos
   are private, so what is read is kept in app-strings.json.

     node faq/build/app-strings.js <app> <source of the app>           writes app-strings.json
     node faq/build/app-strings.js <app> <source of the app> --check   only says if the app changed

   <app> is one of the names of IDS, the same as the address of its question. */
'use strict';
const fs = require('fs');
const path = require('path');

/* The name of each word here, and its id in strings.xml. */
const split = (n) => ({
  ['distance' + n]: `split${n}DistanceTitle`, ['usePace' + n]: `split${n}TargetUsePaceTitle`,
  ['hours' + n]: `split${n}TargetHours`, ['minutes' + n]: `split${n}TargetMinutes`, ['seconds' + n]: `split${n}TargetSeconds`,
  ['paceMinutes' + n]: `split${n}PaceMinutes`, ['paceSeconds' + n]: `split${n}PaceSeconds`
});
const numbered = (n, words) => Object.fromEntries(Object.entries(words).map(([k, id]) => [k + n, id + n]));
const IDS = {
  pacer: { name: 'AppName', avg: 'avg', now: 'instant', time: 'time_text', distance: 'distance', hours: 'hours', minutes: 'minutes', seconds: 'seconds' },
  'split-pacer-pro': {
    name: 'AppName', distance: 'finalDistance', usePace: 'finalTargetUsePaceTitle', hours: 'finalHours', minutes: 'finalMinutes', seconds: 'finalSeconds',
    paceMinutes: 'finalPaceMinutes', count: 'nSplits', ...split(1), ...split(2)
  },
  'live-time-predictor': {
    name: 'AppName', time: 'time_text', count: 'nDistancesToTrack', ...Object.assign({}, ...[1, 2, 3, 4, 5].map((n) => numbered(n, { distance: 'distance' })))
  },
  tracker: { name: 'AppName', newId: 'generateNewTrackId' },
  'live-predictor-premium': {
    name: 'AppName', avg: 'avg', now: 'instant', time: 'time_text', count: 'nDistancesToTrack', hours: 'hours', minutes: 'minutes', seconds: 'seconds',
    ...Object.assign({}, ...[1, 2, 3].map((n) => numbered(n, { useTime: 'timeField', distance: 'distance' })))
  },
  'live-pace-speed-calculator': {
    name: 'AppName', avg: 'avg', now: 'instant', time: 'time_text', count: 'nTargetsToTrack',
    ...Object.assign({}, ...[1, 2, 3].map((n) => numbered(n, { distance: 'distance', hours: 'hours', minutes: 'minutes', seconds: 'seconds' })))
  }
};

function read(name, app) {
  const file = (f) => fs.readFileSync(path.join(app, f), 'utf8');
  const plain = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
  const words = (dir) => {
    const xml = file(dir + '/strings/strings.xml');
    return Object.fromEntries(Object.entries(IDS[name]).map(([k, id]) => {
      const found = new RegExp(`<string id="${id}"[^>]*>([^<]*)</string>`).exec(xml);
      if (!found) throw new Error(dir + ' has no ' + id);
      return [k, plain(found[1])];
    }));
  };
  /* The languages are named in monkey.jungle, or else are the folders resources-<language>. */
  const named = [...file('monkey.jungle').matchAll(/^base\.lang\.(\w+)\s*=\s*(\S+)/gm)].map(([, lang, dir]) => [lang, dir]);
  const folders = fs.readdirSync(app).filter((f) => /^resources-[a-z]{3}$/.test(f)).sort().map((f) => [f.slice(-3), f]);
  return Object.fromEntries([['eng', words('resources')], ...(named.length ? named : folders).map(([lang, dir]) => [lang, words(dir)])]);
}

if (require.main === module) {
  const [name, app, check] = process.argv.slice(2);
  if (!IDS[name] || !app) { console.error('Say which app (' + Object.keys(IDS).join(', ') + ') and where its source is.'); process.exit(1); }
  const out = path.join(__dirname, 'app-strings.json'), kept = JSON.parse(fs.readFileSync(out, 'utf8')), fresh = read(name, app);
  const same = JSON.stringify(kept[name]) === JSON.stringify(fresh);
  if (!check) fs.writeFileSync(out, JSON.stringify({ ...kept, [name]: fresh }, null, 2) + '\n');
  console.log(same ? 'app-strings.json is the same as the app' : check ? 'The app changed: run this again without --check, then build.js' : 'app-strings.json has the new words: run build.js');
  process.exit(same || !check ? 0 : 1);
}
module.exports = { read };
