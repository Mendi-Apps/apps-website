/* The words of /faq/nb/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Ofte stilte spørsmål',
    description: 'Slik bruker du Garmin-appene fra M. Mendelson, trinn for trinn og med bilder.'
  },
  top: { pick: 'Velg et spørsmål, så åpnes svaret rett under det.' },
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
  },
  'split-pacer-pro': {
    title: 'Hvordan bruker jeg Split Pacer Pro?',
    intro: 'Legg inn et sluttmål og opptil 4 delmål underveis, hvert med sin egen tid. Skjermen viser tempoet du må holde fram til neste delmål, og sluttiden du ligger an til. Tapte du tid i en motbakke? Alt regnes ut på nytt med en gang.',
    sports: 'Ikke bare for løping. Split Pacer Pro fungerer i alle aktiviteter som måler distanse, for eksempel sykling, gåturer eller fotturer, med tempo eller fart på skjermen.',
    race: {
      label: 'Eksempel: 10 km på 50:00, med delmål ved 3 km og 6 km',
      alt: 'En klokke med Split Pacer Pro ved 4,5 km, mellom delmålene ved 3 km og 6 km. Forventet tid ved 6 km er 30:30, det står +0:30 i rødt, og tempoet du trenger, er 4:45 per km. Under står målet: 50:50, 50 sekunder bak.',
      says: [
        'Du går raskt ut, med 4:55 per km.',
        'Første delmål, 15 sekunder foran. Det neste kommer fram av seg selv.',
        'I motbakken går det saktere, 5:25. Forspranget forsvinner, og du havner bak.',
        'På toppen av bakken, 1 minutt bak. Nå må du holde 4:45 per km helt inn til mål.',
        'Nedover løper du på 4:40 og tar igjen tid.',
        'Nå er det grønt: Du er i rute igjen.',
        'Ferdig på 49:40, 20 sekunder under måltiden. Resultatet blir stående på skjermen.'
      ]
    },
    steps: {
      title: 'Klar på 5 trinn',
      install: {
        title: 'Installer',
        text: 'Begge knappene åpner Connect IQ-butikken og gir deg samme Split Pacer Pro. Gratis prøveversjon finnes for færre klokker, så hvis din ikke er med, bruker du den andre knappen. Vent deretter til klokken er synkronisert.',
        alt: 'Appen går fra telefonen til klokken.'
      },
      goal: {
        title: 'Angi sluttmålet',
        text: 'Åpne Split Pacer Pro i Connect IQ-appen på telefonen, og trykk på <b>Innstillinger</b>. Sluttmålet kommer først. Distansen angis i meter, selv om klokken din viser miles, så 10 km er 10000. Tiden angis i timer, minutter og sekunder.',
        alt: 'Innstillingene på telefonen: sluttdistanse 10000, 0 timer, 50 minutter og 0 sekunder.'
      },
      splits: {
        title: 'Legg til delmålene',
        text: 'Lenger ned velger du hvor mange delmål du vil ha (i appen heter de «splits»), og legger inn distanse og tid for hvert av dem, fra det korteste til det lengste. Begge deler regnes fra start: 3 km på 15:00, 6 km på 30:00.',
        note: 'Noen klokker kan ha høyst 2 delmål. Vil du heller legge inn et tempo enn en tid? Det går på de fleste klokker: Det er gjennomsnittstempoet ditt fra start, per km. Nederst i listen kan du bytte fra tempo til fart på skjermen.',
        alt: 'Innstillingene på telefonen: 2 delmål, 3000 meter på 15 minutter og 6000 meter på 30 minutter.'
      },
      add: {
        title: 'Gi Split Pacer Pro sin egen skjerm',
        text: 'Velg aktiviteten du vil bruke på klokken, for eksempel Løp, og lag en dataskjerm bare for Split Pacer Pro, med ett enkelt felt:',
        note: 'Gjør det samme for hver aktivitet der du vil bruke Split Pacer Pro. Navnene varierer litt fra klokke til klokke. På en Instinct 2 velger du oppsettet med to felt.',
        alt: 'Menyene på klokken, én etter én, helt fram til Split Pacer Pro.'
      },
      go: {
        title: 'Sett i gang',
        text: 'Start aktiviteten, bla til skjermen med Split Pacer Pro, og følg tempoet som står der. Når du når et delmål, flyttes resultatet øverst, og det neste delmålet kommer fram av seg selv.',
        note: 'Med de fleste klokker kan du etterpå se passeringstidene dine i Garmin Connect.',
        alt: 'Klokken blar til Split Pacer Pro. Ved 3 km er det første delmålet nådd, på 14:45, og det ved 6 km kommer fram.'
      }
    },
    parts: {
      title: 'Hva hvert tall betyr',
      alt: 'Skjermen med Split Pacer Pro ved 4,5 km i eksempelet.',
      seg: ['Etappen du er på', 'Hvor den begynner, og hvor den slutter.'],
      last: ['Ditt forrige delmål', 'Distansen, tiden din der og avviket fra planen.'],
      gap: ['Foran eller bak', 'Hvor langt foran eller bak planen du kommer til å ligge når denne etappen er slutt. Grønt med − betyr foran, rødt med + betyr bak.'],
      need: ['Tempoet du trenger', 'Herfra til slutten av etappen. Det er dette du skal følge. Står det --, er tiden du satte for dette delmålet, allerede gått ut.'],
      now: ['Tempoet ditt akkurat nå', 'Grønt når det er nok, rødt når det er for sakte.'],
      eta: ['Tiden din ved delmålet', 'Den samlede tiden din når du kommer dit, hvis du holder gjennomsnittstempoet.'],
      time: ['Tid', 'Tiden din så langt.'],
      dist: ['Distanse', 'Så langt har du kommet. Linjen fylles opp fram til slutten av etappen.'],
      hr: ['Den fargede buen', 'Pulsen din og pulssonen du er i, på runde klokker med fargeskjerm. Du kan slå av buen i innstillingene.'],
      finish: ['Mål', 'Til venstre ser du distansen og tempoet du må holde for å klare sluttmålet. Til høyre ser du hvor langt foran eller bak du ligger an til å komme i mål, og sluttiden din. Etter det siste delmålet får målet hovedplassen på skjermen.'],
      note: 'Noen klokker, for eksempel de uten fargeskjerm, viser færre tall. Da ser du bare på fortegnet: − er foran, + er bak.'
    }
  }
};
