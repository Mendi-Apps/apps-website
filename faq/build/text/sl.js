/* The words of /faq/sl/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Pogosta vprašanja',
    description: 'Kako uporabljati Garminove aplikacije avtorja M. Mendelsona, korak za korakom in s slikami.'
  },
  top: { pick: 'Izberite vprašanje in odgovor se bo odprl tik pod njim.' },
  controls: { play: 'Predvajaj', pause: 'Začasno ustavi', again: 'Začni znova', distance: 'Opravljena razdalja' },
  groups: { apps: 'Vse aplikacije', 'watch-faces': 'Številčnice', 'data-fields': 'Podatkovna polja' },
  general: {
    'not-showing': {
      title: 'Aplikacijo imam nameščeno, a je na uri ne vidim. Kaj naj naredim?',
      has: 'Številčnice, podatkovna polja in napis »IQ!« na zaslonu',
      intro: 'Z namestitvijo se aplikacija še ne pojavi na zaslonu. Najprej mora priti na uro, nato pa izberete, kje jo boste uporabljali.',
      cards: {
        sync: {
          title: 'Je že na uri?',
          text: 'Aplikacija čaka na naslednjo sinhronizacijo. Imejte uro blizu telefona, odprite aplikacijo Connect IQ, tapnite svojo uro in nato seznam številčnic ali podatkovnih polj. Vaša aplikacija bi morala biti na tem seznamu.',
          note: 'Imate več ur? Preverite, ali je izbrana prava.',
          alt: 'Aplikacija se namesti v telefonu. Nato se ura sinhronizira in jo prejme.'
        },
        face: {
          title: 'Številčnica: izberite jo',
          text: 'Pokaže se šele, ko jo izberete za videz ure. Primer z Route Silhouette:',
          note: 'Na nekatere ure gre le nekaj številčnic, zato boste morda morali prej katero odstraniti.',
          alt: 'Na uri: pridržite MENU, odprite Videz ure, pojdite na Route Silhouette in izberite Uporabi.'
        },
        field: {
          title: 'Podatkovno polje: namenite mu zaslon',
          text: 'To ni aplikacija, ki bi jo odprli. Najdete ga znotraj dejavnosti, na zaslonu, ki ga dodate. Primer s Pacerjem:',
          note: 'Garmin dovoljuje največ 2 podatkovni polji Connect IQ hkrati.',
          alt: 'Na uri: pridržite MENU, odprite nastavitve dejavnosti, dodajte podatkovni zaslon z 1 poljem in izberite Pacer.'
        },
        iq: {
          title: 'Piše »IQ!«',
          text: 'Garmin to pokaže, kadar ura čaka na posodobitev ali kadar gre v aplikaciji kaj narobe. Posodobite uro. Če napis ne izgine, odstranite aplikacijo v Connect IQ, sinhronizirajte, jo znova namestite in še enkrat sinhronizirajte.',
          note: 'Se je napis vrnil? Sporočite mi: na strani aplikacije v trgovini Connect IQ izberite možnost za prijavo težave in napišite, katero uro imate.',
          alt: 'Na uri piše IQ!. Po posodobitvi se pokaže številčnica.'
        }
      },
      list: {
        empty: ['Je tam, a brez poti ali brez tekme', 'Uro je treba še povezati s Stravo ali z vašimi ekipami. Oglejte si, [kaj storiti pri Route Silhouette](#route-silhouette-trouble) in [pri Football Matches](#football-matches-code).'],
        asks: ['Je tam, a zahteva kodo s kzl.io', 'Brezplačni preizkus se je končal. Oglejte si, [kako rešiti težavo z nakupom ali brezplačnim preizkusom](#purchase-and-trial).']
      }
    },
    'look-and-options': {
      title: 'Kako spremenim videz in možnosti aplikacije?',
      has: 'V telefonu ali kar na uri',
      intro: 'V telefonu gre vedno. Pri številčnicah gre na večini ur tudi kar na uri.',
      start: 'START',
      customize: 'Prilagodi',
      cards: {
        phone: {
          title: 'V telefonu',
          text: 'V aplikaciji Connect IQ tapnite svojo uro in nato seznam številčnic ali podatkovnih polj. Izberite aplikacijo, tapnite <b>Nastavitve</b>, spremenite, kar želite, in shranite.',
          alt: 'V telefonu se barva poti spremeni iz rdeče v belo. Nato se spremeni še na uri.'
        },
        watch: {
          title: 'Kar na uri',
          text: 'To gre samo pri številčnicah, na večini ur:',
          note: 'Če možnosti Prilagodi tam ni, uporabite telefon.',
          alt: 'Na uri: pridržite MENU, odprite Videz ure, pritisnite START, izberite Prilagodi in spremenite barvo poti v belo.'
        }
      },
      list: {
        same: ['Možnost je spremenjena, a se ni nič zgodilo', 'Preden zapustite nastavitve, jih shranite in imejte telefon blizu ure. Podatkovno polje se spremeni, ko naslednjič odprete dejavnost.'],
        each: ['Čemu služi posamezna možnost?', 'To najdete na koncu odgovora o vsaki aplikaciji, po vrsti:']
      }
    },
    'trial-or-not': {
      title: 'Kateri gumb v trgovini naj izberem, »{try}« ali »{gpay}«?',
      has: 'Z brezplačnim preizkusom (Kiezel Pay) ali brez njega (Garmin Pay)',
      intro: 'V obeh primerih dobite isto aplikacijo in plačate samo enkrat, brez naročnine. Razlika je le v tem, kdo poskrbi za plačilo: Kiezel Pay ali Garmin.',
      list: {
        trial: ['Brezplačni preizkus', '{h} ur. Potem se odločite sami.', 'Ni ga. Plačate in aplikacija je vaša.'],
        where: ['Kje plačate', 'Na [kzl.io/code](https://kzl.io/code), v telefonu ali računalniku. Kodo, ki jo tam vnesete, vam pokaže ura.', 'Kar v trgovini Connect IQ, s svojim računom Garmin.'],
        ways: ['Načini plačila', 'Kartice in PayPal, poleg tega pa še druge možnosti, odvisno od države. Tu je izbira večja.', 'Visa, Mastercard, American Express in Discover, v državah, kjer Garmin prodaja aplikacije.'],
        memory: ['Ure z malo pomnilnika', 'V aplikaciji je tudi del, ki skrbi za licenco, in ta zaseda pomnilnik. Zato je na takih urah lahko nekoliko preprostejša ali pa na ta način ni na voljo.', 'Za licenco skrbi trgovina, zato ima aplikacija ves pomnilnik zase. Zaradi tega je na voljo za nekaj ur več.'],
        again: ['Ponovna namestitev', 'Ne plačate še enkrat. Odklenite jo na [kzl.io/unlock](https://kzl.io/unlock) z e-poštnim naslovom, ki ste ga uporabili pri plačilu.', 'Ne plačate še enkrat. Deluje na vseh združljivih urah v vašem računu Garmin.'],
        back: ['Vračilo denarja', 'V 30 dneh, prek [podpore Kiezel Pay](https://kiezelpay.com/contact).', 'V 48 urah, v aplikaciji Connect IQ.']
      },
      notes: [
        'Garmin Pay je tudi ime denarnice, s katero v trgovinah plačujete z uro. Za nakup aplikacije je na uri ne potrebujete.',
        'Še vedno oklevate? Izberite, kar vam bolj ustreza: aplikacija je ista. Če vaše ure na eni od strani ni, poskusite drugo. Če pa ste aplikacijo že kupili, si oglejte, [kako rešiti težavo z nakupom ali brezplačnim preizkusom](#purchase-and-trial).'
      ]
    },
    'purchase-and-trial': {
      title: 'Kako rešim težavo z nakupom ali brezplačnim preizkusom?',
      has: 'Kode, plačila, potrdila in vračila',
      intro: 'Poiščite, kaj se vam dogaja. Nekateri odgovori so odvisni od gumba, ki ste ga uporabili v trgovini: »{try}« pomeni Kiezel Pay, »{gpay}« pa Garmin.',
      list: {
        over: ['Ura kaže kodo s kzl.io', 'Vaših {h} brezplačnih ur se je izteklo. Če želite aplikacijo obdržati, odprite [kzl.io/code](https://kzl.io/code), vnesite kodo z ure in tam plačajte. Ura naj ostane povezana s telefonom in v 5 minutah se bo aplikacija odklenila sama. Je ne želite? Preprosto jo odstranite. Samodejno se vam nikoli nič ne zaračuna.'],
        expired: ['Koda ne deluje', 'Vsaka koda velja eno uro. Znova zaženite uro, da dobite novo, in preverite, ali ste vnesli tisto, ki je zdaj na zaslonu.'],
        other: ['Želim plačati na drugi način', 'Aplikacijo znova namestite z drugim gumbom v trgovini, prvo pa odstranite. Tukaj je [primerjava obeh načinov](#trial-or-not).'],
        paid: ['Plačilo je opravljeno, a še vedno zahteva kodo', 'Odprite [kzl.io/unlock](https://kzl.io/unlock) ter vnesite kodo z ure in e-poštni naslov, ki ste ga uporabili pri plačilu. Biti mora isti naslov. Je bil to paket aplikacij (bundle)? Poglejte, [kako odklenete aplikacije iz paketa](#bundle).'],
        none: ['Plačilo v trgovini je opravljeno, a kode ni', 'Ne potrebujete je. Z gumbom »{gpay}« je aplikacija že odklenjena. Če kodo kaže Route Silhouette ali Football Matches, to nima zveze s plačilom: namenjena je [povezavi s Stravo](#route-silhouette-strava) ali [izbiri ekip](#football-matches-teams).'],
        receipt: ['Iščem star nakup ali potrdilo zanj', 'Pri Kiezel Pay je na strani [kiezelpay.com/purchase-history](https://kiezelpay.com/purchase-history). Pri Garminu odprite aplikacijo Connect IQ, tapnite svojo profilno sliko in odprite zgodovino nakupov.'],
        back: ['Želim denar nazaj', 'Pri Kiezel Pay pišite [njihovi podpori](https://kiezelpay.com/contact) v 30 dneh. Pri Garminu imate 48 ur: v zgodovini nakupov v aplikaciji Connect IQ izberite aplikacijo, prijavite težavo in zahtevajte vračilo denarja.'],
        free: ['Katere aplikacije so brezplačne?', '{free}. Pri njih ni treba ničesar odkleniti.']
      }
    },
    bundle: {
      title: 'Paket aplikacij (bundle) je kupljen, ura pa še vedno zahteva nakup. Kaj naj storim?',
      has: 'Kako vsako aplikacijo odklenete z nakupom pri Kiezel Pay',
      intro: 'Plačati vam ni treba ničesar več. Vsaka aplikacija iz paketa ima svoj brezplačni preizkus, ki traja {h} ur, in ko se izteče, ura pokaže kodo. Takrat aplikacijo odklenete, samo enkrat, z nakupom, ki ste ga že opravili.',
      cards: {
        code: {
          title: 'Odprite naslov, ki ga kaže ura',
          text: 'To je [kzl.io/code](https://kzl.io/code). Odprite ga v telefonu ali računalniku.',
          alt: 'Brezplačni preizkus aplikacije se izteče in ura pokaže naslov kzl.io/code in kodo.'
        },
        choose: {
          title: 'Izberite »Already Purchased«',
          text: 'Kode ne vnesite na tej prvi strani, saj vodi do novega nakupa. Tapnite <b>Already Purchased</b> (že kupljeno).',
          alt: 'V telefonu stran zahteva kodo, prst pa tapne Already Purchased.'
        },
        unlock: {
          title: 'Vnesite svoj e-poštni naslov in kodo',
          text: 'Uporabite e-poštni naslov, s katerim ste kupili paket, in kodo, ki je zdaj na uri. Nato tapnite <b>Unlock</b> (odkleni).',
          alt: 'V telefonu sta vnesena e-poštni naslov in koda, prst pa tapne Unlock.'
        },
        open: {
          title: 'Počakajte, da se aplikacija odklene',
          text: 'To traja največ 5 minut. Ura naj bo povezana s telefonom, telefon pa z internetom.',
          note: 'Je koda še vedno tam? Če gre za podatkovno polje, zapustite dejavnost in jo znova odprite.',
          alt: 'Koda izgine z zaslona ure in aplikacija se vrne.'
        }
      },
      list: {
        each: ['Ali moram to narediti z vsako aplikacijo?', 'Da, z vsako enkrat, ko to zahteva. E-poštni naslov je vedno isti, koda pa je tista, ki jo kaže ta aplikacija. Če vaš paket vključuje tudi aplikacije, ki jih šele pripravljam, je z njimi enako.'],
        none: ['Ena od aplikacij ne pokaže kode', 'Potem ni treba storiti ničesar. Ali njen brezplačni preizkus še traja ali pa je že odklenjena.'],
        expired: ['Stran ne sprejme kode', 'Vsaka koda velja eno uro. Znova zaženite uro, da dobite novo.'],
        email: ['Stran pravi, da nakupa ni', 'Preverite, ali je to naslov, na katerega je prišlo potrdilo o nakupu paketa, in ali ta aplikacija sodi vanj. Če je vse v redu, pišite [podpori Kiezel Pay](https://kiezelpay.com/contact).'],
        store: ['Trgovina zahteva plačilo pred namestitvijo', 'To je različica »{gpay}«, ki se plača Garminu. Vaš paket je od Kiezel Pay: aplikacijo namestite z gumbom »{try}«.']
      }
    },
    internet: {
      title: 'Zakaj aplikacija prosi za dostop do interneta?',
      has: 'Čemu služi in katere ga ne potrebujejo',
      intro: 'Ker potrebuje nekaj, česar na uri ni. Povezava gre prek telefona, razlogi pa so samo trije.',
      list: {
        license: ['Da poskrbi za licenco', 'Potrebuje ga vsaka aplikacija, nameščena z gumbom »{try}«, da odšteva čas brezplačnega preizkusa in se po plačilu odklene.'],
        data: ['Da vam prinese nekaj od zunaj', 'Vašo pot iz Strave, rezultat tekme ali naslednjo plimo na številčnici. Tracker prek interneta pokaže vašo dejavnost ljudem, ki vas spremljajo.'],
        usage: ['Da pošlje kratek zapis o uporabi', 'Na primer, na kateri uri je aplikacija. Oglejte si, [kaj se zbira](#usage-data).'],
        offline: ['Nekatere zanj sploh ne prosijo', 'Z gumbom »{gpay}« so to {offline}.']
      }
    },
    'usage-data': {
      title: 'Ali aplikacije zbirajo podatke o tem, kako jih uporabljam?',
      has: 'Kaj se zbira in kaj nikoli',
      intro: 'Da, nekaj malega: na primer model ure, njen jezik ter leto rojstva in spol iz vašega profila Garmin. Nikoli vašega imena, e-poštnega naslova ali računa Garmin. Podatki se nikoli ne prodajajo in ne uporabljajo za oglase. V pravilniku o zasebnosti je vse razloženo, tudi to, kako zahtevate njihov izbris.',
      read: 'Preberi pravilnik o zasebnosti'
    }
  },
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
        text: 'Oba gumba odpreta trgovino Connect IQ in vam dasta isti Pacer. Brezplačna preizkusna različica je na voljo za manj ur, zato uporabite drugi gumb, če vaše ni med njimi. Nato počakajte, da se ura sinhronizira.',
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
      hr: ['Barvni lok', 'Vaš srčni utrip in njegovo območje, na večini okroglih ur z barvnim zaslonom. V nastavitvah ga lahko izklopite.']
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
  },
  'live-time-predictor': {
    title: 'Kako uporabljam Live Time Predictor?',
    intro: 'Pokaže vaš končni čas na največ 5 razdaljah hkrati, še med potjo. Bo danes padel rekord? Videli boste, kako se bliža.',
    sports: 'Ni samo za tek. Live Time Predictor deluje v vsaki dejavnosti, ki meri razdaljo, na primer pri kolesarjenju, hoji ali pohodništvu.',
    race: {
      label: 'Primer: tek na 10 km z osebnim rekordom 52:00',
      alt: 'Ura z Live Time Predictor na 6. km, v 31:30. 5 km je zelenih, v 26:30. Napoveduje 52:30 za 10 km, 1:18:45 za 15 km, 1:50:45 za 21,1 km in 3:41:31 za 42,2 km.',
      says: [
        'Začnete zmerno. Če bo šlo tako naprej, bo 10 km trajalo približno 55 minut.',
        'Pospešite na 5:00 na km in vse napovedi se začnejo spuščati.',
        '5 km v 26:30. Vrstica postane zelena in vaš čas ostane tam.',
        'Napoved za 10 km se še spušča. Zdaj je že pod 53 minutami.',
        '10 km v 52:00: natanko toliko kot vaš rekord.',
        'Le tako naprej in rekord bo vaš.',
        '10 km v 51:30, vaš najboljši čas doslej. Daljše razdalje kažejo, kaj bi vam ta tempo prinesel.'
      ]
    },
    steps: {
      title: 'Nastavite v 4 korakih',
      install: {
        title: 'Namestite',
        text: 'Gumb odpre trgovino Connect IQ. Live Time Predictor je brezplačen. Nato počakajte, da se ura sinhronizira.',
        alt: 'Aplikacija se prenese s telefona na uro.'
      },
      distances: {
        title: 'Izberite razdalje',
        text: 'Že nastavljene so 5, 10, 15, 21,1 in 42,2 km. Če vam ustrezajo, ta korak preskočite. Če jih želite spremeniti, v telefonu odprite Live Time Predictor v aplikaciji Connect IQ in tapnite <b>Nastavitve</b>. Izberite, koliko jih želite na zaslonu, največ 5, in vsako vnesite v metrih.',
        note: 'Nastavite lahko tudi do 3 opozorila: vsakih nekaj minut ali metrov ura zavibrira in pokaže vaše sporočilo, na primer opomnik, da je čas za pijačo.',
        alt: 'Nastavitve v telefonu: 5 razdalj na zaslonu, in sicer 5000, 10000, 15000, 21097 in 42195 metrov.'
      },
      add: {
        title: 'Namenite mu lasten zaslon',
        text: 'Na uri izberite želeno dejavnost, na primer Tek, in dodajte podatkovni zaslon samo za Live Time Predictor, z enim samim poljem:',
        note: 'Enako naredite pri vsaki dejavnosti, v kateri ga želite uporabljati. Imena se od ure do ure nekoliko razlikujejo. Na uri Instinct 2 izberite postavitev z dvema poljema.',
        alt: 'Meniji ure drug za drugim, vse do Live Time Predictor.'
      },
      go: {
        title: 'Na pot',
        text: 'Začnite dejavnost in se pomaknite do zaslona z Live Time Predictor. Napovedi vas spremljajo vse do konca.',
        alt: 'Ura se z drugega podatkovnega zaslona pomakne na zaslon s poljem Live Time Predictor.'
      }
    },
    parts: {
      title: 'Kaj pove vsaka številka',
      alt: 'Zaslon Live Time Predictor na 6. km iz primera.',
      dist: ['Razdalja', 'Koliko ste že opravili.'],
      own: ['Vaš povprečni tempo', 'Zelen, ko ste trenutno hitrejši od povprečja, rdeč, ko ste počasnejši.'],
      reached: ['Razdalja, ki je že za vami', 'Postane zelena in vaš čas na tem mestu ostane na zaslonu.'],
      next: ['Razdalje, ki še pridejo', 'Vaš čas na vsaki od njih, če ohranite povprečni tempo.'],
      time: ['Čas', 'Vaš dosedanji čas.']
    }
  },
  tracker: {
    title: 'Kako uporabljam Tracker Data Field?',
    intro: 'Družina in prijatelji spremljajo vašo dejavnost od koder koli, na katerem koli telefonu ali računalniku. Ne potrebujejo ne aplikacije ne računa, le stran in vaš Track ID.',
    sports: 'Ni samo za tek. Tracker deluje v vsaki dejavnosti, ki meri razdaljo, na primer pri kolesarjenju, hoji ali pohodništvu.',
    race: {
      label: 'Primer: kaj vidijo vaši navijači, medtem ko tečete 10 km',
      alt: 'Telefon s stranjo, ki jo odprejo vaši navijači, pri 4,81 km iz primera: 25:00, povprečni tempo 5:11 na km, stanje »Snemanje poteka« in naslednja posodobitev čez 5:00.',
      says: [
        'Začnete. Ura vsakih 5 minut pošlje vaše podatke.',
        'Prva posodobitev: 0,95 km v 5:00.',
        'Tečete naprej, stran pa odšteva čas do naslednje.',
        'Po 25 minutah navijači vidijo 4,81 km s tempom 5:11 na km.',
        'Ničesar jim ni treba storiti. Številke se spreminjajo same.',
        'Končano: 10 km v 50:30. Tudi navijači to že vedo.'
      ]
    },
    steps: {
      title: 'Nastavite v 5 korakih',
      install: {
        title: 'Namestite',
        text: 'Oba gumba odpreta trgovino Connect IQ in vam dasta isti Tracker. Nekaj ur je na voljo samo pri enem od njiju, zato uporabite drugi gumb, če vaše tam ni. Nato počakajte, da se ura sinhronizira.',
        alt: 'Aplikacija se prenese s telefona na uro.'
      },
      add: {
        title: 'Namenite mu lasten zaslon',
        text: 'Na uri izberite želeno dejavnost, na primer Tek, in dodajte podatkovni zaslon samo za Tracker, z enim samim poljem:',
        note: 'Enako naredite pri vsaki dejavnosti, v kateri ga želite uporabljati. Imena se od ure do ure nekoliko razlikujejo. Na uri Instinct 2 izberite postavitev z dvema poljema.',
        alt: 'Meniji ure drug za drugim, vse do Tracker Data Field.'
      },
      share: {
        title: 'Delite svoj Track ID',
        text: 'Odprite dejavnost in se pomaknite do zaslona s poljem Tracker. Koda na njem je vaš Track ID. Pošljite jo navijačem skupaj z naslovom <b>apps.mmendelson.com/tracker</b>. V vseh dejavnostih ostane ista, zato to naredite samo enkrat.',
        note: 'Želite novega? V telefonu odprite Tracker v aplikaciji Connect IQ, tapnite Nastavitve in vklopite možnost za ustvarjanje novega Track ID. Dobi ga vaša naslednja dejavnost, možnost pa se izklopi sama, da vam novi ostane.',
        alt: 'Na uri piše Track Id: 7K2QX. Koda gre prijatelju v sporočilu, skupaj z naslovom strani.'
      },
      follow: {
        title: 'Navijači ga vnesejo na strani',
        text: 'Odprejo stran, vnesejo vaš Track ID in tapnejo <b>{track}</b>. To je vse. Odtlej se stran vsakih 5 minut posodobi sama.',
        note: 'Ko začnete dejavnost, lahko traja do 10 minut, da se prikažejo prve številke.',
        alt: 'Na strani nekdo vnese 7K2QX in tapne »Sledi«. Prikažejo se številke iz dejavnosti in se spreminjajo vsakih 5 minut.'
      },
      go: {
        title: 'Na pot',
        text: 'Začnite dejavnost in vzemite s seboj telefon, povezan z uro in internetom. Vaše podatke pošilja prav telefon.',
        note: 'Na koncu med ustavitvijo in shranjevanjem počakajte približno 5 minut, da navijači dobijo končne številke. Vidijo jih lahko do 24 ur.',
        alt: 'Ura preide z drugega podatkovnega zaslona na zaslon s Track ID.'
      }
    },
    parts: {
      title: 'Kaj vidijo vaši navijači',
      alt: 'Številke na strani pri 4,81 km iz primera.',
      next: ['Naslednja posodobitev', 'Čez koliko časa bo stran sama prikazala nove številke.'],
      clock: ['Čas na uri', 'Kdaj je ura poslala te številke. Če ste v drugem časovnem pasu, je to vaš čas, ne njihov.'],
      elapsed: ['Pretečeni čas', 'Kako dolgo že traja dejavnost, brez premorov.'],
      pace: ['Tempo in hitrost', 'Vaše povprečje od starta.'],
      dist: ['Razdalja', 'Koliko ste že opravili.'],
      heart: ['Srčni utrip', 'Vaše povprečje od starta.'],
      laps: ['Krogi', 'Krog, v katerem ste. Če jih ura označuje na vsak km, je to tudi kilometer, na katerem ste.'],
      status: ['Stanje', 'Ali dejavnost teče, je začasno ustavljena ali končana.'],
      note: 'Pod tem stran pokaže tudi, katero uro imate in s katerim športom se ukvarjate.'
    }
  },
  'live-predictor-premium': {
    title: 'Kako uporabljam Live Predictor Premium?',
    intro: 'Izberite do 5 ciljev, vsak je razdalja ali čas. Zaslon pokaže vaš čas na vsaki razdalji in kako daleč boste prišli v vsakem času, glede na to, kako vam gre doslej.',
    sports: 'Ni samo za tek. Live Predictor Premium deluje v vsaki dejavnosti, ki meri razdaljo, na primer pri kolesarjenju, hoji ali pohodništvu, na zaslonu pa je lahko tempo ali hitrost.',
    race: {
      label: 'Primer: 5 km, 30 minut in 10 km v istem teku',
      alt: 'Ura z Live Predictor Premium pri 5,4 km, v 28:06. 5 km je zelenih, v 26:10. Napoveduje 5,77 km v 30 minutah in 52:02 za 10 km.',
      says: [
        'Začnete zmerno. Če bo šlo tako naprej, bo 10 km trajalo približno 53 minut.',
        'Pospešite na 4:50 na km in vse tri napovedi se izboljšajo.',
        'Prvi cilj: 5 km v 26:10. Postane zelen in ostane tam.',
        'Naslednji cilj je čas. Kako daleč boste prišli v 30 minutah?',
        '5,79 km. Tudi ta je opravljen.',
        'Ostaja le še 10 km in čas se še spušča.',
        '10 km v 50:20. Vsi trije rezultati ostanejo na zaslonu.'
      ]
    },
    steps: {
      title: 'Nastavite v 4 korakih',
      install: {
        title: 'Namestite',
        text: 'Oba gumba odpreta trgovino Connect IQ in vam dasta isti Live Predictor Premium. Nekaj ur je na voljo samo pri enem od njiju, zato uporabite drugi gumb, če vaše tam ni. Nato počakajte, da se ura sinhronizira.',
        alt: 'Aplikacija se prenese s telefona na uro.'
      },
      targets: {
        title: 'Izberite cilje',
        text: 'V telefonu odprite Live Predictor Premium v aplikaciji Connect IQ in tapnite <b>Nastavitve</b>. Izberite, koliko ciljev želite, nato vsako razdaljo vnesite v metrih. Bi raje čas? Vklopite stikalo nad to razdaljo ter vnesite ure, minute in sekunde.',
        note: 'Nekatere ure sprejmejo največ 3 cilje. Večina ima tudi do 3 opozorila: vsakih nekaj minut ali metrov ura zavibrira in pokaže vaše sporočilo, na primer opomnik, da je čas za pijačo. Tam lahko tudi preklopite s tempa na hitrost.',
        alt: 'Nastavitve v telefonu: 3 cilji, in sicer 5000 metrov, 30 minut in 10000 metrov.'
      },
      add: {
        title: 'Namenite mu lasten zaslon',
        text: 'Na uri izberite želeno dejavnost, na primer Tek, in dodajte podatkovni zaslon samo za Live Predictor Premium, z enim samim poljem:',
        note: 'Enako naredite pri vsaki dejavnosti, v kateri ga želite uporabljati. Imena se od ure do ure nekoliko razlikujejo. Na uri Instinct 2 izberite postavitev z dvema poljema.',
        alt: 'Meniji ure drug za drugim, vse do Live Predictor Premium.'
      },
      go: {
        title: 'Na pot',
        text: 'Začnite dejavnost in se pomaknite do zaslona z Live Predictor Premium. Napovedi vas spremljajo vse do konca.',
        alt: 'Ura se z drugega podatkovnega zaslona pomakne na zaslon s poljem Live Predictor Premium.'
      }
    },
    parts: {
      title: 'Kaj pove vsaka številka',
      alt: 'Zaslon Live Predictor Premium pri 5,4 km iz primera.',
      dist: ['Razdalja', 'Koliko ste že opravili.'],
      own: ['Vaš tempo', 'Vaše povprečje ({avg}). Zeleno, ko ste trenutno hitrejši, rdeče, ko ste počasnejši. V nastavitvah lahko namesto njega izberete trenutni tempo ({now}) ali izmenjevanje obeh.'],
      reached: ['Dosežen cilj', 'Postane zelen in vaš rezultat ostane na zaslonu.'],
      byTime: ['Čas, ki je še pred vami', 'Kako daleč boste prišli v tem času, če ohranite povprečni tempo.'],
      byDistance: ['Razdalja, ki je še pred vami', 'Vaš čas na tej razdalji, če ohranite povprečni tempo.'],
      time: ['Čas', 'Vaš dosedanji čas.']
    }
  },
  'live-pace-speed-calculator': {
    title: 'Kako uporabljam Live Pace Speed Calculator?',
    intro: 'Določite do 5 ciljev, vsakega z razdaljo in časom. Zaslon pokaže tempo, ki ga vsak od njih zahteva od tu naprej, barva pa pove, ali ste dovolj hitri.',
    sports: 'Ni samo za tek. Live Pace Speed Calculator deluje v vsaki dejavnosti, ki meri razdaljo, na primer pri kolesarjenju, hoji ali pohodništvu, na zaslonu pa je lahko tempo ali hitrost.',
    race: {
      label: 'Primer: 5 km v 26:00 ter 10 km v 52:00 ali celo v 50:00',
      alt: 'Ura z Live Pace Speed Calculator na 7. km, v 35:52. 5 km je zelenih, v 25:40. Za 10 km v 52:00 zahteva 5:22 na km, v beli barvi. Za 10 km v 50:00 zahteva 4:42 na km, v rdeči barvi.',
      says: [
        'Začnete s tempom 5:20 na km. Vsi trije cilji zahtevajo več, zato so rdeči.',
        'Pospešite na 4:50. Zdaj je dovolj za vse in postanejo beli.',
        '5 km v 25:40. Prvi cilj postane zelen in pokaže vaš čas.',
        'S tempom 5:06 na km vam bo uspelo v 52:00. Za 50:00 to ni dovolj.',
        '50 minut se izteče pri 9,77 km. Ta cilj se konča v rdeči barvi.',
        'Drugi je še vedno dosegljiv.',
        '10 km v 51:10. Dva cilja od treh.'
      ]
    },
    steps: {
      title: 'Nastavite v 4 korakih',
      install: {
        title: 'Namestite',
        text: 'Oba gumba odpreta trgovino Connect IQ in vam dasta isti Live Pace Speed Calculator. Nekaj ur je na voljo samo pri enem od njiju, zato uporabite drugi gumb, če vaše tam ni. Nato počakajte, da se ura sinhronizira.',
        alt: 'Aplikacija se prenese s telefona na uro.'
      },
      goals: {
        title: 'Določite svoje cilje',
        text: 'V telefonu odprite Live Pace Speed Calculator v aplikaciji Connect IQ in tapnite <b>Nastavitve</b>. Izberite, koliko ciljev želite, največ 5, in za vsakega vnesite razdaljo v metrih ter čas v urah, minutah in sekundah.',
        note: 'Dva cilja imata lahko isto razdaljo: zanesljiv čas in sanjski čas. Tam lahko tudi preklopite s tempa na hitrost.',
        alt: 'Nastavitve v telefonu: 3 cilji, in sicer 5000 metrov v 26 minutah, 10000 metrov v 52 minutah in 10000 metrov v 50 minutah.'
      },
      add: {
        title: 'Namenite mu lasten zaslon',
        text: 'Na uri izberite želeno dejavnost, na primer Tek, in dodajte podatkovni zaslon samo za Live Pace Speed Calculator, z enim samim poljem:',
        note: 'Enako naredite pri vsaki dejavnosti, v kateri ga želite uporabljati. Imena se od ure do ure nekoliko razlikujejo. Na uri Instinct 2 izberite postavitev z dvema poljema.',
        alt: 'Meniji ure drug za drugim, vse do Live Pace Speed Calculator.'
      },
      go: {
        title: 'Na pot',
        text: 'Začnite dejavnost, se pomaknite do zaslona z Live Pace Speed Calculator in držite tempo cilja, za katerega se borite.',
        alt: 'Ura se z drugega podatkovnega zaslona pomakne na zaslon s poljem Live Pace Speed Calculator.'
      }
    },
    parts: {
      title: 'Kaj pove vsaka številka',
      alt: 'Zaslon Live Pace Speed Calculator na 7. km iz primera.',
      dist: ['Razdalja', 'Koliko ste že opravili.'],
      own: ['Vaš tempo', 'Izmenjujeta se povprečni tempo ({avg}) in trenutni tempo ({now}). Rdeče, ko ste počasnejši od svojega povprečja.'],
      reached: ['Dosežen cilj', 'Postane zelen in pokaže vaš čas.'],
      enough: ['Bel cilj', 'Tempo, ki ga zahteva od tu naprej. Bela pomeni, da ste trenutno dovolj hitri. V vrstici nad njim se izmenjujeta razdalja in čas cilja.'],
      faster: ['Rdeč cilj', 'Biti morate hitrejši kot zdaj. Če se čas izteče, preden pridete tja, cilj ostane rdeč in pokaže, kako daleč ste prišli.'],
      time: ['Čas', 'Vaš dosedanji čas.']
    }
  },
  'football-matches': {
    title: 'Kako uporabljam številčnico Football Matches?',
    intro: 'Enkrat izberete ekipe, ura pa vam nato kaže njihovo naslednjo tekmo, rezultat v živo in strelce.',
    also: 'Spremljajte klube in reprezentance, skupaj do 200.',
    race: {
      label: 'Primer: dan tekme',
      alt: 'Ura s številčnico Football Matches ob 17:40: Harbor 2–1 Oakvale, v živo, 86. minuta, zadnji gol: Costa.',
      slider: 'Čas',
      says: [
        'Pred tekmo vidite, kdo igra naslednji in kdaj.',
        'Pol ure prej se začne odštevanje.',
        'Začetek tekme. Vidite minuto, rezultat in strelca.',
        'Odmor med polčasoma.',
        'Drugi polčas. Rezultat se posodobi približno vsakih 5 minut.',
        'Konec tekme. Končni rezultat ostane še približno pol ure.',
        'Nato pride vaša naslednja tekma, nad njo pa zadnji rezultat.'
      ]
    },
    steps: {
      title: 'Nastavite v 4 korakih',
      install: {
        title: 'Namestite',
        text: 'Oba gumba odpreta trgovino Connect IQ in vam dasta isto številčnico. Brezplačna preizkusna različica je na voljo za manj ur, zato uporabite drugi gumb, če vaše tam ni. Nato počakajte, da se ura sinhronizira.',
        then: 'Če je še ni na zaslonu ure, jo izberite tam:',
        alt: 'V telefonu se številčnica namesti. Nato se ura sinhronizira in jo prejme.'
      },
      code: {
        title: 'Pridobite kodo',
        text: 'Prvič ura pokaže kodo s 5 znaki. Telefon imejte v bližini, povezan z uro in internetom. Traja lahko nekaj minut.',
        alt: 'Ura čaka na kodo in jo nato pokaže: ZA8MG.'
      },
      teams: {
        title: 'Izberite ekipe',
        text: 'V telefonu ali računalniku odprite {page}, vnesite kodo in označite ekipe, ki jih spremljate. Če dve igrata hkrati, ura pokaže tisto, ki je na vašem seznamu višje, zato jih razvrstite po svoji želji.',
        note: 'Želite ekipe pozneje spremeniti? Odprite isto stran in vnesite isto kodo. Če je nimate več, jo najdete v nastavitvah aplikacije.',
        alt: 'Na strani se vnese koda, označita in razvrstita se dve ekipi in že je končano.'
      },
      go: {
        title: 'To je vse',
        text: 'V nekaj minutah ura pokaže naslednjo tekmo. Na dan tekme se vse spreminja samo, zato ni treba ničesar odpirati ali zaganjati.',
        note: 'Novice prihajajo prek telefona, zato naj bo v bližini in povezan z internetom.',
        alt: 'Kodo na uri zamenja naslednja tekma: Harbor proti Oakvale, danes ob 16:00.'
      }
    },
    parts: {
      title: 'Kaj je na zaslonu',
      alt: 'Ura s številčnico Football Matches med tekmo, z vsem, kar prikazuje.',
      date: ['Datum in ura', 'V nastavitvah lahko dodate sekunde.'],
      data: ['Vaši dve številki', 'Srčni utrip in baterija, dokler v nastavitvah ne izberete drugih.'],
      tag: ['Kaj se dogaja', '{live}, medtem ko igrajo. Pol ure prej piše {soon}.'],
      minute: ['Minuta', 'Koliko časa se že igra ali koliko je še do začetka. Prazno je, kadar ni uradne minute, na primer med odmorom.'],
      state: ['Tekmovanje', 'In del tekme. Pred njo je tam čas začetka, po njej pa {end}.'],
      score: ['Rezultat', 'Domača ekipa je levo.'],
      goal: ['Zadnji gol', 'Kdo ga je dosegel in kdaj, če je podatek znan.']
    }
  },
  'route-silhouette': {
    title: 'Kako uporabljam Route Silhouette?',
    intro: 'Pojdite teč, kolesarit ali na pohod in obris vaše poti se prikaže na številčnici, skupaj z razdaljo, tempom in časom. Iz Strave pride kar sam.',
    also: 'Na voljo sta dve različici, brezplačna in Premium. Nastavita se enako, zato ta odgovor velja za obe.',
    race: {
      label: 'Primer: od dejavnosti do številčnice',
      alt: 'Ura z Route Silhouette: obris poti v rdeči barvi, 8.20 km, tempo 5:30 in čas 45.06.',
      slider: 'Primer',
      says: [
        'Odpravite se kot običajno in posnemite dejavnost.',
        'Shranite jo in prenese se v Stravo.',
        'Ura jo poišče sama. Običajno traja nekaj minut, največ pa eno uro.',
        'In že je tu: vaša pot z razdaljo, tempom in časom.'
      ]
    },
    versions: {
      title: 'Brezplačna ali Premium?',
      free: ['Brezplačna različica', [
        'Vaša pot, razdalja, tempo ali hitrost in čas.',
        'Ena postavitev, barve pa izberete sami.'
      ]],
      premium: ['Premium', [
        'Tri postavitve, s sliko v ozadju ali brez nje.',
        'Več podatkov: srčni utrip, baterija, koraki, naslednja plima in druge številke vašega dne.',
        'Izberete, katera dejavnost ostane na zaslonu in kaj o njej vidite.'
      ]],
      note: 'To sta dve ločeni aplikaciji. Če preidete z ene na drugo, v novi pridobite kodo in znova povežite Stravo.'
    },
    steps: {
      title: 'Nastavite v 4 korakih',
      install: {
        title: 'Namestite',
        text: 'Prvi gumb je brezplačna različica. Druga dva vam dasta isto različico Premium. Če vaše ure ni pri tisti z brezplačnim preizkusom, uporabite zadnjega. Nato počakajte, da se ura sinhronizira.',
        then: 'Če je še ni na zaslonu ure, jo izberite tam:',
        free: 'Brezplačna različica.',
        trial: 'Premium. {h} ur brezplačno. Potem se odločite sami.',
        buy: 'Premium. Uradno plačilo prek Garmina.',
        alt: 'V telefonu se številčnica namesti. Nato se ura sinhronizira in jo prejme.'
      },
      code: {
        title: 'Pridobite kodo',
        text: 'Prvič ura zaprosi za kodo in jo pokaže v 5 minutah. Ima 4 znake. Telefon imejte v bližini in povezan z internetom.',
        note: 'Koda velja eno uro. Nato ura pokaže novo, zato vedno uporabite tisto, ki je na zaslonu.',
        alt: 'Ura čaka na kodo in jo nato pokaže: K7P2.'
      },
      strava: {
        title: 'Povežite Stravo',
        text: 'V telefonu ali računalniku odprite {page}, vnesite kodo in tapnite <b>Next</b>. Prijavite se v Stravo, polja pustite označena in dovolite dostop. Končano je, ko se prikaže <b>Paired Successfully</b>.',
        note: 'Vaše dejavnosti morajo v Stravo prihajati same. Če še ne, najprej povežite Stravo v aplikaciji Garmin Connect.',
        alt: 'Na strani se vnese koda. Nato Strava zaprosi za dovoljenje in ura je povezana.'
      },
      go: {
        title: 'Počakajte na svojo pot',
        text: 'Vaša zadnja dejavnost z GPS se prikaže v približno 10 minutah. Odtlej vsaka nova pride sama, običajno v nekaj minutah, vedno pa najpozneje v približno eni uri.',
        alt: 'Številčnica najprej brez podatkov, nato s potjo, 8.20 km, tempo 5:30 in čas 45.06.'
      }
    },
    parts: {
      title: 'Kaj je na zaslonu',
      alt: 'Ura z brezplačno različico Route Silhouette, z vsem, kar prikazuje.',
      route: ['Vaša pot', 'Obris vaše zadnje dejavnosti, ki ima zemljevid.'],
      dist: ['Razdalja', 'V kilometrih ali miljah.'],
      pace: ['Tempo', 'Vaše povprečje. Namesto tempa lahko prikaže hitrost.'],
      time: ['Čas', 'Čas gibanja v minutah in sekundah. Z urami je videti tako: 1:00.40.'],
      clock: ['Ura in datum', 'Sekunde se prikažejo, ko dvignete zapestje.'],
      note: 'To je brezplačna različica. Premium prikaže isto in še več, v postavitvi, ki jo izberete.'
    },
    trouble: {
      title: 'Če se pot ne prikaže ali traja predolgo',
      intro: 'Preverite po vrsti, od najpreprostejšega.',
      list: {
        map: ['Je dejavnost v Stravi, skupaj z zemljevidom?', 'Ura jo dobi od tam. Dejavnost brez zemljevida, na primer na tekalni stezi, nima poti, zato na uri ostane zadnja, ki jo je imela.'],
        phone: ['Je telefon v bližini?', 'Ura išče pot prek telefona, in to samo, ko je Route Silhouette izbran kot videz ure. Preverite, ali je ura povezana in ali ima telefon internet.'],
        hour: ['Je minila že ena ura?', 'Običajno traja nekaj minut, lahko pa tudi toliko.'],
        activity: ['Ali Premium sledi vašim dejavnostim?', 'V nastavitvah mora biti pri <b>{activity}</b> izbrano <b>{latest}</b>. Sicer na zaslonu ostane tista, ki ste jo izbrali.'],
        code: ['Je na uri koda s 4 znaki?', 'Potem Strava ni povezana. Odprite {page}, vnesite kodo, ki je zdaj na zaslonu, v Stravi pa polja pustite označena.'],
        stopped: ['Je delovalo in nato prenehalo?', 'Odprite {page} in tapnite <b>Reconnect with Strava</b>. Kode za to ne potrebujete. Če ura pokaže novo, jo vnesite tam.'],
        kzl: ['Zahteva kodo s kzl.io?', 'To je druga koda: brezplačni preizkus različice Premium se je končal. Oglejte si, [kako rešiti težavo z nakupom ali brezplačnim preizkusom](#purchase-and-trial).'],
        help: ['Še vedno nič?', 'Pišite mi. Na strani aplikacije v trgovini Connect IQ izberite možnost za prijavo težave in napišite, katero uro imate.']
      }
    }
  },
  'which-data-field': {
    title: 'Katero podatkovno polje naj uporabim?',
    has: 'Čemu je namenjeno posamezno polje, eno ob drugem',
    intro: 'Začnite s tem, kar želite vedeti med dejavnostjo. Vsa delujejo povsod, kjer se meri razdalja, ne samo pri teku.',
    free: 'Brezplačno',
    when: 'Uporabite ga, ko',
    how: 'Navodila za uporabo',
    groups: {
      finish: 'Kdaj bom v cilju?',
      pace: 'Kako hitro moram iti?',
      fans: 'Me lahko drugi spremljajo?'
    },
    apps: {
      'live-time-predictor': ['Vaš končni čas za največ 5 razdalj hkrati, če ohranite povprečni tempo.', 'nimate v mislih določenega časa in želite le videti, kam vas pripelje današnji tempo.'],
      'live-predictor-premium': ['Isto, poleg tega pa še, kako daleč boste prišli v določenem času. Prikaže lahko tudi hitrost in trenutni tempo.', 'je vaš cilj čas, na primer 12-minutni test ali ura kolesarjenja, ali pa želite te dodatke.'],
      pacer: ['Ena razdalja in en ciljni čas. Prikaže tempo, ki ga potrebujete od tu naprej, ter vašo prednost ali zaostanek.', 'imate en sam cilj: priti v cilj v določenem času.'],
      'split-pacer-pro': ['Končni cilj in do 4 vmesni časi na poti, vsak s svojim časom ali tempom.', 'se vaš tempo med potjo spreminja, na primer na razgibani progi, ali imate načrt za vsak odsek.'],
      'live-pace-speed-calculator': ['Do 5 ciljev drug ob drugem, vsak s tempom, ki ga zahteva. Na prvi pogled vidite, za katere ste dovolj hitri.', 'imate v mislih več kot en cilj, na primer zanesljiv čas in sanjski čas.'],
      tracker: ['Stran, na kateri vsakdo z vašo kodo vsakih 5 minut vidi vašo razdaljo, čas in tempo.', 'družina in prijatelji želijo vašo dejavnost spremljati od daleč.']
    },
    notes: { finish: 'Live Predictor Premium zna vse, kar zna Live Time Predictor, zato potrebujete samo enega od njiju.' }
  },
  settings: {
    title: 'Čemu služi posamezna nastavitev',
    intro: 'V telefonu odprite {name} v aplikaciji Connect IQ in tapnite <b>Nastavitve</b>. Tu so v enakem vrstnem redu, skupaj z začetnimi vrednostmi. Sprememba začne veljati, ko naslednjič odprete dejavnost na uri.',
    faceIntro: 'V telefonu odprite {name} v aplikaciji Connect IQ in tapnite <b>Nastavitve</b>. Na večini ur jih lahko spremenite tudi kar tam: pridržite MENU, izberite <b>{face}</b>, pritisnite START in nato <b>{customize}</b>. Tu so v enakem vrstnem redu, skupaj z začetnimi vrednostmi.',
    on: 'Vklopljeno',
    off: 'Izklopljeno',
    upTo: { 3: 'Enako za 2 in 3.', 4: 'Enako za 2, 3 in 4.', 5: 'Enako za 2, 3, 4 in 5.' },
    drink: 'Pijača',
    same: {
      unit: 'Kako ura prikazuje vašo hitrost.',
      invert: 'Črno na belem namesto belo na črnem.',
      heart: 'Barvni lok okoli zaslona z vašim srčnim utripom in njegovim območjem. Imajo ga samo okrogli barvni zasloni.',
      window: 'Trenutni tempo je povprečje zadnjih sekund, tu pa določite, koliko naj jih šteje. Z več sekundami je mirnejši, z manj se odziva hitreje.',
      rotate: 'Za primer, ko imate več ciljev, kot jih gre na zaslon. Ko dosežete vse, ki jih vidite, prvi naredi prostor naslednjemu s seznama.',
      count: 'Koliko jih vidite hkrati. Če jih je manj, so številke večje.',
      alert: 'Ura občasno zavibrira in pokaže sporočilo, na primer opomnik, da je čas za pijačo. Imate lahko do 3.',
      message: 'Besedilo opozorila. Prikaže se ob besedi {time}, zato naj bo kratko.',
      each: 'Ali naslednja številka pomeni minute ali metre.',
      every: 'Kako pogosto se opozorilo ponovi. V minutah 15 pomeni vsakih 15 minut. V metrih 5000 pomeni vsakih 5 km.',
      lasts: 'Koliko sekund sporočilo ostane na zaslonu.'
    },
    pacer: {
      distance: 'Kako dolga je vaša razdalja, v metrih. 10 km je 10000.',
      time: 'Vaš ciljni čas. Za 50 minut je to 0, 50 in 0.',
      swap: 'Povprečni in trenutni tempo se na zaslonu izmenjujeta. Tu določite, koliko sekund ostane vsak.',
      summary: 'Ko dejavnost shranite, Garmin Connect poleg nje ohrani vaš cilj, končni čas in povprečni tempo.',
      laps: 'Za primer, ko se ura in oznake na progi ne ujemajo. Ko greste mimo oznake, pritisnite gumb Lap in razdalja se poveča do naslednjega polnega kroga. V dejavnosti izklopite samodejne kroge, ker naredijo isto.',
      near: 'Če vklopite še to, gumb Lap skoči na najbližji polni krog, navzgor ali navzdol. Pomaga, kadar je ura tam prej kot oznaka.',
      lap: 'Razdalja med oznakami. 1000 pomeni eno na vsak kilometer.',
      countdown: 'Namesto preostale razdalje prikaže čas, ki ostaja do vašega ciljnega časa.',
      note: 'Nekatere ure imajo manj nastavitev. Najstarejše imajo samo razdaljo in čas.'
    },
    'split-pacer-pro': {
      distance: 'Kako dolga je vaša razdalja, v metrih. 10 km je 10000.',
      usePace: 'Kako določite končni cilj. Izklopljeno pomeni čas spodaj. Vklopljeno pomeni tempo.',
      time: 'Vaš ciljni čas, če izberete čas. Za 50 minut je to 0, 50 in 0.',
      pace: 'Vaš povprečni tempo na kilometer od starta do cilja, če izberete tempo.',
      count: 'Koliko vmesnih časov želite pred ciljem. Z 0 je tam samo cilj. Na nekaterih urah največ 2.',
      split: 'Kako daleč od starta je vmesni čas, v metrih. Začnite z najbližjim.',
      splitUsePace: 'Kako določite cilj tega vmesnega časa. Izklopljeno pomeni čas. Vklopljeno pomeni tempo.',
      splitGoal: 'Kdaj želite biti tam, vedno šteto od starta: čas ali povprečni tempo. Velja samo tisto, kar ste izbrali zgoraj.'
    },
    'live-time-predictor': {
      record: 'Garmin Connect prejme graf vsake napovedi od starta do cilja. To vklopite, če želite ohraniti samo končne čase.',
      distance: 'Razdalja, za katero želite vedeti končni čas, v metrih. 10 km je 10000. Ne potrebujete vseh 5? Druge pustite, kot so.',
      rotate: 'Za primer, ko imate več razdalj, kot jih gre na zaslon. Ko so vse, ki jih vidite, za vami, prva naredi prostor naslednji s seznama.'
    },
    tracker: {
      id: 'Koda, ki jo delite, ista kot na uri. Če piše <b>undefined</b>, enkrat odprite dejavnost s poljem Tracker in se vrnite sem.',
      newId: 'Vaša naslednja dejavnost dobi nov Track ID. Nato se ta možnost izklopi sama, da vam novi ostane.'
    },
    'live-predictor-premium': {
      record: 'Garmin Connect prejme graf vsake napovedi od starta do cilja. To vklopite, če želite ohraniti samo končne rezultate.',
      useTime: 'Kaj je ta cilj. Izklopljeno pomeni razdaljo in vidite, kdaj boste tam. Vklopljeno pomeni čas in vidite, kako daleč boste prišli.',
      distance: 'Cilj, kadar je to razdalja. Vnese se v metrih, za 10 km torej 10000.',
      time: 'Cilj, kadar je to čas. Za pol ure je to 0, 30 in 0.',
      window: 'Trenutni tempo je povprečje zadnjih sekund, tu pa določite, koliko naj jih šteje. Prav po njem je vaš tempo zelen ali rdeč. Z več sekundami je mirnejši, z manj se odziva hitreje.',
      after: 'Po koliko sekundah se začnejo grafi v Garmin Connect. Začetna vrednost je 10 ali 60, odvisno od gumba, ki ste ga uporabili v trgovini.',
      mode: 'Kaj vidite kot svoj tempo: povprečje ({avg}), trenutni tempo ({now}) ali izmenično oboje.',
      swap: 'Koliko sekund ostane vsak, kadar se izmenjujeta oba.',
      noTotal: 'Garmin Connect prejme tudi skupni graf časa in razdalje. To vklopite, če ga želite izpustiti.',
      nothing: 'V Garmin Connect ne gre nič. Na uri vse deluje enako.',
      note: 'Nekatere ure imajo manj nastavitev: največ 3 cilje in brez opozoril.'
    },
    'football-matches': {
      code: 'Koda, ki jo je ura pokazala prvič. Z njo lahko ekipe kadar koli spremenite na {page}. Same kode ni mogoče spremeniti.',
      competition: 'Liga ali pokal, pri naslednji tekmi in pri tisti, ki se igra.',
      venue: 'Stadion naslednje tekme, če je znan.',
      kickoff: 'Kdaj se začne vaša naslednja tekma.',
      teams: 'Polna imena ekip. Izklopite, če želite videti samo tri črke.',
      seconds: 'Prikazuje sekunde ob uri, dokler gledate na zaslon.',
      format: 'Oblika, ki je nastavljena na uri, vedno 24 ur ali vedno AM in PM.',
      previous: 'Zadnji rezultat ostane na zaslonu, nad naslednjo tekmo.',
      sides: 'Dve številki pod datumom. Izberite korake, kalorije, vreme, naslednjo plimo in drugo. Seznam je odvisen od tega, kaj vaša ura meri.',
      note: 'Na manjših zaslonih je manj prostora, zato nekatere ure nimajo polnih imen ali prejšnje tekme.'
    },
    'route-silhouette': {
      title: 'Čemu služi posamezna nastavitev brezplačne različice',
      premium: 'Tu ni kaj nastaviti. To je naslov različice Premium v trgovini.',
      seconds: 'Prikazuje sekunde ob uri, dokler gledate na zaslon.',
      background: 'Barva ozadja.',
      numbers: 'Barva ure, datuma in številk.',
      route: 'Barva obrisa.',
      units: 'Ali so razdalja, tempo in hitrost v kilometrih ali miljah.',
      show: 'Kaj od tega vidite ob času dejavnosti.'
    },
    'premium-route-silhouette': {
      title: 'Čemu služi posamezna nastavitev različice Premium',
      layout: 'Kako je zaslon razporejen.',
      activity: 'Katero dejavnost vidite. Vedno najnovejšo, tisto, ki je tam zdaj, ali tisto, ki jo izberete s povezavo.',
      link: 'Naslov izbrane dejavnosti za zgornjo možnost. Prilepite povezavo do ene od svojih dejavnosti v Stravi. To gre samo v telefonu.',
      fields: 'Kaj prikazuje vsaka številka ob poti. Lahko je o dejavnosti, na primer razdalja, tempo in čas, ali o vašem dnevu, na primer koraki, srčni utrip in naslednja plima.',
      bottom: 'Tri številke spodaj, z istega seznama. Če želite katero izpustiti, izberite <b>{none}</b>.',
      separators: 'Tanke črte med deli zaslona.',
      show: 'Kaj od tega vidite tam, kjer piše <b>{paceSpeed}</b>.',
      seconds: 'Prikazuje sekunde ob uri, dokler gledate na zaslon.',
      always: 'Kaj ostane, ko zaslon potemni, na urah z vedno vklopljenim zaslonom. Ura je vidna vedno.',
      route: 'Barva obrisa.',
      numbers: 'Barva ure in številk.',
      labels: 'Barva majhnih besed, na primer {body}, in enot.',
      accent: 'Barva podrobnosti, na primer datuma.',
      low: 'Za ure brez zaslona AMOLED. Ko ne gledate nanje, ostane cela številčnica ali pa samo pot in ura.',
      background: 'Slika v ozadju. Tiste, ki se začnejo z Auto, se s soncem menjajo med dnevno in nočno.',
      note: 'Nekatere ure imajo manj nastavitev. Slike na primer potrebujejo uro z več pomnilnika.'
    },
    'live-pace-speed-calculator': {
      count: 'Koliko ciljev vidite hkrati. Če jih je manj, so številke večje. Začetna vrednost je 3 ali 5, odvisno od gumba, ki ste ga uporabili v trgovini.',
      goal: 'Cilj je razdalja v metrih in čas, v katerem jo želite premagati.',
      rotate: 'Za primer, ko imate več ciljev, kot jih gre na zaslon. Ko so vsi, ki jih vidite, končani, prvi naredi prostor naslednjemu s seznama.',
      window: 'Trenutni tempo je povprečje zadnjih sekund, tu pa določite, koliko naj jih šteje. Prav po njem je cilj bel ali rdeč. Z več sekundami je mirnejši, z manj se odziva hitreje.',
      swap: 'Koliko sekund ostane vsaka vrednost, kadar se dve izmenjujeta: povprečni in trenutni tempo ali razdalja in čas cilja.'
    }
  }
};
