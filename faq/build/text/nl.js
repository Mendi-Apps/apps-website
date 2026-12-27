/* The words of /faq/nl/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Veelgestelde vragen',
    description: 'Zo gebruik je de Garmin-apps van M. Mendelson, stap voor stap en met afbeeldingen.'
  },
  top: { pick: 'Kies een vraag en het antwoord verschijnt er direct onder.' },
  controls: { play: 'Afspelen', pause: 'Pauzeren', again: 'Opnieuw beginnen', distance: 'Afgelegde afstand' },
  pacer: {
    title: 'Hoe gebruik ik Pacer Data Field?',
    intro: 'Vul je afstand en je streeftijd in, en Pacer laat zien welk tempo je daarvoor nodig hebt. Rustig begonnen? Het tempo wordt meteen opnieuw berekend.',
    sports: 'Niet alleen voor hardlopen. Pacer werkt bij elke activiteit die afstand meet, zoals fietsen, wandelen of hiken, met tempo of snelheid op het scherm.',
    race: {
      label: 'Voorbeeld: 10 km hardlopen in 50:00',
      alt: 'Een horloge met Pacer op 5 km, na 26:00. De verwachte eindtijd is 52:00, in het rood staat +2:00 en het benodigde tempo is 4:48 per km.',
      says: [
        'Je begint rustig, met 5:12 per km.',
        'Halverwege in 26:00. Met 4:48 per km vanaf hier haal je het nog.',
        'Je versnelt naar 4:40 en de achterstand wordt kleiner.',
        'Nu is het groen: je ligt weer op schema.',
        'Ga zo door en je blijft onder je streeftijd.',
        'Klaar in 49:20, 40 seconden onder je streeftijd. Je resultaat blijft op het scherm staan.'
      ]
    },
    steps: {
      title: 'In 4 stappen ingesteld',
      install: {
        title: 'Installeren',
        text: 'Beide knoppen openen de Connect IQ-winkel en geven je dezelfde Pacer, dus kies welke je wilt. Wacht daarna tot je horloge is gesynchroniseerd.',
        trial: '{h} uur gratis. Daarna beslis jij.',
        buy: 'Via het officiële betaalsysteem van Garmin.',
        alt: 'De app gaat van de telefoon naar het horloge.'
      },
      goal: {
        title: 'Stel je doel in',
        text: 'Open Pacer op je telefoon in de Connect IQ-app en tik op <b>Instellingen</b>. De afstand vul je in meters in, dus 10 km is 10000. De tijd vul je in uren, minuten en seconden in. Je kunt daar ook van tempo naar snelheid wisselen.',
        alt: 'De instellingen op de telefoon: streefafstand 10000, 0 uur, 50 minuten en 0 seconden.'
      },
      add: {
        title: 'Geef Pacer een eigen scherm',
        text: 'Kies op je horloge de gewenste activiteit, bijvoorbeeld Hardlopen, en maak voor Pacer een eigen gegevensscherm met één veld:',
        path: { hold: 'Houd MENU ingedrukt', run: 'Hardlopen', settings: 'Hardloopinstellingen', one: '1 veld', iq: 'Connect IQ-velden' },
        note: 'Doe hetzelfde bij elke activiteit waarin je Pacer wilt gebruiken. De namen verschillen iets per horloge. Kies op een Instinct 2 de indeling met twee velden.',
        alt: 'De menu’s van het horloge, een voor een, tot aan Pacer Data Field.'
      },
      go: {
        title: 'Aan de slag',
        text: 'Start je activiteit en blader naar het scherm van Pacer. Volg daarna het tempo dat Pacer vraagt.',
        alt: 'Het horloge bladert van een ander gegevensscherm naar dat van Pacer.'
      }
    },
    parts: {
      title: 'Wat elk getal je vertelt',
      alt: 'Het scherm van Pacer op 5 km in het voorbeeld.',
      dist: ['Afstand', 'Hoe ver je al bent.'],
      own: ['Jouw tempo', 'Wisselt tussen je gemiddelde tempo ({avg}) en je tempo van dit moment ({now}).'],
      left: ['Nog te gaan', 'De resterende afstand en je eindtijd als je je gemiddelde tempo vasthoudt.'],
      need: ['Het tempo dat je nodig hebt', 'Van hier tot de finish. Dit is het tempo dat je moet aanhouden.'],
      gap: ['Voor of achter', 'Het verwachte verschil met je streeftijd aan de finish. Groen met − betekent voor, rood met + betekent achter.'],
      time: ['Tijd', 'Je tijd tot nu toe.'],
      hr: ['De gekleurde boog', 'Je hartslag en de zone waarin die zit, op ronde horloges met kleurenscherm. Je kunt de boog uitzetten in de instellingen.']
    }
  },
  'split-pacer-pro': {
    title: 'Hoe gebruik ik Split Pacer Pro?',
    intro: 'Stel een doel in voor de finish en maximaal 4 tussenpunten onderweg, elk met een eigen tijd. Op het scherm zie je welk tempo je nodig hebt tot het volgende tussenpunt en op welke eindtijd je afstevent. Tijd verloren op een klim? Alles wordt meteen opnieuw berekend.',
    sports: 'Niet alleen voor hardlopen. Split Pacer Pro werkt bij elke activiteit die afstand meet, zoals fietsen, wandelen of hiken, met tempo of snelheid op het scherm.',
    race: {
      label: 'Voorbeeld: 10 km in 50:00, met tussenpunten op 3 km en 6 km',
      alt: 'Een horloge met Split Pacer Pro op 4,5 km, tussen de tussenpunten van 3 km en 6 km. De verwachte tijd op 6 km is 30:30, in het rood staat +0:30 en het benodigde tempo is 4:45 per km. Daaronder de finish: 50:50, 50 seconden achter.',
      says: [
        'Je gaat snel van start, met 4:55 per km.',
        'Eerste tussenpunt, 15 seconden voor. Het volgende verschijnt vanzelf.',
        'Op de klim zak je terug naar 5:25. Je voorsprong verdwijnt en je raakt achter.',
        'Boven, met 1 minuut achterstand. Tot de finish heb je nu 4:45 per km nodig.',
        'Bergaf loop je 4:40 en de achterstand wordt kleiner.',
        'Nu is het groen: je ligt weer op schema.',
        'Klaar in 49:40, 20 seconden onder je streeftijd. Je resultaat blijft op het scherm staan.'
      ]
    },
    steps: {
      title: 'In 5 stappen ingesteld',
      install: {
        title: 'Installeren',
        text: 'Beide knoppen openen de Connect IQ-winkel en geven je dezelfde Split Pacer Pro. De gratis proefversie is er voor minder horloges, dus staat dat van jou er niet bij, gebruik dan de andere knop. Wacht daarna tot je horloge is gesynchroniseerd.',
        alt: 'De app gaat van de telefoon naar het horloge.'
      },
      goal: {
        title: 'Stel de finish in',
        text: 'Open Split Pacer Pro op je telefoon in de Connect IQ-app en tik op <b>Instellingen</b>. Het einddoel staat bovenaan. De afstand vul je in meters in, ook als je horloge mijlen toont, dus 10 km is 10000. De tijd vul je in uren, minuten en seconden in.',
        alt: 'De instellingen op de telefoon: eindafstand 10000, 0 uur, 50 minuten en 0 seconden.'
      },
      splits: {
        title: 'Voeg je tussenpunten toe',
        text: 'Kies verder naar beneden hoeveel tussenpunten je wilt en geef elk een afstand en een tijd, van de kortste naar de langste afstand. Beide tellen vanaf de start: 3 km in 15:00, 6 km in 30:00.',
        note: 'Op sommige horloges kun je maximaal 2 tussenpunten instellen. Vul je liever een tempo in dan een tijd? Dat kan op de meeste horloges: het gaat om je gemiddelde tempo vanaf de start, per km. Onderaan de lijst kun je het scherm van tempo naar snelheid omzetten.',
        alt: 'De instellingen op de telefoon: 2 tussenpunten, 3000 meter in 15 minuten en 6000 meter in 30 minuten.'
      },
      add: {
        title: 'Geef Split Pacer Pro een eigen scherm',
        text: 'Kies op je horloge de gewenste activiteit, bijvoorbeeld Hardlopen, en maak voor Split Pacer Pro een eigen gegevensscherm met één veld:',
        note: 'Doe hetzelfde bij elke activiteit waarin je Split Pacer Pro wilt gebruiken. De namen verschillen iets per horloge. Kies op een Instinct 2 de indeling met twee velden.',
        alt: 'De menu’s van het horloge, een voor een, tot aan Split Pacer Pro.'
      },
      go: {
        title: 'Aan de slag',
        text: 'Start je activiteit, blader naar het scherm van Split Pacer Pro en volg het tempo dat daar wordt gevraagd. Bereik je een tussenpunt, dan schuift je resultaat naar boven en verschijnt het volgende vanzelf.',
        note: 'Bij de meeste horloges zie je je tussentijden daarna ook in Garmin Connect.',
        alt: 'Het horloge bladert naar Split Pacer Pro. Op 3 km is het eerste tussenpunt bereikt, in 14:45, en verschijnt dat van 6 km.'
      }
    },
    parts: {
      title: 'Wat elk getal je vertelt',
      alt: 'Het scherm van Split Pacer Pro op 4,5 km in het voorbeeld.',
      seg: ['Het huidige traject', 'Waar het begint en waar het eindigt.'],
      last: ['Je laatste tussenpunt', 'De afstand, je tijd daar en het verschil met je doel.'],
      gap: ['Voor of achter', 'Het verwachte verschil met je doel aan het eind van dit traject. Groen met − betekent voor, rood met + betekent achter.'],
      need: ['Het tempo dat je nodig hebt', 'Van hier tot het eind van dit traject. Dit is het tempo dat je moet aanhouden. Zie je --, dan is de tijd die je voor dit tussenpunt had ingesteld al om.'],
      now: ['Je tempo op dit moment', 'Groen als het genoeg is, rood als het te langzaam is.'],
      eta: ['Je tijd op dit tussenpunt', 'Je totale tijd als je daar aankomt en je gemiddelde tempo vasthoudt.'],
      time: ['Tijd', 'Je tijd tot nu toe.'],
      dist: ['Afstand', 'Hoe ver je al bent. De balk loopt vol tot het eind van het traject.'],
      hr: ['De gekleurde boog', 'Je hartslag en de zone waarin die zit, op ronde horloges met kleurenscherm. Je kunt de boog uitzetten in de instellingen.'],
      finish: ['De finish', 'Links de afstand en het tempo dat je nodig hebt om je doel te halen. Rechts je verwachte voorsprong of achterstand en je eindtijd. Na het laatste tussenpunt krijgt de finish de hoofdplek op het scherm.'],
      note: 'Sommige horloges, zoals die zonder kleurenscherm, tonen minder getallen. Let daar gewoon op het teken: − is voor, + is achter.'
    }
  }
};
