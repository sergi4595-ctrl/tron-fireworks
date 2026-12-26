# TRON Fireworks 360° — New Year's Eve 2027 🎆

**Language / Język:** [🇬🇧 English](#-english) · [🇵🇱 Polski](#-polski)

👉 **[Launch Live Show (1-Click)](https://sergi4595-ctrl.github.io/tron-fireworks/)** · **[English Demo (`?to=Alex&lang=en`)](https://sergi4595-ctrl.github.io/tron-fireworks/?to=Alex&lang=en)** · **[Polish Demo (`?to=Ania&lang=pl`)](https://sergi4595-ctrl.github.io/tron-fireworks/?to=Ania&lang=pl)**

---

## 🇬🇧 English

An interactive 360° **WebGL** geometric fireworks experience (a single self-contained `index.html` file with zero external dependencies), built as a shareable New Year's Eve chain for smartphones and desktops in a **TRON: Legacy / Outlands** aesthetic. The UI automatically switches between English and Polish based on the browser language or `?lang=en` / `?lang=pl`.

### ✨ Features
- **Diverse Geometric Fireworks:**
  - **Platonic Solids & Compounds:** tetrahedron, cube, octahedron, dodecahedron, icosahedron, *stella octangula*, dual compounds, and Kepler's nested polyhedra.
  - **3D Fractals:** Sierpiński tetrahedron, Koch snowflakes, 3D fractal tree, Vicsek cross, plus recursive seed bursts spawning secondary fireworks from vertices.
  - **Rare Classic Fireworks (~12%):** spherical peonies/chrysanthemums and drooping golden willows.
- **Physics & Visuals:**
  - Vertex gravity, edge relation break-up, distance-based line fading, and ember color shift.
  - Lightweight single-pass **bloom** on bright explosions and sparks, plus soft dissipating smoke clouds lit by nearby bursts.
- **TRON Outlands 360° Environment:**
  - Two rings of low-poly dark obsidian mountains with neon-red ridge edges, a dense **TRON City** skyline, a Cartesian ground grid, and a misty cloud skybox.
  - Low-cost planar reflections of mountains, buildings, and fireworks on the `y = 0` ground plane.
- **Spatial Web Audio:**
  - Embedded real firework launch sample (`launch.mp3`) with random multi-stage whistling on larger shells, distance-delayed booms, 360° stereo panning, and light reverb.

### 📱 Controls & 360° Mode
- **Smartphone (HTTPS required for motion sensors):**
  1. Open `https://sergi4595-ctrl.github.io/tron-fireworks/`.
  2. Tap **Enter 360° Sphere** (grant motion sensor access on iOS) and lift your phone toward the sky.
  3. Look around in 360°; turning more than **45°** clears off-screen objects and starts a fresh salvo in the new direction.
  4. Tap anywhere to launch a firework toward that spot.
- **Desktop (PC):** Drag to look around in 360°, click anywhere to fire.

### 🔗 Shareable Chain & Bulk Link Generator (`make_links.mjs`)
Every link supports `?to=Name` (up to 24 chars) and optional `&lang=en` / `&lang=pl`.

```bash
# From a text file (newline- or comma-separated names)
node make_links.mjs --file names.txt --lang en

# From CLI arguments
node make_links.mjs Alex Sam Jordan --lang en

# Export as JSON or CSV (fields: name, url, message)
node make_links.mjs --file names.txt --lang en --json --out links.json
node make_links.mjs --file names.txt --lang en --csv --out links.csv
```

### 🚀 Self-Hosting
No build step or server required—open `index.html` locally on PC or upload `index.html` to any HTTPS static host (GitHub Pages, Netlify Drop, Cloudflare Pages). **HTTPS** is required for smartphone gyroscope 360° mode.

---

## 🇵🇱 Polski

Interaktywny pokaz geometrycznych fajerwerków w czystym **WebGL** (jeden samodzielny plik `index.html`, zero zewnętrznych bibliotek), przygotowany jako sylwestrowy łańcuszek na smartfony i komputery w klimacie **TRON: Legacy / Outlands**. Język interfejsu wykrywany jest automatycznie z przeglądarki lub przez parametr `?lang=pl` / `?lang=en`.

### ✨ Funkcje
- **Różnorodna geometria fajerwerków:** wszystkie 5 brył platońskich i złożenia (gwiazda ośmioramienna, duale, model Keplera), fraktale 3D (Sierpiński, Koch, drzewo 3D, Vicsek) z wybuchami rekurencyjnymi oraz rzadkie klasyczne fajerwerki (~12%: peonia/złota wierzba).
- **Fizyka i efekty:** opadanie wierzchołków, rozpad relacji i wygasanie krawędzi z odległością, lekki **bloom** na rozbłyskach oraz delikatny dym znikający do zera.
- **Środowisko TRON Outlands 360°:** dwa pasma gór z neonowo-czerwonymi krawędziami, gęsta panorama wieżowców **TRON City**, kartezjańska siatka, zamglony skybox i niskokosztowe odbicia w płaszczyźnie `y = 0`.
- **Audio przestrzenne:** wbudowana prawdziwa próbka startu rakiety z losowym wielostopniowym świstem, eksplozją z oddali, panoramą 360° i lekkim pogłosem.

### 📱 Sterowanie i łańcuszek
- **Smartfon (HTTPS):** kliknij **Wejdź w sferę 360°** i unieś telefon ku niebu; obrót o ponad **45°** czyści stare obiekty i rozpoczyna nowy pokaz w nowym kierunku.
- **PC:** przeciągnij myszą, żeby się rozejrzeć; kliknij, żeby odpalić fajerwerk.
- **Generator masowy (`make_links.mjs`):**
  ```bash
  node make_links.mjs --file names.txt --lang pl --json --out links.json
  ```

---

## 🙏 Credits / Podziękowania
- Rocket launch audio sample (`launch.mp3`) from Freesound ([ReadeOnly — sound 186956](https://freesound.org/people/ReadeOnly/sounds/186956/)).
