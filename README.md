# GTASixGuias — Mapa Live HD de Leonida y Guías de GTA 6

Portal web interactivo alojado en **GitHub Pages** con un **mapa live Ultra-HD por teselas multi-zoom (`1024×1024 px` por tesela, nítido hasta Zoom 7 a nivel de edificios y garajes, modo Día/Noche)** y tutoriales paso a paso ilustrados con capturas reales en **1080p** (WebP optimizado).

- **Web en vivo (GitHub Pages):** `https://proartixproxy-boop.github.io/GTASixGuias/`
- **Atribución del mapa base:** Teselas Ultra-HD y coordenadas base de [Open GTA 6 Map (fbritoferreira)](https://github.com/fbritoferreira/gta6), licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Contenido incluido (v1.0)
- **Mapa Live HD interactivo (Leaflet.js):** zoom suave, filtros por categoría (*Coches Blindados*, *Armas Únicas*, *Cajas Fuertes y Botín*, *Talleres y Mecánicas*), buscador en tiempo real, pantalla completa, etiquetas de zonas y modo **🎯 Coords** para obtener coordenadas píxel exactas al añadir nuevos puntos.
- **4 Coches Blindados / Resistentes** con mapas regionales, zooms 3D del juego, entradas de infiltración, estadísticas oficiales de Pay 'N' Spray y pruebas balísticas:
  1. **Bravado Devil's Rope Gauntlet** (*Hog Stars Garage*, Ambrosia — `$8,500`)
  2. **Buckingham Bourbon Windsor** (*Sound4Sound Studio*, Stockyard — `$9,500`)
  3. **Granforma Tsunami Zorrusso** (*Palladia Lane*, Peacock Estates — `$87,400`)
  4. **Canis Gunrunner Kamacho** (*Leonida Carrier Warehouse*, Balsero — `$6,700`)
- **Armas Únicas y Botín de Operaciones Ilegales:** Fusil **GRX-556**, Pistola **San4San K17**, Reloj **Crowex Octane 'Midas'** y Cajas Fuertes de Balsero (`9256`) y Sound4Sound Studio.
- **Guía de Mecánicas Esenciales:** App **WAiNK**, **Clonador de Llaves (`key_cloner_v1.6.9`)**, talleres **Pay 'N' Spray** y truco de transporte contra localizadores avanzados.

## Cómo añadir nuevos coches, armas o guías
1. Abre la web, activa el botón **🎯 Coords** en el mapa HD y haz clic en la ubicación exacta para copiar `x, y`.
2. Guarda las capturas optimizadas en `assets/img/`.
3. Añade el marcador en `pins` y su tutorial en `guides` dentro de `js/data.js`.
4. Haz `git push` a `main` y GitHub Pages actualizará la web automáticamente.
