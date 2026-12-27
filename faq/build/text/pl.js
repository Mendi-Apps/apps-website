/* The words of /faq/pl/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Częste pytania',
    description: 'Jak korzystać z aplikacji Garmin od M. Mendelsona, krok po kroku i z ilustracjami.'
  },
  top: { pick: 'Wybierz pytanie, a odpowiedź rozwinie się tuż pod nim.' },
  controls: { play: 'Odtwórz', pause: 'Wstrzymaj', again: 'Od początku', distance: 'Pokonany dystans' },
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
        text: 'Oba przyciski otwierają sklep Connect IQ i dają ten sam Pacer, więc wybierz, który wolisz. Potem poczekaj, aż zegarek się zsynchronizuje.',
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
      hr: ['Kolorowy łuk', 'Twoje tętno i jego strefa, na okrągłych zegarkach z kolorowym ekranem. Możesz go wyłączyć w ustawieniach.']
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
  }
};
