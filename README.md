# GTASixGuias — Mapa Live HD de Leonida y Guías de GTA 6

Portal web interactivo alojado en **GitHub Pages** con un **mapa live Ultra-HD por teselas multi-zoom (`1024×1024 px` por tesela, nítido hasta Zoom 7 a nivel de edificios y garajes, modo Día/Noche)** y tutoriales paso a paso ilustrados con capturas reales en **1080p** (WebP optimizado).

- **Web en vivo (GitHub Pages):** `https://proartixproxy-boop.github.io/GTASixGuias/`
- **Atribución del mapa base:** Teselas Ultra-HD y coordenadas base de [Open GTA 6 Map (fbritoferreira)](https://github.com/fbritoferreira/gta6), licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Contenido incluido (v2.0)
- **Diseño editorial limpio sin amontonamiento:** 3 vistas separadas (*Catálogo de Guías*, *Guía Paso a Paso interactiva* y *Mapa completo de Leonida*).
- **Guías paso a paso interactivas:** selector de pasos (`Paso 1 de N`) con navegación anterior/siguiente y opción de vista completa.
- **Botón flotante de Mapa (abajo a la derecha dentro de cada guía):** abre un popup limpio con el **Mapa Live Ultra-HD** ya centrado en el edificio exacto (`Zoom 5.5` ampliable a `7.0` sin desenfoque, modo Noche/Día) + **carrusel de capturas descriptivas** (*Mapa 3D*, *Puerta de entrada*, *Ruta de acceso*, *Interior*, etc.).
- **55 capturas reales en 1080p (WebP) 100% libres de marcas de agua.**
- **4 Coches Blindados / Resistentes** (*Devil's Rope Gauntlet*, *Bourbon Windsor*, *Tsunami Zorrusso*, *Gunrunner Kamacho*).
- **5 Coches Especiales y Secretos** con fichas WAiNK y estadísticas oficiales:
  1. **Truffade Andrew Node's Thrax** (*Starfish Island* — El más rápido: Vel `9.3`, misión No Flusher código `855-4013`, `$70,000`)
  2. **Maibatsu '97 Penumbra FF (Tributo Paul Walker)** (*Rialto Islands* — sin localizador, `$6,750` o gratis en Cap. 2)
  3. **Progen Royal Ruby Emerus** (*Rialto Islands* — abierto y sin localizador, `$29,900` / venta `$33,000`)
  4. **Progen Purple Drank Emerus** (*Waxman Island* — en contenedor abierto y sin localizador, `$29,900`)
  5. **Annis Drifter Elegy** (*Circuito de Port Gellhorn* — preparación drift, `$14,250`)
- **Armas Únicas y Botín de Operaciones Ilegales:** Fusil **GRX-556**, Pistola **San4San K17**, Reloj **Crowex Octane 'Midas'** y Cajas Fuertes de Balsero (`9256`) y Sound4Sound Studio.
- **Guía de Mecánicas Esenciales:** App **WAiNK**, **Clonador de Llaves (`key_cloner_v1.6.9`)**, talleres **Pay 'N' Spray** y truco de transporte contra localizadores avanzados.

## Cómo añadir nuevos coches, armas o guías
1. Abre la web, activa el botón **🎯 Coords** en el mapa HD y haz clic en la ubicación exacta para copiar `x, y`.
2. Guarda las capturas optimizadas en `assets/img/`.
3. Añade el marcador en `pins` y su tutorial en `guides` dentro de `js/data.js`.
4. Haz `git push` a `main` y GitHub Pages actualizará la web automáticamente.
