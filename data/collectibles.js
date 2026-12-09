'use strict';
window.GTAVI_DATA = window.GTAVI_DATA || {};

// ============================================================================
// VEHÍCULOS EXCLUSIVOS Y LOS 6 COCHES DE FAST & FURIOUS
// ============================================================================
window.GTAVI_DATA.VEHICLES = [
  // --- TOP STANDOUT (MÁS RÁPIDOS Y RAROS DE LEONIDA) ---
  {
    id: 'veh.thrax_node',
    category: 'Top 10 Standout (Más Rápidos y Raros)',
    defaultDone: false,
    title: '#1 Truffade Andrew Node\'s Thrax (¡El más rápido! Vel 9.2)',
    zone: 'Vice City — Bayside / Vice Beach / Islas',
    subzone: 'Mansión de Andrew Node (Este de Starfish Island) · Código #NOFLUSHERS: 8554013',
    safeCode: '8554013 (confirmado)',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=vehicle-spawn',
    guide: 'El hiperdeportivo más rápido del juego (Vel: 9.2 | Acel: 8.9 | Manejo: 7.5) y ¡SIN rastreador ni alarma!\n• Cómo desbloquearlo: completa el misterio #NOFLUSHERS (10 grafitis azules de inodoro con WAiNK) → abre el garaje secreto con el código 8554013 → lee los correos del portátil dentro para localizar la mansión de Andrew Node en Starfish Island este.\n• Registro con Moses: 70.000 $ (vale cada centavo).'
  },
  {
    id: 'veh.black_widow_emerus',
    category: 'Top 10 Standout (Más Rápidos y Raros)',
    defaultDone: false,
    title: '#2 Progen Black Widow Emerus (Vel 8.9 · Acel 8.6 · Man 8.4)',
    zone: 'Vice City — Salton / Southside',
    subzone: 'Contenedor SCOOP en Port Vice City (Alt: Honeycomb Emerus en Dolos, Crosstown)',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=vehicle-spawn',
    guide: 'Hiperdeportivo negro/rojo de élite (Vel: 8.9 | Acel: 8.6 | Manejo: 8.4).\n• Ubicación: dentro de un contenedor SCOOP cerrado en Port Vice City.\n• Requisitos: Cortador/Cizalla (Cap. 3) para abrir el contenedor + Clonador de llaves para arrancarlo.\n• Alternativa excelente: el Progen Honeycomb Emerus en Dolos Exotic Car Rental (Crosstown).'
  },
  {
    id: 'veh.status_rsx',
    category: 'Top 10 Standout (Más Rápidos y Raros)',
    defaultDone: false,
    title: '#3 Grotti Status RSX (Vel 8.7 · Acel 8.7)',
    zone: 'Port Gellhorn / Kelly County',
    subzone: 'Camión grúa en Port Gellhorn International Raceway',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=vehicle-spawn',
    guide: 'Superdeportivo híbrido rarísimo (Vel: 8.7 | Acel: 8.7 | Manejo: 7.0).\n• Ubicación: cargado sobre un camión de asistencia/grúa en el circuito Port Gellhorn International Raceway.\n• Requiere Clonador de llaves para llevártelo y registrarlo.'
  },
  {
    id: 'veh.dante_vitello',
    category: 'Top 10 Standout (Más Rápidos y Raros)',
    defaultDone: false,
    title: '#4 Pegassi Dante\'s Vitello (¡Mejor todo-uso AWD! Vel 8.6 · Acel 8.9 · Man 8.6)',
    zone: 'Vice City — Bayside / Vice Beach / Islas',
    subzone: 'Mansión de Dante Fresh (Oeste de Starfish Island)',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=vehicle-spawn',
    guide: 'Considerado el mejor coche equilibrado del juego por su tracción total AWD (Vel: 8.6 | Acel: 8.9 | Manejo: 8.6).\n• Ubicación: mansión fuertemente vigilada de Dante Fresh en el oeste de Starfish Island.\n• Requisitos: Clonador de llaves (limpia primero los guardias o entra con sigilo).\n• Registro con Moses: 43.750 $.'
  },
  {
    id: 'veh.dragon_gate_furia',
    category: 'Top 10 Standout (Más Rápidos y Raros)',
    defaultDone: false,
    title: '#5 Piccia Dragon Gate Furia (Vel 8.5 · Acel 8.6)',
    zone: 'Vice City — Downtown',
    subzone: 'Y Hotel (Vice City — aparece desde Cap. 4 en adelante)',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=vehicle-spawn',
    guide: 'Superdeportivo exclusivo con pintura Dragon Gate (Vel: 8.5 | Acel: 8.6 | Manejo: 7.3).\n• Disponible a partir del Capítulo 4: aparece en el aparcacoches/entrada del Y Hotel en Vice City (si no está, aléjate un par de manzanas y vuelve).'
  },
  {
    id: 'veh.gold_rope_infernus',
    category: 'Top 10 Standout (Más Rápidos y Raros)',
    defaultDone: false,
    title: '#6 Pegassi Gold Rope Infernus (Vel 8.3 · Desbloquea vinilo Blingin\')',
    zone: 'Ambrosía / Grayson',
    subzone: 'Porche cubierto en Reservoir St (Ambrosía)',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=vehicle-spawn',
    guide: 'Clásico italiano dorado único (Vel: 8.3 | Acel: 8.0 | Manejo: 6.6).\n• Ubicación: aparcado bajo un porche en Reservoir Street (Ambrosía).\n• Requisitos: Clonador de llaves. Registro con Moses: 34.750 $.\n• Bonus: desbloquea la pintura/vinilo exclusivo "Blingin\'" en los talleres.'
  },
  {
    id: 'veh.burnished_alvino',
    category: 'Top 10 Standout (Más Rápidos y Raros)',
    defaultDone: false,
    title: '#8 Principe Burnished Alvino (¡La moto más rápida gratis! Vel 7.6 · Acel 8.3)',
    zone: 'Vice City — Bayside / Vice Beach / Islas',
    subzone: 'Garaje abierto SE de Starfish Island (tras verja marrón bajo arco de piedra)',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=vehicle-spawn',
    guide: 'La mejor supermoto Standout fácil de conseguir (Vel: 7.6 | Acel: 8.3 | Manejo: 7.9).\n• Ubicación: garaje abierto en el sureste de Starfish Island, justo detrás de una verja metálica marrón bajo un arco de piedra.\n• SIN rastreador ni clonador: súbete y llévatela directo a Moses (registro: solo 9.150 $).'
  },
  {
    id: 'veh.emilio_lectro',
    category: 'Top 10 Standout (Más Rápidos y Raros)',
    defaultDone: false,
    title: '#9 Principe Emilio\'s Lectro (Moto Standout gratis · Vel 7.4 · Acel 8.1)',
    zone: 'Vice City — Rockridge / Crosstown / Stockyard',
    subzone: 'Garaje de Emilio\'s Auto Center (Rockridge)',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=vehicle-spawn',
    guide: 'Moto deportiva personalizada con gran aceleración (Vel: 7.4 | Acel: 8.1 | Manejo: 7.5).\n• Ubicación: dentro del garaje de Emilio\'s Auto Center en Rockridge.\n• SIN rastreador ni clonador. Registro barato con Moses: 5.400 $.'
  },
  {
    id: 'veh.atlantic_volatus',
    category: 'Top 10 Standout (Más Rápidos y Raros)',
    defaultDone: false,
    title: '#10 Buckingham Atlantic Volatus (Helicóptero Standout camuflaje marino)',
    zone: 'Vice City — Bayside / Vice Beach / Islas',
    subzone: 'Hangar del Aeropuerto Internacional VCIA',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=vehicle-spawn',
    guide: 'Helicóptero de ultralujo con librea exclusiva camuflaje oceánico que cuenta como Vehículo Standout.\n• Ubicación: interior de uno de los hangares principales del aeropuerto VCIA (cuidado con el nivel de búsqueda al entrar en pista; ideal aprovechar para el logro "Catch Me If You Can").'
  },
  {
    id: 'veh.utility_trunks',
    category: 'Top 10 Standout (Más Rápidos y Raros)',
    defaultDone: false,
    title: 'Bonus Utilidad: Declasse Ghosts Exposed Parkland (4 slots) y Bravado Bison 1800 (6 slots)',
    zone: 'Todo Leonida (Múltiples Zonas)',
    subzone: 'Mejores vehículos de maletero para llevar arsenal completo',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=vehicle-spawn',
    guide: 'Para misiones largas, asaltos a bandas o caza de Bret, el espacio del maletero importa:\n• Declasse Ghosts Exposed Parkland: SUV exclusiva con 4 ranuras de armas largas en el maletero.\n• Bravado Bison 1800: pick-up robusta con 6 ranuras de maletero (ideal como base móvil de armas).'
  },
  {
    id: 'veh.coquette_olvido',
    category: 'Exclusivos del Mapa',
    defaultDone: true,
    title: 'Invetero Oubliette Coquette ("Coquette Olvido")',
    zone: 'Vice City — La Perle',
    subzone: 'Contenedor junto al garaje de Del Rio Blvd (La Perle)',
    mapUrl: 'https://www.gtabase.com/gta-6/properties/del-rio-boulevard-garage',
    guide: 'Variante única del Coquette \'64 (conjunto Retro) con mejores estadísticas que el modelo base. Requiere clonador de llaves para robarlo y es registrable en tu colección.'
  },
  {
    id: 'veh.ff_penumbra',
    category: 'Fast & Furious (6)',
    defaultDone: false,
    title: '1. Maibatsu \'97 Penumbra FF (Eclipse verde de Brian)',
    zone: 'Vice City — Bayside / Vice Beach / Islas',
    subzone: 'Vespucci Island — Neptune Circle (matrícula HAD YOU)',
    mapUrl: 'https://vandal.elespanol.com/guias/guia-grand-theft-auto-vi-trucos-consejos-y-secretos/coches-de-fast-and-furious',
    guide: 'Réplica del Mitsubishi Eclipse verde/azul de Brian O\'Conner (Vel: 7.2 | Acel: 7.6 | Asfalto: 684).\n• Ubicación: Garaje de una casa en Neptune Circle (Vespucci Island).\n• Truco: Fuerza la puerta del garaje. Tiene alarma: quédate esperando DENTRO del garaje hasta que se apague para no alertar a la policía, y luego llévalo a registrar.\n• Si el garaje aparece vacío, aléjate y vuelve en otro momento del día.'
  },
  {
    id: 'veh.ff_charger_rt',
    category: 'Fast & Furious (6)',
    defaultDone: false,
    title: '2. Bravado Gauntlet de Tracción Dura (Dodge Charger R/T de Toretto)',
    zone: 'Ambrosía / Grayson',
    subzone: 'Grayson — Junto a la casa de Sid Thompson',
    mapUrl: 'https://vandal.elespanol.com/guias/guia-grand-theft-auto-vi-trucos-consejos-y-secretos/coches-de-fast-and-furious',
    guide: 'Imitación del Dodge Charger R/T con el compresor cromado saliendo del capó (aspecto oxidado/azul pre-restauración).\n• Sin alarma ni rastreador: puedes llevártelo sin problemas.\n• Llévalo a Pay \'n\' Spray para pintarlo de negro brillante como el de la película.\n• Registro con Moses: ~20.000 $.'
  },
  {
    id: 'veh.ff_skyline',
    category: 'Fast & Furious (6)',
    defaultDone: false,
    title: '3. Annis Drifter Elegy (Nissan Skyline GT-R de Brian)',
    zone: 'Port Gellhorn / Kelly County',
    subzone: 'Gellhorn International Raceway (garaje del circuito)',
    mapUrl: 'https://vandal.elespanol.com/guias/guia-grand-theft-auto-vi-trucos-consejos-y-secretos/coches-de-fast-and-furious',
    guide: 'Réplica del Skyline GT-R (Vel: 7.1 | Acel: 7.0 | Asfalto: 532).\n• Ubicación: Dentro de un garaje en el circuito Gellhorn International Raceway (sin alarma).\n• Nota: No trae de serie la pintura gris/azul de 2 Fast 2 Furious; puedes replicarla en taller. Si aparece bugueado sin dejarte entrar, algunos jugadores lo remolcan con grúa a un taller o lo buscan en tráfico.'
  },
  {
    id: 'veh.ff_daytona',
    category: 'Fast & Furious (6)',
    defaultDone: false,
    title: '4. Bravado Gauntlet Aparición (Dodge Charger Daytona)',
    zone: 'Ambrosía / Grayson',
    subzone: 'Ambrosía',
    mapUrl: 'https://vandal.elespanol.com/guias/guia-grand-theft-auto-vi-trucos-consejos-y-secretos/coches-de-fast-and-furious',
    guide: 'Réplica del Charger Daytona de Fast & Furious 6 (Vel: 7.0 | Acel: 6.8 | Asfalto: 568). Se encuentra en Ambrosía. Revisa la guía enlazada para el punto exacto en el mapa.'
  },
  {
    id: 'veh.ff_challenger',
    category: 'Fast & Furious (6)',
    defaultDone: false,
    title: '5. Bravado Gauntlet Soga del Diablo (Dodge Challenger SRT8)',
    zone: 'Ambrosía / Grayson',
    subzone: 'Ambrosía — Taller Hog Stars (detrás de Big Joe\'s Auto Glow, Acaci St)',
    mapUrl: 'https://vandal.elespanol.com/guias/guia-grand-theft-auto-vi-trucos-consejos-y-secretos/coches-de-fast-and-furious',
    guide: '¡Una bestia en asfalto! (Vel: 8.3 | Acel: 8.3 | Asfalto: 761).\n• Está dentro de la operación de banda "Hog Stars Garage" de The Final Chapter (Acaci Street).\n• Sin seguridad ni alarma: puedes despejar la banda (te cuenta para el 39/39!) o correr directo al coche y escapar.\n• Coste de registro: solo ~8.500 $.'
  },
  {
    id: 'veh.ff_vamos',
    category: 'Fast & Furious (6)',
    defaultDone: false,
    title: '6. Declasse Vamos 1974 (Chevrolet Chevelle SS de Toretto)',
    zone: 'Todo Leonida (Múltiples Zonas)',
    subzone: 'Garaje cerrado tras 2 coches de lujo',
    mapUrl: 'https://vandal.elespanol.com/guias/guia-grand-theft-auto-vi-trucos-consejos-y-secretos/coches-de-fast-and-furious',
    guide: 'Réplica del Chevelle SS con estética de película de fábrica (Vel: 4.4 | Acel: 3.9 | Asfalto: 385). Sin localizador ni alarma.\n• Abre el garaje pulsando el botón lateral. Puedes sacarlo por el hueco estrecho de la derecha sin mover los dos coches de lujo con alarma que bloquean delante.\n• Registro con Moses: ~6.000 $.'
  },
  {
    id: 'veh.beer_monster',
    category: 'Especiales y Mecánicas',
    defaultDone: false,
    title: 'Vapid Beer Monster Marshall (Solución rechazo de Moses)',
    zone: 'Port Gellhorn / Kelly County',
    subzone: 'Pay \'n\' Spray / Mud Club Auto Repair',
    mapUrl: 'https://mapgenie.io/grand-theft-auto-6/maps/leonida',
    guide: 'Lleva rastreador estándar amarillo y Moses suele rechazarlo.\n• Soluciones: llévalo a un Pay \'n\' Spray normal para quitar/gestionar el rastreador estándar, apárcalo directamente en un garaje tuyo o repáralo en Mud Club Auto Repair.'
  },
  {
    id: 'veh.raul_tempesta',
    category: 'Especiales y Mecánicas',
    defaultDone: false,
    title: 'Pegassi Tempesta Verde de Raúl (Gratis)',
    zone: 'Vice City — Balsero / Little Cuba',
    subzone: 'Domestic Timbers Garage (Balsero)',
    mapUrl: 'https://www.gtabase.com/gta-6/properties/domestic-timbers',
    guide: 'Recompensa gratuita al completar la cadena completa de Randy (Delivery Day → Collect the Tempesta).'
  },
  {
    id: 'veh.cheetah_1010',
    category: 'Especiales y Mecánicas',
    defaultDone: false,
    title: 'Grotti Cheetah \'95 Edición 1010 (Gratis)',
    zone: 'Vice City — Salton / Southside',
    subzone: 'Southside Storage (Salton — Código 1010)',
    mapUrl: 'https://www.gtabase.com/gta-6/properties/southside-storage',
    guide: 'Se desbloquea al fotografiar los 5 Murales 1010 de Vice City e introducir 1010 en Southside Storage.'
  },
  {
    id: 'veh.vanessa_growler',
    category: 'Especiales y Mecánicas',
    defaultDone: false,
    title: 'Pfister Growler Rosa de Vanessa (Gratis)',
    zone: 'Vice City — La Perle',
    subzone: 'Del Rio Boulevard Garage (Código 92665)',
    mapUrl: 'https://www.gtabase.com/gta-6/properties/del-rio-boulevard-garage',
    guide: 'Junto a Auntie\'s Place en La Perle. Código: 92665. Puedes quedártelo o venderlo a Moses por 14.750 $.'
  },
  {
    id: 'veh.yago_elegy',
    category: 'Especiales y Mecánicas',
    defaultDone: true,
    title: 'Yago\'s Elegy (Annis Elegy único de Yago — Vinilo Anime)',
    zone: 'Vice City — Balsero / Little Cuba',
    subzone: 'Final cadena de Yago ("Brother to Brother" — El Rincón Notorio)',
    mapUrl: 'https://conquestcapped.com/guides/gta-6/strangers-and-freaks/',
    guide: 'Coche único (Standout) con vinilo anime exclusivo que deja Yago al final de su cadena de carreras ("Brother to Brother", cuenta 1/8 para el logro Strangers & Freaks).\n• ⚠️ PERDIBLE si lo abandonas sin guardarlo: mételo en un garaje tuyo o regístralo en Pay \'n\' Spray / Scooter Bros para conservarlo para siempre.'
  },
  {
    id: 'veh.wyman_classics',
    category: 'Especiales y Mecánicas',
    defaultDone: false,
    title: '15 Restos Clásicos de Wyman (4 coches restaurados)',
    zone: 'Todo Leonida (Múltiples Zonas)',
    subzone: 'Misión secundaria "Find Cars for Wyman"',
    mapUrl: 'https://www.powerpyx.com/gta-6-find-cars-for-wyman-walkthrough-all-wyman-car-locations/',
    guide: 'Encuentra los 15 restos repartidos por Leonida para restaurar 4 clásicos: Transgressor, Riata, Mamba GT y Reynolds Kit Car. Suma también Tareas Opcionales.'
  }
];

// ============================================================================
// EASTER EGGS (MEJORAS PERMANENTES DE ATRIBUTOS) Y SECRETOS COMPLETOS (27)
// ============================================================================
window.GTAVI_DATA.EASTER_EGGS = [
  // --- 1. MEJORAS PERMANENTES DE ATRIBUTOS (9) ---
  {
    id: 'egg.alien',
    cat: '⭐ Mejoras Permanentes de Atributos',
    stat: 'Salud + Resistencia + Concentración',
    time: '🌙 00:00 – 04:00 (mejor ~02:00)',
    prereq: 'Ir SOLO · Cap. 2+ · Logro 5G',
    title: '★ Abducción Alienígena y Rescate (Triple Mejora + Logro)',
    zone: 'Port Gellhorn / Kelly County',
    subzone: 'Fase 1: caminos rurales al O/NO del Starlet Motel · Fase 3: Nave vallada (Abandoned Site) al sur de Hamlet',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://www.gtabase.com/gta-6/articles/all-permanent-stat-boost-missions-in-gta-6',
    guide: '📍 CÓMO LLEGAR:\n• Fase 1: caminos de tierra al oeste/noroeste del Starlet Motel (Port Gellhorn, Kelly County).\n• Fase 3: recinto vallado "Abandoned Site" junto a la vieja pista de aterrizaje al sur de Hamlet / noreste de Cottonmouth Lake (Grassrivers).\n\n⏰ HORA Y REQUISITOS:\n• Fase 1 SOLO DE NOCHE (00:00–04:00, ideal ~02:00 AM) e IR SOLO (sin pareja). Disponible desde Cap. 2 con Jason o Lucía. Si el coche no sale, vuelve otra noche.\n\n📋 PASO A PASO:\n1. Fase 1 (Abducción): busca el coche abandonado con luces parpadeando junto a un cartel de sendero, sigue el rastro de ropa al bosque y vuelve al coche. Al despertar salta el logro "The Truth Is Out There" (5G).\n2. Fase 2 (Sueño): duerme en tu piso franco con el personaje abducido hasta despertar en una sala blanca. Pasa la puerta negra, cruza en sigilo la sala de huevos e interactúa con el orbe del sistema solar.\n3. ANOTA TU CÓDIGO DE 4 DÍGITOS leyendo las rayas sobre el teclado (cambia en cada partida; el "2314" pintado en la pared NO sirve).\n4. Panel de luces azules: pulsa en orden 4º → 3º → 4º → 3º → 1º. Coge la botella de leche (puerta izq.) e insértala en la máquina (puerta der.).\n5. Fase 3 (Rescate real): embiste la verja del Abandoned Site al sur de Hamlet, introduce TU código del sueño (aparece en Notas al acercarte), baja en ascensor, repite el orden de botones (4-3-4-3-1), coloca la leche en la cápsula y saca al alien en brazos hasta el exterior.\n\n🎁 RECOMPENSA: Mejora PERMANENTE de Salud, Resistencia y Concentración + logro "The Truth Is Out There" (5G) + Meteorito vendible.'
  },
  {
    id: 'egg.hell_circles',
    cat: '⭐ Mejoras Permanentes de Atributos',
    stat: 'Salud Permanente',
    time: '🌙 22:00 – 04:00 (mejor 00:00–04:00)',
    prereq: 'Ir SOLO · Cap. 2+ · Arma única',
    title: 'Círculos del Infierno (Pelea contra Satán)',
    zone: 'Port Gellhorn / Kelly County',
    subzone: 'Norte de Port Gellhorn, Gellhorn Avenue — garaje abierto con luz roja y grafiti "Hellhole"',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://www.gtabase.com/gta-6/articles/all-permanent-stat-boost-missions-in-gta-6',
    guide: '📍 CÓMO LLEGAR:\n• Parte norte de Port Gellhorn, siguiendo Gellhorn Avenue (pasada la zona de atracos). Busca una casa residencial con el garaje abierto iluminado en rojo, música metal y grafiti "Hellhole".\n\n⏰ HORA Y REQUISITOS:\n• Entre 22:00 y 04:00 AM (más fiable entre 00:00 y 04:00).\n• ⚠️ IMPRESCINDIBLE IR SOLO: si llevas a tu pareja contigo, el garaje estará cerrado (usa Split Up antes). Disponible desde Cap. 2.\n\n📋 PASO A PASO:\n1. Entra al garaje rojo y habla con los dos metaleros (elige "Having fun?" / "It\'s good" / "Rock On").\n2. Cuando llegue Steve the Serpent, súbete a la furgoneta hasta el campamento y mira fijamente la hoguera (L2/LT).\n3. En el Infierno, avanza limpiando demonios con la escopeta.\n4. Jefe Satán: es invulnerable al principio — dispara primero a las CABRAS NEGRAS que invoca hasta que su barra de vida se ponga roja, y entonces remátalo.\n5. ⚠️ ¡NO TE VAYAS SIN EL ARMA!: al despertar en el trono, recoge la escopeta única debajo del trono.\n\n🎁 RECOMPENSA: Mejora PERMANENTE de Salud máxima + escopeta única "Hellspawn Comshot 12" + camiseta y tatuaje Circles of Hell.'
  },
  {
    id: 'egg.mushrooms',
    cat: '⭐ Mejoras Permanentes de Atributos',
    stat: 'Resistencia Permanente',
    time: '🕒 Cualquier hora',
    prereq: 'Cap. 1+ · Solo beneficia a quien come',
    title: 'Circuito Psicodélico de Setas (Mushroom Trip / Backrooms)',
    zone: 'Mount Kalaga / Lummox County / Emerald Springs',
    subzone: 'Orilla sureste de Lake Tallaloko, zona de obras al norte de Millport (contenedor naranja abierto)',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://www.gtabase.com/gta-6/articles/all-permanent-stat-boost-missions-in-gta-6',
    guide: '📍 CÓMO LLEGAR:\n• Ve al norte de Millport hasta el pequeño campamento de obras pegado a la orilla sureste de Lake Tallaloko (East Lummox County). Busca un contenedor marítimo NARANJA abierto.\n\n⏰ HORA Y REQUISITOS:\n• Cualquier hora del día o de la noche. Sin requisitos de historia (desde exploración libre en Cap. 1).\n• Nota: el aumento permanente solo se aplica al protagonista que consume las setas (elige a quien quieras subir).\n\n📋 PASO A PASO:\n1. Entra al contenedor naranja y acércate a la mesa de trabajo donde hay un bote/caja etiquetado como "???".\n2. Interactúa para comer las setas y entrar al laberinto psicodélico flotante.\n3. Supera el circuito de contenedores, troncos, agua y plataformas activando los interruptores hasta llegar de vuelta a tu propio cuerpo.\n\n🎁 RECOMPENSA: Mejora PERMANENTE de Resistencia máxima + tatuaje "Mind Maze Left Leg Award".'
  },
  {
    id: 'egg.noflushers',
    cat: '⭐ Mejoras Permanentes de Atributos',
    stat: 'Resistencia Permanente',
    time: '🕒 Cualquier hora',
    prereq: 'Cap. 1+ · ⚠️ Entrar a la cámara al final',
    title: 'La Descarga Final (#NOFLUSHERS — Dr. Merle)',
    zone: 'Key Lento / Leonida Keys',
    subzone: 'Inicio: baño público de Corsair Key (o club NINE1NINE) → Frank\'s Waffles (Tequesta) → Depuradora Gloriana Key',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://www.gtabase.com/gta-6/articles/all-permanent-stat-boost-missions-in-gta-6',
    guide: '📍 CÓMO LLEGAR:\n• Inicio: baño público masculino de Corsair Key (junto a Key Lento) o el último cubículo del baño del club NINE1NINE en Vice City.\n\n⏰ HORA Y REQUISITOS:\n• Cualquier hora desde Cap. 1 (Jason o Lucía). ⚠️ PERDIBLE SI SALES SIN ENTRAR A LA CÁMARA AL FINAL.\n\n📋 PASO A PASO:\n1. Escanea el póster QR "Stop! Don\'t Flush" (#NOFLUSHERS) con la app WAiNK IT.\n2. Responde "TRUTH" al mensaje de texto.\n3. Ve a Frank\'s Waffles en Tequesta (Vice City) y siéntate frente al Dr. Merle.\n4. Síguele en su camión hasta la planta depuradora de aguas de Gloriana Key.\n5. En el panel de control interior, deja TODOS los botones en verde y luego pulsa el botón rojo separado.\n6. Cuando el Dr. Merle entre en la cámara, pulsa el botón para descargarlo.\n7. ⚠️ ¡PASO CRUCIAL!: ANTES de irte de la planta, MÉTETE TÚ dentro de la cámara para ser descargado también.\n\n🎁 RECOMPENSA: Despiertas en tu piso franco con mejora PERMANENTE de Resistencia máxima.'
  },
  {
    id: 'egg.kyle_strawberry',
    cat: '⭐ Mejoras Permanentes de Atributos',
    stat: 'Resistencia Permanente',
    time: '🕒 Cualquier hora (2 fases)',
    prereq: 'Cap. 2+ · ⚠️ Acepta comer la fresa al entregar',
    title: 'Fresa Mutante de Kyle (McKittrick Farm)',
    zone: 'Port Gellhorn / Kelly County',
    subzone: 'Anuncio fuera de recepción del Starlet Motel → McKittrick Farm (Frogswater, este de Ambrosía)',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://www.gtabase.com/gta-6/articles/all-permanent-stat-boost-missions-in-gta-6',
    guide: '📍 CÓMO LLEGAR:\n• Escanea el cartel de piloto fumigador fuera de recepción del Starlet Motel (Port Gellhorn) o ve directamente al signo "?" rosa en McKittrick Farm (Frogswater, Kelly County, al este de Ambrosía).\n\n⏰ HORA Y REQUISITOS:\n• Cualquier hora desde Cap. 2. Cadena de 2 encargos (cuenta también para Strangers & Freaks).\n• ⚠️ PERDIBLE si rechazas comer la fresa cuando te la ofrece.\n\n📋 PASO A PASO:\n1. Encargo 1 (Check Out McKittrick Farm): acepta el trabajo de Kyle y fumiga sus campos con la avioneta (500 $).\n2. Espera unas horas in-game hasta recibir su SMS para el Encargo 2 (Collect Chemicals for Kyle).\n3. Ve al laboratorio Fix Farm Meth Lab en Belville (Leonard County) y consigue la furgoneta de químicos (pagando 5.000 $, negociando garantía o robándola a tiros).\n4. Devuelve la furgoneta a McKittrick Farm.\n5. ⚠️ ¡CRUCIAL!: Kyle te ofrecerá probar su fresa gigante mutante — ACÉPTALA Y CÓMELA al momento (si la rechazas puede no volver a estar; comer más después no acumula).\n\n🎁 RECOMPENSA: Mejora PERMANENTE de Resistencia máxima + 1.000 $.'
  },
  {
    id: 'egg.rumba',
    cat: '⭐ Mejoras Permanentes de Atributos',
    stat: 'Concentración Permanente',
    time: '🕒 Cualquier hora',
    prereq: 'Cap. 3+ · Guardar antes de sentarte en la silla',
    title: 'Proyecto Rumba / Búnkeres del Presidente Russo (Brainwashed)',
    zone: 'Vice City — Downtown',
    subzone: 'Inicio: Monumento Joe S. Russo (Downtown VC) → Búnker 1 Sharktooth Island (010317) → Búnker 2 Big Pine (085355)',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://gta6bible.com/how-to-get-all-permanent-stat-upgrades-in-gta-6/',
    guide: '📍 CÓMO LLEGAR (3 UBICACIONES):\n• Inicio: parque del monumento IAA Friends of Freedom / Joe S. Russo en Downtown Vice City.\n• Búnker 1: Sharktooth Island (al norte de Waning Sands, Leonard County).\n• Búnker 2: zona de Big Pine, norte de Mariana County (cerca de Tola Bay; teclado pegado a un árbol).\n\n⏰ HORA Y REQUISITOS:\n• Cualquier hora desde Cap. 3. Haz un guardado manual antes de sentarte en la silla del Búnker 2.\n\n📋 PASO A PASO:\n1. En Downtown VC, habla con el hombre que grita junto al muro del monumento Joe S. Russo.\n2. Búnker 1 (Sharktooth Island): abre la entrada con 010317 y la caja fuerte interior con 2975 (pista "OBSESS").\n3. Búnker 2 (Big Pine): introduce 085355 en el teclado del árbol y entra.\n4. En la sala de control (el botón rojo abre el hangar de botín), pulsa el SEGUNDO botón del panel para desbloquear la sala con silla y monitor iluminado.\n5. Siéntate para iniciar el lavado de cerebro (oficina surrealista): contesta los 4 teléfonos para conseguir la pistola "Brainwasher 1922".\n6. Vuelve a recepción, usa el reloj para cambiar al pasado, elige "Break the Cycle" en el ordenador y entra a matar al Presidente Russo.\n\n🎁 RECOMPENSA: Mejora PERMANENTE de Concentración máxima + pistola única "Brainwasher 1922" + tatuaje "Brainwash".'
  },
  {
    id: 'egg.iguanas',
    cat: '⭐ Mejoras Permanentes de Atributos',
    stat: 'Concentración Permanente',
    time: '☀️ De día (sin icono en mapa)',
    prereq: 'Llevar ≥ 250 $ · ⚠️ 1 solo intento (no matar NPCs)',
    title: 'Tiro a las Iguanas (Leonida Ecological Society)',
    zone: 'Port Gellhorn / Kelly County',
    subzone: 'Bosque junto a las obras de carretera al este de Port Gellhorn, cerca de Gellhorn Roadhouse',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=random-event',
    altMapUrl: 'https://beebom.com/gta-6-iguana-shooting-challenge/',
    guide: '📍 CÓMO LLEGAR:\n• NO tiene icono en el mapa. Ve a la zona boscosa junto a las obras de carretera al este de Port Gellhorn (cerca de Gellhorn Roadhouse y la zona OVNI). Conduce despacio y pulsa Concentración (L3+R3) para seguir las ondas de sonido de voces y disparos hasta 3 tipos disparando calabazas.\n\n⏰ HORA Y REQUISITOS:\n• De día, desde Cap. 2 (elige a Jason o Lucía según a quién quieras subir Concentración). Lleva al menos 250 $.\n• ⚠️ ¡ADVERTENCIA CRÍTICA!: Es un evento aleatorio de 1 sola resolución. HAZ GUARDADO MANUAL ANTES. Si disparas/matas a los ecologistas o te alejas del área tras apostar, el evento se cierra y NO vuelve a salir.\n\n📋 PASO A PASO:\n1. Acércate sin arma, calma la conversación ("Defuse") y acepta practicar.\n2. Recoge el rifle rojo Duke 556 del bidón y dispara a las calabazas y dianas fijas.\n3. Acepta la apuesta (100–250 $) para la competición de iguanas.\n4. En cuanto abran la jaula, activa Concentración (L3+R3) y abate más iguanas que tus rivales antes de que acabe el tiempo.\n\n🎁 RECOMPENSA: Mejora PERMANENTE de Concentración máxima + dinero de la apuesta + rifle Duke 556 gratis.'
  },
  {
    id: 'egg.merman',
    cat: '⭐ Mejoras Permanentes de Atributos',
    stat: 'Concentración (+3% Perm.)',
    time: '☀️ De día (spawn aleatorio)',
    prereq: 'Cap. 1+ · Barco o moto de agua · Provocar diálogo',
    title: 'El Hombre Sirena (Merman Encounter)',
    zone: 'Key Lento / Leonida Keys',
    subzone: 'Islote remoto cerca de Key Lento (islote al oeste de Key Lento o cerca de Shoeless Keys al noreste)',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=random-event',
    altMapUrl: 'https://www.noobfeed.com/articles/gta-6-merman-easter-egg',
    guide: '📍 CÓMO LLEGAR:\n• Coge un barco (el de la casa de Jason en Key Lento) o moto de agua y revisa los islotes remotos cercanos a Key Lento: aparece en la playa de un islote al oeste de Key Lento o junto a Shoeless Keys al noreste (si el islote está vacío, haz otra actividad y vuelve en otra visita).\n\n⏰ HORA Y REQUISITOS:\n• De día desde Cap. 1 (Jason o Lucía). No lo mates ni rechaces su petición.\n\n📋 PASO A PASO:\n1. Acércate al hombre tumbado en la arena con cola de sirena turquesa grabando vídeo.\n2. Truco del diálogo: búrlate / provócalo ("Taunt") repetidamente hasta que te pida que le rocíes agua en la cola para refrescarla.\n3. ACEPTA rociarle agua.\n\n🎁 RECOMPENSA: +3% PERMANENTE a Concentración.'
  },
  {
    id: 'egg.shirley_rum',
    cat: '⭐ Mejoras Permanentes de Atributos',
    stat: 'Concentración (⚠️ Perdible)',
    time: '🕒 Solo Capítulo 1 (antes de Tourist Trap)',
    prereq: '⚠️ PERDIBLE en Post-Game · Solo Jason',
    title: 'Ron de Shirley (Shirley\'s Rum — Solo Cap. 1)',
    zone: 'Key Lento / Leonida Keys',
    subzone: 'Casa rosa de Shirley junto a la casa de Jason (Key Lento) → Three Sheets Liquor',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://www.gamespot.com/articles/gta-6-permanent-health-stamina-focus-increase-boosts/',
    guide: '📍 CÓMO LLEGAR:\n• Casa rosa de tu vecina Shirley, justo al lado de la casa inicial de Jason en Key Lento.\n\n⏰ HORA Y REQUISITOS:\n• ⚠️ PERDIBLE EN POST-GAME: Solo está disponible durante el Capítulo 1 con Jason ANTES de iniciar la misión principal "Tourist Trap". (Incluida para que tengas el registro completo de mejoras permanentes y no la busques en vano tras acabar la historia).\n\n📋 PASO A PASO (en una partida en Cap. 1):\n1. Habla con Shirley cuando llame a Jason desde su casa rosa.\n2. Ve a Three Sheets Liquor a recoger su ron (en el patio trasero hay un loro rojo al que puedes preguntar por el dinero escondido en el respiradero blanco junto al generador).\n3. Devuelve el ron a Shirley.\n\n🎁 RECOMPENSA: Mejora PERMANENTE de Concentración para Jason.'
  },

  // --- 2. MISIONES SECRETAS Y RECOMPENSAS ÚNICAS (7) ---
  {
    id: 'egg.vc_portal',
    cat: '🗝️ Misiones Secretas y Recompensas Únicas',
    stat: 'Camisa + Moto Tommy Vercetti',
    time: '🌙 Portal: 19:00 – 06:00 (estricto)',
    prereq: 'Solo Jason · Sin viaje rápido ni morir/arresto',
    title: '★ Portal a Vice City 2002 (Club Malibu + Tommy Vercetti)',
    zone: 'Todo Leonida (Múltiples Zonas)',
    subzone: 'Inicio: Torre Badger R&D (Key Lento) → 12 subestaciones LPL → Reactor 2 en T.H. Power Station (este de Hamlet)',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://www.vice.com/en/article/gta-6-tommy-vercetti-shirt-vice-city-easter-egg/',
    guide: '📍 CÓMO LLEGAR:\n• Inicio: Badger R&D Radio Tower en el centro de Key Lento (cerca de Nifty Threads Island Wear).\n• Final: Reactor 2 en LPL Turtle Head Power Station (central eléctrica al este de Hamlet).\n\n⏰ HORA Y REQUISITOS:\n• Juega como JASON (desde Cap. 1+; NO desactiva logros ni guardado).\n• ⚠️ REGLAS ESTRICTAS durante las 12 subestaciones: NO uses viaje rápido (RydeMe/taxi), NO mueras ni te arreste la policía o el progreso se reinicia. Recomendado usar helicóptero.\n• El portal del Reactor 2 SOLO abre entre las 19:00 y las 06:00 AM (si vas de día te saltan 5 estrellas y no aparece).\n\n📋 PASO A PASO:\n1. Sube las escaleras de Badger R&D Radio Tower hasta la sala del póster "LPL / Lose Track of Time", acciona la palanca de energía y pulsa el botón (verás el logo del Malibu Club en la TV).\n2. Recorre en orden exacto las 12 subestaciones de LPL repartidas por Leonida activando solo el botón/palanca correspondiente a las letras azules "LIFEISPASSINGMEBY".\n3. Tras la 12ª subestación recibirás un SMS anónimo: "U-235 REACTOR2 19-06".\n4. Vuela en helicóptero a Turtle Head Power Station entre las 19:00 y las 06:00 AM, baja junto a la puerta del Reactor 2, tira de la palanca izquierda y entra al portal morado.\n5. En el Club Malibu retro (gráficos PS2 de 2002), sube las escaleras a la izquierda de la barra para hablar con Kent Paul y sal por el portal de vuelta.\n\n🎁 RECOMPENSA: Camisa hawaiana azul de Tommy Vercetti + su moto Chopper Standout (¡REGÍSTRALA inmediatamente o la perderás!).'
  },
  {
    id: 'egg.skunk_ape',
    cat: '🗝️ Misiones Secretas y Recompensas Únicas',
    stat: 'Rifle Único + Strangers',
    time: '🌙 Misiones de Kirk: de noche',
    prereq: 'Cap. 1+ · Cuenta para Strangers & Freaks',
    title: 'Skunk Ape (Bigfoot de Leonida) y Cadena de Kirk',
    zone: 'Grassrivers / Buckskin Swamp',
    subzone: 'Avistamiento: pista entre Cottonmouth Lake y Gambit Bay · Cartel Kirk: Skeeter\'s Bar (Hamlet) / Rusty Anchor',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://www.powerpyx.com/gta-6-help-kirk-find-mr-mangrove-walkthrough/',
    guide: '📍 CÓMO LLEGAR:\n• Avistamiento libre: pista de tierra sin salida en la orilla sureste de Cottonmouth Lake hacia Gambit Bay (al sur de Hamlet, frente a Key Lento).\n• Inicio misiones de Kirk: cartel "Have You Seen Skunk Ape???" en Skeeter\'s Bar (Hamlet) o en Rusty Anchor (Key Lento).\n\n⏰ HORA Y REQUISITOS:\n• Avistamiento libre: día o noche desde Cap. 1.\n• Misiones de Kirk: SOLO DE NOCHE (disponible también en post-game; cuenta para Strangers & Freaks).\n\n📋 PASO A PASO:\n1. Avistamiento libre: conduce por la pista de Cottonmouth Lake usando Concentración (L3+R3) para oír gruñidos; verás al Skunk Ape comiendo un ciervo. NO dispares (es inmune): síguelo a pie por el rastro verde/sangre hasta la efigie de madera atada a un árbol e inspecciónala (L2/LT) para desmayarte y ver la cinemática.\n2. Lee el cartel de Kirk para añadirlo a Contactos y llámalo.\n3. Completa sus 3 misiones nocturnas: Skunk Apeology 101 (Pelican Valley junto a Thorp Adventures) → Search for Tree Effigies (3 efigies) → espera unos días in-game a su SMS para el final "Help Kirk Find Mr. Mangrove" (Longneck Trail junto a Cottonmouth Lake).\n\n🎁 RECOMPENSA: Rifle tranquilizante único "Mister Mangrove Laird 350" + hasta 10.000 $ según tu decisión final.'
  },
  {
    id: 'egg.hyde_island',
    cat: '🗝️ Misiones Secretas y Recompensas Únicas',
    stat: '30.000 $ + Francotirador Único',
    time: '🕒 Cualquier hora',
    prereq: 'Ir SOLO (sin pareja) · Barco/hidroavión',
    title: 'Hyde Island — La Cacería Humana (Easter Egg de Saw)',
    zone: 'Mount Kalaga / Lummox County / Emerald Springs',
    subzone: 'Hyde Island (norte de Lummox County, cruzar en barco desde muelles del río Moreau) o evento mujer del sofá en VC',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://www.powerpyx.com/gta-6-hyde-island-kidnapping-easter-egg/',
    guide: '📍 CÓMO LLEGAR:\n• Método garantizado: roba un barco o hidroavión en los muelles del río Moreau (norte de Lummox County) y desembarca en Hyde Island.\n• Método alternativo: evento aleatorio en Vice City (p. ej. parking cerca de Aline\'s Vintage) ayudando a una mujer a subir un sofá a su pickup.\n\n⏰ HORA Y REQUISITOS:\n• Cualquier hora, desde Cap. 1+.\n• ⚠️ DEBES IR SOLO: si vas con Jason y Lucía juntos NO se activa el dardo tranquilizante.\n• Si mueres durante la cacería, despiertas en tierra firme y puedes volver a la isla a reintentarlo.\n\n📋 PASO A PASO:\n1. Camina unos pasos por Hyde Island → recibirás un dardo y despertarás sin armas dentro de un contenedor.\n2. Al abrirse, corre a la zona iluminada frontal (pistola con 2 balas) → contenedores al NO (escopeta y balas) → cajas al sur (munición y adrenalina).\n3. Elimina al perro con 1 tiro en Concentración.\n4. Localiza al cazador blindado por sus gafas verdes de visión nocturna: dispárale con escopeta a las piernas para derribarlo y remátalo a la cabeza en Concentración.\n5. ⚠️ ¡NO OLVIDES SAQUEAR SU CADÁVER!: recoge el francotirador único antes de irte de la isla o lo perderás.\n6. Ve al cobertizo de barcos en la orilla oeste y coge la bolsa del asiento del bote.\n\n🎁 RECOMPENSA: 30.000 $ (15k efectivo + 15k BuckMe) + francotirador único "Island Poacher FF-50" (y cuchillo Shark Knife en la isla).'
  },
  {
    id: 'egg.hurricane',
    cat: '🗝️ Misiones Secretas y Recompensas Únicas',
    stat: 'Clima Huracán + SUV Único',
    time: '🕒 Cualquier hora (2 visitas)',
    prereq: 'Sin icono en mapa · Cap. 1+ · Elegir "Marchar"',
    title: 'Huracán Secreto y Búnker de Freddie Gibbs',
    zone: 'Belville / Waning Sands / Leonard County',
    subzone: 'Recinto vallado electrificado en la orilla noroeste de Lake Leonida (North Leonard County, pista con torre de agua caída)',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://outputlag.com/guides/gta-6-hurricane/',
    guide: '📍 CÓMO LLEGAR:\n• NO tiene marcador en el mapa. Ve a la orilla noroeste de Lake Leonida (North Leonard County) y busca un camino de tierra con una torre de agua caída junto a la pista que lleva a un recinto vallado con puerta eléctrica.\n\n⏰ HORA Y REQUISITOS:\n• Cualquier hora, Jason o Lucía, sin requisitos de historia (no perdible).\n\n📋 PASO A PASO:\n1. 1ª visita: coge el bulldozer cercano, aparta el contenedor naranja y baja por el túnel subterráneo para entrar al recinto. Evita/destruye drones y minas (disparándoles) hasta llegar al búnker de Freddie.\n2. Espera su SMS invitándote a volver para probar las nuevas defensas.\n3. 2ª visita: el túnel estará sellado → escala la torre de agua para saltar dentro, despeja drones/minas e intenta abrir la puerta (calambre + sale Freddie).\n4. ⚠️ DECISIÓN CLAVE: cuando salte la alerta de huracán en la TV gigante del búnker, elige MARCHAR (Leave) para salir en plena tormenta (si eliges quedarte, te saltas el huracán).\n\n🎁 RECOMPENSA: Desbloqueo del clima Huracán + 5.000–7.500 $ + SUV único "Benefactor Freddie\'s Dubsta" en su garaje.'
  },
  {
    id: 'egg.scarface',
    cat: '🗝️ Misiones Secretas y Recompensas Únicas',
    stat: 'SMG Única Silenciada',
    time: '☀️ 12:00 – 13:00 (máx. 14:00)',
    prereq: 'Horario estricto · Bajar por escalera trasera',
    title: 'Motel de Scarface (Apartamento 3C — Little Friend W-10)',
    zone: 'Vice City — Ocean Beach',
    subzone: 'Sunlite Motel en Shore Drive (extremo SE de Ocean Beach, junto a Atlantic Hotel y Hurricane\'s Cafe, frente a Sandy Muscles Gym)',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://www.vice.com/en/article/gta-6-scarface-easter-egg-little-friend-smg/',
    guide: '📍 CÓMO LLEGAR:\n• Sunlite Motel en Shore Drive (extremo sureste de Ocean Beach, Vice City). Referencias inconfundibles: pegado al Atlantic/Cortez Hotel, con Hurricane\'s Cafe (toldos rojos) en los bajos y el gimnasio playero Sandy Muscles Gym justo enfrente.\n\n⏰ HORA Y REQUISITOS:\n• ⚠️ HORARIO ESTRICTO: llega entre las 12:00 y las 13:00 in-game (a veces funciona hasta las 14:00; duerme en piso franco para cuadrar mediodía). Jason o Lucía.\n\n📋 PASO A PASO:\n1. Sube por la escalera exterior DELANTERA (junto al toldo rojo de Hurricane\'s Cafe) hasta el pasillo del 2º piso.\n2. Empuja/prueba la manilla cerrada de la primera puerta a la derecha (Apartamento 3C, junto a la ventana de bloques de vidrio).\n3. ⚠️ ¡NO BAJES POR LAS MISMAS ESCALERAS! (eso rompe el trigger). Recorre todo el balcón hasta el extremo opuesto, baja por la escalera TRASERA y vuelve por el callejón lateral hasta Shore Drive.\n4. Al salir a la calle estallará el tiroteo homenaje a Scarface (un descapotable granate huye dejando a un hombre en la calzada).\n5. Sube rápido otra vez por la escalera delantera: el Apartamento 3C ya estará abierto con el famoso baño y el arma en el suelo de la entrada.\n\n🎁 RECOMPENSA: Micro SMG silenciada única "Little Friend W-10" + efectivo en la habitación.'
  },
  {
    id: 'egg.karkinos',
    cat: '🗝️ Misiones Secretas y Recompensas Únicas',
    stat: 'SMG Única + Códigos + 10.000 $',
    time: '🕒 Cualquier hora · Desde Cap. 1',
    prereq: 'Barco o 4x4 alto (caimanes) · Códigos CLEAVES, 0072 y 0212',
    safeCode: '0072',
    title: '🦀 Karkinos — Cangrejo Mutante Gigante y Lab de Pelican Valley',
    zone: 'Grassrivers / Buckskin Swamp',
    subzone: 'Pelican Valley Outpost (Gullet Marsh, al SE de la torre de fracking) + isla de Wetman Bay',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://retrobroker.com/en-US/us/blog/giant-mutant-crab-easter-egg-gta-6-guide',
    videoUrl: 'https://www.youtube.com/watch?v=Ron13LaevGc',
    guide: '📍 CÓMO LLEGAR:\n• En Gullet Marsh (SO de la etiqueta Pelican Valley, SE de Watson Bay y NO de Key Lento), guíate por la gran torre de fracking y ve a la isla de barro justo al sureste con cabañas de madera, piscinas azules y jaulas de cangrejos (lleva barco o 4x4 alto por los caimanes).\n\n⏰ HORA Y REQUISITOS:\n• Cualquier hora desde exploración libre. (Nota: un contenedor amarillo extra con adrenalina requiere la radial del Cap. 3 "Meet the Heders").\n\n📋 PASO A PASO:\n1. Luz: activa la caja de fusibles gris en la pared exterior de la cabaña principal (junto a las jaulas azules).\n2. Pista: dentro del dormitorio lateral inspecciona las tablas rotas del suelo (clave: CLEAVES).\n3. PC: inicia sesión en el ordenador junto a la caja fuerte con CLEAVES y lee los informes del Espécimen 0036 (Karkinos).\n4. Al alejarte del monitor salta la emboscada del cangrejo gigante — pulsa rápido el botón en pantalla para liberarte (el portapapeles de al lado confirma espécimen 36 → el doble es 72).\n5. Caja fuerte TITANVAULT: introduce 0072 ("DOUBLE SUCCESS" = 2×0036) para efectivo (~1.050 $) y la nota del embarcadero.\n6. Cobertizo del muelle: sigue la pasarela ensangrentada e introduce 0212 en el teclado.\n\n🎁 RECOMPENSA: Subfusil Standout permanente Vom Feuer "Crabshack VF5 SMG" (acabado sangriento único) + bolsa con 8.000–10.000 $ en billetes marcados + moto de agua Seashark para escapar. *(Extra fauna: también puedes cazar a Karkinos en la isla de Wetman Bay al norte de Key Lento y enviar foto Snapmatic a Bret).*'
  },
  {
    id: 'egg.cool_dog',
    cat: '🗝️ Misiones Secretas y Recompensas Únicas',
    stat: 'Gafas Gratis + Dinero',
    time: '☀️ De día (spawn aleatorio)',
    prereq: 'Flotar en mar abierto lejos del barco · Esperar recompensa',
    title: 'Cool Dog (Perro en Moto de Agua) e Isla de los Perros',
    zone: 'Key Lento / Leonida Keys',
    subzone: 'Aguas abiertas de Gambit Bay (entre Key Lento y el continente)',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=random-event',
    altMapUrl: 'https://duuro.net/blog/gta-6-cool-dog-dog-island',
    guide: '📍 CÓMO LLEGAR:\n• Coge un barco en Key Lento y adéntrate en mar abierto en Gambit Bay, bien alejado de la costa y de los islotes.\n\n⏰ HORA Y REQUISITOS:\n• De día desde Cap. 1+. Puede requerir varios intentos si no aparece a la primera.\n• ⚠️ NO te vayas pronto de la isla: espera a que los perros terminen de desenterrar el botín o pueden desaparecer para siempre.\n\n📋 PASO A PASO:\n1. Tírate al agua y nada alejándote de tu barco para quedar "náufrago" en mar abierto.\n2. Quédate flotando 1–2 minutos atento a ladridos: llegará Cool Dog (con chaleco y gafas) en una moto de agua Seashark.\n3. Súbete detrás y no te bajes hasta que llegue a Dog Island.\n4. Sigue a los perros playa arriba, juega con ellos y espera a que desentierren la cartera junto al bote y recoge las gafas del estuche.\n\n🎁 RECOMPENSA: Gafas de sol gratis + cartera con dinero en efectivo.'
  },

  // --- 3. ENCUENTROS PARANORMALES Y DE TERROR (4) ---
  {
    id: 'egg.lighthouse_ghost',
    cat: '👻 Encuentros Paranormales y Terror',
    stat: 'Arma Única (Cursed Knife)',
    time: '🌙 00:00 – 01:30 (rango 22:00–04:00)',
    prereq: 'Detector de metales + Buceo · Puede ir con pareja',
    title: 'Faro Embrujado de St. Lucia, Barco Fantasma y Cuchillo Maldito',
    zone: 'Dalton Island / Bobcat Key / Belpoint',
    subzone: 'St. Lucia Lighthouse en Little Hardin Island (extremo NE del mapa, cruzar desde Vinewood Beach)',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://www.vice.com/en/article/gta-6-cursed-knife-ghost-ship-easter-egg/',
    guide: '📍 CÓMO LLEGAR:\n• Ve a Vinewood Beach (extremo noreste del mapa) y cruza nadando o en barco a la isla justo al norte: Little Hardin Island (St. Lucia Lighthouse).\n\n⏰ HORA Y REQUISITOS:\n• ⚠️ BLOQUEO DIURNO ESTRICTO: no ocurre nada de día. Llega justo a las 00:00 AM (rango 22:00–04:00) para enlazar todas las fases en una sola noche.\n• Lleva Detector de Metales (de Kenton). Hay lancha con traje de buceo en el muelle cercano. Puedes ir solo o con pareja.\n\n📋 PASO A PASO:\n1. 00:00–01:00: sube a la pasarela superior de la linterna del faro y observa la pelea de los 2 fantasmas hasta que caen al vacío.\n2. 00:30–01:00: baja a la base del faro, recoge y voltea la foto de 1909 en el suelo; luego entra forzando la puerta de la casa abandonada del farero y lee el diario en la chimenea.\n3. 01:00–01:30: sube a la lancha del muelle y navega directo al ESTE del faro hasta que te envuelva la niebla y se apague el motor. Sumérgete con traje de buceo y detector para encontrar el arma.\n4. 01:30–amanecer: si vuelves a lo alto del faro mirando al E/NE con prismáticos verás el barco fantasma.\n\n🎁 RECOMPENSA: Arma cuerpo a cuerpo legendaria "Cursed Knife".'
  },
  {
    id: 'egg.pennywise',
    cat: '👻 Encuentros Paranormales y Terror',
    stat: 'Susto IT / Ticket Broma',
    time: '🌙 00:00 – 02:00 (rango 22:00–04:00)',
    prereq: 'Cap. 1+ · Salir a la calle si no hay globo rojo',
    title: 'Payaso Asesino en el Ascensor (Easter Egg de IT / Pennywise)',
    zone: 'Vice City — Ocean Beach',
    subzone: 'Hotel The Haymarket (borde oeste de Ocean Beach / Vice Beach, mirando hacia Starfish Island)',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://duuro.net/blog/gta-6-pennywise-easter-egg',
    guide: '📍 CÓMO LLEGAR:\n• Hotel The Haymarket en la costa oeste de Ocean Beach (mirando por la bahía hacia Starfish Island). Entra por la puerta principal, pasa recepción y gira a la izquierda hacia los ascensores.\n\n⏰ HORA Y REQUISITOS:\n• Más fiable entre 00:00 y 02:00 AM (reportado 22:00–04:00; nunca funciona antes de las 22:00). Jason o Lucía.\n• ⚠️ Si entras y ambos ascensores funcionan normal sin globo, SAL completamente a la calle para reiniciar el interior y vuelve tras medianoche.\n\n📋 PASO A PASO:\n1. Confirma el trigger en el ascensor izquierdo: barrera amarilla "No Entry", nota "Sorry, Out of Order" y un GLOBO ROJO flotando.\n2. Llama al ascensor derecho (abrirá lleno de globos) y sube hacia la azotea.\n3. Vive el apagón y susto del payaso con machete (es scriptado y no te mata).\n4. Al abrirse las puertas arriba, mira el suelo justo fuera del ascensor y voltea el ticket rosa del programa de bromas "Scared S***" de Benny Bedson.\n\n🎁 RECOMPENSA: Cinemática/susto homenaje a IT + ticket coleccionable de Benny Bedson.'
  },
  {
    id: 'egg.marbelle_hotel',
    cat: '👻 Encuentros Paranormales y Terror',
    stat: 'Terror + Caja Fuerte 955214',
    time: '🌙 Recomendado de noche',
    prereq: 'Cap. 1+ · Entrar por la parte trasera',
    title: 'Hotel Embrujado Marbelle (Silent Hill + Caja Fuerte)',
    zone: 'Vice City — Rockridge / Crosstown / Stockyard',
    subzone: 'Marbelle Hotel, zona sur de Crosstown (Vice City)',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://duuro.net/blog/gta-6-easter-eggs',
    guide: '📍 CÓMO LLEGAR:\n• Marbelle Hotel en el sur de Crosstown (Vice City). Rodea el edificio para acceder por la puerta trasera.\n\n⏰ HORA Y REQUISITOS:\n• Recomendado de noche para mejor ambiente paranormal. Disponible desde exploración libre.\n\n📋 PASO A PASO:\n1. Entra por la parte trasera del hotel embrujado.\n2. Sube hasta la azotea para encontrar la pista oculta y activar los fenómenos estilo Silent Hill.\n3. Baja a la planta baja y abre la caja fuerte con el código 955214.\n\n🎁 RECOMPENSA: Botín de la caja fuerte (código 955214) + secuencia de terror.'
  },
  {
    id: 'egg.ghost_lady',
    cat: '👻 Encuentros Paranormales y Terror',
    stat: 'Terror / Coche Maldito',
    time: '🌙 01:00 – 04:00 (estricto)',
    prereq: 'Ir SOLO · En coche · Conducir muy despacio',
    title: 'La Dama Fantasma de la Niebla Verde (Lummox County)',
    zone: 'Mount Kalaga / Lummox County / Emerald Springs',
    subzone: 'Carreteras secundarias al norte de Bret\'s Killtelligence Provisions y caminos traseros de Grayson',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://retrobroker.com/en-US/us/blog/gta-6-ghost-lady-lummox-county-guide',
    guide: '📍 CÓMO LLEGAR:\n• Carreteras rurales al norte de la tienda de Bret (Killtelligence Provisions) en Lummox County o caminos secundarios alrededor de Grayson.\n\n⏰ HORA Y REQUISITOS (4 REGLAS ESTRICTAS):\n1. Hora exacta: SOLO entre 01:00 y 04:00 AM.\n2. Ir SOLO (si vas con pareja usa Split Up antes).\n3. Ir DENTRO DE UN COCHE (a pie no salta el evento) — usa un coche que no te importe maldecir porque el espíritu se queda pegado a ese vehículo.\n4. Conducir MUY DESPACIO (si vas rápido te saltas el trigger).\n\n📋 PASO A PASO:\n• Circula lentamente de madrugada hasta que aparezca la niebla verde brillante, se cale el motor y aparezca la mujer arrastrándose por la carretera.\n\n🎁 RECOMPENSA: Encuentro paranormal + coche maldito (no da logro ni cuenta para 100%).'
  },

  // --- 4. SECRETOS, CULTURA POP Y MISTERIOS DE LEONIDA (7) ---
  {
    id: 'egg.vault_radio',
    cat: '🕵️ Secretos, Cultura Pop y Misterios',
    stat: 'Emisora Secreta + Playlist',
    time: '🕒 Cualquier hora',
    prereq: 'Escanear póster con WAiNK (R1/RB)',
    title: 'Emisoras Secretas: "The Vault" (DJ Pretzel) y Kodak Black',
    zone: 'Vice City — Downtown',
    subzone: 'Club The Vault (Downtown VC, sur de Jack of Hearts y oeste de NINE1NINE) + pósters en La Perle/Crosstown',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://www.redbull.com/int-en/gta-6-easter-eggs',
    guide: '📍 CÓMO LLEGAR:\n• Club The Vault en Downtown Vice City, situado justo al sur de Jack of Hearts y al oeste de NINE1NINE.\n\n⏰ HORA Y REQUISITOS:\n• Cualquier hora. Solo necesitas escanear con la app WAiNK (mantener ↑ y pulsar R1/RB).\n\n📋 PASO A PASO:\n1. Entra al club The Vault y busca el póster rojo justo en la entrada.\n2. Escanéalo con WAiNK para desbloquear la emisora underground de house/techno "The Vault" (DJ Pretzel) en coches y auriculares.\n3. Extra: escanea los pósters de La Perle y Crosstown para desbloquear también la emisora secreta "The Sniper of La Perle" (Kodak Black).\n\n🎁 RECOMPENSA: Emisoras secretas y progreso para Playlists Únicas (0/2) del 100%.'
  },
  {
    id: 'egg.fountain_youth',
    cat: '🕵️ Secretos, Cultura Pop y Misterios',
    stat: 'Buff Triple Temporal',
    time: '🕒 Cualquier hora',
    prereq: 'Cap. 1+ · Repetible (cada varios días in-game)',
    title: 'Fuente de la Juventud (Capri)',
    zone: 'Capri / Watson Bay / Mariana County',
    subzone: 'Parque sur de Capri — 70 m al NO de la armería Woodhatch, justo frente al Hospital (EMERGENCY)',
    defaultDone: false,
    videoUrl: 'https://www.youtube.com/shorts/HICxbeW7mtY',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://www.gtaboom.com/where-to-find-the-fountain-of-youth-in-gta-6-0ccc',
    guide: '📍 CÓMO LLEGAR (REFERENCIAS EXACTAS):\n• Pon marcador en la armería Woodhatch del sur de Capri (Mariana County) y camina solo 70 metros al NOROESTE.\n• Justo enfrente (cruzando la calle al oeste) está el Hospital de Capri con cartel rojo "EMERGENCY".\n• Entra al pequeño parque con parterres de flores rojas y blancas y acércate al cenador/pérgola de techo oscuro.\n• Si bajas desde la glorieta verde del norte de Capri por la avenida principal hacia el sur, el parque te queda a mano izquierda (este).\n\n⏰ HORA Y REQUISITOS:\n• Cualquier hora, desde Cap. 1+ (Jason o Lucía). Puedes leer la placa "FUENTE DE LA ETERNA JUVENTUD" detrás del pedestal.\n\n📋 PASO A PASO:\n• Sitúate frente al caño de piedra y pulsa Triángulo / Y para beber.\n\n🎁 RECOMPENSA: Potenciador TEMPORAL simultáneo de Salud, Resistencia y Concentración (recargable cada pocos días in-game).'
  },
  {
    id: 'egg.radio_egg',
    cat: '🕵️ Secretos, Cultura Pop y Misterios',
    stat: 'Cinemática + Salto BASE',
    time: '🕒 Cualquier hora',
    prereq: '~7 min subiendo escaleras · Lleva paracaídas',
    title: 'El Huevo de Pascua Literal (Bluegrass Radio Mast)',
    zone: 'Grassrivers / Buckskin Swamp',
    subzone: 'Torre de radio más alta (Bluegrass Radio Mast, al norte de Hamlet / sur de Vice-Dale County)',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://www.redbull.com/int-en/gta-6-easter-eggs',
    guide: '📍 CÓMO LLEGAR:\n• Bluegrass Radio Mast, la torre de radio gigante al norte de Hamlet (en el límite sur de Vice-Dale County).\n\n⏰ HORA Y REQUISITOS:\n• Cualquier hora. Lleva paracaídas o usa el salto BASE de la cima para bajar. Subir las escaleras lleva ~6–7 minutos.\n\n📋 PASO A PASO:\n1. Escala hasta la plataforma superior de la antena.\n2. Busca el nido de pájaro en la barandilla con huevos de Pascua pintados (guiño al huevo de chocolate de Vice City 2002).\n3. Coge un huevo y lánzalo por el borde con fuerza máxima para ver la cinemática secreta del agente inmobiliario en la calle.\n4. Usa el Salto BASE con puntos de control de la misma plataforma para descender.\n\n🎁 RECOMPENSA: Cinemática oculta + punto de Salto BASE.'
  },
  {
    id: 'egg.dexter',
    cat: '🕵️ Secretos, Cultura Pop y Misterios',
    stat: 'Referencia TV (Dexter)',
    time: '🕒 Cualquier hora',
    prereq: 'Cap. 1+ · Subir a la azotea y mirar muelle',
    title: '🩸 Apartamento de Dexter Morgan (Trinity Apartments + Barco Slice of Life)',
    zone: 'Vice City — Bayside / Vice Beach / Islas',
    subzone: 'Trinity Apartments (Penmarch Isle / norte Washington Island) junto a Top Fun Drones y Pay \'n\' Spray',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://www.redbull.com/int-en/gta-6-easter-eggs',
    videoUrl: 'https://www.youtube.com/watch?v=kAhnEexWqjI',
    guide: '📍 CÓMO LLEGAR:\n• Bloque cilíndrico "Trinity Apartments" en Washington Island / Penmarch Isle (Vice Beach), junto al Pay \'n\' Spray y el punto de Top Fun Drones (guiño al Asesino de la Trinidad).\n\n⏰ HORA Y REQUISITOS:\n• Cualquier hora desde que puedas llegar a Vice City.\n\n📋 PASO A PASO:\n1. Fíjate en las puertas azules icónicas y el aparato de aire acondicionado junto a la entrada (donde Dexter escondía las muestras de sangre).\n2. El piso del 2º no es accesible por dentro, pero sube hasta la AZOTEA para encontrar la caja/kit completo de Dexter (jeringuilla, cuchillo, bolsa de plástico, cinta americana y cuerda).\n3. Baja al embarcadero detrás del bloque para ver amarrada la lancha blanca Predator matrícula L35P (réplica del "Slice of Life"), robable y navegable.\n4. Bonus extra: en el sur de Key Lento existe además una habitación forrada de plástico estilo Dexter.\n\n🎁 RECOMPENSA: Homenaje completo a la serie Dexter + lancha Predator.'
  },
  {
    id: 'egg.arthur_hat',
    cat: '🕵️ Secretos, Cultura Pop y Misterios',
    stat: 'Sombrero RDR2 + TMNT',
    time: '☀️ Mercadillo día · 🌙 Tortugas noche',
    prereq: 'Cap. 2+ · 35 $ (stock rotatorio)',
    title: 'Sombrero de Arthur Morgan (RDR2) y Tortugas Ninja (TMNT)',
    zone: 'Port Gellhorn / Kelly County',
    subzone: 'Mercadillo en Orchard Avenue (sur de Port Gellhorn, sobre el circuito, NO de Dirt Merchants) + Desagüe norte de Millport',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://outputlag.com/guides/gta-6-easter-eggs/',
    guide: '📍 CÓMO LLEGAR:\n• Sombrero de Arthur Morgan: sur de Port Gellhorn (Orchard Avenue, justo encima del circuito y al NO de Dirt Merchants). Sigue carteles de "Yard Sale" con globos y bandera en la entrada.\n• Tortugas Ninja (TMNT): desagüe de hormigón inclinado al norte de Millport (entre la autopista y Lake Tallaloko).\n\n⏰ HORA Y REQUISITOS:\n• Mercadillo: de día desde Cap. 2 (lleva 35 $; el stock cambia, si no está vuelve otro día).\n• Tortugas Ninja: tarde/noche para ver el agua verde brillar.\n\n📋 PASO A PASO:\n1. En el mercadillo busca un sofá blanco junto a la casa: sobre un estuche de guitarra está el "Genuine Cowboy Hat" (cuero marrón con cuerda anudada, usable por Jason y Lucía).\n2. En el desagüe al norte de Millport verás 4 tortugas bebé, 2 cajas de pizza, una rata y agua verde fluorescente escaneable con WAiNK ("Intriguing Substance").\n\n🎁 RECOMPENSA: Sombrero de Arthur Morgan (35 $) + escaneo WAiNK.'
  },
  {
    id: 'egg.belville_sa',
    cat: '🕵️ Secretos, Cultura Pop y Misterios',
    stat: 'Easter Egg Histórico',
    time: '☀️ Garaje abierto de día',
    prereq: 'Cap. 1+ · Entrar o forzar garaje',
    title: 'Casa de GTA: San Andreas en Belville (Conspiración Simulación)',
    zone: 'Belville / Waning Sands / Leonard County',
    subzone: 'Zona residencial de Belville (Leonard County) — casa suburbana con dos palmeras',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://www.redbull.com/int-en/gta-6-easter-eggs',
    guide: '📍 CÓMO LLEGAR:\n• Barrio residencial de Belville (Leonard County). Busca la casa suburbana con dos palmeras idéntica a la fotografía del cuadro del Lil\' Probe\'Inn en GTA: San Andreas Definitive Edition (2021).\n\n⏰ HORA Y REQUISITOS:\n• De día el garaje suele estar abierto (si está cerrado, fuérzalo). Disponible desde Cap. 1+.\n\n📋 PASO A PASO:\n• Entra en el garaje para explorar las notas y pizarras de un conspiranoico convencido de que vive dentro de un videojuego.\n\n🎁 RECOMPENSA: Guiño histórico de Rockstar a la filtración de 2021.'
  },
  {
    id: 'egg.horse_monument',
    cat: '🕵️ Secretos, Cultura Pop y Misterios',
    stat: 'Misterio + Final Tenebrae Lux',
    time: '🕒 Cualquier hora (rayos en tormenta)',
    prereq: 'WAiNK para escanear · Consola casa de Jason',
    title: 'Monumento de los 4 Caballos, Círculos de Piedra y Tenebrae Lux',
    zone: 'Mount Kalaga / Lummox County / Emerald Springs',
    subzone: 'Manifest Canyon (Monumento "Leonidafication") + cima de Mount Kalaga + consola en casa de Jason',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    altMapUrl: 'https://outputlag.com/guides/gta-6-easter-eggs/',
    guide: '📍 CÓMO LLEGAR:\n• Monumento de los 4 Caballos: Manifest Canyon (norte de Kelly/Lummox County), conectado en lore con los círculos de piedra en la cima de Mount Kalaga.\n• Tenebrae Lux: consola de videojuegos dentro de la casa de Jason (Key Lento).\n\n⏰ HORA Y REQUISITOS:\n• Cualquier hora (si cae un rayo durante una tormenta sobre el monumento, el globo superior arde).\n\n📋 PASO A PASO:\n1. En el Monumento de los 4 Caballos verás 4 sementales con símbolos e inscripción sobre "Leonidafication": la vibración y pitidos del mando son la alerta de WAiNK para escanear la estatua.\n2. Final secreto de Tenebrae Lux: en la consola de casa de Jason, anota las 6 anomalías de fechas de octubre (reloj mal, foto con persona extra, timbres de teléfono) para sacar tu código único de 6 dígitos del teléfono del búnker y abrir la puerta al final del muelle (cabina secreta del desarrollador).\n\n🎁 RECOMPENSA: Escaneo WAiNK + final oculto y checklist completo del minijuego Tenebrae Lux.'
  },

  // --- 4. SECRETOS VIRALES Y BOTINES OCULTOS (CON VÍDEO GUÍA) ---
  {
    id: 'egg.talking_parrot',
    cat: '🎬 Secretos Virales y Botines (con Vídeo)',
    stat: 'Botín +2.300 $ Cap. 1',
    time: '🕒 Cualquier hora · Cap. 1',
    prereq: 'Tras comprar el ron de Shirley',
    title: '🦜 Loro Parlante y Botín Secreto de Three Sheets Liquor',
    zone: 'Key Lento / Leonida Keys',
    subzone: 'Three Sheets Liquor (Key Lento — parte trasera tras la valla)',
    defaultDone: false,
    mapUrl: 'https://gta6map.page/?lang=es',
    videoUrl: 'https://www.youtube.com/watch?v=5h3nWQkpZGk',
    guide: '📍 CÓMO LLEGAR: Licorería Three Sheets Liquor en Key Lento (la misma donde compras el ron para tu vecina Shirley).\n\n📋 PASO A PASO:\n1. NO entres por detrás del mostrador; rodea el edificio y salta la valla lateral al patio trasero.\n2. Derrota a los traficantes de animales exóticos y habla con el loro rojo en la jaula: te chivará el escondite junto al generador.\n3. Inspecciona la rejilla de la pared junto al generador (~1.300 $) y abre la caja fuerte de la oficina trasera (+1.000 $ y botín).\n\n🎁 RECOMPENSA: Más de 2.300 $ fáciles al principio del Capítulo 1.'
  },
  {
    id: 'egg.vercetti_estate',
    cat: '🎬 Secretos Virales y Botines (con Vídeo)',
    stat: 'Guiño Vice City + Supercar',
    time: '🕒 Cualquier hora',
    prereq: 'Sin requisitos',
    title: '🌴 Mansión Vercetti Estate (Starfish Island) + Big Cat Furia Gratis',
    zone: 'Vice City — Bayside / Vice Beach / Islas',
    subzone: 'Starfish Island (entre Vice City continental y Ocean Beach)',
    defaultDone: false,
    mapUrl: 'https://gta6map.page/?lang=es',
    altMapUrl: 'https://retrobroker.com/en-US/us/blog/gta-4-vice-city-easter-eggs-gta-6',
    guide: '📍 CÓMO LLEGAR: Mansión frente al agua con columnas blancas y fuente central en Starfish Island que recrea la legendaria mansión de Ricardo Díaz / Tommy Vercetti.\n\n🎁 QUÉ HACER: Puedes caminar libremente por el jardín sin que salte la policía y robar el superdeportivo Big Cat Furia con estampado de leopardo aparcado en la entrada.'
  },
  {
    id: 'egg.mile_zero_base',
    cat: '🎬 Secretos Virales y Botines (con Vídeo)',
    stat: 'Caza Lazer + Tanque Rhino',
    time: '🕒 Cualquier hora · Cap. 1+',
    prereq: 'Tras "Gone Fishing" · Logro Challenging Tank',
    title: '✈️ Base Militar Mile Zero Air Station (Caza P-996 Lazer y Tanque Rhino)',
    zone: 'Key Lento / Leonida Keys',
    subzone: 'Goose Key / Southwind (extremo SO de los Cayos)',
    defaultDone: false,
    mapUrl: 'https://gta6map.page/?lang=es',
    videoUrl: 'https://www.youtube.com/watch?v=AlN-hMFPYZg',
    guide: '📍 CÓMO LLEGAR: Base militar en Goose Key (extremo suroeste, siguiendo Sunbelt Highway / Route 1 al oeste de Key Lento junto a Southwind).\n\n📋 PASO A PASO:\n1. Haz un guardado manual antes de entrar.\n2. Acércate a la entrada lateral con un coche rápido o moto y salta la valla por la rampa de tierra.\n3. Zona SUR: Tanques Hauners Rhino (robar uno desbloquea el logro "Challenging Tank").\n4. Zona NORTE (hangares/pista): Cazas supersónicos P-996 Lazer (llevan rastreador avanzado militar y consumen combustible rápido).'
  },
  {
    id: 'egg.strip_clubs_3',
    cat: '🎬 Secretos Virales y Botines (con Vídeo)',
    stat: '3 Clubs + Tarjetas',
    time: '🕒 Cualquier hora (Jack of Hearts desde Cap. 3)',
    prereq: 'NINE1NINE y Delights desde Cap. 1 · Jack of Hearts Cap. 3+',
    title: '👠 Los 3 Clubs de Striptease ("El Tacón") + 85 Tarjetas de Bailarinas',
    zone: 'Vice City — Downtown',
    subzone: 'NINE1NINE (Downtown) · Jack of Hearts (Crosstown) · Delights Cabaret (Port Gellhorn)',
    defaultDone: false,
    mapUrl: 'https://gta6map.page/?lang=es',
    videoUrl: 'https://www.youtube.com/watch?v=HKyXtCYPoio',
    guide: '📍 LOS 3 CLUBS DEL JUEGO:\n1. NINE1NINE (Downtown Vice City, al norte del centro): club de lujo abierto desde el principio (~300 $ baile privado).\n2. Delights Cabaret (Port Gellhorn, I-404 al oeste): el más barato y abierto desde Cap. 1.\n3. Jack of Hearts (Norte de Crosstown, entre la autopista elevada y la bahía): el club hip-hop de Boobie Ike y Only Raw Records (cerrado hasta Cap. 3 "Welcome to Vice City").'
  },
  {
    id: 'egg.zombie_minigame',
    cat: '🎬 Secretos Virales y Botines (con Vídeo)',
    stat: 'Logro Stick Fiddler (10G)',
    time: '🕒 Cualquier hora',
    prereq: 'Consola TV en casa de Jason (desde Cap. 1 "Feng Shui")',
    title: '🧟 Minijuego Completo Street Trash III: Dezombifier (Shooter Zombi)',
    zone: 'Key Lento / Leonida Keys',
    subzone: 'Consola junto al televisor en el salón de la casa de Jason',
    defaultDone: false,
    mapUrl: 'https://gta6map.page/?lang=es',
    videoUrl: 'https://www.youtube.com/watch?v=Z21y9FaGpb4',
    guide: 'Shooter cenital de supervivencia zombi completo jugable dentro de GTA VI (~18 min).\n\n📋 ESTRATEGIA GANADORA:\n1. Recoge los 6 engranajes flotantes repartidos por contenedores/callejones antes de que acabe la cuenta atrás y sube al ascensor de la azotea para la extracción.\n2. Mejores perks al subir de nivel: elige "Blood Money" (más XP) pronto y "Gear" siempre que salga (te regala un engranaje directo).\n3. EVITA el perk "Vampire" (desactiva los botiquines del suelo el resto de la partida).\n\n🎁 RECOMPENSA: Completarlo desbloquea el logro/trofeo "Stick Fiddler" (10G) y cuenta para el 100%.'
  }
];

// ============================================================================
// ARMAS ÚNICAS / STANDOUT (15 PERDIBLES Y SECRETAS + 8 DE TIENDAS)
// ============================================================================
window.GTAVI_DATA.WEAPONS = [
  // --- 1. ARMAS STANDOUT DEL MUNDO Y MISIONES (15) ---
  {
    id: 'wpn.donnie_revolver',
    cat: '★ Standout de Misiones y Mundo (15)',
    defaultDone: false,
    title: 'Donnie\'s H&L .38 Revolver',
    zone: 'Key Lento / Leonida Keys',
    subzone: 'Cap. 1 — Misión "Don Gone" (Mariana / Key Lento)',
    prereq: '⚠️ PERDIBLE · Cap. 1 ("Don Gone")',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=weapon-spawn',
    guide: 'Revólver único de Donnie (icono dorado Standout: se guarda permanentemente en armería y maletero).\n• ⚠️ PERDIBLE: durante la misión "Don Gone" del Capítulo 1, recógelo manualmente cuando cargues las pertenencias de Donnie en el maletero del coche.'
  },
  {
    id: 'wpn.monty_1922',
    cat: '★ Standout de Misiones y Mundo (15)',
    defaultDone: false,
    title: 'Monty\'s 1922 Pistol',
    zone: 'Capri / Watson Bay / Mariana County',
    subzone: 'Cap. 3 — Misión "The Missing Link" (Almacén Watson Bay)',
    prereq: '⚠️ MUY PERDIBLE · Cap. 3 ("The Missing Link")',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=weapon-spawn',
    guide: 'Pistola 1922 grabada de Monty.\n• ⚠️ MUY PERDIBLE: tras noquear a Monty y limpiar los enemigos del exterior, NO salgas de la zona todavía: VUELVE A ENTRAR en la sala de la sesión de fotos para recogerla del suelo antes de abandonar el almacén.'
  },
  {
    id: 'wpn.gil_kalinga',
    cat: '★ Standout de Misiones y Mundo (15)',
    defaultDone: false,
    title: 'Gil\'s Kalinga .50',
    zone: 'Vice City — Downtown',
    subzone: 'Cap. 3 — Misión "Safe Word" (práctica de cajas fuertes con Nicole)',
    prereq: '⚠️ PERDIBLE · Cap. 3 ("Safe Word")',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=weapon-spawn',
    guide: 'Pistola de gran calibre .50 personalizada de Gil.\n• ⚠️ PERDIBLE: durante "Safe Word" debes completar los 3 minijuegos de práctica de cajas fuertes con Nicole SIN rendirte ni saltarlos para recibirla como recompensa.'
  },
  {
    id: 'wpn.francisco_lmg',
    cat: '★ Standout de Misiones y Mundo (15)',
    defaultDone: false,
    title: 'Francisco\'s LMG 6',
    zone: 'Vice City — Bayside / Vice Beach / Islas',
    subzone: 'Cap. 4 — Misión "VCIA Takedown" (Aeropuerto VCIA)',
    prereq: '⚠️ PERDIBLE · Cap. 4 ("VCIA Takedown")',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=weapon-spawn',
    guide: 'Ametralladora ligera única de Francisco.\n• ⚠️ PERDIBLE: tras derrotar a los enemigos junto a Andrea en VCIA, recógela del suelo ANTES de correr hacia la furgoneta de huida.'
  },
  {
    id: 'wpn.furry_smg',
    cat: '★ Standout de Misiones y Mundo (15)',
    defaultDone: false,
    title: 'Furry DW-9 SMG (Subfusil temático de Chase)',
    zone: 'Vice City — Rockridge / Crosstown / Stockyard',
    subzone: 'Crosstown — Evento aleatorio "Furry Resistance"',
    prereq: '⚠️ PERDIBLE · Elección en evento aleatorio',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=random-event',
    guide: 'Subfusil DW-9 único de estética furry.\n• Cómo conseguirlo: en el evento aleatorio "Furry Resistance" (Crosstown), ayuda a Chase (disfrazado de zorro) a escapar de la policía.\n• ⚠️ ELECCIÓN: en su guarida, elige el subfusil en lugar de los 15.000 $ (si coges el dinero pierdes el arma para siempre).'
  },
  {
    id: 'wpn.cpd_moreland',
    cat: '★ Standout de Misiones y Mundo (15)',
    defaultDone: false,
    title: 'CPD Moreland 850 Shotgun (Escopeta policía de Capri)',
    zone: 'Capri / Watson Bay / Mariana County',
    subzone: 'Centro de Capri — Furgón policial tras escapar de la jaula',
    prereq: 'Tras Cap. 2 ("Coffee Break") · Ropa barata / bañador',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=weapon-spawn',
    guide: 'Escopeta táctica exclusiva del Departamento de Policía de Capri.\n• Truco genial: después de "Coffee Break" (Cap. 2), ponte ropa muy barata/de segunda mano o bañador y pasea por el centro de Capri. Comete una falta leve y RÍNDETE ante la policía elitista de Capri.\n• Cuando escapes de la jaula donde te encierran, saquea la parte trasera del furgón policial para llevártela.'
  },
  {
    id: 'wpn.mangrove_rifle',
    cat: '★ Standout de Misiones y Mundo (15)',
    defaultDone: false,
    title: 'Mr. Mangrove Laird Bolt-Action Rifle',
    zone: 'Grassrivers / Buckskin Swamp',
    subzone: 'Final de la cadena del Skunk Ape de Kirk (Mariana / Grassrivers)',
    prereq: 'Completar la cadena de misiones de Kirk (Skunk Ape)',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=weapon-spawn',
    guide: 'Rifle de cerrojo único con acabado pantanoso.\n• Se obtiene al concluir toda la línea de investigación del Skunk Ape con Kirk en la zona de Mariana / Grassrivers.'
  },
  {
    id: 'wpn.cold_war_556',
    cat: '★ Standout de Misiones y Mundo (15)',
    defaultDone: false,
    title: 'Cold War 556 Assault Rifle (+ Tanque Hauners Ridgway)',
    zone: 'Capri / Watson Bay / Mariana County',
    subzone: 'Cadena secreta del Búnker de la Guerra Fría (Mariana / Vice City)',
    prereq: 'Misión secreta del Búnker',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=weapon-spawn',
    guide: 'Fusil de asalto clásico de la Guerra Fría con mira y acabado vintage.\n• Recompensa de la cadena del búnker secreto, que además desbloquea un punto de aparición fijo del tanque Hauners Ridgway.'
  },
  {
    id: 'wpn.explorers_knife',
    cat: '★ Standout de Misiones y Mundo (15)',
    defaultDone: false,
    title: 'Explorer\'s Knife (Cuchillo del Explorador)',
    zone: 'Mount Kalaga / Lummox County / Emerald Springs',
    subzone: 'Cueva submarina en Selkie Hole (Emerald Springs)',
    prereq: 'Equipo de buceo recomendado',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=weapon-spawn',
    guide: 'Cuchillo de supervivencia único.\n• Sumérgete en el sistema de cuevas subacuáticas de Selkie Hole en Emerald Springs (lleva traje de buceo/bombona para explorar sin ahogarte).'
  },
  {
    id: 'wpn.low_point_nipper',
    cat: '★ Standout de Misiones y Mundo (15)',
    defaultDone: false,
    title: 'Low Point Nipper .38 Pistol (Pistola del Prólogo)',
    zone: 'Vice City — Balsero / Little Cuba',
    subzone: 'Tienda de préstamos Little Cuba Payday Loans (Solo Lucía)',
    prereq: 'Solo con Lucía',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=payday-loan',
    guide: 'La pistola original del prólogo de Lucía.\n• Ve con Lucía a la tienda Payday Loans de Little Cuba para recuperarla permanentemente.'
  },
  {
    id: 'wpn.raul_1922',
    cat: '★ Standout de Misiones y Mundo (15)',
    defaultDone: false,
    title: 'Raul\'s 1922 Pistol (+ Gafas de sol de Raúl)',
    zone: 'Vice City — Balsero / Little Cuba',
    subzone: 'Escondite del grupo de Raúl (Libre en Cap. 5 / Post-Game)',
    prereq: 'Cap. 5 o Post-Game',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=weapon-spawn',
    guide: 'Pistola 1922 personalizada de Raúl junto con sus gafas exclusivas.\n• Regresa al escondite de la banda de Raúl en exploración libre durante el Capítulo 5 o al terminar la historia.'
  },
  {
    id: 'wpn.cursed_knife',
    cat: '★ Standout de Misiones y Mundo (15)',
    defaultDone: false,
    title: 'Cursed Knife (Cuchillo Maldito)',
    zone: 'Dalton Island / Bobcat Key / Belpoint',
    subzone: 'Barco hundido en Little Hardin Island (Misterio del Faro Embrujado)',
    prereq: 'Misterio del Faro de St. Lucia',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs',
    guide: 'Cuchillo ritual único ligado al misterio del Faro Embrujado de St. Lucia.\n• Se encuentra en un bote deteriorado sumergido junto a Little Hardin Island.'
  },
  {
    id: 'wpn.killtelligence',
    cat: '★ Standout de Misiones y Mundo (15)',
    defaultDone: false,
    title: 'Killtelligence SM-69 Sniper Rifle',
    zone: 'Mount Kalaga / Lummox County / Emerald Springs',
    subzone: 'Misión introductoria de Bret Vogel "Veteran Hunted" (Lummox)',
    prereq: 'Cap. 2+ · Solo con Jason',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting',
    guide: 'Rifle de francotirador táctico de precisión perfecto para completar las 15 listas de caza de Bret Vogel.\n• Se obtiene durante la misión de presentación de Bret "Veteran Hunted".'
  },
  {
    id: 'wpn.martha_1922',
    cat: '★ Standout de Misiones y Mundo (15)',
    defaultDone: false,
    title: 'Martha\'s 1922 Pistol (+ Carta Coleccionable)',
    zone: 'Mount Kalaga / Lummox County / Emerald Springs',
    subzone: 'Outlaw\'s Cabin (Norte de Lummox — Chimenea)',
    prereq: 'Exploración libre',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=weapon-spawn',
    guide: 'Pistola histórica escondida en la cabaña del forajido al norte de Lummox.\n• Paso a paso: déjate caer por el acceso del sótano, sube al interior de la cabaña e inspecciona la chimenea para que caiga la pistola (+ una carta coleccionable).'
  },
  {
    id: 'wpn.lyle_revolver',
    cat: '★ Standout de Misiones y Mundo (15)',
    defaultDone: false,
    title: 'Lyle\'s H&L .38 Revolver (+ Desbloquea truco Cataclysm)',
    zone: 'Mount Kalaga / Lummox County / Emerald Springs',
    subzone: 'Cobertizo en ruinas al sur de Bonanza (Maletero del Martha\'s Vamos)',
    prereq: 'Exploración libre · Desbloquea truco',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=weapon-spawn',
    guide: 'Revólver clásico oculto en el maletero del vintage "Martha\'s Vamos" dentro de un cobertizo abandonado al sur de Bonanza.\n• Bonus doble: descubrir el Martha\'s Vamos aquí desbloquea automáticamente el filtro/truco secreto "Cataclysm"!'
  },

  // --- 2. ARMAS ÚNICAS EN TIENDAS Y EMPEÑOS (8) ---
  {
    id: 'wpn.store_backdoor_hobo',
    cat: '🏪 Armas Únicas en Tiendas (8)',
    defaultDone: false,
    title: 'Backdoor Hobo',
    zone: 'Vice City — La Perle',
    subzone: 'Zenon\'s Pawn Shop (La Perle)',
    prereq: 'Compra en casa de empeños',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=weapon-spawn',
    guide: 'Arma Standout única disponible en el mostrador de Zenon\'s Pawn Shop en La Perle.'
  },
  {
    id: 'wpn.store_spangled_vatra',
    cat: '🏪 Armas Únicas en Tiendas (8)',
    defaultDone: false,
    title: 'Spangled Vatra',
    zone: 'Vice City — Balsero / Little Cuba',
    subzone: 'Jackson Firearms (Balsero)',
    prereq: 'Compra en armería',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=weapon-spawn',
    guide: 'Variante personalizada única a la venta en Jackson Firearms (Balsero).'
  },
  {
    id: 'wpn.store_woodhatch_longshot',
    cat: '🏪 Armas Únicas en Tiendas (8)',
    defaultDone: false,
    title: 'Woodhatch Longshot',
    zone: 'Capri / Watson Bay / Mariana County',
    subzone: 'Woodhatch (Capri)',
    prereq: 'Compra en tienda',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=weapon-spawn',
    guide: 'Arma de largo alcance exclusiva en la tienda Woodhatch de Capri.'
  },
  {
    id: 'wpn.store_star_spangled_556',
    cat: '🏪 Armas Únicas en Tiendas (8)',
    defaultDone: false,
    title: 'Star Spangled 556',
    zone: 'Vice City — Salton / Southside',
    subzone: 'Phil\'s Ammu-Nation (Southside)',
    prereq: 'Compra en Phil\'s Ammu-Nation',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=weapon-spawn',
    guide: 'Fusil 556 edición patriótica única disponible en Phil\'s Ammu-Nation (Southside).'
  },
  {
    id: 'wpn.store_little_cuba_hind',
    cat: '🏪 Armas Únicas en Tiendas (8)',
    defaultDone: false,
    title: 'Little Cuba Hind',
    zone: 'Vice City — Balsero / Little Cuba',
    subzone: 'Martez Empeños (Little Cuba)',
    prereq: 'Compra en casa de empeños',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=weapon-spawn',
    guide: 'Arma Standout exclusiva de Martez Empeños en Little Cuba.'
  },
  {
    id: 'wpn.store_dazzler_dq9',
    cat: '🏪 Armas Únicas en Tiendas (8)',
    defaultDone: false,
    title: 'Dazzler DQ-9',
    zone: 'Vice City — Rockridge / Crosstown / Stockyard',
    subzone: 'Iron & Oak (Stockyard)',
    prereq: 'Compra en armería',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=weapon-spawn',
    guide: 'Subfusil DQ-9 edición especial cromada disponible en Iron & Oak (Stockyard).'
  },
  {
    id: 'wpn.store_honky_tonk',
    cat: '🏪 Armas Únicas en Tiendas (8)',
    defaultDone: false,
    title: 'Honky Tonk Mustang .357',
    zone: 'Vice City — Salton / Southside',
    subzone: 'Phil\'s Ammu-Nation (Southside)',
    prereq: 'Compra en Phil\'s Ammu-Nation',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=weapon-spawn',
    guide: 'Revólver .357 grabado exclusivo de Phil\'s Ammu-Nation (Southside).'
  },
  {
    id: 'wpn.store_firebreak_sm69',
    cat: '🏪 Armas Únicas en Tiendas (8)',
    defaultDone: false,
    title: 'Firebreak SM-69',
    zone: 'Mount Kalaga / Lummox County / Emerald Springs',
    subzone: 'Rusty Willis Jr. Hunting Supplies (Lummox County)',
    prereq: 'Compra en tienda de caza',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=weapon-spawn',
    guide: 'Rifle SM-69 edición forestal exclusivo en la tienda de caza de Rusty Willis Jr. en Lummox County.'
  },

  // --- 3. ARMAS OCULTAS VIRALES DEL MAPA (3) ---
  {
    id: 'wpn.crabshack_smg',
    cat: '🎬 Armas Ocultas Virales (3)',
    defaultDone: false,
    title: 'Vom Feuer Crabshack VF5 SMG (Cangrejo Mutante · Código 0212)',
    zone: 'Capri / Watson Bay / Mariana County',
    subzone: 'Pelican Valley Outpost (Gullet Marsh) — Embarcadero código 0212',
    prereq: 'Desde Cap. 1 · Códigos 0072 → 0212',
    safeCode: '0212',
    mapUrl: 'https://gta6map.page/?lang=es',
    videoUrl: 'https://www.youtube.com/watch?v=Ron13LaevGc',
    guide: 'Subfusil militar automático legendario con cargador de 30 balas y acabado sangriento único.\n• En Pelican Valley Outpost (Gullet Marsh): abre la caja fuerte con 0072 y luego la puerta del embarcadero con 0212.\n• También te llevas 8.000–10.000 $ en billetes marcados y una moto de agua Seashark.'
  },
  {
    id: 'wpn.sm69_radio_tower',
    cat: '🎬 Armas Ocultas Virales (3)',
    defaultDone: false,
    title: 'Rifle Francotirador SM-69 Gratis en Cap. 1 (Torre de Radio)',
    zone: 'Key Lento / Leonida Keys',
    subzone: 'Torre de radio junto al almacén/marina de Brian (Key Lento)',
    prereq: 'Accesible desde Cap. 1 · +2 paracaídas cerca',
    mapUrl: 'https://gta6map.page/?lang=es',
    guide: 'Consigue un rifle francotirador SM-69 gratis nada más empezar el juego.\n• Sube a la torre de radio junto al almacén de Brian en Key Lento (hay dos paracaídas cerca para bajar rápido).'
  },
  {
    id: 'wpn.conspiracist_type9',
    cat: '🎬 Armas Ocultas Virales (3)',
    defaultDone: false,
    title: 'Conspiracist Type 9 SMG + Lanzacohetes Hauners H-AT',
    zone: 'Vice City — La Perle',
    subzone: 'Alijo oculto en La Perle (Vice City)',
    prereq: 'Exploración libre',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=weapon-spawn',
    guide: 'Variante única del subfusil Type 9 ("Conspiracist") junto a un lanzacohetes Hauners H-AT escondido en La Perle.'
  }
];

// ============================================================================
// COLECCIONES DE LEONIDA: 18 SETS DE CARTAS, 10 MEDITACIONES (18) Y 7 POSTERS
// ============================================================================
window.GTAVI_DATA.CARD_SETS = [
  { id: 'card.backyard_wrestling', mfSub: 'cards-backyard-wrestling', title: 'B.A.M. Backyard Wrestling', cards: 12, recommended: true, tier: '12 cartas (¡El más corto!)', guide: 'Solo 12 cartas: es el set más rápido de todo GTA VI. Ideal para empezar hacia el logro "Don\'t Touch My Deck" (3 sets) y el 100% (15 sets).' },
  { id: 'card.delights', mfSub: 'cards-delights', title: 'Delights', cards: 18, recommended: true, tier: '18 cartas (Muy rápido)', guide: 'El segundo set más corto del juego (18 cartas). Completa este junto con Backyard Wrestling y uno de 24 para desbloquear "Don\'t Touch My Deck" (30G).' },
  { id: 'card.ls_corkers', mfSub: 'cards-los-santos-corkers', title: 'Los Santos Corkers', cards: 24, recommended: true, tier: '24 cartas (Recomendado)', guide: 'Set deportivo de 24 cartas. Entra dentro de los 15 sets óptimos para el 100% (te ahorras 108 cartas evitando 3 sets de 36).' },
  { id: 'card.vc_flamingos', mfSub: 'cards-vice-city-flamingos', title: 'Vice City Flamingos', cards: 24, recommended: true, tier: '24 cartas (Recomendado)', guide: 'Set de 24 cartas del equipo local de Vice City. Recomendado para el 15/18 del 100% oficial.' },
  { id: 'card.lc_swingers', mfSub: 'cards-liberty-city-swingers', title: 'Liberty City Swingers', cards: 24, recommended: true, tier: '24 cartas (Recomendado)', guide: 'Set deportivo clásico de 24 cartas. Recomendado dentro de la ruta rápida de 15 sets.' },
  { id: 'card.vc_narcos', mfSub: 'cards-vice-city-narcos', title: 'Vice City Narcos', cards: 24, recommended: true, tier: '24 cartas (Recomendado)', guide: 'Set deportivo de 24 cartas de Vice City. Recomendado para el 100% oficial.' },
  { id: 'card.ls_panic', mfSub: 'cards-los-santos-panic', title: 'Los Santos Panic', cards: 24, recommended: true, tier: '24 cartas (Recomendado)', guide: 'Set deportivo de baloncesto de 24 cartas. Recomendado para el 15/18.' },
  { id: 'card.lc_penetrators', mfSub: 'cards-liberty-city-penetrators', title: 'Liberty City Penetrators', cards: 24, recommended: true, tier: '24 cartas (Recomendado)', guide: 'Set deportivo de 24 cartas. Recomendado dentro de los 15 sets más rápidos.' },
  { id: 'card.vc_manatees', mfSub: 'cards-vice-city-manatees', title: 'Vice City Manatees', cards: 24, recommended: true, tier: '24 cartas (Recomendado)', guide: 'Set de 24 cartas de los Manatees de Vice City. Recomendado para el 15/18.' },
  { id: 'card.ls_pounders', mfSub: 'cards-los-santos-pounders', title: 'Los Santos Pounders', cards: 24, recommended: true, tier: '24 cartas (Recomendado)', guide: 'Set deportivo de 24 cartas. Recomendado para el 100% oficial.' },
  { id: 'card.lc_wrath', mfSub: 'cards-liberty-city-wrath', title: 'Liberty City Wrath', cards: 24, recommended: true, tier: '24 cartas (Recomendado)', guide: 'Set deportivo de 24 cartas. Recomendado dentro de la ruta óptima de 15 sets.' },
  { id: 'card.top_hooker', mfSub: 'cards-americas-next-top-hooker', title: 'America\'s Next Top Hooker', cards: 24, recommended: true, tier: '24 cartas (Recomendado)', guide: 'Set temático de 24 cartas repartido por comercios y clubes de Leonida. Recomendado para el 15/18.' },
  { id: 'card.vc_futbol', mfSub: 'cards-vice-city-club-de-futbol', title: 'Vice City Club de Fútbol', cards: 30, recommended: true, tier: '30 cartas (Recomendado)', guide: 'Set de fútbol de 30 cartas. Sigue siendo más corto que los 5 sets de 36, así que entra en los 15 recomendados.' },
  { id: 'card.jack_of_hearts', mfSub: 'cards-jack-of-hearts', title: 'Jack of Hearts', cards: 36, recommended: true, tier: '36 cartas (Elige 2 de 5)', guide: 'Uno de los 5 sets largos (36 cartas). Para el 100% solo necesitas completar 2 de estos 5 sets largos (ahorrándote 3×36 = 108 cartas).' },
  { id: 'card.nine1nine', mfSub: 'cards-nine1nine', title: 'NINE1NINE', cards: 36, recommended: true, tier: '36 cartas (Elige 2 de 5)', guide: 'Segundo set largo sugerido (36 cartas) para cerrar los 15/18 sets del 100%. Puedes cambiarlo por cualquiera de los otros 3 sets de 36 según tus sobres.' },
  { id: 'card.right_wing', mfSub: 'cards-right-wing', title: 'Right Wing: America\'s Hero', cards: 36, recommended: false, tier: '36 cartas (Opcional)', guide: 'Set largo de 36 cartas. Opcional si ya completaste otros 15 sets (ahorra tiempo dejando 3 sets de 36 sin terminar).' },
  { id: 'card.ed_comics', mfSub: 'cards-ed-comics-universe', title: 'ED Comics Universe', cards: 36, recommended: false, tier: '36 cartas (Opcional)', guide: 'Set de cómics de 36 cartas. Opcional para el 100% si eliges los 15 sets más cortos.' },
  { id: 'card.ratface', mfSub: 'cards-legends-of-ratface', title: 'The Legends of Ratface', cards: 36, recommended: false, tier: '36 cartas (Opcional)', guide: 'Set largo de 36 cartas. Opcional para el 100% si completas los 15 sets más rápidos.' }
];

window.GTAVI_DATA.MEDITATIONS = [
  {
    id: 'med.tutorial', num: 1, sessions: 1,
    title: '#1 First Meditation (Tutorial)',
    zone: 'Key Lento / Leonida Keys',
    subzone: 'Muelle trasero de casa de Jason (Cap. 1) o zona boscosa Kelly County (Cap. 2)',
    prereq: '✅ NO perdible para 100% ni logro (alternativa en Cap. 2)',
    mapUrl: 'https://mapgenie.io/grand-theft-auto-6/maps/leonida',
    guide: 'Cuenta como 1 sesión (introducción). En el Capítulo 1 aparece en el muelle de madera detrás de la casa de Jason en Key Lento; si avanzas sin hacerlo, aparece una sesión alternativa en Kelly County al principio del Cap. 2.\n• ✅ Confirmado: este tutorial de Cap. 1 NO es obligatorio para el logro "Positive Mental Attitude" ni para el 100%.'
  },
  {
    id: 'med.smooth_sand', num: 2, sessions: 2,
    title: '#2 Smooth Sand (Jason + Lucía)',
    zone: 'Dalton Island / Bobcat Key / Belpoint',
    subzone: 'Banco de arena al norte de Belpoint Island (costa oeste de Capri, Mariana County)',
    prereq: '2 sesiones: 1 con Jason + 1 con Lucía',
    mapUrl: 'https://mapgenie.io/grand-theft-auto-6/maps/leonida',
    guide: 'Pequeño banco de arena justo al norte de Belpoint Island (accede en lancha o moto de agua desde Capri). Tienes que meditar aquí una vez con Jason y otra vez con Lucía para que cuente para "Ascent" y el logro Positive Mental Attitude.'
  },
  {
    id: 'med.swamp', num: 3, sessions: 2,
    title: '#3 Swamp (Jason + Lucía)',
    zone: 'Grassrivers / Buckskin Swamp',
    subzone: 'Muelle de madera junto a la torre de vigilancia en Buckskin Swamp (Kelly County)',
    prereq: '2 sesiones: 1 con Jason + 1 con Lucía',
    mapUrl: 'https://mapgenie.io/grand-theft-auto-6/maps/leonida',
    guide: 'En el corazón de Buckskin Swamp, al pie de la torre de vigilancia de madera sobre el pantano. Cuidado con los caimanes antes de sentarte. Completa la sesión con ambos protagonistas.'
  },
  {
    id: 'med.worn_stone', num: 4, sessions: 2,
    title: '#4 Worn Stone (Jason + Lucía)',
    zone: 'Mount Kalaga / Lummox County / Emerald Springs',
    subzone: 'Retiro fluvial Camp Moonflower en Emerald River / Emerald Springs (junto a furgoneta colorida)',
    prereq: '2 sesiones: 1 con Jason + 1 con Lucía',
    mapUrl: 'https://mapgenie.io/grand-theft-auto-6/maps/leonida',
    guide: 'Busca el pequeño retiro espiritual junto al río Emerald (Camp Moonflower), reconocible por una furgoneta hippie pintada cerca de la orilla. Medita sobre la piedra desgastada con Jason y con Lucía.'
  },
  {
    id: 'med.red_rocks', num: 5, sessions: 2,
    title: '#5 Red Rocks (Jason + Lucía)',
    zone: 'Mount Kalaga / Lummox County / Emerald Springs',
    subzone: 'Rocas elevadas al sur de la carretera hacia Manifest Canyon (junto al cruce ferroviario)',
    prereq: '2 sesiones: 1 con Jason + 1 con Lucía',
    mapUrl: 'https://mapgenie.io/grand-theft-auto-6/maps/leonida',
    guide: 'Formación de rocas rojizas elevadas en el lado sur de la carretera que entra en Manifest Canyon, cerca del paso de las vías del tren. Haz la meditación tanto con Jason como con Lucía.'
  },
  {
    id: 'med.seaside', num: 6, sessions: 2,
    title: '#6 Seaside (Jason + Lucía)',
    zone: 'Belville / Waning Sands / Leonard County',
    subzone: 'Península rocosa en Vinewood Beach (al este de Waning Sands)',
    prereq: '2 sesiones: 1 con Jason + 1 con Lucía',
    mapUrl: 'https://mapgenie.io/grand-theft-auto-6/maps/leonida',
    guide: 'Saliente rocoso mirando al océano en la costa este de Waning Sands (Vinewood Beach). Un punto muy fácil en coche o helicóptero. Completa la sesión con Jason y Lucía.'
  },
  {
    id: 'med.water_wheel', num: 7, sessions: 2,
    title: '#7 Water Wheel (Jason + Lucía)',
    zone: 'Mount Kalaga / Lummox County / Emerald Springs',
    subzone: 'Antigua fábrica de papel en ruinas junto al río, al norte del 24/7 de West Kalaga (South Moreau)',
    prereq: '2 sesiones: 1 con Jason + 1 con Lucía',
    mapUrl: 'https://mapgenie.io/grand-theft-auto-6/maps/leonida',
    guide: 'Junto a la noria de madera del viejo molino/fábrica de papel abandonada al norte de la tienda 24/7 de West Kalaga. Medita aquí con ambos protagonistas.'
  },
  {
    id: 'med.jutting_cliff', num: 8, sessions: 2,
    title: '#8 Jutting Cliff (Jason + Lucía)',
    zone: 'Mount Kalaga / Lummox County / Emerald Springs',
    subzone: 'Acantilado / torre mirando a la mina, NE de Rusty Willis Jr. Hunting Supplies (Mount Kalaga)',
    prereq: '2 sesiones: 1 con Jason + 1 con Lucía',
    mapUrl: 'https://mapgenie.io/grand-theft-auto-6/maps/leonida',
    guide: 'Acantilado saliente con vistas panorámicas a la zona minera al noreste de Rusty Willis Jr. Hunting Supplies en el Parque Nacional Mount Kalaga. Sube en todoterreno o helicóptero y medita con Jason y Lucía.'
  },
  {
    id: 'med.waterfall', num: 9, sessions: 2,
    title: '#9 Waterfall (Jason + Lucía)',
    zone: 'Mount Kalaga / Lummox County / Emerald Springs',
    subzone: 'Plataforma rocosa junto a la cascada al NE del embalse de Kalaga / NO de Tallaloko',
    prereq: '2 sesiones: 1 con Jason + 1 con Lucía',
    mapUrl: 'https://mapgenie.io/grand-theft-auto-6/maps/leonida',
    guide: 'Plataforma natural frente a la gran cascada al noreste de Kalaga Reservoir (noroeste de Tallaloko). Último punto regular antes de desbloquear la cima; hazlo con Jason y con Lucía.'
  },
  {
    id: 'med.ascent', num: 10, sessions: 1,
    title: '#10 ★ Ascent — Cima de Mount Kalaga (Final en Pareja)',
    zone: 'Mount Kalaga / Lummox County / Emerald Springs',
    subzone: 'Círculo de piedras junto a los dos pequeños estanques en la cumbre de Mount Kalaga',
    prereq: '★ Requiere los 8 puntos anteriores con AMBOS · Desbloquea Positive Mental Attitude (10G)',
    mapUrl: 'https://mapgenie.io/grand-theft-auto-6/maps/leonida',
    guide: 'Solo aparece cuando tanto Jason como Lucía han completado los 8 puntos regulares (#2 al #9). Sube a la cumbre de Mount Kalaga (círculo de piedras entre los dos estanques) para la meditación final conjunta (18/18) y el logro "Positive Mental Attitude" (10G).'
  }
];

window.GTAVI_DATA.PLAYLISTS = [
  // --- PLAYLIST 1: THE SNIPER OF LA PERLE (4 POSTERS -> ON DEMAND) ---
  {
    id: 'pl.sniper_1', playlist: 'The Sniper of La Perle (4 posters · On Demand)',
    title: 'Poster #1 — The Sniper of La Perle (Fachada comercial La Perle)',
    zone: 'Vice City — La Perle', subzone: 'Zona comercial principal de La Perle · Escaneo WAiNK',
    mapUrl: 'https://mapgenie.io/grand-theft-auto-6/maps/leonida',
    guide: 'Abre la app WAiNK en el móvil y escanea el póster de cine retro de "The Sniper of La Perle" pegado en la pared exterior de los locales del centro de La Perle. Al escanear los 4 pósters se desbloquea la playlist secreta en la pestaña On Demand.'
  },
  {
    id: 'pl.sniper_2', playlist: 'The Sniper of La Perle (4 posters · On Demand)',
    title: 'Poster #2 — The Sniper of La Perle (Callejón norte La Perle)',
    zone: 'Vice City — La Perle', subzone: 'Callejón lateral al norte de La Perle · Escaneo WAiNK',
    mapUrl: 'https://mapgenie.io/grand-theft-auto-6/maps/leonida',
    guide: 'Segundo póster de la película en un callejón de ladrillo al norte del distrito La Perle. Acércate a pie y escanea el código/imagen con WAiNK.'
  },
  {
    id: 'pl.sniper_3', playlist: 'The Sniper of La Perle (4 posters · On Demand)',
    title: 'Poster #3 — The Sniper of La Perle (Límite La Perle / Crosstown)',
    zone: 'Vice City — Rockridge / Crosstown / Stockyard', subzone: 'Avenida entre La Perle y Crosstown · Escaneo WAiNK',
    mapUrl: 'https://mapgenie.io/grand-theft-auto-6/maps/leonida',
    guide: 'Tercer póster pegado en la fachada de un edificio en la frontera entre La Perle y Crosstown. Escanea con WAiNK para sumarlo al progreso de la playlist.'
  },
  {
    id: 'pl.sniper_4', playlist: 'The Sniper of La Perle (4 posters · On Demand)',
    title: 'Poster #4 — The Sniper of La Perle (Zona sur Crosstown)',
    zone: 'Vice City — Rockridge / Crosstown / Stockyard', subzone: 'Galería / muro urbano de Crosstown · Escaneo WAiNK',
    mapUrl: 'https://mapgenie.io/grand-theft-auto-6/maps/leonida',
    guide: 'Cuarto y último póster en Crosstown. Al escanear los 4 se desbloquea automáticamente la playlist única "The Sniper of La Perle" en el menú On Demand del móvil/radio.'
  },

  // --- PLAYLIST 2: THE VAULT RADIO (3 POSTERS -> RADIO) ---
  {
    id: 'pl.vault_1', playlist: 'The Vault Radio (3 posters · Radio)',
    title: 'Poster #1 — The Vault Radio (Entrada / Exterior The Vault)',
    zone: 'Vice City — Downtown', subzone: 'Club nocturno The Vault en Downtown Vice City · Escaneo WAiNK',
    mapUrl: 'https://mapgenie.io/grand-theft-auto-6/maps/leonida',
    guide: 'Póster promocional rojo de "The Vault" junto a la zona de acceso del club nocturno The Vault en Downtown Vice City. Escanéalo con WAiNK.'
  },
  {
    id: 'pl.vault_2', playlist: 'The Vault Radio (3 posters · Radio)',
    title: 'Poster #2 — The Vault Radio (Interior / Pasillo The Vault)',
    zone: 'Vice City — Downtown', subzone: 'Interior del club The Vault (póster rojo en pared) · Escaneo WAiNK',
    mapUrl: 'https://mapgenie.io/grand-theft-auto-6/maps/leonida',
    guide: 'Entra al club nocturno The Vault (Downtown Vice City) y escanea el póster rojo luminoso en el pasillo interior con la cámara WAiNK.'
  },
  {
    id: 'pl.vault_3', playlist: 'The Vault Radio (3 posters · Radio)',
    title: 'Poster #3 — The Vault Radio (Zona VIP / Trasera Downtown)',
    zone: 'Vice City — Downtown', subzone: 'Aledaños del club The Vault, Downtown · Escaneo WAiNK',
    mapUrl: 'https://mapgenie.io/grand-theft-auto-6/maps/leonida',
    guide: 'Tercer póster de The Vault en Downtown. Al completar los 3 escaneos desbloqueas la emisora/playlist secreta "The Vault Radio" directamente en la rueda de Radio.'
  }
];

// Verified Unlockable Outfits, Masks, Magazines & Fast Money Methods
window.GTAVI_DATA.STYLE_ITEMS = [
  {
    id: 'style.vercetti_shirt',
    cat: '🏆 Secretos y Easter Eggs',
    title: 'Camisa Hawaiana de Tommy Vercetti (Vice City 2002)',
    zone: 'Vice City — Bayside / Vice Beach / Islas',
    subzone: 'Portal retro de Club Malibu / Vice City 2002',
    badge: 'Camisa Secreta',
    prereq: 'Easter Egg Portal VC',
    gx: 1785, gy: 1320,
    mapUrl: window.GTAVI_DATA.MAPS.leonida_mapgenie,
    guide: '📍 CÓMO CONSEGUIRLA:\n• Completa el Easter Egg del Portal a Vice City 2002 (ver sección Easter Eggs) para desbloquear la icónica camisa hawaiana azul de Tommy Vercetti en el armario de Jason.\n💡 También disponible como guiño retro junto al pack Vintage Vice City.'
  },
  {
    id: 'style.mario_luigi_hats',
    cat: '🏆 Secretos y Easter Eggs',
    title: 'Gorras Secretas de Mario y Luigi (Easter Egg)',
    zone: 'Vice City — Bayside / Vice Beach / Islas',
    subzone: 'Easter Egg coleccionable para Jason y Lucía',
    badge: 'Sombrero Único',
    prereq: 'Exploración libre',
    gx: 1620, gy: 820,
    mapUrl: window.GTAVI_DATA.MAPS.leonida_mapgenie,
    guide: '📍 CÓMO CONSEGUIRLAS:\n• Puedes conseguir gorras verde y roja estilo Mario y Luigi en tiendas/encuentros ocultos de Leonida para vestir a Jason y Lucía a juego.\n💡 Combínalas con petos o camisetas básicas en el armario y guarda el conjunto en "Conjuntos guardados" (hasta 10 slots en casa + 5 en el maletero).'
  },
  {
    id: 'style.luchador_mask',
    cat: '🎭 Máscaras Exclusivas y Atracos',
    title: 'Máscara de Luchador (The Gentrifier — Gratis)',
    zone: 'Grassrivers / Buckskin Swamp',
    subzone: 'Zona de Backyard Wrestling entre Hamlet y Boone Speedway',
    badge: 'Máscara Gratis',
    prereq: 'Jugar con Jason',
    gx: -2690, gy: -3210,
    mapUrl: window.GTAVI_DATA.MAPS.leonida_mapgenie,
    guide: '📍 PASO A PASO (EXCLUSIVA DE EVENTO):\n1. Cambia a Jason y ve a la zona de lucha libre trasera entre Hamlet y Boone Speedway.\n2. Llama a la puerta de la caravana de The Gentrifier y acepta el reto.\n3. Derrótalo en el cuadrilátero.\n4. Entra en su caravana al ganar y recoge la Máscara de Luchador gratis (no se vende en ninguna tienda).'
  },
  {
    id: 'style.cartel_masks',
    cat: '🎭 Máscaras Exclusivas y Atracos',
    title: 'Máscaras Completas del Atraco al Banco del Cartel',
    zone: 'Port Gellhorn / Kelly County',
    subzone: 'Secuencia de preparación con Raúl (Capítulo 2)',
    badge: 'Exclusiva Historia',
    prereq: 'Capítulo 2 · Raúl',
    gx: -6280, gy: 3680,
    mapUrl: window.GTAVI_DATA.MAPS.leonida_mapgenie,
    guide: '📍 CÓMO DESBLOQUEARLAS:\n• Durante la preparación del gran atraco al banco del Cartel en el Capítulo 2, Raúl te deja elegir disfraz/máscara completa.\n• Estas máscaras NO se venden en tiendas normales (no las confundas con las de hockey de Suburban o Gellhorn Outfitters). Guárdalas en tu armario al acabar.'
  },
  {
    id: 'style.first_mask_heat',
    cat: '🎭 Máscaras Exclusivas y Atracos',
    title: 'Primera Máscara en Cap. 1 (Reel Neck Gaiter · 35 $) + Truco Heat',
    zone: 'Key Lento / Leonida Keys',
    subzone: "Chuck's Tackle & Shot (Key Lento) — Mostrador cabeza de caimán",
    badge: '35 $ · Cap. 1',
    prereq: 'Disponible desde Cap. 1',
    gx: -2495, gy: -5835,
    mapUrl: window.GTAVI_DATA.MAPS.leonida_mapgenie,
    guide: '📍 CÓMO CONSEGUIRLA YA EN CAP. 1:\n• Entra en Chuck\'s Tackle & Shot (Key Lento), busca el mostrador con la cabeza de caimán y entra en Neckwear.\n• Compra la Reel Neck Gaiter (35 $) y póntela desde la Rueda de Objetos → Máscaras.\n\n🚔 TRUCO ANTI-POLICÍA (APPEARANCE HEAT):\n• Ponte la máscara ANTES del atraco. Al perder la línea de visión de la policía, QUÍTATELA desde la rueda: limpia el icono de "Aspecto Reconocido" bajo las estrellas (si además cambias de ropa desde el maletero o de coche, escapas en segundos).'
  },
  {
    id: 'style.hockey_ski_masks',
    cat: '🎭 Máscaras Exclusivas y Atracos',
    title: 'Máscaras de Hockey, Bigness y Pasamontañas (Suburban / Quickscope)',
    zone: 'Vice City — Downtown',
    subzone: 'Suburban (VC), Quickscope, Aline\'s Thrift Store, Gellhorn Outfitters y Bargain World',
    badge: '19 $ – 120 $',
    prereq: 'Tiendas de estilo y armas',
    gx: -640, gy: 420,
    mapUrl: window.GTAVI_DATA.MAPS.leonida_mapgenie,
    guide: '📍 DÓNDE COMPRAR LAS MEJORES MÁSCARAS:\n• Quickscope (Armas): Pasamontañas 3 agujeros con patrón de armas (41 $).\n• Suburban (Vice City): Bandanas Adorn (75 $), Máscara Hockey pinchos (80 $), Máscaras Bigness (89–120 $) y Ski Mask 1 agujero (115 $).\n• Bargain World: Máscara de Hockey "Wings of Flame" (solo 19 $).\n• Aline\'s Thrift Store (norte de VC): Ski Mask "Blood Red Skull Stack" (115 $).\n• Gellhorn Outfitters: cesta de Sports Masks con máscaras rígidas de hockey.'
  },
  {
    id: 'style.stock305_masks',
    cat: '🎭 Máscaras Exclusivas y Atracos',
    title: 'Tienda Exclusiva Stock 305 (8 Máscaras Marcus Blake / Tatiana Suarez)',
    zone: 'Vice City — Rockridge / Crosstown / Stockyard',
    subzone: 'Stockyard (norte de Vice City) — Fachada con grafitis (Ultimate Edition)',
    badge: 'Ultimate Edition',
    prereq: 'Edición Ultimate',
    gx: -366, gy: 1809,
    mapUrl: window.GTAVI_DATA.MAPS.leonida_mapgenie,
    guide: '📍 UBICACIÓN Y CATÁLOGO:\n• Situada en Stockyard (fachada llena de arte urbano). Pasa el mostrador hacia la esquina trasera.\n• Incluye 8 diseños exclusivos (55 $ – 125 $): Marcus Blake Abstract/Geometric, Zkee Multicolor Skull, Tatiana Suarez Pink Lashes/Purple-Green y Paisley Ski Mask.'
  },
  {
    id: 'style.bigshots_tactical',
    cat: '🪖 Trajes Tácticos y Militares',
    title: 'Conjunto Táctico Big Shots Completo (96 $ — Cap. 1)',
    zone: 'Grassrivers / Buckskin Swamp',
    subzone: 'Big Shots Gun Store (este de Hamlet)',
    badge: '96 $ · Set Completo',
    prereq: 'Misión Unwanted Attention (Cap. 1)',
    gx: -2520, gy: -3310,
    mapUrl: window.GTAVI_DATA.MAPS.leonida_mapgenie,
    guide: '📍 SET MILITAR MÁS BARATO AL INICIO:\n• En Big Shots (este de Hamlet) acércate a los maniquíes y compra "Big Shots Tactical Gear" (96 $): incluye pantalones cargo, camiseta, gorra y botas.\n• Remátalo allí mismo con chaleco antibalas marrón (Body Armor) y braga de cuello verde oliva (35–40 $).'
  },
  {
    id: 'style.black_tactical',
    cat: '🪖 Trajes Tácticos y Militares',
    title: 'Traje Táctico Negro "Spec-Ops" (Jason y Lucía a juego)',
    zone: 'Vice City — Salton / Southside',
    subzone: "Phil's Ammu-Nation (Southside) + Iron & Oak (Stockyard) + Dr. Froogal",
    badge: 'Set Spec-Ops',
    prereq: 'Jason y Lucía',
    gx: -1754, gy: -2064,
    mapUrl: window.GTAVI_DATA.MAPS.leonida_mapgenie,
    guide: '📍 LISTA DE PIEZAS PARA IR DE FUERZAS ESPECIALES:\n• Phil\'s Ammu-Nation (Southside): Gorra militar negra + pantalones cargo camuflaje negro (Kneepad Utility Cargos) + bandana oscura (23 $).\n• Iron & Oak (Stockyard): Camisa táctica gris camuflaje + botas tácticas negras + chaleco antibalas negro.\n• Dr. Froogal (Stockyard): Gafas de sol oscuras + chaqueta de cuero negra.\n💡 Equipa el chaleco desde L1/LB → R1/RB → Objetos para tener barra azul real de blindaje.'
  },
  {
    id: 'style.john_wick',
    cat: '🎬 Cosplays y Looks Especiales',
    title: 'Look Cosplay "John Wick" para Jason (Traje + Pelo + Barba)',
    zone: 'Ambrosía / Grayson',
    subzone: "Ferruccio Tucci (traje) + Captain Starling's Barber Shop (Ambrosía)",
    badge: 'Cosplay Jason',
    prereq: 'Acceso a Ambrosía / VC',
    gx: -2774, gy: 4130,
    mapUrl: window.GTAVI_DATA.MAPS.leonida_mapgenie,
    guide: '📍 RECETA EXACTA JOHN WICK:\n1. En cualquier tienda Ferruccio Tucci compra el traje "Ferruccio Tucci Finery" negro.\n2. Ve a Captain Starling\'s Barber Shop en Ambrosía.\n3. Ponle el peinado "Long Straight Ear Tuck" y la barba "Wooly Boxed Beard".\n💡 Puedes guardar hasta 10 conjuntos en tu armario y llevar 5 en el maletero del coche.'
  },
  {
    id: 'style.magazines_28',
    cat: '💈 Revistas de Estilo, Tatuajes y Maletero',
    title: '28 Revistas Magazine Style + Revistas de Tatuajes + 11 Estudios',
    zone: 'Todo Leonida (Múltiples Zonas)',
    subzone: 'Desbloquean peinados, barbas, maquillaje y 463 tatuajes / 7 grillz',
    badge: '28 Revistas',
    prereq: 'Exploración de Leonida',
    mapUrl: 'https://www.keengamer.com/articles/guides/gta-6-all-magazine-style-locations/',
    guide: '📍 QUÉ DESBLOQUEAN:\n• Las 28 Revistas de Estilo repartidas por salones y tiendas desbloquean peinados, barbas y maquillajes exclusivos para Jason y Lucía.\n• Las Revistas de Tatuajes añaden diseños extra a los 11 estudios de Leonida (463 tatuajes, 33 piercings, 7 juegos de grillz y tatuajes a juego de pareja).\n• En Key Lento (Cap. 1) ya tienes abiertos Barnacle Beauties (peluquería) y The Inked Mermaid (tatuajes).'
  },
  {
    id: 'style.wardrobe_trunk',
    cat: '💈 Revistas de Estilo, Tatuajes y Maletero',
    title: 'Pro-Tip Armario + 5 Conjuntos en el Maletero + Casco Auto',
    zone: 'Todo Leonida (Múltiples Zonas)',
    subzone: 'Gestión de ropa táctica, cinturones y cambio de aspecto en huidas',
    badge: 'Truco Pro',
    prereq: 'Desde Cap. 1',
    mapUrl: window.GTAVI_DATA.MAPS.leonida_mapgenie,
    guide: '💡 SECRETOS DE ROPA QUE EL JUEGO NO EXPLICA BIEN:\n• Puedes guardar 10 conjuntos en el armario y meter 5 conjuntos en el MALETERO de tu coche personal para cambiar de ropa tras un atraco y perder el "Appearance Heat".\n• Pantalones vaqueros y cargo tienen opción "Toggle Belt" (activar/quitar cinturón).\n• Camisas y sudaderas tienen "Wear Style" (abierta, abotonada, capucha puesta).\n• Ninguna tienda vende cascos de moto: activa "Auto Equip Helmet" en Ajustes si quieres casco automático.'
  }
];

window.GTAVI_DATA.MONEY_METHODS = [
  {
    id: 'money.bank_vaults',
    cat: '💎 Top Farmeo Post-Game / Final Cap. 4',
    title: '★ 8 Grandes Cámaras Acorazadas (Hasta 205.000 $ / 5 min)',
    zone: 'Todo Leonida (Múltiples Zonas)',
    subzone: 'MEJOR MÉTODO REPETIBLE DEL JUEGO · Desbloqueo al final del Cap. 4',
    badge: 'Hasta 205.000 $',
    prereq: 'Final Cap. 4 / Post-Game',
    videoUrl: 'https://www.youtube.com/watch?v=-wQEUkKfiqo',
    mapUrl: window.GTAVI_DATA.MAPS.leonida_mapgenie,
    guide: '💰 EL REY DEL DINERO EN GTA VI:\n• Hay 8 grandes cámaras acorazadas repartidas por Leonida. Cada atraco limpio paga hasta 200.000–205.000 $ y se completa en ~5 minutos.\n• Al abrir la cámara saltan 4 estrellas al instante: entra con máscara, deja el coche de huida encarado, escapa y QUÍTATE la máscara al perder línea de visión.\n• Repetible en post-game y 5 escapes te dan el logro Maximum Withdrawal (40G).\n⚠️ REGLA DE ORO: ingresa el efectivo en un cajero ATM en cuanto escapes; si mueres o te arrestan pierdes el cash encima.'
  },
  {
    id: 'money.randy_cars',
    cat: '🔥 Mejor Farmeo Capítulo 3',
    title: 'Lista de Randy (30.000 $+ por coche · +25.000 $ Bonus Final)',
    zone: 'Todo Leonida (Múltiples Zonas)',
    subzone: '20 coches de lujo · Repara al 100% antes de entregar (+10.000 $ extra)',
    badge: '30.000 $+ / coche',
    prereq: 'Capítulo 3',
    videoUrl: 'https://www.youtube.com/watch?v=xRc1it0AVh4',
    mapUrl: window.GTAVI_DATA.MAPS.leonida_mapgenie,
    guide: '🚗 DINERO RÁPIDO SIN RIESGO ALTO:\n• Cada coche de la lista de Randy paga más de 30.000 $ (y hasta +10.000 $ extra si lo entregas intacto/reparado).\n• Al completar los 20 desbloqueas la misión final Delivery Day (+25.000 $, el Pegassi Tempesta de Raúl y el garaje Domestic Timbers).'
  },
  {
    id: 'money.legendary_hunts',
    cat: '🔥 Mejor Farmeo Capítulo 3',
    title: '11 Animales Legendarios con Piel Prístina (~192.000 $ en total)',
    zone: 'Todo Leonida (Múltiples Zonas)',
    subzone: '9 mensajes de Bret + 2 secretos · Mejor pago por tiempo en caza',
    badge: '~192.000 $ total',
    prereq: 'Jason · Mensajes de Bret',
    videoUrl: 'https://www.youtube.com/watch?v=2-PmS727DRE',
    mapUrl: window.GTAVI_DATA.MAPS.leonida_mapgenie,
    guide: '🦌 CAZA DE ALTO PAGO:\n• Los 9 animales Snapmatic de Bret pagan entre 90.700 $ y 158.500 $ según lo limpio que sea el tiro (usa rifle de cerrojo/precisión a la cabeza).\n• Sumando los 2 secretos en calidad prístina rozas los 192.000 $. Recuerda jugar con Jason para recibir los avisos de Bret.'
  },
  {
    id: 'money.jewelry_smallbanks',
    cat: '🔥 Mejor Farmeo Capítulo 3',
    title: 'Joyerías (20), Bancos Pequeños (14) y Payday Loans (7)',
    zone: 'Vice City — Downtown',
    subzone: '10.000–25.000 $ en joyerías · 5.000–45.000 $ bancos pequeños · 2.000–25.000 $ préstamos',
    badge: '10k – 45k $',
    prereq: 'Capítulo 3',
    videoUrl: 'https://www.youtube.com/watch?v=Okg05qNCKYs',
    mapUrl: window.GTAVI_DATA.MAPS.leonida_mapgenie,
    guide: '💍 RUTA DE ATRACOS RÁPIDOS EN VICE CITY:\n• Joyerías (20 locales): 10.000–25.000 $ por golpe rápido.\n• Bancos pequeños (14): 5.000–45.000 $.\n• Payday Loans (7): 2.000–25.000 $.\n• Combínalos con los códigos de cajas fuertes del Directorio 🔑 Códigos de arriba para entrar y salir sin perder tiempo.'
  },
  {
    id: 'money.early_ops_kenton',
    cat: '🌱 Farmeo Temprano (Capítulos 1 y 2)',
    title: 'Cap. 1: Operaciones Ilegales, Bandas y Buceo con Kenton',
    zone: 'Key Lento / Leonida Keys',
    subzone: '1.000–15.000 $ por operación/botín + tesoros submarinos sin estrellas',
    badge: 'Cap. 1 · 1k–15k $',
    prereq: 'Desde el inicio',
    videoUrl: 'https://www.youtube.com/watch?v=hiFxfZNI88w',
    mapUrl: window.GTAVI_DATA.MAPS.leonida_mapgenie,
    guide: '💵 CÓMO LLENARTE LOS BOLSILLOS EN CAP. 1:\n• Roba operaciones ilegales/bandas y vende narcóticos o mercancía en peristas (Fences).\n• Haz las inmersiones de tesoros con Kenton alrededor de Key Lento: cero policía y gran pago posterior.\n• Roba también a otros criminales en encuentros aleatorios (1.000–15.000 $ fáciles).'
  },
  {
    id: 'money.moses_paynspray',
    cat: '🌱 Farmeo Temprano (Capítulos 1 y 2)',
    title: 'Cap. 2–3: Vender Coches a Moses (1k+) y Pay \'n\' Spray (~4k)',
    zone: 'Port Gellhorn / Kelly County',
    subzone: 'Coches sin tracker → Moses (Cap. 2) · Con tracker → Pay \'n\' Spray (Cap. 3)',
    badge: '1k – 4k $ / coche',
    prereq: 'Cap. 2 (Moses) / Cap. 3',
    videoUrl: 'https://www.youtube.com/watch?v=3ULzYYxMO9o',
    mapUrl: window.GTAVI_DATA.MAPS.leonida_mapgenie,
    guide: '🔧 TRÁFICO DE COCHES SIN COMPLICACIONES:\n• En Cap. 2 lleva coches robados SIN rastreador a los 7 puntos de entrega de Moses (+1.000 $ cada uno) y atraca casas de empeño / Pawn Shops (1.000–12.000 $).\n• En Cap. 3 puedes vender coches de gama alta con tracker estándar en Pay \'n\' Spray por ~4.000 $+ limpios.'
  },
  {
    id: 'money.derby_races',
    cat: '🌱 Farmeo Temprano (Capítulos 1 y 2)',
    title: 'Demolition Derby y Carreras Callejeras (3.800–6.300 $ / victoria)',
    zone: 'Ambrosía / Grayson',
    subzone: 'Ambrosia Raceway · Pago legal directo sin nivel de búsqueda',
    badge: '3.8k – 6.3k $',
    prereq: 'Al desbloquear circuito',
    gx: -2997, gy: 4735,
    mapUrl: window.GTAVI_DATA.MAPS.leonida_mapgenie,
    guide: '🏁 DINERO LEGAL SIN POLICÍA:\n• Ganar mangas de Demolition Derby en Ambrosia Raceway paga entre 3.800 $ y 6.300 $ limpios y además te suma para el requisito de 20 carreras ganadas (logro Earn Your Cash).'
  },
  {
    id: 'money.atm_buckme_dacity',
    cat: '🛡️ Reglas de Oro y Trucos Financieros',
    title: 'Regla ATM + Subir Límite BuckMe + DacityCoin (Papa Audacity)',
    zone: 'Todo Leonida (Múltiples Zonas)',
    subzone: 'Protege tu dinero, evita perder efectivo y maximiza ventas cripto',
    badge: 'Esencial',
    prereq: 'Toda la partida',
    mapUrl: window.GTAVI_DATA.MAPS.leonida_mapgenie,
    guide: '🏦 3 REGLAS PARA NO PERDER NI UN DÓLAR:\n1. CAJERO ATM SIEMPRE: el dinero que llevas encima en efectivo se pierde si mueres o te arrestan. El dinero ingresado en el banco está 100% a salvo.\n2. BUCKME: sube tus niveles de BuckMe para aumentar tu límite de transferencias y préstamos.\n3. DACITYCOIN (Papa Audacity): espera al pico de su cadena de misiones antes de vender DacityCoin.\n4. TRUCO 250.000 $: solo tras acabar la historia y DESACTIVA el guardado/logros (úsalo solo para pasar el rato en una ranura aparte).'
  }
];
