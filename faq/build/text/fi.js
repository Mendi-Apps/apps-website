/* The words of /faq/fi/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Usein kysyttyä',
    description: 'Näin käytät M. Mendelsonin Garmin-sovelluksia, vaihe vaiheelta ja kuvien kera.'
  },
  top: { pick: 'Valitse kysymys, niin vastaus avautuu heti sen alle.' },
  controls: { play: 'Toista', pause: 'Tauko', again: 'Aloita alusta', distance: 'Kuljettu matka' },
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
        text: 'Molemmat painikkeet avaavat Connect IQ -kaupan, ja saat kummastakin saman Pacerin, joten valitse kumpi vain. Odota sitten, että kello synkronoituu.',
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
      hr: ['Värillinen kaari', 'Sykkeesi ja sykealueesi pyöreissä kelloissa, joissa on värinäyttö. Voit poistaa kaaren käytöstä asetuksissa.']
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
  }
};
