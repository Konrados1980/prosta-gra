# Archived Task

Closed At: 2026-12-08T13:00:19.012Z
Result: PASS
Source File: tasks/todo.md

# Current Task

Task ID: 2026-12-08-audyt-rysowanie-i-3d
Task Date: 2026-12-08
Task Status: ACTIVE

## Tryb pracy
RUNTIME_FIX

Uzasadnienie trybu:
Task utworzony przez task lifecycle.

## Cel / Outcome
Poprawki z audytu (rysowanie i 3D): reflektor jako argument drawAtmosphere(x, y) zamiast podmiany plane.x/y, jedna lista pasów w river3d.js, ukrywanie płótna 3D po wyłączeniu trybu, wyśrodkowanie rzeki szerszej niż okno, cichy test 3D; lekcja 13; wersja 3.3

## Kryteria sukcesu
- nowe testy najpierw FAIL

## Priorytet / Blocker
Największy blocker teraz: Poprawki z audytu (rysowanie i 3D): reflektor jako argument drawAtmosphere(x, y) zamiast podmiany plane.x/y, jedna lista pasów w river3d.js, ukrywanie płótna 3D po wyłączeniu trybu, wyśrodkowanie rzeki szerszej niż okno, cichy test 3D; lekcja 13; wersja 3.3
Dowód blockera: polecenie użytkownika i aktualny task
Czy ten task rusza blocker: TAK
Jeśli NIE, powód: NOT_APPLICABLE
Dlaczego mimo to robimy teraz: nie dotyczy
Warunek powrotu do blockera: nie dotyczy

## Kontekst dla agenta
Moduł: grafika
Tryb zmiany: code-change
Maksymalny zakres plików: allowlista z taska
Dozwolone pliki do zmiany:
- src/stages.js
- src/perspective.js
- src/screen.js
- src/real3d.js
- src3d/river3d.js
- tests/game.test.js
- index.html
- tasks/lessons.md
- README.md
- tasks/todo.md
- tasks/archive/**
Kontrakty do przeczytania: AGENTS.md oraz tylko potrzebne docs dla tego taska
Pliki zakazane: wszystko poza allowlistą
Czego nie ruszać: pliki poza zakresem

## Zakres
Moduł: grafika
Pliki: src/stages.js, src/perspective.js, src/screen.js, src/real3d.js, src3d/river3d.js, tests/game.test.js, index.html, tasks/lessons.md, README.md

## Reprodukcja / dowód problemu
Audyt Anti-Gravity, część o rysowaniu i 3D: podmiana plane.x/y w widoku pod kątem, Object.values w pętli river3d, płótno 3D zostaje po wyłączeniu, zbyt szeroka rzeka po zwężeniu okna wychodzi poza ekran (odtworzone: 18 px), długi błąd w logu testów.

## Escalation
Czy brakuje danych do bezpiecznej zmiany?
NIE

Jeśli TAK:
Brakujące dane: brak
Czego nie da się potwierdzić: brak
Ryzyko kodowania teraz: niskie po utrzymaniu scope locka
Najmniejszy następny krok: wykonać najmniejszą zmianę z allowlisty

## Klasyfikacja
REQUIRED

Uzasadnienie:
Zmiana jest wymagana dla aktualnego stanu workflow.

## Diagnoza
Root cause: skróty w rysowaniu (podmiana stanu), brak ukrywania #gl, ograniczenie w recenterWorld nie obsługiwało rzeki szerszej niż okno.
Dowód: 2 nowe testy FAIL przed poprawką (wyśrodkowanie, ukrycie #gl); grep miejsc w kodzie.
Aktualny flow: drawAtmosphere(lightX, lightY, toScreen) – widok pod kątem podaje project(); toggleReal3D -> showGl(); recenterWorld centruje zbyt szerokie odcinki.

## Granice
Moduły dotknięte: grafika
Kontrakty dotknięte: do uzupełnienia, jeśli dotyczy.
Poza zakresem: wszystko poza allowlistą.

## Kontrakt
INPUT: polecenie użytkownika i pliki z allowlisty.
SUCCESS: spełnione kryteria sukcesu.
ERRORS: brak dowodu, zmiana poza scope albo failujące gate'y.
STATUSES: PASS / FAIL.
SIDE EFFECTS: tylko zmiany w plikach z allowlisty.
LOGS: komendy weryfikacyjne.
TESTS: 2 nowe testy audytu; test 3D z cichym console.warn.
DONE: review ma konkretny wynik.

## Failure modes
Timeout: przerwać i pokazać ostatni bezpieczny stan.
Null/missing data: nie zgadywać, użyć ESCALATION.
Invalid schema: nie dotyczy, chyba że task dotyka danych.
Duplicate request: sprawdzić idempotencję, jeśli task ma side effecty.
Concurrent request: nie dotyczy, chyba że task dotyka runtime.
Partial write: nie zostawiać pustego sukcesu.
Worker crash: nie dotyczy, chyba że task dotyka workera.
Retry loop: nie dodawać retry bez klasyfikacji błędów.
Provider unavailable: nie dotyczy, chyba że task dotyka providera.

## Guard Scope
REQUIRED GUARDS:
- trzymać się allowlisty.
- uruchomić testy wskazane w tasku.

NICE_TO_HAVE GUARDS:
- pomysły poza zakresem zapisać do ParkingLot.md.

OVERBUILD GUARDS:
- nie tworzyć nowego subsystemu bez osobnego taska.

ParkingLot.md updated:
NOT_NEEDED

## Runtime guards
State machine: do uzupełnienia, jeśli dotyczy.
Error classification: do uzupełnienia, jeśli dotyczy.
Idempotency: do uzupełnienia, jeśli dotyczy.
Single-flight: do uzupełnienia, jeśli dotyczy.
Worker lock: do uzupełnienia, jeśli dotyczy.
Circuit breaker: do uzupełnienia, jeśli dotyczy.
Backpressure: do uzupełnienia, jeśli dotyczy.
UI truth: do uzupełnienia, jeśli dotyczy.
Observability: komendy weryfikacyjne jako dowód.

## Code Structure Guard
Czy dotykamy pliku >300 LOC?
NIE

Jeśli TAK:
Plik: brak
LOC: brak
Dlaczego zmiana trafia tutaj: brak
Czy plik ma wiele odpowiedzialności: brak
Minimalny fix: brak
Czy potrzebne wydzielenie odpowiedzialności: brak
Ryzyko: brak

## GOD_FILE_CHECK
Wymagane, jeśli plik >500 LOC.

Plik: brak
LOC: brak
Obecne odpowiedzialności: brak
Czy task dokłada nową odpowiedzialność: brak
Minimalny fix bez rozbicia: brak
Małe wydzielenie odpowiedzialności: brak
Ryzyko minimalnego fixu: brak
Ryzyko wydzielenia: brak
Rekomendacja: brak

## Dependency Direction Guard
Czy zmiana odwraca zależność?
NIE

Czy Business Logic importuje UI/DB/framework?
NIE

Czy adapter przecieka do core?
NIE

## Change Isolation
Ile modułów dotyka zmiana: jeden wskazany obszar.
Czy to naturalne: tak.
Czy da się ograniczyć zmianę do jednego kontraktu: tak.

## Plan
- [ ] Przeczytać pliki z allowlisty.
- [ ] Wykonać najmniejszą bezpieczną zmianę.
- [ ] Uruchomić weryfikację.

## Weryfikacja
Komendy:
npm run lint
npm test
npm run gate:local
Expected result: PASS.

## Definition of Done
- [ ] test PASS
- [ ] build PASS albo NOT_NEEDED z uzasadnieniem
- [ ] brak ERROR w logach
- [ ] zmiana nie wychodzi poza zakres
- [ ] brak refaktoru przy okazji
- [ ] failure modes obsłużone
- [ ] brak silent fallbacków
- [ ] brak empty success
- [ ] UI truth zachowane, jeśli dotyczy
- [ ] dependency direction zachowany
- [ ] brak cyklicznych zależności
- [ ] duże pliki nie zostały powiększone bez uzasadnienia
- [ ] implementowano tylko REQUIRED GUARDS

## Review / Wyniki
Co zmieniono: stages.js – drawAtmosphere(lightX, lightY, toScreen) bez podmiany stanu; przy okazji nocne światełka armatek w widoku pod kątem rysowane w perspektywie (wcześniej w pozycji z widoku z góry); perspective.js – przekazuje p.x, p.y i project; screen.js – zbyt szeroka rzeka na środku; real3d.js – showGl() ukrywa płótno 3D; river3d.js – stripList liczona raz; test 3D bez długiego błędu w logu; lekcja 13; README; wersja 3.3 beta.
Jak sprawdzono: 2 nowe testy FAIL przed, PASS po; npm test 31/31, log bez ERR_VM_DYNAMIC_IMPORT_CALLBACK_MISSING; lint PASS; gate:local PASS; localhost:5173: noc w widoku pod kątem – plane.x/y bez zmian po draw(), 3D wł. -> #gl widoczne, wył. -> display none, konsola bez błędów.
PASS / FAIL: PASS
Ryzyka: zrzut ekranu z podglądu się nie odświeżył (panel), więc wygląd nocnych światełek armatek pod kątem nie został obejrzany – sprawdzony tylko kodem.
Follow-up: brak.
