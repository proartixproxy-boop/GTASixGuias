# GTASixGuias — Mapa Live Ultra-HD de Leonida y Guías de GTA 6

Portal web interactivo alojado en **GitHub Pages** con un **mapa live Ultra-HD por teselas multi-zoom (`1024×1024 px` por tesela, nítido hasta Zoom 7 a nivel de edificios y garajes, modo Día/Noche)** y tutoriales paso a paso organizados por categorías con **128 capturas reales en 1080p** (WebP optimizado, **100% libres de marcas de agua**).

- **Web en vivo (GitHub Pages):** `https://proartixproxy-boop.github.io/GTASixGuias/`
- **Atribución del mapa base:** Teselas Ultra-HD y coordenadas base de [Open GTA 6 Map (fbritoferreira)](https://github.com/fbritoferreira/gta6), licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Contenido organizado (v3.0 — 23 guías · 6 categorías · 48 pines)

- **Diseño editorial limpio y organizado:** catálogo agrupado automáticamente por categorías con contadores, buscador instantáneo (por coche, arma, zona o código), filtro *Solo pendientes*, cabecera auto-ocultable al bajar y guías relacionadas al final de cada tutorial.
- **Guías paso a paso interactivas:** selector de pasos (`Paso 1 de N`) con modo *Paso a paso* o *Ver todos*, tabla rápida de códigos fijos y progreso guardado localmente.
- **Botón flotante de Mapa (abajo a la derecha dentro de cada guía):** abre un popup con el **Mapa Live Ultra-HD** centrado en el edificio exacto (`Zoom 5.5` ampliable a `7.0`, modo Noche/Día) + **carrusel 16:9 de capturas descriptivas** con deslizamiento táctil y visor 1080p.
- **Mapa completo de Leonida organizado:** panel lateral agrupado por categorías con contadores, filtro *Pendientes*, buscador y herramienta **🎯 Coords**.

### Categorías incluidas
1. **⭐ Coches Especiales (10 guías):** *Truffade Andrew Node's Thrax*, *Maibatsu '97 Penumbra FF (Tributo Paul Walker)*, *Progen Royal Ruby Emerus*, *Progen Purple Drank Emerus*, *Annis Drifter Elegy*, *Pegassi Charred Toros (Donk)*, *Bravado Copperheads Gauntlet*, *Vapid Brimstone Golfer (Hot Rod)*, *Maibatsu Royal Sanchez* y *Declasse Caliente Picador (Puzle Bulldozer)*.
2. **🛡️ Coches Blindados (4 guías):** *Bravado Devil's Rope Gauntlet*, *Buckingham Bourbon Windsor*, *Granforma Tsunami Zorrusso* y *Canis Gunrunner Kamacho*.
3. **🪖 Vehículos Militares y Base (2 guías):** *Base Militar Mile Zero* (salto sureste, Tanque Rhino, Caza P-996 Lazer, truco del Buckingham Valkyrie) y *Búnkeres del Presidente Russo + Tanque Secreto Hauners Ridgway* (códigos `010317`, `2975`, `085355` + fusil *Cold War 556*).
4. **🔫 Armas Únicas (4 guías):** *GRX-556 + San4San K17 + Crowex 'Midas'*, *Black Eagle Import M306 TMR + Kalinga .50* (puzle carretilla + códigos `789987`/`031462`), *Cockroach Xtreme 556 + GLR40* y *3 Armas Secretas* (*Couch Potato .357*, *Stoner K17 MCD* + caja `4242` y *Double Cross Vatra* submarino).
5. **🔐 Cajas Fuertes y Atracos (2 guías):** *Atraco a Cámaras Acorazadas Fleeca (Sin Yasmani)* y *Códigos Fijos de Cajas Fuertes* (*Brooks Boatworks `6823`*, *La Cascara `6969`* y tabla completa con 12 ubicaciones verificadas).
6. **🔧 Talleres y Mecánicas (1 guía):** App *WAiNK*, *Clonador de Llaves (`key_cloner_v1.6.9`)*, talleres *Pay 'N' Spray* y truco contra localizadores avanzados.

## Cómo añadir nuevo contenido
1. Abre la web, activa **🎯 Coords** en el mapa HD y haz clic en el edificio exacto para copiar `x, y`.
2. Guarda las capturas 1080p sin marcas de agua en `assets/img/`.
3. Añade el marcador en `pins` y su tutorial en `guides` dentro de `js/data.js`.
4. Haz `git push` a `main` y GitHub Pages actualizará la web automáticamente.
