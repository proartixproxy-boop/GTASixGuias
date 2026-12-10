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
    coches:    { label: "Coches Blindados",      icon: "🚗", color: "#e11d74" },
    armas:     { label: "Armas Únicas",          icon: "🔫", color: "#38bdf8" },
    botin:     { label: "Cajas Fuertes y Botín", icon: "💰", color: "#f59e0b" },
    mecanicas: { label: "Talleres y Mecánicas",  icon: "🔧", color: "#a78bfa" }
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
      id: "key-cloner",
      guideId: "mecanicas-robo-registro",
      cat: "mecanicas",
      name: "Clonador de Llaves (Key Cloner v1.6.9)",
      zone: "Hathaway Apartments Garage · Ocean Beach",
      x: 569.4,
      y: 483.3,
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
