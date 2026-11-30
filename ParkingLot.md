# Odłożone decyzje

- **Projekt zamknięty (30.11.2026)** na wersji 3.2 beta – poniżej pomysły na ewentualny powrót.
- **Tryb 3D – dalsze kroki** (próba zrobiona: 3.0 scena, 3.1 rzeka, 3.2 samolot i bryły obiektów): drzewa (InstancedMesh), wybuchy i unoszące się punkty w 3D, nocny reflektor (SpotLight) i kry zimą w 3D, chmury, sterowanie palcem w 3D, przycisk jakości dla słabszych komputerów.
- **typecheck i build**: gra jest już podzielona na pliki w `src/` (wersja 2.0). `typecheck` wymaga zainstalowania TypeScriptu (`tsc --checkJs`, nowa zależność npm) – decyzja użytkownika. `build` nie jest potrzebny, dopóki gra jest stroną statyczną. `workflow/import-boundaries.json` zostaje wyłączone: pliki nie używają `import`, tylko wspólnych zmiennych globalnych (przejście na moduły ES wymagałoby serwera zamiast otwierania pliku z dysku).
- **Wspólna tabela rekordów dla wszystkich graczy** (teraz rekordy są tylko w jednej przeglądarce) – wymaga serwera albo usługi z bazą danych.
- **Strzelanie na telefonie** – teraz dotyk tylko steruje samolotem.
- **Hooki i bramka CI na GitHubie** (GitHub Actions uruchamiające `npm test` przy każdym pushu).
