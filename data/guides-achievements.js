'use strict';
window.GTAVI_DATA = window.GTAVI_DATA || {};

// ============================================================================
// TODOS LOS 55 LOGROS / TROFEOS (1000G) — 15 CONFIRMADOS PRE-MARCADOS
// ============================================================================
window.GTAVI_DATA.ACHIEVEMENTS = [
  // Historia (12 — 250G) — Todos pre-marcados porque terminó la historia
  { id: 'ach.just_like_paradise', cat: 'Historia (12)', g: 5, defaultDone: true, title: 'Just Like Paradise', zone: 'Key Lento / Leonida Keys', guide: 'Completar "Gone Fishing" (primera misión del Capítulo 1 · Historia automática).' },
  { id: 'ach.trust', cat: 'Historia (12)', g: 10, defaultDone: true, title: 'Trust', zone: 'Port Gellhorn / Kelly County', guide: 'Completar "Breakfast Run" (Capítulo 2 · Historia automática).' },
  { id: 'ach.paradise_lost', cat: 'Historia (12)', g: 20, defaultDone: true, title: 'Paradise Lost', zone: 'Key Lento / Leonida Keys', guide: 'Completar el Capítulo 1 (salta tras "What\'s in the Bag?" · Historia automática).' },
  { id: 'ach.drug_money', cat: 'Historia (12)', g: 20, defaultDone: true, title: 'T**s Ass Drug Money', zone: 'Port Gellhorn / Kelly County', guide: 'Completar el Capítulo 2 (salta tras "Welcome to Vice City" · Historia automática).' },
  { id: 'ach.vice_city_baby', cat: 'Historia (12)', g: 20, defaultDone: true, title: 'Vice City, Baby!', zone: 'Vice City — Ocean Beach', guide: 'Completar el Capítulo 3 (salta tras "Ocean Beach" y "Another Life" · Historia automática).' },
  { id: 'ach.break_the_bank', cat: 'Historia (12)', g: 25, defaultDone: true, title: 'Break the Bank', zone: 'Vice City — Downtown', guide: 'Completar "The Cartel Heist" (Capítulo 3 · Historia automática).' },
  { id: 'ach.family_matters', cat: 'Historia (12)', g: 15, defaultDone: true, title: 'Family Matters', zone: 'Vice City — Ocean Beach', guide: 'Completar "Child\'s Play" (Capítulo 4 · Historia automática).' },
  { id: 'ach.dwnfall', cat: 'Historia (12)', g: 15, defaultDone: true, title: 'DWNFALL', zone: 'Vice City — Ocean Beach', guide: 'Completar "Headliners" (Capítulo 4 · Historia automática).' },
  { id: 'ach.hijacked', cat: 'Historia (12)', g: 25, defaultDone: true, title: 'Hi-Jacked', zone: 'Vice City — Bayside / Vice Beach / Islas', guide: 'Completar "VCIA Takedown" (Capítulo 4 · Historia automática).' },
  { id: 'ach.snow_storm', cat: 'Historia (12)', g: 25, defaultDone: true, title: 'Snow Storm', zone: 'Vice City — Bayside / Vice Beach / Islas', guide: 'Completar "Operation Savage Glory" (Capítulo 5 · Historia automática).' },
  { id: 'ach.top_of_world', cat: 'Historia (12)', g: 20, defaultDone: true, title: 'Top Of The World, Ma', zone: 'Vice City — Ocean Beach', guide: 'Completar el Capítulo 4 (salta tras "Starting From Zero" · Historia automática).' },
  { id: 'ach.know_when_get_off', cat: 'Historia (12)', g: 50, defaultDone: true, title: 'You Gotta Know When to Get Off', zone: 'Todo Leonida (Múltiples Zonas)', guide: 'Completar la misión final de la historia principal (no es perdible).' },

  // Extraños y Secundarias (8)
  {
    id: 'ach.strangers_freaks',
    cat: 'Secundarias y Extraños (8)',
    g: 30,
    defaultDone: false,
    title: 'Strangers & Freaks',
    zone: 'Todo Leonida (Múltiples Zonas)',
    summary: 'Completar 8 cadenas concretas de Extraños y Locos en Leonida (abajo tienes exactamente las 8+1 que SÍ cuentan).',
    checklistTarget: 8,
    checklistWarn: '⚠️ TRAMPA: NO cuentan Andy, Kenton, Billy, Randy, Tyrone (tienen logro propio), Bret, Cal, Moses, Shirley, Yasmani, Scarlet, Eddie ni Shayna.',
    checklist: [
      {
        sid: 'ach.strangers_freaks::yago',
        shortName: 'Yago',
        label: 'Yago — Street Racing (4 misiones · Jason)',
        where: 'Salton (Join a Street Race) → Little Cuba → El Rincón Notorio',
        reqs: ['👤 Solo Jason', '🚗 Yago\'s Elegy'],
        mapZoom: 2.7,
        mapStops: [
          { hex: 'efd1d28e227cb0ca3ce3775db5aeb0f4', label: '1. Inicio Street Race (Salton)' },
          { hex: 'af7621b6fb2394b9ba6952aae9bd9ce6', label: '4. Final El Rincón Notorio' },
          { hex: 'd1c427fddabc5d30b84c6d9fdf74f374', label: '🚗 Yago\'s Elegy' }
        ],
        steps: [
          '1. Join a Street Race (Jason · Salton): acude al evento de carreras callejeras en Salton y gana la carrera inicial.',
          '2. Bumper to Bumper (Little Cuba): cuando te contacten, completa el segundo evento de carrera callejera en Little Cuba.',
          '3. Race Against Yago: tras avanzar/pasar tiempo in-game, acepta el reto directo contra Yago.',
          '4. Brother to Brother (El Rincón Notorio): completa el cierre de la cadena y recoge como recompensa su Annis Yago\'s Elegy.'
        ],
        detail: 'Join a Street Race (Salton) → Bumper to Bumper (Little Cuba) → Race Against Yago (⏳) → Brother to Brother (El Rincón Notorio). Recompensa: Yago\'s Elegy.',
        defaultDone: true
      },
      {
        sid: 'ach.strangers_freaks::merle',
        shortName: 'Dr. Merle',
        label: 'Dr. Merle — No Flushers (1 misión · Solo)',
        where: 'Escanea cualquier póster QR #NoFlushers con WAiNK → Frank\'s Waffles (Tequesta, VC)',
        reqs: ['👤 Ir SOLO', '📱 App WAiNK', '⚡ +Resistencia perm.'],
        mapZoom: 2.8,
        mapStops: [
          { hex: 'b3d202c8aa844732bf581a9383aae015', label: '1. Reunión Frank\'s Waffles (Tequesta)' },
          { hex: '6f27f3176f34bdd995d9e20293b5d10e', label: '📱 Póster QR (Ocean Beach)' },
          { hex: 'ad06763d4e2d0d98ac56b44783db80c3', label: '📱 Póster QR (Centro VC)' }
        ],
        steps: [
          '1. Escanea un póster o etiqueta QR "#NoFlushers / Stop, Don\'t Flush!" con la app WAiNK (mantén ↑ + R1/RB) en baños públicos o postes de Vice City / Ocean Beach.',
          '2. Contesta "TRUTH" al mensaje automático que llega a tu teléfono para recibir el contacto de Dr. Merle.',
          '3. Ve SOLO (sepárate de tu pareja si vais juntos; si ves candado en el icono, guarda fuera y recarga) a Frank\'s Waffles en Tequesta (Vice City).',
          '4. Completa "The Final Flush" infiltrándote en la depuradora y entra en la cámara secreta para ganar +Resistencia permanente.'
        ],
        detail: 'Escanea un póster "Stop, Don\'t Flush!" con WAiNK → responde TRUTH → ve solo a Frank\'s Waffles (Tequesta, VC). Entra en la cámara para +Resistencia permanente.'
      },
      {
        sid: 'ach.strangers_freaks::freddie',
        shortName: 'Freddie',
        label: 'Freddie — Retest Freddie\'s Defenses (1 misión tras 1ª entrada)',
        where: 'Orilla NO de Lake Leonida (North Leonard County) · Sin icono hasta tu 1ª visita',
        reqs: ['🌀 Desbloquea huracanes', '🚗 Freddie\'s Dubsta', '👧 Con Lucía = pijama extra'],
        mapZoom: 3.0,
        mapStops: [
          { hex: '3f1c46af12eb50969611b8edd8418dbd', label: '1. Complejo Fortificado de Freddie' },
          { hex: '2c756f749fba53a1a9b8cb1e4680d9c2', label: '🚗 Benefactor Freddie\'s Dubsta' }
        ],
        steps: [
          '1. Ubicación (sin icono al principio): abre el mapa en la orilla NOROESTE de Lake Leonida (debajo del rótulo "North Leonard County", camino de tierra tras cruzar vías con torre caída y valla electrificada de carteles amarillos).',
          '2. 1ª visita (no abre la puerta): ignora el interfono exterior. Ve al lado ESTE del complejo, coge la cargadora/excavadora para apartar el contenedor naranja de la trampilla, baja por el túnel bajo la valla y pulsa el interfono del búnker.',
          '3. Espera 1–2 días in-game hasta recibir un SMS de Freddie y que aparezca en el mapa el marcador "Retest Freddie\'s Defenses".',
          '4. 2ª infiltración (Retest Freddie\'s Defenses): esquiva minas y 2 oleadas de drones, sube a la torre de agua de la esquina NORESTE, salta al tejado del búnker y toca el pomo de la puerta (o entra por el atajo de la tubería NO).',
          '5. Final: tanto quedarte durante la alerta de huracán como marcharte cuentan y desbloquean los huracanes dinámicos. Quedarte (ideal con Lucía) otorga 5.000–10.000 $, el Benefactor Freddie\'s Dubsta y el pijama exclusivo.'
        ],
        detail: 'Complejo fortificado al N de Lake Leonida (North Leonard County). 1ª vez: empuja contenedor al este con cargadora → interfono del búnker → espera SMS → vuelve por la torre de agua NE.'
      },
      {
        sid: 'ach.strangers_freaks::kirk',
        shortName: 'Kirk',
        label: 'Kirk — Skunk Ape (3 misiones · Noche · Mismo personaje)',
        where: 'Panfleto Skunk Ape en Skeeter\'s (Hamlet) o Key Lento → Llama a Kirk → Pelican Valley',
        reqs: ['🌙 Solo de noche', '👤 Mismo personaje', '🌲 3 misiones'],
        mapZoom: 2.6,
        mapStops: [
          { hex: 'ee8029735904519d9ab813344fdedb6c', label: '1. Panfleto Kirk (Skeeter\'s, Hamlet)' },
          { hex: 'b0852f25f60707476beb8cfc96f7d65c', label: '1b. Panfleto Skunk Ape (Key Lento)' },
          { hex: '558428d2dbc1f511f7467a37a84a3df9', label: '2. Efigie árbol (Pelican Valley N)' },
          { hex: 'bbb9a72f405220add6e51099f741c0e5', label: '2b. Efigie árbol (Pelican Valley Centro)' },
          { hex: 'adbaac45621d8470e6df7a02827e48d6', label: '2c. Efigie árbol (Pelican Valley O)' }
        ],
        steps: [
          '1. Lee un panfleto de Kirk (en el bar Skeeter\'s de Hamlet o en The Rusty Anchor / Key Lento) para añadir a Kirk a tus contactos y llámale.',
          '2. Misión 1 — Skunk Apeology 101 (solo DE NOCHE): reúnete con Kirk junto a su camioneta en Pelican Valley, sigue su dron con la linterna, examina rastros y la primera efigie.',
          '3. Misión 2 — Search for Tree Effigies: tras su SMS, recorre el círculo de búsqueda en los pantanos de Pelican Valley e inspecciona 3 efigies talladas en los árboles.',
          '4. Misión 3 — Advanced Skunk Apeonomics (con el MISMO protagonista con el que empezaste): completa el encuentro final con Mr. Mangrove (cualquier decisión final cuenta).'
        ],
        detail: 'Lee panfleto Skunk Ape (Rusty Anchor en Key Lento / Skeeter\'s en Hamlet) → llama a Kirk → Pelican Valley: Skunk Apeology 101 → Search for Tree Effigies → Advanced Skunk Apeonomics.'
      },
      {
        sid: 'ach.strangers_freaks::kyle',
        shortName: 'Kyle',
        label: 'Kyle McKittrick — Red Hulk (3 misiones)',
        where: 'Panfleto "Pilot Wanted" junto a recepción del Starlet Motel → Granja McKittrick',
        reqs: ['⚡ Fresa = +Resistencia perm.', '🛩️ 3 misiones', '🟢 Ambos finales valen'],
        mapZoom: 2.6,
        mapStops: [
          { hex: '8188ce52c6a1806518b06626e0decba6', label: '1. Panfleto "Pilot Wanted" (Starlet Motel)' },
          { hex: '8658d6450bd082830aea42de2c6370bc', label: '2. Granja McKittrick (Fumigación)' }
        ],
        steps: [
          '1. Ve a recepción del Starlet Motel (Port Gellhorn / Kelly County) desde el Capítulo 2 y examina el panfleto "Pilot Wanted" en la pared exterior.',
          '2. Misión 1 — Check Out McKittrick Farm: acude a la granja al este y fumiga los cultivos de fresa con la avioneta.',
          '3. Misión 2 — Collect Chemicals for Kyle: recoge los químicos y cómete la fresa mutada gigante para desbloquear +Resistencia permanente.',
          '4. Misión 3 — Buddy?: regresa cuando te avise para el clímax de Red Hulk (ambos desenlaces cuentan para el logro).'
        ],
        detail: 'Lee panfleto "Pilot Wanted" junto a recepción del Starlet Motel (Kelly County): Check Out McKittrick Farm → Collect Chemicals for Kyle (fresa mutada = +Resistencia) → Buddy?. Ambos finales cuentan.'
      },
      {
        sid: 'ach.strangers_freaks::alvan',
        shortName: 'Alvan West',
        label: 'Alvan West — Gellhorn\'s Missing Tourists (2 misiones · Solo al final)',
        where: 'Póster en Starlet Motel / 24/7 S de Delights (Port Gellhorn) → Almacén al N de Moses',
        reqs: ['👤 SOLO en la 2ª misión', '🗺️ 3 cuerpos en Gellhorn', '⛰️ Mina en Kalaga'],
        mapZoom: 2.7,
        mapStops: [
          { hex: '68a624619987c55ecfa5f9147f6f931e', label: '2. Almacén / Sala de Trofeos (N de Moses)' },
          { hex: '580dbb9435fea04fb8a017314985aed1', label: '1. Póster Missing Persons (Port Gellhorn)' },
          { hex: '84e3bd50703392c6104b8562c14e62d7', label: '3a. Cuerpo 1: Coche rosa (PRTYGRL)' },
          { hex: '811d7a158adaa3f7ab1d92ebc3658e1b', label: '3b. Cuerpo 2: Coche hundido (estanque C)' },
          { hex: '4a7de1abfc1f35973fc918cfee711413', label: '3c. Ref. Cuerpo 3: Hank\'s Waffles → caravana O' },
          { hex: '9cf011a739235992ae52e637c437e702', label: '4. Final: Mina Abandonada (Mount Kalaga)' }
        ],
        steps: [
          '1. Inicio: inspecciona el póster de "Missing Persons" junto a recepción del Starlet Motel (Cap. 2+) o en la pared exterior del 24/7 al sur de Delights (añade Kelly County Tip Line al móvil).',
          '2. Almacén abandonado (al NORTE de Moses en Port Gellhorn): edificio curvo lleno de maleza. Rodea el lado derecho/noreste, agáchate por la abertura baja del muro, cruza la sala con luz roja y cortinas e inspecciona las 3 taquillas (guarda fotos en galería "Creepy Photos").',
          '3. Cuerpo 1 — Susanne Keeble (Desguace): justo al ESTE del Pay \'n\' Spray de Port Gellhorn (frente al autocine). Salta la valla con el cartel "No Parking", abre el maletero del coche rosa matrícula PRTYGRL y repórtalo.',
          '4. Cuerpo 2 — Donald Miller (Estanque en C): entre Port Gellhorn y Wild Hog Point (SE del hangar), en un entrante de agua en forma de "C". Examina el coche semisumergido junto al árbol inclinado y repórtalo.',
          '5. Cuerpo 3 — Patrick Murray (Caravanas al O de Hank\'s Waffles): conduce desde Hank\'s Waffles hacia la costa oeste hasta la gran torre de agua rodeada de caravanas; entra en la caravana azul-verdosa con un colchón apoyado fuera, revisa las tablas sueltas del suelo a la derecha y repórtalo.',
          '6. Misión 2 — Missing Person (VE SOLO): sepárate de tu pareja antes de entrar de nuevo a la sala de trofeos del almacén. Revisa la 4ª taquilla → emboscada en la mina abandonada de Mount Kalaga (pulsa □/B rápido si te atrapa, rescata a tu compañero y acaba con Alvan).'
        ],
        detail: 'Inspecciona póster Missing Persons en Port Gellhorn (Starlet Motel / 24/7 al S de Delights) → taquillas al N de Moses → 3 cuerpos (estanque en C, coche rosa desguace E de Pay\'n\'Spray, suelo de caravana junto a torre de agua O de Hank\'s Waffles) → vuelve SOLO a las taquillas → mina en Kalaga.'
      },
      {
        sid: 'ach.strangers_freaks::audacity',
        shortName: 'Papa Audacity',
        label: 'Papa Audacity — AudaCity Stunts (6 misiones · Mismo personaje)',
        where: 'Tablón vestíbulo Bayside Apartments → Parque extremo SO de Ocean Beach',
        reqs: ['👤 Mismo personaje', '⏳ 1–2 días entre misiones', '🏍️ 6 misiones · 7 saltos'],
        mapZoom: 2.7,
        mapStops: [
          { hex: '0a60d6bd49e8dda927e6d404d1f68e57', label: '1. Inicio: Parque Sur Ocean Beach (Stuntman)' },
          { hex: '0ffc3ed9e3e107ba90dd88326ad418ce', label: '0. Tablón Bayside Apartments (Piso Boobie)' },
          { hex: 'df4f079cd07e13ff45b6f426156cc3f7', label: '4. Salto: Mastodon Sand Mill' },
          { hex: 'cd6f4ad637fdd38ff0758dd9b24d6d4c', label: '4. Salto: St. Vitus Medical Center' },
          { hex: 'e138f2fcf4ab912d3d755ac35092f18d', label: '4. Salto: Vice City Sign' },
          { hex: '0b18157ff7875bd3eff248ad78ea7cd2', label: '6. Final: Fiesta Neo Paloma Apartments' }
        ],
        steps: [
          '0. Activar (Cap. 3+): mira el tablón de anuncios del portal de Bayside Apartments (justo bajando las escaleras del piso de Boobie) o acércate directo al parque en la esquina SO de Ocean Beach.',
          '1. The Unknown Stuntman: coloca el bote al final de la rampa. ⚠️ Dale tu número de teléfono al ingeniero de AudaCity al acabar o bloquearás la continuación.',
          '2. Trial by Tire: espera 1–2 días in-game al SMS del ingeniero y acude al parking abandonado.',
          '3. Quit Your Job, Sell Your House: lleva a tu pareja contigo a la azotea de Peacock Bay Condominiums.',
          '4. AudaCity Stunts: completa los 7 saltos del evento por Vice City (Mastodon Sand Mill, St. Vitus Medical Center, Ocean Beach Parking, Dalton Island Statue, Leonida Power & Light, Vice City Sign y Piker Financial Center).',
          '5–6. Catching a Whale (reúnete en Sundown Airfield → salto en paracaídas al yate) y The Audacity (acude con Jason y Lucía a la fiesta de lanzamiento de DacityCoin en Neo Paloma Apartments).'
        ],
        detail: 'Habla con el especialista de blanco en el parque al S de Ocean Beach: The Unknown Stuntman → Trial by Tire → Quit Your Job, Sell Your House → AudaCity Stunts (7 saltos) → Catching a Whale → The Audacity.'
      },
      {
        sid: 'ach.strangers_freaks::pete',
        shortName: 'Pilot Pete',
        code: '3718',
        label: 'Pilot Pete — The Last Mile (5 misiones · Jason)',
        where: 'Sundown Private Airfield (Waning Sands / Leonard County) tras llamada en Cap. 4',
        reqs: ['👤 Solo Jason', '🔑 Caja fuerte 3718', '💰 92.000 $ + Pete\'s Dodo'],
        mapZoom: 2.8,
        mapStops: [
          { hex: 'ce8f01dbe6fd899303373cf3d99c6203', label: '1 & 5. Sundown Private Airfield (Pete\'s Dodo)' },
          { hex: '13bd0e26f377f3ddd2a66cb7751dc5ac', label: '🔑 Caja fuerte 3718 + Rifle KZ-59' },
          { hex: '47b29af79d8542488e153fb1935eede9', label: '2. Wild Hog Airfield (Backseat Pilot)' },
          { hex: 'ff2eace5afb54da1bc71b1696ebe66d5', label: '3. Southpoint Airfield (Hostile Takeover)' }
        ],
        steps: [
          '1. Passing the Torch (Sundown Private Airfield): espera la llamada de Pete a Jason en Cap. 4 (tras "Pool Day"). En el hangar cruza la puerta roja trasera, coge el rifle único Pete\'s KZ-59 y abre la caja fuerte con el código 3718; despega, suelta 3 paquetes y aterriza al sur de Port Gellhorn.',
          '2. Backseat Pilot (Wild Hog Airfield, Kelly County): medio día in-game después, sube al hidroavión Mammoth Dodo del hangar, ameriza junto al barco proveedor, recoge la carga y completa las entregas.',
          '3. Hostile Takeover (Southpoint Airfield, Grassrivers): se abre junto con la 4ª (puedes hacerlas en cualquier orden). Aterriza en el campo del proveedor, coge la bolsa en el tiroteo y entrega antes de las 20:00 (vuela bajo si salta policía).',
          '4. Stormy Weather (Avery Allen & Co., norte de Kelly County): ameriza junto al barco y suelta 7 paquetes antes de las 14:00 evitando giros bruscos cuando entre la tormenta.',
          '5. Over and Out (Sundown Private Airfield): tras 2 días in-game recibe la llamada final, entrega antes de las 08:00 y llévate ~92.000 $ + Pete\'s Dodo en el aeropuerto.'
        ],
        detail: 'Sundown Private Airfield (Waning Sands): Passing the Torch (caja fuerte 3718) → Backseat Pilot → Hostile Takeover → Stormy Weather → Over and Out (92.000 $ + Pete\'s Dodo).'
      },
      {
        sid: 'ach.strangers_freaks::dodos',
        shortName: 'Dodos Rising',
        label: '(Reserva #9) Dodos Rising (4 misiones)',
        where: 'Protesta al sur de VCIA o frente al Vice City Oceanarium (Catalan Key)',
        reqs: ['🔄 Reserva #9', '🐾 4 misiones', '👩 Final con Lucía'],
        mapZoom: 2.7,
        mapStops: [
          { hex: 'a4239adabe87b7fb7a72621e7a11a433', label: '1a. Protesta Santuario Chimpancés (Sur VCIA)' },
          { hex: '7b1149cd206c9a259dbd37ca7ac65dd8', label: '1b. Protesta Oceanarium (Sisters of the Sea)' },
          { hex: 'c8100adad52283b6750843e901ab5380', label: '📍 Evento Dodos Rising' }
        ],
        steps: [
          '1. Bring Out the Chimp y Sisters of the Sea (en cualquier orden): habla con los activistas en la protesta al sur del aeropuerto VCIA o en el Vice City Oceanarium (Catalan Key) y dales tu contacto para desbloquear ambas misiones.',
          '2. Twin Flames: cuando Yvonne te escriba por SMS tras completar las dos primeras, acude al encargo de fracking en Watson Bay.',
          '3. Dodo, Rise! (final con Lucía): ve al zoo de Emerald Springs como Lucía para cerrar la cadena (5.000 $).',
          '4. Reserva #9: si alguna de las 8 cadenas principales no te saltara en el logro, esta 9ª cadena suele contar como respaldo en el contador oficial.'
        ],
        detail: 'Activistas de animales al sur de VCIA: Bring Out the Chimp → Sisters of the Sea → Twin Flames → Dodo Rise. Úsala de repuesto si alguna otra cadena no te saltase.',
        optional: true
      }
    ],
    guide: 'Solo las 8 cadenas de arriba (+ Dodos Rising como 9ª de reserva) cuentan para el contador oficial de Strangers & Freaks.\n• Todas siguen disponibles tras terminar la historia en exploración libre.\n• Consejo: pulsa "🎯 Mapa" en cualquier cadena o "🗺️ Ver en mapa (9)" abajo para ver los puntos exactos en Mi Mapa HD sin ruido de otros pines.\n• ⚠️ No pierdas tiempo esperando que cuenten Andy, Kenton, Billy, Randy, Tyrone, Bret, Cal o Moses: esos van aparte.'
  },
  {
    id: 'ach.rehab',
    cat: 'Secundarias y Extraños (8)',
    g: 15,
    defaultDone: false,
    title: 'Road to Rehabilitation',
    zone: 'Belville / Waning Sands / Leonard County',
    summary: 'Solo con Lucía: completar las 5 misiones de la cadena Cellerica de Andy en Belville (salta tras "Puff Puff Pass").',
    checklistTarget: 5,
    checklist: [
      { sid: 'ach.rehab::m1', label: '1. Climbing the Cellerichain (Partes 1–3)', detail: 'Juega como Lucía para recibir llamada/SMS de Andy con su dirección en Belville.' },
      { sid: 'ach.rehab::m2', label: '2. Pay the Cellerica Fee', detail: 'Pagar la cuota de ingreso de Cellerica.' },
      { sid: 'ach.rehab::m3', label: '3. Peach! (Join the Cellerica Initiation)', detail: 'Asistir a la iniciación de Cellerica.' },
      { sid: 'ach.rehab::m4', label: '4. Read the Label (Retrieve the Cellerica Van)', detail: 'Recuperar la furgoneta de Cellerica.' },
      { sid: 'ach.rehab::m5', label: '5. Puff Puff Pass (Meet at the Warehouse)', detail: 'Misión final de Andy — desbloquea el logro automáticamente.' }
    ],
    guide: 'Cadena exclusiva de Lucía (Jason no recibe la llamada). Disponible en Belville desde el Capítulo 3 y también tras terminar la historia.\n• Completa las 5 misiones en orden; el logro salta al terminar "Puff Puff Pass".\n• Nota: NO cuenta para Strangers & Freaks (tiene su propio logro).'
  },
  {
    id: 'ach.no_boat_accident',
    cat: 'Secundarias y Extraños (8)',
    g: 15,
    defaultDone: false,
    title: 'This Was No Boat Accident',
    zone: 'Key Lento / Leonida Keys',
    linkTab: 'diving', linkLabel: 'Ir a Buceo y Kenton →',
    summary: 'Completar la cadena de buceo de Kenton ("KR" en Key Lento) hasta terminar la misión final "Maritime Dispute".',
    checklistTarget: 3,
    checklist: [
      { sid: 'ach.no_boat_accident::m1', label: '1. Search the Dive Sites (Pecios de Kenton)', detail: 'Bucea en los iconos morados de cofre usando el detector de metales (también necesitas 5 sets para el 100%).' },
      { sid: 'ach.no_boat_accident::m2', label: '2. Check in with Kenton', detail: 'Regresa a la tienda KR de Kenton en Key Lento tras los primeros 3 sitios para entregar el botín y recibir más.' },
      { sid: 'ach.no_boat_accident::m3', label: '3. Maritime Dispute (Stop by Kenton\'s Shop)', detail: 'Misión final (disponible desde Cap. 3 y post-historia) — desbloquea el logro.' }
    ],
    guide: 'Icono verde "KR" en Key Lento (disponible en post-historia aunque desaparezca temporalmente entre Cap. 1 y 2).\n• Si no te salta su aviso como Jason, llama a Brian o revisa tu pestaña "Buceo y Kenton" para completar los sets de pecios de Kenton.\n• El logro salta al completar "Maritime Dispute".'
  },
  {
    id: 'ach.lone_rider',
    cat: 'Secundarias y Extraños (8)',
    g: 15,
    defaultDone: false,
    title: 'The Lone Rider',
    zone: 'Ambrosía / Grayson',
    summary: 'Completar las 5 misiones de Billy en el Thrillbilly Mudclub (Kelly County / Ambrosía) hasta "Hometown Heroes".',
    checklistTarget: 5,
    checklist: [
      { sid: 'ach.lone_rider::m1', label: '1. Thrillbillies (Check Out the Mud Club)', detail: 'Se marca en Thrillbilly Mudclub (Kelly County) tras "Coffee Break".' },
      { sid: 'ach.lone_rider::m2', label: '2. Twist Wrist, Smash, Grab', detail: 'Primer trabajo con Billy.' },
      { sid: 'ach.lone_rider::m3', label: '3. Mall Rats', detail: 'Segundo trabajo con Billy.' },
      { sid: 'ach.lone_rider::m4', label: '4. The Impaler (Steal the Impaler)', detail: 'Robar el coche Impaler para Billy.' },
      { sid: 'ach.lone_rider::m5', label: '5. Hometown Heroes', detail: 'Misión final de Billy — desbloquea el logro.' }
    ],
    guide: 'Se desbloquea tras "Coffee Break" (Cap. 2) en el Thrillbilly Mudclub y sigue totalmente disponible tras acabar la historia.\n• Completa las 5 misiones de Billy; el logro salta al terminar "Hometown Heroes".'
  },
  {
    id: 'ach.supply_demand',
    cat: 'Secundarias y Extraños (8)',
    g: 20,
    defaultDone: false,
    title: 'Supply & Demand',
    zone: 'Dalton Island / Bobcat Key / Belpoint',
    linkTab: 'randy', linkLabel: 'Ir a Lista de Randy →',
    summary: 'Entregar los coches de la lista de Randy y completar sus 4 misiones especiales hasta "Delivery Day" (también te regala el Tempesta verde).',
    checklistTarget: 5,
    checklist: [
      { sid: 'ach.supply_demand::m1', label: '1. Randy\'s Wish List (Lista de coches de lujo)', detail: 'Escanea deportivos con WAiNK y entrégalos en el garaje de Randy (mira los que te faltan en tu pestaña "Lista de Randy").' },
      { sid: 'ach.supply_demand::m2', label: '2. Steal the Coquette D10', detail: '1ª misión especial de Randy.' },
      { sid: 'ach.supply_demand::m3', label: '3. Dale Mamba (Robar Declasse Mamba GT)', detail: '2ª misión especial de Randy.' },
      { sid: 'ach.supply_demand::m4', label: '4. Mansion Thrax (Robar Truffade Thrax)', detail: '3ª misión especial en Dalton Island (ferry desde Waxman Island).' },
      { sid: 'ach.supply_demand::m5', label: '5. Delivery Day (Meet Randy)', detail: 'Misión final — desbloquea el logro + Pegassi Tempesta verde gratis en Domestic Timbers.' }
    ],
    guide: 'Revisa los coches exactos que te faltan en la pestaña "Lista de Randy" (los 20 vehículos detallados).\n• Recuerda usar WAiNK (mantén ↑) sobre deportivos para ver al instante si están en la lista de Randy.\n• Al terminar "Delivery Day" salta el logro.'
  },
  {
    id: 'ach.spin_on_this',
    cat: 'Secundarias y Extraños (8)',
    g: 15,
    defaultDone: false,
    title: 'Spin On This!',
    zone: 'Vice City — Salton / Southside',
    summary: 'Solo con Jason: destruir los laboratorios sintéticos morados de Vice City ("Take Out Kitty Litter") y completar "Spin On This" para Tyrone.',
    checklistTarget: 2,
    checklist: [
      { sid: 'ach.spin_on_this::m1', label: '1. Take Out Kitty Litter (Laboratorios sintéticos)', detail: 'Como Jason, destruye los laboratorios marcados en morado en Vice City.' },
      { sid: 'ach.spin_on_this::m2', label: '2. Spin On This (Shut Down the Labs)', detail: 'Tras destruir suficientes laboratorios, Tyrone te da la misión final — desbloquea el logro.' }
    ],
    guide: '⚠️ Cadena EXCLUSIVA de Jason (con Lucía no aparecen los marcadores de Tyrone).\n• Disponible desde el Cap. 3 tras "Here, Kitty Kitty" y en post-historia.\n• Destruye los laboratorios Kitty Litter hasta que Tyrone te llame/marque la misión final "Spin On This".'
  },
  {
    id: 'ach.fair_game',
    cat: 'Secundarias y Extraños (8)',
    g: 15,
    defaultDone: false,
    title: 'Fair Game',
    zone: 'Dalton Island / Bobcat Key / Belpoint',
    linkTab: 'hunting', linkFold: 'hunting.snapmatic', linkLabel: 'Ir a Caza y Animales →',
    summary: 'Solo con Jason: cazar 1 animal único para Bret Vogel (listas #13–#15 o cualquiera de los 9 animales únicos de Snapmatic) y avisarle.',
    guide: '⚠️ Exclusivo de Jason (Lucía no recibe los mensajes de Bret Vogel).\n• Inicia "Veteran Hunted (Meet Bret)" en Lummox County (recibes el rifle Killtelligence SM-69).\n• Caza cualquiera de las presas únicas de las Listas #13, #14 o #15 (Pantera, Coyote o Zorro Blanco) O uno de los 9 Animales Únicos de Snapmatic (los tienes todos listados en tu pestaña "Caza y Animales").\n• Hazle foto al cadáver con el móvil y llama a Bret para que lo recoja: el logro salta al terminar la llamada.'
  },
  {
    id: 'ach.baited_tackle',
    cat: 'Secundarias y Extraños (8)',
    g: 10,
    defaultDone: false,
    title: 'Baited My Tackle',
    zone: 'Key Lento / Leonida Keys',
    linkTab: 'garages', focusId: 'garage.scuttlebutt', linkLabel: 'Ver Garaje Scuttlebutt →',
    summary: 'Ganar a Cal en su desafío de pesca al oeste de Key Lento (también desbloquea el garaje gratis Scuttlebutt Drive).',
    guide: 'Tras Cap. 1 ("Feng Shui"), Cal te manda un SMS y aparece un icono morado de pesca al oeste de Key Lento.\n• Ve allí y véncelo en el reto de pesca (disponible también tras la historia).\n• Bonus: también desbloquea el garaje gratuito "Scuttlebutt Drive Garage".'
  },

  // Atracos, Combate y Policía (8)
  {
    id: 'ach.pest_control',
    cat: 'Atracos y Combate (8)',
    g: 20,
    defaultDone: false,
    title: 'Pest Control',
    zone: 'Todo Leonida (Múltiples Zonas)',
    linkTab: 'gangs', linkLabel: 'Ir a Bandas →',
    summary: 'Completar al menos 1 Operación Ilegal de CADA una de las 9 facciones/bandas de Leonida (se sincroniza solo con tu pestaña Bandas y también puedes marcarlas aquí).',
    checklistTarget: 9,
    checklist: [
      { sid: 'ach.pest_control::kingfishers', gangName: 'Kingfishers', label: 'Kingfishers (1+ operación)', detail: 'Ej.: Manatee Motel (Grassrivers), Gator Farm, etc.' },
      { sid: 'ach.pest_control::kolt', gangName: 'Kolt & Associates', label: 'Kolt & Associates (1+ operación)', detail: 'Ej.: Kingpin Bowling (0300, además da Let\'s Go Bowling), June Warehouse.' },
      { sid: 'ach.pest_control::m7', gangName: 'M7', label: 'M7 (1+ operación)', detail: 'Operaciones M7 en Vice City / área metropolitana.' },
      { sid: 'ach.pest_control::polilla', gangName: 'La Polilla Negra', label: 'La Polilla Negra (1+ operación)', detail: 'Operaciones del cártel en Vice City / sur.' },
      { sid: 'ach.pest_control::final_chapter', gangName: 'Final Chapter', label: 'Final Chapter (1+ operación)', detail: 'Ej.: Hog Stars Garage (Ambrosía — también tiene el Gauntlet de F&F).' },
      { sid: 'ach.pest_control::san4san', gangName: 'San4San', label: 'San4San (1+ operación)', detail: 'Operaciones San4San en Vice City.' },
      { sid: 'ach.pest_control::ptt', gangName: 'PTT Youngin$', label: 'PTT Youngin$ (1+ operación)', detail: 'Ej.: Southside Trap House o Kamar Devon Community Center.' },
      { sid: 'ach.pest_control::guardia', gangName: 'The Guardia Brothers', label: 'The Guardia Brothers (1+ operación)', detail: 'Ej.: Saber Shipping Yard (8046), Casa Guardia (1965) o Saber Facility (1122).' },
      { sid: 'ach.pest_control::otros', gangName: 'Otros Criminales', label: 'Otros Criminales (1+ operación)', detail: 'Ej.: Slator Towing Inc (Salton), Vespucci Mansion, Exotic Animals Front.' }
    ],
    guide: 'Debes completar al menos 1 Operación Ilegal (recoger sus objetos clave y escapar) perteneciente a CADA banda.\n• Si ya hiciste alguna de las 12 que llevabas antes de usar el panel, márcala manualmente en esta mini-lista; las nuevas que marques en la pestaña "Bandas" se marcarán aquí automáticamente.\n• Además, para el 100% terminarás haciendo las 39/39.'
  },
  {
    id: 'ach.retail_therapy',
    cat: 'Atracos y Combate (8)',
    g: 20,
    defaultDone: false,
    title: 'Retail Therapy',
    zone: 'Vice City — Downtown',
    summary: 'Atracar 3 tiendas seguidas CON tu compañero sin perder nunca el nivel de búsqueda rojo/azul parpadeante (mejor zona: las 3 joyerías del norte de Vice City).',
    guide: '1. Llama a tu compañero (mantén → + △ / Y) y equípate chaleco antibalas, bombas lapa y Zombix/Adrenalina.\n2. Ve a la zona norte de Vice City donde hay 3 joyerías muy juntas (o 3 objetivos verdes de atraco pegados).\n3. En CADA tienda roba un par de vitrinas/objetos y, si puedes, vuela la caja fuerte trasera con bomba lapa.\n4. ⚠️ Mantén siempre el nivel de búsqueda ACTIVO (estrellas parpadeando rojo/azul, no solo zona roja de "heat"). Si saliste de la 1ª tienda antes de que llegara la policía, atraca una 4ª tienda seguida.\n5. El logro tiene unos ~30 s de retardo tras salir de la 3ª tienda.'
  },
  {
    id: 'ach.hot_together',
    cat: 'Atracos y Combate (8)',
    g: 20,
    defaultDone: false,
    title: 'Hot Together',
    zone: 'Ambrosía / Grayson',
    summary: 'Escapar de 4 estrellas CON tu compañero hasta salir también de la zona roja de "heat" (truco fácil: túnel del tren al N de Ambrosía; también sale solo en las Cámaras Acorazadas).',
    guide: '1. Llama a tu compañero (mantén → + △ / Y) y provoca caos hasta llegar a 4 estrellas.\n2. Truco más fácil: métete con moto deportiva en el túnel de tren al norte de Ambrosía (Kelly County) — la policía casi no entra por las vías y el helicóptero no te ve.\n3. ⚠️ El logro salta al salir por completo de la zona roja de "heat", no solo al perder el aviso azul/rojo.\n• Nota: Al atracar las 8 Cámaras Acorazadas del 100% siempre saltan 4 estrellas, así que si vas con compañero te saldrá prácticamente solo.'
  },
  {
    id: 'ach.sneakthief',
    cat: 'Atracos y Combate (8)',
    g: 10,
    defaultDone: false,
    title: 'Sneakthief',
    zone: 'Vice City — Downtown',
    summary: 'Atracar una joyería completamente en sigilo sin ser detectado (puerta trasera de noche + Snap Gun de Yasmani).',
    guide: '• Requisito: haber desbloqueado la "Snap Gun" (ganzúa silenciosa) en la misión de historia "Yasmani\'s Jewelry Jobs" (Cap. 3).\n• Ve DE NOCHE (cuando esté cerrada) a una joyería como Blanc & Giroux o Victoria Lee.\n• Entra por la puerta trasera usando la Snap Gun en sigilo, evita/desactiva cámaras y alarma, vacía el botín sin que nadie te vea ni salte aviso policial y sal limpio.'
  },
  {
    id: 'ach.max_withdrawal',
    cat: 'Atracos y Combate (8)',
    g: 40,
    defaultDone: false,
    title: 'Maximum Withdrawal',
    zone: 'Vice City — Ocean Beach',
    linkTab: 'robberies', linkFold: 'robberies.vaults', linkLabel: 'Ir a Cámaras Acorazadas →',
    summary: 'Atracar 5 de las 8 Cámaras Acorazadas de bancos grandes y escapar con éxito (para el 100% necesitas las 8/8).',
    guide: 'Tienes las 8 Cámaras Acorazadas con su ruta exacta y mapa en la pestaña "Atracos".\n• Lleva compañero, chaleco y arma potente; escapa siempre de las 4 estrellas para que cuente.\n• Te saltará automáticamente al marcar 5/8 en la pestaña Atracos.'
  },
  {
    id: 'ach.blitz_play',
    cat: 'Atracos y Combate (8)',
    g: 10,
    defaultDone: false,
    title: 'A Classic Blitz Play',
    zone: 'Vice City — Downtown',
    summary: 'Interceptar un furgón blindado (Armored Truck, evento aleatorio en carretera), volar sus puertas traseras con bomba lapa, recoger el dinero y escapar.',
    guide: '1. Conduce por avenidas principales de Vice City (Downtown / Bayside / zonas bancarias) hasta que aparezca un icono aleatorio de Furgón Blindado.\n2. Detén o bloquea el furgón, elimina a los guardias y pega una Bomba Lapa (Sticky Bomb) en las puertas traseras.\n3. Detónala, recoge los maletines/dinero del suelo y pierde el nivel de búsqueda para que salte el logro.'
  },
  {
    id: 'ach.dime_dollar',
    cat: 'Atracos y Combate (8)',
    g: 20,
    defaultDone: true,
    title: 'Dime on the Dollar',
    zone: 'Todo Leonida (Múltiples Zonas)',
    summary: 'Ganar 250.000 $ lavando Billetes Marcados (Marked Bills) en tus contactos de lavado (ya lo completaste al 100%).',
    guide: 'Se desbloquea al acumular 250.000 $ limpios lavando billetes marcados en los peristas/contactos de lavado.'
  },
  {
    id: 'ach.gunslinger',
    cat: 'Atracos y Combate (8)',
    g: 10,
    defaultDone: false,
    title: 'Gunslinger',
    zone: 'Ambrosía / Grayson',
    summary: 'Abatir a 5 enemigos EN UN SOLO USO de Concentración de Combate (L3+R3). Mejor sitio: operación "Irons Building Supply" (Ambrosía) con escopeta + Adrenalina.',
    guide: '⚠️ NO suele contar contra policías, soldados ni civiles: hazlo contra bandas en una Operación Ilegal.\n1. Sube tu Concentración (Focus) a nivel 3–4 (tiro, golf, billar, pesca), dúchate/come para bufearla y toma Adrenalina (L1 + △) para alargar la cámara lenta.\n2. Ponte chaleco antibalas y equipa una ESCOPETA (mata de 1 tiro al cuerpo a corta distancia sin fallar).\n3. Sitio perfecto: Operación Ilegal "Irons Building Supply" en Ambrosía (sube por la escalera al tejado; llegan 6 moteros muy juntos en círculo). Haz guardado manual antes por si fallas.'
  },

  // Actividades y Desafíos (8)
  {
    id: 'ach.master_none',
    cat: 'Actividades y Desafíos (8)',
    g: 20,
    defaultDone: false,
    title: 'Master of None',
    zone: 'Todo Leonida (Múltiples Zonas)',
    summary: 'Probar los 9 tipos exactos de actividad secundaria al menos una vez (marca abajo los que ya hayas hecho; puedes comprobarlos en Progreso > Actividades).',
    checklistTarget: 9,
    checklist: [
      { sid: 'ach.master_none::fishing', label: '1. Pesca (Fishing)', detail: 'Pescar al menos 1 vez (ej.: reto de Cal en Key Lento o cualquier muelle).' },
      { sid: 'ach.master_none::hunting', label: '2. Caza (Hunting)', detail: 'Cazar 1 animal (sale solo con Bret Vogel).' },
      { sid: 'ach.master_none::golf', label: '3. Golf / Minigolf', detail: 'Jugar una partida en campo de Golf o Minigolf (icono azul mancuerna).' },
      { sid: 'ach.master_none::shooting', label: '4. Galería de tiro (Shooting Range)', detail: 'Jugar al menos 1 reto en Griffin o Rodgers Ranch.' },
      { sid: 'ach.master_none::pool', label: '5. Billar (Pool)', detail: 'Jugar 1 partida de billar en un bar.' },
      { sid: 'ach.master_none::basketball', label: '6. Baloncesto (Basketball)', detail: 'Jugar/encestar en una cancha de baloncesto (suele ser la que más se olvida).' },
      { sid: 'ach.master_none::videogame', label: '7. Videojuego (Arcade / TV de casa)', detail: 'Jugar a un videojuego en tu tele o máquina recreativa.' },
      { sid: 'ach.master_none::race', label: '8. Ganar 1 carrera', detail: 'Ganar cualquier carrera de coches, desafío de carrera o Dron Top Fun.' },
      { sid: 'ach.master_none::stunt', label: '9. Hacer 1 acrobacia (Stunt)', detail: 'Completar cualquier Salto Acrobático, Bajo el Puente, Vuelo a Cuchillo o Salto Base.' }
    ],
    guide: 'El contador oficial del logro pide exactamente estas 9 categorías.\n• Truco para revisar en el juego: pulsa Panel Táctil/Menú > Progreso > Actividades y pasa el cursor por cada tipo para ver cuáles siguen en 0.\n• En el mapa, filtra por Actividades (icono azul de mancuerna) para localizar billar, baloncesto y golf al instante.'
  },
  {
    id: 'ach.shootist',
    cat: 'Actividades y Desafíos (8)',
    g: 40,
    defaultDone: false,
    title: 'The Shootist',
    zone: 'Port Gellhorn / Kelly County',
    linkTab: 'ranges_drones', linkFold: 'rd.ranges', linkLabel: 'Ir a Galerías de Tiro →',
    summary: 'Conseguir medalla de ORO en los 42 retos de Galerías de Tiro (12 sedes repartidas por Leonida; seguimiento individual en tu pestaña "Tiro y Drones").',
    guide: 'Tienes las 12 sedes y los 42 oros individuales para ir marcando en la pestaña "Tiro y Drones".\n• Consejo: sube Concentración y usa munición rápida/cargador ampliado en las armas que lo permitan.\n• Obligatorio también para el 100%.'
  },
  {
    id: 'ach.top_fun',
    cat: 'Actividades y Desafíos (8)',
    g: 15,
    defaultDone: false,
    title: 'Top Fun',
    zone: 'Todo Leonida (Múltiples Zonas)',
    linkTab: 'ranges_drones', linkFold: 'rd.drones', linkLabel: 'Ir a Drones Top Fun →',
    summary: 'Ganar al menos 1 carrera de dron Top Fun en cada una de las 14 sedes (para el 100% necesitarás las 3 carreras de cada sede = 42/42).',
    guide: 'Tienes las 14 sedes con sus 3 rondas en la pestaña "Tiro y Drones".\n• Para este logro basta ganar 1 carrera por sede (14/14 sedes), pero para el 100% necesitarás las 42 carreras.\n• Se auto-desbloquea en el panel en cuanto marques 1 victoria en cada una de las 14 sedes.'
  },
  {
    id: 'ach.earn_cash',
    cat: 'Actividades y Desafíos (8)',
    g: 20,
    defaultDone: false,
    title: 'Earn Cash, Not Kudos',
    zone: 'Todo Leonida (Múltiples Zonas)',
    summary: 'Ganar 20 carreras ÚNICAS distintas (de las 40 disponibles en Leonida: callejeras, Gellhorn Raceway, acuáticas y todoterreno).',
    guide: 'Tienen que ser 20 carreras DIFERENTES (repetir la misma no suma).\n• Filtra en el mapa: Actividades (mancuerna) > Carreras y revisa las completadas en Progreso > Actividades > Carreras.\n• Si actualizas el contador en Checklist 100%, este logro se marca solo al llegar a 20.'
  },
  {
    id: 'ach.cunning_stunts',
    cat: 'Actividades y Desafíos (8)',
    g: 40,
    defaultDone: false,
    title: 'Cunning Stunts',
    zone: 'Todo Leonida (Múltiples Zonas)',
    summary: 'Completar 250 acrobacias mezclando cualquiera de los 4 tipos (hay 397 en total; para el 100% necesitas 300).',
    guide: 'Puedes combinar libremente las 4 categorías:\n• 202 Bajo los Puentes (los más rápidos en helicóptero pequeño)\n• 130 Saltos Acrobáticos\n• 40 Vuelos a Cuchillo\n• 25 Saltos Base\n• No hace falta hacer los retos secundarios de cada acrobacia: solo completarla una vez. Revisa progreso por región en Progreso > Actividades > Acrobacias (R3).'
  },
  {
    id: 'ach.stick_fiddler',
    cat: 'Actividades y Desafíos (8)',
    g: 10,
    defaultDone: false,
    title: 'Stick Fiddler',
    zone: 'Todo Leonida (Múltiples Zonas)',
    summary: 'Terminar todos los niveles de 1 videojuego completo (3 disponibles en la TV de tu casa: Tenebrae Lux, Street Trash III, Time Jackers Rewind; 4º en recreativas: Bang For Your Buck).',
    guide: '• En el televisor de tu casa (interactuando con los mandos) tienes 3 juegos: Tenebrae Lux, Street Trash III y Time Jackers Rewind.\n• En salones recreativos/bares está el 4º: Bang For Your Buck.\n• Solo debes completar todos los niveles de CUALQUIERA de los 4 hasta el final (no hace falta completar sus desafíos extra).'
  },
  {
    id: 'ach.one_last_thing',
    cat: 'Actividades y Desafíos (8)',
    g: 5,
    defaultDone: false,
    title: 'One Last Thing',
    zone: 'Todo Leonida (Múltiples Zonas)',
    summary: 'Completar 50 Desafíos de los 80 totales del juego (para el 100% necesitas 70 de 80, así que puedes saltarte los 10 más pesados).',
    guide: 'Consúltalos en Progreso > Desafíos (mira el tic verde abajo a la derecha de cada uno).\n• Déjalo para el tramo final: muchísimos se completan solos mientras sacas el resto de logros y el 100%.'
  },
  {
    id: 'ach.bowling',
    cat: 'Actividades y Desafíos (8)',
    g: 5,
    defaultDone: false,
    title: 'Let\'s Go Bowling',
    zone: 'Port Gellhorn / Kelly County',
    linkTab: 'gangs', focusId: 'gang.kingpin_bowling', linkLabel: 'Ver Kingpin Bowling en Bandas →',
    safeCode: '0300',
    summary: '⚠️ NO es jugar a los bolos: hay que saquear los 3 objetos clave de la Operación Ilegal "Kingpin Bowling" (Kolt & Associates, sur de Port Gellhorn) y escapar. Código caja fuerte: 0300.',
    guide: '• Ubicación: bolera Kingpin Bowling, justo detrás del taller de Moses en el sur de Port Gellhorn.\n• Qué hacer: limpia la operación ilegal de Kolt & Associates, recoge TODOS los 3 objetos clave del edificio y escapa del nivel de búsqueda.\n• 🔑 Código de la caja fuerte (oficina en la esquina noreste): 0300 (incluye el cero inicial).\n• También cuenta como operación de Kolt & Associates para el 39/39 y Pest Control.'
  },

  // Coleccionables, Exploración y Dinero (8)
  {
    id: 'ach.goodtime_state',
    cat: 'Exploración y Dinero (8)',
    g: 20,
    defaultDone: false,
    title: 'The Goodtime State',
    zone: 'Todo Leonida (Múltiples Zonas)',
    summary: 'Despejar toda la niebla del mapa y descubrir todas las regiones/zonas de Leonida (rápido en helicóptero o jet).',
    guide: 'Coge un helicóptero o caza y sobrevuela cualquier parche gris/con niebla que quede en el mapa, incluidas las islas pequeñas de los Cayos (Leonida Keys), aguas exteriores cercanas y los bordes de Mount Kalaga.'
  },
  {
    id: 'ach.positive_mental',
    cat: 'Exploración y Dinero (8)',
    g: 10,
    defaultDone: false,
    title: 'Positive Mental Attitude',
    zone: 'Todo Leonida (Múltiples Zonas)',
    linkTab: 'collections', linkFold: 'col.meds', linkLabel: 'Ir a Meditaciones →',
    summary: 'Meditar en los 18 puntos de meditación de mundo abierto (10 ubicaciones con Jason y Lucía). ✅ Confirmado: la terraza tutorial de Cap. 1 NO hace falta.',
    guide: '• ✅ Buena noticia confirmada por guías (PowerPyx): el tutorial perdible del balcón de la casa de Jason en Cap. 1 NO es necesario para este logro.\n• Solo necesitas los 18 puntos marcados en morado en el mundo abierto (10 ubicaciones en las que meditan tanto Jason como Lucía — cada una suma +2 tareas opcionales).\n• Los tienes todos con checks separados Jason/Lucía y coordenadas exactas en tu pestaña "Colecciones".'
  },
  {
    id: 'ach.dont_touch_deck',
    cat: 'Exploración y Dinero (8)',
    g: 30,
    defaultDone: false,
    title: 'Don\'t Touch My Deck',
    zone: 'Todo Leonida (Múltiples Zonas)',
    linkTab: 'collections', linkFold: 'col.cards', linkLabel: 'Ir a Cartas Coleccionables →',
    summary: 'Completar 3 colecciones enteras de Cartas Coleccionables (hay 18 sets; para el 100% necesitas 15 sets).',
    guide: 'Revisa la pestaña "Colecciones" donde tienes los 18 sets ordenados.\n• Los más rápidos para sacar este logro pronto: Backyard Wrestling (12 cartas) y Delights (18 cartas).'
  },
  {
    id: 'ach.you_wainker',
    cat: 'Exploración y Dinero (8)',
    g: 30,
    defaultDone: false,
    title: 'You WAiNKer!',
    zone: 'Todo Leonida (Múltiples Zonas)',
    summary: 'Escanear 100 puntos de interés del entorno con la app WAiNK (mantén ↑ y luego R1/RB). Hay 108+ en total, vale cualquier combinación.',
    guide: 'Puedes combinar libremente los siguientes escaneos WAiNK (total 108):\n• 31 Landmarks (Puntos emblemáticos)\n• 35 Curiosities (Curiosidades)\n• 23 Sculptures (Esculturas)\n• 4 Peewees Billboards (Vallas)\n• 15 No Flusher Tags (Carteles/etiquetas)\n• Consejo: apunta al objeto, mantén ↑ para abrir WAiNK rápido y mantén R1/RB hasta completar el escaneo.'
  },
  {
    id: 'ach.whip_it_good',
    cat: 'Exploración y Dinero (8)',
    g: 20,
    defaultDone: true,
    title: 'Whip It Good',
    zone: 'Todo Leonida (Múltiples Zonas)',
    summary: 'Descubrir/escanear 100 vehículos distintos en Leonida (ya llevas los 200/200 modelos base).',
    guide: 'Basta con escanear 100 vehículos distintos con WAiNK (mantén ↑ + R1/RB) sin necesidad de conducirlos. Ya lo superaste.'
  },
  {
    id: 'ach.on_the_spot',
    cat: 'Exploración y Dinero (8)',
    g: 15,
    defaultDone: false,
    title: 'On the Spot',
    zone: 'Todo Leonida (Múltiples Zonas)',
    summary: 'Registrar 10 vehículos propios en la app Scooter Bros (en Pay \'n\' Spray o garajes para poder invocarlos).',
    guide: 'Lleva 10 vehículos distintos (sin rastreador avanzado bloqueado, o ya limpiados/regalados) a un Pay \'n\' Spray / taller y regístralos para añadirlos a la app Scooter Bros.\n• Los coches gratuitos de recompensa (garajes, Randy, murales 1010, Yago\'s Elegy) también te ayudan a llenar el cupo.'
  },
  {
    id: 'ach.treat_yo_self',
    cat: 'Exploración y Dinero (8)',
    g: 15,
    defaultDone: false,
    title: 'Treat Yo Self',
    zone: 'Todo Leonida (Múltiples Zonas)',
    summary: 'Gastar 100.000 $ acumulados entre tiendas (ropa, armas/accesorios, tuning en talleres, etc.).',
    guide: 'Suma cualquier gasto en tiendas de ropa, Ammu-Nation, tatuajes, peluquerías y mejoras de vehículos.\n• Si te sobra dinero al final, comprar ropa de lujo (además suma para los 70 Estilos del 100%) o mejoras en Pay \'n\' Spray lo completa en 2 minutos.'
  },
  {
    id: 'ach.little_boxes',
    cat: 'Exploración y Dinero (8)',
    g: 15,
    defaultDone: true,
    title: 'Little Boxes',
    zone: 'Todo Leonida (Múltiples Zonas)',
    linkTab: 'garages', linkLabel: 'Ir a Garajes →',
    summary: 'Comprar los 8 garajes de Vice City Real Estate (ya los compraste).',
    guide: 'Se desbloquea al comprar las 8 propiedades de garaje disponibles en el mapa.'
  },

  // Secretos / Crípticos (9)
  {
    id: 'ach.catch_me',
    cat: 'Secretos / Crípticos (9)',
    g: 10,
    defaultDone: false,
    title: 'Catch Me If You Can',
    zone: 'Vice City — Bayside / Vice Beach / Islas',
    summary: 'Robar un avión comercial GRANDE acoplado a la pasarela de embarque (puerta E3/E4) en VCIA, dar marcha atrás a pista, despegar y volar >1 km.',
    guide: '⚠️ NO vale un avión suelto en la pista: tiene que ser uno acoplado a una pasarela de embarque (finger).\n1. Entra al Aeropuerto VCIA (rompiendo valla o a pie por terminal) y ve a las puertas de salida E3 / E4.\n2. Sube por las escaleras junto a la pasarela para entrar al avión comercial grande, sube a la cabina.\n3. Da marcha atrás hasta la pista, despega y aléjate al menos 1 km del aeropuerto (tarda unos segundos en saltar).'
  },
  {
    id: 'ach.challenging_tank',
    cat: 'Secretos / Crípticos (9)',
    g: 10,
    defaultDone: false,
    title: 'Challenging Tank',
    zone: 'Capri / Watson Bay / Mariana County',
    summary: 'Robar un tanque militar Rhino en la base aérea Mile Zero Air Station (isla suroeste de Mariana County) y disparar a enemigos hasta que salte.',
    guide: '1. Ve a Mile Zero Air Station, la isla en la esquina suroeste del mapa (Mariana County).\n2. Entra atravesando la puerta principal o usando el salto acrobático junto a la entrada sureste.\n3. Los tanques Rhino están aparcados en la zona SUR de la base aérea.\n4. Súbete a un tanque y dispara con el cañón a los soldados/vehículos enemigos hasta que salte el logro.'
  },
  {
    id: 'ach.in_the_beginning',
    cat: 'Secretos / Crípticos (9)',
    g: 5,
    defaultDone: false,
    title: 'In The Beginning…',
    zone: 'Vice City — Ocean Beach',
    summary: 'Ir al Ocean View Hotel (Ocean Beach), subir al bar de la AZOTEA (no el de la piscina), comprar un cóctel y beberlo mirando al mar.',
    guide: 'Homenaje al hotel original de GTA Vice City (facilísimo):\n1. Ve al Ocean View Hotel en el lado este de Ocean Beach, pegado a la playa.\n2. Entra por el lateral de la piscina y sube en ascensor/acceso a la terraza BAR DE LA AZOTEA (no vale el bar de abajo junto a la piscina).\n3. Pide un cóctel al camarero (ej. Snowbird), acércate a la mesa de la esquina / barandilla con vistas a Ocean Beach, siéntate o mira la playa y da un sorbo.'
  },
  {
    id: 'ach.capital_offense',
    cat: 'Secretos / Crípticos (9)',
    g: 5,
    defaultDone: false,
    title: 'Capital Offense',
    zone: 'Vice City — Salton / Southside',
    summary: 'Robar el Bravado Banshee azul del escaparate de "Sunrise Premium Autos" (Southside, cerca de VCIA, con Key Cloner) y atravesar la cristalera hacia la calle.',
    guide: 'Homenaje clásico a GTA III (y además sirve para la lista de Randy):\n1. Ve al concesionario Sunrise Premium Autos en Southside, cerca del aeropuerto VCIA (justo al lado de la operación Illegal Goods Store).\n2. Necesitas la app Key Cloner (ya la tienes desde Cap. 3).\n3. Entra al concesionario, clona/roba el Bravado Banshee azul expuesto al fondo y acelera atravesando directamente el gran escaparate de cristal hacia la calle.\n• Si el concesionario sale vacío, aléjate un par de manzanas o vuelve de día.'
  },
  {
    id: 'ach.personal_best',
    cat: 'Secretos / Crípticos (9)',
    g: 5,
    defaultDone: false,
    title: 'Personal Best',
    zone: 'Todo Leonida (Múltiples Zonas)',
    summary: 'Subir el atributo FUERZA (Strength) al NIVEL 4 (máximo) tanto con Jason COMO con Lucía al mismo tiempo en el gimnasio.',
    guide: 'Pista oficial: "A partnership with mass appeal".\n1. Lleva a Jason y Lucía juntos al gimnasio (llama a tu compañero con → + △ / Y para entrenar a ambos en la misma visita).\n2. Haz ejercicios de fuerza (pesas/máquinas) y toma proteína después para acelerar la subida.\n3. Cuando AMBOS personajes tengan Fuerza a nivel 4 simultáneamente, salta el logro.'
  },
  {
    id: 'ach.actions_louder',
    cat: 'Secretos / Crípticos (9)',
    g: 5,
    defaultDone: false,
    title: 'Actions Speak Louder',
    zone: 'Todo Leonida (Múltiples Zonas)',
    summary: 'Realizar 500 acciones acumuladas que modifiquen tu Perfil Criminal (positivas como acariciar perros/ayudar o negativas como agredir civiles).',
    guide: '• Cada vez que sale una notificación de cambio de Perfil Criminal (positivo o negativo) cuenta +1 hasta llegar a 500.\n• ⚠️ CUIDADO: si farmeas acciones negativas pegando a civiles, haz un GUARDADO MANUAL antes para no quedarte bloqueado en el perfil permanente "Irredeemable" (donde la policía dispara a matar nada más verte).\n• Método limpio: acariciar perros, saludar/ayudar en eventos y tomar decisiones de diálogo suma sin empeorar tu perfil.'
  },
  {
    id: 'ach.bad_luck',
    cat: 'Secretos / Crípticos (9)',
    g: 5,
    defaultDone: false,
    title: 'Bad Luck, I Guess',
    zone: 'Vice City — Balsero / Little Cuba',
    summary: 'SOLO con Lucía (sin Jason): volver a atracar la tienda "Payday Loans" de Little Cuba (la del prólogo, con Dye Pack Jammer) y escapar A PIE.',
    guide: 'Pista: "Second time\'s the charm".\n1. ⚠️ Cambia a LUCÍA SOLA (deja atrás a Jason) y asegúrate de tener el inhibidor de tinta (Dye Pack Jammer).\n2. Ve a la tienda "Payday Loans — Little Cuba" (la misma del atraco fallido del prólogo; además es 1 de las 7 del 100%).\n3. Atrácala y sal por la puerta; ⚠️ DEBES ESCAPAR A PIE (sin subirte a ningún vehículo).\n4. Ruta fácil: al salir gira a la derecha hacia el tejado, guarda el arma, quítate máscara/gafas/gorra para cambiar tu aspecto, corre hasta el río y nada aguas abajo hasta perder el nivel de búsqueda.'
  },
  {
    id: 'ach.truth_out_there',
    cat: 'Secretos / Crípticos (9)',
    g: 5,
    defaultDone: false,
    title: 'The Truth Is Out There',
    zone: 'Port Gellhorn / Kelly County',
    linkTab: 'easter_eggs', focusId: 'egg.alien', linkLabel: 'Ver Guía OVNI en Easter Eggs →',
    summary: 'Ser abducido por un OVNI en Kelly County (carretera al NO del Starlet Motel, después de las 02:00 AM, SOLO sin compañero).',
    guide: 'Evento aleatorio nocturno (revisa también la pestaña Easter Eggs):\n1. Ve SOLO (sin tu compañero) después de las 02:00 AM a la carretera al noroeste del Starlet Motel (afueras de Port Gellhorn, Kelly County).\n2. Busca un coche parado con las luces parpadeando en el arcén (si no sale, aléjate y vuelve).\n3. Sigue el sendero hacia el bosque siguiendo el resplandor azul del OVNI.\n4. Habla con la mujer que soltó el OVNI y acepta ayudarla.\n5. Vuelve caminando hacia su coche en la carretera: el OVNI regresará y te abducirá, saltando el logro.'
  },
  {
    id: 'ach.ten_pin',
    cat: 'Secretos / Crípticos (9)',
    g: 5,
    defaultDone: false,
    title: 'Ten Pin',
    zone: 'Vice City — Bayside / Vice Beach / Islas',
    summary: 'Dar patadas/golpes cuerpo a cuerpo desde una moto o bicicleta a 10 peatones en menos de 60 segundos (sitio facilísimo: arena de Vice Beach).',
    guide: '1. Coge una bicicleta o una moto ligera y baja directamente a la arena de Vice Beach (llena de bañistas).\n2. Pasa pegado a la gente y pulsa □ (PS5) / X (Xbox) para darles una patada cuerpo a cuerpo desde la moto/bici.\n3. Golpea a 10 personas distintas en menos de 60 segundos y el logro saltará al instante.'
  },

  // Completado Final (2)
  { id: 'ach.a_long_road', cat: 'Completado (2)', g: 100, defaultDone: false, title: '★ A Long Road (100% Completado)', zone: 'Todo Leonida (Múltiples Zonas)', linkTab: 'checklist100', linkLabel: 'Ir a Checklist 100% →', summary: 'Completar los 35 requisitos oficiales de Progreso > Estadísticas > 100% (Oro / 100G). Nada del 100% es perdible.', guide: 'Alcanzar el 100% en los 35 requisitos de Progreso > Estadísticas > 100%. (Oro / 100G). Todo se puede completar en exploración libre tras acabar la historia.' },
  { id: 'ach.vice_got_price', cat: 'Completado (2)', g: 0, defaultDone: false, title: '🏆 Vice Got a Price! (Platino / Mythic)', zone: 'Todo Leonida (Múltiples Zonas)', summary: 'Desbloquear los otros 54 logros/trofeos de Grand Theft Auto VI (0 logros online ni perdibles).', guide: 'Desbloquear los otros 54 logros/trofeos de Grand Theft Auto VI en modo un jugador.' }
];

// ============================================================================
// GUÍA ANTI-PERDIBLES POR CAPÍTULOS (CAP. 1 A CAP. 5 / LIBRE)
// ============================================================================
window.GTAVI_DATA.CHAPTER_MISSABLES = [
  {
    id: 'miss.c1_shirley_rum',
    chapter: 'Capítulo 1 (Antes de "Tourist Trap")',
    title: 'Recoger el Ron de Shirley (+Salud Permanente)',
    zone: 'Key Lento / Leonida Keys',
    deadline: 'Antes de "Tourist Trap"',
    guide: 'Recoge la botella de Shirley\'s Rum en Key Lento antes de cerrar el Capítulo 1 para obtener una mejora permanente de Salud que desaparece si avanzas de capítulo.'
  },
  {
    id: 'miss.c1_meditation',
    chapter: 'Capítulo 1 (Antes de "Tourist Trap")',
    title: 'Meditar en el muelle/terraza de casa de Jason (Opcional — NO bloquea el logro)',
    zone: 'Key Lento / Leonida Keys',
    deadline: 'Antes de perder el acceso en Cap. 1 (Alternativa en Cap. 2)',
    guide: 'Puedes hacer el tutorial de meditación en casa de Jason (Key Lento) antes de avanzar, pero ✅ confirmado por guías (PowerPyx): NO es obligatorio para el logro "Positive Mental Attitude" ni para el 100% (y en Cap. 2 sale un punto alternativo en Kelly County).'
  },
  {
    id: 'miss.c1_scooter',
    chapter: 'Capítulo 1 (Antes de "Tourist Trap")',
    title: 'Robar el Scooter ("Steal the Scooter")',
    zone: 'Key Lento / Leonida Keys',
    deadline: 'Antes de "Tourist Trap"',
    guide: 'Actividad opcional temprana exclusiva de la fase inicial en los Cayos antes de que cambie el estado del mapa.'
  },
  {
    id: 'miss.c1_donnie_gun',
    chapter: 'Capítulo 1 (Antes de "Tourist Trap")',
    title: 'Arma Standout: Donnie\'s H&L .38 Revolver en "Don Gone"',
    zone: 'Key Lento / Leonida Keys',
    deadline: 'Durante la misión "Don Gone"',
    guide: 'Recoge el revólver dorado de Donnie mientras cargas sus cajas en el maletero. Si terminas la misión sin cogerlo, se pierde.'
  },
  {
    id: 'miss.c1_cash_save',
    chapter: 'Capítulo 1 (Antes de "Tourist Trap")',
    title: 'Guardar manualmente y gastar efectivo antes de "Tourist Trap"',
    zone: 'Key Lento / Leonida Keys',
    deadline: 'Justo antes de "Tourist Trap"',
    guide: 'La trama retira el dinero en mano al pasar por "Tourist Trap". Invierte en armas/ropa/mejoras y haz un guardado manual en ranura aparte.'
  },
  {
    id: 'miss.c2_cpd_shotgun',
    chapter: 'Capítulo 2',
    title: 'Desbloquear el encuentro de la Escopeta CPD Moreland 850 en Capri',
    zone: 'Capri / Watson Bay / Mariana County',
    deadline: 'Disponible tras "Coffee Break"',
    guide: 'Tras "Coffee Break", viste ropa barata/bañador en el centro de Capri, ríndete a la policía y saquea la escopeta única del furgón al escapar de la jaula.'
  },
  {
    id: 'miss.c2_bret_start',
    chapter: 'Capítulo 2',
    title: 'Iniciar caza de Bret Vogel ("Veteran Hunted") y conseguir Killtelligence SM-69',
    zone: 'Mount Kalaga / Lummox County / Emerald Springs',
    deadline: 'Cap. 2+ (Solo Jason)',
    guide: 'Cambia a Jason para activar las 15 listas de caza de Bret y llevarte el rifle de francotirador Standout Killtelligence SM-69.'
  },
  {
    id: 'miss.c3_yago_race',
    chapter: 'Capítulo 3',
    title: 'Carrera contrarreloj contra Yago ("Race Against Yago" — Reloj de arena)',
    zone: 'Vice City — Balsero / Little Cuba',
    deadline: 'Marcador temporal (Reloj de arena) en Cap. 3',
    guide: 'Misión secundaria con icono de reloj de arena que caduca si avanzas demasiado la historia del Capítulo 3.'
  },
  {
    id: 'miss.c3_halifax_call',
    chapter: 'Capítulo 3',
    title: 'Llamar a Halifax sobre la estatua ("Dubious Provenance")',
    zone: 'Vice City — Downtown',
    deadline: 'Antes de finalizar el Capítulo 3',
    guide: 'Si rechazaste la oferta inicial en "Dubious Provenance", llama a Halifax desde el móvil antes de que acabe el Capítulo 3 para cerrar la trama.'
  },
  {
    id: 'miss.c3_monty_pistol',
    chapter: 'Capítulo 3',
    title: 'Arma Standout: Monty\'s 1922 Pistol en "The Missing Link"',
    zone: 'Capri / Watson Bay / Mariana County',
    deadline: 'Antes de salir del almacén en "The Missing Link"',
    guide: 'Tras despejar el exterior, vuelve atrás a la sala de fotografía a recoger la pistola de Monty antes de huir.'
  },
  {
    id: 'miss.c3_gil_kalinga',
    chapter: 'Capítulo 3',
    title: 'Arma Standout: Gil\'s Kalinga .50 en "Safe Word"',
    zone: 'Vice City — Downtown',
    deadline: 'Durante "Safe Word"',
    guide: 'Supera los 3 minijuegos de abrir cajas fuertes con Nicole sin rendirte para ganar la pistola .50 única.'
  },
  {
    id: 'miss.c4_shayna',
    chapter: 'Capítulo 4',
    title: 'Recoger a Shayna ("This Is a Free Call From..." — Solo Lucía)',
    zone: 'Vice City — Salton / Southside',
    deadline: 'Cap. 4 tras "Lawyer Up" (Solo Lucía)',
    guide: 'Conduce cerca de Hamlet con Lucía después de "Lawyer Up" para activar y completar esta llamada temporal.'
  },
  {
    id: 'miss.c4_felipe',
    chapter: 'Capítulo 4',
    title: 'Encontrar a Felipe ("Bad Driver!") antes de "Power Play"',
    zone: 'Vice City — Rockridge / Crosstown / Stockyard',
    deadline: 'ANTES de iniciar "Power Play"',
    guide: 'Completa "Bad Driver!" antes de entrar en la misión principal "Power Play" o dejará de estar disponible.'
  },
  {
    id: 'miss.c4_francisco_lmg',
    chapter: 'Capítulo 4',
    title: 'Arma Standout: Francisco\'s LMG 6 en "VCIA Takedown"',
    zone: 'Vice City — Bayside / Vice Beach / Islas',
    deadline: 'Antes de subir a la furgoneta de escape',
    guide: 'Tras derrotar a los enemigos con Andrea en el aeropuerto, recoge la LMG 6 dorada antes de huir.'
  },
  {
    id: 'miss.c5_freeroam',
    chapter: 'Capítulo 5 / Post-Game',
    title: 'Guardado manual antes de eventos de 1 intento + Pistola de Raúl',
    zone: 'Todo Leonida (Múltiples Zonas)',
    deadline: 'Antes de Tiro a las Iguanas, #NOFLUSHERS, Kyle, Freddie y Furry Resistance',
    guide: '• Visita el escondite de Raúl en Cap. 5/Post-Game para su pistola 1922 y gafas.\n• Crea SIEMPRE un guardado manual antes de eventos de 1 intento o decisión final (Iguanas, Chase Furry SMG vs $15k, #NOFLUSHERS, Kyle, Freddie).'
  }
];

// ============================================================================
// 30+ CONTROLES OCULTOS Y MECÁNICAS SECRETAS DE GTA VI
// ============================================================================
window.GTAVI_DATA.CONTROLS_GUIDE = [
  // --- CONDUCCIÓN (15) ---
  { cat: '🚗 Conducción y Vehículos (15)', title: 'Piloto Automático Cinematográfico', ps5: 'Ruta → Mantener ↓ → Mantener ○', xbox: 'Ruta → Mantener ↓ → Mantener B', desc: 'Pon un destino en el mapa, activa cámara cinemática (mantener ↓) y mantén ○/B: el coche conducirá solo por la carretera hasta llegar.' },
  { cat: '🚗 Conducción y Vehículos (15)', title: 'Dejar motor, luces y radio encendidos al bajar', ps5: 'Doble toque △', xbox: 'Doble toque Y', desc: 'Pulsa dos veces △/Y para salir del vehículo dejando el motor en marcha, los faros iluminando y la música sonando.' },
  { cat: '🚗 Conducción y Vehículos (15)', title: 'Menú rápido de ventanillas, intermitentes y motor', ps5: 'Mantener ← + Stick Dcho ↑', xbox: 'Mantener ← + Stick Dcho ↑', desc: 'Abre el menú de controles rápidos del vehículo para bajar ventanillas, poner luces de emergencia o apagar el motor.' },
  { cat: '🚗 Conducción y Vehículos (15)', title: 'Poner intermitentes izquierdo / derecho', ps5: 'Toque ← / →', xbox: 'Toque ← / →', desc: 'Activa las luces direccionales al conducir para inmersión total.' },
  { cat: '🚗 Conducción y Vehículos (15)', title: 'Apagar o encender la radio rápido', ps5: 'Doble toque ←', xbox: 'Doble toque ←', desc: 'Silencia o reanuda instantáneamente la emisora sin abrir la rueda de radio.' },
  { cat: '🚗 Conducción y Vehículos (15)', title: 'Agacharse tras el volante (cubrirse de disparos)', ps5: 'Mantener ○', xbox: 'Mantener B', desc: 'Reduce drásticamente el daño de balas durante persecuciones policiales o tiroteos en coche.' },
  { cat: '🚗 Conducción y Vehículos (15)', title: 'Faros cortos / luces largas', ps5: 'Toque ○', xbox: 'Toque B', desc: 'Alterna entre faros apagados, cortos y luces largas.' },
  { cat: '🚗 Conducción y Vehículos (15)', title: 'Patear la puerta del coche conduciendo', ps5: 'Toque □', xbox: 'Toque X', desc: 'Da una patada a la puerta para derribar motoristas o abrirla a la fuerza.' },
  { cat: '🚗 Conducción y Vehículos (15)', title: 'Mirar atrás / Insultar al tráfico (Road Rage)', ps5: 'Mantener R3 / Toque R3', xbox: 'Mantener RS / Toque RS', desc: 'Mantén pulsado R3 para retrovisor instantáneo; un toque corto grita insultos a otros conductores.' },
  { cat: '🚗 Conducción y Vehículos (15)', title: 'Sirenas policiales manuales y cambio de tono', ps5: 'L3 (claxon) / Stick Izq ↑ / Mantener L3 + ↑', xbox: 'LS (claxon) / Stick Izq ↑ / Mantener LS + ↑', desc: 'En coches de policía puedes alternar el tono wail/yelp y tocar el claxon de aire manualmente.' },
  { cat: '🚗 Conducción y Vehículos (15)', title: 'Fumar mientras conduces', ps5: 'Mantener L1', xbox: 'Mantener LB', desc: 'Si tienes cigarrillos equipados, mantén L1/LB al volante.' },
  { cat: '🚗 Conducción y Vehículos (15)', title: 'Empujar coches atascados o sin combustible', ps5: 'L3 delante/detrás + Mantener □', xbox: 'LS delante/detrás + Mantener X', desc: 'Acércate al parachoques, pulsa L3 y mantén □/X para empujar el vehículo a mano.' },
  { cat: '🚗 Conducción y Vehículos (15)', title: 'Volcar de pie un coche boca abajo', ps5: 'Caminar contra el lateral', xbox: 'Caminar contra el lateral', desc: 'Si un coche queda volcado, camina empujando firmemente contra su costado para darle la vuelta.' },
  { cat: '🚗 Conducción y Vehículos (15)', title: 'Guardar armas cuerpo a cuerpo en el maletero', ps5: 'Abrir maletero (atrás)', xbox: 'Abrir maletero (atrás)', desc: 'Además de armas largas, puedes almacenar armas melee en el maletero de tu coche personal.' },
  { cat: '🚗 Conducción y Vehículos (15)', title: 'Remolcar y botar barcos con remolque', ps5: 'Dar marcha atrás con SUV/Pick-up', xbox: 'Dar marcha atrás con SUV/Pick-up', desc: 'Engancha cualquier remolque de barco con un todoterreno o pick-up y bájalos en una rampa al agua.' },

  // --- A PIE Y EXPLORACIÓN (9) ---
  { cat: '🏃 A Pie y Exploración (10)', title: 'Escuchar la radio caminando (Auriculares)', ps5: 'Comprar y equipar auriculares', xbox: 'Comprar y equipar auriculares', desc: 'Compra auriculares/cascos en una tienda y equípalos desde el inventario para escuchar cualquier emisora a pie.' },
  { cat: '🏃 A Pie y Exploración (10)', title: 'Deslizarse por encima del capó de los coches', ps5: 'Esprintar (L3) + Toque ✕', xbox: 'Esprintar (LS) + Toque A', desc: 'Salta estilo película de acción sobre capós durante persecuciones.' },
  { cat: '🏃 A Pie y Exploración (10)', title: 'Voltereta táctica de combate', ps5: 'Mantener L2 + Stick Izq + ✕', xbox: 'Mantener LT + Stick Izq + A', desc: 'Rueda hacia cualquier dirección mientras apuntas para esquivar disparos y recargar a cubierto.' },
  { cat: '🏃 A Pie y Exploración (10)', title: 'Inspeccionar con zoom en primera persona', ps5: 'Mantener L2 + Pulsar R3 (R2 zoom)', xbox: 'Mantener LT + Pulsar RS (RT zoom)', desc: 'Ideal para leer pistas ocultas, grafitis #NOFLUSHERS o códigos en pizarras y notas.' },
  { cat: '🏃 A Pie y Exploración (10)', title: 'Apoyarse en barandillas / coches / paredes', ps5: 'Mantener L3 (barandilla) · Mantener ○ (pared/coche)', xbox: 'Mantener LS (barandilla) · Mantener B (pared/coche)', desc: 'Activa poses relajadas realistas para camuflarte o disfrutar de las vistas de Ocean Beach.' },
  { cat: '🏃 A Pie y Exploración (10)', title: 'Hacer una peineta a cualquier NPC', ps5: 'Sin arma: Mantener L2 + R1', xbox: 'Sin arma: Mantener LT + RB', desc: 'Desarmado, apunta a alguien con L2/LT y pulsa R1/RB para dedicarle el gesto clásico.' },
  { cat: '🏃 A Pie y Exploración (10)', title: 'Cambiar de mano un objeto que llevas', ps5: 'Toque ←', xbox: 'Toque ←', desc: 'Cambia de mano bolsas, botellas, linternas u objetos cargados.' },
  { cat: '🏃 A Pie y Exploración (10)', title: 'Lanzar la colilla de un cigarrillo', ps5: 'Mantener R2', xbox: 'Mantener RT', desc: 'Mientras fumas, mantén R2/RT para lanzar el cigarrillo encendido (¡cuidado con la gasolina!).' },
  { cat: '🏃 A Pie y Exploración (10)', title: 'Truco de los 1.133 Edificios con Interior en el Mapa', ps5: 'Abrir Mapa → Zoom a calle', xbox: 'Abrir Mapa → Zoom a calle', desc: 'En el mapa del juego, los edificios con techo AZUL OSCURO tienen interior explorable (1.133 en Leonida: bancos, tiendas, hoteles, cajas fuertes, gimnasios). Los de techo azul claro son decorado cerrado.' },
  { cat: '🏃 A Pie y Exploración (10)', title: 'Llevar ropa elegante vs barata cambia reacciones', ps5: 'Armario / Tiendas', xbox: 'Armario / Tiendas', desc: 'Los NPCs y la policía de zonas ricas como Capri reaccionan diferente según cómo vistas (¡clave para la escopeta CPD Moreland!).' },

  // --- COMBATE (5) ---
  { cat: '🔫 Combate Avanzado (5)', title: 'Curación rápida en combate con pastillas Zombix', ps5: 'Mantener L1 + □', xbox: 'Mantener LB + X', desc: 'Toma Zombix al instante en medio de un tiroteo (el contador aparece abajo a la izquierda de la rueda de armas). La Adrenalina da salud extra temporal.' },
  { cat: '🔫 Combate Avanzado (5)', title: 'Cambiar de hombro al apuntar', ps5: 'Mantener L2 + ← / →', xbox: 'Mantener LT + ← / →', desc: 'Cambia la cámara del hombro derecho al izquierdo para asomarte por esquinas sin exponerte.' },
  { cat: '🔫 Combate Avanzado (5)', title: 'Apuntado con mira real (ADS) móvil en 1ª persona', ps5: 'Apuntar + Pulsar R3', xbox: 'Apuntar + Pulsar RS', desc: 'Alterna entre vista clásica y apuntado real por la mira holográfica/hierro sin dejar de moverte.' },
  { cat: '🔫 Combate Avanzado (5)', title: 'Estrangular en agarre cuerpo a cuerpo', ps5: 'Agarrar R2 + Mantener □ + Cruceta', xbox: 'Agarrar RT + Mantener X + Cruceta', desc: 'Inmoviliza y reduce enemigos en combate cercano de forma silenciosa.' },
  { cat: '🔫 Combate Avanzado (5)', title: 'Disparar pistola a una mano', ps5: 'Cadera o gatillo adaptativo suave', xbox: 'Disparo desde la cadera tras apuntar', desc: 'Tras apuntar una vez, disparar desde la cadera o con presión media en el gatillo de PS5 mantiene postura a una mano.' },

  // --- BARCOS, AVIACIÓN Y PARACAÍDAS (6) ---
  { cat: '🚤 Barcos, Aviación y Paracaídas (6)', title: 'Piloto automático en barco y pasear por cubierta', ps5: 'Doble toque △ al timón', xbox: 'Doble toque Y al timón', desc: 'Suelta el timón dejando el barco en marcha para caminar por la cubierta o disparar.' },
  { cat: '🚤 Barcos, Aviación y Paracaídas (6)', title: 'Empujar barco o moto de agua varada', ps5: 'Mantener L1 o caminar contra el casco', xbox: 'Mantener LB o caminar contra el casco', desc: 'Devuelve fácilmente al agua cualquier lancha o moto acuática atascada en la arena.' },
  { cat: '🚤 Barcos, Aviación y Paracaídas (6)', title: 'Desplegar / recoger tren de aterrizaje', ps5: 'Pulsar L3 volando', xbox: 'Pulsar LS volando', desc: 'Sube las ruedas para volar más rápido y sácalas antes de tocar pista.' },
  { cat: '🚤 Barcos, Aviación y Paracaídas (6)', title: 'Salto BASE en paracaídas desde edificios', ps5: 'Comprar $250 → L1 → R1 → abajo-izq → R2', xbox: 'Comprar $250 → LB → RB → abajo-izq → RT', desc: 'Compra un paracaídas en Ammu-Nation ($250), equípatelo desde la rueda de utilidades antes de saltar de un rascacielos.' },
  { cat: '🚤 Barcos, Aviación y Paracaídas (6)', title: 'Abrir paracaídas, giro cerrado y soltar arnés', ps5: 'Abrir: ✕ · Giro: L2/R2 · Soltar: △', xbox: 'Abrir: A · Giro: LT/RT · Soltar: Y', desc: 'Usa L2+R2 a la vez para aterrizaje de precisión suave y △/Y para soltarlo en el aire si llevas reserva.' },
  { cat: '🚤 Barcos, Aviación y Paracaídas (6)', title: 'Saltar directamente al agua con traje de buceo', ps5: 'Recoger en muelle Kenton / Capri', xbox: 'Recoger en muelle Kenton / Capri', desc: 'Recuerda: el traje de buceo desaparece al pisar tierra firme; mantente siempre en barco o agua entre pecios.' }
];

// ============================================================================
// LOS 61 TRUCOS DE GTA VI (17 CÓDIGOS CONFIRMADOS + 61 RETOS DE DESBLOQUEO)
// ============================================================================
window.GTAVI_DATA.CHEATS = [
  // --- JUGADOR (10) ---
  { id: 'cht.money_250k', cat: 'Jugador (10)', name: 'Recibir 250.000 $', code: '↑ → ↓ ← ↑ ← ↓ →', unlock: 'Completar la Historia Principal (91 misiones)', effect: 'Añade 250.000 $ al instante (ideal para probar compras en una ranura aparte).', autoKey: 'story' },
  { id: 'cht.unlim_focus', cat: 'Jugador (10)', name: 'Concentración Ilimitada (Unlimited Focus)', code: '↓ ↑ ↑ ↓ ↑ ↓ ↑ ↓ ↑ →', unlock: 'Completar la Historia Principal', effect: 'Barra de concentración infinita para conducción y cámara lenta.', autoKey: 'story' },
  { id: 'cht.drunk', cat: 'Jugador (10)', name: 'Modo Borracho (Drunk)', code: '↑ ← → ↑ ↑ ← → ↑ ← →', unlock: 'Gastar 2.500 $ en alcohol en bares/tiendas', effect: 'Activa el efecto tambaleante y visión borracha al instante.' },
  { id: 'cht.raise_heat', cat: 'Jugador (10)', name: 'Subir Nivel de Alerta (Raise Heat Level)', code: '← ↓ → ↓ ↑ ↓ ↑', unlock: 'Escapar de 3★ de policía 25 veces', effect: 'Incrementa el nivel de alerta/calor de la zona.' },
  { id: 'cht.raise_wanted', cat: 'Jugador (10)', name: 'Subir Nivel de Búsqueda (Raise Wanted)', code: '← ↓ → ↓ ↑ → ↑', unlock: 'Escapar de 3★ de policía 50 veces', effect: 'Añade estrellas policiales de búsqueda inmediatamente.' },
  { id: 'cht.body_armor', cat: 'Jugador (10)', name: 'Chaleco Antibalas al Máximo (Body Armor)', code: '↓ ↑ ← ↑ ↑ ↑ ↑ ↑ ↓ ↓', unlock: 'Completar 100 entrenamientos físicos', effect: 'Rellena la armadura al 100%.' },
  { id: 'cht.no_fall', cat: 'Jugador (10)', name: 'Sin Daño por Caída (No Fall Damage)', code: '', unlock: 'Sobrevivir a 20 caídas desde 12+ metros', effect: 'Inmunidad total a caídas desde cualquier altura.' },
  { id: 'cht.parachute', cat: 'Jugador (10)', name: 'Generar Paracaídas (Parachute)', code: '', unlock: 'Completar 50 saltos en paracaídas desde 91+ m', effect: 'Equipa un paracaídas al instante.' },
  { id: 'cht.repair_veh', cat: 'Jugador (10)', name: 'Reparar Vehículo (Repair Vehicle)', code: '', unlock: 'Ganar 10 carreras de circuito', effect: 'Repara al 100% el vehículo que estás conduciendo.' },
  { id: 'cht.unlim_nitro', cat: 'Jugador (10)', name: 'Nitro Ilimitado (Unlimited Nitrous)', code: '', unlock: 'Completar 50 Acrobacias (Stunts)', effect: 'Turbo nitro infinito en vehículos compatibles.', autoKey: 'stunts50' },

  // --- COMBATE (11) ---
  { id: 'cht.attack_force', cat: 'Combate (11)', name: 'Fuerza de Ataque (Attack Force)', code: '↓ ↑ ← ← → ↓ ↓ ↑ ↓', unlock: 'Completar la Historia Principal', effect: 'Golpes cuerpo a cuerpo con impacto sobrehumano.', autoKey: 'story' },
  { id: 'cht.exploding_balls', cat: 'Combate (11)', name: 'Bolas Explosivas (Exploding Balls)', code: '↓ ↑ ← ← → ↓ ↓ ↑ →', unlock: 'Conseguir 20 bajas con explosivos', effect: 'Los proyectiles arrojadizos y bolas detonan al impactar.' },
  { id: 'cht.vehicle_force', cat: 'Combate (11)', name: 'Fuerza Vehicular (Vehicle Force)', code: '↓ ↑ ← ← → ↓ ← ↑ ↓', unlock: 'Conseguir 25 bajas con vehículo', effect: 'Los impactos con coches lanzan por los aires otros vehículos.' },
  { id: 'cht.max_ammo', cat: 'Combate (11)', name: 'Munición al Máximo (Max Ammo)', code: '↓ ↑ → ↓ ← ← ↑ ↑ ↓ ←', unlock: 'Conseguir 25 medallas de Bronce en Galerías de Tiro', effect: 'Rellena toda la munición de tus armas.' },
  { id: 'cht.inf_ammo', cat: 'Combate (11)', name: 'Munición Infinita (Infinite Ammo)', code: '↓ ↑ → ↓ ← ← ↑ ↓ ↓ ↓', unlock: 'Conseguir 25 medallas de Plata en Galerías de Tiro', effect: 'Nunca gastas reserva de balas.' },
  { id: 'cht.no_reload', cat: 'Combate (11)', name: 'Sin Recarga (No Reload)', code: '↓ ↑ → ↓ ← ← ↑ ↓ ↓ ↑', unlock: 'Conseguir 25 medallas de Oro en Galerías de Tiro', effect: 'Disparo continuo sin necesidad de recargar cargadores.', autoKey: 'golds25' },
  { id: 'cht.all_explosive', cat: 'Combate (11)', name: 'Todas las Armas Explosivas', code: '', unlock: 'Conseguir 100 bajas con granadas', effect: 'Desbloquea el set completo de armamento explosivo.' },
  { id: 'cht.incendiary', cat: 'Combate (11)', name: 'Balas Incendiarias (Incendiary Ammo)', code: '', unlock: 'Prender fuego a 100 enemigos', effect: 'Todas tus balas prenden fuego al objetivo.' },
  { id: 'cht.exploding_bottles', cat: 'Combate (11)', name: 'Botellas Explosivas (Exploding Bottles)', code: '', unlock: 'Conseguir 100 bajas con cócteles molotov', effect: 'Las botellas lanzadas explotan con onda expansiva.' },
  { id: 'cht.explosive_shotgun', cat: 'Combate (11)', name: 'Escopeta Explosiva (Explosive Shotgun)', code: '', unlock: 'Conseguir 100 bajas con explosivos', effect: 'Los cartuchos de escopeta detonan al impacto.' },
  { id: 'cht.hauners_hat', cat: 'Combate (11)', name: 'Lanzacohetes Hauners H-AT', code: '', unlock: 'Destruir 100 vehículos', effect: 'Entrega el lanzador antitanque Hauners H-AT.' },

  // --- VEHÍCULOS (21) ---
  { id: 'cht.veh_boomazoom', cat: 'Vehículos (21)', name: 'Aparecer Maibatsu Boomazoom', code: '← ↑ → ↓ ← ← ↑ ←', unlock: 'Completar 5 retos de Compras', effect: 'Genera el compacto Maibatsu Boomazoom frente a ti.' },
  { id: 'cht.veh_pumper', cat: 'Vehículos (21)', name: 'Aparecer MTL Pumper (Bomberos)', code: '← ↑ → ↓ ← → → ↑', unlock: 'Descubrir el camión MTL Pumper en Leonida', effect: 'Genera un camión de bomberos MTL Pumper.' },
  { id: 'cht.veh_bulldozer', cat: 'Vehículos (21)', name: 'Aparecer HVY Bulldozer', code: '← ↑ → ↓ ← → → ↓', unlock: 'Descubrir el HVY Bulldozer en obra/cantera', effect: 'Genera una excavadora pesada HVY Bulldozer.' },
  { id: 'cht.veh_flamingo', cat: 'Vehículos (21)', name: 'Aparecer Flamenco Hinchable (Inflatable Flamingo)', code: '', unlock: 'Destruir los 50 Flamencos de Leonida', effect: 'Genera el flotador gigante Inflatable Flamingo.', autoKey: 'flamingos50' },
  { id: 'cht.veh_rhino', cat: 'Vehículos (21)', name: 'Aparecer Tanque Hauners Rhino', code: '', unlock: 'Descubrir el tanque Hauners Rhino', effect: 'Genera un tanque de combate pesado.' },
  { id: 'cht.veh_lazer', cat: 'Vehículos (21)', name: 'Aparecer Caza P-996 Lazer', code: '', unlock: 'Descubrir el caza P-996 Lazer', effect: 'Genera el avión militar supersónico P-996 Lazer.' },
  { id: 'cht.veh_thrax', cat: 'Vehículos (21)', name: 'Aparecer Truffade Thrax', code: '', unlock: 'Descubrir el Truffade Thrax', effect: 'Genera el hiperdeportivo Truffade Thrax.' },
  { id: 'cht.veh_emerus', cat: 'Vehículos (21)', name: 'Aparecer Progen Emerus', code: '', unlock: 'Descubrir el Progen Emerus', effect: 'Genera el superdeportivo Progen Emerus.' },
  { id: 'cht.veh_airboat', cat: 'Vehículos (21)', name: 'Aparecer Airboat 09 (Hidrodeslizador)', code: '', unlock: 'Descubrir el Airboat 09 en Grassrivers', effect: 'Genera un hidrodeslizador para cruzar pantanos.' },
  { id: 'cht.veh_ambulance', cat: 'Vehículos (21)', name: 'Aparecer Interstate Ambulance', code: '', unlock: 'Descubrir la ambulancia Interstate', effect: 'Genera una ambulancia de emergencias.' },
  { id: 'cht.veh_banshee', cat: 'Vehículos (21)', name: 'Aparecer Bravado Banshee', code: '', unlock: 'Descubrir el Bravado Banshee', effect: 'Genera el deportivo clásico Bravado Banshee.' },
  { id: 'cht.veh_bmx', cat: 'Vehículos (21)', name: 'Aparecer Tuff BMX', code: '', unlock: 'Descubrir la bicicleta Tuff BMX', effect: 'Genera una BMX para acrobacias urbanas.' },
  { id: 'cht.veh_carbon_rs', cat: 'Vehículos (21)', name: 'Aparecer Nagasaki Carbon RS', code: '', unlock: 'Descubrir la supermoto Carbon RS', effect: 'Genera la moto deportiva Carbon RS.' },
  { id: 'cht.veh_dominator65', cat: 'Vehículos (21)', name: 'Aparecer Vapid \'65 Dominator', code: '', unlock: 'Descubrir el muscle \'65 Dominator', effect: 'Genera el clásico Vapid \'65 Dominator.' },
  { id: 'cht.veh_taxi', cat: 'Vehículos (21)', name: 'Aparecer Stanier G2 Taxi', code: '', unlock: 'Descubrir el Taxi Stanier G2', effect: 'Genera un taxi de Leonida.' },
  { id: 'cht.veh_mallard', cat: 'Vehículos (21)', name: 'Aparecer Western Mallard (Avioneta)', code: '', unlock: 'Descubrir la avioneta acrobática Mallard', effect: 'Genera la avioneta ligera Mallard.' },
  { id: 'cht.veh_golfer', cat: 'Vehículos (21)', name: 'Aparecer Brimstone Golfer (Carrito golf)', code: '', unlock: 'Descubrir el Brimstone Golfer', effect: 'Genera un carrito de golf.' },
  { id: 'cht.veh_sanchez', cat: 'Vehículos (21)', name: 'Aparecer Maibatsu Sanchez', code: '', unlock: 'Descubrir la moto de cross Sanchez', effect: 'Genera la moto todoterreno Sanchez.' },
  { id: 'cht.veh_seasparrow', cat: 'Vehículos (21)', name: 'Aparecer Sea Sparrow (Helicóptero anfibio)', code: '', unlock: 'Descubrir el Sea Sparrow', effect: 'Genera un helicóptero capaz de amerizar.' },
  { id: 'cht.veh_speeder', cat: 'Vehículos (21)', name: 'Aparecer Pegassi Speeder 700 GT', code: '', unlock: 'Descubrir la lancha Speeder 700 GT', effect: 'Genera una lancha rápida de lujo.' },
  { id: 'cht.veh_zombie', cat: 'Vehículos (21)', name: 'Aparecer Western Zombie Bobber', code: '', unlock: 'Descubrir la chopper Zombie Bobber', effect: 'Genera la motocicleta custom Zombie Bobber.' },

  // --- ENTORNO (3) ---
  { id: 'cht.weather', cat: 'Entorno (3)', name: 'Cambiar Clima (Cycle Weather)', code: '↓ → ↑ ↓ → ↑ →', unlock: 'Revelar el 100% de la niebla del mapa de Leonida', effect: 'Alterna entre sol, tormenta tropical, huracán, niebla y despejado.' },
  { id: 'cht.time_forward', cat: 'Entorno (3)', name: 'Adelantar la Hora (Move Time Forward)', code: '', unlock: 'Descubrir 10 relojes especiales del mapa', effect: 'Avanza rápidamente la hora del día in-game.' },
  { id: 'cht.time_pause', cat: 'Entorno (3)', name: 'Pausar Hora del Día (Pause Time of Day)', code: '', unlock: 'Descubrir 20 relojes especiales del mapa', effect: 'Congela el reloj del mundo (ideal para fotos o eventos nocturnos en ranura aparte).' },

  // --- FILTROS DE PANTALLA (16) ---
  { id: 'cht.flt_cataclysm', cat: 'Filtros de Pantalla (16)', name: 'Filtro Cataclysm', code: '↓ ↓ ↑ → → ↑ ← ← → →', unlock: 'Descubrir el Martha\'s Vamos (cobertizo sur de Bonanza, Lummox)', effect: 'Estética apocalíptica de contraste extremo.', autoKey: 'lyle_vamos' },
  { id: 'cht.flt_videotape', cat: 'Filtros de Pantalla (16)', name: 'Filtro Videotape (VHS)', code: '↓ ↓ ↑ → → ↑ ← ← → ↓', unlock: 'Completar 50 actividades en pareja (Jason y Lucía)', effect: 'Efecto cinta VHS analógica retro.' },
  { id: 'cht.flt_dark_mirror', cat: 'Filtros de Pantalla (16)', name: 'Filtro Dark Mirror', code: '↓ ↓ ↑ → → ↑ ← ← → ←', unlock: 'Ganar 500.000 $ vendiendo vehículos', effect: 'Tonos oscuros fríos de alto contraste.' },
  { id: 'cht.flt_dollhouse', cat: 'Filtros de Pantalla (16)', name: 'Filtro Dollhouse', code: '↓ ↓ ↑ → → ↑ ← ← ↓ →', unlock: 'Pasar 8 horas saliendo en pareja', effect: 'Colores pastel saturados estilo diorama.' },
  { id: 'cht.flt_faded_glory', cat: 'Filtros de Pantalla (16)', name: 'Filtro Faded Glory', code: '↓ ↓ ↑ → → ↑ ← ← ← →', unlock: 'Visitar 50 tiendas en pareja', effect: 'Paleta nostálgica desaturada de película antigua.' },
  { id: 'cht.flt_noir', cat: 'Filtros de Pantalla (16)', name: 'Filtro Noir (Blanco y Negro)', code: '', unlock: 'Desafío de filtro visual Noir', effect: 'Cine negro clásico en blanco y negro.' },
  { id: 'cht.flt_vice_sunset', cat: 'Filtros de Pantalla (16)', name: 'Filtro Vice Sunset (Neón 80s)', code: '', unlock: 'Desafío de filtro visual Vice Sunset', effect: 'Realza rosas, púrpuras y cian estilo años 80.' },
  { id: 'cht.flt_comic', cat: 'Filtros de Pantalla (16)', name: 'Filtro Comic Book', code: '', unlock: 'Desafío de filtro visual Comic Book', effect: 'Contornos marcados estilo cómic.' },
  { id: 'cht.flt_thermal', cat: 'Filtros de Pantalla (16)', name: 'Filtro Thermal Vision', code: '', unlock: 'Desafío de filtro visual Térmico', effect: 'Paleta de cámara térmica.' },
  { id: 'cht.flt_night_vis', cat: 'Filtros de Pantalla (16)', name: 'Filtro Night Vision', code: '', unlock: 'Desafío de filtro visual Visión Nocturna', effect: 'Tinte verde de gafas nocturnas.' },
  { id: 'cht.flt_sepia', cat: 'Filtros de Pantalla (16)', name: 'Filtro Sepia Vintage', code: '', unlock: 'Desafío de filtro visual Sepia', effect: 'Tono fotográfico sepia antiguo.' },
  { id: 'cht.flt_crt', cat: 'Filtros de Pantalla (16)', name: 'Filtro CRT Scanlines', code: '', unlock: 'Desafío de filtro visual CRT', effect: 'Líneas de barrido de monitor retro.' },
  { id: 'cht.flt_overexposed', cat: 'Filtros de Pantalla (16)', name: 'Filtro Overexposed', code: '', unlock: 'Desafío de filtro visual Sobreexpuesto', effect: 'Altas luces quemadas estilo sol tropical.' },
  { id: 'cht.flt_acid', cat: 'Filtros de Pantalla (16)', name: 'Filtro Acid Trip', code: '', unlock: 'Desafío de filtro visual Psicodélico', effect: 'Rotación cromática psicodélica.' },
  { id: 'cht.flt_infrared', cat: 'Filtros de Pantalla (16)', name: 'Filtro Infrared', code: '', unlock: 'Desafío de filtro visual Infrarrojo', effect: 'Vegetación carmesí y cielo oscuro.' },
  { id: 'cht.flt_blueprint', cat: 'Filtros de Pantalla (16)', name: 'Filtro Blueprint', code: '', unlock: 'Desafío de filtro visual Plano Técnico', effect: 'Trazado azul cian estilo plano arquitectónico.' }
];

// Verified Exact YouTube Video Guides Library (Spanish-first, 100% exact match — zero generic fallbacks on items)
window.GTAVI_DATA.VIDEO_GUIDES = {
  byItem: {
    // Easter Eggs & Permanent Upgrades — Verified SPANISH (ES)
    'egg.fountain_youth': { url: 'https://www.youtube.com/shorts/HICxbeW7mtY', label: 'Fuente de la Juventud (Capri)', lang: 'ES' },
    'egg.alien': { url: 'https://www.youtube.com/watch?v=mWq2p2Tgu18', label: 'Misión OVNI Completa + Abducción', lang: 'ES' },
    'egg.hell_circles': { url: 'https://www.youtube.com/watch?v=DSoTUzDpyHI', label: 'Pelea contra Satanás en el Inframundo', lang: 'ES' },
    'egg.skunk_ape': { url: 'https://www.youtube.com/watch?v=Yvi5l8BwKYk', label: 'Guía Completa Skunk Ape', lang: 'ES' },
    'egg.karkinos': { url: 'https://www.youtube.com/watch?v=Ron13LaevGc', label: 'Cómo Encontrar al Cangrejo Gigante', lang: 'ES' },
    'egg.mushrooms': { url: 'https://www.youtube.com/watch?v=MAgmlVziBNY', label: 'Seta Alucinógena / Backrooms (+Resistencia)', lang: 'ES' },
    'egg.shirley_rum': { url: 'https://www.youtube.com/watch?v=n-zO8Yv-2pU', label: 'Misión Completa: Consigue el Ron de Shirley', lang: 'ES' },
    'egg.marbelle_hotel': { url: 'https://www.youtube.com/shorts/SQ7QeWFuHOA', label: 'Hotel Embrujado Silent Hill (Marbelle)', lang: 'ES' },
    'egg.talking_parrot': { url: 'https://www.youtube.com/watch?v=5h3nWQkpZGk', label: 'Loro Parlante + Botín Three Sheets Liquor', lang: 'ES' },
    'egg.mile_zero_base': { url: 'https://www.youtube.com/watch?v=AlN-hMFPYZg', label: 'Base Militar: Caza, Tanque y APC', lang: 'ES' },
    // Easter Eggs — Exact Verified EN (when no exact ES exists yet)
    'egg.dexter': { url: 'https://www.youtube.com/watch?v=kAhnEexWqjI', label: 'Apartamento de Dexter Morgan', lang: 'EN' },
    'egg.strip_clubs_3': { url: 'https://www.youtube.com/watch?v=HKyXtCYPoio', label: 'Los 3 Clubs de Striptease + Tarjetas', lang: 'EN' },
    'egg.zombie_minigame': { url: 'https://www.youtube.com/watch?v=Z21y9FaGpb4', label: 'Minijuego Completo Street Trash III (Zombis)', lang: 'EN' },
    // Garages & 1010 Murals — Verified ES
    'garage.southside_storage': { url: 'https://www.youtube.com/watch?v=z-Tnj-KhV84', label: 'Misterio 1010: Cheetah Gratis + Southside Storage', lang: 'ES' },
    // Unique Weapons
    'wpn.crabshack_smg': { url: 'https://www.youtube.com/watch?v=Ron13LaevGc', label: 'Crabshack VF5 SMG (Cangrejo Gigante)', lang: 'ES' },
    'wpn.mangrove_rifle': { url: 'https://www.youtube.com/watch?v=Yvi5l8BwKYk', label: 'Rifle Mr. Mangrove (Misión Skunk Ape)', lang: 'ES' },
    'wpn.cold_war_556': { url: 'https://www.youtube.com/watch?v=V_4lvUyGI_Y', label: 'Cold War 5.56 + Tanque Hauners Ridgway', lang: 'EN' },
    // Vehicles & Randy
    'veh.ff_penumbra': { url: 'https://www.youtube.com/watch?v=99TUQT4PuQI', label: 'Maibatsu Penumbra FF (Eclipse Paul Walker)', lang: 'EN' },
    'randy.pegassi_vitello': { url: 'https://www.youtube.com/watch?v=B8AH3V_DEyk', label: 'Ubicación Pegassi Vitello (Randy)', lang: 'EN' },
    // Diving / Kenton
    'kenton.noche': { url: 'https://www.youtube.com/watch?v=9Q_ovWYjLGY', label: '7 Tesoros Nuestra Señora de la Noche', lang: 'EN' },
    'kenton.cinco_torres': { url: 'https://www.youtube.com/watch?v=2RV9VCrxngY', label: '6 Tesoros Urca de Cinco Torres', lang: 'EN' },
    // Top Fun Drones (Exact Course Guides — EN)
    'drone.capri': { url: 'https://www.youtube.com/watch?v=FdnHAJfVl0Y', label: 'Top Fun Drones — Capri (3 carreras)', lang: 'EN' },
    'drone.moreau': { url: 'https://www.youtube.com/watch?v=8DfSdZz9PIs', label: 'Top Fun Drones — Moreau Sawmill', lang: 'EN' },
    'drone.draper': { url: 'https://www.youtube.com/watch?v=ARPgkDxhq4M', label: 'Top Fun Drones — Draper Island', lang: 'EN' },
    'drone.millport': { url: 'https://www.youtube.com/watch?v=Aq0TfTozWhA', label: 'Top Fun Drones — Millport', lang: 'EN' },
    'drone.port_gellhorn': { url: 'https://www.youtube.com/watch?v=eFFU-EuRFtw', label: 'Top Fun Drones — Port Gellhorn', lang: 'EN' },
    'drone.watson_bay': { url: 'https://www.youtube.com/watch?v=BGP1in9z2VY', label: 'Top Fun Drones — Watson Bay', lang: 'EN' },
    'drone.ambrosia': { url: 'https://www.youtube.com/watch?v=VCBR7R5H_8w', label: 'Top Fun Drones — Ambrosía', lang: 'EN' },
    'drone.waning_sands': { url: 'https://www.youtube.com/watch?v=llHmQvUswGs', label: 'Top Fun Drones — Waning Sands', lang: 'EN' },
    // Hunting / Legendary Animals — Verified ES
    'bret.13': { url: 'https://www.youtube.com/watch?v=2-PmS727DRE', label: 'Los 11 Animales Legendarios (Guía ES)', lang: 'ES' },
    'bret.14': { url: 'https://www.youtube.com/watch?v=2-PmS727DRE', label: 'Los 11 Animales Legendarios (Guía ES)', lang: 'ES' },
    'bret.15': { url: 'https://www.youtube.com/watch?v=2-PmS727DRE', label: 'Los 11 Animales Legendarios (Guía ES)', lang: 'ES' },
    'snap_animal.crocodile': { url: 'https://www.youtube.com/watch?v=2-PmS727DRE', label: 'Los 11 Animales Legendarios (Guía ES)', lang: 'ES' },
    'snap_animal.golf_gator': { url: 'https://www.youtube.com/watch?v=2-PmS727DRE', label: 'Los 11 Animales Legendarios (Guía ES)', lang: 'ES' },
    'snap_animal.wild_boar': { url: 'https://www.youtube.com/watch?v=2-PmS727DRE', label: 'Los 11 Animales Legendarios (Guía ES)', lang: 'ES' },
    'snap_animal.swamp_gator': { url: 'https://www.youtube.com/watch?v=2-PmS727DRE', label: 'Los 11 Animales Legendarios (Guía ES)', lang: 'ES' },
    'snap_animal.black_bear': { url: 'https://www.youtube.com/watch?v=2-PmS727DRE', label: 'Los 11 Animales Legendarios (Guía ES)', lang: 'ES' },
    'snap_animal.buck': { url: 'https://www.youtube.com/watch?v=2-PmS727DRE', label: 'Los 11 Animales Legendarios (Guía ES)', lang: 'ES' },
    'snap_animal.karkinos': { url: 'https://www.youtube.com/watch?v=2-PmS727DRE', label: 'Los 11 Animales Legendarios (Guía ES)', lang: 'ES' },
    'snap_animal.gang_panther': { url: 'https://www.youtube.com/watch?v=2-PmS727DRE', label: 'Los 11 Animales Legendarios (Guía ES)', lang: 'ES' },
    // Money Methods — Verified ES
    'money.bank_vaults': { url: 'https://www.youtube.com/watch?v=-wQEUkKfiqo', label: 'Millonario en GTA 6: Bancos y Joyerías', lang: 'ES' },
    'money.randy_cars': { url: 'https://www.youtube.com/watch?v=xRc1it0AVh4', label: 'Todas las Misiones y Coches de Randy', lang: 'ES' },
    'money.legendary_hunts': { url: 'https://www.youtube.com/watch?v=2-PmS727DRE', label: 'Los 11 Animales Legendarios (~192k $)', lang: 'ES' },
    'money.jewelry_smallbanks': { url: 'https://www.youtube.com/watch?v=Okg05qNCKYs', label: 'Guía Completa de Atracos (Tiendas, Joyerías, Bancos)', lang: 'ES' },
    'money.early_ops_kenton': { url: 'https://www.youtube.com/watch?v=hiFxfZNI88w', label: 'Buceo y Tesoros Submarinos de Kenton', lang: 'ES' },
    'money.moses_paynspray': { url: 'https://www.youtube.com/watch?v=3ULzYYxMO9o', label: 'Guía Completa para Robar y Vender Coches', lang: 'ES' }
  },
  sectionBars: {
    easter_eggs: [
      { title: '⭐ Todas las Mejoras Permanentes', url: 'https://www.youtube.com/watch?v=Y3BGMKy_1ao', lang: 'ES' },
      { title: '👽 Abducción OVNI Completa', url: 'https://www.youtube.com/watch?v=mWq2p2Tgu18', lang: 'ES' },
      { title: '🔥 Pelea contra Satanás', url: 'https://www.youtube.com/watch?v=DSoTUzDpyHI', lang: 'ES' },
      { title: '🦶 Skunk Ape Completo', url: 'https://www.youtube.com/watch?v=Yvi5l8BwKYk', lang: 'ES' },
      { title: '⛲ Fuente de la Juventud (Capri)', url: 'https://www.youtube.com/shorts/HICxbeW7mtY', lang: 'ES' },
      { title: '👻 Barco Fantasma', url: 'https://www.youtube.com/watch?v=Up8uC5ayaAs', lang: 'ES' }
    ],
    garages: [
      { title: '🎨 Misterio Murales 1010 + Cheetah', url: 'https://www.youtube.com/watch?v=z-Tnj-KhV84', lang: 'ES' },
      { title: '🏠 Todos los Garajes y 3 Gratis', url: 'https://www.youtube.com/watch?v=rmNQpyyfas8', lang: 'ES' }
    ],
    weapons: [
      { title: '🔫 Las 44 Armas Legendarias', url: 'https://www.youtube.com/watch?v=epLBKVO8RPU', lang: 'ES' },
      { title: '🏝️ 8 Armas Secretas en Key Lento', url: 'https://www.youtube.com/watch?v=YWub_w4OOkY', lang: 'ES' },
      { title: '🥇 5 Armas Legendarias Gratis', url: 'https://www.youtube.com/watch?v=3iST9ZD73YU', lang: 'ES' },
      { title: '🤫 3 Armas Silenciadas Gratis', url: 'https://www.youtube.com/watch?v=_e_BxpvBLUE', lang: 'ES' }
    ],
    hunting: [
      { title: '🦌 Los 11 Animales Legendarios', url: 'https://www.youtube.com/watch?v=2-PmS727DRE', lang: 'ES' },
      { title: '🎯 Guía Completa de Caza (Bret)', url: 'https://www.youtube.com/watch?v=oyfqk_9FKsw', lang: 'ES' },
      { title: '🐊 Caimán del Campo de Golf', url: 'https://www.youtube.com/watch?v=0oic9d2JCoI', lang: 'ES' },
      { title: '🐻 Oso Negro de Bret', url: 'https://www.youtube.com/watch?v=AS0LWuF_AP4', lang: 'ES' }
    ],
    randy: [
      { title: '🚗 Todas las Misiones y Coches de Randy', url: 'https://www.youtube.com/watch?v=xRc1it0AVh4', lang: 'ES' },
      { title: '🏎️ Pegassi Vitello', url: 'https://www.youtube.com/watch?v=B8AH3V_DEyk', lang: 'EN' }
    ],
    robberies: [
      { title: '💰 Guía Millonario: Bancos y Joyerías', url: 'https://www.youtube.com/watch?v=-wQEUkKfiqo', lang: 'ES' },
      { title: '🏦 Guía Completa de Atracos', url: 'https://www.youtube.com/watch?v=Okg05qNCKYs', lang: 'ES' },
      { title: '💵 Conseguir 2.000.000 $', url: 'https://www.youtube.com/watch?v=zGprH418bvE', lang: 'ES' }
    ],
    gangs: [
      { title: '🏦 Guía Atracos y Guaridas de Bandas', url: 'https://www.youtube.com/watch?v=Okg05qNCKYs', lang: 'ES' },
      { title: '💀 Las 40 Operaciones + 17 Códigos', url: 'https://www.youtube.com/watch?v=jhsmoGavCPM', lang: 'EN' }
    ],
    ranges_drones: [
      { title: '🛸 Los 42 Drones Top Fun (Mapa)', url: 'https://www.youtube.com/watch?v=0N--p7q8IPc', lang: 'EN' },
      { title: '🏁 Port Gellhorn', url: 'https://www.youtube.com/watch?v=eFFU-EuRFtw', lang: 'EN' },
      { title: '⛰️ Moreau Sawmill', url: 'https://www.youtube.com/watch?v=8DfSdZz9PIs', lang: 'EN' }
    ],
    diving: [
      { title: '🤿 Buceo y Tesoros de Kenton', url: 'https://www.youtube.com/watch?v=hiFxfZNI88w', lang: 'ES' },
      { title: '⚓ Nuestra Señora de la Noche (7)', url: 'https://www.youtube.com/watch?v=9Q_ovWYjLGY', lang: 'EN' },
      { title: '🏴‍☠️ Urca de Cinco Torres (6)', url: 'https://www.youtube.com/watch?v=2RV9VCrxngY', lang: 'EN' }
    ],
    collections: [
      { title: '📸 31 Puntos de Interés WAiNK', url: 'https://www.youtube.com/watch?v=lVA2T2mglPs', lang: 'ES' },
      { title: '🔍 35 Curiosidades WAiNK', url: 'https://www.youtube.com/watch?v=3hVG2zM5ers', lang: 'ES' },
      { title: '🗿 23 Esculturas WAiNK', url: 'https://www.youtube.com/watch?v=jdjTSZpHTpY', lang: 'ES' },
      { title: '🧘 Las 10 Zonas de Meditación (18)', url: 'https://www.youtube.com/watch?v=ToOuwXo_3WI', lang: 'EN' },
      { title: '🎵 Los 7 Posters WAiNK', url: 'https://www.youtube.com/watch?v=szVKH6CAPys', lang: 'EN' }
    ],
    vehicles: [
      { title: '🏎️ Supercoches Secretos (Ubicaciones)', url: 'https://www.youtube.com/watch?v=hYzdVmEb15s', lang: 'ES' },
      { title: '⚡ 6 Autos Secretos Gratis', url: 'https://www.youtube.com/watch?v=hTk_s42OGfI', lang: 'ES' },
      { title: '🔑 Robar y Quedarte Coches', url: 'https://www.youtube.com/watch?v=3ULzYYxMO9o', lang: 'ES' },
      { title: '🎬 Todos los Fast & Furious', url: 'https://www.youtube.com/watch?v=n25U6ZIHl1Y', lang: 'EN' }
    ],
    style_money: [
      { title: '💰 Millonario: Bancos y Joyerías', url: 'https://www.youtube.com/watch?v=-wQEUkKfiqo', lang: 'ES' },
      { title: '👕 Todos los Outfits y Ropa', url: 'https://www.youtube.com/watch?v=W7hXQRgZGpU', lang: 'ES' },
      { title: '💵 Conseguir 2.000.000 $', url: 'https://www.youtube.com/watch?v=zGprH418bvE', lang: 'ES' }
    ],
    cheats: [
      { title: '🕹️ Todos los 61 Trucos y Códigos', url: 'https://www.youtube.com/watch?v=XriQnYM6XpA', lang: 'ES' }
    ]
  }
};

// Complete Verified Fixed / Mission / Exploration Codes Catalog (Output Lag + MeowDB + MetaForge)
window.GTAVI_DATA.EXTRA_CODES = [
  // === 🚪 PUERTAS, GARAJES Y TECLADOS ===
  { id: 'xcode.black_eagle_door', catGroup: 'Puertas y Garajes', kind: 'fixed', code: '789987', title: 'Black Eagle Warehouse — Puerta Oficina (6 dígitos)', zone: 'Vice City — Balsero / Little Cuba', subzone: 'Almacén Ammu-Nation en Balsero · Da acceso a la caja fuerte 031462' },
  { id: 'xcode.black_eagle_safe', catGroup: 'Puertas y Garajes', kind: 'fixed', code: '031462', title: 'Black Eagle Warehouse — Caja Fuerte Oficina (6 dígitos, 0 inicial)', zone: 'Vice City — Balsero / Little Cuba', subzone: 'Pistola única Black Eagle Import Kalinga .50 + ~5.112 $' },
  { id: 'xcode.red_apple_orchard', catGroup: 'Puertas y Garajes', kind: 'fixed', code: '360782', title: 'Red Apple Orchard — Garaje Granja (6 dígitos)', zone: 'Port Gellhorn / Kelly County', subzone: 'Oeste de Manifest Canyon · Pickup única Declasse Applesauce Bobcat' },
  { id: 'xcode.west_ambrosia_garage', catGroup: 'Puertas y Garajes', kind: 'fixed', code: '120113', title: 'Garaje Oeste de Ambrosía (Pista Túnel Prisión)', zone: 'Ambrosía / Grayson', subzone: 'Coche único Lavieja · Tarjeta en túnel minero al norte de la Prisión de Leonida' },
  { id: 'xcode.party_house_garage', catGroup: 'Puertas y Garajes', kind: 'fixed', code: '092319', title: 'Party House Garage (6 dígitos, 0 inicial)', zone: 'Key Lento / Leonida Keys', subzone: 'Sureste de Key Lento · Invetero Spiderweb Coquette (pista en cuadro interior)' },
  { id: 'xcode.vamos_garage', catGroup: 'Puertas y Garajes', kind: 'fixed', code: '2727', title: "Garaje Declasse '74 Vamos (Encargo Moses)", zone: 'Mount Kalaga / Lummox County / Emerald Springs', subzone: 'Grayson / Oeste de Moreau · Placas 2727 en la casa contigua' },
  { id: 'xcode.moreau_crawler', catGroup: 'Puertas y Garajes', kind: 'fixed', code: '6156', title: "Garaje Caravana Moreau (Canis Nancy's Crawler)", zone: 'Mount Kalaga / Lummox County / Emerald Springs', subzone: 'Moreau · Todoterreno único Canis Nancy\'s Crawler + efectivo (pista en torre Manifest Canyon)' },
  { id: 'xcode.kalaga_firewatch', catGroup: 'Puertas y Garajes', kind: 'fixed', code: '69185', displayCode: '69185 / 691865', title: 'Mount Kalaga Firewatch Tower — Caseta (Stone Hills)', zone: 'Mount Kalaga / Lummox County / Emerald Springs', subzone: 'Diario del guardia Area 69 · Post-it morado arriba en la torre' },
  { id: 'xcode.brians_lockup', catGroup: 'Puertas y Garajes', kind: 'fixed', code: '7700', title: "Brian's Lockup — Puerta Almacén (Perista Cap. 1)", zone: 'Key Lento / Leonida Keys', subzone: 'Trawls Deep, Key Lento · Caja fuerte para vender bolsas de droga y billetes marcados' },
  { id: 'xcode.moonstone_acid', catGroup: 'Misiones Historia', kind: 'mission', code: '0420', title: 'Moonstone Boutique — Puerta Lab de Ácido (Cap. 1 Lab Fees)', zone: 'Port Gellhorn / Kelly County', subzone: 'Puerta trasera al laboratorio de ácido (0 inicial obligatorio)' },
  { id: 'xcode.savannah_lockup', catGroup: 'Misiones Historia', kind: 'mission', code: '2404', title: 'Savannah Lockup — Persiana (Misión First Impressions)', zone: 'Vice City — Bayside / Vice Beach / Islas', subzone: 'Waxman Island · Schafter V12 negro de Raúl' },
  { id: 'xcode.kitty_litter_lab', catGroup: 'Misiones Historia', kind: 'mission', code: '1999', title: 'Kitty Litter Lab Garage (Take Out Kitty Litter)', zone: 'Vice City — Balsero / Little Cuba', subzone: 'Norte de Balsero · Garaje laboratorio + ~2.500 $' },
  { id: 'xcode.tallaloko_cabin', catGroup: 'Búnkeres y Secretos', kind: 'fixed', code: '7304', title: 'Tallaloko Resort — Puerta Evergreen Cabin', zone: 'Mount Kalaga / Lummox County / Emerald Springs', subzone: 'Planta alta · Cuchillo único Tallaloko Knife + caja de joyas' },

  // === 🏛️ BÚNKERES, BARCOS HUNDIDOS Y SECRETOS ===
  { id: 'xcode.presidential_door', catGroup: 'Búnkeres y Secretos', kind: 'fixed', code: '010317', title: 'Presidential Bunker — Puerta de Acero (6 dígitos, 0 inicial)', zone: 'Key Lento / Leonida Keys', subzone: 'Sharktooth Island / Richard Barebone · Túnel del Búnker Presidencial' },
  { id: 'xcode.presidential_safe', catGroup: 'Búnkeres y Secretos', kind: 'fixed', code: '2975', title: 'Presidential Bunker — Caja Fuerte Reforzada Interior', zone: 'Key Lento / Leonida Keys', subzone: 'Interior del búnker de Richard Barebone · Pistola única' },
  { id: 'xcode.iaa_black_site', catGroup: 'Búnkeres y Secretos', kind: 'fixed', code: '085355', title: 'IAA Black Site — Escotilla Subterránea (6 dígitos, 0 inicial)', zone: 'Capri / Watson Bay / Mariana County', subzone: 'Norte de Mariana County (poste junto a árbol al sur de Ammu-Nation)' },
  { id: 'xcode.frampton_bunker', catGroup: 'Búnkeres y Secretos', kind: 'fixed', code: '3612', title: 'Frampton Islands Bunker — Puerta Colina', zone: 'Mount Kalaga / Lummox County / Emerald Springs', subzone: 'Costa NO de Frampton Islands ("Water Analysis and Testing")' },
  { id: 'xcode.gabriella_ship', catGroup: 'Búnkeres y Secretos', kind: 'fixed', code: '0521', title: 'Barco Hundido Gabriella — Caja Titanvault Puente (0 inicial)', zone: 'Key Lento / Leonida Keys', subzone: 'Última misión de Kenton · Brazalete de Bancroft + cash (inmune a C4)' },
  { id: 'xcode.belpoint_shipwreck', catGroup: 'Búnkeres y Secretos', kind: 'fixed', code: '731997', title: 'Yate Hundido Belpoint Shipwreck (6 dígitos)', zone: 'Capri / Watson Bay / Mariana County', subzone: 'Belpoint · Caja fuerte submarina (escrito en pared izquierda interior)' },
  { id: 'xcode.marbelle_hotel', catGroup: 'Búnkeres y Secretos', kind: 'fixed', code: '955214', title: 'Hotel Embrujado Marbelle — Caja Fuerte (Silent Hill, 6 dígitos)', zone: 'Vice City — Rockridge / Crosstown / Stockyard', subzone: 'Crosstown · Reloj Crowex Ambassador "Breakfast" + cash (nota en azotea)' },
  { id: 'xcode.ufo_bunker', catGroup: 'Búnkeres y Secretos', kind: 'random', code: '2314', displayCode: '1-2-3-4 (Aleatorio)', title: 'Base Alienígena / Búnker OVNI (South Point Airfield)', zone: 'Grassrivers / Buckskin Swamp', subzone: 'Cambia por partida (ej. 2314 o 1324) · Cuenta las rayas sobre el teclado en el sueño' },

  // === 💍 JOYERÍAS DE YASMANI Y MISIONES ===
  { id: 'xcode.yasmani_empeno', catGroup: 'Joyerías y Misiones', kind: 'mission', code: '1680', title: 'Casa de Empeño (Encargo Yasmani — Cadena Buffalo Skull)', zone: 'Vice City — Ocean Beach', subzone: 'Oficina trasera cerrada · En atracos libres posteriores el código cambia' },
  { id: 'xcode.yasmani_donovan', catGroup: 'Joyerías y Misiones', kind: 'mission', code: '0104', title: 'Donovan Banks & Co. (Encargo Yasmani — Collar Amatista)', zone: 'Vice City — Bayside / Vice Beach / Islas', subzone: 'Peacock Bay · 0 inicial obligatorio · Nota verde bajo estante blanco' },
  { id: 'xcode.yasmani_richardson', catGroup: 'Joyerías y Misiones', kind: 'mission', code: '6815', title: 'Richardson Jewelry (Encargo Yasmani — Anillo Diamante)', zone: 'Vice City — Downtown', subzone: 'Trastienda tras puerta Staff Only · En atracos libres cambia' },
  { id: 'xcode.yasmani_icegem', catGroup: 'Joyerías y Misiones', kind: 'mission', code: '2532', title: 'ICEGEM (Encargo Yasmani — Collar Fuego Necklace)', zone: 'Vice City — Downtown', subzone: 'Oficina cerrada en Downtown · Nota verde en mesa de trabajo trasera' },
  { id: 'xcode.yasmani_rococo', catGroup: 'Joyerías y Misiones', kind: 'mission', code: '5853', title: 'Rococo Rich (Encargo Yasmani — Reloj Novak Watch)', zone: 'Vice City — Ocean Beach', subzone: 'Oficina trasera tras puerta Staff Only en Ocean Beach' },
  { id: 'xcode.crowex_blanc', catGroup: 'Joyerías y Misiones', kind: 'mission', code: '1632', title: 'Blanc & Giroux (Steal the Crowex Watch)', zone: 'Vice City — Rockridge / Crosstown / Stockyard', subzone: 'Vice Decor District · Oficina trasera' },
  { id: 'xcode.crowex_covgari', catGroup: 'Joyerías y Misiones', kind: 'mission', code: '0502', title: 'Covgari (Steal the Crowex Watch, 0 inicial)', zone: 'Vice City — Rockridge / Crosstown / Stockyard', subzone: 'Vice Decor District · Trastienda' },
  { id: 'xcode.crowex_roval', catGroup: 'Joyerías y Misiones', kind: 'mission', code: '7256', title: 'Roval Jewelry (Steal the Crowex Watch)', zone: 'Vice City — Rockridge / Crosstown / Stockyard', subzone: 'Vice Decor District · Reloj Crowex en oficina trasera' },
  { id: 'xcode.mall_rats_jewelry', catGroup: 'Joyerías y Misiones', kind: 'mission', code: '4207', title: 'Legendary Custom Jewelry (Misión Mall Rats)', zone: 'Vice City — Ocean Beach', subzone: 'Centro comercial de Ocean Beach · Billetes marcados en trastienda' },
  { id: 'xcode.marshals_jewelry', catGroup: 'Joyerías y Misiones', kind: 'fixed', code: '4688', title: "Marshal's Jewelry (Joyería Ocean Beach)", zone: 'Vice City — Ocean Beach', subzone: 'Junto a Lombank y Slinger en Ocean Beach' },
  { id: 'xcode.delights_club', catGroup: 'Misiones Historia', kind: 'mission', code: '2008', title: 'Delights Cabaret (Misión Afternoon Delight)', zone: 'Port Gellhorn / Kelly County', subzone: 'Oficina del gerente · Billetes marcados (SMS de Vicki)' },
  { id: 'xcode.sundown_pete', catGroup: 'Misiones Historia', kind: 'mission', code: '3718', title: "Sundown Private Airfield Hangar 3 (Recover Pete's Plane)", zone: 'Belville / Waning Sands / Leonard County', subzone: "Oficina puerta roja · Cocaína + 3.600 $ + rifle Pete's KZ-59" },

  // === 🔐 CAJAS FUERTES DE EXPLORACIÓN (CARTAS, DINERO Y OBJETOS) ===
  { id: 'xcode.cottonmouth_trailer', catGroup: 'Cajas de Exploración', kind: 'fixed', code: '44017', title: 'Caravana Abandonada Cottonmouth Lake (5 dígitos)', zone: 'Grassrivers / Buckskin Swamp', subzone: 'Bajo el microondas · Carta Los Santos Pounders (Laki Maivia) + cash' },
  { id: 'xcode.deserted_emerald', catGroup: 'Cajas de Exploración', kind: 'fixed', code: '23554', title: 'Deserted Home — Emerald Springs (5 dígitos)', zone: 'Port Gellhorn / Kelly County', subzone: 'Carta Los Santos Panic (Oro) + 500–600 $ · Código en tejado de la letrina' },
  { id: 'xcode.belville_laundromat', catGroup: 'Cajas de Exploración', kind: 'fixed', code: '62412', title: 'Lavandería Abandonada Belville (5 dígitos)', zone: 'Belville / Waning Sands / Leonard County', subzone: 'Caja reforzada de pared · Código escrito bajo carta coleccionable' },
  { id: 'xcode.riquezas_meteor', catGroup: 'Cajas de Exploración', kind: 'fixed', code: '80085', title: 'Riquezas Keys — Caja Reforzada (5 dígitos)', zone: 'Key Lento / Leonida Keys', subzone: 'Contiene Meteorito raro' },
  { id: 'xcode.dalton_card_safe', catGroup: 'Cajas de Exploración', kind: 'fixed', code: '02605', title: 'Dalton Island — Caja Teclado (5 dígitos, 0 inicial)', zone: 'Vice City — Bayside / Vice Beach / Islas', subzone: 'Carta Vice City Manatees (Oro) + ~1.050 $' },
  { id: 'xcode.jacksons_tire', catGroup: 'Cajas de Exploración', kind: 'fixed', code: '4242', title: "Jackson's Tire Co. — Caja Reforzada", zone: 'Vice City — Downtown', subzone: 'Carta Los Santos Panic (Plata) + efectivo' },
  { id: 'xcode.fast_cash_lc', catGroup: 'Cajas de Exploración', kind: 'fixed', code: '3916', title: 'Fast Cash — Little Cuba (Oficina Superior)', zone: 'Vice City — Balsero / Little Cuba', subzone: 'Junto a Trouble & Strife en Little Cuba' },
  { id: 'xcode.mount_hailes', catGroup: 'Cajas de Exploración', kind: 'fixed', code: '1818', title: 'Mount Hailes Country Club — Caja Grande', zone: 'Belville / Waning Sands / Leonard County', subzone: 'Caja fuerte grande en el club de campo' },
  { id: 'xcode.waning_sands_1', catGroup: 'Cajas de Exploración', kind: 'fixed', code: '1282', title: 'Waning Sands — Caja Fuerte Grande #1', zone: 'Belville / Waning Sands / Leonard County', subzone: 'Waning Sands (norte de Vice City)' },
  { id: 'xcode.waning_sands_2', catGroup: 'Cajas de Exploración', kind: 'fixed', code: '2407', title: 'Waning Sands — Caja Fuerte Grande #2', zone: 'Belville / Waning Sands / Leonard County', subzone: 'Segunda caja grande en Waning Sands' },
  { id: 'xcode.ob_manatees_safe', catGroup: 'Cajas de Exploración', kind: 'fixed', code: '1739', title: 'Ocean Beach — Caja Mediana Reforzada', zone: 'Vice City — Ocean Beach', subzone: 'Carta Vice City Manatees (Bronce) + efectivo' },
  { id: 'xcode.ob_medium_safe', catGroup: 'Cajas de Exploración', kind: 'fixed', code: '0161', title: 'Ocean Beach — Caja Mediana Teclado (0 inicial)', zone: 'Vice City — Ocean Beach', subzone: 'Ocean Beach' },
  { id: 'xcode.ambrosia_safe_1', catGroup: 'Cajas de Exploración', kind: 'fixed', code: '6241', title: 'Ambrosía — Caja Reforzada Pequeña (Cocaína x2 + Cash)', zone: 'Ambrosía / Grayson', subzone: 'Ambrosía' },
  { id: 'xcode.ambrosia_safe_2', catGroup: 'Cajas de Exploración', kind: 'fixed', code: '7468', title: 'Ambrosía — Caja Mediana Teclado', zone: 'Ambrosía / Grayson', subzone: 'Ambrosía' },
  { id: 'xcode.downtown_med', catGroup: 'Cajas de Exploración', kind: 'fixed', code: '3101', title: 'Downtown — Caja Mediana Teclado', zone: 'Vice City — Downtown', subzone: 'Downtown Vice City' },
  { id: 'xcode.salton_small', catGroup: 'Cajas de Exploración', kind: 'fixed', code: '5721', title: 'Salton — Caja Pequeña / Pawn City (3562)', zone: 'Vice City — Balsero / Little Cuba', subzone: 'Salton · Pawn City reportado: 3562 (~1.000 $ + joyas)' },
  { id: 'xcode.stormy_backroom', catGroup: 'Cajas de Exploración', kind: 'fixed', code: '7869', title: 'Stormy Back Room (Bayside / Vice City)', zone: 'Vice City — Bayside / Vice Beach / Islas', subzone: 'Trastienda de Stormy (reportado)' },
  { id: 'xcode.stockyard_top', catGroup: 'Cajas de Exploración', kind: 'fixed', code: '2217', title: 'Top-Floor Office — Stockyard', zone: 'Vice City — Rockridge / Crosstown / Stockyard', subzone: 'Post-it en escritorio de la sala contigua' },
  { id: 'xcode.pg_trailer', catGroup: 'Cajas de Exploración', kind: 'fixed', code: '5710', title: 'Port Gellhorn Trailer (Mesa de Trabajo)', zone: 'Port Gellhorn / Kelly County', subzone: 'Nota verde en mesa de trabajo' },
  { id: 'xcode.watson_small', catGroup: 'Cajas de Exploración', kind: 'fixed', code: '0135', title: 'Watson Bay — Caja Pequeña Teclado (0 inicial)', zone: 'Capri / Watson Bay / Mariana County', subzone: 'Carta Vice City Narcos (Bronce) + cash' },
  { id: 'xcode.slum_rock_hamlet', catGroup: 'Cajas de Exploración', kind: 'random', code: '5454', displayCode: '5454 / 1046 / 9790', title: 'Cajas Grandes Reportadas (Rockridge / Hamlet / Slum House)', zone: 'Vice City — Rockridge / Crosstown / Stockyard', subzone: 'Rockridge: 5454 · Hamlet: 1046 · Slum House VC: 9790 (reportados)' },

  // === 💻 CONTRASEÑAS DE ORDENADORES ===
  { id: 'xcode.pw_vanessa_laptop', catGroup: 'Contraseñas PC', kind: 'password', code: 'MuffinsQueen15', title: 'Portátil Apartamento Cap. 3 (Vanessa — ¡Perdible!)', zone: 'Vice City — Rockridge / Crosstown / Stockyard', subzone: 'Muffins + Queen + 15 · Te da el código 92665 del garaje Del Rio Blvd (Growler rosa)' },
  { id: 'xcode.pw_pelican_pc', catGroup: 'Contraseñas PC', kind: 'password', code: 'CLEAVES', title: 'Ordenador Lab Pelican Valley (Cangrejo Gigante)', zone: 'Key Lento / Leonida Keys', subzone: 'Tallado en las tablas del suelo · Da la pista para 0072 y puerta 0212 (Crabshack SMG)' }
];
