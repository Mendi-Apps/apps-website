/* The words of /faq/de/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Häufige Fragen',
    description: 'So nutzt du die Garmin-Apps von M. Mendelson, Schritt für Schritt und mit Bildern.'
  },
  top: { pick: 'Wähle eine Frage, und die Antwort öffnet sich direkt darunter.' },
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
  },
  'split-pacer-pro': {
    title: 'Wie benutze ich Split Pacer Pro?',
    intro: 'Gib deine Zielzeit und bis zu 4 Zwischenziele unterwegs ein, jedes mit eigener Zeit. Das Display zeigt dir das Tempo, das du bis zum nächsten Zwischenziel brauchst, und deine voraussichtliche Endzeit. Am Berg Zeit verloren? Split Pacer Pro rechnet sofort neu.',
    sports: 'Nicht nur zum Laufen: Split Pacer Pro funktioniert bei jeder Aktivität, die eine Distanz misst, zum Beispiel beim Radfahren, Gehen oder Wandern, mit Tempo oder Geschwindigkeit auf dem Display.',
    race: {
      label: 'Beispiel: 10 km in 50:00, mit Zwischenzielen bei 3 km und 6 km',
      alt: 'Eine Uhr mit Split Pacer Pro bei 4,5 km, zwischen den Zwischenzielen bei 3 km und 6 km. Die Prognose für 6 km lautet 30:30, in Rot steht +0:30, und nötig sind 4:45 pro km. Darunter das Ziel: 50:50, 50 Sekunden Rückstand.',
      says: [
        'Du startest schnell, mit 4:55 pro km.',
        'Erstes Zwischenziel, 15 Sekunden Vorsprung. Das nächste erscheint von selbst.',
        'Bergauf wirst du langsamer und läufst 5:25. Der Vorsprung schmilzt, dann liegst du zurück.',
        'Oben angekommen, 1 Minute Rückstand. Bis ins Ziel brauchst du jetzt 4:45 pro km.',
        'Bergab läufst du 4:40, und der Rückstand schrumpft.',
        'Jetzt ist es grün: Du liegst wieder im Plan.',
        'Geschafft in 49:40, 20 Sekunden unter der Zielzeit. Dein Ergebnis bleibt auf dem Display.'
      ]
    },
    steps: {
      title: 'In 5 Schritten eingerichtet',
      install: {
        title: 'Installieren',
        text: 'Beide Buttons öffnen den Connect IQ Store, und du bekommst denselben Split Pacer Pro. Die kostenlose Testversion gibt es für weniger Uhren. Ist deine nicht dabei, nimm den anderen Button. Warte danach, bis deine Uhr synchronisiert ist.',
        alt: 'Die App wandert vom Handy auf die Uhr.'
      },
      goal: {
        title: 'Ziel eingeben',
        text: 'Öffne Split Pacer Pro auf dem Handy in der Connect IQ App und tippe auf <b>Einstellungen</b>. Ganz oben steht das Endziel. Die Distanz gibst du in Metern ein, auch wenn deine Uhr Meilen anzeigt: 10 km sind also 10000. Die Zeit gibst du in Stunden, Minuten und Sekunden ein.',
        alt: 'Die Einstellungen auf dem Handy: Enddistanz 10000, 0 Stunden, 50 Minuten und 0 Sekunden.'
      },
      splits: {
        title: 'Zwischenziele hinzufügen',
        text: 'Wähle weiter unten, wie viele Zwischenziele du möchtest (dort heißen sie „Abschnitte“). Gib dann für jedes eine Distanz und eine Zeit ein, von der kürzesten zur längsten Distanz. Beides zählt ab dem Start: 3 km in 15:00, 6 km in 30:00.',
        note: 'Auf manchen Uhren sind höchstens 2 Zwischenziele möglich. Du gibst lieber ein Tempo als eine Zeit ein? Das geht auf den meisten Uhren: Gemeint ist dein Durchschnittstempo ab dem Start, pro km. Am Ende der Liste kannst du die Anzeige von Tempo auf Geschwindigkeit umstellen.',
        alt: 'Die Einstellungen auf dem Handy: 2 Abschnitte, 3000 Meter in 15 Minuten und 6000 Meter in 30 Minuten.'
      },
      add: {
        title: 'Eigene Datenseite anlegen',
        text: 'Wähle auf der Uhr die gewünschte Aktivität, zum Beispiel Laufen, und lege für Split Pacer Pro eine eigene Datenseite mit nur einem Feld an:',
        note: 'Mach das bei jeder Aktivität, in der du Split Pacer Pro nutzen möchtest. Die Namen unterscheiden sich je nach Uhr ein wenig. Wähle auf einer Instinct 2 das Layout mit zwei Feldern.',
        alt: 'Die Menüs der Uhr, eins nach dem anderen, bis zu Split Pacer Pro.'
      },
      go: {
        title: 'Los geht’s',
        text: 'Starte deine Aktivität, blättere zur Seite mit Split Pacer Pro und halte das Tempo, das dort vorgegeben ist. Sobald du ein Zwischenziel erreichst, rückt dein Ergebnis nach oben, und das nächste erscheint von selbst.',
        note: 'Bei den meisten Uhren siehst du deine Zwischenzeiten danach auch in Garmin Connect.',
        alt: 'Die Uhr blättert zu Split Pacer Pro. Bei 3 km ist das erste Zwischenziel erreicht, in 14:45, und das bei 6 km erscheint.'
      }
    },
    parts: {
      title: 'Was dir jede Zahl sagt',
      alt: 'Die Seite mit Split Pacer Pro bei 4,5 km im Beispiel.',
      seg: ['Der aktuelle Abschnitt', 'Wo er beginnt und wo er endet.'],
      last: ['Dein letztes Zwischenziel', 'Die Distanz, deine Zeit dort und der Abstand zur geplanten Zeit.'],
      gap: ['Vorsprung oder Rückstand', 'Der erwartete Abstand zu deinem Plan am Ende dieses Abschnitts. Grün mit − heißt Vorsprung, Rot mit + heißt Rückstand.'],
      need: ['Das nötige Tempo', 'Von hier bis zum Ende dieses Abschnitts. An diesen Wert hältst du dich. Steht dort --, ist die Zeit für dieses Zwischenziel schon abgelaufen.'],
      now: ['Dein aktuelles Tempo', 'Grün, wenn es reicht, und rot, wenn es zu langsam ist.'],
      eta: ['Deine Zeit am Zwischenziel', 'Deine Gesamtzeit bei der Ankunft dort, wenn du dein Durchschnittstempo hältst.'],
      time: ['Zeit', 'Deine Zeit bis jetzt.'],
      dist: ['Distanz', 'So weit bist du schon. Der Balken füllt sich bis zum Ende des Abschnitts.'],
      hr: ['Der farbige Bogen', 'Deine Herzfrequenz mit dem jeweiligen Bereich, auf runden Uhren mit Farbdisplay. Du kannst ihn in den Einstellungen ausschalten.'],
      finish: ['Das Ziel', 'Links die Distanz und das Tempo, das du bis dahin brauchst. Rechts dein erwarteter Vorsprung oder Rückstand und deine Endzeit. Nach dem letzten Zwischenziel rückt das Ziel in den Mittelpunkt.'],
      note: 'Manche Uhren, zum Beispiel solche ohne Farbdisplay, zeigen weniger Zahlen. Achte dort einfach auf das Vorzeichen: − heißt Vorsprung, + heißt Rückstand.'
    }
  }
};
