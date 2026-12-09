'use strict';
window.GTAVI_DATA = window.GTAVI_DATA || {};

// ============================================================================
// GTA VI — PANEL TÁCTICO MAESTRO: DATOS DE ACTIVIDADES (PARTE 2)
// Cámaras Acorazadas (8), Bancos Pequeños (14), Préstamos (7),
// Operaciones de Banda (39+1), Galerías de Tiro (42 oros), Drones Top Fun (42).
// ============================================================================


// ============================================================================
// 8 CÁMARAS ACORAZADAS (GRANDES BANCOS) — 0 / 8
// ============================================================================
window.GTAVI_DATA.VAULTS = [
  {
    id: 'vault.lombank_downtown',
    title: 'Lombank — Downtown (Cámara Alta Seguridad)',
    zone: 'Vice City — Downtown',
    take: '135.000 $ – 205.000 $',
    security: 'Alta',
    safeCode: '8256 (oficina · cambia por atraco)',
    defaultDone: false,
    mapUrl: 'https://metaforge.app/gta-6/gta-6-bank-robbery-locations-every-bank-job-and-vault',
    guide: 'El mayor botín individual del juego junto al Lombank grande de Ocean Beach.\n1. Compra chivatazo de furgón a Yasmani (10.000 $) o sigue un furgón Gruppe 6 hasta el banco.\n2. Espera a que el guardia meta el maletín en la cámara acorazada y cuélate antes de que cierre.\n3. Caja fuerte de oficina (sala de fotocopiadoras): el código rota por partida (reportados: 8256, 6749, 1561, 1264, 2935) y SIEMPRE está en un correo de seguridad en el PC de esa oficina (o usa Concentración L3+R3 para ver qué empleado lo sabe).\n4. Fuga 4★: aparca una moto rápida en la puerta, escapa del cono policial y cambia de coche + ropa del maletero.'
  },
  {
    id: 'vault.lombank_ob_high',
    title: 'Lombank — Ocean Beach (Cámara Alta Seguridad)',
    zone: 'Vice City — Ocean Beach',
    take: '135.000 $ – 205.000 $',
    security: 'Alta',
    safeCode: 'Aleatorio (L3+R3 personal / PC oficina)',
    defaultDone: false,
    mapUrl: 'https://metaforge.app/gta-6/gta-6-bank-robbery-locations-every-bank-job-and-vault',
    guide: 'Sucursal principal de Lombank en Ocean Beach (hasta 205.000 $ en barrido completo). Sigue el furgón blindado o usa chivatazo de Yasmani. La caja fuerte de oficina genera código aleatorio en cada atraco: usa L3+R3 (Concentración) para ver qué empleado lo sabe, mira el PC de oficina o usa bomba lapa (C4).'
  },
  {
    id: 'vault.fleeca_vcia',
    title: 'Fleeca — VCIA (Aeropuerto)',
    zone: 'Vice City — Bayside / Vice Beach / Islas',
    take: '100.000 $ – 150.000 $',
    security: 'Alta',
    safeCode: 'Aleatorio (L3+R3 personal / PC oficina)',
    defaultDone: false,
    mapUrl: 'https://metaforge.app/gta-6/gta-6-bank-robbery-locations-every-bank-job-and-vault',
    guide: 'Sucursal grande de Fleeca junto al Aeropuerto Internacional de Vice City (VCIA). Lleva moto rápida para huir por las vías de servicio hacia las autopistas. Código de caja fuerte aleatorio: L3+R3 sobre empleados o PC de oficina.'
  },
  {
    id: 'vault.fleeca_downtown',
    title: 'Fleeca — Downtown',
    zone: 'Vice City — Downtown',
    take: '100.000 $ – 150.000 $',
    security: 'Alta',
    safeCode: 'Aleatorio (L3+R3 personal / PC oficina)',
    defaultDone: false,
    mapUrl: 'https://metaforge.app/gta-6/gta-6-bank-robbery-locations-every-bank-job-and-vault',
    guide: 'Gran sucursal Fleeca en Downtown Vice City. Recuerda: cámara acorazada + caja fuerte (código aleatorio en PC/personal con L3+R3) + caja registradora para que quede en verde brillante en el mapa.'
  },
  {
    id: 'vault.shorefront_ob',
    title: 'Shorefront — Ocean Beach (Cámara)',
    zone: 'Vice City — Ocean Beach',
    take: '95.000 $ – 140.000 $',
    security: 'Alta',
    safeCode: '4300 (oficina · cambia por atraco)',
    defaultDone: false,
    mapUrl: 'https://metaforge.app/gta-6/gta-6-bank-robbery-locations-every-bank-job-and-vault',
    guide: 'Sucursal principal de Shorefront en Ocean Beach con cámara acorazada. Caja fuerte de oficina (~11.600 $ en billetes marcados): el código aparece en un correo de Shorefront Security Management en el PC de la sala de seguridad (pool reportado: 4300, 4265, 7148, 0285, 9640).'
  },
  {
    id: 'vault.fleeca_ob',
    title: 'Fleeca — Ocean Beach (Sucursal Grande)',
    zone: 'Vice City — Ocean Beach',
    take: '75.000 $ – 135.000 $',
    security: 'Alta',
    safeCode: '5228 (Credit Check · libre cambia)',
    defaultDone: false,
    mapUrl: 'https://metaforge.app/gta-6/gta-6-bank-robbery-locations-every-bank-job-and-vault',
    guide: 'Tercera sucursal de la misión Credit Check. Código de caja fuerte en la misión: 5228 (en la oficina del pasillo trasero, pasando la puerta de la cámara). En atracos libres posteriores cambia: mira el PC o usa L3+R3 con el personal.'
  },
  {
    id: 'vault.lombank_ob_med',
    title: 'Lombank — Ocean Beach (Cámara Seguridad Media)',
    zone: 'Vice City — Ocean Beach',
    take: '75.000 $ – 135.000 $',
    security: 'Media',
    safeCode: 'Aleatorio (L3+R3 personal / PC oficina)',
    defaultDone: false,
    mapUrl: 'https://metaforge.app/gta-6/gta-6-bank-robbery-locations-every-bank-job-and-vault',
    guide: 'Segunda sucursal con cámara de Lombank en Ocean Beach (seguridad media). Excelente opción para practicar tu primer atraco a cámara acorazada. Código de caja fuerte aleatorio (L3+R3 o PC de oficina).'
  },
  {
    id: 'vault.fleeca_tequesta',
    title: 'Fleeca — Tequesta',
    zone: 'Vice City — Bayside / Vice Beach / Islas',
    take: '65.000 $ – 110.000 $',
    security: 'Alta',
    safeCode: 'Aleatorio (L3+R3 personal / PC oficina)',
    defaultDone: false,
    mapUrl: 'https://metaforge.app/gta-6/gta-6-bank-robbery-locations-every-bank-job-and-vault',
    guide: 'Sucursal con cámara en Tequesta (cerca de Pegassi Residences). Ideal tener un coche de cambio guardado en el garaje de Pegassi Residences para limpiar las 4★ al instante. Caja fuerte aleatoria (L3+R3 o PC de oficina).'
  }
];

// ============================================================================
// 8 GRANDES BANCOS COMO ATRACO A BANCO (100% SEPARADOS DE LAS 8 CÁMARAS)
// ============================================================================
window.GTAVI_DATA.LARGE_BANK_JOBS = window.GTAVI_DATA.VAULTS.map(v => ({
  id: 'bank.big_' + v.id.slice(6),
  vaultId: v.id,
  isLargeBank: true,
  title: v.title.replace(/\s*\(Cámara[^)]*\)/gi, ' (Banco Grande)'),
  zone: v.zone,
  take: 'Caja + Caja fuerte oficina',
  security: v.security,
  safeCode: v.safeCode,
  defaultDone: false,
  mapUrl: v.mapUrl,
  guide: 'Atraco normal de sucursal grande (independiente de su cámara acorazada).\n• Vacía el mostrador/caja registradora y la caja fuerte de la oficina trasera (código con L3+R3 sobre personal o correo en el PC de oficina).\n• Para el 100% de "Cámaras Acorazadas (0/8)", marca aparte su cámara en el bloque superior.'
}));

// ============================================================================
// 14 BANCOS PEQUEÑOS (TOTAL ATRACOS A BANCOS = 14 PEQUEÑOS + 8 GRANDES = 22)
// ============================================================================
window.GTAVI_DATA.SMALL_BANKS = [
  { id: 'bank.druthers', title: 'Druthers State Bank', zone: 'Belville / Waning Sands / Leonard County', take: '15.000 $ – 45.000 $', security: 'Estándar', safeCode: 'Aleatorio (L3+R3 / PC)', defaultDone: false, mapUrl: 'https://metaforge.app/gta-6/gta-6-bank-robbery-locations-every-bank-job-and-vault', guide: 'Uno de los bancos pequeños mejor pagados (hasta 45k). Código aleatorio por atraco: usa Concentración (L3+R3) para ver qué empleado lo sabe, mira el PC de oficina o usa bomba lapa.' },
  { id: 'bank.fleeca_key_lento', title: 'Fleeca — Key Lento', zone: 'Key Lento / Leonida Keys', take: '5.000 $ – 20.000 $', security: 'Media', safeCode: 'Aleatorio (L3+R3 / PC)', defaultDone: false, mapUrl: 'https://metaforge.app/gta-6/gta-6-bank-robbery-locations-every-bank-job-and-vault', guide: 'Banco pequeño en Key Lento (Mariana County). Vacía caja registradora + caja fuerte trasera (código aleatorio en PC de oficina o preguntando al personal con L3+R3).' },
  { id: 'bank.fleeca_ob_small', title: 'Fleeca — Ocean Beach (Pequeño)', zone: 'Vice City — Ocean Beach', take: '5.000 $ – 15.000 $', security: 'Media', safeCode: '1257 (Credit Check · libre ej. 9283)', defaultDone: false, mapUrl: 'https://metaforge.app/gta-6/gta-6-bank-robbery-locations-every-bank-job-and-vault', guide: 'En el paseo principal de Ocean Beach. La caja fuerte está en la pequeña sala trasera junto a los baños. En Credit Check es 1257, pero en atracos libres cambia cada vez (ej. 9283 con chivatazo de Yasmani). Mira tus Notas o pregunta al personal.' },
  { id: 'bank.fleeca_peacock', title: 'Fleeca — Peacock Bay', zone: 'Vice City — Bayside / Vice Beach / Islas', take: '5.000 $ – 20.000 $', security: 'Alta', safeCode: 'Aleatorio (L3+R3 / PC)', defaultDone: false, mapUrl: 'https://metaforge.app/gta-6/gta-6-bank-robbery-locations-every-bank-job-and-vault', guide: 'Sucursal en Peacock Bay (Vice-Dale County). Seguridad alta: ponte máscara antes de entrar. Código aleatorio por atraco (L3+R3 o PC de oficina).' },
  { id: 'bank.fleeca_washington', title: 'Fleeca — Washington Beach', zone: 'Vice City — Ocean Beach', take: '10.000 $ – 30.000 $', security: 'Alta', safeCode: '0541 (Credit Check · libre cambia)', defaultDone: true, mapUrl: 'https://metaforge.app/gta-6/gta-6-bank-robbery-locations-every-bank-job-and-vault', guide: 'Primer banco de la misión Credit Check. Caja fuerte en la oficina trasera: 0541 en la misión (en atracos libres cambia — usa L3+R3 para ver qué empleado lo sabe o mira el PC).' },
  { id: 'bank.gibson', title: 'Gibson Brothers Bank', zone: 'Capri / Watson Bay / Mariana County', take: '10.000 $ – 30.000 $', security: 'Estándar', safeCode: 'Amenazar personal', defaultDone: false, mapUrl: 'https://metaforge.app/gta-6/gta-6-bank-robbery-locations-every-bank-job-and-vault', guide: 'Banco en Mariana County. Vacía caja registradora y caja fuerte.' },
  { id: 'bank.lombank_bayside', title: 'Lombank — Bayside', zone: 'Vice City — Bayside / Vice Beach / Islas', take: '15.000 $ – 45.000 $', security: 'Media', safeCode: 'Amenazar personal', defaultDone: false, mapUrl: 'https://metaforge.app/gta-6/gta-6-bank-robbery-locations-every-bank-job-and-vault', guide: 'Botín alto para banco pequeño (hasta 45k). Cerca de Status Auto Imports y el piso de Bayside.' },
  { id: 'bank.lombank_ob_small', title: 'Lombank — Ocean Beach (Pequeño)', zone: 'Vice City — Ocean Beach', take: '15.000 $ – 45.000 $', security: 'Alta', safeCode: 'Amenazar personal', defaultDone: false, mapUrl: 'https://metaforge.app/gta-6/gta-6-bank-robbery-locations-every-bank-job-and-vault', guide: 'Banco pequeño de Lombank en Ocean Beach con botín alto. Vacía mostrador y caja fuerte trasera.' },
  { id: 'bank.lombank_peacock', title: 'Lombank — Peacock Bay', zone: 'Vice City — Bayside / Vice Beach / Islas', take: '5.000 $ – 20.000 $', security: 'Media', safeCode: 'Amenazar personal', defaultDone: false, mapUrl: 'https://metaforge.app/gta-6/gta-6-bank-robbery-locations-every-bank-job-and-vault', guide: 'En Peacock Bay, cerca del Fleeca de la misma zona.' },
  { id: 'bank.shorefront_ambrosia', title: 'Shorefront — Ambrosía', zone: 'Ambrosía / Grayson', take: '5.000 $ – 15.000 $', security: 'Estándar', safeCode: 'Amenazar personal', defaultDone: false, mapUrl: 'https://metaforge.app/gta-6/gta-6-bank-robbery-locations-every-bank-job-and-vault', guide: 'Banco pequeño en Ambrosía (Kelly County). Rápido y fácil de huir hacia la carretera.' },
  { id: 'bank.shorefront_downtown', title: 'Shorefront — Downtown', zone: 'Vice City — Downtown', take: '5.000 $ – 15.000 $', security: 'Media', safeCode: 'Amenazar personal', defaultDone: false, mapUrl: 'https://metaforge.app/gta-6/gta-6-bank-robbery-locations-every-bank-job-and-vault', guide: 'Sucursal pequeña de Shorefront en Downtown Vice City.' },
  { id: 'bank.shorefront_ob_small', title: 'Shorefront — Ocean Beach (Pequeño)', zone: 'Vice City — Ocean Beach', take: '5.000 $ – 15.000 $', security: 'Baja', safeCode: 'Amenazar personal', defaultDone: false, mapUrl: 'https://metaforge.app/gta-6/gta-6-bank-robbery-locations-every-bank-job-and-vault', guide: 'Seguridad baja: el más sencillo de Ocean Beach.' },
  { id: 'bank.shorefront_rockridge', title: 'Shorefront — Rockridge', zone: 'Vice City — Rockridge / Crosstown / Stockyard', take: '5.000 $ – 20.000 $', security: 'Media', safeCode: 'Amenazar personal', defaultDone: false, mapUrl: 'https://metaforge.app/gta-6/gta-6-bank-robbery-locations-every-bank-job-and-vault', guide: 'En Rockridge (Vice City). Combínalo con el mural 1010 y la operación de San4San en Parlor Apartments.' },
  { id: 'bank.shorefront_watson', title: 'Shorefront — Watson Bay', zone: 'Capri / Watson Bay / Mariana County', take: '5.000 $ – 20.000 $', security: 'Estándar', safeCode: 'Amenazar personal', defaultDone: false, mapUrl: 'https://metaforge.app/gta-6/gta-6-bank-robbery-locations-every-bank-job-and-vault', guide: 'En Watson Bay (Mariana County). Hazlo junto con el dron Top Fun de Watson Bay y la casa de La Polilla Negra.' }
];

// ============================================================================
// 7 PRÉSTAMOS A CORTO PLAZO (PAYDAY LOANS) — 0 / 7
// ============================================================================
window.GTAVI_DATA.PAYDAY_LOANS = [
  { id: 'loan.cash_flow', title: 'Cash Flow', zone: 'Port Gellhorn / Kelly County', take: '2.000 $ – 10.000 $', security: 'Media', defaultDone: false, mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=payday-loan', guide: 'El único Payday Loan en Kelly County. Amenaza al cajero, recoge el dinero del mostrador y entra a la trastienda a vaciar la caja fuerte.' },
  { id: 'loan.little_cuba', title: 'Payday Loans Store — Little Cuba', zone: 'Vice City — Balsero / Little Cuba', take: '15.000 $ – 25.000 $', security: 'Alta', defaultDone: false, mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=payday-loan', guide: 'El Payday Loan con mayor botín (hasta 25.000 $), pero tiene seguridad alta. Lleva máscara y arma silenciada o bomba lapa para la caja fuerte.' },
  { id: 'loan.rockridge', title: 'Payday Loans Store — Rockridge', zone: 'Vice City — Rockridge / Crosstown / Stockyard', take: '5.000 $ – 15.000 $', security: 'Media', defaultDone: false, mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=payday-loan', guide: 'En Rockridge (Vice-Dale County). Mostrador + caja fuerte trasera.' },
  { id: 'loan.southside', title: 'Payday Loans Store — Southside', zone: 'Vice City — Salton / Southside', take: '5.000 $ – 15.000 $', security: 'Media', defaultDone: false, mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=payday-loan', guide: 'En Southside (Vice City). Hazlo cuando vayas a por el Bravado Banshee en El Joven Blvd.' },
  { id: 'loan.payline_247', title: 'Payline Loans 247', zone: 'Vice City — Downtown', take: '5.000 $ – 15.000 $', security: 'Media', defaultDone: false, mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=payday-loan', guide: 'En Vice-Dale County (Vice City). Vacía caja y caja fuerte trasera.' },
  { id: 'loan.quick_buck_hamlet', title: 'Quick Buck — Hamlet', zone: 'Vice City — Balsero / Little Cuba', take: '5.000 $ – 15.000 $', security: 'Media', defaultDone: false, mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=payday-loan', guide: 'En Hamlet (Vice-Dale County), cerca de McClane Garage y M7 Compound.' },
  { id: 'loan.quick_buck_la_perle', title: 'Quick Buck — La Perle', zone: 'Vice City — La Perle', take: '5.000 $ – 15.000 $', security: 'Media', defaultDone: false, mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=payday-loan', guide: 'En La Perle (Vice City), cerca del garaje de Del Rio Blvd (92665).' }
];

// ============================================================================
// 39 OPERACIONES DE BANDA (+ 1 ULTIMATE EDITION) — CON CÓDIGOS Y OBJETOS CLAVE
// ============================================================================
window.GTAVI_DATA.GANG_OPS = [
  // Kingfishers (3)
  { id: 'gang.fishing_shacks', gang: 'Kingfishers', title: 'Fishing Shacks', zone: 'Grassrivers / Buckskin Swamp', subzone: 'Wetman Bay, Grassrivers', safeCode: 'Buscar en zona / bomba lapa', valuables: 'Arma única: Kingfishers W-22', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'En Wetman Bay (Grassrivers). Recoge el rifle único Kingfishers W-22 y revisa todos los ? en el mapa.' },
  { id: 'gang.sunrise_rv', gang: 'Kingfishers', title: 'Sunrise RV Park', zone: 'Grassrivers / Buckskin Swamp', subzone: 'Gullet Marsh, Grassrivers', safeCode: '6769 (almacén del muelle)', valuables: 'Kingfishers Akulus + 2 cajas fuertes', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Código 6769 para la caja fuerte del almacén del muelle. La caja de la oficina se abre con pista local o bomba lapa.' },
  { id: 'gang.manatee_motel', gang: 'Kingfishers', title: 'Manatee Motel', zone: 'Grassrivers / Buckskin Swamp', subzone: 'Grassrivers', safeCode: 'Buscar nota / bomba lapa', valuables: 'Kingfishers Laird 350', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Motel en Grassrivers controlado por Kingfishers. Lleva silenciador para despejar habitaciones.' },

  // Kolt & Associates (5)
  { id: 'gang.kingpin_bowling', gang: 'Kolt & Associates', title: 'Kingpin Bowling', zone: 'Port Gellhorn / Kelly County', subzone: 'Port Gellhorn', safeCode: '0300 (confirmado)', valuables: 'Gutterball Moreland 850 + Reloj Crowex Octane \'Orca\'', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Oficina junto a los bolos: código 0300. ¡Aprovecha también para el logro "Let\'s Go Bowling" (5G)!' },
  { id: 'gang.june_warehouse', gang: 'Kolt & Associates', title: 'June Warehouse', zone: 'Port Gellhorn / Kelly County', subzone: 'Port Gellhorn', safeCode: 'Llave física (sin código)', valuables: 'Kolt & Associates Vatra (mesa de trabajo) + Truth & Justice Caracara (patio) + bolsa junto a barriles azules', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'La caja fuerte está sobre una caja al fondo junto a nevera y microondas (se abre con llave). Conduce fuera la Caracara del patio para que cuente.' },
  { id: 'gang.la_cascara', gang: 'Kolt & Associates', title: 'La Cascara Motel', zone: 'Port Gellhorn / Kelly County', subzone: 'Port Gellhorn', safeCode: '6969 (confirmado)', valuables: 'Firebug Dominator + Scrapper VF5C', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Código de caja fuerte: 6969. Sube al coche Firebug Dominator para registrar el objeto clave.' },
  { id: 'gang.brooks_boatworks', gang: 'Kolt & Associates', title: 'Brooks Boatworks', zone: 'Port Gellhorn / Kelly County', subzone: 'Port Gellhorn', safeCode: '6823 (piso superior almacén)', valuables: 'Smuggler Caracara + Clunker 556', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Sube por las escaleras del almacén principal: código 6823. Hay segunda caja fuerte en la oficina de la pesquería.' },
  { id: 'gang.stash_house', gang: 'Kolt & Associates', title: 'Stash House', zone: 'Port Gellhorn / Kelly County', subzone: 'Port Gellhorn', safeCode: 'Buscar nota / bomba lapa', valuables: 'Kolt & Associates 556', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Casa de alijo de Kolt en Port Gellhorn. Recoge el fusil único Kolt & Associates 556.' },

  // M7 (2)
  { id: 'gang.m7_compound', gang: 'M7', title: 'M7 Compound', zone: 'Vice City — Balsero / Little Cuba', subzone: 'Hamlet', safeCode: '7777 (confirmado)', valuables: 'Marabunta Grande KZ-59 + Teniente Manana', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Recinto de M7 en Hamlet. Código de caja fuerte: 7777. Recoge el arma y sube al Teniente Manana.' },
  { id: 'gang.weed_grow_m7', gang: 'M7', title: 'Weed Grow (Lago Tallaloko)', zone: 'Mount Kalaga / Lummox County / Emerald Springs', subzone: 'Lago Tallaloko, East Lummox County', safeCode: '2 cajas fuertes (buscar pistas)', valuables: 'Marabunta Grande Type 9 + Verdant Buccaneer', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Cerca del Lago Tallaloko (puedes combinarlo con el easter egg de las setas de Resistencia). Hay 2 cajas fuertes.' },

  // La Polilla Negra (2)
  { id: 'gang.palmer_fishing', gang: 'La Polilla Negra', title: 'Palmer Fishing Warehouse', zone: 'Dalton Island / Bobcat Key / Belpoint', subzone: 'Bobcat Key', safeCode: '1886 (confirmado)', valuables: 'La Polilla Negra KZ-59 + Reloj Crowex Octane \'Elite\' + Lanzagranadas GL R40 + Pistola Duke 1922', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Almacén sobre pilotes en el agua en Bobcat Key. Entra por el muelle y la puerta de carga. El código 1886 está en el PC de planta baja; caja fuerte, reloj y lanzagranadas arriba.' },
  { id: 'gang.watson_safehouse', gang: 'La Polilla Negra', title: 'Watson Bay Safehouse', zone: 'Capri / Watson Bay / Mariana County', subzone: 'Watson Bay', safeCode: '1819 (reportado)', valuables: 'La Polilla Negra VF-G1 + Reloj B&G Ark Royal Quantum + Black Moth Kamacho', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'En Watson Bay. Código reportado: 1819 (si varía en tu partida, usa Focus para buscar nota).' },

  // Final Chapter (4)
  { id: 'gang.farm_fix', gang: 'Final Chapter', title: 'Farm Fix Meth Lab', zone: 'Belville / Waning Sands / Leonard County', subzone: 'Belville', safeCode: '2121 (confirmado)', valuables: 'Escopeta Throttler Verro + Moto Searing Zombie Bobber (garaje)', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Código 2121 anotado en la libreta de la mesa del laboratorio; caja fuerte en la oficina. Moto en el garaje.' },
  { id: 'gang.biker_hideout', gang: 'Final Chapter', title: 'Biker Hideout', zone: 'Belville / Waning Sands / Leonard County', subzone: 'Belville', safeCode: '1982 (confirmado)', valuables: 'Monarch Avarus + Ride Free H&L .38', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Guarida motera en Belville. Código de caja fuerte: 1982.' },
  { id: 'gang.hog_stars', gang: 'Final Chapter', title: 'Hog Stars Garage', zone: 'Ambrosía / Grayson', subzone: 'Ambrosía (detrás de Big Joe\'s Auto Glow, Acaci St)', safeCode: 'Buscar nota / bomba lapa', valuables: 'Final Chapter Shortstraw + ★ Bravado Gauntlet Soga del Diablo (Fast & Furious!)', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: '¡DOS POR UNO!: Aquí también está el Bravado Gauntlet Soga del Diablo (Challenger SRT8 de Toretto). Despeja moteros y llévate el arma y el coche.' },
  { id: 'gang.irons_building', gang: 'Final Chapter', title: 'Irons Building Supply', zone: 'Ambrosía / Grayson', subzone: 'Ambrosía', safeCode: 'Buscar nota / bomba lapa', valuables: 'Final Chapter KVGA-12', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Almacén de materiales en Ambrosía. Recoge la escopeta/arma única Final Chapter KVGA-12.' },

  // San4San (5)
  { id: 'gang.sound4sound', gang: 'San4San', title: 'Sound4Sound Studio', zone: 'Vice City — Rockridge / Crosstown / Stockyard', subzone: 'Stockyard, Vice City', safeCode: 'Buscar nota / bomba lapa', valuables: 'San4San K17 + Bourbon Windsor', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Estudio en Stockyard. Recoge la pistola única y sube al Bourbon Windsor.' },
  { id: 'gang.la_perle_trap', gang: 'San4San', title: 'La Perle Trap House', zone: 'Vice City — La Perle', subzone: 'La Perle, Vice City', safeCode: 'Buscar nota / bomba lapa', valuables: 'Charred Toros + Chromium W-10', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'En La Perle. Recoge el arma Chromium W-10 y el SUV Charred Toros.' },
  { id: 'gang.illegal_sneaker', gang: 'San4San', title: 'Illegal Sneaker Trade', zone: 'Vice City — La Perle', subzone: 'La Perle, Vice City', safeCode: '4124 (confirmado)', valuables: 'Botín + caja fuerte (4124)', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Operación de zapatillas falsificadas en La Perle. Código de caja fuerte: 4124.' },
  { id: 'gang.janjaks_garage', gang: 'San4San', title: 'JanJak\'s Garage', zone: 'Vice City — La Perle', subzone: 'La Perle, Vice City', safeCode: '4444 (reportado — nota en nevera)', valuables: 'Pink Gin Tulip + San4San KZ-59', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'En La Perle. Código 4444 (nota en la nevera de la sala contigua). Lleva el coche y el arma.' },
  { id: 'gang.parlor_apts', gang: 'San4San', title: 'Parlor Apartments', zone: 'Vice City — Rockridge / Crosstown / Stockyard', subzone: 'Rockridge, Vice City', safeCode: 'Buscar nota / bomba lapa', valuables: 'San4San Gorse 425', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: '¡Mismo edificio que el Mural 1010 Loophole Architecture! Despeja la operación y luego sube al tejado a fotografiar el mural.' },

  // PTT Youngin$ (2 + 1 UE)
  { id: 'gang.southside_trap', gang: 'PTT Youngin$', title: 'Southside Trap House', zone: 'Vice City — Salton / Southside', subzone: 'Southside, Vice City', safeCode: 'Buscar nota / bomba lapa', valuables: 'Reloj B&G Ark Royal Ashore', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Casa trampa en Southside. Recoge el reloj de lujo (también suma para los 70 Estilos).' },
  { id: 'gang.kamar_devon', gang: 'PTT Youngin$', title: 'Kamar Devon Community Center', zone: 'Vice City — Salton / Southside', subzone: 'Southside, Vice City', safeCode: 'Buscar nota / bomba lapa', valuables: 'Reloj Novak Laurent Argonaut (mesa junto TV) + Pistola PTT Youngin$ K17 (encimera cocina)', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Boobie te habla de él en Cap. 3. Reloj en el escritorio junto al televisor y pistola en la cocina.' },
  { id: 'gang.illegal_goods_ue', gang: 'PTT Youngin$ (Ultimate Ed.)', title: 'Illegal Goods Store (Bonus Ultimate Edition)', zone: 'Vice City — Salton / Southside', subzone: 'Southside, Vice City (opcional)', safeCode: 'Solo Ultimate Edition', valuables: 'Tropical Manchez + Eris Fresh DSG', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Operación #40 exclusiva de Ultimate Edition (no obligatoria para el 100% estándar).' },

  // The Guardia Brothers (3)
  { id: 'gang.saber_yard', gang: 'The Guardia Brothers', title: 'Saber Shipping Yard', zone: 'Vice City — Balsero / Little Cuba', subzone: 'Little Cuba, Vice City', safeCode: '8046 (confirmado)', valuables: 'Cherry Bomb Chino (astillero) + The Guardian ES18 (mesa almacén trasero)', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Trepa el muro verde junto a la puerta Aquadisiac Berth Control. Caja fuerte en oficina tras puerta "Authorized Personnel Only", código 8046.' },
  { id: 'gang.casa_guardia', gang: 'The Guardia Brothers', title: 'Casa Guardia', zone: 'Vice City — Balsero / Little Cuba', subzone: 'Little Cuba, Vice City', safeCode: '1965 (confirmado)', valuables: 'Guardia Brothers FRA (jaula almacén) + Reloj Crowex Ambassador + Nightlight Schafter', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Sube al tejado y déjate caer por la abertura para bajar limpiando piso a piso. Caja fuerte junto a la ventana y lámpara: 1965.' },
  { id: 'gang.saber_facility', gang: 'The Guardia Brothers', title: 'Saber Shipping Facility', zone: 'Vice City — Balsero / Little Cuba', subzone: 'Balsero, Vice City', safeCode: '1122 (confirmado)', valuables: 'Reloj B&G Ark Royal Ashore + Guardia Brothers VF5', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Usa el elevador de tijera para subir al tejado y baja por las escaleras a las oficinas. Código 1122 (en el mapa de pared aparecen los 3 códigos de los Guardia: 1122, 1965 y 8046).' },

  // Otros Criminales (13)
  { id: 'gang.exotic_animals', gang: 'Otros Criminales', title: 'Exotic Animals Front', zone: 'Key Lento / Leonida Keys', subzone: 'Key Lento', safeCode: 'Buscar nota / bomba lapa', valuables: 'Objetos clave en recinto', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Operación ilegal de animales exóticos en Key Lento. Revisa los ? en la tarjeta del mapa.' },
  { id: 'gang.mill_station', gang: 'Otros Criminales', title: 'Mill Station Radar Base', zone: 'Capri / Watson Bay / Mariana County', subzone: 'Norte de Watson Bay', safeCode: 'Buscar nota / bomba lapa', valuables: 'Hostile Super400', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Base radar al norte de Watson Bay. Recoge el arma Hostile Super400.' },
  { id: 'gang.industrial_weed', gang: 'Otros Criminales', title: 'Industrial Weed Grow', zone: 'Capri / Watson Bay / Mariana County', subzone: 'Norte de Mariana County', safeCode: 'Buscar nota / bomba lapa', valuables: 'Cultivator Sandking + Chronic Vatra', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Nave de cultivo al norte de Mariana County. Recoge el subfusil Chronic Vatra y saca la camioneta Cultivator Sandking.' },
  { id: 'gang.slator_towing', gang: 'Otros Criminales', title: 'Slator Towing Inc', zone: 'Vice City — Salton / Southside', subzone: 'Salton, Vice City', safeCode: 'Buscar nota / bomba lapa', valuables: 'Bloodbath Phoenix', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Justo al SUR del garaje Southside Storage (Murales 1010). Recoge el coche único Bloodbath Phoenix.' },
  { id: 'gang.leonida_carrier', gang: 'Otros Criminales', title: 'Leonida Carrier Warehouse', zone: 'Vice City — Balsero / Little Cuba', subzone: 'Balsero, Vice City', safeCode: '9256 (reportado)', valuables: 'Gunrunner Kamacho + Reloj Crowex Octane \'Midas\' + GRX 556', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Gran almacén en Balsero. Código reportado: 9256. Incluye arma, reloj dorado y vehículo.' },
  { id: 'gang.cigar_import', gang: 'Otros Criminales', title: 'Cigar Import Front', zone: 'Vice City — La Perle', subzone: 'La Perle, Vice City', safeCode: 'Puerta principal: 1426 (reportado)', valuables: 'Objetos clave + alijo', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Tapadera de puros en La Perle. Código reportado del teclado de entrada: 1426.' },
  { id: 'gang.chatfield_storage', gang: 'Otros Criminales', title: 'Chatfield Storage & Logistics', zone: 'Vice City — Bayside / Vice Beach / Islas', subzone: 'Waxman Island', safeCode: '5800 (reportado)', valuables: 'Purple Drank Emerus + Quarter Mile ES9', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'En Waxman Island (hazlo cuando vayas a coger el ferry a Dalton Island para el Truffade Thrax). Código reportado: 5800.' },
  { id: 'gang.ocean_beach_lab', gang: 'Otros Criminales', title: 'Ocean Beach Lab', zone: 'Vice City — Ocean Beach', subzone: 'Ocean Beach, Vice City', safeCode: 'Buscar nota / bomba lapa', valuables: 'Zodiac Nipper .38', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Laboratorio oculto en Ocean Beach. Recoge el revólver único Zodiac Nipper .38.' },
  { id: 'gang.vespucci_mansion', gang: 'Otros Criminales', title: 'Vespucci Mansion', zone: 'Vice City — Bayside / Vice Beach / Islas', subzone: 'Vespucci Island', safeCode: '2 cajas fuertes', valuables: 'Kingpin Heathen + Royal Ruby Emerus', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: '¡En la misma isla que el Penumbra FF de Fast & Furious! Sube al supercoche Royal Ruby Emerus y revisa las 2 cajas fuertes.' },
  { id: 'gang.gas_station_meth', gang: 'Otros Criminales', title: 'Gas Station Meth Front', zone: 'Mount Kalaga / Lummox County / Emerald Springs', subzone: 'Emerald Springs', safeCode: 'Buscar nota / bomba lapa', valuables: 'Objetos clave + narcóticos', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'En Emerald Springs (combínalo con el Zorro Blanco Único #15 de Bret).' },
  { id: 'gang.walker_farm', gang: 'Otros Criminales', title: 'Walker Farm', zone: 'Port Gellhorn / Kelly County', subzone: 'Frogswater', safeCode: 'Buscar nota / bomba lapa', valuables: 'Objetos clave en granja', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Granja en Frogswater. Despeja guardias y recoge todos los ?.' },
  { id: 'gang.backroom_weed', gang: 'Otros Criminales', title: 'Backroom Weed Front', zone: 'Port Gellhorn / Kelly County', subzone: 'Port Gellhorn', safeCode: 'Sin teclado -> BOMBA LAPA obligatoria', valuables: 'Alijo en trastienda', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Esta caja fuerte NO tiene teclado numérico: lleva bombas lapa (Sticky Bombs) para volarla.' },
  { id: 'gang.carter_mining', gang: 'Otros Criminales', title: 'Carter Mining Boathouse', zone: 'Mount Kalaga / Lummox County / Emerald Springs', subzone: 'Bonanza', safeCode: 'Buscar nota / bomba lapa', valuables: 'Objetos clave en embarcadero', mapUrl: 'https://metaforge.app/gta-6/gta-6-gang-operations-locations', guide: 'Embarcadero minero en Bonanza. Despeja y saquea todos los ?.' }
];

// ============================================================================
// GALERÍAS DE TIRO (42 MEDALLAS DE ORO = 18 GRIFFIN + 24 RODGERS RANCH)
// ============================================================================
window.GTAVI_DATA.SHOOTING_RANGES = [
  // Griffin Shooting Range — Vice City (6 desafíos × 3 oros = 18)
  { id: 'range.griffin_3point', venue: 'Griffin Shooting Range (Vice City)', title: 'Griffin: 3-Point Range', zone: 'Vice City — Bayside / Vice Beach / Islas', golds: 3, tiers: ['Principiante', 'Intermedio', 'Experto'], mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=shooting-range', guide: 'Compra primero el pase de 5 $ al dependiente. Las pruebas de Griffin son más exigentes en tiempo que Rodgers Ranch: usa Concentración de Combate y armas con mira rápida.' },
  { id: 'range.griffin_compound', venue: 'Griffin Shooting Range (Vice City)', title: 'Griffin: Compound Range', zone: 'Vice City — Bayside / Vice Beach / Islas', golds: 3, tiers: ['Principiante', 'Intermedio', 'Experto'], mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=shooting-range', guide: 'Prioriza disparos a la cabeza en objetivos hostiles y evita tocar civiles para no perder el multiplicador.' },
  { id: 'range.griffin_freefire', venue: 'Griffin Shooting Range (Vice City)', title: 'Griffin: Free Fire Range', zone: 'Vice City — Bayside / Vice Beach / Islas', golds: 3, tiers: ['Principiante', 'Intermedio', 'Experto'], mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=shooting-range', guide: 'Mantén ráfagas controladas; recarga justo entre oleadas de dianas.' },
  { id: 'range.griffin_hook', venue: 'Griffin Shooting Range (Vice City)', title: 'Griffin: Hook Range', zone: 'Vice City — Bayside / Vice Beach / Islas', golds: 3, tiers: ['Principiante', 'Intermedio', 'Experto'], mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=shooting-range', guide: 'Memoriza el recorrido en gancho tras el primer intento para pre-apuntar las esquinas.' },
  { id: 'range.griffin_loop', venue: 'Griffin Shooting Range (Vice City)', title: 'Griffin: Loop Range', zone: 'Vice City — Bayside / Vice Beach / Islas', golds: 3, tiers: ['Principiante', 'Intermedio', 'Experto'], mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=shooting-range', guide: 'Corre sin parar entre coberturas y dispara en movimiento en objetivos cercanos.' },
  { id: 'range.griffin_maze', venue: 'Griffin Shooting Range (Vice City)', title: 'Griffin: Maze / Villa Range', zone: 'Vice City — Bayside / Vice Beach / Islas', golds: 3, tiers: ['Principiante', 'Intermedio', 'Experto'], mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=shooting-range', guide: 'Laberinto táctico: usa escopeta rápida o subfusil con cargador ampliado para limpiar salas sin recargar.' },

  // Rodgers Ranch — Port Gellhorn (6 desafíos × 4 oros = 24)
  { id: 'range.rodgers_alien', venue: 'Rodgers Ranch (Port Gellhorn)', title: 'Rodgers Ranch: Alien Range', zone: 'Port Gellhorn / Kelly County', golds: 4, tiers: ['Nivel 1', 'Nivel 2', 'Nivel 3', 'Nivel 4'], mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=shooting-range', guide: 'Compra el pase de 5 $ en el mostrador de Rodgers Ranch. En dianas resistentes haz varios tiros al pecho + remate a la cabeza para maximizar puntos.' },
  { id: 'range.rodgers_cops', venue: 'Rodgers Ranch (Port Gellhorn)', title: 'Rodgers Ranch: Cops & Robbers Range', zone: 'Port Gellhorn / Kelly County', golds: 4, tiers: ['Nivel 1', 'Nivel 2', 'Nivel 3', 'Nivel 4'], mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=shooting-range', guide: 'En ladrones busca tiro a la cabeza instantáneo y nunca dispares a policías/rehenes.' },
  { id: 'range.rodgers_hunting', venue: 'Rodgers Ranch (Port Gellhorn)', title: 'Rodgers Ranch: Hunting Range', zone: 'Port Gellhorn / Kelly County', golds: 4, tiers: ['Nivel 1', 'Nivel 2', 'Nivel 3', 'Nivel 4'], mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=shooting-range', guide: 'TRUCO ORO: En osos mete 3-4 tiros al cuerpo ANTES del tiro a la cabeza para sumar muchos más puntos; en mapaches y mofetas ve directo a la cabeza.' },
  { id: 'range.rodgers_market', venue: 'Rodgers Ranch (Port Gellhorn)', title: 'Rodgers Ranch: Market Range', zone: 'Port Gellhorn / Kelly County', golds: 4, tiers: ['Nivel 1', 'Nivel 2', 'Nivel 3', 'Nivel 4'], mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=shooting-range', guide: 'Escenario de supermercado: controla los pasillos y usa arma semiautomática precisa.' },
  { id: 'range.rodgers_saloon', venue: 'Rodgers Ranch (Port Gellhorn)', title: 'Rodgers Ranch: Saloon Range', zone: 'Port Gellhorn / Kelly County', golds: 4, tiers: ['Nivel 1', 'Nivel 2', 'Nivel 3', 'Nivel 4'], mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=shooting-range', guide: 'Escenario del Oeste: apunta rápido a las ventanas superiores y puertas batientes.' },
  { id: 'range.rodgers_zombie', venue: 'Rodgers Ranch (Port Gellhorn)', title: 'Rodgers Ranch: Zombie Range', zone: 'Port Gellhorn / Kelly County', golds: 4, tiers: ['Nivel 1', 'Nivel 2', 'Nivel 3', 'Nivel 4'], mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=shooting-range', guide: 'Disparos limpios a la cabeza en cadena para mantener el multiplicador al máximo.' }
];

// ============================================================================
// CONTRARRELOJES CON DRON TOP FUN (14 SEDES × 3 CARRERAS = 42 PRUEBAS)
// ============================================================================
window.GTAVI_DATA.DRONE_VENUES = [
  { id: 'drone.hamlet', title: '1. Hamlet', zone: 'Vice City — Balsero / Little Cuba', par1: '1:31', par2: '1:26', races: 'Deep Roots / C2 / Power Station North', difficulty: 'Media', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=drone-race', guide: 'Bate 1:31 en C1 y 1:26 en C2; en C3 solo necesitas cruzar la meta (sin tiempo límite).' },
  { id: 'drone.watson_bay', title: '2. Watson Bay', zone: 'Capri / Watson Bay / Mariana County', par1: '1:27', par2: '1:34', races: 'Leonida RC Raceway / C2 / Marshland Animal Park', difficulty: 'Fácil', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=drone-race', guide: 'Ideal para empezar a cogerle el truco al dron. Stick izquierdo siempre a fondo, gira con stick derecho.' },
  { id: 'drone.capri', title: '3. Capri', zone: 'Capri / Watson Bay / Mariana County', par1: '1:50', par2: '1:51', races: 'Capri Train Station / C2 / Capri Lake', difficulty: 'Media', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=drone-race', guide: 'Circuitos largos con buen margen si evitas chocar contra postes de la estación.' },
  { id: 'drone.buckskin', title: '4. Buckskin Swamp', zone: 'Grassrivers / Buckskin Swamp', par1: '1:24', par2: '1:40', races: 'Kowaachobee Village / C2 / Camp Moonflower', difficulty: 'Media', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=drone-race', guide: 'Cuidado con las ramas bajas del pantano; corre siempre DE DÍA para ver bien los aros.' },
  { id: 'drone.balsero', title: '5. Balsero', zone: 'Vice City — Balsero / Little Cuba', par1: '1:29', par2: '1:27', races: 'Navitrak / C2 / Tisha-Wocka Flea Market', difficulty: 'Media', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=drone-race', guide: 'Corta esquinas rozando el borde interior de los aros (rozarlos cuenta igual).' },
  { id: 'drone.downtown', title: '6. Downtown Vice City', zone: 'Vice City — Downtown', par1: '1:47', par2: '2:01', races: 'Circuitos urbanos Downtown', difficulty: 'Media-Alta', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=drone-race', guide: 'Muchos cambios de altura entre edificios; baja sensibilidad de cámara a ≤ 4 en Ajustes > Mando.' },
  { id: 'drone.dalton', title: '7. Dalton Island (⚠️ Difícil)', zone: 'Dalton Island / Bobcat Key / Belpoint', par1: '1:53', par2: '1:16', races: 'Circuitos de Dalton Island', difficulty: 'Alta', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=drone-race', guide: 'NO llega el taxi aquí: ve en barco, avión o ferry desde Waxman Island (aprovecha el viaje de Mansion Thrax). Carrera 2 (1:16) es uno de los 3 tiempos más ajustados del juego.' },
  { id: 'drone.vice_beach', title: '8. Vice Beach', zone: 'Vice City — Bayside / Vice Beach / Islas', par1: '1:30', par2: '1:41', races: 'Leaf Links / C2 / St. Vitus Medical Center', difficulty: 'Media', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=drone-race', guide: 'En Washington Island / Vice Beach. Si chocas fuerte (pierdes 2-3 s), mantén Cuadrado/X para reiniciar al instante.' },
  { id: 'drone.waning_sands', title: '9. Waning Sands', zone: 'Belville / Waning Sands / Leonard County', par1: '1:39', par2: '1:57', races: 'Hot Skidz / C2 / Evergreen Mall', difficulty: 'Media', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=drone-race', guide: 'Combínalo con la búsqueda del Ascot Paragon y Ocelot Jugular por Belville/Waning Sands.' },
  { id: 'drone.ambrosia', title: '10. Ambrosía', zone: 'Ambrosía / Grayson', par1: '2:03', par2: '2:02', races: 'Captain O\'Malley Marina / C2 / Waste Transfer Services', difficulty: 'Media', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=drone-race', guide: 'Circuitos de más de 2 minutos: prioriza volar limpio sin golpes sobre ir arriesgando.' },
  { id: 'drone.port_gellhorn', title: '11. Port Gellhorn (⚠️ Difícil)', zone: 'Port Gellhorn / Kelly County', par1: '1:28', par2: '1:12', races: 'Manifest Canyon / C2 / Port Gellhorn', difficulty: 'Alta', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=drone-race', guide: 'Carrera 2 (1:12) es el 2º tiempo más exigente del juego. Haz una vuelta de reconocimiento para memorizar cada giro.' },
  { id: 'drone.draper', title: '12. Draper Island', zone: 'Vice City — Bayside / Vice Beach / Islas', par1: '1:49', par2: '1:44', races: 'Draper Island Terminal / C2 / Draper Refinery West', difficulty: 'Media-Alta', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=drone-race', guide: 'Zona industrial con tuberías y contenedores; usa cámara por defecto (la 1ª persona dificulta calcular márgenes).' },
  { id: 'drone.moreau', title: '13. Moreau Sawmill (⚠️ El más ajustado)', zone: 'Mount Kalaga / Lummox County / Emerald Springs', par1: '1:03', par2: '1:21', races: 'Abandoned Mining Pit / C2 / Macalister Gold Mine', difficulty: 'Muy Alta', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=drone-race', guide: 'Carrera 1 (1:03) es el par más apretado de los 42. No te permitas ni un solo choque: stick izquierdo pegado arriba de principio a fin.' },
  { id: 'drone.millport', title: '14. Millport', zone: 'Mount Kalaga / Lummox County / Emerald Springs', par1: '1:31', par2: '2:08', races: 'Circuitos de Millport', difficulty: 'Media', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=drone-race', guide: 'Carrera 2 da mucho margen (2:08). Al terminar las 3 carreras de cualquier sede desbloqueas vuelo libre de dron allí.' }
];

// ============================================================================
// GTA VI — PANEL TÁCTICO MAESTRO: MUNDO, BUCEO, CAZA, EXCLUSIVOS, LOGROS (PARTE 3)
// ============================================================================


// ============================================================================
// BUCEO, KENTON (8 PECIOS / 45 TESOROS) Y 33 DESCUBRIMIENTOS SUBMARINOS
// ============================================================================
window.GTAVI_DATA.KENTON_WRECKS = [
  {
    id: 'kenton.ocio',
    countsForSet: false,
    title: '0. Nuestra Señora del Ocio (Misión Island Dreams)',
    zone: 'Key Lento / Leonida Keys',
    subzone: 'Este de Key Lento',
    treasures: 4,
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=shipwreck',
    finds: '4 Doblones de Oro (inmersión guiada de historia)',
    guide: 'Es el pecio de la misión principal "Island Dreams" en Cap. 1 donde recibes el traje de buceo, detector de metales y arpón. Cuenta como el primero de los 33 Descubrimientos Submarinos.'
  },
  {
    id: 'kenton.noche',
    countsForSet: true,
    title: '1. Nuestra Señora de la Noche (7 tesoros)',
    zone: 'Key Lento / Leonida Keys',
    subzone: 'Sur de Key Lento (aguas abiertas, cerca de la tienda)',
    treasures: 7,
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=shipwreck',
    finds: 'Candelabro antiguo, Santo de marfil, Gema púrpura, Pipa de dragón, Doblón manchado, Guantelete de peltre, Estatua serpentina',
    guide: 'El conjunto más grande (7 piezas), muy cerca de Island Dreams Boat Charters. Aparca el barco justo encima del icono de cofre morado para saber dónde subir a por aire. Bucea DE DÍA para ver mejor el brillo dorado del detector.'
  },
  {
    id: 'kenton.cinco_torres',
    countsForSet: true,
    title: '2. Urca de Cinco Torres (6 tesoros)',
    zone: 'Key Lento / Leonida Keys',
    subzone: 'Sur de Key Lento, junto a los islotes verdes',
    treasures: 6,
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=shipwreck',
    finds: 'Máscara ceremonial antigua, Collar sagrado, Guante dorado, Doblón oxidado, Plato ceremonial, Copa ojo de jade',
    guide: 'Está pegado a Nuestra Señora Lujuriosa: haz ambos en el mismo viaje controlando la barra verde de oxígeno arriba a la izquierda.'
  },
  {
    id: 'kenton.lujuriosa',
    countsForSet: true,
    title: '3. Nuestra Señora Lujuriosa (6 tesoros)',
    zone: 'Key Lento / Leonida Keys',
    subzone: 'Sur de Key Lento, al lado de Cinco Torres',
    treasures: 6,
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=shipwreck',
    finds: 'Cuenco ceremonial, Llama dorada, Estatuilla dorada, Cuchillo ceremonial, Doblón brillante, Jarra lóbulo de jade',
    guide: 'A pocos metros de Cinco Torres. Recoge las 6 piezas antes de volver a Kenton (algunos jugadores reportan que el set solo se da por completo al recoger TODAS las piezas del pecio).'
  },
  {
    id: 'kenton.santa_sierra',
    countsForSet: true,
    title: '4. Urca de Santa Sierra (6 tesoros)',
    zone: 'Key Lento / Leonida Keys',
    subzone: 'Directamente al sur de la tienda de Kenton',
    treasures: 6,
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=shipwreck',
    finds: 'Brújula divisoria, Campana del Santa Sierra, Reloj de bolsillo ornamentado, Catalejo de latón, Petaca de plata, Doblón desgastado',
    guide: 'Se desbloquea tras entregar los 3 primeros sets y volver a visitar a Kenton en la tienda (KR). Busca especialmente la Campana del barco en el casco.'
  },
  {
    id: 'kenton.etica_laxa',
    countsForSet: true,
    title: '5. Nuestra Señora de la Ética Laxa (5 tesoros)',
    zone: 'Key Lento / Leonida Keys',
    subzone: 'Suroeste de Key Lento, hacia Abismo Key',
    treasures: 5,
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=shipwreck',
    finds: 'Caja de rapé antigua, Colgante dorado, Cáliz dorado, Cuchara ceremonial, Doblón abollado',
    guide: 'El más alejado de los Cayos. Barre con el detector de metales también el campo de escombros alrededor del casco, no solo el interior del barco.'
  },
  {
    id: 'kenton.bobcat',
    countsForSet: true,
    title: '6. Bobcat Dive Site (6 tesoros)',
    zone: 'Dalton Island / Bobcat Key / Belpoint',
    subzone: 'Frente a la costa de Bobcat Key (oeste del mapa)',
    treasures: 6,
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=treasure',
    finds: 'Silbato de capitán, Hebilla de pirata, Reloj de sol de marfil, Reloj de arena naval, Astrolabio, Pirata de cerámica',
    guide: 'Lleva lancha rápida desde el oeste. 6 piezas repartidas por el arrecife. Lleva el arpón Arras Bullhead cargado (2 tiros espantan tiburones).'
  },
  {
    id: 'kenton.belpoint',
    countsForSet: true,
    title: '7. Belpoint Strait (5 tesoros)',
    zone: 'Dalton Island / Bobcat Key / Belpoint',
    subzone: 'Frente a Belpoint, junto al faro',
    treasures: 5,
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=treasure',
    finds: 'Grial de los amantes, Brazalete antiguo, Lingote antiguo, Pez dorado, Plato aviar',
    guide: 'En el estrecho de Belpoint cerca del faro. Tras completar sus encargos y la misión final "Maritime Dispute" (asaltar un carguero y rescatar a Kenton) desbloqueas el logro "This Was No Boat Accident" (15G).'
  }
];

window.GTAVI_DATA.DIVING_GUIDE = [
  {
    id: 'dive.gear',
    title: 'Traje de Buceo (Dónde recogerlo)',
    zone: 'Key Lento / Leonida Keys',
    defaultDone: false,
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=shipwreck',
    guide: '¡RECUERDA!: El traje de buceo se quita automáticamente al pisar tierra firme.\n• Puntos fijos para recogerlo: Muelle de Kenton (Key Lento), Capri o Watson Bay Marina (también en la barca de Jason / Huntress de Kenton).'
  },
  {
    id: 'dive.harpoon',
    title: 'Arpón Arras Bullhead Permanente (Jimmy el Borracho)',
    zone: 'Key Lento / Leonida Keys',
    defaultDone: false,
    mapUrl: 'https://mapgenie.io/grand-theft-auto-6/maps/leonida',
    guide: 'Única arma que funciona bajo el agua (imprescindible contra tiburones; 2 arponazos los ahuyentan).\n• Dónde conseguirlo permanente: Ve al SUROESTE de la casa de Jason en Key Lento entre las 02:00 y 04:00 AM llevando al menos 5 $ y habla con Jimmy el Borracho.'
  },
  {
    id: 'dive.maritime_dispute',
    title: 'Misión Final de Kenton: Maritime Dispute (Logro 15G)',
    zone: 'Key Lento / Leonida Keys',
    defaultDone: false,
    mapUrl: 'https://www.powerpyx.com/gta-6-maritime-dispute-stop-by-kentons-shop-walkthrough/',
    guide: 'Tras entregar los encargos de tesoros y visitar "Check in with Kenton", se activa "Maritime Dispute" (Stop by Kenton\'s Shop). Asalta el barco carguero, rescata a Kenton y desbloquearás "This Was No Boat Accident" (15G).'
  }
];

// ============================================================================
// CAZA DE BRET VOGEL (15 TARGET DECKS — EXCLUSIVO JASON)
// ============================================================================
window.GTAVI_DATA.BRET_DECKS = [
  { id: 'bret.01', num: 1, title: 'Lista #1: Adrenal Glands and Venison', zone: 'Mount Kalaga / Lummox County / Emerald Springs', animals: 'Whitetail Buck (Ciervo macho), Whitetail Doe (Cierva)', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting', guide: 'Zonas marcadas alrededor de Abandoned Concrete Plant, Kalaga River o Mount Kalaga Park. Carga ambos ciervos en una pickup. Al entregar esta lista Bret te regala el rifle Wortham W-22 para caza menor.' },
  { id: 'bret.02', num: 2, title: 'Lista #2: Hog Endocrine Glands', zone: 'Mount Kalaga / Lummox County / Emerald Springs', animals: 'Leonida Wild White Tom (Pavo blanco), Eastern Spotted Skunk (Mofeta manchada), Wild Boar (Jabalí)', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting', guide: 'Busca la mofeta DE NOCHE (usa Wortham W-22 para no arruinarla). El jabalí no se carga: acércate y hazle FOTO con la opción de entrega para que Bret lo recoja.' },
  { id: 'bret.03', num: 3, title: 'Lista #3: Cane Toad Venom Glands', zone: 'Grassrivers / Buckskin Swamp', animals: 'Cane Toad (Sapo de caña), Nutria (East Buckskin Swamp), Nile Monitor (Varano del Nilo)', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting', guide: 'Aguas poco profundas y orillas de East Buckskin Swamp. El varano puede ir nadando; sapo y nutria se ven mejor en tierra firme. Rifle ligero para mantener calidad Buena/Prístina.' },
  { id: 'bret.04', num: 4, title: 'Lista #4: Rattlesnake Venom & Armadillo Shell', zone: 'Port Gellhorn / Kelly County', animals: 'Golden Fox (Zorro dorado), Eastern Diamondback Rattlesnake (Serpiente cascabel), Nine-Banded Armadillo', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting', guide: 'Empieza por el borde de los bosques; el zorro dorado suele salir a claros abiertos. Disparo limpio a la cabeza con Focus activo.' },
  { id: 'bret.05', num: 5, title: 'Lista #5: Black Fur and Predator Glands', zone: 'Grassrivers / Buckskin Swamp', animals: 'Northern Black Coyote, Black Fox, Leonida Black Panther (Pantera negra)', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting', guide: 'Coyote y zorro en campos abiertos; la pantera negra en maleza densa. VERIFICA SIEMPRE el nombre exacto de la variante de pelaje al estudiarlos.' },
  { id: 'bret.06', num: 6, title: 'Lista #6: Crocodile Meat & Cottonmouth Glands', zone: 'Grassrivers / Buckskin Swamp', animals: 'American Crocodile, Leonida Cottonmouth Snake, Marsh Rabbit', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting', guide: 'Busca el conejo de pantano entre arbustos junto al agua. El cocodrilo es grande: abátelo de un disparo en punto débil (rojo en Focus) y FOTOGRAFÍALO para recogida de Bret.' },
  { id: 'bret.07', num: 7, title: 'Lista #7: White Fur and Feathers', zone: 'Mount Kalaga / Lummox County / Emerald Springs', animals: 'Northern Albino Raccoon (Mapache albino), Canada Goose (Ganso), North American White River Otter (Nutria blanca)', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting', guide: 'El mapache albino sale DE NOCHE. Ganso y nutria blanca junto al río en la misma zona de búsqueda.' },
  { id: 'bret.08', num: 8, title: 'Lista #8: Boar Meat and Bear Meat', zone: 'Mount Kalaga / Lummox County / Emerald Springs', animals: 'Gloriana Opossum (Zarigüeya), Spotted Wild Boar (Jabalí moteado), American Black Bear (Oso negro)', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting', guide: 'Zarigüeya DE NOCHE; jabalí moteado mezclado entre manadas de jabalíes normales. Fotografía tanto al jabalí como al oso negro para que Bret los recoja.' },
  { id: 'bret.09', num: 9, title: 'Lista #9: Turtle Shells and Iguana Genes', zone: 'Key Lento / Leonida Keys', animals: 'Gulf Coast Box Turtle, Blue Axanthic Iguana, Leonida Black Bobcat (Lince negro)', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting', guide: 'Orilla para tortuga e iguana azul; bosque/maleza cerrada para el lince negro.' },
  { id: 'bret.10', num: 10, title: 'Lista #10: Musk Glands and Gator Skin', zone: 'Grassrivers / Buckskin Swamp', animals: 'Round-Tailed Muskrat, Albino American Alligator (Caimán albino), Mosaic Mottled Duck', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting', guide: 'Zonas someras y vegetación de ribera. Fotografía al caimán albino tras abatirlo con un disparo limpio.' },
  { id: 'bret.11', num: 11, title: 'Lista #11: Iguana Glands and Turtle Meat', zone: 'Key Lento / Leonida Keys', animals: 'Super Red Iguana, Softshell Turtle, Piebald Whitetail Buck (Ciervo pío)', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting', guide: 'Bret te manda al sur. Comprueba SIEMPRE la ficha del animal antes de disparar (color rojo intenso en la iguana y manchas pías en el ciervo).' },
  { id: 'bret.12', num: 12, title: 'Lista #12: Rare Pelts and Rarer Glands', zone: 'Grassrivers / Buckskin Swamp', animals: 'Northern Silver Coyote, Soot-Spotted Cottontail Rabbit, Albino Spectacled Caiman', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting', guide: 'Última lista múltiple: asegúrate de que coincidan las 3 variantes raras exactas (un caimán o coyote normal NO sirve).' },
  { id: 'bret.13', num: 13, title: '★ Lista #13 (Único): Pantera Única', zone: 'Dalton Island / Bobcat Key / Belpoint', animals: 'Unique Panther (Belpoint Island)', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting', guide: 'Espera llamada de Bret tras la Lista 12. Ve a la zona marcada en Belpoint Island, activa Focus para rastrear huellas y usa rifle de precisión (Killtelligence SM-69 o Mediator con mira). Desbloquea logro "Fair Game" (15G).' },
  { id: 'bret.14', num: 14, title: '★ Lista #14 (Único): Coyote Único', zone: 'Belville / Waning Sands / Leonard County', animals: 'Unique Coyote (granjas al norte de Belville)', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting', guide: 'Cerca de las granjas al norte de Belville. Sigue el marcador tras la llamada de Bret y rastrea huellas con Focus.' },
  { id: 'bret.15', num: 15, title: '★ Lista #15 (Único): Zorro Blanco Único', zone: 'Mount Kalaga / Lummox County / Emerald Springs', animals: 'Unique White Fox (Howe Dairy, norte de Emerald Springs)', mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting', guide: 'Cerca de Howe Dairy en el norte de Emerald Springs. Confirma el nombre exacto del animal antes de entregarlo a Bret para completar el 15/15.' }
];

// ============================================================================
// LOS 11 ANIMALES ÚNICOS SNAPMATIC Y SECRETOS (~192.000 $ PRÍSTINOS)
// ============================================================================
window.GTAVI_DATA.SNAPMATIC_ANIMALS = [
  {
    id: 'snap_animal.crocodile',
    inBretDecks: false,
    required100: false,
    typeTag: 'Snapmatic Bret (Opcional · Desafío Legendary Hunter)',
    title: '1. Cocodrilo Único (Snapmatic · 28.250 $)',
    zone: 'Grassrivers / Buckskin Swamp',
    subzone: 'Isla al oeste de Cottonmouth Lake / SE de Wetman Bay · Arma: SM-69 · Entrega: Foto',
    payout: '16.250 $ – 28.250 $',
    weapon: 'Shrewsbury / Killtelligence SM-69',
    delivery: 'Foto para Bret',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting',
    guide: 'El animal legendario mejor pagado del juego (hasta 28.250 $ prístino).\n• Desbloqueo: Pista por mensaje de Bret (solo con Jason; NO aparece si llueve).\n• Ubicación: Ve en barco a la isla entre Wetman Bay y Cottonmouth Lake; explora las orillas de manglares desde el agua antes de bajar.\n• Aspecto: Cocodrilo enorme negro azabache con colmillos desproporcionados.\n• Tiro: Un disparo limpio a la cabeza/punto vital con SM-69 con mira → acércate y pulsa ↑ para enviar foto a Bret.'
  },
  {
    id: 'snap_animal.golf_gator',
    inBretDecks: false,
    required100: false,
    typeTag: 'Snapmatic Bret (Opcional)',
    title: '2. Caimán del Campo de Golf (Snapmatic · 25.000 $)',
    zone: 'Vice City — Bayside / Vice Beach / Islas',
    subzone: 'Leaf Links (Hoyo 4, noreste de Vice City) · Arma: SM-69 · Entrega: Foto',
    payout: '14.250 $ – 25.000 $',
    weapon: 'Shrewsbury / Killtelligence SM-69 (silenciado)',
    delivery: 'Foto para Bret',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting',
    guide: 'El 2º mejor pagado (hasta 25.000 $). El único legendario dentro de Vice City.\n• Desbloqueo: Mensaje de Bret (solo Jason, tiempo despejado).\n• Ubicación: Campo de golf Leaf Links, sigue las señales hasta el Hoyo 4 (estanque, arena y green).\n• Truco: La seguridad del golf te expulsa si sacas el arma. Ve temprano por la mañana, lleva el SM-69 con silenciador guardado hasta estar en posición, tiro limpio a la cabeza, foto rápida y huye.'
  },
  {
    id: 'snap_animal.wild_boar',
    inBretDecks: false,
    required100: false,
    typeTag: 'Snapmatic Bret (Opcional · Desafío Legendary Hunter)',
    title: '3. Jabalí Único (Snapmatic · 18.250 $)',
    zone: 'Port Gellhorn / Kelly County',
    subzone: 'Antigua estación radar en Wild Hog Point (oeste de Port Gellhorn) · Arma: SM-69 · Foto o Camioneta',
    payout: '10.500 $ – 18.250 $',
    weapon: 'Shrewsbury / Killtelligence SM-69',
    delivery: 'Foto o Camioneta',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting',
    guide: '• Desbloqueo: Mensaje de Bret (solo Jason, sin lluvia).\n• Ubicación: Matorrales embarrados justo al sur de la antena/estación radar de Wild Hog Point (al oeste de Port Gellhorn).\n• Aspecto: Pelaje rayado y crin larga; va en manada con jabalíes normales que embisten.\n• Consejo: Llega en camioneta, identifica al rayado con prismáticos/Focus y dispara a media distancia.'
  },
  {
    id: 'snap_animal.white_fox',
    linkedCheckId: 'bret.15',
    inBretDecks: true,
    required100: true,
    typeTag: '★ Obligatorio 100% (Lista #15 de Bret)',
    title: '4. Zorro Blanco Único (Lista #15 · 18.250 $)',
    zone: 'Mount Kalaga / Lummox County / Emerald Springs',
    subzone: 'Howe Dairy, norte de Emerald Springs · Arma: Mediator · Entrega: Camioneta',
    payout: '10.500 $ – 18.250 $',
    weapon: 'Hawk & Little Mediator (con mira)',
    delivery: 'Cargar en camioneta hasta Bret',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting',
    guide: 'Sincronizado con la Lista #15 de Bret (OBLIGATORIO para el 100%).\n• Ubicación: Praderas y charcas junto a la autopista cerca de Howe Dairy (norte de Emerald Springs, al este de Port Gellhorn).\n• Arma: Usa el Hawk & Little Mediator con mira (NO el SM-69 o baja calidad). Cárgalo en el maletero y entrégalo en la sala de procesado de Bret. También desbloquea la pickup Rebel de Bret.'
  },
  {
    id: 'snap_animal.coyote',
    linkedCheckId: 'bret.14',
    inBretDecks: true,
    required100: true,
    typeTag: '★ Obligatorio 100% (Lista #14 de Bret)',
    title: '5. Coyote Único (Lista #14 · 16.750 $)',
    zone: 'Belville / Waning Sands / Leonard County',
    subzone: 'Granjas al norte de Belville · Arma: Mediator · Entrega: Camioneta',
    payout: '9.500 $ – 16.750 $',
    weapon: 'Hawk & Little Mediator (con mira)',
    delivery: 'Cargar en camioneta hasta Bret',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting',
    guide: 'Sincronizado con la Lista #14 de Bret (OBLIGATORIO para el 100%).\n• Ubicación: Campos al norte de las casas grandes de Belville, junto a la zanja de agua al este.\n• Truco: Es peludo naranja-dorado y ataca nada más verte (no te deja estudiarlo mientras carga) → súbete encima de tu camioneta para estudiarlo tranquilo y abatirlo con el Mediator.'
  },
  {
    id: 'snap_animal.panther',
    linkedCheckId: 'bret.13',
    inBretDecks: true,
    required100: true,
    typeTag: '★ Obligatorio 100% (Lista #13 de Bret · Fair Game)',
    title: '6. Pantera Única Morada (Lista #13 · 15.000 $)',
    zone: 'Dalton Island / Bobcat Key / Belpoint',
    subzone: 'Belpoint Island (oeste de Capri) · Arma: SM-69 · Entrega: Foto',
    payout: '8.600 $ – 15.000 $',
    weapon: 'Shrewsbury / Killtelligence SM-69',
    delivery: 'Foto para Bret',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting',
    guide: 'Sincronizado con la Lista #13 de Bret (OBLIGATORIO para el 100% y garantiza el logro "Fair Game").\n• Ubicación: Isla de Belpoint (oeste de Capri, llegar en barco o helicóptero). Recorre la carretera central usando Focus para ver huellas.\n• Consejo: Si de día no sale, vuelve DE NOCHE. Pelaje morado con grandes colmillos; dispara desde lejos con SM-69 y envía foto.'
  },
  {
    id: 'snap_animal.swamp_gator',
    inBretDecks: false,
    required100: false,
    typeTag: 'Snapmatic Bret (Opcional · Desafío Legendary Hunter)',
    title: '7. Caimán de Pantano Único (Snapmatic · 13.750 $)',
    zone: 'Grassrivers / Buckskin Swamp',
    subzone: 'Centro de Buckskin Swamp (cabaña hundida / islotes de barro) · Arma: SM-69 · Foto',
    payout: '7.900 $ – 13.750 $',
    weapon: 'Shrewsbury / Killtelligence SM-69',
    delivery: 'Foto para Bret',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting',
    guide: '• Desbloqueo: Mensaje de Bret (solo Jason, sin lluvia).\n• Ubicación: Usa un hidrodeslizador (airboat) por los bancos de barro alrededor de la cabaña hundida en el centro de Buckskin Swamp.\n• Aspecto: Lleno de cicatrices y cubierto de lodo (se camufla entre caimanes normales; estudia cada uno con prismáticos). Dispara justo detrás de los ojos con SM-69 y envía foto.'
  },
  {
    id: 'snap_animal.black_bear',
    inBretDecks: false,
    required100: false,
    typeTag: 'Snapmatic Bret (Opcional · Desafío Legendary Hunter)',
    title: '8. Oso Negro Único (Snapmatic · 12.000 $)',
    zone: 'Vice City — Balsero / Little Cuba',
    subzone: 'Camino circular de tierra al sur de Hamlet · Arma: SM-69 · Entrega: Foto',
    payout: '6.800 $ – 12.000 $',
    weapon: 'Shrewsbury / Killtelligence SM-69',
    delivery: 'Foto para Bret',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting',
    guide: '• Desbloqueo: Mensaje de Bret (solo Jason, sin lluvia).\n• Ubicación: Bosques y claros junto al camino circular de tierra justo al sur de Hamlet.\n• Ojo: No es mucho más grande que los jabalíes de la zona; lleva una CUERDA roja al cuello y un dardo tranquilizante clavado. Mantén distancia, tiro a la cabeza con SM-69 y envía foto.'
  },
  {
    id: 'snap_animal.buck',
    inBretDecks: false,
    required100: false,
    typeTag: 'Snapmatic Bret (Opcional · Desafío Legendary Hunter)',
    title: '9. Ciervo Macho Único (Snapmatic · 11.250 $)',
    zone: 'Ambrosía / Grayson',
    subzone: 'Costa al noreste de Grayson (entre autopista y mar) · Arma: SM-69 · Foto o Camioneta',
    payout: '6.400 $ – 11.250 $',
    weapon: 'Shrewsbury / Killtelligence SM-69',
    delivery: 'Foto o Camioneta',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting',
    guide: 'Suele ser la 1ª pista Snapmatic que te manda Bret (tras la Lista #2).\n• Ubicación: Franja costera al noreste de Grayson, entre la autopista y el mar (al oeste de la tienda de Bret). Empieza por la punta de la península.\n• Aspecto: Cornamenta descomunal; embiste si te acercas. Tiro limpio a la cabeza con SM-69 (un tiro malo baja el pago de 11.250 $ a 6.400 $).'
  },
  {
    id: 'snap_animal.karkinos',
    inBretDecks: false,
    required100: false,
    typeTag: 'Secreto (Sin pista de Bret · 20.250 $)',
    title: '10. ★ Karkinos, Cangrejo Gigante (Secreto · 20.250 $)',
    zone: 'Grassrivers / Buckskin Swamp',
    subzone: 'Isla de Wetman Bay (norte de Key Lento) tras Pelican Valley Outpost · SM-69 · Foto',
    payout: '11.500 $ – 20.250 $',
    weapon: 'Shrewsbury / Killtelligence SM-69',
    delivery: 'Foto para Bret',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting',
    guide: 'Animal secreto (Bret NO manda pista, pero te paga hasta 20.250 $ al mandarle la foto!).\n1. Primero ve en barco a Pelican Valley Outpost (Gullet Marsh), activa la luz, lee el PC con clave CLEAVES y sobrevive a la emboscada QTE de Karkinos (ahí escapa).\n2. Después viaja a la isla de caza en Wetman Bay (norte de Key Lento, oeste de Cottonmouth Lake).\n3. Activa Focus al apuntar para ver su punto débil en rojo, dispárale con SM-69 y envía foto a Bret.'
  },
  {
    id: 'snap_animal.gang_panther',
    inBretDecks: false,
    required100: false,
    typeTag: 'Secreto (Sin pista de Bret · 13.000 $)',
    title: '11. ★ Pantera Negra con Collar / Gang Panther (Secreto · 13.000 $)',
    zone: 'Mount Kalaga / Lummox County / Emerald Springs',
    subzone: 'Lado sureste de Frampton Islands (extremo noreste) · SM-69 · Entrega: Barco + Camioneta',
    payout: '7.400 $ – 13.000 $',
    weapon: 'Shrewsbury / Killtelligence SM-69',
    delivery: 'Cargar en barco y camioneta hasta Bret',
    mapUrl: 'https://www.gtabase.com/gta-6/map/?feature=hunting',
    guide: '2º animal legendario secreto sin pista de Bret.\n• Ubicación: Lado sureste de las Frampton Islands (extremo noreste del mapa).\n• Aspecto: Pantera negra muy agresiva con un collar de cuentas.\n• Entrega: Llévala lista con SM-69 antes de desembarcar. Tras abatirla, NO usa foto: cárgala a tu barco, llévala a tierra firme y transpórtala en camioneta hasta la sala de Bret (13.000 $ prístina).'
  }
];
