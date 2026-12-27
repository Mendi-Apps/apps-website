/* The words of /faq/sk/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Časté otázky',
    description: 'Ako používať aplikácie pre Garmin od M. Mendelsona, krok za krokom a s obrázkami.'
  },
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
  }
};
