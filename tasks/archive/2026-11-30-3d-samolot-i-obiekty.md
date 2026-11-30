# Archived Task

Closed At: 2026-11-30T14:17:33.817Z
Result: PASS
Source File: tasks/todo.md

# Current Task

Task ID: 2026-11-30-3d-samolot-i-obiekty
Task Date: 2026-11-30
Task Status: ACTIVE

## Tryb pracy
FEATURE

Uzasadnienie trybu:
Task utworzony przez task lifecycle.

## Cel / Outcome
Samolot 3D (kadłub, skrzydła, kabina, płomień, przechył, wysokość, cień, tarcza) i proste bryły 3D przeszkód, gwiazdek, bonusów, armatek, kul i pocisków – tryb 3D grywalny

## Kryteria sukcesu
- lint i testy przechodzą

## Priorytet / Blocker
Największy blocker teraz: Samolot 3D (kadłub, skrzydła, kabina, płomień, przechył, wysokość, cień, tarcza) i proste bryły 3D przeszkód, gwiazdek, bonusów, armatek, kul i pocisków – tryb 3D grywalny
Dowód blockera: polecenie użytkownika i aktualny task
Czy ten task rusza blocker: TAK
Jeśli NIE, powód: NOT_APPLICABLE
Dlaczego mimo to robimy teraz: nie dotyczy
Warunek powrotu do blockera: nie dotyczy

## Kontekst dla agenta
Moduł: grafika-3d
Tryb zmiany: code-change
Maksymalny zakres plików: allowlista z taska
Dozwolone pliki do zmiany:
- src3d/plane3d.js
- src3d/objects3d.js
- src3d/main.js
- index.html
- README.md
- tasks/todo.md
- tasks/archive/**
Kontrakty do przeczytania: AGENTS.md oraz tylko potrzebne docs dla tego taska
Pliki zakazane: wszystko poza allowlistą
Czego nie ruszać: pliki poza zakresem

## Zakres
Moduł: grafika-3d
Pliki: src3d/plane3d.js, src3d/objects3d.js, src3d/main.js, index.html, README.md

## Reprodukcja / dowód problemu
Próba 3D, zadanie 2 (+ proste bryły obiektów, żeby tryb 3D był grywalny).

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
Root cause: w 3D była tylko rzeka – bez samolotu i przeszkód nie da się grać.
Dowód: zrzut po zadaniu 1.
Aktualny flow: render3d -> updateRiver -> updatePlane (zwraca wysokość) -> updateObjects(wysokość) – bryły tworzone przy pierwszym pojawieniu się obiektu, usuwane po zniknięciu.

## Granice
Moduły dotknięte: grafika-3d
Kontrakty dotknięte: do uzupełnienia, jeśli dotyczy.
Poza zakresem: wszystko poza allowlistą.

## Kontrakt
INPUT: polecenie użytkownika i pliki z allowlisty.
SUCCESS: spełnione kryteria sukcesu.
ERRORS: brak dowodu, zmiana poza scope albo failujące gate'y.
STATUSES: PASS / FAIL.
SIDE EFFECTS: tylko zmiany w plikach z allowlisty.
LOGS: komendy weryfikacyjne.
TESTS: lint 4 modułów 3D; testy logiki bez zmian (Node nie rysuje WebGL).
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
Co zmieniono: src3d/plane3d.js (samolot z brył: kadłub, nos, skrzydła, statecznik, końcówki, kabina, płomień; przechył, wysokość, miganie, cień, tarcza); src3d/objects3d.js (skała, głaz, pień, boja, wir, gwiazdka, bonusy, armatka z czerwoną lufą przed strzałem, kula, pocisk); main.js – podpięcie i kamera mocniej podąża za samolotem; wersja 3.2 beta; README.
Jak sprawdzono: npm run lint PASS (4 moduły 3D); npm test 26/26 PASS; gate:local PASS; localhost:5173: zrzut ze wszystkimi rodzajami obiektów i tarczą; po poprawce kamery – gra prawdziwymi klawiszami (3, Enter, Spacja, ←): gra leci, samolot na środku, konsola bez błędów.
PASS / FAIL: PASS
Ryzyka: brak drzew, wybuchów i unoszących się punktów w 3D; nocny reflektor i zima w 3D nieoglądane; wydajność na słabszym komputerze niesprawdzona.
Follow-up: decyzja użytkownika po próbie: zadania 4–10 z ParkingLot.md.
