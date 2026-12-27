/* The words of /faq/nb/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Ofte stilte spørsmål',
    description: 'Slik bruker du Garmin-appene fra M. Mendelson, trinn for trinn og med bilder.'
  },
  controls: { play: 'Spill av', pause: 'Pause', again: 'Start på nytt', distance: 'Tilbakelagt distanse' },
  pacer: {
    title: 'Hvordan bruker jeg Pacer Data Field?',
    intro: 'Legg inn distansen og tiden du vil klare, så viser Pacer tempoet du må holde for å nå målet. Gikk du rolig ut? Tempoet regnes ut på nytt med en gang.',
    sports: 'Ikke bare for løping. Pacer fungerer i alle aktiviteter som måler distanse, for eksempel sykling, gåturer eller fotturer, med tempo eller fart på skjermen.',
    race: {
      label: 'Eksempel: 10 km løping på 50:00',
      alt: 'En klokke med Pacer ved 5 km, etter 26:00. Forventet sluttid er 52:00, det står +2:00 i rødt, og tempoet du trenger, er 4:48 per km.',
      says: [
        'Du starter rolig, med 5:12 per km.',
        'Halvveis på 26:00. Med 4:48 per km herfra klarer du det fortsatt.',
        'Du øker til 4:40 og tar igjen tid.',
        'Nå er det grønt: Du er i rute igjen.',
        'Fortsett slik, så kommer du i mål under måltiden.',
        'Ferdig på 49:20, 40 sekunder under måltiden. Resultatet blir stående på skjermen.'
      ]
    },
    steps: {
      title: 'Klar på 4 trinn',
      install: {
        title: 'Installer',
        text: 'Begge knappene åpner Connect IQ-butikken og gir deg samme Pacer, så velg den du vil. Vent deretter til klokken er synkronisert.',
        trial: '{h} timer gratis. Så bestemmer du selv.',
        buy: 'Med Garmins offisielle betalingsløsning.',
        alt: 'Appen går fra telefonen til klokken.'
      },
      goal: {
        title: 'Angi målet ditt',
        text: 'Åpne Pacer i Connect IQ-appen på telefonen, og trykk på <b>Innstillinger</b>. Distansen angis i meter, så 10 km er 10000. Tiden angis i timer, minutter og sekunder. Der kan du også bytte fra tempo til fart.',
        alt: 'Innstillingene på telefonen: måldistanse 10000, 0 timer, 50 minutter og 0 sekunder.'
      },
      add: {
        title: 'Gi Pacer sin egen skjerm',
        text: 'Velg aktiviteten du vil bruke på klokken, for eksempel Løp, og lag en dataskjerm bare for Pacer, med ett enkelt felt:',
        path: { hold: 'Hold inne MENU', run: 'Løp', settings: 'Løpeinnstillinger', one: '1 felt', iq: 'Connect IQ-felt' },
        note: 'Gjør det samme for hver aktivitet der du vil bruke Pacer. Navnene varierer litt fra klokke til klokke. På en Instinct 2 velger du oppsettet med to felt.',
        alt: 'Menyene på klokken, én etter én, helt fram til Pacer Data Field.'
      },
      go: {
        title: 'Sett i gang',
        text: 'Start aktiviteten, og bla til skjermen med Pacer. Deretter er det bare å følge tempoet den ber om.',
        alt: 'Klokken blar fra en annen dataskjerm til den med Pacer.'
      }
    },
    parts: {
      title: 'Hva hvert tall betyr',
      alt: 'Skjermen med Pacer ved 5 km i eksempelet.',
      dist: ['Distanse', 'Så langt har du kommet.'],
      own: ['Tempoet ditt', 'Veksler mellom gjennomsnittstempoet ({avg}) og tempoet akkurat nå ({now}).'],
      left: ['Det som gjenstår', 'Distansen som er igjen, og sluttiden din hvis du holder gjennomsnittstempoet.'],
      need: ['Tempoet du trenger', 'Herfra til mål. Det er dette du skal følge.'],
      gap: ['Foran eller bak', 'Hvor langt fra måltiden du kommer til å ligge når du er ferdig. Grønt med − betyr foran, rødt med + betyr bak.'],
      time: ['Tid', 'Tiden din så langt.'],
      hr: ['Den fargede buen', 'Pulsen din og pulssonen du er i, på runde klokker med fargeskjerm. Du kan slå av buen i innstillingene.']
    }
  }
};
