/* The words of /faq/en/, and nothing else. The other languages get a file like this one.
   What the app and the watch write is not here: see names.js.
   {h} is the hours of the free trial. {avg}, {live}, {latest}… are what the app writes on the
   screen or in its settings, and {page} is the page where a watch is paired (build.js).
   The run is only the example: the field works in any activity with distance. */
'use strict';
module.exports = {
  page: {
    h1: 'FAQ',
    description: 'How to use the Garmin apps by M. Mendelson, step by step and with pictures.'
  },
  top: { pick: 'Pick a question and the answer opens right here.' },
  controls: { play: 'Play', pause: 'Pause', again: 'Start over', distance: 'Distance covered' },
  /* The three parts of the page. */
  groups: { apps: 'All apps', 'watch-faces': 'Watch faces', 'data-fields': 'Data fields' },
  /* The questions about every app. {try} and {gpay} are the two buttons of the store, {free} and
     {offline} are names of apps, and [words](#question or address) is a link. */
  general: {
    'not-showing': {
      title: 'I installed an app, but it doesn’t show on my watch. What do I do?',
      has: 'Watch faces, data fields and the “IQ!” on the screen',
      intro: 'Installing it doesn’t put it on the screen. First the app has to get to your watch, and then you choose where to use it.',
      cards: {
        sync: {
          title: 'Did it get to your watch?',
          text: 'An app waits for the next sync. Open the Connect IQ app with your watch near the phone, tap <b>Device</b>, then <b>My Watch Faces</b> or <b>My Data Fields</b>. Your app should be on that list.',
          note: 'Do you have more than one watch? Check that the right one is selected there.',
          alt: 'The app is installed on the phone. Then the watch syncs and has it.'
        },
        face: {
          title: 'A watch face: choose it',
          text: 'It only shows once you choose it as your watch face. With Route Silhouette, for example:',
          note: 'Some watches only take a few watch faces, so you may have to remove one first.',
          alt: 'On the watch: hold MENU, open Watch Face, go to Route Silhouette and choose Apply.'
        },
        field: {
          title: 'A data field: give it a screen',
          text: 'It isn’t an app that you open. It lives inside an activity, on a screen that you add. With Pacer, for example:',
          note: 'Garmin lets you use up to 2 Connect IQ data fields at a time.',
          alt: 'On the watch: hold MENU, open the settings of an activity, add a data screen with 1 field and choose Pacer.'
        },
        iq: {
          title: 'It shows “IQ!”',
          text: 'Garmin shows this when your watch is waiting for an update, or when something went wrong with the app. Update your watch. If it’s still there, remove the app in the Connect IQ app, sync, install it again and sync once more.',
          note: 'Did it come back? Tell me: on the app’s page in the Connect IQ store, tap <b>Report a Problem</b>, and say which watch you have.',
          alt: 'The watch shows IQ!. After an update, the watch face is there.'
        }
      },
      list: {
        empty: ['It’s there, but with no route or no match', 'Your watch still has to be connected to Strava, or to your teams. See [what to do in Route Silhouette](#route-silhouette-trouble) and [in Football Matches](#football-matches-code).'],
        asks: ['It’s there, but it asks for a code from kzl.io', 'The free trial is over. See [how to fix a problem with a purchase or a free trial](#purchase-and-trial).']
      }
    },
    'look-and-options': {
      title: 'How do I change the look and the options of an app?',
      has: 'On your phone, or right on your watch',
      intro: 'It always works on your phone. With watch faces, on most watches, you can do it right on the watch too.',
      start: 'START',
      customize: 'Customize',
      cards: {
        phone: {
          title: 'On your phone',
          text: 'In the Connect IQ app, tap <b>Device</b>, then <b>My Watch Faces</b> or <b>My Data Fields</b>. Choose the app, tap <b>Settings</b>, change what you like and tap <b>Save</b>.',
          alt: 'On the phone, the color of the route changes from red to white. Then it changes on the watch.'
        },
        watch: {
          title: 'Right on your watch',
          text: 'Only watch faces have this, on most watches:',
          note: 'If there’s no Customize there, use your phone.',
          alt: 'On the watch: hold MENU, open Watch Face, press START, choose Customize and change the color of the route to white.'
        }
      },
      list: {
        same: ['I changed it, and nothing happened', 'Tap <b>Save</b> before you leave the settings, and keep your phone near the watch. A data field changes the next time you open the activity.'],
        each: ['What does each option do?', 'It’s at the end of the answer about each app, one by one:']
      }
    },
    'trial-or-not': {
      title: 'Which store button should I choose, “{try}” or “{gpay}”?',
      has: 'With a free trial (Kiezel Pay) or without one (Garmin Pay)',
      intro: 'You get the same app with either one, and you pay only once, with no subscription. What changes is who takes care of the payment: Kiezel Pay or Garmin.',
      list: {
        trial: ['Free trial', '{h} hours. Then you decide.', 'There isn’t one. You pay, and the app is yours.'],
        where: ['Where you pay', 'At [kzl.io/code](https://kzl.io/code), on your phone or computer. Your watch shows the code to type there.', 'In the Connect IQ store itself, with your Garmin account.'],
        ways: ['Ways to pay', 'Cards and PayPal, and other options that depend on your country. It has more of them.', 'Visa, Mastercard, American Express and Discover, in the countries where Garmin sells apps.'],
        memory: ['Watches with little memory', 'The app also carries what looks after your license, and that takes up memory. So on these watches it can be a bit simpler, or not be available this way.', 'The store looks after the license, so the app has all the memory for itself. That’s why it’s on a few more watches.'],
        again: ['Installing it again', 'You don’t pay twice. Unlock it at [kzl.io/unlock](https://kzl.io/unlock), with the email you used to pay.', 'You don’t pay twice. It works on any compatible watch in your Garmin account.'],
        back: ['Money back', 'Within 30 days, from [Kiezel Pay’s support](https://kiezelpay.com/contact).', 'Within 48 hours, in the Connect IQ app.']
      },
      notes: [
        'Garmin Pay is also the name of the wallet you use to tap and pay in shops. You don’t need it on your watch to buy an app.',
        'Still not sure? Take the one that suits you: the app is the same. If your watch isn’t on one of the pages, try the other. And if you’ve already bought it, see [how to fix a problem with a purchase or a free trial](#purchase-and-trial).'
      ]
    },
    'purchase-and-trial': {
      title: 'How do I fix a problem with a purchase or a free trial?',
      has: 'Codes, payments, receipts and refunds',
      intro: 'Find what’s happening to you. Some answers depend on the button you used in the store: “{try}” is with Kiezel Pay, and “{gpay}” is with Garmin.',
      list: {
        over: ['My watch shows a code from kzl.io', 'Your {h} free hours are over. To keep the app, open [kzl.io/code](https://kzl.io/code), type the code on your watch and pay there. Keep the watch connected to your phone, and it unlocks by itself within 5 minutes. Don’t want it? Just remove the app. You’re never charged automatically.'],
        expired: ['The code doesn’t work', 'Each code lasts an hour. Restart your watch to get a new one, and check that you typed the one that’s on the screen now.'],
        other: ['I’d rather pay the other way', 'Install the app again with the other button of the store, and remove the first one. Here’s [how the two compare](#trial-or-not).'],
        paid: ['I’ve already paid, and it still asks', 'Open [kzl.io/unlock](https://kzl.io/unlock) and type the code on your watch and the email you used to pay. It has to be the same email. Was it a bundle? See [how to unlock its apps](#bundle).'],
        none: ['I paid in the store and got no code', 'You don’t need one. With “{gpay}”, the app comes unlocked. If it’s Route Silhouette or Football Matches that shows a code, it isn’t about paying: it’s to [connect Strava](#route-silhouette-strava) or to [pick your teams](#football-matches-teams).'],
        receipt: ['I need an old purchase or its receipt', 'With Kiezel Pay, it’s at [kiezelpay.com/purchase-history](https://kiezelpay.com/purchase-history). With Garmin, open the Connect IQ app, tap your profile picture and then <b>Purchase History</b>.'],
        back: ['I want my money back', 'With Kiezel Pay, write to [their support](https://kiezelpay.com/contact) within 30 days. With Garmin, you have 48 hours: in <b>Purchase History</b>, choose the app, then <b>Report a Problem</b> and <b>Request a Refund</b>.'],
        free: ['Which apps are free?', '{free}. They have nothing to unlock.']
      }
    },
    bundle: {
      title: 'I bought a bundle, but my watch still asks me to buy. What do I do?',
      has: 'How to unlock each app with your Kiezel Pay purchase',
      intro: 'You have nothing more to pay. Each app in the bundle comes with its own {h}-hour free trial, and when it ends, your watch shows a code. That’s when you unlock the app, just once, with the purchase you already made.',
      cards: {
        code: {
          title: 'Open the address on your watch',
          text: 'It’s [kzl.io/code](https://kzl.io/code). Open it on your phone or computer.',
          alt: 'The free trial of an app ends, and the watch shows the address kzl.io/code and a code.'
        },
        choose: {
          title: 'Choose “Already Purchased”',
          text: 'Don’t type the code on this first page, because it leads to a new purchase. Tap <b>Already Purchased</b>.',
          alt: 'On the phone, the page asks for a code, and a finger taps Already Purchased.'
        },
        unlock: {
          title: 'Type your email and the code',
          text: 'Use the email you bought the bundle with and the code that’s on your watch now. Then tap <b>Unlock</b>.',
          alt: 'On the phone, the email and the code are filled in, and a finger taps Unlock.'
        },
        open: {
          title: 'Wait for the app to unlock',
          text: 'It takes up to 5 minutes. Keep your watch connected to your phone, and your phone to the internet.',
          note: 'Is the code still there? If it’s a data field, leave the activity and open it again.',
          alt: 'The code leaves the screen of the watch, and the app is back.'
        }
      },
      list: {
        each: ['Do I have to do this with every app?', 'Yes, once with each one, when it asks. The email is always the same, and the code is the one that app shows. If your bundle includes the apps I release later, it works the same way with them.'],
        none: ['One of the apps doesn’t show a code', 'Then there’s nothing to do. It’s still in its free trial, or it’s already unlocked.'],
        expired: ['The page doesn’t accept the code', 'Each code lasts an hour. Restart your watch to get a new one.'],
        email: ['It says I haven’t bought it', 'Check that the email is the one that got the receipt of the bundle, and that this app is part of it. If it all looks right, write to [Kiezel Pay’s support](https://kiezelpay.com/contact).'],
        store: ['The store asks me to pay before I install', 'That’s the “{gpay}” version, which is paid to Garmin. Your bundle is from Kiezel Pay: install the app with the “{try}” button.']
      }
    },
    internet: {
      title: 'Why does an app ask for permission to use the internet?',
      has: 'What it’s for, and which ones don’t need it',
      intro: 'Because it needs something that isn’t on your watch. It goes through your phone, and there are only three reasons.',
      list: {
        license: ['To look after your license', 'Every app installed with “{try}” needs it, to count the free trial and to unlock when you pay.'],
        data: ['To bring you something from outside', 'Your route from Strava, the score of a match, or the next tide on a watch face. Tracker uses it to show your activity to the people who follow you.'],
        usage: ['To send a small record of use', 'Things like which watch the app is on. See [what’s collected](#usage-data).'],
        offline: ['Some don’t ask for it at all', 'With “{gpay}”, that’s {offline}.']
      }
    },
    'usage-data': {
      title: 'Do the apps collect data about how I use them?',
      has: 'What’s collected, and what never is',
      intro: 'Yes, a little: things like your watch model, its language, and the year of birth and gender in your Garmin profile. Never your name, your email or your Garmin account. It’s never sold or used for ads. The privacy policy explains it all, and how to ask for it to be deleted.',
      read: 'Read the privacy policy'
    }
  },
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
        text: 'Both buttons open the Connect IQ store and give you the same Pacer. The free trial is on fewer watches, so if yours isn’t there, use the other button. Then let your watch sync.',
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
      hr: ['The colored arc', 'Your heart rate and its zone, on most round color screens. You can turn it off in the settings.']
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
      hr: ['The colored arc', 'Your heart rate and its zone, on round color screens. You can turn it off in the settings.'],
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
      own: ['Your average pace', 'Green when you’re going faster than it right now, red when you’re going slower.'],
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
        text: 'Both buttons open the Connect IQ store and give you the same Tracker. A few watches are only behind one of them, so if yours isn’t there, use the other button. Then let your watch sync.',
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
        note: 'Want a new one? In the Connect IQ app on your phone, open Tracker, tap Settings and turn on the option to generate a new Track ID. Your next activity gets it, and the option turns itself off, so the new one stays.',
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
        text: 'Both buttons open the Connect IQ store and give you the same Live Predictor Premium. A few watches are only behind one of them, so if yours isn’t there, use the other button. Then let your watch sync.',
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
      own: ['Your pace', 'Your average ({avg}). Green when you’re going faster than it right now, red when you’re going slower. In the settings, you can have your pace right now ({now}) there instead, or both taking turns.'],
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
        text: 'Both buttons open the Connect IQ store and give you the same Live Pace Speed Calculator. A few watches are only behind one of them, so if yours isn’t there, use the other button. Then let your watch sync.',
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
  },
  /* The six data fields side by side. Each one says what it does, and when to use it. */
  'football-matches': {
    title: 'How do I use the Football Matches watch face?',
    intro: 'Pick your teams once, and your watch shows their next match, the live score and who scored.',
    also: 'Follow clubs and national teams, up to 200 of them.',
    race: {
      label: 'Example: the day of a match',
      alt: 'A watch with the Football Matches watch face at 17:40: Harbor 2–1 Oakvale, live, 86th minute, last goal by Costa.',
      slider: 'Time',
      /* One line for each moment: before, half an hour before, first half, half-time, second half, over, the next match. */
      says: [
        'Before the match, you see who plays next, and when.',
        'Half an hour before, the countdown starts.',
        'Kick-off. You get the minute, the score and who scored.',
        'Half-time.',
        'Second half. The score updates about every 5 minutes.',
        'It’s over, and the final score stays for about half an hour.',
        'Then comes your next match, with the last result above it.'
      ]
    },
    steps: {
      title: 'Set it up in 4 steps',
      install: {
        title: 'Install it',
        text: 'Both buttons open the Connect IQ store and give you the same watch face. The free trial is on fewer watches, so if yours isn’t there, use the other button. Then let your watch sync.',
        then: 'If it isn’t on your watch’s screen yet, choose it there:',
        alt: 'On the phone, the watch face is installed. Then the watch syncs and has it.'
      },
      code: {
        title: 'Get your code',
        text: 'The first time, your watch shows a code with 5 characters. Keep your phone near, with the watch connected to it and to the internet. It may take a few minutes.',
        alt: 'The watch waits for its code, then shows it: ZA8MG.'
      },
      teams: {
        title: 'Pick your teams',
        text: 'On your phone or computer, open {page}, type the code and mark the teams you follow. If two of them play at the same time, your watch shows the one higher on your list, so put them in the order you like.',
        note: 'Want to change your teams later? Open the same page and type the same code. If you no longer have it, it’s in the app’s settings.',
        alt: 'On the page, the code is typed, two teams are marked and put in order, and it’s done.'
      },
      go: {
        title: 'That’s it',
        text: 'Within a few minutes, your watch shows the next match. On match days it changes by itself, so there’s nothing to open or start.',
        note: 'The news comes through your phone, so keep it near and online.',
        alt: 'The code on the watch gives way to the next match: Harbor against Oakvale, today at 16:00.'
      }
    },
    parts: {
      title: 'What’s on the screen',
      alt: 'A watch with the Football Matches watch face during a match, with everything it shows.',
      date: ['The date and the time', 'You can add the seconds in the settings.'],
      data: ['Two numbers of yours', 'Heart rate and battery, until you choose others in the settings.'],
      tag: ['What’s going on', '{live} while they play. In the half hour before, it says {soon}.'],
      minute: ['The minute', 'How far into the match, or how long until kick-off. It’s blank when there’s no official minute, like at half-time.'],
      state: ['The competition', 'And the part of the match. Before it, there’s the time of the kick-off, and after it, {end}.'],
      score: ['The score', 'The home team is on the left.'],
      goal: ['The last goal', 'Who scored, and when, if the news has it.']
    }
  },
  /* One answer for the two editions: the free one and Premium. */
  'route-silhouette': {
    title: 'How do I use Route Silhouette?',
    intro: 'Go for a run, a ride or a hike, and the drawing of your route goes on your watch face, with its distance, pace and time. It comes from Strava, by itself.',
    also: 'There are two versions, a free one and Premium. You set them up the same way, so this answer is for both.',
    race: {
      label: 'Example: from your activity to your watch face',
      alt: 'A watch with Route Silhouette: the drawing of a route in red, 8.20 km, pace 5:30 and time 45.06.',
      slider: 'Example',
      /* One line for each moment: the activity, saved, the wait, the route on the watch. */
      says: [
        'Head out as usual and record your activity.',
        'Save it, and it goes to Strava.',
        'Your watch looks for it by itself. It usually takes a few minutes, and up to an hour.',
        'There it is: your route, with its distance, pace and time.'
      ]
    },
    versions: {
      title: 'Free or Premium?',
      free: ['The free one', [
        'Your route, with its distance, its pace or speed, and its time.',
        'One layout, and you choose the colors.'
      ]],
      premium: ['Premium', [
        'Three layouts, with or without a picture in the background.',
        'More to show: heart rate, battery, steps, the next tide and other numbers of your day.',
        'You choose which activity stays on the screen, and what you see of it.'
      ]],
      note: 'They’re two separate apps. If you go from one to the other, get a code and connect Strava again in the new one.'
    },
    steps: {
      title: 'Set it up in 4 steps',
      install: {
        title: 'Install it',
        text: 'The first button is the free version. The other two give you the same Premium. If your watch isn’t on the one with the free trial, use the last one. Then let your watch sync.',
        then: 'If it isn’t on your watch’s screen yet, choose it there:',
        free: 'The free version.',
        trial: 'Premium. {h} hours free. Then you decide.',
        buy: 'Premium. With Garmin’s official checkout.',
        alt: 'On the phone, the watch face is installed. Then the watch syncs and has it.'
      },
      code: {
        title: 'Get your code',
        text: 'The first time, your watch asks for a code and shows it within 5 minutes. It has 4 characters. Keep your phone near and online.',
        note: 'A code lasts one hour. After that, your watch shows a new one, so always use the one that’s on the screen.',
        alt: 'The watch waits for its code, then shows it: K7P2.'
      },
      strava: {
        title: 'Connect Strava',
        text: 'On your phone or computer, open {page}, type the code and tap <b>Next</b>. Log in to Strava, leave the boxes ticked and tap <b>Authorize</b>. You’re done when you see <b>Paired Successfully</b>.',
        note: 'Your activities have to reach Strava by themselves. If they don’t yet, connect Strava in the Garmin Connect app first.',
        alt: 'On the page, the code is typed. Then Strava asks to authorize, and the watch is paired.'
      },
      go: {
        title: 'Wait for your route',
        text: 'Your last activity with GPS shows up in about 10 minutes. From then on, every new one gets there by itself, usually in a few minutes and always within an hour or so.',
        alt: 'The watch face with no data yet, then with the route, 8.20 km, pace 5:30 and time 45.06.'
      }
    },
    parts: {
      title: 'What’s on the screen',
      alt: 'A watch with the free version of Route Silhouette, with everything it shows.',
      route: ['Your route', 'The drawing of your last activity that has a map.'],
      dist: ['Distance', 'In kilometers or miles.'],
      pace: ['Pace', 'Your average. You can show speed instead.'],
      time: ['Time', 'How long you were moving, in minutes and seconds. With hours, it looks like 1:00.40.'],
      clock: ['The time and the date', 'The seconds show up when you raise your wrist.'],
      note: 'This is the free version. Premium shows the same and more, in the layout you choose.'
    },
    /* From the simplest to the last. */
    trouble: {
      title: 'If the route doesn’t show up, or takes too long',
      intro: 'Go one by one, from the simplest.',
      list: {
        map: ['Is the activity on Strava, with a map?', 'Your watch gets it from there. An activity with no map, like one on a treadmill, has no route, so the watch keeps the last one that had it.'],
        phone: ['Is your phone near?', 'Your watch looks for the route through your phone, and only while Route Silhouette is the watch face you’re using. Check that the watch is connected and the phone is online.'],
        hour: ['Has it been an hour?', 'It’s usually a few minutes, but it can take that long.'],
        activity: ['On Premium, is it set to follow your activities?', 'In the settings, <b>{activity}</b> has to be on <b>{latest}</b>. Otherwise it stays on the one you chose.'],
        code: ['Is there a code with 4 characters on the watch?', 'Then Strava isn’t connected. Open {page}, type the code that’s on the screen now, and leave the boxes ticked in Strava.'],
        stopped: ['Was it working, and then it stopped?', 'Open {page} and tap <b>Reconnect with Strava</b>. You don’t need a code for that. If your watch shows a new one, type it there.'],
        kzl: ['Does it ask for a code from kzl.io?', 'That’s another code: your free trial of Premium is over. See [how to fix a problem with a purchase or a free trial](#purchase-and-trial).'],
        help: ['Still nothing?', 'Write to me. On the app’s page in the Connect IQ store, tap <b>Report a Problem</b>, and say which watch you have.']
      }
    }
  },
  'which-data-field': {
    title: 'Which data field should I use?',
    has: 'What each one is for, side by side',
    intro: 'Start from what you want to know during your activity. They all work in anything that measures distance, not just running.',
    free: 'Free',
    when: 'Use it when',
    how: 'How to use it',
    groups: {
      finish: 'When will I finish?',
      pace: 'How fast do I need to go?',
      fans: 'Can others follow me?'
    },
    apps: {
      'live-time-predictor': ['Your finish time for up to 5 distances at once, if you keep your average pace.', 'you don’t have a goal time, and just want to see where today’s pace takes you.'],
      'live-predictor-premium': ['The same, and also how far you’ll get in a set time. It can show speed, and your pace right now.', 'your target is a time, like a 12-minute test or a one-hour ride, or you want those extras.'],
      pacer: ['One distance and one goal time. It shows the pace you need from here, and how far ahead or behind you are.', 'you have one goal: to finish in a certain time.'],
      'split-pacer-pro': ['A goal for the finish and up to 4 splits on the way, each with its own time or pace.', 'your pace changes along the way, like on a hilly course, or you have a plan for each part.'],
      'live-pace-speed-calculator': ['Up to 5 goals side by side, with the pace each one needs. You see at a glance which ones you’re fast enough for.', 'you have more than one goal in mind, like a safe time and a dream one.'],
      tracker: ['A page where anyone with your code sees your distance, time and pace, every 5 minutes.', 'family and friends want to follow your activity from afar.']
    },
    notes: { finish: 'Live Predictor Premium does all that Live Time Predictor does, so you only need one of the two.' }
  },
  /* What each setting of an app does: the last part of its answer. The names of the settings,
     what each comes with and how it looks are in settings.js. What two apps or more have in
     common is in `same`, and an app says it its own way when it has to. {time} is a word of the
     app, as {avg} and {now} are. */
  settings: {
    title: 'What each setting does',
    intro: 'On your phone, open {name} in the Connect IQ app and tap <b>Settings</b>. They’re here in the same order, with what each one comes set to. A change counts from the next time you open the activity on your watch.',
    faceIntro: 'On your phone, open {name} in the Connect IQ app and tap <b>Settings</b>. On most watches, you can also change them right there: hold MENU, choose <b>{face}</b>, press START and then <b>{customize}</b>. They’re here in the same order, with what each one comes set to.',
    on: 'On',
    off: 'Off',
    upTo: { 3: 'The same for 2 and 3.', 4: 'The same for 2, 3 and 4.', 5: 'The same for 2, 3, 4 and 5.' },
    drink: 'Drink',
    same: {
      unit: 'How your watch shows how fast you’re going.',
      invert: 'Black on white, instead of white on black.',
      heart: 'A colored arc around the screen, with your heart rate and its zone. Only round color screens have it.',
      window: 'Your pace right now is the average of your last seconds, and this is how many. More seconds make it steadier, fewer make it react faster.',
      rotate: 'For when you have more targets than fit on the screen. Once you’ve done all the ones you see, the first one makes room for the next on your list.',
      count: 'How many you see at the same time. With fewer, the numbers are bigger.',
      alert: 'Your watch vibrates and shows a message every so often, to remind you to drink, for example. You can have up to 3.',
      message: 'What the alert says. It shows up next to the word {time}, so keep it short.',
      each: 'Whether the next number counts minutes or meters.',
      every: 'How often the alert comes back. In minutes, 15 is every 15 minutes. In meters, 5000 is every 5 km.',
      lasts: 'How many seconds the message stays on the screen.'
    },
    pacer: {
      distance: 'How far you’re going, in meters. 10 km is 10000.',
      time: 'Your goal time. For 50 minutes, it’s 0, 50 and 0.',
      swap: 'Your average and your pace right now take turns on the screen. This is how many seconds each one stays.',
      summary: 'When you save the activity, Garmin Connect keeps your goal, your final time and your average pace with it.',
      laps: 'For when your watch and the signs on the course don’t agree. Press the Lap button as you pass a sign, and your distance goes up to the next full lap. Turn off auto laps in the activity, or they do the same.',
      near: 'With this on too, the Lap button takes you to the closest full lap, up or down. It helps when your watch gets there before the sign does.',
      lap: 'How far apart the signs are. 1000 is one every kilometer.',
      countdown: 'Shows the time left until your goal time, instead of the distance left.',
      note: 'Some watches have fewer settings. The oldest ones only have the distance and the time.'
    },
    'split-pacer-pro': {
      distance: 'How far you’re going, in meters. 10 km is 10000.',
      usePace: 'How you set your goal for the finish. Off, it’s the time below. On, it’s the pace.',
      time: 'Your goal time, when you go by time. For 50 minutes, it’s 0, 50 and 0.',
      pace: 'Your average pace per kilometer from start to finish, when you go by pace.',
      count: 'How many splits you want on the way to the finish. With 0, there’s only the finish. On some watches, it goes up to 2.',
      split: 'How far the split is from the start, in meters. Put the closest one first.',
      splitUsePace: 'How you set the goal of this split. Off, it’s a time. On, it’s a pace.',
      splitGoal: 'When you want to get there, always counted from the start: a time or an average pace. Only the one you chose above counts.'
    },
    'live-time-predictor': {
      record: 'Garmin Connect gets a graph of each prediction, from start to finish. Turn this on to keep only your final times.',
      distance: 'Where you want to know your finish time, in meters. 10 km is 10000. Not using all 5? Leave the others as they are.',
      rotate: 'For when you have more distances than fit on the screen. Once you’ve done all the ones you see, the first one makes room for the next on your list.'
    },
    tracker: {
      id: 'The code you share, the same one you see on your watch. If it says <b>undefined</b>, open an activity with Tracker once and come back.',
      newId: 'Your next activity gets a new Track ID. Then this turns itself off, so the new one stays.'
    },
    'live-predictor-premium': {
      record: 'Garmin Connect gets a graph of each prediction, from start to finish. Turn this on to keep only your final results.',
      useTime: 'What this target is. Off, it’s a distance, and you see when you’ll get there. On, it’s a time, and you see how far you’ll get.',
      distance: 'The target, when it’s a distance. It goes in meters, so 10 km is 10000.',
      time: 'The target, when it’s a time. For half an hour, it’s 0, 30 and 0.',
      window: 'Your pace right now is the average of your last seconds, and this is how many. It’s what turns your pace green or red. More seconds make it steadier, fewer make it react faster.',
      after: 'How many seconds go by before the graphs in Garmin Connect start. It comes set to 10 or 60, depending on the button you used in the store.',
      mode: 'What you see as your pace: your average ({avg}), your pace right now ({now}), or both taking turns.',
      swap: 'When both take turns, how many seconds each one stays.',
      noTotal: 'Garmin Connect also gets a graph of your time and distance together. Turn this on to leave it out.',
      nothing: 'Nothing goes to Garmin Connect. On your watch, everything works the same.',
      note: 'Some watches have fewer settings: up to 3 targets, and no alerts.'
    },
    'football-matches': {
      code: 'The code your watch showed the first time. With it, you can change your teams whenever you like, at {page}. You can’t change the code itself.',
      competition: 'The league or cup, on the match that’s next and on the one being played.',
      venue: 'The stadium of the next match, when it’s known.',
      kickoff: 'When your next match starts.',
      teams: 'The names of the teams in full. Turn it off to see their three letters.',
      seconds: 'Shows the seconds next to the time, for as long as you’re looking at it.',
      format: 'Follow what your watch uses, or always show 24 hours or AM and PM.',
      previous: 'The last result stays on the screen, above the next match.',
      sides: 'The two numbers below the date. Choose steps, calories, the weather, the next tide and others. The list depends on what your watch measures.',
      note: 'Smaller screens have less room, so some watches don’t have the full names or the previous match.'
    },
    'route-silhouette': {
      title: 'What each setting of the free version does',
      premium: 'Nothing to set here. It’s the address of the Premium version in the store.',
      seconds: 'Shows the seconds next to the time, for as long as you’re looking at it.',
      background: 'The color behind everything.',
      numbers: 'The color of the time, the date and the numbers.',
      route: 'The color of the drawing.',
      units: 'Whether the distance, the pace and the speed are in kilometers or miles.',
      show: 'Which one you see next to the time of your activity.'
    },
    'premium-route-silhouette': {
      title: 'What each setting of Premium does',
      layout: 'How the screen is arranged.',
      activity: 'Which activity you see. Follow your latest one, stay on the one that’s there now, or show one you choose with a link.',
      link: 'The address of the activity you chose, for the option above. Paste the link to one of your own Strava activities. You can only do it on the phone.',
      fields: 'What each number next to the route shows. It can be about the activity, like distance, pace and time, or about your day, like steps, heart rate and the next tide.',
      bottom: 'The three numbers at the bottom, from the same list. Choose <b>{none}</b> to leave one out.',
      separators: 'The thin lines between the parts of the screen.',
      show: 'Which one you see wherever it says <b>{paceSpeed}</b>.',
      seconds: 'Shows the seconds next to the time, for as long as you’re looking at it.',
      always: 'What stays when the screen dims, on watches with an always-on screen. The time is always there.',
      route: 'The color of the drawing.',
      numbers: 'The color of the time and of the numbers.',
      labels: 'The color of the small words, like {body}, and of the units.',
      accent: 'The color of the details, like the date.',
      low: 'For watches without an AMOLED screen. When you’re not looking at it, keep the whole face, or only the route and the time.',
      background: 'The picture behind everything. The ones that start with Auto change between day and night with the sun.',
      note: 'Some watches have fewer settings. The pictures, for example, need a watch with more memory.'
    },
    'live-pace-speed-calculator': {
      count: 'How many goals you see at the same time. With fewer, the numbers are bigger. It comes set to 3 or 5, depending on the button you used in the store.',
      goal: 'A goal is a distance, in meters, and the time you want to do it in.',
      rotate: 'For when you have more goals than fit on the screen. Once you’re done with all the ones you see, the first one makes room for the next on your list.',
      window: 'Your pace right now is the average of your last seconds, and this is how many. It’s what turns a goal white or red. More seconds make it steadier, fewer make it react faster.',
      swap: 'How many seconds each one stays when two take turns: your average and your pace right now, or the distance and the time of a goal.'
    }
  }
};
