/* The words of /faq/pl/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Częste pytania',
    description: 'Jak korzystać z aplikacji Garmin od M. Mendelsona, krok po kroku i z ilustracjami.'
  },
  top: { pick: 'Wybierz pytanie, a odpowiedź rozwinie się tuż pod nim.' },
  controls: { play: 'Odtwórz', pause: 'Wstrzymaj', again: 'Od początku', distance: 'Pokonany dystans' },
  groups: { apps: 'Wszystkie aplikacje', 'watch-faces': 'Tarcze zegarka', 'data-fields': 'Pola danych' },
  general: {
    'not-showing': {
      title: 'Aplikacja jest zainstalowana, ale nie widać jej na zegarku. Co zrobić?',
      has: 'Tarcze zegarka, pola danych i napis „IQ!” na ekranie',
      intro: 'Sama instalacja nie wystarczy, żeby aplikacja pojawiła się na ekranie. Najpierw musi trafić na zegarek, a potem wybierasz, gdzie chcesz jej używać.',
      cards: {
        sync: {
          title: 'Czy jest już na zegarku?',
          text: 'Aplikacja czeka na następną synchronizację. Otwórz aplikację Connect IQ, gdy zegarek jest blisko telefonu, dotknij swojego urządzenia, a potem <b>Moje tarcze zegarka</b> albo <b>Moje pola danych</b>. Twoja aplikacja powinna być na tej liście.',
          note: 'Masz więcej niż jeden zegarek? Sprawdź, czy wybrany jest właściwy.',
          alt: 'Aplikacja instaluje się w telefonie. Potem zegarek się synchronizuje i ją otrzymuje.'
        },
        face: {
          title: 'Tarcza zegarka: wybierz ją',
          text: 'Pojawi się dopiero wtedy, gdy ustawisz ją jako tarczę zegarka. Na przykład Route Silhouette:',
          note: 'Na niektórych zegarkach mieści się tylko kilka tarcz, więc czasem trzeba najpierw jakąś usunąć.',
          alt: 'Na zegarku: przytrzymaj MENU, otwórz Tarcza zegarka, przewiń do Route Silhouette i wybierz Zastosuj.'
        },
        field: {
          title: 'Pole danych: daj mu ekran',
          text: 'To nie jest aplikacja, którą się otwiera. Działa w trakcie aktywności, na dodanym przez ciebie ekranie. Na przykład Pacer:',
          note: 'Garmin pozwala używać najwyżej 2 pól danych Connect IQ jednocześnie.',
          alt: 'Na zegarku: przytrzymaj MENU, otwórz ustawienia aktywności, dodaj ekran danych z 1 polem i wybierz Pacer.'
        },
        iq: {
          title: 'Widać napis „IQ!”',
          text: 'Garmin pokazuje go, gdy zegarek czeka na aktualizację albo gdy w aplikacji wystąpił błąd. Zaktualizuj zegarek. Jeśli napis nie znika, usuń aplikację w Connect IQ, zsynchronizuj zegarek, zainstaluj ją ponownie i zsynchronizuj jeszcze raz.',
          note: 'Napis wrócił? Daj mi znać: na stronie aplikacji w sklepie Connect IQ wybierz opcję zgłoszenia problemu i napisz, jaki masz zegarek.',
          alt: 'Zegarek pokazuje IQ!. Po aktualizacji pojawia się tarcza zegarka.'
        }
      },
      list: {
        empty: ['Tarcza jest, ale bez trasy albo bez meczu', 'Trzeba ją jeszcze połączyć ze Stravą albo z twoimi drużynami. Zobacz, [co zrobić w Route Silhouette](#route-silhouette-trouble) i [w Football Matches](#football-matches-code).'],
        asks: ['Aplikacja jest, ale prosi o kod z kzl.io', 'Darmowy okres próbny się skończył. Zobacz, [jak rozwiązać problem z zakupem albo okresem próbnym](#purchase-and-trial).']
      }
    },
    'look-and-options': {
      title: 'Jak zmienić wygląd i opcje aplikacji?',
      has: 'W telefonie albo bezpośrednio na zegarku',
      intro: 'W telefonie da się to zrobić zawsze. Na większości zegarków tarcze można zmieniać także bezpośrednio na zegarku.',
      start: 'START',
      customize: 'Dostosuj',
      cards: {
        phone: {
          title: 'W telefonie',
          text: 'W aplikacji Connect IQ dotknij swojego urządzenia, a potem <b>Moje tarcze zegarka</b> albo <b>Moje pola danych</b>. Wybierz aplikację, dotknij opcji <b>Ustawienia</b>, zmień, co chcesz, i dotknij <b>Zapisz</b>.',
          alt: 'W telefonie kolor trasy zmienia się z czerwonego na biały. Potem zmienia się na zegarku.'
        },
        watch: {
          title: 'Bezpośrednio na zegarku',
          text: 'Tylko tarcze zegarka mają tę możliwość, na większości zegarków:',
          note: 'Jeśli nie ma tam opcji Dostosuj, zrób to w telefonie.',
          alt: 'Na zegarku: przytrzymaj MENU, otwórz Tarcza zegarka, naciśnij START, wybierz Dostosuj i zmień kolor trasy na biały.'
        }
      },
      list: {
        same: ['Opcja zmieniona, a nic się nie stało', 'Dotknij <b>Zapisz</b>, zanim wyjdziesz z ustawień, i trzymaj telefon blisko zegarka. Pole danych zmieni się, gdy następnym razem otworzysz aktywność.'],
        each: ['Do czego służy każda opcja?', 'Opisuję to na końcu odpowiedzi o każdej aplikacji, jedna po drugiej:']
      }
    },
    'trial-or-not': {
      title: 'Który przycisk sklepu wybrać, „{try}” czy „{gpay}”?',
      has: 'Z darmowym okresem próbnym (Kiezel Pay) albo bez niego (Garmin Pay)',
      intro: 'Aplikacja jest w obu przypadkach ta sama i płacisz raz, bez abonamentu. Różnica polega na tym, kto obsługuje płatność: Kiezel Pay czy Garmin.',
      list: {
        trial: ['Darmowy okres próbny', '{h} godziny. Potem decyzja należy do ciebie.', 'Nie ma. Płacisz i aplikacja jest twoja.'],
        where: ['Gdzie płacisz', 'Na [kzl.io/code](https://kzl.io/code), w telefonie albo na komputerze. Kod, który trzeba tam wpisać, pokazuje zegarek.', 'W samym sklepie Connect IQ, z twojego konta Garmin.'],
        ways: ['Sposoby płatności', 'Karty i PayPal oraz inne sposoby, zależnie od kraju. Tutaj wybór jest większy.', 'Visa, Mastercard, American Express i Discover, w krajach, w których Garmin sprzedaje aplikacje.'],
        memory: ['Zegarki z małą pamięcią', 'Aplikacja zawiera też część, która obsługuje licencję, a ta zajmuje pamięć. Dlatego na takich zegarkach może być trochę prostsza albo niedostępna w tej wersji.', 'Licencją zajmuje się sklep, więc aplikacja ma całą pamięć dla siebie. Dlatego jest dostępna na kilku zegarkach więcej.'],
        again: ['Ponowna instalacja', 'Nie płacisz drugi raz. Odblokuj aplikację na [kzl.io/unlock](https://kzl.io/unlock), podając adres e-mail użyty przy płatności.', 'Nie płacisz drugi raz. Działa na każdym zgodnym zegarku na twoim koncie Garmin.'],
        back: ['Zwrot pieniędzy', 'W ciągu 30 dni, przez [pomoc Kiezel Pay](https://kiezelpay.com/contact).', 'W ciągu 48 godzin, w aplikacji Connect IQ.']
      },
      notes: [
        'Garmin Pay to także nazwa portfela, którym płaci się zegarkiem w sklepach. Do zakupu aplikacji nie jest potrzebny.',
        'Nadal się wahasz? Wybierz to, co ci wygodniejsze: aplikacja jest ta sama. Jeśli na jednej stronie nie ma twojego zegarka, sprawdź drugą. A jeśli aplikacja jest już kupiona, zobacz, [jak rozwiązać problem z zakupem albo okresem próbnym](#purchase-and-trial).'
      ]
    },
    'purchase-and-trial': {
      title: 'Jak rozwiązać problem z zakupem albo okresem próbnym?',
      has: 'Kody, płatności, potwierdzenia zakupu i zwroty',
      intro: 'Znajdź to, co dzieje się u ciebie. Niektóre odpowiedzi zależą od tego, którego przycisku sklepu użyto: „{try}” to Kiezel Pay, a „{gpay}” to Garmin.',
      list: {
        over: ['Zegarek pokazuje kod z kzl.io', 'Twoje {h} darmowe godziny minęły. Żeby zatrzymać aplikację, otwórz [kzl.io/code](https://kzl.io/code), wpisz kod z zegarka i tam zapłać. Nie rozłączaj zegarka z telefonem, a aplikacja odblokuje się sama w ciągu 5 minut. Nie chcesz jej? Po prostu ją usuń. Nic nie jest nigdy pobierane automatycznie.'],
        expired: ['Kod nie działa', 'Każdy kod jest ważny przez godzinę. Uruchom zegarek ponownie, żeby dostać nowy, i sprawdź, czy wpisany kod zgadza się z tym, który jest teraz na ekranie.'],
        other: ['Wolę zapłacić w drugi sposób', 'Zainstaluj aplikację ponownie drugim przyciskiem sklepu i usuń pierwszą. Tutaj jest [porównanie obu sposobów](#trial-or-not).'],
        paid: ['Zapłacone, a zegarek dalej prosi o kod', 'Otwórz [kzl.io/unlock](https://kzl.io/unlock) i wpisz kod z zegarka oraz adres e-mail użyty przy płatności. To musi być ten sam adres. Czy to był pakiet aplikacji (bundle)? Zobacz, [jak odblokować aplikacje z pakietu](#bundle).'],
        none: ['Zapłacone w sklepie, a kodu nie ma', 'Kod nie jest potrzebny. Z przyciskiem „{gpay}” aplikacja jest od razu odblokowana. Jeśli kod pokazuje Route Silhouette albo Football Matches, nie chodzi o płatność: służy do [połączenia ze Stravą](#route-silhouette-strava) albo do [wyboru drużyn](#football-matches-teams).'],
        receipt: ['Potrzebuję dawnego zakupu albo potwierdzenia', 'Z Kiezel Pay wszystko jest na [kiezelpay.com/purchase-history](https://kiezelpay.com/purchase-history). Z Garminem otwórz aplikację Connect IQ, dotknij swojego zdjęcia profilowego i otwórz historię zakupów.'],
        back: ['Chcę zwrotu pieniędzy', 'Z Kiezel Pay napisz do [ich działu pomocy](https://kiezelpay.com/contact) w ciągu 30 dni. Z Garminem masz 48 godzin: w historii zakupów w aplikacji Connect IQ wybierz aplikację, zgłoś problem i poproś o zwrot.'],
        free: ['Które aplikacje są darmowe?', '{free}. Nie trzeba w nich niczego odblokowywać.']
      }
    },
    bundle: {
      title: 'Pakiet aplikacji (bundle) kupiony, a zegarek nadal prosi o zakup. Co zrobić?',
      has: 'Jak odblokować każdą aplikację zakupem z Kiezel Pay',
      intro: 'Nie musisz już nic płacić. Każda aplikacja z pakietu ma własny darmowy okres próbny, {h} godziny, a gdy się skończy, zegarek pokazuje kod. Właśnie wtedy odblokowujesz aplikację, tylko raz, dzięki zakupowi, za który już zapłacono.',
      cards: {
        code: {
          title: 'Otwórz adres widoczny na zegarku',
          text: 'To [kzl.io/code](https://kzl.io/code). Otwórz go na telefonie lub komputerze.',
          alt: 'Kończy się darmowy okres próbny aplikacji, a zegarek pokazuje adres kzl.io/code i kod.'
        },
        choose: {
          title: 'Wybierz „Already Purchased”',
          text: 'Nie wpisuj kodu na tej pierwszej stronie, bo prowadzi ona do nowego zakupu. Dotknij <b>Already Purchased</b> (już kupione).',
          alt: 'Na telefonie strona prosi o kod, a palec dotyka Already Purchased.'
        },
        unlock: {
          title: 'Wpisz swój e-mail i kod',
          text: 'Podaj adres e-mail użyty przy zakupie pakietu i kod, który jest teraz na zegarku. Potem dotknij <b>Unlock</b> (odblokuj).',
          alt: 'Na telefonie wpisane są e-mail i kod, a palec dotyka Unlock.'
        },
        open: {
          title: 'Poczekaj, aż aplikacja się odblokuje',
          text: 'To trwa najwyżej 5 minut. Zegarek musi być połączony z telefonem, a telefon z internetem.',
          note: 'Kod nie zniknął? Jeśli to pole danych, wyjdź z aktywności i otwórz ją ponownie.',
          alt: 'Kod znika z ekranu zegarka, a aplikacja wraca.'
        }
      },
      list: {
        each: ['Czy muszę to zrobić z każdą aplikacją?', 'Tak, z każdą raz, gdy o to poprosi. E-mail jest zawsze ten sam, a kod to ten, który pokazuje dana aplikacja. Jeśli pakiet obejmuje też aplikacje, które wydam później, z nimi jest tak samo.'],
        none: ['Jedna z aplikacji nie pokazuje kodu', 'W takim razie nie trzeba nic robić. Albo trwa jeszcze jej darmowy okres próbny, albo jest już odblokowana.'],
        expired: ['Strona nie przyjmuje kodu', 'Każdy kod jest ważny godzinę. Uruchom zegarek ponownie, a pojawi się nowy.'],
        email: ['Strona twierdzi, że nie ma takiego zakupu', 'Sprawdź, czy to na ten e-mail przyszło potwierdzenie zakupu pakietu i czy ta aplikacja do niego należy. Jeśli wszystko się zgadza, napisz do [pomocy Kiezel Pay](https://kiezelpay.com/contact).'],
        store: ['Sklep każe zapłacić przed instalacją', 'To wersja „{gpay}”, za którą płaci się firmie Garmin. Twój pakiet jest z Kiezel Pay: zainstaluj aplikację przyciskiem „{try}”.']
      }
    },
    internet: {
      title: 'Dlaczego aplikacja prosi o dostęp do Internetu?',
      has: 'Do czego służy i które go nie potrzebują',
      intro: 'Bo potrzebuje czegoś, czego nie ma na zegarku. Połączenie idzie przez telefon, a powody są tylko trzy.',
      list: {
        license: ['Żeby obsłużyć licencję', 'Potrzebuje go każda aplikacja zainstalowana przyciskiem „{try}”, żeby odliczać okres próbny i odblokować się po zapłaceniu.'],
        data: ['Żeby pobrać coś z zewnątrz', 'Twoją trasę ze Stravy, wynik meczu albo najbliższy przypływ lub odpływ na tarczy zegarka. Tracker używa go, żeby pokazać twoją aktywność osobom, które cię śledzą.'],
        usage: ['Żeby wysłać krótką informację o użyciu', 'Na przykład, na jakim modelu zegarka działa aplikacja. Zobacz, [co jest zbierane](#usage-data).'],
        offline: ['Niektóre w ogóle o niego nie proszą', 'Z przyciskiem „{gpay}” są to {offline}.']
      }
    },
    'usage-data': {
      title: 'Czy aplikacje zbierają dane o tym, jak ich używam?',
      has: 'Co jest zbierane, a co nigdy',
      intro: 'Tak, trochę: na przykład model zegarka, jego język oraz rok urodzenia i płeć z twojego profilu Garmin. Nigdy twoje imię i nazwisko, adres e-mail ani konto Garmin. Dane nigdy nie są sprzedawane ani używane do reklam. Wszystko wyjaśnia polityka prywatności, także to, jak poprosić o ich usunięcie.',
      read: 'Przeczytaj politykę prywatności'
    }
  },
  pacer: {
    title: 'Jak używać Pacer Data Field?',
    intro: 'Podaj dystans i czas, jaki chcesz osiągnąć, a Pacer pokaże, jakiego tempa do tego potrzebujesz. Wolny początek? Tempo od razu się przelicza.',
    sports: 'Nie tylko do biegania. Pacer działa w każdej aktywności, która mierzy dystans, na przykład podczas jazdy na rowerze, marszu czy wędrówki, i pokazuje tempo albo prędkość.',
    race: {
      label: 'Przykład: bieg na 10 km w 50:00',
      alt: 'Zegarek z polem Pacer na 5. kilometrze, po 26:00. Prognoza to 52:00, na czerwono widać +2:00, a potrzebne tempo to 4:48 na km.',
      says: [
        'Zaczynasz spokojnie, po 5:12 na km.',
        'Połowa w 26:00. Jeśli dalej pobiegniesz po 4:48 na km, nadal zdążysz.',
        'Przyspieszasz do 4:40 i strata maleje.',
        'Już na zielono: znów jesteś na dobrej drodze do celu.',
        'Tak trzymaj, a skończysz przed założonym czasem.',
        'Gotowe: 49:20, 40 sekund przed założonym czasem. Wynik zostaje na ekranie.'
      ]
    },
    steps: {
      title: 'Ustaw w 4 krokach',
      install: {
        title: 'Zainstaluj',
        text: 'Oba przyciski otwierają sklep Connect IQ i dają ten sam Pacer. Darmowa wersja próbna jest dostępna na mniej zegarków, więc jeśli nie ma tam twojego, użyj drugiego przycisku. Potem poczekaj, aż zegarek się zsynchronizuje.',
        trial: '{h} godziny za darmo. Potem decyzja należy do ciebie.',
        buy: 'Przez oficjalny system płatności Garmin.',
        alt: 'Aplikacja przechodzi z telefonu na zegarek.'
      },
      goal: {
        title: 'Ustaw cel',
        text: 'W telefonie otwórz Pacer w aplikacji Connect IQ i dotknij opcji <b>Ustawienia</b>. Dystans podaje się w metrach, więc 10 km to 10000. Czas podaje się w godzinach, minutach i sekundach. Tam też możesz zmienić tempo na prędkość.',
        alt: 'Ustawienia w telefonie: dystans docelowy 10000, 0 godzin, 50 minut i 0 sekund.'
      },
      add: {
        title: 'Daj mu osobny ekran',
        text: 'Na zegarku wybierz aktywność, na przykład Bieg, i dodaj ekran danych tylko dla Pacera, z jednym polem:',
        path: { hold: 'Przytrzymaj MENU', run: 'Bieg', settings: 'Ustawienia biegu', one: '1 pole', iq: 'Pola Connect IQ' },
        note: 'Zrób to samo w każdej aktywności, w której chcesz używać Pacera. Nazwy różnią się trochę w zależności od zegarka. W Instinct 2 wybierz układ z dwoma polami.',
        alt: 'Menu zegarka, jedno po drugim, aż do Pacer Data Field.'
      },
      go: {
        title: 'Ruszaj',
        text: 'Rozpocznij aktywność i przewiń do ekranu Pacera. Potem trzymaj tempo, które podpowiada.',
        alt: 'Zegarek przechodzi z innego ekranu danych na ekran Pacera.'
      }
    },
    parts: {
      title: 'Co mówi każda liczba',
      alt: 'Ekran Pacera na 5. kilometrze z przykładu.',
      dist: ['Dystans', 'Tyle już za tobą.'],
      own: ['Twoje tempo', 'Na zmianę: średnie ({avg}) i chwilowe ({now}).'],
      left: ['Ile zostało', 'Pozostały dystans i twój czas końcowy, jeśli utrzymasz średnie tempo.'],
      need: ['Potrzebne tempo', 'Stąd do mety. Tego się trzymaj.'],
      gap: ['Przewaga lub strata', 'Przewidywana różnica względem celu na koniec. Zielony kolor i − oznaczają przewagę, czerwony i + stratę.'],
      time: ['Czas', 'Twój czas do tej pory.'],
      hr: ['Kolorowy łuk', 'Twoje tętno i jego strefa, na większości okrągłych zegarków z kolorowym ekranem. Możesz go wyłączyć w ustawieniach.']
    }
  },
  'split-pacer-pro': {
    title: 'Jak używać Split Pacer Pro?',
    intro: 'Podaj czas, jaki chcesz mieć na mecie, i do 4 międzyczasów po drodze. Ekran pokazuje, jakiego tempa potrzebujesz do następnego międzyczasu i z jakim czasem dotrzesz na metę. Strata czasu na podbiegu? Wszystko od razu się przelicza.',
    sports: 'Nie tylko do biegania. Split Pacer Pro działa w każdej aktywności, która mierzy dystans, na przykład podczas jazdy na rowerze, marszu czy wędrówki, i pokazuje tempo albo prędkość.',
    race: {
      label: 'Przykład: 10 km w 50:00, z międzyczasami na 3. i 6. km',
      alt: 'Zegarek ze Split Pacer Pro na 4,5 km, między międzyczasami z 3. i 6. km. Prognoza na 6. km to 30:30, na czerwono widać +0:30, a potrzebne tempo to 4:45 na km. Niżej meta: 50:50, 50 sekund straty.',
      says: [
        'Zaczynasz szybko, po 4:55 na km.',
        'Pierwszy międzyczas, 15 sekund przewagi. Następny odcinek pojawia się sam.',
        'Na podbiegu zwalniasz do 5:25. Przewaga topnieje i zaczynasz tracić.',
        'Koniec podbiegu, minuta straty. Do mety potrzebujesz teraz 4:45 na km.',
        'Z górki biegniesz po 4:40 i strata maleje.',
        'Już na zielono: znów jesteś na dobrej drodze do celu.',
        'Gotowe: 49:40, 20 sekund przed założonym czasem. Wynik zostaje na ekranie.'
      ]
    },
    steps: {
      title: 'Ustaw w 5 krokach',
      install: {
        title: 'Zainstaluj',
        text: 'Oba przyciski otwierają sklep Connect IQ i dają ten sam Split Pacer Pro. Darmowa wersja próbna jest dostępna na mniej zegarków, więc jeśli nie ma tam twojego, użyj drugiego przycisku. Potem poczekaj, aż zegarek się zsynchronizuje.',
        alt: 'Aplikacja przechodzi z telefonu na zegarek.'
      },
      goal: {
        title: 'Ustaw cel końcowy',
        text: 'W telefonie otwórz Split Pacer Pro w aplikacji Connect IQ i dotknij opcji <b>Ustawienia</b>. Na początku jest cel końcowy. Dystans podaje się w metrach, nawet jeśli zegarek pokazuje mile, więc 10 km to 10000. Czas podaje się w godzinach, minutach i sekundach.',
        alt: 'Ustawienia w telefonie: dystans końcowy 10000, 0 godzin, 50 minut i 0 sekund.'
      },
      splits: {
        title: 'Dodaj międzyczasy',
        text: 'Niżej wybierz, ile międzyczasów chcesz (w aplikacji nazywają się „splits”), i do każdego podaj dystans i czas, od najbliższego do najdalszego. Jedno i drugie liczy się od startu: 3 km w 15:00, 6 km w 30:00.',
        note: 'Niektóre zegarki pozwalają na najwyżej 2 międzyczasy. Wolisz podać tempo zamiast czasu? Na większości zegarków jest taka opcja: chodzi o średnie tempo od startu, na km. Na końcu listy możesz przełączyć ekran z tempa na prędkość.',
        alt: 'Ustawienia w telefonie: 2 międzyczasy, 3000 metrów w 15 minut i 6000 metrów w 30 minut.'
      },
      add: {
        title: 'Daj mu osobny ekran',
        text: 'Na zegarku wybierz aktywność, na przykład Bieg, i dodaj ekran danych tylko dla Split Pacer Pro, z jednym polem:',
        note: 'Zrób to samo w każdej aktywności, w której chcesz go używać. Nazwy różnią się trochę w zależności od zegarka. W Instinct 2 wybierz układ z dwoma polami.',
        alt: 'Menu zegarka, jedno po drugim, aż do Split Pacer Pro.'
      },
      go: {
        title: 'Ruszaj',
        text: 'Rozpocznij aktywność, przewiń do ekranu Split Pacer Pro i trzymaj tempo, które podpowiada. Gdy ukończysz odcinek, wynik przechodzi na górę ekranu, a następny odcinek pojawia się sam.',
        note: 'W przypadku większości zegarków międzyczasy zobaczysz potem także w Garmin Connect.',
        alt: 'Zegarek przechodzi na ekran Split Pacer Pro. Na 3. km kończy się pierwszy odcinek, w 14:45, i pojawia się odcinek do 6. km.'
      }
    },
    parts: {
      title: 'Co mówi każda liczba',
      alt: 'Ekran Split Pacer Pro na 4,5 km z przykładu.',
      seg: ['Bieżący odcinek', 'Gdzie się zaczyna i gdzie się kończy.'],
      last: ['Ostatni międzyczas', 'Dystans, twój czas w tym miejscu i różnica względem planu.'],
      gap: ['Przewaga lub strata', 'Przewidywana różnica względem planu na końcu tego odcinka. Zielony kolor i − oznaczają przewagę, czerwony i + stratę.'],
      need: ['Potrzebne tempo', 'Stąd do końca tego odcinka. Tego się trzymaj. Jeśli widzisz --, czas ustawiony na ten odcinek już minął.'],
      now: ['Twoje tempo w tej chwili', 'Zielone, gdy wystarcza, czerwone, gdy jest za wolne.'],
      eta: ['Twój czas na końcu odcinka', 'Łączny czas, z jakim tam dotrzesz, jeśli utrzymasz średnie tempo.'],
      time: ['Czas', 'Twój czas do tej pory.'],
      dist: ['Dystans', 'Tyle już za tobą. Pasek wypełnia się do końca odcinka.'],
      hr: ['Kolorowy łuk', 'Twoje tętno i jego strefa, na okrągłych zegarkach z kolorowym ekranem. Możesz go wyłączyć w ustawieniach.'],
      finish: ['Meta', 'Po lewej dystans i tempo, jakiego potrzebujesz, żeby osiągnąć cel. Po prawej przewidywana przewaga lub strata i twój czas końcowy. Po ostatnim międzyczasie meta zajmuje główne miejsce na ekranie.'],
      note: 'Niektóre zegarki, na przykład te bez kolorowego ekranu, pokazują mniej liczb. Wtedy kieruj się znakiem: − to przewaga, + to strata.'
    }
  },
  'live-time-predictor': {
    title: 'Jak używać Live Time Predictor?',
    intro: 'Pokazuje twój czas końcowy na maksymalnie 5 dystansach naraz, jeszcze zanim dotrzesz na metę. Czy to dzień na rekord? Zobaczysz, jak się zbliża.',
    sports: 'Nie tylko do biegania. Live Time Predictor działa w każdej aktywności, która mierzy dystans, na przykład podczas jazdy na rowerze, marszu czy wędrówki.',
    race: {
      label: 'Przykład: bieg na 10 km, z rekordem życiowym 52:00',
      alt: 'Zegarek z Live Time Predictor na 6. km, w 31:30. 5 km jest na zielono, pokonane w 26:30. Przewiduje 52:30 na 10 km, 1:18:45 na 15 km, 1:50:45 na 21,1 km i 3:41:31 na 42,2 km.',
      says: [
        'Zaczynasz spokojnie. Tak dalej, a 10 km zajmie ci około 55 minut.',
        'Przyspieszasz do 5:00 na km i wszystkie prognozy zaczynają spadać.',
        '5 km w 26:30. Robi się zielone, a twój czas tam zostaje.',
        'Prognoza na 10 km dalej spada. Już poniżej 53 minut.',
        '10 km w 52:00: dokładnie twój rekord.',
        'Tak trzymaj, a będzie nowy rekord.',
        '10 km w 51:30, twój najlepszy czas w życiu. Dłuższe dystanse pokazują, co dałoby ci to tempo.'
      ]
    },
    steps: {
      title: 'Ustaw w 4 krokach',
      install: {
        title: 'Zainstaluj',
        text: 'Przycisk otwiera sklep Connect IQ. Live Time Predictor jest darmowy. Potem poczekaj, aż zegarek się zsynchronizuje.',
        alt: 'Aplikacja przechodzi z telefonu na zegarek.'
      },
      distances: {
        title: 'Wybierz dystanse',
        text: 'Na początku ustawione są 5, 10, 15, 21,1 i 42,2 km. Jeśli o to ci chodzi, pomiń ten krok. Żeby je zmienić, otwórz w telefonie Live Time Predictor w aplikacji Connect IQ i dotknij opcji <b>Ustawienia</b>. Wybierz, ile ma być na ekranie, najwyżej 5, i wpisz każdy w metrach.',
        note: 'Można też ustawić do 3 alertów: co ustaloną liczbę minut albo metrów zegarek wibruje i pokazuje twoją wiadomość, na przykład przypomnienie, żeby się napić.',
        alt: 'Ustawienia w telefonie: 5 dystansów na ekranie, czyli 5000, 10000, 15000, 21097 i 42195 metrów.'
      },
      add: {
        title: 'Daj mu osobny ekran',
        text: 'Na zegarku wybierz aktywność, na przykład Bieg, i dodaj ekran danych tylko dla Live Time Predictor, z jednym polem:',
        note: 'Zrób to samo w każdej aktywności, w której chcesz go używać. Nazwy różnią się trochę w zależności od zegarka. W Instinct 2 wybierz układ z dwoma polami.',
        alt: 'Menu zegarka, jedno po drugim, aż do Live Time Predictor.'
      },
      go: {
        title: 'Ruszaj',
        text: 'Rozpocznij aktywność i przewiń do ekranu Live Time Predictor. Prognozy będą z tobą do samego końca.',
        alt: 'Zegarek przechodzi z innego ekranu danych na ekran Live Time Predictor.'
      }
    },
    parts: {
      title: 'Co mówi każda liczba',
      alt: 'Ekran Live Time Predictor na 6. km z przykładu.',
      dist: ['Dystans', 'Tyle już za tobą.'],
      own: ['Twoje średnie tempo', 'Zielone, gdy w tej chwili poruszasz się szybciej niż średnio, czerwone, gdy wolniej.'],
      reached: ['Pokonany dystans', 'Robi się zielony, a twój czas w tym miejscu zostaje na ekranie.'],
      next: ['Następne dystanse', 'Twój czas na każdym z nich, jeśli utrzymasz średnie tempo.'],
      time: ['Czas', 'Twój czas do tej pory.']
    }
  },
  tracker: {
    title: 'Jak używać Tracker Data Field?',
    intro: 'Rodzina i znajomi śledzą twoją aktywność skądkolwiek, na każdym telefonie albo komputerze. Nie potrzebują aplikacji ani konta, wystarczy strona i twój Track ID.',
    sports: 'Nie tylko do biegania. Tracker działa w każdej aktywności, która mierzy dystans, na przykład podczas jazdy na rowerze, marszu czy wędrówki.',
    race: {
      label: 'Przykład: co widzą kibice, gdy biegniesz 10 km',
      alt: 'Telefon ze stroną, którą otwierają kibice, na 4,81 km z przykładu: 25:00, średnie tempo 5:11 na km, status „Nagrywanie” i następna aktualizacja za 5:00.',
      says: [
        'Ruszasz. Co 5 minut zegarek wysyła twoje wyniki.',
        'Pierwsza aktualizacja: 0,95 km w 5:00.',
        'Biegniesz dalej, a strona odlicza czas do następnej.',
        'Po 25 minutach kibice widzą 4,81 km po 5:11 na km.',
        'Nie muszą nic robić. Liczby zmieniają się same.',
        'Gotowe: 10 km w 50:30. Kibice też już wiedzą.'
      ]
    },
    steps: {
      title: 'Ustaw w 5 krokach',
      install: {
        title: 'Zainstaluj',
        text: 'Oba przyciski otwierają sklep Connect IQ i dają ten sam Tracker. Niektóre zegarki są dostępne tylko pod jednym z nich, więc jeśli nie ma tam twojego, użyj drugiego przycisku. Potem poczekaj, aż zegarek się zsynchronizuje.',
        alt: 'Aplikacja przechodzi z telefonu na zegarek.'
      },
      add: {
        title: 'Daj mu osobny ekran',
        text: 'Na zegarku wybierz aktywność, na przykład Bieg, i dodaj ekran danych tylko dla Trackera, z jednym polem:',
        note: 'Zrób to samo w każdej aktywności, w której chcesz go używać. Nazwy różnią się trochę w zależności od zegarka. W Instinct 2 wybierz układ z dwoma polami.',
        alt: 'Menu zegarka, jedno po drugim, aż do Tracker Data Field.'
      },
      share: {
        title: 'Udostępnij swój Track ID',
        text: 'Otwórz aktywność i przewiń do ekranu Trackera. Widoczny tam kod to twój Track ID. Wyślij go kibicom razem z adresem <b>apps.mmendelson.com/tracker</b>. Jest taki sam w każdej aktywności, więc robisz to tylko raz.',
        note: 'Chcesz nowy? W telefonie otwórz Tracker w aplikacji Connect IQ, dotknij opcji Ustawienia i włącz opcję tworzenia nowego Track ID. Dostanie go twoja następna aktywność, a opcja wyłączy się sama, żeby nowy kod już został.',
        alt: 'Zegarek pokazuje Track Id: 7K2QX. Kod trafia do znajomej osoby w wiadomości, razem z adresem strony.'
      },
      follow: {
        title: 'Kibice wpisują go na stronie',
        text: 'Otwierają stronę, wpisują twój Track ID i dotykają <b>{track}</b>. To wszystko. Od tej pory strona odświeża się sama co 5 minut.',
        note: 'Gdy rozpoczynasz aktywność, pierwsze liczby mogą się pojawić dopiero po 10 minutach.',
        alt: 'Na stronie ktoś wpisuje 7K2QX i dotyka „Śledź”. Liczby z aktywności się pojawiają i zmieniają co 5 minut.'
      },
      go: {
        title: 'Ruszaj',
        text: 'Rozpocznij aktywność i weź ze sobą telefon, połączony z zegarkiem i z Internetem. To telefon wysyła twoje wyniki.',
        note: 'Na koniec odczekaj około 5 minut między zatrzymaniem a zapisaniem, żeby kibice dostali końcowe wyniki. Mogą je oglądać do 24 godzin.',
        alt: 'Zegarek przechodzi z innego ekranu danych do ekranu z Track ID.'
      }
    },
    parts: {
      title: 'Co widzą kibice',
      alt: 'Liczby na stronie na 4,81 km z przykładu.',
      next: ['Następna aktualizacja', 'Za ile strona sama pokaże nowe liczby.'],
      clock: ['Czas na zegarku', 'Kiedy zegarek wysłał te liczby. Jeśli jesteś w innej strefie czasowej, to twoja godzina, nie ich.'],
      elapsed: ['Czas trwania', 'Jak długo trwa aktywność, bez przerw.'],
      pace: ['Tempo i prędkość', 'Twoja średnia od startu.'],
      dist: ['Dystans', 'Tyle już za tobą.'],
      heart: ['Tętno', 'Twoja średnia od startu.'],
      laps: ['Okrążenia', 'Bieżące okrążenie. Jeśli zegarek zaznacza je co km, to także kilometr, na którym jesteś.'],
      status: ['Status', 'Czy aktywność trwa, jest wstrzymana czy zakończona.'],
      note: 'Niżej na stronie widać też, jaki masz zegarek i jaki sport uprawiasz.'
    }
  },
  'live-predictor-premium': {
    title: 'Jak używać Live Predictor Premium?',
    intro: 'Wybierz do 5 celów, a każdy z nich to dystans albo czas. Ekran pokazuje twój czas na każdym dystansie i to, jak daleko dotrzesz w każdym czasie, na podstawie dotychczasowego przebiegu aktywności.',
    sports: 'Nie tylko do biegania. Live Predictor Premium działa w każdej aktywności, która mierzy dystans, na przykład podczas jazdy na rowerze, marszu czy wędrówki, i pokazuje tempo albo prędkość.',
    race: {
      label: 'Przykład: 5 km, 30 minut i 10 km w jednym biegu',
      alt: 'Zegarek z Live Predictor Premium na 5,4 km, w 28:06. 5 km jest na zielono, pokonane w 26:10. Przewiduje 5,77 km w 30 minut i 52:02 na 10 km.',
      says: [
        'Zaczynasz spokojnie. Tak dalej, a 10 km zajmie ci około 53 minut.',
        'Przyspieszasz do 4:50 na km i wszystkie trzy się poprawiają.',
        'Pierwszy cel: 5 km w 26:10. Robi się zielony i zostaje na ekranie.',
        'Następny cel to czas. Jak daleko dotrzesz w 30 minut?',
        '5,79 km. Ten też jest już zaliczony.',
        'Zostało tylko 10 km, a czas dalej spada.',
        '10 km w 50:20. Wszystkie trzy wyniki zostają na ekranie.'
      ]
    },
    steps: {
      title: 'Ustaw w 4 krokach',
      install: {
        title: 'Zainstaluj',
        text: 'Oba przyciski otwierają sklep Connect IQ i dają ten sam Live Predictor Premium. Niektóre zegarki są dostępne tylko pod jednym z nich, więc jeśli nie ma tam twojego, użyj drugiego przycisku. Potem poczekaj, aż zegarek się zsynchronizuje.',
        alt: 'Aplikacja przechodzi z telefonu na zegarek.'
      },
      targets: {
        title: 'Wybierz cele',
        text: 'W telefonie otwórz Live Predictor Premium w aplikacji Connect IQ i dotknij opcji <b>Ustawienia</b>. Wybierz, ile chcesz celów, i wpisz każdy dystans w metrach. Wolisz czas? Włącz przełącznik nad tym dystansem i podaj godziny, minuty i sekundy.',
        note: 'Niektóre zegarki pozwalają na najwyżej 3 cele. Większość ma też do 3 alertów: co ustaloną liczbę minut albo metrów zegarek wibruje i pokazuje twoją wiadomość, na przykład przypomnienie, żeby się napić. Tam też możesz zmienić tempo na prędkość.',
        alt: 'Ustawienia w telefonie: 3 cele, czyli 5000 metrów, 30 minut i 10000 metrów.'
      },
      add: {
        title: 'Daj mu osobny ekran',
        text: 'Na zegarku wybierz aktywność, na przykład Bieg, i dodaj ekran danych tylko dla Live Predictor Premium, z jednym polem:',
        note: 'Zrób to samo w każdej aktywności, w której chcesz go używać. Nazwy różnią się trochę w zależności od zegarka. W Instinct 2 wybierz układ z dwoma polami.',
        alt: 'Menu zegarka, jedno po drugim, aż do Live Predictor Premium.'
      },
      go: {
        title: 'Ruszaj',
        text: 'Rozpocznij aktywność i przewiń do ekranu Live Predictor Premium. Prognozy będą z tobą do samego końca.',
        alt: 'Zegarek przechodzi z innego ekranu danych na ekran Live Predictor Premium.'
      }
    },
    parts: {
      title: 'Co mówi każda liczba',
      alt: 'Ekran Live Predictor Premium na 5,4 km z przykładu.',
      dist: ['Dystans', 'Tyle już za tobą.'],
      own: ['Twoje tempo', 'Twoja średnia ({avg}). Zielona, gdy w tej chwili poruszasz się szybciej, czerwona, gdy wolniej. W ustawieniach możesz zamiast niej pokazać tempo chwilowe ({now}) albo oba na zmianę.'],
      reached: ['Osiągnięty cel', 'Robi się zielony, a twój wynik zostaje na ekranie.'],
      byTime: ['Czas, który jest przed tobą', 'Jak daleko dotrzesz w tym czasie, jeśli utrzymasz średnie tempo.'],
      byDistance: ['Dystans, który jest przed tobą', 'Twój czas na tym dystansie, jeśli utrzymasz średnie tempo.'],
      time: ['Czas', 'Twój czas do tej pory.']
    }
  },
  'live-pace-speed-calculator': {
    title: 'Jak używać Live Pace Speed Calculator?',
    intro: 'Ustaw do 5 celów, każdy z dystansem i czasem. Ekran pokazuje, jakiego tempa wymaga każdy z nich od tego miejsca, a kolor mówi, czy poruszasz się wystarczająco szybko.',
    sports: 'Nie tylko do biegania. Live Pace Speed Calculator działa w każdej aktywności, która mierzy dystans, na przykład podczas jazdy na rowerze, marszu czy wędrówki, i pokazuje tempo albo prędkość.',
    race: {
      label: 'Przykład: 5 km w 26:00, a 10 km w 52:00 albo nawet w 50:00',
      alt: 'Zegarek z Live Pace Speed Calculator na 7. km, w 35:52. 5 km jest na zielono, pokonane w 25:40. Na 10 km w 52:00 potrzeba 5:22 na km, na biało. Na 10 km w 50:00 potrzeba 4:42 na km, na czerwono.',
      says: [
        'Zaczynasz po 5:20 na km. Wszystkie trzy cele wymagają więcej, więc są czerwone.',
        'Przyspieszasz do 4:50. Teraz to wystarcza na wszystkie i robią się białe.',
        '5 km w 25:40. Pierwszy cel robi się zielony, z twoim czasem.',
        'Po 5:06 na km zdążysz w 52:00. Na 50:00 to za mało.',
        '50 minut mija na 9,77 km. Ten cel zostaje czerwony.',
        'Drugi jest nadal w zasięgu.',
        '10 km w 51:10. Dwa cele z trzech.'
      ]
    },
    steps: {
      title: 'Ustaw w 4 krokach',
      install: {
        title: 'Zainstaluj',
        text: 'Oba przyciski otwierają sklep Connect IQ i dają ten sam Live Pace Speed Calculator. Niektóre zegarki są dostępne tylko pod jednym z nich, więc jeśli nie ma tam twojego, użyj drugiego przycisku. Potem poczekaj, aż zegarek się zsynchronizuje.',
        alt: 'Aplikacja przechodzi z telefonu na zegarek.'
      },
      goals: {
        title: 'Ustaw cele',
        text: 'W telefonie otwórz Live Pace Speed Calculator w aplikacji Connect IQ i dotknij opcji <b>Ustawienia</b>. Wybierz, ile chcesz celów, najwyżej 5, i do każdego podaj dystans w metrach oraz czas w godzinach, minutach i sekundach.',
        note: 'Dwa cele mogą mieć ten sam dystans: bezpieczny czas i ten wymarzony. Tam też możesz zmienić tempo na prędkość.',
        alt: 'Ustawienia w telefonie: 3 cele, czyli 5000 metrów w 26 minut, 10000 metrów w 52 minuty i 10000 metrów w 50 minut.'
      },
      add: {
        title: 'Daj mu osobny ekran',
        text: 'Na zegarku wybierz aktywność, na przykład Bieg, i dodaj ekran danych tylko dla Live Pace Speed Calculator, z jednym polem:',
        note: 'Zrób to samo w każdej aktywności, w której chcesz go używać. Nazwy różnią się trochę w zależności od zegarka. W Instinct 2 wybierz układ z dwoma polami.',
        alt: 'Menu zegarka, jedno po drugim, aż do Live Pace Speed Calculator.'
      },
      go: {
        title: 'Ruszaj',
        text: 'Rozpocznij aktywność, przewiń do ekranu Live Pace Speed Calculator i trzymaj tempo tego celu, na którym ci zależy.',
        alt: 'Zegarek przechodzi z innego ekranu danych na ekran Live Pace Speed Calculator.'
      }
    },
    parts: {
      title: 'Co mówi każda liczba',
      alt: 'Ekran Live Pace Speed Calculator na 7. km z przykładu.',
      dist: ['Dystans', 'Tyle już za tobą.'],
      own: ['Twoje tempo', 'Na zmianę średnia ({avg}) i tempo chwilowe ({now}). Czerwone, gdy poruszasz się wolniej niż średnio.'],
      reached: ['Osiągnięty cel', 'Robi się zielony i pokazuje twój czas.'],
      enough: ['Biały cel', 'Tempo, jakiego wymaga od tego miejsca. Biały kolor oznacza, że w tej chwili poruszasz się wystarczająco szybko. Wiersz powyżej pokazuje na zmianę dystans i czas celu.'],
      faster: ['Czerwony cel', 'Musisz poruszać się szybciej niż teraz. Jeśli czas skończy się, zanim tam dotrzesz, cel zostaje czerwony i pokazuje, jak daleko udało się dotrzeć.'],
      time: ['Czas', 'Twój czas do tej pory.']
    }
  },
  'football-matches': {
    title: 'Jak używać tarczy Football Matches?',
    intro: 'Wybierz drużyny raz, a zegarek pokaże ich następny mecz, wynik na żywo i strzelców bramek.',
    also: 'Obserwuj kluby i reprezentacje, łącznie do 200.',
    race: {
      label: 'Przykład: dzień meczu',
      alt: 'Zegarek z tarczą Football Matches o 17:40: Harbor 2–1 Oakvale, na żywo, 86. minuta, ostatnia bramka: Costa.',
      slider: 'Czas',
      says: [
        'Przed meczem widzisz, kto gra następny i kiedy.',
        'Pół godziny wcześniej zaczyna się odliczanie.',
        'Początek meczu. Widzisz minutę, wynik i strzelców bramek.',
        'Przerwa.',
        'Druga połowa. Wynik odświeża się mniej więcej co 5 minut.',
        'Koniec meczu, a wynik końcowy zostaje jeszcze przez około pół godziny.',
        'Potem pojawia się twój następny mecz, a nad nim ostatni wynik.'
      ]
    },
    steps: {
      title: 'Ustaw w 4 krokach',
      install: {
        title: 'Zainstaluj',
        text: 'Oba przyciski otwierają sklep Connect IQ i dają tę samą tarczę zegarka. Darmowa wersja próbna jest dostępna na mniej zegarków, więc jeśli nie ma tam twojego, użyj drugiego przycisku. Potem poczekaj, aż zegarek się zsynchronizuje.',
        then: 'Jeśli nie ma jej jeszcze na ekranie zegarka, wybierz ją tam:',
        alt: 'Tarcza instaluje się w telefonie. Potem zegarek się synchronizuje i ją otrzymuje.'
      },
      code: {
        title: 'Odbierz kod',
        text: 'Za pierwszym razem zegarek pokazuje kod z 5 znaków. Trzymaj telefon w pobliżu, połączony z zegarkiem i z Internetem. Może to potrwać kilka minut.',
        alt: 'Zegarek czeka na kod, a potem go pokazuje: ZA8MG.'
      },
      teams: {
        title: 'Wybierz drużyny',
        text: 'W telefonie albo na komputerze otwórz {page}, wpisz kod i zaznacz drużyny, które obserwujesz. Jeśli dwie z nich grają o tej samej porze, zegarek pokazuje tę, która jest wyżej na twojej liście, więc ustaw je w wybranej kolejności.',
        note: 'Chcesz później zmienić drużyny? Otwórz tę samą stronę i wpisz ten sam kod. Jeśli już go nie masz, znajdziesz go w ustawieniach aplikacji.',
        alt: 'Na stronie wpisuje się kod, zaznacza dwie drużyny, ustala ich kolejność i gotowe.'
      },
      go: {
        title: 'Gotowe',
        text: 'Po kilku minutach zegarek pokazuje następny mecz. W dni meczowe ekran zmienia się sam: nie trzeba niczego otwierać ani uruchamiać.',
        note: 'Wiadomości przychodzą przez telefon, więc trzymaj go w pobliżu, z dostępem do Internetu.',
        alt: 'Kod na zegarku ustępuje miejsca następnemu meczowi: Harbor kontra Oakvale, dziś o 16:00.'
      }
    },
    parts: {
      title: 'Co jest na ekranie',
      alt: 'Zegarek z tarczą Football Matches podczas meczu, ze wszystkim, co pokazuje.',
      date: ['Data i godzina', 'W ustawieniach możesz dodać sekundy.'],
      data: ['Dwie twoje liczby', 'Tętno i bateria, dopóki nie wybierzesz innych w ustawieniach.'],
      tag: ['Co się dzieje', '{live}, gdy trwa mecz. Przez pół godziny przed nim jest tam {soon}.'],
      minute: ['Minuta', 'Ile już trwa mecz albo ile zostało do jego początku. Puste, gdy nie ma oficjalnej minuty, na przykład w przerwie.'],
      state: ['Rozgrywki', 'I faza meczu. Przed nim jest tu godzina rozpoczęcia, a po nim {end}.'],
      score: ['Wynik', 'Gospodarze są po lewej.'],
      goal: ['Ostatnia bramka', 'Kto i kiedy strzelił, jeśli jest taka informacja.']
    }
  },
  'route-silhouette': {
    title: 'Jak używać Route Silhouette?',
    intro: 'Idź pobiegać, pojeździć na rowerze albo na wędrówkę, a rysunek trasy pojawi się na tarczy zegarka razem z dystansem, tempem i czasem. Trafia tam sam, prosto ze Stravy.',
    also: 'Są dwie wersje, darmowa i Premium. Konfiguruje się je tak samo, więc ta odpowiedź dotyczy obu.',
    race: {
      label: 'Przykład: od aktywności do tarczy zegarka',
      alt: 'Zegarek z Route Silhouette: rysunek trasy na czerwono, 8.20 km, tempo 5:30 i czas 45.06.',
      slider: 'Przykład',
      says: [
        'Ruszasz jak zwykle i nagrywasz aktywność.',
        'Zapisujesz ją i trafia do Stravy.',
        'Zegarek szuka jej sam. Zwykle trwa to kilka minut, najwyżej godzinę.',
        'I jest: twoja trasa, z dystansem, tempem i czasem.'
      ]
    },
    versions: {
      title: 'Darmowa czy Premium?',
      free: ['Darmowa', [
        'Twoja trasa, dystans, tempo albo prędkość i czas.',
        'Jeden układ, a kolory wybierasz ty.'
      ]],
      premium: ['Premium', [
        'Trzy układy, ze zdjęciem w tle albo bez.',
        'Więcej do pokazania: tętno, bateria, kroki, najbliższy przypływ lub odpływ i inne liczby z twojego dnia.',
        'Wybierasz, która aktywność zostaje na ekranie i co chcesz o niej widzieć.'
      ]],
      note: 'To dwie osobne aplikacje. Jeśli przechodzisz z jednej na drugą, odbierz w nowej kod i połącz Stravę ponownie.'
    },
    steps: {
      title: 'Ustaw w 4 krokach',
      install: {
        title: 'Zainstaluj',
        text: 'Pierwszy przycisk to wersja darmowa. Dwa pozostałe dają to samo Premium. Jeśli twojego zegarka nie ma tam, gdzie jest okres próbny, użyj ostatniego. Potem poczekaj, aż zegarek się zsynchronizuje.',
        then: 'Jeśli nie ma jej jeszcze na ekranie zegarka, wybierz ją tam:',
        free: 'Wersja darmowa.',
        trial: 'Premium. {h} godziny za darmo. Potem decyzja należy do ciebie.',
        buy: 'Premium. Przez oficjalny system płatności Garmin.',
        alt: 'Tarcza instaluje się w telefonie. Potem zegarek się synchronizuje i ją otrzymuje.'
      },
      code: {
        title: 'Odbierz kod',
        text: 'Za pierwszym razem zegarek prosi o kod i pokazuje go w ciągu 5 minut. Kod ma 4 znaki. Trzymaj telefon w pobliżu, z dostępem do Internetu.',
        note: 'Kod jest ważny przez godzinę. Potem zegarek pokazuje nowy, więc zawsze używaj tego, który jest na ekranie.',
        alt: 'Zegarek czeka na kod, a potem go pokazuje: K7P2.'
      },
      strava: {
        title: 'Połącz Stravę',
        text: 'W telefonie albo na komputerze otwórz {page}, wpisz kod i dotknij <b>Next</b>. Zaloguj się do Stravy, zostaw zaznaczone pola i zezwól na dostęp. Gotowe, gdy pojawi się <b>Paired Successfully</b>.',
        note: 'Twoje aktywności muszą same trafiać do Stravy. Jeśli jeszcze tak nie jest, najpierw połącz Stravę w aplikacji Garmin Connect.',
        alt: 'Na stronie wpisuje się kod. Potem Strava prosi o zgodę i zegarek jest połączony.'
      },
      go: {
        title: 'Poczekaj na trasę',
        text: 'Twoja ostatnia aktywność z GPS pojawia się po około 10 minutach. Od tej pory każda nowa przychodzi sama, zwykle w kilka minut, a zawsze w ciągu mniej więcej godziny.',
        alt: 'Tarcza zegarka jeszcze bez danych, a potem z trasą, 8.20 km, tempo 5:30 i czas 45.06.'
      }
    },
    parts: {
      title: 'Co jest na ekranie',
      alt: 'Zegarek z darmową wersją Route Silhouette, ze wszystkim, co pokazuje.',
      route: ['Twoja trasa', 'Rysunek ostatniej aktywności, która ma mapę.'],
      dist: ['Dystans', 'W kilometrach albo milach.'],
      pace: ['Tempo', 'Twoja średnia. Zamiast tempa może być prędkość.'],
      time: ['Czas', 'Czas spędzony w ruchu, w minutach i sekundach. Z godzinami wygląda tak: 1:00.40.'],
      clock: ['Godzina i data', 'Sekundy pojawiają się, gdy uniesiesz nadgarstek.'],
      note: 'To jest wersja darmowa. Premium pokazuje to samo i więcej, w wybranym przez ciebie układzie.'
    },
    trouble: {
      title: 'Jeśli trasa się nie pojawia albo trwa to zbyt długo',
      intro: 'Sprawdzaj po kolei, zaczynając od najprostszego.',
      list: {
        map: ['Czy aktywność jest w Stravie, z mapą?', 'Stamtąd bierze ją zegarek. Aktywność bez mapy, na przykład na bieżni, nie ma trasy, więc na zegarku zostaje ostatnia, którą miał.'],
        phone: ['Czy telefon jest w pobliżu?', 'Zegarek szuka trasy przez telefon i tylko wtedy, gdy Route Silhouette jest używaną tarczą. Sprawdź, czy zegarek jest połączony, a telefon ma dostęp do Internetu.'],
        hour: ['Czy minęła już godzina?', 'Zwykle wystarcza kilka minut, ale może to potrwać i tyle.'],
        activity: ['Czy w Premium ustawiona jest najnowsza aktywność?', 'W ustawieniach opcja <b>{activity}</b> musi mieć wartość <b>{latest}</b>. W przeciwnym razie na ekranie zostaje wybrana aktywność.'],
        code: ['Czy na zegarku jest kod z 4 znaków?', 'To znaczy, że Strava nie jest połączona. Otwórz {page}, wpisz kod, który jest teraz na ekranie, i zostaw zaznaczone pola w Stravie.'],
        stopped: ['Działało i przestało?', 'Otwórz {page} i dotknij <b>Reconnect with Strava</b>. Kod nie jest do tego potrzebny. Jeśli zegarek pokaże nowy, wpisz go tam.'],
        kzl: ['Czy prosi o kod z kzl.io?', 'To inny kod: skończył się darmowy okres próbny Premium. Zobacz, [jak rozwiązać problem z zakupem albo okresem próbnym](#purchase-and-trial).'],
        help: ['Nadal nic?', 'Napisz do mnie. Na stronie aplikacji w sklepie Connect IQ wybierz opcję zgłoszenia problemu i napisz, jaki masz zegarek.']
      }
    }
  },
  'which-data-field': {
    title: 'Którego pola danych użyć?',
    has: 'Do czego służy każde z nich, obok siebie',
    intro: 'Zacznij od tego, co chcesz wiedzieć w trakcie aktywności. Wszystkie działają wszędzie tam, gdzie mierzy się dystans, nie tylko w bieganiu.',
    free: 'Darmowe',
    when: 'Wybierz je, gdy',
    how: 'Jak używać',
    groups: {
      finish: 'Kiedy dotrę na metę?',
      pace: 'Jakiego tempa potrzebuję?',
      fans: 'Czy inni mogą mnie śledzić?'
    },
    apps: {
      'live-time-predictor': ['Twój czas końcowy na maksymalnie 5 dystansach naraz, jeśli utrzymasz średnie tempo.', 'nie masz na myśli konkretnego czasu i chcesz tylko zobaczyć, dokąd prowadzi dzisiejsze tempo.'],
      'live-predictor-premium': ['To samo, a do tego, jak daleko dotrzesz w ustalonym czasie. Może też pokazywać prędkość i tempo chwilowe.', 'twoim celem jest czas, na przykład test 12-minutowy albo godzina na rowerze, albo zależy ci na tych dodatkach.'],
      pacer: ['Jeden dystans i jeden czas do osiągnięcia. Pokazuje, jakiego tempa potrzebujesz od tego miejsca i jaką masz przewagę albo stratę.', 'masz jeden cel: dotrzeć na metę w określonym czasie.'],
      'split-pacer-pro': ['Cel na metę i do 4 międzyczasów po drodze, każdy z własnym czasem albo tempem.', 'twoje tempo zmienia się po drodze, na przykład na pagórkowatej trasie, albo masz plan na każdy odcinek.'],
      'live-pace-speed-calculator': ['Do 5 celów obok siebie, każdy z tempem, jakiego wymaga. Od razu widać, na które z nich poruszasz się wystarczająco szybko.', 'masz na myśli więcej niż jeden cel, na przykład bezpieczny czas i ten wymarzony.'],
      tracker: ['Strona, na której każdy, kto ma twój kod, widzi twój dystans, czas i tempo, co 5 minut.', 'rodzina i znajomi chcą śledzić twoją aktywność z daleka.']
    },
    notes: { finish: 'Live Predictor Premium robi wszystko to, co Live Time Predictor, więc wystarczy ci jeden z nich.' }
  },
  settings: {
    title: 'Do czego służy każda opcja',
    intro: 'W telefonie otwórz {name} w aplikacji Connect IQ i dotknij opcji <b>Ustawienia</b>. Tutaj są w tej samej kolejności, z wartościami domyślnymi. Zmiana zadziała, gdy następnym razem otworzysz aktywność na zegarku.',
    faceIntro: 'W telefonie otwórz {name} w aplikacji Connect IQ i dotknij opcji <b>Ustawienia</b>. Na większości zegarków możesz je zmienić także tam: przytrzymaj MENU, wybierz <b>{face}</b>, naciśnij START, a potem <b>{customize}</b>. Tutaj są w tej samej kolejności, z wartościami domyślnymi.',
    on: 'Wł.',
    off: 'Wył.',
    upTo: { 3: 'Tak samo dla 2 i 3.', 4: 'Tak samo dla 2, 3 i 4.', 5: 'Tak samo dla 2, 3, 4 i 5.' },
    drink: 'Pij',
    same: {
      unit: 'Jak zegarek pokazuje, jak szybko się poruszasz.',
      invert: 'Czarne na białym zamiast białego na czarnym.',
      heart: 'Kolorowy łuk wokół ekranu z twoim tętnem i jego strefą. Tylko na okrągłych kolorowych ekranach.',
      window: 'Chwilowe tempo to średnia z ostatnich sekund, a tutaj decydujesz, z ilu. Im więcej sekund, tym jest stabilniejsze, a im mniej, tym szybciej reaguje.',
      rotate: 'Gdy masz więcej celów, niż mieści się na ekranie. Kiedy osiągniesz wszystkie widoczne, pierwszy ustępuje miejsca następnemu z twojej listy.',
      count: 'Ile widzisz naraz. Im mniej, tym większe cyfry.',
      alert: 'Zegarek co jakiś czas wibruje i pokazuje wiadomość, na przykład przypomina, żeby się napić. Możesz mieć do 3 takich alertów.',
      message: 'Treść alertu. Pojawia się obok słowa {time}, więc pisz krótko.',
      each: 'Czy następna liczba oznacza minuty, czy metry.',
      every: 'Jak często alert wraca. W minutach 15 to co 15 minut. W metrach 5000 to co 5 km.',
      lasts: 'Ile sekund wiadomość zostaje na ekranie.'
    },
    pacer: {
      distance: 'Jaki dystans masz do pokonania, w metrach. 10 km to 10000.',
      time: 'Czas, jaki chcesz osiągnąć. Dla 50 minut to 0, 50 i 0.',
      swap: 'Średnie i chwilowe tempo pojawiają się na ekranie na zmianę. Tutaj wybierasz, ile sekund zostaje każde z nich.',
      summary: 'Gdy zapisujesz aktywność, Garmin Connect zachowuje razem z nią twój cel, czas końcowy i średnie tempo.',
      laps: 'Na wypadek, gdy zegarek i oznaczenia na trasie się nie zgadzają. Naciśnij przycisk Lap, mijając oznaczenie, a dystans zaokrągli się w górę do pełnego okrążenia. Wyłącz w aktywności automatyczne okrążenia, bo robią to samo.',
      near: 'Gdy włączysz też to, przycisk Lap przechodzi do najbliższego pełnego okrążenia, w górę albo w dół. Pomaga, gdy zegarek dociera tam przed oznaczeniem.',
      lap: 'Odległość między oznaczeniami. 1000 to jedno na kilometr.',
      countdown: 'Pokazuje czas pozostały do celu zamiast pozostałego dystansu.',
      note: 'Niektóre zegarki mają mniej opcji. Najstarsze mają tylko dystans i czas.'
    },
    'split-pacer-pro': {
      distance: 'Jaki dystans masz do pokonania, w metrach. 10 km to 10000.',
      usePace: 'Jak ustawiasz cel na metę. Wyłączone to czas podany niżej. Włączone to tempo.',
      time: 'Czas, jaki chcesz osiągnąć, jeśli wybierzesz czas. Dla 50 minut to 0, 50 i 0.',
      pace: 'Średnie tempo na kilometr od startu do mety, jeśli wybierzesz tempo.',
      count: 'Ile chcesz międzyczasów przed metą. Przy 0 jest tylko meta. Na niektórych zegarkach najwyżej 2.',
      split: 'Jak daleko od startu jest międzyczas, w metrach. Zacznij od najbliższego.',
      splitUsePace: 'Jak ustawiasz cel tego międzyczasu. Wyłączone to czas. Włączone to tempo.',
      splitGoal: 'Kiedy chcesz tam być, zawsze licząc od startu: czas albo średnie tempo. Liczy się tylko to, co wybierzesz wyżej.'
    },
    'live-time-predictor': {
      record: 'Garmin Connect dostaje wykres każdej prognozy, od startu do mety. Włącz to, żeby zachować tylko czasy końcowe.',
      distance: 'Dystans, dla którego chcesz znać czas końcowy, w metrach. 10 km to 10000. Nie potrzebujesz wszystkich 5? Resztę zostaw bez zmian.',
      rotate: 'Gdy masz więcej dystansów, niż mieści się na ekranie. Kiedy pokonasz wszystkie widoczne, pierwszy ustępuje miejsca następnemu z twojej listy.'
    },
    tracker: {
      id: 'Kod, który udostępniasz, ten sam co na zegarku. Jeśli widzisz <b>undefined</b>, otwórz raz aktywność z Trackerem i wróć tutaj.',
      newId: 'Twoja następna aktywność dostaje nowy Track ID. Potem opcja wyłącza się sama, żeby nowy kod już został.'
    },
    'live-predictor-premium': {
      record: 'Garmin Connect dostaje wykres każdej prognozy, od startu do mety. Włącz to, żeby zachować tylko wyniki końcowe.',
      useTime: 'Czym jest ten cel. Wyłączone to dystans i widzisz, kiedy tam dotrzesz. Włączone to czas i widzisz, jak daleko dotrzesz.',
      distance: 'Cel, gdy jest dystansem. Podaje się go w metrach, więc 10 km to 10000.',
      time: 'Cel, gdy jest czasem. Dla pół godziny to 0, 30 i 0.',
      window: 'Chwilowe tempo to średnia z ostatnich sekund, a tutaj decydujesz, z ilu. Od niego zależy, czy twoje tempo jest zielone, czy czerwone. Im więcej sekund, tym jest stabilniejsze, a im mniej, tym szybciej reaguje.',
      after: 'Po ilu sekundach zaczynają się wykresy w Garmin Connect. Na początku jest 10 albo 60, zależnie od tego, którego przycisku sklepu użyto.',
      mode: 'Co widzisz jako swoje tempo: średnie ({avg}), chwilowe ({now}) albo oba na zmianę.',
      swap: 'Gdy oba się zmieniają, ile sekund zostaje każde z nich.',
      noTotal: 'Garmin Connect dostaje też wspólny wykres czasu i dystansu. Włącz to, żeby go pominąć.',
      nothing: 'Nic nie trafia do Garmin Connect. Na zegarku wszystko działa tak samo.',
      note: 'Niektóre zegarki mają mniej opcji: do 3 celów i bez alertów.'
    },
    'football-matches': {
      code: 'Kod, który zegarek pokazał za pierwszym razem. Dzięki niemu w każdej chwili zmienisz drużyny na {page}. Samego kodu nie da się zmienić.',
      competition: 'Liga albo puchar, zarówno przy następnym meczu, jak i przy tym, który trwa.',
      venue: 'Stadion następnego meczu, gdy jest znany.',
      kickoff: 'Kiedy zaczyna się twój następny mecz.',
      teams: 'Pełne nazwy drużyn. Wyłącz to, żeby widzieć tylko trzy litery.',
      seconds: 'Pokazuje sekundy obok godziny, gdy patrzysz na zegarek.',
      format: 'Format ustawiony na zegarku, zawsze 24 godziny albo zawsze AM i PM.',
      previous: 'Ostatni wynik zostaje na ekranie, nad następnym meczem.',
      sides: 'Dwie liczby pod datą. Wybierz kroki, kalorie, pogodę, najbliższy przypływ lub odpływ i inne. Lista zależy od tego, co mierzy twój zegarek.',
      note: 'Na mniejszych ekranach jest mniej miejsca, więc niektóre zegarki nie mają pełnych nazw albo poprzedniego meczu.'
    },
    'route-silhouette': {
      title: 'Do czego służy każda opcja w wersji darmowej',
      premium: 'Tu nie ma nic do ustawiania. To adres wersji Premium w sklepie.',
      seconds: 'Pokazuje sekundy obok godziny, gdy patrzysz na zegarek.',
      background: 'Kolor tła.',
      numbers: 'Kolor godziny, daty i liczb.',
      route: 'Kolor rysunku.',
      units: 'Czy dystans, tempo i prędkość są w kilometrach, czy w milach.',
      show: 'Które z nich widzisz obok czasu aktywności.'
    },
    'premium-route-silhouette': {
      title: 'Do czego służy każda opcja w Premium',
      layout: 'Jak rozmieszczony jest ekran.',
      activity: 'Którą aktywność widzisz. Zawsze najnowszą, tę, która jest tam teraz, albo wybraną przez ciebie za pomocą linku.',
      link: 'Adres wybranej aktywności, do opcji powyżej. Wklej link do jednej ze swoich aktywności w Stravie. Da się to zrobić tylko w telefonie.',
      fields: 'Co pokazuje każda liczba obok trasy. Może dotyczyć aktywności, jak dystans, tempo i czas, albo twojego dnia, jak kroki, tętno i najbliższy przypływ lub odpływ.',
      bottom: 'Trzy liczby na dole, z tej samej listy. Wybierz <b>{none}</b>, żeby jedną pominąć.',
      separators: 'Cienkie linie między częściami ekranu.',
      show: 'Które z nich widzisz tam, gdzie jest <b>{paceSpeed}</b>.',
      seconds: 'Pokazuje sekundy obok godziny, gdy patrzysz na zegarek.',
      always: 'Co zostaje, gdy ekran przygasa, na zegarkach z ekranem zawsze włączonym. Godzina jest zawsze widoczna.',
      route: 'Kolor rysunku.',
      numbers: 'Kolor godziny i liczb.',
      labels: 'Kolor małych słów, takich jak {body}, i jednostek.',
      accent: 'Kolor szczegółów, takich jak data.',
      low: 'Dla zegarków bez ekranu AMOLED. Gdy na nie nie patrzysz, zostaje cała tarcza albo tylko trasa i godzina.',
      background: 'Obraz w tle. Te, które zaczynają się od Auto, zmieniają się między dniem a nocą razem ze słońcem.',
      note: 'Niektóre zegarki mają mniej opcji. Na przykład obrazy wymagają zegarka z większą pamięcią.'
    },
    'live-pace-speed-calculator': {
      count: 'Ile celów widzisz naraz. Im mniej, tym większe cyfry. Na początku jest 3 albo 5, zależnie od tego, którego przycisku sklepu użyto.',
      goal: 'Cel to dystans w metrach i czas, w jakim chcesz go pokonać.',
      rotate: 'Gdy masz więcej celów, niż mieści się na ekranie. Kiedy wszystkie widoczne są zakończone, pierwszy ustępuje miejsca następnemu z twojej listy.',
      window: 'Chwilowe tempo to średnia z ostatnich sekund, a tutaj decydujesz, z ilu. Od niego zależy, czy cel jest biały, czy czerwony. Im więcej sekund, tym jest stabilniejsze, a im mniej, tym szybciej reaguje.',
      swap: 'Ile sekund zostaje każda wartość, gdy dwie się zmieniają: średnie i chwilowe tempo albo dystans i czas celu.'
    }
  }
};
