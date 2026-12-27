/* The words of /faq/sk/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Časté otázky',
    description: 'Ako používať aplikácie pre Garmin od M. Mendelsona, krok za krokom a s obrázkami.'
  },
  top: { pick: 'Vyberte otázku a odpoveď sa rozbalí hneď pod ňou.' },
  controls: { play: 'Prehrať', pause: 'Pozastaviť', again: 'Od začiatku', distance: 'Prejdená vzdialenosť' },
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
        text: 'Obe tlačidlá otvoria obchod Connect IQ a dostanete z nich ten istý Pacer, takže si vyberte, ktoré chcete. Potom počkajte, kým sa hodinky zosynchronizujú.',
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
      hr: ['Farebný oblúk', 'Váš srdcový tep a jeho zóna, na okrúhlych hodinkách s farebným displejom. V nastaveniach ho môžete vypnúť.']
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
  }
};
