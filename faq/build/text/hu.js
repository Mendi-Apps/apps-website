/* The words of /faq/hu/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Gyakori kérdések',
    description: 'Így használhatja M. Mendelson Garmin-alkalmazásait, lépésről lépésre, képekkel.'
  },
  top: { pick: 'Válasszon egy kérdést, és a válasz rögtön megjelenik alatta.' },
  controls: { play: 'Lejátszás', pause: 'Szünet', again: 'Újrakezdés', distance: 'Megtett táv' },
  groups: { apps: 'Összes alkalmazás', 'watch-faces': 'Óralapok', 'data-fields': 'Adatmezők' },
  general: {
    'not-showing': {
      title: 'Telepítettem egy alkalmazást, de nem jelenik meg az órámon. Mit tegyek?',
      has: 'Számlapok, adatmezők és az „IQ!” felirat a kijelzőn',
      intro: 'A telepítéstől még nem kerül ki a képernyőre. Először el kell jutnia az órára, utána pedig ki kell választania, hol szeretné használni.',
      cards: {
        sync: {
          title: 'Megérkezett már az órára?',
          text: 'Az alkalmazás a következő szinkronizálásra vár. Tartsa az óráját a telefon közelében, nyissa meg a Connect IQ alkalmazást, koppintson az órájára, majd a számlapok vagy az adatmezők listájára. Az alkalmazásnak szerepelnie kell a listán.',
          note: 'Több órája is van? Ellenőrizze, hogy ott a megfelelő van-e kiválasztva.',
          alt: 'A telefonon települ az alkalmazás. Ezután az óra szinkronizál, és megkapja.'
        },
        face: {
          title: 'Számlap: válassza ki',
          text: 'Csak akkor jelenik meg, ha kiválasztja az óra számlapjának. Például a Route Silhouette esetében:',
          note: 'Egyes órákra csak néhány számlap fér fel, ezért lehet, hogy előbb el kell távolítania egyet.',
          alt: 'Az órán: tartsa lenyomva a MENU gombot, nyissa meg a Számlap menüpontot, lépjen a Route Silhouette számlapra, és válassza az Alkalmazás lehetőséget.'
        },
        field: {
          title: 'Adatmező: adjon neki képernyőt',
          text: 'Ez nem olyan alkalmazás, amelyet meg kell nyitni. Egy tevékenységen belül, egy Ön által hozzáadott képernyőn jelenik meg. Például a Pacer esetében:',
          note: 'A Garmin egyszerre legfeljebb 2 Connect IQ adatmezőt enged használni.',
          alt: 'Az órán: tartsa lenyomva a MENU gombot, nyissa meg egy tevékenység beállításait, adjon hozzá egy 1 mezős adatképernyőt, és válassza ki a Pacert.'
        },
        iq: {
          title: 'Az „IQ!” látszik',
          text: 'A Garmin ezt akkor jeleníti meg, ha az óra frissítésre vár, vagy ha valami hiba történt az alkalmazásban. Frissítse az óráját. Ha a felirat nem tűnik el, távolítsa el az alkalmazást a Connect IQ alkalmazásban, szinkronizáljon, telepítse újra, és szinkronizáljon még egyszer.',
          note: 'Visszatért? Jelezze nekem: az alkalmazás oldalán, a Connect IQ áruházban válassza a hibabejelentés lehetőséget, és írja meg, milyen órája van.',
          alt: 'Az órán az IQ! felirat látszik. Frissítés után megjelenik a számlap.'
        }
      },
      list: {
        empty: ['Ott van, de útvonal vagy meccs nélkül', 'Az órát még össze kell kapcsolni a Stravával vagy a csapataival. Nézze meg, [mit tegyen a Route Silhouette esetében](#route-silhouette-trouble), és [mit a Football Matches esetében](#football-matches-code).'],
        asks: ['Ott van, de egy kzl.io-kódot kér', 'Lejárt az ingyenes próbaidő. Nézze meg, [mit tehet, ha gondja van a vásárlással vagy a próbaidővel](#purchase-and-trial).']
      }
    },
    'look-and-options': {
      title: 'Hogyan módosíthatom egy alkalmazás megjelenését és beállításait?',
      has: 'A telefonján vagy közvetlenül az órán',
      intro: 'A telefonján mindig megteheti. Számlapok esetében a legtöbb órán közvetlenül az órán is.',
      start: 'START',
      customize: 'Csúszkás ikon',
      cards: {
        phone: {
          title: 'A telefonján',
          text: 'A Connect IQ alkalmazásban koppintson az órájára, majd a számlapok vagy az adatmezők listájára. Válassza ki az alkalmazást, koppintson a <b>Beállítások</b> gombra, módosítsa, amit szeretne, majd mentse el.',
          alt: 'A telefonon az útvonal színe pirosról fehérre vált. Ezután az órán is megváltozik.'
        },
        watch: {
          title: 'Közvetlenül az órán',
          text: 'Csak számlapoknál működik, a legtöbb órán:',
          note: 'Ha ott nem lát ilyen lehetőséget, használja a telefonját.',
          alt: 'Az órán: tartsa lenyomva a MENU gombot, nyissa meg a Számlap menüpontot, nyomja meg a START gombot, válassza a csúszkás ikont, és állítsa az útvonal színét fehérre.'
        }
      },
      list: {
        same: ['Módosítottam, de nem történt semmi', 'Mielőtt kilép a beállításokból, mentse el a módosítást, és tartsa a telefont az óra közelében. Az adatmező akkor változik meg, amikor legközelebb megnyitja a tevékenységet.'],
        each: ['Mire valók az egyes beállítások?', 'Ezt az egyes alkalmazásokról szóló válaszok végén találja, sorban egymás után:']
      }
    },
    'trial-or-not': {
      title: 'Melyik gombot válasszam az áruházhoz: „{try}” vagy „{gpay}”?',
      has: 'Ingyenes próbaidővel (Kiezel Pay) vagy anélkül (Garmin Pay)',
      intro: 'Mindkettővel ugyanazt az alkalmazást kapja, és csak egyszer fizet, előfizetés nélkül. Csak az a különbség, hogy ki intézi a fizetést: a Kiezel Pay vagy a Garmin.',
      list: {
        trial: ['Ingyenes próbaidő', '{h} óra. Utána Ön dönt.', 'Nincs. Kifizeti, és az alkalmazás az Öné.'],
        where: ['Hol kell fizetni', 'A [kzl.io/code](https://kzl.io/code) oldalon, telefonon vagy számítógépen. Az ott beírandó kódot az órája mutatja.', 'Magában a Connect IQ áruházban, a Garmin-fiókjával.'],
        ways: ['Fizetési módok', 'Bankkártya és PayPal, valamint országtól függően más lehetőségek is. Itt nagyobb a választék.', 'Visa, Mastercard, American Express és Discover, azokban az országokban, ahol a Garmin alkalmazásokat árul.'],
        memory: ['Kevés memóriával rendelkező órák', 'Az alkalmazásban benne van a licencet kezelő rész is, és ez memóriát foglal. Ezért az ilyen órákon kicsit egyszerűbb lehet, vagy így nem érhető el.', 'A licencet az áruház kezeli, így a teljes memória az alkalmazásé. Ezért érhető el néhány órával többön.'],
        again: ['Újratelepítés', 'Nem kell még egyszer fizetnie. Oldja fel a [kzl.io/unlock](https://kzl.io/unlock) oldalon azzal az e-mail-címmel, amellyel fizetett.', 'Nem kell még egyszer fizetnie. A Garmin-fiókjában lévő összes kompatibilis órán működik.'],
        back: ['Pénzvisszatérítés', '30 napon belül, a [Kiezel Pay ügyfélszolgálatán](https://kiezelpay.com/contact).', '48 órán belül, a Connect IQ alkalmazásban.']
      },
      notes: [
        'A Garmin Pay annak a tárcának is a neve, amellyel az üzletekben az órával lehet fizetni. Alkalmazás vásárlásához nincs szükség rá az órán.',
        'Még mindig bizonytalan? Válassza azt, amelyik kényelmesebb: az alkalmazás ugyanaz. Ha az órája nem szerepel az egyik oldalon, próbálja meg a másikat. Ha pedig már megvette, nézze meg, [mit tehet, ha gondja van a vásárlással vagy a próbaidővel](#purchase-and-trial).'
      ]
    },
    'purchase-and-trial': {
      title: 'Mit tegyek, ha gondom van a vásárlással vagy az ingyenes próbaidővel?',
      has: 'Kódok, fizetések, bizonylatok és visszatérítések',
      intro: 'Keresse meg, mi történik Önnel. Néhány válasz attól függ, melyik gombot használta az áruházhoz: a „{try}” a Kiezel Payt, a „{gpay}” a Garmint jelenti.',
      list: {
        over: ['Az órám egy kzl.io-kódot mutat', 'Letelt a {h} ingyenes óra. Ha meg szeretné tartani az alkalmazást, nyissa meg a [kzl.io/code](https://kzl.io/code) oldalt, írja be az órán látható kódot, és fizessen ott. Az óra maradjon kapcsolatban a telefonnal, és az alkalmazás 5 percen belül magától feloldódik. Nem kéri? Egyszerűen távolítsa el. Automatikus terhelés soha nincs.'],
        expired: ['Nem működik a kód', 'Minden kód egy óráig érvényes. Indítsa újra az órát, hogy újat kapjon, és ellenőrizze, hogy azt írta-e be, amelyik most látszik a kijelzőn.'],
        other: ['Inkább a másik módon fizetnék', 'Telepítse újra az alkalmazást az áruház másik gombjával, és távolítsa el az elsőt. Itt [összehasonlíthatja a kettőt](#trial-or-not).'],
        paid: ['Már fizettem, mégis kódot kér', 'Nyissa meg a [kzl.io/unlock](https://kzl.io/unlock) oldalt, és írja be az órán látható kódot, valamint azt az e-mail-címet, amellyel fizetett. Ugyanannak a címnek kell lennie. Alkalmazáscsomagot (bundle) vett? Nézze meg, [hogyan oldhatja fel a csomag alkalmazásait](#bundle).'],
        none: ['Az áruházban fizettem, és nem kaptam kódot', 'Nincs is rá szükség. A „{gpay}” gombbal az alkalmazás eleve feloldva érkezik. Ha a Route Silhouette vagy a Football Matches mutat kódot, annak nincs köze a fizetéshez: [a Strava összekapcsolásához](#route-silhouette-strava) vagy [a csapatai kiválasztásához](#football-matches-teams) kell.'],
        receipt: ['Egy régebbi vásárlást vagy annak bizonylatát keresem', 'A Kiezel Pay esetében itt találja: [kiezelpay.com/purchase-history](https://kiezelpay.com/purchase-history). A Garmin esetében nyissa meg a Connect IQ alkalmazást, koppintson a profilképére, majd nyissa meg a vásárlási előzményeket.'],
        back: ['Vissza szeretném kapni a pénzemet', 'A Kiezel Pay esetében írjon [az ügyfélszolgálatuknak](https://kiezelpay.com/contact) 30 napon belül. A Garmin esetében 48 órája van: a Connect IQ alkalmazás vásárlási előzményeiben válassza ki az alkalmazást, jelentse be a problémát, és kérjen visszatérítést.'],
        free: ['Mely alkalmazások ingyenesek?', '{free}. Ezekben nincs mit feloldani.']
      }
    },
    bundle: {
      title: 'Megvettem egy alkalmazáscsomagot (bundle), de az órám még mindig vásárlást kér. Mit tegyek?',
      has: 'Így oldhatja fel az egyes alkalmazásokat a Kiezel Paynél fizetett vásárlásával',
      intro: 'Nem kell többet fizetnie. A csomag minden alkalmazásához saját, {h} órás ingyenes próbaidő jár, és amikor ez lejár, az óra egy kódot mutat. Ekkor kell feloldania az alkalmazást, egyetlenegyszer, a már kifizetett vásárlásával.',
      cards: {
        code: {
          title: 'Nyissa meg az órán látható címet',
          text: 'Ez a [kzl.io/code](https://kzl.io/code). Nyissa meg telefonon vagy számítógépen.',
          alt: 'Lejár egy alkalmazás ingyenes próbaideje, és az óra a kzl.io/code címet és egy kódot mutat.'
        },
        choose: {
          title: 'Válassza az „Already Purchased” lehetőséget',
          text: 'Ne írja be a kódot ezen az első oldalon, mert az új vásárláshoz vezet. Koppintson az <b>Already Purchased</b> (már megvettem) feliratra.',
          alt: 'A telefonon az oldal kódot kér, és egy ujj az Already Purchased feliratra koppint.'
        },
        unlock: {
          title: 'Írja be az e-mail-címét és a kódot',
          text: 'Azt az e-mail-címet adja meg, amellyel a csomagot vette, és azt a kódot, amely most látszik az órán. Ezután koppintson az <b>Unlock</b> (feloldás) gombra.',
          alt: 'A telefonon ki van töltve az e-mail-cím és a kód, és egy ujj az Unlock gombra koppint.'
        },
        open: {
          title: 'Várja meg, amíg az alkalmazás feloldódik',
          text: 'Ez legfeljebb 5 percig tart. Az óra maradjon kapcsolatban a telefonnal, a telefon pedig az internettel.',
          note: 'Még mindig ott a kód? Ha adatmezőről van szó, lépjen ki a tevékenységből, és nyissa meg újra.',
          alt: 'A kód eltűnik az óra kijelzőjéről, és az alkalmazás visszatér.'
        }
      },
      list: {
        each: ['Ezt minden alkalmazással meg kell csinálnom?', 'Igen, mindegyikkel egyszer, amikor kéri. Az e-mail-cím mindig ugyanaz, a kód pedig az, amelyet az adott alkalmazás mutat. Ha a csomagjába a később megjelenő alkalmazásaim is beletartoznak, azokkal is ugyanígy megy.'],
        none: ['Az egyik alkalmazás nem mutat kódot', 'Akkor nincs teendője. Vagy még tart az ingyenes próbaideje, vagy már fel van oldva.'],
        expired: ['Az oldal nem fogadja el a kódot', 'Minden kód egy óráig érvényes. Indítsa újra az órát, és kap egy újat.'],
        email: ['Az oldal szerint nem vásároltam', 'Ellenőrizze, hogy erre az e-mail-címre érkezett-e a csomag bizonylata, és hogy ez az alkalmazás benne van-e. Ha minden rendben, írjon a [Kiezel Pay ügyfélszolgálatának](https://kiezelpay.com/contact).'],
        store: ['Az áruház már a telepítés előtt fizetést kér', 'Az a „{gpay}” változat, amelyért a Garminnak kell fizetni. Az Ön csomagja a Kiezel Paytől való: az alkalmazást a „{try}” gombbal telepítse.']
      }
    },
    internet: {
      title: 'Miért kér egy alkalmazás engedélyt az internet használatára?',
      has: 'Mire kell, és melyiknek nincs rá szüksége',
      intro: 'Mert olyasmire van szüksége, ami az órán nincs meg. A kapcsolat a telefonon keresztül jön létre, és csak három oka van.',
      list: {
        license: ['Hogy kezelje a licencét', 'Minden „{try}” gombbal telepített alkalmazásnak szüksége van rá, hogy mérje a próbaidőt, és feloldódjon, amikor fizet.'],
        data: ['Hogy kívülről hozzon valamit', 'Az útvonalát a Stravából, egy meccs állását vagy a következő dagályt egy számlapon. A Tracker az interneten keresztül mutatja meg a tevékenységét azoknak, akik követik Önt.'],
        usage: ['Hogy elküldjön egy rövid használati adatsort', 'Például azt, hogy milyen órán fut az alkalmazás. Nézze meg, [mit gyűjtünk](#usage-data).'],
        offline: ['Néhány egyáltalán nem kéri', 'A „{gpay}” gombbal ezek azok: {offline}.']
      }
    },
    'usage-data': {
      title: 'Gyűjtenek adatokat az alkalmazások arról, hogyan használom őket?',
      has: 'Mit gyűjtenek, és mit soha',
      intro: 'Igen, egy keveset: például az óra típusát és nyelvét, valamint a Garmin-profiljában szereplő születési évet és nemet. Soha nem a nevét, az e-mail-címét vagy a Garmin-fiókját. Az adatokat soha nem adjuk el, és hirdetésekhez sem használjuk. Az adatvédelmi szabályzat mindent elmagyaráz, azt is, hogyan kérheti a törlésüket.',
      read: 'Az adatvédelmi szabályzat elolvasása'
    }
  },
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
        text: 'Mindkét gomb a Connect IQ áruházat nyitja meg, és ugyanazt a Pacert kapja. Az ingyenes próbaverzió kevesebb órára érhető el, így ha az Öné nincs köztük, használja a másik gombot. Ezután várja meg, amíg az óra szinkronizál.',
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
      hr: ['A színes ív', 'A pulzusa és az aktuális pulzuszónája, a legtöbb színes kijelzős, kerek órán. A beállításokban kikapcsolhatja.']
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
  },
  'live-time-predictor': {
    title: 'Hogyan használható a Live Time Predictor?',
    intro: 'Egyszerre akár 5 távon mutatja a várható végső idejét, még útközben. Rekord lesz a mai? Már közben látni fogja, ahogy közeledik.',
    sports: 'Nem csak futáshoz való. A Live Time Predictor minden olyan tevékenységnél működik, amely távolságot mér, például kerékpározásnál, gyaloglásnál vagy túrázásnál.',
    race: {
      label: 'Példa: 10 km futás, ha a legjobb ideje 52:00',
      alt: 'Óra a Live Time Predictorral 6 km-nél, 31:30-nál. Az 5 km zöld, 26:30 alatt teljesítve. 10 km-re 52:30-at, 15 km-re 1:18:45-öt, 21,1 km-re 1:50:45-öt, 42,2 km-re 3:41:31-et jósol.',
      says: [
        'Nyugodtan indul. Ha így folytatja, a 10 km körülbelül 55 perc lesz.',
        'Gyorsít 5:00-s kilométerekre, és minden várható idő csökkenni kezd.',
        '5 km 26:30 alatt. Zöldre vált, és az ideje ott marad.',
        'A 10 km várható ideje tovább csökken. Már 53 perc alatt van.',
        '10 km 52:00 alatt: pontosan a legjobb ideje.',
        'Csak így tovább, és meglesz a rekord.',
        '10 km 51:30 alatt, az eddigi legjobb ideje. A hosszabb távok azt mutatják, mire lenne elég ez a tempó.'
      ]
    },
    steps: {
      title: 'Beállítás 4 lépésben',
      install: {
        title: 'Telepítse',
        text: 'A gomb a Connect IQ áruházat nyitja meg. A Live Time Predictor ingyenes. Ezután várja meg, amíg az óra szinkronizál.',
        alt: 'Az alkalmazás a telefonról átkerül az órára.'
      },
      distances: {
        title: 'Válassza ki a távokat',
        text: 'Alapból 5, 10, 15, 21,1 és 42,2 km van beállítva. Ha ez megfelel, hagyja ki ezt a lépést. Ha módosítaná, a telefonján nyissa meg a Live Time Predictort a Connect IQ alkalmazásban, és koppintson a <b>Beállítások</b> gombra. Válassza ki, hányat szeretne látni a képernyőn, legfeljebb 5-öt, és mindegyiket adja meg méterben.',
        note: 'Legfeljebb 3 figyelmeztetést is beállíthat: megadott számú percenként vagy méterenként az óra rezeg, és megjeleníti az Ön üzenetét, például emlékeztetőt, hogy igyon.',
        alt: 'A beállítások a telefonon: 5 táv a képernyőn, mégpedig 5000, 10000, 15000, 21097 és 42195 méter.'
      },
      add: {
        title: 'Adjon neki saját képernyőt',
        text: 'Az órán válassza ki a kívánt tevékenységet, például a Futást, és hozzon létre egy adatképernyőt csak a Live Time Predictornak, egyetlen mezővel:',
        note: 'Tegye meg ugyanezt minden tevékenységnél, amelyben használni szeretné. Az elnevezések óránként kissé eltérnek. Instinct 2 órán a kétmezős elrendezést válassza.',
        alt: 'Az óra menüi egymás után, egészen a Live Time Predictorig.'
      },
      go: {
        title: 'Indulás',
        text: 'Indítsa el a tevékenységet, és lapozzon a Live Time Predictor képernyőjére. A várható idők végig elkísérik.',
        alt: 'Az óra egy másik adatképernyőről a Live Time Predictor képernyőjére lapoz.'
      }
    },
    parts: {
      title: 'Mit jelentenek a számok?',
      alt: 'A Live Time Predictor képernyője a példában 6 km-nél.',
      dist: ['Táv', 'Ennyit tett meg eddig.'],
      own: ['Az átlagtempója', 'Zöld, ha éppen gyorsabb az átlagánál, piros, ha lassabb.'],
      reached: ['Egy már teljesített táv', 'Zöldre vált, és az ott elért ideje a képernyőn marad.'],
      next: ['A még hátralévő távok', 'A várható ideje mindegyiken, ha tartja az átlagtempóját.'],
      time: ['Idő', 'Az eddigi ideje.']
    }
  },
  tracker: {
    title: 'Hogyan használható a Tracker Data Field?',
    intro: 'A családja és a barátai bárhonnan követhetik a tevékenységét, bármilyen telefonon vagy számítógépen. Nem kell hozzá alkalmazás vagy fiók, csak egy weboldal és az Ön Track ID-je.',
    sports: 'Nem csak futáshoz való. A Tracker minden olyan tevékenységnél működik, amely távolságot mér, például kerékpározásnál, gyaloglásnál vagy túrázásnál.',
    race: {
      label: 'Példa: mit látnak a szurkolói, miközben 10 km-t fut',
      alt: 'Telefon a szurkolók által megnyitott oldallal, a példában 4,81 km-nél: 25:00, 5:11-es átlagtempó kilométerenként, „Rögzítés folyamatban” állapot és a következő frissítés 5:00 múlva.',
      says: [
        'Elindul. Az óra 5 percenként elküldi az adatait.',
        'Az első frissítés: 0,95 km 5:00 alatt.',
        'Fut tovább, az oldal pedig visszaszámol a következőig.',
        '25 perc után a szurkolói 4,81 km-t látnak, 5:11-es kilométerekkel.',
        'Nem kell semmit tenniük. A számok maguktól változnak.',
        'Kész: 10 km 50:30 alatt. Ezt már a szurkolói is tudják.'
      ]
    },
    steps: {
      title: 'Beállítás 5 lépésben',
      install: {
        title: 'Telepítse',
        text: 'Mindkét gomb a Connect IQ áruházat nyitja meg, és ugyanazt a Trackert kapja. Néhány óra csak az egyiknél szerepel, így ha az Öné nincs ott, használja a másik gombot. Ezután várja meg, amíg az óra szinkronizál.',
        alt: 'Az alkalmazás a telefonról átkerül az órára.'
      },
      add: {
        title: 'Adjon neki saját képernyőt',
        text: 'Az órán válassza ki a kívánt tevékenységet, például a Futást, és hozzon létre egy adatképernyőt csak a Trackernek, egyetlen mezővel:',
        note: 'Tegye meg ugyanezt minden tevékenységnél, amelyben használni szeretné. Az elnevezések óránként kissé eltérnek. Instinct 2 órán a kétmezős elrendezést válassza.',
        alt: 'Az óra menüi egymás után, egészen a Tracker Data Fieldig.'
      },
      share: {
        title: 'Ossza meg a Track ID-jét',
        text: 'Nyissa meg a tevékenységet, és lapozzon a Tracker képernyőjére. Az ott látható kód az Ön Track ID-je. Küldje el a szurkolóinak ezzel a címmel együtt: <b>apps.mmendelson.com/tracker</b>. Minden tevékenységnél ugyanaz marad, így ezt csak egyszer kell megtennie.',
        note: 'Újat szeretne? A telefonján nyissa meg a Trackert a Connect IQ alkalmazásban, koppintson a Beállítások gombra, és kapcsolja be az új Track ID létrehozását. A következő tevékenysége már ezt kapja, a beállítás pedig magától kikapcsol, így az új kód megmarad.',
        alt: 'Az órán ez látszik: Track Id: 7K2QX. A kód üzenetben eljut egy baráthoz, az oldal címével együtt.'
      },
      follow: {
        title: 'A szurkolói beírják az oldalon',
        text: 'Megnyitják az oldalt, beírják az Ön Track ID-jét, és a <b>{track}</b> gombra koppintanak. Ennyi az egész. Innentől az oldal 5 percenként magától frissül.',
        note: 'Amikor elindít egy tevékenységet, akár 10 perc is eltelhet, mire megjelennek az első számok.',
        alt: 'Az oldalon valaki beírja, hogy 7K2QX, és a „Követés” gombra koppint. Megjelennek a tevékenység számai, és 5 percenként változnak.'
      },
      go: {
        title: 'Indulás',
        text: 'Indítsa el a tevékenységet, és vigye magával a telefonját, amely csatlakozik az órához és az internethez. Az adatait a telefon küldi el.',
        note: 'A végén várjon körülbelül 5 percet a leállítás és a mentés között, hogy a szurkolói megkapják a végleges számokat. Ezeket legfeljebb 24 óráig láthatják.',
        alt: 'Az óra egy másik adatképernyőről arra lapoz, amelyiken a Track ID látható.'
      }
    },
    parts: {
      title: 'Mit látnak a szurkolói',
      alt: 'Az oldalon látható számok a példában 4,81 km-nél.',
      next: ['Következő frissítés', 'Mennyi idő múlva jelennek meg maguktól az új számok az oldalon.'],
      clock: ['Idő az órán', 'Mikor küldte el az óra ezeket a számokat. Ha Ön más időzónában van, ez az Ön ideje, nem az övék.'],
      elapsed: ['Eltelt idő', 'Mióta tart a tevékenység, a szünetek nélkül.'],
      pace: ['Tempó és sebesség', 'Az átlaga a rajt óta.'],
      dist: ['Táv', 'Ennyit tett meg eddig.'],
      heart: ['Pulzus', 'Az átlaga a rajt óta.'],
      laps: ['Körök', 'A kör, amelyben éppen tart. Ha az óra minden km-nél új kört jelöl, ez egyben az aktuális kilométer is.'],
      status: ['Állapot', 'Éppen halad, szünetet tart vagy már végzett.'],
      note: 'Ezek alatt az oldal azt is mutatja, milyen órája van, és milyen sportot végez.'
    }
  },
  'live-predictor-premium': {
    title: 'Hogyan használható a Live Predictor Premium?',
    intro: 'Válasszon legfeljebb 5 célt, amelyek mindegyike egy táv vagy egy idő. A képernyő az eddigi teljesítménye alapján mutatja a várható idejét minden távon, és azt, hogy az egyes időkben meddig jut el.',
    sports: 'Nem csak futáshoz való. A Live Predictor Premium minden olyan tevékenységnél működik, amely távolságot mér, például kerékpározásnál, gyaloglásnál vagy túrázásnál, és tempót vagy sebességet is mutathat.',
    race: {
      label: 'Példa: 5 km, 30 perc és 10 km ugyanabban a futásban',
      alt: 'Óra a Live Predictor Premiummal 5,4 km-nél, 28:06-nál. Az 5 km zöld, 26:10 alatt teljesítve. 30 percre 5,77 km-t, 10 km-re 52:02-t jósol.',
      says: [
        'Nyugodtan indul. Ha így folytatja, a 10 km körülbelül 53 perc lesz.',
        'Gyorsít 4:50-es kilométerekre, és mindhárom javul.',
        'Az első cél: 5 km 26:10 alatt. Zöldre vált, és ott marad.',
        'A következő cél egy idő. Meddig jut el 30 perc alatt?',
        '5,79 km. Ez is megvan.',
        'Már csak a 10 km van hátra, és az ideje tovább csökken.',
        '10 km 50:20 alatt. Mindhárom eredmény a képernyőn marad.'
      ]
    },
    steps: {
      title: 'Beállítás 4 lépésben',
      install: {
        title: 'Telepítse',
        text: 'Mindkét gomb a Connect IQ áruházat nyitja meg, és ugyanazt a Live Predictor Premiumot kapja. Néhány óra csak az egyiknél szerepel, így ha az Öné nincs ott, használja a másik gombot. Ezután várja meg, amíg az óra szinkronizál.',
        alt: 'Az alkalmazás a telefonról átkerül az órára.'
      },
      targets: {
        title: 'Válassza ki a céljait',
        text: 'A telefonján nyissa meg a Live Predictor Premiumot a Connect IQ alkalmazásban, és koppintson a <b>Beállítások</b> gombra. Válassza ki, hány célt szeretne, majd adja meg az egyes távokat méterben. Inkább időt adna meg? Kapcsolja be az adott táv fölötti kapcsolót, és írja be az órát, a percet és a másodpercet.',
        note: 'Egyes órákon legfeljebb 3 cél állítható be. A legtöbbön legfeljebb 3 figyelmeztetés is: megadott számú percenként vagy méterenként az óra rezeg, és megjeleníti az Ön üzenetét, például emlékeztetőt, hogy igyon. Ott tempóról sebességre is válthat.',
        alt: 'A beállítások a telefonon: 3 cél, mégpedig 5000 méter, 30 perc és 10000 méter.'
      },
      add: {
        title: 'Adjon neki saját képernyőt',
        text: 'Az órán válassza ki a kívánt tevékenységet, például a Futást, és hozzon létre egy adatképernyőt csak a Live Predictor Premiumnak, egyetlen mezővel:',
        note: 'Tegye meg ugyanezt minden tevékenységnél, amelyben használni szeretné. Az elnevezések óránként kissé eltérnek. Instinct 2 órán a kétmezős elrendezést válassza.',
        alt: 'Az óra menüi egymás után, egészen a Live Predictor Premiumig.'
      },
      go: {
        title: 'Indulás',
        text: 'Indítsa el a tevékenységet, és lapozzon a Live Predictor Premium képernyőjére. A várható idők végig elkísérik.',
        alt: 'Az óra egy másik adatképernyőről a Live Predictor Premium képernyőjére lapoz.'
      }
    },
    parts: {
      title: 'Mit jelentenek a számok?',
      alt: 'A Live Predictor Premium képernyője a példában 5,4 km-nél.',
      dist: ['Táv', 'Ennyit tett meg eddig.'],
      own: ['A saját tempója', 'Az átlaga ({avg}). Zöld, ha éppen gyorsabb nála, piros, ha lassabb. A beállításokban helyette a pillanatnyi tempóját ({now}) is választhatja, vagy a kettőt felváltva.'],
      reached: ['Egy elért cél', 'Zöldre vált, és az eredménye a képernyőn marad.'],
      byTime: ['Egy még hátralévő idő', 'Meddig jut el ennyi idő alatt, ha tartja az átlagtempóját.'],
      byDistance: ['Egy még hátralévő táv', 'A várható ideje ezen a távon, ha tartja az átlagtempóját.'],
      time: ['Idő', 'Az eddigi ideje.']
    }
  },
  'live-pace-speed-calculator': {
    title: 'Hogyan használható a Live Pace Speed Calculator?',
    intro: 'Adjon meg legfeljebb 5 célt, mindegyiket egy távval és egy idővel. A képernyő azt mutatja, innentől milyen tempó kell az egyes célokhoz, a szín pedig azt, hogy elég gyors-e.',
    sports: 'Nem csak futáshoz való. A Live Pace Speed Calculator minden olyan tevékenységnél működik, amely távolságot mér, például kerékpározásnál, gyaloglásnál vagy túrázásnál, és tempót vagy sebességet is mutathat.',
    race: {
      label: 'Példa: 5 km 26:00 alatt, valamint 10 km 52:00 vagy akár 50:00 alatt',
      alt: 'Óra a Live Pace Speed Calculatorral 7 km-nél, 35:52-nél. Az 5 km zöld, 25:40 alatt teljesítve. A 10 km-hez 52:00 alatt 5:22 kell kilométerenként, fehérrel. A 10 km-hez 50:00 alatt 4:42 kell kilométerenként, pirossal.',
      says: [
        '5:20-as kilométerekkel indul. Ez egyik célhoz sem elég, ezért pirosak.',
        'Gyorsít 4:50-re. Ez most már mindegyikhez elég, és fehérre váltanak.',
        '5 km 25:40 alatt. Az első cél zöldre vált, és az idejét mutatja.',
        '5:06-os kilométerekkel meglesz az 52:00. Az 50:00-hoz ez nem elég.',
        'Az 50 perc 9,77 km-nél letelik. Ez a cél piros marad.',
        'A másik még elérhető.',
        '10 km 51:10 alatt. Háromból két cél megvan.'
      ]
    },
    steps: {
      title: 'Beállítás 4 lépésben',
      install: {
        title: 'Telepítse',
        text: 'Mindkét gomb a Connect IQ áruházat nyitja meg, és ugyanazt a Live Pace Speed Calculatort kapja. Néhány óra csak az egyiknél szerepel, így ha az Öné nincs ott, használja a másik gombot. Ezután várja meg, amíg az óra szinkronizál.',
        alt: 'Az alkalmazás a telefonról átkerül az órára.'
      },
      goals: {
        title: 'Állítsa be a céljait',
        text: 'A telefonján nyissa meg a Live Pace Speed Calculatort a Connect IQ alkalmazásban, és koppintson a <b>Beállítások</b> gombra. Válassza ki, hány célt szeretne, legfeljebb 5-öt, majd mindegyikhez adjon meg egy távot méterben, valamint egy időt órában, percben és másodpercben.',
        note: 'Két célnak lehet ugyanaz a távja: egy biztos idő és egy álomidő. Ott tempóról sebességre is válthat.',
        alt: 'A beállítások a telefonon: 3 cél, mégpedig 5000 méter 26 perc alatt, 10000 méter 52 perc alatt és 10000 méter 50 perc alatt.'
      },
      add: {
        title: 'Adjon neki saját képernyőt',
        text: 'Az órán válassza ki a kívánt tevékenységet, például a Futást, és hozzon létre egy adatképernyőt csak a Live Pace Speed Calculatornak, egyetlen mezővel:',
        note: 'Tegye meg ugyanezt minden tevékenységnél, amelyben használni szeretné. Az elnevezések óránként kissé eltérnek. Instinct 2 órán a kétmezős elrendezést válassza.',
        alt: 'Az óra menüi egymás után, egészen a Live Pace Speed Calculatorig.'
      },
      go: {
        title: 'Indulás',
        text: 'Indítsa el a tevékenységet, lapozzon a Live Pace Speed Calculator képernyőjére, és tartsa annak a célnak a tempóját, amelyet el szeretne érni.',
        alt: 'Az óra egy másik adatképernyőről a Live Pace Speed Calculator képernyőjére lapoz.'
      }
    },
    parts: {
      title: 'Mit jelentenek a számok?',
      alt: 'A Live Pace Speed Calculator képernyője a példában 7 km-nél.',
      dist: ['Táv', 'Ennyit tett meg eddig.'],
      own: ['A saját tempója', 'Felváltva mutatja az átlagtempóját ({avg}) és a pillanatnyi tempóját ({now}). Piros, ha lassabb az átlagánál.'],
      reached: ['Egy elért cél', 'Zöldre vált, és az idejét mutatja.'],
      enough: ['Egy fehér cél', 'Az innentől szükséges tempó. A fehér azt jelenti, hogy éppen elég gyors. A fölötte lévő sorban a cél távja és ideje váltakozik.'],
      faster: ['Egy piros cél', 'Gyorsabbnak kell lennie, mint most. Ha az idő letelik, mielőtt odaér, piros marad, és azt mutatja, meddig jutott.'],
      time: ['Idő', 'Az eddigi ideje.']
    }
  },
  'football-matches': {
    title: 'Hogyan használható a Football Matches számlap?',
    intro: 'Egyszer kiválasztja a csapatait, és az óra mutatja a következő meccsüket, az élő állást és a gólszerzőket.',
    also: 'Kövessen klubokat és válogatottakat, összesen akár 200-at.',
    race: {
      label: 'Példa: egy meccsnap',
      alt: 'Óra a Football Matches számlappal 17:40-kor: Harbor 2–1 Oakvale, élő, 86. perc, az utolsó gólt Costa szerezte.',
      slider: 'Idő',
      says: [
        'A meccs előtt látja, ki játszik legközelebb, és mikor.',
        'Fél órával előtte elindul a visszaszámlálás.',
        'Kezdőrúgás. Látja a percet, az állást és a gólszerzőt.',
        'Félidő.',
        'Második félidő. Az állás körülbelül 5 percenként frissül.',
        'Vége, és a végeredmény még körülbelül fél óráig látható.',
        'Ezután jön a következő meccse, fölötte a legutóbbi eredménnyel.'
      ]
    },
    steps: {
      title: 'Beállítás 4 lépésben',
      install: {
        title: 'Telepítse',
        text: 'Mindkét gomb a Connect IQ áruházat nyitja meg, és ugyanazt a számlapot kapja. Az ingyenes próbaverzió kevesebb órára érhető el, így ha az Öné nincs ott, használja a másik gombot. Ezután várja meg, amíg az óra szinkronizál.',
        then: 'Ha még nem látszik az óráján, válassza ki ott:',
        alt: 'A telefonon települ a számlap. Ezután az óra szinkronizál, és megkapja.'
      },
      code: {
        title: 'Szerezze meg a kódját',
        text: 'Az első alkalommal az óra egy 5 karakteres kódot mutat. Legyen a közelben a telefonja, kapcsolatban az órával és az internettel. Ez néhány percig is eltarthat.',
        alt: 'Az óra a kódjára vár, majd megjeleníti: ZA8MG.'
      },
      teams: {
        title: 'Válassza ki a csapatait',
        text: 'Telefonon vagy számítógépen nyissa meg ezt az oldalt: {page}, írja be a kódot, és jelölje be a követett csapatokat. Ha közülük kettő egyszerre játszik, az óra azt mutatja, amelyik feljebb van a listáján, ezért rendezze őket tetszés szerint.',
        note: 'Később másik csapatokat szeretne? Nyissa meg ugyanazt az oldalt, és írja be ugyanazt a kódot. Ha már nincs meg, az alkalmazás beállításaiban megtalálja.',
        alt: 'Az oldalon beírják a kódot, bejelölnek és sorba rendeznek két csapatot, és kész.'
      },
      go: {
        title: 'Ennyi az egész',
        text: 'Az óra néhány percen belül mutatja a következő meccset. Meccsnapon minden magától változik, így semmit sem kell megnyitni vagy elindítani.',
        note: 'A hírek a telefonon keresztül érkeznek, ezért legyen a közelben, és legyen rajta internet.',
        alt: 'Az órán a kód helyét átveszi a következő meccs: Harbor–Oakvale, ma 16:00-kor.'
      }
    },
    parts: {
      title: 'Mi látható a képernyőn',
      alt: 'Óra a Football Matches számlappal egy meccs közben, mindennel, amit mutat.',
      date: ['A dátum és az idő', 'A beállításokban a másodperceket is hozzáadhatja.'],
      data: ['Két saját adata', 'Pulzus és töltöttség, amíg a beállításokban mást nem választ.'],
      tag: ['Ami éppen történik', '{live}, amíg játszanak. Az előtte lévő fél órában {soon}.'],
      minute: ['A perc', 'Mióta tart a meccs, vagy mennyi idő van a kezdőrúgásig. Üres, ha nincs hivatalos perc, például a szünetben.'],
      state: ['A bajnokság', 'És hogy hol tart a meccs. Előtte a kezdőrúgás ideje áll itt, utána pedig {end}.'],
      score: ['Az állás', 'A hazai csapat a bal oldalon van.'],
      goal: ['Az utolsó gól', 'Ki szerezte, és mikor, ha ez az adat elérhető.']
    }
  },
  'route-silhouette': {
    title: 'Hogyan használható a Route Silhouette?',
    intro: 'Menjen el futni, kerékpározni vagy túrázni, és az útvonala rajza megjelenik a számlapon, a távval, a tempóval és az idővel együtt. A Stravából érkezik, magától.',
    also: 'Két változata van, egy ingyenes és a Premium. A beállításuk ugyanúgy történik, ezért ez a válasz mindkettőre érvényes.',
    race: {
      label: 'Példa: a tevékenységtől a számlapig',
      alt: 'Óra a Route Silhouette számlappal: egy útvonal rajza pirossal, 8.20 km, 5:30-as tempó és 45.06 idő.',
      slider: 'Példa',
      says: [
        'Induljon el a szokásos módon, és rögzítse a tevékenységet.',
        'Mentse el, és átkerül a Stravára.',
        'Az óra magától megkeresi. Ez általában néhány perc, legfeljebb egy óra.',
        'És itt is van: az útvonala, a távval, a tempóval és az idővel.'
      ]
    },
    versions: {
      title: 'Ingyenes vagy Premium?',
      free: ['Az ingyenes változat', [
        'Az útvonala, a távval, a tempóval vagy a sebességgel és az idővel.',
        'Egyféle elrendezés, a színeket pedig Ön választja.'
      ]],
      premium: ['Premium', [
        'Háromféle elrendezés, háttérképpel vagy anélkül.',
        'Több adat: pulzus, töltöttség, lépések, a következő dagály és a napja más számai.',
        'Ön választja ki, melyik tevékenység marad a képernyőn, és mit lát belőle.'
      ]],
      note: 'Ez két külön alkalmazás. Ha az egyikről a másikra vált, az újban kérjen kódot, és kapcsolja össze ismét a Stravával.'
    },
    steps: {
      title: 'Beállítás 4 lépésben',
      install: {
        title: 'Telepítse',
        text: 'Az első gomb az ingyenes változat. A másik kettő ugyanazt a Premiumot adja. Ha az órája nem szerepel az ingyenes próbaidős gombnál, használja az utolsót. Ezután várja meg, amíg az óra szinkronizál.',
        then: 'Ha még nem látszik az óráján, válassza ki ott:',
        free: 'Az ingyenes változat.',
        trial: 'Premium. {h} órán át ingyenes. Utána Ön dönt.',
        buy: 'Premium. A Garmin hivatalos fizetési rendszerével.',
        alt: 'A telefonon települ a számlap. Ezután az óra szinkronizál, és megkapja.'
      },
      code: {
        title: 'Szerezze meg a kódját',
        text: 'Az első alkalommal az óra kódot kér, és 5 percen belül megjeleníti. 4 karakterből áll. Legyen a közelben a telefonja, internetkapcsolattal.',
        note: 'Egy kód egy óráig érvényes. Utána az óra újat mutat, ezért mindig azt használja, amelyik a képernyőn van.',
        alt: 'Az óra a kódjára vár, majd megjeleníti: K7P2.'
      },
      strava: {
        title: 'Kapcsolja össze a Stravával',
        text: 'Telefonon vagy számítógépen nyissa meg ezt az oldalt: {page}, írja be a kódot, és koppintson a <b>Next</b> gombra. Jelentkezzen be a Stravába, hagyja bejelölve a négyzeteket, és engedélyezze a hozzáférést. Akkor van kész, amikor megjelenik a <b>Paired Successfully</b> felirat.',
        note: 'A tevékenységeinek maguktól kell a Stravára kerülniük. Ha ez még nem így van, először kapcsolja össze a Stravát a Garmin Connect alkalmazásban.',
        alt: 'Az oldalon beírják a kódot. Ezután a Strava engedélyt kér, és az óra párosítva van.'
      },
      go: {
        title: 'Várja meg az útvonalát',
        text: 'A legutóbbi, GPS-szel rögzített tevékenysége körülbelül 10 percen belül megjelenik. Innentől minden új magától érkezik, általában néhány perc alatt, és mindig nagyjából egy órán belül.',
        alt: 'A számlap először adatok nélkül, majd az útvonallal, 8.20 km, 5:30-as tempó és 45.06 idő.'
      }
    },
    parts: {
      title: 'Mi látható a képernyőn',
      alt: 'Óra a Route Silhouette ingyenes változatával, mindennel, amit mutat.',
      route: ['Az útvonala', 'A legutóbbi olyan tevékenységének rajza, amelyhez térkép is tartozik.'],
      dist: ['Táv', 'Kilométerben vagy mérföldben.'],
      pace: ['Tempó', 'Az átlaga. Helyette sebességet is megjeleníthet.'],
      time: ['Idő', 'Mennyi ideig volt mozgásban, percben és másodpercben. Órákkal így néz ki: 1:00.40.'],
      clock: ['Az idő és a dátum', 'A másodpercek akkor jelennek meg, amikor felemeli a csuklóját.'],
      note: 'Ez az ingyenes változat. A Premium ugyanezt és még többet mutat, az Ön által választott elrendezésben.'
    },
    trouble: {
      title: 'Ha az útvonal nem jelenik meg, vagy túl sokáig tart',
      intro: 'Haladjon sorban, a legegyszerűbbtől kezdve.',
      list: {
        map: ['Fent van a tevékenység a Straván, térképpel együtt?', 'Az óra onnan veszi át. A térkép nélküli tevékenységnek, például a futópadosnak, nincs útvonala, ezért az óra megtartja az utolsót, amelyiknek volt.'],
        phone: ['A közelben van a telefonja?', 'Az óra a telefonon keresztül keresi az útvonalat, és csak akkor, amikor a Route Silhouette a használt számlap. Ellenőrizze, hogy az óra csatlakoztatva van-e, és van-e internet a telefonon.'],
        hour: ['Eltelt már egy óra?', 'Általában néhány perc, de ennyi is lehet.'],
        activity: ['A Premium be van állítva a tevékenységei követésére?', 'A beállításokban ennél: <b>{activity}</b>, ez legyen kiválasztva: <b>{latest}</b>. Különben az marad a képernyőn, amelyet kiválasztott.'],
        code: ['4 karakteres kód látszik az órán?', 'Akkor a Strava nincs összekapcsolva. Nyissa meg ezt az oldalt: {page}, írja be a képernyőn most látható kódot, és hagyja bejelölve a négyzeteket a Straván.'],
        stopped: ['Működött, aztán abbamaradt?', 'Nyissa meg ezt az oldalt: {page}, és koppintson a <b>Reconnect with Strava</b> gombra. Ehhez nem kell kód. Ha az óra újat mutat, írja be ott.'],
        kzl: ['kzl.io-kódot kér?', 'Az egy másik kód: lejárt a Premium ingyenes próbaideje. Nézze meg, [mit tehet, ha gondja van a vásárlással vagy a próbaidővel](#purchase-and-trial).'],
        help: ['Még mindig semmi?', 'Írjon nekem. Az alkalmazás oldalán, a Connect IQ áruházban válassza a hibabejelentés lehetőséget, és írja meg, milyen órája van.']
      }
    }
  },
  'which-data-field': {
    title: 'Melyik adatmezőt használjam?',
    has: 'Melyik mire való, egymás mellett',
    intro: 'Induljon ki abból, amit a tevékenység közben tudni szeretne. Mindegyik működik mindennél, ami távolságot mér, nem csak futásnál.',
    free: 'Ingyenes',
    when: 'Akkor használja, ha',
    how: 'Használati útmutató',
    groups: {
      finish: 'Mikor érek célba?',
      pace: 'Milyen gyorsan kell haladnom?',
      fans: 'Tudnak mások követni?'
    },
    apps: {
      'live-time-predictor': ['A várható végső ideje akár 5 távon egyszerre, ha tartja az átlagtempóját.', 'nincs célideje, és csak azt szeretné látni, mire elég a mai tempója.'],
      'live-predictor-premium': ['Ugyanaz, és emellett az is, hogy egy adott idő alatt meddig jut el. Sebességet és pillanatnyi tempót is mutathat.', 'a célja egy idő, például egy 12 perces teszt vagy egy óra kerékpározás, vagy szeretné ezeket az extrákat.'],
      pacer: ['Egy táv és egy célidő. Azt mutatja, innentől milyen tempó kell, és mekkora az előnye vagy a lemaradása.', 'egyetlen célja van: adott időn belül célba érni.'],
      'split-pacer-pro': ['Egy végső cél és útközben legfeljebb 4 részidő, mindegyik a saját idejével vagy tempójával.', 'útközben változik a tempója, például dombos pályán, vagy minden szakaszra van terve.'],
      'live-pace-speed-calculator': ['Legfeljebb 5 cél egymás mellett, mindegyik a hozzá szükséges tempóval. Egy pillantással látja, melyikhez elég gyors.', 'több célja is van, például egy biztos idő és egy álomidő.'],
      tracker: ['Egy weboldal, ahol bárki, aki ismeri a kódját, 5 percenként látja a távját, az idejét és a tempóját.', 'a családja és a barátai távolról szeretnék követni a tevékenységét.']
    },
    notes: { finish: 'A Live Predictor Premium mindent tud, amit a Live Time Predictor, így a kettő közül csak az egyikre van szüksége.' }
  },
  settings: {
    title: 'Mire valók az egyes beállítások',
    intro: 'A telefonján nyissa meg a Connect IQ alkalmazásban ezt: {name}, majd koppintson a <b>Beállítások</b> gombra. Itt ugyanabban a sorrendben találja őket, a kezdeti értékükkel együtt. A módosítás attól kezdve érvényes, hogy legközelebb megnyitja a tevékenységet az órán.',
    faceIntro: 'A telefonján nyissa meg a Connect IQ alkalmazásban ezt: {name}, majd koppintson a <b>Beállítások</b> gombra. A legtöbb órán ott is módosíthatja őket: tartsa lenyomva a MENU gombot, válassza a <b>{face}</b> menüpontot, nyomja meg a START gombot, majd válassza a csúszkás ikont. Itt ugyanabban a sorrendben találja őket, a kezdeti értékükkel együtt.',
    on: 'Be',
    off: 'Ki',
    upTo: { 3: 'Ugyanez a 2. és a 3. esetében.', 4: 'Ugyanez a 2., a 3. és a 4. esetében.', 5: 'Ugyanez a 2., a 3., a 4. és az 5. esetében.' },
    drink: 'Ivás',
    same: {
      unit: 'Hogyan mutatja az óra, milyen gyorsan halad.',
      invert: 'Fekete betűk fehér alapon, fehér betűk fekete alapon helyett.',
      heart: 'Színes ív a képernyő körül a pulzusával és a pulzuszónájával. Csak a kerek, színes kijelzőkön van.',
      window: 'A pillanatnyi tempó az utolsó másodpercek átlaga, itt pedig azt adja meg, hány másodpercé. Több másodperccel nyugodtabb, kevesebbel gyorsabban reagál.',
      rotate: 'Arra az esetre, ha több célja van, mint amennyi a képernyőre fér. Amikor az összes láthatót teljesítette, az első átadja a helyét a lista következő elemének.',
      count: 'Hány látszik egyszerre. Ha kevesebb, a számok nagyobbak.',
      alert: 'Az óra időnként rezeg, és megjelenít egy üzenetet, például emlékeztetőt, hogy igyon. Legfeljebb 3 lehet belőle.',
      message: 'A figyelmeztetés szövege. A {time} szó mellett jelenik meg, ezért legyen rövid.',
      each: 'A következő szám percet vagy métert jelent-e.',
      every: 'Milyen gyakran ismétlődik a figyelmeztetés. Percben megadva a 15 azt jelenti, hogy 15 percenként. Méterben megadva az 5000 azt jelenti, hogy 5 km-enként.',
      lasts: 'Hány másodpercig marad az üzenet a képernyőn.'
    },
    pacer: {
      distance: 'Mekkora távot tesz meg, méterben. A 10 km az 10000.',
      time: 'A célideje. 50 percnél ez 0, 50 és 0.',
      swap: 'Az átlagtempója és a pillanatnyi tempója váltakozik a képernyőn. Itt adja meg, hány másodpercig látszik egy-egy érték.',
      summary: 'Amikor elmenti a tevékenységet, a Garmin Connect megőrzi mellette a célját, a végső idejét és az átlagtempóját.',
      laps: 'Arra az esetre, ha az óra és a pályán lévő táblák nem egyeznek. Amikor elhalad egy tábla mellett, nyomja meg a Lap gombot, és a távja a következő teljes körre ugrik. Kapcsolja ki a tevékenységben az automatikus köröket, mert azok ugyanezt teszik.',
      near: 'Ha ezt is bekapcsolja, a Lap gomb a legközelebbi teljes körre ugrik, felfelé vagy lefelé. Akkor segít, ha az óra hamarabb ér oda, mint a tábla.',
      lap: 'Milyen messze vannak egymástól a táblák. Az 1000 kilométerenként egyet jelent.',
      countdown: 'A hátralévő táv helyett azt mutatja, mennyi idő van hátra a célidejéig.',
      note: 'Egyes órákon kevesebb beállítás van. A legrégebbieken csak a táv és az idő.'
    },
    'split-pacer-pro': {
      distance: 'Mekkora távot tesz meg, méterben. A 10 km az 10000.',
      usePace: 'Hogyan adja meg a végső célt. Kikapcsolva az alábbi idő számít. Bekapcsolva a tempó.',
      time: 'A célideje, ha idő szerint halad. 50 percnél ez 0, 50 és 0.',
      pace: 'Az átlagtempója kilométerenként a rajttól a célig, ha tempó szerint halad.',
      count: 'Hány részidőt szeretne a célig. Ha 0, csak a cél marad. Egyes órákon legfeljebb 2 lehet.',
      split: 'Milyen messze van a részidő helye a rajttól, méterben. A legközelebbivel kezdje.',
      splitUsePace: 'Hogyan adja meg ennek a részidőnek a célját. Kikapcsolva idő. Bekapcsolva tempó.',
      splitGoal: 'Mikorra szeretne odaérni, mindig a rajttól számítva: egy idő vagy egy átlagtempó. Csak az számít, amelyiket fent választotta.'
    },
    'live-time-predictor': {
      record: 'A Garmin Connect a rajttól a célig minden várható időről grafikont kap. Kapcsolja be, ha csak a végső időket szeretné megőrizni.',
      distance: 'A táv, amelyen tudni szeretné a várható végső idejét, méterben. A 10 km az 10000. Nem kell mind az 5? A többit hagyja úgy, ahogy van.',
      rotate: 'Arra az esetre, ha több távja van, mint amennyi a képernyőre fér. Amikor az összes láthatót teljesítette, az első átadja a helyét a lista következő elemének.'
    },
    tracker: {
      id: 'A megosztott kódja, ugyanaz, mint az órán. Ha <b>undefined</b> látszik, nyisson meg egyszer egy tevékenységet a Trackerrel, és térjen vissza ide.',
      newId: 'A következő tevékenysége új Track ID-t kap. Ezután ez a beállítás magától kikapcsol, így az új kód megmarad.'
    },
    'live-predictor-premium': {
      record: 'A Garmin Connect a rajttól a célig minden várható időről grafikont kap. Kapcsolja be, ha csak a végső eredményeket szeretné megőrizni.',
      useTime: 'Milyen cél ez. Kikapcsolva egy táv, és azt látja, mikor ér oda. Bekapcsolva egy idő, és azt látja, meddig jut el.',
      distance: 'A cél, ha az egy táv. Méterben kell megadni, így a 10 km az 10000.',
      time: 'A cél, ha az egy idő. Fél óránál ez 0, 30 és 0.',
      window: 'A pillanatnyi tempó az utolsó másodpercek átlaga, itt pedig azt adja meg, hány másodpercé. Ettől lesz a tempója zöld vagy piros. Több másodperccel nyugodtabb, kevesebbel gyorsabban reagál.',
      after: 'Hány másodperc után indulnak a grafikonok a Garmin Connectben. Kezdetben 10 vagy 60, attól függően, melyik gombot használta az áruházhoz.',
      mode: 'Mit lát a saját tempójaként: az átlagát ({avg}), a pillanatnyi tempóját ({now}) vagy a kettőt felváltva.',
      swap: 'Ha a kettő váltakozik, hány másodpercig látszik egy-egy érték.',
      noTotal: 'A Garmin Connect az időről és a távról is kap egy közös grafikont. Kapcsolja be, ha ki szeretné hagyni.',
      nothing: 'Semmi sem kerül a Garmin Connectbe. Az órán minden ugyanúgy működik.',
      note: 'Egyes órákon kevesebb beállítás van: legfeljebb 3 cél, figyelmeztetések nélkül.'
    },
    'football-matches': {
      code: 'A kód, amelyet az óra az első alkalommal mutatott. Ezzel bármikor módosíthatja a csapatait ezen az oldalon: {page}. Maga a kód nem változtatható meg.',
      competition: 'A bajnokság vagy a kupa, a következő meccsnél és az éppen zajlónál is.',
      venue: 'A következő meccs stadionja, ha ismert.',
      kickoff: 'Mikor kezdődik a következő meccse.',
      teams: 'A csapatok teljes neve. Kapcsolja ki, ha csak a hárombetűs rövidítésüket szeretné látni.',
      seconds: 'Az idő mellett a másodperceket is mutatja, amíg a kijelzőt nézi.',
      format: 'Az óra beállítását követi, vagy mindig 24 órás, illetve mindig AM és PM.',
      previous: 'A legutóbbi eredmény a képernyőn marad, a következő meccs fölött.',
      sides: 'A dátum alatti két szám. Választhat lépést, kalóriát, időjárást, a következő dagályt és mást is. A lista attól függ, mit mér az órája.',
      note: 'A kisebb kijelzőkön kevesebb a hely, ezért egyes órákon nincsenek teljes nevek vagy előző meccs.'
    },
    'route-silhouette': {
      title: 'Mire valók az ingyenes változat beállításai',
      premium: 'Itt nincs mit beállítani. Ez a Premium változat címe az áruházban.',
      seconds: 'Az idő mellett a másodperceket is mutatja, amíg a kijelzőt nézi.',
      background: 'A háttér színe.',
      numbers: 'Az idő, a dátum és a számok színe.',
      route: 'A rajz színe.',
      units: 'Kilométerben vagy mérföldben látszik-e a táv, a tempó és a sebesség.',
      show: 'Melyiket látja a tevékenység ideje mellett.'
    },
    'premium-route-silhouette': {
      title: 'Mire valók a Premium beállításai',
      layout: 'Hogyan van elrendezve a képernyő.',
      activity: 'Melyik tevékenységet látja. Mindig a legutóbbit, azt, amelyik most ott van, vagy azt, amelyet egy hivatkozással választ ki.',
      link: 'A kiválasztott tevékenység címe, a fenti lehetőséghez. Illessze be az egyik saját Strava-tevékenységének a hivatkozását. Ezt csak a telefonon teheti meg.',
      fields: 'Mit mutatnak az útvonal melletti számok. Szólhatnak a tevékenységről, mint a táv, a tempó és az idő, vagy a napjáról, mint a lépések, a pulzus és a következő dagály.',
      bottom: 'A három alsó szám, ugyanabból a listából. Ha valamelyiket el szeretné hagyni, válassza ezt: <b>{none}</b>.',
      separators: 'A vékony vonalak a képernyő részei között.',
      show: 'Melyiket látja ott, ahol ez áll: <b>{paceSpeed}</b>.',
      seconds: 'Az idő mellett a másodperceket is mutatja, amíg a kijelzőt nézi.',
      always: 'Mi marad látható, amikor a képernyő elsötétül, a mindig bekapcsolt kijelzős órákon. Az idő mindig ott van.',
      route: 'A rajz színe.',
      numbers: 'Az idő és a számok színe.',
      labels: 'A kis feliratok, például: {body}, és a mértékegységek színe.',
      accent: 'A részletek színe, például a dátumé.',
      low: 'AMOLED kijelző nélküli órákhoz. Amikor nem nézi, az egész számlap látható marad, vagy csak az útvonal és az idő.',
      background: 'A kép minden mögött. Az Auto kezdetűek a nap járása szerint váltanak nappali és éjszakai kép között.',
      note: 'Egyes órákon kevesebb beállítás van. A képekhez például több memóriával rendelkező óra kell.'
    },
    'live-pace-speed-calculator': {
      count: 'Hány cél látszik egyszerre. Ha kevesebb, a számok nagyobbak. Kezdetben 3 vagy 5, attól függően, melyik gombot használta az áruházhoz.',
      goal: 'Egy cél egy táv méterben és az idő, amely alatt teljesíteni szeretné.',
      rotate: 'Arra az esetre, ha több célja van, mint amennyi a képernyőre fér. Amikor az összes láthatóval végzett, az első átadja a helyét a lista következő elemének.',
      window: 'A pillanatnyi tempó az utolsó másodpercek átlaga, itt pedig azt adja meg, hány másodpercé. Ettől lesz egy cél fehér vagy piros. Több másodperccel nyugodtabb, kevesebbel gyorsabban reagál.',
      swap: 'Hány másodpercig látszik egy-egy érték, amikor kettő váltakozik: az átlagtempója és a pillanatnyi tempója, vagy egy cél távja és ideje.'
    }
  }
};
