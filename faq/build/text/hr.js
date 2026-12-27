/* The words of /faq/hr/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Česta pitanja',
    description: 'Kako koristiti Garmin aplikacije autora M. Mendelsona, korak po korak i sa slikama.'
  },
  top: { pick: 'Odaberite pitanje i odgovor će se otvoriti odmah ispod njega.' },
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
  },
  'split-pacer-pro': {
    title: 'Kako se koristi Split Pacer Pro?',
    intro: 'Unesite ciljno vrijeme i do 4 prolazna vremena na putu do cilja. Zaslon pokazuje tempo koji vam treba do sljedećeg prolaza i vrijeme s kojim biste stigli na cilj. Izgubili ste vrijeme na usponu? Sve se odmah ponovno izračunava.',
    sports: 'Nije samo za trčanje. Split Pacer Pro radi u svakoj aktivnosti koja mjeri udaljenost, na primjer u vožnji bicikla, hodanju ili planinarenju, a na zaslonu može biti tempo ili brzina.',
    race: {
      label: 'Primjer: 10 km za 50:00, s prolazima na 3. i 6. km',
      alt: 'Sat s poljem Split Pacer Pro na 4,5 km, između prolaza na 3. i 6. km. Predviđa 30:30 na 6. km, crveno piše +0:30, a potreban je tempo 4:45 po km. Ispod je cilj: 50:50, zaostatak od 50 sekundi.',
      says: [
        'Krećete brzo, tempom 4:55 po km.',
        'Prvi prolaz, prednost od 15 sekundi. Sljedeća dionica pojavljuje se sama.',
        'Na usponu usporavate na 5:25. Prednost se topi i počinjete zaostajati.',
        'Kraj uspona, zaostatak od 1 minute. Do cilja vam sada treba tempo 4:45 po km.',
        'Nizbrdo trčite tempom 4:40 i zaostatak se smanjuje.',
        'Sad je zeleno: opet ste na dobrom putu do cilja.',
        'Gotovo za 49:40, 20 sekundi prije ciljnog vremena. Rezultat ostaje na zaslonu.'
      ]
    },
    steps: {
      title: 'Postavite u 5 koraka',
      install: {
        title: 'Instalirajte',
        text: 'Oba gumba otvaraju trgovinu Connect IQ i daju vam isti Split Pacer Pro. Besplatna probna verzija dostupna je za manji broj satova, pa ako vaš nije među njima, upotrijebite drugi gumb. Zatim pričekajte da se sat sinkronizira.',
        alt: 'Aplikacija prelazi s telefona na sat.'
      },
      goal: {
        title: 'Postavite cilj',
        text: 'Na telefonu otvorite Split Pacer Pro u aplikaciji Connect IQ i dodirnite <b>Postavke</b>. Na vrhu je konačni cilj. Udaljenost se upisuje u metrima, čak i ako sat prikazuje milje, pa za 10 km upišite 10000. Vrijeme se upisuje u satima, minutama i sekundama.',
        alt: 'Postavke na telefonu: konačna udaljenost 10000, 0 sati, 50 minuta i 0 sekundi.'
      },
      splits: {
        title: 'Dodajte prolaze',
        text: 'Niže odaberite koliko prolaza želite (u aplikaciji se zovu „splits”), pa za svaki upišite udaljenost i vrijeme, od najbližeg do najdaljeg. Oboje se računa od starta: 3 km za 15:00, 6 km za 30:00.',
        note: 'Na nekim satovima moguća su najviše 2 prolaza. Radije biste upisali tempo nego vrijeme? Na većini satova i to je moguće: to je vaš prosječni tempo od starta, po km. Na kraju popisa zaslon možete prebaciti s tempa na brzinu.',
        alt: 'Postavke na telefonu: 2 prolaza, 3000 metara za 15 minuta i 6000 metara za 30 minuta.'
      },
      add: {
        title: 'Dajte mu vlastiti zaslon',
        text: 'Na satu odaberite željenu aktivnost, na primjer Trčanje, i dodajte zaslon s podacima samo za Split Pacer Pro, s jednim poljem:',
        note: 'Isto učinite za svaku aktivnost u kojoj ga želite koristiti. Nazivi se malo razlikuju od sata do sata. Na satu Instinct 2 odaberite raspored s dva polja.',
        alt: 'Izbornici sata, jedan za drugim, sve do polja Split Pacer Pro.'
      },
      go: {
        title: 'Krenite',
        text: 'Pokrenite aktivnost, pomaknite se do zaslona s poljem Split Pacer Pro i držite tempo koji traži. Kad završite dionicu, rezultat prelazi na vrh zaslona, a sljedeća se pojavljuje sama.',
        note: 'Kod većine satova svoja prolazna vremena poslije možete vidjeti i u aplikaciji Garmin Connect.',
        alt: 'Sat prelazi na Split Pacer Pro. Na 3. km prva dionica završava s vremenom 14:45 i pojavljuje se dionica do 6. km.'
      }
    },
    parts: {
      title: 'Što govori svaki broj',
      alt: 'Zaslon s poljem Split Pacer Pro na 4,5 km iz primjera.',
      seg: ['Trenutačna dionica', 'Gdje počinje i gdje završava.'],
      last: ['Posljednji prolaz', 'Udaljenost, vaše vrijeme na tom mjestu i razlika u odnosu na plan.'],
      gap: ['Prednost ili zaostatak', 'Predviđena razlika u odnosu na plan na kraju ove dionice. Zeleno i − znače prednost, crveno i + zaostatak.'],
      need: ['Potreban tempo', 'Odavde do kraja ove dionice. Njega se držite. Ako vidite --, vrijeme koje ste zadali za ovu dionicu već je isteklo.'],
      now: ['Vaš tempo u ovom trenutku', 'Zeleno kad je dovoljno brz, crveno kad je prespor.'],
      eta: ['Vaše vrijeme na kraju dionice', 'Ukupno vrijeme s kojim ćete onamo stići ako zadržite prosječni tempo.'],
      time: ['Vrijeme', 'Vaše dosadašnje vrijeme.'],
      dist: ['Udaljenost', 'Koliko ste već prešli. Traka se puni do kraja dionice.'],
      hr: ['Obojeni luk', 'Vaš puls i zona u kojoj je, na okruglim satovima sa zaslonom u boji. Možete ga isključiti u postavkama.'],
      finish: ['Cilj', 'Lijevo su udaljenost i tempo koji vam treba da ostvarite cilj. Desno su predviđena prednost ili zaostatak i vaše završno vrijeme. Nakon posljednjeg prolaza cilj prelazi na glavno mjesto na zaslonu.'],
      note: 'Neki satovi, na primjer oni bez zaslona u boji, prikazuju manje brojeva. Ondje gledajte predznak: − je prednost, + je zaostatak.'
    }
  }
};
