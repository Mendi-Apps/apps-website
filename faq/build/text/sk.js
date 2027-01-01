/* The words of /faq/sk/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Časté otázky',
    description: 'Ako používať aplikácie pre Garmin od M. Mendelsona, krok za krokom a s obrázkami.'
  },
  top: { pick: 'Vyberte otázku a odpoveď sa rozbalí hneď pod ňou.' },
  controls: { play: 'Prehrať', pause: 'Pozastaviť', again: 'Od začiatku', distance: 'Prejdená vzdialenosť' },
  groups: { apps: 'Všetky aplikácie', 'watch-faces': 'Ciferníky', 'data-fields': 'Dátové polia' },
  general: {
    'not-showing': {
      title: 'Aplikáciu mám nainštalovanú, ale na hodinkách ju nevidím. Čo s tým?',
      has: 'Ciferníky, dátové polia a nápis „IQ!“ na obrazovke',
      intro: 'Samotná inštalácia aplikáciu na obrazovku nedostane. Najprv sa musí preniesť do hodiniek a potom si vyberiete, kde ju chcete používať.',
      cards: {
        sync: {
          title: 'Je už v hodinkách?',
          text: 'Aplikácia čaká na ďalšiu synchronizáciu. Majte hodinky blízko telefónu, otvorte aplikáciu Connect IQ, ťuknite na svoje hodinky a potom na zoznam ciferníkov alebo dátových polí. Vaša aplikácia by v tom zozname mala byť.',
          note: 'Máte viac než jedny hodinky? Skontrolujte, či sú vybrané tie správne.',
          alt: 'Aplikácia sa nainštaluje v telefóne. Potom sa hodinky zosynchronizujú a dostanú ju.'
        },
        face: {
          title: 'Ciferník: vyberte ho',
          text: 'Objaví sa až vtedy, keď si ho vyberiete ako ciferník hodiniek. Napríklad Route Silhouette:',
          note: 'Do niektorých hodiniek sa zmestí len pár ciferníkov, takže možno budete musieť najprv niektorý odstrániť.',
          alt: 'Na hodinkách: podržte MENU, otvorte Obrázok pozadia, prejdite na Route Silhouette a zvoľte Použiť.'
        },
        field: {
          title: 'Dátové pole: dajte mu obrazovku',
          text: 'Nie je to aplikácia, ktorá sa otvára. Nájdete ho v aktivite, na obrazovke, ktorú si pridáte. Napríklad Pacer:',
          note: 'Garmin dovoľuje používať najviac 2 dátové polia Connect IQ naraz.',
          alt: 'Na hodinkách: podržte MENU, otvorte nastavenia aktivity, pridajte obrazovku s údajmi s 1 poľom a vyberte Pacer.'
        },
        iq: {
          title: 'Je tam „IQ!“',
          text: 'Garmin to ukazuje, keď hodinky čakajú na aktualizáciu alebo keď sa v aplikácii niečo pokazilo. Aktualizujte hodinky. Ak nápis nezmizne, odstráňte aplikáciu v Connect IQ, synchronizujte, nainštalujte ju znova a synchronizujte ešte raz.',
          note: 'Objavil sa znova? Dajte mi vedieť: na stránke aplikácie v obchode Connect IQ zvoľte možnosť nahlásiť problém a napíšte, aké máte hodinky.',
          alt: 'Hodinky ukazujú IQ!. Po aktualizácii sa objaví ciferník.'
        }
      },
      list: {
        empty: ['Je tam, ale bez trasy alebo bez zápasu', 'Ešte ho treba prepojiť so Stravou alebo s vašimi tímami. Pozrite si, [čo robiť pri Route Silhouette](#route-silhouette-trouble) a [pri Football Matches](#football-matches-code).'],
        asks: ['Je tam, ale chce kód z kzl.io', 'Bezplatné skúšobné obdobie sa skončilo. Pozrite si, [ako vyriešiť problém s nákupom alebo skúšobným obdobím](#purchase-and-trial).']
      }
    },
    'look-and-options': {
      title: 'Ako zmením vzhľad a možnosti aplikácie?',
      has: 'V telefóne alebo priamo na hodinkách',
      intro: 'V telefóne to ide vždy. Pri väčšine hodiniek sa ciferníky dajú meniť aj priamo na hodinkách.',
      start: 'START',
      customize: 'Ikona s posuvníkmi',
      cards: {
        phone: {
          title: 'V telefóne',
          text: 'V aplikácii Connect IQ ťuknite na svoje hodinky a potom na zoznam ciferníkov alebo dátových polí. Vyberte aplikáciu, ťuknite na <b>Nastavenia</b>, zmeňte, čo chcete, a uložte to.',
          alt: 'V telefóne sa farba trasy zmení z červenej na bielu. Potom sa zmení aj na hodinkách.'
        },
        watch: {
          title: 'Priamo na hodinkách',
          text: 'Ide to len pri ciferníkoch, na väčšine hodiniek:',
          note: 'Ak tam takú možnosť nevidíte, použite telefón.',
          alt: 'Na hodinkách: podržte MENU, otvorte Obrázok pozadia, stlačte START, zvoľte ikonu s posuvníkmi a zmeňte farbu trasy na bielu.'
        }
      },
      list: {
        same: ['Zmena možnosti nič neurobila', 'Skôr než z nastavení odídete, uložte ich a nechajte telefón blízko hodiniek. Dátové pole sa zmení, keď nabudúce otvoríte aktivitu.'],
        each: ['Na čo jednotlivé možnosti slúžia?', 'Je to na konci odpovede o každej aplikácii, jedna po druhej:']
      }
    },
    'trial-or-not': {
      title: 'Ktoré tlačidlo v obchode zvoliť, „{try}“ alebo „{gpay}“?',
      has: 'S bezplatným skúšobným obdobím (Kiezel Pay) alebo bez neho (Garmin Pay)',
      intro: 'Aplikácia je v oboch prípadoch rovnaká a platíte raz, bez predplatného. Líši sa len to, kto vybavuje platbu: Kiezel Pay alebo Garmin.',
      list: {
        trial: ['Bezplatné skúšobné obdobie', '{h} hodín. Potom je rozhodnutie na vás.', 'Nie je. Zaplatíte a aplikácia je vaša.'],
        where: ['Kde sa platí', 'Na [kzl.io/code](https://kzl.io/code), v telefóne alebo na počítači. Kód, ktorý tam zadáte, vám ukážu hodinky.', 'Priamo v obchode Connect IQ, cez váš účet Garmin.'],
        ways: ['Spôsoby platby', 'Karty a PayPal a k tomu ďalšie možnosti podľa krajiny. Tu je výber väčší.', 'Visa, Mastercard, American Express a Discover, v krajinách, kde Garmin aplikácie predáva.'],
        memory: ['Hodinky s malou pamäťou', 'Súčasťou aplikácie je aj časť, ktorá sa stará o licenciu, a tá zaberá pamäť. Na takých hodinkách preto môže byť aplikácia o niečo jednoduchšia alebo týmto spôsobom nedostupná.', 'O licenciu sa stará obchod, takže aplikácii zostane celá pamäť. Preto je dostupná na niekoľkých hodinkách navyše.'],
        again: ['Nová inštalácia', 'Druhýkrát neplatíte. Odomknite ju na [kzl.io/unlock](https://kzl.io/unlock) e-mailom, ktorý ste použili pri platbe.', 'Druhýkrát neplatíte. Funguje na všetkých kompatibilných hodinkách vo vašom účte Garmin.'],
        back: ['Vrátenie peňazí', 'Do 30 dní, cez [podporu Kiezel Pay](https://kiezelpay.com/contact).', 'Do 48 hodín, v aplikácii Connect IQ.']
      },
      notes: [
        'Garmin Pay je zároveň názov peňaženky, ktorou sa platí hodinkami v obchodoch. Na kúpu aplikácie ju na hodinkách nepotrebujete.',
        'Stále váhate? Vyberte si, čo je pre vás pohodlnejšie: aplikácia je rovnaká. Ak vaše hodinky na jednej stránke nie sú, skúste druhú. A ak ste už aplikáciu kúpili, pozrite si, [ako vyriešiť problém s nákupom alebo skúšobným obdobím](#purchase-and-trial).'
      ]
    },
    'purchase-and-trial': {
      title: 'Ako vyriešim problém s nákupom alebo skúšobným obdobím?',
      has: 'Kódy, platby, účtenky a vrátenie peňazí',
      intro: 'Nájdite, čo sa vám práve deje. Niektoré odpovede závisia od toho, ktoré tlačidlo v obchode ste použili: „{try}“ znamená Kiezel Pay a „{gpay}“ znamená Garmin.',
      list: {
        over: ['Hodinky ukazujú kód z kzl.io', 'Vašich {h} hodín zadarmo uplynulo. Ak si chcete aplikáciu nechať, otvorte [kzl.io/code](https://kzl.io/code), zadajte kód z hodiniek a zaplaťte tam. Nechajte hodinky pripojené k telefónu a aplikácia sa do 5 minút sama odomkne. Nechcete ju? Stačí ju odstrániť. Nič sa nikdy nestrhne automaticky.'],
        expired: ['Kód nefunguje', 'Každý kód platí hodinu. Reštartujte hodinky, dostanete nový, a skontrolujte, či ste zadali ten, ktorý je práve teraz na obrazovke.'],
        other: ['Chcem radšej zaplatiť druhým spôsobom', 'Nainštalujte aplikáciu znova druhým tlačidlom v obchode a tú prvú odstráňte. Tu je [porovnanie oboch spôsobov](#trial-or-not).'],
        paid: ['Už mám zaplatené, a stále to chce kód', 'Otvorte [kzl.io/unlock](https://kzl.io/unlock) a zadajte kód z hodiniek a e-mail, ktorý ste použili pri platbe. Musí to byť ten istý e-mail. Bol to balíček aplikácií (bundle)? Pozrite si, [ako odomknúť aplikácie z balíčka](#bundle).'],
        none: ['Mám zaplatené v obchode a žiadny kód neprišiel', 'Žiadny nepotrebujete. S tlačidlom „{gpay}“ je aplikácia hneď odomknutá. Ak kód ukazuje Route Silhouette alebo Football Matches, s platbou to nesúvisí: slúži na [prepojenie so Stravou](#route-silhouette-strava) alebo na [výber tímov](#football-matches-teams).'],
        receipt: ['Potrebujem starší nákup alebo účtenku', 'Pri Kiezel Pay je to na [kiezelpay.com/purchase-history](https://kiezelpay.com/purchase-history). Pri Garmine otvorte aplikáciu Connect IQ, ťuknite na svoju profilovú fotku a otvorte históriu nákupov.'],
        back: ['Chcem peniaze späť', 'Pri Kiezel Pay napíšte [ich podpore](https://kiezelpay.com/contact) do 30 dní. Pri Garmine máte 48 hodín: v histórii nákupov v aplikácii Connect IQ vyberte aplikáciu, nahláste problém a požiadajte o vrátenie peňazí.'],
        free: ['Ktoré aplikácie sú zadarmo?', '{free}. Nie je v nich čo odomykať.']
      }
    },
    bundle: {
      title: 'Mám kúpený balíček aplikácií (bundle), ale hodinky stále pýtajú platbu. Čo s tým?',
      has: 'Ako odomknúť každú aplikáciu vďaka nákupu cez Kiezel Pay',
      intro: 'Nič ďalšie platiť nemusíte. Každá aplikácia z balíčka má vlastné bezplatné skúšobné obdobie {h} hodín, a keď sa skončí, hodinky ukážu kód. Práve vtedy aplikáciu odomknete, len raz, nákupom, ktorý už máte za sebou.',
      cards: {
        code: {
          title: 'Otvorte adresu, ktorú ukazujú hodinky',
          text: 'Je to [kzl.io/code](https://kzl.io/code). Otvorte ju v telefóne alebo na počítači.',
          alt: 'Bezplatné skúšobné obdobie aplikácie sa skončí a hodinky ukážu adresu kzl.io/code a kód.'
        },
        choose: {
          title: 'Zvoľte „Already Purchased“',
          text: 'Kód na tejto prvej stránke nezadávajte, vedie totiž k novému nákupu. Ťuknite na <b>Already Purchased</b> (už zakúpené).',
          alt: 'V telefóne stránka žiada kód a prst ťukne na Already Purchased.'
        },
        unlock: {
          title: 'Zadajte svoj e-mail a kód',
          text: 'Použite e-mail, cez ktorý ste balíček kúpili, a kód, ktorý je na hodinkách práve teraz. Potom ťuknite na <b>Unlock</b> (odomknúť).',
          alt: 'V telefóne sú vyplnené e-mail a kód a prst ťukne na Unlock.'
        },
        open: {
          title: 'Počkajte, kým sa aplikácia odomkne',
          text: 'Trvá to najviac 5 minút. Nechajte hodinky pripojené k telefónu a telefón pripojený na internet.',
          note: 'Kód tam stále je? Ak ide o dátové pole, ukončite aktivitu a otvorte ju znova.',
          alt: 'Kód zmizne z obrazovky hodiniek a aplikácia je späť.'
        }
      },
      list: {
        each: ['Musím to urobiť pri každej aplikácii?', 'Áno, pri každej raz, keď si to vypýta. E-mail je vždy rovnaký a kód je ten, ktorý ukazuje daná aplikácia. Ak váš balíček zahŕňa aj aplikácie, ktoré ešte len vydám, pri nich je to rovnaké.'],
        none: ['Jedna z aplikácií žiadny kód neukazuje', 'V tom prípade netreba robiť nič. Buď jej ešte beží bezplatné skúšobné obdobie, alebo už je odomknutá.'],
        expired: ['Stránka kód neprijme', 'Každý kód platí hodinu. Reštartujte hodinky a dostanete nový.'],
        email: ['Stránka tvrdí, že nemám nič kúpené', 'Skontrolujte, či je to e-mail, na ktorý prišla účtenka za balíček, a či táto aplikácia do balíčka patrí. Ak všetko sedí, napíšte [podpore Kiezel Pay](https://kiezelpay.com/contact).'],
        store: ['Obchod pýta platbu ešte pred inštaláciou', 'To je verzia „{gpay}“, ktorá sa platí Garminu. Váš balíček je od Kiezel Pay: nainštalujte aplikáciu tlačidlom „{try}“.']
      }
    },
    internet: {
      title: 'Prečo aplikácia žiada o prístup na internet?',
      has: 'Na čo slúži a ktoré aplikácie ho nepotrebujú',
      intro: 'Pretože potrebuje niečo, čo v hodinkách nie je. Spojenie ide cez telefón a dôvody sú len tri.',
      list: {
        license: ['Aby sa postarala o licenciu', 'Potrebuje ho každá aplikácia nainštalovaná cez „{try}“, aby mohla odpočítavať skúšobné obdobie a po zaplatení sa odomknúť.'],
        data: ['Aby niečo získala zvonka', 'Vašu trasu zo Stravy, skóre zápasu alebo najbližší príliv na ciferníku. Tracker cez internet ukazuje vašu aktivitu ľuďom, ktorí vás sledujú.'],
        usage: ['Aby odoslala krátky záznam o používaní', 'Napríklad na akých hodinkách aplikácia beží. Pozrite si, [čo sa zhromažďuje](#usage-data).'],
        offline: ['Niektoré oň ani nežiadajú', 'S tlačidlom „{gpay}“ sú to {offline}.']
      }
    },
    'usage-data': {
      title: 'Zhromažďujú aplikácie údaje o tom, ako ich používam?',
      has: 'Čo sa zhromažďuje a čo nikdy',
      intro: 'Áno, niekoľko: napríklad model hodiniek, ich jazyk a rok narodenia a pohlavie z vášho profilu Garmin. Nikdy vaše meno, e-mail ani účet Garmin. Údaje sa nikdy nepredávajú ani nepoužívajú na reklamu. V zásadách ochrany osobných údajov nájdete všetko, aj to, ako požiadať o ich vymazanie.',
      read: 'Prečítať zásady ochrany osobných údajov'
    }
  },
  pacer: {
    title: 'Ako sa používa Pacer Data Field?',
    intro: 'Zadajte vzdialenosť a cieľový čas a Pacer vám ukáže tempo, ktoré na to potrebujete. Pomalý začiatok? Tempo sa hneď prepočíta.',
    sports: 'Nielen na beh. Pacer funguje pri každej aktivite, ktorá meria vzdialenosť, napríklad na bicykli, pri chôdzi alebo na túre, a ukazuje tempo alebo rýchlosť.',
    race: {
      label: 'Príklad: beh na 10 km za 50:00',
      alt: 'Hodinky s poľom Pacer na 5. kilometri, v čase 26:00. Odhad je 52:00, načerveno svieti +2:00 a potrebné tempo je 4:48 na km.',
      says: [
        'Začínate zľahka, tempom 5:12 na km.',
        'Polovica za 26:00. Ak odteraz pobežíte 4:48 na km, stále to stihnete.',
        'Zrýchlite na 4:40 a strata sa zmenšuje.',
        'Už je to zelené: ste späť na ceste k cieľu.',
        'Vydržte a budete v cieli skôr, než ste plánovali.',
        'Hotovo za 49:20, o 40 sekúnd rýchlejšie, než bol cieľ. Výsledok zostane na obrazovke.'
      ]
    },
    steps: {
      title: 'Nastavenie v 4 krokoch',
      install: {
        title: 'Nainštalujte',
        text: 'Obe tlačidlá otvoria obchod Connect IQ a dostanete z nich ten istý Pacer. Bezplatná skúšobná verzia je dostupná pre menej hodiniek, takže ak tam tie vaše nie sú, použite druhé tlačidlo. Potom počkajte, kým sa hodinky zosynchronizujú.',
        trial: '{h} hodín zadarmo. Potom je rozhodnutie na vás.',
        buy: 'Oficiálna platba cez Garmin.',
        alt: 'Aplikácia sa prenesie z telefónu do hodiniek.'
      },
      goal: {
        title: 'Zadajte svoj cieľ',
        text: 'V telefóne otvorte Pacer v aplikácii Connect IQ a ťuknite na <b>Nastavenia</b>. Vzdialenosť sa zadáva v metroch, pre 10 km teda zadajte 10000. Čas sa zadáva v hodinách, minútach a sekundách. Môžete tam aj prepnúť z tempa na rýchlosť.',
        alt: 'Nastavenia v telefóne: cieľová vzdialenosť 10000, 0 hodín, 50 minút a 0 sekúnd.'
      },
      add: {
        title: 'Dajte mu vlastnú obrazovku',
        text: 'Na hodinkách vyberte aktivitu, napríklad Beh, a pridajte obrazovku s údajmi len pre Pacer, s jediným poľom:',
        path: { hold: 'Podržte MENU', run: 'Beh', settings: 'Nastavenia behu', one: '1 pole', iq: 'Polia Connect IQ' },
        note: 'To isté urobte pri každej aktivite, v ktorej chcete Pacer používať. Názvy sa pri jednotlivých hodinkách trochu líšia. Pri Instinct 2 zvoľte rozloženie s dvoma poľami.',
        alt: 'Ponuky hodiniek jedna po druhej až k Pacer Data Field.'
      },
      go: {
        title: 'Vyrazte',
        text: 'Spustite aktivitu a prejdite na obrazovku s poľom Pacer. Potom už len držte tempo, ktoré vám ukazuje.',
        alt: 'Hodinky prejdú z inej obrazovky s údajmi na tú s poľom Pacer.'
      }
    },
    parts: {
      title: 'Čo hovoria jednotlivé čísla',
      alt: 'Obrazovka s poľom Pacer na 5. kilometri z príkladu.',
      dist: ['Vzdialenosť', 'Koľko už máte za sebou.'],
      own: ['Vaše tempo', 'Strieda sa priemerné tempo ({avg}) a tempo práve teraz ({now}).'],
      left: ['Koľko zostáva', 'Zostávajúca vzdialenosť a váš výsledný čas, ak udržíte priemerné tempo.'],
      need: ['Potrebné tempo', 'Odtiaľto až do cieľa. Tohto tempa sa držte.'],
      gap: ['Náskok alebo strata', 'Očakávaný rozdiel oproti cieľovému času na konci. Zelená a − znamenajú náskok, červená a + stratu.'],
      time: ['Čas', 'Váš doterajší čas.'],
      hr: ['Farebný oblúk', 'Váš srdcový tep a jeho zóna, na väčšine okrúhlych hodiniek s farebným displejom. V nastaveniach ho môžete vypnúť.']
    }
  },
  'split-pacer-pro': {
    title: 'Ako sa používa Split Pacer Pro?',
    intro: 'Zadajte cieľový čas a až 4 medzičasy na trase. Na obrazovke uvidíte tempo, ktoré potrebujete k ďalšiemu medzičasu, a čas, s ktorým by ste dorazili do cieľa. Stratili ste čas v stúpaní? Všetko sa hneď prepočíta.',
    sports: 'Nielen na beh. Split Pacer Pro funguje pri každej aktivite, ktorá meria vzdialenosť, napríklad na bicykli, pri chôdzi alebo na túre, a ukazuje tempo alebo rýchlosť.',
    race: {
      label: 'Príklad: 10 km za 50:00, s medzičasmi na 3. a 6. km',
      alt: 'Hodinky so Split Pacer Pro na 4,5 km, medzi medzičasmi na 3. a 6. km. Odhad pre 6. km je 30:30, načerveno svieti +0:30 a potrebné tempo je 4:45 na km. Dole je cieľ: 50:50, strata 50 sekúnd.',
      says: [
        'Začínate rýchlo, tempom 4:55 na km.',
        'Prvý medzičas, náskok 15 sekúnd. Ďalší úsek sa objaví sám.',
        'V stúpaní spomalíte na 5:25. Náskok sa rozplynie a začnete strácať.',
        'Koniec stúpania, strata 1 minúta. Až do cieľa teraz potrebujete tempo 4:45 na km.',
        'Dolu kopcom bežíte 4:40 a strata sa zmenšuje.',
        'Už je to zelené: cieľový čas opäť stíhate.',
        'Hotovo za 49:40, o 20 sekúnd rýchlejšie, než bol cieľ. Výsledok zostane na obrazovke.'
      ]
    },
    steps: {
      title: 'Nastavenie v 5 krokoch',
      install: {
        title: 'Nainštalujte',
        text: 'Obe tlačidlá otvoria obchod Connect IQ a dostanete z nich ten istý Split Pacer Pro. Bezplatná skúšobná verzia je dostupná pre menej hodiniek, takže ak tam tie vaše nie sú, použite druhé tlačidlo. Potom počkajte, kým sa hodinky zosynchronizujú.',
        alt: 'Aplikácia sa prenesie z telefónu do hodiniek.'
      },
      goal: {
        title: 'Zadajte cieľ',
        text: 'V telefóne otvorte Split Pacer Pro v aplikácii Connect IQ a ťuknite na <b>Nastavenia</b>. Ako prvý je tam konečný cieľ. Vzdialenosť sa zadáva v metroch, aj keď hodinky ukazujú míle, pre 10 km teda zadajte 10000. Čas sa zadáva v hodinách, minútach a sekundách.',
        alt: 'Nastavenia v telefóne: konečná vzdialenosť 10000, 0 hodín, 50 minút a 0 sekúnd.'
      },
      splits: {
        title: 'Pridajte medzičasy',
        text: 'Nižšie zvoľte, koľko medzičasov chcete (v aplikácii sa volajú „splits“), a ku každému zadajte vzdialenosť a čas, od najbližšieho po najvzdialenejší. Oboje sa počíta od štartu: 3 km za 15:00, 6 km za 30:00.',
        note: 'Niektoré hodinky zvládnu najviac 2 medzičasy. Chcete radšej zadať tempo než čas? Na väčšine hodiniek sa to dá: je to vaše priemerné tempo od štartu, na km. Na konci zoznamu môžete obrazovku prepnúť z tempa na rýchlosť.',
        alt: 'Nastavenia v telefóne: 2 medzičasy, 3000 metrov za 15 minút a 6000 metrov za 30 minút.'
      },
      add: {
        title: 'Dajte mu vlastnú obrazovku',
        text: 'Na hodinkách vyberte aktivitu, napríklad Beh, a pridajte obrazovku s údajmi len pre Split Pacer Pro, s jediným poľom:',
        note: 'To isté urobte pri každej aktivite, v ktorej ho chcete používať. Názvy sa pri jednotlivých hodinkách trochu líšia. Pri Instinct 2 zvoľte rozloženie s dvoma poľami.',
        alt: 'Ponuky hodiniek jedna po druhej až k Split Pacer Pro.'
      },
      go: {
        title: 'Vyrazte',
        text: 'Spustite aktivitu, prejdite na obrazovku so Split Pacer Pro a držte tempo, ktoré vám ukazuje. Keď dokončíte úsek, výsledok sa presunie hore a ďalší úsek sa objaví sám.',
        note: 'Pri väčšine hodiniek potom svoje medzičasy nájdete aj v Garmin Connect.',
        alt: 'Hodinky prejdú na Split Pacer Pro. Na 3. km sa končí prvý úsek časom 14:45 a objaví sa úsek do 6. km.'
      }
    },
    parts: {
      title: 'Čo hovoria jednotlivé čísla',
      alt: 'Obrazovka so Split Pacer Pro na 4,5 km z príkladu.',
      seg: ['Aktuálny úsek', 'Kde sa začína a kde sa končí.'],
      last: ['Posledný medzičas', 'Vzdialenosť, váš čas na tom mieste a rozdiel oproti plánu.'],
      gap: ['Náskok alebo strata', 'Očakávaný rozdiel oproti plánu na konci tohto úseku. Zelená a − znamenajú náskok, červená a + stratu.'],
      need: ['Potrebné tempo', 'Odtiaľto do konca tohto úseku. Tohto tempa sa držte. Ak vidíte --, čas, ktorý ste pre tento úsek zadali, už vypršal.'],
      now: ['Vaše tempo práve teraz', 'Zelené, keď stačí, červené, keď je príliš pomalé.'],
      eta: ['Váš čas na konci úseku', 'Celkový čas, s ktorým tam dorazíte, ak udržíte priemerné tempo.'],
      time: ['Čas', 'Váš doterajší čas.'],
      dist: ['Vzdialenosť', 'Koľko už máte za sebou. Pruh sa plní až do konca úseku.'],
      hr: ['Farebný oblúk', 'Váš srdcový tep a jeho zóna, na okrúhlych hodinkách s farebným displejom. V nastaveniach ho môžete vypnúť.'],
      finish: ['Cieľ', 'Vľavo je vzdialenosť a tempo, ktoré k cieľu potrebujete. Vpravo je očakávaný náskok alebo strata a váš výsledný čas. Po poslednom medzičase sa cieľ presunie na hlavné miesto.'],
      note: 'Niektoré hodinky, napríklad tie bez farebného displeja, ukazujú menej čísel. Tam sa riaďte znamienkom: − je náskok, + je strata.'
    }
  },
  'live-time-predictor': {
    title: 'Ako sa používa Live Time Predictor?',
    intro: 'Ukazuje váš výsledný čas pre až 5 vzdialeností naraz, ešte skôr, než tam dorazíte. Padne dnes rekord? Uvidíte, ako sa blíži.',
    sports: 'Nielen na beh. Live Time Predictor funguje pri každej aktivite, ktorá meria vzdialenosť, napríklad na bicykli, pri chôdzi alebo na túre.',
    race: {
      label: 'Príklad: beh na 10 km s osobným rekordom 52:00',
      alt: 'Hodinky s Live Time Predictor na 6. km, v čase 31:30. 5 km je zelenou, za 26:30. Odhaduje 52:30 na 10 km, 1:18:45 na 15 km, 1:50:45 na 21,1 km a 3:41:31 na 42,2 km.',
      says: [
        'Začínate zľahka. Ak to tak pôjde ďalej, 10 km zvládnete asi za 55 minút.',
        'Zrýchlite na 5:00 na km a všetky odhady začnú klesať.',
        '5 km za 26:30. Zozelenie a váš čas tam zostane.',
        'Odhad na 10 km ďalej klesá. Už je pod 53 minútami.',
        '10 km za 52:00: presne ako váš rekord.',
        'Vydržte a bude z toho nový rekord.',
        '10 km za 51:30, váš najlepší čas vôbec. Dlhšie vzdialenosti ukazujú, čo by vám toto tempo prinieslo.'
      ]
    },
    steps: {
      title: 'Nastavenie v 4 krokoch',
      install: {
        title: 'Nainštalujte',
        text: 'Tlačidlo otvorí obchod Connect IQ. Live Time Predictor je zadarmo. Potom počkajte, kým sa hodinky zosynchronizujú.',
        alt: 'Aplikácia sa prenesie z telefónu do hodiniek.'
      },
      distances: {
        title: 'Vyberte si vzdialenosti',
        text: 'Na začiatku je nastavených 5, 10, 15, 21,1 a 42,2 km. Ak vám to vyhovuje, tento krok preskočte. Ak ich chcete zmeniť, otvorte v telefóne Live Time Predictor v aplikácii Connect IQ a ťuknite na <b>Nastavenia</b>. Zvoľte, koľko ich má byť na obrazovke, najviac 5, a každú zadajte v metroch.',
        note: 'Môžete si nastaviť aj upozornenia, najviac 3: vždy po určitom počte minút alebo metrov hodinky zavibrujú a ukážu vašu správu, napríklad pripomienku, aby ste sa napili.',
        alt: 'Nastavenia v telefóne: 5 vzdialeností na obrazovke, teda 5000, 10000, 15000, 21097 a 42195 metrov.'
      },
      add: {
        title: 'Dajte mu vlastnú obrazovku',
        text: 'Na hodinkách vyberte aktivitu, napríklad Beh, a pridajte obrazovku s údajmi len pre Live Time Predictor, s jediným poľom:',
        note: 'To isté urobte pri každej aktivite, v ktorej ho chcete používať. Názvy sa pri jednotlivých hodinkách trochu líšia. Pri Instinct 2 zvoľte rozloženie s dvoma poľami.',
        alt: 'Ponuky hodiniek jedna po druhej až k Live Time Predictor.'
      },
      go: {
        title: 'Vyrazte',
        text: 'Spustite aktivitu a prejdite na obrazovku s Live Time Predictor. Odhady vás budú sprevádzať až do konca.',
        alt: 'Hodinky prejdú z inej obrazovky s údajmi na tú s poľom Live Time Predictor.'
      }
    },
    parts: {
      title: 'Čo hovoria jednotlivé čísla',
      alt: 'Obrazovka Live Time Predictor na 6. km z príkladu.',
      dist: ['Vzdialenosť', 'Koľko už máte za sebou.'],
      own: ['Vaše priemerné tempo', 'Zelené, keď ste práve teraz rýchlejší než váš priemer, červené, keď ste pomalší.'],
      reached: ['Vzdialenosť, ktorú už máte za sebou', 'Zozelenie a váš čas na tom mieste zostane na obrazovke.'],
      next: ['Ďalšie vzdialenosti', 'Váš čas na každej z nich, ak udržíte priemerné tempo.'],
      time: ['Čas', 'Váš doterajší čas.']
    }
  },
  tracker: {
    title: 'Ako sa používa Tracker Data Field?',
    intro: 'Rodina a priatelia sledujú vašu aktivitu odkiaľkoľvek, na akomkoľvek telefóne alebo počítači. Nepotrebujú aplikáciu ani účet, stačí im stránka a váš Track ID.',
    sports: 'Nielen na beh. Tracker funguje pri každej aktivite, ktorá meria vzdialenosť, napríklad na bicykli, pri chôdzi alebo na túre.',
    race: {
      label: 'Príklad: čo vidia vaši fanúšikovia, keď bežíte 10 km',
      alt: 'Telefón so stránkou, ktorú si otvoria vaši fanúšikovia, na 4,81 km z príkladu: 25:00, priemerné tempo 5:11 na km, stav „Zaznamenáva sa“ a ďalšia aktualizácia o 5:00.',
      says: [
        'Vybiehate. Hodinky každých 5 minút odošlú vaše údaje.',
        'Prvá aktualizácia: 0,95 km za 5:00.',
        'Bežíte ďalej a stránka odpočítava čas do ďalšej.',
        'Po 25 minútach vidia fanúšikovia 4,81 km s tempom 5:11 na km.',
        'Nemusia nič robiť. Čísla sa menia samy.',
        'Hotovo: 10 km za 50:30. Fanúšikovia to už vedia tiež.'
      ]
    },
    steps: {
      title: 'Nastavenie v 5 krokoch',
      install: {
        title: 'Nainštalujte',
        text: 'Obe tlačidlá otvoria obchod Connect IQ a dostanete z nich ten istý Tracker. Niektoré hodinky sú dostupné len pri jednom z nich, takže ak tam tie vaše nie sú, použite druhé tlačidlo. Potom počkajte, kým sa hodinky zosynchronizujú.',
        alt: 'Aplikácia sa prenesie z telefónu do hodiniek.'
      },
      add: {
        title: 'Dajte mu vlastnú obrazovku',
        text: 'Na hodinkách vyberte aktivitu, napríklad Beh, a pridajte obrazovku s údajmi len pre Tracker, s jediným poľom:',
        note: 'To isté urobte pri každej aktivite, v ktorej ho chcete používať. Názvy sa pri jednotlivých hodinkách trochu líšia. Pri Instinct 2 zvoľte rozloženie s dvoma poľami.',
        alt: 'Ponuky hodiniek jedna po druhej až k Tracker Data Field.'
      },
      share: {
        title: 'Zdieľajte svoj Track ID',
        text: 'Otvorte aktivitu a prejdite na obrazovku s Trackerom. Kód, ktorý tam je, je váš Track ID. Pošlite ho fanúšikom aj s adresou <b>apps.mmendelson.com/tracker</b>. Zostáva rovnaký pre všetky aktivity, takže to stačí urobiť raz.',
        note: 'Chcete nový? V telefóne otvorte Tracker v aplikácii Connect IQ, ťuknite na Nastavenia a zapnite možnosť na vytvorenie nového Track ID. Dostane ho vaša najbližšia aktivita a možnosť sa sama vypne, aby vám nový kód zostal.',
        alt: 'Hodinky ukazujú Track Id: 7K2QX. Kód odchádza priateľovi v správe aj s adresou stránky.'
      },
      follow: {
        title: 'Fanúšikovia ho zadajú na stránke',
        text: 'Otvoria stránku, zadajú váš Track ID a ťuknú na <b>{track}</b>. To je všetko. Odvtedy sa stránka každých 5 minút sama aktualizuje.',
        note: 'Keď spustíte aktivitu, môže trvať až 10 minút, kým sa objavia prvé čísla.',
        alt: 'Na stránke niekto zadá 7K2QX a ťukne na „Sledovať“. Objavia sa čísla z aktivity a menia sa každých 5 minút.'
      },
      go: {
        title: 'Vyrazte',
        text: 'Spustite aktivitu a vezmite si so sebou telefón, pripojený k hodinkám aj k internetu. Vaše údaje odosiela práve telefón.',
        note: 'Na konci počkajte asi 5 minút medzi zastavením a uložením, aby fanúšikovia dostali konečné čísla. Vidieť ich môžu až 24 hodín.',
        alt: 'Hodinky prejdú z inej obrazovky s údajmi na tú s Track ID.'
      }
    },
    parts: {
      title: 'Čo vidia vaši fanúšikovia',
      alt: 'Čísla na stránke na 4,81 km z príkladu.',
      next: ['Ďalšia aktualizácia', 'O aký čas stránka sama ukáže nové čísla.'],
      clock: ['Čas na hodinkách', 'Kedy hodinky tieto čísla odoslali. Ak ste v inom časovom pásme, je to váš čas, nie ich.'],
      elapsed: ['Uplynutý čas', 'Ako dlho už ste na ceste, bez prestávok.'],
      pace: ['Tempo a rýchlosť', 'Váš priemer od štartu.'],
      dist: ['Vzdialenosť', 'Koľko už máte za sebou.'],
      heart: ['Srdcový tep', 'Váš priemer od štartu.'],
      laps: ['Okruhy', 'Okruh, v ktorom práve ste. Ak ho hodinky označujú po každom km, je to zároveň kilometer, na ktorom ste.'],
      status: ['Stav', 'Či aktivita beží, je pozastavená alebo sa skončila.'],
      note: 'Nižšie stránka ukazuje aj to, aké máte hodinky a akému športu sa venujete.'
    }
  },
  'live-predictor-premium': {
    title: 'Ako sa používa Live Predictor Premium?',
    intro: 'Zvoľte si až 5 cieľov, každý ako vzdialenosť alebo ako čas. Obrazovka ukazuje váš čas na každej vzdialenosti a to, kam sa dostanete za každý čas, podľa toho, ako to išlo doteraz.',
    sports: 'Nielen na beh. Live Predictor Premium funguje pri každej aktivite, ktorá meria vzdialenosť, napríklad na bicykli, pri chôdzi alebo na túre, a ukazuje tempo alebo rýchlosť.',
    race: {
      label: 'Príklad: 5 km, 30 minút a 10 km v jednom behu',
      alt: 'Hodinky s Live Predictor Premium na 5,4 km, v čase 28:06. 5 km je zelenou, za 26:10. Odhaduje 5,77 km za 30 minút a 52:02 na 10 km.',
      says: [
        'Začínate zľahka. Ak to tak pôjde ďalej, 10 km zvládnete asi za 53 minút.',
        'Zrýchlite na 4:50 na km a všetky tri sa zlepšia.',
        'Prvý cieľ: 5 km za 26:10. Zozelenie a zostane tam.',
        'Ďalší je čas. Kam sa dostanete za 30 minút?',
        '5,79 km. Aj tento je splnený.',
        'Zostáva už len 10 km a čas stále klesá.',
        '10 km za 50:20. Všetky tri výsledky zostanú na obrazovke.'
      ]
    },
    steps: {
      title: 'Nastavenie v 4 krokoch',
      install: {
        title: 'Nainštalujte',
        text: 'Obe tlačidlá otvoria obchod Connect IQ a dostanete z nich ten istý Live Predictor Premium. Niektoré hodinky sú dostupné len pri jednom z nich, takže ak tam tie vaše nie sú, použite druhé tlačidlo. Potom počkajte, kým sa hodinky zosynchronizujú.',
        alt: 'Aplikácia sa prenesie z telefónu do hodiniek.'
      },
      targets: {
        title: 'Vyberte si ciele',
        text: 'V telefóne otvorte Live Predictor Premium v aplikácii Connect IQ a ťuknite na <b>Nastavenia</b>. Zvoľte, koľko cieľov chcete, a každú vzdialenosť zadajte v metroch. Chcete radšej čas? Zapnite prepínač nad danou vzdialenosťou a zadajte hodiny, minúty a sekundy.',
        note: 'Niektoré hodinky zvládnu najviac 3 ciele. Väčšina má aj upozornenia, najviac 3: vždy po určitom počte minút alebo metrov hodinky zavibrujú a ukážu vašu správu, napríklad pripomienku, aby ste sa napili. Môžete tam aj prepnúť z tempa na rýchlosť.',
        alt: 'Nastavenia v telefóne: 3 ciele, teda 5000 metrov, 30 minút a 10000 metrov.'
      },
      add: {
        title: 'Dajte mu vlastnú obrazovku',
        text: 'Na hodinkách vyberte aktivitu, napríklad Beh, a pridajte obrazovku s údajmi len pre Live Predictor Premium, s jediným poľom:',
        note: 'To isté urobte pri každej aktivite, v ktorej ho chcete používať. Názvy sa pri jednotlivých hodinkách trochu líšia. Pri Instinct 2 zvoľte rozloženie s dvoma poľami.',
        alt: 'Ponuky hodiniek jedna po druhej až k Live Predictor Premium.'
      },
      go: {
        title: 'Vyrazte',
        text: 'Spustite aktivitu a prejdite na obrazovku s Live Predictor Premium. Odhady vás budú sprevádzať až do konca.',
        alt: 'Hodinky prejdú z inej obrazovky s údajmi na tú s poľom Live Predictor Premium.'
      }
    },
    parts: {
      title: 'Čo hovoria jednotlivé čísla',
      alt: 'Obrazovka Live Predictor Premium na 5,4 km z príkladu.',
      dist: ['Vzdialenosť', 'Koľko už máte za sebou.'],
      own: ['Vaše tempo', 'Váš priemer ({avg}). Zelený, keď ste práve teraz rýchlejší, červený, keď ste pomalší. V nastaveniach si namiesto neho môžete zvoliť tempo práve teraz ({now}) alebo striedanie oboch.'],
      reached: ['Splnený cieľ', 'Zozelenie a váš výsledok zostane na obrazovke.'],
      byTime: ['Čas, ktorý je ešte pred vami', 'Kam sa za ten čas dostanete, ak udržíte priemerné tempo.'],
      byDistance: ['Vzdialenosť, ktorá je ešte pred vami', 'Váš čas na tejto vzdialenosti, ak udržíte priemerné tempo.'],
      time: ['Čas', 'Váš doterajší čas.']
    }
  },
  'live-pace-speed-calculator': {
    title: 'Ako sa používa Live Pace Speed Calculator?',
    intro: 'Nastavte si až 5 cieľov, každý so vzdialenosťou a časom. Obrazovka ukazuje tempo, ktoré odteraz každý z nich vyžaduje, a farba vám povie, či ste dosť rýchli.',
    sports: 'Nielen na beh. Live Pace Speed Calculator funguje pri každej aktivite, ktorá meria vzdialenosť, napríklad na bicykli, pri chôdzi alebo na túre, a ukazuje tempo alebo rýchlosť.',
    race: {
      label: 'Príklad: 5 km za 26:00 a 10 km za 52:00 alebo dokonca za 50:00',
      alt: 'Hodinky s Live Pace Speed Calculator na 7. km, v čase 35:52. 5 km je zelenou, za 25:40. Na 10 km za 52:00 treba 5:22 na km, bielou. Na 10 km za 50:00 treba 4:42 na km, červenou.',
      says: [
        'Začínate tempom 5:20 na km. Všetky tri ciele vyžadujú viac, a preto sú červené.',
        'Zrýchlite na 4:50. To už stačí na všetky a zbelejú.',
        '5 km za 25:40. Prvý cieľ zozelenie aj s vaším časom.',
        'S tempom 5:06 na km stihnete 52:00. Na 50:00 to nestačí.',
        '50 minút uplynie na 9,77 km. Tento cieľ zostane červený.',
        'Druhý máte stále na dosah.',
        '10 km za 51:10. Dva ciele z troch.'
      ]
    },
    steps: {
      title: 'Nastavenie v 4 krokoch',
      install: {
        title: 'Nainštalujte',
        text: 'Obe tlačidlá otvoria obchod Connect IQ a dostanete z nich ten istý Live Pace Speed Calculator. Niektoré hodinky sú dostupné len pri jednom z nich, takže ak tam tie vaše nie sú, použite druhé tlačidlo. Potom počkajte, kým sa hodinky zosynchronizujú.',
        alt: 'Aplikácia sa prenesie z telefónu do hodiniek.'
      },
      goals: {
        title: 'Zadajte svoje ciele',
        text: 'V telefóne otvorte Live Pace Speed Calculator v aplikácii Connect IQ a ťuknite na <b>Nastavenia</b>. Zvoľte, koľko cieľov chcete, najviac 5, a ku každému zadajte vzdialenosť v metroch a čas v hodinách, minútach a sekundách.',
        note: 'Dva ciele môžu mať rovnakú vzdialenosť: istý čas a vysnívaný čas. Môžete tam aj prepnúť z tempa na rýchlosť.',
        alt: 'Nastavenia v telefóne: 3 ciele, teda 5000 metrov za 26 minút, 10000 metrov za 52 minút a 10000 metrov za 50 minút.'
      },
      add: {
        title: 'Dajte mu vlastnú obrazovku',
        text: 'Na hodinkách vyberte aktivitu, napríklad Beh, a pridajte obrazovku s údajmi len pre Live Pace Speed Calculator, s jediným poľom:',
        note: 'To isté urobte pri každej aktivite, v ktorej ho chcete používať. Názvy sa pri jednotlivých hodinkách trochu líšia. Pri Instinct 2 zvoľte rozloženie s dvoma poľami.',
        alt: 'Ponuky hodiniek jedna po druhej až k Live Pace Speed Calculator.'
      },
      go: {
        title: 'Vyrazte',
        text: 'Spustite aktivitu, prejdite na obrazovku s Live Pace Speed Calculator a držte tempo toho cieľa, na ktorom vám záleží.',
        alt: 'Hodinky prejdú z inej obrazovky s údajmi na tú s poľom Live Pace Speed Calculator.'
      }
    },
    parts: {
      title: 'Čo hovoria jednotlivé čísla',
      alt: 'Obrazovka Live Pace Speed Calculator na 7. km z príkladu.',
      dist: ['Vzdialenosť', 'Koľko už máte za sebou.'],
      own: ['Vaše tempo', 'Strieda sa váš priemer ({avg}) a tempo práve teraz ({now}). Červené, keď ste pomalší než váš priemer.'],
      reached: ['Splnený cieľ', 'Zozelenie a ukáže váš čas.'],
      enough: ['Biely cieľ', 'Tempo, ktoré odteraz vyžaduje. Biela znamená, že ste práve teraz dosť rýchli. V riadku nad ním sa strieda vzdialenosť a čas cieľa.'],
      faster: ['Červený cieľ', 'Musíte byť rýchlejší než teraz. Ak čas vyprší skôr, než tam dorazíte, cieľ zostane červený a ukáže, kam ste sa dostali.'],
      time: ['Čas', 'Váš doterajší čas.']
    }
  },
  'football-matches': {
    title: 'Ako sa používa ciferník Football Matches?',
    intro: 'Raz si vyberiete tímy a hodinky potom ukazujú ich najbližší zápas, priebežné skóre a kto dal gól.',
    also: 'Sledujte kluby aj reprezentácie, spolu až 200.',
    race: {
      label: 'Príklad: deň zápasu',
      alt: 'Hodinky s ciferníkom Football Matches o 17:40: Harbor 2–1 Oakvale, naživo, 86. minúta, posledný gól: Costa.',
      slider: 'Čas',
      says: [
        'Pred zápasom vidíte, kto hrá najbližšie a kedy.',
        'Pol hodiny vopred sa začne odpočítavanie.',
        'Výkop. Vidíte minútu, skóre a kto dal gól.',
        'Polčasová prestávka.',
        'Druhý polčas. Skóre sa obnovuje približne každých 5 minút.',
        'Koniec zápasu. Konečný výsledok zostane ešte asi pol hodiny.',
        'Potom príde váš najbližší zápas a nad ním posledný výsledok.'
      ]
    },
    steps: {
      title: 'Nastavenie v 4 krokoch',
      install: {
        title: 'Nainštalujte',
        text: 'Obe tlačidlá otvoria obchod Connect IQ a dostanete z nich ten istý ciferník. Bezplatná skúšobná verzia je dostupná pre menej hodiniek, takže ak tam tie vaše nie sú, použite druhé tlačidlo. Potom počkajte, kým sa hodinky zosynchronizujú.',
        then: 'Ak ho ešte nemáte na obrazovke hodiniek, vyberte ho tam:',
        alt: 'V telefóne sa ciferník nainštaluje. Potom sa hodinky zosynchronizujú a dostanú ho.'
      },
      code: {
        title: 'Získajte svoj kód',
        text: 'Prvýkrát hodinky ukážu kód s 5 znakmi. Majte telefón poblízku, pripojený k hodinkám aj k internetu. Môže to trvať pár minút.',
        alt: 'Hodinky čakajú na kód a potom ho ukážu: ZA8MG.'
      },
      teams: {
        title: 'Vyberte si tímy',
        text: 'V telefóne alebo na počítači otvorte {page}, zadajte kód a označte tímy, ktoré sledujete. Ak dva z nich hrajú v rovnakom čase, hodinky ukážu ten, ktorý je vo vašom zozname vyššie, takže si ich zoraďte podľa seba.',
        note: 'Chcete tímy neskôr zmeniť? Otvorte tú istú stránku a zadajte ten istý kód. Ak ho už nemáte, nájdete ho v nastaveniach aplikácie.',
        alt: 'Na stránke sa zadá kód, označia sa dva tímy, zoradia sa a je hotovo.'
      },
      go: {
        title: 'A je to',
        text: 'O pár minút hodinky ukážu najbližší zápas. V deň zápasu sa všetko mení samo: nič sa neotvára ani nespúšťa.',
        note: 'Novinky prichádzajú cez telefón, takže ho majte poblízku a online.',
        alt: 'Kód na hodinkách vystrieda najbližší zápas: Harbor proti Oakvale, dnes o 16:00.'
      }
    },
    parts: {
      title: 'Čo je na obrazovke',
      alt: 'Hodinky s ciferníkom Football Matches počas zápasu, so všetkým, čo ukazuje.',
      date: ['Dátum a čas', 'V nastaveniach môžete pridať sekundy.'],
      data: ['Dve vaše čísla', 'Srdcový tep a batéria, kým si v nastaveniach nezvolíte iné.'],
      tag: ['Čo sa práve deje', '{live}, keď sa hrá. Pol hodiny predtým je tam {soon}.'],
      minute: ['Minúta', 'Ako dlho sa hrá alebo koľko zostáva do výkopu. Prázdne, keď nie je oficiálna minúta, napríklad cez prestávku.'],
      state: ['Súťaž', 'A fáza zápasu. Predtým je tu čas výkopu, potom {end}.'],
      score: ['Skóre', 'Domáci sú vľavo.'],
      goal: ['Posledný gól', 'Kto ho dal a kedy, ak je to známe.']
    }
  },
  'route-silhouette': {
    title: 'Ako sa používa Route Silhouette?',
    intro: 'Vyberte sa behať, na bicykel alebo na túru a obrys vašej trasy sa objaví na ciferníku aj so vzdialenosťou, tempom a časom. Príde zo Stravy, sám od seba.',
    also: 'Sú dve verzie, jedna zadarmo a jedna Premium. Nastavujú sa rovnako, takže táto odpoveď platí pre obe.',
    race: {
      label: 'Príklad: od aktivity k ciferníku',
      alt: 'Hodinky s Route Silhouette: obrys trasy červenou, 8.20 km, tempo 5:30 a čas 45.06.',
      slider: 'Príklad',
      says: [
        'Vyrazíte ako obvykle a zaznamenáte aktivitu.',
        'Uložíte ju a odošle sa do Stravy.',
        'Hodinky ju samy hľadajú. Obvykle to trvá pár minút, nanajvýš hodinu.',
        'A je tu: vaša trasa so vzdialenosťou, tempom a časom.'
      ]
    },
    versions: {
      title: 'Zadarmo alebo Premium?',
      free: ['Verzia zadarmo', [
        'Vaša trasa, vzdialenosť, tempo alebo rýchlosť a čas.',
        'Jedno rozloženie a farby podľa vás.'
      ]],
      premium: ['Premium', [
        'Tri rozloženia, s obrázkom na pozadí alebo bez neho.',
        'Viac údajov: srdcový tep, batéria, kroky, najbližší príliv a ďalšie čísla z vášho dňa.',
        'Vyberiete si, ktorá aktivita zostane na obrazovke a čo o nej chcete vidieť.'
      ]],
      note: 'Sú to dve samostatné aplikácie. Ak prejdete z jednej na druhú, získajte v tej novej kód a prepojte Stravu znova.'
    },
    steps: {
      title: 'Nastavenie v 4 krokoch',
      install: {
        title: 'Nainštalujte',
        text: 'Prvé tlačidlo je verzia zadarmo. Druhé dve vám dajú tú istú verziu Premium. Ak vaše hodinky nie sú pri tej so skúšobným obdobím, použite posledné. Potom počkajte, kým sa hodinky zosynchronizujú.',
        then: 'Ak ho ešte nemáte na obrazovke hodiniek, vyberte ho tam:',
        free: 'Verzia zadarmo.',
        trial: 'Premium. {h} hodín zadarmo. Potom je rozhodnutie na vás.',
        buy: 'Premium. Oficiálna platba cez Garmin.',
        alt: 'V telefóne sa ciferník nainštaluje. Potom sa hodinky zosynchronizujú a dostanú ho.'
      },
      code: {
        title: 'Získajte svoj kód',
        text: 'Prvýkrát si hodinky vyžiadajú kód a do 5 minút ho ukážu. Má 4 znaky. Majte telefón poblízku a online.',
        note: 'Kód platí hodinu. Potom hodinky ukážu nový, takže vždy použite ten, ktorý je na obrazovke.',
        alt: 'Hodinky čakajú na kód a potom ho ukážu: K7P2.'
      },
      strava: {
        title: 'Prepojte Stravu',
        text: 'V telefóne alebo na počítači otvorte {page}, zadajte kód a ťuknite na <b>Next</b>. Prihláste sa do Stravy, nechajte políčka označené a povoľte prístup. Hotovo je, keď sa objaví <b>Paired Successfully</b>.',
        note: 'Vaše aktivity sa musia do Stravy dostávať samy. Ak to tak ešte nie je, prepojte najprv Stravu v aplikácii Garmin Connect.',
        alt: 'Na stránke sa zadá kód. Potom Strava požiada o súhlas a hodinky sú prepojené.'
      },
      go: {
        title: 'Počkajte na trasu',
        text: 'Vaša posledná aktivita s GPS sa objaví asi o 10 minút. Odvtedy príde každá nová sama, obvykle v priebehu pár minút a vždy približne do hodiny.',
        alt: 'Ciferník zatiaľ bez údajov a potom s trasou, 8.20 km, tempo 5:30 a čas 45.06.'
      }
    },
    parts: {
      title: 'Čo je na obrazovke',
      alt: 'Hodinky s verziou Route Silhouette zadarmo, so všetkým, čo ukazuje.',
      route: ['Vaša trasa', 'Obrys vašej poslednej aktivity, ktorá má mapu.'],
      dist: ['Vzdialenosť', 'V kilometroch alebo míľach.'],
      pace: ['Tempo', 'Váš priemer. Namiesto tempa môže ukazovať rýchlosť.'],
      time: ['Čas', 'Ako dlho ste boli v pohybe, v minútach a sekundách. S hodinami to vyzerá takto: 1:00.40.'],
      clock: ['Čas a dátum', 'Sekundy sa objavia, keď zdvihnete zápästie.'],
      note: 'Toto je verzia zadarmo. Premium ukazuje to isté a ešte viac, v rozložení, ktoré si zvolíte.'
    },
    trouble: {
      title: 'Keď sa trasa neobjaví alebo to trvá pridlho',
      intro: 'Prejdite to po poradí, od najjednoduchšieho.',
      list: {
        map: ['Je aktivita v Strave, aj s mapou?', 'Hodinky si ju berú odtiaľ. Aktivita bez mapy, napríklad na bežiacom páse, žiadnu trasu nemá, takže na hodinkách zostane tá posledná.'],
        phone: ['Je telefón poblízku?', 'Hodinky hľadajú trasu cez telefón, a to len vtedy, keď je Route Silhouette zvolený ako ciferník. Skontrolujte, či sú hodinky pripojené a telefón online.'],
        hour: ['Uplynula už hodina?', 'Obvykle je to pár minút, ale môže to trvať aj takto dlho.'],
        activity: ['Máte v Premium nastavenú najnovšiu aktivitu?', 'V nastaveniach musí byť pri <b>{activity}</b> zvolené <b>{latest}</b>. Inak na obrazovke zostane tá, ktorú ste vybrali.'],
        code: ['Je na hodinkách kód so 4 znakmi?', 'V tom prípade Strava nie je prepojená. Otvorte {page}, zadajte kód, ktorý je práve teraz na obrazovke, a v Strave nechajte políčka označené.'],
        stopped: ['Fungovalo to a prestalo?', 'Otvorte {page} a ťuknite na <b>Reconnect with Strava</b>. Kód na to nepotrebujete. Ak hodinky ukážu nový, zadajte ho tam.'],
        kzl: ['Chce to kód z kzl.io?', 'To je iný kód: skončilo sa bezplatné skúšobné obdobie verzie Premium. Pozrite si, [ako vyriešiť problém s nákupom alebo skúšobným obdobím](#purchase-and-trial).'],
        help: ['Stále nič?', 'Napíšte mi. Na stránke aplikácie v obchode Connect IQ zvoľte možnosť nahlásiť problém a uveďte, aké máte hodinky.']
      }
    }
  },
  'which-data-field': {
    title: 'Ktoré dátové pole mám použiť?',
    has: 'Na čo sa hodí ktoré, prehľadne vedľa seba',
    intro: 'Začnite tým, čo chcete počas aktivity vedieť. Všetky fungujú všade, kde sa meria vzdialenosť, nielen pri behu.',
    free: 'Zadarmo',
    when: 'Hodí sa, keď',
    how: 'Ako sa používa',
    groups: {
      finish: 'Kedy budem v cieli?',
      pace: 'Akým tempom mám ísť?',
      fans: 'Môžu ma ostatní sledovať?'
    },
    apps: {
      'live-time-predictor': ['Váš výsledný čas pre až 5 vzdialeností naraz, ak udržíte priemerné tempo.', 'nemáte v hlave konkrétny čas a chcete len vidieť, kam vás dnešné tempo dovedie.'],
      'live-predictor-premium': ['To isté a navyše aj to, kam sa dostanete za daný čas. Vie ukázať aj rýchlosť a tempo práve teraz.', 'je vaším cieľom čas, napríklad 12-minútový test alebo hodina na bicykli, alebo chcete tieto funkcie navyše.'],
      pacer: ['Jedna vzdialenosť a jeden cieľový čas. Ukazuje tempo, ktoré odteraz potrebujete, a aký máte náskok alebo stratu.', 'máte jeden cieľ: prísť do cieľa v určitom čase.'],
      'split-pacer-pro': ['Konečný cieľ a až 4 medzičasy na trase, každý s vlastným časom alebo tempom.', 'sa vaše tempo cestou mení, napríklad na kopcovitej trase, alebo máte plán na každý úsek.'],
      'live-pace-speed-calculator': ['Až 5 cieľov vedľa seba, každý s tempom, ktoré vyžaduje. Hneď vidíte, na ktoré ste dosť rýchli.', 'máte v hlave viac než jeden cieľ, napríklad istý čas a vysnívaný čas.'],
      tracker: ['Stránka, na ktorej každý, kto má váš kód, vidí vašu vzdialenosť, čas a tempo, každých 5 minút.', 'chcú rodina a priatelia sledovať vašu aktivitu na diaľku.']
    },
    notes: { finish: 'Live Predictor Premium vie všetko, čo Live Time Predictor, takže stačí len jeden z nich.' }
  },
  settings: {
    title: 'Na čo slúžia jednotlivé nastavenia',
    intro: 'V telefóne otvorte {name} v aplikácii Connect IQ a ťuknite na <b>Nastavenia</b>. Tu sú v rovnakom poradí aj s východiskovými hodnotami. Zmena začne platiť, keď nabudúce otvoríte aktivitu na hodinkách.',
    faceIntro: 'V telefóne otvorte {name} v aplikácii Connect IQ a ťuknite na <b>Nastavenia</b>. Pri väčšine hodiniek ich môžete meniť aj tam: podržte MENU, zvoľte <b>{face}</b>, stlačte START a potom ikonu s posuvníkmi. Tu sú v rovnakom poradí aj s východiskovými hodnotami.',
    on: 'Zapnuté',
    off: 'Vypnuté',
    upTo: { 3: 'To isté pre 2 a 3.', 4: 'To isté pre 2, 3 a 4.', 5: 'To isté pre 2, 3, 4 a 5.' },
    drink: 'Piť',
    same: {
      unit: 'Ako hodinky ukazujú, ako rýchlo idete.',
      invert: 'Čierna na bielej namiesto bielej na čiernej.',
      heart: 'Farebný oblúk okolo obrazovky s vaším srdcovým tepom a jeho zónou. Len na okrúhlych farebných displejoch.',
      window: 'Tempo práve teraz je priemer posledných sekúnd a tu určíte, koľkých. Pri viacerých sekundách je pokojnejšie, pri menej reaguje rýchlejšie.',
      rotate: 'Keď máte viac cieľov, než sa zmestí na obrazovku. Keď splníte všetky, ktoré vidíte, prvý uvoľní miesto ďalšiemu zo zoznamu.',
      count: 'Koľko ich vidíte naraz. Čím menej, tým väčšie čísla.',
      alert: 'Hodinky z času na čas zavibrujú a ukážu správu, napríklad pripomienku, aby ste sa napili. Môžete mať až 3.',
      message: 'Text upozornenia. Objaví sa vedľa slova {time}, takže píšte stručne.',
      each: 'Či ďalšie číslo znamená minúty alebo metre.',
      every: 'Ako často sa upozornenie opakuje. V minútach znamená 15 každých 15 minút. V metroch znamená 5000 každých 5 km.',
      lasts: 'Koľko sekúnd správa zostane na obrazovke.'
    },
    pacer: {
      distance: 'Aká vzdialenosť vás čaká, v metroch. 10 km je 10000.',
      time: 'Čas, ktorý chcete dosiahnuť. Pre 50 minút je to 0, 50 a 0.',
      swap: 'Priemerné tempo a tempo práve teraz sa na obrazovke striedajú. Tu zvolíte, koľko sekúnd každé z nich zostane.',
      summary: 'Keď aktivitu uložíte, Garmin Connect si k nej uchová váš cieľ, výsledný čas a priemerné tempo.',
      laps: 'Pre prípad, že sa hodinky a značky na trase nezhodujú. Keď míňate značku, stlačte tlačidlo Lap a vzdialenosť sa zvýši na najbližší ďalší celý okruh. Vypnite v aktivite automatické okruhy, pretože robia to isté.',
      near: 'Keď zapnete aj toto, tlačidlo Lap prejde na najbližší celý okruh, nahor aj nadol. Pomôže to, keď sú tam hodinky skôr než značka.',
      lap: 'Vzdialenosť medzi značkami. 1000 znamená jednu na každý kilometer.',
      countdown: 'Ukazuje čas, ktorý zostáva do vášho cieľa, namiesto zostávajúcej vzdialenosti.',
      note: 'Niektoré hodinky majú menej nastavení. Tie najstaršie majú len vzdialenosť a čas.'
    },
    'split-pacer-pro': {
      distance: 'Aká vzdialenosť vás čaká, v metroch. 10 km je 10000.',
      usePace: 'Ako si nastavíte konečný cieľ. Vypnuté znamená čas uvedený nižšie. Zapnuté znamená tempo.',
      time: 'Čas, ktorý chcete dosiahnuť, ak zvolíte čas. Pre 50 minút je to 0, 50 a 0.',
      pace: 'Vaše priemerné tempo na kilometer od štartu do cieľa, ak zvolíte tempo.',
      count: 'Koľko medzičasov chcete pred cieľom. Pri 0 je tam len cieľ. Pri niektorých hodinkách najviac 2.',
      split: 'Ako ďaleko od štartu medzičas je, v metroch. Začnite tým najbližším.',
      splitUsePace: 'Ako si nastavíte cieľ tohto medzičasu. Vypnuté znamená čas. Zapnuté znamená tempo.',
      splitGoal: 'Kedy tam chcete byť, vždy počítané od štartu: čas alebo priemerné tempo. Platí len to, čo ste zvolili vyššie.'
    },
    'live-time-predictor': {
      record: 'Garmin Connect dostane graf každého odhadu od štartu do cieľa. Zapnite to, ak chcete uchovať len výsledné časy.',
      distance: 'Vzdialenosť, pre ktorú chcete poznať výsledný čas, v metroch. 10 km je 10000. Nepotrebujete všetkých 5? Ostatné nechajte tak, ako sú.',
      rotate: 'Keď máte viac vzdialeností, než sa zmestí na obrazovku. Keď máte za sebou všetky, ktoré vidíte, prvá uvoľní miesto ďalšej zo zoznamu.'
    },
    tracker: {
      id: 'Kód, ktorý zdieľate, rovnaký ako na hodinkách. Ak je tam <b>undefined</b>, otvorte raz aktivitu s Trackerom a vráťte sa sem.',
      newId: 'Vaša najbližšia aktivita dostane nový Track ID. Potom sa táto možnosť sama vypne, aby vám nový kód zostal.'
    },
    'live-predictor-premium': {
      record: 'Garmin Connect dostane graf každého odhadu od štartu do cieľa. Zapnite to, ak chcete uchovať len konečné výsledky.',
      useTime: 'Čo je tento cieľ. Vypnuté znamená vzdialenosť a vidíte, kedy tam budete. Zapnuté znamená čas a vidíte, kam sa dostanete.',
      distance: 'Cieľ, keď je to vzdialenosť. Zadáva sa v metroch, takže 10 km je 10000.',
      time: 'Cieľ, keď je to čas. Pre pol hodiny je to 0, 30 a 0.',
      window: 'Tempo práve teraz je priemer posledných sekúnd a tu určíte, koľkých. Práve podľa neho je vaše tempo zelené alebo červené. Pri viacerých sekundách je pokojnejšie, pri menej reaguje rýchlejšie.',
      after: 'Po koľkých sekundách sa začnú grafy v Garmin Connect. Na začiatku je tam 10 alebo 60, podľa toho, ktoré tlačidlo v obchode ste použili.',
      mode: 'Čo vidíte ako svoje tempo: priemer ({avg}), tempo práve teraz ({now}) alebo striedavo oboje.',
      swap: 'Keď sa obe striedajú, koľko sekúnd každé z nich zostane.',
      noTotal: 'Garmin Connect dostane aj spoločný graf času a vzdialenosti. Zapnite to, ak ho chcete vynechať.',
      nothing: 'Do Garmin Connect sa neodošle nič. Na hodinkách všetko funguje rovnako.',
      note: 'Niektoré hodinky majú menej nastavení: najviac 3 ciele a žiadne upozornenia.'
    },
    'football-matches': {
      code: 'Kód, ktorý hodinky ukázali prvýkrát. S ním môžete svoje tímy kedykoľvek zmeniť na {page}. Samotný kód sa zmeniť nedá.',
      competition: 'Liga alebo pohár, pri najbližšom zápase aj pri tom, ktorý sa práve hrá.',
      venue: 'Štadión najbližšieho zápasu, ak je známy.',
      kickoff: 'Kedy sa začína váš najbližší zápas.',
      teams: 'Celé názvy tímov. Vypnite to, ak chcete vidieť len tri písmená.',
      seconds: 'Ukazuje sekundy vedľa času, keď sa na hodinky pozeráte.',
      format: 'Formát nastavený v hodinkách, vždy 24 hodín alebo vždy AM a PM.',
      previous: 'Posledný výsledok zostane na obrazovke, nad najbližším zápasom.',
      sides: 'Dve čísla pod dátumom. Vyberte si kroky, kalórie, počasie, najbližší príliv a ďalšie. Zoznam závisí od toho, čo vaše hodinky merajú.',
      note: 'Na menších displejoch je menej miesta, takže na niektorých hodinkách nie sú celé názvy alebo predchádzajúci zápas.'
    },
    'route-silhouette': {
      title: 'Na čo slúžia jednotlivé nastavenia verzie zadarmo',
      premium: 'Tu sa nič nenastavuje. Je to adresa verzie Premium v obchode.',
      seconds: 'Ukazuje sekundy vedľa času, keď sa na hodinky pozeráte.',
      background: 'Farba pozadia.',
      numbers: 'Farba času, dátumu a čísel.',
      route: 'Farba obrysu.',
      units: 'Či sa vzdialenosť, tempo a rýchlosť ukazujú v kilometroch alebo v míľach.',
      show: 'Čo z toho vidíte vedľa času aktivity.'
    },
    'premium-route-silhouette': {
      title: 'Na čo slúžia jednotlivé nastavenia verzie Premium',
      layout: 'Ako je obrazovka usporiadaná.',
      activity: 'Ktorú aktivitu vidíte. Vždy tú najnovšiu, tú, ktorá je tam práve teraz, alebo tú, ktorú vyberiete odkazom.',
      link: 'Adresa vybranej aktivity, k možnosti vyššie. Vložte odkaz na jednu zo svojich aktivít v Strave. Ide to len v telefóne.',
      fields: 'Čo ukazuje každé číslo vedľa trasy. Môže sa týkať aktivity, ako vzdialenosť, tempo a čas, alebo vášho dňa, ako kroky, srdcový tep a najbližší príliv.',
      bottom: 'Tri čísla dole, z toho istého zoznamu. Ak chcete niektoré vynechať, zvoľte <b>{none}</b>.',
      separators: 'Tenké čiary medzi časťami obrazovky.',
      show: 'Čo z toho vidíte tam, kde je <b>{paceSpeed}</b>.',
      seconds: 'Ukazuje sekundy vedľa času, keď sa na hodinky pozeráte.',
      always: 'Čo zostane, keď obrazovka stmavne, pri hodinkách so stále zapnutým displejom. Čas je vidieť vždy.',
      route: 'Farba obrysu.',
      numbers: 'Farba času a čísel.',
      labels: 'Farba malých slov, napríklad {body}, a jednotiek.',
      accent: 'Farba detailov, napríklad dátumu.',
      low: 'Pre hodinky bez displeja AMOLED. Keď sa na ne nepozeráte, zostane celý ciferník alebo len trasa a čas.',
      background: 'Obrázok na pozadí. Tie, ktoré sa začínajú slovom Auto, sa podľa slnka menia z denného na nočný.',
      note: 'Niektoré hodinky majú menej nastavení. Obrázky napríklad potrebujú hodinky s väčšou pamäťou.'
    },
    'live-pace-speed-calculator': {
      count: 'Koľko cieľov vidíte naraz. Čím menej, tým väčšie čísla. Na začiatku sú nastavené 3 alebo 5, podľa toho, ktoré tlačidlo v obchode ste použili.',
      goal: 'Cieľ je vzdialenosť v metroch a čas, za ktorý ju chcete zvládnuť.',
      rotate: 'Keď máte viac cieľov, než sa zmestí na obrazovku. Keď sa skončia všetky, ktoré vidíte, prvý uvoľní miesto ďalšiemu zo zoznamu.',
      window: 'Tempo práve teraz je priemer posledných sekúnd a tu určíte, koľkých. Práve podľa neho je cieľ biely alebo červený. Pri viacerých sekundách je pokojnejšie, pri menej reaguje rýchlejšie.',
      swap: 'Koľko sekúnd zostane každá hodnota, keď sa dve striedajú: priemerné tempo a tempo práve teraz alebo vzdialenosť a čas cieľa.'
    }
  }
};
