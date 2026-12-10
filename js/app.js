/* =========================================================
   GTASixGuias — Catálogo, Lector de Tutoriales y Progreso
   ========================================================= */

window.GTA6_APP = (function () {
  const DATA = window.GTA6_DATA;
  const STORAGE_KEY = "gtasixguias_done_v1";

  let doneSet = new Set();
  let activeGuideCat = "all";
  let currentGuideId = null;

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      doneSet = new Set(Array.isArray(saved) ? saved : []);
    } catch {
      doneSet = new Set();
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...doneSet]));
    } catch {}
  }

  function isDone(pinId) {
    return doneSet.has(pinId);
  }

  function toggleDone(pinId) {
    if (doneSet.has(pinId)) doneSet.delete(pinId);
    else doneSet.add(pinId);
    saveProgress();
    updateProgressCounter();
    window.GTA6_MAP.renderPins();
    renderGuidesCatalog();
    if (currentGuideId) renderGuideReader(currentGuideId, false);
  }

  function updateProgressCounter() {
    const total = DATA.pins.filter((p) => p.trackable).length;
    const count = [...doneSet].filter((id) => DATA.pins.some((p) => p.id === id && p.trackable)).length;
    const el = document.getElementById("progress-counter");
    if (el) el.textContent = `✓ ${count} / ${total} conseguidos`;
  }

  function renderGuideTabs() {
    const box = document.getElementById("guide-cat-tabs");
    if (!box) return;
    const tabs = [
      { key: "all", label: "📚 Todas las guías" },
      { key: "coches", label: "🚗 Coches Blindados" },
      { key: "armas", label: "🔫 Armas Únicas y Botín" },
      { key: "mecanicas", label: "🔧 Mecánicas y Registro" }
    ];
    box.innerHTML = tabs
      .map(
        (t) =>
          `<button type="button" class="filter-chip ${activeGuideCat === t.key ? "active" : ""}" data-gcat="${t.key}">${t.label}</button>`
      )
      .join("");

    box.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeGuideCat = btn.dataset.gcat;
        renderGuideTabs();
        renderGuidesCatalog();
      });
    });
  }

  function renderGuidesCatalog() {
    const grid = document.getElementById("guides-grid");
    if (!grid) return;

    const list = DATA.guides.filter((g) => activeGuideCat === "all" || g.cat === activeGuideCat);

    grid.innerHTML = list
      .map((g) => {
        const done = g.pinId && isDone(g.pinId);
        return `
          <article class="guide-card">
            <div class="guide-cover">
              <img src="${g.cover}" alt="${g.title}" loading="lazy">
              <span class="guide-badge">${done ? "✅ " : ""}${g.badge}</span>
              <span class="guide-price-badge">${g.price}</span>
            </div>
            <div class="guide-body">
              <h3>${g.title}</h3>
              <div class="guide-loc">📍 ${g.location}</div>
              <p class="guide-summary">${g.summary}</p>
              <div class="guide-footer">
                <button type="button" class="btn btn-primary btn-sm" onclick="window.GTA6_APP.openGuide('${g.id}')">📖 Abrir tutorial (${g.steps.length + g.maps.length} fotos HD)</button>
                ${g.pinId ? `<button type="button" class="btn btn-secondary btn-sm" onclick="window.GTA6_MAP.focusPin('${g.pinId}', true)">📍 Ver en mapa</button>` : ""}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function openGuide(guideId, scroll = true) {
    currentGuideId = guideId;
    if (location.hash !== `#guia/${guideId}`) {
      history.replaceState(null, "", `#guia/${guideId}`);
    }
    renderGuideReader(guideId, scroll);
  }

  function escAttr(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderGuideReader(guideId, scroll = true) {
    const g = DATA.guides.find((item) => item.id === guideId);
    const panel = document.getElementById("guide-reader");
    if (!g || !panel) return;

    const done = g.pinId && isDone(g.pinId);
    const statsHtml = g.stats
      ? `
        <div class="info-box">
          <h4>Estadísticas Oficiales (Pay 'N' Spray)</h4>
          ${g.stats
            .map(
              (s) => `
            <div class="stat-row">
              <span>${s.label}</span>
              <div class="stat-bar"><span style="width:${Math.min(100, s.val * 10)}%"></span></div>
              <strong>${s.val.toFixed(1)}</strong>
            </div>
          `
            )
            .join("")}
        </div>
      `
      : "";

    const specsHtml = `
      <div class="info-box">
        <h4>Ficha Rápida Verificada</h4>
        <ul class="kv-list">
          ${g.specs.map(([k, v]) => `<li><span>${k}</span><strong>${v}</strong></li>`).join("")}
        </ul>
      </div>
    `;

    const mapsHtml = g.maps
      .map(
        (m) => `
        <figure class="shot-figure">
          <img src="${escAttr(m.src)}" alt="${escAttr(m.cap)}" loading="lazy" data-lb-src="${escAttr(m.src)}" data-lb-cap="${escAttr(m.cap)}">
          <figcaption><span>${escAttr(m.cap)}</span><span>🔍 1080p</span></figcaption>
        </figure>
      `
      )
      .join("");

    const stepsHtml = g.steps
      .map(
        (st, idx) => `
        <div class="step-card">
          <h4 class="step-title"><span class="step-num">${idx + 1}</span><span>${escAttr(st.title)}</span></h4>
          <p>${escAttr(st.text)}</p>
          <figure class="shot-figure">
            <img src="${escAttr(st.img)}" alt="${escAttr(st.cap)}" loading="lazy" data-lb-src="${escAttr(st.img)}" data-lb-cap="${escAttr(st.cap)}">
            <figcaption><span>${escAttr(st.cap)}</span><span>🔍 Tocar para ampliar</span></figcaption>
          </figure>
        </div>
      `
      )
      .join("");

    panel.innerHTML = `
      <div class="reader-header">
        <div>
          <span class="hero-tag" style="margin-bottom:6px">${g.badge} · ${g.price}</span>
          <h2>${g.title}</h2>
          <div class="guide-loc" style="margin:0">📍 ${g.location}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${g.pinId ? `<button type="button" class="btn btn-primary btn-sm" onclick="window.GTA6_MAP.focusPin('${g.pinId}', true)">📍 Ubicar en el Mapa Live HD</button>` : ""}
          ${g.pinId ? `<button type="button" class="btn btn-secondary btn-sm" onclick="window.GTA6_APP.toggleDone('${g.pinId}')">${done ? "✅ Conseguido" : "☐ Marcar conseguido"}</button>` : ""}
          <button type="button" class="btn btn-secondary btn-sm" onclick="window.GTA6_APP.closeGuide()">✕ Cerrar</button>
        </div>
      </div>
      <div class="reader-content">
        <p style="margin-top:0;color:var(--text);font-size:0.98rem">${g.subtitle}</p>
        <div class="info-grid">
          ${specsHtml}
          ${statsHtml}
        </div>
        ${g.callout ? `<div class="callout">${g.callout}</div>` : ""}
        <h3 style="margin:6px 0 8px;color:var(--cyan)">🗺️ Ubicación Exacta en el Mapa del Juego (1080p)</h3>
        <div class="dual-maps">${mapsHtml}</div>
        <h3 style="margin:10px 0 12px;color:var(--cyan)">🧭 Tutorial Paso a Paso con Capturas</h3>
        ${stepsHtml}
      </div>
    `;

    panel.classList.add("open");
    if (scroll) {
      panel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function closeGuide() {
    currentGuideId = null;
    const panel = document.getElementById("guide-reader");
    if (panel) panel.classList.remove("open");
    history.replaceState(null, "", "#guias");
  }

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

  function handleHash() {
    const hash = location.hash || "";
    if (hash.startsWith("#guia/")) {
      const id = hash.slice(6);
      if (DATA.guides.some((g) => g.id === id)) openGuide(id, true);
    } else if (hash.startsWith("#pin/")) {
      const id = hash.slice(5);
      window.GTA6_MAP.focusPin(id, true);
    }
  }

  function init() {
    loadProgress();
    updateProgressCounter();
    window.GTA6_MAP.init();
    renderGuideTabs();
    renderGuidesCatalog();

    // Abre el primer coche blindado por defecto para que la página luzca completa al instante
    if (location.hash) {
      handleHash();
    } else {
      renderGuideReader("devils-rope-gauntlet", false);
    }

    window.addEventListener("hashchange", handleHash);
    document.addEventListener("click", (e) => {
      const target = e.target.closest("[data-lb-src]");
      if (target) {
        openLightbox(target.dataset.lbSrc, target.dataset.lbCap || "");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  return {
    init,
    isDone,
    toggleDone,
    openGuide,
    closeGuide,
    openLightbox,
    closeLightbox
  };
})();

document.addEventListener("DOMContentLoaded", () => window.GTA6_APP.init());
