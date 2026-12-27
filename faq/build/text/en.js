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
  },
  /* The free app: one button, and no trial. Its screen writes "Pace" in every language. */
  'live-time-predictor': {
    title: 'How do I use Live Time Predictor?',
    intro: 'It shows your finish time at up to 5 distances, all at once, while you’re still on the way. Could today be a record? You’ll see it coming.',
    sports: 'It’s not just for running. Live Time Predictor works in any activity that measures distance, like cycling, walking or hiking.',
    race: {
      label: 'Example: a 10 km run, when your best is 52:00',
      alt: 'A watch with Live Time Predictor at 6 km, in 31:30. 5 km is green, done in 26:30. It predicts 52:30 for 10 km, 1:18:45 for 15 km, 1:50:45 for 21.1 km and 3:41:31 for 42.2 km.',
      /* One line for each moment: an easy start, faster from 3 km, 5 km done, on to 10 km, the same as the best, ahead of it, done. */
      says: [
        'You start easy. Keep this up, and 10 km takes about 55 minutes.',
        'You speed up to 5:00 per km, and every prediction starts to drop.',
        '5 km in 26:30. It turns green, and your time stays there.',
        '10 km keeps coming down. Now it’s under 53 minutes.',
        '10 km in 52:00: the same as your best.',
        'Keep going like this, and it’s a record.',
        '10 km in 51:30, your best yet. The longer distances show what this pace would give you.'
      ]
    },
    steps: {
      title: 'Set it up in 4 steps',
      install: {
        title: 'Install it',
        text: 'The button opens the Connect IQ store. Live Time Predictor is free. Then let your watch sync.',
        alt: 'The app goes from the phone to the watch.'
      },
      distances: {
        title: 'Choose your distances',
        text: 'It comes with 5, 10, 15, 21.1 and 42.2 km. If that’s what you want, skip this step. To change them, open Live Time Predictor in the Connect IQ app on your phone and tap <b>Settings</b>. Choose how many you want on the screen, up to 5, and type each one in meters.',
        note: 'There are also up to 3 alerts. Every so many minutes or meters, your watch vibrates and shows the message you wrote, like a reminder to drink.',
        alt: 'The settings on the phone: 5 distances on the screen, of 5000, 10000, 15000, 21097 and 42195 meters.'
      },
      add: {
        title: 'Give it a screen',
        text: 'On your watch, choose the activity you want, such as Run, and give Live Time Predictor a data screen of its own, with a single field:',
        note: 'Do the same for every activity where you want it. Names change a little from watch to watch. On an Instinct 2, choose the layout with two fields.',
        alt: 'The menus of the watch, one after the other, down to Live Time Predictor.'
      },
      go: {
        title: 'Go',
        text: 'Start your activity and scroll to the Live Time Predictor screen. The predictions follow you all the way.',
        alt: 'The watch scrolls from another data screen to the one with Live Time Predictor.'
      }
    },
    parts: {
      title: 'What each number tells you',
      alt: 'The Live Time Predictor screen at 6 km of the example.',
      dist: ['Distance', 'How far you’ve gone.'],
      own: ['Your average pace', 'Green when you’re going faster than it right now, red when you’re not.'],
      reached: ['A distance you’ve reached', 'It turns green, and your time there stays on the screen.'],
      next: ['The distances to come', 'Your time at each one if you keep your average pace.'],
      time: ['Time', 'Your time so far.']
    }
  },
  /* {track} is the button of the page /tracker/, in its own words. */
  tracker: {
    title: 'How do I use the Tracker Data Field?',
    intro: 'Your family and friends follow your activity from wherever they are, on any phone or computer. They don’t need an app or an account, just a page and your Track ID.',
    sports: 'It’s not just for running. Tracker works in any activity that measures distance, like cycling, walking or hiking.',
    race: {
      label: 'Example: what your fans see while you run 10 km',
      alt: 'A phone with the page your fans open, at 4.81 km of the example: 25:00, average pace of 5:11 per km, status Recording and the next update in 5:00.',
      /* One line for each moment: the start, the first update, waiting for the next ones, 25 minutes in, faster, done. */
      says: [
        'You start. Every 5 minutes, your watch sends your numbers.',
        'The first update: 0.95 km in 5:00.',
        'You keep going, and the page counts down to the next one.',
        '25 minutes in, and your fans see 4.81 km at 5:11 per km.',
        'They don’t have to do anything. The numbers change by themselves.',
        'Done: 10 km in 50:30. Your fans know it too.'
      ]
    },
    steps: {
      title: 'Set it up in 5 steps',
      install: {
        title: 'Install it',
        text: 'Both buttons open the Connect IQ store and give you the same Tracker, so pick whichever you like. Then let your watch sync.',
        alt: 'The app goes from the phone to the watch.'
      },
      add: {
        title: 'Give it a screen',
        text: 'On your watch, choose the activity you want, such as Run, and give Tracker a data screen of its own, with a single field:',
        note: 'Do the same for every activity where you want it. Names change a little from watch to watch. On an Instinct 2, choose the layout with two fields.',
        alt: 'The menus of the watch, one after the other, down to Tracker Data Field.'
      },
      share: {
        title: 'Share your Track ID',
        text: 'Open the activity and scroll to the Tracker screen. The code there is your Track ID. Send it to your fans, with the address <b>apps.mmendelson.com/tracker</b>. It stays the same in every activity, so you only do this once.',
        note: 'Want a new one? In the Connect IQ app on your phone, open Tracker, tap Settings and turn on the option to generate a new Track ID. Your next activity gets it.',
        alt: 'The watch shows Track Id: 7K2QX. The code goes to a friend in a message, with the address of the page.'
      },
      follow: {
        title: 'Your fans type it in',
        text: 'They open the page, type your Track ID and tap <b>{track}</b>. That’s all. From then on, the page updates by itself every 5 minutes.',
        note: 'When you start an activity, the first numbers can take up to 10 minutes to show up.',
        alt: 'On the page, a friend types 7K2QX and taps Track. The numbers of the activity come in, and change every 5 minutes.'
      },
      go: {
        title: 'Go',
        text: 'Start your activity and take your phone with you, connected to the watch and to the internet. The phone is what sends your numbers.',
        note: 'At the end, wait about 5 minutes between stopping and saving, so your fans get your final numbers. They can see them for up to 24 hours.',
        alt: 'The watch scrolls from another data screen to the one with the Track ID.'
      }
    },
    parts: {
      title: 'What your fans see',
      alt: 'The numbers on the page at 4.81 km of the example.',
      next: ['Next update', 'How long until the page brings new numbers by itself.'],
      clock: ['Time on your watch', 'When your watch sent these numbers. If you’re in another time zone, this is your time, not theirs.'],
      elapsed: ['Elapsed time', 'How long you’ve been going, without the pauses.'],
      pace: ['Pace and speed', 'Your average since the start.'],
      dist: ['Distance', 'How far you’ve gone.'],
      heart: ['Heart rate', 'Your average since the start.'],
      laps: ['Laps', 'The lap you’re on. If your watch marks one at every km, it’s also the km you’re on.'],
      status: ['Status', 'Whether you’re going, paused or done.'],
      note: 'Below these, the page also says which watch you have and which sport you’re doing.'
    }
  },
  'live-predictor-premium': {
    title: 'How do I use Live Predictor Premium?',
    intro: 'Choose up to 5 targets, each one a distance or a time. The screen shows your time at each distance, and how far you’ll get in each time, from how you’re doing so far.',
    sports: 'It’s not just for running. Live Predictor Premium works in any activity that measures distance, like cycling, walking or hiking, with pace or speed on the screen.',
    race: {
      label: 'Example: 5 km, 30 minutes and 10 km in the same run',
      alt: 'A watch with Live Predictor Premium at 5.4 km, in 28:06. 5 km is green, done in 26:10. It predicts 5.77 km in 30 minutes, and 52:02 for 10 km.',
      /* One line for each moment: an easy start, faster from 4 km, 5 km done, on to 30 minutes, 30 minutes done, on to 10 km, done. */
      says: [
        'You start easy. Keep this up, and 10 km takes about 53 minutes.',
        'You speed up to 4:50 per km, and all three get better.',
        'Your first target: 5 km in 26:10. It turns green and stays there.',
        'The next one is a time. How far will you get in 30 minutes?',
        '5.79 km. That one is done too.',
        'Only 10 km is left, and it keeps coming down.',
        '10 km in 50:20. All three results stay on the screen.'
      ]
    },
    steps: {
      title: 'Set it up in 4 steps',
      install: {
        title: 'Install it',
        text: 'Both buttons open the Connect IQ store and give you the same Live Predictor Premium, so pick whichever you like. Then let your watch sync.',
        alt: 'The app goes from the phone to the watch.'
      },
      targets: {
        title: 'Choose your targets',
        text: 'On your phone, open Live Predictor Premium in the Connect IQ app and tap <b>Settings</b>. Choose how many targets you want, then type each distance in meters. Want a time instead? Turn on the switch above that distance, and type the hours, minutes and seconds.',
        note: 'Some watches take up to 3 targets. Most also have up to 3 alerts: every so many minutes or meters, your watch vibrates and shows the message you wrote, like a reminder to drink. You can switch from pace to speed there too.',
        alt: 'The settings on the phone: 3 targets, which are 5000 meters, 30 minutes and 10000 meters.'
      },
      add: {
        title: 'Give it a screen',
        text: 'On your watch, choose the activity you want, such as Run, and give Live Predictor Premium a data screen of its own, with a single field:',
        note: 'Do the same for every activity where you want it. Names change a little from watch to watch. On an Instinct 2, choose the layout with two fields.',
        alt: 'The menus of the watch, one after the other, down to Live Predictor Premium.'
      },
      go: {
        title: 'Go',
        text: 'Start your activity and scroll to the Live Predictor Premium screen. The predictions follow you all the way.',
        alt: 'The watch scrolls from another data screen to the one with Live Predictor Premium.'
      }
    },
    parts: {
      title: 'What each number tells you',
      alt: 'The Live Predictor Premium screen at 5.4 km of the example.',
      dist: ['Distance', 'How far you’ve gone.'],
      own: ['Your pace', 'Your average ({avg}). Green when you’re going faster than it right now, red when you’re not. In the settings, you can have your pace right now ({now}) there instead, or both taking turns.'],
      reached: ['A target you’ve reached', 'It turns green, and your result stays on the screen.'],
      byTime: ['A time to come', 'How far you’ll get in it if you keep your average pace.'],
      byDistance: ['A distance to come', 'Your time there if you keep your average pace.'],
      time: ['Time', 'Your time so far.']
    }
  },
  'live-pace-speed-calculator': {
    title: 'How do I use Live Pace Speed Calculator?',
    intro: 'Set up to 5 goals, each one a distance and a time. The screen shows the pace each goal needs from where you are, and tells you by color if you’re fast enough.',
    sports: 'It’s not just for running. Live Pace Speed Calculator works in any activity that measures distance, like cycling, walking or hiking, with pace or speed on the screen.',
    race: {
      label: 'Example: 5 km in 26:00, and 10 km in 52:00 or even 50:00',
      alt: 'A watch with Live Pace Speed Calculator at 7 km, in 35:52. 5 km is green, done in 25:40. For 10 km in 52:00 it asks for 5:22 per km, in white. For 10 km in 50:00 it asks for 4:42 per km, in red.',
      /* One line for each moment: too slow, faster from 3 km, 5 km done, enough for one goal, the time of the other is up, almost there, done. */
      says: [
        'You start at 5:20 per km. All three goals need more, so they’re red.',
        'You speed up to 4:50. Now it’s enough for all of them, and they turn white.',
        '5 km in 25:40. The first goal turns green, with your time.',
        'At 5:06 per km, you’re on for 52:00. For 50:00, it’s not enough.',
        'The 50 minutes are up at 9.77 km. That goal ends in red.',
        'The other one is still on.',
        '10 km in 51:10. Two goals out of three.'
      ]
    },
    steps: {
      title: 'Set it up in 4 steps',
      install: {
        title: 'Install it',
        text: 'Both buttons open the Connect IQ store and give you the same Live Pace Speed Calculator, so pick whichever you like. Then let your watch sync.',
        alt: 'The app goes from the phone to the watch.'
      },
      goals: {
        title: 'Set your goals',
        text: 'On your phone, open Live Pace Speed Calculator in the Connect IQ app and tap <b>Settings</b>. Choose how many goals you want, up to 5, then give each one a distance, in meters, and a time, in hours, minutes and seconds.',
        note: 'Two goals can have the same distance: one time you’re sure of, and one to dream about. You can switch from pace to speed there too.',
        alt: 'The settings on the phone: 3 goals, which are 5000 meters in 26 minutes, 10000 meters in 52 minutes and 10000 meters in 50 minutes.'
      },
      add: {
        title: 'Give it a screen',
        text: 'On your watch, choose the activity you want, such as Run, and give Live Pace Speed Calculator a data screen of its own, with a single field:',
        note: 'Do the same for every activity where you want it. Names change a little from watch to watch. On an Instinct 2, choose the layout with two fields.',
        alt: 'The menus of the watch, one after the other, down to Live Pace Speed Calculator.'
      },
      go: {
        title: 'Go',
        text: 'Start your activity, scroll to the Live Pace Speed Calculator screen and follow the pace of the goal you’re after.',
        alt: 'The watch scrolls from another data screen to the one with Live Pace Speed Calculator.'
      }
    },
    parts: {
      title: 'What each number tells you',
      alt: 'The Live Pace Speed Calculator screen at 7 km of the example.',
      dist: ['Distance', 'How far you’ve gone.'],
      own: ['Your pace', 'Takes turns between your average ({avg}) and your pace right now ({now}). Red when you’re going slower than your average.'],
      reached: ['A goal you’ve reached', 'It turns green and shows your time.'],
      enough: ['A goal in white', 'The pace it needs from here on. White means you’re fast enough right now. The line above it takes turns between the goal’s distance and its time.'],
      faster: ['A goal in red', 'You need to go faster than you’re going now. If its time runs out before you get there, it stays red and shows how far you got.'],
      time: ['Time', 'Your time so far.']
    }
  }
};
