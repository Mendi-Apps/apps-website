/* The words of /faq/da/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Ofte stillede spørgsmål',
    description: 'Sådan bruger du Garmin-apps fra M. Mendelson, trin for trin og med billeder.'
  },
  top: { pick: 'Vælg et spørgsmål, så åbner svaret lige under det.' },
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
  },
  'split-pacer-pro': {
    title: 'Hvordan bruger jeg Split Pacer Pro?',
    intro: 'Indstil et slutmål og op til 4 delmål undervejs, hver med sin egen tid. Skærmen viser det tempo, du skal holde frem til næste delmål, og den sluttid, du er på vej mod. Tabte du tid op ad en bakke? Det hele bliver beregnet igen med det samme.',
    sports: 'Ikke kun til løb. Split Pacer Pro virker i alle aktiviteter, der måler distance, for eksempel cykling, gang eller vandring, med tempo eller hastighed på skærmen.',
    race: {
      label: 'Eksempel: 10 km på 50:00 med delmål ved 3 km og 6 km',
      alt: 'Et ur med Split Pacer Pro ved 4,5 km, mellem delmålene ved 3 km og 6 km. Den forventede tid ved 6 km er 30:30, der står +0:30 med rødt, og det nødvendige tempo er 4:45 pr. km. Nedenunder står målet: 50:50, 50 sekunder bagud.',
      says: [
        'Du lægger hurtigt ud med 4:55 pr. km.',
        'Første delmål, 15 sekunder foran. Det næste kommer frem af sig selv.',
        'Op ad bakken falder du til 5:25. Forspringet forsvinder, og du kommer bagud.',
        'Oppe på toppen, 1 minut bagud. Nu skal du holde 4:45 pr. km resten af vejen til mål.',
        'Ned ad bakke løber du 4:40 og henter tid ind.',
        'Nu er det grønt: Du er på rette vej igen.',
        'I mål på 49:40, 20 sekunder under måltiden. Dit resultat bliver stående på skærmen.'
      ]
    },
    steps: {
      title: 'Klar i 5 trin',
      install: {
        title: 'Installer',
        text: 'Begge knapper åbner Connect IQ-butikken og giver dig den samme Split Pacer Pro. Den gratis prøveversion findes til færre ure, så hvis dit ikke er med, skal du bruge den anden knap. Vent derefter, til uret er synkroniseret.',
        alt: 'Appen går fra telefonen til uret.'
      },
      goal: {
        title: 'Indstil slutmålet',
        text: 'Åbn Split Pacer Pro i Connect IQ-appen på telefonen, og tryk på <b>Indstillinger</b>. Slutmålet kommer først. Distancen angives i meter, også selvom dit ur viser miles, så 10 km er 10000. Tiden angives i timer, minutter og sekunder.',
        alt: 'Indstillingerne på telefonen: slutdistance 10000, 0 timer, 50 minutter og 0 sekunder.'
      },
      splits: {
        title: 'Tilføj dine delmål',
        text: 'Længere nede vælger du, hvor mange delmål du vil have (i appen hedder de ”splits”), og angiver distance og tid for hvert af dem, fra det korteste til det længste. Begge dele regnes fra starten: 3 km på 15:00, 6 km på 30:00.',
        note: 'Nogle ure kan højst have 2 delmål. Vil du hellere angive et tempo end en tid? Det kan du på de fleste ure: Det er dit gennemsnitstempo fra starten, pr. km. Nederst på listen kan du skifte fra tempo til hastighed på skærmen.',
        alt: 'Indstillingerne på telefonen: 2 delmål, 3000 meter på 15 minutter og 6000 meter på 30 minutter.'
      },
      add: {
        title: 'Giv Split Pacer Pro sin egen skærm',
        text: 'Vælg den ønskede aktivitet på uret, for eksempel Løb, og opret en dataskærm kun til Split Pacer Pro med et enkelt felt:',
        note: 'Gør det samme for hver aktivitet, hvor du vil bruge Split Pacer Pro. Navnene varierer lidt fra ur til ur. På en Instinct 2 skal du vælge layoutet med to felter.',
        alt: 'Urets menuer, den ene efter den anden, helt frem til Split Pacer Pro.'
      },
      go: {
        title: 'Kom i gang',
        text: 'Start aktiviteten, rul til skærmen med Split Pacer Pro, og følg det tempo, der står der. Når du når et delmål, rykker resultatet op øverst, og det næste kommer frem af sig selv.',
        note: 'Med de fleste ure kan du bagefter se dine mellemtider i Garmin Connect.',
        alt: 'Uret skifter til Split Pacer Pro. Ved 3 km er det første delmål nået på 14:45, og det ved 6 km kommer frem.'
      }
    },
    parts: {
      title: 'Hvad hvert tal fortæller dig',
      alt: 'Skærmen med Split Pacer Pro ved 4,5 km i eksemplet.',
      seg: ['Den delstrækning, du er på', 'Hvor den begynder, og hvor den slutter.'],
      last: ['Dit seneste delmål', 'Distancen, din tid dér og forskellen i forhold til planen.'],
      gap: ['Foran eller bagud', 'Den forventede forskel i forhold til planen, når denne delstrækning er slut. Grønt med − betyder foran, rødt med + betyder bagud.'],
      need: ['Det nødvendige tempo', 'Herfra og til slutningen af delstrækningen. Det er dette tempo, du skal følge. Står der --, er den tid, du har sat til dette delmål, allerede gået.'],
      now: ['Dit tempo lige nu', 'Grønt, når det er nok, og rødt, når det er for langsomt.'],
      eta: ['Din tid ved delmålet', 'Din samlede tid, når du kommer dertil, hvis du holder dit gennemsnitstempo.'],
      time: ['Tid', 'Din tid indtil nu.'],
      dist: ['Distance', 'Så langt er du nået. Bjælken fyldes op frem til slutningen af delstrækningen.'],
      hr: ['Den farvede bue', 'Din puls og den pulszone, du er i, på runde ure med farveskærm. Du kan slå buen fra i indstillingerne.'],
      finish: ['Målet', 'Til venstre ser du distancen og det tempo, du skal holde for at nå dit slutmål. Til højre ser du, hvor langt foran eller bagud du ventes at komme i mål, og din sluttid. Efter det sidste delmål får målet hovedpladsen på skærmen.'],
      note: 'Nogle ure, for eksempel dem uden farveskærm, viser færre tal. Så skal du bare se på fortegnet: − er foran, + er bagud.'
    }
  }
};
