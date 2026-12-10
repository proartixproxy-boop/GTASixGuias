/* =========================================================
   GTASixGuias v3.0 — Motor Dual de Mapa Ultra-HD (Leaflet)
   1) Mapa en Popup dentro de cada guía (zoom exacto al edificio)
   2) Mapa completo de Leonida organizado por categorías
   Teselas 1024px multi-zoom: Open GTA 6 Map (CC BY 4.0)
   ========================================================= */

window.GTA6_MAP = (function () {
  const DATA = window.GTA6_DATA;
  const CFG = DATA.map;
  const B = CFG.bounds;

  let currentStyle = CFG.defaultStyle || "night";

  // Instancia 1: Mapa del Popup (dentro de cada guía)
  let popupMap = null;
  let popupTile = null;
  let popupPinsLayer = null;
  let popupFocusPin = null;

  // Instancia 2: Mapa completo de Leonida
  let fullMap = null;
  let fullTile = null;
  let fullPinsLayer = null;
  let fullZonesLayer = null;
  let fullMarkers = {};
  let fullActiveCats = new Set(Object.keys(DATA.categories));
  let fullSearch = "";
  let fullOnlyPending = false;
  let fullCoordMode = false;
  let fullSelectedPin = null;

  function toLatLng(x, y) {
    return [-y, x];
  }

  function escAttr(str) {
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

  function getLeonidaBounds() {
    return L.latLngBounds(toLatLng(B.minX, B.maxY), toLatLng(B.maxX, B.minY));
  }

  function makeTileLayer(styleName) {
    return L.tileLayer(`${CFG.tileBase}/tiles/${styleName}/{z}/{z},{y},{x}.webp`, {
      tileSize: 256,
      minZoom: CFG.minZoom,
      minNativeZoom: 0,
      maxZoom: CFG.maxZoom,
      maxNativeZoom: CFG.maxNativeZoom,
      bounds: getLeonidaBounds(),
      noWrap: true,
      keepBuffer: 4,
      updateWhenIdle: false,
      attribution:
        '<a href="https://github.com/fbritoferreira/gta6" target="_blank" rel="noopener">Open GTA 6 Map</a> (CC BY 4.0)'
    });
  }

  function makePinIcon(pin, isMain = false) {
    const cat = DATA.categories[pin.cat];
    const done = window.GTA6_APP && window.GTA6_APP.isDone(pin.id);
    const scale = isMain ? "transform:rotate(-45deg) scale(1.18);" : "";
    return L.divIcon({
      className: "custom-pin-wrap",
      html: `<div class="custom-pin ${done ? "pin-done" : ""}" style="background:${cat.color};${scale}"><span>${done ? "✓" : cat.icon}</span></div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 30],
      popupAnchor: [0, -28]
    });
  }

  function syncStyleButtons() {
    const next = currentStyle === "night" ? "day" : "night";
    const label = CFG.styles[next].label;
    ["btn-popup-style", "btn-full-style"].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.textContent = label;
    });
    ["popup-map", "full-leonida-map"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.style.background = CFG.styles[currentStyle].bg;
    });
  }

  function toggleStyle() {
    currentStyle = currentStyle === "night" ? "day" : "night";
    if (popupMap && popupTile) {
      popupMap.removeLayer(popupTile);
      popupTile = makeTileLayer(currentStyle).addTo(popupMap);
    }
    if (fullMap && fullTile) {
      fullMap.removeLayer(fullTile);
      fullTile = makeTileLayer(currentStyle).addTo(fullMap);
    }
    syncStyleButtons();
  }

  function updateHud(mapInstance, hudId) {
    const hud = document.getElementById(hudId);
    if (!hud || !mapInstance) return;
    const z = mapInstance.getZoom();
    const mult = Math.round(Math.pow(2, z + 1) * 10) / 10;
    const tier = z >= 5 ? "Ultra-HD Edificios" : z >= 3 ? "HD Calles" : "Vista Regional";
    hud.textContent = `Zoom ${z.toFixed(1)} (${mult}×) · ${tier}`;
  }

  /* ==================== POPUP MAP (INSIDE GUIDE) ==================== */
  function ensurePopupMap() {
    if (popupMap) return;
    const el = document.getElementById("popup-map");
    if (!el || typeof L === "undefined") return;

    popupMap = L.map(el, {
      crs: L.CRS.Simple,
      minZoom: CFG.minZoom,
      maxZoom: CFG.maxZoom,
      zoomSnap: 0.5,
      zoomDelta: 0.5,
      maxBounds: getLeonidaBounds().pad(0.25),
      maxBoundsViscosity: 0.85,
      attributionControl: true
    });

    popupTile = makeTileLayer(currentStyle).addTo(popupMap);
    popupPinsLayer = L.layerGroup().addTo(popupMap);
    popupMap.on("zoomend", () => updateHud(popupMap, "popup-zoom-hud"));
    syncStyleButtons();
  }

  function showGuideOnPopupMap(guide) {
    ensurePopupMap();
    if (!popupMap) return;

    popupPinsLayer.clearLayers();
    const pinIds = Array.isArray(guide.relatedPins) && guide.relatedPins.length
      ? guide.relatedPins
      : guide.pinId ? [guide.pinId] : [];

    const mainPin = DATA.pins.find((p) => p.id === guide.pinId) || DATA.pins.find((p) => p.id === pinIds[0]);
    popupFocusPin = mainPin || null;

    pinIds.forEach((pid) => {
      const pin = DATA.pins.find((p) => p.id === pid);
      if (!pin) return;
      const isMain = mainPin && pin.id === mainPin.id;
      const m = L.marker(toLatLng(pin.x, pin.y), { icon: makePinIcon(pin, isMain) })
        .addTo(popupPinsLayer)
        .bindTooltip(`<strong>${escAttr(pin.name)}</strong><br>${escAttr(pin.zone)}`, { direction: "top", offset: [0, -28] });
      if (isMain) {
        m.on("click", () => popupMap.flyTo(toLatLng(pin.x, pin.y), CFG.maxZoom, { duration: 0.6 }));
      }
    });

    setTimeout(() => {
      popupMap.invalidateSize();
      if (mainPin) {
        popupMap.setView(toLatLng(mainPin.x, mainPin.y), CFG.focusZoom, { animate: false });
      } else {
        popupMap.fitBounds(getLeonidaBounds());
      }
      updateHud(popupMap, "popup-zoom-hud");
    }, 80);
  }

  function zoomPopupMax() {
    if (!popupMap || !popupFocusPin) return;
    popupMap.flyTo(toLatLng(popupFocusPin.x, popupFocusPin.y), CFG.maxZoom, { duration: 0.65 });
  }

  /* ==================== FULL LEONIDA MAP VIEW ==================== */
  function ensureFullMap() {
    if (fullMap) {
      setTimeout(() => fullMap.invalidateSize(), 60);
      return;
    }
    const el = document.getElementById("full-leonida-map");
    if (!el || typeof L === "undefined") return;

    const lb = getLeonidaBounds();
    fullMap = L.map(el, {
      crs: L.CRS.Simple,
      minZoom: CFG.minZoom,
      maxZoom: CFG.maxZoom,
      zoomSnap: 0.5,
      zoomDelta: 0.5,
      maxBounds: lb.pad(0.25),
      maxBoundsViscosity: 0.85,
      attributionControl: true
    });

    fullTile = makeTileLayer(currentStyle).addTo(fullMap);
    fullZonesLayer = L.layerGroup().addTo(fullMap);
    fullPinsLayer = L.layerGroup().addTo(fullMap);
    fullMap.fitBounds(lb, { padding: [12, 12] });

    DATA.zones.forEach((z) => {
      const icon = L.divIcon({
        className: "zone-label-div",
        html: `<div class="zone-label-pill">${escAttr(z.name)}</div>`,
        iconSize: [0, 0]
      });
      L.marker(toLatLng(z.x, z.y), { icon, interactive: false }).addTo(fullZonesLayer);
    });

    fullMap.on("zoomend", () => {
      updateHud(fullMap, "full-zoom-hud");
      const show = fullMap.getZoom() < 4.5;
      if (show && !fullMap.hasLayer(fullZonesLayer)) fullMap.addLayer(fullZonesLayer);
      if (!show && fullMap.hasLayer(fullZonesLayer)) fullMap.removeLayer(fullZonesLayer);
    });

    fullMap.on("click", (e) => {
      if (!fullCoordMode) return;
      const px = Math.round(e.latlng.lng * 100) / 100;
      const py = Math.round(-e.latlng.lat * 100) / 100;
      const toast = document.getElementById("full-coord-toast");
      if (toast) {
        toast.textContent = `x: ${px}, y: ${py} (Zoom ${fullMap.getZoom().toFixed(1)})`;
        toast.classList.add("show");
      }
      if (navigator.clipboard) navigator.clipboard.writeText(`x: ${px}, y: ${py}`).catch(() => {});
    });

    renderFullFilters();
    renderFullPins();
    syncStyleButtons();
    updateHud(fullMap, "full-zoom-hud");
    setTimeout(() => fullMap.invalidateSize(), 80);
  }

  function renderFullFilters() {
    const box = document.getElementById("fullmap-filters");
    if (!box) return;
    const order = getCategoryOrder();
    box.innerHTML = order
      .map((k) => {
        const cfg = DATA.categories[k];
        if (!cfg) return "";
        const cnt = DATA.pins.filter((p) => p.cat === k).length;
        return `<button type="button" class="pill active" data-fcat="${k}">${cfg.icon} ${escAttr(cfg.shortLabel || cfg.label)}<span class="pill-count">${cnt}</span></button>`;
      })
      .join("");

    box.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const c = btn.dataset.fcat;
        if (fullActiveCats.has(c)) {
          fullActiveCats.delete(c);
          btn.classList.remove("active");
        } else {
          fullActiveCats.add(c);
          btn.classList.add("active");
        }
        renderFullPins();
      });
    });
  }

  function renderFullPins() {
    if (!fullPinsLayer) return;
    fullPinsLayer.clearLayers();
    fullMarkers = {};

    const visible = DATA.pins.filter((p) => {
      if (!fullActiveCats.has(p.cat)) return false;
      if (fullOnlyPending && p.trackable && window.GTA6_APP && window.GTA6_APP.isDone(p.id)) return false;
      if (!fullSearch) return true;
      const q = fullSearch.toLowerCase();
      return p.name.toLowerCase().includes(q) || p.zone.toLowerCase().includes(q);
    });

    visible.forEach((pin) => {
      const m = L.marker(toLatLng(pin.x, pin.y), { icon: makePinIcon(pin, false) })
        .addTo(fullPinsLayer)
        .bindPopup(
          `<div class="mini-popup">
            <img src="${escAttr(pin.thumb)}" alt="${escAttr(pin.name)}">
            <div class="mini-popup-body">
              <h4>${escAttr(pin.name)}</h4>
              <p>📍 ${escAttr(pin.zone)}</p>
              <button type="button" class="btn btn-primary btn-sm" onclick="window.GTA6_APP.openGuide('${escAttr(pin.guideId)}')">Abrir paso a paso →</button>
            </div>
          </div>`,
          { maxWidth: 280 }
        );
      fullMarkers[pin.id] = m;
    });

    const listEl = document.getElementById("fullmap-list");
    if (listEl) {
      const order = getCategoryOrder();
      const groupedHtml = order
        .map((catKey) => {
          const groupPins = visible.filter((p) => p.cat === catKey);
          if (!groupPins.length) return "";
          const cfg = DATA.categories[catKey];
          const rows = groupPins
            .map((p) => {
              const done = window.GTA6_APP && window.GTA6_APP.isDone(p.id);
              return `
                <button type="button" class="pin-row ${p.id === fullSelectedPin ? "active" : ""} ${done ? "is-done" : ""}" data-pid="${p.id}">
                  <img src="${escAttr(p.thumb)}" alt="${escAttr(p.name)}" loading="lazy">
                  <div class="pin-row-info">
                    <div class="pin-row-title">${escAttr(p.name)}</div>
                    <div class="pin-row-sub">${escAttr(p.zone)}</div>
                  </div>
                  ${done ? '<span class="pin-row-check" title="Conseguido">✓</span>' : ""}
                </button>
              `;
            })
            .join("");
          return `
            <div class="pin-group-head">
              <span><i class="cat-dot" style="background:${escAttr(cfg.color)}"></i> ${cfg.icon} ${escAttr(cfg.label)}</span>
              <strong>${groupPins.length}</strong>
            </div>
            ${rows}
          `;
        })
        .join("");

      listEl.innerHTML = groupedHtml || `<p style="color:var(--muted);padding:10px;font-size:0.84rem">Sin marcadores visibles con este filtro.</p>`;

      listEl.querySelectorAll(".pin-row").forEach((btn) => {
        btn.addEventListener("click", () => {
          const pin = DATA.pins.find((x) => x.id === btn.dataset.pid);
          if (!pin || !fullMap) return;
          fullSelectedPin = pin.id;
          listEl.querySelectorAll(".pin-row").forEach((r) => r.classList.toggle("active", r.dataset.pid === pin.id));
          fullMap.flyTo(toLatLng(pin.x, pin.y), CFG.focusZoom, { duration: 0.85 });
          setTimeout(() => { if (fullMarkers[pin.id]) fullMarkers[pin.id].openPopup(); }, 400);
        });
      });
    }
  }

  function bindGlobalMapControls() {
    const popupStyleBtn = document.getElementById("btn-popup-style");
    if (popupStyleBtn) popupStyleBtn.addEventListener("click", toggleStyle);

    const popupZoomBtn = document.getElementById("btn-popup-zoommax");
    if (popupZoomBtn) popupZoomBtn.addEventListener("click", zoomPopupMax);

    const fullStyleBtn = document.getElementById("btn-full-style");
    if (fullStyleBtn) fullStyleBtn.addEventListener("click", toggleStyle);

    const fullResetBtn = document.getElementById("btn-full-reset");
    if (fullResetBtn) fullResetBtn.addEventListener("click", () => { if (fullMap) fullMap.fitBounds(getLeonidaBounds(), { padding: [12, 12] }); });

    const fullPendingBtn = document.getElementById("btn-full-pending");
    if (fullPendingBtn) {
      fullPendingBtn.addEventListener("click", () => {
        fullOnlyPending = !fullOnlyPending;
        fullPendingBtn.textContent = fullOnlyPending ? "✓ Pendientes" : "☐ Pendientes";
        renderFullPins();
      });
    }

    const fullCoordBtn = document.getElementById("btn-full-coords");
    if (fullCoordBtn) {
      fullCoordBtn.addEventListener("click", () => {
        fullCoordMode = !fullCoordMode;
        const toast = document.getElementById("full-coord-toast");
        if (toast) {
          toast.textContent = "Haz clic en cualquier edificio para copiar sus coordenadas.";
          toast.classList.toggle("show", fullCoordMode);
        }
      });
    }

    const fullSearchEl = document.getElementById("fullmap-search");
    if (fullSearchEl) {
      fullSearchEl.addEventListener("input", (e) => {
        fullSearch = e.target.value.trim();
        renderFullPins();
      });
    }
  }

  return {
    bindGlobalMapControls,
    showGuideOnPopupMap,
    ensureFullMap,
    renderFullPins
  };
})();
