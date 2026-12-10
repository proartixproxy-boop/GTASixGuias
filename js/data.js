/* =========================================================
   GTASixGuias — Base de datos modular de Mapa Ultra-HD (Tiles) y Guías
   Motor de mapa: teselas multi-zoom 1024px (equivalente 131K px en Zoom 7)
   con modo Día y Noche cortesía de Open GTA 6 Map (CC BY 4.0).

   Para añadir un nuevo coche, arma o secreto:
   1. Activa "🎯 Coords" en el mapa, haz zoom máximo al edificio y copia [x, y]
   2. Añade el marcador en PINS y su guía detallada en GUIDES
   ========================================================= */

window.GTA6_DATA = {
  map: {
    tileBase: "https://fbritoferreira.github.io/gta6",
    defaultStyle: "night",
    styles: {
      night: { label: "🌙 Noche", bg: "#09182c" },
      day:   { label: "☀️ Día",   bg: "#015a90" }
    },
    // Área real de teselas de Leonida en unidades 0..1024
    bounds: { minX: 160, minY: 160, maxX: 832, maxY: 800 },
    minZoom: -0.5,
    maxZoom: 7,
    maxNativeZoom: 5, // Cada tesela de zoom 5 es 1024x1024px (4x Retina sobre tileSize 256 -> nitidez 1:1 hasta Zoom 7)
    focusZoom: 5.5
  },

  categories: {
    coches:    { label: "Coches Blindados",       icon: "🚗", color: "#ff2e97" },
    armas:     { label: "Armas Únicas",           icon: "🔫", color: "#2de2e6" },
    botin:     { label: "Cajas Fuertes y Botín",  icon: "💰", color: "#ffbe3b" },
    mecanicas: { label: "Talleres y Mecánicas",   icon: "🔧", color: "#a78bfa" }
  },

  // Etiquetas de regiones y barrios (coordenadas exactas 0..1024)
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

  // Pines con precisión exacta a nivel de edificio/habitación (unidades 0..1024)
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
      shortDesc: "Muscle car con cristales laminados antibalas y gran carrocería. Entra por el tragaluz del tejado.",
      thumb: "./assets/img/06_gauntlet_stats_registro.webp",
      map3d: "./assets/img/02_gauntlet_mapa_exacto.webp",
      map3dCap: "Mapa 3D exacto en el juego: Hog Stars Garage en Acacia St (Ambrosia)."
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
      shortDesc: "Descapotable de lujo con cristales antibalas y resistencia 4.7. Sin localizador; recuerda cerrar la capota.",
      thumb: "./assets/img/13_windsor_stats_taller.webp",
      map3d: "./assets/img/09_windsor_mapa_exacto.webp",
      map3dCap: "Mapa 3D exacto: Sound4Sound Studio justo debajo del cruce elevado de Stockyard."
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
      shortDesc: "Superdeportivo élite (Vel 8.6) con neumáticos 100% antibalas. Oculto tras la puerta marrón del garaje.",
      thumb: "./assets/img/19_zorrusso_stats_registro.webp",
      map3d: "./assets/img/15_zorrusso_mapa_exacto.webp",
      map3dCap: "Mapa 3D exacto: penúltima mansión del extremo sur en la isla este de Peacock Estates."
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
      shortDesc: "Todoterreno táctico 4x4 blindado con camuflaje hexagonal. Infiltración por escalera y escotilla del tejado.",
      thumb: "./assets/img/24_kamacho_vehiculo_garaje.webp",
      map3d: "./assets/img/22_kamacho_mapa_exacto.webp",
      map3dCap: "Mapa exacto en el juego: Robbery Opportunity en Leonida Carrier Warehouse (Balsero)."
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
      shortDesc: "Variante táctica camuflada del Duke 556 dentro de una maleta negra rígida en la planta baja del almacén.",
      thumb: "./assets/img/25_grx556_caja_arma.webp",
      map3d: "./assets/img/22_kamacho_mapa_exacto.webp",
      map3dCap: "Ubicación del Leonida Carrier Warehouse en Balsero (norte de VCIA)."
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
      shortDesc: "Pistola exclusiva con camuflaje urbano en el maletín del cuarto trasero junto a la caja de EXPLOSIVES.",
      thumb: "./assets/img/30_san4san_k17_pistola.webp",
      map3d: "./assets/img/09_windsor_mapa_exacto.webp",
      map3dCap: "Ubicación del complejo Sound4Sound Studio bajo las autopistas de Stockyard."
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
      shortDesc: "Reloj de lujo sobre el escritorio y caja fuerte en la oficina contigua (código en nota del despacho: 9256).",
      thumb: "./assets/img/28_balsero_caja_fuerte.webp",
      map3d: "./assets/img/22_kamacho_mapa_exacto.webp",
      map3dCap: "Leonida Carrier Warehouse en Balsero (mismo edificio que el Kamacho y el GRX-556)."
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
      shortDesc: "Caja fuerte en la cabina de grabación iluminada en violeta; se fuerza directamente con el dial (sin código).",
      thumb: "./assets/img/29_sound4sound_caja_fuerte.webp",
      map3d: "./assets/img/09_windsor_mapa_exacto.webp",
      map3dCap: "Sound4Sound Studio en Stockyard (noroeste de Vice City)."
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
      shortDesc: "El taller más rápido al salir de Hog Stars Garage para registrar el Devil's Rope Gauntlet ($8,500).",
      thumb: "./assets/img/06_gauntlet_stats_registro.webp",
      map3d: "./assets/img/01_gauntlet_mapa_regional.webp",
      map3dCap: "Ambrosia, junto al taller Hog Stars."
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
      shortDesc: "Taller clásico del Condado de Kelly para registrar vehículos robados y reparar daños de combate.",
      thumb: "./assets/img/06_gauntlet_stats_registro.webp",
      map3d: "./assets/img/01_gauntlet_mapa_regional.webp",
      map3dCap: "Zona oeste del Condado de Kelly (Port Gellhorn)."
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
      shortDesc: "A solo unas manzanas de Sound4Sound Studio: ideal para registrar el Buckingham Bourbon Windsor ($9,500).",
      thumb: "./assets/img/13_windsor_stats_taller.webp",
      map3d: "./assets/img/08_windsor_mapa_regional.webp",
      map3dCap: "Vice-Dale County: Pay 'N' Spray junto al distrito de Stockyard."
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
      shortDesc: "El taller más cercano al Leonida Carrier Warehouse para registrar el Canis Gunrunner Kamacho ($6,700).",
      thumb: "./assets/img/24_kamacho_vehiculo_garaje.webp",
      map3d: "./assets/img/21_kamacho_mapa_regional.webp",
      map3dCap: "Balsero, al norte del aeropuerto internacional VCIA."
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
      shortDesc: "El taller más rápido al salir de Peacock Estates para registrar el Granforma Tsunami Zorrusso ($87,400).",
      thumb: "./assets/img/19_zorrusso_stats_registro.webp",
      map3d: "./assets/img/14_zorrusso_mapa_regional.webp",
      map3dCap: "Hamlet, justo al oeste de las islas de Peacock Estates."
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
      shortDesc: "Completa 'Clonin' Keys, Makin' Gs' en Ocean Beach para desbloquear la app que abre superdeportivos sin llave.",
      thumb: "./assets/img/18_zorrusso_interior_garaje.webp",
      map3d: "./assets/img/08_windsor_mapa_regional.webp",
      map3dCap: "Costa este de Vice City (Ocean Beach)."
    }
  ],

  // Guías detalladas completas
  guides: [
    {
      id: "devils-rope-gauntlet",
      pinId: "gauntlet",
      cat: "coches",
      badge: "Coche Blindado #1",
      price: "$8,500 registro",
      title: "Bravado Devil's Rope Gauntlet",
      subtitle: "Muscle Car con cristales laminados antibalas — el más equilibrado y fácil de conseguir",
      location: "Hog Stars Garage · Acacia St, Ambrosia (Condado de Kelly)",
      cover: "./assets/img/06_gauntlet_stats_registro.webp",
      summary: "Escondido en el taller de moteros Hog Stars al suroeste del Lago Leónida. Tiene cristales verdes laminados que absorben ráfagas directas y no exige localizador avanzado.",
      specs: [
        ["Tipo", "Muscle Car especial"],
        ["Protección real", "Cristales laminados antibalas + chasis resistente"],
        ["Coste de registro", "$8,500 (Pay 'N' Spray Ambrosia / Port Gellhorn)"],
        ["Localizador", "Sin localizador avanzado obligatorio"],
        ["Rating taller", "169 Off-road / 761 [A]"]
      ],
      stats: [
        { label: "Velocidad", val: 8.3 },
        { label: "Aceleración", val: 8.3 },
        { label: "Manejo asfalto", val: 6.4 },
        { label: "Todoterreno", val: 2.9 },
        { label: "Resistencia", val: 3.5 }
      ],
      callout: "<strong>Truco vital:</strong> antes de entrar en un tiroteo, asegúrate desde el menú del vehículo de llevar las <strong>ventanillas subidas</strong> y NO cambies cristales ni ruedas de serie en el taller.",
      maps: [
        { src: "./assets/img/01_gauntlet_mapa_regional.webp", cap: "Mapa regional: Ambrosia (Acacia St), al suroeste del Lago Leónida y al noroeste de Belville." },
        { src: "./assets/img/02_gauntlet_mapa_exacto.webp", cap: "Mapa 3D a nivel de calle: edificio exacto de Hog Stars Garage detrás del lavadero." }
      ],
      steps: [
        {
          title: "Localiza la fachada de Hog Stars Garage en Acacia St",
          text: "Conduce hasta el centro industrial de Ambrosia y busca el taller con el cartel gigante 'HOG STARS', la bandera de EE. UU. colgada en la fachada y motos aparcadas delante. Justo pegados a la pared verás contenedores verdes.",
          img: "./assets/img/03_gauntlet_fachada_hog_stars.webp",
          cap: "Fachada exterior del taller Hog Stars en Ambrosia."
        },
        {
          title: "Infiltración limpia por el tragaluz del tejado",
          text: "Rodea el edificio por el lateral, sube al tejado metálico usando el contenedor o el lateral trasero y busca el tragaluz abierto. Déjate caer por él para aterrizar directamente dentro del taller junto al coche.",
          img: "./assets/img/04_gauntlet_tejado_tragaluz.webp",
          cap: "Tragaluz abierto en el tejado que da acceso directo al taller."
        },
        {
          title: "Sube al Devil's Rope Gauntlet y escapa hacia el taller",
          text: "El muscle car oscuro con vinilo de alambre de púas naranja está aparcado justo debajo de los tragaluces encarando la salida. Arráncalo, acelera hacia la calle y llévalo al Pay 'N' Spray de Ambrosia (a una manzana) o Port Gellhorn para registrarlo por $8,500.",
          img: "./assets/img/05_gauntlet_interior_taller.webp",
          cap: "El Bravado Devil's Rope Gauntlet aparcado dentro de Hog Stars Garage."
        },
        {
          title: "Regístralo y comprueba sus cristales blindados",
          text: "Una vez registrado en Pay 'N' Spray, queda vinculado permanentemente a tu garaje. Sus cristales con tinte verde laminado aguantan múltiples disparos de fusil/subfusil a quemarropa antes de romperse.",
          img: "./assets/img/07_gauntlet_prueba_balas.webp",
          cap: "Prueba balística real: el cristal laminado verde absorbe impactos de ráfaga."
        }
      ]
    },

    {
      id: "bourbon-windsor",
      pinId: "windsor",
      cat: "coches",
      badge: "Coche Blindado #2",
      price: "$9,500 registro",
      title: "Buckingham Bourbon Windsor",
      subtitle: "Descapotable de lujo con la mayor resistencia estructural (4.7) y sin localizador",
      location: "Sound4Sound Studio · Noroeste de Stockyard (Vice City)",
      cover: "./assets/img/13_windsor_stats_taller.webp",
      summary: "Oculto dentro del plató fotográfico de la banda San4San bajo el nudo elevado de autopistas de Stockyard. Sin localizador, cristales antibalas y gran valor de venta ($22,150).",
      specs: [
        ["Tipo", "Descapotable / Sedán de lujo"],
        ["Protección real", "Cristales antibalas + resistencia 4.7 (cierra la capota)"],
        ["Coste de registro", "$9,500 (Valor de venta: $22,150)"],
        ["Acceso / Localizador", "Sin llave / NINGUNO"],
        ["Rating taller", "389 Off-road / 607 [A]"]
      ],
      stats: [
        { label: "Velocidad", val: 7.3 },
        { label: "Aceleración", val: 7.3 },
        { label: "Manejo asfalto", val: 4.0 },
        { label: "Todoterreno", val: 4.6 },
        { label: "Resistencia", val: 4.7 }
      ],
      callout: "<strong>¡Imprescindible antes de salir!</strong> Aparece descapotado. Abre el menú <strong>VEHÍCULO → TOLDO CONVERTIBLE → CERRAR TOLDO (X)</strong> para protegerte la espalda y activar la cobertura completa.",
      maps: [
        { src: "./assets/img/08_windsor_mapa_regional.webp", cap: "Mapa regional de Vice-Dale County: marcador en el distrito de Stockyard (noroeste de Vice City)." },
        { src: "./assets/img/09_windsor_mapa_exacto.webp", cap: "Mapa 3D exacto en español: edificio Sound4Sound justo debajo del cruce de autopistas." }
      ],
      steps: [
        {
          title: "Ubica la entrada del recinto Sound4Sound Studio",
          text: "Llega debajo de los grandes pilares de la autopista en Stockyard y busca la verja metálica negra junto al edificio con el llamativo mural amarillo y rojo en el lateral derecho. Puedes colarte por las puertas dobles del oeste en sigilo o despejar a los guardias de San4San.",
          img: "./assets/img/10_windsor_entrada_estudio.webp",
          cap: "Entrada exterior de Sound4Sound Studio bajo el paso elevado."
        },
        {
          title: "Avanza al plató fotográfico en el ala noroeste",
          text: "Cruza el pasillo interior hacia la nave con fondo blanco infinito y focos de estudio. Allí brilla el Buckingham Bourbon Windsor naranja/dorado nacarado. (Aprovecha para recoger la pistola San4San K17 y abrir la caja fuerte del estudio).",
          img: "./assets/img/11_windsor_plato_foto.webp",
          cap: "El Buckingham Bourbon Windsor aparcado dentro del estudio fotográfico."
        },
        {
          title: "Cierra el toldo convertible y revisa su ficha",
          text: "Al subirte verás en la ficha oficial que no tiene localizador ('LOCALIZADOR: NINGUNO') y que registrarlo cuesta $9,500. Antes de atravesar la verja de salida, selecciona 'TOLDO CONVERTIBLE' y pulsa X ('CERRAR TOLDO').",
          img: "./assets/img/12_windsor_menu_toldo_ficha.webp",
          cap: "Menú de vehículo en español para cerrar el toldo y ficha oficial de registro ($9,500)."
        },
        {
          title: "Regístralo en Pay 'N' Spray — Stockyard",
          text: "Atraviesa el portón de salida, despista a la banda y conduce apenas unas manzanas hasta el Pay 'N' Spray de Stockyard para registrarlo como vehículo personal.",
          img: "./assets/img/13_windsor_stats_taller.webp",
          cap: "Buckingham Bourbon Windsor con capota cerrada y ficha de estadísticas en Pay 'N' Spray."
        }
      ]
    },

    {
      id: "tsunami-zorrusso",
      pinId: "zorrusso",
      cat: "coches",
      badge: "Coche Blindado #3",
      price: "$87,400 registro",
      title: "Granforma Tsunami Zorrusso",
      subtitle: "Superdeportivo élite (Vel 8.6) con neumáticos 100% antibalas",
      location: "Mansión en Palladia Lane · Peacock Estates (South Vice-Dale County)",
      cover: "./assets/img/19_zorrusso_stats_registro.webp",
      summary: "Uno de los superdeportivos más rápidos de todo Leonida. Sus neumáticos son totalmente inmunes a las balas, perfecto para huidas extremas sin pinchar jamás.",
      specs: [
        ["Tipo", "Superdeportivo de élite"],
        ["Protección real", "Neumáticos 100% antibalas (ventanillas sí ceden)"],
        ["Coste de registro", "$87,400 (Pay 'N' Spray Hamlet)"],
        ["Herramienta recomendada", "Clonador de Llaves (Cap. 3) / Truco viaje rápido"],
        ["Rating taller", "298 Off-road / 817 [A]"]
      ],
      stats: [
        { label: "Velocidad", val: 8.6 },
        { label: "Aceleración", val: 8.6 },
        { label: "Manejo asfalto", val: 7.3 },
        { label: "Todoterreno", val: 3.7 },
        { label: "Resistencia", val: 4.0 }
      ],
      callout: "<strong>Dato comprobado en vídeo:</strong> sus <strong>ruedas son indestructibles a tiros</strong>, pero los cristales laterales sí acaban rompiéndose tras varios impactos. Además, lleva al menos <strong>$87,400</strong> para registrarlo.",
      maps: [
        { src: "./assets/img/14_zorrusso_mapa_regional.webp", cap: "Mapa regional de South Vice-Dale County: islas de Peacock Estates al este de Hamlet." },
        { src: "./assets/img/15_zorrusso_mapa_exacto.webp", cap: "Mapa 3D exacto en español: penúltima mansión en el extremo sur de la isla este." }
      ],
      steps: [
        {
          title: "Encuentra la mansión exacta en Palladia Lane",
          text: "Cruza el puente hacia la isla este de Peacock Estates y baja casi hasta el extremo sur. Reconocerás la mansión de Gil (misión 'Safe Word') por su fachada crema, su torreón con dos arcos y su verja negra de barrotes entre pilares con faroles. Salta la verja.",
          img: "./assets/img/16_zorrusso_entrada_mansion.webp",
          cap: "Verja exterior y fachada reconocible de la mansión en Peacock Estates."
        },
        {
          title: "Fuerza la puerta marrón del garaje",
          text: "Ve hacia el portón de madera marrón a la izquierda del patio, agáchate y completa el giro con el stick derecho (R) para desbloquear el cierre y subir la puerta manualmente.",
          img: "./assets/img/17_zorrusso_forzar_garaje.webp",
          cap: "Minijuego con el stick derecho para abrir el garaje privado."
        },
        {
          title: "Saca el Tsunami Zorrusso y llévalo a Pay 'N' Spray Hamlet",
          text: "Dentro verás el superdeportivo azul metálico junto a la mesa de billar. Usa el Clonador de Llaves si lo requiere (o el truco de viaje rápido con Jason y Lucía si salta localizador avanzado) y condúcelo al oeste hacia Pay 'N' Spray Hamlet.",
          img: "./assets/img/18_zorrusso_interior_garaje.webp",
          cap: "El Granforma Tsunami Zorrusso aparcado dentro del garaje de la mansión."
        },
        {
          title: "Regístralo ($87,400) y aprovecha sus neumáticos antibalas",
          text: "Paga los $87,400 en Pay 'N' Spray Hamlet para asegurarlo para siempre. En persecuciones policiales podrás cruzar cualquier barrera sin preocuparte jamás por un pinchazo.",
          img: "./assets/img/20_zorrusso_prueba_ruedas.webp",
          cap: "Prueba balística real: las ruedas resisten disparos directos a quemarropa sin desinflarse."
        }
      ]
    },

    {
      id: "gunrunner-kamacho",
      pinId: "kamacho",
      cat: "coches",
      badge: "Coche Blindado #4",
      price: "$6,700 registro",
      title: "Canis Gunrunner Kamacho",
      subtitle: "Todoterreno táctico militarizado con camuflaje hexagonal y gran resistencia",
      location: "Leonida Carrier Warehouse · Balsero (norte de VCIA)",
      cover: "./assets/img/24_kamacho_vehiculo_garaje.webp",
      summary: "Escondido en la bahía sureste de la operación ilegal Leonida Carrier Warehouse. Ideal para pantanos, tiroteos intensos y huidas fuera de carretera por solo $6,700 de registro.",
      specs: [
        ["Tipo", "Todoterreno táctico 4x4 blindado"],
        ["Protección real", "Chasis reforzado militar + gran tracción todoterreno"],
        ["Coste de registro", "$6,700 (Pay 'N' Spray Balsero)"],
        ["Botín extra en la nave", "Fusil GRX-556, reloj Crowex 'Midas' y caja fuerte"],
        ["Actividad", "Robbery Opportunity (Balsero)"]
      ],
      stats: null,
      callout: "<strong>Combo 4 en 1:</strong> antes de marcharte con el Kamacho, recoge los otros 3 objetos valiosos del mismo almacén: el fusil único <strong>GRX-556</strong>, el reloj <strong>Crowex Octane 'Midas'</strong> y la <strong>caja fuerte (código 9256)</strong>.",
      maps: [
        { src: "./assets/img/21_kamacho_mapa_regional.webp", cap: "Mapa regional: zona industrial de Balsero, justo al norte del aeropuerto internacional VCIA." },
        { src: "./assets/img/22_kamacho_mapa_exacto.webp", cap: "Zoom exacto a nivel de calle: icono de Robbery Opportunity en Leonida Carrier Warehouse." }
      ],
      steps: [
        {
          title: "Sube por la escalera exterior e infíltrate por la escotilla",
          text: "Rodea el muro exterior del Leonida Carrier Warehouse hasta encontrar la escalera metálica que sube al tejado. En la azotea verás una escotilla blanca abierta que te permite bajar a las oficinas superiores con ventaja sobre los guardias.",
          img: "./assets/img/23_kamacho_escotilla_tejado.webp",
          cap: "Escotilla abierta en el tejado del Leonida Carrier Warehouse."
        },
        {
          title: "Despeja el almacén y baja a la bahía sureste",
          text: "Elimina a los traficantes armados (aprovecha para saquear el GRX-556 en la planta baja y el reloj + caja fuerte en el despacho superior) y dirígete al muelle de carga del lado sureste para salir con el Kamacho hacia el Pay 'N' Spray de Balsero.",
          img: "./assets/img/24_kamacho_vehiculo_garaje.webp",
          cap: "El Canis Gunrunner Kamacho estacionado frente al portón abierto de la bahía sureste."
        }
      ]
    },

    {
      id: "armas-unicas-operaciones",
      pinId: "grx556",
      cat: "armas",
      badge: "Armas Únicas y Botín",
      price: "Gratis en Operaciones",
      title: "Armas Únicas y Cajas Fuertes (GRX-556 + San4San K17)",
      subtitle: "Dos armas exclusivas, un reloj de lujo y dos cajas fuertes en los mismos recintos",
      location: "Balsero (Leonida Carrier Warehouse) y Stockyard (Sound4Sound Studio)",
      cover: "./assets/img/30_san4san_k17_pistola.webp",
      summary: "Ya que vas a asaltar Sound4Sound Studio y Leonida Carrier Warehouse a por los coches blindados, llévate también sus dos armas exclusivas y todo el botín de alto valor.",
      specs: [
        ["Arma Única #1", "Fusil GRX-556 (camuflaje verde táctico)"],
        ["Arma Única #2", "Pistola San4San K17 (camuflaje urbano)"],
        ["Reloj coleccionable", "Crowex Octane 'Midas' (oficina Balsero)"],
        ["Caja fuerte Balsero", "Código en nota del despacho: 9256"],
        ["Caja fuerte Stockyard", "Apertura directa con dial (sin código)"]
      ],
      stats: null,
      callout: "<strong>Nota sobre códigos:</strong> en el despacho de Balsero lee siempre la nota sobre el escritorio para guardar el código en tu apartado <em>Notes</em> (en nuestra captura verificada es <strong>9256</strong>).",
      maps: [
        { src: "./assets/img/22_kamacho_mapa_exacto.webp", cap: "Balsero (Leonida Carrier Warehouse): ubicación del GRX-556, reloj Crowex y caja fuerte." },
        { src: "./assets/img/09_windsor_mapa_exacto.webp", cap: "Stockyard (Sound4Sound Studio): ubicación de la pistola San4San K17 y la caja fuerte." }
      ],
      steps: [
        {
          title: "Fusil GRX-556 (Planta baja de Leonida Carrier Warehouse)",
          text: "Al despejar la planta baja del almacén en Balsero, busca una mesa metálica de trabajo con un maletín rígido negro abierto cerca de las estanterías: dentro te espera el fusil único GRX-556.",
          img: "./assets/img/25_grx556_caja_arma.webp",
          cap: "Maletín rígido negro con el fusil único GRX-556."
        },
        {
          title: "Reloj Crowex Octane 'Midas' y código de la caja fuerte",
          text: "Sube a la oficina superior con el ventilador de pie y la silla roja. Sobre el escritorio iluminado por la lámpara verás el estuche verde del reloj Crowex Octane 'Midas'; en la misma zona encontrarás la nota con el código de la caja fuerte (9256).",
          img: "./assets/img/26_crowex_midas_reloj.webp",
          cap: "Estuche del reloj Crowex Octane 'Midas' sobre el escritorio de la oficina."
        },
        {
          title: "Caja fuerte del almacén de Balsero (código 9256)",
          text: "Pasa a la habitación contigua y busca la gran caja fuerte negra en la esquina junto a la taquilla metálica verde. Introduce el código guardado en tus notas para vaciar el efectivo.",
          img: "./assets/img/28_balsero_caja_fuerte.webp",
          cap: "Caja fuerte de Leonida Carrier Warehouse con la nota 9256 activa abajo a la derecha."
        },
        {
          title: "Pistola única San4San K17 (Sound4Sound Studio, Stockyard)",
          text: "En el estudio de grabación de Stockyard, entra al cuarto trasero de almacenamiento (donde hay teclados musicales y racks de sonido). Junto a la caja blanca con letras rojas 'EXPLOSIVES' verás un maletín negro sobre un baúl con la pistola exclusiva SAN4SAN K17.",
          img: "./assets/img/30_san4san_k17_pistola.webp",
          cap: "Recogida exacta de la pistola San4San K17 junto a la caja de EXPLOSIVES."
        },
        {
          title: "Caja fuerte de Sound4Sound Studio (cabina de grabación)",
          text: "En la sala de grabación con luz violeta, acércate a la caja fuerte sobre la estantería naranja de la pared. No requiere código: usa el dial con el stick derecho (R) para abrirla al instante.",
          img: "./assets/img/29_sound4sound_caja_fuerte.webp",
          cap: "Apertura de la caja fuerte dentro de la cabina de grabación de Sound4Sound."
        }
      ]
    },

    {
      id: "mecanicas-robo-registro",
      pinId: "key-cloner",
      cat: "mecanicas",
      badge: "Guía Esencial",
      price: "Capítulo 2 y 3",
      title: "WAiNK, Clonador de Llaves y Truco contra Localizadores",
      subtitle: "Todo lo que debes saber para robar, transportar sin policía y registrar coches especiales",
      location: "Talleres Pay 'N' Spray + Hathaway Apartments (Ocean Beach)",
      cover: "./assets/img/12_windsor_menu_toldo_ficha.webp",
      summary: "En GTA 6 ya no basta con romper una ventanilla: aprende a escanear coches con WAiNK, desbloquear key_cloner_v1.6.9 y usar el truco de viaje rápido de Jason y Lucía.",
      specs: [
        ["Escáner de coches", "App WAiNK (mantén Arriba + R1/RB)"],
        ["Clonador de llaves", "Misión Cap. 3 'Clonin' Keys, Makin' Gs' (Randy)"],
        ["Sin localizador", "Registro con Moses (Cap. 2) o Pay 'N' Spray"],
        ["Localizador estándar", "Registro en Pay 'N' Spray (Cap. 3+)"],
        ["Localizador avanzado", "Requiere velocidad o truco Jason + Lucía"]
      ],
      stats: null,
      callout: "<strong>Regla de oro del blindaje:</strong> una vez registrado tu coche blindado, <strong>NO cambies los neumáticos ni las ventanillas</strong> en modificaciones estéticas del taller, ya que puede sobrescribir el blindaje especial de fábrica.",
      maps: [
        { src: "./assets/img/08_windsor_mapa_regional.webp", cap: "Vice-Dale County: Ocean Beach al este (misión Key Cloner) y talleres Pay 'N' Spray." },
        { src: "./assets/img/14_zorrusso_mapa_regional.webp", cap: "Zona sur: Pay 'N' Spray de Hamlet justo al lado de Peacock Estates." }
      ],
      steps: [
        {
          title: "1. Escanea siempre con WAiNK antes de robar",
          text: "Saca el teléfono y usa WAiNK (mantén Arriba en la cruceta y luego R1/RB) apuntando al vehículo para comprobar al instante si es 'Sin llave', qué tipo de localizador lleva, su valor de venta y cuánto cuesta registrarlo.",
          img: "./assets/img/12_windsor_menu_toldo_ficha.webp",
          cap: "Ejemplo real de ficha del vehículo mostrando acceso, seguridad, localizador y costes."
        },
        {
          title: "2. Desbloquea el Clonador de Llaves en el Capítulo 3",
          text: "Completa las misiones previas (Dealer's Choice, Meet the Heders, Car Service y Crosstown Traffic) hasta recibir la llamada de Randy para 'Clonin' Keys, Makin' Gs' en el garaje de Hathaway Apartments (Ocean Beach). Así recibirás key_cloner_v1.6.9 en tu móvil.",
          img: "./assets/img/18_zorrusso_interior_garaje.webp",
          cap: "El Key Cloner es esencial para abrir superdeportivos cerrados sin disparar la alarma."
        },
        {
          title: "3. Truco de transporte seguro contra localizadores avanzados",
          text: "Si robas un coche de lujo con localizador avanzado (rojo), sube con ambos personajes, dile a tu compañero 'Esperar en el coche' en el asiento del conductor, cambia al otro personaje, usa Ryde Me para hacer viaje rápido a un Pay 'N' Spray y ordénale 'Conducir hasta aquí'. Llegará sin activar alertas policiales.",
          img: "./assets/img/19_zorrusso_stats_registro.webp",
          cap: "Registro definitivo en Pay 'N' Spray para guardar el vehículo en tu garaje."
        }
      ]
    }
  ]
};
