/* The words of /faq/cs/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Časté dotazy',
    description: 'Jak používat aplikace pro Garmin od M. Mendelsona, krok za krokem a s obrázky.'
  },
  top: { pick: 'Vyberte otázku a odpověď se rozbalí hned pod ní.' },
  controls: { play: 'Přehrát', pause: 'Pozastavit', again: 'Od začátku', distance: 'Uražená vzdálenost' },
  groups: { apps: 'Všechny aplikace', 'watch-faces': 'Ciferníky', 'data-fields': 'Datová pole' },
  general: {
    'not-showing': {
      title: 'Aplikaci mám nainstalovanou, ale na hodinkách není vidět. Co s tím?',
      has: 'Ciferníky, datová pole a nápis „IQ!“ na obrazovce',
      intro: 'Samotná instalace aplikaci na obrazovku nedostane. Nejdřív se musí přenést do hodinek a potom si vyberete, kde ji chcete používat.',
      cards: {
        sync: {
          title: 'Je už v hodinkách?',
          text: 'Aplikace čeká na další synchronizaci. Mějte hodinky blízko telefonu, otevřete aplikaci Connect IQ, klepněte na své hodinky a pak na seznam ciferníků nebo datových polí. Vaše aplikace by v tom seznamu měla být.',
          note: 'Máte víc než jedny hodinky? Zkontrolujte, že jsou vybrané ty správné.',
          alt: 'Aplikace se nainstaluje v telefonu. Pak se hodinky synchronizují a dostanou ji.'
        },
        face: {
          title: 'Ciferník: vyberte ho',
          text: 'Objeví se teprve, když si ho vyberete jako ciferník hodinek. Třeba Route Silhouette:',
          note: 'Do některých hodinek se vejde jen pár ciferníků, takže možná budete muset nejdřív některý odebrat.',
          alt: 'Na hodinkách: podržte MENU, otevřete Vzhled hodinek, přejděte na Route Silhouette a zvolte Použít.'
        },
        field: {
          title: 'Datové pole: dejte mu obrazovku',
          text: 'Není to aplikace, která se otevírá. Najdete ho uvnitř aktivity, na obrazovce, kterou si přidáte. Třeba Pacer:',
          note: 'Garmin dovoluje používat nejvýše 2 datová pole Connect IQ najednou.',
          alt: 'Na hodinkách: podržte MENU, otevřete nastavení aktivity, přidejte datovou obrazovku s 1 polem a vyberte Pacer.'
        },
        iq: {
          title: 'Je tam „IQ!“',
          text: 'Garmin to ukazuje, když hodinky čekají na aktualizaci nebo když se v aplikaci něco pokazilo. Aktualizujte hodinky. Pokud nápis nezmizí, odeberte aplikaci v Connect IQ, synchronizujte, nainstalujte ji znovu a synchronizujte ještě jednou.',
          note: 'Objevil se znovu? Dejte mi vědět: na stránce aplikace v obchodě Connect IQ zvolte možnost nahlásit problém a napište, jaké máte hodinky.',
          alt: 'Hodinky ukazují IQ!. Po aktualizaci se objeví ciferník.'
        }
      },
      list: {
        empty: ['Je tam, ale bez trasy nebo bez zápasu', 'Ještě je potřeba ho propojit se Stravou nebo s vašimi týmy. Podívejte se, [co dělat u Route Silhouette](#route-silhouette-trouble) a [u Football Matches](#football-matches-code).'],
        asks: ['Je tam, ale chce kód z kzl.io', 'Bezplatná zkušební doba skončila. Podívejte se, [jak vyřešit problém s nákupem nebo zkušební dobou](#purchase-and-trial).']
      }
    },
    'look-and-options': {
      title: 'Jak změním vzhled a možnosti aplikace?',
      has: 'V telefonu, nebo přímo na hodinkách',
      intro: 'V telefonu to jde vždycky. U většiny hodinek se ciferníky dají měnit i přímo na hodinkách.',
      start: 'START',
      customize: 'Přizpůsobit',
      cards: {
        phone: {
          title: 'V telefonu',
          text: 'V aplikaci Connect IQ klepněte na své hodinky a pak na seznam ciferníků nebo datových polí. Vyberte aplikaci, klepněte na <b>Nastavení</b>, změňte, co chcete, a uložte to.',
          alt: 'V telefonu se barva trasy změní z červené na bílou. Pak se změní i na hodinkách.'
        },
        watch: {
          title: 'Přímo na hodinkách',
          text: 'Jde to jen u ciferníků, na většině hodinek:',
          note: 'Pokud tam Přizpůsobit není, použijte telefon.',
          alt: 'Na hodinkách: podržte MENU, otevřete Vzhled hodinek, stiskněte START, zvolte Přizpůsobit a změňte barvu trasy na bílou.'
        }
      },
      list: {
        same: ['Změna možnosti nic neudělala', 'Než z nastavení odejdete, uložte ho a nechte telefon blízko hodinek. Datové pole se změní, až příště otevřete aktivitu.'],
        each: ['K čemu jednotlivé možnosti slouží?', 'Je to na konci odpovědi o každé aplikaci, jedna po druhé:']
      }
    },
    'trial-or-not': {
      title: 'Které tlačítko v obchodě zvolit, „{try}“, nebo „{gpay}“?',
      has: 'S bezplatnou zkušební dobou (Kiezel Pay), nebo bez ní (Garmin Pay)',
      intro: 'Aplikace je v obou případech stejná a platíte jednou, bez předplatného. Liší se jen to, kdo vyřizuje platbu: Kiezel Pay, nebo Garmin.',
      list: {
        trial: ['Bezplatná zkušební doba', '{h} hodin. Pak je rozhodnutí na vás.', 'Není. Zaplatíte a aplikace je vaše.'],
        where: ['Kde se platí', 'Na [kzl.io/code](https://kzl.io/code), v telefonu nebo na počítači. Kód, který tam zadáte, vám ukážou hodinky.', 'Přímo v obchodě Connect IQ, přes váš účet Garmin.'],
        ways: ['Způsoby platby', 'Karty a PayPal a k tomu další možnosti podle země. Tady je výběr větší.', 'Visa, Mastercard, American Express a Discover, v zemích, kde Garmin aplikace prodává.'],
        memory: ['Hodinky s malou pamětí', 'Součástí aplikace je i část, která se stará o licenci, a ta zabírá paměť. Na těchto hodinkách proto může být aplikace o něco jednodušší nebo tímto způsobem nedostupná.', 'O licenci se stará obchod, takže aplikaci zůstane celá paměť. Proto je dostupná na několika hodinkách navíc.'],
        again: ['Nová instalace', 'Podruhé neplatíte. Odemkněte ji na [kzl.io/unlock](https://kzl.io/unlock) e-mailem, který jste použili při platbě.', 'Podruhé neplatíte. Funguje na všech kompatibilních hodinkách ve vašem účtu Garmin.'],
        back: ['Vrácení peněz', 'Do 30 dnů, přes [podporu Kiezel Pay](https://kiezelpay.com/contact).', 'Do 48 hodin, v aplikaci Connect IQ.']
      },
      notes: [
        'Garmin Pay je zároveň název peněženky, kterou se platí hodinkami v obchodech. Ke koupi aplikace ji na hodinkách nepotřebujete.',
        'Pořád váháte? Vyberte si, co je pro vás pohodlnější: aplikace je stejná. Pokud vaše hodinky na jedné stránce nejsou, zkuste druhou. A pokud už jste aplikaci koupili, podívejte se, [jak vyřešit problém s nákupem nebo zkušební dobou](#purchase-and-trial).'
      ]
    },
    'purchase-and-trial': {
      title: 'Jak vyřeším problém s nákupem nebo zkušební dobou?',
      has: 'Kódy, platby, účtenky a vrácení peněz',
      intro: 'Najděte, co se vám právě děje. Některé odpovědi závisejí na tom, které tlačítko v obchodě jste použili: „{try}“ znamená Kiezel Pay a „{gpay}“ znamená Garmin.',
      list: {
        over: ['Hodinky ukazují kód z kzl.io', 'Vašich {h} hodin zdarma uplynulo. Pokud si aplikaci chcete nechat, otevřete [kzl.io/code](https://kzl.io/code), zadejte kód z hodinek a zaplaťte tam. Nechte hodinky připojené k telefonu a aplikace se do 5 minut sama odemkne. Nechcete ji? Stačí ji odebrat. Nic se nikdy nestrhne automaticky.'],
        expired: ['Kód nefunguje', 'Každý kód platí hodinu. Restartujte hodinky, dostanete nový, a zkontrolujte, že jste zadali ten, který je právě teď na obrazovce.'],
        other: ['Chci raději zaplatit druhým způsobem', 'Nainstalujte aplikaci znovu druhým tlačítkem v obchodě a tu první odeberte. Tady je [srovnání obou způsobů](#trial-or-not).'],
        paid: ['Už mám zaplaceno, a pořád to chce kód', 'Otevřete [kzl.io/unlock](https://kzl.io/unlock) a zadejte kód z hodinek a e-mail, který jste použili při platbě. Musí to být stejný e-mail. Byl to balíček aplikací (bundle)? Podívejte se, [jak odemknout aplikace z balíčku](#bundle).'],
        none: ['Mám zaplaceno v obchodě a žádný kód nepřišel', 'Žádný nepotřebujete. S tlačítkem „{gpay}“ je aplikace rovnou odemčená. Pokud kód ukazuje Route Silhouette nebo Football Matches, s platbou to nesouvisí: slouží k [propojení se Stravou](#route-silhouette-strava) nebo k [výběru týmů](#football-matches-teams).'],
        receipt: ['Potřebuji starší nákup nebo účtenku', 'U Kiezel Pay je to na [kiezelpay.com/purchase-history](https://kiezelpay.com/purchase-history). U Garminu otevřete aplikaci Connect IQ, klepněte na svou profilovou fotku a otevřete historii nákupů.'],
        back: ['Chci peníze zpátky', 'U Kiezel Pay napište [jejich podpoře](https://kiezelpay.com/contact) do 30 dnů. U Garminu máte 48 hodin: v historii nákupů v aplikaci Connect IQ vyberte aplikaci, nahlaste problém a požádejte o vrácení peněz.'],
        free: ['Které aplikace jsou zdarma?', '{free}. Není v nich co odemykat.']
      }
    },
    bundle: {
      title: 'Mám koupený balíček aplikací (bundle), ale hodinky pořád chtějí, ať zaplatím. Co s tím?',
      has: 'Jak odemknout každou aplikaci díky nákupu u Kiezel Pay',
      intro: 'Nic dalšího platit nemusíte. Každá aplikace z balíčku má vlastní bezplatnou zkušební dobu {h} hodin, a když skončí, hodinky ukážou kód. Právě tehdy aplikaci odemknete, jen jednou, nákupem, který už máte za sebou.',
      cards: {
        code: {
          title: 'Otevřete adresu, kterou ukazují hodinky',
          text: 'Je to [kzl.io/code](https://kzl.io/code). Otevřete ji v telefonu nebo na počítači.',
          alt: 'Bezplatná zkušební doba aplikace skončí a hodinky ukážou adresu kzl.io/code a kód.'
        },
        choose: {
          title: 'Zvolte „Already Purchased“',
          text: 'Kód na této první stránce nezadávejte, vede totiž k novému nákupu. Klepněte na <b>Already Purchased</b> (už zakoupeno).',
          alt: 'V telefonu stránka žádá o kód a prst klepne na Already Purchased.'
        },
        unlock: {
          title: 'Zadejte svůj e-mail a kód',
          text: 'Použijte e-mail, přes který jste balíček koupili, a kód, který je na hodinkách právě teď. Potom klepněte na <b>Unlock</b> (odemknout).',
          alt: 'V telefonu jsou vyplněné e-mail a kód a prst klepne na Unlock.'
        },
        open: {
          title: 'Počkejte, až se aplikace odemkne',
          text: 'Trvá to nejvýš 5 minut. Nechte hodinky připojené k telefonu a telefon připojený k internetu.',
          note: 'Kód tam pořád je? Pokud jde o datové pole, ukončete aktivitu a otevřete ji znovu.',
          alt: 'Kód zmizí z obrazovky hodinek a aplikace je zpátky.'
        }
      },
      list: {
        each: ['Musím to udělat u každé aplikace?', 'Ano, u každé jednou, až si o to řekne. E-mail je vždy stejný a kód je ten, který ukazuje daná aplikace. Pokud váš balíček zahrnuje i aplikace, které teprve vydám, u nich je to stejné.'],
        none: ['Jedna z aplikací žádný kód neukazuje', 'Pak není co řešit. Buď jí ještě běží bezplatná zkušební doba, nebo už je odemčená.'],
        expired: ['Stránka kód nepřijme', 'Každý kód platí hodinu. Restartujte hodinky a dostanete nový.'],
        email: ['Stránka tvrdí, že nemám nic koupeno', 'Zkontrolujte, že je to e-mail, na který přišla účtenka za balíček, a že tato aplikace do balíčku patří. Pokud všechno sedí, napište [podpoře Kiezel Pay](https://kiezelpay.com/contact).'],
        store: ['Obchod chce, ať zaplatím ještě před instalací', 'To je verze „{gpay}“, která se platí Garminu. Váš balíček je od Kiezel Pay: nainstalujte aplikaci tlačítkem „{try}“.']
      }
    },
    internet: {
      title: 'Proč chce aplikace přístup k internetu?',
      has: 'K čemu slouží a které aplikace ho nepotřebují',
      intro: 'Protože potřebuje něco, co v hodinkách není. Spojení jde přes telefon a důvody jsou jen tři.',
      list: {
        license: ['Aby se postarala o licenci', 'Potřebuje ho každá aplikace nainstalovaná přes „{try}“, aby mohla odpočítávat zkušební dobu a po zaplacení se odemknout.'],
        data: ['Aby něco získala zvenčí', 'Vaši trasu ze Stravy, skóre zápasu nebo příští příliv na ciferníku. Tracker přes internet ukazuje vaši aktivitu lidem, kteří vás sledují.'],
        usage: ['Aby odeslala krátký záznam o používání', 'Třeba na jakých hodinkách aplikace běží. Podívejte se, [co se shromažďuje](#usage-data).'],
        offline: ['Některé o něj ani nežádají', 'S tlačítkem „{gpay}“ jsou to {offline}.']
      }
    },
    'usage-data': {
      title: 'Shromažďují aplikace údaje o tom, jak je používám?',
      has: 'Co se shromažďuje a co nikdy',
      intro: 'Ano, několik: například model hodinek, jejich jazyk a rok narození a pohlaví z vašeho profilu Garmin. Nikdy vaše jméno, e-mail ani účet Garmin. Údaje se nikdy neprodávají ani nepoužívají k reklamě. V zásadách ochrany osobních údajů najdete všechno, i to, jak požádat o jejich smazání.',
      read: 'Přečíst zásady ochrany osobních údajů'
    }
  },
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
        text: 'Obě tlačítka otevřou obchod Connect IQ a dostanete z nich stejný Pacer. Bezplatná zkušební verze je k dispozici pro méně hodinek, takže pokud tam ty vaše nejsou, použijte druhé tlačítko. Pak počkejte, až se hodinky synchronizují.',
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
      hr: ['Barevný oblouk', 'Váš srdeční tep a jeho zóna, na většině kulatých hodinek s barevným displejem. V nastavení ho můžete vypnout.']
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
  },
  'live-time-predictor': {
    title: 'Jak se používá Live Time Predictor?',
    intro: 'Ukazuje váš výsledný čas pro až 5 vzdáleností najednou, ještě než tam doběhnete. Padne dnes rekord? Uvidíte, jak se blíží.',
    sports: 'Nejen na běh. Live Time Predictor funguje u každé aktivity, která měří vzdálenost, třeba na kole, při chůzi nebo na túře.',
    race: {
      label: 'Příklad: běh na 10 km s osobním rekordem 52:00',
      alt: 'Hodinky s Live Time Predictor na 6. km, v čase 31:30. 5 km je zeleně, za 26:30. Odhaduje 52:30 na 10 km, 1:18:45 na 15 km, 1:50:45 na 21,1 km a 3:41:31 na 42,2 km.',
      says: [
        'Začínáte zvolna. Když to tak půjde dál, 10 km zvládnete asi za 55 minut.',
        'Zrychlíte na 5:00 na km a všechny odhady začnou klesat.',
        '5 km za 26:30. Zezelená a váš čas tam zůstane.',
        'Odhad na 10 km dál klesá. Už je pod 53 minutami.',
        '10 km za 52:00: přesně jako váš rekord.',
        'Vydržte a bude z toho nový rekord.',
        '10 km za 51:30, váš nejlepší čas vůbec. Delší vzdálenosti ukazují, co by vám toto tempo přineslo.'
      ]
    },
    steps: {
      title: 'Nastavení ve 4 krocích',
      install: {
        title: 'Nainstalujte',
        text: 'Tlačítko otevře obchod Connect IQ. Live Time Predictor je zdarma. Pak počkejte, až se hodinky synchronizují.',
        alt: 'Aplikace se přenese z telefonu do hodinek.'
      },
      distances: {
        title: 'Vyberte si vzdálenosti',
        text: 'Na začátku je nastaveno 5, 10, 15, 21,1 a 42,2 km. Pokud vám to vyhovuje, tento krok přeskočte. Pokud je chcete změnit, otevřete v telefonu Live Time Predictor v aplikaci Connect IQ a klepněte na <b>Nastavení</b>. Zvolte, kolik jich má být na obrazovce, nejvýše 5, a každou zadejte v metrech.',
        note: 'Můžete si nastavit i až 3 upozornění: vždy po určitém počtu minut nebo metrů hodinky zavibrují a ukážou vaši zprávu, třeba připomínku, abyste se napili.',
        alt: 'Nastavení v telefonu: 5 vzdáleností na obrazovce, tedy 5000, 10000, 15000, 21097 a 42195 metrů.'
      },
      add: {
        title: 'Dejte mu vlastní obrazovku',
        text: 'Na hodinkách vyberte aktivitu, třeba Běh, a přidejte datovou obrazovku jen pro Live Time Predictor, s jediným polem:',
        note: 'Totéž udělejte u každé aktivity, ve které ho chcete používat. Názvy se u jednotlivých hodinek trochu liší. U Instinct 2 zvolte rozvržení se dvěma poli.',
        alt: 'Nabídky hodinek jedna po druhé až k Live Time Predictor.'
      },
      go: {
        title: 'Vyrazte',
        text: 'Spusťte aktivitu a přejděte na obrazovku s Live Time Predictor. Odhady vás budou provázet až do konce.',
        alt: 'Hodinky přejdou z jiné datové obrazovky na tu s polem Live Time Predictor.'
      }
    },
    parts: {
      title: 'Co říkají jednotlivá čísla',
      alt: 'Obrazovka Live Time Predictor na 6. km z příkladu.',
      dist: ['Vzdálenost', 'Kolik už máte za sebou.'],
      own: ['Vaše průměrné tempo', 'Zelené, když jste právě teď rychlejší než váš průměr, červené, když jste pomalejší.'],
      reached: ['Vzdálenost, kterou už máte za sebou', 'Zezelená a váš čas v tom místě zůstane na obrazovce.'],
      next: ['Další vzdálenosti', 'Váš čas na každé z nich, pokud udržíte průměrné tempo.'],
      time: ['Čas', 'Váš dosavadní čas.']
    }
  },
  tracker: {
    title: 'Jak se používá Tracker Data Field?',
    intro: 'Rodina a přátelé sledují vaši aktivitu odkudkoli, na jakémkoli telefonu nebo počítači. Nepotřebují aplikaci ani účet, stačí jim stránka a váš Track ID.',
    sports: 'Nejen na běh. Tracker funguje u každé aktivity, která měří vzdálenost, třeba na kole, při chůzi nebo na túře.',
    race: {
      label: 'Příklad: co vidí vaši fanoušci, když běžíte 10 km',
      alt: 'Telefon se stránkou, kterou si otevřou vaši fanoušci, na 4,81 km z příkladu: 25:00, průměrné tempo 5:11 na km, stav „Zaznamenává se“ a další aktualizace za 5:00.',
      says: [
        'Vybíháte. Hodinky každých 5 minut odešlou vaše údaje.',
        'První aktualizace: 0,95 km za 5:00.',
        'Běžíte dál a stránka odpočítává čas do další.',
        'Po 25 minutách vidí fanoušci 4,81 km s tempem 5:11 na km.',
        'Nemusejí nic dělat. Čísla se mění sama.',
        'Hotovo: 10 km za 50:30. Fanoušci už to vědí taky.'
      ]
    },
    steps: {
      title: 'Nastavení v 5 krocích',
      install: {
        title: 'Nainstalujte',
        text: 'Obě tlačítka otevřou obchod Connect IQ a dostanete z nich stejný Tracker. Některé hodinky jsou dostupné jen u jednoho z nich, takže pokud tam ty vaše nejsou, použijte druhé tlačítko. Pak počkejte, až se hodinky synchronizují.',
        alt: 'Aplikace se přenese z telefonu do hodinek.'
      },
      add: {
        title: 'Dejte mu vlastní obrazovku',
        text: 'Na hodinkách vyberte aktivitu, třeba Běh, a přidejte datovou obrazovku jen pro Tracker, s jediným polem:',
        note: 'Totéž udělejte u každé aktivity, ve které ho chcete používat. Názvy se u jednotlivých hodinek trochu liší. U Instinct 2 zvolte rozvržení se dvěma poli.',
        alt: 'Nabídky hodinek jedna po druhé až k Tracker Data Field.'
      },
      share: {
        title: 'Sdílejte svůj Track ID',
        text: 'Otevřete aktivitu a přejděte na obrazovku s Trackerem. Kód, který tam je, je váš Track ID. Pošlete ho fanouškům i s adresou <b>apps.mmendelson.com/tracker</b>. Zůstává stejný pro všechny aktivity, takže to stačí udělat jednou.',
        note: 'Chcete nový? V telefonu otevřete Tracker v aplikaci Connect IQ, klepněte na Nastavení a zapněte možnost pro vytvoření nového Track ID. Dostane ho vaše příští aktivita a možnost se sama vypne, aby vám nový kód zůstal.',
        alt: 'Hodinky ukazují Track Id: 7K2QX. Kód odchází příteli ve zprávě i s adresou stránky.'
      },
      follow: {
        title: 'Fanoušci ho zadají na stránce',
        text: 'Otevřou stránku, zadají váš Track ID a klepnou na <b>{track}</b>. To je všechno. Od té chvíle se stránka každých 5 minut sama aktualizuje.',
        note: 'Když spustíte aktivitu, může trvat až 10 minut, než se objeví první čísla.',
        alt: 'Na stránce někdo zadá 7K2QX a klepne na „Sledovat“. Objeví se čísla z aktivity a mění se každých 5 minut.'
      },
      go: {
        title: 'Vyrazte',
        text: 'Spusťte aktivitu a vezměte si s sebou telefon, připojený k hodinkám i k internetu. Vaše údaje odesílá právě telefon.',
        note: 'Na konci počkejte asi 5 minut mezi zastavením a uložením, aby fanoušci dostali konečná čísla. Vidět je mohou až 24 hodin.',
        alt: 'Hodinky přejdou z jiné datové obrazovky na tu s Track ID.'
      }
    },
    parts: {
      title: 'Co vidí vaši fanoušci',
      alt: 'Čísla na stránce na 4,81 km z příkladu.',
      next: ['Další aktualizace', 'Za jak dlouho stránka sama ukáže nová čísla.'],
      clock: ['Čas na hodinkách', 'Kdy hodinky tato čísla odeslaly. Pokud jste v jiném časovém pásmu, je to váš čas, ne jejich.'],
      elapsed: ['Uplynulý čas', 'Jak dlouho už jste na cestě, bez pauz.'],
      pace: ['Tempo a rychlost', 'Váš průměr od startu.'],
      dist: ['Vzdálenost', 'Kolik už máte za sebou.'],
      heart: ['Srdeční tep', 'Váš průměr od startu.'],
      laps: ['Okruhy', 'Okruh, ve kterém právě jste. Pokud ho hodinky označují po každém km, je to zároveň kilometr, na kterém jste.'],
      status: ['Stav', 'Jestli aktivita běží, je pozastavená, nebo skončila.'],
      note: 'Níže stránka ukazuje i to, jaké máte hodinky a jakému sportu se věnujete.'
    }
  },
  'live-predictor-premium': {
    title: 'Jak se používá Live Predictor Premium?',
    intro: 'Zvolte si až 5 cílů, každý jako vzdálenost, nebo jako čas. Obrazovka ukazuje váš čas na každé vzdálenosti a to, kam se dostanete za každý čas, podle toho, jak to šlo dosud.',
    sports: 'Nejen na běh. Live Predictor Premium funguje u každé aktivity, která měří vzdálenost, třeba na kole, při chůzi nebo na túře, a ukazuje tempo nebo rychlost.',
    race: {
      label: 'Příklad: 5 km, 30 minut a 10 km v jednom běhu',
      alt: 'Hodinky s Live Predictor Premium na 5,4 km, v čase 28:06. 5 km je zeleně, za 26:10. Odhaduje 5,77 km za 30 minut a 52:02 na 10 km.',
      says: [
        'Začínáte zvolna. Když to tak půjde dál, 10 km zvládnete asi za 53 minut.',
        'Zrychlíte na 4:50 na km a všechny tři se zlepší.',
        'První cíl: 5 km za 26:10. Zezelená a zůstane tam.',
        'Další je čas. Kam se dostanete za 30 minut?',
        '5,79 km. I tenhle je splněný.',
        'Zbývá jen 10 km a čas pořád klesá.',
        '10 km za 50:20. Všechny tři výsledky zůstanou na obrazovce.'
      ]
    },
    steps: {
      title: 'Nastavení ve 4 krocích',
      install: {
        title: 'Nainstalujte',
        text: 'Obě tlačítka otevřou obchod Connect IQ a dostanete z nich stejný Live Predictor Premium. Některé hodinky jsou dostupné jen u jednoho z nich, takže pokud tam ty vaše nejsou, použijte druhé tlačítko. Pak počkejte, až se hodinky synchronizují.',
        alt: 'Aplikace se přenese z telefonu do hodinek.'
      },
      targets: {
        title: 'Vyberte si cíle',
        text: 'V telefonu otevřete Live Predictor Premium v aplikaci Connect IQ a klepněte na <b>Nastavení</b>. Zvolte, kolik cílů chcete, a každou vzdálenost zadejte v metrech. Chcete raději čas? Zapněte přepínač nad danou vzdáleností a zadejte hodiny, minuty a sekundy.',
        note: 'Některé hodinky zvládnou nejvýše 3 cíle. Většina má i až 3 upozornění: vždy po určitém počtu minut nebo metrů hodinky zavibrují a ukážou vaši zprávu, třeba připomínku, abyste se napili. Můžete tam také přepnout z tempa na rychlost.',
        alt: 'Nastavení v telefonu: 3 cíle, tedy 5000 metrů, 30 minut a 10000 metrů.'
      },
      add: {
        title: 'Dejte mu vlastní obrazovku',
        text: 'Na hodinkách vyberte aktivitu, třeba Běh, a přidejte datovou obrazovku jen pro Live Predictor Premium, s jediným polem:',
        note: 'Totéž udělejte u každé aktivity, ve které ho chcete používat. Názvy se u jednotlivých hodinek trochu liší. U Instinct 2 zvolte rozvržení se dvěma poli.',
        alt: 'Nabídky hodinek jedna po druhé až k Live Predictor Premium.'
      },
      go: {
        title: 'Vyrazte',
        text: 'Spusťte aktivitu a přejděte na obrazovku s Live Predictor Premium. Odhady vás budou provázet až do konce.',
        alt: 'Hodinky přejdou z jiné datové obrazovky na tu s polem Live Predictor Premium.'
      }
    },
    parts: {
      title: 'Co říkají jednotlivá čísla',
      alt: 'Obrazovka Live Predictor Premium na 5,4 km z příkladu.',
      dist: ['Vzdálenost', 'Kolik už máte za sebou.'],
      own: ['Vaše tempo', 'Váš průměr ({avg}). Zelený, když jste právě teď rychlejší, červený, když jste pomalejší. V nastavení si místo něj můžete zvolit tempo právě teď ({now}), nebo střídání obou.'],
      reached: ['Splněný cíl', 'Zezelená a váš výsledek zůstane na obrazovce.'],
      byTime: ['Čas, který je ještě před vámi', 'Kam se za tu dobu dostanete, pokud udržíte průměrné tempo.'],
      byDistance: ['Vzdálenost, která je ještě před vámi', 'Váš čas na této vzdálenosti, pokud udržíte průměrné tempo.'],
      time: ['Čas', 'Váš dosavadní čas.']
    }
  },
  'live-pace-speed-calculator': {
    title: 'Jak se používá Live Pace Speed Calculator?',
    intro: 'Nastavte si až 5 cílů, každý se vzdáleností a časem. Obrazovka ukazuje tempo, které od této chvíle každý z nich vyžaduje, a barva vám řekne, jestli jste dost rychlí.',
    sports: 'Nejen na běh. Live Pace Speed Calculator funguje u každé aktivity, která měří vzdálenost, třeba na kole, při chůzi nebo na túře, a ukazuje tempo nebo rychlost.',
    race: {
      label: 'Příklad: 5 km za 26:00 a 10 km za 52:00, nebo dokonce za 50:00',
      alt: 'Hodinky s Live Pace Speed Calculator na 7. km, v čase 35:52. 5 km je zeleně, za 25:40. Na 10 km za 52:00 je potřeba 5:22 na km, bíle. Na 10 km za 50:00 je potřeba 4:42 na km, červeně.',
      says: [
        'Začínáte tempem 5:20 na km. Všechny tři cíle vyžadují víc, a proto jsou červené.',
        'Zrychlíte na 4:50. To už stačí na všechny a zbělají.',
        '5 km za 25:40. První cíl zezelená i s vaším časem.',
        'S tempem 5:06 na km stihnete 52:00. Na 50:00 to nestačí.',
        '50 minut uplyne na 9,77 km. Tenhle cíl zůstane červený.',
        'Druhý máte pořád na dosah.',
        '10 km za 51:10. Dva cíle ze tří.'
      ]
    },
    steps: {
      title: 'Nastavení ve 4 krocích',
      install: {
        title: 'Nainstalujte',
        text: 'Obě tlačítka otevřou obchod Connect IQ a dostanete z nich stejný Live Pace Speed Calculator. Některé hodinky jsou dostupné jen u jednoho z nich, takže pokud tam ty vaše nejsou, použijte druhé tlačítko. Pak počkejte, až se hodinky synchronizují.',
        alt: 'Aplikace se přenese z telefonu do hodinek.'
      },
      goals: {
        title: 'Zadejte své cíle',
        text: 'V telefonu otevřete Live Pace Speed Calculator v aplikaci Connect IQ a klepněte na <b>Nastavení</b>. Zvolte, kolik cílů chcete, nejvýše 5, a ke každému zadejte vzdálenost v metrech a čas v hodinách, minutách a sekundách.',
        note: 'Dva cíle mohou mít stejnou vzdálenost: jistý čas a vysněný čas. Můžete tam také přepnout z tempa na rychlost.',
        alt: 'Nastavení v telefonu: 3 cíle, tedy 5000 metrů za 26 minut, 10000 metrů za 52 minut a 10000 metrů za 50 minut.'
      },
      add: {
        title: 'Dejte mu vlastní obrazovku',
        text: 'Na hodinkách vyberte aktivitu, třeba Běh, a přidejte datovou obrazovku jen pro Live Pace Speed Calculator, s jediným polem:',
        note: 'Totéž udělejte u každé aktivity, ve které ho chcete používat. Názvy se u jednotlivých hodinek trochu liší. U Instinct 2 zvolte rozvržení se dvěma poli.',
        alt: 'Nabídky hodinek jedna po druhé až k Live Pace Speed Calculator.'
      },
      go: {
        title: 'Vyrazte',
        text: 'Spusťte aktivitu, přejděte na obrazovku s Live Pace Speed Calculator a držte tempo toho cíle, na kterém vám záleží.',
        alt: 'Hodinky přejdou z jiné datové obrazovky na tu s polem Live Pace Speed Calculator.'
      }
    },
    parts: {
      title: 'Co říkají jednotlivá čísla',
      alt: 'Obrazovka Live Pace Speed Calculator na 7. km z příkladu.',
      dist: ['Vzdálenost', 'Kolik už máte za sebou.'],
      own: ['Vaše tempo', 'Střídá se váš průměr ({avg}) a tempo právě teď ({now}). Červené, když jste pomalejší než váš průměr.'],
      reached: ['Splněný cíl', 'Zezelená a ukáže váš čas.'],
      enough: ['Bílý cíl', 'Tempo, které odteď vyžaduje. Bílá znamená, že jste právě teď dost rychlí. V řádku nad ním se střídá vzdálenost a čas cíle.'],
      faster: ['Červený cíl', 'Musíte být rychlejší než teď. Pokud čas vyprší dřív, než tam dorazíte, cíl zůstane červený a ukáže, kam jste se dostali.'],
      time: ['Čas', 'Váš dosavadní čas.']
    }
  },
  'football-matches': {
    title: 'Jak se používá ciferník Football Matches?',
    intro: 'Jednou si vyberete týmy a hodinky pak ukazují jejich příští zápas, průběžné skóre a kdo dal gól.',
    also: 'Sledujte kluby i reprezentace, celkem až 200.',
    race: {
      label: 'Příklad: den zápasu',
      alt: 'Hodinky s ciferníkem Football Matches v 17:40: Harbor 2–1 Oakvale, živě, 86. minuta, poslední gól: Costa.',
      slider: 'Čas',
      says: [
        'Před zápasem vidíte, kdo hraje příště a kdy.',
        'Půl hodiny předem začne odpočítávání.',
        'Výkop. Vidíte minutu, skóre a kdo dal gól.',
        'Poločasová přestávka.',
        'Druhý poločas. Skóre se obnovuje přibližně každých 5 minut.',
        'Konec zápasu. Konečný výsledek zůstane ještě asi půl hodiny.',
        'Pak přijde váš příští zápas a nad ním poslední výsledek.'
      ]
    },
    steps: {
      title: 'Nastavení ve 4 krocích',
      install: {
        title: 'Nainstalujte',
        text: 'Obě tlačítka otevřou obchod Connect IQ a dostanete z nich stejný ciferník. Bezplatná zkušební verze je k dispozici pro méně hodinek, takže pokud tam ty vaše nejsou, použijte druhé tlačítko. Pak počkejte, až se hodinky synchronizují.',
        then: 'Pokud ho ještě nemáte na obrazovce hodinek, vyberte ho tam:',
        alt: 'V telefonu se ciferník nainstaluje. Pak se hodinky synchronizují a dostanou ho.'
      },
      code: {
        title: 'Získejte svůj kód',
        text: 'Poprvé hodinky ukážou kód s 5 znaky. Mějte telefon poblíž, připojený k hodinkám i k internetu. Může to trvat pár minut.',
        alt: 'Hodinky čekají na kód a pak ho ukážou: ZA8MG.'
      },
      teams: {
        title: 'Vyberte si týmy',
        text: 'V telefonu nebo na počítači otevřete {page}, zadejte kód a zaškrtněte týmy, které sledujete. Pokud dva z nich hrají ve stejnou dobu, hodinky ukážou ten, který je ve vašem seznamu výš, takže si je seřaďte podle sebe.',
        note: 'Chcete týmy později změnit? Otevřete stejnou stránku a zadejte stejný kód. Pokud už ho nemáte, najdete ho v nastavení aplikace.',
        alt: 'Na stránce se zadá kód, zaškrtnou se dva týmy, seřadí se a je hotovo.'
      },
      go: {
        title: 'A je to',
        text: 'Během pár minut hodinky ukážou příští zápas. V den zápasu se všechno mění samo: nic se neotevírá ani nespouští.',
        note: 'Novinky přicházejí přes telefon, takže ho mějte poblíž a online.',
        alt: 'Kód na hodinkách vystřídá příští zápas: Harbor proti Oakvale, dnes v 16:00.'
      }
    },
    parts: {
      title: 'Co je na obrazovce',
      alt: 'Hodinky s ciferníkem Football Matches během zápasu, se vším, co ukazuje.',
      date: ['Datum a čas', 'V nastavení můžete přidat sekundy.'],
      data: ['Dvě vaše čísla', 'Srdeční tep a baterie, dokud si v nastavení nezvolíte jiná.'],
      tag: ['Co se právě děje', '{live}, když se hraje. Půl hodiny předtím je tam {soon}.'],
      minute: ['Minuta', 'Jak dlouho se hraje, nebo kolik zbývá do výkopu. Prázdné, když není oficiální minuta, třeba o přestávce.'],
      state: ['Soutěž', 'A fáze zápasu. Předtím je tu čas výkopu, potom {end}.'],
      score: ['Skóre', 'Domácí jsou vlevo.'],
      goal: ['Poslední gól', 'Kdo ho dal a kdy, pokud je to známo.']
    }
  },
  'route-silhouette': {
    title: 'Jak se používá Route Silhouette?',
    intro: 'Vyrazte si zaběhat, na kolo nebo na túru, a obrys vaší trasy se objeví na ciferníku i se vzdáleností, tempem a časem. Přijde ze Stravy, sám od sebe.',
    also: 'Jsou dvě verze, jedna zdarma a jedna Premium. Nastavují se stejně, takže tato odpověď platí pro obě.',
    race: {
      label: 'Příklad: od aktivity k ciferníku',
      alt: 'Hodinky s Route Silhouette: obrys trasy červeně, 8.20 km, tempo 5:30 a čas 45.06.',
      slider: 'Příklad',
      says: [
        'Vyrazíte jako obvykle a zaznamenáte aktivitu.',
        'Uložíte ji a odešle se do Stravy.',
        'Hodinky ji samy hledají. Obvykle to trvá pár minut, nanejvýš hodinu.',
        'A je tady: vaše trasa se vzdáleností, tempem a časem.'
      ]
    },
    versions: {
      title: 'Zdarma, nebo Premium?',
      free: ['Verze zdarma', [
        'Vaše trasa, vzdálenost, tempo nebo rychlost a čas.',
        'Jedno rozvržení a barvy podle vás.'
      ]],
      premium: ['Premium', [
        'Tři rozvržení, s obrázkem na pozadí nebo bez něj.',
        'Víc údajů: srdeční tep, baterie, kroky, příští příliv a další čísla z vašeho dne.',
        'Vyberete si, která aktivita zůstane na obrazovce a co o ní chcete vidět.'
      ]],
      note: 'Jsou to dvě samostatné aplikace. Pokud přejdete z jedné na druhou, získejte v té nové kód a propojte Stravu znovu.'
    },
    steps: {
      title: 'Nastavení ve 4 krocích',
      install: {
        title: 'Nainstalujte',
        text: 'První tlačítko je verze zdarma. Druhá dvě vám dají stejnou verzi Premium. Pokud vaše hodinky nejsou u té se zkušební dobou, použijte poslední. Pak počkejte, až se hodinky synchronizují.',
        then: 'Pokud ho ještě nemáte na obrazovce hodinek, vyberte ho tam:',
        free: 'Verze zdarma.',
        trial: 'Premium. {h} hodin zdarma. Pak je rozhodnutí na vás.',
        buy: 'Premium. Oficiální platba přes Garmin.',
        alt: 'V telefonu se ciferník nainstaluje. Pak se hodinky synchronizují a dostanou ho.'
      },
      code: {
        title: 'Získejte svůj kód',
        text: 'Poprvé si hodinky vyžádají kód a do 5 minut ho ukážou. Má 4 znaky. Mějte telefon poblíž a online.',
        note: 'Kód platí hodinu. Pak hodinky ukážou nový, takže vždy použijte ten, který je na obrazovce.',
        alt: 'Hodinky čekají na kód a pak ho ukážou: K7P2.'
      },
      strava: {
        title: 'Propojte Stravu',
        text: 'V telefonu nebo na počítači otevřete {page}, zadejte kód a klepněte na <b>Next</b>. Přihlaste se do Stravy, nechte políčka zaškrtnutá a povolte přístup. Hotovo je, když se objeví <b>Paired Successfully</b>.',
        note: 'Vaše aktivity se musejí do Stravy dostávat samy. Pokud to tak ještě není, propojte nejdřív Stravu v aplikaci Garmin Connect.',
        alt: 'Na stránce se zadá kód. Pak Strava požádá o svolení a hodinky jsou propojené.'
      },
      go: {
        title: 'Počkejte na trasu',
        text: 'Vaše poslední aktivita s GPS se objeví asi za 10 minut. Od té chvíle přijde každá nová sama, obvykle během pár minut a vždy přibližně do hodiny.',
        alt: 'Ciferník zatím bez údajů a potom s trasou, 8.20 km, tempo 5:30 a čas 45.06.'
      }
    },
    parts: {
      title: 'Co je na obrazovce',
      alt: 'Hodinky s verzí Route Silhouette zdarma, se vším, co ukazuje.',
      route: ['Vaše trasa', 'Obrys vaší poslední aktivity, která má mapu.'],
      dist: ['Vzdálenost', 'V kilometrech nebo mílích.'],
      pace: ['Tempo', 'Váš průměr. Místo tempa může ukazovat rychlost.'],
      time: ['Čas', 'Jak dlouho jste byli v pohybu, v minutách a sekundách. S hodinami to vypadá takhle: 1:00.40.'],
      clock: ['Čas a datum', 'Sekundy se objeví, když zvednete zápěstí.'],
      note: 'Tohle je verze zdarma. Premium ukazuje totéž a ještě víc, v rozvržení, které si zvolíte.'
    },
    trouble: {
      title: 'Když se trasa neobjeví nebo to trvá moc dlouho',
      intro: 'Projděte to popořadě, od nejjednoduššího.',
      list: {
        map: ['Je aktivita ve Stravě, i s mapou?', 'Hodinky si ji berou odtud. Aktivita bez mapy, třeba na běžeckém pásu, žádnou trasu nemá, takže na hodinkách zůstane ta poslední.'],
        phone: ['Je telefon poblíž?', 'Hodinky hledají trasu přes telefon, a to jen tehdy, když je Route Silhouette zvolený jako ciferník. Zkontrolujte, že jsou hodinky připojené a telefon je online.'],
        hour: ['Uplynula už hodina?', 'Obvykle to je pár minut, ale může to trvat i takhle dlouho.'],
        activity: ['Máte v Premium nastavenou nejnovější aktivitu?', 'V nastavení musí být u <b>{activity}</b> zvoleno <b>{latest}</b>. Jinak na obrazovce zůstane ta, kterou jste vybrali.'],
        code: ['Je na hodinkách kód se 4 znaky?', 'Pak Strava není propojená. Otevřete {page}, zadejte kód, který je právě teď na obrazovce, a ve Stravě nechte políčka zaškrtnutá.'],
        stopped: ['Fungovalo to a přestalo?', 'Otevřete {page} a klepněte na <b>Reconnect with Strava</b>. Kód k tomu nepotřebujete. Pokud hodinky ukážou nový, zadejte ho tam.'],
        kzl: ['Chce to kód z kzl.io?', 'To je jiný kód: skončila bezplatná zkušební doba verze Premium. Podívejte se, [jak vyřešit problém s nákupem nebo zkušební dobou](#purchase-and-trial).'],
        help: ['Pořád nic?', 'Napište mi. Na stránce aplikace v obchodě Connect IQ zvolte možnost nahlásit problém a uveďte, jaké máte hodinky.']
      }
    }
  },
  'which-data-field': {
    title: 'Které datové pole mám použít?',
    has: 'K čemu se hodí které, přehledně vedle sebe',
    intro: 'Začněte tím, co chcete při aktivitě vědět. Všechna fungují všude, kde se měří vzdálenost, nejen při běhu.',
    free: 'Zdarma',
    when: 'Hodí se, když',
    how: 'Jak se používá',
    groups: {
      finish: 'Kdy budu v cíli?',
      pace: 'Jakým tempem mám jít?',
      fans: 'Můžou mě ostatní sledovat?'
    },
    apps: {
      'live-time-predictor': ['Váš výsledný čas pro až 5 vzdáleností najednou, pokud udržíte průměrné tempo.', 'nemáte v hlavě konkrétní čas a chcete jen vidět, kam vás dnešní tempo dovede.'],
      'live-predictor-premium': ['Totéž a navíc i to, kam se dostanete za daný čas. Umí ukázat i rychlost a tempo právě teď.', 'je vaším cílem čas, třeba 12minutový test nebo hodina na kole, nebo chcete tyto funkce navíc.'],
      pacer: ['Jedna vzdálenost a jeden cílový čas. Ukazuje tempo, které od této chvíle potřebujete, a jaký máte náskok nebo ztrátu.', 'máte jeden cíl: být v cíli v určitém čase.'],
      'split-pacer-pro': ['Konečný cíl a až 4 mezičasy na trase, každý s vlastním časem nebo tempem.', 'se vaše tempo cestou mění, třeba na kopcovité trase, nebo máte plán pro každý úsek.'],
      'live-pace-speed-calculator': ['Až 5 cílů vedle sebe, každý s tempem, které vyžaduje. Hned vidíte, na které jste dost rychlí.', 'máte v hlavě víc než jeden cíl, třeba jistý čas a vysněný čas.'],
      tracker: ['Stránka, na které každý, kdo má váš kód, vidí vaši vzdálenost, čas a tempo, každých 5 minut.', 'chtějí rodina a přátelé sledovat vaši aktivitu na dálku.']
    },
    notes: { finish: 'Live Predictor Premium umí všechno, co Live Time Predictor, takže stačí jen jeden z nich.' }
  },
  settings: {
    title: 'K čemu slouží jednotlivá nastavení',
    intro: 'V telefonu otevřete {name} v aplikaci Connect IQ a klepněte na <b>Nastavení</b>. Tady jsou ve stejném pořadí i s výchozími hodnotami. Změna začne platit, až příště otevřete aktivitu na hodinkách.',
    faceIntro: 'V telefonu otevřete {name} v aplikaci Connect IQ a klepněte na <b>Nastavení</b>. U většiny hodinek je můžete měnit i tam: podržte MENU, zvolte <b>{face}</b>, stiskněte START a pak <b>{customize}</b>. Tady jsou ve stejném pořadí i s výchozími hodnotami.',
    on: 'Zapnuto',
    off: 'Vypnuto',
    upTo: { 3: 'Totéž pro 2 a 3.', 4: 'Totéž pro 2, 3 a 4.', 5: 'Totéž pro 2, 3, 4 a 5.' },
    drink: 'Pít',
    same: {
      unit: 'Jak hodinky ukazují, jak rychle jdete.',
      invert: 'Černá na bílé místo bílé na černé.',
      heart: 'Barevný oblouk kolem obrazovky s vaším srdečním tepem a jeho zónou. Jen na kulatých barevných displejích.',
      window: 'Tempo právě teď je průměr posledních sekund a tady určíte, kolika. S více sekundami je klidnější, s méně sekundami reaguje rychleji.',
      rotate: 'Když máte víc cílů, než se vejde na obrazovku. Jakmile splníte všechny, které vidíte, první uvolní místo dalšímu ze seznamu.',
      count: 'Kolik jich vidíte najednou. Čím méně, tím větší čísla.',
      alert: 'Hodinky čas od času zavibrují a ukážou zprávu, třeba připomínku, abyste se napili. Můžete mít až 3.',
      message: 'Text upozornění. Objeví se vedle slova {time}, takže pište stručně.',
      each: 'Jestli další číslo znamená minuty, nebo metry.',
      every: 'Jak často se upozornění opakuje. V minutách znamená 15 každých 15 minut. V metrech znamená 5000 každých 5 km.',
      lasts: 'Kolik sekund zpráva zůstane na obrazovce.'
    },
    pacer: {
      distance: 'Jakou máte před sebou vzdálenost, v metrech. 10 km je 10000.',
      time: 'Čas, kterého chcete dosáhnout. Pro 50 minut je to 0, 50 a 0.',
      swap: 'Průměrné tempo a tempo právě teď se na obrazovce střídají. Tady zvolíte, kolik sekund každé z nich zůstane.',
      summary: 'Když aktivitu uložíte, Garmin Connect si k ní uchová váš cíl, výsledný čas a průměrné tempo.',
      laps: 'Pro případ, že se hodinky a značky na trase neshodují. Když míjíte značku, stiskněte tlačítko Lap a vzdálenost se zvýší na nejbližší další celý okruh. Vypněte v aktivitě automatické okruhy, protože dělají totéž.',
      near: 'Když zapnete i tohle, tlačítko Lap přejde na nejbližší celý okruh, nahoru i dolů. Pomůže to, když jsou tam hodinky dřív než značka.',
      lap: 'Vzdálenost mezi značkami. 1000 znamená jednu na každý kilometr.',
      countdown: 'Ukazuje čas, který zbývá do vašeho cíle, místo zbývající vzdálenosti.',
      note: 'Některé hodinky mají méně nastavení. Ty nejstarší mají jen vzdálenost a čas.'
    },
    'split-pacer-pro': {
      distance: 'Jakou máte před sebou vzdálenost, v metrech. 10 km je 10000.',
      usePace: 'Jak si nastavíte konečný cíl. Vypnuto znamená čas uvedený níže. Zapnuto znamená tempo.',
      time: 'Čas, kterého chcete dosáhnout, pokud zvolíte čas. Pro 50 minut je to 0, 50 a 0.',
      pace: 'Vaše průměrné tempo na kilometr od startu do cíle, pokud zvolíte tempo.',
      count: 'Kolik mezičasů chcete před cílem. Při 0 je tam jen cíl. U některých hodinek nejvýše 2.',
      split: 'Jak daleko od startu mezičas je, v metrech. Začněte tím nejbližším.',
      splitUsePace: 'Jak si nastavíte cíl tohoto mezičasu. Vypnuto znamená čas. Zapnuto znamená tempo.',
      splitGoal: 'Kdy tam chcete být, vždy počítáno od startu: čas, nebo průměrné tempo. Platí jen to, co jste zvolili výše.'
    },
    'live-time-predictor': {
      record: 'Garmin Connect dostane graf každého odhadu od startu do cíle. Zapněte to, pokud chcete uchovat jen výsledné časy.',
      distance: 'Vzdálenost, pro kterou chcete znát výsledný čas, v metrech. 10 km je 10000. Nepotřebujete všech 5? Ostatní nechte tak, jak jsou.',
      rotate: 'Když máte víc vzdáleností, než se vejde na obrazovku. Jakmile máte za sebou všechny, které vidíte, první uvolní místo další ze seznamu.'
    },
    tracker: {
      id: 'Kód, který sdílíte, stejný jako na hodinkách. Pokud je tam <b>undefined</b>, otevřete jednou aktivitu s Trackerem a vraťte se sem.',
      newId: 'Vaše příští aktivita dostane nový Track ID. Pak se tato možnost sama vypne, aby vám nový kód zůstal.'
    },
    'live-predictor-premium': {
      record: 'Garmin Connect dostane graf každého odhadu od startu do cíle. Zapněte to, pokud chcete uchovat jen konečné výsledky.',
      useTime: 'Co je tento cíl. Vypnuto znamená vzdálenost a vidíte, kdy tam budete. Zapnuto znamená čas a vidíte, kam se dostanete.',
      distance: 'Cíl, když je to vzdálenost. Zadává se v metrech, takže 10 km je 10000.',
      time: 'Cíl, když je to čas. Pro půl hodiny je to 0, 30 a 0.',
      window: 'Tempo právě teď je průměr posledních sekund a tady určíte, kolika. Právě podle něj je vaše tempo zelené, nebo červené. S více sekundami je klidnější, s méně sekundami reaguje rychleji.',
      after: 'Po kolika sekundách začnou grafy v Garmin Connect. Na začátku je tam 10, nebo 60, podle toho, které tlačítko v obchodě jste použili.',
      mode: 'Co vidíte jako své tempo: průměr ({avg}), tempo právě teď ({now}), nebo střídavě obojí.',
      swap: 'Když se obě střídají, kolik sekund každé z nich zůstane.',
      noTotal: 'Garmin Connect dostane i společný graf času a vzdálenosti. Zapněte to, pokud ho chcete vynechat.',
      nothing: 'Do Garmin Connect se neodešle nic. Na hodinkách všechno funguje stejně.',
      note: 'Některé hodinky mají méně nastavení: nejvýše 3 cíle a žádná upozornění.'
    },
    'football-matches': {
      code: 'Kód, který hodinky ukázaly poprvé. S ním můžete své týmy kdykoli změnit na {page}. Samotný kód změnit nejde.',
      competition: 'Liga nebo pohár, u příštího zápasu i u toho, který se právě hraje.',
      venue: 'Stadion příštího zápasu, pokud je známý.',
      kickoff: 'Kdy začíná váš příští zápas.',
      teams: 'Celé názvy týmů. Vypněte to, pokud chcete vidět jen tři písmena.',
      seconds: 'Ukazuje sekundy vedle času, když se na hodinky díváte.',
      format: 'Formát nastavený v hodinkách, nebo vždy 24 hodin, nebo vždy AM a PM.',
      previous: 'Poslední výsledek zůstane na obrazovce, nad příštím zápasem.',
      sides: 'Dvě čísla pod datem. Vyberte si kroky, kalorie, počasí, příští příliv a další. Seznam závisí na tom, co vaše hodinky měří.',
      note: 'Na menších displejích je méně místa, takže na některých hodinkách nejsou celé názvy nebo předchozí zápas.'
    },
    'route-silhouette': {
      title: 'K čemu slouží jednotlivá nastavení verze zdarma',
      premium: 'Tady se nic nenastavuje. Je to adresa verze Premium v obchodě.',
      seconds: 'Ukazuje sekundy vedle času, když se na hodinky díváte.',
      background: 'Barva pozadí.',
      numbers: 'Barva času, data a čísel.',
      route: 'Barva obrysu.',
      units: 'Jestli se vzdálenost, tempo a rychlost ukazují v kilometrech, nebo v mílích.',
      show: 'Co z toho vidíte vedle času aktivity.'
    },
    'premium-route-silhouette': {
      title: 'K čemu slouží jednotlivá nastavení verze Premium',
      layout: 'Jak je obrazovka uspořádaná.',
      activity: 'Kterou aktivitu vidíte. Vždy tu nejnovější, tu, která je tam právě teď, nebo tu, kterou vyberete odkazem.',
      link: 'Adresa vybrané aktivity, k možnosti výše. Vložte odkaz na jednu ze svých aktivit ve Stravě. Jde to jen v telefonu.',
      fields: 'Co ukazuje každé číslo vedle trasy. Může se týkat aktivity, jako vzdálenost, tempo a čas, nebo vašeho dne, jako kroky, srdeční tep a příští příliv.',
      bottom: 'Tři čísla dole, ze stejného seznamu. Pokud chcete některé vynechat, zvolte <b>{none}</b>.',
      separators: 'Tenké čáry mezi částmi obrazovky.',
      show: 'Co z toho vidíte tam, kde je <b>{paceSpeed}</b>.',
      seconds: 'Ukazuje sekundy vedle času, když se na hodinky díváte.',
      always: 'Co zůstane, když obrazovka ztmavne, u hodinek se stále zapnutým displejem. Čas je vidět vždycky.',
      route: 'Barva obrysu.',
      numbers: 'Barva času a čísel.',
      labels: 'Barva malých slov, třeba {body}, a jednotek.',
      accent: 'Barva detailů, třeba data.',
      low: 'Pro hodinky bez displeje AMOLED. Když se na ně nedíváte, zůstane celý ciferník, nebo jen trasa a čas.',
      background: 'Obrázek na pozadí. Ty, které začínají slovem Auto, se podle slunce mění z denního na noční.',
      note: 'Některé hodinky mají méně nastavení. Obrázky například potřebují hodinky s větší pamětí.'
    },
    'live-pace-speed-calculator': {
      count: 'Kolik cílů vidíte najednou. Čím méně, tím větší čísla. Na začátku je nastaveno 3, nebo 5, podle toho, které tlačítko v obchodě jste použili.',
      goal: 'Cíl je vzdálenost v metrech a čas, za který ji chcete zvládnout.',
      rotate: 'Když máte víc cílů, než se vejde na obrazovku. Jakmile skončí všechny, které vidíte, první uvolní místo dalšímu ze seznamu.',
      window: 'Tempo právě teď je průměr posledních sekund a tady určíte, kolika. Právě podle něj je cíl bílý, nebo červený. S více sekundami je klidnější, s méně sekundami reaguje rychleji.',
      swap: 'Kolik sekund zůstane každá hodnota, když se dvě střídají: průměrné tempo a tempo právě teď, nebo vzdálenost a čas cíle.'
    }
  }
};
