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
  top: { pick: 'Pick a question and the answer opens right here.' },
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
  },
  /* What is the same as in the Pacer is not repeated here: the words of the store buttons,
     the path on the watch and the colored arc. */
  'split-pacer-pro': {
    title: 'How do I use Split Pacer Pro?',
    intro: 'Set a goal for the finish and up to 4 splits on the way, each with its own time. The screen shows the pace you need for the next split, and how the finish is looking. Lost time on a climb? It recalculates on the spot.',
    sports: 'It’s not just for running. Split Pacer Pro works in any activity that measures distance, like cycling, walking or hiking, with pace or speed on the screen.',
    race: {
      label: 'Example: 10 km in 50:00, with splits at 3 km and 6 km',
      alt: 'A watch with Split Pacer Pro at 4.5 km, between the splits of 3 km and 6 km. It predicts 30:30 at 6 km, shows +0:30 in red and asks for 4:45 per km. Below, the finish: 50:50, 50 seconds behind.',
      /* One line for each moment: up to 3 km, the first split, the climb, the second split, the way down, on goal at 9 km, done. */
      says: [
        'You start fast, at 4:55 per km.',
        'First split, 15 seconds early. The next one comes in by itself.',
        'The climb slows you down to 5:25. You use up your lead and fall behind.',
        'Top of the climb, 1 minute late. The finish now asks for 4:45 per km.',
        'Downhill you run at 4:40, and the gap gets smaller.',
        'It turned green. You’re back on goal.',
        'Done in 49:40, 20 seconds ahead. Your result stays on the screen.'
      ]
    },
    steps: {
      title: 'Set it up in 5 steps',
      install: {
        title: 'Install it',
        text: 'Both buttons open the Connect IQ store and give you the same Split Pacer Pro. The free trial is on fewer watches, so if yours isn’t there, use the other button. Then let your watch sync.',
        alt: 'The app goes from the phone to the watch.'
      },
      goal: {
        title: 'Set the finish',
        text: 'On your phone, open Split Pacer Pro in the Connect IQ app and tap <b>Settings</b>. The finish comes first. Distance goes in meters even if your watch shows miles, so 10 km is 10000. Time goes in hours, minutes and seconds.',
        alt: 'The settings on the phone: final distance 10000, 0 hours, 50 minutes and 0 seconds.'
      },
      splits: {
        title: 'Add your splits',
        text: 'Further down, choose how many splits you want, then give each one a distance and a time, from the shortest to the longest. Both count from the start: 3 km at 15:00, 6 km at 30:00.',
        note: 'Some watches take up to 2 splits. If you’d rather type a pace than a time, most watches have an option for it: it’s your average from the start, per km. At the end of the list you can switch the screen from pace to speed.',
        alt: 'The settings on the phone: 2 splits, 3000 meters in 15 minutes and 6000 meters in 30 minutes.'
      },
      add: {
        title: 'Give it a screen',
        text: 'On your watch, choose the activity you want, such as Run, and give Split Pacer Pro a data screen of its own, with a single field:',
        note: 'Do the same for every activity where you want it. Names change a little from watch to watch. On an Instinct 2, choose the layout with two fields.',
        alt: 'The menus of the watch, one after the other, down to Split Pacer Pro.'
      },
      go: {
        title: 'Go',
        text: 'Start your activity, scroll to the Split Pacer Pro screen and follow the pace it asks for. When you complete a split, your result goes to the top and the next split comes in by itself.',
        note: 'On most watches, Garmin Connect shows your time at each split afterwards.',
        alt: 'The watch scrolls to Split Pacer Pro. At 3 km the first split is done, in 14:45, and the one of 6 km comes in.'
      }
    },
    parts: {
      title: 'What each number tells you',
      alt: 'The Split Pacer Pro screen at 4.5 km of the example.',
      seg: ['The split you’re in', 'Where it starts and where it ends.'],
      last: ['Your last split', 'Its distance, your time there and how far that was from its goal.'],
      gap: ['Ahead or behind', 'How far from your goal you’ll be at the end of this split. Green with − is ahead, red with + is behind.'],
      need: ['The pace you need', 'From here to the end of this split. This is the one to follow. If it shows --, the time you set for this split is already up.'],
      now: ['Your pace right now', 'Green when it’s enough, red when it’s too slow.'],
      eta: ['Your time at this split', 'Your total time when you get there, if you keep your average pace.'],
      time: ['Time', 'Your time so far.'],
      dist: ['Distance', 'How far you’ve gone. The bar fills up until the end of the split.'],
      finish: ['The finish', 'On the left, its distance and the pace you need to make it. On the right, how far ahead or behind you’ll be, and your finish time. After the last split, the finish takes the main spot.'],
      note: 'Some watches, like the ones without a color screen, show fewer numbers. There, just go by the sign: − is ahead, + is behind.'
    }
  }
};
