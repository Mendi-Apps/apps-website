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

/* The name of each word here, and its id in strings.xml: what the drawings write, and what
   the settings are called (settings.js). */
const split = (n) => ({
  ['distance' + n]: `split${n}DistanceTitle`, ['usePace' + n]: `split${n}TargetUsePaceTitle`,
  ['hours' + n]: `split${n}TargetHours`, ['minutes' + n]: `split${n}TargetMinutes`, ['seconds' + n]: `split${n}TargetSeconds`,
  ['paceMinutes' + n]: `split${n}PaceMinutes`, ['paceSeconds' + n]: `split${n}PaceSeconds`
});
const numbered = (n, words) => Object.fromEntries(Object.entries(words).map(([k, id]) => [k + n, id + n]));
const five = (words) => Object.assign({}, ...[1, 2, 3, 4, 5].map((n) => numbered(n, words)));
/* What several apps have in their settings. */
const UNIT = { unit: 'paceOrSpeed', pace: 'pace', speed: 'speed' }, INVERT = { invert: 'invertColors' }, HEART = { heart: 'round:showHeartRate' };
const ALERTS = {
  ...Object.assign({}, ...[1, 2, 3].map((n) => numbered(n, { alert: 'enableAlert' }))),
  message: 'alertMessage', each: 'alertTypeTitle', eachMinutes: 'alertType1', every: 'alertTime', lasts: 'alertsMessageDuration'
};
const IDS = {
  pacer: {
    name: 'AppName', avg: 'avg', now: 'instant', time: 'time_text', distance: 'distance', hours: 'hours', minutes: 'minutes', seconds: 'seconds',
    ...UNIT, window: 'avgPaceWindow', swap: 'timeToAlternate', summary: 'enableFitRecording', laps: 'enableLaps', near: 'enableLapApproximation', lap: 'lapButtonDistance',
    countdown: 'countDown', ...INVERT, ...HEART
  },
  'split-pacer-pro': {
    name: 'AppName', distance: 'finalDistance', usePace: 'finalTargetUsePaceTitle', hours: 'finalHours', minutes: 'finalMinutes', seconds: 'finalSeconds',
    paceMinutes: 'finalPaceMinutes', paceSeconds: 'finalPaceSeconds', count: 'nSplits', ...split(1), ...split(2), ...UNIT, ...INVERT, ...HEART
  },
  'live-time-predictor': {
    name: 'AppName', time: 'time_text', tracked: 'distances', record: 'recordFinal', rotate: 'rotateDistances', count: 'nDistancesToTrack', ...five({ distance: 'distance' }),
    ...ALERTS, lasting: 'alertsMessageDurationGroup'
  },
  tracker: { name: 'AppName', id: 'deviceTrackId', newId: 'generateNewTrackId', ...INVERT },
  'live-predictor-premium': {
    name: 'AppName', avg: 'avg', now: 'instant', time: 'time_text', tracked: 'distances', record: 'recordFinal', rotate: 'rotateFields', count: 'nDistancesToTrack',
    hours: 'hours', minutes: 'minutes', seconds: 'seconds', ...Object.assign({}, ...[1, 2, 3].map((n) => numbered(n, { useTime: 'timeField', distance: 'distance' }))),
    alerts: 'alerts', ...ALERTS, others: 'otherConfigsGroup', ...UNIT, window: 'avgPaceWindow', after: 'recordAfter', mode: 'paceSpeedMode', swap: 'timeToAlternate',
    noTotal: 'disableTotalDistanceRecording', nothing: 'disableFITRecording', ...INVERT
  },
  'live-pace-speed-calculator': {
    name: 'AppName', avg: 'avg', now: 'instant', time: 'time_text', tracked: 'distances', rotate: 'rotateFields', count: 'nTargetsToTrack',
    ...Object.assign({}, ...[1, 2, 3].map((n) => numbered(n, { distance: 'distance', hours: 'hours', minutes: 'minutes', seconds: 'seconds' }))),
    others: 'otherConfigsGroup', ...UNIT, window: 'avgPaceWindow', swap: 'timeToAlternate', ...INVERT
  }
};

function read(name, app) {
  const file = (f) => fs.readFileSync(path.join(app, f), 'utf8');
  const plain = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
  /* "round:" is a word only the round screens have, in a folder of their own. */
  const words = (dir) => {
    const xml = file(dir + '/strings/strings.xml'), round = path.join(app, dir.replace('resources', 'resources-round'), 'strings', 'strings.xml');
    return Object.fromEntries(Object.entries(IDS[name]).map(([k, of]) => {
      const [, own, id] = /^(round:)?(.+)$/.exec(of);
      const found = new RegExp(`<string id="${id}"[^>]*>([^<]*)</string>`).exec(own ? fs.readFileSync(round, 'utf8') : xml);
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
