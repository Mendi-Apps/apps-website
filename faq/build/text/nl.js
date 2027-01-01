/* The words of /faq/nl/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Veelgestelde vragen',
    description: 'Zo gebruik je de Garmin-apps van M. Mendelson, stap voor stap en met afbeeldingen.'
  },
  top: { pick: 'Kies een vraag en het antwoord verschijnt er direct onder.' },
  controls: { play: 'Afspelen', pause: 'Pauzeren', again: 'Opnieuw beginnen', distance: 'Afgelegde afstand' },
  groups: { apps: 'Alle apps', 'watch-faces': 'Wijzerplaten', 'data-fields': 'Gegevensvelden' },
  general: {
    'not-showing': {
      title: 'Ik heb een app geïnstalleerd, maar ik zie hem niet op mijn horloge. Wat nu?',
      has: 'Wijzerplaten, gegevensvelden en ‘IQ!’ op het scherm',
      intro: 'Na het installeren staat hij nog niet op je scherm. Eerst moet de app op je horloge komen, en daarna kies je waar je hem gebruikt.',
      cards: {
        sync: {
          title: 'Is hij op je horloge aangekomen?',
          text: 'Een app wacht op de volgende synchronisatie. Open de Connect IQ-app met je horloge in de buurt van je telefoon, tik op je apparaat en daarna op je wijzerplaten of je gegevensvelden. In die lijst hoort je app te staan.',
          note: 'Heb je meer dan één horloge? Kijk of daar het juiste is geselecteerd.',
          alt: 'De app wordt op de telefoon geïnstalleerd. Daarna synchroniseert het horloge en staat hij er ook op.'
        },
        face: {
          title: 'Een wijzerplaat: kies hem',
          text: 'Je ziet hem pas als je hem kiest als wijzerplaat van je horloge. Bij Route Silhouette gaat dat bijvoorbeeld zo:',
          note: 'Op sommige horloges passen maar een paar wijzerplaten. Misschien moet je er dan eerst een verwijderen.',
          alt: 'Op het horloge: houd MENU ingedrukt, open Wijzerplaat, ga naar Route Silhouette en kies Toepassen.'
        },
        field: {
          title: 'Een gegevensveld: geef het een scherm',
          text: 'Het is geen app die je opent. Het hoort bij een activiteit, op een scherm dat je zelf toevoegt. Bij Pacer gaat dat bijvoorbeeld zo:',
          note: 'Bij Garmin kun je maximaal 2 Connect IQ-gegevensvelden tegelijk gebruiken.',
          alt: 'Op het horloge: houd MENU ingedrukt, open de instellingen van een activiteit, voeg een gegevensscherm met 1 veld toe en kies Pacer.'
        },
        iq: {
          title: 'Er staat ‘IQ!’',
          text: 'Garmin laat dit zien als je horloge op een update wacht of als er iets misging in de app. Werk je horloge bij. Staat het er nog steeds, verwijder de app dan in de Connect IQ-app, synchroniseer, installeer hem opnieuw en synchroniseer nog een keer.',
          note: 'Is het teruggekomen? Laat het me weten: tik op de pagina van de app in de Connect IQ-winkel op de optie om een probleem te melden, en zet erbij welk horloge je hebt.',
          alt: 'Op het horloge staat IQ!. Na een update is de wijzerplaat er.'
        }
      },
      list: {
        empty: ['Hij staat er, maar zonder route of wedstrijd', 'Dan moet je horloge nog met Strava of met je teams worden verbonden. Zo doe je dat [bij Route Silhouette](#route-silhouette-trouble) en [bij Football Matches](#football-matches-code).'],
        asks: ['Hij staat er, maar vraagt om een code van kzl.io', 'De gratis proefperiode is voorbij. Lees [wat je kunt doen bij een aankoop of gratis proefperiode](#purchase-and-trial).']
      }
    },
    'look-and-options': {
      title: 'Hoe verander ik het uiterlijk en de opties van een app?',
      has: 'Op je telefoon, of direct op je horloge',
      intro: 'Op je telefoon kan het altijd. Wijzerplaten kun je op de meeste horloges ook direct op het horloge aanpassen.',
      start: 'START',
      customize: 'Aanpassen',
      cards: {
        phone: {
          title: 'Op je telefoon',
          text: 'Open de Connect IQ-app, tik op je apparaat en daarna op je wijzerplaten of je gegevensvelden. Kies de app, tik op <b>Instellingen</b>, verander wat je wilt en sla het op.',
          alt: 'Op de telefoon gaat de kleur van de route van rood naar wit. Daarna verandert die op het horloge.'
        },
        watch: {
          title: 'Direct op je horloge',
          text: 'Dit kan alleen bij wijzerplaten, op de meeste horloges:',
          note: 'Staat Aanpassen er niet bij, gebruik dan je telefoon.',
          alt: 'Op het horloge: houd MENU ingedrukt, open Wijzerplaat, druk op START, kies Aanpassen en maak de kleur van de route wit.'
        }
      },
      list: {
        same: ['Ik heb iets veranderd, maar er gebeurde niets', 'Sla je wijzigingen op voordat je de instellingen verlaat, en houd je telefoon in de buurt van het horloge. Een gegevensveld verandert zodra je de activiteit de volgende keer opent.'],
        each: ['Wat doet elke optie?', 'Dat staat aan het eind van het antwoord over elke app, een voor een:']
      }
    },
    'trial-or-not': {
      title: 'Welke knop in de winkel kies ik, ‘{try}’ of ‘{gpay}’?',
      has: 'Met een gratis proefperiode (Kiezel Pay) of zonder (Garmin Pay)',
      intro: 'Je krijgt met beide knoppen dezelfde app, en je betaalt maar één keer, zonder abonnement. Het verschil is wie de betaling regelt: Kiezel Pay of Garmin.',
      list: {
        trial: ['Gratis proefperiode', '{h} uur. Daarna beslis jij.', 'Die is er niet. Je betaalt en de app is van jou.'],
        where: ['Waar je betaalt', 'Op [kzl.io/code](https://kzl.io/code), op je telefoon of computer. De code die je daar invult, staat op je horloge.', 'In de Connect IQ-winkel zelf, met je Garmin-account.'],
        ways: ['Hoe je kunt betalen', 'Kaarten en PayPal, plus andere opties die per land verschillen. Hier heb je meer keuze.', 'Visa, Mastercard, American Express en Discover, in de landen waar Garmin apps verkoopt.'],
        memory: ['Horloges met weinig geheugen', 'In de app zit ook het deel dat je licentie regelt, en dat kost geheugen. Daarom kan hij op deze horloges iets eenvoudiger zijn, of er langs deze weg niet zijn.', 'De winkel regelt de licentie, dus de app heeft al het geheugen voor zichzelf. Daarom is hij er voor een paar horloges meer.'],
        again: ['Opnieuw installeren', 'Je betaalt niet twee keer. Ontgrendel hem op [kzl.io/unlock](https://kzl.io/unlock) met het e-mailadres waarmee je hebt betaald.', 'Je betaalt niet twee keer. Hij werkt op elk geschikt horloge in je Garmin-account.'],
        back: ['Geld terug', 'Binnen 30 dagen, via [de klantenservice van Kiezel Pay](https://kiezelpay.com/contact).', 'Binnen 48 uur, in de Connect IQ-app.']
      },
      notes: [
        'Garmin Pay is ook de naam van de dienst waarmee je in winkels contactloos met je horloge betaalt. Om een app te kopen heb je die niet op je horloge nodig.',
        'Twijfel je nog? Neem wat jou het beste uitkomt: de app is dezelfde. Staat jouw horloge niet op een van de twee pagina’s, probeer dan de andere. En heb je hem al gekocht, lees dan [wat je kunt doen bij een aankoop of gratis proefperiode](#purchase-and-trial).'
      ]
    },
    'purchase-and-trial': {
      title: 'Hoe los ik een probleem met een aankoop of gratis proefperiode op?',
      has: 'Codes, betalingen, bonnen en geld terug',
      intro: 'Zoek op wat er bij jou speelt. Sommige antwoorden hangen af van de knop die je in de winkel hebt gebruikt: ‘{try}’ loopt via Kiezel Pay en ‘{gpay}’ via Garmin.',
      list: {
        over: ['Op mijn horloge staat een code van kzl.io', 'Je {h} gratis uren zijn voorbij. Wil je de app houden, open dan [kzl.io/code](https://kzl.io/code), vul de code van je horloge in en betaal daar. Houd je horloge verbonden met je telefoon, dan wordt de app binnen 5 minuten vanzelf ontgrendeld. Wil je hem niet? Verwijder hem dan gewoon. Er wordt nooit automatisch iets afgeschreven.'],
        expired: ['De code werkt niet', 'Elke code is een uur geldig. Start je horloge opnieuw op voor een nieuwe, en kijk of je de code hebt ingevuld die nu op het scherm staat.'],
        other: ['Ik betaal liever op de andere manier', 'Installeer de app opnieuw met de andere knop in de winkel en verwijder de eerste. Hier zie je [de twee manieren naast elkaar](#trial-or-not).'],
        paid: ['Ik heb al betaald, maar hij vraagt nog steeds om een code', 'Open [kzl.io/unlock](https://kzl.io/unlock) en vul de code van je horloge in, met het e-mailadres waarmee je hebt betaald. Het moet precies hetzelfde adres zijn. Was het een bundel apps (bundle)? Lees [hoe je de apps eruit ontgrendelt](#bundle).'],
        none: ['Ik heb in de winkel betaald en geen code gekregen', 'Die heb je niet nodig. Met ‘{gpay}’ is de app meteen ontgrendeld. Laat Route Silhouette of Football Matches een code zien, dan gaat het niet om betalen: daarmee [verbind je Strava](#route-silhouette-strava) of [kies je je teams](#football-matches-teams).'],
        receipt: ['Ik zoek een eerdere aankoop of de bon ervan', 'Bij Kiezel Pay vind je die op [kiezelpay.com/purchase-history](https://kiezelpay.com/purchase-history). Bij Garmin open je de Connect IQ-app, tik je op je profielfoto en open je je aankoopgeschiedenis.'],
        back: ['Ik wil mijn geld terug', 'Bij Kiezel Pay schrijf je binnen 30 dagen naar [hun klantenservice](https://kiezelpay.com/contact). Bij Garmin heb je 48 uur: kies de app in je aankoopgeschiedenis, meld een probleem en vraag je geld terug.'],
        free: ['Welke apps zijn gratis?', '{free}. Daar valt niets te ontgrendelen.']
      }
    },
    bundle: {
      title: 'Ik heb een bundel apps (bundle) gekocht, maar mijn horloge vraagt nog steeds om te kopen. Wat nu?',
      has: 'Zo ontgrendel je elke app met je aankoop bij Kiezel Pay',
      intro: 'Je hoeft niets meer te betalen. Elke app uit de bundel heeft zijn eigen gratis proefperiode van {h} uur. Als die voorbij is, toont je horloge een code. Dan ontgrendel je de app, één keer maar, met de aankoop die je al hebt gedaan.',
      cards: {
        code: {
          title: 'Open het adres dat op je horloge staat',
          text: 'Dat is [kzl.io/code](https://kzl.io/code). Open het op je telefoon of computer.',
          alt: 'De gratis proefperiode van een app loopt af en het horloge toont het adres kzl.io/code en een code.'
        },
        choose: {
          title: 'Kies ‘Already Purchased’',
          text: 'Typ de code niet op deze eerste pagina, want die leidt naar een nieuwe aankoop. Tik op <b>Already Purchased</b> (al gekocht).',
          alt: 'Op de telefoon vraagt de pagina om een code en een vinger tikt op Already Purchased.'
        },
        unlock: {
          title: 'Typ je e-mailadres en de code',
          text: 'Gebruik het e-mailadres waarmee je de bundel hebt gekocht en de code die nu op je horloge staat. Tik daarna op <b>Unlock</b> (ontgrendelen).',
          alt: 'Op de telefoon zijn het e-mailadres en de code ingevuld en een vinger tikt op Unlock.'
        },
        open: {
          title: 'Wacht tot de app ontgrendeld is',
          text: 'Dat duurt hoogstens 5 minuten. Houd je horloge verbonden met je telefoon, en je telefoon met internet.',
          note: 'Staat de code er nog? Als het een gegevensveld is, sluit je de activiteit en open je die opnieuw.',
          alt: 'De code verdwijnt van het scherm van het horloge en de app is terug.'
        }
      },
      list: {
        each: ['Moet ik dit bij elke app doen?', 'Ja, bij elke app één keer, zodra hij erom vraagt. Het e-mailadres is altijd hetzelfde en de code is die van die app. Horen de apps die ik later uitbreng ook bij je bundel, dan gaat het bij die apps net zo.'],
        none: ['Een van de apps toont geen code', 'Dan hoef je niets te doen. De gratis proefperiode loopt nog, of de app is al ontgrendeld.'],
        expired: ['De pagina accepteert de code niet', 'Elke code is een uur geldig. Start je horloge opnieuw op om een nieuwe te krijgen.'],
        email: ['De pagina zegt dat ik niets heb gekocht', 'Controleer of het e-mailadres klopt met dat op het bewijs van je bundel, en of deze app erbij hoort. Klopt alles, schrijf dan naar de [klantenservice van Kiezel Pay](https://kiezelpay.com/contact).'],
        store: ['De winkel wil dat ik betaal voordat ik installeer', 'Dat is de versie ‘{gpay}’, die je aan Garmin betaalt. Jouw bundel is van Kiezel Pay: installeer de app met de knop ‘{try}’.']
      }
    },
    internet: {
      title: 'Waarom vraagt een app toestemming om internet te gebruiken?',
      has: 'Waar het voor is, en welke apps het niet nodig hebben',
      intro: 'Omdat hij iets nodig heeft wat niet op je horloge staat. De verbinding loopt via je telefoon, en er zijn maar drie redenen.',
      list: {
        license: ['Om je licentie te regelen', 'Elke app die je met ‘{try}’ installeert, heeft het nodig om de proefperiode bij te houden en zichzelf te ontgrendelen als je betaalt.'],
        data: ['Om iets van internet op te halen', 'Je route uit Strava, de stand van een wedstrijd of het volgende hoog- of laagwater op een wijzerplaat. Tracker laat via internet je activiteit zien aan wie jou volgt.'],
        usage: ['Om een paar gebruiksgegevens te sturen', 'Bijvoorbeeld op welk horloge de app staat. Lees [wat er wordt verzameld](#usage-data).'],
        offline: ['Sommige vragen er helemaal niet om', 'Met ‘{gpay}’ zijn dat {offline}.']
      }
    },
    'usage-data': {
      title: 'Verzamelen de apps gegevens over hoe ik ze gebruik?',
      has: 'Wat er wordt verzameld, en wat nooit',
      intro: 'Ja, een beetje: bijvoorbeeld het model van je horloge, de taal ervan, en het geboortejaar en geslacht uit je Garmin-profiel. Nooit je naam, je e-mailadres of je Garmin-account. Het wordt nooit verkocht of voor advertenties gebruikt. In het privacybeleid staat alles uitgelegd, ook hoe je de gegevens kunt laten verwijderen.',
      read: 'Lees het privacybeleid'
    }
  },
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
        text: 'Beide knoppen openen de Connect IQ-winkel en geven je dezelfde Pacer. De gratis proefversie is er voor minder horloges, dus staat dat van jou er niet bij, gebruik dan de andere knop. Wacht daarna tot je horloge is gesynchroniseerd.',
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
      hr: ['De gekleurde boog', 'Je hartslag en de zone waarin die zit, op de meeste ronde horloges met kleurenscherm. Je kunt de boog uitzetten in de instellingen.']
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
  },
  'live-time-predictor': {
    title: 'Hoe gebruik ik Live Time Predictor?',
    intro: 'Het toont je eindtijd voor maximaal 5 afstanden tegelijk, terwijl je nog onderweg bent. Wordt het vandaag een record? Je ziet het aankomen.',
    sports: 'Niet alleen voor hardlopen. Live Time Predictor werkt bij elke activiteit die afstand meet, zoals fietsen, wandelen of hiken.',
    race: {
      label: 'Voorbeeld: 10 km hardlopen, met een record van 52:00',
      alt: 'Een horloge met Live Time Predictor op 6 km, in 31:30. De 5 km is groen, gehaald in 26:30. De voorspelling: 52:30 voor 10 km, 1:18:45 voor 15 km, 1:50:45 voor 21,1 km en 3:41:31 voor 42,2 km.',
      says: [
        'Je begint rustig. Als je zo doorgaat, doe je ongeveer 55 minuten over 10 km.',
        'Je versnelt naar 5:00 per km en alle voorspellingen beginnen te zakken.',
        '5 km in 26:30. De regel wordt groen en je tijd blijft staan.',
        'De tijd voor 10 km blijft zakken. Nu zit je onder de 53 minuten.',
        '10 km in 52:00: precies je record.',
        'Ga zo door en het wordt een nieuw record.',
        '10 km in 51:30, je beste tijd ooit. De langere afstanden laten zien wat er met dit tempo in zit.'
      ]
    },
    steps: {
      title: 'In 4 stappen ingesteld',
      install: {
        title: 'Installeren',
        text: 'De knop opent de Connect IQ-winkel. Live Time Predictor is gratis. Wacht daarna tot je horloge is gesynchroniseerd.',
        alt: 'De app gaat van de telefoon naar het horloge.'
      },
      distances: {
        title: 'Kies je afstanden',
        text: 'Standaard staan 5, 10, 15, 21,1 en 42,2 km ingesteld. Is dat wat je wilt, sla deze stap dan over. Wil je ze veranderen, open dan Live Time Predictor op je telefoon in de Connect IQ-app en tik op <b>Instellingen</b>. Kies hoeveel afstanden je op het scherm wilt, maximaal 5, en vul elke afstand in meters in.',
        note: 'Je kunt ook maximaal 3 meldingen instellen: om de zoveel minuten of meters trilt je horloge en zie je het bericht dat je zelf hebt geschreven, bijvoorbeeld een herinnering om te drinken.',
        alt: 'De instellingen op de telefoon: 5 afstanden op het scherm, van 5000, 10000, 15000, 21097 en 42195 meter.'
      },
      add: {
        title: 'Geef Live Time Predictor een eigen scherm',
        text: 'Kies op je horloge de gewenste activiteit, bijvoorbeeld Hardlopen, en maak voor Live Time Predictor een eigen gegevensscherm met één veld:',
        note: 'Doe hetzelfde bij elke activiteit waarin je Live Time Predictor wilt gebruiken. De namen verschillen iets per horloge. Kies op een Instinct 2 de indeling met twee velden.',
        alt: 'De menu’s van het horloge, een voor een, tot aan Live Time Predictor.'
      },
      go: {
        title: 'Aan de slag',
        text: 'Start je activiteit en blader naar het scherm van Live Time Predictor. De voorspellingen blijven de hele weg bij je.',
        alt: 'Het horloge bladert van een ander gegevensscherm naar dat van Live Time Predictor.'
      }
    },
    parts: {
      title: 'Wat elk getal je vertelt',
      alt: 'Het scherm van Live Time Predictor op 6 km van het voorbeeld.',
      dist: ['Afstand', 'Hoe ver je al bent.'],
      own: ['Je gemiddelde tempo', 'Groen als je op dit moment sneller gaat dan je gemiddelde, rood als je langzamer gaat.'],
      reached: ['Een afstand die je hebt gehaald', 'Die wordt groen, en je tijd op dat punt blijft op het scherm.'],
      next: ['De afstanden die nog komen', 'Je tijd voor elke afstand als je je gemiddelde tempo vasthoudt.'],
      time: ['Tijd', 'Je tijd tot nu toe.']
    }
  },
  tracker: {
    title: 'Hoe gebruik ik Tracker Data Field?',
    intro: 'Familie en vrienden volgen je activiteit vanaf elke plek, op elke telefoon of computer. Ze hebben geen app of account nodig, alleen een pagina en jouw Track ID.',
    sports: 'Niet alleen voor hardlopen. Tracker werkt bij elke activiteit die afstand meet, zoals fietsen, wandelen of hiken.',
    race: {
      label: 'Voorbeeld: wat je fans zien terwijl jij 10 km hardloopt',
      alt: 'Een telefoon met de pagina die je fans openen, op 4,81 km van het voorbeeld: 25:00, gemiddeld tempo 5:11 per km, status ‘Bezig met opnemen’ en de volgende update over 5:00.',
      says: [
        'Je vertrekt. Elke 5 minuten stuurt je horloge je cijfers.',
        'De eerste update: 0,95 km in 5:00.',
        'Je gaat door, en de pagina telt af naar de volgende.',
        'Na 25 minuten zien je fans 4,81 km met 5:11 per km.',
        'Ze hoeven niets te doen. De cijfers veranderen vanzelf.',
        'Klaar: 10 km in 50:30. Je fans weten het ook al.'
      ]
    },
    steps: {
      title: 'In 5 stappen ingesteld',
      install: {
        title: 'Installeren',
        text: 'Beide knoppen openen de Connect IQ-winkel en geven je dezelfde Tracker. Een paar horloges staan maar bij één van de twee, dus staat dat van jou er niet bij, gebruik dan de andere knop. Wacht daarna tot je horloge is gesynchroniseerd.',
        alt: 'De app gaat van de telefoon naar het horloge.'
      },
      add: {
        title: 'Geef Tracker een eigen scherm',
        text: 'Kies op je horloge de gewenste activiteit, bijvoorbeeld Hardlopen, en maak voor Tracker een eigen gegevensscherm met één veld:',
        note: 'Doe hetzelfde bij elke activiteit waarin je Tracker wilt gebruiken. De namen verschillen iets per horloge. Kies op een Instinct 2 de indeling met twee velden.',
        alt: 'De menu’s van het horloge, een voor een, tot aan Tracker Data Field.'
      },
      share: {
        title: 'Deel je Track ID',
        text: 'Open de activiteit en blader naar het scherm van Tracker. De code die daar staat, is je Track ID. Stuur die naar je fans, samen met het adres <b>apps.mmendelson.com/tracker</b>. Hij blijft bij elke activiteit hetzelfde, dus je doet dit maar één keer.',
        note: 'Wil je een nieuwe? Open Tracker op je telefoon in de Connect IQ-app, tik op Instellingen en zet de optie aan om een nieuwe Track ID te maken. Je volgende activiteit krijgt die, en de optie gaat vanzelf weer uit, zodat de nieuwe blijft.',
        alt: 'Op het horloge staat Track Id: 7K2QX. De code gaat in een bericht naar een vriend, met het adres van de pagina.'
      },
      follow: {
        title: 'Je fans vullen hem in',
        text: 'Ze openen de pagina, vullen je Track ID in en tikken op <b>{track}</b>. Dat is alles. Vanaf dan wordt de pagina elke 5 minuten vanzelf bijgewerkt.',
        note: 'Als je een activiteit start, kan het tot 10 minuten duren voordat de eerste cijfers verschijnen.',
        alt: 'Op de pagina vult een vriend 7K2QX in en tikt op ‘Volgen’. De cijfers van de activiteit komen binnen en veranderen elke 5 minuten.'
      },
      go: {
        title: 'Aan de slag',
        text: 'Start je activiteit en neem je telefoon mee, verbonden met je horloge en met internet. Het is de telefoon die je cijfers verstuurt.',
        note: 'Wacht aan het eind ongeveer 5 minuten tussen stoppen en opslaan, zodat je fans je definitieve cijfers krijgen. Ze kunnen die tot 24 uur lang bekijken.',
        alt: 'Het horloge bladert van een ander gegevensscherm naar dat met de Track ID.'
      }
    },
    parts: {
      title: 'Wat je fans zien',
      alt: 'De cijfers op de pagina op 4,81 km van het voorbeeld.',
      next: ['Volgende update', 'Hoelang het duurt voordat de pagina vanzelf nieuwe cijfers toont.'],
      clock: ['Tijd op je horloge', 'Wanneer je horloge deze cijfers heeft verstuurd. Zit je in een andere tijdzone, dan is dit jouw tijd, niet die van hen.'],
      elapsed: ['Verstreken tijd', 'Hoelang je al bezig bent, zonder de pauzes.'],
      pace: ['Tempo en snelheid', 'Je gemiddelde sinds de start.'],
      dist: ['Afstand', 'Hoe ver je al bent.'],
      heart: ['Hartslag', 'Je gemiddelde sinds de start.'],
      laps: ['Ronden', 'De ronde waar je in zit. Markeert je horloge er een bij elke km, dan is het ook de km waar je in zit.'],
      status: ['Status', 'Of je bezig bent, pauzeert of klaar bent.'],
      note: 'Daaronder staat op de pagina ook welk horloge je hebt en welke sport je doet.'
    }
  },
  'live-predictor-premium': {
    title: 'Hoe gebruik ik Live Predictor Premium?',
    intro: 'Kies maximaal 5 doelen, elk een afstand of een tijd. Het scherm toont je tijd voor elke afstand en hoe ver je in elke tijd komt, op basis van hoe het tot nu toe gaat.',
    sports: 'Niet alleen voor hardlopen. Live Predictor Premium werkt bij elke activiteit die afstand meet, zoals fietsen, wandelen of hiken, met tempo of snelheid op het scherm.',
    race: {
      label: 'Voorbeeld: 5 km, 30 minuten en 10 km in dezelfde run',
      alt: 'Een horloge met Live Predictor Premium op 5,4 km, in 28:06. De 5 km is groen, gehaald in 26:10. De voorspelling: 5,77 km in 30 minuten en 52:02 voor 10 km.',
      says: [
        'Je begint rustig. Als je zo doorgaat, doe je ongeveer 53 minuten over 10 km.',
        'Je versnelt naar 4:50 per km, en alle drie worden beter.',
        'Je eerste doel: 5 km in 26:10. Het wordt groen en blijft staan.',
        'Het volgende is een tijd. Hoe ver kom je in 30 minuten?',
        '5,79 km. Dat doel is ook gehaald.',
        'Alleen de 10 km is nog over, en de tijd blijft zakken.',
        '10 km in 50:20. Alle drie de resultaten blijven op het scherm.'
      ]
    },
    steps: {
      title: 'In 4 stappen ingesteld',
      install: {
        title: 'Installeren',
        text: 'Beide knoppen openen de Connect IQ-winkel en geven je dezelfde Live Predictor Premium. Een paar horloges staan maar bij één van de twee, dus staat dat van jou er niet bij, gebruik dan de andere knop. Wacht daarna tot je horloge is gesynchroniseerd.',
        alt: 'De app gaat van de telefoon naar het horloge.'
      },
      targets: {
        title: 'Kies je doelen',
        text: 'Open Live Predictor Premium op je telefoon in de Connect IQ-app en tik op <b>Instellingen</b>. Kies hoeveel doelen je wilt en vul elke afstand in meters in. Liever een tijd? Zet de schakelaar boven die afstand aan en vul de uren, minuten en seconden in.',
        note: 'Op sommige horloges kun je maximaal 3 doelen instellen. De meeste hebben ook maximaal 3 meldingen: om de zoveel minuten of meters trilt je horloge en zie je het bericht dat je zelf hebt geschreven, bijvoorbeeld een herinnering om te drinken. Je kunt daar ook van tempo naar snelheid wisselen.',
        alt: 'De instellingen op de telefoon: 3 doelen, namelijk 5000 meter, 30 minuten en 10000 meter.'
      },
      add: {
        title: 'Geef Live Predictor Premium een eigen scherm',
        text: 'Kies op je horloge de gewenste activiteit, bijvoorbeeld Hardlopen, en maak voor Live Predictor Premium een eigen gegevensscherm met één veld:',
        note: 'Doe hetzelfde bij elke activiteit waarin je Live Predictor Premium wilt gebruiken. De namen verschillen iets per horloge. Kies op een Instinct 2 de indeling met twee velden.',
        alt: 'De menu’s van het horloge, een voor een, tot aan Live Predictor Premium.'
      },
      go: {
        title: 'Aan de slag',
        text: 'Start je activiteit en blader naar het scherm van Live Predictor Premium. De voorspellingen blijven de hele weg bij je.',
        alt: 'Het horloge bladert van een ander gegevensscherm naar dat van Live Predictor Premium.'
      }
    },
    parts: {
      title: 'Wat elk getal je vertelt',
      alt: 'Het scherm van Live Predictor Premium op 5,4 km van het voorbeeld.',
      dist: ['Afstand', 'Hoe ver je al bent.'],
      own: ['Jouw tempo', 'Je gemiddelde ({avg}). Groen als je op dit moment sneller gaat dan dat, rood als je langzamer gaat. In de instellingen kun je daar ook je tempo van dit moment ({now}) neerzetten, of beide om de beurt.'],
      reached: ['Een doel dat je hebt gehaald', 'Het wordt groen, en je resultaat blijft op het scherm.'],
      byTime: ['Een tijd die nog komt', 'Hoe ver je in die tijd komt als je je gemiddelde tempo vasthoudt.'],
      byDistance: ['Een afstand die nog komt', 'Je tijd voor die afstand als je je gemiddelde tempo vasthoudt.'],
      time: ['Tijd', 'Je tijd tot nu toe.']
    }
  },
  'live-pace-speed-calculator': {
    title: 'Hoe gebruik ik Live Pace Speed Calculator?',
    intro: 'Stel maximaal 5 doelen in, elk met een afstand en een tijd. Het scherm toont het tempo dat je vanaf hier voor elk doel nodig hebt, en de kleur zegt of je snel genoeg gaat.',
    sports: 'Niet alleen voor hardlopen. Live Pace Speed Calculator werkt bij elke activiteit die afstand meet, zoals fietsen, wandelen of hiken, met tempo of snelheid op het scherm.',
    race: {
      label: 'Voorbeeld: 5 km in 26:00, en 10 km in 52:00 of zelfs 50:00',
      alt: 'Een horloge met Live Pace Speed Calculator op 7 km, in 35:52. De 5 km is groen, gehaald in 25:40. Voor 10 km in 52:00 is 5:22 per km nodig, in wit. Voor 10 km in 50:00 is 4:42 per km nodig, in rood.',
      says: [
        'Je begint met 5:20 per km. Alle drie de doelen vragen meer, dus ze zijn rood.',
        'Je versnelt naar 4:50. Nu is het genoeg voor alle drie, en ze worden wit.',
        '5 km in 25:40. Het eerste doel wordt groen, met jouw tijd.',
        'Met 5:06 per km haal je de 52:00. Voor de 50:00 is het niet genoeg.',
        'De 50 minuten zijn om op 9,77 km. Dat doel blijft rood.',
        'Het andere kan nog.',
        '10 km in 51:10. Twee van de drie doelen gehaald.'
      ]
    },
    steps: {
      title: 'In 4 stappen ingesteld',
      install: {
        title: 'Installeren',
        text: 'Beide knoppen openen de Connect IQ-winkel en geven je dezelfde Live Pace Speed Calculator. Een paar horloges staan maar bij één van de twee, dus staat dat van jou er niet bij, gebruik dan de andere knop. Wacht daarna tot je horloge is gesynchroniseerd.',
        alt: 'De app gaat van de telefoon naar het horloge.'
      },
      goals: {
        title: 'Stel je doelen in',
        text: 'Open Live Pace Speed Calculator op je telefoon in de Connect IQ-app en tik op <b>Instellingen</b>. Kies hoeveel doelen je wilt, maximaal 5, en geef elk doel een afstand in meters en een tijd in uren, minuten en seconden.',
        note: 'Twee doelen mogen dezelfde afstand hebben: een tijd die je zeker haalt en een om van te dromen. Je kunt daar ook van tempo naar snelheid wisselen.',
        alt: 'De instellingen op de telefoon: 3 doelen, namelijk 5000 meter in 26 minuten, 10000 meter in 52 minuten en 10000 meter in 50 minuten.'
      },
      add: {
        title: 'Geef Live Pace Speed Calculator een eigen scherm',
        text: 'Kies op je horloge de gewenste activiteit, bijvoorbeeld Hardlopen, en maak voor Live Pace Speed Calculator een eigen gegevensscherm met één veld:',
        note: 'Doe hetzelfde bij elke activiteit waarin je Live Pace Speed Calculator wilt gebruiken. De namen verschillen iets per horloge. Kies op een Instinct 2 de indeling met twee velden.',
        alt: 'De menu’s van het horloge, een voor een, tot aan Live Pace Speed Calculator.'
      },
      go: {
        title: 'Aan de slag',
        text: 'Start je activiteit, blader naar het scherm van Live Pace Speed Calculator en volg het tempo van het doel dat je wilt halen.',
        alt: 'Het horloge bladert van een ander gegevensscherm naar dat van Live Pace Speed Calculator.'
      }
    },
    parts: {
      title: 'Wat elk getal je vertelt',
      alt: 'Het scherm van Live Pace Speed Calculator op 7 km van het voorbeeld.',
      dist: ['Afstand', 'Hoe ver je al bent.'],
      own: ['Jouw tempo', 'Wisselt tussen je gemiddelde ({avg}) en je tempo van dit moment ({now}). Rood als je langzamer gaat dan je gemiddelde.'],
      reached: ['Een doel dat je hebt gehaald', 'Het wordt groen en toont je tijd.'],
      enough: ['Een doel in wit', 'Het tempo dat je er vanaf hier voor nodig hebt. Wit betekent dat je nu snel genoeg gaat. De regel erboven wisselt tussen de afstand en de tijd van het doel.'],
      faster: ['Een doel in rood', 'Je moet sneller dan je nu gaat. Is de tijd om voordat je er bent, dan blijft het rood en zie je hoe ver je bent gekomen.'],
      time: ['Tijd', 'Je tijd tot nu toe.']
    }
  },
  'football-matches': {
    title: 'Hoe gebruik ik de wijzerplaat Football Matches?',
    intro: 'Kies één keer je teams, en je horloge toont hun volgende wedstrijd, de stand live en wie er scoorde.',
    also: 'Volg clubs en nationale teams, samen maximaal 200.',
    race: {
      label: 'Voorbeeld: een wedstrijddag',
      alt: 'Een horloge met de wijzerplaat Football Matches om 17:40: Harbor 2–1 Oakvale, live, 86e minuut, laatste doelpunt van Costa.',
      slider: 'Tijd',
      says: [
        'Voor de wedstrijd zie je wie er als volgende speelt, en wanneer.',
        'Een half uur van tevoren begint het aftellen.',
        'Aftrap. Je ziet de minuut, de stand en wie er scoorde.',
        'Rust.',
        'Tweede helft. De stand wordt ongeveer elke 5 minuten bijgewerkt.',
        'Afgelopen, en de eindstand blijft nog ongeveer een half uur staan.',
        'Daarna komt je volgende wedstrijd, met de laatste uitslag erboven.'
      ]
    },
    steps: {
      title: 'In 4 stappen ingesteld',
      install: {
        title: 'Installeren',
        text: 'Beide knoppen openen de Connect IQ-winkel en geven je dezelfde wijzerplaat. De gratis proefversie is er voor minder horloges, dus staat dat van jou er niet bij, gebruik dan de andere knop. Wacht daarna tot je horloge is gesynchroniseerd.',
        then: 'Staat hij nog niet op het scherm van je horloge, kies hem dan daar:',
        alt: 'Op de telefoon wordt de wijzerplaat geïnstalleerd. Daarna synchroniseert het horloge en staat hij er ook op.'
      },
      code: {
        title: 'Haal je code op',
        text: 'De eerste keer toont je horloge een code van 5 tekens. Houd je telefoon in de buurt, verbonden met je horloge en met internet. Het kan een paar minuten duren.',
        alt: 'Het horloge wacht op de code en toont die dan: ZA8MG.'
      },
      teams: {
        title: 'Kies je teams',
        text: 'Open {page} op je telefoon of computer, vul de code in en vink de teams aan die je volgt. Spelen er twee tegelijk, dan toont je horloge het team dat hoger in je lijst staat, dus zet ze in de volgorde die jij wilt.',
        note: 'Later andere teams kiezen? Open dezelfde pagina en vul dezelfde code in. Heb je die niet meer, dan vind je hem in de instellingen van de app.',
        alt: 'Op de pagina wordt de code ingevuld, worden twee teams aangevinkt en op volgorde gezet, en het is klaar.'
      },
      go: {
        title: 'Dat is alles',
        text: 'Binnen een paar minuten toont je horloge de volgende wedstrijd. Op wedstrijddagen verandert hij vanzelf, dus je hoeft niets te openen of te starten.',
        note: 'Het nieuws komt via je telefoon, dus houd die in de buurt en online.',
        alt: 'De code op het horloge maakt plaats voor de volgende wedstrijd: Harbor tegen Oakvale, vandaag om 16:00.'
      }
    },
    parts: {
      title: 'Wat er op het scherm staat',
      alt: 'Een horloge met de wijzerplaat Football Matches tijdens een wedstrijd, met alles wat hij toont.',
      date: ['De datum en de tijd', 'In de instellingen kun je de seconden toevoegen.'],
      data: ['Twee cijfers van jou', 'Hartslag en batterij, tot je in de instellingen andere kiest.'],
      tag: ['Wat er gebeurt', '{live} zolang er wordt gespeeld. In het half uur ervoor staat er {soon}.'],
      minute: ['De minuut', 'Hoelang de wedstrijd bezig is, of hoelang het nog duurt tot de aftrap. Het blijft leeg als er geen officiële minuut is, zoals in de rust.'],
      state: ['De competitie', 'En de fase van de wedstrijd. Ervoor staat er de tijd van de aftrap, en erna {end}.'],
      score: ['De stand', 'De thuisploeg staat links.'],
      goal: ['Het laatste doelpunt', 'Wie er scoorde en wanneer, als dat bekend is.']
    }
  },
  'route-silhouette': {
    title: 'Hoe gebruik ik Route Silhouette?',
    intro: 'Ga hardlopen, fietsen of wandelen, en de tekening van je route komt op je wijzerplaat, met afstand, tempo en tijd. Dat gaat vanzelf, via Strava.',
    also: 'Er zijn twee versies: een gratis en Premium. Je stelt ze op dezelfde manier in, dus dit antwoord geldt voor allebei.',
    race: {
      label: 'Voorbeeld: van je activiteit naar je wijzerplaat',
      alt: 'Een horloge met Route Silhouette: de tekening van een route in rood, 8.20 km, tempo 5:30 en tijd 45.06.',
      slider: 'Voorbeeld',
      says: [
        'Ga zoals altijd op pad en neem je activiteit op.',
        'Sla hem op, en hij gaat naar Strava.',
        'Je horloge zoekt hem vanzelf op. Meestal duurt dat een paar minuten, en hooguit een uur.',
        'Daar is hij: je route, met afstand, tempo en tijd.'
      ]
    },
    versions: {
      title: 'Gratis of Premium?',
      free: ['De gratis versie', [
        'Je route, met de afstand, het tempo of de snelheid, en de tijd.',
        'Eén indeling, en jij kiest de kleuren.'
      ]],
      premium: ['Premium', [
        'Drie indelingen, met of zonder afbeelding op de achtergrond.',
        'Meer om te tonen: hartslag, batterij, stappen, het volgende hoog- of laagwater en andere cijfers van je dag.',
        'Jij kiest welke activiteit op het scherm blijft en wat je ervan ziet.'
      ]],
      note: 'Het zijn twee aparte apps. Stap je over van de ene naar de andere, haal dan in de nieuwe een code op en verbind Strava opnieuw.'
    },
    steps: {
      title: 'In 4 stappen ingesteld',
      install: {
        title: 'Installeren',
        text: 'De eerste knop is de gratis versie. De andere twee geven je dezelfde Premium. Staat jouw horloge niet bij de knop met de gratis proefperiode, gebruik dan de laatste. Wacht daarna tot je horloge is gesynchroniseerd.',
        then: 'Staat hij nog niet op het scherm van je horloge, kies hem dan daar:',
        free: 'De gratis versie.',
        trial: 'Premium. {h} uur gratis. Daarna beslis jij.',
        buy: 'Premium. Via het officiële betaalsysteem van Garmin.',
        alt: 'Op de telefoon wordt de wijzerplaat geïnstalleerd. Daarna synchroniseert het horloge en staat hij er ook op.'
      },
      code: {
        title: 'Haal je code op',
        text: 'De eerste keer vraagt je horloge een code aan en toont die binnen 5 minuten. Hij heeft 4 tekens. Houd je telefoon in de buurt en online.',
        note: 'Een code is een uur geldig. Daarna toont je horloge een nieuwe, dus gebruik altijd de code die op het scherm staat.',
        alt: 'Het horloge wacht op de code en toont die dan: K7P2.'
      },
      strava: {
        title: 'Verbind Strava',
        text: 'Open {page} op je telefoon of computer, vul de code in en tik op <b>Next</b>. Log in bij Strava, laat de vinkjes staan en geef toestemming. Je bent klaar als er <b>Paired Successfully</b> staat.',
        note: 'Je activiteiten moeten vanzelf bij Strava terechtkomen. Gebeurt dat nog niet, verbind Strava dan eerst in de Garmin Connect-app.',
        alt: 'Op de pagina wordt de code ingevuld. Daarna vraagt Strava om toestemming en is het horloge gekoppeld.'
      },
      go: {
        title: 'Wacht op je route',
        text: 'Je laatste activiteit met gps verschijnt na ongeveer 10 minuten. Vanaf dan komt elke nieuwe er vanzelf bij, meestal binnen een paar minuten en altijd binnen ongeveer een uur.',
        alt: 'De wijzerplaat nog zonder gegevens, en daarna met de route, 8.20 km, tempo 5:30 en tijd 45.06.'
      }
    },
    parts: {
      title: 'Wat er op het scherm staat',
      alt: 'Een horloge met de gratis versie van Route Silhouette, met alles wat hij toont.',
      route: ['Je route', 'De tekening van je laatste activiteit met een kaart.'],
      dist: ['Afstand', 'In kilometers of mijlen.'],
      pace: ['Tempo', 'Je gemiddelde. Je kunt ook de snelheid laten zien.'],
      time: ['Tijd', 'Hoelang je in beweging was, in minuten en seconden. Met uren ziet het er zo uit: 1:00.40.'],
      clock: ['De tijd en de datum', 'De seconden verschijnen als je je pols optilt.'],
      note: 'Dit is de gratis versie. Premium toont hetzelfde en meer, in de indeling die jij kiest.'
    },
    trouble: {
      title: 'Als de route niet verschijnt of te lang duurt',
      intro: 'Loop alles een voor een na, te beginnen met het eenvoudigste.',
      list: {
        map: ['Staat de activiteit op Strava, met een kaart?', 'Daar haalt je horloge hem vandaan. Een activiteit zonder kaart, zoals op de loopband, heeft geen route, dus dan houdt het horloge de laatste die er wel een had.'],
        phone: ['Is je telefoon in de buurt?', 'Je horloge zoekt de route via je telefoon, en alleen zolang Route Silhouette de wijzerplaat is die je gebruikt. Kijk of het horloge verbonden is en de telefoon online is.'],
        hour: ['Is er al een uur voorbij?', 'Meestal duurt het een paar minuten, maar zo lang kan het duren.'],
        activity: ['Heb je Premium zo ingesteld dat het je activiteiten volgt?', 'In de instellingen moet <b>{activity}</b> op <b>{latest}</b> staan. Anders blijft de activiteit staan die je hebt gekozen.'],
        code: ['Staat er een code van 4 tekens op het horloge?', 'Dan is Strava niet verbonden. Open {page}, vul de code in die nu op het scherm staat en laat in Strava de vinkjes staan.'],
        stopped: ['Werkte het, en daarna niet meer?', 'Open {page} en tik op <b>Reconnect with Strava</b>. Daar heb je geen code voor nodig. Toont je horloge een nieuwe, vul die dan daar in.'],
        kzl: ['Vraagt hij om een code van kzl.io?', 'Dat is een andere code: je gratis proefperiode van Premium is voorbij. Lees [wat je kunt doen bij een aankoop of gratis proefperiode](#purchase-and-trial).'],
        help: ['Nog steeds niets?', 'Schrijf me. Tik op de pagina van de app in de Connect IQ-winkel op de optie om een probleem te melden, en zet erbij welk horloge je hebt.']
      }
    }
  },
  'which-data-field': {
    title: 'Welk gegevensveld past bij mij?',
    has: 'Waar elk veld voor is, naast elkaar',
    intro: 'Bedenk eerst wat je tijdens je activiteit wilt weten. Ze werken allemaal bij alles waarbij afstand wordt gemeten, niet alleen bij hardlopen.',
    free: 'Gratis',
    when: 'Handig als',
    how: 'Zo gebruik je het',
    groups: {
      finish: 'Wanneer ben ik er?',
      pace: 'Hoe snel moet ik gaan?',
      fans: 'Kunnen anderen mij volgen?'
    },
    apps: {
      'live-time-predictor': ['Je eindtijd voor maximaal 5 afstanden tegelijk, als je je gemiddelde tempo vasthoudt.', 'je geen streeftijd hebt en gewoon wilt zien waar je tempo van vandaag je brengt.'],
      'live-predictor-premium': ['Hetzelfde, plus hoe ver je in een vaste tijd komt. Het kan ook je snelheid tonen, en je tempo van dit moment.', 'je doel een tijd is, zoals een test van 12 minuten of een uur fietsen, of als je die extra’s wilt.'],
      pacer: ['Eén afstand en één streeftijd. Je ziet het tempo dat je vanaf hier nodig hebt en hoeveel je voor of achter ligt.', 'je één doel hebt: binnen een bepaalde tijd finishen.'],
      'split-pacer-pro': ['Een doel voor de finish en maximaal 4 tussenpunten onderweg, elk met een eigen tijd of tempo.', 'je tempo onderweg verandert, zoals op een heuvelachtig parcours, of als je voor elk deel een plan hebt.'],
      'live-pace-speed-calculator': ['Maximaal 5 doelen naast elkaar, elk met het tempo dat je ervoor nodig hebt. Je ziet in één oogopslag voor welke je snel genoeg gaat.', 'je meer dan één doel in je hoofd hebt, zoals een veilige tijd en een droomtijd.'],
      tracker: ['Een pagina waarop iedereen met jouw code je afstand, tijd en tempo ziet, elke 5 minuten bijgewerkt.', 'familie en vrienden je activiteit op afstand willen volgen.']
    },
    notes: { finish: 'Live Predictor Premium doet alles wat Live Time Predictor doet, dus je hebt maar een van de twee nodig.' }
  },
  settings: {
    title: 'Wat elke instelling doet',
    intro: 'Open {name} op je telefoon in de Connect IQ-app en tik op <b>Instellingen</b>. Hier staan ze in dezelfde volgorde, met de waarde die standaard is ingesteld. Een wijziging geldt vanaf de volgende keer dat je de activiteit op je horloge opent.',
    faceIntro: 'Open {name} op je telefoon in de Connect IQ-app en tik op <b>Instellingen</b>. Op de meeste horloges kun je ze ook daar veranderen: houd MENU ingedrukt, kies <b>{face}</b>, druk op START en kies daarna <b>{customize}</b>. Hier staan ze in dezelfde volgorde, met de waarde die standaard is ingesteld.',
    on: 'Aan',
    off: 'Uit',
    upTo: { 3: 'Hetzelfde voor 2 en 3.', 4: 'Hetzelfde voor 2, 3 en 4.', 5: 'Hetzelfde voor 2, 3, 4 en 5.' },
    drink: 'Drinken',
    same: {
      unit: 'Hoe je horloge laat zien hoe snel je gaat.',
      invert: 'Zwart op wit, in plaats van wit op zwart.',
      heart: 'Een gekleurde boog langs de rand van het scherm, met je hartslag en de zone waarin die zit. Alleen ronde kleurenschermen hebben hem.',
      window: 'Je tempo van dit moment is het gemiddelde van de laatste seconden, en hier kies je hoeveel dat er zijn. Met meer seconden is het rustiger, met minder reageert het sneller.',
      rotate: 'Handig als je meer doelen hebt dan er op het scherm passen. Heb je alle doelen gehaald die je ziet, dan maakt het eerste plaats voor het volgende op je lijst.',
      count: 'Hoeveel je er tegelijk ziet. Met minder worden de cijfers groter.',
      alert: 'Je horloge trilt en toont regelmatig een bericht, bijvoorbeeld om je eraan te herinneren te drinken. Je kunt er maximaal 3 instellen.',
      message: 'Wat er in de melding staat. Die verschijnt naast het woord {time}, dus houd het kort.',
      each: 'Of het volgende getal minuten of meters telt.',
      every: 'Hoe vaak de melding terugkomt. In minuten betekent 15 elke 15 minuten. In meters betekent 5000 elke 5 km.',
      lasts: 'Hoeveel seconden het bericht op het scherm blijft.'
    },
    pacer: {
      distance: 'Hoe ver je gaat, in meters. 10 km is 10000.',
      time: 'Je streeftijd. Voor 50 minuten vul je 0, 50 en 0 in.',
      swap: 'Je gemiddelde tempo en je tempo van dit moment wisselen elkaar af op het scherm. Hier kies je hoeveel seconden elk blijft staan.',
      summary: 'Als je de activiteit opslaat, bewaart Garmin Connect je doel, je eindtijd en je gemiddelde tempo erbij.',
      laps: 'Handig als je horloge en de borden langs het parcours niet overeenkomen. Druk op de Lap-knop als je een bord passeert, en je afstand springt naar de volgende volle ronde. Zet automatische ronden uit in de activiteit, want die doen hetzelfde.',
      near: 'Staat dit ook aan, dan brengt de Lap-knop je naar de dichtstbijzijnde volle ronde, naar boven of naar beneden. Dat helpt als je horloge iets voorloopt op de borden.',
      lap: 'Hoe ver de borden uit elkaar staan. 1000 betekent elke kilometer een bord.',
      countdown: 'Toont de tijd die er nog over is tot je streeftijd, in plaats van de resterende afstand.',
      note: 'Sommige horloges hebben minder instellingen. De oudste hebben alleen de afstand en de tijd.'
    },
    'split-pacer-pro': {
      distance: 'Hoe ver je gaat, in meters. 10 km is 10000.',
      usePace: 'Hoe je je doel voor de finish instelt. Uit: met de tijd hieronder. Aan: met het tempo.',
      time: 'Je streeftijd, als je voor tijd kiest. Voor 50 minuten vul je 0, 50 en 0 in.',
      pace: 'Je gemiddelde tempo per kilometer van start tot finish, als je voor tempo kiest.',
      count: 'Hoeveel tussenpunten je wilt op weg naar de finish. Met 0 is er alleen de finish. Op sommige horloges kun je er maximaal 2 instellen.',
      split: 'Hoe ver het tussenpunt van de start ligt, in meters. Zet het dichtstbijzijnde eerst.',
      splitUsePace: 'Hoe je het doel voor dit tussenpunt instelt. Uit: met een tijd. Aan: met een tempo.',
      splitGoal: 'Wanneer je daar wilt zijn, altijd geteld vanaf de start: een tijd of een gemiddeld tempo. Alleen wat je hierboven hebt gekozen, telt.'
    },
    'live-time-predictor': {
      record: 'Garmin Connect bewaart van elke voorspelling een grafiek, van start tot finish. Zet dit aan om alleen je eindtijden te bewaren.',
      distance: 'De afstand waarvan je je eindtijd wilt weten, in meters. 10 km is 10000. Gebruik je ze niet alle 5? Laat de andere zoals ze zijn.',
      rotate: 'Handig als je meer afstanden hebt dan er op het scherm passen. Heb je alle afstanden gehaald die je ziet, dan maakt de eerste plaats voor de volgende op je lijst.'
    },
    tracker: {
      id: 'De code die je deelt, dezelfde als op je horloge. Staat er <b>undefined</b>, open dan één keer een activiteit met Tracker en kom terug.',
      newId: 'Je volgende activiteit krijgt een nieuwe Track ID. Daarna gaat deze optie vanzelf uit, zodat de nieuwe blijft.'
    },
    'live-predictor-premium': {
      record: 'Garmin Connect bewaart van elke voorspelling een grafiek, van start tot finish. Zet dit aan om alleen je eindresultaten te bewaren.',
      useTime: 'Wat voor doel dit is. Uit: een afstand, en je ziet wanneer je er bent. Aan: een tijd, en je ziet hoe ver je komt.',
      distance: 'Het doel, als het een afstand is. Die vul je in meters in, dus 10 km is 10000.',
      time: 'Het doel, als het een tijd is. Voor een half uur vul je 0, 30 en 0 in.',
      window: 'Je tempo van dit moment is het gemiddelde van de laatste seconden, en hier kies je hoeveel dat er zijn. Dit bepaalt of je tempo groen of rood is. Met meer seconden is het rustiger, met minder reageert het sneller.',
      after: 'Hoeveel seconden het duurt voordat de grafieken in Garmin Connect beginnen. Standaard is dat 10 of 60, afhankelijk van de knop die je in de winkel hebt gebruikt.',
      mode: 'Wat je als je tempo ziet: je gemiddelde ({avg}), je tempo van dit moment ({now}) of beide om de beurt.',
      swap: 'Hoeveel seconden elk blijft staan als ze elkaar afwisselen.',
      noTotal: 'Garmin Connect bewaart ook een grafiek met je tijd en afstand samen. Zet dit aan om die weg te laten.',
      nothing: 'Er gaat niets naar Garmin Connect. Op je horloge werkt alles hetzelfde.',
      note: 'Sommige horloges hebben minder instellingen: maximaal 3 doelen en geen meldingen.'
    },
    'football-matches': {
      code: 'De code die je horloge de eerste keer liet zien. Daarmee kun je je teams veranderen wanneer je wilt, op {page}. De code zelf kun je niet veranderen.',
      competition: 'De competitie of beker, bij de volgende wedstrijd en bij de wedstrijd die bezig is.',
      venue: 'Het stadion van de volgende wedstrijd, als dat bekend is.',
      kickoff: 'Wanneer je volgende wedstrijd begint.',
      teams: 'De volledige namen van de teams. Zet dit uit om alleen hun drie letters te zien.',
      seconds: 'Toont de seconden naast de tijd, zolang je kijkt.',
      format: 'Volg wat je horloge gebruikt, of toon altijd 24 uur of AM en PM.',
      previous: 'De laatste uitslag blijft op het scherm, boven de volgende wedstrijd.',
      sides: 'De twee cijfers onder de datum. Kies stappen, calorieën, het weer, het volgende hoog- of laagwater en meer. De lijst hangt af van wat je horloge meet.',
      note: 'Kleinere schermen hebben minder ruimte, dus sommige horloges hebben de volledige namen of de vorige wedstrijd niet.'
    },
    'route-silhouette': {
      title: 'Wat elke instelling van de gratis versie doet',
      premium: 'Hier hoef je niets in te stellen. Het is het adres van de Premium-versie in de winkel.',
      seconds: 'Toont de seconden naast de tijd, zolang je kijkt.',
      background: 'De kleur achter alles.',
      numbers: 'De kleur van de tijd, de datum en de cijfers.',
      route: 'De kleur van de tekening.',
      units: 'Of de afstand, het tempo en de snelheid in kilometers of mijlen zijn.',
      show: 'Welke van de twee je naast de tijd van je activiteit ziet.'
    },
    'premium-route-silhouette': {
      title: 'Wat elke instelling van Premium doet',
      layout: 'Hoe het scherm is ingedeeld.',
      activity: 'Welke activiteit je ziet. Volg altijd de laatste, blijf bij de activiteit die er nu staat, of toon er een die je met een link kiest.',
      link: 'Het adres van de activiteit die je hebt gekozen, voor de optie hierboven. Plak de link van een van je eigen activiteiten op Strava. Dit kan alleen op de telefoon.',
      fields: 'Wat elk cijfer naast de route toont. Het kan over de activiteit gaan, zoals afstand, tempo en tijd, of over je dag, zoals stappen, hartslag en het volgende hoog- of laagwater.',
      bottom: 'De drie cijfers onderaan, uit dezelfde lijst. Kies <b>{none}</b> om er een weg te laten.',
      separators: 'De dunne lijnen tussen de delen van het scherm.',
      show: 'Welke van de twee je ziet waar <b>{paceSpeed}</b> staat.',
      seconds: 'Toont de seconden naast de tijd, zolang je kijkt.',
      always: 'Wat er blijft staan als het scherm dimt, op horloges met een scherm dat altijd aan blijft. De tijd staat er altijd.',
      route: 'De kleur van de tekening.',
      numbers: 'De kleur van de tijd en de cijfers.',
      labels: 'De kleur van de kleine woorden, zoals {body}, en van de eenheden.',
      accent: 'De kleur van de details, zoals de datum.',
      low: 'Voor horloges zonder AMOLED-scherm. Als je niet kijkt, blijft de hele wijzerplaat staan, of alleen de route en de tijd.',
      background: 'De afbeelding achter alles. De afbeeldingen die met Auto beginnen, wisselen met de zon tussen dag en nacht.',
      note: 'Sommige horloges hebben minder instellingen. Voor de afbeeldingen heb je bijvoorbeeld een horloge met meer geheugen nodig.'
    },
    'live-pace-speed-calculator': {
      count: 'Hoeveel doelen je tegelijk ziet. Met minder worden de cijfers groter. Standaard is dat 3 of 5, afhankelijk van de knop die je in de winkel hebt gebruikt.',
      goal: 'Een doel is een afstand in meters en de tijd waarin je die wilt afleggen.',
      rotate: 'Handig als je meer doelen hebt dan er op het scherm passen. Zijn alle doelen die je ziet afgerond, dan maakt het eerste plaats voor het volgende op je lijst.',
      window: 'Je tempo van dit moment is het gemiddelde van de laatste seconden, en hier kies je hoeveel dat er zijn. Dit bepaalt of een doel wit of rood is. Met meer seconden is het rustiger, met minder reageert het sneller.',
      swap: 'Hoeveel seconden elk blijft staan als twee elkaar afwisselen: je gemiddelde tempo en je tempo van dit moment, of de afstand en de tijd van een doel.'
    }
  }
};
