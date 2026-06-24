/* ============================================================
   PULSE — Dashboard-Logik (nur index.html)
   Ringe · Statistik · Tracker · Wochen-Chart · Lauf-Wetter
   ============================================================ */
(function () {
  "use strict";
  if (!document.getElementById("tracker")) return; // Sicherung: nur auf Dashboard

  const store = window.PULSE.store;
  const fmt = window.PULSE.formatNumber;

  /* ---------- Datenmodell ---------- */
  const GOAL_KEY = "pulse.goals";
  const DAYS_KEY = "pulse.days";
  const DEFAULT_GOALS = { steps: 8000, cals: 600, min: 30 };

  const STEP_LENGTH_M = 0.75;        // angenommene Schrittlänge
  const KCAL_PER_STEP = 0.04;        // grobe Schätzung Aktiv-Kalorien
  const KCAL_PER_MIN = 8;            // moderates Training

  function todayKey() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function dayOfYear(d) {
    const start = new Date(d.getFullYear(), 0, 0);
    return Math.floor((d - start) / 86400000);
  }
  function getGoals() { return Object.assign({}, DEFAULT_GOALS, store.getJSON(GOAL_KEY, {})); }
  function getDays() { return store.getJSON(DAYS_KEY, {}); }
  function saveDays(obj) { store.setJSON(DAYS_KEY, obj); }
  function emptyDay() { return { steps: 0, workout: 0, water: 0 }; }
  function getDay(days, key) { return Object.assign(emptyDay(), days[key] || {}); }

  // Beim ersten Start: letzte 6 Tage + heute mit plausiblen Werten füllen (stabil pro Datum)
  function seedHistory() {
    const days = getDays();
    const firstRun = Object.keys(days).length === 0;
    let changed = false;
    for (let i = 1; i <= 6; i++) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const key = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      if (!days[key]) {
        const doy = dayOfYear(d);
        const steps = Math.round((5200 + ((doy * 733) % 6300)) / 100) * 100;
        const workout = Math.round(((doy * 47) % 55) / 5) * 5;
        days[key] = { steps: steps, workout: workout, water: 0 };
        changed = true;
      }
    }
    // Beispiel-Startwerte für heute (nur beim allerersten Besuch)
    if (firstRun) {
      days[todayKey()] = { steps: 6200, workout: 25, water: 4 };
      changed = true;
    }
    if (changed) saveDays(days);
  }

  /* ---------- Abgeleitete Werte ---------- */
  function derive(day) {
    const distance = day.steps * STEP_LENGTH_M / 1000;            // km
    const calories = Math.round(day.steps * KCAL_PER_STEP + day.workout * KCAL_PER_MIN);
    return { distance: distance, calories: calories, minutes: day.workout, steps: day.steps };
  }

  /* ---------- Ringe ---------- */
  const ringEls = {
    move: document.getElementById("ringMove"),
    ex: document.getElementById("ringEx"),
    step: document.getElementById("ringStep"),
  };
  const R = { move: 84, ex: 64, step: 44 };
  function setRing(el, r, pct) {
    const C = 2 * Math.PI * r;
    el.style.strokeDasharray = C.toFixed(2);
    // erst leer, dann animiert füllen
    el.style.strokeDashoffset = C.toFixed(2);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        el.style.strokeDashoffset = (C * (1 - Math.min(pct, 1))).toFixed(2);
      });
    });
  }

  let firstRender = true;
  function render() {
    const goals = getGoals();
    const days = getDays();
    const day = getDay(days, todayKey());
    const d = derive(day);

    const pMove = goals.cals ? d.calories / goals.cals : 0;
    const pEx = goals.min ? d.minutes / goals.min : 0;
    const pStep = goals.steps ? d.steps / goals.steps : 0;

    setRing(ringEls.move, R.move, pMove);
    setRing(ringEls.ex, R.ex, pEx);
    setRing(ringEls.step, R.step, pStep);

    const overall = Math.round(((Math.min(pMove, 1) + Math.min(pEx, 1) + Math.min(pStep, 1)) / 3) * 100);
    document.getElementById("ringsPercent").textContent = overall + "%";

    // Legende
    document.getElementById("legMove").textContent = fmt(d.calories, 0);
    document.getElementById("legMoveGoal").textContent = fmt(goals.cals, 0);
    document.getElementById("legEx").textContent = fmt(d.minutes, 0);
    document.getElementById("legExGoal").textContent = fmt(goals.min, 0);
    document.getElementById("legStep").textContent = fmt(d.steps, 0);
    document.getElementById("legStepGoal").textContent = fmt(goals.steps, 0);

    // Statistik-Kacheln
    const stSteps = document.getElementById("statSteps");
    const stDist = document.getElementById("statDist");
    const stCals = document.getElementById("statCals");
    const stMin = document.getElementById("statMin");
    if (firstRender && !window.PULSE.prefersReduced()) {
      window.PULSE.countUp(stSteps, d.steps, { duration: 1200 });
      window.PULSE.countUp(stDist, d.distance, { duration: 1200, decimals: 1 });
      window.PULSE.countUp(stCals, d.calories, { duration: 1200 });
      window.PULSE.countUp(stMin, d.minutes, { duration: 1000 });
    } else {
      stSteps.textContent = fmt(d.steps, 0);
      stDist.textContent = fmt(d.distance, 1);
      stCals.textContent = fmt(d.calories, 0);
      stMin.textContent = fmt(d.minutes, 0);
    }

    // Eingaben & Wasser
    document.getElementById("waterCount").textContent = day.water;

    renderChart(days, goals);
    firstRender = false;
  }

  /* ---------- Wochen-Chart ---------- */
  function renderChart(days, goals) {
    const wrap = document.getElementById("weekBars");
    wrap.innerHTML = "";
    const lang = window.PULSE.lang;
    const wdFmt = new Intl.DateTimeFormat(lang, { weekday: "short" });

    const vals = [];
    const dates = [];
    for (let i = 6; i >= 0; i--) {
      const dt = new Date(); dt.setDate(dt.getDate() - i);
      const key = dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0");
      vals.push(getDay(days, key).steps);
      dates.push(dt);
    }
    const scaleMax = Math.max.apply(null, vals.concat([goals.steps]));
    const sum = vals.reduce(function (a, b) { return a + b; }, 0);
    const avg = Math.round(sum / vals.length);
    const best = Math.max.apply(null, vals);

    document.getElementById("weekAvg").textContent = fmt(avg, 0);
    document.getElementById("weekBest").textContent = fmt(best, 0);

    vals.forEach(function (v, idx) {
      const isToday = idx === vals.length - 1;
      const pct = scaleMax > 0 ? (v / scaleMax) * 100 : 0;
      const label = isToday ? window.PULSE.t("chart.today") : wdFmt.format(dates[idx]);

      const col = document.createElement("div");
      col.className = "bar-col";
      const bar = document.createElement("div");
      bar.className = "bar" + (isToday ? " is-today" : "");
      bar.setAttribute("tabindex", "0");
      bar.setAttribute("role", "img");
      bar.setAttribute("aria-label", label + ": " + fmt(v, 0) + " " + window.PULSE.t("rings.steps"));
      bar.title = fmt(v, 0);
      const tip = document.createElement("span");
      tip.className = "tip";
      tip.textContent = fmt(v, 0);
      bar.appendChild(tip);
      const lab = document.createElement("span");
      lab.className = "bar-label";
      lab.textContent = label;
      col.appendChild(bar);
      col.appendChild(lab);
      wrap.appendChild(col);

      if (window.PULSE.prefersReduced()) {
        bar.style.height = pct + "%";
      } else {
        bar.style.height = "0%";
        requestAnimationFrame(function () {
          setTimeout(function () { bar.style.height = pct + "%"; }, idx * 70);
        });
      }
    });
  }

  /* ---------- Eingaben verdrahten ---------- */
  function prefillInputs() {
    const goals = getGoals();
    const day = getDay(getDays(), todayKey());
    document.getElementById("inSteps").value = day.steps || "";
    document.getElementById("inWorkout").value = day.workout || "";
    document.getElementById("goalSteps").value = goals.steps;
    document.getElementById("goalCals").value = goals.cals;
    document.getElementById("goalMin").value = goals.min;
  }

  function flash(btnSpan, key) {
    const original = btnSpan.textContent;
    btnSpan.textContent = window.PULSE.t(key);
    setTimeout(function () { btnSpan.textContent = original; }, 1600);
  }

  function wire() {
    // Wasser-Stepper
    document.getElementById("waterPlus").addEventListener("click", function () { changeWater(1); });
    document.getElementById("waterMinus").addEventListener("click", function () { changeWater(-1); });
    function changeWater(delta) {
      const days = getDays();
      const key = todayKey();
      const day = getDay(days, key);
      day.water = Math.max(0, Math.min(20, day.water + delta));
      days[key] = day; saveDays(days);
      document.getElementById("waterCount").textContent = day.water;
    }

    // Speichern (Schritte + Training)
    document.getElementById("saveLog").addEventListener("click", function () {
      const days = getDays();
      const key = todayKey();
      const day = getDay(days, key);
      const s = parseInt(document.getElementById("inSteps").value, 10);
      const w = parseInt(document.getElementById("inWorkout").value, 10);
      day.steps = isNaN(s) ? 0 : Math.max(0, s);
      day.workout = isNaN(w) ? 0 : Math.max(0, w);
      days[key] = day; saveDays(days);
      render();
      flash(document.querySelector("#saveLog span"), "log.saved");
    });

    // Tag zurücksetzen
    document.getElementById("resetDay").addEventListener("click", function () {
      const days = getDays();
      days[todayKey()] = emptyDay();
      saveDays(days);
      prefillInputs();
      render();
    });

    // Ziele speichern
    document.getElementById("saveGoals").addEventListener("click", function () {
      const g = {
        steps: clampInt("goalSteps", 1000, 40000, DEFAULT_GOALS.steps),
        cals: clampInt("goalCals", 100, 2000, DEFAULT_GOALS.cals),
        min: clampInt("goalMin", 10, 240, DEFAULT_GOALS.min),
      };
      store.setJSON(GOAL_KEY, g);
      render();
      flash(document.querySelector("#saveGoals span"), "goal.saved");
    });
    function clampInt(id, lo, hi, def) {
      const v = parseInt(document.getElementById(id).value, 10);
      if (isNaN(v)) return def;
      return Math.max(lo, Math.min(hi, v));
    }
  }

  /* ============ LAUF-WETTER (Open-Meteo, schlüssellos) ============ */
  const CITY_KEY = "pulse.city";
  const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
  const FC_URL = "https://api.open-meteo.com/v1/forecast";
  const DEFAULT_CITY = { name: "Düsseldorf", country: "DE", lat: 51.2277, lon: 6.7735 };
  let lastWeather = null;

  function weatherWord(code) {
    const lang = window.PULSE.lang;
    const M = {
      de: { clear: "Klar", cloudy: "Bewölkt", fog: "Nebel", drizzle: "Nieselregen", rain: "Regen", snow: "Schnee", showers: "Schauer", thunder: "Gewitter" },
      en: { clear: "Clear", cloudy: "Cloudy", fog: "Fog", drizzle: "Drizzle", rain: "Rain", snow: "Snow", showers: "Showers", thunder: "Thunderstorm" },
      fr: { clear: "Dégagé", cloudy: "Nuageux", fog: "Brouillard", drizzle: "Bruine", rain: "Pluie", snow: "Neige", showers: "Averses", thunder: "Orage" },
    };
    const m = M[lang] || M.de;
    if (code === 0) return { t: m.clear, i: "☀️" };
    if (code <= 3) return { t: m.cloudy, i: "⛅" };
    if (code === 45 || code === 48) return { t: m.fog, i: "🌫️" };
    if (code >= 51 && code <= 57) return { t: m.drizzle, i: "🌦️" };
    if (code >= 61 && code <= 67) return { t: m.rain, i: "🌧️" };
    if (code >= 71 && code <= 77) return { t: m.snow, i: "❄️" };
    if (code >= 80 && code <= 82) return { t: m.showers, i: "🌧️" };
    if (code >= 95) return { t: m.thunder, i: "⛈️" };
    return { t: m.cloudy, i: "⛅" };
  }

  // Lauf-Score 0–100: ideal ~14 °C, wenig Wind, kein Niederschlag
  function runScore(temp, wind, precip, hum) {
    let p = 0;
    p += Math.min(50, Math.abs(temp - 14) * 2.2);
    p += Math.max(0, wind - 10) * 1.6;
    p += precip * 12;
    if (hum > 82) p += (hum - 82) * 0.6;
    return Math.max(5, Math.min(100, Math.round(100 - p)));
  }

  function loadingWeather() {
    document.getElementById("weatherBox").innerHTML =
      '<div class="note"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v4h1"/></svg><span>' +
      window.PULSE.t("weather.loading") + "</span></div>";
  }
  function errorWeather() {
    const offline = (typeof navigator !== "undefined" && navigator.onLine === false) || location.protocol === "file:";
    document.getElementById("weatherBox").innerHTML =
      '<div class="note"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg><span>' +
      window.PULSE.t(offline ? "weather.offline" : "weather.error") + "</span></div>";
  }

  function renderWeather(data) {
    lastWeather = data;
    const t = window.PULSE.t;
    const w = weatherWord(data.code);
    const score = runScore(data.temp, data.wind, data.precip, data.hum);
    let adviceKey = "weather.advice_bad", chipCls = "warn";
    if (score >= 75) { adviceKey = "weather.advice_great"; chipCls = "good"; }
    else if (score >= 45) { adviceKey = "weather.advice_ok"; chipCls = ""; }

    const scoreColor = score >= 75 ? "#18c29c" : (score >= 45 ? "#ffae33" : "#ff5470");

    function metric(label, value) {
      return '<div><div class="stat-label">' + label + '</div><div class="num" style="font-size:1.4rem;font-weight:700">' + value + "</div></div>";
    }

    document.getElementById("weatherBox").innerHTML =
      '<div class="flex between items-center wrap gap" style="margin-bottom:1.1rem">' +
        '<div class="flex items-center gap-sm"><span style="font-size:2.4rem;line-height:1">' + w.i + '</span>' +
          '<div><div style="font-family:var(--font-display);font-weight:700;font-size:1.15rem">' + data.name + '</div>' +
          '<div class="muted" style="font-size:.85rem">' + w.t + '</div></div></div>' +
        '<div class="center"><div class="num" style="font-size:2.6rem;font-weight:700;color:' + scoreColor + ';line-height:1">' + score + '</div>' +
          '<div class="stat-label">' + t("weather.score") + '</div></div>' +
      '</div>' +
      '<div class="grid grid-4" style="gap:1rem">' +
        metric(t("weather.temp"), Math.round(data.temp) + "° <span class='muted' style='font-size:.7rem;font-weight:500'>" + t("weather.feels") + " " + Math.round(data.feels) + "°</span>") +
        metric(t("weather.wind"), Math.round(data.wind) + " <span class='muted' style='font-size:.7rem;font-weight:500'>km/h</span>") +
        metric(t("weather.rain"), (Math.round(data.precip * 10) / 10) + " <span class='muted' style='font-size:.7rem;font-weight:500'>mm</span>") +
        metric(t("weather.humidity"), Math.round(data.hum) + " <span class='muted' style='font-size:.7rem;font-weight:500'>%</span>") +
      '</div>' +
      '<div class="mt"><span class="chip ' + chipCls + '">' + t(adviceKey) + '</span></div>';
  }

  function fetchForecast(lat, lon, name) {
    loadingWeather();
    const url = FC_URL + "?latitude=" + lat + "&longitude=" + lon +
      "&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&timezone=auto";
    fetch(url).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function (j) {
      const c = j.current;
      renderWeather({
        name: name, temp: c.temperature_2m, feels: c.apparent_temperature,
        hum: c.relative_humidity_2m, precip: c.precipitation, wind: c.wind_speed_10m, code: c.weather_code,
      });
    }).catch(function (err) {
      console.warn("Wetter-Fehler:", err);
      errorWeather();
    });
  }

  function searchCity(name) {
    loadingWeather();
    const url = GEO_URL + "?name=" + encodeURIComponent(name) + "&count=1&language=" + window.PULSE.lang + "&format=json";
    fetch(url).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.results || !j.results.length) { errorWeather(); return; }
      const g = j.results[0];
      const city = { name: g.name + (g.country_code ? ", " + g.country_code : ""), lat: g.latitude, lon: g.longitude };
      store.setJSON(CITY_KEY, city);
      fetchForecast(city.lat, city.lon, city.name);
    }).catch(function (err) { console.warn(err); errorWeather(); });
  }

  function wireWeather() {
    document.getElementById("citySearch").addEventListener("click", function () {
      const v = document.getElementById("cityInput").value.trim();
      if (v) searchCity(v);
    });
    document.getElementById("cityInput").addEventListener("keydown", function (e) {
      if (e.key === "Enter") { const v = e.target.value.trim(); if (v) searchCity(v); }
    });
    document.getElementById("cityLocate").addEventListener("click", function () {
      if (!navigator.geolocation) { errorWeather(); return; }
      loadingWeather();
      navigator.geolocation.getCurrentPosition(function (pos) {
        const label = { de: "Mein Standort", en: "My location", fr: "Ma position" }[window.PULSE.lang] || "Standort";
        const city = { name: label, lat: pos.coords.latitude, lon: pos.coords.longitude };
        store.setJSON(CITY_KEY, city);
        fetchForecast(city.lat, city.lon, city.name);
      }, function () { errorWeather(); }, { timeout: 8000 });
    });

    // Startwert: gespeicherte Stadt oder Default
    const saved = store.getJSON(CITY_KEY, null) || DEFAULT_CITY;
    if (saved.name && saved.lat) {
      fetchForecast(saved.lat, saved.lon, saved.name.indexOf(",") > -1 ? saved.name : (saved.name + (saved.country ? ", " + saved.country : "")));
    }
  }

  /* ---------- Sprachwechsel: dynamische Teile neu rendern ---------- */
  window.addEventListener("languagechange", function () {
    const days = getDays();
    renderChart(days, getGoals());
    if (lastWeather) renderWeather(lastWeather);
  });

  /* ---------- Start ---------- */
  function init() {
    seedHistory();
    prefillInputs();
    wire();
    wireWeather();
    render();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
