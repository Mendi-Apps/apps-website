/* The words of /faq/nb/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Ofte stilte spørsmål',
    description: 'Slik bruker du Garmin-appene fra M. Mendelson, trinn for trinn og med bilder.'
  },
  top: { pick: 'Velg et spørsmål, så åpnes svaret rett under det.' },
  controls: { play: 'Spill av', pause: 'Pause', again: 'Start på nytt', distance: 'Tilbakelagt distanse' },
  groups: { apps: 'Alle apper', 'watch-faces': 'Urskiver', 'data-fields': 'Datafelt' },
  general: {
    'not-showing': {
      title: 'Jeg har installert en app, men den vises ikke på klokken. Hva gjør jeg?',
      has: 'Urskiver, datafelt og «IQ!» på skjermen',
      intro: 'Den havner ikke på skjermen bare fordi den er installert. Først må appen over på klokken, og så velger du hvor du vil bruke den.',
      cards: {
        sync: {
          title: 'Har den kommet over på klokken?',
          text: 'En app venter på neste synkronisering. Ha klokken i nærheten av telefonen, åpne Connect IQ-appen, trykk på klokken din og deretter på listen med urskiver eller datafelt. Appen din skal stå på den listen.',
          note: 'Har du mer enn én klokke? Sjekk at den riktige er valgt der.',
          alt: 'Appen installeres på telefonen. Så synkroniserer klokken og har den.'
        },
        face: {
          title: 'En urskive: velg den',
          text: 'Den vises først når du velger den som urskive. Med Route Silhouette, for eksempel:',
          note: 'Noen klokker har bare plass til noen få urskiver, så kanskje må du fjerne en først.',
          alt: 'På klokken: hold inne MENU, åpne Urskive, gå til Route Silhouette, og velg Bruk.'
        },
        field: {
          title: 'Et datafelt: gi det en skjerm',
          text: 'Det er ikke en app du åpner. Det ligger inne i en aktivitet, på en skjerm du selv legger til. Med Pacer, for eksempel:',
          note: 'Garmin lar deg bruke opptil 2 Connect IQ-datafelt om gangen.',
          alt: 'På klokken: hold inne MENU, åpne innstillingene for en aktivitet, legg til en dataskjerm med 1 felt, og velg Pacer.'
        },
        iq: {
          title: 'Det står «IQ!»',
          text: 'Dette viser Garmin når klokken venter på en oppdatering, eller når noe gikk galt med appen. Oppdater klokken. Står det der fortsatt, fjerner du appen i Connect IQ-appen, synkroniserer, installerer den på nytt og synkroniserer én gang til.',
          note: 'Kom det tilbake? Si fra til meg: Velg muligheten for å rapportere et problem på appens side i Connect IQ-butikken, og skriv hvilken klokke du har.',
          alt: 'Klokken viser IQ!. Etter en oppdatering er urskiven der.'
        }
      },
      list: {
        empty: ['Den er der, men uten rute eller kamp', 'Klokken må fortsatt kobles til Strava eller til lagene dine. Se [hva du gjør i Route Silhouette](#route-silhouette-trouble) og [i Football Matches](#football-matches-code).'],
        asks: ['Den er der, men ber om en kode fra kzl.io', 'Den gratis prøveperioden er over. Se [hvordan du løser et problem med et kjøp eller en gratis prøveperiode](#purchase-and-trial).']
      }
    },
    'look-and-options': {
      title: 'Hvordan endrer jeg utseendet og innstillingene i en app?',
      has: 'På telefonen eller rett på klokken',
      intro: 'På telefonen går det alltid. Med urskiver kan du på de fleste klokker også gjøre det rett på klokken.',
      start: 'START',
      customize: 'Tilpass',
      cards: {
        phone: {
          title: 'På telefonen',
          text: 'I Connect IQ-appen: trykk på klokken din og deretter på listen med urskiver eller datafelt. Velg appen, trykk på <b>Innstillinger</b>, endre det du vil, og lagre.',
          alt: 'På telefonen skifter fargen på ruten fra rød til hvit. Så skifter den på klokken.'
        },
        watch: {
          title: 'Rett på klokken',
          text: 'Det er bare urskiver som har dette, på de fleste klokker:',
          note: 'Finner du ikke Tilpass der, bruker du telefonen.',
          alt: 'På klokken: hold inne MENU, åpne Urskive, trykk på START, velg Tilpass, og endre fargen på ruten til hvit.'
        }
      },
      list: {
        same: ['Jeg endret noe, og ingenting skjedde', 'Lagre endringen før du går ut av innstillingene, og ha telefonen i nærheten av klokken. Et datafelt endres neste gang du åpner aktiviteten.'],
        each: ['Hva gjør hver innstilling?', 'Det står til slutt i svaret om hver app, én etter én:']
      }
    },
    'trial-or-not': {
      title: 'Hvilken butikknapp skal jeg velge, «{try}» eller «{gpay}»?',
      has: 'Med gratis prøveperiode (Kiezel Pay) eller uten (Garmin Pay)',
      intro: 'Du får samme app med begge, og du betaler bare én gang, uten abonnement. Forskjellen er hvem som tar seg av betalingen: Kiezel Pay eller Garmin.',
      list: {
        trial: ['Gratis prøveperiode', '{h} timer. Så bestemmer du selv.', 'Det finnes ikke her. Du betaler, og appen er din.'],
        where: ['Hvor du betaler', 'På [kzl.io/code](https://kzl.io/code), på telefonen eller datamaskinen. Klokken viser koden du skal skrive der.', 'I selve Connect IQ-butikken, med Garmin-kontoen din.'],
        ways: ['Betalingsmåter', 'Kort og PayPal, og andre muligheter som avhenger av landet du er i. Her er det flere å velge mellom.', 'Visa, Mastercard, American Express og Discover, i landene der Garmin selger apper.'],
        memory: ['Klokker med lite minne', 'Appen har også med det som tar seg av lisensen din, og det tar opp minne. På slike klokker kan den derfor være litt enklere eller ikke være tilgjengelig på denne måten.', 'Butikken tar seg av lisensen, så appen har hele minnet for seg selv. Derfor finnes den til noen flere klokker.'],
        again: ['Installere den på nytt', 'Du betaler ikke to ganger. Lås den opp på [kzl.io/unlock](https://kzl.io/unlock) med e-postadressen du brukte da du betalte.', 'Du betaler ikke to ganger. Den fungerer på alle kompatible klokker på Garmin-kontoen din.'],
        back: ['Pengene tilbake', 'Innen 30 dager, fra [kundestøtten til Kiezel Pay](https://kiezelpay.com/contact).', 'Innen 48 timer, i Connect IQ-appen.']
      },
      notes: [
        'Garmin Pay er også navnet på lommeboken du bruker for å betale kontaktløst i butikker. Du trenger den ikke på klokken for å kjøpe en app.',
        'Fortsatt i tvil? Ta den som passer deg best: Appen er den samme. Er ikke klokken din med på den ene siden, prøver du den andre. Og har du allerede kjøpt den, ser du [hvordan du løser et problem med et kjøp eller en gratis prøveperiode](#purchase-and-trial).'
      ]
    },
    'purchase-and-trial': {
      title: 'Hvordan løser jeg et problem med et kjøp eller en gratis prøveperiode?',
      has: 'Koder, betalinger, kvitteringer og refusjon',
      intro: 'Finn det som gjelder deg. Noen svar avhenger av hvilken knapp du brukte til butikken: «{try}» er med Kiezel Pay, og «{gpay}» er med Garmin.',
      list: {
        over: ['Klokken viser en kode fra kzl.io', 'De {h} gratis timene dine er over. Vil du beholde appen, åpner du [kzl.io/code](https://kzl.io/code), skriver koden på klokken og betaler der. Ha klokken koblet til telefonen, så låser appen seg opp av seg selv innen 5 minutter. Vil du ikke ha den? Da er det bare å fjerne den. Du blir aldri belastet automatisk.'],
        expired: ['Koden virker ikke', 'Hver kode varer i en time. Start klokken på nytt for å få en ny, og sjekk at du skrev den som står på skjermen nå.'],
        other: ['Jeg vil heller betale på den andre måten', 'Installer appen på nytt med den andre butikknappen, og fjern den første. Her kan du [sammenligne de to](#trial-or-not).'],
        paid: ['Jeg har allerede betalt, men den ber fortsatt om en kode', 'Åpne [kzl.io/unlock](https://kzl.io/unlock), og skriv koden på klokken og e-postadressen du brukte da du betalte. Det må være den samme adressen. Var det en pakke med apper (bundle)? Se [hvordan du låser opp appene i den](#bundle).'],
        none: ['Jeg betalte i butikken og fikk ingen kode', 'Du trenger ingen. Med «{gpay}» er appen låst opp fra starten. Hvis det er Route Silhouette eller Football Matches som viser en kode, handler det ikke om betaling: Den er til for å [koble til Strava](#route-silhouette-strava) eller [velge lagene dine](#football-matches-teams).'],
        receipt: ['Jeg trenger et gammelt kjøp eller kvitteringen', 'Med Kiezel Pay finner du det på [kiezelpay.com/purchase-history](https://kiezelpay.com/purchase-history). Med Garmin åpner du Connect IQ-appen og trykker på profilbildet ditt og deretter på kjøpshistorikken.'],
        back: ['Jeg vil ha pengene tilbake', 'Med Kiezel Pay skriver du til [kundestøtten deres](https://kiezelpay.com/contact) innen 30 dager. Med Garmin har du 48 timer: Finn appen i kjøpshistorikken i Connect IQ-appen, rapporter et problem, og be om å få pengene tilbake.'],
        free: ['Hvilke apper er gratis?', '{free}. I dem er det ingenting å låse opp.']
      }
    },
    bundle: {
      title: 'Jeg har kjøpt en pakke med apper (bundle), men klokken ber meg fortsatt om å kjøpe. Hva gjør jeg?',
      has: 'Slik låser du opp hver app med kjøpet ditt hos Kiezel Pay',
      intro: 'Du trenger ikke å betale noe mer. Hver app i pakken har sin egen gratis prøveperiode på {h} timer, og når den er over, viser klokken en kode. Det er da du låser opp appen, bare én gang, med kjøpet du allerede har gjort.',
      cards: {
        code: {
          title: 'Åpne adressen som står på klokken',
          text: 'Den er [kzl.io/code](https://kzl.io/code). Åpne den på telefonen eller datamaskinen.',
          alt: 'Den gratis prøveperioden til en app går ut, og klokken viser adressen kzl.io/code og en kode.'
        },
        choose: {
          title: 'Velg «Already Purchased»',
          text: 'Ikke skriv koden på denne første siden, for den fører til et nytt kjøp. Trykk på <b>Already Purchased</b> (allerede kjøpt).',
          alt: 'På telefonen ber siden om en kode, og en finger trykker på Already Purchased.'
        },
        unlock: {
          title: 'Skriv e-postadressen din og koden',
          text: 'Bruk e-postadressen du kjøpte pakken med, og koden som står på klokken akkurat nå. Trykk så på <b>Unlock</b> (lås opp).',
          alt: 'På telefonen er e-postadressen og koden fylt ut, og en finger trykker på Unlock.'
        },
        open: {
          title: 'Vent til appen er låst opp',
          text: 'Det tar opptil 5 minutter. Ha klokken koblet til telefonen og telefonen koblet til internett.',
          note: 'Er koden der fortsatt? Hvis det er et datafelt, går du ut av aktiviteten og åpner den på nytt.',
          alt: 'Koden forsvinner fra skjermen på klokken, og appen er tilbake.'
        }
      },
      list: {
        each: ['Må jeg gjøre dette med alle appene?', 'Ja, én gang med hver av dem, når den ber om det. E-postadressen er alltid den samme, og koden er den som den appen viser. Hvis pakken din også omfatter appene jeg gir ut senere, er det likt med dem.'],
        none: ['En av appene viser ingen kode', 'Da trenger du ikke å gjøre noe. Enten er den fortsatt i den gratis prøveperioden, eller så er den allerede låst opp.'],
        expired: ['Siden godtar ikke koden', 'Hver kode varer i en time. Start klokken på nytt for å få en ny.'],
        email: ['Siden sier at jeg ikke har kjøpt den', 'Sjekk at det er e-postadressen som fikk kvitteringen for pakken, og at appen er med i den. Hvis alt stemmer, skriver du til [kundestøtten til Kiezel Pay](https://kiezelpay.com/contact).'],
        store: ['Butikken vil at jeg skal betale før jeg installerer', 'Det er versjonen «{gpay}», som betales til Garmin. Pakken din er fra Kiezel Pay: Installer appen med knappen «{try}».']
      }
    },
    internet: {
      title: 'Hvorfor ber en app om tillatelse til å bruke internett?',
      has: 'Hva det brukes til, og hvilke som ikke trenger det',
      intro: 'Fordi den trenger noe som ikke finnes på klokken. Forbindelsen går gjennom telefonen, og det er bare tre grunner.',
      list: {
        license: ['For å ta seg av lisensen din', 'Alle apper som er installert med «{try}», trenger det for å holde styr på prøveperioden og låse seg opp når du betaler.'],
        data: ['For å hente noe til deg fra nettet', 'Ruten din fra Strava, stillingen i en kamp eller neste høy- eller lavvann på en urskive. Tracker bruker internett til å vise aktiviteten din til dem som følger deg.'],
        usage: ['For å sende litt data om bruken', 'For eksempel hvilken klokke appen er på. Se [hva som samles inn](#usage-data).'],
        offline: ['Noen ber ikke om det i det hele tatt', 'Med «{gpay}» er det {offline}.']
      }
    },
    'usage-data': {
      title: 'Samler appene inn data om hvordan jeg bruker dem?',
      has: 'Hva som samles inn, og hva som aldri gjør det',
      intro: 'Ja, litt: for eksempel hvilken klokkemodell du har, språket på klokken og fødselsåret og kjønnet i Garmin-profilen din. Aldri navnet ditt, e-postadressen din eller Garmin-kontoen din. Det blir aldri solgt eller brukt til annonser. Personvernerklæringen forklarer alt, også hvordan du ber om å få det slettet.',
      read: 'Les personvernerklæringen'
    }
  },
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
        'Fortsett slik, så slår du tidsmålet ditt.',
        'Ferdig på 49:20, 40 sekunder raskere enn målet. Resultatet blir stående på skjermen.'
      ]
    },
    steps: {
      title: 'Klar på 4 trinn',
      install: {
        title: 'Installer',
        text: 'Begge knappene åpner Connect IQ-butikken og gir deg samme Pacer. Gratis prøveversjon finnes for færre klokker, så hvis din ikke er med, bruker du den andre knappen. Vent deretter til klokken er synkronisert.',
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
      gap: ['Foran eller bak', 'Hvor langt fra tidsmålet du kommer til å ligge når du er ferdig. Grønt med − betyr foran, rødt med + betyr bak.'],
      time: ['Tid', 'Tiden din så langt.'],
      hr: ['Den fargede buen', 'Pulsen din og pulssonen du er i, på de fleste runde klokker med fargeskjerm. Du kan slå av buen i innstillingene.']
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
        'Ferdig på 49:40, 20 sekunder raskere enn målet. Resultatet blir stående på skjermen.'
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
  },
  'live-time-predictor': {
    title: 'Hvordan bruker jeg Live Time Predictor?',
    intro: 'Den viser sluttiden din på opptil 5 distanser samtidig, mens du fortsatt er underveis. Kan det bli rekord i dag? Du ser den komme.',
    sports: 'Ikke bare for løping. Live Time Predictor fungerer i alle aktiviteter som måler distanse, for eksempel sykling, gåturer eller fotturer.',
    race: {
      label: 'Eksempel: 10 km løping, når bestetiden din er 52:00',
      alt: 'En klokke med Live Time Predictor ved 6 km, på 31:30. 5 km er grønn, løpt på 26:30. Den anslår 52:30 for 10 km, 1:18:45 for 15 km, 1:50:45 for 21,1 km og 3:41:31 for 42,2 km.',
      says: [
        'Du starter rolig. Fortsetter du slik, tar 10 km omtrent 55 minutter.',
        'Du øker til 5:00 per km, og alle anslagene begynner å synke.',
        '5 km på 26:30. Den blir grønn, og tiden din blir stående.',
        '10 km fortsetter å synke. Nå er den under 53 minutter.',
        '10 km på 52:00: det samme som bestetiden din.',
        'Fortsett slik, så blir det rekord.',
        '10 km på 51:30, den beste tiden din så langt. De lengre distansene viser hva dette tempoet ville gitt deg.'
      ]
    },
    steps: {
      title: 'Klar på 4 trinn',
      install: {
        title: 'Installer',
        text: 'Knappen åpner Connect IQ-butikken. Live Time Predictor er gratis. Vent deretter til klokken er synkronisert.',
        alt: 'Appen går fra telefonen til klokken.'
      },
      distances: {
        title: 'Velg distansene dine',
        text: 'Fra starten er det 5, 10, 15, 21,1 og 42,2 km. Er det disse du vil ha, hopper du over dette trinnet. For å endre dem åpner du Live Time Predictor i Connect IQ-appen på telefonen og trykker på <b>Innstillinger</b>. Velg hvor mange du vil ha på skjermen, høyst 5, og skriv hver av dem i meter.',
        note: 'Du kan også ha opptil 3 varsler: med så mange minutter eller meter mellom hver gang som du velger, vibrerer klokken og viser meldingen du har skrevet, for eksempel en påminnelse om å drikke.',
        alt: 'Innstillingene på telefonen: 5 distanser på skjermen, på 5000, 10000, 15000, 21097 og 42195 meter.'
      },
      add: {
        title: 'Gi Live Time Predictor sin egen skjerm',
        text: 'Velg aktiviteten du vil bruke på klokken, for eksempel Løp, og lag en dataskjerm bare for Live Time Predictor, med ett enkelt felt:',
        note: 'Gjør det samme for hver aktivitet der du vil bruke Live Time Predictor. Navnene varierer litt fra klokke til klokke. På en Instinct 2 velger du oppsettet med to felt.',
        alt: 'Menyene på klokken, én etter én, helt fram til Live Time Predictor.'
      },
      go: {
        title: 'Sett i gang',
        text: 'Start aktiviteten, og bla til skjermen med Live Time Predictor. Anslagene følger deg hele veien.',
        alt: 'Klokken blar fra en annen dataskjerm til den med Live Time Predictor.'
      }
    },
    parts: {
      title: 'Hva hvert tall betyr',
      alt: 'Skjermen med Live Time Predictor ved 6 km i eksempelet.',
      dist: ['Distanse', 'Så langt har du kommet.'],
      own: ['Gjennomsnittstempoet ditt', 'Grønt når du holder høyere fart enn det akkurat nå, rødt når det går saktere.'],
      reached: ['En distanse du har nådd', 'Den blir grønn, og tiden din der blir stående på skjermen.'],
      next: ['De neste distansene', 'Tiden din på hver av dem hvis du holder gjennomsnittstempoet.'],
      time: ['Tid', 'Tiden din så langt.']
    }
  },
  tracker: {
    title: 'Hvordan bruker jeg Tracker Data Field?',
    intro: 'Familie og venner kan følge aktiviteten din uansett hvor de er, på hvilken som helst telefon eller datamaskin. De trenger verken app eller konto, bare en side og Track ID-en din.',
    sports: 'Ikke bare for løping. Tracker fungerer i alle aktiviteter som måler distanse, for eksempel sykling, gåturer eller fotturer.',
    race: {
      label: 'Eksempel: hva heiagjengen din ser mens du løper 10 km',
      alt: 'En telefon med siden heiagjengen din åpner, ved 4,81 km i eksempelet: 25:00, gjennomsnittstempo på 5:11 per km, status «Tar opp» og neste oppdatering om 5:00.',
      says: [
        'Du starter. Hvert 5. minutt sender klokken tallene dine.',
        'Den første oppdateringen: 0,95 km på 5:00.',
        'Du fortsetter, og siden teller ned til neste oppdatering.',
        'Etter 25 minutter ser heiagjengen 4,81 km med 5:11 per km.',
        'De trenger ikke å gjøre noe. Tallene endrer seg av seg selv.',
        'Ferdig: 10 km på 50:30. Det vet heiagjengen din også.'
      ]
    },
    steps: {
      title: 'Klar på 5 trinn',
      install: {
        title: 'Installer',
        text: 'Begge knappene åpner Connect IQ-butikken og gir deg samme Tracker. Noen få klokker finnes bare bak den ene, så hvis din ikke er med, bruker du den andre knappen. Vent deretter til klokken er synkronisert.',
        alt: 'Appen går fra telefonen til klokken.'
      },
      add: {
        title: 'Gi Tracker sin egen skjerm',
        text: 'Velg aktiviteten du vil bruke på klokken, for eksempel Løp, og lag en dataskjerm bare for Tracker, med ett enkelt felt:',
        note: 'Gjør det samme for hver aktivitet der du vil bruke Tracker. Navnene varierer litt fra klokke til klokke. På en Instinct 2 velger du oppsettet med to felt.',
        alt: 'Menyene på klokken, én etter én, helt fram til Tracker Data Field.'
      },
      share: {
        title: 'Del Track ID-en din',
        text: 'Åpne aktiviteten, og bla til skjermen med Tracker. Koden som står der, er Track ID-en din. Send den til heiagjengen sammen med adressen <b>apps.mmendelson.com/tracker</b>. Den er den samme i alle aktiviteter, så dette gjør du bare én gang.',
        note: 'Vil du ha en ny? Åpne Tracker i Connect IQ-appen på telefonen, trykk på Innstillinger, og slå på muligheten for å lage en ny Track ID. Den neste aktiviteten din får den, og innstillingen slår seg av igjen av seg selv, så du beholder den nye.',
        alt: 'Klokken viser Track Id: 7K2QX. Koden sendes til en venn i en melding, sammen med adressen til siden.'
      },
      follow: {
        title: 'Heiagjengen skriver den inn',
        text: 'De åpner siden, skriver Track ID-en din og trykker på <b>{track}</b>. Det er alt. Fra da av oppdateres siden av seg selv hvert 5. minutt.',
        note: 'Når du starter en aktivitet, kan det ta opptil 10 minutter før de første tallene dukker opp.',
        alt: 'På siden skriver en venn 7K2QX og trykker på «Følg». Tallene fra aktiviteten kommer inn og endrer seg hvert 5. minutt.'
      },
      go: {
        title: 'Sett i gang',
        text: 'Start aktiviteten, og ta med deg telefonen, koblet til både klokken og internett. Det er telefonen som sender tallene dine.',
        note: 'Når du er ferdig, venter du omtrent 5 minutter fra du stopper til du lagrer, så heiagjengen får de endelige tallene. De kan se dem i opptil 24 timer.',
        alt: 'Klokken blar fra en annen dataskjerm til den med Track ID-en.'
      }
    },
    parts: {
      title: 'Hva heiagjengen din ser',
      alt: 'Tallene på siden ved 4,81 km i eksempelet.',
      next: ['Neste oppdatering', 'Hvor lenge det er til siden henter nye tall av seg selv.'],
      clock: ['Tid på klokken', 'Når klokken sendte disse tallene. Er du i en annen tidssone, er dette tiden hos deg, ikke hos dem.'],
      elapsed: ['Forløpt tid', 'Hvor lenge du har holdt på, uten pausene.'],
      pace: ['Tempo og fart', 'Gjennomsnittet ditt siden start.'],
      dist: ['Distanse', 'Så langt har du kommet.'],
      heart: ['Puls', 'Gjennomsnittet ditt siden start.'],
      laps: ['Runder', 'Runden du er på. Hvis klokken markerer en for hver km, er det også kilometeren du er på.'],
      status: ['Status', 'Om du er i gang, har pause eller er ferdig.'],
      note: 'Under disse står det også hvilken klokke du har, og hvilken sport du driver med.'
    }
  },
  'live-predictor-premium': {
    title: 'Hvordan bruker jeg Live Predictor Premium?',
    intro: 'Velg opptil 5 mål, som hvert er en distanse eller en tid. Skjermen viser tiden din på hver distanse og hvor langt du kommer på hver tid, ut fra hvordan det går så langt.',
    sports: 'Ikke bare for løping. Live Predictor Premium fungerer i alle aktiviteter som måler distanse, for eksempel sykling, gåturer eller fotturer, med tempo eller fart på skjermen.',
    race: {
      label: 'Eksempel: 5 km, 30 minutter og 10 km i samme løpetur',
      alt: 'En klokke med Live Predictor Premium ved 5,4 km, på 28:06. 5 km er grønn, løpt på 26:10. Den anslår 5,77 km på 30 minutter og 52:02 for 10 km.',
      says: [
        'Du starter rolig. Fortsetter du slik, tar 10 km omtrent 53 minutter.',
        'Du øker til 4:50 per km, og alle tre blir bedre.',
        'Det første målet ditt: 5 km på 26:10. Det blir grønt og blir stående.',
        'Det neste er en tid. Hvor langt kommer du på 30 minutter?',
        '5,79 km. Det målet er også i boks.',
        'Bare 10 km gjenstår, og tiden fortsetter å synke.',
        '10 km på 50:20. Alle tre resultatene blir stående på skjermen.'
      ]
    },
    steps: {
      title: 'Klar på 4 trinn',
      install: {
        title: 'Installer',
        text: 'Begge knappene åpner Connect IQ-butikken og gir deg samme Live Predictor Premium. Noen få klokker finnes bare bak den ene, så hvis din ikke er med, bruker du den andre knappen. Vent deretter til klokken er synkronisert.',
        alt: 'Appen går fra telefonen til klokken.'
      },
      targets: {
        title: 'Velg målene dine',
        text: 'Åpne Live Predictor Premium i Connect IQ-appen på telefonen, og trykk på <b>Innstillinger</b>. Velg hvor mange mål du vil ha, og skriv så hver distanse i meter. Vil du heller ha en tid? Slå på bryteren over den distansen, og skriv timer, minutter og sekunder.',
        note: 'Noen klokker kan ha opptil 3 mål. De fleste har også opptil 3 varsler: med så mange minutter eller meter mellom hver gang som du velger, vibrerer klokken og viser meldingen du har skrevet, for eksempel en påminnelse om å drikke. Der kan du også bytte fra tempo til fart.',
        alt: 'Innstillingene på telefonen: 3 mål, nemlig 5000 meter, 30 minutter og 10000 meter.'
      },
      add: {
        title: 'Gi Live Predictor Premium sin egen skjerm',
        text: 'Velg aktiviteten du vil bruke på klokken, for eksempel Løp, og lag en dataskjerm bare for Live Predictor Premium, med ett enkelt felt:',
        note: 'Gjør det samme for hver aktivitet der du vil bruke Live Predictor Premium. Navnene varierer litt fra klokke til klokke. På en Instinct 2 velger du oppsettet med to felt.',
        alt: 'Menyene på klokken, én etter én, helt fram til Live Predictor Premium.'
      },
      go: {
        title: 'Sett i gang',
        text: 'Start aktiviteten, og bla til skjermen med Live Predictor Premium. Anslagene følger deg hele veien.',
        alt: 'Klokken blar fra en annen dataskjerm til den med Live Predictor Premium.'
      }
    },
    parts: {
      title: 'Hva hvert tall betyr',
      alt: 'Skjermen med Live Predictor Premium ved 5,4 km i eksempelet.',
      dist: ['Distanse', 'Så langt har du kommet.'],
      own: ['Tempoet ditt', 'Gjennomsnittet ditt ({avg}). Grønt når du holder høyere fart enn det akkurat nå, rødt når det går saktere. I innstillingene kan du i stedet få tempoet akkurat nå ({now}) eller begge på skift.'],
      reached: ['Et mål du har nådd', 'Det blir grønt, og resultatet ditt blir stående på skjermen.'],
      byTime: ['En tid som gjenstår', 'Hvor langt du kommer på den tiden hvis du holder gjennomsnittstempoet.'],
      byDistance: ['En distanse som gjenstår', 'Tiden din der hvis du holder gjennomsnittstempoet.'],
      time: ['Tid', 'Tiden din så langt.']
    }
  },
  'live-pace-speed-calculator': {
    title: 'Hvordan bruker jeg Live Pace Speed Calculator?',
    intro: 'Legg inn opptil 5 mål, hvert med en distanse og en tid. Skjermen viser hvilket tempo hvert mål krever fra der du er, og fargen forteller deg om du er rask nok.',
    sports: 'Ikke bare for løping. Live Pace Speed Calculator fungerer i alle aktiviteter som måler distanse, for eksempel sykling, gåturer eller fotturer, med tempo eller fart på skjermen.',
    race: {
      label: 'Eksempel: 5 km på 26:00 og 10 km på 52:00 eller kanskje til og med 50:00',
      alt: 'En klokke med Live Pace Speed Calculator ved 7 km, på 35:52. 5 km er grønn, løpt på 25:40. For 10 km på 52:00 kreves 5:22 per km, i hvitt. For 10 km på 50:00 kreves 4:42 per km, i rødt.',
      says: [
        'Du starter med 5:20 per km. Alle tre målene krever mer, så de er røde.',
        'Du øker til 4:50. Nå er det nok til alle, og de blir hvite.',
        '5 km på 25:40. Det første målet blir grønt og viser tiden din.',
        'Med 5:06 per km klarer du 52:00. Til 50:00 er det ikke nok.',
        'De 50 minuttene er gått ved 9,77 km. Det målet forblir rødt.',
        'Det andre er fortsatt innen rekkevidde.',
        '10 km på 51:10. To av tre mål.'
      ]
    },
    steps: {
      title: 'Klar på 4 trinn',
      install: {
        title: 'Installer',
        text: 'Begge knappene åpner Connect IQ-butikken og gir deg samme Live Pace Speed Calculator. Noen få klokker finnes bare bak den ene, så hvis din ikke er med, bruker du den andre knappen. Vent deretter til klokken er synkronisert.',
        alt: 'Appen går fra telefonen til klokken.'
      },
      goals: {
        title: 'Angi målene dine',
        text: 'Åpne Live Pace Speed Calculator i Connect IQ-appen på telefonen, og trykk på <b>Innstillinger</b>. Velg hvor mange mål du vil ha, høyst 5, og gi hvert av dem en distanse i meter og en tid i timer, minutter og sekunder.',
        note: 'To mål kan ha samme distanse: en tid du er sikker på, og en du drømmer om. Der kan du også bytte fra tempo til fart.',
        alt: 'Innstillingene på telefonen: 3 mål, nemlig 5000 meter på 26 minutter, 10000 meter på 52 minutter og 10000 meter på 50 minutter.'
      },
      add: {
        title: 'Gi Live Pace Speed Calculator sin egen skjerm',
        text: 'Velg aktiviteten du vil bruke på klokken, for eksempel Løp, og lag en dataskjerm bare for Live Pace Speed Calculator, med ett enkelt felt:',
        note: 'Gjør det samme for hver aktivitet der du vil bruke Live Pace Speed Calculator. Navnene varierer litt fra klokke til klokke. På en Instinct 2 velger du oppsettet med to felt.',
        alt: 'Menyene på klokken, én etter én, helt fram til Live Pace Speed Calculator.'
      },
      go: {
        title: 'Sett i gang',
        text: 'Start aktiviteten, bla til skjermen med Live Pace Speed Calculator, og følg tempoet til målet du er ute etter.',
        alt: 'Klokken blar fra en annen dataskjerm til den med Live Pace Speed Calculator.'
      }
    },
    parts: {
      title: 'Hva hvert tall betyr',
      alt: 'Skjermen med Live Pace Speed Calculator ved 7 km i eksempelet.',
      dist: ['Distanse', 'Så langt har du kommet.'],
      own: ['Tempoet ditt', 'Veksler mellom gjennomsnittet ditt ({avg}) og tempoet akkurat nå ({now}). Rødt når det går saktere enn gjennomsnittet ditt.'],
      reached: ['Et mål du har nådd', 'Det blir grønt og viser tiden din.'],
      enough: ['Et hvitt mål', 'Tempoet det krever herfra. Hvitt betyr at du er rask nok akkurat nå. Linjen over veksler mellom distansen og tiden for målet.'],
      faster: ['Et rødt mål', 'Du må øke farten. Går tiden ut før du er framme, forblir det rødt og viser hvor langt du kom.'],
      time: ['Tid', 'Tiden din så langt.']
    }
  },
  'football-matches': {
    title: 'Hvordan bruker jeg urskiven Football Matches?',
    intro: 'Velg lagene dine én gang, så viser klokken den neste kampen deres, stillingen direkte og hvem som scoret.',
    also: 'Følg klubber og landslag, opptil 200 til sammen.',
    race: {
      label: 'Eksempel: en kampdag',
      alt: 'En klokke med urskiven Football Matches kl. 17:40: Harbor 2–1 Oakvale, direkte, 86. minutt, siste mål av Costa.',
      slider: 'Tid',
      says: [
        'Før kampen ser du hvem som spiller neste gang, og når.',
        'En halv time før starter nedtellingen.',
        'Avspark. Du får minuttet, stillingen og hvem som scoret.',
        'Pause.',
        'Andre omgang. Stillingen oppdateres omtrent hvert 5. minutt.',
        'Kampen er over, og sluttresultatet blir stående i omtrent en halv time.',
        'Så kommer den neste kampen din, med forrige resultat over.'
      ]
    },
    steps: {
      title: 'Klar på 4 trinn',
      install: {
        title: 'Installer',
        text: 'Begge knappene åpner Connect IQ-butikken og gir deg samme urskive. Gratis prøveversjon finnes for færre klokker, så hvis din ikke er med, bruker du den andre knappen. Vent deretter til klokken er synkronisert.',
        then: 'Vises den ikke på klokken ennå, velger du den der:',
        alt: 'Urskiven installeres på telefonen. Så synkroniserer klokken og har den.'
      },
      code: {
        title: 'Få koden din',
        text: 'Den første gangen viser klokken en kode på 5 tegn. Ha telefonen i nærheten, koblet til både klokken og internett. Det kan ta noen minutter.',
        alt: 'Klokken venter på koden sin og viser den så: ZA8MG.'
      },
      teams: {
        title: 'Velg lagene dine',
        text: 'Åpne {page} på telefonen eller datamaskinen, skriv koden, og merk av lagene du følger. Hvis to av dem spiller samtidig, viser klokken det som står høyest på listen din, så sett dem i den rekkefølgen du vil.',
        note: 'Vil du bytte lag senere? Åpne den samme siden, og skriv den samme koden. Har du den ikke lenger, står den i innstillingene til appen.',
        alt: 'På siden skrives koden, to lag merkes av og settes i rekkefølge, og så er det klart.'
      },
      go: {
        title: 'Det var alt',
        text: 'Innen noen få minutter viser klokken den neste kampen. På kampdager endrer den seg av seg selv, så det er ingenting du må åpne eller starte.',
        note: 'Nyhetene kommer gjennom telefonen, så ha den i nærheten og på nett.',
        alt: 'Koden på klokken blir byttet ut med den neste kampen: Harbor mot Oakvale, i dag kl. 16:00.'
      }
    },
    parts: {
      title: 'Hva du ser på skjermen',
      alt: 'En klokke med urskiven Football Matches under en kamp, med alt den viser.',
      date: ['Dato og klokkeslett', 'Du kan legge til sekundene i innstillingene.'],
      data: ['To av dine egne tall', 'Puls og batteri, til du velger noe annet i innstillingene.'],
      tag: ['Hva som skjer nå', '{live} mens de spiller. Den siste halvtimen før kampen står det {soon}.'],
      minute: ['Minuttet', 'Hvor langt kampen har kommet, eller hvor lenge det er til avspark. Feltet er tomt når det ikke finnes noe offisielt minutt, for eksempel i pausen.'],
      state: ['Turneringen', 'Og hvor i kampen de er. Før kampen står tidspunktet for avspark her, og etterpå {end}.'],
      score: ['Stillingen', 'Hjemmelaget står til venstre.'],
      goal: ['Det siste målet', 'Hvem som scoret, og når, hvis det er oppgitt.']
    }
  },
  'route-silhouette': {
    title: 'Hvordan bruker jeg Route Silhouette?',
    intro: 'Ta deg en løpetur, sykkeltur eller fottur, så kommer tegningen av ruten din på urskiven, med distanse, tempo og tid. Den kommer fra Strava, helt av seg selv.',
    also: 'Det finnes to versjoner, en gratis og Premium. De settes opp på samme måte, så dette svaret gjelder for begge.',
    race: {
      label: 'Eksempel: fra aktiviteten til urskiven',
      alt: 'En klokke med Route Silhouette: tegningen av en rute i rødt, 8.20 km, tempo 5:30 og tid 45.06.',
      slider: 'Eksempel',
      says: [
        'Ta turen som vanlig, og ta opp aktiviteten.',
        'Lagre den, så havner den på Strava.',
        'Klokken leter etter den av seg selv. Det tar som regel noen få minutter, og høyst en time.',
        'Der er den: ruten din, med distanse, tempo og tid.'
      ]
    },
    versions: {
      title: 'Gratis eller Premium?',
      free: ['Gratisversjonen', [
        'Ruten din, med distanse, tempo eller fart og tid.',
        'Ett oppsett, og du velger fargene.'
      ]],
      premium: ['Premium', [
        'Tre oppsett, med eller uten bilde i bakgrunnen.',
        'Mer å vise: puls, batteri, skritt, neste høy- eller lavvann og andre tall fra dagen din.',
        'Du velger hvilken aktivitet som blir på skjermen, og hva du ser av den.'
      ]],
      note: 'Det er to forskjellige apper. Bytter du fra den ene til den andre, må du hente en kode og koble til Strava på nytt i den nye.'
    },
    steps: {
      title: 'Klar på 4 trinn',
      install: {
        title: 'Installer',
        text: 'Den første knappen er gratisversjonen. De to andre gir deg samme Premium. Er ikke klokken din med på den med gratis prøveperiode, bruker du den siste. Vent deretter til klokken er synkronisert.',
        then: 'Vises den ikke på klokken ennå, velger du den der:',
        free: 'Gratisversjonen.',
        trial: 'Premium. {h} timer gratis. Så bestemmer du selv.',
        buy: 'Premium. Med Garmins offisielle betalingsløsning.',
        alt: 'Urskiven installeres på telefonen. Så synkroniserer klokken og har den.'
      },
      code: {
        title: 'Få koden din',
        text: 'Den første gangen ber klokken om en kode og viser den innen 5 minutter. Den har 4 tegn. Ha telefonen i nærheten og på nett.',
        note: 'En kode varer i en time. Etter det viser klokken en ny, så bruk alltid den som står på skjermen.',
        alt: 'Klokken venter på koden sin og viser den så: K7P2.'
      },
      strava: {
        title: 'Koble til Strava',
        text: 'Åpne {page} på telefonen eller datamaskinen, skriv koden, og trykk på <b>Next</b>. Logg inn på Strava, la boksene være avkrysset, og gi tillatelsen. Du er ferdig når du ser <b>Paired Successfully</b>.',
        note: 'Aktivitetene dine må komme til Strava av seg selv. Gjør de ikke det ennå, kobler du først til Strava i Garmin Connect-appen.',
        alt: 'På siden skrives koden. Så ber Strava om tillatelse, og klokken er koblet til.'
      },
      go: {
        title: 'Vent på ruten din',
        text: 'Den siste aktiviteten din med GPS dukker opp etter omtrent 10 minutter. Fra da av kommer hver nye av seg selv, som regel etter noen få minutter og alltid innen omtrent en time.',
        alt: 'Urskiven uten data ennå, og så med ruten, 8.20 km, tempo 5:30 og tid 45.06.'
      }
    },
    parts: {
      title: 'Hva du ser på skjermen',
      alt: 'En klokke med gratisversjonen av Route Silhouette, med alt den viser.',
      route: ['Ruten din', 'Tegningen av den siste aktiviteten din som har kart.'],
      dist: ['Distanse', 'I kilometer eller miles.'],
      pace: ['Tempo', 'Gjennomsnittet ditt. Du kan vise fart i stedet.'],
      time: ['Tid', 'Hvor lenge du var i bevegelse, i minutter og sekunder. Med timer ser det slik ut: 1:00.40.'],
      clock: ['Klokkeslett og dato', 'Sekundene vises når du løfter håndleddet.'],
      note: 'Dette er gratisversjonen. Premium viser det samme og mer til, i det oppsettet du velger.'
    },
    trouble: {
      title: 'Hvis ruten ikke vises eller bruker for lang tid',
      intro: 'Ta dem én for én, og begynn med det enkleste.',
      list: {
        map: ['Er aktiviteten på Strava, med kart?', 'Det er der klokken henter den. En aktivitet uten kart, for eksempel på tredemølle, har ingen rute, så klokken beholder den siste som hadde en.'],
        phone: ['Er telefonen i nærheten?', 'Klokken leter etter ruten gjennom telefonen, og bare mens Route Silhouette er urskiven du bruker. Sjekk at klokken er tilkoblet, og at telefonen er på nett.'],
        hour: ['Har det gått en time?', 'Det tar som regel noen få minutter, men det kan ta så lenge.'],
        activity: ['Er Premium satt til å følge aktivitetene dine?', 'I innstillingene må <b>{activity}</b> stå på <b>{latest}</b>. Ellers blir den værende på den du har valgt.'],
        code: ['Står det en kode på 4 tegn på klokken?', 'Da er ikke Strava koblet til. Åpne {page}, skriv koden som står på skjermen nå, og la boksene være avkrysset i Strava.'],
        stopped: ['Virket det før, men ikke nå?', 'Åpne {page}, og trykk på <b>Reconnect with Strava</b>. Du trenger ingen kode til det. Viser klokken en ny, skriver du den der.'],
        kzl: ['Ber den om en kode fra kzl.io?', 'Det er en annen kode: Den gratis prøveperioden med Premium er over. Se [hvordan du løser et problem med et kjøp eller en gratis prøveperiode](#purchase-and-trial).'],
        help: ['Fortsatt ingenting?', 'Skriv til meg. Velg muligheten for å rapportere et problem på appens side i Connect IQ-butikken, og skriv hvilken klokke du har.']
      }
    }
  },
  'which-data-field': {
    title: 'Hvilket datafelt skal jeg bruke?',
    has: 'Hva du bruker hvert av dem til, side om side',
    intro: 'Ta utgangspunkt i hva du vil vite underveis. Alle fungerer til alt som måler distanse, ikke bare løping.',
    free: 'Gratis',
    when: 'Bruk det når',
    how: 'Slik bruker du det',
    groups: {
      finish: 'Når er jeg i mål?',
      pace: 'Hvilken fart må jeg holde?',
      fans: 'Kan andre følge meg?'
    },
    apps: {
      'live-time-predictor': ['Sluttiden din på opptil 5 distanser samtidig, hvis du holder gjennomsnittstempoet.', 'du ikke har et tidsmål og bare vil se hvor dagens tempo tar deg.'],
      'live-predictor-premium': ['Det samme, og også hvor langt du kommer på en bestemt tid. Det kan vise fart og tempoet akkurat nå.', 'målet ditt er en tid, for eksempel en 12-minutters test eller en times sykling, eller du vil ha disse ekstra mulighetene.'],
      pacer: ['Én distanse og ett tidsmål. Det viser tempoet du må holde herfra, og hvor langt foran eller bak du er.', 'du har ett mål: å komme i mål på en bestemt tid.'],
      'split-pacer-pro': ['Et sluttmål og opptil 4 delmål underveis, hvert med sin egen tid eller sitt eget tempo.', 'tempoet ditt endrer seg underveis, for eksempel i en kupert løype, eller du har en plan for hver del.'],
      'live-pace-speed-calculator': ['Opptil 5 mål side om side, med tempoet hvert av dem krever. Du ser med en gang hvilke du er rask nok til.', 'du har mer enn ett mål i tankene, for eksempel en trygg tid og en drømmetid.'],
      tracker: ['En side der alle som har koden din, ser distansen, tiden og tempoet ditt, oppdatert hvert 5. minutt.', 'familie og venner vil følge aktiviteten din på avstand.']
    },
    notes: { finish: 'Live Predictor Premium gjør alt det Live Time Predictor gjør, så du trenger bare én av de to.' }
  },
  settings: {
    title: 'Hva hver innstilling gjør',
    intro: 'Åpne {name} i Connect IQ-appen på telefonen, og trykk på <b>Innstillinger</b>. Her står de i samme rekkefølge, med verdien hver av dem har fra starten. En endring gjelder fra neste gang du åpner aktiviteten på klokken.',
    faceIntro: 'Åpne {name} i Connect IQ-appen på telefonen, og trykk på <b>Innstillinger</b>. På de fleste klokker kan du også endre dem rett der: Hold inne MENU, velg <b>{face}</b>, trykk på START og deretter på <b>{customize}</b>. Her står de i samme rekkefølge, med verdien hver av dem har fra starten.',
    on: 'På',
    off: 'Av',
    upTo: { 3: 'Det samme for 2 og 3.', 4: 'Det samme for 2, 3 og 4.', 5: 'Det samme for 2, 3, 4 og 5.' },
    drink: 'Drikk',
    same: {
      unit: 'Hvordan klokken viser hvor fort det går.',
      invert: 'Svart på hvitt i stedet for hvitt på svart.',
      heart: 'En farget bue rundt skjermen, med pulsen din og pulssonen du er i. Bare runde fargeskjermer har den.',
      window: 'Tempoet akkurat nå er gjennomsnittet av de siste sekundene, og her velger du hvor mange. Flere sekunder gjør det jevnere, færre får det til å reagere raskere.',
      rotate: 'Nyttig når du har flere mål enn det er plass til på skjermen. Når du har klart alle du ser, gir det første plass til det neste på listen din.',
      count: 'Hvor mange du ser samtidig. Med færre blir tallene større.',
      alert: 'Klokken vibrerer og viser en melding med jevne mellomrom, for eksempel for å minne deg på å drikke. Du kan ha opptil 3.',
      message: 'Det som står i varselet. Det vises ved siden av ordet {time}, så hold det kort.',
      each: 'Om det neste tallet er minutter eller meter.',
      every: 'Hvor ofte varselet kommer igjen. I minutter er 15 hvert 15. minutt. I meter er 5000 for hver 5. km.',
      lasts: 'Hvor mange sekunder meldingen blir på skjermen.'
    },
    pacer: {
      distance: 'Hvor langt du skal, i meter. 10 km er 10000.',
      time: 'Tidsmålet ditt. For 50 minutter er det 0, 50 og 0.',
      swap: 'Gjennomsnittstempoet og tempoet akkurat nå vises på skift på skjermen. Her velger du hvor mange sekunder hvert av dem vises.',
      summary: 'Når du lagrer aktiviteten, tar Garmin Connect vare på målet ditt, sluttiden din og gjennomsnittstempoet sammen med den.',
      laps: 'Nyttig når klokken og skiltene i løypen ikke er enige. Trykk på Lap-knappen når du passerer et skilt, så rundes distansen opp til neste hele runde. Slå av automatiske runder i aktiviteten, ellers gjør de det samme.',
      near: 'Når denne også er på, runder Lap-knappen av til nærmeste hele runde, opp eller ned. Det hjelper når distansen på klokken ligger litt foran skiltene.',
      lap: 'Hvor langt det er mellom skiltene. 1000 er ett for hver kilometer.',
      countdown: 'Viser hvor lang tid det er igjen til tidsmålet ditt, i stedet for distansen som er igjen.',
      note: 'Noen klokker har færre innstillinger. De eldste har bare distansen og tiden.'
    },
    'split-pacer-pro': {
      distance: 'Hvor langt du skal, i meter. 10 km er 10000.',
      usePace: 'Hvordan du angir sluttmålet. Av: Tiden under gjelder. På: Tempoet gjelder.',
      time: 'Sluttiden din, når målet er en tid. For 50 minutter er det 0, 50 og 0.',
      pace: 'Gjennomsnittstempoet ditt per kilometer fra start til mål, når målet er et tempo.',
      count: 'Hvor mange delmål du vil ha på veien til mål. Med 0 er det bare sluttmålet. Noen klokker kan ha høyst 2.',
      split: 'Hvor langt delmålet er fra start, i meter. Sett det nærmeste først.',
      splitUsePace: 'Hvordan du angir dette delmålet. Av: Det er en tid. På: Det er et tempo.',
      splitGoal: 'Når du vil være der, alltid regnet fra start: en tid eller et gjennomsnittstempo. Bare det du valgte over, gjelder.'
    },
    'live-time-predictor': {
      record: 'Garmin Connect lagrer en graf over hvert anslag, fra start til mål. Slå på dette for bare å ta vare på sluttidene dine.',
      distance: 'Ved hvilken distanse du vil vite sluttiden din, i meter. 10 km er 10000. Bruker du ikke alle 5? La de andre være som de er.',
      rotate: 'Nyttig når du har flere distanser enn det er plass til på skjermen. Når du har klart alle du ser, gir den første plass til den neste på listen din.'
    },
    tracker: {
      id: 'Koden du deler, den samme som du ser på klokken. Står det <b>undefined</b>, åpner du en aktivitet med Tracker én gang og kommer tilbake hit.',
      newId: 'Den neste aktiviteten din får en ny Track ID. Så slår dette seg av av seg selv, så du beholder den nye.'
    },
    'live-predictor-premium': {
      record: 'Garmin Connect lagrer en graf over hvert anslag, fra start til mål. Slå på dette for bare å ta vare på sluttresultatene dine.',
      useTime: 'Hva dette målet er. Av: Det er en distanse, og du ser når du er framme. På: Det er en tid, og du ser hvor langt du kommer.',
      distance: 'Målet, når det er en distanse. Det angis i meter, så 10 km er 10000.',
      time: 'Målet, når det er en tid. For en halvtime er det 0, 30 og 0.',
      window: 'Tempoet akkurat nå er gjennomsnittet av de siste sekundene, og her velger du hvor mange. Det avgjør om tempoet ditt blir grønt eller rødt. Flere sekunder gjør det jevnere, færre får det til å reagere raskere.',
      after: 'Hvor mange sekunder det går før grafene i Garmin Connect starter. Fra starten er det 10 eller 60, avhengig av hvilken knapp du brukte til butikken.',
      mode: 'Hva du ser som tempoet ditt: gjennomsnittet ({avg}), tempoet akkurat nå ({now}) eller begge på skift.',
      swap: 'Når begge vises på skift, hvor mange sekunder hvert av dem vises.',
      noTotal: 'Garmin Connect lagrer også en graf med tiden og distansen din sammen. Slå på dette for å utelate den.',
      nothing: 'Ingenting sendes til Garmin Connect. På klokken fungerer alt som før.',
      note: 'Noen klokker har færre innstillinger: opptil 3 mål og ingen varsler.'
    },
    'football-matches': {
      code: 'Koden klokken viste den første gangen. Med den kan du bytte lag når du vil, på {page}. Selve koden kan ikke endres.',
      competition: 'Ligaen eller cupen, både for den neste kampen og for den som spilles nå.',
      venue: 'Stadion for den neste kampen, når det er kjent.',
      kickoff: 'Når den neste kampen din starter.',
      teams: 'De fulle navnene på lagene. Slå det av for å se de tre bokstavene deres.',
      seconds: 'Viser sekundene ved siden av klokkeslettet så lenge du ser på klokken.',
      format: 'Følg det klokken bruker, eller vis alltid 24 timer eller AM og PM.',
      previous: 'Det forrige resultatet blir på skjermen, over den neste kampen.',
      sides: 'De to tallene under datoen. Velg skritt, kalorier, været, neste høy- eller lavvann og annet. Listen avhenger av hva klokken din måler.',
      note: 'Mindre skjermer har mindre plass, så noen klokker har ikke de fulle navnene eller den forrige kampen.'
    },
    'route-silhouette': {
      title: 'Hva hver innstilling i gratisversjonen gjør',
      premium: 'Her er det ingenting å stille inn. Det er adressen til Premium-versjonen i butikken.',
      seconds: 'Viser sekundene ved siden av klokkeslettet så lenge du ser på klokken.',
      background: 'Fargen bak alt.',
      numbers: 'Fargen på klokkeslettet, datoen og tallene.',
      route: 'Fargen på tegningen.',
      units: 'Om distansen, tempoet og farten er i kilometer eller miles.',
      show: 'Hvilken av dem du ser ved siden av tiden for aktiviteten.'
    },
    'premium-route-silhouette': {
      title: 'Hva hver innstilling i Premium gjør',
      layout: 'Hvordan skjermen er satt opp.',
      activity: 'Hvilken aktivitet du ser. Alltid den siste, den som er der nå, eller en du velger med en lenke.',
      link: 'Adressen til aktiviteten du har valgt, for valget over. Lim inn lenken til en av dine egne Strava-aktiviteter. Det går bare på telefonen.',
      fields: 'Hva hvert tall ved siden av ruten viser. Det kan være om aktiviteten, som distanse, tempo og tid, eller om dagen din, som skritt, puls og neste høy- eller lavvann.',
      bottom: 'De tre tallene nederst, fra den samme listen. Velg <b>{none}</b> for å utelate et av dem.',
      separators: 'De tynne linjene mellom delene av skjermen.',
      show: 'Hvilken av dem du ser der det står <b>{paceSpeed}</b>.',
      seconds: 'Viser sekundene ved siden av klokkeslettet så lenge du ser på klokken.',
      always: 'Hva som blir stående når skjermen dempes, på klokker med skjerm som alltid er på. Klokkeslettet er der alltid.',
      route: 'Fargen på tegningen.',
      numbers: 'Fargen på klokkeslettet og tallene.',
      labels: 'Fargen på de små ordene, som {body}, og på enhetene.',
      accent: 'Fargen på detaljene, for eksempel datoen.',
      low: 'For klokker uten AMOLED-skjerm. Når du ikke ser på klokken, kan du beholde hele urskiven eller bare ruten og klokkeslettet.',
      background: 'Bildet bak alt. De som begynner med Auto, skifter mellom dag og natt med solen.',
      note: 'Noen klokker har færre innstillinger. Bildene krever for eksempel en klokke med mer minne.'
    },
    'live-pace-speed-calculator': {
      count: 'Hvor mange mål du ser samtidig. Med færre blir tallene større. Fra starten er det 3 eller 5, avhengig av hvilken knapp du brukte til butikken.',
      goal: 'Et mål er en distanse i meter og tiden du vil klare den på.',
      rotate: 'Nyttig når du har flere mål enn det er plass til på skjermen. Når du er ferdig med alle du ser, gir det første plass til det neste på listen din.',
      window: 'Tempoet akkurat nå er gjennomsnittet av de siste sekundene, og her velger du hvor mange. Det avgjør om et mål blir hvitt eller rødt. Flere sekunder gjør det jevnere, færre får det til å reagere raskere.',
      swap: 'Hvor mange sekunder hver av dem vises når to går på skift: gjennomsnittet ditt og tempoet akkurat nå, eller distansen og tiden for et mål.'
    }
  }
};
