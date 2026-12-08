# Archived Task

Closed At: 2026-12-08T13:10:57.089Z
Result: PASS
Source File: tasks/todo.md

# Current Task

Task ID: 2026-12-08-standard-dla-czatu
Task Date: 2026-12-08
Task Status: ACTIVE

## Tryb pracy
CONTENT_FIX

Uzasadnienie trybu:
Agent wybral najmniejszy bezpieczny tryb pracy.

## Cel / Outcome
Jeden plik ze standardem pracy i zasadami kodu do wgrania do projektu na claude.ai

## Kryteria sukcesu
- plik zawiera standard

## Priorytet / Blocker
Największy blocker teraz: Jeden plik ze standardem pracy i zasadami kodu do wgrania do projektu na claude.ai
Dowód blockera: polecenie użytkownika i aktualny task
Czy ten task rusza blocker: TAK
Jeśli NIE, powód: NOT_APPLICABLE
Dlaczego mimo to robimy teraz: nie dotyczy
Warunek powrotu do blockera: nie dotyczy

## Kontekst dla agenta
Moduł: dokumentacja
Tryb zmiany: code-change
Dozwolone pliki do zmiany:
- docs/standard-dla-czatu.md
- README.md
- tasks/todo.md
- tasks/archive/**
Kontrakty do przeczytania: tylko pliki potrzebne do taska
Czego nie ruszać: pliki poza zakresem

## Zakres
Moduł: dokumentacja
Pliki: docs/standard-dla-czatu.md, README.md

## Escalation
Czy brakuje danych do bezpiecznej zmiany?
NIE

Jeśli TAK:
Status: BLOCKED_BY_MISSING_EVIDENCE
Najmniejszy następny krok: audit albo test reprodukcyjny

## Klasyfikacja
REQUIRED

Uzasadnienie:
Zmiana jest wymagana dla aktualnego outcome.

## Diagnoza
Root cause: ustalic przed kodem.
Dowód: wskazac przed finalnym PASS.
Minimalny fix: najmniejszy diff w allowliscie.
Test: komenda albo visual/render proof dobrany przez agenta.

## Plan
- [ ] Przeczytać tylko pliki potrzebne do zmiany.
- [ ] Wykonać minimalny diff.
- [ ] Uruchomić weryfikację.

## Weryfikacja
Komendy:
ustali agent przed zamknieciem taska
Expected result: PASS.

## Review / Wyniki
Co zmieniono: nowy docs/standard-dla-czatu.md (jak rozmawiać, przebieg zmiany, tryby, definicja „gotowe”, raport, 7 zasad z audytu, ogólne lekcje, nowy projekt; wskazówki dla czatu bez dostępu do komputera); odnośnik w README.
Jak sprawdzono: npm run gate:local PASS; treść porównana z AGENTS.md, CLAUDE.md, tasks/lessons.md i globalnym CLAUDE.md.
PASS / FAIL: PASS
Ryzyka: plik trzeba wgrać do projektu na claude.ai ręcznie; przy zmianie standardu w repo trzeba go zaktualizować i wgrać ponownie.
Follow-up: brak.
