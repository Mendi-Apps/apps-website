/* The words of /faq/hu/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Gyakori kérdések',
    description: 'Így használhatja M. Mendelson Garmin-alkalmazásait, lépésről lépésre, képekkel.'
  },
  controls: { play: 'Lejátszás', pause: 'Szünet', again: 'Újrakezdés', distance: 'Megtett táv' },
  pacer: {
    title: 'Hogyan használható a Pacer Data Field?',
    intro: 'Adja meg a távot és a célidőt, a Pacer pedig megmutatja, milyen tempó kell hozzá. Lassú volt a rajt? A tempót azonnal újraszámolja.',
    sports: 'Nem csak futáshoz való. A Pacer minden olyan tevékenységnél működik, amely távolságot mér, például kerékpározásnál, gyaloglásnál vagy túrázásnál, és tempót vagy sebességet is mutathat.',
    race: {
      label: 'Példa: 10 km futás 50:00 alatt',
      alt: 'Egy óra a Pacer mezővel az 5. kilométernél, 26:00-nál. A várható idő 52:00, pirossal +2:00 látszik, a szükséges tempó pedig 4:48 kilométerenként.',
      says: [
        'Nyugodtan indul, 5:12-es kilométerekkel.',
        'A fele megvan 26:00 alatt. Innentől 4:48-as kilométerekkel még elérheti a célját.',
        'Gyorsít 4:40-re, és a lemaradás csökken.',
        'Zöldre váltott: újra célidőn belül van.',
        'Csak így tovább, és célidőn belül végez.',
        'Kész: 49:20, 40 másodperccel a célidőn belül. Az eredmény a kijelzőn marad.'
      ]
    },
    steps: {
      title: 'Beállítás 4 lépésben',
      install: {
        title: 'Telepítse',
        text: 'Mindkét gomb a Connect IQ áruházat nyitja meg, és ugyanazt a Pacert kapja, így bármelyiket választhatja. Ezután várja meg, amíg az óra szinkronizál.',
        trial: '{h} órán át ingyenes. Utána Ön dönt.',
        buy: 'A Garmin hivatalos fizetési rendszerével.',
        alt: 'Az alkalmazás a telefonról átkerül az órára.'
      },
      goal: {
        title: 'Állítsa be a célját',
        text: 'A telefonján nyissa meg a Pacert a Connect IQ alkalmazásban, és koppintson a <b>Beállítások</b> gombra. A távot méterben kell megadni, így 10 km az 10000. Az időt órában, percben és másodpercben kell megadni. Itt tempóról sebességre is válthat.',
        alt: 'A beállítások a telefonon: céltáv 10000, 0 óra, 50 perc és 0 másodperc.'
      },
      add: {
        title: 'Adjon neki saját képernyőt',
        text: 'Az órán válassza ki a kívánt tevékenységet, például a Futást, és hozzon létre egy adatképernyőt csak a Pacernek, egyetlen mezővel:',
        path: { hold: 'Tartsa nyomva a MENU gombot', run: 'Futás', settings: 'Futás beállításai', one: '1 mező', iq: 'Connect IQ mezők' },
        note: 'Tegye meg ugyanezt minden tevékenységnél, amelyben használni szeretné a Pacert. Az elnevezések óránként kissé eltérnek. Instinct 2 órán a kétmezős elrendezést válassza.',
        alt: 'Az óra menüi egymás után, egészen a Pacer Data Fieldig.'
      },
      go: {
        title: 'Indulás',
        text: 'Indítsa el a tevékenységet, és lapozzon a Pacer képernyőjére. Ezután csak tartsa a tempót, amelyet kér.',
        alt: 'Az óra egy másik adatképernyőről a Pacer képernyőjére lapoz.'
      }
    },
    parts: {
      title: 'Mit jelentenek a számok?',
      alt: 'A Pacer képernyője a példa 5. kilométerénél.',
      dist: ['Táv', 'Ennyit tett meg eddig.'],
      own: ['A saját tempója', 'Felváltva mutatja az átlagtempóját ({avg}) és a pillanatnyi tempóját ({now}).'],
      left: ['Ami még hátravan', 'A hátralévő táv és a várható ideje, ha tartja az átlagtempóját.'],
      need: ['A szükséges tempó', 'Innen a célig. Ezt kell tartania.'],
      gap: ['Előny vagy lemaradás', 'A célidőhöz képest várható különbség a végén. A zöld és a − előnyt, a piros és a + lemaradást jelent.'],
      time: ['Idő', 'Az eddigi ideje.'],
      hr: ['A színes ív', 'A pulzusa és az aktuális pulzuszónája, színes kijelzős, kerek órákon. A beállításokban kikapcsolhatja.']
    }
  }
};
