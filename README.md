# TRON Fireworks 360° — Sylwester 2027 🎆

Interaktywny pokaz geometrycznych fajerwerków w czystym **WebGL** (jeden samodzielny plik `index.html`, zero zewnętrznych bibliotek), przygotowany jako sylwestrowy łańcuszek na smartfony i komputery w klimacie **TRON: Legacy / Outlands**.

👉 **[Uruchom pokaz na żywo (1 kliknięcie)](https://sergi4595-ctrl.github.io/tron-fireworks/)**
👉 **[Przykład spersonalizowanego linku (`?to=Ania`)](https://sergi4595-ctrl.github.io/tron-fireworks/?to=Ania)**

---

## ✨ Funkcje

- **Różnorodna geometria fajerwerków:**
  - **Bryły platońskie i złożenia:** czworościan, sześcian, oktaedr, dwunastościan, ikosaedr, gwiazda ośmioramienna (*stella octangula*), duale oraz zagnieżdżony model Keplera.
  - **Fraktale 3D:** czworościan Sierpińskiego, płatek Kocha, fraktalne drzewo 3D, krzyż Vicseka oraz wybuchy rekurencyjne (*nasiona* wykluwające mniejsze fajerwerki z wierzchołków).
  - **Rzadkie klasyczne fajerwerki (~12%):** sferyczne peonie/chryzantemy oraz opadająca złota wierzba.
- **Fizyka i efekty wizualne:**
  - Opadanie grawitacyjne wierzchołków, rozpad relacji i stopniowe wygasanie krawędzi wraz z odległością oraz przechodzenie barwy w pomarańczowy żar.
  - Lekki **bloom** na jasnych rozbłyskach i iskrach oraz delikatne, rozpraszające się obłoki dymu podświetlane przez wybuchy.
- **Środowisko TRON Outlands 360°:**
  - Dwa pierścienie fasetowanych gór z neonowo-czerwonymi krawędziami, gęsta panorama wieżowców **TRON City**, kartezjańska siatka podłoża oraz zamglony skybox z chmurami.
  - Niskokosztowe odbicia gór, fasad i fajerwerków w płaszczyźnie podłoża (`y = 0`).
- **Przestrzenne audio (Web Audio API):**
  - Wbudowana prawdziwa próbka startu rakiety (`launch.mp3`) z losowym, wielostopniowym świstem przy większych ładunkach, hukiem z opóźnieniem zależnym od dystansu, panoramą stereo 360° i lekkim pogłosem.

---

## 📱 Sterowanie i tryb 360°

### Smartfon (wymagany adres HTTPS)
1. Otwórz link `https://sergi4595-ctrl.github.io/tron-fireworks/`.
2. Kliknij **Wejdź w sferę 360°** (na iOS zaakceptuj dostęp do czujników ruchu) i unieś telefon ku niebu.
3. Obracaj się wokół własnej osi — fajerwerki pojawiają się przed obiektywem, a część losowo za plecami lub poza kadrem.
4. Po obrocie o ponad **45°** scena czyści stare obiekty spoza pola widzenia i zaczyna nowy pokaz w nowej perspektywie.
5. Dotknij dowolnego miejsca na ekranie, aby odpalić fajerwerk dokładnie w tym kierunku.

### Komputer (PC)
- **Przeciągnij myszą**, aby rozejrzeć się w `360°`.
- **Kliknij**, aby odpalić fajerwerk w wybranym punkcie nieba.
- Przyciski na dole pozwalają włączyć/wyłączyć dźwięk, tryb `360°` oraz wygenerować link dla znajomego.

---

## 🔗 Sylwestrowy łańcuszek i masowe generowanie linków

Każdy link obsługuje parametr `?to=Imie` (maks. 24 znaki), który wyświetla dedykację na ekranie powitalnym. Możesz też wpisać imię w polu na dole strony i kliknąć **Wyślij dalej**.

### Skrypt dla agenta / terminala (`make_links.mjs`)
W repozytorium znajduje się bez-zależnościowy skrypt Node.js do masowego tworzenia linków i gotowych wiadomości:

```bash
# Z pliku tekstowego (imiona w osobnych liniach lub po przecinku)
node make_links.mjs --file names.txt

# Bezpośrednio z argumentów
node make_links.mjs Ania Tomek Kasia Paweł

# Eksport do JSON lub CSV (gotowe pola: name, url, message)
node make_links.mjs --file names.txt --json --out links.json
node make_links.mjs --file names.txt --csv --out links.csv
```

Opcjonalnie możesz podać własny adres bazowy przez `--base https://twoja-domena.pl/`.

---

## 🚀 Własne uruchomienie

Projekt nie wymaga budowania ani serwera — wystarczy otworzyć `index.html` lokalnie w przeglądarce (na PC) lub wrzucić sam plik `index.html` na dowolny hosting statyczny HTTPS (np. GitHub Pages, Netlify Drop, Cloudflare Pages).

> **Uwaga:** do działania żyroskopu 360° na smartfonach wymagane jest połączenie **HTTPS**.

---

## 🙏 Podziękowania
- Próbka odpalania rakiety (`launch.mp3`) pochodzi z Freesound ([ReadeOnly — sound 186956](https://freesound.org/people/ReadeOnly/sounds/186956/)).
