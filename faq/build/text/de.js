/* The words of /faq/de/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Häufige Fragen',
    description: 'So nutzt du die Garmin-Apps von M. Mendelson, Schritt für Schritt und mit Bildern.'
  },
  controls: { play: 'Abspielen', pause: 'Pause', again: 'Von vorn', distance: 'Zurückgelegte Distanz' },
  pacer: {
    title: 'Wie benutze ich das Pacer Data Field?',
    intro: 'Gib deine Distanz und deine Zielzeit ein, und Pacer zeigt dir das Tempo, das du dafür brauchst. Zu langsam gestartet? Pacer rechnet sofort neu.',
    sports: 'Nicht nur zum Laufen: Pacer funktioniert bei jeder Aktivität, die eine Distanz misst, zum Beispiel beim Radfahren, Gehen oder Wandern, mit Tempo oder Geschwindigkeit auf dem Display.',
    race: {
      label: 'Beispiel: ein 10-km-Lauf in 50:00',
      alt: 'Eine Uhr mit Pacer bei Kilometer 5, nach 26:00. Die Prognose lautet 52:00, in Rot steht +2:00, und nötig sind 4:48 pro km.',
      says: [
        'Du startest locker, mit 5:12 pro km.',
        'Die Hälfte in 26:00. Mit 4:48 pro km ab hier schaffst du es noch.',
        'Du ziehst auf 4:40 an, und der Rückstand schrumpft.',
        'Jetzt ist es grün: Du liegst wieder im Plan.',
        'Weiter so, und du bleibst unter deiner Zielzeit.',
        'Geschafft in 49:20, 40 Sekunden unter der Zielzeit. Dein Ergebnis bleibt auf dem Display.'
      ]
    },
    steps: {
      title: 'In 4 Schritten eingerichtet',
      install: {
        title: 'Installieren',
        text: 'Beide Buttons öffnen den Connect IQ Store, und du bekommst denselben Pacer. Nimm also den, der dir lieber ist. Warte danach, bis deine Uhr synchronisiert ist.',
        trial: '{h} Stunden gratis. Danach entscheidest du.',
        buy: 'Mit der offiziellen Bezahlfunktion von Garmin.',
        alt: 'Die App wandert vom Handy auf die Uhr.'
      },
      goal: {
        title: 'Ziel eingeben',
        text: 'Öffne Pacer auf dem Handy in der Connect IQ App und tippe auf <b>Einstellungen</b>. Die Distanz gibst du in Metern ein, 10 km sind also 10000. Die Zeit gibst du in Stunden, Minuten und Sekunden ein. Dort kannst du auch von Tempo auf Geschwindigkeit umstellen.',
        alt: 'Die Einstellungen auf dem Handy: Zieldistanz 10000, 0 Stunden, 50 Minuten und 0 Sekunden.'
      },
      add: {
        title: 'Eigene Datenseite anlegen',
        text: 'Wähle auf der Uhr die gewünschte Aktivität, zum Beispiel Laufen, und lege für Pacer eine eigene Datenseite mit nur einem Feld an:',
        path: { hold: 'MENU gedrückt halten', run: 'Laufen', settings: 'Laufen-Einstellungen', one: '1 Feld', iq: 'Connect IQ Felder' },
        note: 'Mach das bei jeder Aktivität, in der du Pacer nutzen möchtest. Die Namen unterscheiden sich je nach Uhr ein wenig. Wähle auf einer Instinct 2 das Layout mit zwei Feldern.',
        alt: 'Die Menüs der Uhr, eins nach dem anderen, bis zum Pacer Data Field.'
      },
      go: {
        title: 'Los geht’s',
        text: 'Starte deine Aktivität und blättere zur Seite mit Pacer. Dann hältst du einfach das Tempo, das Pacer dir vorgibt.',
        alt: 'Die Uhr blättert von einer anderen Datenseite zu der mit Pacer.'
      }
    },
    parts: {
      title: 'Was dir jede Zahl sagt',
      alt: 'Die Seite mit Pacer bei Kilometer 5 des Beispiels.',
      dist: ['Distanz', 'So weit bist du schon.'],
      own: ['Dein Tempo', 'Wechselt zwischen deinem Durchschnittstempo ({avg}) und deinem aktuellen Tempo ({now}).'],
      left: ['Noch vor dir', 'Die restliche Distanz und deine Endzeit, wenn du dein Durchschnittstempo hältst.'],
      need: ['Das nötige Tempo', 'Von hier bis ins Ziel. An diesen Wert hältst du dich.'],
      gap: ['Vorsprung oder Rückstand', 'Der erwartete Abstand zu deiner Zielzeit am Ende. Grün mit − heißt Vorsprung, Rot mit + heißt Rückstand.'],
      time: ['Zeit', 'Deine Zeit bis jetzt.'],
      hr: ['Der farbige Bogen', 'Deine Herzfrequenz mit dem jeweiligen Bereich, auf runden Uhren mit Farbdisplay. Du kannst ihn in den Einstellungen ausschalten.']
    }
  }
};
