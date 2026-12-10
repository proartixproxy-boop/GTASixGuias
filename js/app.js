/* =========================================================
   GTASixGuias v3.0 — Portal Organizado, Paso a Paso y Popup con Carrusel
   ========================================================= */

window.GTA6_APP = (function () {
  const DATA = window.GTA6_DATA;
  const STORAGE_KEY = "gtasixguias_done_v1";

  let doneSet = new Set();
  let homeCat = "all";
  let homeQuery = "";
  let homeOnlyPending = false;

  let currentView = "home";
  let currentGuide = null;
  let stepIndex = 0;
  let stepMode = "single"; // 'single' (paso a paso) | 'all' (ver todos)
  let carouselIndex = 0;

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function getCategoryOrder() {
    return Array.isArray(DATA.categoryOrder) && DATA.categoryOrder.length
      ? DATA.categoryOrder
      : Object.keys(DATA.categories);
  }

  function loadProgress() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      doneSet = new Set(Array.isArray(raw) ? raw : []);
    } catch {
      doneSet = new Set();
    }
  }

  function saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...doneSet])); } catch {}
  }

  function isDone(pinId) {
    return doneSet.has(pinId);
  }

  function toggleDone(pinId) {
    if (!pinId) return;
    if (doneSet.has(pinId)) doneSet.delete(pinId);
    else doneSet.add(pinId);
    saveProgress();
    updateProgressUI();
    renderCatalog();
    if (currentView === "guide" && currentGuide) renderGuideView();
    window.GTA6_MAP.renderFullPins();
  }

  function updateProgressUI() {
    const total = DATA.pins.filter((p) => p.trackable).length;
    const count = [...doneSet].filter((id) => DATA.pins.some((p) => p.id === id && p.trackable)).length;
    const el = document.getElementById("progress-counter");
    if (el) el.textContent = `✓ ${count} / ${total}`;

    const summaryEl = document.getElementById("home-summary");
    if (summaryEl) {
      const catCount = getCategoryOrder().filter((k) => DATA.guides.some((g) => g.cat === k)).length;
      const pct = total ? Math.round((count / total) * 100) : 0;
      summaryEl.innerHTML = `
        <span class="summary-chip">📚 <strong>${DATA.guides.length}</strong> guías paso a paso</span>
        <span class="summary-chip">🗂️ <strong>${catCount}</strong> categorías organizadas</span>
        <span class="summary-chip">🗺️ <strong>${DATA.pins.length}</strong> marcadores Ultra-HD</span>
        <span class="summary-chip is-progress">✓ Progreso: <strong>${count}/${total} (${pct}%)</strong></span>
      `;
    }
  }

  /* ==================== VIEW ROUTING ==================== */
  function setView(viewName) {
    currentView = viewName;
    ["home", "guide", "fullmap"].forEach((v) => {
      const el = document.getElementById(`view-${v}`);
      if (el) el.classList.toggle("is-active", v === viewName);
    });

    document.querySelectorAll(".nav-tab").forEach((tab) => {
      const target = tab.dataset.view;
      tab.classList.toggle("active", target === viewName || (viewName === "guide" && target === "home"));
    });

    // El botón flotante de mapa abajo a la derecha SOLO aparece dentro de una guía
    const fab = document.getElementById("guide-map-fab");
    if (fab) fab.classList.toggle("visible", viewName === "guide" && !!currentGuide);

    if (viewName === "fullmap") {
      window.GTA6_MAP.ensureFullMap();
    }
    const topbar = document.querySelector(".topbar");
    if (topbar) topbar.classList.remove("is-hidden");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ==================== HOME CATALOG (ORGANIZED BY SECTIONS) ==================== */
  function selectHomeCat(catKey) {
    homeCat = catKey;
    renderHomePills();
    renderCatalog();
    const bar = document.querySelector(".catalog-bar");
    if (bar && catKey !== "all") bar.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function renderHomePills() {
    const box = document.getElementById("home-cat-pills");
    if (!box) return;

    const order = getCategoryOrder().filter((k) => DATA.guides.some((g) => g.cat === k));
    const items = [
      { k: "all", label: "Todas", count: DATA.guides.length },
      ...order.map((k) => {
        const cfg = DATA.categories[k];
        const count = DATA.guides.filter((g) => g.cat === k).length;
        return { k, label: `${cfg.icon} ${cfg.shortLabel || cfg.label}`, count };
      })
    ];

    box.innerHTML = items
      .map(
        (it) =>
          `<button type="button" class="pill ${homeCat === it.k ? "active" : ""}" data-hcat="${it.k}">${esc(it.label)}<span class="pill-count">${it.count}</span></button>`
      )
      .join("");

    box.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        homeCat = btn.dataset.hcat;
        renderHomePills();
        renderCatalog();
      });
    });
  }

  function guideMatchesQuery(g, q) {
    if (!q) return true;
    const ql = q.toLowerCase();
    if (
      g.title.toLowerCase().includes(ql) ||
      g.location.toLowerCase().includes(ql) ||
      g.summary.toLowerCase().includes(ql) ||
      (g.badge && g.badge.toLowerCase().includes(ql))
    ) {
      return true;
    }
    if (Array.isArray(g.facts) && g.facts.some((f) => `${f.k} ${f.v}`.toLowerCase().includes(ql))) {
      return true;
    }
    if (Array.isArray(g.codeTable) && g.codeTable.some((r) => `${r.place} ${r.zone} ${r.code} ${r.loot}`.toLowerCase().includes(ql))) {
      return true;
    }
    return false;
  }

  function renderGuideCard(g) {
    const done = g.pinId && isDone(g.pinId);
    return `
      <article class="guide-card" onclick="window.GTA6_APP.openGuide('${esc(g.id)}')">
        <div class="guide-card-media">
          <img src="${esc(g.cover)}" alt="${esc(g.title)}" loading="lazy">
          <span class="card-cat-tag">${esc(g.badge)} · ${g.steps.length} pasos</span>
          ${done ? '<span class="card-done-dot" title="Conseguido">✓</span>' : ""}
        </div>
        <div class="guide-card-body">
          <h3>${esc(g.title)}</h3>
          <div class="guide-card-loc">${esc(g.location)}</div>
          <p class="guide-card-desc">${esc(g.summary)}</p>
          <div class="guide-card-foot">
            <span class="price-tag">${esc(g.price)}</span>
            <span class="open-link">Abrir paso a paso →</span>
          </div>
        </div>
      </article>
    `;
  }

  function renderCatalog() {
    const container = document.getElementById("guides-grid");
    if (!container) return;

    const list = DATA.guides.filter((g) => {
      if (homeCat !== "all" && g.cat !== homeCat) return false;
      if (homeOnlyPending && g.pinId && isDone(g.pinId)) return false;
      return guideMatchesQuery(g, homeQuery);
    });

    if (!list.length) {
      container.innerHTML = `<p style="color:var(--muted)">No se encontraron guías${homeQuery ? ` para "${esc(homeQuery)}"` : " pendientes en esta categoría"}.</p>`;
      return;
    }

    // Vista organizada por secciones cuando estás en "Todas" sin búsqueda activa
    if (homeCat === "all" && !homeQuery) {
      const order = getCategoryOrder();
      const sectionsHtml = order
        .map((catKey) => {
          const catGuides = list.filter((g) => g.cat === catKey);
          if (!catGuides.length) return "";
          const cfg = DATA.categories[catKey];
          return `
            <section class="cat-section" id="sec-${esc(catKey)}">
              <div class="cat-section-head">
                <div>
                  <div class="cat-section-title">
                    <span class="cat-dot" style="background:${esc(cfg.color)}"></span>
                    <h2>${cfg.icon} ${esc(cfg.label)}</h2>
                    <span class="cat-section-badge">${catGuides.length} ${catGuides.length === 1 ? "guía" : "guías"}</span>
                  </div>
                  ${cfg.desc ? `<p class="cat-section-sub">${esc(cfg.desc)}</p>` : ""}
                </div>
                <button type="button" class="cat-section-link" onclick="window.GTA6_APP.selectHomeCat('${esc(catKey)}')">Ver solo esta categoría →</button>
              </div>
              <div class="guides-grid">
                ${catGuides.map(renderGuideCard).join("")}
              </div>
            </section>
          `;
        })
        .join("");
      container.innerHTML = sectionsHtml;
      return;
    }

    // Vista filtrada por categoría o búsqueda
    const cfg = homeCat !== "all" ? DATA.categories[homeCat] : null;
    const headerHtml = cfg
      ? `
        <div class="cat-section-head">
          <div>
            <div class="cat-section-title">
              <span class="cat-dot" style="background:${esc(cfg.color)}"></span>
              <h2>${cfg.icon} ${esc(cfg.label)}</h2>
              <span class="cat-section-badge">${list.length} ${list.length === 1 ? "guía" : "guías"}</span>
            </div>
            ${cfg.desc ? `<p class="cat-section-sub">${esc(cfg.desc)}</p>` : ""}
          </div>
          <button type="button" class="cat-section-link" onclick="window.GTA6_APP.selectHomeCat('all')">← Ver todas las categorías</button>
        </div>
      `
      : `<div class="cat-section-head"><div class="cat-section-title"><h2>Resultados para "${esc(homeQuery)}"</h2><span class="cat-section-badge">${list.length}</span></div></div>`;

    container.innerHTML = `
      <section class="cat-section">
        ${headerHtml}
        <div class="guides-grid">${list.map(renderGuideCard).join("")}</div>
      </section>
    `;
  }

  /* ==================== GUIDE STEP-BY-STEP VIEW ==================== */
  function openGuide(guideId) {
    const g = DATA.guides.find((x) => x.id === guideId);
    if (!g) return;
    currentGuide = g;
    stepIndex = 0;
    stepMode = "single";
    carouselIndex = 0;
    closeMapPopup();
    if (location.hash !== `#guia/${g.id}`) {
      history.replaceState(null, "", `#guia/${g.id}`);
    }
    renderGuideView();
    setView("guide");
  }

  function setStep(idx) {
    if (!currentGuide) return;
    stepIndex = Math.max(0, Math.min(currentGuide.steps.length - 1, idx));
    renderGuideView();
    const stage = document.getElementById("step-stage-anchor");
    if (stage) stage.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function setStepMode(mode) {
    stepMode = mode;
    renderGuideView();
  }

  function renderGuideView() {
    const g = currentGuide;
    const container = document.getElementById("guide-container");
    if (!g || !container) return;

    const done = g.pinId && isDone(g.pinId);
    const total = g.steps.length;

    const factsHtml = g.facts
      .map((f) => `<div class="fact-item"><span>${esc(f.k)}</span><strong>${esc(f.v)}</strong></div>`)
      .join("");

    const statsHtml = g.stats
      ? `
        <details class="stats-collapse">
          <summary>Ver estadísticas oficiales en Pay 'N' Spray</summary>
          <div class="stats-grid">
            ${g.stats
              .map(
                (s) => `
              <div class="stat-row">
                <span>${esc(s.label)}</span>
                <div class="stat-track"><i style="width:${Math.min(100, s.val * 10)}%"></i></div>
                <strong>${s.val.toFixed(1)}</strong>
              </div>
            `
              )
              .join("")}
          </div>
        </details>
      `
      : "";

    const codeTableHtml =
      Array.isArray(g.codeTable) && g.codeTable.length
        ? `
        <details class="stats-collapse" open>
          <summary>Tabla rápida de códigos fijos verificados (${g.codeTable.length} ubicaciones)</summary>
          <div class="code-table-wrap">
            <table class="code-table">
              <thead>
                <tr>
                  <th>Ubicación / Operación</th>
                  <th>Zona</th>
                  <th>Código</th>
                  <th>Botín / Pista</th>
                </tr>
              </thead>
              <tbody>
                ${g.codeTable
                  .map(
                    (row) => `
                  <tr>
                    <td><strong>${esc(row.place)}</strong></td>
                    <td>${esc(row.zone)}</td>
                    <td><span class="code-pill">${esc(row.code)}</span></td>
                    <td>${esc(row.loot)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </details>
      `
        : "";

    const pillsHtml = g.steps
      .map(
        (st, i) => `
        <button type="button" class="step-pill ${stepMode === "single" && i === stepIndex ? "active" : i < stepIndex && stepMode === "single" ? "visited" : ""}" onclick="window.GTA6_APP.setStep(${i})">
          ${i + 1}. ${esc(st.short || `Paso ${i + 1}`)}
        </button>
      `
      )
      .join("");

    let stepsBodyHtml = "";
    if (stepMode === "single") {
      const st = g.steps[stepIndex];
      const isFirst = stepIndex === 0;
      const isLast = stepIndex === total - 1;
      stepsBodyHtml = `
        <div class="step-stage" id="step-stage-anchor">
          <div class="step-stage-media">
            <img src="${esc(st.img)}" alt="${esc(st.cap)}" data-lb-src="${esc(st.img)}" data-lb-cap="${esc(st.cap)}">
            <span class="zoom-hint-chip">🔍 Tocar para ampliar</span>
          </div>
          <div class="step-stage-body">
            <div class="step-counter">Paso ${stepIndex + 1} de ${total}</div>
            <h2>${esc(st.title)}</h2>
            <p>${esc(st.text)}</p>
          </div>
          <div class="step-nav-bar">
            <button type="button" class="btn btn-ghost btn-sm" ${isFirst ? "disabled" : ""} onclick="window.GTA6_APP.setStep(${stepIndex - 1})">← Paso anterior</button>
            <span style="font-size:0.8rem;color:var(--muted);font-weight:600">${stepIndex + 1} / ${total}</span>
            ${
              isLast
                ? `<button type="button" class="btn btn-primary btn-sm" onclick="window.GTA6_APP.toggleDone('${esc(g.pinId || "")}')">${done ? "✓ Conseguido" : "✓ Marcar completado"}</button>`
                : `<button type="button" class="btn btn-primary btn-sm" onclick="window.GTA6_APP.setStep(${stepIndex + 1})">Siguiente paso →</button>`
            }
          </div>
        </div>
      `;
    } else {
      stepsBodyHtml = g.steps
        .map(
          (st, i) => `
          <div class="step-stage" style="margin-bottom:22px">
            <div class="step-stage-media">
              <img src="${esc(st.img)}" alt="${esc(st.cap)}" loading="lazy" data-lb-src="${esc(st.img)}" data-lb-cap="${esc(st.cap)}">
              <span class="zoom-hint-chip">🔍 Ampliar 1080p</span>
            </div>
            <div class="step-stage-body">
              <div class="step-counter">Paso ${i + 1} de ${total}</div>
              <h2>${esc(st.title)}</h2>
              <p>${esc(st.text)}</p>
            </div>
          </div>
        `
        )
        .join("");
    }

    const sameCat = DATA.guides.filter((x) => x.cat === g.cat && x.id !== g.id).slice(0, 3);
    const catCfg = DATA.categories[g.cat];
    const relatedHtml = sameCat.length
      ? `
        <section class="related-section">
          <h3>Más en ${catCfg ? `${catCfg.icon} ${esc(catCfg.label)}` : "esta categoría"}</h3>
          <div class="related-grid">
            ${sameCat
              .map(
                (r) => `
              <button type="button" class="related-card" onclick="window.GTA6_APP.openGuide('${esc(r.id)}')">
                <img src="${esc(r.cover)}" alt="${esc(r.title)}" loading="lazy">
                <div class="related-card-body">
                  <strong>${esc(r.title)}</strong>
                  <span>${esc(r.price)}</span>
                </div>
              </button>
            `
              )
              .join("")}
          </div>
        </section>
      `
      : "";

    container.innerHTML = `
      <div class="guide-topbar">
        <button type="button" class="btn btn-ghost btn-sm" onclick="window.GTA6_APP.goHome()">← Volver a guías</button>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn btn-ghost btn-sm" onclick="window.GTA6_APP.openMapPopup()">🗺️ Ver mapa y capturas</button>
          ${g.pinId ? `<button type="button" class="btn btn-ghost btn-sm" onclick="window.GTA6_APP.toggleDone('${esc(g.pinId)}')">${done ? "✅ Conseguido" : "☐ Marcar conseguido"}</button>` : ""}
        </div>
      </div>

      <header class="guide-hero-card">
        <span class="eyebrow">${esc(g.badge)} · ${esc(g.price)}</span>
        <h1>${esc(g.title)}</h1>
        <p class="guide-subtitle">${esc(g.subtitle)}</p>
        <div class="facts-strip">${factsHtml}</div>
        ${g.tip ? `<div class="guide-tip">${g.tip}</div>` : ""}
        ${statsHtml}
        ${codeTableHtml}
      </header>

      <div class="stepper-header">
        <div class="stepper-pills">${pillsHtml}</div>
        <div class="mode-switch" role="group" aria-label="Modo de visualización">
          <button type="button" class="${stepMode === "single" ? "active" : ""}" onclick="window.GTA6_APP.setStepMode('single')">Paso a paso</button>
          <button type="button" class="${stepMode === "all" ? "active" : ""}" onclick="window.GTA6_APP.setStepMode('all')">Ver todos</button>
        </div>
      </div>

      ${stepsBodyHtml}
      ${relatedHtml}
    `;
  }

  /* ==================== FLOATING MAP POPUP + CAROUSEL ==================== */
  function openMapPopup() {
    if (!currentGuide) return;
    const modal = document.getElementById("guide-map-modal");
    if (!modal) return;

    document.getElementById("modal-guide-title").textContent = currentGuide.title;
    document.getElementById("modal-guide-zone").textContent = `📍 ${currentGuide.location}`;

    carouselIndex = 0;
    renderPopupCarousel();
    renderPopupFacts();

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    window.GTA6_MAP.showGuideOnPopupMap(currentGuide);
  }

  function closeMapPopup() {
    const modal = document.getElementById("guide-map-modal");
    if (modal) modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  function moveCarousel(delta) {
    if (!currentGuide || !currentGuide.carousel.length) return;
    const len = currentGuide.carousel.length;
    carouselIndex = (carouselIndex + delta + len) % len;
    renderPopupCarousel();
  }

  function setCarousel(idx) {
    if (!currentGuide) return;
    carouselIndex = idx;
    renderPopupCarousel();
  }

  function renderPopupCarousel() {
    const box = document.getElementById("popup-carousel");
    if (!box || !currentGuide || !currentGuide.carousel.length) return;

    const slides = currentGuide.carousel;
    const cur = slides[carouselIndex];

    box.innerHTML = `
      <div class="carousel-stage" id="carousel-swipe-zone">
        <img src="${esc(cur.img)}" alt="${esc(cur.cap)}" data-lb-src="${esc(cur.img)}" data-lb-cap="${esc(cur.role + " — " + cur.cap)}">
        <span class="carousel-count">${carouselIndex + 1} / ${slides.length}</span>
        ${slides.length > 1 ? `
          <button type="button" class="carousel-arrow prev" aria-label="Captura anterior" onclick="window.GTA6_APP.moveCarousel(-1)">‹</button>
          <button type="button" class="carousel-arrow next" aria-label="Siguiente captura" onclick="window.GTA6_APP.moveCarousel(1)">›</button>
        ` : ""}
      </div>
      <div class="carousel-meta">
        <span class="carousel-role">${esc(cur.role)}</span>
        <p class="carousel-caption">${esc(cur.cap)}</p>
      </div>
      ${slides.length > 1 ? `
        <div class="carousel-nav-row">
          <span>Desliza o elige captura (${slides.length} fotos HD)</span>
          <div style="display:flex;gap:6px">
            <button type="button" class="btn btn-ghost btn-sm" style="padding:4px 9px" onclick="window.GTA6_APP.moveCarousel(-1)">←</button>
            <button type="button" class="btn btn-ghost btn-sm" style="padding:4px 9px" onclick="window.GTA6_APP.moveCarousel(1)">→</button>
          </div>
        </div>
      ` : ""}
      <div class="carousel-thumbs">
        ${slides
          .map(
            (sl, i) => `
          <button type="button" class="carousel-thumb ${i === carouselIndex ? "active" : ""}" onclick="window.GTA6_APP.setCarousel(${i})" title="${esc(sl.role)}">
            <img src="${esc(sl.img)}" alt="${esc(sl.role)}">
          </button>
        `
          )
          .join("")}
      </div>
    `;

    // Soporte táctil para deslizar (swipe) entre capturas en móvil
    const zone = document.getElementById("carousel-swipe-zone");
    if (zone && slides.length > 1) {
      let startX = 0;
      zone.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
      zone.addEventListener("touchend", (e) => {
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 40) moveCarousel(dx < 0 ? 1 : -1);
      }, { passive: true });
    }
  }

  function renderPopupFacts() {
    const box = document.getElementById("popup-facts");
    if (!box || !currentGuide) return;
    box.innerHTML = `
      <h4>Resumen de la ubicación</h4>
      <ul class="popup-kv">
        ${currentGuide.facts.map((f) => `<li><span>${esc(f.k)}</span><strong>${esc(f.v)}</strong></li>`).join("")}
      </ul>
    `;
  }

  /* ==================== LIGHTBOX & NAVIGATION ==================== */
  function openLightbox(src, caption) {
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lb-img");
    const cap = document.getElementById("lb-caption");
    if (!lb || !img) return;
    img.src = src;
    img.alt = caption || "";
    if (cap) cap.textContent = caption || "";
    lb.classList.add("open");
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (lb) lb.classList.remove("open");
  }

  function goHome() {
    currentGuide = null;
    closeMapPopup();
    history.replaceState(null, "", "#inicio");
    setView("home");
  }

  function goFullMap() {
    closeMapPopup();
    history.replaceState(null, "", "#mapa");
    setView("fullmap");
  }

  function handleHash() {
    const h = location.hash || "";
    if (h.startsWith("#guia/")) {
      const id = h.slice(6);
      if (DATA.guides.some((g) => g.id === id)) {
        openGuide(id);
        return;
      }
    }
    if (h === "#mapa") {
      setView("fullmap");
      return;
    }
    setView("home");
  }

  function init() {
    loadProgress();
    updateProgressUI();
    renderHomePills();
    renderCatalog();
    window.GTA6_MAP.bindGlobalMapControls();

    // Topbar navigation
    document.getElementById("brand-home").addEventListener("click", (e) => {
      e.preventDefault();
      goHome();
    });

    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        if (tab.dataset.view === "home") goHome();
        else if (tab.dataset.view === "fullmap") goFullMap();
      });
    });

    const searchEl = document.getElementById("home-search");
    if (searchEl) {
      searchEl.addEventListener("input", (e) => {
        homeQuery = e.target.value.trim();
        renderCatalog();
      });
    }

    const pendingBtn = document.getElementById("home-pending-toggle");
    if (pendingBtn) {
      pendingBtn.addEventListener("click", () => {
        homeOnlyPending = !homeOnlyPending;
        pendingBtn.classList.toggle("active", homeOnlyPending);
        pendingBtn.textContent = homeOnlyPending ? "✓ Solo pendientes" : "☐ Solo pendientes";
        renderCatalog();
      });
    }

    // Floating map FAB & modal close
    document.getElementById("guide-map-fab").addEventListener("click", openMapPopup);
    document.getElementById("btn-popup-close").addEventListener("click", closeMapPopup);
    document.getElementById("guide-map-modal").addEventListener("click", (e) => {
      if (e.target.id === "guide-map-modal") closeMapPopup();
    });

    // Delegated lightbox trigger
    document.addEventListener("click", (e) => {
      const target = e.target.closest("[data-lb-src]");
      if (target) openLightbox(target.dataset.lbSrc, target.dataset.lbCap || "");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const lb = document.getElementById("lightbox");
        if (lb && lb.classList.contains("open")) closeLightbox();
        else closeMapPopup();
      }
      const modal = document.getElementById("guide-map-modal");
      if (modal && modal.classList.contains("open")) {
        if (e.key === "ArrowLeft") moveCarousel(-1);
        if (e.key === "ArrowRight") moveCarousel(1);
      }
    });

    // Cabecera inteligente: se oculta suavemente al bajar y reaparece al subir
    const topbarEl = document.querySelector(".topbar");
    let lastScrollY = window.scrollY;
    window.addEventListener(
      "scroll",
      () => {
        if (!topbarEl) return;
        const y = window.scrollY;
        if (y <= 40) {
          topbarEl.classList.remove("is-hidden");
        } else if (y > lastScrollY + 8 && y > 72) {
          topbarEl.classList.add("is-hidden");
        } else if (y < lastScrollY - 8) {
          topbarEl.classList.remove("is-hidden");
        }
        lastScrollY = y;
      },
      { passive: true }
    );

    window.addEventListener("hashchange", handleHash);
    handleHash();
  }

  return {
    init,
    isDone,
    toggleDone,
    goHome,
    goFullMap,
    selectHomeCat,
    openGuide,
    setStep,
    setStepMode,
    openMapPopup,
    closeMapPopup,
    moveCarousel,
    setCarousel,
    openLightbox,
    closeLightbox
  };
})();

document.addEventListener("DOMContentLoaded", () => window.GTA6_APP.init());
