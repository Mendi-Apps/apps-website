/* The words of /faq/hr/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Česta pitanja',
    description: 'Kako koristiti Garmin aplikacije autora M. Mendelsona, korak po korak i sa slikama.'
  },
  controls: { play: 'Pokreni', pause: 'Pauziraj', again: 'Ispočetka', distance: 'Prijeđena udaljenost' },
  pacer: {
    title: 'Kako se koristi Pacer Data Field?',
    intro: 'Unesite udaljenost i ciljno vrijeme, a Pacer će vam pokazati tempo koji vam za to treba. Spor početak? Tempo se odmah ponovno izračunava.',
    sports: 'Nije samo za trčanje. Pacer radi u svakoj aktivnosti koja mjeri udaljenost, na primjer u vožnji bicikla, hodanju ili planinarenju, a na zaslonu može biti tempo ili brzina.',
    race: {
      label: 'Primjer: trčanje na 10 km za 50:00',
      alt: 'Sat s poljem Pacer na 5. kilometru, nakon 26:00. Predviđa 52:00, crveno piše +2:00, a potreban je tempo 4:48 po km.',
      says: [
        'Krećete lagano, tempom 5:12 po km.',
        'Polovica za 26:00. Tempom 4:48 po km odavde nadalje još stižete na vrijeme.',
        'Ubrzavate na 4:40 i zaostatak se smanjuje.',
        'Sad je zeleno: opet ste na dobrom putu do cilja.',
        'Samo tako nastavite i završit ćete prije ciljnog vremena.',
        'Gotovo za 49:20, 40 sekundi prije ciljnog vremena. Rezultat ostaje na zaslonu.'
      ]
    },
    steps: {
      title: 'Postavite u 4 koraka',
      install: {
        title: 'Instalirajte',
        text: 'Oba gumba otvaraju trgovinu Connect IQ i daju vam isti Pacer, pa odaberite onaj koji želite. Zatim pričekajte da se sat sinkronizira.',
        trial: '{h} sata besplatno. Nakon toga odlučujete vi.',
        buy: 'Službeno plaćanje putem Garmina.',
        alt: 'Aplikacija prelazi s telefona na sat.'
      },
      goal: {
        title: 'Postavite svoj cilj',
        text: 'Na telefonu otvorite Pacer u aplikaciji Connect IQ i dodirnite <b>Postavke</b>. Udaljenost se upisuje u metrima, pa za 10 km upišite 10000. Vrijeme se upisuje u satima, minutama i sekundama. Ondje možete i prijeći s tempa na brzinu.',
        alt: 'Postavke na telefonu: ciljna udaljenost 10000, 0 sati, 50 minuta i 0 sekundi.'
      },
      add: {
        title: 'Dajte mu vlastiti zaslon',
        text: 'Na satu odaberite željenu aktivnost, na primjer Trčanje, i dodajte zaslon s podacima samo za Pacer, s jednim poljem:',
        path: { hold: 'Držite pritisnuto MENU', run: 'Trčanje', settings: 'Postavke trčanja', one: '1 polje', iq: 'Polja Connect IQ' },
        note: 'Isto učinite za svaku aktivnost u kojoj želite koristiti Pacer. Nazivi se malo razlikuju od sata do sata. Na satu Instinct 2 odaberite raspored s dva polja.',
        alt: 'Izbornici sata, jedan za drugim, sve do Pacer Data Field.'
      },
      go: {
        title: 'Krenite',
        text: 'Pokrenite aktivnost i pomaknite se do zaslona s poljem Pacer. Zatim samo držite tempo koji traži.',
        alt: 'Sat prelazi s drugog zaslona s podacima na onaj s poljem Pacer.'
      }
    },
    parts: {
      title: 'Što govori svaki broj',
      alt: 'Zaslon s poljem Pacer na 5. kilometru iz primjera.',
      dist: ['Udaljenost', 'Koliko ste već prešli.'],
      own: ['Vaš tempo', 'Izmjenjuju se prosječni tempo ({avg}) i trenutačni tempo ({now}).'],
      left: ['Koliko je ostalo', 'Preostala udaljenost i vaše završno vrijeme ako zadržite prosječni tempo.'],
      need: ['Potreban tempo', 'Odavde do kraja. Njega se držite.'],
      gap: ['Prednost ili zaostatak', 'Predviđena razlika u odnosu na ciljno vrijeme na kraju. Zeleno i − znače prednost, crveno i + zaostatak.'],
      time: ['Vrijeme', 'Vaše dosadašnje vrijeme.'],
      hr: ['Obojeni luk', 'Vaš puls i zona u kojoj je, na okruglim satovima sa zaslonom u boji. Možete ga isključiti u postavkama.']
    }
  }
};
