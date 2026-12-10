/* =========================================================
   GTASixGuias — Mapa Live HD Ampliable de Leonida (Leaflet)
   ========================================================= */

window.GTA6_MAP = (function () {
  const DATA = window.GTA6_DATA;
  const W = DATA.map.width;
  const H = DATA.map.height;

  let map = null;
  let pinLayer = null;
  let zoneLayer = null;
  let markersById = {};
  let activeCats = new Set(Object.keys(DATA.categories));
  let searchQuery = "";
  let showZones = true;
  let coordMode = false;
  let selectedPinId = null;

  function toLatLng(x, y) {
    return [H - y, x];
  }

  function init() {
    const el = document.getElementById("leonida-map");
    if (!el || typeof L === "undefined") return;

    const bounds = [[0, 0], [H, W]];

    map = L.map(el, {
      crs: L.CRS.Simple,
      minZoom: -2,
      maxZoom: 2.25,
      zoomSnap: 0.25,
      zoomDelta: 0.5,
      maxBounds: [[-250, -250], [H + 250, W + 250]],
      maxBoundsViscosity: 0.85,
      attributionControl: false
    });

    L.imageOverlay(DATA.map.imageUrl, bounds).addTo(map);
    map.fitBounds(bounds);

    zoneLayer = L.layerGroup().addTo(map);
    pinLayer = L.layerGroup().addTo(map);

    renderZones();
    renderFilters();
    renderPins();
    bindControls();

    map.on("click", (e) => {
      if (!coordMode) return;
      const px = Math.round(e.latlng.lng);
      const py = Math.round(H - e.latlng.lat);
      const toast = document.getElementById("coord-toast");
      if (toast) {
        toast.textContent = `Coordenadas exactas → x: ${px}, y: ${py} (copiado si está permitido)`;
        toast.classList.add("show");
      }
      if (navigator.clipboard) {
        navigator.clipboard.writeText(`x: ${px}, y: ${py}`).catch(() => {});
      }
    });
  }

  function renderZones() {
    zoneLayer.clearLayers();
    DATA.zones.forEach((z) => {
      const icon = L.divIcon({
        className: "zone-label-div",
        html: `<div class="zone-label-pill">${z.name}</div>`,
        iconSize: [0, 0]
      });
      L.marker(toLatLng(z.x, z.y), { icon, interactive: false }).addTo(zoneLayer);
    });
  }

  function renderFilters() {
    const box = document.getElementById("map-filters");
    if (!box) return;
    box.innerHTML = Object.entries(DATA.categories)
      .map(([key, cfg]) => {
        const count = DATA.pins.filter((p) => p.cat === key).length;
        return `
          <button type="button" class="filter-chip active" data-cat="${key}">
            <span class="dot" style="background:${cfg.color}"></span>
            <span>${cfg.icon} ${cfg.label} (${count})</span>
          </button>
        `;
      })
      .join("");

    box.querySelectorAll(".filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.dataset.cat;
        if (activeCats.has(cat)) {
          activeCats.delete(cat);
          btn.classList.remove("active");
        } else {
          activeCats.add(cat);
          btn.classList.add("active");
        }
        renderPins();
      });
    });
  }

  function isPinVisible(pin) {
    if (!activeCats.has(pin.cat)) return false;
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      pin.name.toLowerCase().includes(q) ||
      pin.zone.toLowerCase().includes(q) ||
      pin.shortDesc.toLowerCase().includes(q)
    );
  }

  function escAttr(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function buildPopupHtml(pin) {
    const cat = DATA.categories[pin.cat];
    const done = window.GTA6_APP && window.GTA6_APP.isDone(pin.id);
    return `
      <div class="popup-card">
        <img src="${escAttr(pin.thumb)}" alt="${escAttr(pin.name)}" data-lb-src="${escAttr(pin.thumb)}" data-lb-cap="${escAttr(pin.name)}">
        <div class="popup-body">
          <div class="popup-cat" style="color:${cat.color}">${cat.icon} ${cat.label} · ${escAttr(pin.price)}</div>
          <h4 class="popup-title">${escAttr(pin.name)}</h4>
          <div class="popup-zone">📍 ${escAttr(pin.zone)}</div>
          <p class="popup-desc">${escAttr(pin.shortDesc)}</p>
          <div class="popup-actions">
            <button type="button" class="btn btn-primary btn-sm" onclick="window.GTA6_APP.openGuide('${escAttr(pin.guideId)}')">📖 Ver guía paso a paso</button>
            <button type="button" class="btn btn-secondary btn-sm" data-lb-src="${escAttr(pin.map3d)}" data-lb-cap="${escAttr(pin.map3dCap)}">🗺️ Mapa 3D HD</button>
            ${pin.trackable ? `<button type="button" class="btn btn-secondary btn-sm" onclick="window.GTA6_APP.toggleDone('${escAttr(pin.id)}')">${done ? "✅ Conseguido" : "☐ Marcar"}</button>` : ""}
          </div>
        </div>
      </div>
    `;
  }

  function renderPins() {
    if (!pinLayer) return;
    pinLayer.clearLayers();
    markersById = {};

    const listEl = document.getElementById("map-pin-list");
    const visiblePins = DATA.pins.filter(isPinVisible);

    visiblePins.forEach((pin) => {
      const cat = DATA.categories[pin.cat];
      const done = window.GTA6_APP && window.GTA6_APP.isDone(pin.id);
      const icon = L.divIcon({
        className: "custom-pin-wrap",
        html: `<div class="custom-pin ${done ? "pin-done" : ""}" style="background:${cat.color}"><span>${done ? "✓" : cat.icon}</span></div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -30]
      });

      const marker = L.marker(toLatLng(pin.x, pin.y), { icon })
        .addTo(pinLayer)
        .bindPopup(() => buildPopupHtml(pin), { maxWidth: 310 });

      marker.on("click", () => {
        selectedPinId = pin.id;
        highlightSidebarItem(pin.id);
      });

      markersById[pin.id] = marker;
    });

    if (listEl) {
      if (!visiblePins.length) {
        listEl.innerHTML = `<div style="padding:14px;color:var(--muted);font-size:0.85rem;">No hay marcadores que coincidan con tu filtro.</div>`;
        return;
      }
      listEl.innerHTML = visiblePins
        .map((pin) => {
          const cat = DATA.categories[pin.cat];
          const done = window.GTA6_APP && window.GTA6_APP.isDone(pin.id);
          return `
            <button type="button" class="pin-list-item ${pin.id === selectedPinId ? "active" : ""} ${done ? "is-done" : ""}" data-pin-id="${pin.id}">
              <img class="pin-thumb" src="${pin.thumb}" alt="${pin.name}" loading="lazy">
              <div class="pin-meta">
                <div class="pin-meta-title">${done ? "✅ " : ""}${pin.name}</div>
                <div class="pin-meta-sub" style="color:${cat.color}">${cat.icon} ${pin.zone}</div>
              </div>
            </button>
          `;
        })
        .join("");

      listEl.querySelectorAll(".pin-list-item").forEach((btn) => {
        btn.addEventListener("click", () => focusPin(btn.dataset.pinId, false));
      });
    }
  }

  function highlightSidebarItem(pinId) {
    document.querySelectorAll(".pin-list-item").forEach((el) => {
      el.classList.toggle("active", el.dataset.pinId === pinId);
    });
  }

  function focusPin(pinId, scrollToMap = true) {
    const pin = DATA.pins.find((p) => p.id === pinId);
    if (!pin || !map) return;

    // Ensure its category filter is active
    if (!activeCats.has(pin.cat)) {
      activeCats.add(pin.cat);
      const chip = document.querySelector(`.filter-chip[data-cat="${pin.cat}"]`);
      if (chip) chip.classList.add("active");
      renderPins();
    }

    selectedPinId = pin.id;
    highlightSidebarItem(pin.id);

    if (scrollToMap) {
      const sec = document.getElementById("mapa");
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    map.flyTo(toLatLng(pin.x, pin.y), 1.0, { duration: 0.85 });
    setTimeout(() => {
      const m = markersById[pin.id];
      if (m) m.openPopup();
    }, 350);
  }

  function bindControls() {
    const searchEl = document.getElementById("map-search");
    if (searchEl) {
      searchEl.addEventListener("input", (e) => {
        searchQuery = e.target.value.trim();
        renderPins();
      });
    }

    const resetBtn = document.getElementById("btn-map-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        map.fitBounds([[0, 0], [H, W]]);
      });
    }

    const zonesBtn = document.getElementById("btn-map-zones");
    if (zonesBtn) {
      zonesBtn.addEventListener("click", () => {
        showZones = !showZones;
        zonesBtn.classList.toggle("active", showZones);
        if (showZones) map.addLayer(zoneLayer);
        else map.removeLayer(zoneLayer);
      });
    }

    const fsBtn = document.getElementById("btn-map-fullscreen");
    if (fsBtn) {
      fsBtn.addEventListener("click", () => {
        const shell = document.getElementById("map-shell");
        if (!shell) return;
        const isFs = shell.classList.toggle("is-fullscreen");
        fsBtn.classList.toggle("active", isFs);
        fsBtn.textContent = isFs ? "✕ Salir pantalla completa" : "⛶ Pantalla completa";
        setTimeout(() => map.invalidateSize(), 120);
      });
    }

    const coordBtn = document.getElementById("btn-map-coords");
    if (coordBtn) {
      coordBtn.addEventListener("click", () => {
        coordMode = !coordMode;
        coordBtn.classList.toggle("active", coordMode);
        const toast = document.getElementById("coord-toast");
        if (toast) {
          toast.textContent = "Modo Coordenadas activo: haz clic en cualquier punto del mapa HD.";
          toast.classList.toggle("show", coordMode);
        }
      });
    }
  }

  return {
    init,
    renderPins,
    focusPin
  };
})();
