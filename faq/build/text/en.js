/* The words of /faq/en/, and nothing else. The other languages get a file like this one.
   What the app and the watch write is not here: see names.js.
   {h} is the hours of the free trial. {avg} and {now} are what the app writes on the screen.
   The run is only the example: the field works in any activity with distance. */
'use strict';
module.exports = {
  page: {
    h1: 'FAQ',
    description: 'How to use the Garmin apps by M. Mendelson, step by step and with pictures.'
  },
  controls: { play: 'Play', pause: 'Pause', again: 'Start over', distance: 'Distance covered' },
  pacer: {
    title: 'How do I use the Pacer Data Field?',
    intro: 'Tell it your distance and your goal time, and Pacer shows the pace you need to get there. Slow start? It recalculates on the spot.',
    sports: 'It’s not just for running. Pacer works in any activity that measures distance, like cycling, walking or hiking, with pace or speed on the screen.',
    race: {
      label: 'Example: a 10 km run in 50:00',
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
        trial: '{h} hours free. Then you decide.',
        buy: 'With Garmin’s official checkout.',
        alt: 'The app goes from the phone to the watch.'
      },
      goal: {
        title: 'Set your goal',
        text: 'On your phone, open Pacer in the Connect IQ app and tap <b>Settings</b>. Distance goes in meters, so 10 km is 10000. Time goes in hours, minutes and seconds. You can switch from pace to speed there too.',
        alt: 'The settings on the phone: target distance 10000, 0 hours, 50 minutes and 0 seconds.'
      },
      add: {
        title: 'Give it a screen',
        text: 'On your watch, choose the activity you want, such as Run, and give Pacer a data screen of its own, with a single field:',
        /* Between these come the names of the menus, from names.js. */
        path: { hold: 'Hold MENU', run: 'Run', settings: 'Run Settings', one: '1 field', iq: 'Connect IQ Fields' },
        note: 'Do the same for every activity where you want Pacer. Names change a little from watch to watch. On an Instinct 2, choose the layout with two fields.',
        alt: 'The menus of the watch, one after the other, down to Pacer Data Field.'
      },
      go: {
        title: 'Go',
        text: 'Start your activity and scroll to the Pacer screen. Then follow the pace it asks for.',
        alt: 'The watch scrolls from another data screen to the one with Pacer.'
      }
    },
    parts: {
      title: 'What each number tells you',
      alt: 'The Pacer screen at 5 km of the example.',
      dist: ['Distance', 'How far you’ve gone.'],
      own: ['Your pace', 'Takes turns between your average ({avg}) and your pace right now ({now}).'],
      left: ['Still to go', 'The distance left, and your finish time if you keep your average pace.'],
      need: ['The pace you need', 'From here to the finish. This is the one to follow.'],
      gap: ['Ahead or behind', 'How far from your goal you’ll finish. Green with − is ahead, red with + is behind.'],
      time: ['Time', 'Your time so far.'],
      hr: ['The colored arc', 'Your heart rate and its zone, on round color screens. You can turn it off in the settings.']
    }
  }
};
