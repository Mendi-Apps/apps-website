/* The words of /faq/nl/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Veelgestelde vragen',
    description: 'Zo gebruik je de Garmin-apps van M. Mendelson, stap voor stap en met afbeeldingen.'
  },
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
  }
};
