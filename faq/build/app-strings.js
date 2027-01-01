#!/usr/bin/env node
/* Copies the words of an app from its own source, one set for each language the app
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
  },

  /* The watch faces. Without a mark, the name of a setting; "is:", what it can be; "see:",
     what is written on the watch. */
  'football-matches': {
    name: 'AppName', code: 'PairSettingTitle', competition: 'SetChampTitle', venue: 'SetVenueTitle', kickoff: 'SetKickoffTitle', teams: 'SetNamesTitle',
    seconds: 'SetSecondsTitle', format: 'SetTimeFmtTitle', previous: 'SetPrevTitle', left: 'Comp1Title', right: 'Comp2Title',
    'is:auto': 'SetTimeFmtAuto', 'is:24': 'SetTimeFmt24', 'is:12': 'SetTimeFmt12', 'is:heart': 'cHeartRate', 'is:battery': 'cBattery',
    'see:live': 'sLive', 'see:soon': 'sSoon', 'see:first': 'sFirstHalf', 'see:half': 'sHalfTime', 'see:second': 'sSecondHalf', 'see:end': 'sFullTime', 'see:goal': 'sGoal',
    'see:kickoff': 'sKickOff', 'see:next': 'sNextMatch', 'see:vs': 'sVs', 'see:today': 'sToday', 'see:tomorrow': 'sTomorrow', 'see:saturday': 'sSaturday', 'see:sunday': 'sSunday',
    'see:sun': 'sSun', 'see:month': 'sNov', 'see:pm': 'sPm',
    'see:pair': 'sPairTitle', 'see:open': 'sPairOpen', 'see:enter': 'sPairEnter', 'see:getting': 'sPairGetting', 'see:wait': 'sPairWait'
  },
  'route-silhouette': {
    name: 'AppName', premium: 'PremiumTitle', seconds: 'showSecondsTitle', background: 'BackgroundColorTitle', numbers: 'DataTextColorTitle', route: 'RouteColorTitle',
    units: 'unitsTitle', show: 'paceSpeedTitle', 'is:black': 'ColorBlack', 'is:white': 'ColorWhite', 'is:red': 'ColorRed', 'is:km': 'unitsKilometers', 'is:mi': 'unitsMiles',
    'is:pace': 'pace', 'is:speed': 'speed'
  },
  'premium-route-silhouette': {
    name: 'AppName', layout: 'layoutStyleTitle', activity: 'activityModeTitle', link: 'activityLinkTitle', field1: 'routeField1Title', field2: 'routeField2Title', field3: 'routeField3Title',
    left: 'complication1Title', center: 'complication2Title', right: 'complication3Title', vertical: 'sepVTitle', horizontal: 'sepHTitle', show: 'paceSpeedTitle', seconds: 'showSecondsTitle',
    aodDate: 'aodDateTitle', aodRoute: 'aodRouteTitle', aodFields: 'aodFieldsTitle', aodBottom: 'aodCompsTitle', route: 'RouteColorTitle', numbers: 'DataTextColorTitle',
    labels: 'LabelColorTitle', accent: 'AccentColorTitle', low: 'lpTitle', background: 'bgStyleTitle',
    'is:sport': 'layoutFlanking', 'is:vertical': 'layoutVertical', 'is:classic': 'layoutClassic', 'is:hold': 'activityModeHold', 'is:latest': 'activityModeLatest', 'is:link': 'activityModeLink',
    'is:distance': 'rfDist', 'is:paceSpeed': 'rfPace', 'is:time': 'rfTime', 'is:none': 'rfNone', 'is:heart': 'cHeartRate', 'is:battery': 'cBatL', 'is:body': 'cBodyL', 'is:pace': 'pace', 'is:speed': 'speed',
    'is:amber': 'ColorAmber', 'is:white': 'ColorWhite', 'is:light': 'ColorLightGray', 'is:full': 'lpFull', 'is:reduced': 'lpMinimal', 'is:copper': 'bgCopper', 'is:ocean': 'bgOceanNight', 'is:alpine': 'bgAlpineDay',
    'is:obsidian': 'bgObsidian', 'is:autoOcean': 'bgAutoOcean', 'is:autoAlpine': 'bgAuto',
    'see:syncing': 'MsgSyncingRoute', 'see:visit': 'MsgPairClassic', 'see:day': 'Dow7', 'see:bpm': 'LabelBpm', 'see:bat': 'ScBat', 'see:body': 'ScBody', 'see:time': 'TitleTime'
  }
};
/* The faces keep some of their words in other folders too, and their monkey.jungle names the
   languages watch by watch: there the languages are read from the folders. */
const MORE = { 'football-matches': ['resources-settings'], 'route-silhouette': [], 'premium-route-silhouette': ['resources-bg'] };

function read(name, app) {
  const file = (f) => fs.readFileSync(path.join(app, f), 'utf8');
  const plain = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
  /* "round:" is a word only the round screens have, in a folder of their own. */
  const inside = (dir) => dir + '/strings/strings.xml', exists = (dir) => fs.existsSync(path.join(app, inside(dir)));
  const words = (dir, lang) => {
    const others = (MORE[name] || []).map((d) => d + (lang ? '-' + lang : '')).filter(exists);
    const xml = [dir, ...others].map((d) => file(inside(d))).join('\n'), round = path.join(app, dir.replace('resources', 'resources-round'), 'strings', 'strings.xml');
    return Object.fromEntries(Object.entries(IDS[name]).map(([k, of]) => {
      const [, own, id] = /^(round:)?(.+)$/.exec(of);
      const found = new RegExp(`<string id="${id}"[^>]*>([^<]*)</string>`).exec(own ? fs.readFileSync(round, 'utf8') : xml);
      /* Without a name of its own in a language, the app keeps the English one. */
      if (!found && k === 'name' && lang) return [k, words('resources').name];
      if (!found) throw new Error(dir + ' has no ' + id);
      return [k, plain(found[1])];
    }));
  };
  /* The languages are named in monkey.jungle, or else are the folders resources-<language>. */
  const named = MORE[name] ? [] : [...file('monkey.jungle').matchAll(/^base\.lang\.(\w+)\s*=\s*(\S+)/gm)].map(([, lang, dir]) => [lang, dir]);
  const folders = fs.readdirSync(app).filter((f) => /^resources-[a-z]{3}$/.test(f) && exists(f)).sort().map((f) => [f.slice(-3), f]);
  return Object.fromEntries([['eng', words('resources')], ...(named.length ? named : folders).map(([lang, dir]) => [lang, words(dir, lang)])]);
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
