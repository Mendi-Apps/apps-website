/* The words of /faq/sl/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Pogosta vprašanja',
    description: 'Kako uporabljati Garminove aplikacije avtorja M. Mendelsona, korak za korakom in s slikami.'
  },
  top: { pick: 'Izberite vprašanje in odgovor se bo odprl tik pod njim.' },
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
  },
  'split-pacer-pro': {
    title: 'Kako uporabljam Split Pacer Pro?',
    intro: 'Vnesite ciljni čas in do 4 vmesne čase na poti. Zaslon vam pokaže tempo, ki ga potrebujete do naslednje vmesne točke, in čas, s katerim bi prišli v cilj. Ste na vzponu izgubili čas? Vse se takoj preračuna.',
    sports: 'Ni samo za tek. Split Pacer Pro deluje v vsaki dejavnosti, ki meri razdaljo, na primer pri kolesarjenju, hoji ali pohodništvu, na zaslonu pa je lahko tempo ali hitrost.',
    race: {
      label: 'Primer: 10 km v 50:00, z vmesnima časoma na 3. in 6. km',
      alt: 'Ura s poljem Split Pacer Pro na 4,5 km, med vmesnima točkama na 3. in 6. km. Napoved za 6. km je 30:30, rdeče je izpisano +0:30, potrebni tempo pa je 4:45 na km. Spodaj je cilj: 50:50, zaostanek 50 sekund.',
      says: [
        'Začnete hitro, s tempom 4:55 na km.',
        'Prva vmesna točka, 15 sekund prednosti. Naslednji odsek se prikaže sam.',
        'Na vzponu upočasnite na 5:25. Prednost se stopi in začnete zaostajati.',
        'Konec vzpona, zaostanek znaša 1 minuto. Do cilja zdaj potrebujete tempo 4:45 na km.',
        'Navzdol tečete s tempom 4:40 in zaostanek se manjša.',
        'Zdaj je zeleno: spet ste na dobri poti do cilja.',
        'Končano v 49:40, 20 sekund pred ciljnim časom. Rezultat ostane na zaslonu.'
      ]
    },
    steps: {
      title: 'Nastavite v 5 korakih',
      install: {
        title: 'Namestite',
        text: 'Oba gumba odpreta trgovino Connect IQ in vam dasta isti Split Pacer Pro. Brezplačna preizkusna različica je na voljo za manj ur, zato uporabite drugi gumb, če vaše ni med njimi. Nato počakajte, da se ura sinhronizira.',
        alt: 'Aplikacija se prenese s telefona na uro.'
      },
      goal: {
        title: 'Nastavite cilj',
        text: 'V telefonu odprite Split Pacer Pro v aplikaciji Connect IQ in tapnite <b>Nastavitve</b>. Na vrhu je končni cilj. Razdalja se vnese v metrih, tudi če ura prikazuje milje, za 10 km torej vnesite 10000. Čas se vnese v urah, minutah in sekundah.',
        alt: 'Nastavitve v telefonu: končna razdalja 10000, 0 ur, 50 minut in 0 sekund.'
      },
      splits: {
        title: 'Dodajte vmesne čase',
        text: 'Nižje izberite, koliko vmesnih časov želite (v aplikaciji se imenujejo »splits«), in za vsakega vnesite razdaljo in čas, od najbližjega do najbolj oddaljenega. Oboje se šteje od starta: 3 km v 15:00, 6 km v 30:00.',
        note: 'Nekatere ure omogočajo največ 2 vmesna časa. Bi namesto časa raje vnesli tempo? Na večini ur gre tudi to: to je vaš povprečni tempo od starta, na km. Na koncu seznama lahko zaslon preklopite s tempa na hitrost.',
        alt: 'Nastavitve v telefonu: 2 vmesna časa, 3000 metrov v 15 minutah in 6000 metrov v 30 minutah.'
      },
      add: {
        title: 'Namenite mu lasten zaslon',
        text: 'Na uri izberite želeno dejavnost, na primer Tek, in dodajte podatkovni zaslon samo za Split Pacer Pro, z enim samim poljem:',
        note: 'Enako naredite pri vsaki dejavnosti, v kateri ga želite uporabljati. Imena se od ure do ure nekoliko razlikujejo. Na uri Instinct 2 izberite postavitev z dvema poljema.',
        alt: 'Meniji ure drug za drugim, vse do polja Split Pacer Pro.'
      },
      go: {
        title: 'Na pot',
        text: 'Začnite dejavnost, se pomaknite do zaslona s poljem Split Pacer Pro in držite tempo, ki ga zahteva. Ko končate odsek, se njegov rezultat premakne na vrh zaslona, naslednji odsek pa se prikaže sam.',
        note: 'Pri večini ur svoje vmesne čase pozneje najdete tudi v aplikaciji Garmin Connect.',
        alt: 'Ura se pomakne na Split Pacer Pro. Na 3. km se prvi odsek konča s časom 14:45 in prikaže se odsek do 6. km.'
      }
    },
    parts: {
      title: 'Kaj pove vsaka številka',
      alt: 'Zaslon s poljem Split Pacer Pro na 4,5 km iz primera.',
      seg: ['Trenutni odsek', 'Kje se začne in kje se konča.'],
      last: ['Zadnji vmesni čas', 'Razdalja, vaš čas na tem mestu in razlika glede na načrt.'],
      gap: ['Prednost ali zaostanek', 'Predvidena razlika glede na načrt ob koncu tega odseka. Zelena in − pomenita prednost, rdeča in + zaostanek.'],
      need: ['Potrebni tempo', 'Od tu do konca tega odseka. Tega se držite. Če vidite --, je čas, ki ste ga določili za ta odsek, že potekel.'],
      now: ['Vaš tempo v tem trenutku', 'Zelen, ko je dovolj hiter, rdeč, ko je prepočasen.'],
      eta: ['Vaš čas ob koncu odseka', 'Skupni čas, s katerim boste prišli tja, če ohranite povprečni tempo.'],
      time: ['Čas', 'Vaš dosedanji čas.'],
      dist: ['Razdalja', 'Koliko ste že opravili. Črta se polni do konca odseka.'],
      hr: ['Barvni lok', 'Vaš srčni utrip in njegovo območje, na okroglih urah z barvnim zaslonom. V nastavitvah ga lahko izklopite.'],
      finish: ['Cilj', 'Levo sta razdalja in tempo, ki ga potrebujete, da dosežete cilj. Desno sta predvidena prednost ali zaostanek in vaš končni čas. Po zadnjem vmesnem času se cilj premakne na glavno mesto na zaslonu.'],
      note: 'Nekatere ure, na primer tiste brez barvnega zaslona, prikazujejo manj številk. Tam glejte predznak: − je prednost, + je zaostanek.'
    }
  }
};
