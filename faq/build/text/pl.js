/* The words of /faq/pl/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Częste pytania',
    description: 'Jak korzystać z aplikacji Garmin od M. Mendelsona, krok po kroku i z ilustracjami.'
  },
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
  }
};
