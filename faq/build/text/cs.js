/* The words of /faq/cs/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Časté dotazy',
    description: 'Jak používat aplikace pro Garmin od M. Mendelsona, krok za krokem a s obrázky.'
  },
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
  }
};
