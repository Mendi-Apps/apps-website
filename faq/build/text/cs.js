/* The words of /faq/cs/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Časté dotazy',
    description: 'Jak používat aplikace pro Garmin od M. Mendelsona, krok za krokem a s obrázky.'
  },
  top: { pick: 'Vyberte otázku a odpověď se rozbalí hned pod ní.' },
  controls: { play: 'Přehrát', pause: 'Pozastavit', again: 'Od začátku', distance: 'Uražená vzdálenost' },
  pacer: {
    title: 'Jak se používá Pacer Data Field?',
    intro: 'Zadejte vzdálenost a cílový čas a Pacer vám ukáže tempo, které k němu potřebujete. Pomalý začátek? Tempo se hned přepočítá.',
    sports: 'Nejen na běh. Pacer funguje u každé aktivity, která měří vzdálenost, třeba na kole, při chůzi nebo na túře, a ukazuje tempo nebo rychlost.',
    race: {
      label: 'Příklad: běh na 10 km za 50:00',
      alt: 'Hodinky s polem Pacer na 5. kilometru, v čase 26:00. Odhad je 52:00, červeně svítí +2:00 a potřebné tempo je 4:48 na km.',
      says: [
        'Začínáte zvolna, tempem 5:12 na km.',
        'Polovina za 26:00. Když odteď poběžíte 4:48 na km, pořád to stihnete.',
        'Zrychlíte na 4:40 a ztráta se zmenšuje.',
        'Už je to zelené: jste zpátky na cestě k cíli.',
        'Vydržte a budete v cíli dřív, než jste plánovali.',
        'Hotovo za 49:20, o 40 sekund rychleji, než byl cíl. Výsledek zůstane na obrazovce.'
      ]
    },
    steps: {
      title: 'Nastavení ve 4 krocích',
      install: {
        title: 'Nainstalujte',
        text: 'Obě tlačítka otevřou obchod Connect IQ a dostanete z nich stejný Pacer, takže si vyberte, které chcete. Pak počkejte, až se hodinky synchronizují.',
        trial: '{h} hodin zdarma. Pak je rozhodnutí na vás.',
        buy: 'Oficiální platba přes Garmin.',
        alt: 'Aplikace se přenese z telefonu do hodinek.'
      },
      goal: {
        title: 'Zadejte svůj cíl',
        text: 'V telefonu otevřete Pacer v aplikaci Connect IQ a klepněte na <b>Nastavení</b>. Vzdálenost se zadává v metrech, pro 10 km tedy zadejte 10000. Čas se zadává v hodinách, minutách a sekundách. Můžete tam také přepnout z tempa na rychlost.',
        alt: 'Nastavení v telefonu: cílová vzdálenost 10000, 0 hodin, 50 minut a 0 sekund.'
      },
      add: {
        title: 'Dejte mu vlastní obrazovku',
        text: 'Na hodinkách vyberte aktivitu, třeba Běh, a přidejte datovou obrazovku jen pro Pacer, s jediným polem:',
        path: { hold: 'Podržte MENU', run: 'Běh', settings: 'Nastavení běhu', one: '1 pole', iq: 'Pole Connect IQ' },
        note: 'Totéž udělejte u každé aktivity, ve které chcete Pacer používat. Názvy se u jednotlivých hodinek trochu liší. U Instinct 2 zvolte rozvržení se dvěma poli.',
        alt: 'Nabídky hodinek jedna po druhé až k Pacer Data Field.'
      },
      go: {
        title: 'Vyrazte',
        text: 'Spusťte aktivitu a přejděte na obrazovku s polem Pacer. Pak už jen držte tempo, které vám ukazuje.',
        alt: 'Hodinky přejdou z jiné datové obrazovky na tu s polem Pacer.'
      }
    },
    parts: {
      title: 'Co říkají jednotlivá čísla',
      alt: 'Obrazovka s polem Pacer na 5. kilometru z příkladu.',
      dist: ['Vzdálenost', 'Kolik už máte za sebou.'],
      own: ['Vaše tempo', 'Střídá se průměrné tempo ({avg}) a tempo právě teď ({now}).'],
      left: ['Kolik zbývá', 'Zbývající vzdálenost a váš výsledný čas, pokud udržíte průměrné tempo.'],
      need: ['Potřebné tempo', 'Odtud až do cíle. Tohle tempo držte.'],
      gap: ['Náskok nebo ztráta', 'Očekávaný rozdíl proti cílovému času na konci. Zelená a − znamenají náskok, červená a + ztrátu.'],
      time: ['Čas', 'Váš dosavadní čas.'],
      hr: ['Barevný oblouk', 'Váš srdeční tep a jeho zóna, na kulatých hodinkách s barevným displejem. V nastavení ho můžete vypnout.']
    }
  },
  'split-pacer-pro': {
    title: 'Jak se používá Split Pacer Pro?',
    intro: 'Zadejte cílový čas a až 4 mezičasy na trase. Na obrazovce uvidíte tempo, které potřebujete k dalšímu mezičasu, a čas, se kterým byste dorazili do cíle. Ztratili jste čas ve stoupání? Všechno se hned přepočítá.',
    sports: 'Nejen na běh. Split Pacer Pro funguje u každé aktivity, která měří vzdálenost, třeba na kole, při chůzi nebo na túře, a ukazuje tempo nebo rychlost.',
    race: {
      label: 'Příklad: 10 km za 50:00, s mezičasy na 3. a 6. km',
      alt: 'Hodinky se Split Pacer Pro na 4,5 km, mezi mezičasy na 3. a 6. km. Odhad pro 6. km je 30:30, červeně svítí +0:30 a potřebné tempo je 4:45 na km. Dole je cíl: 50:50, ztráta 50 sekund.',
      says: [
        'Začínáte rychle, tempem 4:55 na km.',
        'První mezičas, náskok 15 sekund. Další úsek se objeví sám.',
        'Ve stoupání zpomalíte na 5:25. Náskok se rozplyne a začnete ztrácet.',
        'Konec stoupání, ztráta 1 minuta. Až do cíle teď potřebujete tempo 4:45 na km.',
        'Z kopce běžíte 4:40 a ztráta se zmenšuje.',
        'Už je to zelené: cílový čas zase stíháte.',
        'Hotovo za 49:40, o 20 sekund rychleji, než byl cíl. Výsledek zůstane na obrazovce.'
      ]
    },
    steps: {
      title: 'Nastavení v 5 krocích',
      install: {
        title: 'Nainstalujte',
        text: 'Obě tlačítka otevřou obchod Connect IQ a dostanete z nich stejný Split Pacer Pro. Bezplatná zkušební verze je k dispozici pro méně hodinek, takže pokud tam ty vaše nejsou, použijte druhé tlačítko. Pak počkejte, až se hodinky synchronizují.',
        alt: 'Aplikace se přenese z telefonu do hodinek.'
      },
      goal: {
        title: 'Zadejte cíl',
        text: 'V telefonu otevřete Split Pacer Pro v aplikaci Connect IQ a klepněte na <b>Nastavení</b>. Jako první je tam konečný cíl. Vzdálenost se zadává v metrech, i když hodinky ukazují míle, pro 10 km tedy zadejte 10000. Čas se zadává v hodinách, minutách a sekundách.',
        alt: 'Nastavení v telefonu: konečná vzdálenost 10000, 0 hodin, 50 minut a 0 sekund.'
      },
      splits: {
        title: 'Přidejte mezičasy',
        text: 'Níže zvolte, kolik mezičasů chcete (v aplikaci se jmenují „splits“), a ke každému zadejte vzdálenost a čas, od nejbližšího po nejvzdálenější. Obojí se počítá od startu: 3 km za 15:00, 6 km za 30:00.',
        note: 'Některé hodinky zvládnou nejvýše 2 mezičasy. Chcete raději zadat tempo než čas? Na většině hodinek to jde: je to vaše průměrné tempo od startu, na km. Na konci seznamu můžete obrazovku přepnout z tempa na rychlost.',
        alt: 'Nastavení v telefonu: 2 mezičasy, 3000 metrů za 15 minut a 6000 metrů za 30 minut.'
      },
      add: {
        title: 'Dejte mu vlastní obrazovku',
        text: 'Na hodinkách vyberte aktivitu, třeba Běh, a přidejte datovou obrazovku jen pro Split Pacer Pro, s jediným polem:',
        note: 'Totéž udělejte u každé aktivity, ve které ho chcete používat. Názvy se u jednotlivých hodinek trochu liší. U Instinct 2 zvolte rozvržení se dvěma poli.',
        alt: 'Nabídky hodinek jedna po druhé až ke Split Pacer Pro.'
      },
      go: {
        title: 'Vyrazte',
        text: 'Spusťte aktivitu, přejděte na obrazovku se Split Pacer Pro a držte tempo, které vám ukazuje. Jakmile dokončíte úsek, výsledek se přesune nahoru a další úsek se objeví sám.',
        note: 'U většiny hodinek pak své mezičasy najdete i v Garmin Connect.',
        alt: 'Hodinky přejdou na Split Pacer Pro. Na 3. km končí první úsek časem 14:45 a objeví se úsek do 6. km.'
      }
    },
    parts: {
      title: 'Co říkají jednotlivá čísla',
      alt: 'Obrazovka se Split Pacer Pro na 4,5 km z příkladu.',
      seg: ['Aktuální úsek', 'Kde začíná a kde končí.'],
      last: ['Poslední mezičas', 'Vzdálenost, váš čas v tom místě a rozdíl proti plánu.'],
      gap: ['Náskok nebo ztráta', 'Očekávaný rozdíl proti plánu na konci tohoto úseku. Zelená a − znamenají náskok, červená a + ztrátu.'],
      need: ['Potřebné tempo', 'Odtud do konce tohoto úseku. Tohle tempo držte. Pokud vidíte --, čas, který jste pro tento úsek zadali, už vypršel.'],
      now: ['Vaše tempo právě teď', 'Zelené, když stačí, červené, když je moc pomalé.'],
      eta: ['Váš čas na konci úseku', 'Celkový čas, se kterým tam dorazíte, pokud udržíte průměrné tempo.'],
      time: ['Čas', 'Váš dosavadní čas.'],
      dist: ['Vzdálenost', 'Kolik už máte za sebou. Pruh se plní až do konce úseku.'],
      hr: ['Barevný oblouk', 'Váš srdeční tep a jeho zóna, na kulatých hodinkách s barevným displejem. V nastavení ho můžete vypnout.'],
      finish: ['Cíl', 'Vlevo je vzdálenost a tempo, které k cíli potřebujete. Vpravo je očekávaný náskok nebo ztráta a váš výsledný čas. Po posledním mezičase se cíl přesune na hlavní místo.'],
      note: 'Některé hodinky, například ty bez barevného displeje, ukazují méně čísel. Tam se řiďte znaménkem: − je náskok, + je ztráta.'
    }
  }
};
