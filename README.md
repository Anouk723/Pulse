# PULSE – Fitnesstracker

Ein übersichtlicher, faktenbasierter Fitnesstracker als **Progressive Web App**.
Schulprojekt im Fach Informatik · Signatur: **Anouki_10C**

PULSE bündelt Bewegung, Training und Ernährung an einem Ort:
Aktivitätsringe, ein Wochen-Chart, ein wissenschaftlicher Kalorien-/Makro-Rechner,
Live-Wetter für Läufe und frische Rezepte – in drei Sprachen, mit Dark Mode und Offline-Fähigkeit.

---

## 📁 Projektstruktur

```
pulse/
├── index.html            ← Übersicht / Dashboard (Hero, Ringe, Tracker, Wetter, Chart)
├── nutrition.html        ← Ernährung (Kochszene, Rechner, Rezepte, Wasser)
├── about.html            ← Über & Fakten (KPIs, Vorteile, Technik, Quellen, Signatur)
├── manifest.json         ← PWA-Manifest (Name, Icons, Farben)
├── service-worker.js     ← Offline-Cache (App-Shell)
├── css/
│   └── style.css         ← komplettes Design-System (Tokens, Dark Mode, Animationen, responsive)
├── js/
│   ├── i18n.js           ← Übersetzungen DE / EN / FR + Engine
│   ├── app.js            ← Theme, Sprachschalter, Zähler, Service-Worker
│   ├── dashboard.js      ← Ringe, Statistik, Tracker, Wochen-Chart, Open-Meteo
│   └── nutrition.js      ← Rechner (Mifflin-St Jeor), Rezepte (TheMealDB), Wasser
└── assets/
    ├── icon-192.png
    ├── icon-512.png
    └── icon-maskable-512.png
```

---

## 🚀 Auf GitHub Pages veröffentlichen

1. Den **gesamten Inhalt** dieses Ordners in ein GitHub-Repository hochladen
   (die Dateien liegen im Wurzelverzeichnis, `index.html` ganz oben).
2. Im Repo: **Settings → Pages**.
3. Unter *Build and deployment* → *Source*: **Deploy from a branch** wählen,
   Branch **main** und Ordner **/(root)**, dann **Save**.
4. Nach kurzer Wartezeit ist die Seite unter
   `https://<dein-name>.github.io/<repo-name>/` erreichbar.

Alle Pfade sind **relativ** – die App läuft daher auch in einem Repo-Unterordner korrekt.
Da GitHub Pages über **HTTPS** ausliefert, funktionieren Service-Worker (Offline), die
PWA-Installation und die Live-APIs sofort.

---

## 💻 Lokal testen

Service-Worker und `fetch`-Aufrufe brauchen `http(s)` – ein einfacher lokaler Server genügt:

```bash
# im Ordner pulse/
python3 -m http.server 8000
```

Dann im Browser **http://localhost:8000** öffnen.

> Hinweis: Beim direkten Öffnen per Doppelklick (`file://`) erscheinen Layout,
> Animationen, Dark Mode, Sprachen und alle Rechner/Tracker korrekt – nur die
> Live-APIs (Wetter, Rezepte) und die PWA-Installation benötigen den lokalen Server.
> Beide Fälle sind sauber abgefangen (Offline-Hinweise statt Fehler).

---

## 🔌 Verwendete APIs (schlüssellos, datenschutzfreundlich)

| Funktion        | Dienst       | Endpoint                              |
|-----------------|--------------|---------------------------------------|
| Lauf-Wetter     | Open-Meteo   | `api.open-meteo.com` + Geocoding      |
| Rezepte         | TheMealDB    | `themealdb.com/api/json/v1/1`         |

Beide kommen **ohne API-Schlüssel** aus und werden direkt im Browser aufgerufen.
Fällt eine API aus, zeigt PULSE Offline-Hinweise bzw. hinterlegte Beispielrezepte.

---

## 🖼️ Bild & Video

Die bewegten „Clips" (joggende Frau bei Sonnenuntergang, Gemüse-Pfanne im Meme-Stil)
sind **vollständig per Code** als SVG-/CSS-Animationen erzeugt – das ist robust, gestochen
scharf auf jedem Display und offline verfügbar. Ein klassisches Video lässt sich bei Bedarf
genauso einbetten:

```html
<!-- Beispiel: echtes Video einbetten -->
<video controls playsinline poster="assets/poster.jpg" width="100%">
  <source src="assets/clip.mp4" type="video/mp4">
</video>
```

---

## ✅ Erfüllte Anforderungen

**Grundvoraussetzung**
- ✔ HTML, online über GitHub lauffähig
- ✔ Eigene Signatur: **Anouki_10C** (im Footer & auf der Fakten-Seite)
- ✔ Eigenes Thema: **Fitnesstracker**

**Fortgeschritten**
- ✔ CSS-Elemente: eigenes Design-System mit Tokens, Verläufen, Komponenten
- ✔ JavaScript-Elemente: Ringe, Charts, Rechner, Tracker reagieren live
- ✔ PWA-Optimierung: Manifest + Service-Worker, installier- und offline-fähig
- ✔ Optimierte mobile Ansicht: responsive, plus App-artige Bottom-Navigation
- ✔ Bild-/Videoeinbettung: per Code erzeugte SVG-/CSS-Animationen
- ✔ Dark Mode: System-Erkennung, manuell umschaltbar, dauerhaft gespeichert
- ✔ Mehrsprachigkeit: **Deutsch · Englisch · Französisch**

**Profi**
- ✔ API-Integration über externe Dienste: Open-Meteo (Wetter) & TheMealDB (Rezepte)
- ✔ Multi-Page-Architektur: drei eigenständige Seiten (Übersicht, Ernährung, Fakten)

---

## 📚 Quellen der Inhalte

- WHO (2020): Leitlinien zu körperlicher Aktivität – 150–300 Min./Woche (moderat)
- The Lancet Public Health (2025): „Daily steps and health outcomes in adults"
- Mifflin MD, St Jeor ST et al. (1990): Formel für den Grundumsatz

Alle Gesundheitsangaben sind allgemeine Information und ersetzen keine ärztliche Beratung.

---

© Anouki_10C · Mit HTML, CSS & JavaScript gebaut.
