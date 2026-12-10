/* =========================================================
   GTASixGuias — Base de datos modular v2.0
   Mapa Ultra-HD por teselas 1024px (Open GTA 6 Map, CC BY 4.0)
   Todas las capturas 1080p libres de marcas de agua.
   ========================================================= */

window.GTA6_DATA = {
  map: {
    tileBase: "https://fbritoferreira.github.io/gta6",
    defaultStyle: "night",
    styles: {
      night: { label: "🌙 Noche", bg: "#09182c" },
      day:   { label: "☀️ Día",   bg: "#015a90" }
    },
    bounds: { minX: 160, minY: 160, maxX: 832, maxY: 800 },
    minZoom: -0.5,
    maxZoom: 7,
    maxNativeZoom: 5,
    focusZoom: 5.5
  },

  categories: {
    coches:     { label: "Coches Blindados",      icon: "🛡️", color: "#e11d74" },
    especiales: { label: "Coches Especiales",     icon: "⭐", color: "#fb7185" },
    armas:      { label: "Armas Únicas",          icon: "🔫", color: "#38bdf8" },
    botin:      { label: "Cajas Fuertes y Botín", icon: "💰", color: "#f59e0b" },
    mecanicas:  { label: "Talleres y Mecánicas",  icon: "🔧", color: "#a78bfa" }
  },

  zones: [
    { name: "Mount Kalaga",       x: 404.8, y: 312.9 },
    { name: "Lake Leonida",       x: 450.3, y: 364.1 },
    { name: "Port Gellhorn",      x: 305.8, y: 379.8 },
    { name: "Ambrosia",           x: 415.8, y: 380.8 },
    { name: "Waning Sands",       x: 503.1, y: 387.4 },
    { name: "Belville",           x: 487.9, y: 423.2 },
    { name: "Leaf Links",         x: 534.3, y: 440.3 },
    { name: "Stockyard",          x: 497.0, y: 458.3 },
    { name: "Ocean Beach",        x: 569.4, y: 476.0 },
    { name: "Balsero",            x: 441.6, y: 484.6 },
    { name: "Downtown Vice City", x: 496.4, y: 495.3 },
    { name: "Rialto Islands",     x: 528.5, y: 470.0 },
    { name: "Waxman Island",      x: 516.0, y: 503.0 },
    { name: "Starfish Island",    x: 540.3, y: 491.3 },
    { name: "VCIA (Aeropuerto)",  x: 437.8, y: 536.2 },
    { name: "Peacock Estates",    x: 477.5, y: 592.0 },
    { name: "Hamlet",             x: 421.4, y: 610.6 },
    { name: "Watson Bay",         x: 358.9, y: 619.5 },
    { name: "Grassrivers",        x: 428.5, y: 660.6 },
    { name: "Key Lento",          x: 437.0, y: 700.4 }
  ],

  pins: [
    {
      id: "gauntlet",
      guideId: "devils-rope-gauntlet",
      cat: "coches",
      name: "Bravado Devil's Rope Gauntlet",
      zone: "Hog Stars Garage · Acacia St, Ambrosia",
      x: 425.4,
      y: 384.6,
      trackable: true,
      price: "$8,500 registro",
      shortDesc: "Muscle car con cristales laminados antibalas y gran carrocería dentro del taller Hog Stars.",
      thumb: "./assets/img/06_gauntlet_stats_registro.webp"
    },
    {
      id: "windsor",
      guideId: "bourbon-windsor",
      cat: "coches",
      name: "Buckingham Bourbon Windsor",
      zone: "Sound4Sound Studio · Stockyard (Vice City)",
      x: 499.4,
      y: 451.7,
      trackable: true,
      price: "$9,500 registro",
      shortDesc: "Descapotable de lujo con cristales antibalas y resistencia 4.7. Sin localizador; cierra la capota.",
      thumb: "./assets/img/13_windsor_stats_taller.webp"
    },
    {
      id: "zorrusso",
      guideId: "tsunami-zorrusso",
      cat: "coches",
      name: "Granforma Tsunami Zorrusso",
      zone: "Mansión Palladia Lane · Peacock Estates",
      x: 479.3,
      y: 595.6,
      trackable: true,
      price: "$87,400 registro",
      shortDesc: "Superdeportivo élite (Vel 8.6) con neumáticos 100% antibalas en el garaje privado de Gil.",
      thumb: "./assets/img/18_zorrusso_interior_garaje.webp"
    },
    {
      id: "kamacho",
      guideId: "gunrunner-kamacho",
      cat: "coches",
      name: "Canis Gunrunner Kamacho",
      zone: "Leonida Carrier Warehouse · Balsero",
      x: 439.8,
      y: 490.8,
      trackable: true,
      price: "$6,700 registro",
      shortDesc: "Todoterreno táctico 4x4 blindado con camuflaje hexagonal en la bahía sureste del almacén.",
      thumb: "./assets/img/24_kamacho_vehiculo_garaje.webp"
    },
    {
      id: "thrax-node",
      guideId: "andrew-nodes-thrax",
      cat: "especiales",
      name: "Truffade Andrew Node's Thrax",
      zone: "1115 Sabal Circle · Starfish Island",
      x: 537.8,
      y: 498.6,
      trackable: true,
      price: "$70,000 registro",
      shortDesc: "El hiperdeportivo más rápido de GTA 6 (Vel 9.3). Desbloqueable mediante la misión secreta No Flusher.",
      thumb: "./assets/img/54_thrax_stats_taller.webp"
    },
    {
      id: "penumbra-walker",
      guideId: "penumbra-paul-walker",
      cat: "especiales",
      name: "Maibatsu '97 Penumbra FF (Paul Walker)",
      zone: "Neptune Circle · Rialto Islands",
      x: 529.5,
      y: 472.0,
      trackable: true,
      price: "$6,750 (o Gratis Cap. 2)",
      shortDesc: "Icónico tributo al Eclipse verde de Fast & Furious sin localizador. Entra por la puerta lateral del garaje.",
      thumb: "./assets/img/39_penumbra_garaje_ficha.webp"
    },
    {
      id: "royal-ruby-emerus",
      guideId: "royal-ruby-emerus",
      cat: "especiales",
      name: "Progen Royal Ruby Emerus",
      zone: "Mansión narco · Rialto Islands",
      x: 527.9,
      y: 474.1,
      trackable: true,
      price: "$29,900 registro",
      shortDesc: "Superdeportivo Ultra-Luxe rojo sangre abierto y sin localizador (Venta: $33,000).",
      thumb: "./assets/img/36_emerus_exterior.webp"
    },
    {
      id: "purple-drank-emerus",
      guideId: "purple-drank-emerus",
      cat: "especiales",
      name: "Progen Purple Drank Emerus",
      zone: "Chatfield Storage & Logistics · Waxman Island",
      x: 515.2,
      y: 500.6,
      trackable: true,
      price: "$29,900 registro",
      shortDesc: "Variante morada Ultra-Luxe oculta en un contenedor abierto, sin alarma ni localizador (Venta: $32,725).",
      thumb: "./assets/img/44_purple_emerus_exterior.webp"
    },
    {
      id: "drifter-elegy",
      guideId: "annis-drifter-elegy",
      cat: "especiales",
      name: "Annis Drifter Elegy",
      zone: "Quick Fix Autocare · Circuito de Port Gellhorn",
      x: 301.38,
      y: 433.91,
      trackable: true,
      price: "$14,250 registro",
      shortDesc: "Skyline preparado de serie para drift dentro del taller del circuito, con localizador estándar.",
      thumb: "./assets/img/48_drifter_elegy_drift.webp"
    },
    {
      id: "grx556",
      guideId: "armas-unicas-operaciones",
      cat: "armas",
      name: "Fusil GRX-556 (Arma Única)",
      zone: "Leonida Carrier Warehouse · Balsero",
      x: 439.56,
      y: 489.59,
      trackable: true,
      price: "Gratis (Operación ilegal)",
      shortDesc: "Variante táctica camuflada del Duke 556 en la planta baja del almacén de Balsero.",
      thumb: "./assets/img/25_grx556_caja_arma.webp"
    },
    {
      id: "san4san-k17",
      guideId: "armas-unicas-operaciones",
      cat: "armas",
      name: "Pistola San4San K17 (Arma Única)",
      zone: "Sound4Sound Studio · Stockyard",
      x: 499.81,
      y: 451.97,
      trackable: true,
      price: "Gratis (Operación ilegal)",
      shortDesc: "Pistola exclusiva con camuflaje urbano junto a la caja de EXPLOSIVES en el cuarto trasero.",
      thumb: "./assets/img/30_san4san_k17_pistola.webp"
    },
    {
      id: "crowex-balsero",
      guideId: "armas-unicas-operaciones",
      cat: "botin",
      name: "Reloj Crowex 'Midas' + Caja Fuerte (9256)",
      zone: "Oficinas superiores · Leonida Carrier Warehouse",
      x: 440.0,
      y: 490.0,
      trackable: true,
      price: "Botín de alto valor",
      shortDesc: "Reloj de lujo en el despacho y caja fuerte en la habitación verde contigua (código 9256).",
      thumb: "./assets/img/28_balsero_caja_fuerte.webp"
    },
    {
      id: "safe-sound4sound",
      guideId: "armas-unicas-operaciones",
      cat: "botin",
      name: "Caja Fuerte de Sound4Sound Studio",
      zone: "Cabina de grabación · Stockyard",
      x: 499.8,
      y: 452.4,
      trackable: true,
      price: "Efectivo directo",
      shortDesc: "Caja fuerte dentro de la cabina de grabación iluminada en violeta (se abre directo con dial).",
      thumb: "./assets/img/29_sound4sound_caja_fuerte.webp"
    },
    {
      id: "pns-ambrosia",
      guideId: "mecanicas-robo-registro",
      cat: "mecanicas",
      name: "Pay 'N' Spray — Ambrosia",
      zone: "Ambrosia · A 1 manzana de Hog Stars",
      x: 427.6,
      y: 386.5,
      trackable: false,
      price: "Taller de registro",
      shortDesc: "Taller inmediato al salir de Hog Stars Garage para registrar el Devil's Rope Gauntlet ($8,500).",
      thumb: "./assets/img/06_gauntlet_stats_registro.webp"
    },
    {
      id: "pns-gellhorn",
      guideId: "mecanicas-robo-registro",
      cat: "mecanicas",
      name: "Pay 'N' Spray — Port Gellhorn",
      zone: "Port Gellhorn · Condado de Kelly",
      x: 306.3,
      y: 389.9,
      trackable: false,
      price: "Taller de registro",
      shortDesc: "Taller de referencia en el oeste del Condado de Kelly para reparaciones y registros.",
      thumb: "./assets/img/06_gauntlet_stats_registro.webp"
    },
    {
      id: "pns-stockyard",
      guideId: "mecanicas-robo-registro",
      cat: "mecanicas",
      name: "Pay 'N' Spray — Stockyard",
      zone: "Stockyard · Noroeste de Vice City",
      x: 498.4,
      y: 457.4,
      trackable: false,
      price: "Taller de registro",
      shortDesc: "A pocas manzanas de Sound4Sound Studio para registrar el Buckingham Bourbon Windsor ($9,500).",
      thumb: "./assets/img/13_windsor_stats_taller.webp"
    },
    {
      id: "pns-balsero",
      guideId: "mecanicas-robo-registro",
      cat: "mecanicas",
      name: "Pay 'N' Spray — Balsero",
      zone: "Balsero · Norte de VCIA",
      x: 455.0,
      y: 500.8,
      trackable: false,
      price: "Taller de registro",
      shortDesc: "Taller más cercano al Leonida Carrier Warehouse para registrar el Canis Gunrunner Kamacho ($6,700).",
      thumb: "./assets/img/24_kamacho_vehiculo_garaje.webp"
    },
    {
      id: "pns-hamlet",
      guideId: "mecanicas-robo-registro",
      cat: "mecanicas",
      name: "Pay 'N' Spray — Hamlet",
      zone: "Hamlet · South Vice-Dale County",
      x: 419.6,
      y: 619.6,
      trackable: false,
      price: "Taller de registro",
      shortDesc: "El taller más rápido al salir de Peacock Estates para registrar el Tsunami Zorrusso ($87,400).",
      thumb: "./assets/img/18_zorrusso_interior_garaje.webp"
    },
    {
      id: "pns-waxman",
      guideId: "mecanicas-robo-registro",
      cat: "mecanicas",
      name: "Pay 'N' Spray — Waxman Island",
      zone: "Waxman Island · Vice City",
      x: 516.3,
      y: 502.9,
      trackable: false,
      price: "Taller de registro",
      shortDesc: "A metros del contenedor del Progen Purple Drank Emerus y cerca de Rialto Islands.",
      thumb: "./assets/img/44_purple_emerus_exterior.webp"
    },
    {
      id: "pns-ocean-beach",
      guideId: "mecanicas-robo-registro",
      cat: "mecanicas",
      name: "Pay 'N' Spray — Ocean Beach",
      zone: "Ocean Beach · Vice Beach",
      x: 569.4,
      y: 483.3,
      trackable: false,
      price: "Taller de registro",
      shortDesc: "El taller ideal al cruzar desde Starfish Island para registrar el Truffade Andrew Node's Thrax ($70,000).",
      thumb: "./assets/img/54_thrax_stats_taller.webp"
    },
    {
      id: "key-cloner",
      guideId: "mecanicas-robo-registro",
      cat: "mecanicas",
      name: "Clonador de Llaves (Key Cloner v1.6.9)",
      zone: "Hathaway Apartments Garage · Ocean Beach",
      x: 567.0,
      y: 472.0,
      trackable: true,
      price: "Misión Cap. 3 (Randy)",
      shortDesc: "Completa 'Clonin' Keys, Makin' Gs' en Ocean Beach para abrir superdeportivos sin llave.",
      thumb: "./assets/img/19_zorrusso_stats_registro.webp"
    }
  ],

  guides: [
    {
      id: "devils-rope-gauntlet",
      pinId: "gauntlet",
      relatedPins: ["gauntlet", "pns-ambrosia"],
      cat: "coches",
      badge: "Coche Blindado",
      price: "$8,500 registro",
      title: "Bravado Devil's Rope Gauntlet",
      subtitle: "Muscle Car con cristales laminados antibalas — rápido, resistente y fácil de guardar.",
      location: "Hog Stars Garage · Acacia St, Ambrosia",
      cover: "./assets/img/06_gauntlet_stats_registro.webp",
      summary: "Escondido en el taller motero Hog Stars al suroeste del Lago Leónida. Cristales laminados antibalas sin localizador avanzado obligatorio.",
      facts: [
        { k: "Protección", v: "Cristales antibalas + chasis" },
        { k: "Registro", v: "$8,500" },
        { k: "Localizador", v: "Sin rastreador avanzado" },
        { k: "Zona", v: "Ambrosia (Acacia St)" }
      ],
      stats: [
        { label: "Velocidad", val: 8.3 },
        { label: "Aceleración", val: 8.3 },
        { label: "Manejo asfalto", val: 6.4 },
        { label: "Todoterreno", val: 2.9 },
        { label: "Resistencia", val: 3.5 }
      ],
      tip: "<strong>Consejo importante:</strong> asegúrate de llevar las <strong>ventanillas subidas</strong> desde el menú del vehículo antes de un tiroteo y no cambies cristales ni ruedas en el taller para no perder el blindaje de serie.",
      carousel: [
        { role: "🗺️ Mapa regional", img: "./assets/img/01_gauntlet_mapa_regional.webp", cap: "Ubicación de Hog Stars Garage en Ambrosia, al suroeste del Lago Leónida." },
        { role: "📍 Mapa 3D exacto", img: "./assets/img/02_gauntlet_mapa_exacto.webp", cap: "Edificio exacto del taller en Acacia St, detrás de Big Joe's Car Wash." },
        { role: "🚪 Puerta de entrada", img: "./assets/img/03_gauntlet_fachada_hog_stars.webp", cap: "Fachada reconocible con el cartel HOG STARS, bandera de EE. UU. y motos fuera." },
        { role: "🏢 Nave interior", img: "./assets/img/04_gauntlet_tejado_tragaluz.webp", cap: "Acceso al interior del taller donde aguarda el vehículo de la banda." },
        { role: "🚗 Vehículo aparcado", img: "./assets/img/05_gauntlet_interior_taller.webp", cap: "El Devil's Rope Gauntlet estacionado en el centro mirando al portón de salida." },
        { role: "🛡️ Prueba en combate", img: "./assets/img/07_gauntlet_prueba_balas.webp", cap: "Resistencia real bajo disparos directos de la policía." }
      ],
      steps: [
        {
          short: "Mapa",
          title: "Dirígete a Hog Stars Garage en Ambrosia",
          text: "Abre el mapa y fija rumbo a Ambrosia (Condado de Kelly, justo al suroeste del Lago Leónida). El taller de la banda motera Final Chapter está en Acacia St, justo detrás de Big Joe's Car Wash y a una manzana del Pay 'N' Spray de Ambrosia.",
          img: "./assets/img/01_gauntlet_mapa_regional.webp",
          cap: "Ubicación exacta de Hog Stars Garage en Ambrosia."
        },
        {
          short: "Fachada",
          title: "Reconoce la entrada y prepara el acceso",
          text: "Verás la fachada baja con el cartel 'HOG STARS', una gran bandera estadounidense y dos contenedores verdes a la izquierda. Puedes colarte rodeando el edificio y subiendo al tejado por el contenedor para caer por el tragaluz abierto, o entrar despejando la entrada.",
          img: "./assets/img/03_gauntlet_fachada_hog_stars.webp",
          cap: "Fachada exterior de Hog Stars Garage con los contenedores junto al muro."
        },
        {
          short: "Interior",
          title: "Localiza el Devil's Rope Gauntlet en el taller",
          text: "Justo en el centro de la nave, debajo de los tragaluces del techo, encontrarás el muscle car oscuro con pintura de alambre de púas naranja mirando directamente hacia la salida principal.",
          img: "./assets/img/05_gauntlet_interior_taller.webp",
          cap: "El Bravado Devil's Rope Gauntlet dentro del taller."
        },
        {
          short: "Escape y registro",
          title: "Sube las ventanillas, escapa y regístralo por $8,500",
          text: "Acelera recto por el portón abierto, despista a los moteros y llévalo al Pay 'N' Spray de Ambrosia (o Port Gellhorn) para registrarlo definitivamente por $8,500. Recuerda mantener las ventanillas subidas en tiroteos.",
          img: "./assets/img/07_gauntlet_prueba_balas.webp",
          cap: "Con las ventanillas subidas resiste fuego directo en persecuciones."
        }
      ]
    },

    {
      id: "bourbon-windsor",
      pinId: "windsor",
      relatedPins: ["windsor", "san4san-k17", "safe-sound4sound", "pns-stockyard"],
      cat: "coches",
      badge: "Coche Blindado",
      price: "$9,500 registro",
      title: "Buckingham Bourbon Windsor",
      subtitle: "Descapotable de lujo con resistencia estructural 4.7 y sin localizador.",
      location: "Sound4Sound Studio · Stockyard (Vice City)",
      cover: "./assets/img/13_windsor_stats_taller.webp",
      summary: "Aparcado dentro del plató fotográfico de Sound4Sound bajo el cruce elevado de autopistas de Stockyard. Sin localizador y $22,150 de valor de venta.",
      facts: [
        { k: "Protección", v: "Cristales antibalas · Res. 4.7" },
        { k: "Registro / Venta", v: "$9,500 / $22,150" },
        { k: "Localizador", v: "NINGUNO (Sin llave)" },
        { k: "Zona", v: "Stockyard, Vice City" }
      ],
      stats: [
        { label: "Velocidad", val: 7.3 },
        { label: "Aceleración", val: 7.3 },
        { label: "Manejo asfalto", val: 4.0 },
        { label: "Todoterreno", val: 4.6 },
        { label: "Resistencia", val: 4.7 }
      ],
      tip: "<strong>Paso obligatorio:</strong> el coche aparece descapotado. En cuanto subas, abre el menú <strong>VEHÍCULO → TOLDO CONVERTIBLE → CERRAR TOLDO (X)</strong> para cubrir la parte trasera.",
      carousel: [
        { role: "🗺️ Mapa regional", img: "./assets/img/08_windsor_mapa_regional.webp", cap: "Distrito de Stockyard al noroeste de Vice City (Condado de Vice-Dale)." },
        { role: "📍 Mapa 3D exacto", img: "./assets/img/09_windsor_mapa_exacto.webp", cap: "Sound4Sound Studio justo debajo del gran nudo de autopistas elevadas." },
        { role: "🚪 Puerta de entrada", img: "./assets/img/10_windsor_entrada_estudio.webp", cap: "Verja metálica negra del recinto junto al mural amarillo y rojo." },
        { role: "📸 Plató fotográfico", img: "./assets/img/11_windsor_plato_foto.webp", cap: "El Buckingham Bourbon Windsor dorado/naranja bajo los focos del plató." },
        { role: "⚙️ Menú toldo y ficha", img: "./assets/img/12_windsor_menu_toldo_ficha.webp", cap: "Opción CERRAR TOLDO y ficha oficial confirmando LOCALIZADOR: NINGUNO." },
        { role: "🚗 Exterior listo", img: "./assets/img/13_windsor_stats_taller.webp", cap: "Vista en calle con la capota subida camino al Pay 'N' Spray." }
      ],
      steps: [
        {
          short: "Mapa",
          title: "Localiza Sound4Sound Studio bajo las autopistas de Stockyard",
          text: "Conduce al extremo noroeste de Vice City, justo debajo del enorme cruce elevado de autopistas en Stockyard. El estudio de la banda San4San ocupa la nave situada inmediatamente al sur de las rampas.",
          img: "./assets/img/09_windsor_mapa_exacto.webp",
          cap: "Ubicación 3D exacta de Sound4Sound Studio."
        },
        {
          short: "Entrada",
          title: "Infiltra el recinto por la verja o el acceso lateral",
          text: "Reconocerás la entrada por la verja metálica negra bajo los pilares del puente y el gran mural amarillo y rojo a la derecha. Puedes entrar en sigilo por las puertas dobles del lateral oeste o despejar a los guardias de San4San.",
          img: "./assets/img/10_windsor_entrada_estudio.webp",
          cap: "Puerta exterior del recinto Sound4Sound Studio."
        },
        {
          short: "Plató",
          title: "Encuentra el coche en el plató fotográfico",
          text: "Accede a la gran sala con fondo blanco infinito y focos profesionales en el ala noroeste del edificio: allí está estacionado el Buckingham Bourbon Windsor naranja nacarado con llantas doradas.",
          img: "./assets/img/11_windsor_plato_foto.webp",
          cap: "El Buckingham Bourbon Windsor dentro del plató fotográfico."
        },
        {
          short: "Capota y registro",
          title: "Cierra el toldo convertible y regístralo en Stockyard",
          text: "Antes de salir, entra en VEHÍCULO → TOLDO CONVERTIBLE y pulsa X (CERRAR TOLDO). No lleva localizador, así que atraviesa la verja y llévalo al Pay 'N' Spray de Stockyard (a unas manzanas) para registrarlo por $9,500.",
          img: "./assets/img/12_windsor_menu_toldo_ficha.webp",
          cap: "Cierre de capota y ficha oficial: sin localizador y $9,500 de registro."
        }
      ]
    },

    {
      id: "tsunami-zorrusso",
      pinId: "zorrusso",
      relatedPins: ["zorrusso", "pns-hamlet", "key-cloner"],
      cat: "coches",
      badge: "Coche Blindado",
      price: "$87,400 registro",
      title: "Granforma Tsunami Zorrusso",
      subtitle: "Superdeportivo élite (Vel 8.6) con neumáticos 100% antibalas.",
      location: "Mansión en Palladia Lane · Peacock Estates",
      cover: "./assets/img/18_zorrusso_interior_garaje.webp",
      summary: "Oculto tras la puerta marrón del garaje privado de Gil en Peacock Estates. Ruedas indestructibles a tiros y rendimiento de superdeportivo.",
      facts: [
        { k: "Protección", v: "Neumáticos 100% antibalas" },
        { k: "Registro", v: "$87,400 (Pay 'N' Spray Hamlet)" },
        { k: "Herramienta", v: "Key Cloner (Cap. 3)" },
        { k: "Zona", v: "Peacock Estates (Sur)" }
      ],
      stats: [
        { label: "Velocidad", val: 8.6 },
        { label: "Aceleración", val: 8.6 },
        { label: "Manejo asfalto", val: 7.3 },
        { label: "Todoterreno", val: 3.7 },
        { label: "Resistencia", val: 4.0 }
      ],
      tip: "<strong>Aclaración clave:</strong> sus <strong>neumáticos no pinchan jamás a tiros</strong>, aunque las ventanillas laterales sí acaban cediendo tras varios impactos. Lleva $87,400 preparados para registrarlo en Hamlet.",
      carousel: [
        { role: "🗺️ Mapa regional", img: "./assets/img/14_zorrusso_mapa_regional.webp", cap: "Islas de Peacock Estates en el sur de Vice-Dale, al este de Hamlet." },
        { role: "📍 Mapa 3D exacto", img: "./assets/img/15_zorrusso_mapa_exacto.webp", cap: "Penúltima mansión del extremo sur en la isla este (Palladia Lane)." },
        { role: "🚪 Verja de entrada", img: "./assets/img/16_zorrusso_entrada_mansion.webp", cap: "Fachada crema con torreón de dos arcos y verja negra que debes saltar." },
        { role: "🔓 Puerta del garaje", img: "./assets/img/17_zorrusso_forzar_garaje.webp", cap: "Portón marrón del garaje en el lateral izquierdo (forzar con stick R)." },
        { role: "🚗 Coche en el interior", img: "./assets/img/18_zorrusso_interior_garaje.webp", cap: "Granforma Tsunami Zorrusso azul aparcado junto a la mesa de billar." },
        { role: "🔑 Clonador de llaves", img: "./assets/img/19_zorrusso_stats_registro.webp", cap: "Puerta del conductor con opción de forzar/clonar llave." }
      ],
      steps: [
        {
          short: "Mapa",
          title: "Cruza a la isla este de Peacock Estates",
          text: "Dirígete al sur de Vice City (al este de Hamlet) y cruza el puente hacia las islas privadas de Peacock Estates. Sigue Palladia Lane casi hasta el extremo sur de la isla oriental.",
          img: "./assets/img/15_zorrusso_mapa_exacto.webp",
          cap: "Ubicación 3D exacta de la mansión en la isla este de Peacock Estates."
        },
        {
          short: "Verja",
          title: "Salta la verja negra de la mansión",
          text: "Identifica la propiedad por su fachada color crema, su torreón mediterráneo con dos arcos y la verja negra entre columnas con faroles. Trepa por encima de la verja para entrar al patio.",
          img: "./assets/img/16_zorrusso_entrada_mansion.webp",
          cap: "Fachada exterior y verja de entrada de la mansión."
        },
        {
          short: "Garaje",
          title: "Fuerza la puerta marrón del garaje",
          text: "Acércate al portón marrón situado a la izquierda de la casa, agáchate y gira el stick derecho (R) hasta liberar el pestillo para levantar la puerta del garaje.",
          img: "./assets/img/17_zorrusso_forzar_garaje.webp",
          cap: "Minijuego para desbloquear la puerta marrón del garaje."
        },
        {
          short: "Clonar y registrar",
          title: "Usa el Clonador de Llaves y regístralo en Hamlet",
          text: "Sube al superdeportivo azul (usa el Clonador de Llaves si está bloqueado y el truco de viaje rápido de Jason y Lucía si salta localizador avanzado) y condúcelo al Pay 'N' Spray de Hamlet para registrarlo por $87,400.",
          img: "./assets/img/18_zorrusso_interior_garaje.webp",
          cap: "El Granforma Tsunami Zorrusso dentro del garaje de la mansión."
        }
      ]
    },

    {
      id: "gunrunner-kamacho",
      pinId: "kamacho",
      relatedPins: ["kamacho", "grx556", "crowex-balsero", "pns-balsero"],
      cat: "coches",
      badge: "Coche Blindado",
      price: "$6,700 registro",
      title: "Canis Gunrunner Kamacho",
      subtitle: "Todoterreno táctico 4x4 blindado con camuflaje hexagonal.",
      location: "Leonida Carrier Warehouse · Balsero (norte de VCIA)",
      cover: "./assets/img/24_kamacho_vehiculo_garaje.webp",
      summary: "Vehículo militarizado dentro de la operación ilegal Leonida Carrier Warehouse. Ideal para tiroteos y terreno difícil por solo $6,700 de registro.",
      facts: [
        { k: "Protección", v: "Chasis 4x4 blindado militar" },
        { k: "Registro / Venta", v: "$6,700 / ~$16,140" },
        { k: "Actividad", v: "Robbery Opportunity" },
        { k: "Botín extra", v: "GRX-556 + Reloj + Caja 9256" }
      ],
      stats: null,
      tip: "<strong>Aprovecha la visita:</strong> en este mismo almacén también están el fusil único <strong>GRX-556</strong>, el reloj <strong>Crowex Octane 'Midas'</strong> y la <strong>caja fuerte (código 9256)</strong>.",
      carousel: [
        { role: "🗺️ Mapa regional", img: "./assets/img/21_kamacho_mapa_regional.webp", cap: "Zona industrial de Balsero, justo al norte de las pistas del aeropuerto VCIA." },
        { role: "📍 Mapa exacto", img: "./assets/img/22_kamacho_mapa_exacto.webp", cap: "Marcador de oportunidad de robo en el Leonida Carrier Warehouse." },
        { role: "🪜 Escalera exterior", img: "./assets/img/31_kamacho_escalera_exterior.webp", cap: "Escalera metálica en el muro blanco exterior para subir a la azotea." },
        { role: "🚪 Escotilla del tejado", img: "./assets/img/23_kamacho_escotilla_tejado.webp", cap: "Escotilla blanca abierta en el tejado que da acceso a las oficinas." },
        { role: "🚗 Bahía sureste", img: "./assets/img/24_kamacho_vehiculo_garaje.webp", cap: "El Canis Gunrunner Kamacho aparcado frente al portón abierto de salida." }
      ],
      steps: [
        {
          short: "Mapa",
          title: "Ve al Leonida Carrier Warehouse en Balsero",
          text: "Conduce a la zona industrial de Balsero, justo al norte del Aeropuerto Internacional de Vice City (VCIA). En el mapa aparecerá el icono amarillo de oportunidad de robo ('There were gunshots coming from this warehouse').",
          img: "./assets/img/22_kamacho_mapa_exacto.webp",
          cap: "Ubicación exacta del Leonida Carrier Warehouse en Balsero."
        },
        {
          short: "Escalera",
          title: "Sube a la azotea por la escalera exterior",
          text: "Rodea el lateral de la nave blanca evitando el patio principal hasta encontrar la escalera metálica con jaula de seguridad pegada a la pared y sube al tejado.",
          img: "./assets/img/31_kamacho_escalera_exterior.webp",
          cap: "Escalera lateral exterior hacia el tejado del almacén."
        },
        {
          short: "Escotilla",
          title: "Entra por la escotilla abierta del tejado",
          text: "Cruza la azotea hasta la escotilla blanca abierta con escalerilla interior. Al bajar caerás directamente en la zona de oficinas con ventaja sobre los traficantes armados.",
          img: "./assets/img/23_kamacho_escotilla_tejado.webp",
          cap: "Escotilla abierta en el techo del almacén."
        },
        {
          short: "Vehículo",
          title: "Despeja la nave y saca el Kamacho por el portón sureste",
          text: "Elimina a los guardias de la planta baja (recoge el GRX-556 y el botín superior si quieres) y ve a la bahía sureste. Sube al Canis Gunrunner Kamacho, sal por el portón abierto y regístralo en Pay 'N' Spray Balsero por $6,700.",
          img: "./assets/img/24_kamacho_vehiculo_garaje.webp",
          cap: "El Canis Gunrunner Kamacho listo para escapar por el muelle sureste."
        }
      ]
    },

    {
      id: "andrew-nodes-thrax",
      pinId: "thrax-node",
      relatedPins: ["thrax-node", "pns-ocean-beach"],
      cat: "especiales",
      badge: "Coche Especial · Top Velocidad",
      price: "$70,000 registro",
      title: "Truffade Andrew Node's Thrax",
      subtitle: "El hiperdeportivo más rápido de GTA 6 (Vel 9.3), oculto tras la misión secreta No Flusher.",
      location: "1115 Sabal Circle · Starfish Island",
      cover: "./assets/img/54_thrax_stats_taller.webp",
      summary: "Un Bugatti Divo azul cobalto exclusivo sin localizador en el garaje de Andrew Node. Desbloquéalo escaneando 10 grafitis No Flusher y entrando con el código 855-4013.",
      facts: [
        { k: "Velocidad / Rating", v: "9.3 · 849 [A] (Élite)" },
        { k: "Registro", v: "$70,000 (Pay 'N' Spray)" },
        { k: "Código guarida", v: "855-4013 (Ocean Beach)" },
        { k: "Localizador", v: "NINGUNO (Requisito: Cap. 3)" }
      ],
      stats: [
        { label: "Velocidad", val: 9.3 },
        { label: "Aceleración", val: 8.9 },
        { label: "Manejo asfalto", val: 7.5 },
        { label: "Todoterreno", val: 3.8 },
        { label: "Resistencia", val: 3.0 }
      ],
      tip: "<strong>Atajo sigiloso:</strong> el garaje de la mansión permanece cerrado hasta completar la pista del portátil en la guarida de Ocean Beach (código <strong>855-4013</strong>). Una vez desbloqueado, no tiene localizador.",
      carousel: [
        { role: "📍 Mapa Starfish Island", img: "./assets/img/50_thrax_mapa_starfish.webp", cap: "Mansión de Andrew Node en 1115 Sabal Circle (extremo sureste de Starfish Island)." },
        { role: "🎨 Grafiti No Flusher", img: "./assets/img/51_thrax_tag_noflusher.webp", cap: "Símbolo azul de inodoro tachado en las aceras de Vice Beach para escanear con WAiNK." },
        { role: "🗺️ Guarida Ocean Beach", img: "./assets/img/52_thrax_mapa_guarida.webp", cap: "Ubicación del encuentro 'Meet with cantclonethis888' en Ocean Beach (código 855-4013)." },
        { role: "🚪 Garaje de la mansión", img: "./assets/img/53_thrax_garaje_mansion.webp", cap: "Puerta blanca del garaje en Sabal Circle, Starfish Island." },
        { role: "🚗 Interior del garaje", img: "./assets/img/55_thrax_interior.webp", cap: "El Truffade Andrew Node's Thrax azul aparcado en el garaje privado." },
        { role: "📊 Stats Pay 'N' Spray", img: "./assets/img/54_thrax_stats_taller.webp", cap: "Ficha oficial verificada en Pay 'N' Spray Ocean Beach: Vel 9.3, Acel 8.9, Rating 849 [A]." }
      ],
      steps: [
        {
          short: "10 Grafitis",
          title: "Escanea 10 grafitis 'No Flusher' en Vice Beach con WAiNK",
          text: "A partir del Capítulo 3 (cuando recibas el mensaje sobre pintadas extrañas), recorre las aceras de Ocean Beach y Vice Beach buscando los símbolos azules de inodoro tachado en el suelo. Escanea 10 de los 15 disponibles con la cámara de WAiNK.",
          img: "./assets/img/51_thrax_tag_noflusher.webp",
          cap: "Ejemplo de grafiti azul No Flusher en la acera para escanear con WAiNK."
        },
        {
          short: "Guarida 855-4013",
          title: "Entra en la guarida de Ocean Beach con el código 855-4013",
          text: "Al completar el 10.º escaneo recibirás la ubicación de la guarida ('Meet with cantclonethis888') en Ocean Beach. Introduce el código 855-4013 en el teclado junto a la puerta y consulta el portátil del interior para obtener la dirección exacta: 1115 Sabal Circle, Starfish Island.",
          img: "./assets/img/52_thrax_mapa_guarida.webp",
          cap: "Ubicación en el mapa de la guarida de Ocean Beach."
        },
        {
          short: "Mansión",
          title: "Ve al 1115 de Sabal Circle en Starfish Island",
          text: "Cruza a Starfish Island y dirígete a la gran mansión del lado sureste (segunda casa a la derecha en Sabal Circle). Evita o neutraliza a los guardias privados y acércate al portón blanco del garaje.",
          img: "./assets/img/53_thrax_garaje_mansion.webp",
          cap: "Acceso al garaje blanco de la mansión de Andrew Node."
        },
        {
          short: "Robar Thrax",
          title: "Abre el garaje y llévate el Truffade Andrew Node's Thrax",
          text: "Dentro te espera el exclusivo Truffade Thrax azul cobalto y negro mate, completamente libre de localizador. Sube al volante y sal hacia el este por el puente hacia Vice Beach.",
          img: "./assets/img/55_thrax_interior.webp",
          cap: "El Truffade Andrew Node's Thrax dentro del garaje."
        },
        {
          short: "Registro $70k",
          title: "Regístralo en Pay 'N' Spray Ocean Beach por $70,000",
          text: "Nada más cruzar a Ocean Beach, entra en Pay 'N' Spray y paga los $70,000 de registro para asegurarlo para siempre en tu garaje personal. Con 9.3 de velocidad es el rey absoluto de las autopistas de Leonida.",
          img: "./assets/img/54_thrax_stats_taller.webp",
          cap: "Estadísticas verificadas del Truffade Andrew Node's Thrax en Pay 'N' Spray Ocean Beach."
        }
      ]
    },

    {
      id: "penumbra-paul-walker",
      pinId: "penumbra-walker",
      relatedPins: ["penumbra-walker", "royal-ruby-emerus", "pns-waxman"],
      cat: "especiales",
      badge: "Coche Especial · Easter Egg",
      price: "$6,750 (Gratis Cap. 2)",
      title: "Maibatsu '97 Penumbra FF (Tributo Paul Walker)",
      subtitle: "El mítico Eclipse verde de Fast & Furious con matrícula 'HAD YOU' y sin localizador.",
      location: "Neptune Circle · Rialto Islands",
      cover: "./assets/img/39_penumbra_garaje_ficha.webp",
      summary: "Uno de los mejores secretos conseguibles desde el principio del juego. Sin localizador y gratis si lo registras como tu primer coche con Moses en el Capítulo 2.",
      facts: [
        { k: "Acceso / Alarma", v: "Cerrado · Con alarma" },
        { k: "Localizador", v: "NINGUNO" },
        { k: "Registro / Venta", v: "$6,750 (o Gratis) / $2,035" },
        { k: "Zona", v: "Rialto Islands (Neptune Circle)" }
      ],
      stats: null,
      tip: "<strong>Consíguelo 100 % GRATIS:</strong> si llevas este Penumbra FF a <strong>Moses Watkins</strong> en el Capítulo 2 como tu <strong>primer registro gratuito</strong>, te ahorras los $6,750.",
      carousel: [
        { role: "📍 Mapa exacto", img: "./assets/img/37_penumbra_mapa.webp", cap: "Villa residencial en Neptune Circle, en la parte central de Rialto Islands." },
        { role: "🚪 Puerta lateral", img: "./assets/img/38_penumbra_puerta_lateral.webp", cap: "Puerta lateral peatonal junto al portón blanco del garaje (ábrela para colarte)." },
        { role: "🚗 Ficha WAiNK interior", img: "./assets/img/39_penumbra_garaje_ficha.webp", cap: "Maibatsu '97 Penumbra FF dentro del garaje: sin localizador y $6,750 de registro." },
        { role: "☀️ Salida del garaje", img: "./assets/img/40_penumbra_exterior.webp", cap: "Abre el portón blanco desde dentro, sube al coche y sal hacia Vice City." }
      ],
      steps: [
        {
          short: "Mapa",
          title: "Dirígete a Neptune Circle en Rialto Islands",
          text: "Cruza el puente entre Vice City y Vice Beach hacia las islas residenciales de Rialto Islands. La casa exacta está justo junto al extremo del puente en la esquina norte de Neptune Circle.",
          img: "./assets/img/37_penumbra_mapa.webp",
          cap: "Ubicación exacta en el mapa de Rialto Islands."
        },
        {
          short: "Puerta lateral",
          title: "Entra al garaje por la puerta peatonal derecha",
          text: "No hace falta forzar el portón grande desde fuera: justo a la derecha de la puerta blanca del garaje hay una puerta lateral de madera que puedes abrir directamente para colarte.",
          img: "./assets/img/38_penumbra_puerta_lateral.webp",
          cap: "Puerta lateral junto al garaje blanco."
        },
        {
          short: "Escáner",
          title: "Verifica el Maibatsu '97 Penumbra FF",
          text: "Dentro verás el icónico coupé verde con gráficos azules y alerón trasero. Aunque está cerrado con alarma, NO lleva localizador ('TRACKER: NONE'), así que podrás quedártelo desde muy temprano.",
          img: "./assets/img/39_penumbra_garaje_ficha.webp",
          cap: "Ficha oficial WAiNK confirmando sin localizador y $6,750 de registro."
        },
        {
          short: "Escape",
          title: "Sube el portón, rompe el cristal y regístralo",
          text: "Abre el portón del garaje desde el interior, fuerza la puerta del coche (o usa Slim Jim) y acelera para despistar la alarma. Regístralo en Pay 'N' Spray por $6,750 o gratis con Moses como primer registro.",
          img: "./assets/img/40_penumbra_exterior.webp",
          cap: "Saliendo del garaje con el tributo a Paul Walker."
        }
      ]
    },

    {
      id: "royal-ruby-emerus",
      pinId: "royal-ruby-emerus",
      relatedPins: ["royal-ruby-emerus", "penumbra-walker", "pns-waxman"],
      cat: "especiales",
      badge: "Coche Especial · Ultra-Luxe",
      price: "$29,900 registro",
      title: "Progen Royal Ruby Emerus",
      subtitle: "Superdeportivo Ultra-Luxe rojo sangre abierto, sin alarma y sin localizador.",
      location: "Mansión narco · Rialto Islands (junto al Penumbra FF)",
      cover: "./assets/img/36_emerus_exterior.webp",
      summary: "Un superdeportivo de élite inspirado en el McLaren Senna aparcado en una mansión de Rialto Islands. Está desbloqueado, sin seguridad y sin localizador.",
      facts: [
        { k: "Acceso / Seguridad", v: "ABIERTO · Desactivada" },
        { k: "Localizador", v: "NINGUNO" },
        { k: "Registro / Venta", v: "$29,900 / $33,000" },
        { k: "Colección", v: "Ultra-Luxe (1/19)" }
      ],
      stats: null,
      tip: "<strong>Doble recompensa en la misma isla:</strong> esta mansión está a pocos metros del <em>Maibatsu '97 Penumbra FF</em>, y dentro del despacho principal también hay una <strong>caja fuerte</strong> lista para abrir.",
      carousel: [
        { role: "📍 Mapa Rialto Islands", img: "./assets/img/32_emerus_mapa.webp", cap: "Mansión en la parte sur de Rialto Islands (evento de oportunidad de robo)." },
        { role: "🚪 Verja de entrada", img: "./assets/img/33_emerus_puerta.webp", cap: "Verja metálica negra lateral para infiltrarte en la propiedad." },
        { role: "🏊 Ruta por la piscina", img: "./assets/img/34_emerus_piscina.webp", cap: "Pasillo exterior junto a la piscina que rodea a los guardias." },
        { role: "🚗 Coche y ficha WAiNK", img: "./assets/img/35_emerus_garaje_ficha.webp", cap: "Progen Royal Ruby Emerus bajo el porche: ABIERTO, sin localizador y $29,900 registro." },
        { role: "☀️ Vista en autopista", img: "./assets/img/36_emerus_exterior.webp", cap: "Escapando por el puente hacia Vice City con el Royal Ruby Emerus." }
      ],
      steps: [
        {
          short: "Mapa",
          title: "Localiza la mansión en el sur de Rialto Islands",
          text: "Apenas a una manzana al sur del Penumbra FF encontrarás una gran mansión moderna vigilada por guardias de un capo local.",
          img: "./assets/img/32_emerus_mapa.webp",
          cap: "Marcador exacto en Rialto Islands."
        },
        {
          short: "Infiltración",
          title: "Cruza la verja y bordea por la zona de la piscina",
          text: "Entra por la verja negra y avanza por el lateral de la piscina despejando a los guardias en sigilo (si entras al salón acristalado también encontrarás una caja fuerte en la estantería negra).",
          img: "./assets/img/34_emerus_piscina.webp",
          cap: "Paso junto a la piscina hacia el porche de coches."
        },
        {
          short: "Vehículo",
          title: "Sube al Royal Ruby Emerus (abierto y sin localizador)",
          text: "Bajo el porche cubierto, junto a un SUV negro, brilla el Progen Royal Ruby Emerus rojo y negro. Al escanearlo confirmarás que está UNLOCKED, con seguridad desactivada y sin localizador.",
          img: "./assets/img/35_emerus_garaje_ficha.webp",
          cap: "Ficha WAiNK oficial: abierto, sin localizador, registro $29,900 y venta $33,000."
        },
        {
          short: "Registro",
          title: "Sal hacia Vice City y regístralo por $29,900",
          text: "Cruza el puente hacia el continente y llévalo a Pay 'N' Spray Waxman Island o Stockyard para registrarlo por $29,900 (o véndelo por $33,000 si buscas dinero rápido).",
          img: "./assets/img/36_emerus_exterior.webp",
          cap: "El Progen Royal Ruby Emerus rumbo a Vice City."
        }
      ]
    },

    {
      id: "purple-drank-emerus",
      pinId: "purple-drank-emerus",
      relatedPins: ["purple-drank-emerus", "pns-waxman"],
      cat: "especiales",
      badge: "Coche Especial · Ultra-Luxe",
      price: "$29,900 registro",
      title: "Progen Purple Drank Emerus",
      subtitle: "Hiperdeportivo morado escondido en un contenedor de Waxman Island, sin localizador.",
      location: "Chatfield Storage & Logistics · Waxman Island",
      cover: "./assets/img/44_purple_emerus_exterior.webp",
      summary: "Escondido por ladrones de coches dentro de un contenedor en el muelle de Waxman Island. Está desbloqueado, sin localizador y a 20 segundos de un Pay 'N' Spray.",
      facts: [
        { k: "Acceso / Seguridad", v: "ABIERTO · Desactivada" },
        { k: "Localizador", v: "NINGUNO" },
        { k: "Registro / Venta", v: "$29,900 / $32,725" },
        { k: "Zona", v: "Waxman Island (Muelle)" }
      ],
      stats: null,
      tip: "<strong>El superdeportivo más fácil de registrar:</strong> el <strong>Pay 'N' Spray de Waxman Island</strong> está prácticamente en la misma calle, a pocos metros de la salida del muelle.",
      carousel: [
        { role: "📍 Mapa Waxman Island", img: "./assets/img/41_purple_emerus_mapa.webp", cap: "Chatfield Storage & Logistics en el extremo sur del muelle de Waxman Island." },
        { role: "🚪 Patio de contenedores", img: "./assets/img/42_purple_emerus_patio.webp", cap: "Recinto portuario vigilado entre contenedores marítimos y oficinas." },
        { role: "📦 Contenedor y ficha", img: "./assets/img/43_purple_emerus_contenedor.webp", cap: "Progen Purple Drank Emerus dentro del contenedor abierto: sin localizador, $29,900." },
        { role: "☀️ Vista en calle", img: "./assets/img/44_purple_emerus_exterior.webp", cap: "El Purple Drank Emerus saliendo del muelle hacia el Pay 'N' Spray." }
      ],
      steps: [
        {
          short: "Mapa",
          title: "Ve a Chatfield Storage & Logistics en Waxman Island",
          text: "Conduce a la isla industrial de Waxman Island (al este del centro de Vice City) y localiza el muelle portuario de Chatfield Storage & Logistics junto al agua.",
          img: "./assets/img/41_purple_emerus_mapa.webp",
          cap: "Ubicación exacta de Chatfield Storage & Logistics en Waxman Island."
        },
        {
          short: "Patio",
          title: "Despeja a los ladrones del patio de contenedores",
          text: "Entra al recinto entre los contenedores marítimos y elimina a los guardias armados que custodian la mercancía robada junto al embarcadero.",
          img: "./assets/img/42_purple_emerus_patio.webp",
          cap: "Interior del patio portuario de Waxman Island."
        },
        {
          short: "Contenedor",
          title: "Saca el Purple Drank Emerus del contenedor abierto",
          text: "Mira dentro del contenedor metálico abierto junto al agua: allí está escondido el Progen Purple Drank Emerus morado, completamente abierto (UNLOCKED) y sin localizador.",
          img: "./assets/img/43_purple_emerus_contenedor.webp",
          cap: "Ficha WAiNK oficial: abierto, sin localizador, registro $29,900 y venta $32,725."
        },
        {
          short: "Registro",
          title: "Regístralo al instante en Pay 'N' Spray Waxman Island",
          text: "Sal por el muelle y conduce apenas unas decenas de metros hasta el Pay 'N' Spray de la propia Waxman Island para registrarlo por $29,900 (o venderlo por $32,725).",
          img: "./assets/img/44_purple_emerus_exterior.webp",
          cap: "Conduciendo el Progen Purple Drank Emerus por Waxman Island."
        }
      ]
    },

    {
      id: "annis-drifter-elegy",
      pinId: "drifter-elegy",
      relatedPins: ["drifter-elegy", "pns-gellhorn"],
      cat: "especiales",
      badge: "Coche Especial · Drift",
      price: "$14,250 registro",
      title: "Annis Drifter Elegy",
      subtitle: "Nissan Skyline de competición preparado para derrapar desde el primer segundo.",
      location: "Quick Fix Autocare · Circuito al sur de Port Gellhorn",
      cover: "./assets/img/48_drifter_elegy_drift.webp",
      summary: "Un deportivo japonés con vinilos TORQ de competición y preparación drift dentro del taller del circuito de carreras al sur de Port Gellhorn.",
      facts: [
        { k: "Acceso / Alarma", v: "Cerrado · Con alarma" },
        { k: "Localizador", v: "ESTÁNDAR (Pay 'N' Spray)" },
        { k: "Registro / Venta", v: "$14,250 / $4,110" },
        { k: "Zona", v: "Circuito Port Gellhorn" }
      ],
      stats: null,
      tip: "<strong>Localizador estándar:</strong> al llevar rastreador amarillo estándar necesitarás haber desbloqueado el registro en <strong>Pay 'N' Spray (Capítulo 3)</strong> para guardarlo de forma permanente.",
      carousel: [
        { role: "📍 Mapa del circuito", img: "./assets/img/45_drifter_elegy_mapa.webp", cap: "Quick Fix Autocare situado junto a las curvas del circuito al sur de Port Gellhorn." },
        { role: "🚪 Entrada del taller", img: "./assets/img/46_drifter_elegy_entrada.webp", cap: "Acceso abierto a la nave de Quick Fix Autocare." },
        { role: "🚗 Ficha WAiNK interior", img: "./assets/img/47_drifter_elegy_ficha.webp", cap: "Annis Drifter Elegy bajo la bandera de EE. UU.: localizador estándar, $14,250 registro." },
        { role: "💨 Prueba de drift", img: "./assets/img/48_drifter_elegy_drift.webp", cap: "El Annis Drifter Elegy derrapando en el circuito nada más sacarlo del taller." }
      ],
      steps: [
        {
          short: "Mapa",
          title: "Ve al circuito de carreras al sur de Port Gellhorn",
          text: "Conduce al sur de Port Gellhorn (Condado de Kelly) hasta el complejo del circuito de tierra/asfalto y localiza los boxes de Quick Fix Autocare junto a la recta principal.",
          img: "./assets/img/45_drifter_elegy_mapa.webp",
          cap: "Ubicación exacta de Quick Fix Autocare en el circuito."
        },
        {
          short: "Taller",
          title: "Entra al garaje de Quick Fix Autocare",
          text: "Accede directamente por la puerta abierta del taller mecánico; al fondo, debajo de la bandera estadounidense colgada en la pared, verás el coche preparado.",
          img: "./assets/img/46_drifter_elegy_entrada.webp",
          cap: "Entrada interior del taller Quick Fix Autocare."
        },
        {
          short: "Ficha",
          title: "Escanea el Annis Drifter Elegy",
          text: "Lleva diseño negro TORQ con gran alerón trasero y suspensión drift. Su ficha WAiNK marca acceso cerrado con alarma, localizador estándar y $14,250 de registro.",
          img: "./assets/img/47_drifter_elegy_ficha.webp",
          cap: "Ficha oficial WAiNK: localizador estándar, venta $4,110 y registro $14,250."
        },
        {
          short: "Registro",
          title: "Sácalo a pista y llévalo a Pay 'N' Spray Port Gellhorn",
          text: "Fuerza la puerta (o usa Key Cloner), prueba sus derrapes en el circuito y sube hacia el norte hasta el Pay 'N' Spray de Port Gellhorn para registrarlo por $14,250.",
          img: "./assets/img/48_drifter_elegy_drift.webp",
          cap: "El Annis Drifter Elegy derrapando a la salida del taller."
        }
      ]
    },

    {
      id: "armas-unicas-operaciones",
      pinId: "grx556",
      relatedPins: ["grx556", "crowex-balsero", "san4san-k17", "safe-sound4sound"],
      cat: "armas",
      badge: "Armas y Botín",
      price: "Gratis en Operaciones",
      title: "Armas Únicas y Cajas Fuertes (GRX-556 + San4San K17)",
      subtitle: "Dos armas exclusivas, reloj Crowex 'Midas' y dos cajas fuertes en Balsero y Stockyard.",
      location: "Leonida Carrier Warehouse (Balsero) y Sound4Sound (Stockyard)",
      cover: "./assets/img/30_san4san_k17_pistola.webp",
      summary: "Recoge el fusil único GRX-556, la pistola San4San K17, el reloj Crowex Octane 'Midas' y el dinero de ambas cajas fuertes en las mismas incursiones.",
      facts: [
        { k: "Fusil único", v: "GRX-556 (Balsero)" },
        { k: "Pistola única", v: "San4San K17 (Stockyard)" },
        { k: "Código Balsero", v: "9256 (Nota en oficina)" },
        { k: "Caja Stockyard", v: "Dial directo (sin código)" }
      ],
      stats: null,
      tip: "<strong>Atención al código:</strong> lee siempre la nota sobre el escritorio del despacho de Balsero para que el juego registre el código <strong>9256</strong> en tu sección <em>Notes</em>.",
      carousel: [
        { role: "📍 Almacén Balsero", img: "./assets/img/22_kamacho_mapa_exacto.webp", cap: "Ubicación del Leonida Carrier Warehouse (GRX-556, reloj y caja fuerte)." },
        { role: "🔫 Fusil GRX-556", img: "./assets/img/25_grx556_caja_arma.webp", cap: "Recogida del fusil táctico GRX-556 en la planta baja del almacén." },
        { role: "⌚ Reloj Crowex 'Midas'", img: "./assets/img/26_crowex_midas_reloj.webp", cap: "Escritorio iluminado en la oficina superior con el reloj de lujo." },
        { role: "🔐 Código y caja fuerte", img: "./assets/img/28_balsero_caja_fuerte.webp", cap: "Caja fuerte negra en la sala verde contigua (código 9256)." },
        { role: "🔫 Pistola San4San K17", img: "./assets/img/30_san4san_k17_pistola.webp", cap: "Maletín negro junto a la caja de EXPLOSIVES en Sound4Sound Studio." },
        { role: "🔐 Caja Sound4Sound", img: "./assets/img/29_sound4sound_caja_fuerte.webp", cap: "Caja fuerte dentro de la cabina de grabación iluminada en violeta." }
      ],
      steps: [
        {
          short: "GRX-556",
          title: "Recoge el fusil único GRX-556 en Balsero",
          text: "Dentro de la planta baja del Leonida Carrier Warehouse, busca el maletín rígido de armamento junto a las estanterías metálicas para equipar el fusil único GRX-556 con camuflaje táctico.",
          img: "./assets/img/25_grx556_caja_arma.webp",
          cap: "Ubicación exacta del fusil único GRX-556."
        },
        {
          short: "Reloj y código",
          title: "Toma el reloj Crowex 'Midas' y apunta el código 9256",
          text: "En el despacho superior (el de la silla roja y el ventilador de pie), recoge el reloj de lujo sobre el escritorio iluminado y revisa la nota de la oficina para guardar el código de la caja fuerte: 9256.",
          img: "./assets/img/27_balsero_codigo_caja.webp",
          cap: "Notificación en pantalla confirmando el código 9256 en la oficina."
        },
        {
          short: "Caja Balsero",
          title: "Abre la caja fuerte de la oficina verde (9256)",
          text: "Cruza a la sala contigua de paredes verdes y localiza la gran caja fuerte negra pegada a la taquilla metálica. Introduce 9256 para vaciar los fajos de billetes.",
          img: "./assets/img/28_balsero_caja_fuerte.webp",
          cap: "Caja fuerte del almacén de Balsero abierta con el código 9256."
        },
        {
          short: "San4San K17",
          title: "Recoge la pistola San4San K17 en Sound4Sound Studio",
          text: "Ya en Sound4Sound Studio (Stockyard), entra en el cuarto trasero de almacén con teclados musicales y mesas de mezclas. Justo al lado de la caja blanca marcada como 'EXPLOSIVES' está el maletín con la pistola SAN4SAN K17.",
          img: "./assets/img/30_san4san_k17_pistola.webp",
          cap: "Pistola exclusiva San4San K17 junto a la caja de EXPLOSIVES."
        },
        {
          short: "Caja Stockyard",
          title: "Fuerza la caja fuerte de la cabina de grabación",
          text: "En la sala de grabación con iluminación violeta, acércate a la caja fuerte sobre el mueble de la pared. No requiere código: usa el dial con el stick derecho (R) para abrirla.",
          img: "./assets/img/29_sound4sound_caja_fuerte.webp",
          cap: "Apertura directa de la caja fuerte de Sound4Sound Studio."
        }
      ]
    },

    {
      id: "mecanicas-robo-registro",
      pinId: "key-cloner",
      relatedPins: ["key-cloner", "pns-ambrosia", "pns-stockyard", "pns-balsero", "pns-hamlet"],
      cat: "mecanicas",
      badge: "Guía Esencial",
      price: "Capítulo 2 y 3",
      title: "WAiNK, Clonador de Llaves y Localizadores",
      subtitle: "Cómo escanear vehículos, desbloquear key_cloner_v1.6.9 y registrar coches sin policía.",
      location: "Talleres Pay 'N' Spray + Hathaway Apartments (Ocean Beach)",
      cover: "./assets/img/12_windsor_menu_toldo_ficha.webp",
      summary: "Domina el nuevo sistema de robo de GTA 6: escaneo con WAiNK, niveles de localizador y el truco de transporte seguro con Jason y Lucía.",
      facts: [
        { k: "Escáner", v: "App WAiNK (Arriba + R1/RB)" },
        { k: "Clonador", v: "Misión Cap. 3 (Randy)" },
        { k: "Registro fácil", v: "Moses / Pay 'N' Spray" },
        { k: "Regla de oro", v: "No alterar ruedas/cristales" }
      ],
      stats: null,
      tip: "<strong>Regla de oro del blindaje:</strong> después de registrar un coche blindado, <strong>NO modifiques sus ventanillas ni neumáticos</strong> en los talleres para no sobrescribir la protección de fábrica.",
      carousel: [
        { role: "📱 Ficha WAiNK", img: "./assets/img/12_windsor_menu_toldo_ficha.webp", cap: "Datos clave al escanear: acceso sin llave, localizador, venta y registro." },
        { role: "🔑 Clonador de llaves", img: "./assets/img/19_zorrusso_stats_registro.webp", cap: "Desbloqueo silencioso en superdeportivos sin activar alarmas." },
        { role: "🗺️ Talleres Vice City", img: "./assets/img/08_windsor_mapa_regional.webp", cap: "Ocean Beach al este (misión de Randy) y Pay 'N' Spray en Stockyard." }
      ],
      steps: [
        {
          short: "WAiNK",
          title: "Escanea siempre cada coche con WAiNK",
          text: "Mantén pulsado Arriba en la cruceta y después R1/RB para analizar el coche antes de tocarlo. Verás al instante si es 'Sin llave', el nivel de localizador (Ninguno, Estándar o Avanzado), su valor de venta y el coste exacto de registro.",
          img: "./assets/img/12_windsor_menu_toldo_ficha.webp",
          cap: "Ficha de vehículo verificando acceso, localizador y coste de registro."
        },
        {
          short: "Key Cloner",
          title: "Desbloquea el Clonador de Llaves en el Capítulo 3",
          text: "Completa las misiones Dealer's Choice, Meet the Heders, Car Service y Crosstown Traffic hasta recibir la llamada de Randy para 'Clonin' Keys, Makin' Gs' en Hathaway Apartments Garage (Ocean Beach). Instalará key_cloner_v1.6.9 en tu móvil.",
          img: "./assets/img/19_zorrusso_stats_registro.webp",
          cap: "Uso del Clonador de Llaves junto a la puerta del superdeportivo."
        },
        {
          short: "Localizadores",
          title: "Truco de transporte seguro con Jason y Lucía",
          text: "Si un coche de lujo tiene localizador avanzado (rojo), sube con ambos personajes, dile a tu compañero 'Esperar en el coche' en el volante, cambia al otro personaje, usa Ryde Me para hacer viaje rápido a un Pay 'N' Spray y ordénale 'Conducir hasta aquí'. Llegará sin alertar a la policía.",
          img: "./assets/img/18_zorrusso_interior_garaje.webp",
          cap: "Lleva tus vehículos especiales al Pay 'N' Spray más cercano para asegurarlos."
        }
      ]
    }
  ]
};
