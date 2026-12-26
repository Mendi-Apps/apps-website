/* The words of /faq/en/. The other languages get a file like this one, and nothing else.
   `app` is what the app itself writes: copy it from the strings.xml of the data field, or
   from the English one where the app has no translation. */
'use strict';
module.exports = {
  page: {
    h1: 'FAQ',
    title: 'FAQ – Garmin Apps by M. Mendelson',
    description: 'How to use the Garmin apps by M. Mendelson, step by step and with pictures.'
  },
  controls: { play: 'Play', pause: 'Pause', again: 'Start over', distance: 'Distance run' },
  pacer: {
    title: 'How do I use the Pacer Data Field?',
    intro: 'Tell it your distance and your goal time. While you run, Pacer shows the pace you need to get there. Slow start? It recalculates on the spot.',
    app: {
      name: 'Pacer Data Field', avg: 'Avg', now: 'Instant', time: 'Time',
      distance: 'Target distance (meters):', hours: 'Hours for target:', minutes: 'Minutes for target:', seconds: 'Seconds for target:'
    },
    race: {
      label: 'Example: 10 km in 50:00',
      alt: 'A watch with Pacer at 5 km, in 26:00. It predicts 52:00, shows +2:00 in red and asks for 4:48 per km.',
      /* One line for each moment of the race: running slow, at 5 km, running faster, on goal at 8 km, ahead, done. */
      says: [
        'You start easy, at 5:12 per km.',
        'Halfway in 26:00. Run 4:48 per km from here and you still make it.',
        'You speed up to 4:40, and the gap gets smaller.',
        'It turned green. You’re back on goal.',
        'Keep going, and you finish ahead of it.',
        'Done in 49:20, 40 seconds ahead. Your result stays on the screen.'
      ]
    },
    steps: {
      title: 'Set it up in 4 steps',
      install: {
        title: 'Install it',
        text: 'Both buttons open the Connect IQ store and give you the same Pacer, so pick whichever you like. Then let your watch sync.',
        /* {h}: the hours of the free trial, from v2/config.json. The names are the ones of the home page. */
        trial: ['Try it free', 'For {h} hours. Pay only if you keep it.'],
        buy: ['Buy now', 'With Garmin’s official checkout.'],
        get: 'Download', done: 'Installed',
        alt: 'The app goes from the phone to the watch.'
      },
      goal: {
        title: 'Set your goal',
        text: 'On your phone, open Pacer in the Connect IQ app and tap <b>Settings</b>. Distance goes in meters, so 10 km is 10000. Time goes in hours, minutes and seconds.',
        distance: '10 km', time: '50:00',
        alt: 'The settings on the phone: target distance 10000, 0 hours, 50 minutes and 0 seconds.'
      },
      add: {
        title: 'Give it a screen',
        text: 'On your watch, Pacer needs a data screen of its own, with a single field:',
        path: ['Hold MENU', 'Activities & Apps', 'Run', 'Run Settings', 'Data Screens', 'Add New', '1 field', 'Connect IQ Fields', 'Pacer Data Field'],
        note: 'Names change a little from watch to watch. On an Instinct 2, choose the layout with two fields.',
        alt: 'The menus of the watch, one after the other, down to Pacer Data Field.'
      },
      go: {
        title: 'Run',
        text: 'Start your run and scroll to the Pacer screen. Then follow the pace it asks for.',
        alt: 'The watch scrolls from another data screen to the one with Pacer.'
      }
    },
    parts: {
      title: 'What each number tells you',
      alt: 'The Pacer screen at 5 km of the example.',
      dist: ['Distance', 'How far you’ve run.'],
      own: ['Your pace', 'Takes turns between your average and your pace right now.'],
      left: ['Still to go', 'The distance left, and your finish time if you keep your average pace.'],
      need: ['The pace you need', 'From here to the finish. This is the one to follow.'],
      gap: ['Ahead or behind', 'How far from your goal you’ll finish. Green with − is ahead, red with + is behind.'],
      time: ['Time', 'How long you’ve been running.'],
      hr: ['The colored arc', 'Your heart rate and its zone, on round color screens. You can turn it off in the settings.']
    }
  }
};
