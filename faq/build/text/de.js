/* The words of /faq/de/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Häufige Fragen',
    description: 'So nutzt du die Garmin-Apps von M. Mendelson, Schritt für Schritt und mit Bildern.'
  },
  top: { pick: 'Wähle eine Frage, und die Antwort öffnet sich direkt darunter.' },
  controls: { play: 'Abspielen', pause: 'Pause', again: 'Von vorn', distance: 'Zurückgelegte Distanz' },
  groups: { apps: 'Alle Apps', 'watch-faces': 'Zifferblätter', 'data-fields': 'Datenfelder' },
  general: {
    'not-showing': {
      title: 'Ich habe eine App installiert, aber sie erscheint nicht auf der Uhr. Was tun?',
      has: 'Zifferblätter, Datenfelder und das „IQ!“ auf dem Display',
      intro: 'Nach dem Installieren siehst du sie noch nicht auf dem Display. Zuerst muss die App auf deine Uhr kommen, und dann wählst du, wo du sie benutzt.',
      cards: {
        sync: {
          title: 'Ist sie auf der Uhr angekommen?',
          text: 'Eine App wartet auf die nächste Synchronisierung. Öffne die Connect IQ App, während die Uhr in der Nähe des Handys ist, tippe auf <b>Mein Gerät</b> und dann auf <b>Meine Uhrenoberflächen</b> oder <b>Meine Datenfelder</b>. In dieser Liste sollte deine App stehen.',
          note: 'Hast du mehr als eine Uhr? Prüfe, ob dort die richtige ausgewählt ist.',
          alt: 'Die App wird auf dem Handy installiert. Dann synchronisiert sich die Uhr und hat sie auch.'
        },
        face: {
          title: 'Ein Zifferblatt: Wähle es aus',
          text: 'Es erscheint erst, wenn du es als Zifferblatt deiner Uhr auswählst. Bei Route Silhouette zum Beispiel so:',
          note: 'Auf manche Uhren passen nur wenige Zifferblätter. Dann musst du vielleicht erst eins entfernen.',
          alt: 'Auf der Uhr: MENU gedrückt halten, Displaydesign öffnen, zu Route Silhouette blättern und Anwenden wählen.'
        },
        field: {
          title: 'Ein Datenfeld: Gib ihm eine Datenseite',
          text: 'Es ist keine App, die man öffnet. Es gehört in eine Aktivität, auf eine Datenseite, die du anlegst. Bei Pacer zum Beispiel so:',
          note: 'Bei Garmin kannst du bis zu 2 Connect IQ Datenfelder gleichzeitig benutzen.',
          alt: 'Auf der Uhr: MENU gedrückt halten, die Einstellungen einer Aktivität öffnen, eine Datenseite mit 1 Feld hinzufügen und Pacer wählen.'
        },
        iq: {
          title: 'Auf der Uhr steht „IQ!“',
          text: 'Das zeigt Garmin, wenn deine Uhr auf ein Update wartet oder wenn in der App etwas schiefgegangen ist. Aktualisiere deine Uhr. Steht es dann immer noch da, entferne die App in der Connect IQ App, synchronisiere, installiere sie neu und synchronisiere noch einmal.',
          note: 'Ist es wieder da? Sag mir Bescheid: Tippe auf der Seite der App im Connect IQ Store auf <b>Problem melden</b> und schreib dazu, welche Uhr du hast.',
          alt: 'Auf der Uhr steht IQ!. Nach einem Update ist das Zifferblatt da.'
        }
      },
      list: {
        empty: ['Es ist da, aber ohne Strecke oder ohne Spiel', 'Dann muss deine Uhr noch mit Strava oder mit deinen Teams verbunden werden. Hier steht, [was du bei Route Silhouette tun kannst](#route-silhouette-trouble) und [was bei Football Matches](#football-matches-code).'],
        asks: ['Es ist da, will aber einen Code von kzl.io', 'Die kostenlose Testzeit ist vorbei. Hier steht, [wie du Fragen zu Kauf und Testversion klärst](#purchase-and-trial).']
      }
    },
    'look-and-options': {
      title: 'Wie ändere ich das Aussehen und die Optionen einer App?',
      has: 'Auf dem Handy oder direkt auf der Uhr',
      intro: 'Auf dem Handy geht es immer. Zifferblätter kannst du auf den meisten Uhren auch direkt auf der Uhr ändern.',
      start: 'START',
      customize: 'Anpassen',
      cards: {
        phone: {
          title: 'Auf dem Handy',
          text: 'Öffne die Connect IQ App, tippe auf <b>Mein Gerät</b> und dann auf <b>Meine Uhrenoberflächen</b> oder <b>Meine Datenfelder</b>. Wähle die App, tippe auf <b>Einstellungen</b>, ändere, was du möchtest, und tippe auf <b>Speichern</b>.',
          alt: 'Auf dem Handy wechselt die Farbe der Strecke von Rot zu Weiß. Danach ändert sie sich auf der Uhr.'
        },
        watch: {
          title: 'Direkt auf der Uhr',
          text: 'Das geht nur bei Zifferblättern, und zwar auf den meisten Uhren:',
          note: 'Steht dort kein Anpassen, nimm das Handy.',
          alt: 'Auf der Uhr: MENU gedrückt halten, Displaydesign öffnen, START drücken, Anpassen wählen und die Farbe der Strecke auf Weiß stellen.'
        }
      },
      list: {
        same: ['Ich habe etwas geändert, und nichts ist passiert', 'Tippe auf <b>Speichern</b>, bevor du die Einstellungen verlässt, und lass das Handy in der Nähe der Uhr. Ein Datenfeld ändert sich, wenn du die Aktivität das nächste Mal öffnest.'],
        each: ['Was macht jede Option?', 'Das steht am Ende der Antwort zu jeder App, eine nach der anderen:']
      }
    },
    'trial-or-not': {
      title: 'Welchen Button im Store soll ich nehmen, „{try}“ oder „{gpay}“?',
      has: 'Mit kostenloser Testzeit (Kiezel Pay) oder ohne (Garmin Pay)',
      intro: 'Du bekommst mit beiden dieselbe App, und du zahlst nur einmal, ohne Abo. Der Unterschied ist, wer sich um die Zahlung kümmert: Kiezel Pay oder Garmin.',
      list: {
        trial: ['Kostenlos testen', '{h} Stunden. Danach entscheidest du.', 'Gibt es hier nicht. Du zahlst, und die App gehört dir.'],
        where: ['Wo du zahlst', 'Auf [kzl.io/code](https://kzl.io/code), am Handy oder am Computer. Den Code, den du dort eingibst, zeigt dir die Uhr.', 'Direkt im Connect IQ Store, mit deinem Garmin-Konto.'],
        ways: ['Zahlungsarten', 'Karten und PayPal, dazu weitere Möglichkeiten je nach Land. Hier hast du mehr Auswahl.', 'Visa, Mastercard, American Express und Discover, in den Ländern, in denen Garmin Apps verkauft.'],
        memory: ['Uhren mit wenig Speicher', 'In der App steckt auch der Teil, der sich um deine Lizenz kümmert, und der braucht Speicher. Deshalb kann sie auf diesen Uhren etwas einfacher sein, oder es gibt sie dort nicht auf diesem Weg.', 'Um die Lizenz kümmert sich der Store, also hat die App den ganzen Speicher für sich. Deshalb gibt es sie für ein paar Uhren mehr.'],
        again: ['Neu installieren', 'Du zahlst nicht zweimal. Schalte sie auf [kzl.io/unlock](https://kzl.io/unlock) mit der E-Mail-Adresse frei, die du beim Bezahlen angegeben hast.', 'Du zahlst nicht zweimal. Sie läuft auf jeder kompatiblen Uhr in deinem Garmin-Konto.'],
        back: ['Geld zurück', 'Innerhalb von 30 Tagen, über den [Support von Kiezel Pay](https://kiezelpay.com/contact).', 'Innerhalb von 48 Stunden, in der Connect IQ App.']
      },
      notes: [
        'Garmin Pay heißt auch die Funktion, mit der du im Laden kontaktlos mit der Uhr bezahlst. Um eine App zu kaufen, brauchst du sie auf der Uhr nicht.',
        'Noch unsicher? Nimm, was dir besser passt: Die App ist dieselbe. Wenn deine Uhr auf einer der beiden Seiten fehlt, versuch es auf der anderen. Und wenn du die App schon gekauft hast, lies, [wie du Fragen zu Kauf und Testversion klärst](#purchase-and-trial).'
      ]
    },
    'purchase-and-trial': {
      title: 'Wie kläre ich Fragen zu Kauf und Testversion?',
      has: 'Codes, Zahlungen, Belege und Erstattungen',
      intro: 'Such dir aus, was auf dich zutrifft. Manche Antworten hängen davon ab, welchen Button du im Store benutzt hast: „{try}“ läuft über Kiezel Pay, „{gpay}“ über Garmin.',
      list: {
        over: ['Meine Uhr zeigt einen Code von kzl.io', 'Deine {h} kostenlosen Stunden sind vorbei. Wenn du die App behalten möchtest, öffne [kzl.io/code](https://kzl.io/code), gib den Code von deiner Uhr ein und bezahle dort. Lass die Uhr mit dem Handy verbunden, dann schaltet sich die App innerhalb von 5 Minuten von selbst frei. Du willst sie nicht? Entferne sie einfach. Es wird nie automatisch etwas abgebucht.'],
        expired: ['Der Code funktioniert nicht', 'Jeder Code gilt eine Stunde. Starte die Uhr neu, um einen neuen zu bekommen, und prüfe, ob du den eingegeben hast, der gerade auf dem Display steht.'],
        other: ['Ich möchte lieber anders bezahlen', 'Installiere die App noch einmal über den anderen Button im Store und entferne die erste. Hier findest du [beide Wege im Vergleich](#trial-or-not).'],
        paid: ['Ich habe schon bezahlt, aber die Uhr will immer noch einen Code', 'Öffne [kzl.io/unlock](https://kzl.io/unlock) und gib den Code von deiner Uhr und die E-Mail-Adresse ein, die du beim Bezahlen angegeben hast. Es muss dieselbe Adresse sein. War es ein App-Paket (Bundle)? So [schaltest du die Apps daraus frei](#bundle).'],
        none: ['Ich habe im Store bezahlt und keinen Code bekommen', 'Du brauchst keinen. Mit „{gpay}“ ist die App schon freigeschaltet. Wenn Route Silhouette oder Football Matches einen Code zeigt, geht es nicht ums Bezahlen: Damit [verbindest du Strava](#route-silhouette-strava) oder [wählst deine Teams](#football-matches-teams).'],
        receipt: ['Ich brauche einen früheren Kauf oder den Beleg dazu', 'Bei Kiezel Pay findest du ihn auf [kiezelpay.com/purchase-history](https://kiezelpay.com/purchase-history). Bei Garmin öffnest du die Connect IQ App, tippst auf dein Profilbild und dann auf <b>Einkäufe</b>.'],
        back: ['Ich möchte mein Geld zurück', 'Bei Kiezel Pay schreibst du innerhalb von 30 Tagen an [den Support](https://kiezelpay.com/contact). Bei Garmin hast du 48 Stunden: Wähle unter <b>Einkäufe</b> die App, dann <b>Problem melden</b> und <b>Erstattung anfordern</b>.'],
        free: ['Welche Apps sind kostenlos?', '{free}. Da gibt es nichts freizuschalten.']
      }
    },
    bundle: {
      title: 'Ich habe ein App-Paket (Bundle) gekauft, aber meine Uhr will immer noch, dass ich kaufe. Was tun?',
      has: 'So schaltest du jede App mit deinem Kauf bei Kiezel Pay frei',
      intro: 'Du musst nichts mehr bezahlen. Jede App aus dem Paket hat ihre eigene kostenlose Testzeit von {h} Stunden. Wenn sie endet, zeigt die Uhr einen Code. Dann schaltest du die App frei, nur ein einziges Mal, mit dem Kauf, den du schon gemacht hast.',
      cards: {
        code: {
          title: 'Öffne die Adresse, die auf der Uhr steht',
          text: 'Sie lautet [kzl.io/code](https://kzl.io/code). Öffne sie auf dem Handy oder am Computer.',
          alt: 'Die kostenlose Testzeit einer App endet, und die Uhr zeigt die Adresse kzl.io/code und einen Code.'
        },
        choose: {
          title: 'Wähle „Already Purchased“',
          text: 'Gib den Code nicht auf dieser ersten Seite ein, denn sie führt zu einem neuen Kauf. Tippe auf <b>Already Purchased</b> (schon gekauft).',
          alt: 'Auf dem Handy fragt die Seite nach einem Code, und ein Finger tippt auf Already Purchased.'
        },
        unlock: {
          title: 'Gib deine E-Mail-Adresse und den Code ein',
          text: 'Nimm die E-Mail-Adresse, mit der du das Paket gekauft hast, und den Code, der jetzt auf der Uhr steht. Tippe dann auf <b>Unlock</b> (freischalten).',
          alt: 'Auf dem Handy sind E-Mail-Adresse und Code ausgefüllt, und ein Finger tippt auf Unlock.'
        },
        open: {
          title: 'Warte, bis die App freigeschaltet ist',
          text: 'Das dauert höchstens 5 Minuten. Lass die Uhr mit dem Handy verbunden und das Handy mit dem Internet.',
          note: 'Der Code ist noch da? Wenn es ein Datenfeld ist, verlass die Aktivität und öffne sie neu.',
          alt: 'Der Code verschwindet vom Display der Uhr, und die App ist wieder da.'
        }
      },
      list: {
        each: ['Muss ich das bei jeder App machen?', 'Ja, bei jeder einmal, sobald sie danach fragt. Die E-Mail-Adresse ist immer dieselbe, und der Code ist der, den diese App zeigt. Wenn dein Paket auch die Apps umfasst, die ich später veröffentliche, geht es bei ihnen genauso.'],
        none: ['Eine der Apps zeigt keinen Code', 'Dann musst du nichts tun. Entweder läuft ihre Testzeit noch, oder sie ist schon freigeschaltet.'],
        expired: ['Die Seite nimmt den Code nicht an', 'Jeder Code gilt eine Stunde. Starte die Uhr neu, dann bekommst du einen neuen.'],
        email: ['Die Seite sagt, ich hätte nichts gekauft', 'Prüfe, ob es die E-Mail-Adresse ist, an die der Beleg für das Paket ging, und ob diese App zum Paket gehört. Wenn alles stimmt, schreib an den [Support von Kiezel Pay](https://kiezelpay.com/contact).'],
        store: ['Im Store soll ich vor dem Installieren bezahlen', 'Das ist die Version „{gpay}“, die du bei Garmin bezahlst. Dein Paket ist von Kiezel Pay: Installiere die App über den Button „{try}“.']
      }
    },
    internet: {
      title: 'Warum möchte eine App das Internet benutzen dürfen?',
      has: 'Wofür sie es braucht, und welche ohne auskommen',
      intro: 'Weil sie etwas braucht, das nicht auf deiner Uhr ist. Die Verbindung läuft über dein Handy, und es gibt nur drei Gründe.',
      list: {
        license: ['Für deine Lizenz', 'Alle Apps, die du über „{try}“ installierst, brauchen das Internet, um die Testzeit zu messen und sich nach dem Bezahlen freizuschalten.'],
        data: ['Um dir etwas aus dem Netz zu holen', 'Deine Strecke von Strava, den Spielstand oder das nächste Hoch- oder Niedrigwasser auf einem Zifferblatt. Tracker zeigt deine Aktivität über das Internet den Leuten, die dir folgen.'],
        usage: ['Um ein paar Nutzungsdaten zu senden', 'Zum Beispiel, auf welcher Uhr die App läuft. Hier steht, [was erfasst wird](#usage-data).'],
        offline: ['Manche fragen gar nicht erst danach', 'Über „{gpay}“ sind das {offline}.']
      }
    },
    'usage-data': {
      title: 'Erfassen die Apps, wie ich sie benutze?',
      has: 'Was erfasst wird und was nie',
      intro: 'Ja, ein wenig: zum Beispiel das Modell deiner Uhr, ihre Sprache und das Geburtsjahr und Geschlecht aus deinem Garmin-Profil. Nie deinen Namen, deine E-Mail-Adresse oder dein Garmin-Konto. Nichts davon wird verkauft oder für Werbung benutzt. Alles Weitere steht in der Datenschutzerklärung, auch wie du die Daten löschen lassen kannst.',
      read: 'Datenschutzerklärung lesen'
    }
  },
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
        text: 'Beide Buttons öffnen den Connect IQ Store, und du bekommst denselben Pacer. Die kostenlose Testversion gibt es für weniger Uhren. Ist deine nicht dabei, nimm den anderen Button. Warte danach, bis deine Uhr synchronisiert ist.',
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
      hr: ['Der farbige Bogen', 'Deine Herzfrequenz mit dem jeweiligen Bereich, auf den meisten runden Uhren mit Farbdisplay. Du kannst den Bogen in den Einstellungen ausschalten.']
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
      hr: ['Der farbige Bogen', 'Deine Herzfrequenz mit dem jeweiligen Bereich, auf runden Uhren mit Farbdisplay. Du kannst den Bogen in den Einstellungen ausschalten.'],
      finish: ['Das Ziel', 'Links die Distanz und das Tempo, das du bis dahin brauchst. Rechts dein erwarteter Vorsprung oder Rückstand und deine Endzeit. Nach dem letzten Zwischenziel rückt das Ziel in den Mittelpunkt.'],
      note: 'Manche Uhren, zum Beispiel solche ohne Farbdisplay, zeigen weniger Zahlen. Achte dort einfach auf das Vorzeichen: − heißt Vorsprung, + heißt Rückstand.'
    }
  },
  'live-time-predictor': {
    title: 'Wie benutze ich Live Time Predictor?',
    intro: 'Es zeigt dir deine Endzeit für bis zu 5 Distanzen gleichzeitig, während du noch unterwegs bist. Wird das heute eine Bestzeit? Du siehst sie kommen.',
    sports: 'Nicht nur zum Laufen: Live Time Predictor funktioniert bei jeder Aktivität, die eine Distanz misst, zum Beispiel beim Radfahren, Gehen oder Wandern.',
    race: {
      label: 'Beispiel: ein 10-km-Lauf, deine Bestzeit ist 52:00',
      alt: 'Eine Uhr mit Live Time Predictor bei 6 km, nach 31:30. Die 5 km sind grün, geschafft in 26:30. Die Prognose: 52:30 für 10 km, 1:18:45 für 15 km, 1:50:45 für 21,1 km und 3:41:31 für 42,2 km.',
      says: [
        'Du startest locker. In diesem Tempo brauchst du für 10 km etwa 55 Minuten.',
        'Du ziehst auf 5:00 pro km an, und alle Prognosen werden besser.',
        '5 km in 26:30. Die Zeile wird grün, und deine Zeit bleibt dort stehen.',
        'Die Zeit für 10 km sinkt weiter. Jetzt liegt sie unter 53 Minuten.',
        '10 km in 52:00: genau deine Bestzeit.',
        'Weiter so, und es wird eine neue Bestzeit.',
        '10 km in 51:30, so schnell warst du noch nie. Die längeren Distanzen zeigen, was in diesem Tempo möglich wäre.'
      ]
    },
    steps: {
      title: 'In 4 Schritten eingerichtet',
      install: {
        title: 'Installieren',
        text: 'Der Button öffnet den Connect IQ Store. Live Time Predictor ist kostenlos. Warte danach, bis deine Uhr synchronisiert ist.',
        alt: 'Die App wandert vom Handy auf die Uhr.'
      },
      distances: {
        title: 'Distanzen wählen',
        text: 'Eingestellt sind 5, 10, 15, 21,1 und 42,2 km. Wenn dir das passt, überspring diesen Schritt. Zum Ändern öffnest du Live Time Predictor auf dem Handy in der Connect IQ App und tippst auf <b>Einstellungen</b>. Wähle, wie viele Distanzen du auf dem Display haben möchtest, höchstens 5, und gib jede in Metern ein.',
        note: 'Du kannst auch bis zu 3 Hinweise einstellen: In dem Abstand, den du in Minuten oder Metern festlegst, vibriert die Uhr und zeigt den Text, den du geschrieben hast, zum Beispiel eine Erinnerung ans Trinken.',
        alt: 'Die Einstellungen auf dem Handy: 5 Distanzen auf dem Display, nämlich 5000, 10000, 15000, 21097 und 42195 Meter.'
      },
      add: {
        title: 'Eigene Datenseite anlegen',
        text: 'Wähle auf der Uhr die gewünschte Aktivität, zum Beispiel Laufen, und lege für Live Time Predictor eine eigene Datenseite mit nur einem Feld an:',
        note: 'Mach das bei jeder Aktivität, in der du Live Time Predictor nutzen möchtest. Die Namen unterscheiden sich je nach Uhr ein wenig. Wähle auf einer Instinct 2 das Layout mit zwei Feldern.',
        alt: 'Die Menüs der Uhr, eins nach dem anderen, bis zum Live Time Predictor.'
      },
      go: {
        title: 'Los geht’s',
        text: 'Starte deine Aktivität und blättere zur Seite mit Live Time Predictor. Die Prognosen begleiten dich bis zum Schluss.',
        alt: 'Die Uhr blättert von einer anderen Datenseite zu der mit Live Time Predictor.'
      }
    },
    parts: {
      title: 'Was dir jede Zahl sagt',
      alt: 'Die Seite mit Live Time Predictor bei 6 km im Beispiel.',
      dist: ['Distanz', 'So weit bist du schon.'],
      own: ['Dein Durchschnittstempo', 'Grün, wenn du gerade schneller bist als dein Durchschnitt, und rot, wenn du langsamer bist.'],
      reached: ['Eine erreichte Distanz', 'Sie wird grün, und deine Zeit bleibt auf dem Display.'],
      next: ['Die nächsten Distanzen', 'Deine Zeit für jede davon, wenn du dein Durchschnittstempo hältst.'],
      time: ['Zeit', 'Deine Zeit bis jetzt.']
    }
  },
  tracker: {
    title: 'Wie benutze ich das Tracker Data Field?',
    intro: 'Familie und Freunde verfolgen deine Aktivität, egal wo sie sind, auf jedem Handy oder Computer. Sie brauchen keine App und kein Konto, nur eine Seite und deine Track ID.',
    sports: 'Nicht nur zum Laufen: Tracker funktioniert bei jeder Aktivität, die eine Distanz misst, zum Beispiel beim Radfahren, Gehen oder Wandern.',
    race: {
      label: 'Beispiel: was deine Fans sehen, während du 10 km läufst',
      alt: 'Ein Handy mit der Seite, die deine Fans öffnen, bei 4,81 km im Beispiel: 25:00, Durchschnittstempo 5:11 pro km, Status „Aufzeichnung läuft“ und nächste Aktualisierung in 5:00.',
      says: [
        'Es geht los. Alle 5 Minuten sendet deine Uhr deine Werte.',
        'Die erste Aktualisierung: 0,95 km in 5:00.',
        'Du läufst weiter, und die Seite zählt bis zur nächsten herunter.',
        'Nach 25 Minuten sehen deine Fans 4,81 km mit 5:11 pro km.',
        'Sie müssen nichts tun. Die Werte ändern sich von selbst.',
        'Geschafft: 10 km in 50:30. Deine Fans wissen es auch schon.'
      ]
    },
    steps: {
      title: 'In 5 Schritten eingerichtet',
      install: {
        title: 'Installieren',
        text: 'Beide Buttons öffnen den Connect IQ Store, und du bekommst denselben Tracker. Ein paar Uhren gibt es nur bei einem der beiden. Ist deine nicht dabei, nimm den anderen Button. Warte danach, bis deine Uhr synchronisiert ist.',
        alt: 'Die App wandert vom Handy auf die Uhr.'
      },
      add: {
        title: 'Eigene Datenseite anlegen',
        text: 'Wähle auf der Uhr die gewünschte Aktivität, zum Beispiel Laufen, und lege für Tracker eine eigene Datenseite mit nur einem Feld an:',
        note: 'Mach das bei jeder Aktivität, in der du Tracker nutzen möchtest. Die Namen unterscheiden sich je nach Uhr ein wenig. Wähle auf einer Instinct 2 das Layout mit zwei Feldern.',
        alt: 'Die Menüs der Uhr, eins nach dem anderen, bis zum Tracker Data Field.'
      },
      share: {
        title: 'Track ID teilen',
        text: 'Öffne die Aktivität und blättere zur Seite mit Tracker. Der Code dort ist deine Track ID. Schick sie deinen Fans, zusammen mit der Adresse <b>apps.mmendelson.com/tracker</b>. Sie bleibt bei jeder Aktivität gleich, du machst das also nur einmal.',
        note: 'Du möchtest eine neue? Öffne Tracker auf dem Handy in der Connect IQ App, tippe auf Einstellungen und schalte die Option ein, die eine neue Track ID erzeugt. Deine nächste Aktivität bekommt sie, und die Option schaltet sich von selbst wieder aus, damit die neue bleibt.',
        alt: 'Auf der Uhr steht Track Id: 7K2QX. Der Code geht in einer Nachricht an einen Freund, zusammen mit der Adresse der Seite.'
      },
      follow: {
        title: 'Deine Fans geben sie ein',
        text: 'Sie öffnen die Seite, geben deine Track ID ein und tippen auf <b>{track}</b>. Das ist alles. Ab dann aktualisiert sich die Seite alle 5 Minuten von selbst.',
        note: 'Wenn du eine Aktivität startest, kann es bis zu 10 Minuten dauern, bis die ersten Werte erscheinen.',
        alt: 'Auf der Seite gibt ein Freund 7K2QX ein und tippt auf Verfolgen. Die Werte der Aktivität kommen an und ändern sich alle 5 Minuten.'
      },
      go: {
        title: 'Los geht’s',
        text: 'Starte deine Aktivität und nimm das Handy mit, verbunden mit der Uhr und mit dem Internet. Denn das Handy sendet deine Werte.',
        note: 'Warte am Ende zwischen Stoppen und Speichern etwa 5 Minuten, damit deine Fans die endgültigen Werte bekommen. Sie können sie bis zu 24 Stunden lang sehen.',
        alt: 'Die Uhr blättert von einer anderen Datenseite zu der mit der Track ID.'
      }
    },
    parts: {
      title: 'Was deine Fans sehen',
      alt: 'Die Werte auf der Seite bei 4,81 km im Beispiel.',
      next: ['Nächste Aktualisierung', 'Wie lange es dauert, bis die Seite von selbst neue Werte bringt.'],
      clock: ['Uhrzeit auf der Uhr', 'Wann deine Uhr diese Werte gesendet hat. Bist du in einer anderen Zeitzone, ist das deine Zeit, nicht die deiner Fans.'],
      elapsed: ['Verstrichene Zeit', 'Wie lange du schon unterwegs bist, ohne die Pausen.'],
      pace: ['Tempo und Geschwindigkeit', 'Dein Durchschnitt seit dem Start.'],
      dist: ['Distanz', 'So weit bist du schon.'],
      heart: ['Herzfrequenz', 'Dein Durchschnitt seit dem Start.'],
      laps: ['Runden', 'Die Runde, in der du gerade bist. Wenn deine Uhr bei jedem km eine Runde setzt, ist es auch der km, in dem du bist.'],
      status: ['Status', 'Ob du unterwegs bist, Pause machst oder fertig bist.'],
      note: 'Darunter steht auf der Seite auch, welche Uhr du hast und welche Sportart du machst.'
    }
  },
  'live-predictor-premium': {
    title: 'Wie benutze ich Live Predictor Premium?',
    intro: 'Wähle bis zu 5 Ziele, jedes davon eine Distanz oder eine Zeit. Das Display zeigt dir deine Zeit für jede Distanz und wie weit du in jeder Zeit kommst, ausgehend davon, wie es bisher läuft.',
    sports: 'Nicht nur zum Laufen: Live Predictor Premium funktioniert bei jeder Aktivität, die eine Distanz misst, zum Beispiel beim Radfahren, Gehen oder Wandern, mit Tempo oder Geschwindigkeit auf dem Display.',
    race: {
      label: 'Beispiel: 5 km, 30 Minuten und 10 km im selben Lauf',
      alt: 'Eine Uhr mit Live Predictor Premium bei 5,4 km, nach 28:06. Die 5 km sind grün, geschafft in 26:10. Die Prognose: 5,77 km in 30 Minuten und 52:02 für 10 km.',
      says: [
        'Du startest locker. In diesem Tempo brauchst du für 10 km etwa 53 Minuten.',
        'Du ziehst auf 4:50 pro km an, und alle drei werden besser.',
        'Dein erstes Ziel: 5 km in 26:10. Es wird grün und bleibt so stehen.',
        'Das nächste ist eine Zeit. Wie weit kommst du in 30 Minuten?',
        '5,79 km. Auch dieses Ziel ist geschafft.',
        'Jetzt fehlen nur noch die 10 km, und die Zeit sinkt weiter.',
        '10 km in 50:20. Alle drei Ergebnisse bleiben auf dem Display.'
      ]
    },
    steps: {
      title: 'In 4 Schritten eingerichtet',
      install: {
        title: 'Installieren',
        text: 'Beide Buttons öffnen den Connect IQ Store, und du bekommst denselben Live Predictor Premium. Ein paar Uhren gibt es nur bei einem der beiden. Ist deine nicht dabei, nimm den anderen Button. Warte danach, bis deine Uhr synchronisiert ist.',
        alt: 'Die App wandert vom Handy auf die Uhr.'
      },
      targets: {
        title: 'Ziele wählen',
        text: 'Öffne Live Predictor Premium auf dem Handy in der Connect IQ App und tippe auf <b>Einstellungen</b>. Wähle, wie viele Ziele du möchtest, und gib dann jede Distanz in Metern ein. Lieber eine Zeit? Schalte die Option über dieser Distanz ein und gib Stunden, Minuten und Sekunden ein.',
        note: 'Auf manchen Uhren sind höchstens 3 Ziele möglich. Die meisten haben außerdem bis zu 3 Hinweise: In dem Abstand, den du in Minuten oder Metern festlegst, vibriert die Uhr und zeigt den Text, den du geschrieben hast, zum Beispiel eine Erinnerung ans Trinken. Dort kannst du auch von Tempo auf Geschwindigkeit umstellen.',
        alt: 'Die Einstellungen auf dem Handy: 3 Ziele, nämlich 5000 Meter, 30 Minuten und 10000 Meter.'
      },
      add: {
        title: 'Eigene Datenseite anlegen',
        text: 'Wähle auf der Uhr die gewünschte Aktivität, zum Beispiel Laufen, und lege für Live Predictor Premium eine eigene Datenseite mit nur einem Feld an:',
        note: 'Mach das bei jeder Aktivität, in der du Live Predictor Premium nutzen möchtest. Die Namen unterscheiden sich je nach Uhr ein wenig. Wähle auf einer Instinct 2 das Layout mit zwei Feldern.',
        alt: 'Die Menüs der Uhr, eins nach dem anderen, bis zum Live Predictor Premium.'
      },
      go: {
        title: 'Los geht’s',
        text: 'Starte deine Aktivität und blättere zur Seite mit Live Predictor Premium. Die Prognosen begleiten dich bis zum Schluss.',
        alt: 'Die Uhr blättert von einer anderen Datenseite zu der mit Live Predictor Premium.'
      }
    },
    parts: {
      title: 'Was dir jede Zahl sagt',
      alt: 'Die Seite mit Live Predictor Premium bei 5,4 km im Beispiel.',
      dist: ['Distanz', 'So weit bist du schon.'],
      own: ['Dein Tempo', 'Dein Durchschnitt ({avg}). Grün, wenn du gerade schneller bist als er, und rot, wenn du langsamer bist. In den Einstellungen kannst du stattdessen dein aktuelles Tempo ({now}) anzeigen lassen oder beide im Wechsel.'],
      reached: ['Ein erreichtes Ziel', 'Es wird grün, und dein Ergebnis bleibt auf dem Display.'],
      byTime: ['Eine Zeit, die noch kommt', 'Wie weit du in dieser Zeit kommst, wenn du dein Durchschnittstempo hältst.'],
      byDistance: ['Eine Distanz, die noch kommt', 'Deine Zeit für diese Distanz, wenn du dein Durchschnittstempo hältst.'],
      time: ['Zeit', 'Deine Zeit bis jetzt.']
    }
  },
  'live-pace-speed-calculator': {
    title: 'Wie benutze ich Live Pace Speed Calculator?',
    intro: 'Gib bis zu 5 Ziele ein, jedes mit einer Distanz und einer Zeit. Das Display zeigt dir, welches Tempo du für jedes Ziel ab hier brauchst, und die Farbe sagt dir, ob du schnell genug bist.',
    sports: 'Nicht nur zum Laufen: Live Pace Speed Calculator funktioniert bei jeder Aktivität, die eine Distanz misst, zum Beispiel beim Radfahren, Gehen oder Wandern, mit Tempo oder Geschwindigkeit auf dem Display.',
    race: {
      label: 'Beispiel: 5 km in 26:00 und 10 km in 52:00 oder sogar in 50:00',
      alt: 'Eine Uhr mit Live Pace Speed Calculator bei 7 km, nach 35:52. Die 5 km sind grün, geschafft in 25:40. Für 10 km in 52:00 sind 5:22 pro km nötig, in Weiß. Für 10 km in 50:00 sind 4:42 pro km nötig, in Rot.',
      says: [
        'Du startest mit 5:20 pro km. Alle drei Ziele verlangen mehr, deshalb sind sie rot.',
        'Du ziehst auf 4:50 an. Das reicht jetzt für alle drei, und sie werden weiß.',
        '5 km in 25:40. Das erste Ziel wird grün, mit deiner Zeit.',
        'Mit 5:06 pro km schaffst du die 52:00. Für die 50:00 reicht es nicht.',
        'Die 50 Minuten sind bei 9,77 km um. Dieses Ziel bleibt rot.',
        'Das andere ist noch drin.',
        '10 km in 51:10. Zwei von drei Zielen geschafft.'
      ]
    },
    steps: {
      title: 'In 4 Schritten eingerichtet',
      install: {
        title: 'Installieren',
        text: 'Beide Buttons öffnen den Connect IQ Store, und du bekommst denselben Live Pace Speed Calculator. Ein paar Uhren gibt es nur bei einem der beiden. Ist deine nicht dabei, nimm den anderen Button. Warte danach, bis deine Uhr synchronisiert ist.',
        alt: 'Die App wandert vom Handy auf die Uhr.'
      },
      goals: {
        title: 'Ziele eingeben',
        text: 'Öffne Live Pace Speed Calculator auf dem Handy in der Connect IQ App und tippe auf <b>Einstellungen</b>. Wähle, wie viele Ziele du möchtest, höchstens 5, und gib für jedes eine Distanz in Metern und eine Zeit in Stunden, Minuten und Sekunden ein.',
        note: 'Zwei Ziele können dieselbe Distanz haben: eine Zeit, die du sicher schaffst, und eine zum Träumen. Dort kannst du auch von Tempo auf Geschwindigkeit umstellen.',
        alt: 'Die Einstellungen auf dem Handy: 3 Ziele, nämlich 5000 Meter in 26 Minuten, 10000 Meter in 52 Minuten und 10000 Meter in 50 Minuten.'
      },
      add: {
        title: 'Eigene Datenseite anlegen',
        text: 'Wähle auf der Uhr die gewünschte Aktivität, zum Beispiel Laufen, und lege für Live Pace Speed Calculator eine eigene Datenseite mit nur einem Feld an:',
        note: 'Mach das bei jeder Aktivität, in der du Live Pace Speed Calculator nutzen möchtest. Die Namen unterscheiden sich je nach Uhr ein wenig. Wähle auf einer Instinct 2 das Layout mit zwei Feldern.',
        alt: 'Die Menüs der Uhr, eins nach dem anderen, bis zum Live Pace Speed Calculator.'
      },
      go: {
        title: 'Los geht’s',
        text: 'Starte deine Aktivität, blättere zur Seite mit Live Pace Speed Calculator und halte das Tempo für das Ziel, das du erreichen möchtest.',
        alt: 'Die Uhr blättert von einer anderen Datenseite zu der mit Live Pace Speed Calculator.'
      }
    },
    parts: {
      title: 'Was dir jede Zahl sagt',
      alt: 'Die Seite mit Live Pace Speed Calculator bei 7 km im Beispiel.',
      dist: ['Distanz', 'So weit bist du schon.'],
      own: ['Dein Tempo', 'Wechselt zwischen deinem Durchschnitt ({avg}) und deinem aktuellen Tempo ({now}). Rot, wenn du langsamer bist als dein Durchschnitt.'],
      reached: ['Ein erreichtes Ziel', 'Es wird grün und zeigt deine Zeit.'],
      enough: ['Ein Ziel in Weiß', 'Das Tempo, das du ab hier dafür brauchst. Weiß heißt, dass du gerade schnell genug bist. Die Zeile darüber wechselt zwischen der Distanz und der Zeit des Ziels.'],
      faster: ['Ein Ziel in Rot', 'Du musst schneller werden als jetzt. Läuft die Zeit ab, bevor du dort bist, bleibt das Ziel rot und zeigt, wie weit du gekommen bist.'],
      time: ['Zeit', 'Deine Zeit bis jetzt.']
    }
  },
  'football-matches': {
    title: 'Wie benutze ich das Zifferblatt Football Matches?',
    intro: 'Wähle einmal deine Teams, und deine Uhr zeigt dir ihr nächstes Spiel, den Spielstand live und wer getroffen hat.',
    also: 'Folge Vereinen und Nationalteams, insgesamt bis zu 200.',
    race: {
      label: 'Beispiel: ein Spieltag',
      alt: 'Eine Uhr mit dem Zifferblatt Football Matches um 17:40: Harbor 2–1 Oakvale, live, 86. Minute, letztes Tor von Costa.',
      slider: 'Zeit',
      says: [
        'Vor dem Spiel siehst du, wer als Nächstes spielt und wann.',
        'Eine halbe Stunde vorher beginnt der Countdown.',
        'Anpfiff. Du siehst die Minute, den Spielstand und wer getroffen hat.',
        'Halbzeit.',
        'Zweite Halbzeit. Der Spielstand wird etwa alle 5 Minuten aktualisiert.',
        'Abpfiff, und das Ergebnis bleibt noch etwa eine halbe Stunde stehen.',
        'Dann kommt dein nächstes Spiel, mit dem letzten Ergebnis darüber.'
      ]
    },
    steps: {
      title: 'In 4 Schritten eingerichtet',
      install: {
        title: 'Installieren',
        text: 'Beide Buttons öffnen den Connect IQ Store, und du bekommst dasselbe Zifferblatt. Die kostenlose Testversion gibt es für weniger Uhren. Ist deine nicht dabei, nimm den anderen Button. Warte danach, bis deine Uhr synchronisiert ist.',
        then: 'Wenn es noch nicht auf dem Display deiner Uhr ist, wähle es dort aus:',
        alt: 'Auf dem Handy wird das Zifferblatt installiert. Dann synchronisiert sich die Uhr und hat es auch.'
      },
      code: {
        title: 'Code holen',
        text: 'Beim ersten Mal zeigt die Uhr einen Code mit 5 Zeichen. Lass das Handy in der Nähe, verbunden mit der Uhr und mit dem Internet. Es kann ein paar Minuten dauern.',
        alt: 'Die Uhr wartet auf ihren Code und zeigt ihn dann: ZA8MG.'
      },
      teams: {
        title: 'Teams wählen',
        text: 'Öffne {page} auf dem Handy oder am Computer, gib den Code ein und markiere die Teams, denen du folgst. Spielen zwei davon gleichzeitig, zeigt die Uhr das Team, das in deiner Liste weiter oben steht. Bring sie also in die Reihenfolge, die dir passt.',
        note: 'Willst du deine Teams später ändern? Öffne dieselbe Seite und gib denselben Code ein. Falls du ihn nicht mehr hast, findest du ihn in den Einstellungen der App.',
        alt: 'Auf der Seite wird der Code eingegeben, zwei Teams werden markiert und sortiert, und fertig.'
      },
      go: {
        title: 'Das war’s',
        text: 'In ein paar Minuten zeigt die Uhr das nächste Spiel. An Spieltagen ändert sie sich von selbst, du musst also nichts öffnen oder starten.',
        note: 'Die Neuigkeiten kommen über dein Handy. Lass es also in der Nähe und online.',
        alt: 'Der Code auf der Uhr macht Platz für das nächste Spiel: Harbor gegen Oakvale, heute um 16:00.'
      }
    },
    parts: {
      title: 'Was auf dem Display steht',
      alt: 'Eine Uhr mit dem Zifferblatt Football Matches während eines Spiels, mit allem, was es zeigt.',
      date: ['Datum und Uhrzeit', 'Die Sekunden kannst du in den Einstellungen dazunehmen.'],
      data: ['Zwei Werte von dir', 'Herzfrequenz und Akku, bis du in den Einstellungen andere wählst.'],
      tag: ['Was gerade los ist', '{live}, solange gespielt wird. In der halben Stunde davor steht dort {soon}.'],
      minute: ['Die Minute', 'Wie lange das Spiel schon läuft oder wie lange es noch bis zum Anpfiff dauert. Das Feld bleibt leer, wenn es keine offizielle Minute gibt, zum Beispiel in der Halbzeitpause.'],
      state: ['Der Wettbewerb', 'Und der Abschnitt des Spiels. Vorher steht dort die Anstoßzeit, danach {end}.'],
      score: ['Der Spielstand', 'Das Heimteam steht links.'],
      goal: ['Das letzte Tor', 'Wer getroffen hat und wann, sofern es gemeldet wird.']
    }
  },
  'route-silhouette': {
    title: 'Wie benutze ich Route Silhouette?',
    intro: 'Geh laufen, Rad fahren oder wandern, und das Bild deiner Strecke erscheint auf dem Zifferblatt, mit Distanz, Tempo und Zeit. Es kommt ganz von selbst aus Strava.',
    also: 'Es gibt zwei Versionen, eine kostenlose und Premium. Eingerichtet werden beide gleich, diese Antwort gilt also für beide.',
    race: {
      label: 'Beispiel: von deiner Aktivität auf dein Zifferblatt',
      alt: 'Eine Uhr mit Route Silhouette: das Bild einer Strecke in Rot, 8.20 km, Tempo 5:30 und Zeit 45.06.',
      slider: 'Beispiel',
      says: [
        'Geh raus wie immer und zeichne deine Aktivität auf.',
        'Speichere sie, und sie geht an Strava.',
        'Deine Uhr sucht sie von selbst. Meist dauert das ein paar Minuten, höchstens eine Stunde.',
        'Da ist sie: deine Strecke, mit Distanz, Tempo und Zeit.'
      ]
    },
    versions: {
      title: 'Kostenlos oder Premium?',
      free: ['Die kostenlose', [
        'Deine Strecke, mit Distanz, Tempo oder Geschwindigkeit und Zeit.',
        'Ein Layout, und du wählst die Farben.'
      ]],
      premium: ['Premium', [
        'Drei Layouts, mit oder ohne Bild im Hintergrund.',
        'Mehr Anzeigen: Herzfrequenz, Akku, Schritte, das nächste Hoch- oder Niedrigwasser und weitere Werte deines Tages.',
        'Du wählst, welche Aktivität auf dem Display bleibt und was du davon siehst.'
      ]],
      note: 'Es sind zwei getrennte Apps. Wenn du von einer zur anderen wechselst, hol dir in der neuen einen Code und verbinde Strava noch einmal.'
    },
    steps: {
      title: 'In 4 Schritten eingerichtet',
      install: {
        title: 'Installieren',
        text: 'Der erste Button ist die kostenlose Version. Mit den anderen beiden bekommst du dasselbe Premium. Ist deine Uhr bei dem mit der Testversion nicht dabei, nimm den letzten. Warte danach, bis deine Uhr synchronisiert ist.',
        then: 'Wenn es noch nicht auf dem Display deiner Uhr ist, wähle es dort aus:',
        free: 'Die kostenlose Version.',
        trial: 'Premium. {h} Stunden gratis. Danach entscheidest du.',
        buy: 'Premium. Mit der offiziellen Bezahlfunktion von Garmin.',
        alt: 'Auf dem Handy wird das Zifferblatt installiert. Dann synchronisiert sich die Uhr und hat es auch.'
      },
      code: {
        title: 'Code holen',
        text: 'Beim ersten Mal fordert die Uhr einen Code an und zeigt ihn innerhalb von 5 Minuten. Er hat 4 Zeichen. Lass das Handy in der Nähe und online.',
        note: 'Ein Code gilt eine Stunde. Danach zeigt die Uhr einen neuen. Nimm also immer den, der gerade auf dem Display steht.',
        alt: 'Die Uhr wartet auf ihren Code und zeigt ihn dann: K7P2.'
      },
      strava: {
        title: 'Strava verbinden',
        text: 'Öffne {page} auf dem Handy oder am Computer, gib den Code ein und tippe auf <b>Next</b>. Melde dich bei Strava an, lass die Häkchen gesetzt und erlaube den Zugriff. Fertig bist du, wenn dort <b>Paired Successfully</b> steht.',
        note: 'Deine Aktivitäten müssen von selbst bei Strava ankommen. Wenn sie das noch nicht tun, verbinde zuerst Strava in der Garmin Connect App.',
        alt: 'Auf der Seite wird der Code eingegeben. Dann fragt Strava nach der Erlaubnis, und die Uhr ist verbunden.'
      },
      go: {
        title: 'Auf die Strecke warten',
        text: 'Deine letzte Aktivität mit GPS erscheint nach etwa 10 Minuten. Ab dann kommt jede neue von selbst an, meist in ein paar Minuten und immer innerhalb von etwa einer Stunde.',
        alt: 'Das Zifferblatt noch ohne Daten, dann mit der Strecke, 8.20 km, Tempo 5:30 und Zeit 45.06.'
      }
    },
    parts: {
      title: 'Was auf dem Display steht',
      alt: 'Eine Uhr mit der kostenlosen Version von Route Silhouette, mit allem, was sie zeigt.',
      route: ['Deine Strecke', 'Das Bild deiner letzten Aktivität, die eine Karte hat.'],
      dist: ['Distanz', 'In Kilometern oder Meilen.'],
      pace: ['Tempo', 'Dein Durchschnitt. Du kannst stattdessen die Geschwindigkeit anzeigen lassen.'],
      time: ['Zeit', 'Wie lange du in Bewegung warst, in Minuten und Sekunden. Mit Stunden sieht es so aus: 1:00.40.'],
      clock: ['Uhrzeit und Datum', 'Die Sekunden erscheinen, wenn du das Handgelenk hebst.'],
      note: 'Das ist die kostenlose Version. Premium zeigt dasselbe und mehr, im Layout deiner Wahl.'
    },
    trouble: {
      title: 'Wenn die Strecke nicht erscheint oder zu lange braucht',
      intro: 'Geh die Punkte der Reihe nach durch, der einfachste steht zuerst.',
      list: {
        map: ['Ist die Aktivität auf Strava, mit einer Karte?', 'Von dort holt sie die Uhr. Eine Aktivität ohne Karte, zum Beispiel auf dem Laufband, hat keine Strecke. Dann behält die Uhr die letzte, die eine hatte.'],
        phone: ['Ist dein Handy in der Nähe?', 'Die Uhr sucht die Strecke über dein Handy, und nur, solange Route Silhouette dein aktives Zifferblatt ist. Prüfe, ob die Uhr verbunden und das Handy online ist.'],
        hour: ['Ist schon eine Stunde vergangen?', 'Meist sind es ein paar Minuten, aber so lange kann es dauern.'],
        activity: ['Folgt Premium deinen Aktivitäten?', 'In den Einstellungen muss <b>{activity}</b> auf <b>{latest}</b> stehen. Sonst bleibt die Aktivität, die du ausgewählt hast.'],
        code: ['Steht auf der Uhr ein Code mit 4 Zeichen?', 'Dann ist Strava nicht verbunden. Öffne {page}, gib den Code ein, der gerade auf dem Display steht, und lass bei Strava die Häkchen gesetzt.'],
        stopped: ['Ging es vorher und jetzt nicht mehr?', 'Öffne {page} und tippe auf <b>Reconnect with Strava</b>. Dafür brauchst du keinen Code. Zeigt die Uhr einen neuen, gib ihn dort ein.'],
        kzl: ['Will die Uhr einen Code von kzl.io?', 'Das ist ein anderer Code: Deine kostenlose Testzeit für Premium ist vorbei. Hier steht, [wie du Fragen zu Kauf und Testversion klärst](#purchase-and-trial).'],
        help: ['Immer noch nichts?', 'Schreib mir. Tippe auf der Seite der App im Connect IQ Store auf <b>Problem melden</b> und schreib dazu, welche Uhr du hast.']
      }
    }
  },
  'which-data-field': {
    title: 'Welches Datenfeld passt zu mir?',
    has: 'Wofür jedes gut ist, nebeneinander',
    intro: 'Überleg zuerst, was du während der Aktivität wissen möchtest. Alle funktionieren überall, wo eine Distanz gemessen wird, nicht nur beim Laufen.',
    free: 'Kostenlos',
    when: 'Passt, wenn',
    how: 'So funktioniert’s',
    groups: {
      finish: 'Wann bin ich im Ziel?',
      pace: 'Wie schnell muss ich sein?',
      fans: 'Können andere mir folgen?'
    },
    apps: {
      'live-time-predictor': ['Deine Endzeit für bis zu 5 Distanzen gleichzeitig, wenn du dein Durchschnittstempo hältst.', 'du keine Zielzeit hast und nur sehen möchtest, wohin dich dein Tempo heute bringt.'],
      'live-predictor-premium': ['Dasselbe, und dazu, wie weit du in einer festen Zeit kommst. Es kann auch die Geschwindigkeit und dein aktuelles Tempo zeigen.', 'dein Ziel eine Zeit ist, wie ein 12-Minuten-Test oder eine Stunde auf dem Rad, oder wenn du diese Extras möchtest.'],
      pacer: ['Eine Distanz und eine Zielzeit. Du siehst das Tempo, das du ab hier brauchst, und deinen Vorsprung oder Rückstand.', 'du ein einziges Ziel hast: in einer bestimmten Zeit ankommen.'],
      'split-pacer-pro': ['Eine Zielzeit und bis zu 4 Zwischenziele unterwegs, jedes mit eigener Zeit oder eigenem Tempo.', 'sich dein Tempo unterwegs ändert, wie auf einer hügeligen Strecke, oder wenn du für jeden Teil einen Plan hast.'],
      'live-pace-speed-calculator': ['Bis zu 5 Ziele nebeneinander, jedes mit dem Tempo, das es verlangt. Du siehst auf einen Blick, für welche du schnell genug bist.', 'du mehr als ein Ziel im Kopf hast, etwa eine sichere Zeit und eine Traumzeit.'],
      tracker: ['Eine Seite, auf der alle mit deinem Code deine Distanz, deine Zeit und dein Tempo sehen, alle 5 Minuten aktualisiert.', 'Familie und Freunde deine Aktivität aus der Ferne verfolgen möchten.']
    },
    notes: { finish: 'Live Predictor Premium kann alles, was Live Time Predictor kann. Du brauchst also nur eins von beiden.' }
  },
  settings: {
    title: 'Was jede Einstellung macht',
    intro: 'Öffne {name} auf dem Handy in der Connect IQ App und tippe auf <b>Einstellungen</b>. Hier stehen sie in derselben Reihenfolge, jeweils mit dem Wert, der ab Werk eingestellt ist. Eine Änderung gilt, sobald du die Aktivität auf der Uhr das nächste Mal öffnest.',
    faceIntro: 'Öffne {name} auf dem Handy in der Connect IQ App und tippe auf <b>Einstellungen</b>. Auf den meisten Uhren kannst du sie auch direkt dort ändern: MENU gedrückt halten, <b>{face}</b> wählen, START drücken und dann <b>{customize}</b> wählen. Hier stehen sie in derselben Reihenfolge, jeweils mit dem Wert, der ab Werk eingestellt ist.',
    on: 'Ein',
    off: 'Aus',
    upTo: { 3: 'Genauso für 2 und 3.', 4: 'Genauso für 2, 3 und 4.', 5: 'Genauso für 2, 3, 4 und 5.' },
    drink: 'Trinken',
    same: {
      unit: 'Wie die Uhr anzeigt, wie schnell du bist.',
      invert: 'Schwarz auf Weiß statt Weiß auf Schwarz.',
      heart: 'Ein farbiger Bogen am Rand des Displays, mit deiner Herzfrequenz und dem jeweiligen Bereich. Es gibt ihn nur auf runden Farbdisplays.',
      window: 'Dein aktuelles Tempo ist der Durchschnitt der letzten Sekunden, und hier legst du fest, wie viele das sind. Mit mehr Sekunden ist es ruhiger, mit weniger reagiert es schneller.',
      rotate: 'Nützlich, wenn du mehr Ziele hast, als aufs Display passen. Wenn alle sichtbaren geschafft sind, macht das erste Platz für das nächste auf deiner Liste.',
      count: 'Wie viele du gleichzeitig siehst. Mit weniger werden die Zahlen größer.',
      alert: 'Die Uhr vibriert und zeigt regelmäßig einen Text, zum Beispiel als Erinnerung ans Trinken. Bis zu 3 davon sind möglich.',
      message: 'Was der Hinweis sagt. Er erscheint neben dem Wort {time}, also fass dich kurz.',
      each: 'Ob die nächste Zahl Minuten oder Meter zählt.',
      every: 'Wie oft der Hinweis wiederkommt. Bei Minuten heißt 15 alle 15 Minuten. Bei Metern heißt 5000 alle 5 km.',
      lasts: 'Wie viele Sekunden der Text auf dem Display bleibt.'
    },
    pacer: {
      distance: 'Deine Distanz, in Metern. 10 km sind 10000.',
      time: 'Deine Zielzeit. Für 50 Minuten sind das 0, 50 und 0.',
      swap: 'Dein Durchschnittstempo und dein aktuelles Tempo wechseln sich auf dem Display ab. Hier legst du fest, wie viele Sekunden jedes bleibt.',
      summary: 'Wenn du die Aktivität speicherst, behält Garmin Connect dein Ziel, deine Endzeit und dein Durchschnittstempo dabei.',
      laps: 'Nützlich, wenn deine Uhr und die Schilder an der Strecke nicht übereinstimmen. Drück die Lap-Taste, wenn du an einem Schild vorbeikommst, und deine Distanz springt auf die nächste volle Runde. Schalte die automatischen Runden in der Aktivität aus, sonst machen sie dasselbe.',
      near: 'Ist das auch eingeschaltet, bringt dich die Lap-Taste zur nächstgelegenen vollen Runde, nach oben oder nach unten. Das hilft, wenn die Uhr den Schildern etwas voraus ist.',
      lap: 'Wie weit die Schilder auseinander sind. 1000 heißt eins pro Kilometer.',
      countdown: 'Zeigt die Zeit, die bis zu deiner Zielzeit bleibt, statt der restlichen Distanz.',
      note: 'Manche Uhren haben weniger Einstellungen. Die ältesten haben nur die Distanz und die Zeit.'
    },
    'split-pacer-pro': {
      distance: 'Deine Distanz, in Metern. 10 km sind 10000.',
      usePace: 'Wie du dein Endziel eingibst. Aus: über die Zeit darunter. Ein: über das Tempo.',
      time: 'Deine Zielzeit, wenn dein Ziel eine Zeit ist. Für 50 Minuten sind das 0, 50 und 0.',
      pace: 'Dein Durchschnittstempo pro Kilometer vom Start bis ins Ziel, wenn dein Ziel ein Tempo ist.',
      count: 'Wie viele Zwischenziele du auf dem Weg ins Ziel möchtest. Mit 0 gibt es nur das Ziel. Auf manchen Uhren sind höchstens 2 möglich.',
      split: 'Wie weit das Zwischenziel vom Start entfernt ist, in Metern. Fang mit dem nächsten an.',
      splitUsePace: 'Wie du dieses Zwischenziel eingibst. Aus: als Zeit. Ein: als Tempo.',
      splitGoal: 'Wann du dort sein möchtest, immer ab dem Start gerechnet: eine Zeit oder ein Durchschnittstempo. Es zählt nur, was du darüber gewählt hast.'
    },
    'live-time-predictor': {
      record: 'Garmin Connect speichert zu jeder Prognose ein Diagramm, von Anfang bis Ende. Schalte das ein, um nur deine Endzeiten zu behalten.',
      distance: 'Für welche Distanz du deine Endzeit wissen möchtest, in Metern. 10 km sind 10000. Du brauchst nicht alle 5? Lass die übrigen, wie sie sind.',
      rotate: 'Nützlich, wenn du mehr Distanzen hast, als aufs Display passen. Wenn alle sichtbaren geschafft sind, macht die erste Platz für die nächste auf deiner Liste.'
    },
    tracker: {
      id: 'Der Code, den du teilst, derselbe wie auf deiner Uhr. Steht dort <b>undefined</b>, öffne einmal eine Aktivität mit Tracker und komm dann zurück.',
      newId: 'Deine nächste Aktivität bekommt eine neue Track ID. Danach schaltet sich die Option von selbst aus, damit die neue bleibt.'
    },
    'live-predictor-premium': {
      record: 'Garmin Connect speichert zu jeder Prognose ein Diagramm, von Anfang bis Ende. Schalte das ein, um nur deine Endergebnisse zu behalten.',
      useTime: 'Was dieses Ziel ist. Aus: eine Distanz, und du siehst, wann du dort bist. Ein: eine Zeit, und du siehst, wie weit du kommst.',
      distance: 'Das Ziel, wenn es eine Distanz ist. Sie wird in Metern eingegeben, 10 km sind also 10000.',
      time: 'Das Ziel, wenn es eine Zeit ist. Für eine halbe Stunde sind das 0, 30 und 0.',
      window: 'Dein aktuelles Tempo ist der Durchschnitt der letzten Sekunden, und hier legst du fest, wie viele das sind. Es entscheidet, ob dein Tempo grün oder rot ist. Mit mehr Sekunden ist es ruhiger, mit weniger reagiert es schneller.',
      after: 'Wie viele Sekunden vergehen, bis die Diagramme in Garmin Connect beginnen. Eingestellt sind 10 oder 60, je nachdem, welchen Button du im Store benutzt hast.',
      mode: 'Was du als dein Tempo siehst: deinen Durchschnitt ({avg}), dein aktuelles Tempo ({now}) oder beide im Wechsel.',
      swap: 'Wie viele Sekunden jedes bleibt, wenn sich beide abwechseln.',
      noTotal: 'Garmin Connect speichert auch ein Diagramm mit deiner Zeit und Distanz zusammen. Schalte das ein, um es wegzulassen.',
      nothing: 'Nichts geht an Garmin Connect. Auf der Uhr funktioniert alles wie gewohnt.',
      note: 'Manche Uhren haben weniger Einstellungen: höchstens 3 Ziele und keine Hinweise.'
    },
    'football-matches': {
      code: 'Der Code, den deine Uhr beim ersten Mal gezeigt hat. Damit kannst du deine Teams auf {page} jederzeit ändern. Den Code selbst kann man nicht ändern.',
      competition: 'Die Liga oder der Pokal, beim nächsten Spiel und beim laufenden.',
      venue: 'Das Stadion des nächsten Spiels, wenn es bekannt ist.',
      kickoff: 'Wann dein nächstes Spiel beginnt.',
      teams: 'Die vollen Namen der Teams. Schalte das aus, um nur ihre drei Buchstaben zu sehen.',
      seconds: 'Zeigt die Sekunden neben der Uhrzeit, solange du hinschaust.',
      format: 'So wie auf deiner Uhr eingestellt, oder immer 24 Stunden oder AM und PM.',
      previous: 'Das letzte Ergebnis bleibt auf dem Display, über dem nächsten Spiel.',
      sides: 'Die zwei Werte unter dem Datum. Zur Wahl stehen Schritte, Kalorien, das Wetter, das nächste Hoch- oder Niedrigwasser und andere. Die Liste hängt davon ab, was deine Uhr misst.',
      note: 'Kleinere Displays haben weniger Platz. Deshalb fehlen auf manchen Uhren die vollen Namen oder das vorige Spiel.'
    },
    'route-silhouette': {
      title: 'Was jede Einstellung der kostenlosen Version macht',
      premium: 'Hier gibt es nichts einzustellen. Es ist die Adresse der Premium-Version im Store.',
      seconds: 'Zeigt die Sekunden neben der Uhrzeit, solange du hinschaust.',
      background: 'Die Farbe hinter allem.',
      numbers: 'Die Farbe der Uhrzeit, des Datums und der Zahlen.',
      route: 'Die Farbe der Strecke.',
      units: 'Ob Distanz, Tempo und Geschwindigkeit in Kilometern oder Meilen angezeigt werden.',
      show: 'Was du neben der Zeit deiner Aktivität siehst.'
    },
    'premium-route-silhouette': {
      title: 'Was jede Einstellung von Premium macht',
      layout: 'Wie das Display aufgeteilt ist.',
      activity: 'Welche Aktivität du siehst. Immer die neueste, dauerhaft die, die jetzt da ist, oder eine, die du über einen Link auswählst.',
      link: 'Die Adresse der Aktivität, die du ausgewählt hast, für die Option darüber. Füge den Link zu einer deiner eigenen Strava-Aktivitäten ein. Das geht nur auf dem Handy.',
      fields: 'Was jede Zahl neben der Strecke zeigt. Sie kann zur Aktivität gehören, wie Distanz, Tempo und Zeit, oder zu deinem Tag, wie Schritte, Herzfrequenz und das nächste Hoch- oder Niedrigwasser.',
      bottom: 'Die drei Zahlen ganz unten, aus derselben Liste. Wähle <b>{none}</b>, um eine wegzulassen.',
      separators: 'Die feinen Linien zwischen den Teilen des Displays.',
      show: 'Was du überall dort siehst, wo <b>{paceSpeed}</b> steht.',
      seconds: 'Zeigt die Sekunden neben der Uhrzeit, solange du hinschaust.',
      always: 'Was bleibt, wenn sich das Display abdunkelt, auf Uhren mit Always-on-Display. Die Uhrzeit ist immer da.',
      route: 'Die Farbe der Strecke.',
      numbers: 'Die Farbe der Uhrzeit und der Zahlen.',
      labels: 'Die Farbe der kleinen Wörter, wie {body}, und der Einheiten.',
      accent: 'Die Farbe der Details, wie des Datums.',
      low: 'Für Uhren ohne AMOLED-Display. Wenn du nicht hinschaust, bleibt das ganze Zifferblatt oder nur die Strecke und die Uhrzeit.',
      background: 'Das Bild hinter allem. Die Bilder, deren Name mit Auto beginnt, wechseln mit der Sonne zwischen Tag und Nacht.',
      note: 'Manche Uhren haben weniger Einstellungen. Die Bilder zum Beispiel brauchen eine Uhr mit mehr Speicher.'
    },
    'live-pace-speed-calculator': {
      count: 'Wie viele Ziele du gleichzeitig siehst. Mit weniger werden die Zahlen größer. Eingestellt sind 3 oder 5, je nachdem, welchen Button du im Store benutzt hast.',
      goal: 'Ein Ziel ist eine Distanz in Metern und die Zeit, in der du sie schaffen möchtest.',
      rotate: 'Nützlich, wenn du mehr Ziele hast, als aufs Display passen. Wenn alle sichtbaren abgeschlossen sind, macht das erste Platz für das nächste auf deiner Liste.',
      window: 'Dein aktuelles Tempo ist der Durchschnitt der letzten Sekunden, und hier legst du fest, wie viele das sind. Es entscheidet, ob ein Ziel weiß oder rot ist. Mit mehr Sekunden ist es ruhiger, mit weniger reagiert es schneller.',
      swap: 'Wie viele Sekunden jedes bleibt, wenn sich zwei abwechseln: dein Durchschnittstempo und dein aktuelles Tempo, oder die Distanz und die Zeit eines Ziels.'
    }
  }
};
