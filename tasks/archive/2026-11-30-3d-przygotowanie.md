# Archived Task

Closed At: 2026-11-30T14:10:01.015Z
Result: PASS
Source File: tasks/todo.md

# Current Task

Task ID: 2026-11-30-3d-przygotowanie
Task Date: 2026-11-30
Task Status: ACTIVE

## Tryb pracy
STRUCTURE_FIX

Uzasadnienie trybu:
Task utworzony przez task lifecycle.

## Cel / Outcome
Tryb 3D (beta): Three.js w vendor/, moduł src3d/main.js ładowany na żądanie (klawisz 3 / przycisk), płótno WebGL pod przezroczystym 2D z HUD, niebo, mgła, ziemia; komunikat i gra 2D, gdy 3D niedostępne

## Kryteria sukcesu
- lint (z modułem 3D) i testy przechodzą

## Priorytet / Blocker
Największy blocker teraz: Tryb 3D (beta): Three.js w vendor/, moduł src3d/main.js ładowany na żądanie (klawisz 3 / przycisk), płótno WebGL pod przezroczystym 2D z HUD, niebo, mgła, ziemia; komunikat i gra 2D, gdy 3D niedostępne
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
- vendor/**
- src3d/**
- src/real3d.js
- src/render-hud.js
- src/input.js
- index.html
- style.css
- package.json
- tests/game.test.js
- README.md
- tasks/todo.md
- tasks/archive/**
Kontrakty do przeczytania: AGENTS.md oraz tylko potrzebne docs dla tego taska
Pliki zakazane: wszystko poza allowlistą
Czego nie ruszać: pliki poza zakresem

## Zakres
Moduł: grafika-3d
Pliki: vendor/**, src3d/**, src/real3d.js, src/render-hud.js, src/input.js, index.html, style.css, package.json, tests/game.test.js, README.md

## Reprodukcja / dowód problemu
Plan z ParkingLot.md: próba prawdziwego 3D (Three.js), zadanie 0. Użytkownik zgodził się na pobranie Three.js 0.170.0 (MIT, 691 648 B) do vendor/.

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
Root cause: brak silnika 3D i miejsca na płótno WebGL.
Dowód: index.html miał jedno płótno 2D; brak biblioteki 3D.
Aktualny flow: klawisz 3 -> toggleReal3D() -> import(src3d/main.js) -> globalThis.render3d; draw(): drawReal3D() czyści płótno 2D (przezroczyste) i renderuje 3D, potem HUD.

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
TESTS: 2 nowe (3D domyślnie wyłączone, błąd ładowania -> komunikat, gra 2D działa; przeliczanie na 3D); lint sprawdza moduł node --check.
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
Co zmieniono: vendor/three.module.min.js + licencja; src3d/main.js (renderer WebGL pod płótnem 2D, kamera za samolotem, słońce i światło nieba, mgła i niebo w kolorach pory dnia, ziemia); src3d/package.json (moduły); src/real3d.js (przełącznik 3, przycisk, ładowanie na żądanie, komunikat, to3d); index.html (#plansza, przycisk, skrypt, stopka, wersja 3.0 beta); style.css (warstwy); input.js (klawisz 3); render-hud.js (drawReal3D, komunikat); package.json (lint modułu); README.
Jak sprawdzono: npm run lint PASS (z node --check modułu); npm test 26/26 PASS (2 nowe; poprawione classList.toggle -> add/remove i zapis zera w teście); gate:local PASS; localhost:5173: klawisz/funkcja 3 -> status ready, płótno #gl, render3d; zrzut: niebo, mgła, ziemia, HUD na wierzchu; konsola bez błędów.
PASS / FAIL: PASS
Ryzyka: w trybie 3D nie ma jeszcze rzeki, samolotu ani przeszkód (zadania 1–2) – gra w tym trybie jest na razie tylko podglądem; nie sprawdzone na GitHub Pages (sprawdzenie po wysłaniu).
Follow-up: zadanie 1 – rzeka 3D.
