# Lot nad Rzeką

Prosta zręcznościówka w przeglądarce. Lecisz samolotem nad krętą rzeką, omijasz brzegi i wyspy, a przeszkody w wodzie omijasz albo zestrzeliwujesz. Za złapanie złotej gwiazdki (przelotem) dostajesz +25 punktów. Masz 3 życia, a gra z czasem przyspiesza.

## Stan projektu

Projekt zamknięty 30.11.2026 jako ćwiczenie w klubie „PoProstuKoduj” (wersja 3.2 beta); 8.12.2026 wersja **3.3 beta** z poprawkami z zewnętrznego audytu kodu (lekcja 13 w tasks/lessons.md). Gra ma trzy widoki (pod kątem – domyślny, z góry, 3D beta pod klawiszem 3), pory dnia, bonusy, armatki, dźwięki i grę dla 1–4 graczy. Powstała w 44 commitach i 30 zadaniach prowadzonych według zasad z [AGENTS.md](AGENTS.md) i [CLAUDE.md](CLAUDE.md); 26 testów logiki gry (`npm test`), lekcje w [tasks/lessons.md](tasks/lessons.md), pomysły na przyszłość w [ParkingLot.md](ParkingLot.md).

## Zagraj online

👉 **https://konrados1980.github.io/prosta-gra/**

## Jak uruchomić na komputerze

Kliknij dwa razy plik `index.html` i gra otworzy się w przeglądarce. Nic nie trzeba instalować.

## Tryb 3D (beta)

Klawisz **3** albo przycisk „3D (beta)” włącza prawdziwe 3D (biblioteka [Three.js](https://threejs.org), licencja MIT, plik w `vendor/`). Na razie to próba: niebo, mgła, ziemia, rzeka (z piaskiem, pianą, głębią i wyspami), samolot (z cieniem i tarczą) oraz proste bryły przeszkód, gwiazdek, bonusów, armatek, kul i pocisków. Drzewa, wybuchy i reszta dojdą później. Logika gry jest ta sama – 3D tylko ją pokazuje. Tryb 3D działa online i przez lokalny serwer (`node scripts/serve.js`); po otwarciu `index.html` z dysku albo na komputerze bez WebGL pojawi się komunikat, a gra 2D działa dalej. Kod 3D jest w `src3d/` (moduły ES).

## Efekty głębi („trochę 3D”)

Nad samolotem płyną chmury na dwóch wysokościach – przesuwają się szybciej niż ziemia (wyższe najszybciej), a ich cienie suną po ziemi i wodzie. Samolot lekko faluje w górę i w dół: wznosi się, gdy przyspieszasz (↑), i obniża, gdy hamujesz (↓) – im wyżej, tym jest większy, a jego cień dalej. To tylko wygląd: zderzenia działają tak samo na każdej wysokości.

Świat jest rysowany lekko z ukosa: drzewa mają pień i uniesioną koronę (iglaki to stożki z jaśniejszą stroną od słońca, zimą z ośnieżonymi czubkami), a skały i głazy mają ciemny bok i jasny wierzch. Wszystko rzuca cień w prawo w dół, jakby słońce świeciło z lewej góry. Bliższe drzewa zasłaniają dalsze.

## Bonusy

Co kilka sekund lotu na wodzie pojawia się świecąca ikonka. Zbierasz ją przelotem:

| Bonus | Co daje | Ile trwa |
|---|---|---|
| 🛡 Tarcza | jedno zderzenie nie zabiera życia (wokół samolotu świeci bańka) | 10 s albo do uderzenia |
| ✦ Potrójny strzał | 3 pociski w wachlarz | 8 s |
| ⏳ Spowolnienie | świat zwalnia o połowę, a samolot steruje się normalnie | 5 s |
| ♥ Życie | +1 życie (najwyżej 5) | od razu |

Działające bonusy z pozostałym czasem widać w prawym górnym rogu. Rozbicie samolotu kasuje działające bonusy.

## Etapy: pory dnia

Co 1000 punktów przelecianego dystansu zaczyna się nowy etap (napis „Etap 2”, „Etap 3”…) i zmienia się pora dnia: **dzień → zachód słońca → noc → zima**, a potem znowu dzień. Kolory zmieniają się płynnie. W nocy jest ciemno, a samolot oświetla drogę reflektorem; armatki, które zaraz strzelą, widać w ciemności jako czerwone światełko. Zimą trawa jest pod śniegiem, a po rzece płyną kry lodu (tylko ozdoba – nie są przeszkodą).

## Gra dla 1–4 graczy

W menu wybierz liczbę graczy (1–4) i wpisz imiona. Gracze grają po kolei, każdy ma 3 życia. Po ostatnim graczu pojawiają się wyniki rundy (ze zwycięzcą 🏆) i tabela 10 najlepszych wyników. Rekordy i imiona zapisują się w przeglądarce, więc zostają po zamknięciu strony (na tym samym komputerze i w tej samej przeglądarce). Rekordy można wyczyścić przyciskiem „Wyczyść rekordy”.

Zmiana graczy lub imion: na ekranie wyników kliknij „Zmień graczy / imiona” (albo naciśnij M; w trakcie gry: P, a potem M). Kliknięcie w pole zaznacza stare imię, więc od razu wpisujesz nowe.

## Sterowanie

- ← → lot na boki
- ↑ lot do przodu (szybciej)
- ↓ lot do tyłu (wolniej)
- Spacja lub X strzał (można trzymać)
- P pauza
- Enter start i nowa gra
- F pełny ekran (albo przycisk „Pełny ekran” pod grą; wyjście: F lub Esc)
- V widok: **pod kątem** (domyślny – perspektywa z niebem i górami na horyzoncie; przy skręcaniu bliższe pagórki przesuwają się na boki bardziej niż dalekie góry) albo z góry; także przycisk „Widok” pod grą; wybór jest zapamiętany
- D dźwięk włącz / wyłącz (albo przycisk „Dźwięk” pod grą; wybór jest zapamiętany)

Dźwięki (strzał, trafienie, rozbicie, gwiazdka, wybuch, ostrzeżenie i strzał armatki, nowy etap, szum silnika) są tworzone w kodzie przez Web Audio – bez plików dźwiękowych. Włączają się po pierwszym naciśnięciu klawisza albo kliknięciu (tak działają przeglądarki).

Plansza dopasowuje się do szerokości okna: na szerokim monitorze widać więcej, a rzeka jest trochę szersza.

Na telefonie: przesuwaj palcem w dowolnym miejscu ekranu gry, a samolot przesuwa się razem z palcem (palec go nie zasłania). Dotknięcie uruchamia grę i wznawia ją po pauzie.

## Przeszkody i punkty

| Przeszkoda | Co robi | Trafienia do rozbicia | Punkty |
|---|---|---|---|
| Skała | stoi w miejscu | 1 | 10 |
| Pień | dryfuje w poprzek rzeki i odbija się od brzegów | 1 | 15 |
| Boja | kołysze się na boki | 1 | 20 |
| Wir | nie rozbija samolotu, ale wciąga go do środka | 2 | 25 |
| Głaz | stoi w miejscu, pęka po każdym trafieniu | 3 | 50 |
| Armatka (na brzegu) | strzela kulami w poprzek rzeki; czerwona lufa = zaraz strzeli | 2 | 40 |
| Kula z armatki | leci poziomo przez rzekę, rozbija samolot | 1 | 5 |
| Gwiazdka | nagroda – zbierasz ją przelotem | – | 25 |

Armatki pojawiają się od ok. 200 punktów dystansu i strzelają tylko wtedy, gdy są przed samolotem, więc zawsze widać je wcześniej.

Przeszkody pojawiają się tylko na szerokich fragmentach rzeki i zawsze zostawiają wolny przejazd. Im dalej lecisz, tym więcej trudniejszych przeszkód (głazy od ok. 150 punktów dystansu, wiry od ok. 300).

## Gdzie jest kod

Gra to zwykła strona: `index.html` (szkielet), `style.css` (wygląd) i skrypty w `src/`, ładowane w tej kolejności:

| Plik | Co zawiera |
|---|---|
| [src/screen.js](src/screen.js) | rozmiar planszy, pełny ekran, przesuwanie świata po zmianie okna |
| [src/sound.js](src/sound.js) | dźwięki (Web Audio), szum silnika, wyciszanie |
| [src/input.js](src/input.js) | stan gry, klawiatura, sterowanie dotykiem |
| [src/river.js](src/river.js) | rzeka: odcinki, szerokość, wyspy, sprawdzanie wody |
| [src/obstacles.js](src/obstacles.js) | przeszkody: rodzaje, punkty, rozmieszczanie, ruch |
| [src/game.js](src/game.js) | nowa gra i logika każdej klatki (ruch, strzały, zderzenia) |
| [src/combat.js](src/combat.js) | rozbicie samolotu, armatki, trafienia, punkty, wybuchy |
| [src/powerups.js](src/powerups.js) | bonusy: pojawianie się, zbieranie, działanie, ikony, bańka tarczy, liczniki |
| [src/depth.js](src/depth.js) | efekty głębi: chmury na dwóch wysokościach (paralaksa), ich cienie, wysokość lotu samolotu |
| [src/perspective.js](src/perspective.js) | widok pod kątem: perspektywa, niebo i horyzont, samolot i chmury w przeliczonym miejscu, przełącznik V |
| [src/real3d.js](src/real3d.js) | tryb 3D (beta): przełącznik, ładowanie modułu, komunikat, przeliczanie na 3D |
| [src3d/main.js](src3d/main.js) | scena 3D (Three.js): kamera, światło, niebo, mgła, ziemia |
| [src3d/plane3d.js](src3d/plane3d.js) | samolot 3D z brył, cień, tarcza |
| [src3d/objects3d.js](src3d/objects3d.js) | bryły 3D przeszkód, gwiazdek, bonusów, armatek, kul i pocisków |
| [src3d/river3d.js](src3d/river3d.js) | rzeka w 3D: warstwy piasku, wody, głębi, piany i wysp liczone z riverAt() |
| [src/stages.js](src/stages.js) | etapy: kolory pór dnia, przejścia, noc z reflektorem, kry, napis „Etap N” |
| [src/render-world.js](src/render-world.js) | rysowanie trawy, rzeki, plaż, fal, wysp |
| [src/render-objects.js](src/render-objects.js) | rysowanie drzew, armatek i przeszkód |
| [src/render-plane.js](src/render-plane.js) | gwiazdki, napisy z punktami, samolot |
| [src/render-hud.js](src/render-hud.js) | pasek punktów, cząsteczki, napisy, rysowanie klatki, pętla gry |
| [src/records.js](src/records.js) | gracze, rekordy (zapis w przeglądarce), menu |
| [src/turns.js](src/turns.js) | tury graczy i ekran wyników |
| [src/main.js](src/main.js) | start gry (zawsze ostatni) |

Podgląd przez lokalny serwer: `node scripts/serve.js` i http://localhost:5173 (gra działa też po dwukrotnym kliknięciu w `index.html`).

## Praca nad projektem

Projekt rozwijamy z AI według stałych zasad zapisanych w repo:

- [AGENTS.md](AGENTS.md) – główne zasady: tryby pracy, formularz zadania, bramki jakości.
- [CLAUDE.md](CLAUDE.md) – jak współpracujemy: przebieg zmiany, definicja „gotowe”, format raportu.
- [tasks/lessons.md](tasks/lessons.md) – wnioski z błędów zamienione w reguły; [ParkingLot.md](ParkingLot.md) – odłożone pomysły.
- [tasks/todo.md](tasks/todo.md) – bieżące zadanie; zamknięte zadania są w `tasks/archive/`.
- [docs/standard-dla-czatu.md](docs/standard-dla-czatu.md) – cały standard i zasady kodu w jednym pliku, do wgrania do projektu na claude.ai (czat nie widzi plików z komputera).

Potrzebny jest Node.js (bez instalowania paczek). Najważniejsze komendy (na Windows w PowerShell możesz użyć `npm.cmd`):

```sh
npm test                 # testy logiki gry
npm run lint             # sprawdzenie składni kodu gry
npm run task:new -- --slug opis --mode FEATURE --files index.html --outcome "Cel" --success "Warunek"
npm run gate:local       # wszystkie bramki przed zamknięciem zadania
npm run task:close -- --result PASS
```

Szkielet workflow (skrypty w `scripts/`, `docs/`, formularz zadania) pochodzi z projektu [paulcrowski/jakapiosenka](https://github.com/paulcrowski/jakapiosenka) Paula Crowa (klub „PoProstuKoduj”), udostępnionego do nauki. Nasze zmiany: `check-project-gates.js` czyta listę wymaganych komend z `package.json` (`workflowGates`), dodaliśmy `scripts/check-game-syntax.js` i testy w `tests/`.
