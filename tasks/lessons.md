# Wnioski z pracy

Zapisuj tu powtarzalne problemy ujawnione podczas pracy. Każdy wpis powinien wskazać przyczynę, regułę zapobiegawczą oraz sposób jej sprawdzenia.

## 1. Gracz widzi starą wersję gry (wersje 1.4–1.5)

- **Przyczyna:** GitHub Pages pozwala przeglądarce trzymać stronę do 10 minut (`Cache-Control: max-age=600`). Użytkownik zgłaszał „nie działa”, a miał starą wersję.
- **Reguła:** pod grą zawsze widać numer wersji; przy każdej zmianie podbij go i podaj link z `?v=<wersja>`. Na laptopie podpowiadaj Ctrl+Shift+R (F5 bywa klawiszem jasności).
- **Sprawdzenie:** po pushu `curl` na stronę online szuka nowego numeru wersji; raport zawiera link z `?v=`.

## 2. Spacja „nie strzela” (wersja 1.3)

- **Przyczyna:** krótkie stuknięcie mieściło się między klatkami gry, a część klawiatur nie rejestruje Spacji przy dwóch wciśniętych strzałkach.
- **Reguła:** klawisze czytamy po `e.code`; pojedyncze naciśnięcie zapamiętujemy (`wantShot`), nie tylko stan „wciśnięty”; ważne akcje mają drugi klawisz (X).
- **Sprawdzenie:** w przeglądarce prawdziwe stuknięcie klawisza (nie tylko ustawienie zmiennej w teście).

## 3. Środek rzeki „nie jest wodą” (wersje 1.0–1.3)

- **Przyczyna:** warunek `d > r.iw` był fałszywy dla `d = 0`, gdy wyspy nie ma (`iw = 0`).
- **Reguła:** przy porównaniach sprawdzaj wartości brzegowe (0, dokładnie środek, dokładnie krawędź).
- **Sprawdzenie:** test „środek rzeki bez wyspy to woda” w `tests/game.test.js`.

## 4. Zmienna `top` wywraca całą grę (wersja 1.8)

- **Przyczyna:** `let top` na najwyższym poziomie skryptu koliduje z `window.top` w przeglądarce (błąd składni, gra się nie uruchamia).
- **Reguła:** nie używaj nazw zajętych przez przeglądarkę (`top`, `name`, `status`, `parent`, `self`, `location`…) dla zmiennych globalnych.
- **Sprawdzenie:** `npm run lint` (scripts/check-game-syntax.js) wyłapuje takie nazwy.

## 5. Ujemny promień zatrzymuje pętlę gry (wersja 1.9)

- **Przyczyna:** cząsteczka wybuchu miała ujemne `life`, więc `arc()` dostało ujemny promień i rzuciło wyjątek; wyjątek w pętli `requestAnimationFrame` zatrzymał grę na zawsze.
- **Reguła:** rozmiary rysowanych kształtów zabezpieczaj (`circle()` pomija promień ≤ 0); pętla gry planuje następną klatkę przed rysowaniem i łapie błędy rysowania.
- **Sprawdzenie:** test „ujemny promień nie wywraca rysowania”; atrapa canvasu w testach rzuca błąd przy ujemnym promieniu jak prawdziwa przeglądarka.

## 6. Rzeka ucieka poza ekran po zmianie okna (wersje 1.6–1.8)

- **Przyczyna:** szerokość planszy zależy od okna, a pozycje rzeki były liczone dla starej szerokości.
- **Reguła:** po zmianie szerokości przesuń cały świat (`recenterWorld`); każdą zmianę związaną z rozmiarem testuj, zmieniając okno **w trakcie gry**.
- **Sprawdzenie:** test „zmiana szerokości okna w trakcie gry zostawia rzekę na ekranie”.

## 7. Za wąskie zwężenia i odnogi (wersje 1.0–1.9)

- **Przyczyna:** szerokość rzeki była losowana bez minimum dopasowanego do samolotu i bez ograniczenia szybkości zmian.
- **Reguła:** wymiary ważne dla grywalności (min. szerokość rzeki 220, odnoga 100, wolny przejazd przy przeszkodzie 80) trzymaj w nazwanych stałych i pilnuj testem.
- **Sprawdzenie:** test „rzeka jest szeroka i mieści się na ekranie” dla wąskiego i szerokiego okna.

## 8. Testy były jednorazowe (do wersji 1.9.1)

- **Przyczyna:** sprawdzanie odbywało się skryptami wklejanymi do przeglądarki; po zmianie nikt ich nie powtarzał.
- **Reguła:** każdy sprawdzony scenariusz, który może się zepsuć ponownie, zapisz w `tests/game.test.js`.
- **Sprawdzenie:** `npm test` w bramce `gate:local` (przez `check:project-gates`).

## 9. Git Bash zamienia argumenty zaczynające się od `//` (wersja 2.0)

- **Przyczyna:** na Windows Git Bash (MSYS) traktuje argument `"// ===== Stan gry ====="` jak ścieżkę i go przerabia; skrypt nie znalazł znacznika.
- **Reguła:** w Git Bash uruchamiaj takie komendy z `MSYS_NO_PATHCONV=1` albo podawaj znaczniki bez `//` na początku.
- **Sprawdzenie:** skrypt przerywa pracę z błędem, gdy nie znajdzie znacznika (nic nie zmienia w plikach).

## 10. Przenoszenie kodu liczy się podwójnie w limicie zmiany (wersja 2.0)

- **Przyczyna:** `check:diff-size` liczy linie usunięte z `index.html` i dodane w nowym pliku, więc przeniesienie 125 linii to ok. 250 linii zmiany.
- **Reguła:** duży plik dziel w kilku zadaniach, po ok. 120 linii, zawsze od góry skryptu, żeby kolejność wykonania kodu się nie zmieniła.
- **Sprawdzenie:** `npm run gate:local` po każdym kroku (podział na 13 plików: 12 zadań, wszystkie PASS).

## 11. Podgląd w panelu przeglądarki „stoi”, gdy panel jest w tle (wersje 1.9–2.2)

- **Przyczyna:** gdy panel przeglądarki w aplikacji jest ukryty albo w tle, strona nie dostaje klatek animacji (`requestAnimationFrame`), więc gra nie leci, a gra sama się pauzuje (`visibilitychange`). Wygląda to jak błąd gry, ale nim nie jest.
- **Reguła:** przed testem na żywo sprawdź `document.hidden` i czy `last` (czas ostatniej klatki) się zmienia; jeśli strona jest ukryta, sprawdzaj logikę przez ręczne wywołanie `update(1/60)` i `draw()`, a w raporcie napisz, że gry klawiszami nie było.
- **Sprawdzenie:** w raporcie zadania pole „Ryzyka” mówi, czy grano klawiszami na żywo.

## 12. Test zależny od losowości padał co trzeci raz, a zadanie zamknięto mimo FAIL (wersja 2.3)

- **Przyczyna:** test wymagał, żeby w 2 minuty lotu pojawiły się wszystkie rodzaje bonusów, a „życie” wypada rzadko (1 na 9) – w ok. 30% przebiegów go nie było. Przy zadaniu „plan-3d-na-jutro” komendy były połączone tak, że `task:close --result PASS`, commit i push wykonały się mimo `check:project-gates FAIL` (test nie przeszedł).
- **Reguła:** testy nie mogą zależeć od szczęścia – rzadkie zdarzenia sprawdzaj na dużej liczbie losowań albo ustalonych danych; po `gate:local` zamykaj zadanie tylko, gdy bramka zwróciła kod 0 (np. `npm run gate:local && npm run task:close -- --result PASS`).
- **Sprawdzenie:** `npm test` uruchomiony 10 razy z rzędu bez błędu; test „bonusy: losowanie” na 3000 losowań.

## 13. Liczenie zmieszane z rysowaniem i niepełny reset nowej gry (audyt, wersja 3.3)

- **Przyczyna:** audyt (Anti-Gravity, przekazany przez Paula Crowa) wskazał, że `drawPlane()` zmieniało wysokość samolotu o stały ułamek na klatkę (na monitorze 120 Hz samolot wznosił się szybciej niż na 60 Hz), widok pod kątem na chwilę podmieniał `plane.x/y` przy rysowaniu reflektora, `newGame()` nie zerowało napisu „Etap N”, a wzór prędkości był skopiowany do `sound.js` (silnik nie słyszał spowolnienia). Nasze testy sprawdzały, *czy* coś działa, ale nie *przy jakim fps* ani czy nowa gra jest „czysta”.
- **Reguła:** `update(dt)` liczy i zmienia stan, `draw()` tylko czyta i maluje; wszystko, co zależy od czasu, używa `dt`; potrzebne dane podajemy funkcji w nawiasie zamiast chwilowo podmieniać zmienne; nowa gra zeruje każdą zmienną rundy (także napisy); jeden wzór = jedna funkcja (`currentSpeed()`).
- **Sprawdzenie:** testy „audyt: …” w `tests/game.test.js` (wysokość przy 60 i 120 fps i niezmieniona przez `draw()`, brak napisu po nowej grze, silnik przy spowolnieniu, wyśrodkowana zbyt szeroka rzeka, ukryte płótno 3D) – każdy nie przechodził przed poprawką.
