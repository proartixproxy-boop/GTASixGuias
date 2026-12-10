/* =========================================================
   GTASixGuias — Base de datos modular v3.0 (Organización Total)
   Mapa Ultra-HD por teselas 1024px (Open GTA 6 Map, CC BY 4.0)
   128 capturas 1080p auditadas y 100% libres de marcas de agua.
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

  categoryOrder: ["especiales", "coches", "militares", "armas", "botin", "mecanicas"],

  categories: {
    especiales: {
      label: "Coches Especiales",
      shortLabel: "Especiales",
      icon: "⭐",
      color: "#fb7185",
      desc: "Hiperdeportivos, tributos, Hot Rods, Donks y joyas ocultas que puedes conseguir gratis por Leonida."
    },
    coches: {
      label: "Coches Blindados",
      shortLabel: "Blindados",
      icon: "🛡️",
      color: "#e11d74",
      desc: "Vehículos con cristales o neumáticos antibalas de serie listos para tiroteos y huidas."
    },
    militares: {
      label: "Vehículos Militares y Base",
      shortLabel: "Militares",
      icon: "🪖",
      color: "#22c55e",
      desc: "Infiltración a Mile Zero Air Station, cazas P-996 Lazer, Tanque Rhino y el búnker secreto del Presidente Russo."
    },
    armas: {
      label: "Armas Únicas",
      shortLabel: "Armas Únicas",
      icon: "🔫",
      color: "#38bdf8",
      desc: "Fusiles, pistolas doradas, revólveres secretos y armas exclusivas escondidas en almacenes, garajes y puzles."
    },
    botin: {
      label: "Cajas Fuertes y Atracos",
      shortLabel: "Cajas y Atracos",
      icon: "🔐",
      color: "#f59e0b",
      desc: "Todos los códigos fijos de cajas fuertes de operaciones ilegales y atraco a cámaras acorazadas de bancos Fleeca."
    },
    mecanicas: {
      label: "Talleres y Mecánicas",
      shortLabel: "Mecánicas",
      icon: "🔧",
      color: "#a78bfa",
      desc: "Sistema WAiNK, desbloqueo del Clonador de Llaves v1.6.9 y talleres Pay 'N' Spray clave."
    }
  },

  zones: [
    { name: "Mount Kalaga",         x: 404.8, y: 312.9 },
    { name: "Sharktooth Island",    x: 516.2, y: 346.2 },
    { name: "Lake Leonida",         x: 450.3, y: 364.1 },
    { name: "Port Gellhorn",        x: 305.8, y: 379.8 },
    { name: "Ambrosia",             x: 415.8, y: 380.8 },
    { name: "Waning Sands",         x: 503.1, y: 387.4 },
    { name: "Belville",             x: 487.9, y: 423.2 },
    { name: "Leaf Links",           x: 534.3, y: 440.3 },
    { name: "Stockyard",            x: 497.0, y: 458.3 },
    { name: "Ocean Beach",          x: 569.4, y: 476.0 },
    { name: "Balsero",              x: 441.6, y: 484.6 },
    { name: "Downtown Vice City",   x: 496.4, y: 495.3 },
    { name: "Rialto Islands",       x: 528.5, y: 470.0 },
    { name: "Waxman Island",        x: 516.0, y: 503.0 },
    { name: "Starfish Island",      x: 540.3, y: 491.3 },
    { name: "VCIA (Aeropuerto)",    x: 437.8, y: 536.2 },
    { name: "Big Pine",             x: 333.8, y: 562.9 },
    { name: "Peacock Estates",      x: 477.5, y: 592.0 },
    { name: "Hamlet",               x: 421.4, y: 610.6 },
    { name: "Watson Bay",           x: 358.9, y: 619.5 },
    { name: "Grassrivers",          x: 428.5, y: 660.6 },
    { name: "Key Lento",            x: 437.0, y: 700.4 },
    { name: "Mile Zero Air Station",x: 294.5, y: 712.6 }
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
      id: "charred-toros",
      guideId: "pegassi-charred-toros",
      cat: "especiales",
      name: "Pegassi Charred Toros (Donk)",
      zone: "La Perle · Junto a San4San (Vice City)",
      x: 488.3,
      y: 458.6,
      trackable: true,
      price: "$8,950 registro",
      shortDesc: "SUV superdeportivo con conversión Donk, abierto y sin localizador (Venta: $22,800).",
      thumb: "./assets/img/57_toros_patio_ficha.webp"
    },
    {
      id: "copperheads-gauntlet",
      guideId: "copperheads-gauntlet",
      cat: "especiales",
      name: "Bravado Copperheads Gauntlet",
      zone: "Garaje residencial · Costa de Ambrosia",
      x: 431.6,
      y: 379.6,
      trackable: true,
      price: "Gratis (+ vinilo)",
      shortDesc: "Gauntlet Hellfire con decoración Ambrosia Copperheads (Set Clout Chaser) en un garaje junto al lago.",
      thumb: "./assets/img/63_copper_ficha_waink.webp"
    },
    {
      id: "brimstone-golfer",
      guideId: "brimstone-golfer",
      cat: "especiales",
      name: "Vapid Brimstone Golfer (Hot Rod)",
      zone: "Mansión privada · Leaf Links (Vice Beach)",
      x: 539.6,
      y: 437.2,
      trackable: true,
      price: "Gratis sin rastreador",
      shortDesc: "Carrito Hot Rod del 32 con llamas azules (Set Hot Rods 1/19), abierto y sin localizador.",
      thumb: "./assets/img/68_golfer_garaje_ficha.webp"
    },
    {
      id: "royal-sanchez",
      guideId: "royal-sanchez",
      cat: "especiales",
      name: "Maibatsu Royal Sanchez",
      zone: "Estación ferroviaria abandonada · North Mariana",
      x: 390.28,
      y: 576.31,
      trackable: true,
      price: "$3,950 registro",
      shortDesc: "Moto de cross especial oculta dentro de un contenedor SCOOP amarillo (corta el candado con amoladora).",
      thumb: "./assets/img/74_sanchez_ficha_interior.webp"
    },
    {
      id: "caliente-picador",
      guideId: "caliente-picador",
      cat: "especiales",
      name: "Declasse Caliente Picador (Hot Rod)",
      zone: "Estación ferroviaria abandonada · North Mariana",
      x: 389.0,
      y: 576.5,
      trackable: true,
      price: "$2,950 registro",
      shortDesc: "Hot Rod del 72 con sobrealimentador (matrícula NVR L8). Mueve el contenedor con el bulldozer HVY Dozer.",
      thumb: "./assets/img/80_picador_ficha_waink.webp"
    },
    {
      id: "mile-zero-base",
      guideId: "base-militar-mile-zero",
      cat: "militares",
      name: "Base Militar Mile Zero (Salto Sureste)",
      zone: "Mile Zero Air Station · Goose Key",
      x: 289.5,
      y: 718.25,
      trackable: true,
      price: "Acceso Cap. 1 (6★)",
      shortDesc: "Única base militar de Leonida. Usa el salto acrobático sureste para colarte sobre la valla.",
      thumb: "./assets/img/83_milezero_salto_valla.webp"
    },
    {
      id: "mile-zero-tanks",
      guideId: "base-militar-mile-zero",
      cat: "militares",
      name: "Tanques Rhino y APC (Desbloqueados)",
      zone: "Explanada norte · Mile Zero Air Station",
      x: 282.72,
      y: 705.81,
      trackable: true,
      price: "Gratis en base",
      shortDesc: "Más de 10 tanques Rhino y blindados APC alineados sin cerradura ni hackeo necesario.",
      thumb: "./assets/img/84_milezero_tanques_apc.webp"
    },
    {
      id: "mile-zero-lazer",
      guideId: "base-militar-mile-zero",
      cat: "militares",
      name: "Caza de Combate P-996 Lazer",
      zone: "Hangares centrales · Mile Zero Air Station",
      x: 285.19,
      y: 713.69,
      trackable: true,
      price: "Gratis en pista",
      shortDesc: "Cazas supersónicos armados con misiles y cañón listos para despegar desde la pista militar.",
      thumb: "./assets/img/87_milezero_lazer_pista.webp"
    },
    {
      id: "mile-zero-valkyrie",
      guideId: "base-militar-mile-zero",
      cat: "militares",
      name: "Helicóptero Buckingham Valkyrie",
      zone: "Helipuerto de Bomberos · Mile Zero",
      x: 298.72,
      y: 710.91,
      trackable: false,
      price: "Sin cazas perseguidores",
      shortDesc: "Truco clave: robar el Valkyrie de este helipuerto NO activa cazas militares persiguiéndote.",
      thumb: "./assets/img/88_milezero_lazer_despegue.webp"
    },
    {
      id: "russo-ridgway",
      guideId: "bunker-russo-tanque-ridgway",
      cat: "militares",
      name: "Tanque Secreto Hauners Ridgway (Búnker IAA)",
      zone: "Búnker #2 · Big Pine / Grassrivers",
      x: 333.8,
      y: 562.9,
      trackable: true,
      price: "Gratis permanente (085355)",
      shortDesc: "Recompensa secreta de los Búnkeres del Presidente Russo: tanque sin rastreador + fusil Cold War 556.",
      thumb: "./assets/img/98_russo_ridgway_bahia.webp"
    },
    {
      id: "russo-sharktooth",
      guideId: "bunker-russo-tanque-ridgway",
      cat: "militares",
      name: "Búnker #1 de Russo (Sharktooth Island)",
      zone: "Sharktooth Island · Norte de Waning Sands",
      x: 516.19,
      y: 346.16,
      trackable: false,
      price: "Códigos 010317 / 2975",
      shortDesc: "Escotilla en la playa (010317), caja fuerte (2975) con Pistola 1922 de Russo y foto pista OBSESS.",
      thumb: "./assets/img/92_russo_bunker_sharktooth.webp"
    },
    {
      id: "russo-apartment",
      guideId: "bunker-russo-tanque-ridgway",
      cat: "militares",
      name: "Apartamento de José Bermúdez",
      zone: "Little Cuba · Vice City",
      x: 475.66,
      y: 518.88,
      trackable: false,
      price: "Paso 2 cadena Russo",
      shortDesc: "Edificio salmón con bandera cubana en el balcón tras hablar con el veterano en el Memorial.",
      thumb: "./assets/img/91_russo_piso_cuba.webp"
    },
    {
      id: "black-eagle-m306",
      guideId: "black-eagle-armas-doradas",
      cat: "armas",
      name: "Black Eagle: M306 TMR + Kalinga .50",
      zone: "Distribuidora Black Eagle · Norte de Balsero",
      x: 430.4,
      y: 468.8,
      trackable: true,
      price: "Códigos 789987 / 031462",
      shortDesc: "Dos armas doradas exclusivas: rifle M306 TMR (puzle carretilla elevadora) y pistola Kalinga .50 en caja fuerte.",
      thumb: "./assets/img/103_blackeagle_m306_tmr.webp"
    },
    {
      id: "cockroach-556",
      guideId: "cockroach-xtreme-556",
      cat: "armas",
      name: "Cockroach Xtreme 556 + GLR40",
      zone: "Garaje preparacionista · Vice-Dale County",
      x: 482.38,
      y: 541.16,
      trackable: true,
      price: "2 armas únicas gratis",
      shortDesc: "Garaje abarrotado de papel higiénico con el fusil Cockroach Xtreme 556, lanzagranadas GLR40 y blindaje.",
      thumb: "./assets/img/109_cockroach_rifle_556.webp"
    },
    {
      id: "couch-potato-357",
      guideId: "armas-secretas-puzle",
      cat: "armas",
      name: "Revólver Couch Potato Mustang .357",
      zone: "Caravana de Dunk · Port Gellhorn",
      x: 310.16,
      y: 396.97,
      trackable: true,
      price: "Puzle del sofá colgante",
      shortDesc: "Dispara a la cuerda del sofá colgado en el árbol y siéntate en él para desbloquear el revólver único.",
      thumb: "./assets/img/112_couch_mustang357.webp"
    },
    {
      id: "stoner-k17",
      guideId: "armas-secretas-puzle",
      cat: "armas",
      name: "Pistola Stoner K17 MCD + Caja (4242)",
      zone: "Big Day Motel (Hab. 115) · Norte de Ambrosia",
      x: 424.31,
      y: 371.03,
      trackable: true,
      price: "Gratis en mesilla",
      shortDesc: "Pistola automática única sobre la mesilla derecha de la habitación 115 junto a la caja fuerte (código 4242).",
      thumb: "./assets/img/114_stoner_hab115_pistola.webp"
    },
    {
      id: "double-cross-vatra",
      guideId: "armas-secretas-puzle",
      cat: "armas",
      name: "SMG Double Cross Vatra (Submarino)",
      zone: "Bajo el Yate de Cocaína · Costa de Bobcat Key",
      x: 287.88,
      y: 587.63,
      trackable: true,
      price: "Gratis buceando",
      shortDesc: "Subfusil pesado único sumergido en el fondo marino justo debajo del yate frente a Bobcat Key.",
      thumb: "./assets/img/116_doublecross_submarino.webp"
    },
    {
      id: "fleeca-ocean-beach",
      guideId: "atraco-camara-fleeca",
      cat: "botin",
      name: "Banco Fleeca — Ocean Beach (Cámara)",
      zone: "Ocean Beach · Vice Beach",
      x: 565.0,
      y: 510.4,
      trackable: true,
      price: "$75,000 – $150,000+",
      shortDesc: "Cámara acorazada de gran botín: espera al camión blindado para entrar con la puerta abierta sin Yasmani.",
      thumb: "./assets/img/121_fleeca_billetes_camara.webp"
    },
    {
      id: "fleeca-vcia",
      guideId: "atraco-camara-fleeca",
      cat: "botin",
      name: "Banco Fleeca — VCIA (Cámara)",
      zone: "Zona Aeropuerto VCIA · Vice City",
      x: 458.2,
      y: 527.3,
      trackable: false,
      price: "Cámara acorazada",
      shortDesc: "Sucursal grande con cámara acorazada y botín de billetes marcados (alta seguridad).",
      thumb: "./assets/img/120_fleeca_puerta_abierta.webp"
    },
    {
      id: "fleeca-downtown",
      guideId: "atraco-camara-fleeca",
      cat: "botin",
      name: "Banco Fleeca — Downtown (Cámara)",
      zone: "Downtown Vice City",
      x: 489.6,
      y: 517.5,
      trackable: false,
      price: "Cámara acorazada",
      shortDesc: "Gran sucursal bancaria en pleno centro con cámara acorazada saqueable con inhibidor de tinte.",
      thumb: "./assets/img/119_fleeca_guardia_camara.webp"
    },
    {
      id: "brooks-boatworks",
      guideId: "codigos-cajas-fuertes-operaciones",
      cat: "botin",
      name: "Brooks Boatworks · Caja Fuerte (6823)",
      zone: "Muelles · Port Gellhorn",
      x: 307.0,
      y: 377.0,
      trackable: true,
      price: "Código 6823 + Clunker 556",
      shortDesc: "Dos cajas fuertes (código 6823), fusil único Clunker 556 y todoterreno Vapid Smuggler Caracara.",
      thumb: "./assets/img/124_brooks_caja_6823.webp"
    },
    {
      id: "la-cascara-motel",
      guideId: "codigos-cajas-fuertes-operaciones",
      cat: "botin",
      name: "La Cascara Motel · Caja Fuerte (6969)",
      zone: "Gellhorn Ave · Port Gellhorn",
      x: 297.7,
      y: 387.7,
      trackable: true,
      price: "Código 6969 + Firebug",
      shortDesc: "Caja fuerte de la habitación del teniente (6969), botín y Vapid Firebug Dominator en el parking.",
      thumb: "./assets/img/128_cascara_firebug_dom.webp"
    },
    {
      id: "kingpin-bowling",
      guideId: "codigos-cajas-fuertes-operaciones",
      cat: "botin",
      name: "Kingpin Bowling · Caja Fuerte (0300)",
      zone: "Bolera abandonada · Port Gellhorn",
      x: 313.0,
      y: 411.2,
      trackable: false,
      price: "Código 0300 + Escopeta",
      shortDesc: "Caja fuerte en la oficina noreste (0300) junto a la escopeta única Gutterball Moreland 850.",
      thumb: "./assets/img/124_brooks_caja_6823.webp"
    },
    {
      id: "casa-guardia",
      guideId: "codigos-cajas-fuertes-operaciones",
      cat: "botin",
      name: "Casa Guardia · Caja Fuerte (1965)",
      zone: "Little Cuba · Vice City",
      x: 476.6,
      y: 500.2,
      trackable: false,
      price: "Código 1965 + FRA",
      shortDesc: "Acceso por la azotea de los Guardia Brothers: caja fuerte (1965) y arma única Guardia Brothers FRA.",
      thumb: "./assets/img/127_cascara_botin_oficina.webp"
    },
    {
      id: "nova-junkyard",
      guideId: "codigos-cajas-fuertes-operaciones",
      cat: "botin",
      name: "Nova Auto Junkyard · Caja Fuerte (7777)",
      zone: "Desguace M7 · Hamlet",
      x: 434.4,
      y: 618.4,
      trackable: false,
      price: "Código 7777 + KZ-59",
      shortDesc: "Código 7777 marcado en la sala lateral del garaje + arma única Marabunta Grande KZ-59.",
      thumb: "./assets/img/124_brooks_caja_6823.webp"
    },
    {
      id: "sunrise-rv-park",
      guideId: "codigos-cajas-fuertes-operaciones",
      cat: "botin",
      name: "Sunrise / Sunset RV Park · Caja (6769)",
      zone: "Pantanos · Grassrivers",
      x: 403.4,
      y: 654.7,
      trackable: false,
      price: "Código 6769 + Akulus",
      shortDesc: "Almacén del muelle con caja fuerte (6769) y revólver único Kingfishers Akulus en la caravana.",
      thumb: "./assets/img/127_cascara_botin_oficina.webp"
    },
    {
      id: "fleeca-key-lento",
      guideId: "codigos-cajas-fuertes-operaciones",
      cat: "botin",
      name: "Fleeca Key Lento · Caja Fuerte (1747)",
      zone: "Key Lento · Leonida Keys",
      x: 427.4,
      y: 704.0,
      trackable: false,
      price: "Código 1747",
      shortDesc: "Caja fuerte fija con código 1747 dentro de la sucursal Fleeca de Key Lento.",
      thumb: "./assets/img/121_fleeca_billetes_camara.webp"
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
      id: "pegassi-charred-toros",
      pinId: "charred-toros",
      relatedPins: ["charred-toros", "pns-stockyard"],
      cat: "especiales",
      badge: "Coche Especial",
      price: "$8,950 registro",
      title: "Pegassi Charred Toros (Set Donks)",
      subtitle: "SUV superdeportivo con conversión Donk, abierto, sin rastreador y $22,800 de valor de venta.",
      location: "La Perle · Junto a San4San (Vice City)",
      cover: "./assets/img/57_toros_patio_ficha.webp",
      summary: "Escondido en el patio de una casa de La Perle frente a la tienda verde 'Buy Sell Trade'. Sin cerradura, sin alarma y sin localizador.",
      facts: [
        { k: "Acceso", v: "Abierto · Seguridad desactivada" },
        { k: "Localizador", v: "Ninguno (Sin rastreador)" },
        { k: "Registro / Venta", v: "$8,950 reg. · $22,800 venta" },
        { k: "Set / Zona", v: "Donks · La Perle (Vice City)" }
      ],
      stats: null,
      tip: "<strong>Doble premio en la misma calle:</strong> a pocos metros en la casa contigua (sala de juegos) puedes recoger también el arma única <strong>Chromium W-10</strong>. Además, el Pay 'N' Spray de Stockyard está a menos de 2 manzanas.",
      carousel: [
        { role: "🗺️ Mapa exacto", img: "./assets/img/56_toros_mapa.webp", cap: "Ubicación en La Perle, justo al sur de Stockyard y junto a San4San." },
        { role: "📱 Ficha WAiNK", img: "./assets/img/57_toros_patio_ficha.webp", cap: "Escaneo oficial: abierto, sin localizador, venta $22,800 y registro $8,950." },
        { role: "🚗 Vista frontal", img: "./assets/img/58_toros_exterior_frente.webp", cap: "Aparcado en el patio de tierra frente al local verde BUY SELL TRADE." },
        { role: "🌆 En ruta al taller", img: "./assets/img/59_toros_conduccion.webp", cap: "Conducción inmediata hacia el Pay 'N' Spray de Stockyard sin alertas." }
      ],
      steps: [
        {
          short: "Ubicación",
          title: "Dirígete a La Perle junto a San4San",
          text: "Abre el mapa en el distrito de La Perle (al suroeste de Stockyard en Vice City). Busca el edificio verde rotulado 'BUY SELL TRADE': justo enfrente verás el patio vallado donde descansa el SUV.",
          img: "./assets/img/56_toros_mapa.webp",
          cap: "Marcador exacto del Pegassi Charred Toros en La Perle."
        },
        {
          short: "Escaneo",
          title: "Comprueba la ficha WAiNK en el patio",
          text: "Acércate al Pegassi Charred Toros dorado/negro con acabado carbonizado y llantas gigantes Donk. El escáner confirma acceso abierto, seguridad desactivada y cero rastreadores.",
          img: "./assets/img/57_toros_patio_ficha.webp",
          cap: "Ficha WAiNK confirmando registro de $8,950 y venta de $22,800."
        },
        {
          short: "Extracción",
          title: "Súbete directo y regístralo en Stockyard",
          text: "No necesitas ganzúa ni clonador de llaves: entra, arranca sin disparar ninguna alarma y conduce dos calles hacia el noreste hasta el Pay 'N' Spray de Stockyard para registrarlo por $8,950 (o venderlo por $22,800).",
          img: "./assets/img/59_toros_conduccion.webp",
          cap: "Salida limpia con el Charred Toros por las avenidas de Vice City."
        }
      ]
    },

    {
      id: "copperheads-gauntlet",
      pinId: "copperheads-gauntlet",
      relatedPins: ["copperheads-gauntlet", "pns-ambrosia"],
      cat: "especiales",
      badge: "Coche Especial",
      price: "Gratis (+ vinilo)",
      title: "Bravado Copperheads Gauntlet (Clout Chaser)",
      subtitle: "Muscle car Hellfire azul y naranja del equipo Ambrosia Copperheads que desbloquea su diseño en Vice Vinyl.",
      location: "Garaje residencial · Orilla este de Ambrosia",
      cover: "./assets/img/63_copper_ficha_waink.webp",
      summary: "Aparcado dentro del garaje abierto de un superfan en la península de Ambrosia. Al robarlo desbloqueas permanentemente el vinilo Copperheads Racer.",
      facts: [
        { k: "Acceso", v: "Cerrado · Sin alarma" },
        { k: "Localizador", v: "Estándar (desactivar/taller)" },
        { k: "Extra", v: "Desbloquea vinilo Vice Vinyl" },
        { k: "Set / Zona", v: "Clout Chaser · Ambrosia" }
      ],
      stats: null,
      tip: "<strong>Regalo permanente:</strong> nada más subirte al coche verás el aviso <em>+ Copperheads Racer</em> que desbloquea esta decoración deportiva para comprar en <strong>Vice Vinyl</strong>. Lleva el coche al Pay 'N' Spray de Ambrosia a pocos segundos.",
      carousel: [
        { role: "🗺️ Mapa regional", img: "./assets/img/60_copper_mapa_regional.webp", cap: "Península de Ambrosia a orillas del Lago Leonida." },
        { role: "📍 Mapa exacto", img: "./assets/img/61_copper_mapa_exacto.webp", cap: "Calle residencial junto a la costa este de Ambrosia." },
        { role: "🚪 Entrada garaje", img: "./assets/img/62_copper_garaje.webp", cap: "Garaje abierto reconocible por el póster 'ARMED WOMEN' y la canasta arriba." },
        { role: "📱 Ficha WAiNK", img: "./assets/img/63_copper_ficha_waink.webp", cap: "Bravado Copperheads Gauntlet: cerrado, seguridad ninguna, rastreador estándar." },
        { role: "🛣️ En carretera", img: "./assets/img/64_copper_autopista.webp", cap: "Saliendo por la autopista costera tras asegurar el muscle car." }
      ],
      steps: [
        {
          short: "Mapa",
          title: "Viaja a la costa este de Ambrosia",
          text: "En la península de Ambrosia (orilla sur del Lago Leonida), baja hacia la calle residencial pegada al agua al este de la localidad.",
          img: "./assets/img/61_copper_mapa_exacto.webp",
          cap: "Ubicación exacta de la vivienda del aficionado en Ambrosia."
        },
        {
          short: "Garaje",
          title: "Localiza el garaje con el póster en la puerta",
          text: "Verás una casa con el portón del garaje levantado, una canasta de baloncesto encima y un póster beige de 'ARMED WOMEN' en la pared izquierda. Dentro aguarda el Gauntlet azul con franjas naranjas.",
          img: "./assets/img/62_copper_garaje.webp",
          cap: "Interior del garaje con el Copperheads Gauntlet estacionado."
        },
        {
          short: "Escaneo",
          title: "Fuerza la cerradura (sin alarma)",
          text: "El escáner WAiNK muestra acceso cerrado, seguridad ninguna y localizador estándar. Como no tiene alarma, puedes forzar la cerradura con calma (o usar el Clonador de Llaves).",
          img: "./assets/img/63_copper_ficha_waink.webp",
          cap: "Ficha WAiNK del Bravado Copperheads Gauntlet dentro del garaje."
        },
        {
          short: "Taller",
          title: "Desbloquea el vinilo y regístralo en Ambrosia",
          text: "Al entrar desbloquearás la pintura oficial Copperheads Racer en Vice Vinyl. Conduce rápido hacia el Pay 'N' Spray de Ambrosia para retirar el rastreador estándar y quedártelo.",
          img: "./assets/img/64_copper_autopista.webp",
          cap: "El Copperheads Gauntlet rodando a toda velocidad por Ambrosia."
        }
      ]
    },

    {
      id: "brimstone-golfer",
      pinId: "brimstone-golfer",
      relatedPins: ["brimstone-golfer", "pns-ocean-beach", "pns-stockyard"],
      cat: "especiales",
      badge: "Coche Especial",
      price: "Gratis sin rastreador",
      title: "Vapid Brimstone Golfer (Set Hot Rods)",
      subtitle: "Mini Hot Rod artesanal del año 32 con llamas azules oculto en una mansión de Leaf Links.",
      location: "Mansión junto al campo de golf · Leaf Links (Vice Beach)",
      cover: "./assets/img/68_golfer_garaje_ficha.webp",
      summary: "Un carrito de golf convertido en Hot Rod clásico aparcado sobre una alfombra persa dentro de un garaje de lujo. Totalmente abierto y sin rastreador.",
      facts: [
        { k: "Acceso", v: "Abierto · Sin seguridad" },
        { k: "Localizador", v: "Ninguno (Sin rastreador)" },
        { k: "Set", v: "Hot Rods (1/19)" },
        { k: "Zona", v: "Leaf Links (Vice Beach)" }
      ],
      stats: null,
      tip: "<strong>Salida limpia:</strong> al subirte, conduce por el camino de piedra bordeando los setos y el portón de hierro forjado de la mansión se abrirá automáticamente sin que los jardineros te den problemas.",
      carousel: [
        { role: "🗺️ Mapa regional", img: "./assets/img/65_golfer_mapa_regional.webp", cap: "Isla del club de golf Leaf Links al norte de Vice Beach." },
        { role: "📍 Mapa exacto", img: "./assets/img/66_golfer_mapa_exacto.webp", cap: "Mansión esquinera junto al canal oeste de Leaf Links." },
        { role: "🏡 Jardín mansión", img: "./assets/img/67_golfer_jardin_mansion.webp", cap: "Cruza el césped junto a la pista de baloncesto hacia el garaje abierto." },
        { role: "📱 Ficha WAiNK", img: "./assets/img/68_golfer_garaje_ficha.webp", cap: "Vapid Brimstone Golfer sobre la alfombra: abierto, sin seguridad ni rastreador." },
        { role: "🚪 Portón salida", img: "./assets/img/69_golfer_porton_salida.webp", cap: "El portón de hierro forjado se abre automáticamente al acercarte." },
        { role: "🚗 Perfil en calle", img: "./assets/img/70_golfer_perfil_calle.webp", cap: "Detalle lateral de las llamas turquesas y llantas personalizadas." }
      ],
      steps: [
        {
          short: "Mapa",
          title: "Llega a la mansión oeste de Leaf Links",
          text: "Cruza hacia las islas del campo de golf Leaf Links en Vice Beach y dirígete a la gran mansión situada en la punta suroeste junto al canal.",
          img: "./assets/img/66_golfer_mapa_exacto.webp",
          cap: "Ubicación exacta de la mansión en Leaf Links."
        },
        {
          short: "Jardín",
          title: "Bordeando la pista hasta el garaje",
          text: "Entra en los jardines de la propiedad, bordea la pista deportiva azul sobre el césped y dirígete a la puerta abierta del garaje de la casa principal.",
          img: "./assets/img/67_golfer_jardin_mansion.webp",
          cap: "Acceso por el jardín principal hacia el garaje de la mansión."
        },
        {
          short: "Garaje",
          title: "Escanea y sube al Brimstone Golfer",
          text: "Lo verás aparcado como una pieza de museo sobre una alfombra oriental. Está completamente desbloqueado, sin seguridad y sin rastreador, y cuenta para la colección Hot Rods (1/19).",
          img: "./assets/img/68_golfer_garaje_ficha.webp",
          cap: "Ficha WAiNK del Vapid Brimstone Golfer en el interior del garaje."
        },
        {
          short: "Salida",
          title: "Sal por el portón automático",
          text: "Conduce por el sendero de adoquines entre los setos hasta el gran portón de hierro forjado; se abrirá solo para dejarte salir directo hacia Delamore Dr.",
          img: "./assets/img/69_golfer_porton_salida.webp",
          cap: "Saliendo de la finca sin levantar sospechas."
        }
      ]
    },

    {
      id: "royal-sanchez",
      pinId: "royal-sanchez",
      relatedPins: ["royal-sanchez", "caliente-picador", "pns-hamlet"],
      cat: "especiales",
      badge: "Moto Especial",
      price: "$3,950 registro",
      title: "Maibatsu Royal Sanchez (Contenedor SCOOP)",
      subtitle: "Moto de motocross especial escondida en un contenedor amarillo sellado en la estación abandonada.",
      location: "Estación ferroviaria abandonada · North Mariana County",
      cover: "./assets/img/74_sanchez_ficha_interior.webp",
      summary: "Oculta en un contenedor SCOOP amarillo pegado a la nave en ruinas. Corta el candado con la amoladora para llevártela gratis y sin rastreador.",
      facts: [
        { k: "Acceso", v: "Abierta · Cortar candado SCOOP" },
        { k: "Localizador", v: "Ninguno (Sin rastreador)" },
        { k: "Registro / Venta", v: "$3,950 reg. · $1,155 venta" },
        { k: "Extra cercano", v: "Caliente Picador a 50 metros" }
      ],
      stats: null,
      tip: "<strong>2×1 en el mismo viaje:</strong> en este mismísimo patio ferroviario abandonado, a menos de 50 metros de este contenedor, está también el <strong>Declasse Caliente Picador</strong> (con su puzle del bulldozer). ¡Aprovéchalo en la misma visita!",
      carousel: [
        { role: "🗺️ Mapa exacto", img: "./assets/img/71_sanchez_mapa.webp", cap: "Patio ferroviario abandonado en North Mariana County, al norte de Watson Bay." },
        { role: "📦 Contenedor SCOOP", img: "./assets/img/72_sanchez_contenedor.webp", cap: "Contenedor amarillo SCOOP pegado a la fachada derruida de ladrillo." },
        { role: "🔧 Cortar candado", img: "./assets/img/73_sanchez_amoladora.webp", cap: "Usa la amoladora para reventar el cierre metálico del contenedor." },
        { role: "📱 Ficha WAiNK", img: "./assets/img/74_sanchez_ficha_interior.webp", cap: "Maibatsu Royal Sanchez: abierta, sin rastreador, registro $3,950." },
        { role: "🏍️ En carretera", img: "./assets/img/75_sanchez_carretera.webp", cap: "Escapando por las carreteras de Grassrivers hacia Pay 'N' Spray Hamlet." }
      ],
      steps: [
        {
          short: "Mapa",
          title: "Ve al patio ferroviario de North Mariana",
          text: "Conduce al antiguo recinto ferroviario abandonado al norte de Watson Bay y al oeste de Hamlet, junto al cruce de vías en Grassrivers.",
          img: "./assets/img/71_sanchez_mapa.webp",
          cap: "Ubicación exacta del contenedor amarillo en el mapa."
        },
        {
          short: "Contenedor",
          title: "Encuentra el contenedor amarillo SCOOP junto a la ruina",
          text: "Rodea la vieja nave de ladrillo cubierta de vegetación y verás un contenedor amarillo marcado 'SCOOP' encajado entre la pared y un contenedor granate.",
          img: "./assets/img/72_sanchez_contenedor.webp",
          cap: "Contenedor SCOOP amarillo junto a los palés de madera."
        },
        {
          short: "Amoladora",
          title: "Corta el candado del contenedor",
          text: "Acércate a la puerta del contenedor y mantén el botón de acción para cortar el candado metálico con la amoladora.",
          img: "./assets/img/73_sanchez_amoladora.webp",
          cap: "Cortando el candado del contenedor SCOOP con la amoladora."
        },
        {
          short: "Extracción",
          title: "Saca la Royal Sanchez y regístrala por $3,950",
          text: "La moto está lista y desbloqueada dentro, sin seguridad ni rastreador. Súbete y llévala al Pay 'N' Spray de Hamlet para registrarla por solo $3,950.",
          img: "./assets/img/74_sanchez_ficha_interior.webp",
          cap: "Ficha WAiNK de la Maibatsu Royal Sanchez en el interior."
        }
      ]
    },

    {
      id: "caliente-picador",
      pinId: "caliente-picador",
      relatedPins: ["caliente-picador", "royal-sanchez", "pns-hamlet"],
      cat: "especiales",
      badge: "Coche Especial",
      price: "$2,950 registro",
      title: "Declasse Caliente Picador (Puzle Bulldozer)",
      subtitle: "Hot Rod del 72 con motor sobrealimentado (matrícula NVR L8) tras un contenedor bloqueado.",
      location: "Estación ferroviaria abandonada · North Mariana County",
      cover: "./assets/img/80_picador_ficha_waink.webp",
      summary: "El coche más divertido de liberar: sube al bulldozer HVY Dozer del patio, empuja el contenedor que bloquea la puerta y abre el SCOOP para reclamarlo gratis.",
      facts: [
        { k: "Acceso", v: "Abierto · Puzle HVY Dozer" },
        { k: "Localizador", v: "Ninguno (Sin rastreador)" },
        { k: "Registro / Venta", v: "$2,950 reg. · $7,520 venta" },
        { k: "Set / Matrícula", v: "Hot Rods · Placa NVR L8" }
      ],
      stats: null,
      tip: "<strong>Precio ganga:</strong> registrar el Caliente Picador cuesta apenas <strong>$2,950</strong> (y su venta da $7,520), no tiene rastreador ni alarma, y lleva sobrealimentador expuesto y pintura de llamas de fábrica.",
      carousel: [
        { role: "🗺️ Mapa exacto", img: "./assets/img/76_picador_mapa.webp", cap: "En el mismo patio ferroviario de North Mariana que la Royal Sanchez." },
        { role: "🚜 Subir al Dozer", img: "./assets/img/77_picador_bulldozer.webp", cap: "Sube a la excavadora amarilla HVY Dozer aparcada en el solar." },
        { role: "📦 Empujar contenedor", img: "./assets/img/78_picador_empujar_cont.webp", cap: "Usa la pala del bulldozer para apartar el contenedor marrón que tapona la puerta." },
        { role: "🚗 Interior SCOOP", img: "./assets/img/79_picador_interior_nvr.webp", cap: "Tras cortar el candado aparece el Declasse azul con matrícula NVR L8." },
        { role: "📱 Ficha WAiNK", img: "./assets/img/80_picador_ficha_waink.webp", cap: "Abierto, sin seguridad ni rastreador, venta $7,520 y registro $2,950." },
        { role: "🛣️ En ruta", img: "./assets/img/81_picador_carretera.webp", cap: "Saliendo por el camino de tierra hacia Pay 'N' Spray Hamlet." }
      ],
      steps: [
        {
          short: "Mapa",
          title: "Localiza el grupo de contenedores en el patio ferroviario",
          text: "En el lado oeste del mismo recinto ferroviario abandonado de North Mariana County verás un grupo de tres contenedores y una excavadora amarilla HVY Dozer.",
          img: "./assets/img/76_picador_mapa.webp",
          cap: "Ubicación del puzle de contenedores en North Mariana."
        },
        {
          short: "Bulldozer",
          title: "Sube al HVY Dozer amarillo",
          text: "El contenedor naranja SCOOP que guarda el coche tiene otro contenedor marrón cruzado delante de sus puertas. Corre hacia la excavadora HVY Dozer aparcada al lado y súbete.",
          img: "./assets/img/77_picador_bulldozer.webp",
          cap: "Subiendo a la cabina del bulldozer HVY Dozer."
        },
        {
          short: "Empujar",
          title: "Aparta el contenedor bloqueador con la pala",
          text: "Coloca la pala frontal del bulldozer contra el contenedor marrón atravesado y acelera con fuerza para arrastrarlo hacia un lado hasta despejar por completo la puerta del SCOOP naranja.",
          img: "./assets/img/78_picador_empujar_cont.webp",
          cap: "Empujando el contenedor marrón con el bulldozer para liberar el acceso."
        },
        {
          short: "Abrir SCOOP",
          title: "Corta el candado y descubre el Hot Rod",
          text: "Bájate del bulldozer, usa la amoladora en el candado del contenedor naranja y abre las hojas: dentro espera el Declasse Caliente Picador azul con alerón y matrícula 'NVR L8'.",
          img: "./assets/img/79_picador_interior_nvr.webp",
          cap: "El Declasse Caliente Picador recién descubierto dentro del contenedor."
        },
        {
          short: "Registro",
          title: "Sácalo y regístralo por $2,950",
          text: "No tiene cerradura, alarma ni rastreador. Conduce tranquilamente hacia el este hasta el Pay 'N' Spray de Hamlet para registrarlo por solo $2,950.",
          img: "./assets/img/80_picador_ficha_waink.webp",
          cap: "Ficha oficial WAiNK confirmando registro de $2,950."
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
      id: "base-militar-mile-zero",
      pinId: "mile-zero-base",
      relatedPins: ["mile-zero-base", "mile-zero-tanks", "mile-zero-lazer", "mile-zero-valkyrie"],
      cat: "militares",
      badge: "Base Militar",
      price: "Gratis (Acceso Cap. 1)",
      title: "Base Militar Mile Zero: Tanque Rhino, Caza P-996 Lazer y Valkyrie",
      subtitle: "Cómo colarte por el salto sureste, robar un Tanque Rhino desbloqueado, despegar el P-996 Lazer y el truco del Valkyrie.",
      location: "Mile Zero Air Station · Goose Key (Leonida Keys)",
      cover: "./assets/img/87_milezero_lazer_pista.webp",
      summary: "Guía táctica de la única base militar de GTA 6: entra desde el Capítulo 1 sin llaves ni hackeo, roba tanques Rhino y cazas Lazer o escapa sin cazas perseguidores con el Valkyrie.",
      facts: [
        { k: "Ubicación", v: "Goose Key (extremo suroeste)" },
        { k: "Acceso fácil", v: "Salto acrobático sureste" },
        { k: "Nivel búsqueda", v: "3★ al entrar → 6★ en combate" },
        { k: "Truco Valkyrie", v: "No envía cazas perseguidores" }
      ],
      stats: null,
      tip: "<strong>Trucos clave de Mile Zero:</strong> los <strong>Tanques Rhino</strong> están completamente desbloqueados (sin hackeo ni llave). Si buscas escapar por aire sin que despeguen cazas militares a derribarte, roba el <strong>Buckingham Valkyrie</strong> del helipuerto junto a la estación de bomberos de Mile Zero. Además, volar a baja altitud reduce la detección policial.",
      carousel: [
        { role: "🗺️ Mapa Mile Zero", img: "./assets/img/82_milezero_mapa.webp", cap: "Mile Zero Air Station en Goose Key, al oeste de Southwind en los Cayos de Leonida." },
        { role: "🚧 Salto de entrada", img: "./assets/img/83_milezero_salto_valla.webp", cap: "Usa la rampa de tierra del salto acrobático sureste para saltar limpiamente sobre la valla." },
        { role: "🪖 Tanques y APC", img: "./assets/img/84_milezero_tanques_apc.webp", cap: "Más de 10 tanques Rhino y blindados APC estacionados en fila en la zona norte." },
        { role: "🔑 Subir al Rhino", img: "./assets/img/85_milezero_subir_rhino.webp", cap: "Los Rhino están abiertos de serie: súbete directo sin clonador de llaves." },
        { role: "💥 Combate 6★", img: "./assets/img/86_milezero_rhino_combate.webp", cap: "El Tanque Rhino #19 resistiendo fuego pesado dentro de la base aérea." },
        { role: "✈️ Caza P-996 Lazer", img: "./assets/img/87_milezero_lazer_pista.webp", cap: "Cazas P-996 Lazer aparcados junto a los hangares centrales listos para volar." },
        { role: "🛫 Despegue pista", img: "./assets/img/88_milezero_lazer_despegue.webp", cap: "Postquemador al máximo sorteando los demás cazas de la plataforma." },
        { role: "☁️ Vuelo supersónico", img: "./assets/img/89_milezero_lazer_vuelo.webp", cap: "Dominando el espacio aéreo de los Cayos de Leonida con el P-996 Lazer." }
      ],
      steps: [
        {
          short: "Mapa",
          title: "Viaja hasta Mile Zero Air Station en Goose Key",
          text: "Conduce hacia el extremo suroeste de los Cayos de Leonida (Mariana County) hasta la isla de Goose Key, justo al oeste de Southwind. La base está abierta desde el Capítulo 1.",
          img: "./assets/img/82_milezero_mapa.webp",
          cap: "Ubicación exacta de la base aérea Mile Zero y el acceso sureste."
        },
        {
          short: "Salto valla",
          title: "Entra volando por el salto acrobático sureste",
          text: "En lugar de atacar la garita principal, acelera por la carretera del sureste de la base y toma la rampa de tierra junto a las barreras amarillas para saltar directamente por encima de la valla perimetral con alambrada.",
          img: "./assets/img/83_milezero_salto_valla.webp",
          cap: "Saltando la valla de Mile Zero Air Station con un vehículo rápido."
        },
        {
          short: "Tanques Rhino",
          title: "Localiza la fila de Tanques Rhino y APC en el norte",
          text: "Gira hacia la explanada norte junto a los hangares: verás más de diez Tanques Rhino y vehículos blindados APC estacionados en batería. Todos están desbloqueados; acércate y pulsa el botón de subir directamente.",
          img: "./assets/img/84_milezero_tanques_apc.webp",
          cap: "APC y fila completa de Tanques Rhino en la explanada norte."
        },
        {
          short: "Pilotar Rhino",
          title: "Resiste las 6 estrellas con el cañón principal",
          text: "Nada más subirte al Rhino saltarás a nivel alto de búsqueda (hasta 6★). Recuerda que los vehículos militares llevan rastreador militar y no se pueden guardar en Pay 'N' Spray (para un tanque permanente, mira la guía del Búnker del Presidente Russo).",
          img: "./assets/img/85_milezero_subir_rhino.webp",
          cap: "Subiendo al Tanque Rhino sin necesidad de hackear ni forzar cerraduras."
        },
        {
          short: "Caza Lazer",
          title: "Dirígete a los hangares centrales por el P-996 Lazer",
          text: "Si prefieres el caza de combate, conduce directo al centro de la plataforma frente a los hangares gigantes. Encontrarás varios P-996 Lazer estacionados en línea listos para entrar en cabina.",
          img: "./assets/img/87_milezero_lazer_pista.webp",
          cap: "Caza P-996 Lazer estacionado en la plataforma principal."
        },
        {
          short: "Despegue",
          title: "Despega a ras del mar o usa el Valkyrie sin cazas",
          text: "Acelera a fondo con el postquemador nada más cerrar la cúpula y asciende rápido haciendo giros cerrados para esquivar misiles, luego vuela bajo sobre el agua para despistar a la policía. Alternativa sigilosa: el Buckingham Valkyrie del helipuerto de bomberos (pin noreste) no activa cazas perseguidores.",
          img: "./assets/img/88_milezero_lazer_despegue.webp",
          cap: "Despegue a máxima potencia del P-996 Lazer desde Mile Zero."
        }
      ]
    },

    {
      id: "bunker-russo-tanque-ridgway",
      pinId: "russo-ridgway",
      relatedPins: ["russo-ridgway", "russo-sharktooth", "russo-apartment"],
      cat: "militares",
      badge: "Secreto Militar",
      price: "Gratis permanente",
      title: "Búnkeres del Presidente Russo y Tanque Secreto Hauners Ridgway",
      subtitle: "Cadena secreta completa con los 3 códigos (010317, 2975 y 085355), tanque gratis sin rastreador y 2 armas únicas.",
      location: "Vice City → Sharktooth Island → Búnker IAA Big Pine",
      cover: "./assets/img/98_russo_ridgway_bahia.webp",
      summary: "Desbloquea el búnker subterráneo de la IAA en Big Pine para conseguir el tanque secreto Hauners Ridgway (reaparece siempre sin estrellas), la pistola de Russo y el fusil único Cold War 556.",
      facts: [
        { k: "Búnker #1 (Sharktooth)", v: "Puerta 010317 · Caja 2975" },
        { k: "Búnker #2 (Big Pine)", v: "Teclado árbol: 085355" },
        { k: "Vehículo premio", v: "Tanque Hauners Ridgway" },
        { k: "Armas únicas", v: "Russo 1922 + Cold War 556" }
      ],
      stats: null,
      tip: "<strong>¿Se puede guardar el tanque?</strong> Pay 'N' Spray no acepta tanques por tamaño, pero una vez desbloqueado el búnker de Big Pine, el <strong>Hauners Ridgway reaparece permanentemente gratis</strong> en su bahía cada vez que vuelvas, sin rastreador militar ni policía. Bonus: vuelve después a pulsar el botón de la sala de control para el evento <em>Project Rumba</em> y la pistola <strong>Brainwasher 1922</strong>.",
      carousel: [
        { role: "🗺️ Inicio Memorial", img: "./assets/img/90_russo_mapa_memorial.webp", cap: "Paso 1: habla con el veterano José Bermúdez en el Friends of Freedom Memorial (Catalan Blvd)." },
        { role: "🏠 Piso Little Cuba", img: "./assets/img/91_russo_piso_cuba.webp", cap: "Paso 2: apartamento salmón con bandera cubana en Little Cuba para escuchar la pista." },
        { role: "🏝️ Búnker Sharktooth", img: "./assets/img/92_russo_bunker_sharktooth.webp", cap: "Paso 3: búnker oculto en la playa de Sharktooth Island (código 010317)." },
        { role: "🔐 Caja fuerte 2975", img: "./assets/img/93_russo_caja_fuerte_2975.webp", cap: "Abre la caja fuerte con 2975 para la Pistola 1922 de Russo y la foto 'OBSESS' (085355)." },
        { role: "📍 Mapa Big Pine", img: "./assets/img/94_russo_mapa_bigpine.webp", cap: "Paso 4: ubicación exacta del Búnker #2 (Sitio Negro IAA) junto a Tola Bay." },
        { role: "⌨️ Teclado en árbol", img: "./assets/img/95_russo_teclado_arbol.webp", cap: "Introduce 085355 en la caja verde clavada al árbol junto a la escotilla." },
        { role: "🕳️ Escotilla bosque", img: "./assets/img/96_russo_escotilla_bosque.webp", cap: "Baja por la trampilla subterránea hacia las instalaciones secretas de la IAA." },
        { role: "🔫 Cold War 556", img: "./assets/img/97_russo_coldwar556.webp", cap: "Recoge el fusil de asalto único Cold War 556 apoyado en las cajas de la bahía." },
        { role: "🪖 Tanque Ridgway", img: "./assets/img/98_russo_ridgway_bahia.webp", cap: "El Tanque Secreto Hauners Ridgway esperando en el garaje subterráneo." },
        { role: "🛣️ En libertad", img: "./assets/img/99_russo_ridgway_carretera.webp", cap: "Saliendo por Grassrivers en el Hauners Ridgway sin nivel de búsqueda." }
      ],
      steps: [
        {
          short: "Memorial y piso",
          title: "Habla con José Bermúdez y registra su piso en Little Cuba",
          text: "Ve al Friends of Freedom Memorial (Catalan Blvd, este de Downtown Vice City) y habla con el veterano José Bermúdez sentado contra el muro de piedra. Después dirígete a su apartamento en Little Cuba (edificio salmón con bandera cubana en el balcón) para revisar el tablón y escuchar la cinta sobre el cumpleaños de Russo.",
          img: "./assets/img/91_russo_piso_cuba.webp",
          cap: "Entrada al apartamento de José Bermúdez con la bandera cubana."
        },
        {
          short: "Sharktooth 010317",
          title: "Infiltra el Búnker #1 en Sharktooth Island (010317)",
          text: "Navega o vuela hasta Sharktooth Island (la islita al norte de Waning Sands). Busca el búnker de hormigón lleno de grafitis en la arena e introduce el código 010317 en el teclado para abrir la puerta.",
          img: "./assets/img/92_russo_bunker_sharktooth.webp",
          cap: "Entrada camuflada del Búnker #1 en Sharktooth Island."
        },
        {
          short: "Caja 2975",
          title: "Abre la caja fuerte (2975), recoge la pistola y descifra OBSESS",
          text: "Activa el interruptor de corriente al fondo del túnel, atiende el teléfono del escritorio y abre la caja fuerte con el código 2975. Recoge la Pistola 1922 del Presidente Russo y dale la vuelta a la foto secreta: en formato calculadora 'OBSESS' revela el código 085355.",
          img: "./assets/img/93_russo_caja_fuerte_2975.webp",
          cap: "Caja fuerte del búnker de Sharktooth Island (código 2975)."
        },
        {
          short: "Búnker Big Pine",
          title: "Localiza la escotilla en el bosque de Big Pine y marca 085355",
          text: "Viaja al límite entre Big Pine y Grassrivers (North Mariana County, junto a Tola Bay). Entre los pinos verás una trampilla metálica en el suelo y un teclado verde sujeto a un árbol cercano: introduce 085355 para abrir la escotilla y bajar.",
          img: "./assets/img/95_russo_teclado_arbol.webp",
          cap: "Introduciendo el código 085355 en el teclado oculto en el árbol."
        },
        {
          short: "Cold War 556",
          title: "Restaura la energía y recoge el fusil único Cold War 556",
          text: "Baja al Sitio Negro subterráneo de la IAA, activa el cuadro eléctrico principal al fondo a la izquierda y avanza hacia la bahía de vehículos. Antes de subirte al tanque, recoge el fusil de asalto único COLD WAR 556 apoyado junto a las cajas de madera.",
          img: "./assets/img/97_russo_coldwar556.webp",
          cap: "Recogiendo el fusil único Cold War 556 dentro del búnker IAA."
        },
        {
          short: "Tanque Ridgway",
          title: "Conduce el Tanque Secreto Hauners Ridgway",
          text: "Sube al tanque Hauners Ridgway estacionado en el centro de la bahía subterránea y sal al exterior por el portón de hormigón camuflado en el bosque. Reaparecerá siempre aquí gratis cuando quieras usarlo.",
          img: "./assets/img/98_russo_ridgway_bahia.webp",
          cap: "El tanque Hauners Ridgway en la bahía del búnker IAA mirando hacia la salida."
        }
      ]
    },

    {
      id: "black-eagle-armas-doradas",
      pinId: "black-eagle-m306",
      relatedPins: ["black-eagle-m306"],
      cat: "armas",
      badge: "2 Armas Doradas",
      price: "Gratis (789987 / 031462)",
      title: "Black Eagle Import: Rifle M306 TMR y Pistola Kalinga .50",
      subtitle: "Dos armas doradas exclusivas en el mismo almacén: puzle con carretilla elevadora y caja fuerte BZI.",
      location: "Distribuidora Black Eagle · Norte de Balsero",
      cover: "./assets/img/103_blackeagle_m306_tmr.webp",
      summary: "Infiltra la trastienda de la distribuidora oficial de Ammu-Nation para conseguir gratis el rifle táctico dorado M306 TMR (saltando la jaula con la carretilla) y la pistola Kalinga .50.",
      facts: [
        { k: "Arma #1", v: "Black Eagle M306 TMR Rifle" },
        { k: "Arma #2", v: "Black Eagle Kalinga .50" },
        { k: "Código puerta BZI", v: "789987" },
        { k: "Código caja fuerte", v: "031462" }
      ],
      stats: null,
      tip: "<strong>Doble recompensa rápida:</strong> recuerda que las armas únicas recogidas en mundo abierto se guardan permanentemente en tu arsenal/armario. En la tienda frontal de Black Eagle también se venden en exclusiva las armas únicas <em>Nitepower AZ1200</em> y <em>Nite Raptor K17</em>.",
      carousel: [
        { role: "🗺️ Mapa Black Eagle", img: "./assets/img/100_blackeagle_mapa.webp", cap: "Distribuidora Black Eagle al sur del Lago Leonida y norte de Vice-Dale County." },
        { role: "🚪 Muelle carga", img: "./assets/img/101_blackeagle_entrada.webp", cap: "Entra al almacén trasero rodeando el camión plataforma de carga." },
        { role: "🚜 Puzle carretilla", img: "./assets/img/102_blackeagle_carretilla.webp", cap: "Sube los palés con la carretilla elevadora junto a la jaula metálica para trepar por encima." },
        { role: "🔫 Rifle M306 TMR", img: "./assets/img/103_blackeagle_m306_tmr.webp", cap: "Maletín abierto dentro de la jaula con el Black Eagle Import M306 TMR Rifle." },
        { role: "⌨️ Puerta BZI 789987", img: "./assets/img/104_blackeagle_teclado_bzi.webp", cap: "Introduce 789987 en el teclado junto al logotipo BZI para entrar al despacho." },
        { role: "🔫 Kalinga .50 (031462)", img: "./assets/img/105_blackeagle_kalinga50.webp", cap: "Abre la caja fuerte con 031462 para dinero y la pistola dorada Kalinga .50." }
      ],
      steps: [
        {
          short: "Entrada",
          title: "Accede a la zona de almacén trasero de Black Eagle",
          text: "Ve a la gran distribuidora Black Eagle (sur del Lago Leonida, norte de Balsero) y rodea el edificio hasta el muelle lateral donde está aparcado el camión plataforma para colarte en la nave interior.",
          img: "./assets/img/101_blackeagle_entrada.webp",
          cap: "Acceso al almacén trasero por el muelle de carga."
        },
        {
          short: "Carretilla",
          title: "Usa la carretilla elevadora para saltar la jaula de seguridad",
          text: "Dentro del almacén verás una jaula de malla metálica cerrada con el maletín del rifle dentro. Súbete a la carretilla elevadora amarilla, recoge una pila de palés de madera, acércala al borde de la jaula y elévala al máximo para trepar y caer dentro.",
          img: "./assets/img/102_blackeagle_carretilla.webp",
          cap: "Colocando la pila de palés elevada junto a la jaula metálica."
        },
        {
          short: "Rifle M306",
          title: "Recoge el Black Eagle Import M306 TMR Rifle",
          text: "Una vez dentro del recinto enjaulado, abre el maletín sobre la mesa junto a las estanterías para equipar el rifle único Black Eagle Import M306 TMR.",
          img: "./assets/img/103_blackeagle_m306_tmr.webp",
          cap: "Maletín del Black Eagle Import M306 TMR Rifle dentro de la jaula."
        },
        {
          short: "Puerta BZI",
          title: "Abre la puerta BZI con el código 789987",
          text: "Ponte la máscara si hay personal cerca, busca la puerta metálica de oficina marcada con el emblema 'BZI' y marca el código 789987 en el teclado numérico.",
          img: "./assets/img/104_blackeagle_teclado_bzi.webp",
          cap: "Introduciendo el código 789987 en el panel de la puerta BZI."
        },
        {
          short: "Kalinga .50",
          title: "Abre la caja fuerte (031462) para la Kalinga .50",
          text: "Dentro del despacho localiza la caja fuerte gris junto a las archivadoras, introduce el código 031462 y recoge los fajos de efectivo junto a la pistola única Black Eagle Import Kalinga .50.",
          img: "./assets/img/105_blackeagle_kalinga50.webp",
          cap: "Caja fuerte abierta con efectivo y la pistola Black Eagle Import Kalinga .50."
        }
      ]
    },

    {
      id: "cockroach-xtreme-556",
      pinId: "cockroach-556",
      relatedPins: ["cockroach-556"],
      cat: "armas",
      badge: "2 Armas Únicas",
      price: "Gratis sin enemigos",
      title: "Fusil Cockroach Xtreme 556 y Lanzagranadas GLR40",
      subtitle: "Dos armas únicas gratis, blindaje corporal y carta coleccionable dentro de un garaje preparacionista.",
      location: "Garaje preparacionista · Vice-Dale County",
      cover: "./assets/img/109_cockroach_rifle_556.webp",
      summary: "Levanta la persiana rodeada de paquetes de papel higiénico en Vice-Dale County para encontrar sin combate el fusil único Cockroach Xtreme 556 y el lanzagranadas Deever Tech GLR40.",
      facts: [
        { k: "Arma #1", v: "Cockroach Xtreme 556" },
        { k: "Arma #2", v: "Lanzagranadas Deever GLR40" },
        { k: "Botín extra", v: "Chaleco antibalas + Carta" },
        { k: "Enemigos", v: "Ninguno (100% gratis)" }
      ],
      stats: null,
      tip: "<strong>Regalo rápido desde el inicio:</strong> no hay enemigos ni cerraduras complejas. Nada más entrar recoge el <strong>chaleco antibalas</strong> entre el papel higiénico, el fusil al fondo, el lanzagranadas <strong>Deever Tech GLR40</strong> y la carta coleccionable en la estantería.",
      carousel: [
        { role: "🗺️ Mapa exacto", img: "./assets/img/106_cockroach_mapa.webp", cap: "Ubicación del garaje al sur de Vice City / Vice-Dale County." },
        { role: "🚪 Persiana entrada", img: "./assets/img/107_cockroach_persiana.webp", cap: "Reconocible al instante por los paquetes de papel higiénico en la puerta." },
        { role: "🧻 Interior garaje", img: "./assets/img/108_cockroach_garaje_papel.webp", cap: "Garaje preparacionista repleto de provisiones y chaleco antibalas." },
        { role: "🔫 Fusil 556 + GLR40", img: "./assets/img/109_cockroach_rifle_556.webp", cap: "El fusil Cockroach Xtreme 556 al fondo junto al lanzagranadas GLR40." }
      ],
      steps: [
        {
          short: "Mapa",
          title: "Dirígete al garaje preparacionista en Vice-Dale County",
          text: "Marca el edificio al suroeste de Vice City en Vice-Dale County (muy cerca de las avenidas de Tequesta). No necesitas completar ninguna misión previa.",
          img: "./assets/img/106_cockroach_mapa.webp",
          cap: "Marcador exacto del garaje preparacionista en el mapa."
        },
        {
          short: "Persiana",
          title: "Levanta la persiana junto a los paquetes de papel higiénico",
          text: "Verás un garaje de fachada rosa oscuro con una persiana metálica entreabierta y dos paquetes grandes de papel higiénico tirados en el suelo. Acércate para subir la persiana y pasar.",
          img: "./assets/img/107_cockroach_persiana.webp",
          cap: "Subiendo la persiana del garaje abarrotado."
        },
        {
          short: "Armas y botín",
          title: "Recoge el Cockroach Xtreme 556, el GLR40 y los extras",
          text: "Avanza entre las torres de papel higiénico (donde verás un chaleco antibalas gratis) hasta el fondo del garaje: sobre las cajas militares descansa el fusil único Cockroach Xtreme 556 junto al lanzagranadas único Deever Tech GLR40 y una carta coleccionable en la estantería.",
          img: "./assets/img/109_cockroach_rifle_556.webp",
          cap: "Recogiendo el fusil Cockroach Xtreme 556 en el fondo del garaje."
        }
      ]
    },

    {
      id: "armas-secretas-puzle",
      pinId: "couch-potato-357",
      relatedPins: ["couch-potato-357", "stoner-k17", "double-cross-vatra"],
      cat: "armas",
      badge: "3 Armas Secretas",
      price: "Gratis en mundo abierto",
      title: "3 Armas Únicas Secretas: Couch Potato .357, Stoner K17 y Double Cross",
      subtitle: "El puzle del sofá en el árbol (Port Gellhorn), la habitación 115 del Big Day Motel y el subfusil bajo el yate.",
      location: "Port Gellhorn · Big Day Motel (Ambrosia) · Costa de Bobcat Key",
      cover: "./assets/img/114_stoner_hab115_pistola.webp",
      summary: "Tres armas únicas gratuitas y rapidísimas de conseguir sin tiroteos: un revólver oculto en un sofá colgante, una pistola automática en un motel (con caja fuerte 4242) y un SMG sumergido.",
      facts: [
        { k: "Port Gellhorn", v: "Revólver Couch Potato .357" },
        { k: "Big Day Motel 115", v: "Stoner K17 MCD + Caja 4242" },
        { k: "Bobcat Key (mar)", v: "SMG Double Cross Vatra" },
        { k: "Dificultad", v: "Muy fácil · Sin misiones" }
      ],
      stats: null,
      tip: "<strong>Bonus en Big Day Motel:</strong> cuando entres a la <strong>Habitación 115</strong> a recoger la Stoner K17 MCD (la pareja dormida es inofensiva), aprovecha para abrir también la caja fuerte de esa misma habitación usando el código <strong>4242</strong>.",
      carousel: [
        { role: "🛋️ Sofá en árbol", img: "./assets/img/110_couch_sofa_arbol.webp", cap: "Frente a la caravana de Dunk en Port Gellhorn verás un sofá colgado de un árbol." },
        { role: "🎯 Disparar cuerda", img: "./assets/img/111_couch_disparo_cuerda.webp", cap: "Dispara a la cuerda que sujeta el sofá para hacerlo caer al suelo." },
        { role: "🔫 Mustang .357", img: "./assets/img/112_couch_mustang357.webp", cap: "Siéntate en el sofá caído para desbloquear el revólver Couch Potato Mustang .357." },
        { role: "🏨 Big Day Motel", img: "./assets/img/113_stoner_bigday_motel.webp", cap: "Big Day Motel junto a la US-35, al norte de Ambrosia." },
        { role: "🔫 Stoner K17 MCD", img: "./assets/img/114_stoner_hab115_pistola.webp", cap: "Pistola automática única sobre la mesilla derecha de la Habitación 115." },
        { role: "🛥️ Yate Bobcat Key", img: "./assets/img/115_doublecross_yate.webp", cap: "Yate anclado frente a la costa oeste de Bobcat Key." },
        { role: "🤿 Double Cross SMG", img: "./assets/img/116_doublecross_submarino.webp", cap: "Bucea justo debajo del yate para recoger el subfusil pesado Double Cross Vatra." }
      ],
      steps: [
        {
          short: "Sofá colgante",
          title: "Dispara a la cuerda del sofá en Port Gellhorn",
          text: "Ve frente a la caravana de Dunk en Port Gellhorn (pin Couch Potato .357) y mira hacia la copa del gran árbol: hay un sofá suspendido de una cuerda. Apunta y dispara a la cuerda para que caiga al césped.",
          img: "./assets/img/111_couch_disparo_cuerda.webp",
          cap: "Disparando a la cuerda que sostiene el sofá sobre la caravana."
        },
        {
          short: "Couch Potato .357",
          title: "Siéntate en el sofá para sacar el revólver único",
          text: "Acércate al sofá caído y pulsa el botón para sentarte: tu personaje encontrará entre los cojines el revólver único Couch Potato Mustang .357.",
          img: "./assets/img/112_couch_mustang357.webp",
          cap: "Notificación en pantalla confirmando el Couch Potato Mustang .357."
        },
        {
          short: "Big Day Motel",
          title: "Entra en la Habitación 115 del Big Day Motel (Ambrosia)",
          text: "Conduce al Big Day Motel junto a la autopista US-35, justo al norte de Ambrosia. Busca la puerta de la Habitación 115 y entra en silencio: las personas dentro son inofensivas.",
          img: "./assets/img/113_stoner_bigday_motel.webp",
          cap: "Cartel exterior del Big Day Motel (NO VACANCY) junto a la carretera."
        },
        {
          short: "Stoner K17",
          title: "Recoge la Stoner K17 MCD (y abre la caja 4242)",
          text: "A la derecha de la cama, sobre la mesilla de noche, verás la pistola automática única Stoner K17 MCD. Antes de salir, abre la caja fuerte de la habitación 115 con el código 4242.",
          img: "./assets/img/114_stoner_hab115_pistola.webp",
          cap: "Pistola única Stoner K17 MCD sobre la mesilla derecha."
        },
        {
          short: "Double Cross SMG",
          title: "Bucea bajo el Yate de Bobcat Key para el Double Cross Vatra",
          text: "Toma una lancha o moto acuática frente a la costa oeste de Bobcat Key hasta el yate anclado en alta mar (pin Double Cross Vatra). Sumérgete justo debajo del casco hasta el fondo marino para recoger el subfusil pesado único Double Cross Vatra.",
          img: "./assets/img/116_doublecross_submarino.webp",
          cap: "Recogiendo el Double Cross Vatra SMG en el fondo marino."
        }
      ]
    },

    {
      id: "atraco-camara-fleeca",
      pinId: "fleeca-ocean-beach",
      relatedPins: ["fleeca-ocean-beach", "fleeca-vcia", "fleeca-downtown"],
      cat: "botin",
      badge: "Atraco de Alto Botín",
      price: "$75,000 – $150,000+",
      title: "Atraco a Cámaras Acorazadas de Bancos Fleeca (Sin Yasmani)",
      subtitle: "El método del camión blindado para entrar a la cámara acorazada abierta sin necesitar explosivos ni a Yasmani.",
      location: "Fleeca Ocean Beach · Fleeca VCIA · Fleeca Downtown",
      cover: "./assets/img/121_fleeca_billetes_camara.webp",
      summary: "Aprovecha las entregas de camiones blindados en las sucursales grandes de Fleeca para entrar a la cámara acorazada justo cuando el guardia abre la compuerta blindada y llevarte fajos de billetes.",
      facts: [
        { k: "Botín cámara", v: "$75,000 – $150,000+ por golpe" },
        { k: "Señal clave", v: "Camión blindado en la puerta" },
        { k: "Requisito ideal", v: "Inhibidor de tinta + bolsa" },
        { k: "Sucursales", v: "Ocean Beach, VCIA y Downtown" }
      ],
      stats: null,
      tip: "<strong>¿Por qué sin Yasmani?</strong> Normalmente las cámaras acorazadas están selladas hasta avanzar en la historia, pero si patrullas las grandes sucursales (como <strong>Fleeca Ocean Beach</strong>) hasta ver un <strong>camión blindado de transporte de fondos</strong> aparcado fuera, el guardia te abrirá la bóveda de par en par. Lleva siempre máscara y coche rápido para perder las 3★.",
      carousel: [
        { role: "🗺️ Fleeca Ocean Beach", img: "./assets/img/117_fleeca_mapa_oceanbeach.webp", cap: "Ruta hacia la sucursal grande de Fleeca en Ocean Beach (Vice Beach)." },
        { role: "🚚 Señal camión", img: "./assets/img/118_fleeca_camion_blindado.webp", cap: "Camión blindado aparcado en la acera: señal de que están reponiendo la bóveda." },
        { role: "👮 Guardia abriendo", img: "./assets/img/119_fleeca_guardia_camara.webp", cap: "Aprovecha el instante en que el guardia de seguridad entra en la cámara abierta." },
        { role: "🚪 Cámara abierta", img: "./assets/img/120_fleeca_puerta_abierta.webp", cap: "Acceso directo por la oficina trasera hacia la compuerta blindada abierta." },
        { role: "💵 Saqueo billetes", img: "./assets/img/121_fleeca_billetes_camara.webp", cap: "Recogiendo los fajos de billetes marcados (Marked Bills) en la bolsa de botín." }
      ],
      steps: [
        {
          short: "Sucursal",
          title: "Patrulla una sucursal grande de Fleeca (Ocean Beach / VCIA / Downtown)",
          text: "Dirígete a una sucursal con cámara acorazada (la de Ocean Beach al sur de Vice Beach es la más rápida para escapar hacia los puentes). Equípate la máscara antes de bajar del coche.",
          img: "./assets/img/117_fleeca_mapa_oceanbeach.webp",
          cap: "Ubicación de Fleeca Ocean Beach en el mapa."
        },
        {
          short: "Camión blindado",
          title: "Espera a ver el camión blindado de fondos frente al banco",
          text: "Si la cámara está cerrada, da una vuelta a la manzana hasta ver el furgón blindado estacionado en la puerta del banco: significa que los guardias están trasladando efectivo y abrirán la bóveda.",
          img: "./assets/img/118_fleeca_camion_blindado.webp",
          cap: "Camión blindado de transporte de efectivo en la acera del banco."
        },
        {
          short: "Entrar cámara",
          title: "Neutraliza al guardia justo al abrirse la bóveda",
          text: "Entra por la puerta trasera o sigue discretamente al guardia hasta la oficina de seguridad. En cuanto gire la compuerta de acero de la cámara acorazada, neutralízalo rápido antes de que la cierre.",
          img: "./assets/img/119_fleeca_guardia_camara.webp",
          cap: "El guardia dentro de la cámara acorazada recién abierta."
        },
        {
          short: "Vaciar botín",
          title: "Llena la bolsa con los fajos de billetes y escapa",
          text: "Cruza la compuerta blindada, vacía el carrito central con los fajos de billetes marcados (Marked Bills) y sal por el pasillo trasero directo a tu vehículo de huida antes de que lleguen las patrullas.",
          img: "./assets/img/121_fleeca_billetes_camara.webp",
          cap: "Vaciando los billetes marcados del carrito de la cámara acorazada."
        }
      ]
    },

    {
      id: "codigos-cajas-fuertes-operaciones",
      pinId: "brooks-boatworks",
      relatedPins: [
        "brooks-boatworks",
        "la-cascara-motel",
        "kingpin-bowling",
        "casa-guardia",
        "nova-junkyard",
        "sunrise-rv-park",
        "fleeca-key-lento"
      ],
      cat: "botin",
      badge: "Códigos Fijos",
      price: "12 códigos verificados",
      title: "Códigos Fijos de Cajas Fuertes: Brooks Boatworks, La Cascara y Tabla Completa",
      subtitle: "Todos los códigos fijos de operaciones ilegales que funcionan en cualquier partida + armas y coches de premio.",
      location: "Port Gellhorn · Little Cuba · Hamlet · Grassrivers · Key Lento",
      cover: "./assets/img/124_brooks_caja_6823.webp",
      summary: "A diferencia de las tiendas aleatorias, las cajas fuertes de operaciones ilegales y guaridas tienen códigos fijos idénticos para todos los jugadores. Aquí tienes la tabla completa y el recorrido visual.",
      facts: [
        { k: "Brooks Boatworks", v: "6823 (+ Clunker 556)" },
        { k: "La Cascara Motel", v: "6969 (+ Firebug Dominator)" },
        { k: "Kingpin / Casa Guardia", v: "0300 · 1965" },
        { k: "Nova / Sunrise / Key Lento", v: "7777 · 6769 · 1747" }
      ],
      stats: null,
      tip: "<strong>Cajas fijas vs. aleatorias:</strong> las 12 cajas de esta tabla usan siempre el <strong>mismo código fijo</strong>. En tiendas normales (licorerías o gasolineras), el código cambia en cada partida: intimida al encargado con el arma, usa <em>Focus (L3+R3)</em> o vuela la puerta con una bomba lapa.",
      codeTable: [
        { place: "Brooks Boatworks (Almacén y Oficina)", zone: "Port Gellhorn", code: "6823", loot: "2 cajas fuertes + fusil Clunker 556 + Vapid Smuggler Caracara" },
        { place: "La Cascara Motel (Hab. Teniente)", zone: "Port Gellhorn", code: "6969", loot: "Efectivo + Scrapper VF5C + Vapid Firebug Dominator" },
        { place: "Kingpin Bowling (Oficina NE)", zone: "Port Gellhorn", code: "0300", loot: "Efectivo + escopeta única Gutterball Moreland 850" },
        { place: "Leonida Carrier Warehouse", zone: "Balsero", code: "9256", loot: "Efectivo + reloj Crowex 'Midas' + fusil GRX-556 + Kamacho" },
        { place: "Casa Guardia (Azotea)", zone: "Little Cuba", code: "1965", loot: "Efectivo + arma única Guardia Brothers FRA" },
        { place: "Nova Auto Junkyard (Garaje)", zone: "Hamlet", code: "7777", loot: "Efectivo + arma única Marabunta Grande KZ-59" },
        { place: "Sunrise / Sunset RV Park (Muelle)", zone: "Grassrivers", code: "6769", loot: "Efectivo + revólver único Kingfishers Akulus" },
        { place: "Fleeca Bank (Key Lento)", zone: "Key Lento", code: "1747", loot: "Caja fuerte fija dentro de la sucursal" },
        { place: "Big Day Motel (Habitación 115)", zone: "Norte Ambrosia", code: "4242", loot: "Efectivo + pistola única Stoner K17 MCD en la mesilla" },
        { place: "Watson Bay Safe House", zone: "Watson Bay", code: "1819", loot: "Efectivo de guarida (pista en el PC de la 2.ª planta)" },
        { place: "Palmer Fishing Warehouse", zone: "Watson Bay", code: "1886", loot: "Efectivo + arma única La Polilla Negra KZ-59" },
        { place: "Búnker Sharktooth / Búnker IAA", zone: "Sharktooth / Big Pine", code: "010317 · 2975 · 085355", loot: "Pistola Russo 1922 + Cold War 556 + Tanque Hauners Ridgway" }
      ],
      carousel: [
        { role: "🚪 Brooks Boatworks", img: "./assets/img/122_brooks_entrada.webp", cap: "Entrada a los muelles de Brooks Boatworks (Port Gellhorn)." },
        { role: "🔫 Fusil Clunker 556", img: "./assets/img/123_brooks_clunker556.webp", cap: "Fusil único Clunker 556 en la oficina superior del astillero." },
        { role: "🔐 Caja Brooks (6823)", img: "./assets/img/124_brooks_caja_6823.webp", cap: "Caja fuerte del almacén de Brooks Boatworks con el código fijo 6823." },
        { role: "🚙 Smuggler Caracara", img: "./assets/img/125_brooks_caracara.webp", cap: "Escapa en el todoterreno especial Vapid Smuggler Caracara naranja." },
        { role: "🏨 La Cascara Motel", img: "./assets/img/126_cascara_motel_llegada.webp", cap: "Llegada por Gellhorn Ave al motel abandonado controlado por los Kolt." },
        { role: "💵 Botín La Cascara", img: "./assets/img/127_cascara_botin_oficina.webp", cap: "Efectivo en escritorio y caja fuerte del teniente con código 6969." },
        { role: "🚗 Firebug Dominator", img: "./assets/img/128_cascara_firebug_dom.webp", cap: "Muscle car especial Vapid Firebug Dominator rojo en el aparcamiento." }
      ],
      steps: [
        {
          short: "Brooks entrada",
          title: "Infiltra Brooks Boatworks y toma el fusil Clunker 556",
          text: "En los muelles de Port Gellhorn (Brooks Boatworks), despeja la entrada de Kolt & Associates y sube primero al despacho superior con ordenadores para recoger el fusil de asalto único Clunker 556.",
          img: "./assets/img/123_brooks_clunker556.webp",
          cap: "Recogiendo el fusil único Clunker 556 en Brooks Boatworks."
        },
        {
          short: "Caja 6823",
          title: "Abre ambas cajas fuertes de Brooks con el código 6823",
          text: "Tanto la caja fuerte del almacén principal como la de la oficina en Brooks Boatworks se abren con el mismo código fijo: 6823 (puedes confirmarlo también en el mapa colgado en la pared superior).",
          img: "./assets/img/124_brooks_caja_6823.webp",
          cap: "Introduciendo el código 6823 en la caja fuerte del almacén."
        },
        {
          short: "Huida Caracara",
          title: "Llévate de premio el Vapid Smuggler Caracara",
          text: "Al terminar el saqueo de Brooks Boatworks, sal hacia los muelles donde está estacionado el 4×4 especial Vapid Smuggler Caracara naranja y llévalo directo al Pay 'N' Spray de Port Gellhorn.",
          img: "./assets/img/125_brooks_caracara.webp",
          cap: "Vapid Smuggler Caracara listo para escapar en los muelles."
        },
        {
          short: "La Cascara 6969",
          title: "Saquea La Cascara Motel (6969) y roba el Firebug Dominator",
          text: "A pocas manzanas por Gellhorn Ave está el motel abandonado La Cascara. Sube a la habitación del teniente para abrir la caja fuerte con el código fijo 6969, limpia el efectivo del despacho y escapa en el muscle car rojo sobrealimentado Vapid Firebug Dominator del parking.",
          img: "./assets/img/128_cascara_firebug_dom.webp",
          cap: "Vapid Firebug Dominator rojo esperando en el parking de La Cascara."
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
