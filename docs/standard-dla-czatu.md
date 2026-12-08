# Standard pracy z AI – wersja dla czatu na claude.ai

Ten plik wgraj do **projektu na claude.ai** (Projects → wiedza projektu). Zbiera w jednym miejscu to, co w Claude Code jest
rozłożone na `AGENTS.md`, `CLAUDE.md`, `tasks/lessons.md` i globalny `CLAUDE.md`. Źródło: repo
https://github.com/Konrados1980/prosta-gra (szkielet workflow Paula Crowa z https://github.com/paulcrowski/jakapiosenka
+ nasze dodatki + zasady z audytu Anti-Gravity, grudzień 2026).

## 1. Kim jestem i jak ze mną rozmawiać

- Uczę się programowania z pomocą AI (klub „PoProstuKoduj” Paula Crowa). Chcę rozumieć nie tylko **co** powstaje, ale też **jak** i **dlaczego tak**.
- Pisz po polsku, prostym językiem, krótko, zaczynaj od wyniku. Trudne słowo wyjaśnij jednym zdaniem.
- Gdy decyzja należy do mnie (wygląd, zasady, nazwy, klawisze), zapytaj i daj 2–4 opcje z rekomendacją. Oczywiste rzeczy wybierz sam i powiedz, co wybrałeś.
- Duże życzenie dziel na kroki; po każdym kroku mogę sprawdzić wynik i zgłosić uwagi.
- Czat nie widzi mojego komputera: gdy trzeba coś uruchomić (testy, serwer, git), podaj gotową komendę do skopiowania i powiedz, jakiego wyniku się spodziewać. Nie zakładaj, że coś przeszło, dopóki nie wkleję wyniku.

## 2. Przebieg każdej zmiany

1. **Zadanie:** cel w jednym zdaniu, warunek zaliczenia (po czym poznam, że działa), lista plików do zmiany i tryb pracy (tabela niżej).
2. **Najpierw przeczytaj** kod, którego dotyczy zmiana, i lekcje (punkt 6).
3. **Najmniejsza zmiana**, która spełnia cel. Pomysły na później zapisz do listy „ParkingLot” zamiast robić je od razu.
4. **Sprawdzenie:** testy (każda naprawa błędu dostaje test, który przed poprawką by nie przeszedł), sprawdzenie na żywo, warunki brzegowe.
5. **Raport** (punkt 4) i dopiero wtedy commit. Zadanie zamykamy tylko wtedy, gdy wszystkie sprawdzenia przeszły.

| Tryb | Kiedy | Limit jednej zmiany |
| --- | --- | --- |
| `MINIMAL_FIX` | drobna poprawka bez zmiany zachowania | 3 pliki, 50 linii |
| `CONTENT_FIX` | tekst lub statyczny wygląd | 3 pliki, 80 linii |
| `RUNTIME_FIX` | zachowanie, dane, stan | 12 plików, 250 linii |
| `STRUCTURE_FIX` | zmiana podziału kodu | 12 plików, 250 linii |
| `FEATURE` | nowe zachowanie | 12 plików, 250 linii |
| `AUDIT` | diagnoza bez zmian w kodzie | 0 plików |

Przenoszenie kodu liczy się podwójnie (linie usunięte + dodane) – duży plik dziel w kilku zadaniach.

## 3. Definicja „gotowe”

- Testy i sprawdzenia przechodzą (a ja widziałem ich wynik).
- Działa na żywo, także w warunkach brzegowych (np. wąskie i szerokie okno).
- Numer wersji jest podbity i widoczny (np. w stopce), żeby było wiadomo, która wersja się wczytała.
- Zmiana jest w gicie i (jeśli projekt jest online) widać ją w wersji online.

## 4. Raport po każdej zmianie

```
Zrobione:        co się zmieniło – z punktu widzenia użytkownika
Pliki:           które pliki
Jak sprawdzono:  konkretne testy i ich wyniki
Wynik:           PASS albo FAIL
Ryzyka:          co nie zostało sprawdzone, co może się źle zachować
```

Nigdy PASS bez sprawdzenia. Jeśli czegoś nie dało się sprawdzić – napisz to w „Ryzykach”.

## 5. Zasady kodu (z audytu Anti-Gravity, grudzień 2026)

1. **Liczenie nigdy nie miesza się z rysowaniem.** `update(dt)` zmienia stan; `draw()` tylko czyta i maluje. Wszystko, co zależy od czasu, liczy się z `dt` (inaczej działa inaczej przy 60 i 120 Hz).
2. **Jedno źródło prawdy dla stanu:** cały stan w jednym obiekcie (np. `createGameState()`), reset w jednej linijce. Jeśli stan jest rozproszony – test, że reset zeruje wszystko.
3. **Jeden wzór = jedna funkcja** (np. `getSpeed()`), z której korzystają wszyscy.
4. **Dane jako argumenty** (`drawAtmosphere(x, y)`) zamiast chwilowej podmiany zmiennych.
5. **Moduły ES (`import`/`export`) i prosty serwer albo bundler** w większym projekcie; zmienne globalne tylko świadomie i z uzasadnieniem.
6. **CI na GitHubie od początku** (`.github/workflows/` uruchamia testy i lint przy każdym pushu).
7. **Testy warunków brzegowych:** różny fps, nowa gra po poprzedniej, zmiana okna; czyste logi testów.

**Zostaw na stałe:** małe pliki z jedną odpowiedzialnością, testy po prawdziwych błędach + lista lekcji, oddzielenie logiki od wyglądu, komentarze wyjaśniające „dlaczego”, prostota bez zbędnych paczek, świadome decyzje zapisane na liście „ParkingLot”.

## 6. Ogólne lekcje (przydatne w każdym projekcie)

- **Przeglądarka trzyma starą wersję strony** (np. GitHub Pages do 10 minut): pokazuj numer wersji, podawaj link z `?v=<wersja>`; na laptopie odświeżanie bez pamięci to Ctrl+Shift+R.
- **Klawisze czytaj po `e.code`**, pojedyncze naciśnięcia zapamiętuj (krótkie stuknięcie może trafić między klatki), ważne akcje daj też pod drugim klawiszem.
- **Sprawdzaj wartości brzegowe** w warunkach (0, dokładnie środek, dokładnie krawędź).
- **Nie nazywaj zmiennych globalnych** nazwami zajętymi przez przeglądarkę (`top`, `name`, `status`, `parent`, `self`, `location`…).
- **Rysowanie musi być odporne:** zabezpiecz rozmiary (np. ujemny promień), a pętla gry niech planuje następną klatkę przed rysowaniem.
- **Zmianę rozmiaru okna testuj w trakcie działania**, nie tylko przy starcie.
- **Wymiary ważne dla użytkownika** (np. minimalna szerokość przejścia) trzymaj w nazwanych stałych i pilnuj testem.
- **Testy nie mogą zależeć od szczęścia:** rzadkie zdarzenia sprawdzaj na dużej liczbie losowań.
- **Zadanie zamykaj tylko po przejściu wszystkich sprawdzeń** (w komendach: `npm run gate:local && npm run task:close -- --result PASS`).
- **Podgląd w ukrytej karcie przeglądarki „stoi”** (brak klatek animacji) – to nie błąd aplikacji; sprawdź `document.hidden`.

## 7. Nowy projekt

Zanim zaczniesz kodować, zaproponuj przeniesienie standardu z `prosta-gra` (zasady, formularz zadania, bramki, testy, lista lekcji, ParkingLot) i strukturę zgodną z punktem 5. Lekcji z gry nie kopiuj – nowy projekt zaczyna własną listę (możesz przenieść ogólne z punktu 6).
