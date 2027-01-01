/* The words of /faq/fi/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Usein kysyttyä',
    description: 'Näin käytät M. Mendelsonin Garmin-sovelluksia, vaihe vaiheelta ja kuvien kera.'
  },
  top: { pick: 'Valitse kysymys, niin vastaus avautuu heti sen alle.' },
  controls: { play: 'Toista', pause: 'Tauko', again: 'Aloita alusta', distance: 'Kuljettu matka' },
  groups: { apps: 'Kaikki sovellukset', 'watch-faces': 'Kellotaulut', 'data-fields': 'Tietokentät' },
  general: {
    'not-showing': {
      title: 'Asensin sovelluksen, mutta se ei näy kellossa. Mitä teen?',
      has: 'Kellotaulut, tietokentät ja näytön ”IQ!”',
      intro: 'Pelkkä asennus ei tuo sovellusta näytölle. Ensin sen täytyy siirtyä kelloon, ja sitten valitset, missä käytät sitä.',
      cards: {
        sync: {
          title: 'Siirtyikö se kelloon?',
          text: 'Sovellus odottaa seuraavaa synkronointia. Pidä kello puhelimen lähellä, avaa Connect IQ -sovellus, napauta kelloasi ja sitten kellotaulujen tai tietokenttien luetteloa. Sovelluksesi pitäisi olla siinä luettelossa.',
          note: 'Onko sinulla useampi kello? Tarkista, että siellä on valittuna oikea.',
          alt: 'Sovellus asennetaan puhelimessa. Sitten kello synkronoituu ja saa sen.'
        },
        face: {
          title: 'Kellotaulu: valitse se',
          text: 'Se näkyy vasta, kun valitset sen kellotauluksi. Esimerkiksi Route Silhouette:',
          note: 'Joihinkin kelloihin mahtuu vain muutama kellotaulu, joten yksi voi olla tarpeen poistaa ensin.',
          alt: 'Kellossa: paina MENU-painiketta pitkään, avaa Kellotaulu, siirry kohtaan Route Silhouette ja valitse Käytä.'
        },
        field: {
          title: 'Tietokenttä: anna sille näkymä',
          text: 'Se ei ole sovellus, jonka avaat. Se toimii suorituksen sisällä näkymässä, jonka lisäät itse. Esimerkiksi Pacer:',
          note: 'Garmin sallii enintään 2 Connect IQ -tietokenttää kerrallaan.',
          alt: 'Kellossa: paina MENU-painiketta pitkään, avaa suorituksen asetukset, lisää tietonäkymä, jossa on 1 kenttä, ja valitse Pacer.'
        },
        iq: {
          title: 'Näytöllä lukee ”IQ!”',
          text: 'Garmin näyttää tämän, kun kello odottaa päivitystä tai kun sovelluksessa meni jokin vikaan. Päivitä kello. Jos merkki näkyy yhä, poista sovellus Connect IQ -sovelluksessa, synkronoi, asenna se uudelleen ja synkronoi vielä kerran.',
          note: 'Tuliko se takaisin? Kerro minulle: valitse sovelluksen sivulla Connect IQ -kaupassa ongelman ilmoittaminen ja kirjoita, mikä kello sinulla on.',
          alt: 'Kello näyttää merkin IQ!. Päivityksen jälkeen kellotaulu on paikallaan.'
        }
      },
      list: {
        empty: ['Se näkyy, mutta reitti tai ottelu puuttuu', 'Kello täytyy vielä yhdistää Stravaan tai joukkueisiisi. Katso, [mitä tehdä Route Silhouettessa](#route-silhouette-trouble) ja [Football Matchesissa](#football-matches-code).'],
        asks: ['Se näkyy, mutta pyytää koodia osoitteesta kzl.io', 'Ilmainen kokeilu on päättynyt. Katso, [miten oston tai kokeilun ongelmat ratkaistaan](#purchase-and-trial).']
      }
    },
    'look-and-options': {
      title: 'Miten muutan sovelluksen ulkoasua ja asetuksia?',
      has: 'Puhelimessa tai suoraan kellossa',
      intro: 'Puhelimessa se onnistuu aina. Kellotauluja voi useimmissa kelloissa muuttaa myös suoraan kellossa.',
      start: 'START',
      customize: 'Mukauta',
      cards: {
        phone: {
          title: 'Puhelimessa',
          text: 'Napauta Connect IQ -sovelluksessa kelloasi ja sitten kellotaulujen tai tietokenttien luetteloa. Valitse sovellus, napauta <b>Asetukset</b>, muuta mitä haluat ja tallenna.',
          alt: 'Puhelimessa reitin väri vaihtuu punaisesta valkoiseksi. Sitten se vaihtuu kellossa.'
        },
        watch: {
          title: 'Suoraan kellossa',
          text: 'Tämä on vain kellotauluissa, useimmissa kelloissa:',
          note: 'Jos kohtaa Mukauta ei ole, käytä puhelinta.',
          alt: 'Kellossa: paina MENU-painiketta pitkään, avaa Kellotaulu, paina START, valitse Mukauta ja vaihda reitin väriksi valkoinen.'
        }
      },
      list: {
        same: ['Muutin asetusta, mutta mitään ei tapahtunut', 'Tallenna muutos ennen kuin poistut asetuksista, ja pidä puhelin kellon lähellä. Tietokenttä muuttuu, kun avaat suorituksen seuraavan kerran.'],
        each: ['Mitä kukin asetus tekee?', 'Se kerrotaan kunkin sovelluksen vastauksen lopussa, asetus kerrallaan:']
      }
    },
    'trial-or-not': {
      title: 'Kumman kaupan painikkeen valitsen, ”{try}” vai ”{gpay}”?',
      has: 'Ilmaisella kokeilulla (Kiezel Pay) tai ilman (Garmin Pay)',
      intro: 'Saat kummallakin saman sovelluksen ja maksat vain kerran, ilman tilausta. Ero on siinä, kuka hoitaa maksun: Kiezel Pay vai Garmin.',
      list: {
        trial: ['Ilmainen kokeilu', '{h} tuntia. Sen jälkeen päätät itse.', 'Ei ole. Maksat, ja sovellus on sinun.'],
        where: ['Missä maksat', 'Osoitteessa [kzl.io/code](https://kzl.io/code), puhelimella tai tietokoneella. Kello näyttää koodin, joka sinne kirjoitetaan.', 'Itse Connect IQ -kaupassa, Garmin-tililläsi.'],
        ways: ['Maksutavat', 'Kortit ja PayPal sekä muita vaihtoehtoja maan mukaan. Tässä valikoima on laajempi.', 'Visa, Mastercard, American Express ja Discover niissä maissa, joissa Garmin myy sovelluksia.'],
        memory: ['Kellot, joissa on vähän muistia', 'Sovellus sisältää myös osan, joka huolehtii lisenssistäsi, ja se vie muistia. Siksi sovellus voi näissä kelloissa olla hieman yksinkertaisempi, tai sitä ei saa tällä tavalla.', 'Kauppa huolehtii lisenssistä, joten sovellus saa koko muistin itselleen. Siksi se on saatavilla vähän useampaan kelloon.'],
        again: ['Asennus uudelleen', 'Et maksa kahdesti. Avaa lukitus osoitteessa [kzl.io/unlock](https://kzl.io/unlock) sillä sähköpostiosoitteella, jota käytit maksaessasi.', 'Et maksa kahdesti. Sovellus toimii kaikissa Garmin-tilisi yhteensopivissa kelloissa.'],
        back: ['Rahat takaisin', '30 päivän kuluessa [Kiezel Payn tuesta](https://kiezelpay.com/contact).', '48 tunnin kuluessa Connect IQ -sovelluksessa.']
      },
      notes: [
        'Garmin Pay on myös sen lompakon nimi, jolla maksat lähimaksulla kaupoissa. Et tarvitse sitä kelloosi ostaaksesi sovelluksen.',
        'Etkö ole vielä varma? Ota se, joka sopii sinulle: sovellus on sama. Jos kelloasi ei löydy toiselta sivulta, kokeile toista. Ja jos olet jo ostanut sovelluksen, katso, [miten oston tai kokeilun ongelmat ratkaistaan](#purchase-and-trial).'
      ]
    },
    'purchase-and-trial': {
      title: 'Miten ratkaisen oston tai ilmaisen kokeilun ongelmat?',
      has: 'Koodit, maksut, kuitit ja hyvitykset',
      intro: 'Etsi alta kohta, joka vastaa tilannettasi. Jotkin vastaukset riippuvat siitä, kumpaa kaupan painiketta käytit: ”{try}” toimii Kiezel Payn kautta ja ”{gpay}” Garminin kautta.',
      list: {
        over: ['Kello näyttää koodin osoitteesta kzl.io', 'Ilmaiset {h} tuntiasi ovat kuluneet. Jos haluat pitää sovelluksen, avaa [kzl.io/code](https://kzl.io/code), kirjoita kellossa näkyvä koodi ja maksa siellä. Pidä kello yhteydessä puhelimeen, niin lukitus avautuu itsestään 5 minuutin kuluessa. Etkö halua sovellusta? Poista se vain. Sinulta ei koskaan veloiteta mitään automaattisesti.'],
        expired: ['Koodi ei toimi', 'Jokainen koodi on voimassa tunnin. Käynnistä kello uudelleen, niin saat uuden, ja tarkista, että kirjoitit koodin, joka näkyy näytöllä nyt.'],
        other: ['Haluan mieluummin maksaa toisella tavalla', 'Asenna sovellus uudelleen toisella kaupan painikkeella ja poista ensimmäinen. Tässä voit [vertailla niitä](#trial-or-not).'],
        paid: ['Olen jo maksanut, mutta koodia pyydetään yhä', 'Avaa [kzl.io/unlock](https://kzl.io/unlock) ja kirjoita kellossa näkyvä koodi ja sähköpostiosoite, jota käytit maksaessasi. Osoitteen täytyy olla sama. Oliko se sovelluspaketti (bundle)? Katso, [miten avaat paketin sovellusten lukituksen](#bundle).'],
        none: ['Maksoin kaupassa enkä saanut koodia', 'Et tarvitse sellaista. Painikkeella ”{gpay}” sovelluksen lukitus on auki alusta asti. Jos koodia näyttää Route Silhouette tai Football Matches, kyse ei ole maksamisesta: koodilla [yhdistät Stravan](#route-silhouette-strava) tai [valitset joukkueesi](#football-matches-teams).'],
        receipt: ['Etsin vanhaa ostosta tai sen kuittia', 'Kiezel Payssa se löytyy osoitteesta [kiezelpay.com/purchase-history](https://kiezelpay.com/purchase-history). Garminilla avaa Connect IQ -sovellus ja napauta profiilikuvaasi ja sitten ostohistoriaa.'],
        back: ['Haluan rahani takaisin', 'Kiezel Payssa kirjoita [heidän tukeensa](https://kiezelpay.com/contact) 30 päivän kuluessa. Garminilla aikaa on 48 tuntia: etsi sovellus Connect IQ -sovelluksen ostohistoriasta, ilmoita ongelmasta ja pyydä rahat takaisin.'],
        free: ['Mitkä sovellukset ovat ilmaisia?', '{free}. Niissä ei ole lukitusta.']
      }
    },
    bundle: {
      title: 'Ostin sovelluspaketin (bundle), mutta kello pyytää silti ostamaan. Mitä teen?',
      has: 'Näin avaat jokaisen sovelluksen lukituksen Kiezel Pay -ostoksellasi',
      intro: 'Sinun ei tarvitse maksaa enää mitään. Jokaisella paketin sovelluksella on oma {h} tunnin ilmainen kokeilu, ja kun se päättyy, kello näyttää koodin. Silloin avaat sovelluksen lukituksen, vain kerran, ostoksella, jonka olet jo tehnyt.',
      cards: {
        code: {
          title: 'Avaa kellossa näkyvä osoite',
          text: 'Se on [kzl.io/code](https://kzl.io/code). Avaa se puhelimella tai tietokoneella.',
          alt: 'Sovelluksen ilmainen kokeilu päättyy, ja kello näyttää osoitteen kzl.io/code ja koodin.'
        },
        choose: {
          title: 'Valitse ”Already Purchased”',
          text: 'Älä kirjoita koodia tälle ensimmäiselle sivulle, sillä se johtaa uuteen ostoon. Napauta <b>Already Purchased</b> (jo ostettu).',
          alt: 'Puhelimessa sivu pyytää koodia, ja sormi napauttaa Already Purchased -linkkiä.'
        },
        unlock: {
          title: 'Kirjoita sähköpostiosoitteesi ja koodi',
          text: 'Käytä sähköpostiosoitetta, jolla ostit paketin, ja koodia, joka näkyy kellossa juuri nyt. Napauta sitten <b>Unlock</b> (avaa lukitus).',
          alt: 'Puhelimessa sähköpostiosoite ja koodi on täytetty, ja sormi napauttaa Unlock-painiketta.'
        },
        open: {
          title: 'Odota, että lukitus avautuu',
          text: 'Siihen menee enintään 5 minuuttia. Pidä kello yhteydessä puhelimeen ja puhelin yhteydessä internetiin.',
          note: 'Näkyykö koodi yhä? Jos kyseessä on tietokenttä, poistu suorituksesta ja avaa se uudelleen.',
          alt: 'Koodi katoaa kellon näytöltä, ja sovellus palaa.'
        }
      },
      list: {
        each: ['Pitääkö tämä tehdä jokaiselle sovellukselle?', 'Kyllä, kerran jokaiselle, kun se sitä pyytää. Sähköpostiosoite on aina sama, ja koodi on se, jonka kyseinen sovellus näyttää. Jos pakettiisi kuuluvat myös sovellukset, jotka julkaisen myöhemmin, niiden kanssa toimitaan samoin.'],
        none: ['Yksi sovelluksista ei näytä koodia', 'Silloin sinun ei tarvitse tehdä mitään. Joko sen ilmainen kokeilu on vielä kesken tai lukitus on jo avattu.'],
        expired: ['Sivu ei hyväksy koodia', 'Jokainen koodi on voimassa tunnin. Käynnistä kello uudelleen, niin saat uuden.'],
        email: ['Sivun mukaan en ole ostanut sovellusta', 'Tarkista, että osoite on se, johon paketin kuitti tuli, ja että tämä sovellus kuuluu pakettiin. Jos kaikki on kunnossa, kirjoita [Kiezel Payn tukeen](https://kiezelpay.com/contact).'],
        store: ['Kauppa vaatii maksua ennen asennusta', 'Se on ”{gpay}”-versio, joka maksetaan Garminille. Sinun pakettisi on Kiezel Paysta: asenna sovellus painikkeella ”{try}”.']
      }
    },
    internet: {
      title: 'Miksi sovellus pyytää lupaa käyttää internetiä?',
      has: 'Mihin sitä käytetään, ja mitkä eivät tarvitse sitä',
      intro: 'Koska se tarvitsee jotain, mitä kellossa ei ole. Yhteys kulkee puhelimen kautta, ja syitä on vain kolme.',
      list: {
        license: ['Lisenssin hoitaminen', 'Jokainen painikkeella ”{try}” asennettu sovellus tarvitsee yhteyden, jotta se voi laskea kokeiluaikaa ja avata lukituksen, kun olet maksanut.'],
        data: ['Tiedon hakeminen sinulle', 'Reittisi Stravasta, ottelun tilanne tai seuraavan vuoroveden ajankohta kellotaulussa. Tracker näyttää sen avulla suorituksesi niille, jotka seuraavat sinua.'],
        usage: ['Pienen käyttötiedon lähettäminen', 'Esimerkiksi se, missä kellossa sovellus on. Katso, [mitä kerätään](#usage-data).'],
        offline: ['Jotkin eivät pyydä sitä lainkaan', 'Painikkeella ”{gpay}” näitä ovat {offline}.']
      }
    },
    'usage-data': {
      title: 'Keräävätkö sovellukset tietoja siitä, miten käytän niitä?',
      has: 'Mitä kerätään ja mitä ei koskaan',
      intro: 'Kyllä, vähän: esimerkiksi kellosi mallin ja kielen sekä Garmin-profiilisi syntymävuoden ja sukupuolen. Ei koskaan nimeäsi, sähköpostiosoitettasi tai Garmin-tiliäsi. Tietoja ei koskaan myydä eikä käytetä mainontaan. Tietosuojakäytäntö kertoo kaiken, myös sen, miten voit pyytää tietojen poistamista.',
      read: 'Lue tietosuojakäytäntö'
    }
  },
  pacer: {
    title: 'Miten Pacer Data Fieldiä käytetään?',
    intro: 'Anna matka ja tavoiteaika, niin Pacer näyttää vauhdin, jolla pääset tavoitteeseen. Lähditkö liikkeelle hitaasti? Vauhti lasketaan heti uudelleen.',
    sports: 'Ei vain juoksuun. Pacer toimii kaikissa lajeissa, joissa mitataan matkaa, kuten pyöräilyssä, kävelyssä ja vaelluksessa. Näytöllä voi olla vauhti tai nopeus.',
    race: {
      label: 'Esimerkki: 10 km juoksua aikaan 50:00',
      alt: 'Kello ja Pacer 5 kilometrin kohdalla ajassa 26:00. Ennuste on 52:00, punaisella näkyy +2:00 ja tarvittava vauhti on 4:48/km.',
      says: [
        'Lähdet rauhassa, vauhti on 5:12/km.',
        'Puolimatka ajassa 26:00. Kun juokset tästä eteenpäin 4:48/km, ehdit yhä tavoitteeseen.',
        'Kiristät vauhdin lukemaan 4:40/km, ja ero kapenee.',
        'Lukema muuttui vihreäksi: olet taas tavoiteajassa.',
        'Jatka samaan malliin, niin alitat tavoiteaikasi.',
        'Valmis ajassa 49:20, 40 sekuntia alle tavoiteajan. Tulos jää näytölle.'
      ]
    },
    steps: {
      title: 'Käyttöön 4 vaiheessa',
      install: {
        title: 'Asenna',
        text: 'Molemmat painikkeet avaavat Connect IQ -kaupan, ja saat kummastakin saman Pacerin. Ilmainen kokeiluversio on saatavilla harvempiin kelloihin. Jos omaasi ei löydy, käytä toista painiketta. Odota sitten, että kello synkronoituu.',
        trial: '{h} tuntia ilmaiseksi. Sen jälkeen päätät itse.',
        buy: 'Garminin virallisella maksutavalla.',
        alt: 'Sovellus siirtyy puhelimesta kelloon.'
      },
      goal: {
        title: 'Aseta tavoite',
        text: 'Avaa Pacer puhelimen Connect IQ -sovelluksessa ja napauta <b>Asetukset</b>. Matka annetaan metreinä, joten 10 km on 10000. Aika annetaan tunteina, minuutteina ja sekunteina. Samassa paikassa voit myös vaihtaa vauhdin nopeuteen.',
        alt: 'Asetukset puhelimessa: tavoitematka 10000, 0 tuntia, 50 minuuttia ja 0 sekuntia.'
      },
      add: {
        title: 'Anna Pacerille oma näkymä',
        text: 'Valitse kellosta haluamasi suoritus, esimerkiksi Juoksu, ja lisää Pacerille oma tietonäkymä, jossa on vain yksi kenttä:',
        path: { hold: 'Pidä MENU painettuna', run: 'Juoksu', settings: 'Juoksuasetukset', one: '1 kenttä', iq: 'Connect IQ -kentät' },
        note: 'Tee sama jokaisessa suorituksessa, jossa haluat käyttää Paceria. Nimet vaihtelevat hieman kellon mukaan. Valitse Instinct 2:ssa kahden kentän asettelu.',
        alt: 'Kellon valikot yksi kerrallaan aina kohtaan Pacer Data Field.'
      },
      go: {
        title: 'Matkaan',
        text: 'Aloita suoritus ja selaa Pacerin näkymään. Pidä sitten vauhti, jota Pacer pyytää.',
        alt: 'Kello siirtyy toisesta tietonäkymästä Pacerin näkymään.'
      }
    },
    parts: {
      title: 'Mitä mikin luku kertoo',
      alt: 'Pacerin näkymä esimerkin 5 kilometrin kohdalla.',
      dist: ['Matka', 'Näin pitkälle olet päässyt.'],
      own: ['Oma vauhtisi', 'Vuorotellen keskivauhtisi ({avg}) ja tämänhetkinen vauhtisi ({now}).'],
      left: ['Jäljellä', 'Jäljellä oleva matka ja loppuaikasi, jos pidät keskivauhtisi.'],
      need: ['Tarvittava vauhti', 'Tästä maaliin. Pidä tämä vauhti.'],
      gap: ['Edellä tai jäljessä', 'Ennustettu ero tavoiteaikaan lopussa. Vihreä − kertoo, että olet edellä, punainen +, että olet jäljessä.'],
      time: ['Aika', 'Aikasi tähän mennessä.'],
      hr: ['Värillinen kaari', 'Sykkeesi ja sykealueesi useimmissa pyöreissä kelloissa, joissa on värinäyttö. Voit poistaa kaaren käytöstä asetuksissa.']
    }
  },
  'split-pacer-pro': {
    title: 'Miten Split Pacer Prota käytetään?',
    intro: 'Aseta lopputavoite ja enintään 4 välitavoitetta matkan varrelle, jokaiselle oma aikansa. Näytöltä näet, millä vauhdilla ehdit seuraavaan välitavoitteeseen ja mikä loppuaikasi olisi. Menetitkö aikaa ylämäessä? Kaikki lasketaan heti uudelleen.',
    sports: 'Ei vain juoksuun. Split Pacer Pro toimii kaikissa lajeissa, joissa mitataan matkaa, kuten pyöräilyssä, kävelyssä ja vaelluksessa. Näytöllä voi olla vauhti tai nopeus.',
    race: {
      label: 'Esimerkki: 10 km aikaan 50:00, välitavoitteet 3 ja 6 kilometrin kohdalla',
      alt: 'Kello ja Split Pacer Pro 4,5 kilometrin kohdalla, 3 ja 6 kilometrin välitavoitteiden välissä. Ennuste 6 kilometrin kohdalle on 30:30, punaisella näkyy +0:30 ja tarvittava vauhti on 4:45/km. Alla maali: 50:50, 50 sekuntia jäljessä.',
      says: [
        'Lähdet reippaasti, vauhdilla 4:55/km.',
        'Ensimmäinen välitavoite, 15 sekuntia etuajassa. Seuraava tulee näkyviin itsestään.',
        'Ylämäki hidastaa vauhdin lukemaan 5:25/km. Etumatka hupenee, ja jäät jälkeen.',
        'Mäen päällä, minuutin jäljessä. Nyt tarvitset vauhdin 4:45/km maaliin asti.',
        'Alamäessä juoksutahti on 4:40/km, ja ero kapenee.',
        'Lukema muuttui vihreäksi: olet taas tavoiteajassa.',
        'Valmis ajassa 49:40, 20 sekuntia alle tavoiteajan. Tulos jää näytölle.'
      ]
    },
    steps: {
      title: 'Käyttöön 5 vaiheessa',
      install: {
        title: 'Asenna',
        text: 'Molemmat painikkeet avaavat Connect IQ -kaupan, ja saat kummastakin saman Split Pacer Pron. Ilmainen kokeiluversio on saatavilla harvempiin kelloihin. Jos omaasi ei löydy, käytä toista painiketta. Odota sitten, että kello synkronoituu.',
        alt: 'Sovellus siirtyy puhelimesta kelloon.'
      },
      goal: {
        title: 'Aseta lopputavoite',
        text: 'Avaa Split Pacer Pro puhelimen Connect IQ -sovelluksessa ja napauta <b>Asetukset</b>. Lopputavoite on ensimmäisenä. Matka annetaan metreinä, vaikka kellosi näyttäisi maileja, joten 10 km on 10000. Aika annetaan tunteina, minuutteina ja sekunteina.',
        alt: 'Asetukset puhelimessa: loppumatka 10000, 0 tuntia, 50 minuuttia ja 0 sekuntia.'
      },
      splits: {
        title: 'Lisää välitavoitteet',
        text: 'Valitse alempaa, montako välitavoitetta haluat (sovelluksessa ne ovat nimeltään ”splits”), ja anna kullekin matka ja aika lyhimmästä pisimpään. Molemmat lasketaan lähdöstä: 3 km aikaan 15:00, 6 km aikaan 30:00.',
        note: 'Joissakin kelloissa välitavoitteita voi olla enintään 2. Jos annat mieluummin vauhdin kuin ajan, useimmissa kelloissa sekin onnistuu: se on keskivauhtisi lähdöstä alkaen, kilometriä kohti. Luettelon lopussa voit vaihtaa näytön vauhdista nopeuteen.',
        alt: 'Asetukset puhelimessa: 2 välitavoitetta, 3000 metriä 15 minuutissa ja 6000 metriä 30 minuutissa.'
      },
      add: {
        title: 'Anna Split Pacer Prolle oma näkymä',
        text: 'Valitse kellosta haluamasi suoritus, esimerkiksi Juoksu, ja lisää Split Pacer Prolle oma tietonäkymä, jossa on vain yksi kenttä:',
        note: 'Tee sama jokaisessa suorituksessa, jossa haluat käyttää Split Pacer Prota. Nimet vaihtelevat hieman kellon mukaan. Valitse Instinct 2:ssa kahden kentän asettelu.',
        alt: 'Kellon valikot yksi kerrallaan aina kohtaan Split Pacer Pro.'
      },
      go: {
        title: 'Matkaan',
        text: 'Aloita suoritus, selaa Split Pacer Pron näkymään ja pidä vauhti, jota se pyytää. Kun saavutat välitavoitteen, tulos siirtyy ylös ja seuraava välitavoite tulee näkyviin itsestään.',
        note: 'Useimmilla kelloilla näet väliaikasi jälkeenpäin Garmin Connectissa.',
        alt: 'Kello siirtyy Split Pacer Pron näkymään. Ensimmäinen välitavoite täyttyy 3 kilometrin kohdalla ajassa 14:45, ja 6 kilometrin välitavoite tulee näkyviin.'
      }
    },
    parts: {
      title: 'Mitä mikin luku kertoo',
      alt: 'Split Pacer Pron näkymä esimerkin 4,5 kilometrin kohdalla.',
      seg: ['Nykyinen osuus', 'Mistä se alkaa ja mihin se päättyy.'],
      last: ['Edellinen välitavoite', 'Matka, aikasi siinä kohdassa ja ero tavoitteeseen.'],
      gap: ['Edellä tai jäljessä', 'Ennustettu ero tavoitteeseen tämän osuuden lopussa. Vihreä − kertoo, että olet edellä, punainen +, että olet jäljessä.'],
      need: ['Tarvittava vauhti', 'Tästä osuuden loppuun. Pidä tämä vauhti. Jos näet merkinnän --, tälle välitavoitteelle asettamasi aika on jo kulunut umpeen.'],
      now: ['Vauhtisi juuri nyt', 'Vihreä, kun vauhti riittää, ja punainen, kun se on liian hidas.'],
      eta: ['Aikasi välitavoitteessa', 'Kokonaisaika, jolla pääset sinne, jos pidät keskivauhtisi.'],
      time: ['Aika', 'Aikasi tähän mennessä.'],
      dist: ['Matka', 'Näin pitkälle olet päässyt. Palkki täyttyy osuuden loppuun mennessä.'],
      hr: ['Värillinen kaari', 'Sykkeesi ja sykealueesi pyöreissä kelloissa, joissa on värinäyttö. Voit poistaa kaaren käytöstä asetuksissa.'],
      finish: ['Maali', 'Vasemmalla ovat matka ja vauhti, jolla pääset tavoitteeseen. Oikealla näet, kuinka paljon edellä tai jäljessä olisit maalissa, ja loppuaikasi. Viimeisen välitavoitteen jälkeen maali nousee näytön pääpaikalle.'],
      note: 'Joissakin kelloissa, kuten niissä, joissa ei ole värinäyttöä, lukuja on vähemmän. Katso silloin vain etumerkkiä: − tarkoittaa edellä, + jäljessä.'
    }
  },
  'live-time-predictor': {
    title: 'Miten Live Time Predictoria käytetään?',
    intro: 'Se näyttää loppuaikasi jopa 5 matkalla yhtä aikaa, kun olet vielä matkalla. Syntyykö tänään ennätys? Näet sen jo ennalta.',
    sports: 'Ei vain juoksuun. Live Time Predictor toimii kaikissa lajeissa, joissa mitataan matkaa, kuten pyöräilyssä, kävelyssä ja vaelluksessa.',
    race: {
      label: 'Esimerkki: 10 km juoksua, kun ennätyksesi on 52:00',
      alt: 'Kello, jossa on Live Time Predictor, 6 kilometrin kohdalla ajassa 31:30. 5 km on vihreä, juostu aikaan 26:30. Se ennustaa 52:30 matkalle 10 km, 1:18:45 matkalle 15 km, 1:50:45 matkalle 21,1 km ja 3:41:31 matkalle 42,2 km.',
      says: [
        'Lähdet rauhassa. Tällä vauhdilla 10 km kestää noin 55 minuuttia.',
        'Kiristät vauhdin lukemaan 5:00/km, ja kaikki ennusteet alkavat laskea.',
        '5 km aikaan 26:30. Rivi muuttuu vihreäksi, ja aikasi jää siihen.',
        '10 km laskee edelleen. Nyt se on alle 53 minuuttia.',
        '10 km aikaan 52:00: sama kuin ennätyksesi.',
        'Jatka samaan malliin, niin ennätys syntyy.',
        '10 km aikaan 51:30, uusi ennätyksesi. Pidemmät matkat näyttävät, mihin tällä vauhdilla pääsisit.'
      ]
    },
    steps: {
      title: 'Käyttöön 4 vaiheessa',
      install: {
        title: 'Asenna',
        text: 'Painike avaa Connect IQ -kaupan. Live Time Predictor on ilmainen. Odota sitten, että kello synkronoituu.',
        alt: 'Sovellus siirtyy puhelimesta kelloon.'
      },
      distances: {
        title: 'Valitse matkat',
        text: 'Valmiina ovat 5, 10, 15, 21,1 ja 42,2 km. Jos ne sopivat, ohita tämä vaihe. Jos haluat muuttaa niitä, avaa Live Time Predictor puhelimen Connect IQ -sovelluksessa ja napauta <b>Asetukset</b>. Valitse, montako haluat näytölle, enintään 5, ja kirjoita jokainen metreinä.',
        note: 'Käytössäsi on myös enintään 3 muistutusta: valitsemasi minuutti- tai metrimäärän välein kello värisee ja näyttää kirjoittamasi viestin, esimerkiksi muistutuksen juomisesta.',
        alt: 'Asetukset puhelimessa: näytöllä 5 matkaa, 5000, 10000, 15000, 21097 ja 42195 metriä.'
      },
      add: {
        title: 'Anna Live Time Predictorille oma näkymä',
        text: 'Valitse kellosta haluamasi suoritus, esimerkiksi Juoksu, ja lisää Live Time Predictorille oma tietonäkymä, jossa on vain yksi kenttä:',
        note: 'Tee sama jokaisessa suorituksessa, jossa haluat käyttää Live Time Predictoria. Nimet vaihtelevat hieman kellon mukaan. Valitse Instinct 2:ssa kahden kentän asettelu.',
        alt: 'Kellon valikot yksi kerrallaan aina kohtaan Live Time Predictor.'
      },
      go: {
        title: 'Matkaan',
        text: 'Aloita suoritus ja selaa Live Time Predictorin näkymään. Ennusteet seuraavat sinua koko matkan.',
        alt: 'Kello siirtyy toisesta tietonäkymästä Live Time Predictorin näkymään.'
      }
    },
    parts: {
      title: 'Mitä mikin luku kertoo',
      alt: 'Live Time Predictorin näkymä esimerkin 6 kilometrin kohdalla.',
      dist: ['Matka', 'Näin pitkälle olet päässyt.'],
      own: ['Keskivauhtisi', 'Vihreä, kun etenet juuri nyt sitä nopeammin, punainen, kun etenet hitaammin.'],
      reached: ['Saavutettu matka', 'Se muuttuu vihreäksi, ja aikasi siinä kohdassa jää näytölle.'],
      next: ['Tulevat matkat', 'Aikasi kullakin matkalla, jos pidät keskivauhtisi.'],
      time: ['Aika', 'Aikasi tähän mennessä.']
    }
  },
  tracker: {
    title: 'Miten Tracker Data Fieldiä käytetään?',
    intro: 'Perheesi ja ystäväsi voivat seurata suoritustasi missä tahansa, millä tahansa puhelimella tai tietokoneella. He eivät tarvitse sovellusta eivätkä tiliä, vain verkkosivun ja Track ID:si.',
    sports: 'Ei vain juoksuun. Tracker toimii kaikissa lajeissa, joissa mitataan matkaa, kuten pyöräilyssä, kävelyssä ja vaelluksessa.',
    race: {
      label: 'Esimerkki: mitä kannustajasi näkevät, kun juokset 10 km',
      alt: 'Puhelin, jossa on kannustajiesi avaama sivu, esimerkin 4,81 kilometrin kohdalla: 25:00, keskivauhti 5:11/km, tila ”Tallentaa” ja seuraava päivitys 5:00 kuluttua.',
      says: [
        'Lähdet matkaan. Kello lähettää lukusi 5 minuutin välein.',
        'Ensimmäinen päivitys: 0,95 km ajassa 5:00.',
        'Jatkat matkaa, ja sivu laskee aikaa seuraavaan päivitykseen.',
        '25 minuutin jälkeen kannustajasi näkevät 4,81 km vauhdilla 5:11/km.',
        'Heidän ei tarvitse tehdä mitään. Luvut vaihtuvat itsestään.',
        'Valmis: 10 km aikaan 50:30. Kannustajasikin tietävät sen.'
      ]
    },
    steps: {
      title: 'Käyttöön 5 vaiheessa',
      install: {
        title: 'Asenna',
        text: 'Molemmat painikkeet avaavat Connect IQ -kaupan, ja saat kummastakin saman Trackerin. Muutama kello löytyy vain toisen painikkeen takaa, joten jos omaasi ei näy, käytä toista painiketta. Odota sitten, että kello synkronoituu.',
        alt: 'Sovellus siirtyy puhelimesta kelloon.'
      },
      add: {
        title: 'Anna Trackerille oma näkymä',
        text: 'Valitse kellosta haluamasi suoritus, esimerkiksi Juoksu, ja lisää Trackerille oma tietonäkymä, jossa on vain yksi kenttä:',
        note: 'Tee sama jokaisessa suorituksessa, jossa haluat käyttää Trackeria. Nimet vaihtelevat hieman kellon mukaan. Valitse Instinct 2:ssa kahden kentän asettelu.',
        alt: 'Kellon valikot yksi kerrallaan aina kohtaan Tracker Data Field.'
      },
      share: {
        title: 'Jaa Track ID:si',
        text: 'Avaa suoritus ja selaa Trackerin näkymään. Siinä näkyvä koodi on Track ID:si. Lähetä se kannustajillesi yhdessä osoitteen <b>apps.mmendelson.com/tracker</b> kanssa. Se pysyy samana kaikissa suorituksissa, joten tämä tehdään vain kerran.',
        note: 'Haluatko uuden? Avaa Tracker puhelimen Connect IQ -sovelluksessa, napauta Asetukset ja ota käyttöön uuden Track ID:n luominen. Seuraava suorituksesi saa sen, ja asetus poistuu itsestään käytöstä, joten uusi jää voimaan.',
        alt: 'Kello näyttää tekstin Track Id: 7K2QX. Koodi lähetetään ystävälle viestissä sivun osoitteen kanssa.'
      },
      follow: {
        title: 'Kannustajasi kirjoittavat sen',
        text: 'He avaavat sivun, kirjoittavat Track ID:si ja napauttavat <b>{track}</b>. Siinä kaikki. Sen jälkeen sivu päivittyy itsestään 5 minuutin välein.',
        note: 'Kun aloitat suorituksen, ensimmäisten lukujen ilmestymiseen voi mennä jopa 10 minuuttia.',
        alt: 'Ystävä kirjoittaa sivulle 7K2QX ja napauttaa ”Seuraa”. Suorituksen luvut tulevat näkyviin ja vaihtuvat 5 minuutin välein.'
      },
      go: {
        title: 'Matkaan',
        text: 'Aloita suoritus ja ota puhelin mukaan, yhteydessä sekä kelloon että internetiin. Puhelin lähettää lukusi.',
        note: 'Odota lopussa noin 5 minuuttia pysäyttämisen ja tallentamisen välillä, jotta kannustajasi saavat lopulliset lukusi. He näkevät ne enintään 24 tunnin ajan.',
        alt: 'Kello selaa toisesta tietonäkymästä siihen, jossa Track ID on.'
      }
    },
    parts: {
      title: 'Mitä kannustajasi näkevät',
      alt: 'Sivun luvut esimerkin 4,81 kilometrin kohdalla.',
      next: ['Seuraava päivitys', 'Kuinka pian sivu hakee uudet luvut itsestään.'],
      clock: ['Kellonaika kellossa', 'Milloin kello lähetti nämä luvut. Jos olet eri aikavyöhykkeellä, tämä on sinun aikasi, ei heidän.'],
      elapsed: ['Kulunut aika', 'Kuinka kauan olet ollut liikkeellä, ilman taukoja.'],
      pace: ['Vauhti ja nopeus', 'Keskiarvosi alusta lähtien.'],
      dist: ['Matka', 'Näin pitkälle olet päässyt.'],
      heart: ['Syke', 'Keskiarvosi alusta lähtien.'],
      laps: ['Kierrokset', 'Meneillään oleva kierros. Jos kello merkitsee kierroksen joka kilometrillä, se on samalla kilometri, jolla olet.'],
      status: ['Tila', 'Oletko liikkeellä, tauolla vai valmis.'],
      note: 'Näiden alla sivu kertoo myös, mikä kello sinulla on ja mitä lajia harrastat.'
    }
  },
  'live-predictor-premium': {
    title: 'Miten Live Predictor Premiumia käytetään?',
    intro: 'Valitse enintään 5 tavoitetta, joista kukin on matka tai aika. Näytöltä näet aikasi kullakin matkalla ja sen, kuinka pitkälle pääset kussakin ajassa, tähänastisen menosi perusteella.',
    sports: 'Ei vain juoksuun. Live Predictor Premium toimii kaikissa lajeissa, joissa mitataan matkaa, kuten pyöräilyssä, kävelyssä ja vaelluksessa. Näytöllä voi olla vauhti tai nopeus.',
    race: {
      label: 'Esimerkki: 5 km, 30 minuuttia ja 10 km samalla lenkillä',
      alt: 'Kello, jossa on Live Predictor Premium, 5,4 kilometrin kohdalla ajassa 28:06. 5 km on vihreä, juostu aikaan 26:10. Se ennustaa 5,77 km 30 minuutissa ja 52:02 matkalle 10 km.',
      says: [
        'Lähdet rauhassa. Tällä vauhdilla 10 km kestää noin 53 minuuttia.',
        'Kiristät vauhdin lukemaan 4:50/km, ja kaikki kolme paranevat.',
        'Ensimmäinen tavoitteesi: 5 km aikaan 26:10. Se muuttuu vihreäksi ja jää näkyviin.',
        'Seuraava on aika. Kuinka pitkälle pääset 30 minuutissa?',
        '5,79 km. Sekin on nyt valmis.',
        'Vain 10 km on jäljellä, ja sen aika laskee yhä.',
        '10 km aikaan 50:20. Kaikki kolme tulosta jäävät näytölle.'
      ]
    },
    steps: {
      title: 'Käyttöön 4 vaiheessa',
      install: {
        title: 'Asenna',
        text: 'Molemmat painikkeet avaavat Connect IQ -kaupan, ja saat kummastakin saman Live Predictor Premiumin. Muutama kello löytyy vain toisen painikkeen takaa, joten jos omaasi ei näy, käytä toista painiketta. Odota sitten, että kello synkronoituu.',
        alt: 'Sovellus siirtyy puhelimesta kelloon.'
      },
      targets: {
        title: 'Valitse tavoitteet',
        text: 'Avaa Live Predictor Premium puhelimen Connect IQ -sovelluksessa ja napauta <b>Asetukset</b>. Valitse, montako tavoitetta haluat, ja kirjoita sitten jokainen matka metreinä. Haluatko mieluummin ajan? Ota käyttöön kyseisen matkan yläpuolella oleva kytkin ja kirjoita tunnit, minuutit ja sekunnit.',
        note: 'Joissakin kelloissa tavoitteita voi olla enintään 3. Useimmissa on myös enintään 3 muistutusta: valitsemasi minuutti- tai metrimäärän välein kello värisee ja näyttää kirjoittamasi viestin, esimerkiksi muistutuksen juomisesta. Samassa paikassa voit myös vaihtaa vauhdin nopeuteen.',
        alt: 'Asetukset puhelimessa: 3 tavoitetta, jotka ovat 5000 metriä, 30 minuuttia ja 10000 metriä.'
      },
      add: {
        title: 'Anna Live Predictor Premiumille oma näkymä',
        text: 'Valitse kellosta haluamasi suoritus, esimerkiksi Juoksu, ja lisää Live Predictor Premiumille oma tietonäkymä, jossa on vain yksi kenttä:',
        note: 'Tee sama jokaisessa suorituksessa, jossa haluat käyttää Live Predictor Premiumia. Nimet vaihtelevat hieman kellon mukaan. Valitse Instinct 2:ssa kahden kentän asettelu.',
        alt: 'Kellon valikot yksi kerrallaan aina kohtaan Live Predictor Premium.'
      },
      go: {
        title: 'Matkaan',
        text: 'Aloita suoritus ja selaa Live Predictor Premiumin näkymään. Ennusteet seuraavat sinua koko matkan.',
        alt: 'Kello siirtyy toisesta tietonäkymästä Live Predictor Premiumin näkymään.'
      }
    },
    parts: {
      title: 'Mitä mikin luku kertoo',
      alt: 'Live Predictor Premiumin näkymä esimerkin 5,4 kilometrin kohdalla.',
      dist: ['Matka', 'Näin pitkälle olet päässyt.'],
      own: ['Oma vauhtisi', 'Keskiarvosi ({avg}). Vihreä, kun etenet juuri nyt sitä nopeammin, punainen, kun etenet hitaammin. Asetuksissa voit valita sen sijaan tämänhetkisen vauhtisi ({now}) tai molemmat vuorotellen.'],
      reached: ['Saavutettu tavoite', 'Se muuttuu vihreäksi, ja tuloksesi jää näytölle.'],
      byTime: ['Tuleva aika', 'Kuinka pitkälle pääset siinä ajassa, jos pidät keskivauhtisi.'],
      byDistance: ['Tuleva matka', 'Aikasi siinä kohdassa, jos pidät keskivauhtisi.'],
      time: ['Aika', 'Aikasi tähän mennessä.']
    }
  },
  'live-pace-speed-calculator': {
    title: 'Miten Live Pace Speed Calculatoria käytetään?',
    intro: 'Aseta enintään 5 tavoitetta, joista kussakin on matka ja aika. Näytöltä näet, minkä vauhdin kukin tavoite vaatii tästä eteenpäin, ja väri kertoo, riittääkö vauhtisi.',
    sports: 'Ei vain juoksuun. Live Pace Speed Calculator toimii kaikissa lajeissa, joissa mitataan matkaa, kuten pyöräilyssä, kävelyssä ja vaelluksessa. Näytöllä voi olla vauhti tai nopeus.',
    race: {
      label: 'Esimerkki: 5 km aikaan 26:00 ja 10 km aikaan 52:00 tai jopa 50:00',
      alt: 'Kello, jossa on Live Pace Speed Calculator, 7 kilometrin kohdalla ajassa 35:52. 5 km on vihreä, juostu aikaan 25:40. Matka 10 km aikaan 52:00 vaatii vauhdin 5:22/km, valkoisella. Matka 10 km aikaan 50:00 vaatii vauhdin 4:42/km, punaisella.',
      says: [
        'Lähdet vauhdilla 5:20/km. Kaikki kolme tavoitetta vaativat enemmän, joten ne ovat punaisia.',
        'Kiristät vauhdin lukemaan 4:50/km. Nyt se riittää kaikkiin, ja ne muuttuvat valkoisiksi.',
        '5 km aikaan 25:40. Ensimmäinen tavoite muuttuu vihreäksi ja näyttää aikasi.',
        'Vauhdilla 5:06/km ehdit aikaan 52:00. Aikaan 50:00 se ei riitä.',
        '50 minuuttia tulee täyteen 9,77 kilometrin kohdalla. Se tavoite jää punaiseksi.',
        'Toinen on yhä saavutettavissa.',
        '10 km aikaan 51:10. Kaksi tavoitetta kolmesta.'
      ]
    },
    steps: {
      title: 'Käyttöön 4 vaiheessa',
      install: {
        title: 'Asenna',
        text: 'Molemmat painikkeet avaavat Connect IQ -kaupan, ja saat kummastakin saman Live Pace Speed Calculatorin. Muutama kello löytyy vain toisen painikkeen takaa, joten jos omaasi ei näy, käytä toista painiketta. Odota sitten, että kello synkronoituu.',
        alt: 'Sovellus siirtyy puhelimesta kelloon.'
      },
      goals: {
        title: 'Aseta tavoitteet',
        text: 'Avaa Live Pace Speed Calculator puhelimen Connect IQ -sovelluksessa ja napauta <b>Asetukset</b>. Valitse, montako tavoitetta haluat, enintään 5, ja anna jokaiselle matka metreinä ja aika tunteina, minuutteina ja sekunteina.',
        note: 'Kahdella tavoitteella voi olla sama matka: yksi varma aika ja yksi unelma-aika. Samassa paikassa voit myös vaihtaa vauhdin nopeuteen.',
        alt: 'Asetukset puhelimessa: 3 tavoitetta, jotka ovat 5000 metriä 26 minuutissa, 10000 metriä 52 minuutissa ja 10000 metriä 50 minuutissa.'
      },
      add: {
        title: 'Anna Live Pace Speed Calculatorille oma näkymä',
        text: 'Valitse kellosta haluamasi suoritus, esimerkiksi Juoksu, ja lisää Live Pace Speed Calculatorille oma tietonäkymä, jossa on vain yksi kenttä:',
        note: 'Tee sama jokaisessa suorituksessa, jossa haluat käyttää Live Pace Speed Calculatoria. Nimet vaihtelevat hieman kellon mukaan. Valitse Instinct 2:ssa kahden kentän asettelu.',
        alt: 'Kellon valikot yksi kerrallaan aina kohtaan Live Pace Speed Calculator.'
      },
      go: {
        title: 'Matkaan',
        text: 'Aloita suoritus, selaa Live Pace Speed Calculatorin näkymään ja noudata sen tavoitteen vauhtia, johon tähtäät.',
        alt: 'Kello siirtyy toisesta tietonäkymästä Live Pace Speed Calculatorin näkymään.'
      }
    },
    parts: {
      title: 'Mitä mikin luku kertoo',
      alt: 'Live Pace Speed Calculatorin näkymä esimerkin 7 kilometrin kohdalla.',
      dist: ['Matka', 'Näin pitkälle olet päässyt.'],
      own: ['Oma vauhtisi', 'Vuorotellen keskivauhtisi ({avg}) ja tämänhetkinen vauhtisi ({now}). Punainen, kun etenet keskivauhtiasi hitaammin.'],
      reached: ['Saavutettu tavoite', 'Se muuttuu vihreäksi ja näyttää aikasi.'],
      enough: ['Valkoinen tavoite', 'Vauhti, jonka se vaatii tästä eteenpäin. Valkoinen tarkoittaa, että vauhtisi riittää juuri nyt. Yläpuolella näkyvät vuorotellen tavoitteen matka ja aika.'],
      faster: ['Punainen tavoite', 'Sinun täytyy edetä nykyistä nopeammin. Jos aika loppuu ennen kuin olet perillä, tavoite jää punaiseksi ja näyttää, kuinka pitkälle pääsit.'],
      time: ['Aika', 'Aikasi tähän mennessä.']
    }
  },
  'football-matches': {
    title: 'Miten Football Matches -kellotaulua käytetään?',
    intro: 'Valitse joukkueesi kerran, niin kello näyttää niiden seuraavan ottelun, tilanteen livenä ja maalintekijät.',
    also: 'Seuraa seuroja ja maajoukkueita, yhteensä enintään 200.',
    race: {
      label: 'Esimerkki: ottelupäivä',
      alt: 'Kello, jossa on Football Matches -kellotaulu, kello 17:40: Harbor 2–1 Oakvale, livenä, 86. minuutti, viimeisin maali Costa.',
      slider: 'Aika',
      says: [
        'Ennen ottelua näet, ketkä pelaavat seuraavaksi ja milloin.',
        'Puoli tuntia ennen ottelua alkaa lähtölaskenta.',
        'Ottelu alkaa. Näet minuutin, tilanteen ja maalintekijät.',
        'Puoliaika.',
        'Toinen puoliaika. Tilanne päivittyy noin 5 minuutin välein.',
        'Ottelu on ohi, ja lopputulos jää näkyviin noin puoleksi tunniksi.',
        'Sitten vuorossa on seuraava ottelusi, ja sen yläpuolella on edellinen tulos.'
      ]
    },
    steps: {
      title: 'Käyttöön 4 vaiheessa',
      install: {
        title: 'Asenna',
        text: 'Molemmat painikkeet avaavat Connect IQ -kaupan, ja saat kummastakin saman kellotaulun. Ilmainen kokeiluversio on saatavilla harvempiin kelloihin. Jos omaasi ei löydy, käytä toista painiketta. Odota sitten, että kello synkronoituu.',
        then: 'Jos se ei vielä näy kellossa, valitse se siellä:',
        alt: 'Kellotaulu asennetaan puhelimessa. Sitten kello synkronoituu ja saa sen.'
      },
      code: {
        title: 'Hanki koodi',
        text: 'Ensimmäisellä kerralla kello näyttää 5-merkkisen koodin. Pidä puhelin lähellä, yhteydessä sekä kelloon että internetiin. Tähän voi mennä muutama minuutti.',
        alt: 'Kello odottaa koodia ja näyttää sen sitten: ZA8MG.'
      },
      teams: {
        title: 'Valitse joukkueet',
        text: 'Avaa {page} puhelimella tai tietokoneella, kirjoita koodi ja merkitse joukkueet, joita seuraat. Jos kaksi niistä pelaa samaan aikaan, kello näyttää sen, joka on luettelossasi ylempänä, joten järjestä ne haluamallasi tavalla.',
        note: 'Haluatko vaihtaa joukkueita myöhemmin? Avaa sama sivu ja kirjoita sama koodi. Jos koodi ei ole enää tallessa, se löytyy sovelluksen asetuksista.',
        alt: 'Sivulle kirjoitetaan koodi, kaksi joukkuetta merkitään ja järjestetään, ja valmista tuli.'
      },
      go: {
        title: 'Valmista',
        text: 'Muutaman minuutin kuluessa kello näyttää seuraavan ottelun. Ottelupäivinä näkymä vaihtuu itsestään, joten sinun ei tarvitse avata tai käynnistää mitään.',
        note: 'Tiedot tulevat puhelimen kautta, joten pidä se lähellä ja verkossa.',
        alt: 'Kellon koodin tilalle tulee seuraava ottelu: Harbor vastaan Oakvale, tänään kello 16:00.'
      }
    },
    parts: {
      title: 'Mitä näytöllä on',
      alt: 'Kello, jossa on Football Matches -kellotaulu ottelun aikana, ja kaikki, mitä se näyttää.',
      date: ['Päivämäärä ja kellonaika', 'Voit lisätä sekunnit asetuksissa.'],
      data: ['Kaksi omaa lukuasi', 'Syke ja akku, kunnes valitset muut asetuksissa.'],
      tag: ['Mitä nyt tapahtuu', '{live}, kun ottelu on käynnissä. Viimeisen puolen tunnin aikana ennen ottelua siinä lukee {soon}.'],
      minute: ['Minuutti', 'Kuinka pitkällä ottelu on tai kuinka kauan sen alkuun on. Kohta on tyhjä, kun virallista minuuttia ei ole, kuten puoliajalla.'],
      state: ['Kilpailu', 'Ja ottelun vaihe. Ennen ottelua tässä on sen alkamisaika ja ottelun jälkeen {end}.'],
      score: ['Tilanne', 'Kotijoukkue on vasemmalla.'],
      goal: ['Viimeisin maali', 'Kuka teki maalin ja milloin, jos se on tiedossa.']
    }
  },
  'route-silhouette': {
    title: 'Miten Route Silhouettea käytetään?',
    intro: 'Lähde juoksemaan, pyöräilemään tai vaeltamaan, niin reittisi piirros ilmestyy kellotauluun matkan, vauhdin ja ajan kanssa. Se tulee Stravasta, aivan itsestään.',
    also: 'Versioita on kaksi, ilmainen ja Premium. Ne otetaan käyttöön samalla tavalla, joten tämä vastaus koskee molempia.',
    race: {
      label: 'Esimerkki: suorituksesta kellotauluun',
      alt: 'Kello, jossa on Route Silhouette: reitin piirros punaisena, 8.20 km, vauhti 5:30 ja aika 45.06.',
      slider: 'Esimerkki',
      says: [
        'Lähde matkaan tavalliseen tapaan ja tallenna suorituksesi.',
        'Kun tallennus on valmis, suoritus siirtyy Stravaan.',
        'Kello etsii sen itsestään. Yleensä siihen menee muutama minuutti, enintään tunti.',
        'Siinä se on: reittisi matkan, vauhdin ja ajan kanssa.'
      ]
    },
    versions: {
      title: 'Ilmainen vai Premium?',
      free: ['Ilmainen', [
        'Reittisi sekä matka, vauhti tai nopeus ja aika.',
        'Yksi asettelu, ja valitset värit itse.'
      ]],
      premium: ['Premium', [
        'Kolme asettelua, taustakuvalla tai ilman.',
        'Enemmän näytettävää: syke, akku, askeleet, seuraava vuorovesi ja muita päiväsi lukuja.',
        'Valitset, mikä suoritus näytöllä pysyy ja mitä siitä näet.'
      ]],
      note: 'Ne ovat kaksi eri sovellusta. Jos vaihdat toisesta toiseen, hanki uudessa koodi ja yhdistä Strava uudelleen.'
    },
    steps: {
      title: 'Käyttöön 4 vaiheessa',
      install: {
        title: 'Asenna',
        text: 'Ensimmäinen painike on ilmainen versio. Kahdesta muusta saat saman Premiumin. Jos kelloasi ei löydy ilmaisen kokeilun takaa, käytä viimeistä. Odota sitten, että kello synkronoituu.',
        then: 'Jos se ei vielä näy kellossa, valitse se siellä:',
        free: 'Ilmainen versio.',
        trial: 'Premium. {h} tuntia ilmaiseksi. Sen jälkeen päätät itse.',
        buy: 'Premium. Garminin virallisella maksutavalla.',
        alt: 'Kellotaulu asennetaan puhelimessa. Sitten kello synkronoituu ja saa sen.'
      },
      code: {
        title: 'Hanki koodi',
        text: 'Ensimmäisellä kerralla kello pyytää koodin ja näyttää sen 5 minuutin kuluessa. Siinä on 4 merkkiä. Pidä puhelin lähellä ja verkossa.',
        note: 'Koodi on voimassa tunnin. Sen jälkeen kello näyttää uuden, joten käytä aina koodia, joka on näytöllä.',
        alt: 'Kello odottaa koodia ja näyttää sen sitten: K7P2.'
      },
      strava: {
        title: 'Yhdistä Strava',
        text: 'Avaa {page} puhelimella tai tietokoneella, kirjoita koodi ja napauta <b>Next</b>. Kirjaudu Stravaan, jätä ruudut valituiksi ja anna lupa. Kaikki on valmista, kun näet tekstin <b>Paired Successfully</b>.',
        note: 'Suoritustesi täytyy siirtyä Stravaan itsestään. Jos ne eivät vielä tee niin, yhdistä ensin Strava Garmin Connect -sovelluksessa.',
        alt: 'Sivulle kirjoitetaan koodi. Sitten Strava pyytää luvan, ja kello on yhdistetty.'
      },
      go: {
        title: 'Odota reittiäsi',
        text: 'Viimeisin GPS:n kanssa tehty suorituksesi ilmestyy noin 10 minuutissa. Sen jälkeen jokainen uusi tulee itsestään, yleensä muutamassa minuutissa ja aina noin tunnin kuluessa.',
        alt: 'Kellotaulu vielä ilman tietoja ja sitten reitin kanssa, 8.20 km, vauhti 5:30 ja aika 45.06.'
      }
    },
    parts: {
      title: 'Mitä näytöllä on',
      alt: 'Kello, jossa on Route Silhouetten ilmainen versio, ja kaikki, mitä se näyttää.',
      route: ['Reittisi', 'Piirros viimeisimmästä suorituksestasi, jossa on kartta.'],
      dist: ['Matka', 'Kilometreinä tai maileina.'],
      pace: ['Vauhti', 'Keskiarvosi. Voit näyttää sen sijaan nopeuden.'],
      time: ['Aika', 'Kuinka kauan olit liikkeessä, minuutteina ja sekunteina. Tuntien kanssa se näyttää tältä: 1:00.40.'],
      clock: ['Kellonaika ja päivämäärä', 'Sekunnit tulevat näkyviin, kun nostat ranteesi.'],
      note: 'Tämä on ilmainen versio. Premium näyttää samat tiedot ja enemmänkin valitsemassasi asettelussa.'
    },
    trouble: {
      title: 'Jos reitti ei näy tai se viipyy liian kauan',
      intro: 'Käy kohdat läpi yksi kerrallaan, helpoimmasta alkaen.',
      list: {
        map: ['Onko suoritus Stravassa, kartan kanssa?', 'Kello hakee sen sieltä. Kartattomassa suorituksessa, esimerkiksi juoksumatolla, ei ole reittiä, joten kellossa pysyy viimeisin suoritus, jossa reitti oli.'],
        phone: ['Onko puhelin lähellä?', 'Kello etsii reittiä puhelimen kautta ja vain silloin, kun käytät Route Silhouettea kellotauluna. Tarkista, että kello on yhdistetty ja puhelin on verkossa.'],
        hour: ['Onko kulunut tunti?', 'Yleensä siihen menee muutama minuutti, mutta se voi kestää niinkin kauan.'],
        activity: ['Onko Premium asetettu seuraamaan suorituksiasi?', 'Asetuksissa kohdan <b>{activity}</b> täytyy olla <b>{latest}</b>. Muuten näytöllä pysyy valitsemasi suoritus.'],
        code: ['Näkyykö kellossa 4-merkkinen koodi?', 'Silloin Stravaa ei ole yhdistetty. Avaa {page}, kirjoita koodi, joka näkyy näytöllä nyt, ja jätä Stravassa ruudut valituiksi.'],
        stopped: ['Toimiko se ensin ja lakkasi sitten?', 'Avaa {page} ja napauta <b>Reconnect with Strava</b>. Et tarvitse siihen koodia. Jos kello näyttää uuden, kirjoita se sinne.'],
        kzl: ['Pyytääkö se koodia osoitteesta kzl.io?', 'Se on eri koodi: Premiumin ilmainen kokeilusi on päättynyt. Katso, [miten oston tai kokeilun ongelmat ratkaistaan](#purchase-and-trial).'],
        help: ['Eikö vieläkään?', 'Kirjoita minulle. Valitse sovelluksen sivulla Connect IQ -kaupassa ongelman ilmoittaminen ja kirjoita, mikä kello sinulla on.']
      }
    }
  },
  'which-data-field': {
    title: 'Mitä tietokenttää minun kannattaa käyttää?',
    has: 'Mihin kukin on tarkoitettu, rinnakkain',
    intro: 'Aloita siitä, mitä haluat tietää suorituksen aikana. Ne kaikki toimivat kaikessa, missä mitataan matkaa, eivät vain juoksussa.',
    free: 'Ilmainen',
    when: 'Käytä sitä, kun',
    how: 'Käyttöohje',
    groups: {
      finish: 'Milloin olen maalissa?',
      pace: 'Kuinka kovaa minun täytyy mennä?',
      fans: 'Voivatko muut seurata minua?'
    },
    apps: {
      'live-time-predictor': ['Loppuaikasi jopa 5 matkalla yhtä aikaa, jos pidät keskivauhtisi.', 'sinulla ei ole tavoiteaikaa ja haluat vain nähdä, mihin päivän vauhti riittää.'],
      'live-predictor-premium': ['Sama ja lisäksi se, kuinka pitkälle pääset tietyssä ajassa. Näytöllä voi olla nopeus ja tämänhetkinen vauhtisi.', 'tavoitteesi on aika, kuten 12 minuutin testi tai tunnin pyörälenkki, tai haluat nämä lisät.'],
      pacer: ['Yksi matka ja yksi tavoiteaika. Se näyttää tästä eteenpäin tarvittavan vauhdin ja sen, kuinka paljon edellä tai jäljessä olet.', 'sinulla on yksi tavoite: päästä maaliin tietyssä ajassa.'],
      'split-pacer-pro': ['Lopputavoite ja enintään 4 välitavoitetta matkan varrelle, kullekin oma aika tai vauhti.', 'vauhtisi vaihtelee matkan aikana, esimerkiksi mäkisellä reitillä, tai sinulla on suunnitelma joka osuudelle.'],
      'live-pace-speed-calculator': ['Enintään 5 tavoitetta rinnakkain ja vauhti, jonka kukin vaatii. Näet yhdellä silmäyksellä, mihin niistä vauhtisi riittää.', 'sinulla on mielessä useampi tavoite, kuten varma aika ja unelma-aika.'],
      tracker: ['Sivu, jolta jokainen koodisi saanut näkee matkasi, aikasi ja vauhtisi 5 minuutin välein.', 'perheesi ja ystäväsi haluavat seurata suoritustasi kauempaa.']
    },
    notes: { finish: 'Live Predictor Premium tekee kaiken, minkä Live Time Predictorkin, joten tarvitset vain toisen niistä.' }
  },
  settings: {
    title: 'Mitä kukin asetus tekee',
    intro: 'Avaa {name} puhelimen Connect IQ -sovelluksessa ja napauta <b>Asetukset</b>. Tässä ne ovat samassa järjestyksessä oletusarvoineen. Muutos tulee voimaan, kun avaat suorituksen kellossa seuraavan kerran.',
    faceIntro: 'Avaa {name} puhelimen Connect IQ -sovelluksessa ja napauta <b>Asetukset</b>. Useimmissa kelloissa voit muuttaa niitä myös suoraan kellossa: paina MENU-painiketta pitkään, valitse <b>{face}</b>, paina START ja valitse sitten <b>{customize}</b>. Tässä ne ovat samassa järjestyksessä oletusarvoineen.',
    on: 'Käytössä',
    off: 'Ei käytössä',
    upTo: { 3: 'Sama koskee kohtia 2 ja 3.', 4: 'Sama koskee kohtia 2, 3 ja 4.', 5: 'Sama koskee kohtia 2, 3, 4 ja 5.' },
    drink: 'Juo',
    same: {
      unit: 'Miten kello näyttää, kuinka kovaa etenet.',
      invert: 'Mustaa valkoisella eikä valkoista mustalla.',
      heart: 'Värillinen kaari näytön ympärillä: sykkeesi ja sykealueesi. Se on vain pyöreissä värinäytöissä.',
      window: 'Tämänhetkinen vauhtisi on viime sekuntien keskiarvo, ja tässä valitset, monenko sekunnin. Useampi sekunti tekee siitä tasaisemman, harvempi saa sen reagoimaan nopeammin.',
      rotate: 'Tästä on apua, kun tavoitteita on enemmän kuin näytölle mahtuu. Kun olet saavuttanut kaikki näkyvissä olevat, ensimmäinen antaa tilaa luettelosi seuraavalle.',
      count: 'Montako näet yhtä aikaa. Kun niitä on vähemmän, luvut ovat suurempia.',
      alert: 'Kello värisee ja näyttää viestin tasaisin välein, esimerkiksi muistuttaakseen juomisesta. Näitä voi olla enintään 3.',
      message: 'Muistutuksen teksti. Se näkyy sanan {time} vieressä, joten pidä se lyhyenä.',
      each: 'Tarkoittaako seuraava luku minuutteja vai metrejä.',
      every: 'Kuinka usein muistutus toistuu. Minuutteina 15 on 15 minuutin välein. Metreinä 5000 on 5 kilometrin välein.',
      lasts: 'Montako sekuntia viesti pysyy näytöllä.'
    },
    pacer: {
      distance: 'Kuinka pitkä matka on, metreinä. 10 km on 10000.',
      time: 'Tavoiteaikasi. 50 minuuttia on 0, 50 ja 0.',
      swap: 'Keskivauhtisi ja tämänhetkinen vauhtisi näkyvät vuorotellen. Tässä valitset, montako sekuntia kumpikin näkyy.',
      summary: 'Kun tallennat suorituksen, Garmin Connect säilyttää sen mukana tavoitteesi, loppuaikasi ja keskivauhtisi.',
      laps: 'Tästä on apua, kun kello ja reitin kyltit eivät täsmää. Paina Lap-painiketta kyltin kohdalla, niin matkasi nousee seuraavaan täyteen kierrokseen. Poista automaattiset kierrokset käytöstä suorituksen asetuksista, sillä muuten ne tekevät saman.',
      near: 'Kun tämäkin on käytössä, Lap-painike vie lähimpään täyteen kierrokseen, ylös- tai alaspäin. Siitä on apua, kun kello ehtii perille ennen kylttiä.',
      lap: 'Kuinka kaukana kyltit ovat toisistaan. 1000 tarkoittaa kylttiä joka kilometrillä.',
      countdown: 'Näyttää jäljellä olevan matkan sijasta, kuinka paljon tavoiteaikaasi on jäljellä.',
      note: 'Joissakin kelloissa asetuksia on vähemmän. Vanhimmissa on vain matka ja aika.'
    },
    'split-pacer-pro': {
      distance: 'Kuinka pitkä matka on, metreinä. 10 km on 10000.',
      usePace: 'Miten annat lopputavoitteen. Ei käytössä: alla oleva aika. Käytössä: vauhti.',
      time: 'Tavoiteaikasi, kun tavoitteena on aika. 50 minuuttia on 0, 50 ja 0.',
      pace: 'Keskivauhtisi kilometriä kohti lähdöstä maaliin, kun tavoitteena on vauhti.',
      count: 'Montako välitavoitetta haluat matkalle ennen maalia. Luvulla 0 on vain lopputavoite. Joissakin kelloissa niitä voi olla enintään 2.',
      split: 'Kuinka kaukana lähdöstä välitavoite on, metreinä. Laita lähin ensimmäiseksi.',
      splitUsePace: 'Miten annat tämän välitavoitteen. Ei käytössä: aikana. Käytössä: vauhtina.',
      splitGoal: 'Milloin haluat olla siellä, aina lähdöstä laskettuna: aika tai keskivauhti. Vain yllä valitsemasi on voimassa.'
    },
    'live-time-predictor': {
      record: 'Garmin Connect saa jokaisesta ennusteesta kaavion lähdöstä maaliin. Ota tämä käyttöön, jos haluat säilyttää vain loppuaikasi.',
      distance: 'Missä kohdassa haluat tietää loppuaikasi, metreinä. 10 km on 10000. Etkö käytä kaikkia viittä? Jätä muut ennalleen.',
      rotate: 'Tästä on apua, kun matkoja on enemmän kuin näytölle mahtuu. Kun olet saavuttanut kaikki näkyvissä olevat, ensimmäinen antaa tilaa luettelosi seuraavalle.'
    },
    tracker: {
      id: 'Koodi, jonka jaat, sama kuin kellossa. Jos siinä lukee <b>undefined</b>, avaa kerran suoritus, jossa on Tracker, ja palaa tänne.',
      newId: 'Seuraava suorituksesi saa uuden Track ID:n. Sitten tämä poistuu itsestään käytöstä, joten uusi jää voimaan.'
    },
    'live-predictor-premium': {
      record: 'Garmin Connect saa jokaisesta ennusteesta kaavion lähdöstä maaliin. Ota tämä käyttöön, jos haluat säilyttää vain lopputuloksesi.',
      useTime: 'Mikä tämä tavoite on. Ei käytössä: se on matka, ja näet, milloin olet siellä. Käytössä: se on aika, ja näet, kuinka pitkälle pääset.',
      distance: 'Tavoite, kun se on matka. Se annetaan metreinä, joten 10 km on 10000.',
      time: 'Tavoite, kun se on aika. Puoli tuntia on 0, 30 ja 0.',
      window: 'Tämänhetkinen vauhtisi on viime sekuntien keskiarvo, ja tässä valitset, monenko sekunnin. Sen mukaan vauhtisi muuttuu vihreäksi tai punaiseksi. Useampi sekunti tekee siitä tasaisemman, harvempi saa sen reagoimaan nopeammin.',
      after: 'Montako sekuntia kuluu ennen kuin Garmin Connectin kaaviot alkavat. Oletusarvo on 10 tai 60 sen mukaan, kumpaa kaupan painiketta käytit.',
      mode: 'Mitä näet vauhtinasi: keskiarvosi ({avg}), tämänhetkisen vauhtisi ({now}) vai molemmat vuorotellen.',
      swap: 'Kun molemmat näkyvät vuorotellen, montako sekuntia kumpikin näkyy.',
      noTotal: 'Garmin Connect saa myös kaavion, jossa ovat aikasi ja matkasi yhdessä. Ota tämä käyttöön, jos haluat jättää sen pois.',
      nothing: 'Garmin Connectiin ei lähetetä mitään. Kellossa kaikki toimii samoin kuin ennen.',
      note: 'Joissakin kelloissa asetuksia on vähemmän: enintään 3 tavoitetta eikä muistutuksia.'
    },
    'football-matches': {
      code: 'Koodi, jonka kello näytti ensimmäisellä kerralla. Sen avulla voit vaihtaa joukkueita milloin vain osoitteessa {page}. Itse koodia ei voi muuttaa.',
      competition: 'Sarja tai cup, sekä seuraavassa että käynnissä olevassa ottelussa.',
      venue: 'Seuraavan ottelun stadion, kun se on tiedossa.',
      kickoff: 'Milloin seuraava ottelusi alkaa.',
      teams: 'Joukkueiden nimet kokonaan. Kun poistat tämän käytöstä, näet vain niiden kolmen kirjaimen lyhenteet.',
      seconds: 'Näyttää sekunnit kellonajan vieressä niin kauan kuin katsot kelloa.',
      format: 'Kellon oman asetuksen mukaan tai aina 24 tunnin aika tai AM ja PM.',
      previous: 'Edellinen tulos pysyy näytöllä seuraavan ottelun yläpuolella.',
      sides: 'Kaksi lukua päivämäärän alla. Valitse askeleet, kalorit, sää, seuraava vuorovesi tai jokin muu. Luettelo riippuu siitä, mitä kellosi mittaa.',
      note: 'Pienillä näytöillä on vähemmän tilaa, joten joissakin kelloissa ei ole kokonaisia nimiä tai edellistä ottelua.'
    },
    'route-silhouette': {
      title: 'Mitä kukin ilmaisen version asetus tekee',
      premium: 'Tässä ei ole mitään asetettavaa. Se on Premium-version osoite kaupassa.',
      seconds: 'Näyttää sekunnit kellonajan vieressä niin kauan kuin katsot kelloa.',
      background: 'Taustaväri kaiken takana.',
      numbers: 'Kellonajan, päivämäärän ja lukujen väri.',
      route: 'Piirroksen väri.',
      units: 'Ovatko matka, vauhti ja nopeus kilometreinä vai maileina.',
      show: 'Kumman näet suorituksen ajan vieressä.'
    },
    'premium-route-silhouette': {
      title: 'Mitä kukin Premiumin asetus tekee',
      layout: 'Miten näyttö on järjestetty.',
      activity: 'Minkä suorituksen näet: aina viimeisimmän, sen, joka näytöllä on nyt, tai linkillä valitsemasi.',
      link: 'Valitsemasi suorituksen osoite edellistä kohtaa varten. Liitä linkki johonkin omaan Strava-suoritukseesi. Tämä onnistuu vain puhelimessa.',
      fields: 'Mitä kukin reitin vieressä oleva luku näyttää. Se voi liittyä suoritukseen, kuten matka, vauhti ja aika, tai päivääsi, kuten askeleet, syke ja seuraava vuorovesi.',
      bottom: 'Alareunan kolme lukua, samasta luettelosta. Jos haluat jättää jonkin pois, valitse <b>{none}</b>.',
      separators: 'Ohuet viivat näytön osien välissä.',
      show: 'Kumman näet siellä, missä lukee <b>{paceSpeed}</b>.',
      seconds: 'Näyttää sekunnit kellonajan vieressä niin kauan kuin katsot kelloa.',
      always: 'Mitä jää näkyviin, kun näyttö himmenee, kelloissa, joiden näyttö on aina päällä. Kellonaika näkyy aina.',
      route: 'Piirroksen väri.',
      numbers: 'Kellonajan ja lukujen väri.',
      labels: 'Pienten sanojen, kuten {body}, ja yksiköiden väri.',
      accent: 'Yksityiskohtien, kuten päivämäärän, väri.',
      low: 'Kelloille, joissa ei ole AMOLED-näyttöä. Kun et katso kelloa, voit pitää näkyvissä koko kellotaulun tai vain reitin ja kellonajan.',
      background: 'Kuva kaiken takana. Ne, joiden nimi alkaa sanalla Auto, vaihtuvat päivän ja yön välillä auringon mukaan.',
      note: 'Joissakin kelloissa asetuksia on vähemmän. Esimerkiksi kuvat vaativat kellon, jossa on enemmän muistia.'
    },
    'live-pace-speed-calculator': {
      count: 'Montako tavoitetta näet yhtä aikaa. Kun niitä on vähemmän, luvut ovat suurempia. Oletusarvo on 3 tai 5 sen mukaan, kumpaa kaupan painiketta käytit.',
      goal: 'Tavoite on matka metreinä ja aika, jossa haluat sen kulkea.',
      rotate: 'Tästä on apua, kun tavoitteita on enemmän kuin näytölle mahtuu. Kun kaikki näkyvissä olevat on käyty loppuun, ensimmäinen antaa tilaa luettelosi seuraavalle.',
      window: 'Tämänhetkinen vauhtisi on viime sekuntien keskiarvo, ja tässä valitset, monenko sekunnin. Sen mukaan tavoite muuttuu valkoiseksi tai punaiseksi. Useampi sekunti tekee siitä tasaisemman, harvempi saa sen reagoimaan nopeammin.',
      swap: 'Montako sekuntia kumpikin näkyy, kun kaksi vuorottelee: keskivauhtisi ja tämänhetkinen vauhtisi tai tavoitteen matka ja aika.'
    }
  }
};
