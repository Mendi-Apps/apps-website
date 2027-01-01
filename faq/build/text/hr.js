/* The words of /faq/hr/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Česta pitanja',
    description: 'Kako koristiti Garmin aplikacije autora M. Mendelsona, korak po korak i sa slikama.'
  },
  top: { pick: 'Odaberite pitanje i odgovor će se otvoriti odmah ispod njega.' },
  controls: { play: 'Pokreni', pause: 'Pauziraj', again: 'Ispočetka', distance: 'Prijeđena udaljenost' },
  groups: { apps: 'Sve aplikacije', 'watch-faces': 'Brojčanici', 'data-fields': 'Podatkovna polja' },
  general: {
    'not-showing': {
      title: 'Aplikacija je instalirana, ali je nema na satu. Što da radim?',
      has: 'Brojčanici, podatkovna polja i „IQ!” na zaslonu',
      intro: 'Samom instalacijom aplikacija se još ne pojavljuje na zaslonu. Najprije mora stići na sat, a zatim birate gdje ćete je koristiti.',
      cards: {
        sync: {
          title: 'Je li stigla na sat?',
          text: 'Aplikacija čeka sljedeću sinkronizaciju. Držite sat blizu telefona, otvorite aplikaciju Connect IQ, dodirnite svoj sat, a zatim popis brojčanika ili podatkovnih polja. Vaša bi aplikacija trebala biti na tom popisu.',
          note: 'Imate više satova? Provjerite je li ondje odabran pravi.',
          alt: 'Aplikacija se instalira na telefonu. Zatim se sat sinkronizira i dobije je.'
        },
        face: {
          title: 'Brojčanik: odaberite ga',
          text: 'Pojavljuje se tek kad ga odaberete kao izgled sata. Na primjer, Route Silhouette:',
          note: 'Na neke satove stane samo nekoliko brojčanika, pa ćete možda najprije morati ukloniti neki od njih.',
          alt: 'Na satu: držite MENU, otvorite Izgled sata, dođite do Route Silhouette i odaberite Primijeni.'
        },
        field: {
          title: 'Podatkovno polje: dajte mu zaslon',
          text: 'To nije aplikacija koja se otvara. Nalazi se unutar aktivnosti, na zaslonu koji dodate. Na primjer, Pacer:',
          note: 'Garmin dopušta najviše 2 podatkovna polja Connect IQ istodobno.',
          alt: 'Na satu: držite MENU, otvorite postavke aktivnosti, dodajte zaslon s podacima s 1 poljem i odaberite Pacer.'
        },
        iq: {
          title: 'Piše „IQ!”',
          text: 'Garmin to prikazuje kad sat čeka ažuriranje ili kad u aplikaciji nešto pođe po zlu. Ažurirajte sat. Ako natpis ne nestane, uklonite aplikaciju u aplikaciji Connect IQ, sinkronizirajte, ponovno je instalirajte i sinkronizirajte još jednom.',
          note: 'Natpis se vratio? Javite mi: na stranici aplikacije u trgovini Connect IQ odaberite mogućnost prijave problema i napišite koji sat imate.',
          alt: 'Na satu piše IQ!. Nakon ažuriranja pojavljuje se brojčanik.'
        }
      },
      list: {
        empty: ['Tu je, ali bez rute ili bez utakmice', 'Sat još treba povezati sa Stravom ili s vašim momčadima. Pogledajte [što učiniti kod Route Silhouette](#route-silhouette-trouble) i [kod Football Matches](#football-matches-code).'],
        asks: ['Tu je, ali traži kod s kzl.io', 'Besplatna proba je završila. Pogledajte [kako riješiti problem s kupnjom ili besplatnom probom](#purchase-and-trial).']
      }
    },
    'look-and-options': {
      title: 'Kako promijeniti izgled i opcije aplikacije?',
      has: 'Na telefonu ili izravno na satu',
      intro: 'Na telefonu to uvijek ide. Kod brojčanika na većini satova možete i izravno na satu.',
      start: 'START',
      customize: 'Prilagodi',
      cards: {
        phone: {
          title: 'Na telefonu',
          text: 'U aplikaciji Connect IQ dodirnite svoj sat, a zatim popis brojčanika ili podatkovnih polja. Odaberite aplikaciju, dodirnite <b>Postavke</b>, promijenite što želite i spremite.',
          alt: 'Na telefonu se boja rute mijenja iz crvene u bijelu. Zatim se mijenja i na satu.'
        },
        watch: {
          title: 'Izravno na satu',
          text: 'To imaju samo brojčanici, na većini satova:',
          note: 'Ako ondje nema opcije Prilagodi, upotrijebite telefon.',
          alt: 'Na satu: držite MENU, otvorite Izgled sata, pritisnite START, odaberite Prilagodi i promijenite boju rute u bijelu.'
        }
      },
      list: {
        same: ['Opcija je promijenjena, a ništa se nije dogodilo', 'Prije izlaska iz postavki spremite promjene i držite telefon blizu sata. Podatkovno polje mijenja se kad sljedeći put otvorite aktivnost.'],
        each: ['Čemu služi koja opcija?', 'To je na kraju odgovora o svakoj aplikaciji, redom:']
      }
    },
    'trial-or-not': {
      title: 'Koji gumb trgovine odabrati, „{try}” ili „{gpay}”?',
      has: 'S besplatnom probom (Kiezel Pay) ili bez nje (Garmin Pay)',
      intro: 'U oba slučaja dobivate istu aplikaciju i plaćate samo jednom, bez pretplate. Razlika je samo u tome tko vodi brigu o plaćanju: Kiezel Pay ili Garmin.',
      list: {
        trial: ['Besplatna proba', '{h} sata. Nakon toga odlučujete vi.', 'Nema je. Platite i aplikacija je vaša.'],
        where: ['Gdje se plaća', 'Na [kzl.io/code](https://kzl.io/code), na telefonu ili računalu. Kod koji ondje upisujete prikazuje vaš sat.', 'U samoj trgovini Connect IQ, sa svojim Garmin računom.'],
        ways: ['Načini plaćanja', 'Kartice i PayPal, uz druge mogućnosti koje ovise o državi. Ovdje je izbor veći.', 'Visa, Mastercard, American Express i Discover, u državama u kojima Garmin prodaje aplikacije.'],
        memory: ['Satovi s malo memorije', 'U aplikaciji je i dio koji se brine o licenciji, a on zauzima memoriju. Zato na takvim satovima može biti malo jednostavnija ili nedostupna na ovaj način.', 'O licenciji se brine trgovina, pa aplikacija ima svu memoriju za sebe. Zato je dostupna za još nekoliko satova.'],
        again: ['Ponovna instalacija', 'Ne plaćate dvaput. Otključajte je na [kzl.io/unlock](https://kzl.io/unlock) adresom e-pošte kojom ste platili.', 'Ne plaćate dvaput. Radi na svakom kompatibilnom satu u vašem Garmin računu.'],
        back: ['Povrat novca', 'U roku od 30 dana, preko [podrške Kiezel Pay](https://kiezelpay.com/contact).', 'U roku od 48 sati, u aplikaciji Connect IQ.']
      },
      notes: [
        'Garmin Pay ujedno je ime novčanika kojim se satom plaća u trgovinama. Za kupnju aplikacije ne treba vam na satu.',
        'Još se dvoumite? Uzmite ono što vam više odgovara: aplikacija je ista. Ako vašeg sata nema na jednoj od stranica, pokušajte s drugom. A ako ste aplikaciju već kupili, pogledajte [kako riješiti problem s kupnjom ili besplatnom probom](#purchase-and-trial).'
      ]
    },
    'purchase-and-trial': {
      title: 'Kako riješiti problem s kupnjom ili besplatnom probom?',
      has: 'Kodovi, plaćanja, računi i povrati novca',
      intro: 'Pronađite što se vama događa. Neki odgovori ovise o gumbu koji ste upotrijebili u trgovini: „{try}” znači Kiezel Pay, a „{gpay}” znači Garmin.',
      list: {
        over: ['Sat prikazuje kod s kzl.io', 'Vaša {h} besplatna sata su istekla. Ako želite zadržati aplikaciju, otvorite [kzl.io/code](https://kzl.io/code), upišite kod sa sata i ondje platite. Neka sat ostane povezan s telefonom i aplikacija će se sama otključati u roku od 5 minuta. Ne želite je? Samo je uklonite. Nikad vam se ništa ne naplaćuje automatski.'],
        expired: ['Kod ne radi', 'Svaki kod vrijedi jedan sat. Ponovno pokrenite sat da dobijete novi i provjerite jeste li upisali onaj koji je sada na zaslonu.'],
        other: ['Radije ću platiti na drugi način', 'Ponovno instalirajte aplikaciju drugim gumbom u trgovini, a prvu uklonite. Ovdje je [usporedba oba načina](#trial-or-not).'],
        paid: ['Već je plaćeno, a i dalje traži kod', 'Otvorite [kzl.io/unlock](https://kzl.io/unlock) i upišite kod sa sata i adresu e-pošte kojom ste platili. Mora biti ista adresa. Je li to bio paket aplikacija (bundle)? Pogledajte [kako otključati aplikacije iz paketa](#bundle).'],
        none: ['Plaćeno je u trgovini, a koda nema', 'Ne treba vam. S gumbom „{gpay}” aplikacija dolazi otključana. Ako kod prikazuje Route Silhouette ili Football Matches, to nema veze s plaćanjem: služi za [povezivanje sa Stravom](#route-silhouette-strava) ili za [odabir momčadi](#football-matches-teams).'],
        receipt: ['Trebam staru kupnju ili račun za nju', 'Kod Kiezel Paya je na [kiezelpay.com/purchase-history](https://kiezelpay.com/purchase-history). Kod Garmina otvorite aplikaciju Connect IQ, dodirnite svoju profilnu sliku i otvorite povijest kupnji.'],
        back: ['Želim povrat novca', 'Kod Kiezel Paya pišite [njihovoj podršci](https://kiezelpay.com/contact) u roku od 30 dana. Kod Garmina imate 48 sati: u povijesti kupnji u aplikaciji Connect IQ odaberite aplikaciju, prijavite problem i zatražite povrat novca.'],
        free: ['Koje su aplikacije besplatne?', '{free}. Kod njih nema ničega za otključavanje.']
      }
    },
    bundle: {
      title: 'Paket aplikacija (bundle) je kupljen, a sat i dalje traži kupnju. Što da radim?',
      has: 'Kako otključati svaku aplikaciju kupnjom preko Kiezel Paya',
      intro: 'Ne trebate platiti ništa više. Svaka aplikacija iz paketa ima svoju besplatnu probu od {h} sata, a kad ona istekne, sat prikazuje kod. Tada otključavate aplikaciju, samo jednom, kupnjom koju ste već obavili.',
      cards: {
        code: {
          title: 'Otvorite adresu koju prikazuje sat',
          text: 'To je [kzl.io/code](https://kzl.io/code). Otvorite je na telefonu ili računalu.',
          alt: 'Besplatna proba aplikacije istječe, a sat prikazuje adresu kzl.io/code i kod.'
        },
        choose: {
          title: 'Odaberite „Already Purchased”',
          text: 'Nemojte upisivati kod na toj prvoj stranici jer ona vodi na novu kupnju. Dodirnite <b>Already Purchased</b> (već kupljeno).',
          alt: 'Na telefonu stranica traži kod, a prst dodiruje Already Purchased.'
        },
        unlock: {
          title: 'Upišite svoju adresu e-pošte i kod',
          text: 'Upotrijebite adresu e-pošte kojom ste kupili paket i kod koji je sada na satu. Zatim dodirnite <b>Unlock</b> (otključaj).',
          alt: 'Na telefonu su upisani adresa e-pošte i kod, a prst dodiruje Unlock.'
        },
        open: {
          title: 'Pričekajte da se aplikacija otključa',
          text: 'To traje najviše 5 minuta. Neka sat ostane povezan s telefonom, a telefon s internetom.',
          note: 'Kod je još uvijek tu? Ako je riječ o podatkovnom polju, izađite iz aktivnosti i ponovno je otvorite.',
          alt: 'Kod nestaje sa zaslona sata, a aplikacija se vraća.'
        }
      },
      list: {
        each: ['Moram li to napraviti sa svakom aplikacijom?', 'Da, sa svakom jednom, kad to zatraži. Adresa e-pošte uvijek je ista, a kod je onaj koji prikazuje ta aplikacija. Ako vaš paket uključuje i aplikacije koje ću tek objaviti, s njima je isto.'],
        none: ['Jedna od aplikacija ne prikazuje kod', 'Onda ne trebate ništa napraviti. Ili joj besplatna proba još traje ili je već otključana.'],
        expired: ['Stranica ne prihvaća kod', 'Svaki kod vrijedi jedan sat. Ponovno pokrenite sat da dobijete novi.'],
        email: ['Stranica kaže da kupnje nema', 'Provjerite je li to adresa na koju je stigao račun za paket i je li ova aplikacija u njemu. Ako je sve u redu, pišite [podršci Kiezel Paya](https://kiezelpay.com/contact).'],
        store: ['Trgovina traži plaćanje prije instalacije', 'To je verzija „{gpay}”, koja se plaća Garminu. Vaš je paket od Kiezel Paya: instalirajte aplikaciju gumbom „{try}”.']
      }
    },
    internet: {
      title: 'Zašto aplikacija traži pristup internetu?',
      has: 'Čemu služi i kojima ne treba',
      intro: 'Zato što joj treba nešto čega na satu nema. Veza ide preko telefona, a razlozi su samo tri.',
      list: {
        license: ['Da se brine o licenciji', 'Treba svakoj aplikaciji instaliranoj gumbom „{try}”, da odbrojava besplatnu probu i da se otključa kad platite.'],
        data: ['Da vam donese nešto izvana', 'Vašu rutu sa Strave, rezultat utakmice ili sljedeću plimu na brojčaniku. Tracker preko interneta pokazuje vašu aktivnost ljudima koji vas prate.'],
        usage: ['Da pošalje kratak zapis o korištenju', 'Na primjer, na kojem je satu aplikacija. Pogledajte [što se prikuplja](#usage-data).'],
        offline: ['Neke ga uopće ne traže', 'S gumbom „{gpay}” to su {offline}.']
      }
    },
    'usage-data': {
      title: 'Prikupljaju li aplikacije podatke o tome kako ih koristim?',
      has: 'Što se prikuplja, a što nikad',
      intro: 'Da, nešto malo: na primjer model sata, njegov jezik te godinu rođenja i spol iz vašeg Garmin profila. Nikad vaše ime, adresu e-pošte ni Garmin račun. Podaci se nikad ne prodaju niti koriste za oglase. U pravilima o privatnosti sve je objašnjeno, pa i kako zatražiti brisanje podataka.',
      read: 'Pročitaj pravila o privatnosti'
    }
  },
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
        text: 'Oba gumba otvaraju trgovinu Connect IQ i daju vam isti Pacer. Besplatna probna verzija dostupna je za manji broj satova, pa ako vaš nije među njima, upotrijebite drugi gumb. Zatim pričekajte da se sat sinkronizira.',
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
      hr: ['Obojeni luk', 'Vaš puls i zona u kojoj je, na većini okruglih satova sa zaslonom u boji. Možete ga isključiti u postavkama.']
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
  },
  'live-time-predictor': {
    title: 'Kako se koristi Live Time Predictor?',
    intro: 'Prikazuje vaše završno vrijeme na najviše 5 udaljenosti odjednom, dok ste još na putu. Hoće li danas pasti rekord? Vidjet ćete kako se približava.',
    sports: 'Nije samo za trčanje. Live Time Predictor radi u svakoj aktivnosti koja mjeri udaljenost, na primjer u vožnji bicikla, hodanju ili planinarenju.',
    race: {
      label: 'Primjer: trčanje na 10 km, s osobnim rekordom 52:00',
      alt: 'Sat s poljem Live Time Predictor na 6. km, u 31:30. 5 km je zeleno, za 26:30. Predviđa 52:30 za 10 km, 1:18:45 za 15 km, 1:50:45 za 21,1 km i 3:41:31 za 42,2 km.',
      says: [
        'Krećete lagano. Nastavite li tako, 10 km trajat će oko 55 minuta.',
        'Ubrzavate na 5:00 po km i sva predviđanja počinju padati.',
        '5 km za 26:30. Redak postaje zelen, a vaše vrijeme ostaje ondje.',
        'Predviđanje za 10 km i dalje pada. Sad je već ispod 53 minute.',
        '10 km za 52:00: točno koliko i vaš rekord.',
        'Samo tako nastavite i eto rekorda.',
        '10 km za 51:30, vaše najbolje vrijeme dosad. Duže udaljenosti pokazuju što bi vam ovaj tempo donio.'
      ]
    },
    steps: {
      title: 'Postavite u 4 koraka',
      install: {
        title: 'Instalirajte',
        text: 'Gumb otvara trgovinu Connect IQ. Live Time Predictor je besplatan. Zatim pričekajte da se sat sinkronizira.',
        alt: 'Aplikacija prelazi s telefona na sat.'
      },
      distances: {
        title: 'Odaberite udaljenosti',
        text: 'Već je postavljeno 5, 10, 15, 21,1 i 42,2 km. Ako vam to odgovara, preskočite ovaj korak. Za promjenu na telefonu otvorite Live Time Predictor u aplikaciji Connect IQ i dodirnite <b>Postavke</b>. Odaberite koliko ih želite na zaslonu, najviše 5, i svaku upišite u metrima.',
        note: 'Možete postaviti i do 3 upozorenja: svakih nekoliko minuta ili metara sat zavibrira i prikaže vašu poruku, na primjer podsjetnik da nešto popijete.',
        alt: 'Postavke na telefonu: 5 udaljenosti na zaslonu, i to 5000, 10000, 15000, 21097 i 42195 metara.'
      },
      add: {
        title: 'Dajte mu vlastiti zaslon',
        text: 'Na satu odaberite željenu aktivnost, na primjer Trčanje, i dodajte zaslon s podacima samo za Live Time Predictor, s jednim poljem:',
        note: 'Isto učinite za svaku aktivnost u kojoj ga želite koristiti. Nazivi se malo razlikuju od sata do sata. Na satu Instinct 2 odaberite raspored s dva polja.',
        alt: 'Izbornici sata, jedan za drugim, sve do Live Time Predictor.'
      },
      go: {
        title: 'Krenite',
        text: 'Pokrenite aktivnost i pomaknite se do zaslona s poljem Live Time Predictor. Predviđanja vas prate cijelim putem.',
        alt: 'Sat prelazi s drugog zaslona s podacima na onaj s poljem Live Time Predictor.'
      }
    },
    parts: {
      title: 'Što govori svaki broj',
      alt: 'Zaslon polja Live Time Predictor na 6. km iz primjera.',
      dist: ['Udaljenost', 'Koliko ste već prešli.'],
      own: ['Vaš prosječni tempo', 'Zelen kad ste trenutačno brži od prosjeka, crven kad ste sporiji.'],
      reached: ['Udaljenost koju ste već prešli', 'Postaje zelena, a vaše vrijeme na tom mjestu ostaje na zaslonu.'],
      next: ['Udaljenosti koje tek dolaze', 'Vaše vrijeme na svakoj od njih ako zadržite prosječni tempo.'],
      time: ['Vrijeme', 'Vaše dosadašnje vrijeme.']
    }
  },
  tracker: {
    title: 'Kako se koristi Tracker Data Field?',
    intro: 'Obitelj i prijatelji prate vašu aktivnost gdje god bili, na bilo kojem telefonu ili računalu. Ne treba im ni aplikacija ni račun, samo stranica i vaš Track ID.',
    sports: 'Nije samo za trčanje. Tracker radi u svakoj aktivnosti koja mjeri udaljenost, na primjer u vožnji bicikla, hodanju ili planinarenju.',
    race: {
      label: 'Primjer: što vide vaši navijači dok trčite 10 km',
      alt: 'Telefon sa stranicom koju otvaraju vaši navijači, na 4,81 km iz primjera: 25:00, prosječni tempo 5:11 po km, status „Snimanje u tijeku” i sljedeće ažuriranje za 5:00.',
      says: [
        'Krećete. Sat svakih 5 minuta šalje vaše podatke.',
        'Prvo ažuriranje: 0,95 km za 5:00.',
        'Trčite dalje, a stranica odbrojava do sljedećeg.',
        'Nakon 25 minuta navijači vide 4,81 km tempom 5:11 po km.',
        'Ne moraju ništa raditi. Brojevi se mijenjaju sami.',
        'Gotovo: 10 km za 50:30. I vaši navijači to već znaju.'
      ]
    },
    steps: {
      title: 'Postavite u 5 koraka',
      install: {
        title: 'Instalirajte',
        text: 'Oba gumba otvaraju trgovinu Connect IQ i daju vam isti Tracker. Nekoliko satova dostupno je samo uz jedan od njih, pa ako vašeg nema ondje, upotrijebite drugi gumb. Zatim pričekajte da se sat sinkronizira.',
        alt: 'Aplikacija prelazi s telefona na sat.'
      },
      add: {
        title: 'Dajte mu vlastiti zaslon',
        text: 'Na satu odaberite željenu aktivnost, na primjer Trčanje, i dodajte zaslon s podacima samo za Tracker, s jednim poljem:',
        note: 'Isto učinite za svaku aktivnost u kojoj ga želite koristiti. Nazivi se malo razlikuju od sata do sata. Na satu Instinct 2 odaberite raspored s dva polja.',
        alt: 'Izbornici sata, jedan za drugim, sve do Tracker Data Field.'
      },
      share: {
        title: 'Podijelite svoj Track ID',
        text: 'Otvorite aktivnost i pomaknite se do zaslona s poljem Tracker. Kod na njemu vaš je Track ID. Pošaljite ga navijačima zajedno s adresom <b>apps.mmendelson.com/tracker</b>. Isti je u svim aktivnostima, pa to radite samo jednom.',
        note: 'Želite novi? Na telefonu otvorite Tracker u aplikaciji Connect IQ, dodirnite Postavke i uključite opciju za generiranje novog Track ID-a. Dobiva ga vaša sljedeća aktivnost, a opcija se sama isključuje kako bi vam novi ostao.',
        alt: 'Na satu piše Track Id: 7K2QX. Kod odlazi prijatelju u poruci, zajedno s adresom stranice.'
      },
      follow: {
        title: 'Navijači ga upisuju na stranici',
        text: 'Otvore stranicu, upišu vaš Track ID i dodirnu <b>{track}</b>. To je sve. Otad se stranica sama ažurira svakih 5 minuta.',
        note: 'Kad pokrenete aktivnost, može proći do 10 minuta dok se ne pojave prvi brojevi.',
        alt: 'Na stranici netko upisuje 7K2QX i dodiruje „Prati”. Pojavljuju se brojevi iz aktivnosti i mijenjaju se svakih 5 minuta.'
      },
      go: {
        title: 'Krenite',
        text: 'Pokrenite aktivnost i ponesite telefon, povezan sa satom i s internetom. Telefon je taj koji šalje vaše podatke.',
        note: 'Na kraju pričekajte oko 5 minuta između zaustavljanja i spremanja, kako bi navijači dobili završne brojeve. Mogu ih vidjeti do 24 sata.',
        alt: 'Sat prelazi s drugog zaslona s podacima na onaj s Track ID-om.'
      }
    },
    parts: {
      title: 'Što vide vaši navijači',
      alt: 'Brojevi na stranici na 4,81 km iz primjera.',
      next: ['Sljedeće ažuriranje', 'Za koliko će stranica sama prikazati nove brojeve.'],
      clock: ['Vrijeme na satu', 'Kad je sat poslao ove brojeve. Ako ste u drugoj vremenskoj zoni, to je vaše vrijeme, a ne njihovo.'],
      elapsed: ['Proteklo vrijeme', 'Koliko dugo traje aktivnost, bez pauza.'],
      pace: ['Tempo i brzina', 'Vaš prosjek od starta.'],
      dist: ['Udaljenost', 'Koliko ste već prešli.'],
      heart: ['Puls', 'Vaš prosjek od starta.'],
      laps: ['Krugovi', 'Krug u kojem ste. Ako ih sat bilježi na svakom km, to je ujedno i kilometar na kojem ste.'],
      status: ['Status', 'Je li aktivnost u tijeku, pauzirana ili završena.'],
      note: 'Ispod toga stranica prikazuje i koji sat imate i kojim se sportom bavite.'
    }
  },
  'live-predictor-premium': {
    title: 'Kako se koristi Live Predictor Premium?',
    intro: 'Odaberite do 5 ciljeva, a svaki je udaljenost ili vrijeme. Zaslon prikazuje vaše vrijeme na svakoj udaljenosti i dokle ćete stići za svako vrijeme, prema onome kako vam dosad ide.',
    sports: 'Nije samo za trčanje. Live Predictor Premium radi u svakoj aktivnosti koja mjeri udaljenost, na primjer u vožnji bicikla, hodanju ili planinarenju, a na zaslonu može biti tempo ili brzina.',
    race: {
      label: 'Primjer: 5 km, 30 minuta i 10 km u istom trčanju',
      alt: 'Sat s poljem Live Predictor Premium na 5,4 km, u 28:06. 5 km je zeleno, za 26:10. Predviđa 5,77 km za 30 minuta i 52:02 za 10 km.',
      says: [
        'Krećete lagano. Nastavite li tako, 10 km trajat će oko 53 minute.',
        'Ubrzavate na 4:50 po km i sva tri predviđanja postaju bolja.',
        'Prvi cilj: 5 km za 26:10. Postaje zelen i ostaje ondje.',
        'Sljedeći cilj je vrijeme. Dokle ćete stići za 30 minuta?',
        '5,79 km. I taj je gotov.',
        'Ostaje još samo 10 km, a vrijeme i dalje pada.',
        '10 km za 50:20. Sva tri rezultata ostaju na zaslonu.'
      ]
    },
    steps: {
      title: 'Postavite u 4 koraka',
      install: {
        title: 'Instalirajte',
        text: 'Oba gumba otvaraju trgovinu Connect IQ i daju vam isti Live Predictor Premium. Nekoliko satova dostupno je samo uz jedan od njih, pa ako vašeg nema ondje, upotrijebite drugi gumb. Zatim pričekajte da se sat sinkronizira.',
        alt: 'Aplikacija prelazi s telefona na sat.'
      },
      targets: {
        title: 'Odaberite ciljeve',
        text: 'Na telefonu otvorite Live Predictor Premium u aplikaciji Connect IQ i dodirnite <b>Postavke</b>. Odaberite koliko ciljeva želite, a zatim svaku udaljenost upišite u metrima. Radije biste vrijeme? Uključite prekidač iznad te udaljenosti i upišite sate, minute i sekunde.',
        note: 'Neki satovi primaju najviše 3 cilja. Većina ima i do 3 upozorenja: svakih nekoliko minuta ili metara sat zavibrira i prikaže vašu poruku, na primjer podsjetnik da nešto popijete. Ondje možete i prijeći s tempa na brzinu.',
        alt: 'Postavke na telefonu: 3 cilja, i to 5000 metara, 30 minuta i 10000 metara.'
      },
      add: {
        title: 'Dajte mu vlastiti zaslon',
        text: 'Na satu odaberite željenu aktivnost, na primjer Trčanje, i dodajte zaslon s podacima samo za Live Predictor Premium, s jednim poljem:',
        note: 'Isto učinite za svaku aktivnost u kojoj ga želite koristiti. Nazivi se malo razlikuju od sata do sata. Na satu Instinct 2 odaberite raspored s dva polja.',
        alt: 'Izbornici sata, jedan za drugim, sve do Live Predictor Premium.'
      },
      go: {
        title: 'Krenite',
        text: 'Pokrenite aktivnost i pomaknite se do zaslona s poljem Live Predictor Premium. Predviđanja vas prate cijelim putem.',
        alt: 'Sat prelazi s drugog zaslona s podacima na onaj s poljem Live Predictor Premium.'
      }
    },
    parts: {
      title: 'Što govori svaki broj',
      alt: 'Zaslon polja Live Predictor Premium na 5,4 km iz primjera.',
      dist: ['Udaljenost', 'Koliko ste već prešli.'],
      own: ['Vaš tempo', 'Vaš prosjek ({avg}). Zeleno kad ste trenutačno brži od njega, crveno kad ste sporiji. U postavkama umjesto njega možete odabrati trenutačni tempo ({now}) ili oba naizmjence.'],
      reached: ['Ostvaren cilj', 'Postaje zelen, a vaš rezultat ostaje na zaslonu.'],
      byTime: ['Vrijeme koje je još pred vama', 'Dokle ćete stići u tom vremenu ako zadržite prosječni tempo.'],
      byDistance: ['Udaljenost koja je još pred vama', 'Vaše vrijeme na toj udaljenosti ako zadržite prosječni tempo.'],
      time: ['Vrijeme', 'Vaše dosadašnje vrijeme.']
    }
  },
  'live-pace-speed-calculator': {
    title: 'Kako se koristi Live Pace Speed Calculator?',
    intro: 'Postavite do 5 ciljeva, svaki s udaljenošću i vremenom. Zaslon prikazuje tempo koji svaki od njih traži od ovog trenutka, a boja govori jeste li dovoljno brzi.',
    sports: 'Nije samo za trčanje. Live Pace Speed Calculator radi u svakoj aktivnosti koja mjeri udaljenost, na primjer u vožnji bicikla, hodanju ili planinarenju, a na zaslonu može biti tempo ili brzina.',
    race: {
      label: 'Primjer: 5 km za 26:00 te 10 km za 52:00 ili čak za 50:00',
      alt: 'Sat s poljem Live Pace Speed Calculator na 7. km, u 35:52. 5 km je zeleno, za 25:40. Za 10 km u 52:00 traži 5:22 po km, bijelom bojom. Za 10 km u 50:00 traži 4:42 po km, crvenom bojom.',
      says: [
        'Krećete tempom 5:20 po km. Sva tri cilja traže više, pa su crvena.',
        'Ubrzavate na 4:50. Sad je to dovoljno za sve i postaju bijeli.',
        '5 km za 25:40. Prvi cilj postaje zelen i prikazuje vaše vrijeme.',
        'Tempom 5:06 po km stižete na 52:00. Za 50:00 to nije dovoljno.',
        '50 minuta istječe na 9,77 km. Taj cilj završava crvenom bojom.',
        'Drugi vam je i dalje nadohvat ruke.',
        '10 km za 51:10. Dva cilja od tri.'
      ]
    },
    steps: {
      title: 'Postavite u 4 koraka',
      install: {
        title: 'Instalirajte',
        text: 'Oba gumba otvaraju trgovinu Connect IQ i daju vam isti Live Pace Speed Calculator. Nekoliko satova dostupno je samo uz jedan od njih, pa ako vašeg nema ondje, upotrijebite drugi gumb. Zatim pričekajte da se sat sinkronizira.',
        alt: 'Aplikacija prelazi s telefona na sat.'
      },
      goals: {
        title: 'Postavite svoje ciljeve',
        text: 'Na telefonu otvorite Live Pace Speed Calculator u aplikaciji Connect IQ i dodirnite <b>Postavke</b>. Odaberite koliko ciljeva želite, najviše 5, pa za svaki upišite udaljenost u metrima i vrijeme u satima, minutama i sekundama.',
        note: 'Dva cilja mogu imati istu udaljenost: jedno sigurno vrijeme i jedno iz snova. Ondje možete i prijeći s tempa na brzinu.',
        alt: 'Postavke na telefonu: 3 cilja, i to 5000 metara za 26 minuta, 10000 metara za 52 minute i 10000 metara za 50 minuta.'
      },
      add: {
        title: 'Dajte mu vlastiti zaslon',
        text: 'Na satu odaberite željenu aktivnost, na primjer Trčanje, i dodajte zaslon s podacima samo za Live Pace Speed Calculator, s jednim poljem:',
        note: 'Isto učinite za svaku aktivnost u kojoj ga želite koristiti. Nazivi se malo razlikuju od sata do sata. Na satu Instinct 2 odaberite raspored s dva polja.',
        alt: 'Izbornici sata, jedan za drugim, sve do Live Pace Speed Calculator.'
      },
      go: {
        title: 'Krenite',
        text: 'Pokrenite aktivnost, pomaknite se do zaslona s poljem Live Pace Speed Calculator i držite tempo cilja koji želite ostvariti.',
        alt: 'Sat prelazi s drugog zaslona s podacima na onaj s poljem Live Pace Speed Calculator.'
      }
    },
    parts: {
      title: 'Što govori svaki broj',
      alt: 'Zaslon polja Live Pace Speed Calculator na 7. km iz primjera.',
      dist: ['Udaljenost', 'Koliko ste već prešli.'],
      own: ['Vaš tempo', 'Izmjenjuju se prosječni tempo ({avg}) i trenutačni tempo ({now}). Crveno kad ste sporiji od svojeg prosjeka.'],
      reached: ['Ostvaren cilj', 'Postaje zelen i prikazuje vaše vrijeme.'],
      enough: ['Bijeli cilj', 'Tempo koji traži od ovog trenutka. Bijela znači da ste trenutačno dovoljno brzi. U retku iznad njega izmjenjuju se udaljenost i vrijeme cilja.'],
      faster: ['Crveni cilj', 'Morate ići brže nego sada. Ako vrijeme istekne prije nego što stignete, cilj ostaje crven i prikazuje dokle ste stigli.'],
      time: ['Vrijeme', 'Vaše dosadašnje vrijeme.']
    }
  },
  'football-matches': {
    title: 'Kako se koristi brojčanik Football Matches?',
    intro: 'Jednom odaberete momčadi, a sat vam zatim prikazuje njihovu sljedeću utakmicu, rezultat uživo i strijelce.',
    also: 'Pratite klubove i reprezentacije, ukupno do 200.',
    race: {
      label: 'Primjer: dan utakmice',
      alt: 'Sat s brojčanikom Football Matches u 17:40: Harbor 2–1 Oakvale, uživo, 86. minuta, posljednji gol: Costa.',
      slider: 'Vrijeme',
      says: [
        'Prije utakmice vidite tko igra sljedeći i kada.',
        'Pola sata prije počinje odbrojavanje.',
        'Početak utakmice. Vidite minutu, rezultat i strijelca.',
        'Poluvrijeme.',
        'Drugo poluvrijeme. Rezultat se ažurira otprilike svakih 5 minuta.',
        'Kraj utakmice. Konačni rezultat ostaje još oko pola sata.',
        'Zatim dolazi vaša sljedeća utakmica, a iznad nje posljednji rezultat.'
      ]
    },
    steps: {
      title: 'Postavite u 4 koraka',
      install: {
        title: 'Instalirajte',
        text: 'Oba gumba otvaraju trgovinu Connect IQ i daju vam isti brojčanik. Besplatna probna verzija dostupna je za manji broj satova, pa ako vašeg nema ondje, upotrijebite drugi gumb. Zatim pričekajte da se sat sinkronizira.',
        then: 'Ako ga još nema na zaslonu sata, odaberite ga ondje:',
        alt: 'Na telefonu se instalira brojčanik. Zatim se sat sinkronizira i dobije ga.'
      },
      code: {
        title: 'Preuzmite svoj kod',
        text: 'Prvi put sat prikazuje kod od 5 znakova. Držite telefon u blizini, povezan sa satom i s internetom. Može potrajati nekoliko minuta.',
        alt: 'Sat čeka kod, a zatim ga prikazuje: ZA8MG.'
      },
      teams: {
        title: 'Odaberite momčadi',
        text: 'Na telefonu ili računalu otvorite {page}, upišite kod i označite momčadi koje pratite. Ako dvije igraju u isto vrijeme, sat prikazuje onu koja je više na vašem popisu, pa ih poredajte kako želite.',
        note: 'Želite poslije promijeniti momčadi? Otvorite istu stranicu i upišite isti kod. Ako ga više nemate, pronaći ćete ga u postavkama aplikacije.',
        alt: 'Na stranici se upisuje kod, označe se i poredaju dvije momčadi i gotovo.'
      },
      go: {
        title: 'To je to',
        text: 'U roku od nekoliko minuta sat prikazuje sljedeću utakmicu. Na dan utakmice sve se mijenja samo, pa ne morate ništa otvarati ni pokretati.',
        note: 'Novosti stižu preko telefona, pa neka bude u blizini i povezan s internetom.',
        alt: 'Umjesto koda na satu se pojavljuje sljedeća utakmica: Harbor protiv Oakvale, danas u 16:00.'
      }
    },
    parts: {
      title: 'Što je na zaslonu',
      alt: 'Sat s brojčanikom Football Matches tijekom utakmice, sa svime što prikazuje.',
      date: ['Datum i vrijeme', 'Sekunde možete dodati u postavkama.'],
      data: ['Vaša dva broja', 'Puls i baterija, dok u postavkama ne odaberete druge.'],
      tag: ['Što se događa', '{live} dok se igra. U pola sata prije toga piše {soon}.'],
      minute: ['Minuta', 'Koliko se već igra ili koliko je ostalo do početka. Prazno je kad nema službene minute, na primjer u poluvremenu.'],
      state: ['Natjecanje', 'I dio utakmice. Prije nje ovdje je vrijeme početka, a poslije {end}.'],
      score: ['Rezultat', 'Domaća momčad je lijevo.'],
      goal: ['Posljednji gol', 'Tko ga je zabio i kada, ako je poznato.']
    }
  },
  'route-silhouette': {
    title: 'Kako se koristi Route Silhouette?',
    intro: 'Krenite na trčanje, vožnju bicikla ili planinarenje, a crtež vaše rute pojavit će se na brojčaniku, zajedno s udaljenošću, tempom i vremenom. Stiže sa Strave, sam od sebe.',
    also: 'Postoje dvije verzije, besplatna i Premium. Postavljaju se jednako, pa ovaj odgovor vrijedi za obje.',
    race: {
      label: 'Primjer: od aktivnosti do brojčanika',
      alt: 'Sat s brojčanikom Route Silhouette: crtež rute u crvenoj boji, 8.20 km, tempo 5:30 i vrijeme 45.06.',
      slider: 'Primjer',
      says: [
        'Krenite kao i obično i snimite aktivnost.',
        'Spremite je i ona odlazi na Stravu.',
        'Sat je sam traži. Obično to traje nekoliko minuta, a najviše sat vremena.',
        'I eto je: vaša ruta s udaljenošću, tempom i vremenom.'
      ]
    },
    versions: {
      title: 'Besplatna ili Premium?',
      free: ['Besplatna verzija', [
        'Vaša ruta, udaljenost, tempo ili brzina i vrijeme.',
        'Jedan raspored, a boje birate vi.'
      ]],
      premium: ['Premium', [
        'Tri rasporeda, sa slikom u pozadini ili bez nje.',
        'Više podataka: puls, baterija, koraci, sljedeća plima i drugi brojevi vašeg dana.',
        'Birate koja aktivnost ostaje na zaslonu i što o njoj vidite.'
      ]],
      note: 'To su dvije zasebne aplikacije. Ako prelazite s jedne na drugu, u novoj preuzmite kod i ponovno povežite Stravu.'
    },
    steps: {
      title: 'Postavite u 4 koraka',
      install: {
        title: 'Instalirajte',
        text: 'Prvi gumb je besplatna verzija. Druga dva daju vam isti Premium. Ako vašeg sata nema uz onaj s besplatnom probom, upotrijebite posljednji. Zatim pričekajte da se sat sinkronizira.',
        then: 'Ako ga još nema na zaslonu sata, odaberite ga ondje:',
        free: 'Besplatna verzija.',
        trial: 'Premium. {h} sata besplatno. Nakon toga odlučujete vi.',
        buy: 'Premium. Službeno plaćanje putem Garmina.',
        alt: 'Na telefonu se instalira brojčanik. Zatim se sat sinkronizira i dobije ga.'
      },
      code: {
        title: 'Preuzmite svoj kod',
        text: 'Prvi put sat zatraži kod i prikaže ga u roku od 5 minuta. Ima 4 znaka. Držite telefon u blizini i povezan s internetom.',
        note: 'Kod vrijedi jedan sat. Nakon toga sat prikazuje novi, pa uvijek upišite onaj koji je na zaslonu.',
        alt: 'Sat čeka kod, a zatim ga prikazuje: K7P2.'
      },
      strava: {
        title: 'Povežite Stravu',
        text: 'Na telefonu ili računalu otvorite {page}, upišite kod i dodirnite <b>Next</b>. Prijavite se na Stravu, ostavite okvire označene i odobrite pristup. Gotovo je kad se pojavi <b>Paired Successfully</b>.',
        note: 'Vaše aktivnosti moraju same stizati na Stravu. Ako još ne stižu, najprije povežite Stravu u aplikaciji Garmin Connect.',
        alt: 'Na stranici se upisuje kod. Zatim Strava traži dopuštenje i sat je uparen.'
      },
      go: {
        title: 'Pričekajte svoju rutu',
        text: 'Vaša posljednja aktivnost s GPS-om pojavljuje se za otprilike 10 minuta. Otad svaka nova stiže sama, obično za nekoliko minuta i uvijek u roku od otprilike sat vremena.',
        alt: 'Brojčanik najprije bez podataka, zatim s rutom, 8.20 km, tempo 5:30 i vrijeme 45.06.'
      }
    },
    parts: {
      title: 'Što je na zaslonu',
      alt: 'Sat s besplatnom verzijom Route Silhouette, sa svime što prikazuje.',
      route: ['Vaša ruta', 'Crtež vaše posljednje aktivnosti koja ima kartu.'],
      dist: ['Udaljenost', 'U kilometrima ili miljama.'],
      pace: ['Tempo', 'Vaš prosjek. Umjesto tempa može prikazivati brzinu.'],
      time: ['Vrijeme', 'Koliko ste dugo bili u pokretu, u minutama i sekundama. Sa satima izgleda ovako: 1:00.40.'],
      clock: ['Vrijeme i datum', 'Sekunde se pojavljuju kad podignete ruku sa satom.'],
      note: 'Ovo je besplatna verzija. Premium prikazuje isto i još više, u rasporedu koji odaberete.'
    },
    trouble: {
      title: 'Ako se ruta ne pojavi ili predugo traje',
      intro: 'Provjerite redom, od najjednostavnijeg.',
      list: {
        map: ['Je li aktivnost na Stravi, zajedno s kartom?', 'Sat je preuzima odande. Aktivnost bez karte, na primjer na traci za trčanje, nema rutu, pa na satu ostaje posljednja koja ju je imala.'],
        phone: ['Je li telefon u blizini?', 'Sat traži rutu preko telefona, i to samo dok vam je Route Silhouette odabran kao izgled sata. Provjerite je li sat povezan i ima li telefon internet.'],
        hour: ['Je li prošao sat vremena?', 'Obično traje nekoliko minuta, ali može i toliko.'],
        activity: ['Prati li Premium vaše aktivnosti?', 'U postavkama za <b>{activity}</b> mora biti odabrano <b>{latest}</b>. Inače na zaslonu ostaje ona koju ste odabrali.'],
        code: ['Je li na satu kod od 4 znaka?', 'Onda Strava nije povezana. Otvorite {page}, upišite kod koji je sada na zaslonu i na Stravi ostavite okvire označene.'],
        stopped: ['Radilo je, a onda je prestalo?', 'Otvorite {page} i dodirnite <b>Reconnect with Strava</b>. Za to vam ne treba kod. Ako sat prikaže novi, upišite ga ondje.'],
        kzl: ['Traži kod s kzl.io?', 'To je drugi kod: besplatna proba verzije Premium je završila. Pogledajte [kako riješiti problem s kupnjom ili besplatnom probom](#purchase-and-trial).'],
        help: ['I dalje ništa?', 'Pišite mi. Na stranici aplikacije u trgovini Connect IQ odaberite mogućnost prijave problema i napišite koji sat imate.']
      }
    }
  },
  'which-data-field': {
    title: 'Koje podatkovno polje odabrati?',
    has: 'Čemu služi svako od njih, jedno uz drugo',
    intro: 'Krenite od onoga što želite znati tijekom aktivnosti. Sva rade u svemu što mjeri udaljenost, ne samo u trčanju.',
    free: 'Besplatno',
    when: 'Koristite ga kad',
    how: 'Kako se koristi',
    groups: {
      finish: 'Kad ću stići na cilj?',
      pace: 'Koliko brzo moram ići?',
      fans: 'Mogu li me drugi pratiti?'
    },
    apps: {
      'live-time-predictor': ['Vaše završno vrijeme za najviše 5 udaljenosti odjednom, ako zadržite prosječni tempo.', 'nemate na umu određeno vrijeme i samo želite vidjeti kamo vas vodi današnji tempo.'],
      'live-predictor-premium': ['Isto, a uz to i dokle ćete stići za zadano vrijeme. Može prikazati i brzinu te trenutačni tempo.', 'vam je cilj vrijeme, na primjer test od 12 minuta ili sat vremena na biciklu, ili želite te dodatke.'],
      pacer: ['Jedna udaljenost i jedno ciljno vrijeme. Prikazuje tempo koji vam odsad treba te kolika je vaša prednost ili zaostatak.', 'imate jedan cilj: završiti u određenom vremenu.'],
      'split-pacer-pro': ['Konačni cilj i do 4 prolaza na putu, svaki sa svojim vremenom ili tempom.', 'vam se tempo putem mijenja, na primjer na brdovitoj stazi, ili imate plan za svaku dionicu.'],
      'live-pace-speed-calculator': ['Do 5 ciljeva jedan uz drugi, svaki s tempom koji traži. Na prvi pogled vidite za koje ste dovoljno brzi.', 'imate na umu više ciljeva, na primjer sigurno vrijeme i vrijeme iz snova.'],
      tracker: ['Stranica na kojoj svatko s vašim kodom svakih 5 minuta vidi vašu udaljenost, vrijeme i tempo.', 'obitelj i prijatelji žele izdaleka pratiti vašu aktivnost.']
    },
    notes: { finish: 'Live Predictor Premium može sve što i Live Time Predictor, pa vam treba samo jedan od njih.' }
  },
  settings: {
    title: 'Čemu služi svaka postavka',
    intro: 'Na telefonu otvorite {name} u aplikaciji Connect IQ i dodirnite <b>Postavke</b>. Ovdje su istim redoslijedom, zajedno s početnim vrijednostima. Promjena vrijedi kad sljedeći put otvorite aktivnost na satu.',
    faceIntro: 'Na telefonu otvorite {name} u aplikaciji Connect IQ i dodirnite <b>Postavke</b>. Na većini satova možete ih promijeniti i izravno ondje: držite MENU, odaberite <b>{face}</b>, pritisnite START, a zatim <b>{customize}</b>. Ovdje su istim redoslijedom, zajedno s početnim vrijednostima.',
    on: 'Uključeno',
    off: 'Isključeno',
    upTo: { 3: 'Isto za 2 i 3.', 4: 'Isto za 2, 3 i 4.', 5: 'Isto za 2, 3, 4 i 5.' },
    drink: 'Piće',
    same: {
      unit: 'Kako sat prikazuje koliko se brzo krećete.',
      invert: 'Crno na bijelom umjesto bijelo na crnom.',
      heart: 'Obojeni luk oko zaslona s vašim pulsom i njegovom zonom. Imaju ga samo okrugli zasloni u boji.',
      window: 'Trenutačni tempo prosjek je posljednjih sekundi, a ovdje određujete koliko njih. S više sekundi je mirniji, a s manje brže reagira.',
      rotate: 'Za slučaj da imate više ciljeva nego što ih stane na zaslon. Kad ostvarite sve koje vidite, prvi ustupa mjesto sljedećem s popisa.',
      count: 'Koliko ih vidite odjednom. Kad ih je manje, brojevi su veći.',
      alert: 'Sat povremeno zavibrira i prikaže poruku, na primjer podsjetnik da nešto popijete. Možete ih imati do 3.',
      message: 'Tekst upozorenja. Pojavljuje se uz riječ {time}, pa neka bude kratak.',
      each: 'Znači li sljedeći broj minute ili metre.',
      every: 'Koliko se često upozorenje ponavlja. U minutama 15 znači svakih 15 minuta. U metrima 5000 znači svakih 5 km.',
      lasts: 'Koliko sekundi poruka ostaje na zaslonu.'
    },
    pacer: {
      distance: 'Kolika je vaša udaljenost, u metrima. 10 km je 10000.',
      time: 'Vaše ciljno vrijeme. Za 50 minuta to je 0, 50 i 0.',
      swap: 'Prosječni i trenutačni tempo izmjenjuju se na zaslonu. Ovdje određujete koliko sekundi svaki ostaje.',
      summary: 'Kad spremite aktivnost, Garmin Connect uz nju čuva vaš cilj, završno vrijeme i prosječni tempo.',
      laps: 'Za slučaj da se sat i oznake na stazi ne poklapaju. Kad prolazite pored oznake, pritisnite tipku Lap i udaljenost se povećava do sljedećeg punog kruga. Isključite automatske krugove u aktivnosti jer oni rade isto.',
      near: 'Ako uključite i ovo, tipka Lap prelazi na najbliži puni krug, naviše ili naniže. Pomaže kad je sat ondje prije oznake.',
      lap: 'Koliko su oznake međusobno udaljene. 1000 znači jednu na svakom kilometru.',
      countdown: 'Umjesto preostale udaljenosti prikazuje vrijeme preostalo do vašeg ciljnog vremena.',
      note: 'Neki satovi imaju manje postavki. Najstariji imaju samo udaljenost i vrijeme.'
    },
    'split-pacer-pro': {
      distance: 'Kolika je vaša udaljenost, u metrima. 10 km je 10000.',
      usePace: 'Kako zadajete konačni cilj. Isključeno znači vrijeme koje upišete ispod. Uključeno znači tempo.',
      time: 'Vaše ciljno vrijeme, ako ste odabrali vrijeme. Za 50 minuta to je 0, 50 i 0.',
      pace: 'Vaš prosječni tempo po kilometru od starta do cilja, ako ste odabrali tempo.',
      count: 'Koliko prolaza želite na putu do cilja. S 0 ostaje samo cilj. Na nekim satovima najviše 2.',
      split: 'Koliko je prolaz udaljen od starta, u metrima. Najprije upišite najbliži.',
      splitUsePace: 'Kako zadajete cilj za ovaj prolaz. Isključeno znači vrijeme. Uključeno znači tempo.',
      splitGoal: 'Kad želite biti ondje, uvijek računajući od starta: vrijeme ili prosječni tempo. Vrijedi samo ono što ste odabrali iznad.'
    },
    'live-time-predictor': {
      record: 'Garmin Connect dobiva grafikon svakog predviđanja od starta do cilja. Uključite ovo ako želite zadržati samo završna vremena.',
      distance: 'Udaljenost za koju želite znati završno vrijeme, u metrima. 10 km je 10000. Ne trebate svih 5? Ostale ostavite kakve jesu.',
      rotate: 'Za slučaj da imate više udaljenosti nego što ih stane na zaslon. Kad prijeđete sve koje vidite, prva ustupa mjesto sljedećoj s popisa.'
    },
    tracker: {
      id: 'Kod koji dijelite, isti kao na satu. Ako piše <b>undefined</b>, jednom otvorite aktivnost s poljem Tracker i vratite se ovamo.',
      newId: 'Vaša sljedeća aktivnost dobiva novi Track ID. Zatim se ova opcija sama isključuje kako bi vam novi ostao.'
    },
    'live-predictor-premium': {
      record: 'Garmin Connect dobiva grafikon svakog predviđanja od starta do cilja. Uključite ovo ako želite zadržati samo završne rezultate.',
      useTime: 'Što je ovaj cilj. Isključeno znači udaljenost i vidite kad ćete stići. Uključeno znači vrijeme i vidite dokle ćete stići.',
      distance: 'Cilj kad je to udaljenost. Upisuje se u metrima, pa je 10 km 10000.',
      time: 'Cilj kad je to vrijeme. Za pola sata to je 0, 30 i 0.',
      window: 'Trenutačni tempo prosjek je posljednjih sekundi, a ovdje određujete koliko njih. Upravo prema njemu vaš je tempo zelen ili crven. S više sekundi je mirniji, a s manje brže reagira.',
      after: 'Nakon koliko sekundi počinju grafikoni u aplikaciji Garmin Connect. Početna vrijednost je 10 ili 60, ovisno o gumbu koji ste upotrijebili u trgovini.',
      mode: 'Što vidite kao svoj tempo: prosjek ({avg}), trenutačni tempo ({now}) ili oba naizmjence.',
      swap: 'Koliko sekundi svaki ostaje kad se izmjenjuju oba.',
      noTotal: 'Garmin Connect dobiva i zajednički grafikon vremena i udaljenosti. Uključite ovo ako ga želite izostaviti.',
      nothing: 'U Garmin Connect ne odlazi ništa. Na satu sve radi jednako.',
      note: 'Neki satovi imaju manje postavki: najviše 3 cilja i bez upozorenja.'
    },
    'football-matches': {
      code: 'Kod koji je sat prikazao prvi put. S njim možete kad god želite promijeniti momčadi na {page}. Sam kod ne može se promijeniti.',
      competition: 'Liga ili kup, za sljedeću utakmicu i za onu koja se igra.',
      venue: 'Stadion sljedeće utakmice, ako je poznat.',
      kickoff: 'Kad počinje vaša sljedeća utakmica.',
      teams: 'Puna imena momčadi. Isključite ako želite vidjeti samo njihova tri slova.',
      seconds: 'Prikazuje sekunde uz vrijeme, dok god gledate u zaslon.',
      format: 'Kao što je postavljeno na satu, uvijek 24 sata ili uvijek AM i PM.',
      previous: 'Posljednji rezultat ostaje na zaslonu, iznad sljedeće utakmice.',
      sides: 'Dva broja ispod datuma. Odaberite korake, kalorije, vremensku prognozu, sljedeću plimu i drugo. Popis ovisi o tome što vaš sat mjeri.',
      note: 'Na manjim zaslonima ima manje mjesta, pa neki satovi nemaju puna imena ili prethodnu utakmicu.'
    },
    'route-silhouette': {
      title: 'Čemu služi svaka postavka besplatne verzije',
      premium: 'Ovdje nema ničega za postaviti. To je adresa verzije Premium u trgovini.',
      seconds: 'Prikazuje sekunde uz vrijeme, dok god gledate u zaslon.',
      background: 'Boja pozadine.',
      numbers: 'Boja vremena, datuma i brojeva.',
      route: 'Boja crteža.',
      units: 'Jesu li udaljenost, tempo i brzina u kilometrima ili miljama.',
      show: 'Što od toga vidite uz vrijeme aktivnosti.'
    },
    'premium-route-silhouette': {
      title: 'Čemu služi svaka postavka verzije Premium',
      layout: 'Kako je zaslon raspoređen.',
      activity: 'Koju aktivnost vidite. Uvijek najnoviju, onu koja je sada ondje ili onu koju odaberete poveznicom.',
      link: 'Adresa odabrane aktivnosti, za opciju iznad. Zalijepite poveznicu na jednu od svojih aktivnosti na Stravi. To možete samo na telefonu.',
      fields: 'Što prikazuje svaki broj uz rutu. Može se odnositi na aktivnost, na primjer udaljenost, tempo i vrijeme, ili na vaš dan, na primjer koraci, puls i sljedeća plima.',
      bottom: 'Tri broja na dnu, s istog popisa. Ako neki želite izostaviti, odaberite <b>{none}</b>.',
      separators: 'Tanke crte između dijelova zaslona.',
      show: 'Što od toga vidite ondje gdje piše <b>{paceSpeed}</b>.',
      seconds: 'Prikazuje sekunde uz vrijeme, dok god gledate u zaslon.',
      always: 'Što ostaje kad se zaslon zatamni, na satovima s uvijek uključenim zaslonom. Vrijeme je uvijek vidljivo.',
      route: 'Boja crteža.',
      numbers: 'Boja vremena i brojeva.',
      labels: 'Boja malih riječi, na primjer {body}, i mjernih jedinica.',
      accent: 'Boja detalja, na primjer datuma.',
      low: 'Za satove bez AMOLED zaslona. Kad ne gledate u sat, ostaje cijeli brojčanik ili samo ruta i vrijeme.',
      background: 'Slika u pozadini. One koje počinju s Auto mijenjaju se prema suncu između dnevne i noćne.',
      note: 'Neki satovi imaju manje postavki. Slike, na primjer, traže sat s više memorije.'
    },
    'live-pace-speed-calculator': {
      count: 'Koliko ciljeva vidite odjednom. Kad ih je manje, brojevi su veći. Početna vrijednost je 3 ili 5, ovisno o gumbu koji ste upotrijebili u trgovini.',
      goal: 'Cilj je udaljenost u metrima i vrijeme u kojem je želite prijeći.',
      rotate: 'Za slučaj da imate više ciljeva nego što ih stane na zaslon. Kad završe svi koje vidite, prvi ustupa mjesto sljedećem s popisa.',
      window: 'Trenutačni tempo prosjek je posljednjih sekundi, a ovdje određujete koliko njih. Upravo prema njemu cilj je bijel ili crven. S više sekundi je mirniji, a s manje brže reagira.',
      swap: 'Koliko sekundi ostaje svaka vrijednost kad se dvije izmjenjuju: prosječni i trenutačni tempo ili udaljenost i vrijeme cilja.'
    }
  }
};
