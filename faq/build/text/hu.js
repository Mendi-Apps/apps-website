/* The words of /faq/hu/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Gyakori kérdések',
    description: 'Így használhatja M. Mendelson Garmin-alkalmazásait, lépésről lépésre, képekkel.'
  },
  top: { pick: 'Válasszon egy kérdést, és a válasz rögtön megjelenik alatta.' },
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
  },
  'split-pacer-pro': {
    title: 'Hogyan használható a Split Pacer Pro?',
    intro: 'Adjon meg egy célidőt és legfeljebb 4 részidőt a táv egyes pontjaira. A kijelző megmutatja, milyen tempó kell a következő részidőhöz, és várhatóan milyen idővel ér célba. Időt vesztett egy emelkedőn? Mindent azonnal újraszámol.',
    sports: 'Nem csak futáshoz való. A Split Pacer Pro minden olyan tevékenységnél működik, amely távolságot mér, például kerékpározásnál, gyaloglásnál vagy túrázásnál, és tempót vagy sebességet is mutathat.',
    race: {
      label: 'Példa: 10 km 50:00 alatt, részidőkkel a 3. és a 6. km-nél',
      alt: 'Egy óra a Split Pacer Pro mezővel 4,5 km-nél, a 3. és a 6. km részideje között. A 6. km-nél várható idő 30:30, pirossal +0:30 látszik, a szükséges tempó pedig 4:45 kilométerenként. Alatta a cél: 50:50, 50 másodperc lemaradás.',
      says: [
        'Gyorsan indul, 4:55-ös kilométerekkel.',
        'Az első részidő, 15 másodperc előny. A következő szakasz magától megjelenik.',
        'Az emelkedőn 5:25-re lassul. Az előnye elfogy, és lemaradásba kerül.',
        'Az emelkedő tetején 1 perc a lemaradás. Innentől a célig 4:45-ös kilométerek kellenek.',
        'Lejtőn lefelé 4:40-nel fut, és a lemaradás csökken.',
        'Zöldre váltott: újra célidőn belül van.',
        'Kész: 49:40, 20 másodperccel a célidőn belül. Az eredmény a kijelzőn marad.'
      ]
    },
    steps: {
      title: 'Beállítás 5 lépésben',
      install: {
        title: 'Telepítse',
        text: 'Mindkét gomb a Connect IQ áruházat nyitja meg, és ugyanazt a Split Pacer Prót kapja. Az ingyenes próbaverzió kevesebb órára érhető el, így ha az Öné nincs köztük, használja a másik gombot. Ezután várja meg, amíg az óra szinkronizál.',
        alt: 'Az alkalmazás a telefonról átkerül az órára.'
      },
      goal: {
        title: 'Állítsa be a célt',
        text: 'A telefonján nyissa meg a Split Pacer Prót a Connect IQ alkalmazásban, és koppintson a <b>Beállítások</b> gombra. Legfelül a végső cél áll. A távot akkor is méterben kell megadni, ha az órája mérföldet mutat, így 10 km-hez 10000-et írjon be. Az időt órában, percben és másodpercben kell megadni.',
        alt: 'A beállítások a telefonon: végső táv 10000, 0 óra, 50 perc és 0 másodperc.'
      },
      splits: {
        title: 'Adja hozzá a részidőket',
        text: 'Lejjebb válassza ki, hány részidőt szeretne (az alkalmazásban „splits” a nevük), majd mindegyikhez adjon meg egy távot és egy időt, a legközelebbitől a legtávolabbiig. Mindkettő a rajttól számít: 3 km 15:00 alatt, 6 km 30:00 alatt.',
        note: 'Egyes órákon legfeljebb 2 részidő állítható be. Idő helyett inkább tempót adna meg? A legtöbb órán ez is lehetséges: ez a rajttól számított átlagtempója, kilométerenként. A lista végén a kijelzést tempóról sebességre válthatja.',
        alt: 'A beállítások a telefonon: 2 részidő, 3000 méter 15 perc alatt és 6000 méter 30 perc alatt.'
      },
      add: {
        title: 'Adjon neki saját képernyőt',
        text: 'Az órán válassza ki a kívánt tevékenységet, például a Futást, és hozzon létre egy adatképernyőt csak a Split Pacer Prónak, egyetlen mezővel:',
        note: 'Tegye meg ugyanezt minden tevékenységnél, amelyben használni szeretné. Az elnevezések óránként kissé eltérnek. Instinct 2 órán a kétmezős elrendezést válassza.',
        alt: 'Az óra menüi egymás után, egészen a Split Pacer Próig.'
      },
      go: {
        title: 'Indulás',
        text: 'Indítsa el a tevékenységet, lapozzon a Split Pacer Pro képernyőjére, és tartsa a tempót, amelyet kér. Amikor teljesít egy szakaszt, az eredménye felkerül a képernyő tetejére, és a következő szakasz magától megjelenik.',
        note: 'A legtöbb óra esetén a részidőit utólag a Garmin Connectben is megnézheti.',
        alt: 'Az óra a Split Pacer Pro képernyőjére lapoz. A 3. km-nél véget ér az első szakasz 14:45-ös idővel, és megjelenik a 6. km-ig tartó szakasz.'
      }
    },
    parts: {
      title: 'Mit jelentenek a számok?',
      alt: 'A Split Pacer Pro képernyője a példában, 4,5 km-nél.',
      seg: ['Az aktuális szakasz', 'Hol kezdődik és hol ér véget.'],
      last: ['A legutóbbi részideje', 'A táv, az ott mért ideje és az eltérés a tervhez képest.'],
      gap: ['Előny vagy lemaradás', 'A tervhez képest várható különbség a szakasz végén. A zöld és a − előnyt, a piros és a + lemaradást jelent.'],
      need: ['A szükséges tempó', 'Innen a szakasz végéig. Ezt kell tartania. Ha -- látszik, a szakaszra megadott idő már letelt.'],
      now: ['A pillanatnyi tempója', 'Zöld, ha elég gyors, piros, ha túl lassú.'],
      eta: ['Az ideje a szakasz végén', 'A teljes idő, amellyel odaér, ha tartja az átlagtempóját.'],
      time: ['Idő', 'Az eddigi ideje.'],
      dist: ['Táv', 'Ennyit tett meg eddig. A sáv a szakasz végére telik meg.'],
      hr: ['A színes ív', 'A pulzusa és az aktuális pulzuszónája, színes kijelzős, kerek órákon. A beállításokban kikapcsolhatja.'],
      finish: ['A cél', 'Balra a táv és a cél eléréséhez szükséges tempó. Jobbra a várható előny vagy lemaradás és a várható végső ideje. Az utolsó részidő után a cél kerül a fő helyre.'],
      note: 'Egyes órák, például a színes kijelző nélküliek, kevesebb számot mutatnak. Ott egyszerűen az előjelet figyelje: a − előny, a + lemaradás.'
    }
  }
};
