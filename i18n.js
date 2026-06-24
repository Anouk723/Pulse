/* ============================================================
   PULSE — Internationalisierung (i18n)
   Sprachen: Deutsch (de) · Englisch (en) · Französisch (fr)
   ------------------------------------------------------------
   Verwendung im HTML:
     <h1 data-i18n="hero.title"></h1>
     <input data-i18n-placeholder="weather.city_placeholder">
     <button data-i18n-aria="theme.toggle"></button>
   JS-Zugriff:  PULSE.t("key")  ·  PULSE.lang
   Bei Sprachwechsel feuert das Event "languagechange".
   ============================================================ */
(function () {
  "use strict";

  const T = {
    /* ---------------- DEUTSCH ---------------- */
    de: {
      "doc.title.dashboard": "PULSE · Dein Aktivitäts-Dashboard",
      "doc.title.nutrition": "PULSE · Ernährung & Rezepte",
      "doc.title.about": "PULSE · Über das Projekt & Fakten",

      "skip": "Zum Inhalt springen",
      "theme.toggle": "Hell-/Dunkelmodus umschalten",
      "nav.dashboard": "Übersicht",
      "nav.nutrition": "Ernährung",
      "nav.about": "Fakten",

      /* Hero Dashboard */
      "hero.eyebrow": "Heute in Bewegung",
      "hero.title": "Jeder Schritt zählt.",
      "hero.subtitle": "Verfolge Bewegung, Training und Ernährung an einem Ort – klar, ehrlich und auf wissenschaftlicher Grundlage.",
      "hero.cta_log": "Aktivität eintragen",
      "hero.cta_plan": "Ernährung planen",

      /* Ringe */
      "rings.eyebrow": "Tagesüberblick",
      "rings.title": "Deine Ringe heute",
      "rings.subtitle": "Schließe alle drei Ringe, um dein Tagesziel zu erreichen.",
      "rings.move": "Kalorien",
      "rings.exercise": "Training",
      "rings.steps": "Schritte",
      "rings.center": "Ziel erreicht",
      "rings.of": "von",

      /* Statistik-Kacheln */
      "stat.steps": "Schritte",
      "stat.steps_sub": "Ziel: 8.000 / Tag",
      "stat.distance": "Distanz",
      "stat.distance_sub": "ca. 0,75 m pro Schritt",
      "stat.calories": "Aktiv-Kalorien",
      "stat.calories_sub": "durch Bewegung verbrannt",
      "stat.minutes": "Aktive Minuten",
      "stat.minutes_sub": "WHO-Empfehlung pro Tag",

      /* Eintragen */
      "log.eyebrow": "Tracker",
      "log.title": "Aktivität eintragen",
      "log.subtitle": "Werte werden lokal auf deinem Gerät gespeichert.",
      "log.steps": "Schritte heute",
      "log.workout": "Trainingsminuten",
      "log.water": "Gläser Wasser",
      "log.save": "Speichern",
      "log.saved": "Gespeichert ✓",
      "log.reset_day": "Tag zurücksetzen",

      /* Lauf-Wetter (API) */
      "weather.eyebrow": "Live-Daten · Open-Meteo",
      "weather.title": "Lauf-Wetter",
      "weather.subtitle": "Ideale Bedingungen für deine nächste Runde im Freien.",
      "weather.city_placeholder": "Stadt suchen (z. B. Düsseldorf)",
      "weather.search": "Suchen",
      "weather.locate": "Standort",
      "weather.score": "Lauf-Score",
      "weather.temp": "Temperatur",
      "weather.feels": "gefühlt",
      "weather.wind": "Wind",
      "weather.rain": "Niederschlag",
      "weather.humidity": "Luftfeuchte",
      "weather.loading": "Wetterdaten werden geladen …",
      "weather.error": "Wetter konnte nicht geladen werden. Prüfe deine Verbindung oder versuche es erneut.",
      "weather.advice_great": "Perfekte Laufbedingungen – los geht's!",
      "weather.advice_ok": "Solide Bedingungen. Denk an passende Kleidung.",
      "weather.advice_bad": "Eher ungemütlich. Vielleicht heute drinnen trainieren?",
      "weather.offline": "Offline – verbinde dich für Live-Wetter.",

      /* Wochen-Chart */
      "chart.eyebrow": "Verlauf",
      "chart.title": "Diese Woche",
      "chart.subtitle": "Schritte der letzten 7 Tage. Tippe auf einen Balken für Details.",
      "chart.today": "Heute",
      "chart.avg": "Ø Schritte",
      "chart.best": "Bester Tag",

      /* Ziele */
      "goal.eyebrow": "Einstellungen",
      "goal.title": "Tagesziele anpassen",
      "goal.steps": "Schritt-Ziel",
      "goal.calories": "Kalorien-Ziel",
      "goal.minutes": "Minuten-Ziel",
      "goal.save": "Ziele speichern",
      "goal.saved": "Ziele aktualisiert ✓",

      /* ---- Ernährung ---- */
      "nutri.eyebrow": "Iss klug",
      "nutri.title": "Ernährung, die mithält.",
      "nutri.subtitle": "Berechne deinen Bedarf und finde frische, pflanzenbetonte Rezepte.",
      "meme.cap1": "Gemüse > Ausreden",
      "meme.cap2": "Meal Prep läuft 🔥",
      "meme.cap3": "Umrühren. Nicht aufgeben.",

      "calc.eyebrow": "Wissenschaftlich · Mifflin-St Jeor",
      "calc.title": "Kalorien- & Makro-Rechner",
      "calc.subtitle": "Schätzt deinen täglichen Energiebedarf nach anerkannter Formel.",
      "calc.sex": "Geschlecht",
      "calc.male": "Männlich",
      "calc.female": "Weiblich",
      "calc.age": "Alter (Jahre)",
      "calc.height": "Größe (cm)",
      "calc.weight": "Gewicht (kg)",
      "calc.activity": "Aktivitätslevel",
      "calc.act1": "Wenig aktiv (Bürojob)",
      "calc.act2": "Leicht aktiv (1–3×/Woche)",
      "calc.act3": "Mäßig aktiv (3–5×/Woche)",
      "calc.act4": "Sehr aktiv (6–7×/Woche)",
      "calc.act5": "Extrem aktiv (2×/Tag)",
      "calc.goal": "Ziel",
      "calc.goal_lose": "Abnehmen",
      "calc.goal_keep": "Halten",
      "calc.goal_gain": "Aufbauen",
      "calc.calculate": "Bedarf berechnen",
      "calc.result": "Dein Tagesbedarf",
      "calc.bmr": "Grundumsatz (BMR)",
      "calc.tdee": "Gesamtumsatz (TDEE)",
      "calc.target": "Ziel-Kalorien",
      "calc.kcal": "kcal",
      "calc.macros": "Empfohlene Makronährstoffe",
      "calc.protein": "Eiweiß",
      "calc.carbs": "Kohlenhydrate",
      "calc.fat": "Fett",
      "calc.fill_hint": "Fülle die Felder aus und berechne deinen persönlichen Richtwert.",
      "calc.disclaimer": "Richtwerte zur Orientierung – kein medizinischer Rat. Bei gesundheitlichen Fragen wende dich an Fachpersonal.",

      "rec.eyebrow": "Frische Ideen · TheMealDB",
      "rec.title": "Gesunde Rezepte",
      "rec.subtitle": "Live aus einer offenen Rezept-Datenbank – wähle eine Kategorie.",
      "rec.cat_veg": "Vegetarisch",
      "rec.cat_vegan": "Vegan",
      "rec.cat_chicken": "Hähnchen",
      "rec.cat_seafood": "Fisch",
      "rec.loading": "Rezepte werden geladen …",
      "rec.error": "Rezepte konnten nicht geladen werden – hier einige Offline-Vorschläge.",
      "rec.view": "Rezept ansehen",
      "rec.ingredients": "Zutaten",
      "rec.instructions": "Zubereitung",
      "rec.source": "Originalquelle öffnen",
      "rec.close": "Schließen",

      "hyd.eyebrow": "Flüssigkeit",
      "hyd.title": "Wasser-Tracker",
      "hyd.subtitle": "Richtwert: rund 2 Liter über den Tag (EFSA: 2,0 l ♀ / 2,5 l ♂, inkl. Nahrung).",
      "hyd.done": "Gläser getrunken",
      "hyd.goal_label": "von 8 Gläsern (à 250 ml)",
      "hyd.add": "Glas hinzufügen",
      "hyd.reset": "Zurücksetzen",

      /* ---- Über / Fakten ---- */
      "about.eyebrow": "Über PULSE",
      "about.title": "Bewegung, belegt mit Fakten.",
      "about.subtitle": "Ein Schulprojekt zur Webentwicklung – seriös umgesetzt, faktisch fundiert.",
      "about.intro_title": "Worum es geht",
      "about.intro_body": "PULSE ist ein übersichtlicher Fitnesstracker, der Bewegung, Training und Ernährung an einem Ort bündelt. Das Projekt entstand im Rahmen des Informatikunterrichts und vereint sauberes HTML, modernes CSS und interaktives JavaScript zu einer vollständig funktionsfähigen Web-App.",
      "about.intro_body2": "Jedes Element verfolgt einen Zweck: Daten werden lokal gespeichert, Inhalte beruhen auf Empfehlungen der WHO und auf aktuellen Studien, und externe Live-Daten kommen über offene Schnittstellen hinzu.",

      "facts.eyebrow": "Belegte Zahlen",
      "facts.title": "Warum Bewegung wirkt",
      "facts.subtitle": "Quellen: WHO (2020) und The Lancet Public Health (2025).",
      "kpi.who_label": "Minuten Bewegung pro Woche",
      "kpi.who_sub": "WHO-Empfehlung für Erwachsene (moderat)",
      "kpi.steps_label": "geringeres Sterberisiko",
      "kpi.steps_sub": "bei 7.000 statt 2.000 Schritten/Tag (Lancet 2025)",
      "kpi.per1000_label": "pro 1.000 Schritte mehr",
      "kpi.per1000_sub": "sinkt das Sterberisiko (gepoolte Studienlage)",
      "kpi.inactivity_label": "Mio. Todesfälle / Jahr",
      "kpi.inactivity_sub": "werden mit Bewegungsmangel verbunden (WHO)",

      "benefits.title": "Regelmäßige Bewegung wirkt sich positiv aus auf:",
      "benefit.mortality": "Allgemeine Lebenserwartung",
      "benefit.heart": "Herz-Kreislauf-Gesundheit & Blutdruck",
      "benefit.diabetes": "Vorbeugung von Typ-2-Diabetes",
      "benefit.cancer": "Geringeres Risiko bestimmter Krebsarten",
      "benefit.mental": "Psychische Gesundheit & Stimmung",
      "benefit.sleep": "Schlafqualität",

      "features.eyebrow": "Unter der Haube",
      "features.title": "Technisch umgesetzt",
      "features.subtitle": "Diese Web-App erfüllt die Anforderungen der Aufgabenstellung.",
      "feat.responsive_t": "Responsives Design",
      "feat.responsive_d": "Optimiert für Smartphone, Tablet und Desktop – inkl. App-artiger Bottom-Navigation.",
      "feat.dark_t": "Dark Mode",
      "feat.dark_d": "Automatisch nach Systemvorgabe, manuell umschaltbar und dauerhaft gespeichert.",
      "feat.pwa_t": "PWA-optimiert",
      "feat.pwa_d": "Installierbar mit Manifest und Service-Worker – funktioniert auch offline.",
      "feat.i18n_t": "Drei Sprachen",
      "feat.i18n_d": "Deutsch, Englisch und Französisch, jederzeit umschaltbar.",
      "feat.api_t": "Live-API-Anbindung",
      "feat.api_d": "Wetter (Open-Meteo) und Rezepte (TheMealDB) über offene Schnittstellen.",
      "feat.multi_t": "Multi-Page-Architektur",
      "feat.multi_d": "Mehrere eigenständige Seiten: Übersicht, Ernährung und Fakten.",
      "feat.media_t": "Bild & Video",
      "feat.media_d": "Eingebettete, per Code erzeugte Animationen statt schwerer Mediendateien.",
      "feat.js_t": "Interaktives JavaScript",
      "feat.js_d": "Ringe, Charts, Rechner und Tracker reagieren live auf Eingaben.",

      "sources.title": "Quellen",
      "sources.note": "Alle Gesundheitsangaben sind als allgemeine Information zu verstehen und ersetzen keine ärztliche Beratung.",

      "sig.title": "Erstellt von",
      "sig.body": "Schulprojekt im Fach Informatik – Konzeption, Code und Inhalte.",

      "footer.note": "Fitnesstracker · Schulprojekt Informatik",
      "footer.built": "Mit HTML, CSS & JavaScript gebaut.",
    },

    /* ---------------- ENGLISCH ---------------- */
    en: {
      "doc.title.dashboard": "PULSE · Your Activity Dashboard",
      "doc.title.nutrition": "PULSE · Nutrition & Recipes",
      "doc.title.about": "PULSE · About the Project & Facts",

      "skip": "Skip to content",
      "theme.toggle": "Toggle light/dark mode",
      "nav.dashboard": "Overview",
      "nav.nutrition": "Nutrition",
      "nav.about": "Facts",

      "hero.eyebrow": "On the move today",
      "hero.title": "Every step counts.",
      "hero.subtitle": "Track movement, training and nutrition in one place — clear, honest and grounded in science.",
      "hero.cta_log": "Log activity",
      "hero.cta_plan": "Plan nutrition",

      "rings.eyebrow": "Daily snapshot",
      "rings.title": "Your rings today",
      "rings.subtitle": "Close all three rings to hit your daily goal.",
      "rings.move": "Calories",
      "rings.exercise": "Workout",
      "rings.steps": "Steps",
      "rings.center": "Goal reached",
      "rings.of": "of",

      "stat.steps": "Steps",
      "stat.steps_sub": "Goal: 8,000 / day",
      "stat.distance": "Distance",
      "stat.distance_sub": "approx. 0.75 m per step",
      "stat.calories": "Active calories",
      "stat.calories_sub": "burned through movement",
      "stat.minutes": "Active minutes",
      "stat.minutes_sub": "WHO recommendation per day",

      "log.eyebrow": "Tracker",
      "log.title": "Log your activity",
      "log.subtitle": "Values are stored locally on your device.",
      "log.steps": "Steps today",
      "log.workout": "Workout minutes",
      "log.water": "Glasses of water",
      "log.save": "Save",
      "log.saved": "Saved ✓",
      "log.reset_day": "Reset day",

      "weather.eyebrow": "Live data · Open-Meteo",
      "weather.title": "Running weather",
      "weather.subtitle": "Ideal conditions for your next run outdoors.",
      "weather.city_placeholder": "Search a city (e.g. Düsseldorf)",
      "weather.search": "Search",
      "weather.locate": "Locate",
      "weather.score": "Run score",
      "weather.temp": "Temperature",
      "weather.feels": "feels like",
      "weather.wind": "Wind",
      "weather.rain": "Precipitation",
      "weather.humidity": "Humidity",
      "weather.loading": "Loading weather data …",
      "weather.error": "Couldn't load the weather. Check your connection or try again.",
      "weather.advice_great": "Perfect running conditions — go for it!",
      "weather.advice_ok": "Solid conditions. Dress accordingly.",
      "weather.advice_bad": "Rather rough out there. Maybe train indoors today?",
      "weather.offline": "Offline — connect for live weather.",

      "chart.eyebrow": "History",
      "chart.title": "This week",
      "chart.subtitle": "Steps over the last 7 days. Tap a bar for details.",
      "chart.today": "Today",
      "chart.avg": "Avg steps",
      "chart.best": "Best day",

      "goal.eyebrow": "Settings",
      "goal.title": "Adjust daily goals",
      "goal.steps": "Step goal",
      "goal.calories": "Calorie goal",
      "goal.minutes": "Minute goal",
      "goal.save": "Save goals",
      "goal.saved": "Goals updated ✓",

      "nutri.eyebrow": "Eat smart",
      "nutri.title": "Nutrition that keeps up.",
      "nutri.subtitle": "Calculate your needs and find fresh, plant-forward recipes.",
      "meme.cap1": "Veggies > excuses",
      "meme.cap2": "Meal prep is on 🔥",
      "meme.cap3": "Keep stirring. Don't quit.",

      "calc.eyebrow": "Science-based · Mifflin-St Jeor",
      "calc.title": "Calorie & macro calculator",
      "calc.subtitle": "Estimates your daily energy needs using a recognised formula.",
      "calc.sex": "Sex",
      "calc.male": "Male",
      "calc.female": "Female",
      "calc.age": "Age (years)",
      "calc.height": "Height (cm)",
      "calc.weight": "Weight (kg)",
      "calc.activity": "Activity level",
      "calc.act1": "Sedentary (desk job)",
      "calc.act2": "Lightly active (1–3×/week)",
      "calc.act3": "Moderately active (3–5×/week)",
      "calc.act4": "Very active (6–7×/week)",
      "calc.act5": "Extra active (2×/day)",
      "calc.goal": "Goal",
      "calc.goal_lose": "Lose",
      "calc.goal_keep": "Maintain",
      "calc.goal_gain": "Gain",
      "calc.calculate": "Calculate needs",
      "calc.result": "Your daily needs",
      "calc.bmr": "Basal rate (BMR)",
      "calc.tdee": "Total burn (TDEE)",
      "calc.target": "Target calories",
      "calc.kcal": "kcal",
      "calc.macros": "Recommended macronutrients",
      "calc.protein": "Protein",
      "calc.carbs": "Carbs",
      "calc.fat": "Fat",
      "calc.fill_hint": "Fill in the fields and calculate your personal guideline.",
      "calc.disclaimer": "Guideline values only — not medical advice. For health questions, consult a professional.",

      "rec.eyebrow": "Fresh ideas · TheMealDB",
      "rec.title": "Healthy recipes",
      "rec.subtitle": "Live from an open recipe database — pick a category.",
      "rec.cat_veg": "Vegetarian",
      "rec.cat_vegan": "Vegan",
      "rec.cat_chicken": "Chicken",
      "rec.cat_seafood": "Seafood",
      "rec.loading": "Loading recipes …",
      "rec.error": "Couldn't load recipes — here are some offline suggestions.",
      "rec.view": "View recipe",
      "rec.ingredients": "Ingredients",
      "rec.instructions": "Instructions",
      "rec.source": "Open original source",
      "rec.close": "Close",

      "hyd.eyebrow": "Hydration",
      "hyd.title": "Water tracker",
      "hyd.subtitle": "Guideline: around 2 litres across the day (EFSA: 2.0 l ♀ / 2.5 l ♂, incl. food).",
      "hyd.done": "Glasses had",
      "hyd.goal_label": "of 8 glasses (250 ml each)",
      "hyd.add": "Add a glass",
      "hyd.reset": "Reset",

      "about.eyebrow": "About PULSE",
      "about.title": "Movement, backed by facts.",
      "about.subtitle": "A web-development school project — built seriously, grounded in facts.",
      "about.intro_title": "What it is",
      "about.intro_body": "PULSE is a clear fitness tracker that brings movement, training and nutrition together in one place. It was created for a computer-science class and combines clean HTML, modern CSS and interactive JavaScript into a fully working web app.",
      "about.intro_body2": "Every element serves a purpose: data is stored locally, content is based on WHO recommendations and recent studies, and external live data is added through open interfaces.",

      "facts.eyebrow": "Verified numbers",
      "facts.title": "Why movement works",
      "facts.subtitle": "Sources: WHO (2020) and The Lancet Public Health (2025).",
      "kpi.who_label": "minutes of activity per week",
      "kpi.who_sub": "WHO recommendation for adults (moderate)",
      "kpi.steps_label": "lower risk of death",
      "kpi.steps_sub": "at 7,000 vs 2,000 steps/day (Lancet 2025)",
      "kpi.per1000_label": "per extra 1,000 steps",
      "kpi.per1000_sub": "lower mortality risk (pooled evidence)",
      "kpi.inactivity_label": "million deaths / year",
      "kpi.inactivity_sub": "are linked to physical inactivity (WHO)",

      "benefits.title": "Regular activity has a positive effect on:",
      "benefit.mortality": "Overall life expectancy",
      "benefit.heart": "Cardiovascular health & blood pressure",
      "benefit.diabetes": "Prevention of type-2 diabetes",
      "benefit.cancer": "Lower risk of certain cancers",
      "benefit.mental": "Mental health & mood",
      "benefit.sleep": "Sleep quality",

      "features.eyebrow": "Under the hood",
      "features.title": "Technically delivered",
      "features.subtitle": "This web app meets the requirements of the brief.",
      "feat.responsive_t": "Responsive design",
      "feat.responsive_d": "Optimised for phone, tablet and desktop — with app-style bottom navigation.",
      "feat.dark_t": "Dark mode",
      "feat.dark_d": "Follows the system setting, toggles manually and is saved persistently.",
      "feat.pwa_t": "PWA-optimised",
      "feat.pwa_d": "Installable with a manifest and service worker — works offline too.",
      "feat.i18n_t": "Three languages",
      "feat.i18n_d": "German, English and French, switchable any time.",
      "feat.api_t": "Live API integration",
      "feat.api_d": "Weather (Open-Meteo) and recipes (TheMealDB) via open interfaces.",
      "feat.multi_t": "Multi-page architecture",
      "feat.multi_d": "Several standalone pages: overview, nutrition and facts.",
      "feat.media_t": "Image & video",
      "feat.media_d": "Embedded, code-generated animations instead of heavy media files.",
      "feat.js_t": "Interactive JavaScript",
      "feat.js_d": "Rings, charts, calculator and tracker respond live to input.",

      "sources.title": "Sources",
      "sources.note": "All health information is general in nature and does not replace medical advice.",

      "sig.title": "Created by",
      "sig.body": "Computer-science school project — concept, code and content.",

      "footer.note": "Fitness tracker · CS school project",
      "footer.built": "Built with HTML, CSS & JavaScript.",
    },

    /* ---------------- FRANZÖSISCH ---------------- */
    fr: {
      "doc.title.dashboard": "PULSE · Votre tableau de bord d'activité",
      "doc.title.nutrition": "PULSE · Nutrition & recettes",
      "doc.title.about": "PULSE · À propos du projet & faits",

      "skip": "Aller au contenu",
      "theme.toggle": "Basculer le mode clair/sombre",
      "nav.dashboard": "Aperçu",
      "nav.nutrition": "Nutrition",
      "nav.about": "Faits",

      "hero.eyebrow": "En mouvement aujourd'hui",
      "hero.title": "Chaque pas compte.",
      "hero.subtitle": "Suivez activité, entraînement et nutrition au même endroit — clair, honnête et fondé sur la science.",
      "hero.cta_log": "Saisir l'activité",
      "hero.cta_plan": "Planifier la nutrition",

      "rings.eyebrow": "Aperçu du jour",
      "rings.title": "Vos anneaux aujourd'hui",
      "rings.subtitle": "Fermez les trois anneaux pour atteindre votre objectif du jour.",
      "rings.move": "Calories",
      "rings.exercise": "Entraînement",
      "rings.steps": "Pas",
      "rings.center": "Objectif atteint",
      "rings.of": "sur",

      "stat.steps": "Pas",
      "stat.steps_sub": "Objectif : 8 000 / jour",
      "stat.distance": "Distance",
      "stat.distance_sub": "env. 0,75 m par pas",
      "stat.calories": "Calories actives",
      "stat.calories_sub": "brûlées par le mouvement",
      "stat.minutes": "Minutes actives",
      "stat.minutes_sub": "recommandation OMS par jour",

      "log.eyebrow": "Suivi",
      "log.title": "Saisir votre activité",
      "log.subtitle": "Les valeurs sont enregistrées localement sur votre appareil.",
      "log.steps": "Pas aujourd'hui",
      "log.workout": "Minutes d'entraînement",
      "log.water": "Verres d'eau",
      "log.save": "Enregistrer",
      "log.saved": "Enregistré ✓",
      "log.reset_day": "Réinitialiser le jour",

      "weather.eyebrow": "Données en direct · Open-Meteo",
      "weather.title": "Météo course",
      "weather.subtitle": "Les conditions idéales pour votre prochaine sortie en plein air.",
      "weather.city_placeholder": "Rechercher une ville (ex. Düsseldorf)",
      "weather.search": "Rechercher",
      "weather.locate": "Localiser",
      "weather.score": "Score course",
      "weather.temp": "Température",
      "weather.feels": "ressenti",
      "weather.wind": "Vent",
      "weather.rain": "Précipitations",
      "weather.humidity": "Humidité",
      "weather.loading": "Chargement des données météo …",
      "weather.error": "Impossible de charger la météo. Vérifiez votre connexion ou réessayez.",
      "weather.advice_great": "Conditions parfaites pour courir — allez-y !",
      "weather.advice_ok": "Bonnes conditions. Habillez-vous en conséquence.",
      "weather.advice_bad": "Plutôt rude dehors. Peut-être s'entraîner à l'intérieur ?",
      "weather.offline": "Hors ligne — connectez-vous pour la météo en direct.",

      "chart.eyebrow": "Historique",
      "chart.title": "Cette semaine",
      "chart.subtitle": "Pas des 7 derniers jours. Touchez une barre pour les détails.",
      "chart.today": "Aujourd'hui",
      "chart.avg": "Pas moy.",
      "chart.best": "Meilleur jour",

      "goal.eyebrow": "Réglages",
      "goal.title": "Ajuster les objectifs",
      "goal.steps": "Objectif de pas",
      "goal.calories": "Objectif calories",
      "goal.minutes": "Objectif minutes",
      "goal.save": "Enregistrer",
      "goal.saved": "Objectifs mis à jour ✓",

      "nutri.eyebrow": "Mangez malin",
      "nutri.title": "Une nutrition à la hauteur.",
      "nutri.subtitle": "Calculez vos besoins et trouvez des recettes fraîches, riches en végétaux.",
      "meme.cap1": "Légumes > excuses",
      "meme.cap2": "Le meal prep est lancé 🔥",
      "meme.cap3": "On remue. On lâche rien.",

      "calc.eyebrow": "Scientifique · Mifflin-St Jeor",
      "calc.title": "Calculateur calories & macros",
      "calc.subtitle": "Estime vos besoins énergétiques quotidiens via une formule reconnue.",
      "calc.sex": "Sexe",
      "calc.male": "Homme",
      "calc.female": "Femme",
      "calc.age": "Âge (ans)",
      "calc.height": "Taille (cm)",
      "calc.weight": "Poids (kg)",
      "calc.activity": "Niveau d'activité",
      "calc.act1": "Sédentaire (bureau)",
      "calc.act2": "Légèrement actif (1–3×/sem.)",
      "calc.act3": "Modérément actif (3–5×/sem.)",
      "calc.act4": "Très actif (6–7×/sem.)",
      "calc.act5": "Extrêmement actif (2×/jour)",
      "calc.goal": "Objectif",
      "calc.goal_lose": "Perdre",
      "calc.goal_keep": "Maintenir",
      "calc.goal_gain": "Prendre",
      "calc.calculate": "Calculer",
      "calc.result": "Vos besoins quotidiens",
      "calc.bmr": "Métab. de base (BMR)",
      "calc.tdee": "Dépense totale (TDEE)",
      "calc.target": "Calories cibles",
      "calc.kcal": "kcal",
      "calc.macros": "Macronutriments recommandés",
      "calc.protein": "Protéines",
      "calc.carbs": "Glucides",
      "calc.fat": "Lipides",
      "calc.fill_hint": "Remplissez les champs et calculez votre repère personnel.",
      "calc.disclaimer": "Valeurs indicatives — pas un avis médical. En cas de question, consultez un professionnel.",

      "rec.eyebrow": "Idées fraîches · TheMealDB",
      "rec.title": "Recettes saines",
      "rec.subtitle": "En direct d'une base de recettes ouverte — choisissez une catégorie.",
      "rec.cat_veg": "Végétarien",
      "rec.cat_vegan": "Végan",
      "rec.cat_chicken": "Poulet",
      "rec.cat_seafood": "Poisson",
      "rec.loading": "Chargement des recettes …",
      "rec.error": "Impossible de charger les recettes — voici des suggestions hors ligne.",
      "rec.view": "Voir la recette",
      "rec.ingredients": "Ingrédients",
      "rec.instructions": "Préparation",
      "rec.source": "Ouvrir la source d'origine",
      "rec.close": "Fermer",

      "hyd.eyebrow": "Hydratation",
      "hyd.title": "Suivi de l'eau",
      "hyd.subtitle": "Repère : environ 2 litres dans la journée (EFSA : 2,0 l ♀ / 2,5 l ♂, aliments inclus).",
      "hyd.done": "Verres bus",
      "hyd.goal_label": "sur 8 verres (250 ml chacun)",
      "hyd.add": "Ajouter un verre",
      "hyd.reset": "Réinitialiser",

      "about.eyebrow": "À propos de PULSE",
      "about.title": "Le mouvement, prouvé par les faits.",
      "about.subtitle": "Un projet scolaire de développement web — réalisé sérieusement, fondé sur des faits.",
      "about.intro_title": "De quoi s'agit-il",
      "about.intro_body": "PULSE est un tracker de fitness clair qui réunit activité, entraînement et nutrition au même endroit. Il a été créé pour un cours d'informatique et combine un HTML propre, un CSS moderne et un JavaScript interactif en une application web pleinement fonctionnelle.",
      "about.intro_body2": "Chaque élément a un but : les données sont stockées localement, les contenus s'appuient sur les recommandations de l'OMS et des études récentes, et des données en direct s'ajoutent via des interfaces ouvertes.",

      "facts.eyebrow": "Chiffres vérifiés",
      "facts.title": "Pourquoi bouger fonctionne",
      "facts.subtitle": "Sources : OMS (2020) et The Lancet Public Health (2025).",
      "kpi.who_label": "minutes d'activité par semaine",
      "kpi.who_sub": "recommandation OMS pour adultes (modéré)",
      "kpi.steps_label": "de risque de décès en moins",
      "kpi.steps_sub": "à 7 000 vs 2 000 pas/jour (Lancet 2025)",
      "kpi.per1000_label": "par tranche de 1 000 pas",
      "kpi.per1000_sub": "de risque de mortalité en moins (données groupées)",
      "kpi.inactivity_label": "millions de décès / an",
      "kpi.inactivity_sub": "sont liés à la sédentarité (OMS)",

      "benefits.title": "Une activité régulière agit positivement sur :",
      "benefit.mortality": "L'espérance de vie globale",
      "benefit.heart": "La santé cardiovasculaire & la tension",
      "benefit.diabetes": "La prévention du diabète de type 2",
      "benefit.cancer": "Un risque moindre de certains cancers",
      "benefit.mental": "La santé mentale & l'humeur",
      "benefit.sleep": "La qualité du sommeil",

      "features.eyebrow": "Sous le capot",
      "features.title": "Réalisé techniquement",
      "features.subtitle": "Cette application web répond aux exigences du cahier des charges.",
      "feat.responsive_t": "Design responsive",
      "feat.responsive_d": "Optimisé pour mobile, tablette et bureau — avec une navigation basse façon app.",
      "feat.dark_t": "Mode sombre",
      "feat.dark_d": "Suit le réglage système, se bascule manuellement et reste enregistré.",
      "feat.pwa_t": "Optimisé PWA",
      "feat.pwa_d": "Installable avec manifeste et service worker — fonctionne hors ligne.",
      "feat.i18n_t": "Trois langues",
      "feat.i18n_d": "Allemand, anglais et français, à tout moment.",
      "feat.api_t": "Intégration d'API en direct",
      "feat.api_d": "Météo (Open-Meteo) et recettes (TheMealDB) via interfaces ouvertes.",
      "feat.multi_t": "Architecture multi-pages",
      "feat.multi_d": "Plusieurs pages autonomes : aperçu, nutrition et faits.",
      "feat.media_t": "Image & vidéo",
      "feat.media_d": "Animations générées par le code plutôt que de lourds fichiers média.",
      "feat.js_t": "JavaScript interactif",
      "feat.js_d": "Anneaux, graphiques, calculateur et suivi réagissent en direct.",

      "sources.title": "Sources",
      "sources.note": "Toutes les informations de santé sont générales et ne remplacent pas un avis médical.",

      "sig.title": "Créé par",
      "sig.body": "Projet scolaire d'informatique — concept, code et contenu.",

      "footer.note": "Tracker de fitness · projet scolaire d'informatique",
      "footer.built": "Construit avec HTML, CSS & JavaScript.",
    },
  };

  const SUPPORTED = ["de", "en", "fr"];
  const STORE_KEY = "pulse.lang";

  function detectLang() {
    let saved = null;
    try { saved = localStorage.getItem(STORE_KEY); } catch (e) {}
    if (saved && SUPPORTED.includes(saved)) return saved;
    const nav = (navigator.language || "de").slice(0, 2).toLowerCase();
    return SUPPORTED.includes(nav) ? nav : "de";
  }

  let current = detectLang();

  function t(key) {
    const dict = T[current] || T.de;
    return (key in dict) ? dict[key] : (T.de[key] || key);
  }

  function apply() {
    const root = document.documentElement;
    root.setAttribute("lang", current);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });

    // Reflect active state in language switches
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === current ? "true" : "false");
    });

    // Notify dynamic modules
    window.dispatchEvent(new CustomEvent("languagechange", { detail: { lang: current } }));
  }

  function setLang(lang) {
    if (!SUPPORTED.includes(lang) || lang === current) {
      if (lang === current) apply();
      return;
    }
    current = lang;
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
    apply();
  }

  // Public API
  window.PULSE = window.PULSE || {};
  window.PULSE.t = t;
  Object.defineProperty(window.PULSE, "lang", { get: function () { return current; } });
  window.PULSE.setLang = setLang;
  window.PULSE.SUPPORTED = SUPPORTED;
  window.PULSE._applyI18n = apply;
})();
