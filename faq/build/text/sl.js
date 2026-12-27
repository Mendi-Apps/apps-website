/* The words of /faq/sl/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Pogosta vprašanja',
    description: 'Kako uporabljati Garminove aplikacije avtorja M. Mendelsona, korak za korakom in s slikami.'
  },
  controls: { play: 'Predvajaj', pause: 'Začasno ustavi', again: 'Začni znova', distance: 'Opravljena razdalja' },
  pacer: {
    title: 'Kako uporabljam Pacer Data Field?',
    intro: 'Vnesite razdaljo in ciljni čas, Pacer pa vam pokaže tempo, s katerim ga boste dosegli. Počasen začetek? Tempo se takoj preračuna.',
    sports: 'Ni samo za tek. Pacer deluje v vsaki dejavnosti, ki meri razdaljo, na primer pri kolesarjenju, hoji ali pohodništvu, na zaslonu pa je lahko tempo ali hitrost.',
    race: {
      label: 'Primer: tek na 10 km v 50:00',
      alt: 'Ura s poljem Pacer na 5. kilometru, po 26:00. Napoved je 52:00, rdeče je izpisano +2:00, potrebni tempo pa je 4:48 na km.',
      says: [
        'Začnete zmerno, s tempom 5:12 na km.',
        'Polovica v 26:00. S tempom 4:48 na km od tu naprej vam lahko še vedno uspe.',
        'Pospešite na 4:40 in zaostanek se manjša.',
        'Zdaj je zeleno: spet ste na dobri poti do cilja.',
        'Le tako naprej in končali boste pred ciljnim časom.',
        'Končano v 49:20, 40 sekund pred ciljnim časom. Rezultat ostane na zaslonu.'
      ]
    },
    steps: {
      title: 'Nastavite v 4 korakih',
      install: {
        title: 'Namestite',
        text: 'Oba gumba odpreta trgovino Connect IQ in vam dasta isti Pacer, zato izberite tistega, ki vam je ljubši. Nato počakajte, da se ura sinhronizira.',
        trial: '{h} ur brezplačno. Potem se odločite sami.',
        buy: 'Uradno plačilo prek Garmina.',
        alt: 'Aplikacija se prenese s telefona na uro.'
      },
      goal: {
        title: 'Nastavite svoj cilj',
        text: 'V telefonu odprite Pacer v aplikaciji Connect IQ in tapnite <b>Nastavitve</b>. Razdalja se vnese v metrih, za 10 km torej vnesite 10000. Čas se vnese v urah, minutah in sekundah. Tam lahko tudi preklopite s tempa na hitrost.',
        alt: 'Nastavitve v telefonu: ciljna razdalja 10000, 0 ur, 50 minut in 0 sekund.'
      },
      add: {
        title: 'Namenite mu lasten zaslon',
        text: 'Na uri izberite želeno dejavnost, na primer Tek, in dodajte podatkovni zaslon samo za Pacer, z enim samim poljem:',
        path: { hold: 'Pridržite MENU', run: 'Tek', settings: 'Nastavitve teka', one: '1 polje', iq: 'Polja Connect IQ' },
        note: 'Enako naredite pri vsaki dejavnosti, v kateri želite uporabljati Pacer. Imena se od ure do ure nekoliko razlikujejo. Na uri Instinct 2 izberite postavitev z dvema poljema.',
        alt: 'Meniji ure drug za drugim, vse do Pacer Data Field.'
      },
      go: {
        title: 'Na pot',
        text: 'Začnite dejavnost in se pomaknite do zaslona s poljem Pacer. Nato samo držite tempo, ki ga zahteva.',
        alt: 'Ura se z drugega podatkovnega zaslona pomakne na zaslon s poljem Pacer.'
      }
    },
    parts: {
      title: 'Kaj pove vsaka številka',
      alt: 'Zaslon s poljem Pacer na 5. kilometru iz primera.',
      dist: ['Razdalja', 'Koliko ste že opravili.'],
      own: ['Vaš tempo', 'Izmenjujeta se povprečni tempo ({avg}) in trenutni tempo ({now}).'],
      left: ['Koliko še ostane', 'Preostala razdalja in vaš končni čas, če ohranite povprečni tempo.'],
      need: ['Potrebni tempo', 'Od tu do konca. Tega se držite.'],
      gap: ['Prednost ali zaostanek', 'Predvidena razlika do ciljnega časa ob koncu. Zelena in − pomenita prednost, rdeča in + zaostanek.'],
      time: ['Čas', 'Vaš dosedanji čas.'],
      hr: ['Barvni lok', 'Vaš srčni utrip in njegovo območje, na okroglih urah z barvnim zaslonom. V nastavitvah ga lahko izklopite.']
    }
  }
};
