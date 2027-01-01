/* The words of /faq/da/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Ofte stillede spørgsmål',
    description: 'Sådan bruger du Garmin-apps fra M. Mendelson, trin for trin og med billeder.'
  },
  top: { pick: 'Vælg et spørgsmål, så åbner svaret lige under det.' },
  controls: { play: 'Afspil', pause: 'Pause', again: 'Start forfra', distance: 'Tilbagelagt distance' },
  groups: { apps: 'Alle apps', 'watch-faces': 'Urskiver', 'data-fields': 'Datafelter' },
  general: {
    'not-showing': {
      title: 'Jeg har installeret en app, men den vises ikke på mit ur. Hvad gør jeg?',
      has: 'Urskiver, datafelter og ”IQ!” på skærmen',
      intro: 'Den kommer ikke på skærmen, bare fordi den er installeret. Først skal appen over på uret, og derefter vælger du, hvor du vil bruge den.',
      cards: {
        sync: {
          title: 'Er den kommet over på uret?',
          text: 'En app venter på næste synkronisering. Hav uret tæt på telefonen, åbn Connect IQ-appen, tryk på dit ur og derefter på listen med urskiver eller datafelter. Din app skal stå på den liste.',
          note: 'Har du mere end ét ur? Tjek, at det rigtige er valgt der.',
          alt: 'Appen installeres på telefonen. Derefter synkroniserer uret og har den.'
        },
        face: {
          title: 'En urskive: vælg den',
          text: 'Den vises først, når du vælger den som urskive. Med Route Silhouette, for eksempel:',
          note: 'Nogle ure har kun plads til få urskiver, så måske skal du fjerne en først.',
          alt: 'På uret: hold MENU nede, åbn Urskive, gå til Route Silhouette, og vælg Anvend.'
        },
        field: {
          title: 'Et datafelt: giv det en skærm',
          text: 'Det er ikke en app, du åbner. Det ligger inde i en aktivitet, på en skærm, du selv tilføjer. Med Pacer, for eksempel:',
          note: 'Garmin lader dig bruge op til 2 Connect IQ-datafelter ad gangen.',
          alt: 'På uret: hold MENU nede, åbn indstillingerne for en aktivitet, tilføj en dataskærm med 1 felt, og vælg Pacer.'
        },
        iq: {
          title: 'Der står ”IQ!”',
          text: 'Det viser Garmin, når uret venter på en opdatering, eller når noget gik galt med appen. Opdater uret. Står det der stadig, så fjern appen i Connect IQ-appen, synkroniser, installer den igen, og synkroniser en gang til.',
          note: 'Kom det tilbage? Skriv til mig: Vælg muligheden for at rapportere et problem på appens side i Connect IQ-butikken, og skriv, hvilket ur du har.',
          alt: 'Uret viser IQ!. Efter en opdatering er urskiven der.'
        }
      },
      list: {
        empty: ['Den er der, men uden rute eller kamp', 'Uret mangler at blive forbundet med Strava eller med dine hold. Se, [hvad du gør i Route Silhouette](#route-silhouette-trouble) og [i Football Matches](#football-matches-code).'],
        asks: ['Den er der, men beder om en kode fra kzl.io', 'Den gratis prøveperiode er slut. Se, [hvordan du løser et problem med et køb eller en gratis prøveperiode](#purchase-and-trial).']
      }
    },
    'look-and-options': {
      title: 'Hvordan ændrer jeg udseendet og indstillingerne i en app?',
      has: 'På telefonen eller direkte på uret',
      intro: 'Det kan altid gøres på telefonen. Med urskiver kan du på de fleste ure også gøre det direkte på uret.',
      start: 'START',
      customize: 'Tilpas',
      cards: {
        phone: {
          title: 'På telefonen',
          text: 'I Connect IQ-appen: tryk på dit ur og derefter på listen med urskiver eller datafelter. Vælg appen, tryk på <b>Indstillinger</b>, ret det, du vil, og gem.',
          alt: 'På telefonen skifter rutens farve fra rød til hvid. Derefter skifter den på uret.'
        },
        watch: {
          title: 'Direkte på uret',
          text: 'Det er kun urskiver, der har det, på de fleste ure:',
          note: 'Er der ikke noget, der hedder Tilpas, så brug telefonen.',
          alt: 'På uret: hold MENU nede, åbn Urskive, tryk på START, vælg Tilpas, og skift rutens farve til hvid.'
        }
      },
      list: {
        same: ['Jeg ændrede noget, og der skete ingenting', 'Gem ændringen, før du forlader indstillingerne, og hav telefonen tæt på uret. Et datafelt ændrer sig, næste gang du åbner aktiviteten.'],
        each: ['Hvad gør hver indstilling?', 'Det står til sidst i svaret om hver app, en for en:']
      }
    },
    'trial-or-not': {
      title: 'Hvilken knap til butikken skal jeg vælge, ”{try}” eller ”{gpay}”?',
      has: 'Med gratis prøveperiode (Kiezel Pay) eller uden (Garmin Pay)',
      intro: 'Du får den samme app med begge, og du betaler kun én gang, uden abonnement. Forskellen er, hvem der står for betalingen: Kiezel Pay eller Garmin.',
      list: {
        trial: ['Gratis prøveperiode', '{h} timer. Derefter bestemmer du selv.', 'Den er der ikke. Du betaler, og appen er din.'],
        where: ['Her betaler du', 'På [kzl.io/code](https://kzl.io/code), på telefonen eller computeren. Uret viser den kode, du skal skrive der.', 'I selve Connect IQ-butikken, med din Garmin-konto.'],
        ways: ['Betalingsmåder', 'Kort og PayPal samt andre muligheder, der afhænger af dit land. Her er der flere at vælge imellem.', 'Visa, Mastercard, American Express og Discover, i de lande, hvor Garmin sælger apps.'],
        memory: ['Ure med lidt hukommelse', 'Appen indeholder også den del, der styrer din licens, og den fylder i hukommelsen. På de ure kan appen derfor være lidt enklere eller slet ikke fås på denne måde.', 'Butikken styrer licensen, så appen har hele hukommelsen for sig selv. Derfor findes den til lidt flere ure.'],
        again: ['Installere den igen', 'Du betaler ikke to gange. Lås den op på [kzl.io/unlock](https://kzl.io/unlock) med den e-mail, du brugte, da du betalte.', 'Du betaler ikke to gange. Den virker på alle kompatible ure på din Garmin-konto.'],
        back: ['Pengene tilbage', 'Inden for 30 dage, hos [Kiezel Pays support](https://kiezelpay.com/contact).', 'Inden for 48 timer, i Connect IQ-appen.']
      },
      notes: [
        'Garmin Pay er også navnet på den tegnebog, du bruger til at betale kontaktløst i butikker. Du behøver den ikke på uret for at købe en app.',
        'Stadig i tvivl? Tag den, der passer dig bedst: Appen er den samme. Er dit ur ikke med på den ene side, så prøv den anden. Og har du allerede købt den, så se, [hvordan du løser et problem med et køb eller en gratis prøveperiode](#purchase-and-trial).'
      ]
    },
    'purchase-and-trial': {
      title: 'Hvordan løser jeg et problem med et køb eller en gratis prøveperiode?',
      has: 'Koder, betalinger, kvitteringer og refusion',
      intro: 'Find det, der passer på dig. Nogle svar afhænger af, hvilken knap du brugte til butikken: ”{try}” er med Kiezel Pay, og ”{gpay}” er med Garmin.',
      list: {
        over: ['Mit ur viser en kode fra kzl.io', 'Dine {h} gratis timer er gået. Vil du beholde appen, så åbn [kzl.io/code](https://kzl.io/code), skriv koden på uret, og betal der. Hav uret forbundet med telefonen, så låser appen sig selv op inden for 5 minutter. Vil du ikke have den? Så fjern den bare. Du bliver aldrig opkrævet automatisk.'],
        expired: ['Koden virker ikke', 'Hver kode gælder i en time. Genstart uret for at få en ny, og tjek, at du skrev den, der står på skærmen nu.'],
        other: ['Jeg vil hellere betale på den anden måde', 'Installer appen igen med den anden knap til butikken, og fjern den første. Her kan du [sammenligne de to](#trial-or-not).'],
        paid: ['Jeg har allerede betalt, og den beder stadig om en kode', 'Åbn [kzl.io/unlock](https://kzl.io/unlock), og skriv koden på uret og den e-mail, du brugte, da du betalte. Det skal være den samme e-mail. Var det en pakke med apps (bundle)? Se, [hvordan du låser appsene i den op](#bundle).'],
        none: ['Jeg betalte i butikken og fik ingen kode', 'Du skal ikke bruge nogen. Med ”{gpay}” er appen låst op fra starten. Hvis det er Route Silhouette eller Football Matches, der viser en kode, handler det ikke om betaling: Den er til at [forbinde Strava](#route-silhouette-strava) eller til at [vælge dine hold](#football-matches-teams).'],
        receipt: ['Jeg skal bruge et gammelt køb eller kvitteringen', 'Med Kiezel Pay finder du det på [kiezelpay.com/purchase-history](https://kiezelpay.com/purchase-history). Med Garmin åbner du Connect IQ-appen og trykker på dit profilbillede og derefter på købshistorikken.'],
        back: ['Jeg vil have mine penge tilbage', 'Med Kiezel Pay skriver du til [deres support](https://kiezelpay.com/contact) inden for 30 dage. Med Garmin har du 48 timer: Find appen i købshistorikken i Connect IQ-appen, rapporter et problem, og bed om at få pengene tilbage.'],
        free: ['Hvilke apps er gratis?', '{free}. I dem er der ikke noget at låse op.']
      }
    },
    bundle: {
      title: 'Jeg har købt en pakke med apps (bundle), men uret beder mig stadig om at købe. Hvad gør jeg?',
      has: 'Sådan låser du hver app op med dit køb hos Kiezel Pay',
      intro: 'Du skal ikke betale mere. Hver app i pakken har sin egen gratis prøveperiode på {h} timer, og når den slutter, viser uret en kode. Det er dér, du låser appen op, kun én gang, med det køb, du allerede har foretaget.',
      cards: {
        code: {
          title: 'Åbn adressen, der står på uret',
          text: 'Det er [kzl.io/code](https://kzl.io/code). Åbn den på telefonen eller computeren.',
          alt: 'En apps gratis prøveperiode slutter, og uret viser adressen kzl.io/code og en kode.'
        },
        choose: {
          title: 'Vælg ”Already Purchased”',
          text: 'Skriv ikke koden på denne første side, for den fører til et nyt køb. Tryk på <b>Already Purchased</b> (allerede købt).',
          alt: 'På telefonen beder siden om en kode, og en finger trykker på Already Purchased.'
        },
        unlock: {
          title: 'Skriv din e-mail og koden',
          text: 'Brug den e-mail, du købte pakken med, og den kode, der står på uret lige nu. Tryk så på <b>Unlock</b> (lås op).',
          alt: 'På telefonen er e-mail og kode udfyldt, og en finger trykker på Unlock.'
        },
        open: {
          title: 'Vent, til appen er låst op',
          text: 'Det tager op til 5 minutter. Hav uret forbundet med telefonen og telefonen på internettet.',
          note: 'Er koden der stadig? Hvis det er et datafelt, så gå ud af aktiviteten, og åbn den igen.',
          alt: 'Koden forsvinder fra urets skærm, og appen er tilbage.'
        }
      },
      list: {
        each: ['Skal jeg gøre det med alle appsene?', 'Ja, én gang med hver, når den beder om det. E-mailen er altid den samme, og koden er den, som den app viser. Hvis din pakke også omfatter de apps, jeg udgiver senere, er det det samme med dem.'],
        none: ['En af appsene viser ingen kode', 'Så skal du ikke gøre noget. Enten er den stadig i sin gratis prøveperiode, eller også er den allerede låst op.'],
        expired: ['Siden tager ikke imod koden', 'Hver kode gælder i en time. Genstart uret for at få en ny.'],
        email: ['Siden siger, at jeg ikke har købt den', 'Tjek, at det er den e-mail, der fik kvitteringen for pakken, og at appen er med i den. Hvis det hele passer, så skriv til [Kiezel Pays support](https://kiezelpay.com/contact).'],
        store: ['Butikken vil have mig til at betale, før jeg installerer', 'Det er versionen ”{gpay}”, som man betaler til Garmin. Din pakke er fra Kiezel Pay: Installer appen med knappen ”{try}”.']
      }
    },
    internet: {
      title: 'Hvorfor beder en app om lov til at bruge internettet?',
      has: 'Hvad det bruges til, og hvilke der ikke har brug for det',
      intro: 'Fordi den har brug for noget, der ikke er på uret. Forbindelsen går gennem telefonen, og der er kun tre grunde.',
      list: {
        license: ['For at styre din licens', 'Det skal alle apps, der er installeret med ”{try}”, for at holde styr på den gratis prøveperiode og låse op, når du betaler.'],
        data: ['For at hente noget til dig fra nettet', 'Din rute fra Strava, stillingen i en kamp eller næste høj- eller lavvande på en urskive. Tracker bruger internettet til at vise din aktivitet til dem, der følger dig.'],
        usage: ['For at sende lidt data om brugen', 'For eksempel hvilket ur appen er på. Se, [hvad der indsamles](#usage-data).'],
        offline: ['Nogle beder slet ikke om det', 'Med ”{gpay}” er det {offline}.']
      }
    },
    'usage-data': {
      title: 'Indsamler appsene data om, hvordan jeg bruger dem?',
      has: 'Hvad der indsamles, og hvad der aldrig gør',
      intro: 'Ja, lidt: for eksempel hvilken urmodel du har, urets sprog samt fødselsår og køn fra din Garmin-profil. Aldrig dit navn, din e-mail eller din Garmin-konto. Data bliver aldrig solgt eller brugt til reklamer. Privatlivspolitikken forklarer det hele, også hvordan du beder om at få data slettet.',
      read: 'Læs privatlivspolitikken'
    }
  },
  pacer: {
    title: 'Hvordan bruger jeg Pacer Data Field?',
    intro: 'Indtast din distance og den tid, du går efter, så viser Pacer det tempo, du skal holde for at nå det. Kom du langsomt fra start? Tempoet bliver beregnet igen med det samme.',
    sports: 'Ikke kun til løb. Pacer virker i alle aktiviteter, der måler distance, for eksempel cykling, gang eller vandring, med tempo eller hastighed på skærmen.',
    race: {
      label: 'Eksempel: 10 km løb på 50:00',
      alt: 'Et ur med Pacer ved 5 km, efter 26:00. Den forventede sluttid er 52:00, der står +2:00 med rødt, og det nødvendige tempo er 4:48 pr. km.',
      says: [
        'Du starter roligt med 5:12 pr. km.',
        'Halvvejs på 26:00. Med 4:48 pr. km herfra kan du stadig nå det.',
        'Du sætter farten op til 4:40 og haler ind på målet.',
        'Nu er det grønt: Du er på rette vej igen.',
        'Fortsæt sådan, så bliver du hurtigere end målet.',
        'I mål på 49:20, 40 sekunder hurtigere end målet. Dit resultat bliver stående på skærmen.'
      ]
    },
    steps: {
      title: 'Klar i 4 trin',
      install: {
        title: 'Installer',
        text: 'Begge knapper åbner Connect IQ-butikken og giver dig den samme Pacer. Den gratis prøveversion findes til færre ure, så hvis dit ikke er med, skal du bruge den anden knap. Vent derefter, til uret er synkroniseret.',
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
      gap: ['Foran eller bagud', 'Den forventede forskel til den tid, du går efter, når du er færdig. Grønt med − betyder foran, rødt med + betyder bagud.'],
      time: ['Tid', 'Din tid indtil nu.'],
      hr: ['Den farvede bue', 'Din puls og den pulszone, du er i, på de fleste runde ure med farveskærm. Du kan slå buen fra i indstillingerne.']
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
        'I mål på 49:40, 20 sekunder hurtigere end målet. Dit resultat bliver stående på skærmen.'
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
  },
  'live-time-predictor': {
    title: 'Hvordan bruger jeg Live Time Predictor?',
    intro: 'Den viser din sluttid på op til 5 distancer på én gang, mens du stadig er undervejs. Bliver det rekord i dag? Du kan se den komme.',
    sports: 'Ikke kun til løb. Live Time Predictor virker i alle aktiviteter, der måler distance, for eksempel cykling, gang eller vandring.',
    race: {
      label: 'Eksempel: 10 km løb, når din bedste tid er 52:00',
      alt: 'Et ur med Live Time Predictor ved 6 km på 31:30. 5 km er grøn, løbet på 26:30. Den forudsiger 52:30 for 10 km, 1:18:45 for 15 km, 1:50:45 for 21,1 km og 3:41:31 for 42,2 km.',
      says: [
        'Du starter roligt. Fortsætter du sådan, tager 10 km omkring 55 minutter.',
        'Du sætter farten op til 5:00 pr. km, og alle prognoserne begynder at falde.',
        '5 km på 26:30. Den bliver grøn, og din tid bliver stående.',
        '10 km bliver ved med at falde. Nu er den under 53 minutter.',
        '10 km på 52:00: det samme som din bedste tid.',
        'Fortsæt sådan, så er der rekord.',
        '10 km på 51:30, din bedste tid til nu. De længere distancer viser, hvad dette tempo ville give.'
      ]
    },
    steps: {
      title: 'Klar i 4 trin',
      install: {
        title: 'Installer',
        text: 'Knappen åbner Connect IQ-butikken. Live Time Predictor er gratis. Vent derefter, til uret er synkroniseret.',
        alt: 'Appen går fra telefonen til uret.'
      },
      distances: {
        title: 'Vælg dine distancer',
        text: 'Fra starten er det 5, 10, 15, 21,1 og 42,2 km. Er det dem, du vil have, kan du springe dette trin over. Vil du ændre dem, så åbn Live Time Predictor i Connect IQ-appen på telefonen, og tryk på <b>Indstillinger</b>. Vælg, hvor mange du vil have på skærmen, højst 5, og skriv hver af dem i meter.',
        note: 'Du kan også have op til 3 påmindelser: med det antal minutter eller meter imellem, som du vælger, vibrerer uret og viser den besked, du har skrevet, for eksempel en påmindelse om at drikke.',
        alt: 'Indstillingerne på telefonen: 5 distancer på skærmen på 5000, 10000, 15000, 21097 og 42195 meter.'
      },
      add: {
        title: 'Giv Live Time Predictor sin egen skærm',
        text: 'Vælg den ønskede aktivitet på uret, for eksempel Løb, og opret en dataskærm kun til Live Time Predictor med et enkelt felt:',
        note: 'Gør det samme for hver aktivitet, hvor du vil bruge Live Time Predictor. Navnene varierer lidt fra ur til ur. På en Instinct 2 skal du vælge layoutet med to felter.',
        alt: 'Urets menuer, den ene efter den anden, helt frem til Live Time Predictor.'
      },
      go: {
        title: 'Kom i gang',
        text: 'Start aktiviteten, og rul til skærmen med Live Time Predictor. Prognoserne følger dig hele vejen.',
        alt: 'Uret skifter fra en anden dataskærm til den med Live Time Predictor.'
      }
    },
    parts: {
      title: 'Hvad hvert tal fortæller dig',
      alt: 'Skærmen med Live Time Predictor ved 6 km i eksemplet.',
      dist: ['Distance', 'Så langt er du nået.'],
      own: ['Dit gennemsnitstempo', 'Grønt, når du er hurtigere end det lige nu, rødt, når du er langsommere.'],
      reached: ['En distance, du har nået', 'Den bliver grøn, og din tid der bliver stående på skærmen.'],
      next: ['De næste distancer', 'Din tid på hver af dem, hvis du holder dit gennemsnitstempo.'],
      time: ['Tid', 'Din tid indtil nu.']
    }
  },
  tracker: {
    title: 'Hvordan bruger jeg Tracker Data Field?',
    intro: 'Familie og venner kan følge din aktivitet, uanset hvor de er, på enhver telefon eller computer. De skal hverken bruge en app eller en konto, kun en side og dit Track ID.',
    sports: 'Ikke kun til løb. Tracker virker i alle aktiviteter, der måler distance, for eksempel cykling, gang eller vandring.',
    race: {
      label: 'Eksempel: hvad dine tilskuere ser, mens du løber 10 km',
      alt: 'En telefon med den side, dine tilskuere åbner, ved 4,81 km i eksemplet: 25:00, gennemsnitstempo på 5:11 pr. km, status ”Optager” og næste opdatering om 5:00.',
      says: [
        'Du starter. Hvert 5. minut sender uret dine tal.',
        'Den første opdatering: 0,95 km på 5:00.',
        'Du fortsætter, og siden tæller ned til den næste.',
        'Efter 25 minutter ser dine tilskuere 4,81 km i 5:11 pr. km.',
        'De skal ikke gøre noget. Tallene skifter af sig selv.',
        'Færdig: 10 km på 50:30. Det ved dine tilskuere også.'
      ]
    },
    steps: {
      title: 'Klar i 5 trin',
      install: {
        title: 'Installer',
        text: 'Begge knapper åbner Connect IQ-butikken og giver dig den samme Tracker. Nogle få ure findes kun bag den ene, så hvis dit ikke er med, skal du bruge den anden knap. Vent derefter, til uret er synkroniseret.',
        alt: 'Appen går fra telefonen til uret.'
      },
      add: {
        title: 'Giv Tracker sin egen skærm',
        text: 'Vælg den ønskede aktivitet på uret, for eksempel Løb, og opret en dataskærm kun til Tracker med et enkelt felt:',
        note: 'Gør det samme for hver aktivitet, hvor du vil bruge Tracker. Navnene varierer lidt fra ur til ur. På en Instinct 2 skal du vælge layoutet med to felter.',
        alt: 'Urets menuer, den ene efter den anden, helt frem til Tracker Data Field.'
      },
      share: {
        title: 'Del dit Track ID',
        text: 'Åbn aktiviteten, og rul til skærmen med Tracker. Koden der er dit Track ID. Send den til dine tilskuere sammen med adressen <b>apps.mmendelson.com/tracker</b>. Den er den samme i alle aktiviteter, så det skal kun gøres én gang.',
        note: 'Vil du have et nyt? Åbn Tracker i Connect IQ-appen på telefonen, tryk på Indstillinger, og slå muligheden for at oprette et nyt Track ID til. Din næste aktivitet får det, og indstillingen slår sig selv fra igen, så du beholder det nye.',
        alt: 'Uret viser Track Id: 7K2QX. Koden går videre til en ven i en besked sammen med sidens adresse.'
      },
      follow: {
        title: 'Dine tilskuere skriver det ind',
        text: 'De åbner siden, skriver dit Track ID og trykker på <b>{track}</b>. Det er det hele. Derefter opdateres siden af sig selv hvert 5. minut.',
        note: 'Når du starter en aktivitet, kan der gå op til 10 minutter, før de første tal kommer frem.',
        alt: 'På siden skriver en ven 7K2QX og trykker på ”Følg”. Tallene fra aktiviteten kommer ind og skifter hvert 5. minut.'
      },
      go: {
        title: 'Kom i gang',
        text: 'Start aktiviteten, og tag telefonen med, forbundet med både uret og internettet. Det er telefonen, der sender dine tal.',
        note: 'Når du er færdig, så vent omkring 5 minutter, fra du stopper, til du gemmer, så dine tilskuere får de endelige tal. De kan se dem i op til 24 timer.',
        alt: 'Uret ruller fra en anden dataskærm til den med dit Track ID.'
      }
    },
    parts: {
      title: 'Hvad dine tilskuere ser',
      alt: 'Tallene på siden ved 4,81 km i eksemplet.',
      next: ['Næste opdatering', 'Hvor længe der går, før siden selv henter nye tal.'],
      clock: ['Tid på uret', 'Hvornår uret sendte tallene. Er du i en anden tidszone, er det din tid, ikke deres.'],
      elapsed: ['Forløbet tid', 'Hvor længe du har været i gang, uden pauserne.'],
      pace: ['Tempo og hastighed', 'Dit gennemsnit siden starten.'],
      dist: ['Distance', 'Så langt er du nået.'],
      heart: ['Puls', 'Dit gennemsnit siden starten.'],
      laps: ['Omgange', 'Den omgang, du er på. Hvis uret markerer en for hver km, er det også den km, du er på.'],
      status: ['Status', 'Om du er i gang, holder pause eller er færdig.'],
      note: 'Længere nede står der også, hvilket ur du har, og hvilken sport du dyrker.'
    }
  },
  'live-predictor-premium': {
    title: 'Hvordan bruger jeg Live Predictor Premium?',
    intro: 'Vælg op til 5 mål, som hver er en distance eller en tid. Skærmen viser din tid på hver distance og hvor langt du når på hver tid, ud fra hvordan det går indtil nu.',
    sports: 'Ikke kun til løb. Live Predictor Premium virker i alle aktiviteter, der måler distance, for eksempel cykling, gang eller vandring, med tempo eller hastighed på skærmen.',
    race: {
      label: 'Eksempel: 5 km, 30 minutter og 10 km i det samme løb',
      alt: 'Et ur med Live Predictor Premium ved 5,4 km på 28:06. 5 km er grøn, løbet på 26:10. Den forudsiger 5,77 km på 30 minutter og 52:02 for 10 km.',
      says: [
        'Du starter roligt. Fortsætter du sådan, tager 10 km omkring 53 minutter.',
        'Du sætter farten op til 4:50 pr. km, og alle tre bliver bedre.',
        'Dit første mål: 5 km på 26:10. Det bliver grønt og bliver stående.',
        'Det næste er en tid. Hvor langt når du på 30 minutter?',
        '5,79 km. Det er også klaret.',
        'Kun 10 km mangler, og tiden falder stadig.',
        '10 km på 50:20. Alle tre resultater bliver stående på skærmen.'
      ]
    },
    steps: {
      title: 'Klar i 4 trin',
      install: {
        title: 'Installer',
        text: 'Begge knapper åbner Connect IQ-butikken og giver dig den samme Live Predictor Premium. Nogle få ure findes kun bag den ene, så hvis dit ikke er med, skal du bruge den anden knap. Vent derefter, til uret er synkroniseret.',
        alt: 'Appen går fra telefonen til uret.'
      },
      targets: {
        title: 'Vælg dine mål',
        text: 'Åbn Live Predictor Premium i Connect IQ-appen på telefonen, og tryk på <b>Indstillinger</b>. Vælg, hvor mange mål du vil have, og skriv så hver distance i meter. Vil du hellere have en tid? Slå kontakten over den distance til, og skriv timer, minutter og sekunder.',
        note: 'Nogle ure kan have op til 3 mål. De fleste har også op til 3 påmindelser: med det antal minutter eller meter imellem, som du vælger, vibrerer uret og viser den besked, du har skrevet, for eksempel en påmindelse om at drikke. Her kan du også skifte fra tempo til hastighed.',
        alt: 'Indstillingerne på telefonen: 3 mål, nemlig 5000 meter, 30 minutter og 10000 meter.'
      },
      add: {
        title: 'Giv Live Predictor Premium sin egen skærm',
        text: 'Vælg den ønskede aktivitet på uret, for eksempel Løb, og opret en dataskærm kun til Live Predictor Premium med et enkelt felt:',
        note: 'Gør det samme for hver aktivitet, hvor du vil bruge Live Predictor Premium. Navnene varierer lidt fra ur til ur. På en Instinct 2 skal du vælge layoutet med to felter.',
        alt: 'Urets menuer, den ene efter den anden, helt frem til Live Predictor Premium.'
      },
      go: {
        title: 'Kom i gang',
        text: 'Start aktiviteten, og rul til skærmen med Live Predictor Premium. Prognoserne følger dig hele vejen.',
        alt: 'Uret skifter fra en anden dataskærm til den med Live Predictor Premium.'
      }
    },
    parts: {
      title: 'Hvad hvert tal fortæller dig',
      alt: 'Skærmen med Live Predictor Premium ved 5,4 km i eksemplet.',
      dist: ['Distance', 'Så langt er du nået.'],
      own: ['Dit tempo', 'Dit gennemsnit ({avg}). Grønt, når du er hurtigere end det lige nu, rødt, når du er langsommere. I indstillingerne kan du i stedet få vist dit tempo lige nu ({now}) eller begge på skift.'],
      reached: ['Et mål, du har nået', 'Det bliver grønt, og dit resultat bliver stående på skærmen.'],
      byTime: ['En tid, der kommer', 'Hvor langt du når på den tid, hvis du holder dit gennemsnitstempo.'],
      byDistance: ['En distance, der kommer', 'Din tid der, hvis du holder dit gennemsnitstempo.'],
      time: ['Tid', 'Din tid indtil nu.']
    }
  },
  'live-pace-speed-calculator': {
    title: 'Hvordan bruger jeg Live Pace Speed Calculator?',
    intro: 'Indstil op til 5 mål, hvert med en distance og en tid. Skærmen viser, hvilket tempo hvert mål kræver, fra hvor du er nu, og farven fortæller, om du er hurtig nok.',
    sports: 'Ikke kun til løb. Live Pace Speed Calculator virker i alle aktiviteter, der måler distance, for eksempel cykling, gang eller vandring, med tempo eller hastighed på skærmen.',
    race: {
      label: 'Eksempel: 5 km på 26:00 og 10 km på 52:00 eller måske endda 50:00',
      alt: 'Et ur med Live Pace Speed Calculator ved 7 km på 35:52. 5 km er grøn, løbet på 25:40. For 10 km på 52:00 kræver den 5:22 pr. km, med hvidt. For 10 km på 50:00 kræver den 4:42 pr. km, med rødt.',
      says: [
        'Du starter med 5:20 pr. km. Alle tre mål kræver mere, så de er røde.',
        'Du sætter farten op til 4:50. Nu er det nok til dem alle, og de bliver hvide.',
        '5 km på 25:40. Det første mål bliver grønt og viser din tid.',
        'Med 5:06 pr. km når du 52:00. Til 50:00 er det ikke nok.',
        'De 50 minutter er gået ved 9,77 km. Det mål bliver ved med at være rødt.',
        'Det andet kan stadig nås.',
        '10 km på 51:10. To mål ud af tre.'
      ]
    },
    steps: {
      title: 'Klar i 4 trin',
      install: {
        title: 'Installer',
        text: 'Begge knapper åbner Connect IQ-butikken og giver dig den samme Live Pace Speed Calculator. Nogle få ure findes kun bag den ene, så hvis dit ikke er med, skal du bruge den anden knap. Vent derefter, til uret er synkroniseret.',
        alt: 'Appen går fra telefonen til uret.'
      },
      goals: {
        title: 'Indstil dine mål',
        text: 'Åbn Live Pace Speed Calculator i Connect IQ-appen på telefonen, og tryk på <b>Indstillinger</b>. Vælg, hvor mange mål du vil have, højst 5, og giv hvert af dem en distance i meter og en tid i timer, minutter og sekunder.',
        note: 'To mål kan have den samme distance: en tid, du er sikker på, og en, du drømmer om. Her kan du også skifte fra tempo til hastighed.',
        alt: 'Indstillingerne på telefonen: 3 mål, nemlig 5000 meter på 26 minutter, 10000 meter på 52 minutter og 10000 meter på 50 minutter.'
      },
      add: {
        title: 'Giv Live Pace Speed Calculator sin egen skærm',
        text: 'Vælg den ønskede aktivitet på uret, for eksempel Løb, og opret en dataskærm kun til Live Pace Speed Calculator med et enkelt felt:',
        note: 'Gør det samme for hver aktivitet, hvor du vil bruge Live Pace Speed Calculator. Navnene varierer lidt fra ur til ur. På en Instinct 2 skal du vælge layoutet med to felter.',
        alt: 'Urets menuer, den ene efter den anden, helt frem til Live Pace Speed Calculator.'
      },
      go: {
        title: 'Kom i gang',
        text: 'Start aktiviteten, rul til skærmen med Live Pace Speed Calculator, og følg tempoet for det mål, du går efter.',
        alt: 'Uret skifter fra en anden dataskærm til den med Live Pace Speed Calculator.'
      }
    },
    parts: {
      title: 'Hvad hvert tal fortæller dig',
      alt: 'Skærmen med Live Pace Speed Calculator ved 7 km i eksemplet.',
      dist: ['Distance', 'Så langt er du nået.'],
      own: ['Dit tempo', 'Skifter mellem dit gennemsnit ({avg}) og dit tempo lige nu ({now}). Rødt, når du er langsommere end dit gennemsnit.'],
      reached: ['Et mål, du har nået', 'Det bliver grønt og viser din tid.'],
      enough: ['Et hvidt mål', 'Det tempo, det kræver herfra. Hvidt betyder, at du er hurtig nok lige nu. Linjen ovenover skifter mellem målets distance og tid.'],
      faster: ['Et rødt mål', 'Du skal være hurtigere, end du er nu. Går tiden, før du når frem, bliver det ved med at være rødt og viser, hvor langt du kom.'],
      time: ['Tid', 'Din tid indtil nu.']
    }
  },
  'football-matches': {
    title: 'Hvordan bruger jeg urskiven Football Matches?',
    intro: 'Vælg dine hold én gang, så viser uret deres næste kamp, stillingen live og hvem der scorede.',
    also: 'Følg klubber og landshold, op til 200 i alt.',
    race: {
      label: 'Eksempel: en kampdag',
      alt: 'Et ur med urskiven Football Matches kl. 17:40: Harbor 2–1 Oakvale, live, 86. minut, seneste mål af Costa.',
      slider: 'Tid',
      says: [
        'Før kampen ser du, hvem der spiller næste gang, og hvornår.',
        'En halv time før begynder nedtællingen.',
        'Kampen går i gang. Du får minuttet, stillingen og hvem der scorede.',
        'Pause.',
        'Anden halvleg. Stillingen opdateres cirka hvert 5. minut.',
        'Så er den slut, og slutresultatet bliver stående i omkring en halv time.',
        'Derefter kommer din næste kamp med det seneste resultat ovenover.'
      ]
    },
    steps: {
      title: 'Klar i 4 trin',
      install: {
        title: 'Installer',
        text: 'Begge knapper åbner Connect IQ-butikken og giver dig den samme urskive. Den gratis prøveversion findes til færre ure, så hvis dit ikke er med, skal du bruge den anden knap. Vent derefter, til uret er synkroniseret.',
        then: 'Vises den ikke på uret endnu, så vælg den der:',
        alt: 'Urskiven installeres på telefonen. Derefter synkroniserer uret og har den.'
      },
      code: {
        title: 'Få din kode',
        text: 'Den første gang viser uret en kode på 5 tegn. Hav telefonen i nærheden, forbundet med både uret og internettet. Det kan tage nogle minutter.',
        alt: 'Uret venter på sin kode og viser den så: ZA8MG.'
      },
      teams: {
        title: 'Vælg dine hold',
        text: 'Åbn {page} på telefonen eller computeren, skriv koden, og marker de hold, du følger. Hvis to af dem spiller samtidig, viser uret det, der står højest på din liste, så sæt dem i den rækkefølge, du vil.',
        note: 'Vil du skifte hold senere? Åbn den samme side, og skriv den samme kode. Har du den ikke længere, står den i appens indstillinger.',
        alt: 'På siden skrives koden, to hold markeres og sættes i rækkefølge, og så er det klaret.'
      },
      go: {
        title: 'Det var det',
        text: 'Inden for få minutter viser uret den næste kamp. På kampdage skifter det af sig selv, så der er ikke noget, du skal åbne eller starte.',
        note: 'Nyhederne kommer gennem telefonen, så hav den i nærheden og online.',
        alt: 'Koden på uret bliver afløst af den næste kamp: Harbor mod Oakvale, i dag kl. 16:00.'
      }
    },
    parts: {
      title: 'Hvad der er på skærmen',
      alt: 'Et ur med urskiven Football Matches under en kamp, med alt det, den viser.',
      date: ['Dato og klokkeslæt', 'Du kan tilføje sekunderne i indstillingerne.'],
      data: ['To af dine egne tal', 'Puls og batteri, indtil du vælger andre i indstillingerne.'],
      tag: ['Hvad der sker nu', '{live}, mens de spiller. I den halve time før står der {soon}.'],
      minute: ['Minuttet', 'Hvor langt kampen er, eller hvor længe der er, til den går i gang. Feltet er tomt, når der ikke er noget officielt minut, for eksempel i pausen.'],
      state: ['Turneringen', 'Og hvor langt kampen er. Før den står starttidspunktet her, og bagefter {end}.'],
      score: ['Stillingen', 'Hjemmeholdet står til venstre.'],
      goal: ['Seneste mål', 'Hvem der scorede og hvornår, hvis det er oplyst.']
    }
  },
  'route-silhouette': {
    title: 'Hvordan bruger jeg Route Silhouette?',
    intro: 'Tag ud at løbe, cykle eller vandre, så kommer tegningen af din rute på urskiven med distance, tempo og tid. Den kommer fra Strava, helt af sig selv.',
    also: 'Der er to versioner, en gratis og Premium. De sættes op på samme måde, så dette svar gælder for begge.',
    race: {
      label: 'Eksempel: fra din aktivitet til urskiven',
      alt: 'Et ur med Route Silhouette: tegningen af en rute i rødt, 8.20 km, tempo 5:30 og tid 45.06.',
      slider: 'Eksempel',
      says: [
        'Tag ud, som du plejer, og optag din aktivitet.',
        'Gem den, så bliver den sendt til Strava.',
        'Uret leder selv efter den. Det tager som regel et par minutter og højst en time.',
        'Der er den: din rute med distance, tempo og tid.'
      ]
    },
    versions: {
      title: 'Gratis eller Premium?',
      free: ['Den gratis', [
        'Din rute med distance, tempo eller hastighed og tid.',
        'Ét layout, og du vælger farverne.'
      ]],
      premium: ['Premium', [
        'Tre layouts, med eller uden et billede i baggrunden.',
        'Mere at vise: puls, batteri, skridt, næste høj- eller lavvande og andre tal fra din dag.',
        'Du vælger, hvilken aktivitet der bliver på skærmen, og hvad du ser af den.'
      ]],
      note: 'Det er to forskellige apps. Skifter du fra den ene til den anden, skal du hente en kode og forbinde Strava igen i den nye.'
    },
    steps: {
      title: 'Klar i 4 trin',
      install: {
        title: 'Installer',
        text: 'Den første knap er den gratis version. De to andre giver dig den samme Premium. Er dit ur ikke med på den med gratis prøveperiode, så brug den sidste. Vent derefter, til uret er synkroniseret.',
        then: 'Vises den ikke på uret endnu, så vælg den der:',
        free: 'Den gratis version.',
        trial: 'Premium. {h} timer gratis. Derefter bestemmer du selv.',
        buy: 'Premium. Med Garmins officielle betalingsløsning.',
        alt: 'Urskiven installeres på telefonen. Derefter synkroniserer uret og har den.'
      },
      code: {
        title: 'Få din kode',
        text: 'Den første gang beder uret om en kode og viser den inden for 5 minutter. Den er på 4 tegn. Hav telefonen i nærheden og online.',
        note: 'En kode gælder i en time. Derefter viser uret en ny, så brug altid den, der står på skærmen.',
        alt: 'Uret venter på sin kode og viser den så: K7P2.'
      },
      strava: {
        title: 'Forbind Strava',
        text: 'Åbn {page} på telefonen eller computeren, skriv koden, og tryk på <b>Next</b>. Log ind på Strava, lad felterne være markeret, og giv tilladelsen. Det er klaret, når der står <b>Paired Successfully</b>.',
        note: 'Dine aktiviteter skal selv komme over på Strava. Gør de ikke det endnu, så forbind først Strava i Garmin Connect-appen.',
        alt: 'På siden skrives koden. Derefter beder Strava om tilladelse, og uret er parret.'
      },
      go: {
        title: 'Vent på din rute',
        text: 'Din seneste aktivitet med GPS dukker op efter omkring 10 minutter. Derefter kommer alle nye af sig selv, som regel efter et par minutter og altid inden for en times tid.',
        alt: 'Urskiven uden data endnu og derefter med ruten, 8.20 km, tempo 5:30 og tid 45.06.'
      }
    },
    parts: {
      title: 'Hvad der er på skærmen',
      alt: 'Et ur med den gratis version af Route Silhouette, med alt det, den viser.',
      route: ['Din rute', 'Tegningen af din seneste aktivitet med et kort.'],
      dist: ['Distance', 'I kilometer eller miles.'],
      pace: ['Tempo', 'Dit gennemsnit. Du kan vise hastighed i stedet.'],
      time: ['Tid', 'Hvor længe du var i bevægelse, i minutter og sekunder. Med timer ser det sådan ud: 1:00.40.'],
      clock: ['Klokkeslæt og dato', 'Sekunderne kommer frem, når du løfter håndleddet.'],
      note: 'Dette er den gratis version. Premium viser det samme og mere til, i det layout, du vælger.'
    },
    trouble: {
      title: 'Hvis ruten ikke vises eller er for længe om det',
      intro: 'Tag dem en for en, og begynd med det nemmeste.',
      list: {
        map: ['Er aktiviteten på Strava, med et kort?', 'Det er der, uret henter den. En aktivitet uden kort, for eksempel på løbebånd, har ingen rute, så uret beholder den seneste, der havde en.'],
        phone: ['Er telefonen i nærheden?', 'Uret leder efter ruten gennem telefonen, og kun mens Route Silhouette er den urskive, du bruger. Tjek, at uret er forbundet, og at telefonen er online.'],
        hour: ['Er der gået en time?', 'Det tager som regel et par minutter, men det kan tage så længe.'],
        activity: ['Er Premium sat til at følge dine aktiviteter?', 'I indstillingerne skal <b>{activity}</b> stå på <b>{latest}</b>. Ellers bliver den på den, du har valgt.'],
        code: ['Står der en kode på 4 tegn på uret?', 'Så er Strava ikke forbundet. Åbn {page}, skriv den kode, der står på skærmen nu, og lad felterne være markeret i Strava.'],
        stopped: ['Virkede det før, men ikke nu?', 'Åbn {page}, og tryk på <b>Reconnect with Strava</b>. Det kræver ingen kode. Viser uret en ny, så skriv den der.'],
        kzl: ['Beder den om en kode fra kzl.io?', 'Det er en anden kode: Den gratis prøveperiode med Premium er slut. Se, [hvordan du løser et problem med et køb eller en gratis prøveperiode](#purchase-and-trial).'],
        help: ['Stadig ingenting?', 'Skriv til mig. Vælg muligheden for at rapportere et problem på appens side i Connect IQ-butikken, og skriv, hvilket ur du har.']
      }
    }
  },
  'which-data-field': {
    title: 'Hvilket datafelt skal jeg bruge?',
    has: 'Hvad de hver især er gode til, side om side',
    intro: 'Tag udgangspunkt i, hvad du gerne vil vide undervejs. De virker alle til alt, hvor der måles distance, ikke kun løb.',
    free: 'Gratis',
    when: 'Brug det, når',
    how: 'Sådan bruger du det',
    groups: {
      finish: 'Hvornår er jeg i mål?',
      pace: 'Hvor hurtig skal jeg være?',
      fans: 'Kan andre følge mig?'
    },
    apps: {
      'live-time-predictor': ['Din sluttid på op til 5 distancer på én gang, hvis du holder dit gennemsnitstempo.', 'du ikke går efter en bestemt tid, men bare vil se, hvor dagens tempo bringer dig hen.'],
      'live-predictor-premium': ['Det samme, og også hvor langt du når på en bestemt tid. Det kan vise hastighed og dit tempo lige nu.', 'dit mål er en tid, for eksempel en 12-minutters test eller en times cykling, eller når du gerne vil have de ekstra muligheder.'],
      pacer: ['Én distance og én tid, du går efter. Det viser, hvilket tempo du skal holde herfra, og hvor langt foran eller bagud du er.', 'du har ét mål: at komme i mål på en bestemt tid.'],
      'split-pacer-pro': ['Et slutmål og op til 4 delmål undervejs, hvert med sin egen tid eller sit eget tempo.', 'dit tempo skifter undervejs, for eksempel på en bakket rute, eller du har en plan for hver del.'],
      'live-pace-speed-calculator': ['Op til 5 mål side om side med det tempo, hvert af dem kræver. Du ser med det samme, hvilke du er hurtig nok til.', 'du har mere end ét mål i tankerne, for eksempel en sikker tid og en drømmetid.'],
      tracker: ['En side, hvor alle med din kode kan se din distance, din tid og dit tempo, opdateret hvert 5. minut.', 'familie og venner vil følge din aktivitet på afstand.']
    },
    notes: { finish: 'Live Predictor Premium kan alt det, Live Time Predictor kan, så du har kun brug for den ene af de to.' }
  },
  settings: {
    title: 'Hvad hver indstilling gør',
    intro: 'Åbn {name} i Connect IQ-appen på telefonen, og tryk på <b>Indstillinger</b>. Her står de i samme rækkefølge, med den værdi hver af dem har fra starten. En ændring gælder fra næste gang, du åbner aktiviteten på uret.',
    faceIntro: 'Åbn {name} i Connect IQ-appen på telefonen, og tryk på <b>Indstillinger</b>. På de fleste ure kan du også ændre dem direkte der: Hold MENU nede, vælg <b>{face}</b>, tryk på START og derefter på <b>{customize}</b>. Her står de i samme rækkefølge, med den værdi hver af dem har fra starten.',
    on: 'Til',
    off: 'Fra',
    upTo: { 3: 'Det samme for 2 og 3.', 4: 'Det samme for 2, 3 og 4.', 5: 'Det samme for 2, 3, 4 og 5.' },
    drink: 'Drik',
    same: {
      unit: 'Hvordan uret viser, hvor hurtig du er.',
      invert: 'Sort på hvidt i stedet for hvidt på sort.',
      heart: 'En farvet bue rundt om skærmen med din puls og din pulszone. Det er kun runde farveskærme, der har den.',
      window: 'Dit tempo lige nu er gennemsnittet af de seneste sekunder, og her vælger du, hvor mange. Flere sekunder gør det roligere, færre får det til at reagere hurtigere.',
      rotate: 'Nyttig, når du har flere mål, end der er plads til på skærmen. Når du har klaret alle dem, du kan se, giver det første plads til det næste på din liste.',
      count: 'Hvor mange du ser på én gang. Med færre bliver tallene større.',
      alert: 'Uret vibrerer og viser en besked med jævne mellemrum, for eksempel for at minde dig om at drikke. Du kan have op til 3.',
      message: 'Det, der står i påmindelsen. Det vises ved siden af ordet {time}, så hold det kort.',
      each: 'Om det næste tal er minutter eller meter.',
      every: 'Hvor tit påmindelsen kommer igen. I minutter er 15 hvert 15. minut. I meter er 5000 for hver 5 km.',
      lasts: 'Hvor mange sekunder beskeden bliver på skærmen.'
    },
    pacer: {
      distance: 'Hvor langt du skal, i meter. 10 km er 10000.',
      time: 'Den tid, du går efter. For 50 minutter er det 0, 50 og 0.',
      swap: 'Dit gennemsnitstempo og dit tempo lige nu skiftes på skærmen. Her vælger du, hvor mange sekunder hvert af dem vises.',
      summary: 'Når du gemmer aktiviteten, gemmer Garmin Connect også dit mål, din sluttid og dit gennemsnitstempo.',
      laps: 'Nyttig, når uret og skiltene på ruten ikke er enige. Tryk på Lap-knappen, når du passerer et skilt, så rundes din distance op til næste hele omgang. Slå automatiske omgange fra i aktiviteten, ellers gør de det samme.',
      near: 'Når denne også er slået til, runder Lap-knappen til den nærmeste hele omgang, op eller ned. Det hjælper, når urets distance er lidt foran skiltene.',
      lap: 'Hvor langt der er mellem skiltene. 1000 er et for hver kilometer.',
      countdown: 'Viser, hvor lang tid der er tilbage til den tid, du går efter, i stedet for den resterende distance.',
      note: 'Nogle ure har færre indstillinger. De ældste har kun distancen og tiden.'
    },
    'split-pacer-pro': {
      distance: 'Hvor langt du skal, i meter. 10 km er 10000.',
      usePace: 'Hvordan du angiver dit slutmål. Slået fra gælder tiden herunder. Slået til gælder tempoet.',
      time: 'Din ønskede sluttid, når målet er en tid. For 50 minutter er det 0, 50 og 0.',
      pace: 'Dit gennemsnitstempo pr. kilometer fra start til mål, når målet er et tempo.',
      count: 'Hvor mange delmål du vil have på vej mod målet. Med 0 er der kun slutmålet. Nogle ure kan højst have 2.',
      split: 'Hvor langt delmålet er fra starten, i meter. Sæt det nærmeste først.',
      splitUsePace: 'Hvordan du angiver dette delmål. Slået fra er det en tid. Slået til er det et tempo.',
      splitGoal: 'Hvornår du vil være der, altid regnet fra starten: en tid eller et gennemsnitstempo. Kun det, du valgte ovenfor, gælder.'
    },
    'live-time-predictor': {
      record: 'Garmin Connect gemmer en graf over hver prognose fra start til mål. Slå dette til for kun at gemme dine sluttider.',
      distance: 'Ved hvilken distance du vil kende din sluttid, i meter. 10 km er 10000. Bruger du ikke alle 5? Lad de andre være, som de er.',
      rotate: 'Nyttig, når du har flere distancer, end der er plads til på skærmen. Når du har klaret alle dem, du kan se, giver den første plads til den næste på din liste.'
    },
    tracker: {
      id: 'Den kode, du deler, den samme som på uret. Står der <b>undefined</b>, så åbn en aktivitet med Tracker én gang, og kom tilbage hertil.',
      newId: 'Din næste aktivitet får et nyt Track ID. Derefter slår indstillingen sig selv fra, så du beholder det nye.'
    },
    'live-predictor-premium': {
      record: 'Garmin Connect gemmer en graf over hver prognose fra start til mål. Slå dette til for kun at gemme dine slutresultater.',
      useTime: 'Hvad dette mål er. Slået fra er det en distance, og du ser, hvornår du er der. Slået til er det en tid, og du ser, hvor langt du når.',
      distance: 'Målet, når det er en distance. Det angives i meter, så 10 km er 10000.',
      time: 'Målet, når det er en tid. For en halv time er det 0, 30 og 0.',
      window: 'Dit tempo lige nu er gennemsnittet af de seneste sekunder, og her vælger du, hvor mange. Det afgør, om dit tempo bliver grønt eller rødt. Flere sekunder gør det roligere, færre får det til at reagere hurtigere.',
      after: 'Hvor mange sekunder der går, før graferne i Garmin Connect begynder. Fra starten er det 10 eller 60, alt efter hvilken knap du brugte til butikken.',
      mode: 'Hvad du ser som dit tempo: dit gennemsnit ({avg}), dit tempo lige nu ({now}) eller begge på skift.',
      swap: 'Når de to skiftes, hvor mange sekunder hvert af dem vises.',
      noTotal: 'Garmin Connect gemmer også en graf med din tid og distance sammen. Slå dette til for at udelade den.',
      nothing: 'Intet bliver sendt til Garmin Connect. På uret virker alt, som det plejer.',
      note: 'Nogle ure har færre indstillinger: op til 3 mål og ingen påmindelser.'
    },
    'football-matches': {
      code: 'Den kode, uret viste den første gang. Med den kan du skifte hold, når du vil, på {page}. Selve koden kan ikke ændres.',
      competition: 'Ligaen eller pokalturneringen, både for den næste kamp og for den, der spilles nu.',
      venue: 'Stadion for den næste kamp, når det er kendt.',
      kickoff: 'Hvornår din næste kamp begynder.',
      teams: 'Holdenes fulde navne. Slå det fra for at se deres tre bogstaver.',
      seconds: 'Viser sekunderne ved siden af klokkeslættet, så længe du kigger på uret.',
      format: 'Følg det, uret bruger, eller vis altid 24 timer eller AM og PM.',
      previous: 'Det seneste resultat bliver på skærmen over den næste kamp.',
      sides: 'De to tal under datoen. Vælg skridt, kalorier, vejret, næste høj- eller lavvande og andet. Listen afhænger af, hvad dit ur måler.',
      note: 'Mindre skærme har mindre plads, så nogle ure har ikke de fulde navne eller den forrige kamp.'
    },
    'route-silhouette': {
      title: 'Hvad hver indstilling i den gratis version gør',
      premium: 'Her er der ikke noget at indstille. Det er adressen på Premium-versionen i butikken.',
      seconds: 'Viser sekunderne ved siden af klokkeslættet, så længe du kigger på uret.',
      background: 'Farven bag det hele.',
      numbers: 'Farven på klokkeslættet, datoen og tallene.',
      route: 'Farven på tegningen.',
      units: 'Om distance, tempo og hastighed er i kilometer eller miles.',
      show: 'Hvilken af dem du ser ved siden af aktivitetens tid.'
    },
    'premium-route-silhouette': {
      title: 'Hvad hver indstilling i Premium gør',
      layout: 'Hvordan skærmen er inddelt.',
      activity: 'Hvilken aktivitet du ser. Altid den seneste, den, der er der nu, eller en, du vælger med et link.',
      link: 'Adressen på den aktivitet, du har valgt, til muligheden ovenfor. Indsæt linket til en af dine egne Strava-aktiviteter. Det kan kun gøres på telefonen.',
      fields: 'Hvad hvert tal ved siden af ruten viser. Det kan være om aktiviteten, som distance, tempo og tid, eller om din dag, som skridt, puls og næste høj- eller lavvande.',
      bottom: 'De tre tal nederst, fra den samme liste. Vælg <b>{none}</b> for at udelade et af dem.',
      separators: 'De tynde linjer mellem skærmens dele.',
      show: 'Hvilken af dem du ser, hvor der står <b>{paceSpeed}</b>.',
      seconds: 'Viser sekunderne ved siden af klokkeslættet, så længe du kigger på uret.',
      always: 'Hvad der bliver stående, når skærmen dæmpes, på ure med altid tændt skærm. Klokkeslættet er der altid.',
      route: 'Farven på tegningen.',
      numbers: 'Farven på klokkeslættet og tallene.',
      labels: 'Farven på de små ord, som {body}, og på enhederne.',
      accent: 'Farven på detaljerne, for eksempel datoen.',
      low: 'Til ure uden AMOLED-skærm. Når du ikke kigger på uret, kan du beholde hele urskiven eller kun ruten og klokkeslættet.',
      background: 'Billedet bag det hele. Dem, der begynder med Auto, skifter mellem dag og nat med solen.',
      note: 'Nogle ure har færre indstillinger. Billederne kræver for eksempel et ur med mere hukommelse.'
    },
    'live-pace-speed-calculator': {
      count: 'Hvor mange mål du ser på én gang. Med færre bliver tallene større. Fra starten er det 3 eller 5, alt efter hvilken knap du brugte til butikken.',
      goal: 'Et mål er en distance i meter og den tid, du vil klare den på.',
      rotate: 'Nyttig, når du har flere mål, end der er plads til på skærmen. Når du er færdig med alle dem, du kan se, giver det første plads til det næste på din liste.',
      window: 'Dit tempo lige nu er gennemsnittet af de seneste sekunder, og her vælger du, hvor mange. Det afgør, om et mål bliver hvidt eller rødt. Flere sekunder gør det roligere, færre får det til at reagere hurtigere.',
      swap: 'Hvor mange sekunder hver ting vises, når to skiftes: dit gennemsnit og dit tempo lige nu eller målets distance og tid.'
    }
  }
};
