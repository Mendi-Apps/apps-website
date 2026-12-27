/* The words of /faq/da/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Ofte stillede spørgsmål',
    description: 'Sådan bruger du Garmin-apps fra M. Mendelson, trin for trin og med billeder.'
  },
  controls: { play: 'Afspil', pause: 'Pause', again: 'Start forfra', distance: 'Tilbagelagt distance' },
  pacer: {
    title: 'Hvordan bruger jeg Pacer Data Field?',
    intro: 'Indtast din distance og din måltid, så viser Pacer det tempo, du skal holde for at nå det. Kom du langsomt fra start? Tempoet bliver beregnet igen med det samme.',
    sports: 'Ikke kun til løb. Pacer virker i alle aktiviteter, der måler distance, for eksempel cykling, gang eller vandring, med tempo eller hastighed på skærmen.',
    race: {
      label: 'Eksempel: 10 km løb på 50:00',
      alt: 'Et ur med Pacer ved 5 km, efter 26:00. Den forventede sluttid er 52:00, der står +2:00 med rødt, og det nødvendige tempo er 4:48 pr. km.',
      says: [
        'Du starter roligt med 5:12 pr. km.',
        'Halvvejs på 26:00. Med 4:48 pr. km herfra kan du stadig nå det.',
        'Du sætter farten op til 4:40 og haler ind på målet.',
        'Nu er det grønt: Du er på rette vej igen.',
        'Fortsæt sådan, så kommer du under din måltid.',
        'I mål på 49:20, 40 sekunder under måltiden. Dit resultat bliver stående på skærmen.'
      ]
    },
    steps: {
      title: 'Klar i 4 trin',
      install: {
        title: 'Installer',
        text: 'Begge knapper åbner Connect IQ-butikken og giver dig den samme Pacer, så vælg den, du helst vil have. Vent derefter, til uret er synkroniseret.',
        trial: '{h} timer gratis. Derefter bestemmer du selv.',
        buy: 'Med Garmins officielle betalingsløsning.',
        alt: 'Appen går fra telefonen til uret.'
      },
      goal: {
        title: 'Indstil dit mål',
        text: 'Åbn Pacer i Connect IQ-appen på telefonen, og tryk på <b>Indstillinger</b>. Distancen angives i meter, så 10 km er 10000. Tiden angives i timer, minutter og sekunder. Her kan du også skifte fra tempo til hastighed.',
        alt: 'Indstillingerne på telefonen: måldistance 10000, 0 timer, 50 minutter og 0 sekunder.'
      },
      add: {
        title: 'Giv Pacer sin egen skærm',
        text: 'Vælg den ønskede aktivitet på uret, for eksempel Løb, og opret en dataskærm kun til Pacer med et enkelt felt:',
        path: { hold: 'Hold MENU nede', run: 'Løb', settings: 'Løbeindstillinger', one: '1 felt', iq: 'Connect IQ-felter' },
        note: 'Gør det samme for hver aktivitet, hvor du vil bruge Pacer. Navnene varierer lidt fra ur til ur. På en Instinct 2 skal du vælge layoutet med to felter.',
        alt: 'Urets menuer, den ene efter den anden, helt frem til Pacer Data Field.'
      },
      go: {
        title: 'Kom i gang',
        text: 'Start aktiviteten, og rul til skærmen med Pacer. Derefter følger du bare det tempo, den beder om.',
        alt: 'Uret skifter fra en anden dataskærm til den med Pacer.'
      }
    },
    parts: {
      title: 'Hvad hvert tal fortæller dig',
      alt: 'Skærmen med Pacer ved 5 km i eksemplet.',
      dist: ['Distance', 'Så langt er du nået.'],
      own: ['Dit tempo', 'Skifter mellem dit gennemsnitstempo ({avg}) og dit tempo lige nu ({now}).'],
      left: ['Tilbage', 'Den resterende distance og din sluttid, hvis du holder dit gennemsnitstempo.'],
      need: ['Det nødvendige tempo', 'Herfra og til mål. Det er dette tempo, du skal følge.'],
      gap: ['Foran eller bagud', 'Den forventede forskel til din måltid, når du er færdig. Grønt med − betyder foran, rødt med + betyder bagud.'],
      time: ['Tid', 'Din tid indtil nu.'],
      hr: ['Den farvede bue', 'Din puls og den pulszone, du er i, på runde ure med farveskærm. Du kan slå buen fra i indstillingerne.']
    }
  }
};
