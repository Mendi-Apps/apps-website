/* The words of /faq/fi/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Usein kysyttyä',
    description: 'Näin käytät M. Mendelsonin Garmin-sovelluksia, vaihe vaiheelta ja kuvien kera.'
  },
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
  }
};
