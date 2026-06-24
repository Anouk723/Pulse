/* ============================================================
   PULSE — Ernährungs-Logik (nur nutrition.html)
   Rechner (Mifflin-St Jeor) · Rezepte (TheMealDB) · Wasser
   ============================================================ */
(function () {
  "use strict";
  if (!document.getElementById("calcBtn")) return; // Sicherung

  const store = window.PULSE.store;
  const fmt = window.PULSE.formatNumber;
  const t = function (k) { return window.PULSE.t(k); };

  /* ---------------- Meme-Caption rotieren ---------------- */
  (function memeRotator() {
    const el = document.getElementById("memeCap");
    if (!el) return;
    const keys = ["meme.cap1", "meme.cap2", "meme.cap3"];
    let i = 0;
    function setCap() { el.textContent = t(keys[i % keys.length]); }
    setCap();
    if (!window.PULSE.prefersReduced()) {
      setInterval(function () { i++; setCap(); }, 3600);
    }
    window.addEventListener("languagechange", setCap);
  })();

  /* ---------------- Kalorien- & Makro-Rechner ---------------- */
  let sex = "female";
  let goal = "keep";

  function bindSegment(id, onPick) {
    const wrap = document.getElementById(id);
    wrap.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () {
        wrap.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        onPick(b.dataset.sex || b.dataset.goal);
      });
    });
  }
  bindSegment("sexSeg", function (v) { sex = v; });
  bindSegment("goalSeg", function (v) { goal = v; });

  function calc() {
    const age = +document.getElementById("cAge").value || 25;
    const h = +document.getElementById("cHeight").value || 170;
    const w = +document.getElementById("cWeight").value || 68;
    const act = parseFloat(document.getElementById("cActivity").value) || 1.55;

    // Mifflin-St Jeor
    let bmr = 10 * w + 6.25 * h - 5 * age + (sex === "male" ? 5 : -161);
    bmr = Math.max(800, Math.round(bmr));
    const tdee = Math.round(bmr * act);

    let factor = 1, split;
    if (goal === "lose") { factor = 0.8; split = { p: 0.35, c: 0.35, f: 0.30 }; }
    else if (goal === "gain") { factor = 1.1; split = { p: 0.30, c: 0.45, f: 0.25 }; }
    else { factor = 1; split = { p: 0.30, c: 0.40, f: 0.30 }; }

    const target = Math.round((tdee * factor) / 10) * 10;
    const gP = Math.round(target * split.p / 4);
    const gC = Math.round(target * split.c / 4);
    const gF = Math.round(target * split.f / 9);

    document.getElementById("calcEmpty").classList.add("hidden");
    document.getElementById("calcResult").classList.remove("hidden");

    const reduced = window.PULSE.prefersReduced();
    setNum("resBMR", bmr, reduced);
    setNum("resTDEE", tdee, reduced);
    setNum("resTarget", target, reduced);
    document.getElementById("resP").textContent = fmt(gP, 0);
    document.getElementById("resC").textContent = fmt(gC, 0);
    document.getElementById("resF").textContent = fmt(gF, 0);

    // Balken (Energieanteil)
    requestAnimationFrame(function () {
      document.getElementById("barP").style.width = (split.p * 100) + "%";
      document.getElementById("barC").style.width = (split.c * 100) + "%";
      document.getElementById("barF").style.width = (split.f * 100) + "%";
    });
  }
  function setNum(id, val, reduced) {
    const el = document.getElementById(id);
    if (reduced) { el.textContent = fmt(val, 0); }
    else { window.PULSE.countUp(el, val, { duration: 900 }); }
  }
  document.getElementById("calcBtn").addEventListener("click", calc);

  /* ---------------- Rezepte (TheMealDB, schlüssellos) ---------------- */
  const FILTER_URL = "https://www.themealdb.com/api/json/v1/1/filter.php?c=";
  const LOOKUP_URL = "https://www.themealdb.com/api/json/v1/1/lookup.php?i=";
  const grid = document.getElementById("recGrid");
  const statusEl = document.getElementById("recStatus");

  // Offline-Vorschläge, falls die API nicht erreichbar ist
  const FALLBACK = [
    { id: "fb1", title: "Mediterraner Quinoa-Salat", tag: "Vegetarian",
      ing: ["200 g Quinoa", "1 Gurke", "200 g Kirschtomaten", "1 Dose Kichererbsen", "100 g Feta", "Olivenöl & Zitrone"],
      steps: "Quinoa garen und abkühlen lassen. Gemüse würfeln, Kichererbsen abspülen. Alles mit Feta, Olivenöl und Zitronensaft vermengen, abschmecken." },
    { id: "fb2", title: "Gebratenes Gemüse mit Tofu", tag: "Vegan",
      ing: ["200 g fester Tofu", "1 Paprika", "1 Brokkoli", "2 Karotten", "Sojasauce", "Ingwer & Knoblauch"],
      steps: "Tofu würfeln und knusprig anbraten. Gemüse in der heißen Pfanne unter Rühren garen. Mit Sojasauce, Ingwer und Knoblauch abschmecken." },
    { id: "fb3", title: "Linsen-Gemüse-Suppe", tag: "Vegan",
      ing: ["250 g rote Linsen", "1 Zwiebel", "2 Karotten", "1 Dose Tomaten", "1 l Gemüsebrühe", "Kreuzkümmel"],
      steps: "Zwiebel und Karotten anschwitzen, Linsen und Tomaten zugeben, mit Brühe aufgießen. 20 Minuten köcheln, würzen, pürieren nach Wunsch." },
    { id: "fb4", title: "Haferflocken-Bowl mit Beeren", tag: "Vegetarian",
      ing: ["80 g Haferflocken", "250 ml Milch", "1 Banane", "100 g Beeren", "1 EL Nussmus", "Zimt"],
      steps: "Haferflocken mit Milch aufkochen und quellen lassen. Mit Banane, Beeren, Nussmus und Zimt toppen." },
  ];

  function skeletons(n) {
    grid.innerHTML = "";
    for (let i = 0; i < n; i++) {
      const s = document.createElement("div");
      s.className = "recipe";
      s.innerHTML = '<div class="thumb skeleton"></div><div class="rc-body"><div class="skeleton" style="height:14px;border-radius:6px;margin-bottom:6px"></div><div class="skeleton" style="height:10px;width:60%;border-radius:6px"></div></div>';
      grid.appendChild(s);
    }
  }
  function showStatus(key) {
    statusEl.classList.remove("hidden");
    statusEl.innerHTML = '<div class="note"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v4h1"/></svg><span>' + t(key) + "</span></div>";
  }
  function hideStatus() { statusEl.classList.add("hidden"); statusEl.innerHTML = ""; }

  function recipeCard(meal) {
    const btn = document.createElement("button");
    btn.className = "recipe";
    btn.type = "button";
    const thumb = document.createElement("div");
    thumb.className = "thumb";
    if (meal.strMealThumb) {
      const img = document.createElement("img");
      img.loading = "lazy"; img.alt = meal.strMeal; img.src = meal.strMealThumb;
      img.onerror = function () { img.remove(); };
      thumb.appendChild(img);
    }
    const body = document.createElement("div");
    body.className = "rc-body";
    body.innerHTML = '<div class="rc-tag">' + (meal._tag || "") + '</div><div class="rc-title">' + meal.strMeal + "</div>";
    btn.appendChild(thumb); btn.appendChild(body);
    btn.addEventListener("click", function () { openMeal(meal); });
    return btn;
  }

  function loadCategory(cat) {
    skeletons(8);
    hideStatus();
    fetch(FILTER_URL + encodeURIComponent(cat)).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function (j) {
      if (!j.meals || !j.meals.length) throw new Error("empty");
      grid.innerHTML = "";
      j.meals.slice(0, 8).forEach(function (m) { m._tag = cat; grid.appendChild(recipeCard(m)); });
    }).catch(function (err) {
      console.warn("Rezept-Fehler:", err);
      renderFallback();
    });
  }

  function renderFallback() {
    showStatus("rec.error");
    grid.innerHTML = "";
    FALLBACK.forEach(function (f) {
      const btn = document.createElement("button");
      btn.className = "recipe"; btn.type = "button";
      btn.innerHTML = '<div class="thumb" style="background:linear-gradient(120deg,#ffd36e,#ff8a5b);display:grid;place-items:center"><svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11h18M5 11V8a7 7 0 0 1 14 0v3M7 11v6a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3v-6"/></svg></div>' +
        '<div class="rc-body"><div class="rc-tag">' + f.tag + '</div><div class="rc-title">' + f.title + "</div></div>";
      btn.addEventListener("click", function () { openFallback(f); });
      grid.appendChild(btn);
    });
  }

  /* ---- Modal ---- */
  const modal = document.getElementById("recModal");
  const modalBody = document.getElementById("modalBody");
  const modalTitle = document.getElementById("modalTitle");

  function openModal(title, html) {
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    document.getElementById("modalClose").focus();
  }
  function closeModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }
  document.getElementById("modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });

  function ingredientHTML(list) {
    return '<h4>' + t("rec.ingredients") + '</h4><ul class="ingredients">' +
      list.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>";
  }
  function escapeHTML(s) { const d = document.createElement("div"); d.textContent = s || ""; return d.innerHTML; }

  function openMeal(meal) {
    openModal(meal.strMeal, '<div class="note">' + t("rec.loading") + "</div>");
    fetch(LOOKUP_URL + meal.idMeal).then(function (r) { return r.json(); }).then(function (j) {
      const m = j.meals && j.meals[0];
      if (!m) { closeModal(); return; }
      const ing = [];
      for (let i = 1; i <= 20; i++) {
        const name = m["strIngredient" + i];
        const meas = m["strMeasure" + i];
        if (name && name.trim()) ing.push(escapeHTML(((meas || "").trim() + " " + name.trim()).trim()));
      }
      const instr = escapeHTML(m.strInstructions || "").split(/\r?\n/).filter(Boolean)
        .map(function (p) { return "<p style='color:var(--text)'>" + p + "</p>"; }).join("");
      const src = m.strSource || m.strYoutube;
      let html = '';
      if (m.strMealThumb) html += '<img src="' + m.strMealThumb + '" alt="" style="border-radius:var(--r-md);margin-bottom:1rem">';
      html += '<div class="flex gap-sm wrap" style="margin-bottom:.4rem">';
      if (m.strArea) html += '<span class="chip">' + escapeHTML(m.strArea) + '</span>';
      if (m.strCategory) html += '<span class="chip good">' + escapeHTML(m.strCategory) + '</span>';
      html += '</div>';
      html += ingredientHTML(ing);
      html += '<h4>' + t("rec.instructions") + "</h4>" + instr;
      if (src) html += '<p style="margin-top:1rem"><a class="btn btn-ghost btn-sm" href="' + src + '" target="_blank" rel="noopener">' + t("rec.source") + "</a></p>";
      openModal(m.strMeal, html);
    }).catch(function () { closeModal(); });
  }

  function openFallback(f) {
    let html = ingredientHTML(f.ing) + '<h4>' + t("rec.instructions") + "</h4><p style='color:var(--text)'>" + f.steps + "</p>";
    openModal(f.title, html);
  }

  // Kategorie-Buttons
  let currentCat = "Vegetarian";
  document.querySelectorAll("#recCats button").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll("#recCats button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); x.classList.remove("btn-primary"); x.classList.add("btn-ghost"); });
      b.setAttribute("aria-pressed", "true"); b.classList.add("btn-primary"); b.classList.remove("btn-ghost");
      currentCat = b.dataset.cat;
      loadCategory(currentCat);
    });
  });
  // Startkategorie hervorheben
  (function () {
    const first = document.querySelector('#recCats button[data-cat="Vegetarian"]');
    if (first) { first.classList.add("btn-primary"); first.classList.remove("btn-ghost"); }
  })();

  /* ---------------- Wasser-Tracker (geteilt mit Dashboard) ---------------- */
  const DAYS_KEY = "pulse.days";
  function todayKey() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function getWater() {
    const days = store.getJSON(DAYS_KEY, {});
    const day = days[todayKey()] || {};
    return day.water || 0;
  }
  function setWater(n) {
    const days = store.getJSON(DAYS_KEY, {});
    const key = todayKey();
    const day = days[key] || { steps: 0, workout: 0, water: 0 };
    day.water = Math.max(0, Math.min(20, n));
    days[key] = day; store.setJSON(DAYS_KEY, days);
    renderWater();
  }
  function renderWater() {
    const count = getWater();
    document.getElementById("hydCount").textContent = count;
    const wrap = document.getElementById("glasses");
    wrap.innerHTML = "";
    const total = Math.max(8, count);
    for (let i = 0; i < total; i++) {
      const g = document.createElement("div");
      g.className = "glass" + (i < count ? " full" : "");
      g.addEventListener("click", function () {
        const target = (i + 1 === count) ? i : i + 1; // erneutes Tippen reduziert
        setWater(target);
      });
      wrap.appendChild(g);
    }
  }
  document.getElementById("hydAdd").addEventListener("click", function () { setWater(getWater() + 1); });
  document.getElementById("hydReset").addEventListener("click", function () { setWater(0); });

  /* ---------------- Start ---------------- */
  function init() {
    loadCategory("Vegetarian");
    renderWater();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
