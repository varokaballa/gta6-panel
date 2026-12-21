'use strict';

const LEONIDA_MAP_CATS = [
  { id: 'ALL', label: 'Todo', color: '#ec4899' },
  { id: 'randy', label: '🚗 Randy', color: '#f43f5e' },
  { id: 'garages', label: '🏠 Garajes', color: '#38bdf8' },
  { id: 'robberies', label: '🏦 Bancos', color: '#f59e0b' },
  { id: 'gangs', label: '💀 Bandas', color: '#ef4444' },
  { id: 'ranges_drones', label: '🎯 Tiro/Drones', color: '#a855f7' },
  { id: 'diving', label: '🤿 Buceo', color: '#06b6d4' },
  { id: 'hunting', label: '🦌 Caza', color: '#22c55e' },
  { id: 'collections', label: '🃏 Medit./Posters', color: '#14b8a6' },
  { id: 'vehicles', label: '🏎️ Coches', color: '#fb923c' },
  { id: 'weapons', label: '🔫 Armas', color: '#eab308' },
  { id: 'easter_eggs', label: '🥚 Secretos', color: '#818cf8' },
  { id: 'style_money', label: '👕 Ropa/Dinero', color: '#c084fc' },
  { id: 'custom_pin', label: '📌 Mis Pines', color: '#f472b6' }
];

const MAP_CAT_META = {
  randy: { icon: '🚗', color: '#f43f5e' },
  garages: { icon: '🏠', color: '#38bdf8' },
  robberies: { icon: '🏦', color: '#f59e0b' },
  gangs: { icon: '💀', color: '#ef4444' },
  ranges_drones: { icon: '🎯', color: '#a855f7' },
  diving: { icon: '🤿', color: '#06b6d4' },
  hunting: { icon: '🦌', color: '#22c55e' },
  collections: { icon: '🧘', color: '#14b8a6' },
  vehicles: { icon: '🏎️', color: '#fb923c' },
  weapons: { icon: '🔫', color: '#eab308' },
  easter_eggs: { icon: '🥚', color: '#818cf8' },
  style_money: { icon: '👕', color: '#c084fc' },
  custom_pin: { icon: '📌', color: '#ec4899' },
  resumen: { icon: '📌', color: '#ec4899' }
};

// 267 Verified exact in-game meter coordinates (gx, gy) on gtadb.org + MetaForge projection
const EXACT_ITEM_COORDS = {
  // === CÁMARAS ACORAZADAS / VAULTS (8/8 EXACTOS) ===
  'vault.fleeca_vcia':            [-1727, -488],
  'vault.fleeca_tequesta':        [-942, -1102],
  'vault.lombank_downtown':       [-587, -308],
  'vault.fleeca_downtown':        [-723, -174],
  'vault.lombank_ob_med':         [1651, 32],
  'vault.fleeca_ob':              [1686, 50],
  'vault.lombank_ob_high':        [1408, 356],
  'vault.shorefront_ob':          [1762, 1159],

  // === BANCOS PEQUEÑOS (14/14 EXACTOS) ===
  'bank.fleeca_key_lento':        [-2689, -6149],
  'bank.shorefront_watson':       [-5056, -3273],
  'bank.gibson':                  [-6935, 272],
  'bank.lombank_peacock':         [-1319, -1801],
  'bank.fleeca_peacock':          [-1265, -1697],
  'bank.shorefront_downtown':     [-762, -228],
  'bank.shorefront_rockridge':    [-1354, 803],
  'bank.lombank_bayside':         [-349, 1614],
  'bank.fleeca_washington':       [1502, 1814],
  'bank.lombank_ob_small':        [1748, 1317],
  'bank.fleeca_ob_small':         [1796, 511],
  'bank.shorefront_ob_small':     [1621, 233],
  'bank.druthers':                [-1393, 2802],
  'bank.shorefront_ambrosia':     [-2764, 4375],

  // === PAYDAY LOANS (7/7 EXACTOS) ===
  'loan.quick_buck_hamlet':       [-2551, -3640],
  'loan.payline_247':             [-2234, -3262],
  'loan.southside':               [-1654, -2047],
  'loan.little_cuba':             [-1299, 442],
  'loan.rockridge':               [-1152, 1012],
  'loan.quick_buck_la_perle':     [-626, 1642],
  'loan.cash_flow':               [-6404, 3913],

  // === GARAJES (16 EXACTOS) ===
  'garage.mitchell':              [-5450, 3594],
  'garage.7th_ave':               [-1407, -698],
  'garage.vela_rota':             [-6838, 20],
  'garage.persistence_rd':        [-1710, 2636],
  'garage.wyatt_motors':          [-2682, 4033],
  'garage.bonita_court':          [1509, 2056],
  'garage.atlantic_court':        [1823, 1020],
  'garage.store_n_bolt':          [-2921, 4218],
  'garage.port_gellhorn_station': [-6630, 3656],
  'garage.thompson':              [1652, 444],
  'garage.ne_15th':               [-345, 1712],
  'garage.pegassi_residences':    [-5, -1001],
  'garage.del_rio':               [-978, 1385],
  'garage.domestic_timbers':      [-1820, 445],
  'garage.scuttlebutt':           [-2326, -5699],
  'garage.paradise_ue':           [-4044, -2728],
  'garage.mcclane':               [-2346, -3425],
  'garage.southside_storage':     [-1410, -1279],

  // === MURALES 1010 (5/5 EXACTOS) ===
  'mural.privatized':             [1386, 1373],
  'mural.terms':                  [-664, 974],
  'mural.loophole':               [-1332, 746],
  'mural.extraction':             [-484, -118],
  'mural.compliance':             [-498, -472],

  // === OPERACIONES DE BANDA (40/40 EXACTOS) ===
  'gang.fishing_shacks':          [-4504, -4434],
  'gang.sunrise_rv':              [-3480, -4487],
  'gang.manatee_motel':           [-3014, -4115],
  'gang.sound4sound':             [-415, 1921],
  'gang.la_perle_trap':           [-779, 1714],
  'gang.illegal_sneaker':         [-1011, 1495],
  'gang.janjaks_garage':          [-1270, 1203],
  'gang.parlor_apts':             [-1340, 700],
  'gang.kingpin_bowling':         [-6387, 3213],
  'gang.june_warehouse':          [-6499, 3555],
  'gang.la_cascara':              [-6860, 3956],
  'gang.brooks_boatworks':        [-6555, 4336],
  'gang.stash_house':             [-6363, 4322],
  'gang.kamar_devon':             [-1687, -1968],
  'gang.southside_trap':          [-1719, -2158],
  'gang.illegal_goods_ue':        [-1710, -1814],
  'gang.m7_compound':             [-2487, -3407],
  'gang.weed_grow_m7':            [-1363, 7113],
  'gang.saber_yard':              [-1424, 182],
  'gang.casa_guardia':            [-1134, 390],
  'gang.saber_facility':          [-1543, 580],
  'gang.palmer_fishing':          [-5359, -3129],
  'gang.watson_safehouse':        [-4576, -2936],
  'gang.exotic_animals':          [-2459, -5980],
  'gang.slator_towing':           [-1433, -1343],
  'gang.chatfield_storage':       [119, 361],
  'gang.leonida_carrier':         [-2347, 693],
  'gang.cigar_import':            [-1071, 1259],
  'gang.gas_station_meth':        [-3382, 2821],
  'gang.backroom_weed':           [-6336, 3283],
  'gang.carter_mining':           [-3893, 8594],
  'gang.mill_station':            [-4948, -2546],
  'gang.industrial_weed':         [-5341, -1168],
  'gang.ocean_beach_lab':         [1808, 605],
  'gang.vespucci_mansion':        [489, 1215],
  'gang.walker_farm':             [-4717, 4150],
  'gang.farm_fix':                [-1204, 3722],
  'gang.biker_hideout':           [-2019, 3916],
  'gang.irons_building':          [-3026, 3968],
  'gang.hog_stars':               [-2770, 4062],

  // === GALERÍAS DE TIRO (12/12 EXACTOS) ===
  'range.griffin_3point':         [-2338, 1288],
  'range.griffin_hook':           [-2332, 1331],
  'range.griffin_loop':           [-2355, 1344],
  'range.griffin_maze':           [-2387, 1366],
  'range.griffin_compound':       [-2434, 1408],
  'range.griffin_freefire':       [-2301, 1244],
  'range.rodgers_market':         [-5996, 4558],
  'range.rodgers_zombie':         [-5948, 4528],
  'range.rodgers_hunting':        [-5963, 4505],
  'range.rodgers_saloon':         [-5984, 4482],
  'range.rodgers_cops':           [-5934, 4556],
  'range.rodgers_alien':          [-5943, 4608],

  // === DRONES TOP FUN (14/14 EXACTOS) ===
  'drone.hamlet':                 [-2225, -3204],
  'drone.watson_bay':             [-4039, -2922],
  'drone.capri':                  [-6465, 488],
  'drone.buckskin':               [-4219, 922],
  'drone.balsero':                [-2852, 888],
  'drone.downtown':               [112, 290],
  'drone.dalton':                 [1729, -805],
  'drone.vice_beach':             [1314, 2344],
  'drone.waning_sands':           [-310, 3582],
  'drone.ambrosia':               [-2728, 3373],
  'drone.port_gellhorn':          [-5607, 5043],
  'drone.draper':                 [-7417, 5066],
  'drone.moreau':                 [-3568, 7594],
  'drone.millport':               [-736, 6162],

  // === MEDITACIONES (10/10 EXACTOS) ===
  'med.tutorial':                 [-2347, -5514],
  'med.smooth_sand':              [-8691, 1087],
  'med.swamp':                    [-3803, 1640],
  'med.worn_stone':               [-4354, 1980],
  'med.red_rocks':                [-5181, 5090],
  'med.seaside':                  [401, 4888],
  'med.water_wheel':              [-4054, 7406],
  'med.jutting_cliff':            [-3059, 7144],
  'med.waterfall':                [-2273, 7636],
  'med.ascent':                   [-3409, 6321],

  // === POSTERS DE PLAYLISTS ÚNICAS (7/7 EXACTOS) ===
  'pl.sniper_1':                  [-938, 1295],
  'pl.sniper_2':                  [-1063, 1389],
  'pl.sniper_3':                  [-1010, 1494],
  'pl.sniper_4':                  [-684, 1202],
  'pl.vault_1':                   [-786, 490],
  'pl.vault_2':                   [-789, 475],
  'pl.vault_3':                   [-756, 488],

  // === LISTA DE RANDY (20/20 EXACTOS) ===
  'randy.pegassi_vitello':        [649, 3773],
  'randy.pegassi_infernus':       [-850, 804],
  'randy.windsor_drop':           [-533, 1441],
  'randy.pegassi_toros':          [-17, -948],
  'randy.pegassi_tempesta':       [-1974, 7040],
  'randy.grotti_itali_rsx':       [-530, 1455],
  'randy.pfister_growler':        [1971, 648],
  'randy.gauntlet_hellfire':      [-2492, -3407],
  'randy.piccia_furia':           [-1099, -2777],
  'randy.benefactor_dubsta':      [-560, 1472],
  'randy.coquette_d10':           [103, 334],
  'randy.pfister_neon':           [-1123, -1838],
  'randy.mamba_gt':               [379, 2451],
  'randy.ascot_paragon':          [-1629, 3502],
  'randy.baller_std':             [531, 1285],
  'randy.ocelot_jugular':         [-1274, 2682],
  'randy.buckingham_jubilee':     [795, 465],
  'randy.bravado_banshee':        [-1635, -1798],
  'randy.truffade_thrax':         [1624, -1515],
  'randy.zorrusso':               [2015, 119],

  // === BUCEO Y NAUFRAGIOS DE KENTON ===
  'dive.gear':                    [-2012, -5710],
  'dive.harpoon':                 [-2270, -5265],
  'dive.maritime_dispute':        [-2012, -5710],
  'kenton.ocio':                  [-495, -5275],
  'kenton.noche':                 [-2449, -5870],
  'kenton.bobcat':                [-6484, -1528],
  'kenton.belpoint':              [-7997, -482],
  'kenton.etica_laxa':            [-4475, -7428],

  // === VEHÍCULOS EXCLUSIVOS (20/22 EXACTOS) ===
  'veh.thrax_node':               [818, 434],
  'veh.black_widow_emerus':       [501, 1217],
  'veh.status_rsx':               [-6564, 2056],
  'veh.dante_vitello':            [599, 376],
  'veh.dragon_gate_furia':        [2023, 1579],
  'veh.gold_rope_infernus':       [-2742, 4554],
  'veh.burnished_alvino':         [833, 469],
  'veh.emilio_lectro':            [-1101, 724],
  'veh.atlantic_volatus':         [-1865, 7261],
  'veh.utility_trunks':           [-6653, 42],
  'veh.coquette_olvido':          [-1005, 1338],
  'veh.ff_penumbra':              [528, 1282],
  'veh.ff_charger_rt':            [-5554, 6828],
  'veh.ff_skyline':               [-6739, 2497],
  'veh.ff_daytona':               [-2579, 4239],
  'veh.ff_challenger':            [-2777, 4065],
  'veh.ff_vamos':                 [-6873, 273],
  'veh.beer_monster':             [-3855, 4978],
  'veh.raul_tempesta':            [-2502, 763],
  'veh.vanessa_growler':          [-986, 1377],
  'veh.cheetah_1010':             [-1410, -1274],

  // === ARMAS ÚNICAS Y TIENDAS (22/26 EXACTOS) ===
  'wpn.donnie_revolver':          [-2676, -6059],
  'wpn.francisco_lmg':            [-2383, -775],
  'wpn.cpd_moreland':             [-6935, 195],
  'wpn.mangrove_rifle':           [-3295, -5102],
  'wpn.cold_war_556':             [-5706, -1624],
  'wpn.explorers_knife':          [-4571, 2724],
  'wpn.low_point_nipper':         [-1299, 442],
  'wpn.cursed_knife':             [897, 6339],
  'wpn.killtelligence':           [-2801, 7395],
  'wpn.martha_1922':              [-3559, 8157],
  'wpn.lyle_revolver':            [-4012, 8299],
  'wpn.store_backdoor_hobo':      [-1131, 1334],
  'wpn.store_spangled_vatra':     [-1717, 437],
  'wpn.store_woodhatch_longshot': [-6767, -85],
  'wpn.store_star_spangled_556':  [-1793, -2456],
  'wpn.store_little_cuba_hind':   [-1216, 150],
  'wpn.store_dazzler_dq9':        [-269, 1860],
  'wpn.store_honky_tonk':         [-1793, -2456],
  'wpn.store_firebreak_sm69':     [-3171, 6975],
  'wpn.crabshack_smg':            [-3974, -4081],
  'wpn.sm69_radio_tower':         [-2651, -6034],
  'wpn.conspiracist_type9':       [-2408, 1185],

  // === EASTER EGGS Y SECRETOS (31/34 EXACTOS) ===
  'egg.alien':                    [-5630, 3602],
  'egg.hell_circles':             [-6351, 4380],
  'egg.mushrooms':                [-1397, 7035],
  'egg.noflushers':               [-1254, -4532],
  'egg.kyle_strawberry':          [-5339, 3508],
  'egg.rumba':                    [207, 5281],
  'egg.shirley_rum':              [-2298, -5534],
  'egg.vc_portal':                [-1584, -3589],
  'egg.skunk_ape':                [-2965, -3786],
  'egg.hyde_island':              [-2756, 8831],
  'egg.hurricane':                [-3078, -4000],
  'egg.scarface':                 [1926, 414],
  'egg.karkinos':                 [-3973, -4094],
  'egg.cool_dog':                 [-3085, -5778],
  'egg.lighthouse_ghost':         [674, 6342],
  'egg.marbelle_hotel':           [-651, 698],
  'egg.ghost_lady':               [-2794, 7657],
  'egg.vault_radio':              [-786, 490],
  'egg.fountain_youth':           [-6836, -65],
  'egg.radio_egg':                [-2540, -2350],
  'egg.dexter':                   [1424, 2198],
  'egg.arthur_hat':               [-6535, 3782],
  'egg.belville_sa':              [-1502, 2974],
  'egg.horse_monument':           [-4990, 5127],
  'egg.talking_parrot':           [-2479, -5968],
  'egg.vercetti_estate':          [906, 661],
  'egg.mile_zero_base':           [-6957, -7104],
  'egg.strip_clubs_3':            [-671, 468],
  'egg.zombie_minigame':          [-2354, -5532],

  // === LOS 11 ANIMALES ÚNICOS SNAPMATIC Y SECRETOS ===
  'snap_animal.crocodile':        [-3821, -4769],
  'snap_animal.golf_gator':       [745, 2480],
  'snap_animal.wild_boar':        [-7525, 3399],
  'bret.15':                      [-4648, 2747],
  'bret.14':                      [-1559, 3729],
  'bret.13':                      [-8523, -398],
  'snap_animal.swamp_gator':      [-3827, 1401],
  'snap_animal.black_bear':       [-3019, -3640],
  'snap_animal.buck':             [-4721, 7385],
  'snap_animal.karkinos':         [-4451, -4569],
  'snap_animal.gang_panther':     [-1620, 7790],

  // === COORDENADAS EXACTAS AÑADIDAS DESDE METAFORGE ===
  'bank.big_lombank_downtown':   [-585, -310],
  'bank.big_lombank_ob_high':    [1409, 357],
  'bank.big_fleeca_vcia':        [-1729, -485],
  'bank.big_fleeca_downtown':    [-725, -173],
  'bank.big_shorefront_ob':      [1767, 1149],
  'bank.big_fleeca_ob':          [1685, 54],
  'bank.big_lombank_ob_med':     [1651, 34],
  'bank.big_fleeca_tequesta':    [-944, -1100],
  'garage.diablo_roofing':       [-1364, -375],
  'garage.shore_court_pre':      [1952, 865],
  'garage.crosstown_gtaplus':    [-670, 1388],
  'kenton.noche':                [-2639, -7157],
  'kenton.cinco_torres':         [-2576, -6807],
  'kenton.lujuriosa':            [-2780, -6902],
  'kenton.santa_sierra':         [-1873, -7016],
  'kenton.etica_laxa':           [-3242, -7501],
  'veh.yago_elegy':              [-1145, 1365],
  'wpn.monty_1922':              [422, 1438],
  'wpn.gil_kalinga':             [-345, 1670],
  'wpn.furry_smg':               [775, 1376],
  'wpn.raul_1922':               [-336, 1675],
  'egg.iguanas':                 [-6026, 3785],
  'egg.merman':                  [-3934, -5459]
};

const SUBZONE_COORDS = [
  ['starfish island', [762, 479]],
  ['washington island', [1459, 1915]],
  ['washington beach', [1841, 1927]],
  ['ocean beach', [1730, 845]],
  ['vice beach', [1716, 1043]],
  ['vespucci island', [509, 1250]],
  ['vcia', [-2152, -593]],
  ['port vice city', [323, -468]],
  ['bayside', [-380, 1027]],
  ['la perle', [-943, 1486]],
  ['auntie', [-943, 1486]],
  ['downtown', [-660, -147]],
  ['tequesta', [-849, -1046]],
  ['catalan', [-370, -1614]],
  ['east hamlet', [-2546, -3326]],
  ['hamlet', [-2666, -3240]],
  ['boone speedway', [-3097, -3362]],
  ['southside', [-1746, -2080]],
  ['salton', [-1450, -900]],
  ['balsero', [-2318, 563]],
  ['little cuba', [-1182, 102]],
  ['rockridge', [-1246, 819]],
  ['crosstown', [-646, 1176]],
  ['stockyard', [-352, 1785]],
  ['goose key', [-6584, -6403]],
  ['mile zero', [-6957, -7104]],
  ['southwind', [-6332, -6397]],
  ['key lento', [-2438, -5856]],
  ['gellhorn international raceway', [-6564, 2056]],
  ['mud club', [-4007, 4756]],
  ['starlet motel', [-5317, 3476]],
  ['port gellhorn', [-6477, 3787]],
  ['allied crystal', [-2889, 3657]],
  ['ambrosía', [-2957, 4071]],
  ['ambrosia', [-2957, 4071]],
  ['grayson', [-5649, 6789]],
  ['waning sands', [23, 3667]],
  ['belville', [-1329, 2873]],
  ['gullet marsh', [-3736, -3098]],
  ['watson bay', [-4990, -3285]],
  ['capri', [-6849, 193]],
  ['grassrivers', [-3078, -4000]],
  ['buckskin', [-3803, 1640]],
  ['emerald springs', [-4354, 1980]],
  ['mount kalaga', [-3234, 7371]],
  ['lummox', [-3162, 6980]],
  ['dalton island', [1819, -918]],
  ['bobcat key', [-6484, -1528]],
  ['belpoint', [-7997, -482]]
];

const ZONE_COORDS = {
  'Vice City — Ocean Beach': [1730, 845],
  'Vice City — Downtown': [-660, -147],
  'Vice City — La Perle': [-943, 1486],
  'Vice City — Salton / Southside': [-1580, -1580],
  'Vice City — Balsero / Little Cuba': [-1740, 320],
  'Vice City — Rockridge / Crosstown / Stockyard': [-840, 1140],
  'Vice City — Bayside / Vice Beach / Islas': [1120, 1160],
  'Key Lento / Leonida Keys': [-2438, -5856],
  'Port Gellhorn / Kelly County': [-6320, 3450],
  'Ambrosía / Grayson': [-2950, 4120],
  'Belville / Waning Sands / Leonard County': [-680, 3360],
  'Capri / Watson Bay / Mariana County': [-5820, -1480],
  'Grassrivers / Buckskin Swamp': [-3350, -3450],
  'Mount Kalaga / Lummox County / Emerald Springs': [-3380, 6650],
  'Dalton Island / Bobcat Key / Belpoint': [1819, -918]
};

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function resolveItemCoords(item) {
  if (!item || item.zone === 'Todo Leonida (Múltiples Zonas)') return null;
  if (EXACT_ITEM_COORDS[item.id]) {
    return { coords: EXACT_ITEM_COORDS[item.id], exact: true };
  }
  const hay = `${item.title || ''} ${item.subzone || ''}`.toLowerCase();
  let base = null;
  let spread = 55;
  for (const [kw, xy] of SUBZONE_COORDS) {
    if (hay.includes(kw)) { base = xy; spread = 45; break; }
  }
  if (!base) {
    base = ZONE_COORDS[item.zone] || null;
    spread = item.tab === 'hunting' ? 140 : 75;
  }
  if (!base) return null;
  // Tight deterministic offset ONLY for biome / approximate zone items (never throws pins into ocean/wrong district)
  const h = hashString(item.id);
  const angle = (h % 360) * (Math.PI / 180);
  const radius = (0.35 + ((h >>> 9) % 65) / 100) * spread;
  return {
    coords: [Math.round(base[0] + Math.cos(angle) * radius), Math.round(base[1] + Math.sin(angle) * radius)],
    exact: false
  };
}

// 60 FPS Native Tile Engine for gtadb.org CC BY 4.0 real HD Leonida tiles
// Multi-CDN failover: raw.githubusercontent.com primero (evita HTTP 403 de jsDelivr) + mirrors automáticos
const HD_TILE_BASES = [
  'https://raw.githubusercontent.com/rolux/gtadb.org/master/maps/tiles/6/day',
  'https://fastly.jsdelivr.net/gh/rolux/gtadb.org@master/maps/tiles/6/day',
  'https://gcore.jsdelivr.net/gh/rolux/gtadb.org@master/maps/tiles/6/day',
  'https://cdn.jsdelivr.net/gh/rolux/gtadb.org@master/maps/tiles/6/day'
];
const HD_TILE_BASE = HD_TILE_BASES[0];
const HD_JUMPS = {
  all: { cx: -2400, cy: 100, z: 0.95 },
  vc: { cx: -120, cy: 480, z: 2.35 },
  keys: { cx: -4100, cy: -5850, z: 2.05 },
  gellhorn: { cx: -5150, cy: 3350, z: 1.9 },
  kalaga: { cx: -3250, cy: 6150, z: 1.85 }
};
// Verified Leonida map place labels (exact real in-game coordinates from gtadb.org CC BY 4.0)
// Format: [name, gx, gy, kind ('city'|'county'|'water'|'district'|'poi'), minZ, maxZ]
const HD_MAP_LABELS = [
  // Tier 1: Major Cities & Macro Regions (visible from full-island zoom)
  ['Vice City', -980, 350, 'city', 0.4, 2.05],
  ['Vice Beach', 1800, 1220, 'city', 0.4, 2.05],
  ['Port Gellhorn', -6402, 3766, 'city', 0.4, 3.3],
  ['Ambrosia', -2774, 4130, 'city', 0.4, 3.3],
  ['Mount Kalaga', -3445, 6425, 'city', 0.4, 3.6],
  ['Grassrivers', -3350, -4050, 'city', 0.4, 3.2],
  ['Leonida Keys', -4100, -6450, 'city', 0.4, 2.3],
  ['Capri', -6790, 197, 'city', 0.4, 3.6],
  ['Hamlet', -2588, -3319, 'city', 0.55, 3.6],
  ['Waning Sands', -136, 4029, 'city', 0.55, 3.6],
  ['Watson Bay', -4943, -3180, 'city', 0.55, 3.6],
  ['Key Lento', -2473, -5810, 'city', 0.65, 3.8],
  ['Mile Zero', -6956, -6403, 'city', 0.65, 3.8],
  // Tier 1b: Counties & Major Bodies of Water
  ['Kelly County', -4839, 3590, 'county', 0.4, 2.25],
  ['Lummox County', -3172, 7450, 'county', 0.4, 2.25],
  ['Leonard County', -1568, 3270, 'county', 0.4, 2.25],
  ['Mariana County', -4102, -2650, 'county', 0.4, 2.25],
  ['Lake Leonida', -1950, 4700, 'water', 0.4, 2.8],
  ['Gulf of Leonida', -8600, 1600, 'water', 0.4, 2.5],
  ['Atlantic Ocean', 3200, 1400, 'water', 0.4, 2.5],
  ['Leonida Straits', -2282, -8150, 'water', 0.4, 2.5],
  ['Peregrine Bay', -1852, -3539, 'water', 0.85, 2.9],
  // Tier 2: Vice City & Vice Beach Districts / Islands
  ['Ocean Beach', 1762, 604, 'district', 1.45, 5.1],
  ['Washington Beach', 1838, 1951, 'district', 1.45, 5.1],
  ['North Beaches', 1150, 3350, 'district', 1.35, 5.1],
  ['Downtown', -642, -189, 'district', 1.5, 5.1],
  ['Little Cuba', -1189, 171, 'district', 1.55, 5.1],
  ['Crosstown', -657, 1192, 'district', 1.65, 5.1],
  ['La Perle', -976, 1498, 'district', 1.65, 5.1],
  ['Rockridge', -1295, 890, 'district', 1.75, 5.1],
  ['Bayside', -417, 943, 'district', 1.8, 5.1],
  ['Shoreline', -301, 95, 'district', 1.8, 5.1],
  ['Stockyard', -366, 1809, 'district', 1.75, 5.1],
  ['Vice Decor District', -187, 2136, 'district', 1.75, 5.1],
  ['Salton', -1517, -287, 'district', 1.75, 5.1],
  ['Tequesta', -911, -1074, 'district', 1.65, 5.1],
  ['Tequesta Retreat', -188, -1021, 'district', 1.95, 5.1],
  ['Peacock Bay', -1269, -1791, 'district', 1.6, 5.1],
  ['Southside', -1754, -2064, 'district', 1.6, 5.1],
  ['Balsero', -2102, 464, 'district', 1.7, 5.1],
  ['Tisha-Wocka', -2778, 764, 'district', 1.65, 5.1],
  ['Starfish Island', 665, 434, 'district', 1.5, 5.1],
  ['Rialto Islands', 491, 1245, 'district', 1.6, 5.1],
  ['Port Vice City', 391, -487, 'district', 1.5, 5.1],
  ['Vice City Intl. Airport', -2318, -764, 'district', 1.25, 5.1],
  ['Leaf Links', 750, 2440, 'district', 1.55, 5.1],
  ['Catalan Key', -39, -1753, 'district', 1.65, 5.1],
  ['Gloriana Key', 597, -1837, 'district', 1.65, 5.1],
  ['Dalton Island', 1819, -1331, 'district', 1.55, 5.1],
  ['Fisher Island', 1583, -1517, 'district', 2.0, 5.1],
  // Tier 2b: Towns, Keys & Iconic Hubs across Leonida
  ['Belville', -1319, 2884, 'district', 1.3, 5.1],
  ['Sundown', -841, 4308, 'district', 1.45, 5.1],
  ['Millport', -1113, 6439, 'district', 1.25, 5.1],
  ['Redhill', -3809, 7453, 'district', 1.35, 5.1],
  ['Moreau', -3915, 7954, 'district', 1.45, 5.1],
  ['Yorktown', -5766, 6641, 'district', 1.3, 5.1],
  ['Frampton Islands', -1888, 7998, 'district', 1.45, 5.1],
  ['Little Hardin Island', 664, 6335, 'district', 1.4, 5.1],
  ['Emerald Springs', -3998, 2140, 'district', 1.3, 5.1],
  ['Buckskin', -4145, 1007, 'district', 1.35, 5.1],
  ['Bluegrass', -2671, -2197, 'district', 1.45, 5.1],
  ['Belpoint', -8264, -929, 'district', 1.3, 5.1],
  ['Draper Island', -7339, 4984, 'district', 1.45, 5.1],
  ['Southwind', -6387, -6392, 'district', 1.45, 5.1],
  ['Goose Key', -6340, -6529, 'district', 1.9, 5.1],
  ['Abismo Key', -4919, -7330, 'district', 1.45, 5.1],
  ['Maroon Key', -4432, -6827, 'district', 1.55, 5.1],
  ['Bobcat Key', -6547, -2396, 'district', 1.45, 5.1],
  ['Gellhorn Intl. Raceway', -6733, 2240, 'district', 1.35, 5.1],
  ['Ambrosia Raceway', -2997, 4735, 'district', 1.55, 5.1],
  ['Allied Crystal', -2831, 3935, 'district', 1.75, 5.1],
  ['Watson Bay Airport', -5911, -2472, 'district', 1.45, 5.1],
  ['Leonida State Prison', -5056, 1831, 'district', 1.4, 5.1],
  ['Thrillbilly Mud Club', -4007, 4756, 'district', 1.55, 5.1],
  ['Hoffman Observatory', -4441, 5342, 'district', 1.65, 5.1],
  ['Starlet Motel', -5314, 3513, 'district', 1.95, 5.1],
  ['Vice City Casino', -173, 3109, 'district', 1.7, 5.1],
  ['Evergreen Mall', -334, 4052, 'district', 1.85, 5.1],
  ['Vice Beach Marina', 1357, -112, 'district', 1.95, 5.1],
  ["Brian's Boat Works", -2555, -5860, 'district', 2.05, 5.1],
  // Tier 3: Highways, Stadiums & Mini-Islands (high zoom)
  ['Route 1', -3006, -6520, 'poi', 2.2, 5.1],
  ['Interstate 404', -6367, 3589, 'poi', 2.3, 5.1],
  ['Moonstone Hwy', -6069, 4397, 'poi', 2.3, 5.1],
  ['Historic Route 628', -5258, 3533, 'poi', 2.4, 5.1],
  ['Route 32', -3939, 4725, 'poi', 2.35, 5.1],
  ['Route 61', -2591, -3572, 'poi', 2.35, 5.1],
  ['Capri Jackals Stadium', -6409, -211, 'poi', 2.25, 5.1],
  ['Aqua Stadium', 594, -1839, 'poi', 2.35, 5.1],
  ['Courtland Park Stadium', -264, -1909, 'poi', 2.35, 5.1],
  ['King Gator Golf', -3883, 709, 'poi', 2.25, 5.1],
  ['Salton Memorial Island', 793, 931, 'poi', 2.3, 5.1],
  ['Ferry Island', 680, 33, 'poi', 2.3, 5.1]
];
const hdCam = { cx: -2400, cy: 100, z: 0.95 };
const hdTileCache = new Map();
let hdPinsData = [];
let hdEventsBound = false;
let hdRafPending = false;

// ------------------------------------------------------------------------
// METAFORGE 9,660-PIN STATIC INTEGRATION (60 FPS Canvas + 162 Subcategories)
// ------------------------------------------------------------------------
const MF_DATA = (typeof window !== 'undefined' && window.GTAVI_MF_DATA) ? window.GTAVI_MF_DATA : null;
const MF_CATS = MF_DATA ? MF_DATA.cats : [];
const MF_SUBS = MF_DATA ? MF_DATA.subs : [];
const MF_PINS = MF_DATA ? MF_DATA.pins : [];
const MF_PANEL_TO_MF = MF_DATA ? (MF_DATA.panelToMf || {}) : {};
const MF_TO_PANEL = {};
const MF_PIN_BY_HEX = new Map();
const MF_SUB_BY_KEY = new Map();
const MF_SUB_BY_SHORT = new Map();

if (MF_DATA) {
  if (!MF_PANEL_TO_MF['kenton.noche']) MF_PANEL_TO_MF['kenton.noche'] = 'a2a8b0e9ea9b46d2a08ccae397e50c32';
  if (!MF_PANEL_TO_MF['kenton.etica_laxa']) MF_PANEL_TO_MF['kenton.etica_laxa'] = '64453b2d2d16456d944a431284ed8246';
  for (const [panelId, hex] of Object.entries(MF_PANEL_TO_MF)) {
    if (hex && !MF_TO_PANEL[hex]) MF_TO_PANEL[hex] = panelId;
  }
  for (let i = 0; i < MF_PINS.length; i++) {
    MF_PIN_BY_HEX.set(MF_PINS[i][0], i);
  }
  for (let i = 0; i < MF_SUBS.length; i++) {
    const subKey = MF_SUBS[i][1];
    MF_SUB_BY_KEY.set(subKey, i);
    const shortKey = subKey.includes('|') ? subKey.split('|')[1] : subKey;
    if (!MF_SUB_BY_SHORT.has(shortKey)) MF_SUB_BY_SHORT.set(shortKey, []);
    MF_SUB_BY_SHORT.get(shortKey).push(i);
  }
}

function fmtMfUuid(hex32) {
  if (!hex32 || hex32.length !== 32 || hex32.includes('-')) return hex32 || '';
  return `${hex32.slice(0, 8)}-${hex32.slice(8, 12)}-${hex32.slice(12, 16)}-${hex32.slice(16, 20)}-${hex32.slice(20)}`;
}
function getMfMarkerUrl(hex32) {
  return `https://metaforge.app/gta-6/map/leonida?markerID=${encodeURIComponent(fmtMfUuid(hex32))}`;
}
function getPanelMfHex(itemId) {
  if (!itemId) return '';
  if (MF_PANEL_TO_MF[itemId]) return MF_PANEL_TO_MF[itemId];
  if (itemId.startsWith('bank.big_') && MF_PANEL_TO_MF['vault.' + itemId.slice(9)]) {
    return MF_PANEL_TO_MF['vault.' + itemId.slice(9)];
  }
  if (itemId.startsWith('vault.') && MF_PANEL_TO_MF['bank.big_' + itemId.slice(6)]) {
    return MF_PANEL_TO_MF['bank.big_' + itemId.slice(6)];
  }
  return '';
}

// ------------------------------------------------------------------------
// METAFORGE VISUAL MEDIA LAYER (CDN Images, Stats, Safe Codes, Blip Icons)
// ------------------------------------------------------------------------
const MF_MEDIA = (typeof window !== 'undefined' && window.GTAVI_MF_MEDIA) ? window.GTAVI_MF_MEDIA : null;
const MF_IMG_BASE = (MF_MEDIA && MF_MEDIA.imgBase) ? MF_MEDIA.imgBase : 'https://static.metaforge.app/gta-6/';
const MF_SUB_ART = (MF_MEDIA && MF_MEDIA.subArt) ? MF_MEDIA.subArt : {};
const MF_ENTITIES = (MF_MEDIA && MF_MEDIA.entities) ? MF_MEDIA.entities : [];
const MF_PIN_ENTITY = (MF_MEDIA && MF_MEDIA.pinEntity) ? MF_MEDIA.pinEntity : {};
const MF_PIN_CODES = (MF_MEDIA && MF_MEDIA.pinCodes) ? MF_MEDIA.pinCodes : {};
const MF_EXTRA_CODES = (MF_MEDIA && MF_MEDIA.extraCodes) ? MF_MEDIA.extraCodes : [];
const MF_PANEL_MEDIA = (MF_MEDIA && MF_MEDIA.panelMedia) ? MF_MEDIA.panelMedia : {};
const MF_ENTITY_TO_PIN = new Map();
if (MF_DATA && MF_MEDIA) {
  for (const [hex, eIdx] of Object.entries(MF_PIN_ENTITY)) {
    if (!MF_ENTITY_TO_PIN.has(eIdx)) {
      MF_ENTITY_TO_PIN.set(eIdx, hex);
    } else {
      const pIdx = MF_PIN_BY_HEX.get(hex);
      const sub = (pIdx !== undefined && MF_PINS[pIdx]) ? MF_SUBS[MF_PINS[pIdx][3]] : null;
      const sk = sub ? (sub[1] || '') : '';
      if (sk.includes('standout-vehicle') || sk.includes('unique-weapon')) {
        MF_ENTITY_TO_PIN.set(eIdx, hex);
      }
    }
  }
}
const MF_BLIP_IMGS = new Map();

function getMfImgUrl(rel) {
  if (!rel || typeof rel !== 'string') return '';
  return rel.startsWith('http') ? rel : (MF_IMG_BASE + rel.replace(/^\/+/, ''));
}

function getOrLoadMfBlip(url) {
  if (!url) return null;
  let rec = MF_BLIP_IMGS.get(url);
  if (rec) return rec;
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.referrerPolicy = 'no-referrer';
  img.onload = () => { scheduleHdDraw(); };
  img.onerror = () => {};
  img.src = url;
  MF_BLIP_IMGS.set(url, img);
  return img;
}

function getMfSubArtEntry(subIdx) {
  if (subIdx === undefined || subIdx < 0 || !MF_SUBS[subIdx]) return null;
  const fullKey = MF_SUBS[subIdx][1] || '';
  const shortKey = fullKey.includes('|') ? fullKey.split('|')[1] : fullKey;
  const entry = MF_SUB_ART[fullKey] || MF_SUB_ART[shortKey];
  if (!entry || !entry[0]) return null;
  return { imgUrl: getMfImgUrl(entry[0]), shape: entry[1] || 'blip', kind: '', desc: '', meta: {} };
}

function getMfCanvasBlipUrl(hex32, subIdx) {
  const entIdx = MF_PIN_ENTITY[hex32];
  if (entIdx !== undefined && MF_ENTITIES[entIdx]) {
    const ent = MF_ENTITIES[entIdx];
    if (ent[1] === 'g' && ent[0]) return getMfImgUrl(ent[0]);
  }
  const sa = getMfSubArtEntry(subIdx);
  if (sa && sa.imgUrl) return sa.imgUrl;
  if (entIdx !== undefined && MF_ENTITIES[entIdx] && MF_ENTITIES[entIdx][0]) {
    return getMfImgUrl(MF_ENTITIES[entIdx][0]);
  }
  return '';
}

function getMfHoverThumbUrl(hex32, subIdx) {
  const entIdx = MF_PIN_ENTITY[hex32];
  if (entIdx !== undefined && MF_ENTITIES[entIdx] && MF_ENTITIES[entIdx][0]) {
    return getMfImgUrl(MF_ENTITIES[entIdx][0]);
  }
  const pid = MF_TO_PANEL[hex32];
  if (pid) {
    const pv = getPanelItemVisual(pid);
    if (pv && pv.imgUrl) return pv.imgUrl;
  }
  const sa = getMfSubArtEntry(subIdx);
  return sa ? sa.imgUrl : '';
}

function getPanelItemVisual(itemId) {
  if (!itemId || !MF_MEDIA) return null;
  let entry = MF_PANEL_MEDIA[itemId];
  if (!entry && itemId.startsWith('bank.big_')) entry = MF_PANEL_MEDIA['vault.' + itemId.slice(9)];
  if (!entry && itemId.startsWith('vault.')) entry = MF_PANEL_MEDIA['bank.big_' + itemId.slice(6)];
  if (!entry) return null;
  const rel = entry[0] || '';
  const shape = entry[1] || 'wide';
  const entIdx = entry[2];
  const ent = (typeof entIdx === 'number' && entIdx >= 0 && MF_ENTITIES[entIdx]) ? MF_ENTITIES[entIdx] : null;
  return {
    imgUrl: getMfImgUrl(rel || (ent ? ent[0] : '')),
    shape,
    kind: ent ? (ent[1] || '') : '',
    desc: ent ? (ent[2] || '') : '',
    meta: ent ? (ent[3] || {}) : {}
  };
}

function getMfPinRichVisual(hex32, subIdx) {
  const sa = getMfSubArtEntry(subIdx);
  const entIdx = MF_PIN_ENTITY[hex32];
  if (entIdx !== undefined && MF_ENTITIES[entIdx]) {
    const ent = MF_ENTITIES[entIdx];
    const shape = ent[0] ? (ent[1] === 'g' ? 'square' : 'wide') : (sa ? sa.shape : 'blip');
    return {
      imgUrl: getMfImgUrl(ent[0]) || (sa ? sa.imgUrl : ''),
      shape,
      kind: ent[1] || '',
      desc: ent[2] || '',
      meta: ent[3] || {}
    };
  }
  const pid = MF_TO_PANEL[hex32];
  if (pid) {
    const pv = getPanelItemVisual(pid);
    if (pv) return pv;
  }
  return sa;
}

function renderStatBarHtml(label, val, max = 10) {
  const n = Number(val);
  if (!isFinite(n)) return '';
  const pct = Math.max(0, Math.min(100, Math.round((n / max) * 100)));
  return `
    <div>
      <div class="flex items-center justify-between text-[10px] leading-none mb-1">
        <span class="text-slate-300">${esc(label)}</span>
        <span class="font-mono font-semibold text-white">${esc(Number.isInteger(n) ? String(n) : n.toFixed(1))}</span>
      </div>
      <div class="mf-stat-bar"><div class="mf-stat-fill" style="width:${pct}%"></div></div>
    </div>
  `;
}

function renderPopupRichHtml(vis, codeInfo, title, mfUrl, opts = {}) {
  const parts = [];
  if (vis && vis.imgUrl && (vis.shape === 'wide' || vis.shape === 'photo')) {
    parts.push(`
      <button type="button" class="hd-popup-hero-btn" data-zoom-img="${esc(vis.imgUrl)}"
        data-zoom-title="${esc(title)}" data-zoom-mf="${esc(mfUrl || '')}" title="Pulsa para ampliar imagen">
        <img src="${esc(vis.imgUrl)}" alt="${esc(title)}" width="320" height="180" loading="lazy" decoding="async" class="hd-popup-hero" referrerpolicy="no-referrer" crossorigin="anonymous" onerror="this.parentElement.remove()" />
        <span class="hd-popup-hero-zoom">🔍 Ampliar</span>
      </button>
    `);
  }

  if (codeInfo && codeInfo[0]) {
    const rawCode = String(codeInfo[0]);
    const noteTxt = String(codeInfo[1] || '');
    const locTxt = String(codeInfo[2] || '');
    const directCopy = /^[0-9#*]{3,12}$/.test(rawCode) ? rawCode : '';
    const noteDigits = !directCopy ? ((noteTxt.match(/\b\d{4,6}\b/) || [])[0] || '') : '';
    const copyVal = directCopy || noteDigits;
    parts.push(`
      <div class="p-2 rounded-lg border border-amber-400/50 bg-amber-950/35 text-xs space-y-1">
        <div class="flex items-center justify-between gap-2">
          <div class="font-mono font-bold text-amber-300">🔑 Código: ${esc(rawCode)}</div>
          ${copyVal ? `
            <button type="button" data-copy-code="${esc(copyVal)}"
              class="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400/50 text-amber-200 hover:bg-amber-500/35 font-mono text-[11px] font-semibold cursor-pointer">
              📋 Copiar ${esc(copyVal)}
            </button>
          ` : ''}
        </div>
        ${(noteTxt || locTxt) ? `<div class="text-[11px] text-amber-100/85 leading-snug">${esc(locTxt ? (noteTxt ? `${locTxt} — ${noteTxt}` : locTxt) : noteTxt)}</div>` : ''}
      </div>
    `);
  }

  const meta = (vis && vis.meta) ? vis.meta : {};
  const kind = (vis && vis.kind) ? vis.kind : '';
  if (!opts.omitDesc && vis && vis.desc) {
    parts.push(`<p class="text-xs text-slate-300 leading-relaxed">${esc(vis.desc)}</p>`);
  }

  if (kind === 'v') {
    const bars = [
      renderStatBarHtml('Velocidad', meta.spd),
      renderStatBarHtml('Aceleración', meta.acc),
      renderStatBarHtml('Manejo', meta.hnd),
      renderStatBarHtml('Resistencia', meta.str)
    ].filter(Boolean).join('');
    if (bars) parts.push(`<div class="grid grid-cols-2 gap-x-3 gap-y-1.5 p-2 rounded-lg bg-slate-900/75 border border-slate-700/70">${bars}</div>`);
    const tags = [];
    if (meta.cat) tags.push(`🏎️ ${meta.cat}`);
    if (meta.sell) tags.push(`💵 Venta: $${Number(meta.sell).toLocaleString('es-ES')}`);
    if (meta.reg) tags.push(`🧾 Reg: $${Number(meta.reg).toLocaleString('es-ES')}`);
    if (meta.trk) tags.push(`📡 Tracker: ${meta.trk}`);
    if (meta.sec) tags.push(`🔐 Seg: ${meta.sec}`);
    if (meta.access) tags.push(`🚪 ${meta.access}`);
    if (meta.loc && !opts.omitDesc) tags.push(`📍 ${meta.loc}`);
    if (tags.length) {
      parts.push(`<div class="flex flex-wrap gap-1">${tags.map(t => `<span class="pill pill-muted">${esc(t)}</span>`).join('')}</div>`);
    }
  } else if (kind === 'w') {
    const bars = [
      renderStatBarHtml('Daño', meta.dmg),
      renderStatBarHtml('Precisión', meta.acc),
      renderStatBarHtml('Manejo', meta.hnd),
      renderStatBarHtml('Alcance', meta.rng)
    ].filter(Boolean).join('');
    if (bars) parts.push(`<div class="grid grid-cols-2 gap-x-3 gap-y-1.5 p-2 rounded-lg bg-slate-900/75 border border-slate-700/70">${bars}</div>`);
    const tags = [];
    if (meta.cls) tags.push(`🔫 ${meta.cls}`);
    if (meta.cal) tags.push(`• ${meta.cal}`);
    if (meta.loc && !opts.omitDesc) tags.push(`📍 ${meta.loc}`);
    if (tags.length) {
      parts.push(`<div class="flex flex-wrap gap-1">${tags.map(t => `<span class="pill pill-muted">${esc(t)}</span>`).join('')}</div>`);
    }
  } else if (kind === 'g') {
    const tags = [];
    if (meta.gang) tags.push(`⚔️ ${meta.gang}`);
    if (meta.sec) tags.push(`🛡️ Seg: ${meta.sec}`);
    if (meta.take) tags.push(`💰 Botín: ${meta.take}`);
    if (tags.length) {
      parts.push(`<div class="flex flex-wrap gap-1">${tags.map(t => `<span class="pill pill-muted">${esc(t)}</span>`).join('')}</div>`);
    }
    if (Array.isArray(meta.vals) && meta.vals.length) {
      parts.push(`
        <div class="flex flex-wrap items-center gap-1 pt-0.5">
          <span class="text-[10px] font-semibold text-slate-400">🗝️ Botín clave:</span>
          ${meta.vals.map(v => `<span class="pill" style="border-color:rgba(244,114,182,0.5);color:#f9a8d4;background:rgba(236,72,153,0.14);">${esc(v)}</span>`).join('')}
        </div>
      `);
    }
  } else if (kind === 'r') {
    const tags = [];
    if (meta.take) tags.push(`💰 Botín: ${meta.take}`);
    if (meta.sec) tags.push(`🛡️ Seg: ${meta.sec}`);
    if (Array.isArray(meta.feats)) meta.feats.forEach(f => tags.push(`⚡ ${f}`));
    if (meta.loot) tags.push(`💎 ${meta.loot}`);
    if (tags.length) {
      parts.push(`<div class="flex flex-wrap gap-1">${tags.map(t => `<span class="pill pill-muted">${esc(t)}</span>`).join('')}</div>`);
    }
  } else if (kind === 'a') {
    const tags = [];
    if (meta.hab) tags.push(`🌿 ${meta.hab}`);
    if (meta.wpn) tags.push(`🎯 Arma: ${meta.wpn}`);
    if (tags.length) {
      parts.push(`<div class="flex flex-wrap gap-1">${tags.map(t => `<span class="pill pill-muted">${esc(t)}</span>`).join('')}</div>`);
    }
  } else if (kind === 'c' && meta.set) {
    parts.push(`<div class="flex flex-wrap gap-1"><span class="pill pill-muted">🃏 Set: ${esc(meta.set)}</span></div>`);
  } else if (kind === 'p' && meta.cat) {
    parts.push(`<div class="flex flex-wrap gap-1"><span class="pill pill-muted">🏷️ ${esc(meta.cat)}</span></div>`);
  }

  if (parts.length === 0 && opts.showFallbackHint) {
    parts.push(`
      <p class="text-[11px] text-slate-300 leading-relaxed">
        Pulsa <strong>Ficha MetaForge</strong> para ver capturas de pantalla, pistas exactas y ubicación interior de este pin.
      </p>
    `);
  }
  return parts.join('');
}

function positionHdPopup(gx, gy) {
  const pop = document.getElementById('syncedHdPopup');
  const vp = document.getElementById('syncedHdMapViewport');
  if (!pop || !vp || pop.classList.contains('hidden')) return;
  const vw = vp.clientWidth;
  const vh = vp.clientHeight;
  if (vw < 700 || typeof gx !== 'number' || typeof gy !== 'number' || isNaN(gx) || isNaN(gy)) {
    pop.classList.remove('is-floating');
    pop.style.left = '';
    pop.style.top = '';
    return;
  }
  pop.classList.add('is-floating');
  const ppm = Math.pow(2, hdCam.z - 5);
  const sx = vw / 2 + (gx - hdCam.cx) * ppm;
  const sy = vh / 2 - (gy - hdCam.cy) * ppm;
  const popW = pop.offsetWidth || 384;
  const popH = pop.offsetHeight || 260;

  let left;
  if (sx + 24 + popW <= vw - 14) {
    left = sx + 24;
  } else if (sx - popW - 24 >= 14) {
    left = sx - popW - 24;
  } else {
    left = Math.max(14, Math.min(vw - popW - 14, sx - popW / 2));
  }
  const minTop = 56;
  const maxTop = Math.max(minTop, vh - popH - 18);
  const top = Math.max(minTop, Math.min(maxTop, sy - Math.min(90, popH * 0.35)));
  pop.style.left = `${Math.round(left)}px`;
  pop.style.top = `${Math.round(top)}px`;
}

function positionSelectedHdPopup() {
  if (!hdSelectedPinId) return;
  if (hdSelectedPinId.startsWith('mf.')) {
    const idx = MF_PIN_BY_HEX.get(hdSelectedPinId.slice(3));
    if (idx !== undefined && MF_PINS[idx]) {
      positionHdPopup(MF_PINS[idx][1], MF_PINS[idx][2]);
    }
    return;
  }
  const item = hdPinsData.find(p => p.id === hdSelectedPinId);
  if (item) positionHdPopup(item.gx, item.gy);
}

const hdCoreDoneLookup = new Map();
function isMfPinDone(hex32) {
  const pid = MF_TO_PANEL[hex32];
  if (pid) {
    if (hdCoreDoneLookup.has(pid)) return !!hdCoreDoneLookup.get(pid);
    return isDone(pid, false);
  }
  const cardEntry = typeof getCardByMfHex === 'function' ? getCardByMfHex(hex32) : null;
  if (cardEntry) {
    return isCardEntryDone(cardEntry, userState);
  }
  return !!userState.checks['mf.' + hex32];
}
function toggleMfPinDone(hex32) {
  const pid = MF_TO_PANEL[hex32];
  const cur = isMfPinDone(hex32);
  if (pid) {
    setDone(pid, !cur);
    return !cur;
  }
  const cardEntry = typeof getCardByMfHex === 'function' ? getCardByMfHex(hex32) : null;
  if (cardEntry) {
    setCardEntryDone(cardEntry, !cur);
    return !cur;
  }
  setDone('mf.' + hex32, !cur, !cur ? '✓ Pin de MetaForge completado' : 'Pin marcado como pendiente');
  return !cur;
}

function estimateZoneForCoords(gx, gy) {
  let bestName = 'Leonida';
  let bestD = Infinity;
  for (let i = 0; i < HD_MAP_LABELS.length; i++) {
    const lbl = HD_MAP_LABELS[i];
    if (lbl[3] === 'water') continue;
    const d = Math.hypot(lbl[1] - gx, lbl[2] - gy);
    if (d < bestD) { bestD = d; bestName = lbl[0]; }
  }
  return bestName;
}

const MF_PRESET_WEAPONS_CARS_SHORTS = new Set([
  'unique-weapon', 'standout-vehicle', 'randy-vehicle', 'moses-vehicle',
  'wymans-car', 'easter-egg', 'legendary-animal'
]);
const MF_PRESET_COLLECTIBLES_100_ACT_SHORTS = new Set([
  'stunt-jump', 'under-the-bridge', 'knife-flight', 'basketball',
  'drone-race', 'legendary-animal', 'shooting-range'
]);
const MF_PRESET_HEIST_STORE_SHORTS = new Set([
  'big-bank', 'bank', 'payday-loans', 'jewelry-store', 'jewelry-store-high-end', 'pawn-shop'
]);

const MF_ZONE_NAMES = Object.keys(ZONE_COORDS);
const MF_ZONE_TO_IDX = new Map(MF_ZONE_NAMES.map((z, i) => [z, i]));
const MF_PIN_ZONE_IDX = new Uint8Array(MF_DATA ? MF_PINS.length : 0);
if (MF_DATA && MF_ZONE_NAMES.length > 0) {
  const zCentroids = MF_ZONE_NAMES.map(z => ZONE_COORDS[z]);
  for (let i = 0; i < MF_PINS.length; i++) {
    const px = MF_PINS[i][1];
    const py = MF_PINS[i][2];
    let bestIdx = 0;
    let bestD = Infinity;
    for (let zi = 0; zi < zCentroids.length; zi++) {
      const dx = px - zCentroids[zi][0];
      const dy = py - zCentroids[zi][1];
      const d2 = dx * dx + dy * dy;
      if (d2 < bestD) { bestD = d2; bestIdx = zi; }
    }
    MF_PIN_ZONE_IDX[i] = bestIdx;
  }
}
function getActiveZoneIdxSet() {
  if (zoneFilter !== 'ALL') {
    return MF_ZONE_TO_IDX.has(zoneFilter) ? new Set([MF_ZONE_TO_IDX.get(zoneFilter)]) : null;
  }
  if (macroRegionFilter !== 'ALL') {
    const mr = getMacroRegionById(macroRegionFilter);
    if (!mr) return null;
    const s = new Set();
    mr.zones.forEach(z => {
      if (MF_ZONE_TO_IDX.has(z)) s.add(MF_ZONE_TO_IDX.get(z));
    });
    return s.size > 0 ? s : null;
  }
  return null;
}

const MF_PANEL_CAT_SUB_SHORTS = {
  randy: ['randy-vehicle', 'moses-vehicle', 'wymans-car'],
  garages: ['garage', 'purchasable-garage', 'mural', 'safehouse', 'pay-n-spray'],
  robberies: ['big-bank', 'bank', 'payday-loans', 'safe', 'safe-other', 'jewelry-store', 'jewelry-store-high-end', 'pawn-shop', 'convenience-store', 'liquor-store', 'atm', 'towable-atm'],
  gangs: ['gang-criminals', 'gang-kolt-associates', 'gang-san4san', 'gang-final-chapter', 'gang-guardia-brothers', 'gang-kingfishers', 'gang-ptt-youngins', 'gang-la-polilla-negra', 'gang-m7', 'kitty-litter-lab'],
  ranges_drones: ['shooting-range', 'drone-race', 'stunt-jump', 'under-the-bridge', 'knife-flight'],
  diving: ['underwater-discovery', 'treasure-chest', 'doubloon', 'message-bottle'],
  hunting: ['hunting', 'hunting-area', 'legendary-animal', 'fishing'],
  collections: ['meditation', 'playlist', 'magazine', 'tattoo-magazine', 'book-swap', 'watch', 'sculpture', 'landmark', 'curiosity', 'ahol-street-art', 'cocaine-flamingo', 'meteorite', 'no-flusher-tag'],
  vehicles: ['standout-vehicle', 'vehicle-spawn', 'randy-vehicle', 'moses-vehicle', 'wymans-car'],
  weapons: ['unique-weapon', 'weapon-pickup', 'ammu-nation'],
  easter_eggs: ['easter-egg', 'vice-city-portal', 'peewees-billboard', 'curiosity', 'no-flusher-tag', 'hidden-stash', 'scoop-container'],
  style_money: ['clothing-casual', 'clothing-sportswear', 'clothing-formal', 'footwear', 'souvenir-swimwear', 'thrift', 'tattoo', 'hair-beauty', 'barber', 'fence', 'hidden-stash'],
  custom_pin: []
};
const MF_CAT_SUB_CACHE = new Map();
const MF_EMPTY_SET = new Set();

const ACHIEVEMENT_MAP_TARGETS = {
  // 13 exact single-spot achievements (featured on the dedicated "🏅 Logros" map layer)
  'ach.bad_luck':         { pinHex: 'dcdc400ad879275cfa1146a247fb0932', panelId: 'loan.little_cuba', label: 'Payday Loans — Little Cuba', tip: 'SOLO con Lucía (sin Jason) + Dye Pack Jammer · atracar la tienda y escapar A PIE' },
  'ach.in_the_beginning': { pinHex: 'c68479d6847a1bbc9c5425cf30ce078b', extraHexes: ['4945d921dc988888252cd49d0d2f64fb'], label: 'Ocean View Rooftop Bar (Azotea)', tip: 'Subir al bar de la AZOTEA (no piscina), pedir cóctel y beber mirando al mar' },
  'ach.capital_offense':  { pinHex: 'afe4f1408c60ffee54f45a684f65d7b8', extraHexes: ['d95f8222ebbe6ab792422c51c6536a5c'], panelId: 'randy.bravado_banshee', label: 'Sunrise Premium Autos (Banshee azul)', tip: 'Con Key Cloner: robar el Bravado Banshee azul del escaparate y atravesar la cristalera' },
  'ach.challenging_tank': { pinHex: '9d322c8c4bf5f9413bc038aa1237fcc3', extraHexes: ['5c1d654385e379e35e106ae6aa26953d'], label: 'Tanque Rhino (Mile Zero Air Station)', tip: 'Zona sur de Mile Zero Air Station · subirse al tanque Rhino y disparar a enemigos' },
  'ach.catch_me':         { pinHex: '5dd787f577ba34e119a2fd483de91f6f', label: 'Aeropuerto VCIA (Puertas E3/E4)', tip: 'Subir a un avión grande acoplado a pasarela (finger), dar marcha atrás y volar >1 km' },
  'ach.truth_out_there':  { pinHex: '64b7e9946c6dac4556bef122c5d26b1e', extraHexes: ['3e7e1aee11014d3f8f07adec20d91432'], panelId: 'egg.alien', label: 'Abducción OVNI (NO de Starlet Motel)', tip: 'Ir SOLO (sin pareja) tras las 02:00 AM · buscar coche con luces parpadeando en el arcén' },
  'ach.bowling':          { pinHex: '6c6062da5a26a570679d70a4209e40e7', panelId: 'gang.kingpin_bowling', label: 'Kingpin Bowling (Op. Kolt · Cód. 0300)', tip: 'Saquear los 3 objetos de Kingpin Bowling + caja fuerte (0300) y escapar (no es jugar bolos)' },
  'ach.gunslinger':       { pinHex: '791675f366c43e4f805460f1905ab90b', panelId: 'gang.irons_building', label: 'Irons Building Supply (mejor zona)', tip: 'Abatir 5 enemigos en 1 uso de Concentración (L3+R3) con escopeta + Adrenalina' },
  'ach.baited_tackle':    { pinHex: '1374bc0e7c9252e8b1be39cddca3233b', panelId: 'garage.scuttlebutt', label: 'Desafío de pesca de Cal (Key Lento)', tip: 'Oeste de Key Lento junto a Scuttlebutt Drive · ganar a Cal desbloquea el garaje gratis' },
  'ach.ten_pin':          { pinHex: '8b77de5240ba40e162261b15fb7fbf88', label: 'Arena de Vice Beach / Muscle Sands', tip: 'En bici o moto ligera por la arena: patada cuerpo a cuerpo (□/X) a 10 peatones en <60s' },
  'ach.retail_therapy':   { pinHex: 'a7bfd9dea4cf0dd53447f0281233c523', extraHexes: ['06d6c32b9428f9ee72320bf1eb8d71dd', '8de8722b5934da0009e618948e46855f'], subShorts: ['jewelry-store-high-end', 'jewelry-store'], zoom: 2.8, label: '3 Joyerías seguidas (Roval · Covgari · Blanc)', tip: 'CON compañero · atracar 3 tiendas seguidas sin perder el nivel de búsqueda' },
  'ach.no_boat_accident': { pinHex: 'f41779216b1bff0dc40b58264c73a364', subShorts: ['underwater-discovery'], zoom: 2.2, label: 'Kenton ("KR" en Key Lento) + Pecios', tip: 'Completar la cadena de buceo de Kenton hasta "Maritime Dispute"' },
  'ach.lone_rider':       { pinHex: 'bacf7cbedc96581722716eeeac19c281', label: 'Thrillbilly Mud Club (Billy)', tip: 'Completar las 5 misiones de Billy en el Mud Club hasta "Hometown Heroes"' },
  // 19 multi-pin / layer achievements
  'ach.sneakthief':       { subShorts: ['jewelry-store-high-end', 'jewelry-store'], label: 'Joyerías de Leonida', tip: 'Entrar por puerta trasera de noche + Snap Gun de Yasmani sin ser detectado' },
  'ach.spin_on_this':     { subShorts: ['kitty-litter-lab'], extraHexes: ['f19abefe357a256c09b8661931f1b458'], label: 'Laboratorios Kitty Litter + Tyrone', tip: 'SOLO con Jason: destruir los laboratorios sintéticos morados y terminar "Spin On This"' },
  'ach.personal_best':    { subShorts: ['gym'], label: 'Gimnasios de Leonida', tip: 'Llevar a Jason y Lucía juntos al gimnasio hasta subir Fuerza al nivel 4 en ambos' },
  'ach.supply_demand':    { subShorts: ['randy-vehicle'], extraHexes: ['fc64da8138f38acfa17d0a396e428fb6'], label: 'Coches lista de Randy + Contacto Randy', tip: 'Entregar coches de la lista y completar sus 4 misiones hasta "Delivery Day"' },
  'ach.fair_game':        { subShorts: ['legendary-animal'], label: 'Animales Únicos / Legendarios', tip: 'SOLO con Jason: cazar 1 animal único para Bret Vogel (listas #13–#15) y avisarle' },
  'ach.pest_control':     { subShorts: ['gang-criminals', 'gang-kolt-associates', 'gang-san4san', 'gang-final-chapter', 'gang-guardia-brothers', 'gang-kingfishers', 'gang-ptt-youngins', 'gang-la-polilla-negra', 'gang-m7'], label: 'Operaciones de las 9 Bandas', tip: 'Completar al menos 1 Operación Ilegal de cada una de las 9 facciones de Leonida' },
  'ach.max_withdrawal':   { subShorts: ['big-bank'], label: '8 Cámaras Acorazadas de Grandes Bancos', tip: 'Atracar 5 de los 8 grandes bancos y escapar con éxito (8/8 para el 100%)' },
  'ach.shootist':         { subShorts: ['shooting-range'], label: 'Galerías de Tiro (12 sedes)', tip: 'Conseguir medalla de ORO en los 42 retos de Galerías de Tiro' },
  'ach.top_fun':          { subShorts: ['drone-race'], label: 'Carreras de Drones Top Fun (14 sedes)', tip: 'Ganar al menos 1 carrera de dron en cada una de las 14 sedes' },
  'ach.earn_cash':        { subShorts: ['racing', 'race-gellhorn-raceway', 'race-hit-n-run-vc', 'race-animal-crackers', 'race-thrillbilly-mud-club', 'race-ambrosia-raceway', 'race-hamlet-boone-speedway'], label: 'Carreras de Leonida', tip: 'Ganar 20 carreras únicas distintas (de 40 disponibles)' },
  'ach.cunning_stunts':   { subShorts: ['stunt-jump', 'under-the-bridge', 'knife-flight', 'base-jump'], label: 'Acrobacias (Saltos, Puentes, Vuelos, Base)', tip: 'Completar 250 acrobacias de cualquier tipo (300 para el 100%)' },
  'ach.master_none':      { subShorts: ['fishing', 'hunting', 'golf', 'mini-golf', 'shooting-range', 'pool-table', 'basketball', 'arcade', 'racing', 'stunt-jump'], label: 'Las 9 Actividades Secundarias', tip: 'Probar los 9 tipos exactos de actividad secundaria al menos 1 vez' },
  'ach.stick_fiddler':    { subShorts: ['arcade', 'safehouse'], label: 'Recreativas Arcade y Pisos Francos (TV)', tip: 'Completar todos los niveles de 1 videojuego entero en casa o recreativas' },
  'ach.positive_mental':  { subShorts: ['meditation'], label: 'Puntos de Meditación', tip: 'Meditar en los 18 puntos con Jason y Lucía (la terraza del tutorial no cuenta)' },
  'ach.dont_touch_deck':  { subPrefix: 'cards-', label: 'Colecciones de Cartas Coleccionables', tip: 'Completar 3 colecciones enteras de cartas (hay 18; 15 para el 100%)' },
  'ach.you_wainker':      { subShorts: ['landmark', 'curiosity', 'sculpture', 'no-flusher-tag', 'peewees-billboard'], label: 'Puntos escaneables WAiNK (108)', tip: 'Escanear 100 de las 108 ubicaciones WAiNK a pie (monumentos, curiosidades, esculturas, #NOFLUSHERS y vallas Peewee)' },
  'ach.little_boxes':     { subShorts: ['purchasable-garage'], label: '8 Garajes Comprables', tip: 'Comprar las 8 propiedades de garaje disponibles de Vice City Real Estate' },
  'ach.on_the_spot':      { subShorts: ['pay-n-spray', 'garage', 'purchasable-garage'], label: 'Garajes y Talleres Pay \'n\' Spray', tip: 'Registrar 10 vehículos propios en la app Scooter Bros' },
  'ach.dime_dollar':      { subShorts: ['fence'], label: 'Receptadores / Lavado (Fence)', tip: 'Ganar 250.000 $ lavando Billetes Marcados' },
  'ach.strangers_freaks': {
    isolatedHexMode: true,
    extraHexes: [
      '3f1c46af12eb50969611b8edd8418dbd',
      '68a624619987c55ecfa5f9147f6f931e',
      '0a60d6bd49e8dda927e6d404d1f68e57',
      'ce8f01dbe6fd899303373cf3d99c6203',
      'efd1d28e227cb0ca3ce3775db5aeb0f4',
      'b3d202c8aa844732bf581a9383aae015',
      'ee8029735904519d9ab813344fdedb6c',
      '8188ce52c6a1806518b06626e0decba6',
      'a4239adabe87b7fb7a72621e7a11a433'
    ],
    label: '8 cadenas de Extraños y Locos (+ Dodos Rising reserva)',
    tip: 'Pulsa cualquier pin o chip de cadena abajo para aislar sus puntos y ver el paso a paso completo'
  }
};

const ACH_BY_ID = new Map((D.ACHIEVEMENTS || []).map(a => [a.id, a]));
const ACH_BY_MF_HEX = new Map();
const ACH_BY_PANEL_ID = new Map();
const ACH_EXACT_PRIMARY_HEXES = [];
const ACH_EXACT_HEX_SET = new Set();
const ACH_SUB_MAP_TARGETS = new Map();
const ACH_SUB_BY_MF_HEX = new Map();
const ACH_SUBS_BY_ACH_ID = new Map();

if (MF_DATA) {
  const addMapArr = (map, key, val) => {
    if (!key) return;
    let arr = map.get(key);
    if (!arr) { arr = []; map.set(key, arr); }
    if (!arr.some(x => x.achId === val.achId)) arr.push(val);
  };
  for (const [achId, target] of Object.entries(ACHIEVEMENT_MAP_TARGETS)) {
    const ach = ACH_BY_ID.get(achId);
    if (!ach) continue;
    const entry = { achId, ach, target };
    if (target.pinHex && MF_PIN_BY_HEX.has(target.pinHex)) {
      addMapArr(ACH_BY_MF_HEX, target.pinHex, entry);
      if (!ACH_EXACT_HEX_SET.has(target.pinHex)) {
        ACH_EXACT_HEX_SET.add(target.pinHex);
        ACH_EXACT_PRIMARY_HEXES.push({
          hex: target.pinHex,
          pIdx: MF_PIN_BY_HEX.get(target.pinHex),
          entries: ACH_BY_MF_HEX.get(target.pinHex)
        });
      }
    }
    if (Array.isArray(target.extraHexes)) {
      target.extraHexes.forEach(h => {
        if (MF_PIN_BY_HEX.has(h)) addMapArr(ACH_BY_MF_HEX, h, entry);
      });
    }
    if (target.panelId) {
      addMapArr(ACH_BY_PANEL_ID, target.panelId, entry);
    }
  }
  (D.ACHIEVEMENTS || []).forEach(ach => {
    if (!ach || !Array.isArray(ach.checklist)) return;
    ach.checklist.forEach(item => {
      if (!item || !item.sid || !Array.isArray(item.mapStops) || !item.mapStops.length) return;
      const validStops = item.mapStops.filter(st => st && st.hex && MF_PIN_BY_HEX.has(st.hex));
      if (!validStops.length) return;
      const subTarget = {
        achId: ach.id,
        ach,
        item,
        sid: item.sid,
        shortName: item.shortName || item.label,
        label: item.label,
        where: item.where || '',
        reqs: Array.isArray(item.reqs) ? item.reqs : [],
        code: item.code || '',
        steps: Array.isArray(item.steps) ? item.steps : [],
        zoom: item.mapZoom || 2.8,
        pinHex: validStops[0].hex,
        stops: validStops
      };
      ACH_SUB_MAP_TARGETS.set(item.sid, subTarget);
      let achSubList = ACH_SUBS_BY_ACH_ID.get(ach.id);
      if (!achSubList) { achSubList = []; ACH_SUBS_BY_ACH_ID.set(ach.id, achSubList); }
      achSubList.push(subTarget);
      validStops.forEach((st, idx) => {
        let arr = ACH_SUB_BY_MF_HEX.get(st.hex);
        if (!arr) { arr = []; ACH_SUB_BY_MF_HEX.set(st.hex, arr); }
        if (!arr.some(x => x.sub.sid === item.sid && x.stopIdx === idx)) {
          arr.push({ sub: subTarget, stopLabel: st.label, stopIdx: idx });
        }
      });
    });
  });
}

let hdActiveAchievementId = null;
let hdActiveAchSubId = null;
let hdActiveCardSetId = null;

function getActiveAchSpotlightHexSet() {
  const set = new Set();
  if (!hdActiveAchievementId) return set;
  if (hdActiveAchSubId && ACH_SUB_MAP_TARGETS.has(hdActiveAchSubId)) {
    const sub = ACH_SUB_MAP_TARGETS.get(hdActiveAchSubId);
    if (sub && sub.achId === hdActiveAchievementId && Array.isArray(sub.stops)) {
      sub.stops.forEach(st => { if (st && st.hex) set.add(st.hex); });
      return set;
    }
  }
  const t = ACHIEVEMENT_MAP_TARGETS[hdActiveAchievementId];
  if (!t) return set;
  if (t.pinHex) set.add(t.pinHex);
  if (Array.isArray(t.extraHexes)) t.extraHexes.forEach(h => { if (h) set.add(h); });
  return set;
}

function resolveAchSubSet(target) {
  const set = new Set();
  if (!MF_DATA || !target) return set;
  const allowShorts = Array.isArray(target.subShorts) ? new Set(target.subShorts) : null;
  const prefix = target.subPrefix || '';
  for (let i = 0; i < MF_SUBS.length; i++) {
    const fullKey = MF_SUBS[i][1] || '';
    const shortKey = fullKey.includes('|') ? fullKey.split('|')[1] : fullKey;
    if ((allowShorts && allowShorts.has(shortKey)) || (prefix && shortKey.startsWith(prefix))) {
      set.add(i);
    }
  }
  return set;
}

function getAchMapPinCount(achId) {
  if (!MF_DATA) return 0;
  const t = ACHIEVEMENT_MAP_TARGETS[achId];
  if (!t) return 0;
  if (!t.subShorts && !t.subPrefix) {
    if (t.pinHex && MF_PIN_BY_HEX.has(t.pinHex)) return 1;
    if (Array.isArray(t.extraHexes)) {
      return t.extraHexes.filter(h => MF_PIN_BY_HEX.has(h)).length;
    }
    return 0;
  }
  const s = resolveAchSubSet(t);
  let cnt = 0;
  s.forEach(idx => { if (MF_SUBS[idx]) cnt += (MF_SUBS[idx][5] || 0); });
  if (t.pinHex && MF_PIN_BY_HEX.has(t.pinHex)) {
    const p = MF_PINS[MF_PIN_BY_HEX.get(t.pinHex)];
    if (p && !s.has(p[3])) cnt++;
  }
  if (Array.isArray(t.extraHexes)) {
    t.extraHexes.forEach(h => {
      if (h !== t.pinHex && MF_PIN_BY_HEX.has(h)) {
        const p = MF_PINS[MF_PIN_BY_HEX.get(h)];
        if (p && !s.has(p[3])) cnt++;
      }
    });
  }
  return cnt;
}

function isAchEffectivelyDone(achId, metricsObj = null) {
  const m = metricsObj || computeMetrics();
  return !!(m.achEffectiveMap && m.achEffectiveMap[achId] && m.achEffectiveMap[achId].done);
}

function areAllLinkedAchsDone(entries, metricsObj = null) {
  if (!entries || !entries.length) return false;
  const m = metricsObj || computeMetrics();
  return entries.every(e => !!(m.achEffectiveMap && m.achEffectiveMap[e.achId] && m.achEffectiveMap[e.achId].done));
}

function renderAchPopupSection(entries) {
  if (!entries || !entries.length) return '';
  const m = computeMetrics();
  return entries.map(e => {
    const aDone = !!(m.achEffectiveMap && m.achEffectiveMap[e.achId] && m.achEffectiveMap[e.achId].done);
    if (isItemSpoiler(e.ach)) {
      return `
        <div class="ach-popup-box flex flex-wrap items-center justify-between gap-2">
          <div class="text-xs font-semibold" style="color:#fbbf24;">🏅 Logro secreto asociado (${e.ach.g}G) · ${aDone ? '✓ Desbloqueado' : '⏳ Pendiente'}</div>
          <button type="button" data-reveal-spoiler="${esc(e.achId)}"
            class="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-800 border border-slate-600 cursor-pointer" style="color:#fbbf24;">
            👁️ Revelar spoiler
          </button>
        </div>
      `;
    }
    return `
      <div class="ach-popup-box space-y-1.5">
        <div class="flex flex-wrap items-center justify-between gap-1.5">
          <span class="text-xs font-bold" style="color:#fbbf24;">🏅 Logro: ${esc(e.ach.title)} (${e.ach.g}G)</span>
          <span class="pill ${aDone ? 'pill-boost' : 'pill-warn'}">${aDone ? '✓ Desbloqueado' : '⏳ Pendiente'}</span>
        </div>
        <div class="text-[11px] text-slate-200 leading-snug">${esc(e.target.tip)}</div>
        <div class="flex flex-wrap items-center gap-1.5">
          <button type="button" data-toggle-ach="${esc(e.achId)}"
            class="px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${aDone ? 'bg-slate-700 text-slate-100 hover:bg-slate-600' : ''}"
            style="${aDone ? '' : 'background:#f59e0b;color:#0b111c;'}">
            ${aDone ? '↩️ Marcar logro pendiente' : '✓ Marcar logro hecho'}
          </button>
          <button type="button" data-jump-ach="${esc(e.achId)}"
            class="px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-800 border border-slate-600 hover:bg-slate-700 cursor-pointer"
            style="color:#fbbf24;">
            🏅 Ver en Logros →
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function clearHdCopilotFocus(turnOffRoute = false) {
  const wasActive = Boolean(hdCopilotFocus);
  hdCopilotFocus = null;
  if (turnOffRoute || wasActive) {
    hdRouteActive = false;
    const bRoute = document.getElementById('btnHdRoute');
    if (bRoute) bRoute.classList.remove('is-on');
  }
}

function activateCopilotMapFocus(focusId, queueIds, label, mode = 'route', sectionMeta = null) {
  hdActiveAchievementId = null;
  hdActiveAchSubId = null;
  hdActiveCardSetId = null;
  if (activeTab !== 'zonas') lastTabBeforeMap = activeTab;
  activeTab = 'zonas';
  ensureTabGroupOpen('zonas');
  safeSet('gtavi_panel_active_tab', 'zonas');
  realMapEngine = 'synced_hd';
  safeSet('gtavi_panel_map_engine', 'synced_hd');
  mapCatFilter = 'ALL';
  zoneFilter = 'ALL';
  macroRegionFilter = 'ALL';
  nightOnly = false;
  missableOnly = false;
  strict100Only = false;
  statBoostOnly = false;
  clearSearchInputs();
  hdShowCorePins = true;
  safeSet('gtavi_panel_hd_core_pins', '1');
  refreshHdPinsData();

  const coreMap = new Map(hdPinsData.map(p => [p.id, p]));
  const mapPinId = (rawId) => (rawId && rawId.startsWith('bank.big_')) ? ('vault.' + rawId.slice(9)) : rawId;
  const isValidStop = (id) => {
    if (!id) return false;
    if (id.startsWith('mf.')) return MF_PIN_BY_HEX.has(id.slice(3));
    return coreMap.has(id);
  };

  const lookupFocusId = mapPinId(focusId);
  const seen = new Set();
  const orderedIds = [];
  if (Array.isArray(queueIds)) {
    for (let i = 0; i < queueIds.length; i++) {
      const nid = mapPinId(queueIds[i]);
      if (nid && !seen.has(nid) && isValidStop(nid)) {
        seen.add(nid);
        orderedIds.push(nid);
      }
    }
  }
  if (lookupFocusId && !seen.has(lookupFocusId) && isValidStop(lookupFocusId)) {
    seen.add(lookupFocusId);
    orderedIds.push(lookupFocusId);
  }

  const secSeen = new Set();
  const cleanSectionIds = [];
  if (sectionMeta && Array.isArray(sectionMeta.sectionIds)) {
    for (let i = 0; i < sectionMeta.sectionIds.length; i++) {
      const sid = mapPinId(sectionMeta.sectionIds[i]);
      if (sid && !secSeen.has(sid) && isValidStop(sid)) {
        secSeen.add(sid);
        cleanSectionIds.push(sid);
      }
    }
  }

  hdCopilotFocus = {
    label: label || 'Ruta Copiloto',
    mode: mode || 'route',
    ids: orderedIds,
    sectionLabel: (sectionMeta && sectionMeta.sectionLabel) ? sectionMeta.sectionLabel : '',
    sectionIds: cleanSectionIds
  };
  hdRouteActive = true;
  const bRoute = document.getElementById('btnHdRoute');
  if (bRoute) bRoute.classList.add('is-on');

  const focusKey = (lookupFocusId && seen.has(lookupFocusId)) ? lookupFocusId : orderedIds[0];
  if (focusKey && focusKey.startsWith('mf.')) {
    const pIdx = MF_PIN_BY_HEX.get(focusKey.slice(3));
    if (pIdx !== undefined && MF_PINS[pIdx]) {
      hdCam.cx = MF_PINS[pIdx][1];
      hdCam.cy = MF_PINS[pIdx][2];
      hdCam.z = 2.85;
      hdSelectedPinId = focusKey;
    }
  } else if (focusKey && coreMap.has(focusKey)) {
    const target = coreMap.get(focusKey);
    hdCam.cx = target.gx;
    hdCam.cy = target.gy;
    hdCam.z = 2.85;
    hdSelectedPinId = target.id;
  }

  render();
  if (!realMapExpanded) window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderHdAchBanner() {
  const banner = document.getElementById('hdAchBanner');
  if (!banner) return;
  const achModeSummary = !hdActiveAchievementId && !hdActiveCardSetId && MF_DATA && mfActivePreset === 'achievements' && mapCatFilter === 'ALL';
  const remSummary = !hdActiveAchievementId && !hdActiveCardSetId && MF_DATA && mfActivePreset === 'remaining_100' && mapCatFilter === 'ALL'
    && !(hdCopilotFocus && Array.isArray(hdCopilotFocus.ids) && hdCopilotFocus.ids.length);
  if (remSummary) {
    const m = computeMetrics();
    const c100Pend = D.CHECKLIST_100.filter(ci => !(m.c100Map[ci.id] && m.c100Map[ci.id].done)).length;
    const achPend = D.ACHIEVEMENTS.filter(a => !(m.achEffectiveMap[a.id] && m.achEffectiveMap[a.id].done)).length;
    const buckets = getRemaining100Cache().buckets || [];
    const activeCount = buckets.filter(b => isRem100BucketOn(b.id)).length;
    const anyMuted = activeCount < buckets.length;
    const anyActive = activeCount > 0;
    banner.classList.remove('hidden');
    banner.innerHTML = `
      <div class="w-full flex flex-wrap items-center justify-between gap-1.5">
        <div class="min-w-0 flex-1 text-xs font-semibold text-[var(--foreground)]" data-rem100-summary>
          🏁 <strong>Solo lo que me queda</strong> · ${c100Pend}/${D.CHECKLIST_100.length} del 100% · ${achPend}/${D.ACHIEVEMENTS.length} logros
          ${anyMuted ? `<span class="ml-1 pill pill-warn font-mono text-[10px]">${activeCount}/${buckets.length} visibles</span>` : ''}
        </div>
        <div class="flex flex-wrap items-center gap-1 min-w-0">
          ${buckets.length > 1 ? `
            <button type="button" id="btnRem100All" ${!anyMuted ? 'disabled' : ''} title="Activar todos los subfiltros pendientes"
              class="px-2 py-0.5 rounded-lg text-[11px] font-semibold border cursor-pointer transition ${anyMuted ? 'border-[var(--primary)]/70 bg-[var(--primary)]/15 text-[var(--primary)] hover:bg-[var(--primary)]/25' : 'border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] opacity-50 cursor-default'}">✓ Todos</button>
            <button type="button" id="btnRem100None" ${!anyActive ? 'disabled' : ''} title="Quitar todos para marcar solo 1 o 2 cosas"
              class="px-2 py-0.5 rounded-lg text-[11px] font-medium border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer transition ${!anyActive ? 'opacity-50 cursor-default' : ''}">✕ Ninguno</button>
          ` : ''}
          <button type="button" id="btnExitRemaining100" class="px-2 py-0.5 rounded-lg text-[11px] border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer">✕ Salir</button>
        </div>
      </div>
      ${buckets.length > 0 ? `
        <div class="w-full flex flex-wrap items-center gap-1 pt-1 border-t border-[var(--border)]/50" data-rem100-subfilters>
          ${buckets.map(b => {
            const on = isRem100BucketOn(b.id);
            return `
              <button type="button" data-rem100-toggle="${esc(b.id)}" aria-pressed="${on ? 'true' : 'false'}" title="${esc(b.title)} (pulsa para ${on ? 'ocultar' : 'mostrar'})"
                class="rem100-chip ${on ? 'is-on' : 'is-off'}">
                <span>${esc(b.label)}</span>
                ${b.badge ? `<span class="rem100-chip-count">${esc(b.badge)}</span>` : ''}
              </button>
            `;
          }).join('')}
        </div>
      ` : ''}
    `;
    const refreshRemView = () => {
      mfActiveSubs = buildPresetSubSet('remaining_100');
      pruneHiddenSelectedHdPin();
      updateMfDrawerInPlace();
      scheduleHdDraw();
    };
    banner.querySelectorAll('[data-rem100-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const bid = btn.dataset.rem100Toggle;
        if (!bid) return;
        if (rem100DisabledIds.has(bid)) rem100DisabledIds.delete(bid);
        else rem100DisabledIds.add(bid);
        saveRem100Disabled();
        refreshRemView();
      });
    });
    const allBtn = document.getElementById('btnRem100All');
    if (allBtn) allBtn.addEventListener('click', () => {
      if (rem100DisabledIds.size === 0) return;
      rem100DisabledIds.clear();
      saveRem100Disabled();
      refreshRemView();
    });
    const noneBtn = document.getElementById('btnRem100None');
    if (noneBtn) noneBtn.addEventListener('click', () => {
      buckets.forEach(b => rem100DisabledIds.add(b.id));
      saveRem100Disabled();
      refreshRemView();
    });
    const exitBtn = document.getElementById('btnExitRemaining100');
    if (exitBtn) exitBtn.addEventListener('click', () => {
      mfActiveSubs = buildPresetSubSet('only_panel');
      saveMfActiveSubs('only_panel');
      pruneHiddenSelectedHdPin();
      render();
    });
    return;
  }
  if (hdActiveAchievementId && ACHIEVEMENT_MAP_TARGETS[hdActiveAchievementId] && ACH_BY_ID.has(hdActiveAchievementId)) {
    const achId = hdActiveAchievementId;
    const ach = ACH_BY_ID.get(achId);
    const t = ACHIEVEMENT_MAP_TARGETS[achId];
    const m = computeMetrics();
    const aDone = !!(m.achEffectiveMap && m.achEffectiveMap[achId] && m.achEffectiveMap[achId].done);
    const pinCnt = getAchMapPinCount(achId);
    banner.classList.remove('hidden');
    if (isItemSpoiler(ach)) {
      banner.innerHTML = `
        <div class="min-w-0 flex-1 text-xs font-semibold text-[var(--foreground)]">
          🏅 <strong>Logro secreto en el mapa (${ach.g}G)</strong> · Ubicación enfocada (${pinCnt} ${pinCnt === 1 ? 'pin' : 'pines'}).
        </div>
        <div class="flex flex-wrap items-center gap-1.5 shrink-0">
          <button type="button" data-reveal-spoiler="${esc(achId)}" class="px-2.5 py-1 rounded-lg text-xs font-semibold border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] cursor-pointer">👁️ Revelar</button>
          <button type="button" id="btnClearHdAchBanner" class="px-2 py-1 rounded-lg text-xs border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer">✕ Salir</button>
        </div>
      `;
      return;
    }
    if (ACH_SUBS_BY_ACH_ID.has(achId)) {
      const subList = ACH_SUBS_BY_ACH_ID.get(achId);
      if (hdActiveAchSubId && ACH_SUB_MAP_TARGETS.has(hdActiveAchSubId)) {
        const sub = ACH_SUB_MAP_TARGETS.get(hdActiveAchSubId);
        const sDone = isSubDone(sub.sid, !!sub.item.defaultDone);
        banner.innerHTML = `
          <div class="min-w-0 flex-1 space-y-1">
            <div class="flex flex-wrap items-center gap-1.5 text-xs font-bold text-[var(--foreground)]">
              <span>🏅 ${esc(ach.title)}: ${esc(sub.shortName)}</span>
              <span class="pill ${sDone ? 'pill-done' : 'pill-ach'}">${sDone ? '✓ Completada' : '⏳ Pendiente'}</span>
              ${sub.stops.length > 1 ? `<span class="pill pill-muted">${sub.stops.length} puntos en mapa</span>` : ''}
            </div>
            ${sub.where ? `<div class="text-[11px] text-[var(--muted-foreground)] leading-snug">📍 ${esc(sub.where)}</div>` : ''}
            ${sub.stops.length > 1 ? `
              <div class="flex flex-wrap items-center gap-1 pt-0.5">
                ${sub.stops.map(st => {
                  const isSelStop = hdSelectedPinId === ('mf.' + st.hex);
                  return `
                    <button type="button" data-focus-ach-sub="${esc(achId)}:::${esc(sub.sid)}:::${esc(st.hex)}"
                      class="ach-chain-chip ${isSelStop ? 'is-active' : ''}">
                      🎯 ${esc(st.label)}
                    </button>
                  `;
                }).join('')}
              </div>
            ` : ''}
          </div>
          <div class="flex flex-wrap items-center gap-1.5 min-w-0">
            <button type="button" data-toggle-ach-sub="${esc(sub.sid)}"
              class="px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${sDone ? 'bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)]' : ''}"
              style="${sDone ? '' : 'background:#f59e0b;color:#0b111c;'}">
              ${sDone ? '↩️ Pendiente' : '✓ Marcar cadena'}
            </button>
            <button type="button" data-focus-ach="${esc(achId)}"
              class="px-2.5 py-1 rounded-lg text-xs font-medium bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--primary)] cursor-pointer">
              🗺️ Las ${subList.length} cadenas
            </button>
            <button type="button" data-jump-ach="${esc(achId)}"
              class="px-2.5 py-1 rounded-lg text-xs font-medium bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--primary)] cursor-pointer">
              ← Logros
            </button>
            <button type="button" id="btnClearHdAchBanner" title="Salir del foco de logro"
              class="px-2 py-1 rounded-lg text-xs border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer">
              ✕
            </button>
          </div>
        `;
        return;
      }
      const chkInfo = (m.achChecklistMap && m.achChecklistMap[achId]) || { doneCount: 0, target: ach.checklistTarget || subList.length };
      banner.innerHTML = `
        <div class="min-w-0 flex-1 space-y-1">
          <div class="flex flex-wrap items-center gap-1.5 text-xs font-bold text-[var(--foreground)]">
            <span>🏅 ${esc(ach.title)} (${ach.g}G)</span>
            <span class="pill ${aDone ? 'pill-done' : 'pill-ach'}">${chkInfo.doneCount}/${chkInfo.target} cadenas</span>
          </div>
          <div class="text-[11px] text-[var(--muted-foreground)] leading-snug">${esc(t.tip)}</div>
          <div class="flex flex-wrap items-center gap-1 pt-0.5">
            ${subList.map(sub => {
              const sDone = isSubDone(sub.sid, !!sub.item.defaultDone);
              return `
                <button type="button" data-focus-ach-sub="${esc(achId)}:::${esc(sub.sid)}"
                  class="ach-chain-chip ${sDone ? 'is-done' : ''}" title="${esc(sub.where || sub.label)}">
                  ${sDone ? '✓' : '📍'} ${esc(sub.shortName)}${sub.stops.length > 1 ? ` (${sub.stops.length})` : ''}
                </button>
              `;
            }).join('')}
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-1.5 shrink-0">
          <button type="button" data-jump-ach="${esc(achId)}"
            class="px-2.5 py-1 rounded-lg text-xs font-medium bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--primary)] cursor-pointer">
            ← Logros
          </button>
          <button type="button" id="btnClearHdAchBanner" title="Salir del foco de logro"
            class="px-2 py-1 rounded-lg text-xs border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer">
            ✕
          </button>
        </div>
      `;
      return;
    }
    banner.innerHTML = `
      <div class="min-w-0 flex-1 space-y-0.5">
        <div class="flex flex-wrap items-center gap-1.5 text-xs font-bold text-[var(--foreground)]">
          <span>🏅 Logro en el mapa: ${esc(ach.title)} (${ach.g}G)</span>
          <span class="pill ${aDone ? 'pill-done' : 'pill-ach'}">${aDone ? '✓ Desbloqueado' : '⏳ Pendiente'}</span>
          ${pinCnt > 1 ? `<span class="pill pill-muted">${pinCnt} ubicaciones activas</span>` : ''}
        </div>
        <div class="text-[11px] text-[var(--muted-foreground)] leading-snug">${esc(t.tip)}</div>
      </div>
      <div class="flex flex-wrap items-center gap-1.5 shrink-0">
        <button type="button" data-toggle-ach="${esc(achId)}"
          class="px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${aDone ? 'bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)]' : ''}"
          style="${aDone ? '' : 'background:#f59e0b;color:#0b111c;'}">
          ${aDone ? '↩️ Pendiente' : '✓ Marcar logro'}
        </button>
        <button type="button" data-jump-ach="${esc(achId)}"
          class="px-2.5 py-1 rounded-lg text-xs font-medium bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--primary)] cursor-pointer">
          ← Ver en Logros
        </button>
        <button type="button" id="btnClearHdAchBanner" title="Salir del foco de logro"
          class="px-2 py-1 rounded-lg text-xs border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer">
          ✕
        </button>
      </div>
    `;
    return;
  }
  const isCardsGlobalBanner = hdActiveCardSetId === 'ALL_CARDS'
    || hdActiveCardSetId === 'REC_CARDS'
    || (!hdActiveCardSetId && !hdActiveAchievementId && !(hdCopilotFocus && hdCopilotFocus.ids && hdCopilotFocus.ids.length) && MF_DATA && mfActivePreset === 'cards_all' && mapCatFilter === 'ALL');
  if (isCardsGlobalBanner && MF_DATA) {
    const mCard = computeMetrics();
    const isRec = hdActiveCardSetId === 'REC_CARDS';
    const remAll = Math.max(0, mCard.cardsTotalAll - mCard.cardsCollectedTotal);
    const remRec = Math.max(0, mCard.cardsTotalRec - mCard.cardsCollectedRec);
    const done = isRec ? mCard.cardsCollectedRec : mCard.cardsCollectedTotal;
    const tot = isRec ? mCard.cardsTotalRec : mCard.cardsTotalAll;
    const rem = isRec ? remRec : remAll;
    const scopeParam = isRec ? 'rec' : 'all';
    const flipParam = isRec ? 'all' : 'rec';
    banner.classList.remove('hidden');
    banner.innerHTML = `
      <div class="min-w-0 flex-1 space-y-0.5">
        <div class="flex flex-wrap items-center gap-1.5 text-xs font-bold text-[var(--foreground)]">
          <span>${isRec ? '⭐ Cartas pendientes (15 sets recomendados)' : '🃏 Cartas pendientes en Leonida (18 sets)'}</span>
          <span class="pill ${rem === 0 ? 'pill-done' : 'pill-warn'} font-mono">${done}/${tot} cartas</span>
          ${rem === 0
            ? '<span class="pill pill-boost">✓ Completado</span>'
            : `<span class="pill pill-muted">${rem} pendientes</span>`}
        </div>
        <div class="text-[11px] text-[var(--muted-foreground)] leading-snug">Mostrando cartas coleccionables en el mapa (sin ruido del resto del panel).</div>
      </div>
      <div class="flex flex-wrap items-center gap-1.5 shrink-0">
        <button type="button" data-focus-all-pending-cards="${flipParam}"
          class="px-2.5 py-1 rounded-lg text-xs font-medium bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--primary)] cursor-pointer">
          ${isRec ? `🃏 Los 18 sets (${remAll})` : `⭐ Solo 15 rec. (${remRec})`}
        </button>
        <button type="button" data-open-all-pending-cards="${scopeParam}"
          class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[var(--primary)]/20 border border-[var(--primary)]/60 text-[var(--foreground)] hover:opacity-90 cursor-pointer">
          🃏 Ver lista (${rem})
        </button>
        <button type="button" id="btnClearHdCardSetBanner" title="Salir del filtro de cartas"
          class="px-2 py-1 rounded-lg text-xs border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer">
          ✕ Salir
        </button>
      </div>
    `;
    return;
  }
  if (hdActiveCardSetId && MF_DATA && typeof getCardSetCatalog === 'function') {
    const cat = getCardSetCatalog(hdActiveCardSetId);
    if (cat) {
      const prog = getCardSetProgress(hdActiveCardSetId, userState);
      const rem = Math.max(0, prog.total - prog.done);
      banner.classList.remove('hidden');
      banner.innerHTML = `
        <div class="min-w-0 flex-1 space-y-0.5">
          <div class="flex flex-wrap items-center gap-1.5 text-xs font-bold text-[var(--foreground)]">
            <span>🃏 Set en el mapa: ${esc(cat.set.title)}</span>
            <span class="pill ${prog.setDone ? 'pill-done' : 'pill-warn'} font-mono">${prog.done}/${prog.total} cartas</span>
            ${prog.setDone
              ? '<span class="pill pill-boost">✓ Completado</span>'
              : `<span class="pill pill-muted">${rem} ${rem === 1 ? 'pendiente' : 'pendientes'}</span>`}
          </div>
          <div class="text-[11px] text-[var(--muted-foreground)] leading-snug">Mostrando solo las cartas de este set. Pulsa cualquier pin del mapa para marcarla al instante.</div>
        </div>
        <div class="flex flex-wrap items-center gap-1.5 shrink-0">
          <button type="button" data-open-card-set="${esc(hdActiveCardSetId)}"
            class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[var(--primary)]/20 border border-[var(--primary)]/60 text-[var(--foreground)] hover:opacity-90 cursor-pointer">
            🃏 Ver álbum (${prog.done}/${prog.total})
          </button>
          <button type="button" data-jump-tab="collections"
            class="px-2.5 py-1 rounded-lg text-xs font-medium bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--primary)] cursor-pointer">
            ← Colecciones
          </button>
          <button type="button" id="btnClearHdCardSetBanner" title="Salir del filtro de este set"
            class="px-2 py-1 rounded-lg text-xs border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer">
            ✕ Salir
          </button>
        </div>
      `;
      return;
    }
  }
  if (hdCopilotFocus && Array.isArray(hdCopilotFocus.ids) && hdCopilotFocus.ids.length > 0) {
    const isStopPending = (sid) => {
      if (!sid) return false;
      if (sid.startsWith('mf.')) return !isMfPinDone(sid.slice(3));
      return !isDone(sid, false);
    };
    const pendCnt = hdCopilotFocus.ids.filter(isStopPending).length;
    const secSet = Array.isArray(hdCopilotFocus.sectionIds) ? new Set(hdCopilotFocus.sectionIds) : null;
    const hasSecSplit = Boolean(
      hdCopilotFocus.sectionLabel
      && secSet && secSet.size > 0
      && hdCopilotFocus.ids.some(id => !secSet.has(id))
    );
    const secPendCnt = hasSecSplit ? hdCopilotFocus.sectionIds.filter(isStopPending).length : 0;
    banner.classList.remove('hidden');
    banner.innerHTML = `
      <div class="min-w-0 flex-1 space-y-0.5">
        <div class="flex flex-wrap items-center gap-1.5 text-xs font-bold text-[var(--foreground)]">
          <span>🎯 Copiloto en Mapa: ${esc(hdCopilotFocus.label)}</span>
          <span class="pill ${pendCnt === 0 ? 'pill-done' : 'pill-boost'}">${pendCnt === 0 ? '✓ Completada' : `${pendCnt} pend.`}</span>
        </div>
        <div class="text-[11px] text-[var(--muted-foreground)] leading-snug">Mostrando solo tus paradas activas (sin pines completados ni ruido).</div>
      </div>
      <div class="flex flex-wrap items-center gap-1.5 shrink-0">
        ${(hasSecSplit && secPendCnt >= 1) ? `
          <button type="button" id="btnCopilotOnlySection"
            class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[var(--primary)]/20 border border-[var(--primary)]/60 text-[var(--foreground)] hover:opacity-90 cursor-pointer">
            🎯 Solo ${esc(hdCopilotFocus.sectionLabel)} (${secPendCnt})
          </button>
        ` : ''}
        <button type="button" id="btnReopenCopilotFromMap"
          class="px-2.5 py-1 rounded-lg text-xs font-medium bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--primary)] cursor-pointer">
          🎯 Copiloto
        </button>
        <button type="button" id="btnClearHdCopilotFocus"
          class="px-2 py-1 rounded-lg text-xs border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer">
          ✕ Salir
        </button>
      </div>
    `;
    return;
  }
  if (achModeSummary) {
    const m = computeMetrics();
    const doneCnt = ACH_EXACT_PRIMARY_HEXES.filter(rec => areAllLinkedAchsDone(rec.entries, m)).length;
    banner.classList.remove('hidden');
    banner.innerHTML = `
      <div class="min-w-0 flex-1 text-xs text-[var(--foreground)] leading-snug">
        <strong>🏅 Modo Logros del Mapa (${doneCnt}/${ACH_EXACT_PRIMARY_HEXES.length} ubicaciones exactas hechas)</strong> · Mostrando los pines exactos de logros secretos y de zona. Pulsa cualquiera para ver cómo sacarlo y marcarlo.
      </div>
      <div class="flex flex-wrap items-center gap-1.5 shrink-0">
        <button type="button" data-jump-tab="achievements"
          class="px-2.5 py-1 rounded-lg text-xs font-medium bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--primary)] cursor-pointer">
          🏅 Ir a Logros →
        </button>
        <button type="button" id="btnClearHdAchBanner"
          class="px-2 py-1 rounded-lg text-xs border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer">
          ✕ Salir
        </button>
      </div>
    `;
    return;
  }
  banner.classList.add('hidden');
  banner.innerHTML = '';
}

function focusAchSubOnMap(achId, sid, focusHex = null) {
  const sub = ACH_SUB_MAP_TARGETS.get(sid);
  if (!sub || sub.achId !== achId || !MF_DATA) return;
  hdActiveCardSetId = null;
  clearHdCopilotFocus(false);
  if (activeTab !== 'zonas') lastTabBeforeMap = activeTab;
  activeTab = 'zonas';
  ensureTabGroupOpen('zonas');
  safeSet('gtavi_panel_active_tab', 'zonas');
  realMapEngine = 'synced_hd';
  safeSet('gtavi_panel_map_engine', 'synced_hd');
  mapCatFilter = 'ALL';
  zoneFilter = 'ALL';
  macroRegionFilter = 'ALL';
  nightOnly = false;
  missableOnly = false;
  strict100Only = false;
  statBoostOnly = false;
  clearSearchInputs();
  if (statusFilter === 'noted') statusFilter = 'all';

  hdActiveAchievementId = achId;
  hdActiveAchSubId = sid;
  mfActiveSubs = new Set();
  saveMfActiveSubs('custom');

  const targetHex = (focusHex && MF_PIN_BY_HEX.has(focusHex)) ? focusHex : sub.pinHex;
  const p = MF_PINS[MF_PIN_BY_HEX.get(targetHex)];
  let framed = false;
  if (!focusHex && Array.isArray(sub.stops) && sub.stops.length > 1) {
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    sub.stops.forEach(st => {
      const idx = MF_PIN_BY_HEX.get(st.hex);
      if (idx !== undefined && MF_PINS[idx]) {
        const sp = MF_PINS[idx];
        if (sp[1] < minX) minX = sp[1];
        if (sp[1] > maxX) maxX = sp[1];
        if (sp[2] < minY) minY = sp[2];
        if (sp[2] > maxY) maxY = sp[2];
      }
    });
    if (minX < Infinity) {
      hdCam.cx = Math.round((minX + maxX) / 2);
      hdCam.cy = Math.round((minY + maxY) / 2);
      const span = Math.max(1200, (maxX - minX) * 1.1, (maxY - minY) * 1.55);
      hdCam.z = Math.max(0.85, Math.min(sub.zoom || 2.8, 5 - Math.log2(span / 460)));
      hdSelectedPinId = 'mf.' + targetHex;
      framed = true;
    }
  }
  if (!framed && p) {
    hdCam.cx = p[1];
    hdCam.cy = p[2];
    hdCam.z = focusHex ? Math.max(2.9, sub.zoom || 2.9) : (sub.zoom || 2.8);
    hdSelectedPinId = 'mf.' + targetHex;
  }
  render();
  if (!realMapExpanded) window.scrollTo({ top: 0, behavior: 'smooth' });
}

function focusAchievementOnMap(achId) {
  const target = ACHIEVEMENT_MAP_TARGETS[achId];
  if (!target || !MF_DATA) return;
  hdActiveCardSetId = null;
  hdActiveAchSubId = null;
  clearHdCopilotFocus(false);
  if (activeTab !== 'zonas') lastTabBeforeMap = activeTab;
  activeTab = 'zonas';
  ensureTabGroupOpen('zonas');
  safeSet('gtavi_panel_active_tab', 'zonas');
  realMapEngine = 'synced_hd';
  safeSet('gtavi_panel_map_engine', 'synced_hd');
  mapCatFilter = 'ALL';
  zoneFilter = 'ALL';
  macroRegionFilter = 'ALL';
  nightOnly = false;
  missableOnly = false;
  strict100Only = false;
  statBoostOnly = false;
  clearSearchInputs();
  const achDone = isAchEffectivelyDone(achId);
  if (statusFilter === 'noted' || (statusFilter === 'pending' && achDone) || (statusFilter === 'done' && !achDone)) {
    statusFilter = 'all';
  }
  hdActiveAchievementId = achId;

  if (target.subShorts || target.subPrefix) {
    const subSet = resolveAchSubSet(target);
    if (target.pinHex && MF_PIN_BY_HEX.has(target.pinHex)) {
      const p = MF_PINS[MF_PIN_BY_HEX.get(target.pinHex)];
      if (p) subSet.add(p[3]);
      mfActiveSubs = subSet;
      saveMfActiveSubs('custom');
      hdCam.cx = p[1];
      hdCam.cy = p[2];
      hdCam.z = target.zoom || 2.8;
      hdSelectedPinId = 'mf.' + target.pinHex;
    } else {
      mfActiveSubs = subSet;
      saveMfActiveSubs('custom');
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      for (let i = 0; i < MF_PINS.length; i++) {
        const p = MF_PINS[i];
        if (subSet.has(p[3]) || (Array.isArray(target.extraHexes) && target.extraHexes.includes(p[0]))) {
          if (p[1] < minX) minX = p[1];
          if (p[1] > maxX) maxX = p[1];
          if (p[2] < minY) minY = p[2];
          if (p[2] > maxY) maxY = p[2];
        }
      }
      if (minX < Infinity) {
        hdCam.cx = Math.round((minX + maxX) / 2);
        hdCam.cy = Math.round((minY + maxY) / 2);
        const span = Math.max(2200, maxX - minX, maxY - minY);
        hdCam.z = Math.max(0.85, Math.min(2.4, 5 - Math.log2(span / 460)));
      }
      hdSelectedPinId = null;
    }
  } else if (target.pinHex && MF_PIN_BY_HEX.has(target.pinHex)) {
    const p = MF_PINS[MF_PIN_BY_HEX.get(target.pinHex)];
    mfActiveSubs = new Set();
    saveMfActiveSubs('achievements');
    hdCam.cx = p[1];
    hdCam.cy = p[2];
    hdCam.z = target.zoom || 3.4;
    hdSelectedPinId = 'mf.' + target.pinHex;
  } else if (Array.isArray(target.extraHexes) && target.extraHexes.length) {
    mfActiveSubs = new Set();
    saveMfActiveSubs('custom');
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    target.extraHexes.forEach(h => {
      const idx = MF_PIN_BY_HEX.get(h);
      if (idx !== undefined && MF_PINS[idx]) {
        const p = MF_PINS[idx];
        if (p[1] < minX) minX = p[1];
        if (p[1] > maxX) maxX = p[1];
        if (p[2] < minY) minY = p[2];
        if (p[2] > maxY) maxY = p[2];
      }
    });
    if (minX < Infinity) {
      hdCam.cx = Math.round((minX + maxX) / 2);
      hdCam.cy = Math.round((minY + maxY) / 2);
      const span = Math.max(2400, maxX - minX, maxY - minY);
      hdCam.z = Math.max(0.85, Math.min(2.2, 5 - Math.log2(span / 460)));
    }
    hdSelectedPinId = null;
  }
  render();
  if (!realMapExpanded) window.scrollTo({ top: 0, behavior: 'smooth' });
}

function focusCardSetOnMap(setId, focusHex = null) {
  const cat = typeof getCardSetCatalog === 'function' ? getCardSetCatalog(setId) : null;
  if (!cat || !MF_DATA || cat.subIdx < 0) return;
  hdActiveAchievementId = null;
  hdActiveAchSubId = null;
  clearHdCopilotFocus(false);
  if (activeTab !== 'zonas') lastTabBeforeMap = activeTab;
  activeTab = 'zonas';
  ensureTabGroupOpen('zonas');
  safeSet('gtavi_panel_active_tab', 'zonas');
  realMapEngine = 'synced_hd';
  safeSet('gtavi_panel_map_engine', 'synced_hd');
  mapCatFilter = 'ALL';
  zoneFilter = 'ALL';
  macroRegionFilter = 'ALL';
  nightOnly = false;
  missableOnly = false;
  strict100Only = false;
  statBoostOnly = false;
  clearSearchInputs();

  hdActiveCardSetId = setId;
  mfActiveSubs = new Set([cat.subIdx]);
  saveMfActiveSubs('custom');

  if (focusHex && MF_PIN_BY_HEX.has(focusHex)) {
    const p = MF_PINS[MF_PIN_BY_HEX.get(focusHex)];
    const cardEntry = typeof getCardByMfHex === 'function' ? getCardByMfHex(focusHex) : null;
    const cardDone = cardEntry ? isCardEntryDone(cardEntry, userState) : isMfPinDone(focusHex);
    if (statusFilter === 'noted' || (statusFilter === 'pending' && cardDone) || (statusFilter === 'done' && !cardDone)) {
      statusFilter = 'all';
    }
    hdCam.cx = p[1];
    hdCam.cy = p[2];
    hdCam.z = 3.2;
    hdSelectedPinId = 'mf.' + focusHex;
    render();
    if (!realMapExpanded) window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(`🃏 Carta enfocada: ${cardEntry ? cardEntry.title : (p[4] || cat.set.title)}`);
    return;
  }

  const prog = getCardSetProgress(setId, userState);
  if (statusFilter === 'noted' || (statusFilter === 'pending' && prog.setDone)) {
    statusFilter = 'all';
  }
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (let i = 0; i < MF_PINS.length; i++) {
    const p = MF_PINS[i];
    if (p[3] !== cat.subIdx) continue;
    const done = isMfPinDone(p[0]);
    if (prog.done < prog.total && done) continue;
    if (p[1] < minX) minX = p[1];
    if (p[1] > maxX) maxX = p[1];
    if (p[2] < minY) minY = p[2];
    if (p[2] > maxY) maxY = p[2];
  }
  if (minX === Infinity) {
    for (let i = 0; i < MF_PINS.length; i++) {
      const p = MF_PINS[i];
      if (p[3] !== cat.subIdx) continue;
      if (p[1] < minX) minX = p[1];
      if (p[1] > maxX) maxX = p[1];
      if (p[2] < minY) minY = p[2];
      if (p[2] > maxY) maxY = p[2];
    }
  }
  if (minX < Infinity) {
    hdCam.cx = Math.round((minX + maxX) / 2);
    hdCam.cy = Math.round((minY + maxY) / 2);
    const span = Math.max(2400, maxX - minX, maxY - minY);
    hdCam.z = Math.max(0.9, Math.min(2.5, 5 - Math.log2(span / 460)));
  }
  hdSelectedPinId = null;
  render();
  if (!realMapExpanded) window.scrollTo({ top: 0, behavior: 'smooth' });
  const rem = Math.max(0, prog.total - prog.done);
  showToast(`🃏 ${cat.set.title}: ${prog.done}/${prog.total} cartas (${rem} pend.)`);
}

function focusAllPendingCardsOnMap(recOnly = false) {
  if (!MF_DATA || typeof getCardSetCatalog !== 'function') return;
  hdActiveAchievementId = null;
  hdActiveAchSubId = null;
  clearHdCopilotFocus(false);
  if (activeTab !== 'zonas') lastTabBeforeMap = activeTab;
  activeTab = 'zonas';
  ensureTabGroupOpen('zonas');
  safeSet('gtavi_panel_active_tab', 'zonas');
  realMapEngine = 'synced_hd';
  safeSet('gtavi_panel_map_engine', 'synced_hd');
  mapCatFilter = 'ALL';
  zoneFilter = 'ALL';
  macroRegionFilter = 'ALL';
  nightOnly = false;
  missableOnly = false;
  strict100Only = false;
  statBoostOnly = false;
  clearSearchInputs();
  statusFilter = 'pending';

  if (recOnly) {
    const recSubSet = new Set();
    (D.CARD_SETS || []).forEach(cs => {
      if (!cs.recommended) return;
      const cat = getCardSetCatalog(cs.id);
      if (cat && cat.subIdx >= 0) recSubSet.add(cat.subIdx);
    });
    hdActiveCardSetId = 'REC_CARDS';
    mfActiveSubs = recSubSet;
    saveMfActiveSubs('custom');
  } else {
    hdActiveCardSetId = 'ALL_CARDS';
    mfActiveSubs = buildPresetSubSet('cards_all');
    saveMfActiveSubs('cards_all');
  }

  hdCam.cx = HD_JUMPS.all.cx;
  hdCam.cy = HD_JUMPS.all.cy;
  hdCam.z = HD_JUMPS.all.z;
  hdSelectedPinId = null;
  render();
  if (!realMapExpanded) window.scrollTo({ top: 0, behavior: 'smooth' });
  const m = computeMetrics();
  const rem = recOnly
    ? Math.max(0, m.cardsTotalRec - m.cardsCollectedRec)
    : Math.max(0, m.cardsTotalAll - m.cardsCollectedTotal);
  showToast(recOnly
    ? `⭐ Mostrando ${rem} cartas pendientes de los 15 sets recomendados`
    : `🃏 Mostrando ${rem} cartas pendientes de los 18 sets`);
}

function buildPresetSubSet(presetId) {
  const set = new Set();
  if (!MF_DATA) return set;
  if (presetId === 'only_panel' || presetId === 'achievements') return set;
  if (presetId === 'remaining_100') return buildRemaining100SubSet(computeMetrics());
  for (let i = 0; i < MF_SUBS.length; i++) {
    const [catIdx, fullKey] = MF_SUBS[i];
    const catKey = MF_CATS[catIdx] ? MF_CATS[catIdx][0] : '';
    const shortKey = fullKey.includes('|') ? fullKey.split('|')[1] : fullKey;
    if (presetId === 'all') {
      set.add(i);
    } else if (presetId === 'weapons_cars') {
      if (MF_PRESET_WEAPONS_CARS_SHORTS.has(shortKey)) set.add(i);
    } else if (presetId === 'collectibles') {
      if (catKey === 'collectibles' || MF_PRESET_COLLECTIBLES_100_ACT_SHORTS.has(shortKey)) set.add(i);
    } else if (presetId === 'underwater_33') {
      if (shortKey === 'underwater-discovery') set.add(i);
    } else if (presetId === 'cards_all') {
      if (shortKey.startsWith('cards-')) set.add(i);
    } else if (presetId === 'heists') {
      if (catKey === 'illegal-operations' || MF_PRESET_HEIST_STORE_SHORTS.has(shortKey)) set.add(i);
    }
  }
  return set;
}

let mfActivePreset = safeGet('gtavi_panel_mf_preset', 'weapons_cars');
let mfActiveSubs = new Set();
let mfDrawerOpen = false;
let mfDrawerQuery = '';
let mfOpenCatKeys = new Set(['collectibles', 'unique-finds', 'illegal-operations']);
let hdShowCorePins = safeGet('gtavi_panel_hd_core_pins', '1') !== '0';
let hdDrawnMfPins = [];
let hdMfHoverHex = null;
let hdLastCanvasW = 0;
let hdLastCanvasH = 0;
let hdLastCanvasDpr = 0;

if (MF_DATA) {
  try {
    const savedRaw = safeGet('gtavi_panel_mf_subs', null);
    if (savedRaw !== null) {
      const arr = JSON.parse(savedRaw);
      if (Array.isArray(arr)) {
        arr.forEach(k => {
          if (MF_SUB_BY_KEY.has(k)) mfActiveSubs.add(MF_SUB_BY_KEY.get(k));
        });
      }
    } else {
      mfActiveSubs = buildPresetSubSet('weapons_cars');
      mfActivePreset = 'weapons_cars';
    }
  } catch (_) {
    mfActiveSubs = buildPresetSubSet('weapons_cars');
    mfActivePreset = 'weapons_cars';
  }
}

function getEffectiveMfSubSet() {
  if (!MF_DATA) return MF_EMPTY_SET;
  if (nightOnly || missableOnly || strict100Only || statBoostOnly || statusFilter === 'noted') return MF_EMPTY_SET;
  if (mapCatFilter === 'ALL' && mfActivePreset === 'remaining_100') return getRemaining100Cache().subs;
  if (mapCatFilter === 'ALL') return mfActiveSubs;
  if (mfActivePreset === 'only_panel' || mapCatFilter === 'custom_pin') return MF_EMPTY_SET;
  if (!MF_CAT_SUB_CACHE.has(mapCatFilter)) {
    const allowList = MF_PANEL_CAT_SUB_SHORTS[mapCatFilter] || [];
    const allowSet = new Set(allowList);
    const s = new Set();
    for (let i = 0; i < MF_SUBS.length; i++) {
      const fullKey = MF_SUBS[i][1] || '';
      const shortKey = fullKey.includes('|') ? fullKey.split('|')[1] : fullKey;
      if (allowSet.has(shortKey) || (mapCatFilter === 'collections' && shortKey.startsWith('cards-'))) {
        s.add(i);
      }
    }
    MF_CAT_SUB_CACHE.set(mapCatFilter, s);
  }
  const catSet = MF_CAT_SUB_CACHE.get(mapCatFilter);
  if (mfActivePreset === 'underwater_33' || mfActivePreset === 'cards_all') {
    const inter = new Set();
    mfActiveSubs.forEach(idx => { if (catSet.has(idx)) inter.add(idx); });
    return inter;
  }
  return catSet;
}

// ========================================================================
// 🏁 SOLO LO QUE ME QUEDA (remaining_100): capas/pines solo de lo pendiente
// ========================================================================
// Cada regla: si algún c100/logro sigue pendiente → activar esas capas (si su subfiltro está ON).
// 'cat|short' fuerza categoría exacta (p. ej. gasolineras de tiendas, no de vehículos).
const REMAINING_100_RULES = [
  { bucket: 'smash_n_grabs',   c100: ['c100.smash_n_grabs'], ach: ['ach.retail_therapy', 'ach.sneakthief'], shorts: ['jewelry-store', 'jewelry-store-high-end', 'pawn-shop'] },
  { bucket: 'stick_ups',       c100: ['c100.stick_ups'], shorts: ['stores|gas-station', 'stores|liquor-store', 'stores|fast-food', 'stores|convenience-store'] },
  { bucket: 'waink',           c100: ['c100.waink'], ach: ['ach.you_wainker'], shorts: ['landmark', 'curiosity', 'sculpture', 'no-flusher-tag', 'peewees-billboard'] },
  { bucket: 'magazines',       c100: ['c100.magazines'], shorts: ['magazine', 'book-swap'] },
  { bucket: 'flamingos',       c100: ['c100.flamingos'], shorts: ['cocaine-flamingo'] },
  { bucket: 'styles',          c100: ['c100.styles'], shorts: ['tattoo-magazine', 'watch'] },
  { bucket: 'races',           c100: ['c100.races', 'c100.race_challenges'], ach: ['ach.earn_cash'], shorts: ['racing', 'race-gellhorn-raceway', 'race-hit-n-run-vc', 'race-animal-crackers', 'race-thrillbilly-mud-club', 'race-ambrosia-raceway', 'race-hamlet-boone-speedway'] },
  { bucket: 'shooting_ranges', c100: ['c100.shooting_ranges'], ach: ['ach.shootist'], shorts: ['shooting-range'] },
  { bucket: 'pool',            c100: ['c100.pool'], shorts: ['pool-table'] },
  { bucket: 'basketball',      c100: ['c100.basketball'], shorts: ['basketball'] },
  { bucket: 'drones',          c100: ['c100.drones'], ach: ['ach.top_fun'], shorts: ['drone-race'] },
  { bucket: 'stunts_car',      c100: ['c100.stunts'], ach: ['ach.cunning_stunts'], shorts: ['stunt-jump'] },
  { bucket: 'stunts_air',      c100: ['c100.stunts'], ach: ['ach.cunning_stunts'], shorts: ['under-the-bridge', 'knife-flight', 'base-jump'] },
  { bucket: 'gangs',           c100: ['c100.gang_ops'], ach: ['ach.pest_control'], prefix: 'gang-' },
  { bucket: 'banks',           c100: ['c100.bank_jobs'], shorts: ['stores|bank', 'stores|big-bank'] },
  { bucket: 'banks',           c100: ['c100.vaults'], ach: ['ach.max_withdrawal'], shorts: ['stores|big-bank'] },
  { bucket: 'banks',           c100: ['c100.payday_loans'], shorts: ['stores|payday-loans'] },
  { bucket: 'diving',          c100: ['c100.underwater', 'c100.kenton_sets'], ach: ['ach.no_boat_accident'], shorts: ['underwater-discovery'] },
  { bucket: 'meditation',      c100: ['c100.meditation'], ach: ['ach.positive_mental'], shorts: ['meditation'] },
  { bucket: 'playlists',       c100: ['c100.playlists'], shorts: ['playlist'] },
  { bucket: 'video_games',     c100: ['c100.video_games'], ach: ['ach.stick_fiddler'], shorts: ['arcade'] },
  { bucket: 'minigolf',        c100: ['c100.minigolf'], shorts: ['mini-golf'] },
  { bucket: 'hunting',         c100: ['c100.bret_decks'], ach: ['ach.fair_game'], shorts: ['hunting', 'hunting-area', 'legendary-animal'] },
  { bucket: 'fences',          c100: ['c100.marked_bills'], ach: ['ach.dime_dollar'], shorts: ['fence'] }
];

const REM100_ACH_BUCKET_MAP = {
  'ach.retail_therapy': 'smash_n_grabs',
  'ach.sneakthief': 'smash_n_grabs',
  'ach.no_boat_accident': 'diving',
  'ach.supply_demand': 'randy',
  'ach.fair_game': 'hunting',
  'ach.pest_control': 'gangs',
  'ach.max_withdrawal': 'banks',
  'ach.shootist': 'shooting_ranges',
  'ach.top_fun': 'drones',
  'ach.earn_cash': 'races',
  'ach.cunning_stunts': 'stunts_car',
  'ach.stick_fiddler': 'video_games',
  'ach.positive_mental': 'meditation',
  'ach.dont_touch_deck': 'cards',
  'ach.you_wainker': 'waink',
  'ach.little_boxes': 'garages',
  'ach.dime_dollar': 'fences'
};

const REM100_SHORT_BUCKET_MAP = {
  'shooting-range': 'shooting_ranges',
  'pool-table': 'pool',
  'basketball': 'basketball',
  'arcade': 'video_games',
  'mini-golf': 'minigolf',
  'racing': 'races',
  'stunt-jump': 'stunts_car',
  'hunting': 'hunting'
};

let rem100DisabledIds = new Set();
let rem100FilterRev = 0;
try {
  const savedRemDis = safeGet('gtavi_panel_rem100_disabled', null);
  if (savedRemDis) {
    const arr = JSON.parse(savedRemDis);
    if (Array.isArray(arr)) arr.forEach(id => { if (typeof id === 'string' && id) rem100DisabledIds.add(id); });
  }
} catch (_) {}

function saveRem100Disabled() {
  rem100FilterRev++;
  safeSet('gtavi_panel_rem100_disabled', JSON.stringify(Array.from(rem100DisabledIds)));
}

function isRem100BucketOn(bucketId) {
  return !rem100DisabledIds.has(bucketId);
}

function remC100Pend(m, id) { return !(m && m.c100Map && m.c100Map[id] && m.c100Map[id].done); }
function remAchPend(m, id) { return !(m && m.achEffectiveMap && m.achEffectiveMap[id] && m.achEffectiveMap[id].done); }

function getRemaining100Buckets(m) {
  const list = [];
  if (!MF_DATA || !m) return list;
  const c = id => remC100Pend(m, id);
  const a = id => remAchPend(m, id);
  const c100Badge = (id) => {
    const st = m.c100Map && m.c100Map[id];
    return st ? `${st.cur}/${st.target}` : '';
  };

  // 1. Logros exactos / Extraños y Locos / logros con capas exclusivas
  let pendingAchMapCount = 0;
  for (const [achId, target] of Object.entries(ACHIEVEMENT_MAP_TARGETS)) {
    if (!a(achId)) continue;
    const subs = ACH_SUBS_BY_ACH_ID.get(achId);
    if (subs && subs.length) {
      const pendSubs = subs.filter(s => !isSubDone(s.sid, !!(s.item && s.item.defaultDone))).length;
      if (pendSubs > 0) pendingAchMapCount += pendSubs;
      continue;
    }
    const hasExact = (target.pinHex && MF_PIN_BY_HEX.has(target.pinHex))
      || (Array.isArray(target.extraHexes) && target.extraHexes.some(h => MF_PIN_BY_HEX.has(h)));
    const isAchOnlyLayer = Boolean((target.subShorts || target.subPrefix) && !REM100_ACH_BUCKET_MAP[achId]);
    if (hasExact || isAchOnlyLayer) pendingAchMapCount++;
  }
  if (pendingAchMapCount > 0) {
    list.push({ id: 'ach_exact', label: '🏅 Logros', badge: String(pendingAchMapCount), title: 'Ubicaciones exactas de logros pendientes (incl. Extraños y Locos y Gunslinger)' });
  }

  // 2. Cartas coleccionables
  if ((c('c100.cards') || a('ach.dont_touch_deck')) && typeof getCardSetCatalog === 'function') {
    let pendSets = 0;
    (D.CARD_SETS || []).forEach(cs => {
      const cat = getCardSetCatalog(cs.id);
      if (!cat || cat.subIdx < 0) return;
      const prog = getCardSetProgress(cs.id, userState);
      if (prog && prog.setDone) return;
      if (cs.recommended || (prog && prog.done > 0)) pendSets++;
    });
    if (pendSets > 0) {
      list.push({ id: 'cards', label: '🃏 Cartas', badge: `${pendSets} sets`, title: 'Sets de cartas pendientes (recomendados + iniciados)' });
    }
  }

  // 3. Bancos, cámaras acorazadas y préstamos
  if (c('c100.bank_jobs') || c('c100.vaults') || a('ach.max_withdrawal') || c('c100.payday_loans')) {
    const remBanks = (c('c100.bank_jobs') ? Math.max(0, (m.c100Map['c100.bank_jobs']?.target || 22) - (m.c100Map['c100.bank_jobs']?.cur || 0)) : 0)
      + ((c('c100.vaults') || a('ach.max_withdrawal')) ? Math.max(0, (m.c100Map['c100.vaults']?.target || 8) - (m.c100Map['c100.vaults']?.cur || 0)) : 0)
      + (c('c100.payday_loans') ? Math.max(0, (m.c100Map['c100.payday_loans']?.target || 7) - (m.c100Map['c100.payday_loans']?.cur || 0)) : 0);
    list.push({ id: 'banks', label: '🏦 Bancos', badge: remBanks > 0 ? `${remBanks} pend.` : '', title: 'Bancos, cámaras acorazadas y préstamos pendientes' });
  }

  if (c('c100.smash_n_grabs') || a('ach.retail_therapy') || a('ach.sneakthief')) {
    list.push({ id: 'smash_n_grabs', label: '💎 Joyerías', badge: c100Badge('c100.smash_n_grabs'), title: 'Alunizajes, joyerías y casas de empeño' });
  }
  if (c('c100.stick_ups')) {
    list.push({ id: 'stick_ups', label: '🏪 Tiendas', badge: c100Badge('c100.stick_ups'), title: 'Atracos a tiendas (gasolineras, licorerías, comida rápida)' });
  }
  if (c('c100.gang_ops') || a('ach.pest_control')) {
    list.push({ id: 'gangs', label: '💀 Bandas', badge: c100Badge('c100.gang_ops'), title: 'Operaciones de bandas pendientes' });
  }
  if (c('c100.flamingos')) {
    list.push({ id: 'flamingos', label: '🦩 Flamencos', badge: c100Badge('c100.flamingos'), title: 'Flamencos de cocaína' });
  }
  if (c('c100.stunts') || a('ach.cunning_stunts')) {
    const stuntBadge = c100Badge('c100.stunts');
    list.push({ id: 'stunts_car', label: '🚗 Acrob. Coche', badge: stuntBadge, title: 'Saltos acrobáticos en coche o moto (130)' });
    list.push({ id: 'stunts_air', label: '✈️ Puentes / Aéreas', badge: stuntBadge, title: 'Bajo el puente (202), vuelos a cuchillo (40) y saltos base (25) en avión/helicóptero' });
  }
  if (c('c100.waink') || a('ach.you_wainker')) {
    list.push({ id: 'waink', label: '📱 WAiNK', badge: c100Badge('c100.waink'), title: '108 ubicaciones WAiNK (monumentos, curiosidades, esculturas, #NOFLUSHERS y vallas Peewee)' });
  }
  if (c('c100.magazines')) {
    list.push({ id: 'magazines', label: '📖 Revistas', badge: c100Badge('c100.magazines'), title: 'Revistas e intercambios de libros' });
  }
  if (c('c100.styles')) {
    list.push({ id: 'styles', label: '💈 Estilos', badge: c100Badge('c100.styles'), title: 'Solo revistas de estilo/tatuajes (46) y relojes coleccionables (34)' });
  }
  if (c('c100.races') || c('c100.race_challenges') || a('ach.earn_cash')) {
    list.push({ id: 'races', label: '🏎️ Carreras', badge: c100Badge('c100.races'), title: 'Carreras y desafíos de carrera' });
  }
  if (c('c100.shooting_ranges') || a('ach.shootist')) {
    list.push({ id: 'shooting_ranges', label: '🎯 Tiro', badge: c100Badge('c100.shooting_ranges'), title: 'Galerías de tiro (42 oros)' });
  }
  if (c('c100.drones') || a('ach.top_fun')) {
    list.push({ id: 'drones', label: '🛸 Drones', badge: c100Badge('c100.drones'), title: 'Carreras de drones Top Fun' });
  }
  if (c('c100.underwater') || c('c100.kenton_sets') || a('ach.no_boat_accident')) {
    list.push({ id: 'diving', label: '🤿 Buceo', badge: c100Badge('c100.underwater'), title: 'Hallazgos submarinos y pecios de Kenton' });
  }
  if (c('c100.bret_decks') || a('ach.fair_game')) {
    list.push({ id: 'hunting', label: '🦌 Caza', badge: c100Badge('c100.bret_decks'), title: 'Listas de caza de Bret y animales únicos' });
  }
  if (c('c100.meditation') || a('ach.positive_mental')) {
    list.push({ id: 'meditation', label: '🧘 Meditación', badge: c100Badge('c100.meditation'), title: 'Sesiones de meditación' });
  }
  if (c('c100.playlists')) {
    list.push({ id: 'playlists', label: '🎵 Playlists', badge: c100Badge('c100.playlists'), title: 'Pósters de playlists únicas' });
  }
  if (c('c100.pool')) {
    list.push({ id: 'pool', label: '🎱 Billar', badge: c100Badge('c100.pool'), title: 'Partidas de billar' });
  }
  if (c('c100.basketball')) {
    list.push({ id: 'basketball', label: '🏀 Basket', badge: c100Badge('c100.basketball'), title: 'Partidos de baloncesto' });
  }
  if (c('c100.video_games') || a('ach.stick_fiddler')) {
    list.push({ id: 'video_games', label: '🕹️ Arcade', badge: c100Badge('c100.video_games'), title: 'Recreativas Arcade y videojuegos' });
  }
  if (c('c100.minigolf')) {
    list.push({ id: 'minigolf', label: '⛳ Mini-Golf', badge: c100Badge('c100.minigolf'), title: 'Campos de Mini-Golf' });
  }
  if (c('c100.marked_bills') || a('ach.dime_dollar')) {
    list.push({ id: 'fences', label: '💵 Receptadores', badge: '', title: 'Receptadores / lavado de billetes marcados' });
  }
  if (a('ach.supply_demand')) {
    list.push({ id: 'randy', label: '🚗 Randy', badge: `${m.randyDone}/${m.randyTotal}`, title: 'Lista de vehículos de Randy' });
  }
  if (a('ach.little_boxes')) {
    list.push({ id: 'garages', label: '🏠 Garajes', badge: `${m.purchasableGaragesDone || 0}/8`, title: 'Garajes comprables (Little Boxes)' });
  }
  const pendingCustomCount = (userState.customPins || []).filter(p => !p.done).length
    + (userState.customTasks || []).filter(t => !t.done).length;
  if (pendingCustomCount > 0) {
    list.push({ id: 'custom_pins', label: '📌 Mis Pines', badge: String(pendingCustomCount), title: 'Tus pines y objetivos personalizados pendientes' });
  }
  return list;
}

function buildRemaining100SubSet(m) {
  const set = new Set();
  if (!MF_DATA || !m) return set;
  const wantShort = new Set();
  const wantFull = new Set();
  const wantPrefixes = [];
  REMAINING_100_RULES.forEach(rule => {
    if (!isRem100BucketOn(rule.bucket)) return;
    const pend = (rule.c100 || []).some(id => remC100Pend(m, id)) || (rule.ach || []).some(id => remAchPend(m, id));
    if (!pend) return;
    (rule.shorts || []).forEach(s => (s.includes('|') ? wantFull : wantShort).add(s));
    if (rule.prefix) wantPrefixes.push(rule.prefix);
  });
  for (let i = 0; i < MF_SUBS.length; i++) {
    const [catIdx, fullKey] = MF_SUBS[i];
    const catKey = MF_CATS[catIdx] ? MF_CATS[catIdx][0] : '';
    const shortKey = fullKey.includes('|') ? fullKey.split('|')[1] : fullKey;
    if (wantShort.has(shortKey) || wantFull.has(fullKey) || wantFull.has(`${catKey}|${shortKey}`)
      || wantPrefixes.some(p => shortKey.startsWith(p))) {
      set.add(i);
    }
  }
  // Cartas: solo sets sin terminar (recomendados + extra ya empezados)
  if (isRem100BucketOn('cards') && (remC100Pend(m, 'c100.cards') || remAchPend(m, 'ach.dont_touch_deck')) && typeof getCardSetCatalog === 'function') {
    (D.CARD_SETS || []).forEach(cs => {
      const cat = getCardSetCatalog(cs.id);
      if (!cat || cat.subIdx < 0) return;
      const prog = getCardSetProgress(cs.id, userState);
      if (prog && prog.setDone) return;
      if (cs.recommended || (prog && prog.done > 0)) set.add(cat.subIdx);
    });
  }
  // Cualquier otro logro pendiente con capas propias
  for (const [achId, target] of Object.entries(ACHIEVEMENT_MAP_TARGETS)) {
    if (achId === 'ach.dont_touch_deck' || achId === 'ach.cunning_stunts') continue;
    if (!target.subShorts && !target.subPrefix) continue;
    if (!remAchPend(m, achId)) continue;
    const bucketId = REM100_ACH_BUCKET_MAP[achId] || 'ach_exact';
    if (!isRem100BucketOn(bucketId)) continue;
    resolveAchSubSet(target).forEach(idx => {
      if (achId === 'ach.master_none' && MF_SUBS[idx]) {
        const fk = MF_SUBS[idx][1] || '';
        const sk = fk.includes('|') ? fk.split('|')[1] : fk;
        const dedicated = REM100_SHORT_BUCKET_MAP[sk];
        if (dedicated && !isRem100BucketOn(dedicated)) return;
      }
      set.add(idx);
    });
  }
  return set;
}

function getRemainingAchExactHexSet(m) {
  const set = new Set();
  if (!MF_DATA || !m || !isRem100BucketOn('ach_exact')) return set;
  for (const [achId, target] of Object.entries(ACHIEVEMENT_MAP_TARGETS)) {
    if (!remAchPend(m, achId)) continue;
    const subs = ACH_SUBS_BY_ACH_ID.get(achId);
    if (subs && subs.length) {
      subs.forEach(s => {
        if (isSubDone(s.sid, !!(s.item && s.item.defaultDone))) return;
        s.stops.forEach(st => { if (st && st.hex) set.add(st.hex); });
      });
      continue;
    }
    if (target.pinHex && MF_PIN_BY_HEX.has(target.pinHex)) set.add(target.pinHex);
    if (Array.isArray(target.extraHexes)) target.extraHexes.forEach(h => { if (MF_PIN_BY_HEX.has(h)) set.add(h); });
  }
  return set;
}

let _rem100Cache = { rev: -1, fRev: -1, ref: null, subs: null, hexes: null, buckets: null };
function getRemaining100Cache() {
  if (_rem100Cache.subs && _rem100Cache.rev === stateRevision && _rem100Cache.fRev === rem100FilterRev && _rem100Cache.ref === userState) return _rem100Cache;
  const m = computeMetrics();
  _rem100Cache = {
    rev: stateRevision,
    fRev: rem100FilterRev,
    ref: userState,
    subs: buildRemaining100SubSet(m),
    hexes: getRemainingAchExactHexSet(m),
    buckets: getRemaining100Buckets(m)
  };
  return _rem100Cache;
}

function isRemaining100ModeActive() {
  return Boolean(MF_DATA && mfActivePreset === 'remaining_100' && mapCatFilter === 'ALL'
    && !hdActiveAchievementId && !hdActiveCardSetId);
}

function hasPendingLinkedAch(itemId, m) {
  const entries = ACH_BY_PANEL_ID.get(itemId);
  return Boolean(entries && entries.length && !areAllLinkedAchsDone(entries, m));
}

function isCorePinNeededForRemaining(item, m) {
  if (!item) return false;
  if (item.isCustomPin || item.isCustom) return isRem100BucketOn('custom_pins') && !item.done;
  if (isRem100BucketOn('ach_exact') && hasPendingLinkedAch(item.id, m)) return true;
  const c = id => remC100Pend(m, id);
  const a = id => remAchPend(m, id);
  const id = String(item.id || '');
  if (id.startsWith('range.')) return isRem100BucketOn('shooting_ranges') && (c('c100.shooting_ranges') || a('ach.shootist'));
  if (id.startsWith('drone.')) return isRem100BucketOn('drones') && (c('c100.drones') || a('ach.top_fun'));
  if (id.startsWith('vault.')) return isRem100BucketOn('banks') && (c('c100.vaults') || a('ach.max_withdrawal'));
  if (id.startsWith('bank.')) return isRem100BucketOn('banks') && c('c100.bank_jobs');
  if (id.startsWith('loan.')) return isRem100BucketOn('banks') && c('c100.payday_loans');
  switch (item.tab) {
    case 'gangs': return isRem100BucketOn('gangs') && (c('c100.gang_ops') || a('ach.pest_control'));
    case 'diving': return isRem100BucketOn('diving') && (c('c100.kenton_sets') || c('c100.underwater') || a('ach.no_boat_accident'));
    case 'hunting': return isRem100BucketOn('hunting') && (c('c100.bret_decks') || a('ach.fair_game'));
    case 'randy': return isRem100BucketOn('randy') && a('ach.supply_demand');
    case 'garages': return isRem100BucketOn('garages') && a('ach.little_boxes') && String(item.badge || item.category || '').startsWith('Comprables');
    case 'collections':
      if (id.startsWith('med.')) return isRem100BucketOn('meditation') && (c('c100.meditation') || a('ach.positive_mental'));
      if (id.startsWith('pl.') || id.includes('poster') || id.includes('playlist')) return isRem100BucketOn('playlists') && c('c100.playlists');
      return false;
    default:
      // weapons, vehicles, easter_eggs, style_money y resto: solo con logro pendiente vinculado (ya cubierto arriba)
      return false;
  }
}

function pruneHiddenSelectedHdPin() {
  if (!hdSelectedPinId) return;
  if (hdCopilotFocus && Array.isArray(hdCopilotFocus.ids) && hdCopilotFocus.ids.includes(hdSelectedPinId)) {
    return;
  }
  const remActive = isRemaining100ModeActive();
  const remMfAchActive = remActive && !nightOnly && !missableOnly && !strict100Only && !statBoostOnly && statusFilter !== 'noted';
  let keep = false;
  if (hdSelectedPinId.startsWith('mf.')) {
    const hex = hdSelectedPinId.slice(3);
    const pIdx = MF_PIN_BY_HEX.get(hex);
    if (pIdx !== undefined && MF_PINS[pIdx]) {
      const pin = MF_PINS[pIdx];
      const targetZoneIdxSet = getActiveZoneIdxSet();
      const achModeActive = mfActivePreset === 'achievements' && mapCatFilter === 'ALL' && !nightOnly && !missableOnly && !strict100Only && !statBoostOnly && statusFilter !== 'noted';
      if (achModeActive && ACH_EXACT_HEX_SET.has(hex)) {
        const entries = ACH_BY_MF_HEX.get(hex) || [];
        const achDone = areAllLinkedAchsDone(entries);
        const isSpotlight = Boolean(hdActiveAchievementId && entries.some(e => e.achId === hdActiveAchievementId));
        keep = (!targetZoneIdxSet || targetZoneIdxSet.has(MF_PIN_ZONE_IDX[pIdx]))
          && (isSpotlight || (!(statusFilter === 'pending' && achDone) && !(statusFilter === 'done' && !achDone)));
      } else {
        const effSubs = getEffectiveMfSubSet();
        const inSpot = getActiveAchSpotlightHexSet().has(hex);
        const inRem = remMfAchActive && getRemaining100Cache().hexes.has(hex);
        const done = inRem ? false : isMfPinDone(hex);
        keep = (effSubs.has(pin[3]) || inSpot || inRem)
          && (inSpot || !targetZoneIdxSet || targetZoneIdxSet.has(MF_PIN_ZONE_IDX[pIdx]))
          && (inSpot || (!(statusFilter === 'pending' && done) && !(statusFilter === 'done' && !done)));
      }
    }
  } else if (hdShowCorePins) {
    if (hdPinsData.length === 0) refreshHdPinsData();
    const item = hdPinsData.find(p => p.id === hdSelectedPinId);
    if (item) {
      const remM = remActive ? computeMetrics() : null;
      const remKeepDone = remActive && isRem100BucketOn('ach_exact') && hasPendingLinkedAch(item.id, remM);
      keep = (mapCatFilter === 'ALL' || item.tab === mapCatFilter)
        && (!remActive || isCorePinNeededForRemaining(item, remM))
        && matchesZoneAndMacroFilter(item.zone)
        && (!nightOnly || isItemNight(item))
        && (!missableOnly || isItemMissable(item))
        && (!strict100Only || isItemStrict100(item))
        && (!statBoostOnly || isItemStatBoost(item))
        && !(statusFilter === 'pending' && item.done && !remKeepDone)
        && !(statusFilter === 'done' && !item.done)
        && !(statusFilter === 'noted' && !(getNote(item.id) || '').trim());
    }
  }
  if (!keep) {
    hdSelectedPinId = null;
    renderHdPopup();
  }
}

function saveMfActiveSubs(presetName = 'custom') {
  mfActivePreset = presetName;
  const keys = [];
  mfActiveSubs.forEach(idx => {
    if (MF_SUBS[idx]) keys.push(MF_SUBS[idx][1]);
  });
  safeSet('gtavi_panel_mf_subs', JSON.stringify(keys));
  safeSet('gtavi_panel_mf_preset', mfActivePreset);
}

function countActiveMfPins(subSet = null) {
  const target = subSet || getEffectiveMfSubSet();
  let total = 0;
  target.forEach(idx => {
    if (MF_SUBS[idx]) total += (MF_SUBS[idx][5] || 0);
  });
  return total;
}

function buildMfSubStatsMap(subSet = null) {
  const target = subSet || getEffectiveMfSubSet();
  const doneCounts = new Int32Array(MF_SUBS.length);
  for (let i = 0; i < MF_PINS.length; i++) {
    const p = MF_PINS[i];
    if (target.has(p[3]) && isMfPinDone(p[0])) {
      doneCounts[p[3]]++;
    }
  }
  return doneCounts;
}

function renderMfDrawerBody() {
  const listHost = document.getElementById('mfDrawerList');
  if (!listHost || !MF_DATA) return;
  const effSubs = getEffectiveMfSubSet();
  const q = mfDrawerQuery.trim().toLowerCase();
  const doneCounts = buildMfSubStatsMap(effSubs);
  const parts = [];

  for (let cIdx = 0; cIdx < MF_CATS.length; cIdx++) {
    const [catKey, catLabel, catIcon, catColor] = MF_CATS[cIdx];
    const catSubs = [];
    let catActive = 0;
    let catTotalPins = 0;
    let catActivePins = 0;

    for (let sIdx = 0; sIdx < MF_SUBS.length; sIdx++) {
      const s = MF_SUBS[sIdx];
      if (s[0] !== cIdx) continue;
      const fullKey = s[1];
      const label = s[2];
      const shortKey = fullKey.includes('|') ? fullKey.split('|')[1] : fullKey;
      const isOn = effSubs.has(sIdx);
      catTotalPins += s[5];
      if (isOn) { catActive++; catActivePins += s[5]; }
      if (q && !label.toLowerCase().includes(q) && !shortKey.toLowerCase().includes(q)) {
        continue;
      }
      catSubs.push({ sIdx, s, isOn, done: doneCounts[sIdx] });
    }
    if (q && catSubs.length === 0) continue;

    const catCountForHeader = MF_SUBS.filter(s => s[0] === cIdx).length;
    const isOpen = q ? true : mfOpenCatKeys.has(catKey);
    parts.push(`
      <div class="rounded-lg border border-[var(--card-border)] bg-[var(--card)]/60 overflow-hidden">
        <div class="flex items-center justify-between gap-2 px-2.5 py-2 bg-[var(--background)]/70">
          <button type="button" data-mf-cat-fold="${esc(catKey)}"
            class="flex-1 min-w-0 text-left flex items-center gap-1.5 text-xs font-bold cursor-pointer">
            <span>${isOpen ? '▾' : '▸'}</span>
            <span style="width:8px;height:8px;border-radius:999px;background:${catColor};display:inline-block;flex-shrink:0;"></span>
            <span class="truncate">${catIcon} ${esc(catLabel)}</span>
            <span class="text-[11px] font-normal text-[var(--muted-foreground)] shrink-0">(${catActive}/${catCountForHeader} · ${catActivePins.toLocaleString('es-ES')}/${catTotalPins.toLocaleString('es-ES')})</span>
          </button>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" data-mf-cat-all="${cIdx}"
              class="px-2 py-0.5 rounded text-[10px] font-semibold border border-[var(--border)] bg-[var(--background)] hover:border-[var(--primary)] cursor-pointer">Todo</button>
            <button type="button" data-mf-cat-none="${cIdx}"
              class="px-2 py-0.5 rounded text-[10px] border border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer">Nada</button>
          </div>
        </div>
        ${isOpen ? `
          <div class="p-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
            ${catSubs.map(({ sIdx, s, isOn, done }) => `
              <button type="button" data-mf-sub="${sIdx}" class="mf-sub-chip ${isOn ? 'is-on' : ''}">
                <span class="flex items-center gap-1.5 min-w-0 truncate">
                  <span style="width:7px;height:7px;border-radius:999px;background:${s[4]};display:inline-block;flex-shrink:0;"></span>
                  <span class="shrink-0">${s[3]}</span>
                  <span class="truncate">${esc(s[2])}</span>
                </span>
                <span class="text-[10px] font-mono shrink-0 ${isOn ? 'text-[var(--primary)]' : 'text-[var(--muted-foreground)]'}">${done > 0 ? `${done}/` : ''}${s[5]}</span>
              </button>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `);
  }

  if (!parts.length) {
    listHost.innerHTML = `<div class="p-3 text-xs text-[var(--muted-foreground)] text-center">Sin capas que coincidan con "${esc(mfDrawerQuery.trim())}".</div>`;
    return;
  }
  listHost.innerHTML = `<div class="space-y-2">${parts.join('')}</div>`;
}

function updateMfDrawerInPlace() {
  const host = document.getElementById('mfLayerControls');
  if (!host || !MF_DATA) return;
  const drawer = document.getElementById('mfLayerDrawer');
  const prevScroll = drawer ? drawer.scrollTop : 0;
  const effSubs = getEffectiveMfSubSet();
  const activeSubCount = effSubs.size;
  const activePinCount = countActiveMfPins(effSubs);
  const isAchPreset = (mfActivePreset === 'achievements') && (mapCatFilter === 'ALL');

  const togBtn = document.getElementById('btnToggleMfDrawer');
  if (togBtn) {
    togBtn.textContent = isAchPreset
      ? `🎛️ Capas (🏅 ${ACH_EXACT_PRIMARY_HEXES.length} logros) ${mfDrawerOpen ? '▴' : '▾'}`
      : `🎛️ Capas (${activeSubCount}/${MF_SUBS.length} · ${activePinCount.toLocaleString('es-ES')}) ${mfDrawerOpen ? '▴' : '▾'}`;
  }
  host.querySelectorAll('[data-mf-preset]').forEach(btn => {
    const pId = btn.dataset.mfPreset;
    const on = (mfActivePreset === pId) && (mapCatFilter === 'ALL' || mfActivePreset === 'only_panel');
    btn.className = `shrink-0 px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer transition ${
      on
        ? 'bg-[var(--primary)]/20 border-[var(--primary)] text-[var(--primary)] font-semibold'
        : 'bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
    }`;
  });
  const chkCore = document.getElementById('chkHdCorePins');
  if (chkCore) chkCore.checked = hdShowCorePins;
  const clrBtn = document.getElementById('btnClearMapCatFilter');
  if (clrBtn) clrBtn.classList.toggle('hidden', mapCatFilter === 'ALL');

  renderMfDrawerBody();
  renderHdAchBanner();
  if (drawer) drawer.scrollTop = prevScroll;
}

function renderMfLayerControls() {
  const host = document.getElementById('mfLayerControls');
  if (!host) return;
  if (!MF_DATA) {
    host.innerHTML = '';
    return;
  }
  const effSubs = getEffectiveMfSubSet();
  const activeSubCount = effSubs.size;
  const activePinCount = countActiveMfPins(effSubs);
  const isAchPreset = (mfActivePreset === 'achievements') && (mapCatFilter === 'ALL');
  const activeCatMeta = mapCatFilter !== 'ALL' ? LEONIDA_MAP_CATS.find(c => c.id === mapCatFilter) : null;
  const presets = [
    { id: 'remaining_100', label: '🏁 Solo lo que me queda',   title: 'Solo capas y pines de requisitos del 100% y logros que aún te faltan (lo completado desaparece solo)' },
    { id: 'only_panel',   label: '🎯 Solo Mi Panel',           title: 'Mostrar solo tus pines sincronizados del panel' },
    { id: 'weapons_cars', label: '🔫 Armas + Coches',          title: 'Armas únicas, coches destacados, Randy, Wyman, easter eggs y animales únicos' },
    { id: 'collectibles', label: '🏆 Coleccionables 100%',     title: 'Todos los coleccionables, cartas, saltos, puentes, drones y baloncesto' },
    { id: 'underwater_33', label: '🤿 33 Submarinos',          title: 'Mostrar SOLO los 33 Hallazgos Submarinos del 100% oficial (sin doblones ni cofres)' },
    { id: 'cards_all',    label: '🃏 Cartas (18)',             title: 'Mostrar SOLO las 480 Cartas Coleccionables (18 sets, sin pines del panel)' },
    { id: 'heists',       label: '🏦 Atracos (Cajas/CCTV)',    title: 'Todas las cajas fuertes, cámaras CCTV, alarmas, botín, bancos y bandas' },
    { id: 'achievements', label: `🏅 Logros (${ACH_EXACT_PRIMARY_HEXES.length})`, title: 'Mostrar las ubicaciones exactas de logros secretos y de mapa (Bad Luck I Guess, Ocean View, Tanque Rhino...)' },
    { id: 'all',          label: '🌍 Todos (9.660)',           title: 'Activar las 162 subcategorías y los 9.660 pines de Leonida en GPU Canvas' }
  ];

  host.innerHTML = `
    <div class="flex flex-wrap items-center gap-1.5">
      ${presets.map(pr => {
        const on = (mfActivePreset === pr.id) && (mapCatFilter === 'ALL' || mfActivePreset === 'only_panel');
        return `
          <button type="button" data-mf-preset="${pr.id}" title="${esc(pr.title)}"
            class="shrink-0 px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer transition ${
              on
                ? 'bg-[var(--primary)]/20 border-[var(--primary)] text-[var(--primary)] font-semibold'
                : 'bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
            }">${pr.label}</button>
        `;
      }).join('')}
      <button type="button" id="btnToggleMfDrawer"
        class="shrink-0 px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer transition ${
          mfDrawerOpen
            ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-transparent'
            : 'bg-[var(--background)] border-[var(--border)] text-[var(--foreground)] hover:border-[var(--primary)]'
        }"
        title="Abrir o cerrar selector detallado de las 162 subcategorías">
        ${isAchPreset
          ? `🎛️ Capas (🏅 ${ACH_EXACT_PRIMARY_HEXES.length} logros) ${mfDrawerOpen ? '▴' : '▾'}`
          : `🎛️ Capas (${activeSubCount}/${MF_SUBS.length} · ${activePinCount.toLocaleString('es-ES')}) ${mfDrawerOpen ? '▴' : '▾'}`}
      </button>
      ${activeCatMeta ? `
        <button type="button" id="btnClearMapCatFilter" title="Quitar filtro de categoría de arriba para usar tus capas libres"
          class="shrink-0 px-2.5 py-1 rounded-lg text-xs font-semibold border border-[var(--primary)]/60 bg-[var(--primary)]/20 text-[var(--foreground)] hover:opacity-90 cursor-pointer">
          🎯 Filtro categoría: ${esc(activeCatMeta.label)} ✕
        </button>
      ` : ''}
    </div>
    ${mfDrawerOpen ? `
      <div id="mfLayerDrawer" class="mf-layer-drawer thin-scroll space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="relative flex-1 min-w-[200px]">
            <input id="mfDrawerSearch" type="search" autocomplete="off" value="${esc(mfDrawerQuery)}"
              placeholder="Filtrar entre 162 capas (ej: cajas, cctv, cartas, armas, doblones, saltos...)"
              class="w-full px-2.5 py-1.5 text-xs rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)] placeholder:text-[var(--placeholder)] focus:outline-none focus:border-[var(--primary)]" />
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <label class="inline-flex items-center gap-1.5 text-[11px] px-2 py-1 rounded-lg border border-[var(--border)] bg-[var(--card)] cursor-pointer select-none">
              <input id="chkHdCorePins" type="checkbox" class="w-3.5 h-3.5" ${hdShowCorePins ? 'checked' : ''} />
              <span>Pines Mi Panel</span>
            </label>
            <button type="button" id="btnMfEnableAll"
              class="text-[11px] px-2.5 py-1 rounded-lg border border-[var(--primary)]/50 bg-[var(--card)] text-[var(--primary)] hover:bg-[var(--secondary)] font-semibold cursor-pointer">
              ✓ Los 9.660
            </button>
            <button type="button" id="btnMfDisableAll"
              class="text-[11px] px-2.5 py-1 rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer">
              ✕ Ocultar extras
            </button>
          </div>
        </div>
        <div id="mfDrawerList"></div>
      </div>
    ` : ''}
  `;

  const clrCatBtn = document.getElementById('btnClearMapCatFilter');
  if (clrCatBtn) {
    clrCatBtn.addEventListener('click', () => {
      hdActiveAchievementId = null;
      hdActiveAchSubId = null;
      hdActiveCardSetId = null;
      clearHdCopilotFocus(false);
      mapCatFilter = 'ALL';
      pruneHiddenSelectedHdPin();
      render();
    });
  }

  host.querySelectorAll('[data-mf-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      const pId = btn.dataset.mfPreset;
      hdActiveAchievementId = null;
      hdActiveAchSubId = null;
      hdActiveCardSetId = null;
      clearHdCopilotFocus(false);
      mapCatFilter = 'ALL';
      if (pId === 'only_panel') {
        hdShowCorePins = true;
        safeSet('gtavi_panel_hd_core_pins', '1');
      }
      if (pId === 'remaining_100') {
        nightOnly = false;
        missableOnly = false;
        strict100Only = false;
        statBoostOnly = false;
        statusFilter = 'pending';
        hdShowCorePins = true;
        safeSet('gtavi_panel_hd_core_pins', '1');
        const pendB = getRemaining100Buckets(computeMetrics());
        if (pendB.length > 0 && pendB.every(b => !isRem100BucketOn(b.id))) {
          rem100DisabledIds.clear();
          saveRem100Disabled();
        }
      }
      mfActiveSubs = buildPresetSubSet(pId);
      saveMfActiveSubs(pId);
      if (pId !== 'only_panel' && realMapEngine !== 'synced_hd') {
        realMapEngine = 'synced_hd';
      }
      pruneHiddenSelectedHdPin();
      render();
      const cnt = countActiveMfPins();
      if (pId === 'remaining_100') {
        showToast(`🏁 Solo lo que te queda (${cnt.toLocaleString('es-ES')} pines en capas · lo hecho se oculta)`);
      } else if (pId === 'achievements') {
        showToast(`🏅 Mostrando ${ACH_EXACT_PRIMARY_HEXES.length} ubicaciones exactas de logros (pulsa cualquiera para ver cómo sacarlo)`);
      } else if (pId === 'cards_all') {
        showToast('🃏 Mostrando los 18 sets de cartas coleccionables (480 cartas únicas)');
      } else {
        showToast(pId === 'all'
          ? '🌍 Los 9.660 pines de Leonida activados'
          : (cnt > 0
            ? `🗺️ Capa activa: ${btn.textContent.trim()} (${cnt.toLocaleString('es-ES')} pines)`
            : '🎯 Mostrando solo pines principales de Mi Panel'));
      }
    });
  });

  const togDrawer = document.getElementById('btnToggleMfDrawer');
  if (togDrawer) {
    togDrawer.addEventListener('click', () => {
      mfDrawerOpen = !mfDrawerOpen;
      renderMfLayerControls();
    });
  }

  if (mfDrawerOpen) {
    renderMfDrawerBody();
    const dIn = document.getElementById('mfDrawerSearch');
    if (dIn) {
      dIn.addEventListener('input', () => {
        mfDrawerQuery = dIn.value;
        renderMfDrawerBody();
      });
    }
    const chkCore = document.getElementById('chkHdCorePins');
    if (chkCore) {
      chkCore.addEventListener('change', () => {
        hdShowCorePins = !!chkCore.checked;
        safeSet('gtavi_panel_hd_core_pins', hdShowCorePins ? '1' : '0');
        pruneHiddenSelectedHdPin();
        scheduleHdDraw();
      });
    }
    const resetCatForDrawerEdit = () => {
      if (mfActivePreset === 'remaining_100') {
        mfActiveSubs = new Set(getRemaining100Cache().subs);
      }
      if (hdActiveAchievementId || hdActiveAchSubId || hdActiveCardSetId) {
        hdActiveAchievementId = null;
        hdActiveAchSubId = null;
        hdActiveCardSetId = null;
        renderHdAchBanner();
      }
      if (mapCatFilter !== 'ALL') {
        mapCatFilter = 'ALL';
        renderSyncedMapCatBar();
      }
    };
    const btnAll = document.getElementById('btnMfEnableAll');
    if (btnAll) {
      btnAll.addEventListener('click', () => {
        resetCatForDrawerEdit();
        mfActiveSubs = buildPresetSubSet('all');
        saveMfActiveSubs('all');
        updateMfDrawerInPlace();
        pruneHiddenSelectedHdPin();
        scheduleHdDraw();
        showToast('🌍 Los 9.660 pines de Leonida activados');
      });
    }
    const btnNone = document.getElementById('btnMfDisableAll');
    if (btnNone) {
      btnNone.addEventListener('click', () => {
        resetCatForDrawerEdit();
        hdShowCorePins = true;
        safeSet('gtavi_panel_hd_core_pins', '1');
        mfActiveSubs = new Set();
        saveMfActiveSubs('only_panel');
        updateMfDrawerInPlace();
        pruneHiddenSelectedHdPin();
        scheduleHdDraw();
        showToast('🧹 Capas extra ocultas');
      });
    }
    const listEl = document.getElementById('mfDrawerList');
    if (listEl) {
      listEl.addEventListener('click', (e) => {
        const foldBtn = e.target.closest('[data-mf-cat-fold]');
        if (foldBtn) {
          const drawer = document.getElementById('mfLayerDrawer');
          const sc = drawer ? drawer.scrollTop : 0;
          const k = foldBtn.dataset.mfCatFold;
          if (mfOpenCatKeys.has(k)) mfOpenCatKeys.delete(k);
          else mfOpenCatKeys.add(k);
          renderMfDrawerBody();
          if (drawer) drawer.scrollTop = sc;
          return;
        }
        const catAllBtn = e.target.closest('[data-mf-cat-all]');
        if (catAllBtn) {
          resetCatForDrawerEdit();
          const cIdx = Number(catAllBtn.dataset.mfCatAll);
          for (let i = 0; i < MF_SUBS.length; i++) if (MF_SUBS[i][0] === cIdx) mfActiveSubs.add(i);
          saveMfActiveSubs('custom');
          updateMfDrawerInPlace();
          pruneHiddenSelectedHdPin();
          scheduleHdDraw();
          return;
        }
        const catNoneBtn = e.target.closest('[data-mf-cat-none]');
        if (catNoneBtn) {
          resetCatForDrawerEdit();
          const cIdx = Number(catNoneBtn.dataset.mfCatNone);
          for (let i = 0; i < MF_SUBS.length; i++) if (MF_SUBS[i][0] === cIdx) mfActiveSubs.delete(i);
          if (mfActiveSubs.size === 0) {
            hdShowCorePins = true;
            safeSet('gtavi_panel_hd_core_pins', '1');
          }
          saveMfActiveSubs(mfActiveSubs.size === 0 ? 'only_panel' : 'custom');
          updateMfDrawerInPlace();
          pruneHiddenSelectedHdPin();
          scheduleHdDraw();
          return;
        }
        const subBtn = e.target.closest('[data-mf-sub]');
        if (subBtn) {
          resetCatForDrawerEdit();
          const sIdx = Number(subBtn.dataset.mfSub);
          if (mfActiveSubs.has(sIdx)) mfActiveSubs.delete(sIdx);
          else mfActiveSubs.add(sIdx);
          if (mfActiveSubs.size === 0) {
            hdShowCorePins = true;
            safeSet('gtavi_panel_hd_core_pins', '1');
          }
          saveMfActiveSubs(mfActiveSubs.size === 0 ? 'only_panel' : 'custom');
          updateMfDrawerInPlace();
          pruneHiddenSelectedHdPin();
          scheduleHdDraw();
        }
      });
    }
  }
}

function hitTestMfCanvas(sx, sy) {
  let best = null;
  let bestScore = Infinity;
  for (let i = hdDrawnMfPins.length - 1; i >= 0; i--) {
    const p = hdDrawnMfPins[i];
    const hitR = Math.max(11, p.r + 6);
    const dist = Math.hypot(sx - p.sx, sy - p.sy);
    if (dist <= hitR) {
      // Slightly favor pending pins and selected pin over background done pins
      const score = dist + (p.done ? 3.5 : 0);
      if (score < bestScore) {
        bestScore = score;
        best = p;
      }
    }
  }
  return best;
}

function scheduleHdDraw() {
  if (hdRafPending) return;
  hdRafPending = true;
  requestAnimationFrame(() => {
    hdRafPending = false;
    drawSyncedHdMap();
  });
}

function refreshHdPinsData() {
  const m = computeMetrics();
  const all = buildUnifiedItems(m);
  hdPinsData = [];
  hdCoreDoneLookup.clear();
  const bucketCount = new Map();
  all.forEach(item => {
    hdCoreDoneLookup.set(item.id, !!item.done);
    if (item.tab === 'achievements' || item.hideOnMap) return;
    if (typeof item.gx === 'number' && typeof item.gy === 'number') {
      hdPinsData.push({ ...item, gx: item.gx, gy: item.gy, exactCoord: true });
      return;
    }
    const resolved = resolveItemCoords(item);
    if (!resolved) return;
    let [gx, gy] = resolved.coords;
    // Micro-separate pins sharing the exact same building (18m) so both remain clickable
    const bKey = `${Math.round(gx / 16)},${Math.round(gy / 16)}`;
    const dupIdx = bucketCount.get(bKey) || 0;
    bucketCount.set(bKey, dupIdx + 1);
    if (dupIdx > 0) {
      const ang = (dupIdx - 1) * 2.1 + 0.6;
      gx = Math.round(gx + Math.cos(ang) * 22);
      gy = Math.round(gy + Math.sin(ang) * 22);
    }
    hdPinsData.push({ ...item, gx, gy, exactCoord: !!resolved.exact });
  });
}

function computeHdRoute(matchingPending, visiblePending) {
  const pool = visiblePending.length >= 2 ? visiblePending : matchingPending;
  if (pool.length < 2) return { ordered: [], totalMeters: 0, stepMap: new Map() };
  const remaining = pool.slice();
  // Start at pending pin closest to current camera center
  let bestIdx = 0;
  let bestD = Infinity;
  for (let i = 0; i < remaining.length; i++) {
    const d = Math.hypot(remaining[i].gx - hdCam.cx, remaining[i].gy - hdCam.cy);
    if (d < bestD) { bestD = d; bestIdx = i; }
  }
  const ordered = [remaining.splice(bestIdx, 1)[0]];
  let totalMeters = 0;
  const maxStops = Math.min(20, pool.length);
  while (ordered.length < maxStops && remaining.length > 0) {
    const cur = ordered[ordered.length - 1];
    let nextIdx = 0;
    let minD = Infinity;
    for (let i = 0; i < remaining.length; i++) {
      const d = Math.hypot(remaining[i].gx - cur.gx, remaining[i].gy - cur.gy);
      if (d < minD) { minD = d; nextIdx = i; }
    }
    totalMeters += minD;
    ordered.push(remaining.splice(nextIdx, 1)[0]);
  }
  const stepMap = new Map();
  ordered.forEach((p, idx) => stepMap.set(p.id, idx + 1));
  return { ordered, totalMeters, stepMap };
}

function setHdDropPinMode(on) {
  hdDropPinMode = !!on;
  const vp = document.getElementById('syncedHdMapViewport');
  const btn = document.getElementById('btnHdDropPin');
  const banner = document.getElementById('hdPinModeBanner');
  if (vp) vp.classList.toggle('is-pin-mode', hdDropPinMode);
  if (btn) btn.classList.toggle('is-on', hdDropPinMode);
  if (banner) banner.classList.toggle('hidden', !hdDropPinMode);
}

function renderHdPopup() {
  const pop = document.getElementById('syncedHdPopup');
  if (!pop) return;
  if (!hdSelectedPinId) {
    pop.classList.add('hidden');
    pop.classList.remove('is-floating');
    return;
  }

  // Case A: Canvas pin from MetaForge 9,660 dataset ("mf.<hex32>")
  if (hdSelectedPinId.startsWith('mf.')) {
    const hex = hdSelectedPinId.slice(3);
    const pIdx = MF_PIN_BY_HEX.get(hex);
    if (pIdx === undefined || !MF_PINS[pIdx]) {
      pop.classList.add('hidden');
      return;
    }
    const [pHex, gx, gy, subIdx, rawName] = MF_PINS[pIdx];
    const subMeta = MF_SUBS[subIdx] || [0, '', 'Marcador', '📍', '#ec4899', 0];
    const catMeta = MF_CATS[subMeta[0]] || ['', 'MetaForge', '📍', '#ec4899'];
    const done = isMfPinDone(pHex);
    const title = rawName || subMeta[2];
    const nearZone = estimateZoneForCoords(gx, gy);
    const mfUrl = getMfMarkerUrl(pHex);
    const linkedPanelId = MF_TO_PANEL[pHex];
    const vis = getMfPinRichVisual(pHex, subIdx);
    const codeInfo = MF_PIN_CODES[pHex] || null;
    const richHtml = renderPopupRichHtml(vis, codeInfo, title, mfUrl, { showFallbackHint: true });
    const subMatches = ACH_SUB_BY_MF_HEX.get(pHex) || [];
    const activeSubMatch = (hdActiveAchSubId && subMatches.find(x => x.sub.sid === hdActiveAchSubId)) || subMatches[0] || null;
    const achEntries = [];
    const seenAch = new Set();
    const pushAch = (e) => { if (e && !seenAch.has(e.achId)) { seenAch.add(e.achId); achEntries.push(e); } };
    (ACH_BY_MF_HEX.get(pHex) || []).forEach(pushAch);
    if (linkedPanelId) (ACH_BY_PANEL_ID.get(linkedPanelId) || []).forEach(pushAch);
    if (hdActiveAchievementId && ACHIEVEMENT_MAP_TARGETS[hdActiveAchievementId] && !seenAch.has(hdActiveAchievementId)) {
      const actT = ACHIEVEMENT_MAP_TARGETS[hdActiveAchievementId];
      const actObj = ACH_BY_ID.get(hdActiveAchievementId);
      const subFull = subMeta[1] || '';
      const subShort = subFull.includes('|') ? subFull.split('|')[1] : subFull;
      const matchAct = actT.pinHex === pHex
        || (actT.extraHexes && actT.extraHexes.includes(pHex))
        || (actT.subShorts && actT.subShorts.includes(subShort))
        || (actT.subPrefix && subShort.startsWith(actT.subPrefix));
      if (actObj && matchAct) pushAch({ achId: hdActiveAchievementId, ach: actObj, target: actT });
    }
    const filteredAchEntries = (activeSubMatch && !isItemSpoiler(activeSubMatch.sub.ach))
      ? achEntries.filter(e => e.achId !== activeSubMatch.sub.achId)
      : achEntries;
    let subAchHtml = '';
    if (activeSubMatch && !isItemSpoiler(activeSubMatch.sub.ach)) {
      const sub = activeSubMatch.sub;
      const sDone = isSubDone(sub.sid, !!sub.item.defaultDone);
      const stopTitle = activeSubMatch.stopLabel || '';
      subAchHtml = `
        <div class="ach-popup-box space-y-1.5">
          <div class="flex flex-wrap items-center justify-between gap-1.5">
            <span class="text-xs font-bold" style="color:#fbbf24;">🏅 Extraños y Locos · ${esc(sub.shortName)}</span>
            <span class="pill ${sDone ? 'pill-boost' : 'pill-warn'}">${sDone ? '✓ Completada' : '⏳ Pendiente'}</span>
          </div>
          ${stopTitle ? `<div class="text-[11px] font-semibold text-white leading-snug">📌 Parada ${activeSubMatch.stopIdx + 1}/${sub.stops.length}: ${esc(stopTitle)}</div>` : ''}
          ${sub.where ? `<div class="text-[11px] text-slate-200 leading-snug">📍 ${esc(sub.where)}</div>` : ''}
          ${sub.reqs.length ? `<div class="flex flex-wrap items-center gap-1">${sub.reqs.map(r => `<span class="${classifyPill(r, false)}">${esc(r)}</span>`).join('')}</div>` : ''}
          ${sub.stops.length > 1 ? `
            <div class="flex flex-wrap items-center gap-1 pt-0.5">
              ${sub.stops.map(st => {
                const isHere = st.hex === pHex;
                return `
                  <button type="button" data-focus-ach-sub="${esc(sub.achId)}:::${esc(sub.sid)}:::${esc(st.hex)}"
                    class="ach-chain-chip ${isHere ? 'is-active' : ''}">
                    🎯 ${esc(st.label)}
                  </button>
                `;
              }).join('')}
            </div>
          ` : ''}
          ${sub.steps.length ? `
            <ol class="ach-popup-steps">
              ${sub.steps.map(stepTxt => `<li>${esc(stepTxt)}</li>`).join('')}
            </ol>
          ` : ''}
          <div class="flex flex-wrap items-center gap-1.5 pt-0.5">
            <button type="button" data-toggle-ach-sub="${esc(sub.sid)}"
              class="px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${sDone ? 'bg-slate-700 text-slate-100 hover:bg-slate-600' : ''}"
              style="${sDone ? '' : 'background:#f59e0b;color:#0b111c;'}">
              ${sDone ? '↩️ Cadena pendiente' : '✓ Marcar cadena hecha'}
            </button>
            ${sub.code ? `
              <button type="button" data-copy-code="${esc(sub.code)}"
                class="px-2 py-1 rounded-md text-[11px] font-mono font-semibold bg-slate-800 border border-slate-600 text-sky-300 hover:bg-slate-700 cursor-pointer">
                📋 ${esc(sub.code)}
              </button>
            ` : ''}
            ${hdActiveAchSubId !== sub.sid ? `
              <button type="button" data-focus-ach-sub="${esc(sub.achId)}:::${esc(sub.sid)}"
                class="px-2 py-1 rounded-md text-[11px] font-semibold bg-slate-800 border border-slate-600 text-sky-300 hover:bg-slate-700 cursor-pointer">
                🎯 Solo puntos (${sub.stops.length})
              </button>
            ` : ''}
            <button type="button" data-jump-ach="${esc(sub.achId)}"
              class="px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-800 border border-slate-600 hover:bg-slate-700 cursor-pointer"
              style="color:#fbbf24;">
              🏅 Ver en Logros →
            </button>
          </div>
        </div>
      `;
    }
    const achHtml = subAchHtml + renderAchPopupSection(filteredAchEntries);
    const isSubAchPopupMode = Boolean(activeSubMatch && hdActiveAchievementId === activeSubMatch.sub.achId && !isItemSpoiler(activeSubMatch.sub.ach));
    const popHeaderDone = isSubAchPopupMode
      ? isSubDone(activeSubMatch.sub.sid, !!activeSubMatch.sub.item.defaultDone)
      : done;
    const cardEntry = typeof getCardByMfHex === 'function' ? getCardByMfHex(pHex) : null;
    const cardProg = cardEntry && typeof getCardSetProgress === 'function' ? getCardSetProgress(cardEntry.setId, userState) : null;

    pop.innerHTML = `
      <div class="space-y-2">
        <div class="flex items-start justify-between gap-2">
          <div class="flex items-start gap-2.5 min-w-0 flex-1">
            ${vis && (vis.shape === 'blip' || vis.shape === 'square') ? `
              <button type="button" class="card-thumb-wrap is-${esc(vis.shape)} shrink-0"
                data-zoom-img="${esc(vis.imgUrl)}" data-zoom-title="${esc(title)}" data-zoom-mf="${esc(mfUrl)}" title="Ampliar imagen">
                <img src="${esc(vis.imgUrl)}" alt="${esc(title)}" width="56" height="56" loading="lazy" decoding="async" class="card-thumb" referrerpolicy="no-referrer" crossorigin="anonymous" onerror="this.parentElement.remove()" />
              </button>
            ` : ''}
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center gap-1.5 mb-0.5">
                <span class="pill" style="border-color:${subMeta[4]};color:#fff;background:${subMeta[4]}33;">${subMeta[3]} ${esc(subMeta[2])}</span>
                ${popHeaderDone ? '<span class="pill pill-boost">✓ Completado</span>' : '<span class="pill pill-warn">⏳ Pendiente</span>'}
                ${cardProg ? `<span class="pill pill-scope font-mono">${cardProg.done}/${cardProg.total} del set</span>` : ''}
                ${cardEntry && cardEntry.hexes.length > 1 ? `<span class="pill pill-muted">📍 ${cardEntry.hexes.length} ubicaciones</span>` : ''}
              </div>
              <div class="text-sm font-bold leading-snug text-white">${esc(title)}</div>
              <div class="text-[11px] text-slate-300 mt-0.5">📍 ${esc(nearZone)} · ${esc(catMeta[1])}</div>
            </div>
          </div>
          <button type="button" id="btnCloseHdPopup" class="text-xs px-2 py-1 rounded-lg border border-slate-600 hover:bg-slate-700 text-slate-200 cursor-pointer shrink-0">✕</button>
        </div>
        ${richHtml}
        ${achHtml}
        <div class="flex flex-wrap items-center gap-1.5 pt-1">
          ${!isSubAchPopupMode ? `
            <button type="button" id="btnHdMfPopupToggle"
              class="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                done ? 'bg-slate-700 text-slate-100 hover:bg-slate-600' : 'bg-[#16a34a] text-white hover:opacity-90'
              }">
              ${done ? '↩️ Marcar pendiente' : '✓ Marcar hecho'}
            </button>
          ` : ''}
          ${cardEntry ? `
            <button type="button" data-open-card-set="${esc(cardEntry.setId)}"
              class="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/20 border border-amber-400/50 text-amber-200 hover:bg-amber-500/30 cursor-pointer">
              🃏 Álbum del set
            </button>
          ` : ''}
          <a href="${esc(mfUrl)}" target="_blank" rel="noopener noreferrer"
            class="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-pink-600/90 hover:bg-pink-500 text-white">
            📸 Ficha MetaForge ↗
          </a>
          ${linkedPanelId ? `
            <button type="button" id="btnHdMfOpenPanel" data-panel-id="${esc(linkedPanelId)}"
              class="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 border border-slate-600 text-sky-300 hover:bg-slate-700 cursor-pointer">
              📋 Guía panel →
            </button>
          ` : ''}
          <a href="${esc(youtubeSearchUrl(title))}" target="_blank" rel="noopener noreferrer"
            class="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 border border-slate-600 text-slate-200 hover:bg-slate-700">
            🔎 YouTube ES ↗
          </a>
        </div>
      </div>
    `;
    pop.classList.remove('hidden');
    positionHdPopup(gx, gy);

    const closeBtn = document.getElementById('btnCloseHdPopup');
    if (closeBtn) closeBtn.addEventListener('click', () => { hdSelectedPinId = null; renderHdPopup(); scheduleHdDraw(); });

    const togMfBtn = document.getElementById('btnHdMfPopupToggle');
    if (togMfBtn) togMfBtn.addEventListener('click', () => {
      toggleMfPinDone(pHex);
      if (typeof refreshCardSetModalIfOpen === 'function') refreshCardSetModalIfOpen();
      render();
      renderMfLayerControls();
    });

    const openPanelBtn = document.getElementById('btnHdMfOpenPanel');
    if (openPanelBtn) openPanelBtn.addEventListener('click', () => {
      const targetCore = hdPinsData.find(p => p.id === linkedPanelId);
      if (targetCore) {
        hdSelectedPinId = targetCore.id;
        renderHdPopup();
        scheduleHdDraw();
      }
    });

    pop.querySelectorAll('[data-copy-code]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const code = btn.dataset.copyCode;
        try { await navigator.clipboard.writeText(code); showToast(`📋 Código ${code} copiado`); }
        catch (_) { showToast(`📋 Código: ${code}`); }
      });
    });
    return;
  }

  // Case B: Panel Core / Custom Pin
  const item = hdPinsData.find(p => p.id === hdSelectedPinId);
  if (!item) {
    pop.classList.add('hidden');
    return;
  }
  const copyCode = extractCopyCode(item);
  const fullGuide = (item.guide || item.summary || '').replace(/\s+/g, ' ').trim();
  const catMeta = MAP_CAT_META[item.tab] || { icon: '📍', color: '#ec4899' };
  const jMedDone = item.isMeditationDual && isSubDone(`${item.id}::jason`, false);
  const lMedDone = item.isMeditationDual && isSubDone(`${item.id}::lucia`, false);
  const mfHex = !item.isCustomPin ? getPanelMfHex(item.id) : '';
  const mfUrl = mfHex ? getMfMarkerUrl(mfHex) : '';
  const coreVis = !item.isCustomPin
    ? (getPanelItemVisual(item.id) || (mfHex ? getMfPinRichVisual(mfHex, -1) : null))
    : null;
  const coreCodeInfo = mfHex ? (MF_PIN_CODES[mfHex] || null) : null;
  const coreRichHtml = renderPopupRichHtml(coreVis, coreCodeInfo, item.title, mfUrl, { showFallbackHint: false, omitDesc: Boolean(fullGuide) });
  const coreAchEntries = [];
  const seenCoreAch = new Set();
  const pushCoreAch = (e) => { if (e && !seenCoreAch.has(e.achId)) { seenCoreAch.add(e.achId); coreAchEntries.push(e); } };
  if (!item.isCustomPin) {
    (ACH_BY_PANEL_ID.get(item.id) || []).forEach(pushCoreAch);
    if (mfHex) (ACH_BY_MF_HEX.get(mfHex) || []).forEach(pushCoreAch);
  }
  const coreAchHtml = renderAchPopupSection(coreAchEntries);
  const maxEx = (coreRichHtml || coreAchHtml) ? 115 : 175;
  const excerpt = fullGuide.slice(0, maxEx);
  const precBadge = item.isCustomPin
    ? '<span class="pill pill-muted">📌 Pin propio</span>'
    : (item.exactCoord
      ? '<span class="pill pill-boost" title="Coordenada exacta verificada en el mapa real de Leonida">📍 Exacto</span>'
      : `<span class="pill pill-muted" title="Zona o bioma aproximado de búsqueda">${item.tab === 'hunting' ? '🦌 Zona de caza' : '📍 Zona aprox.'}</span>`);
  const bigBankProg = item.id.startsWith('vault.') ? getBigBankOverallProgress(item.id) : null;
  const smallBankProg = (!item.id.startsWith('vault.') && typeof isRobberySubCheckItem === 'function' && isRobberySubCheckItem(item.id))
    ? getRobberySubProgress(item.id, undefined, userState)
    : null;
  const bankHeaderBadgeHtml = bigBankProg
    ? `<span class="pill ${bigBankProg.count === 3 ? 'pill-boost' : (bigBankProg.count > 0 ? 'pill-warn' : 'pill-muted')} font-mono">${bigBankProg.count}/3 banco</span>`
    : (smallBankProg
      ? `<span class="pill ${smallBankProg.count === 2 ? 'pill-boost' : (smallBankProg.count > 0 ? 'pill-warn' : 'pill-muted')} font-mono">${smallBankProg.count}/2</span>`
      : '');

  pop.innerHTML = `
    <div class="space-y-2">
      <div class="flex items-start justify-between gap-2">
        <div class="flex items-start gap-2.5 min-w-0 flex-1">
          ${coreVis && (coreVis.shape === 'blip' || coreVis.shape === 'square') ? `
            <button type="button" class="card-thumb-wrap is-${esc(coreVis.shape)} shrink-0"
              data-zoom-img="${esc(coreVis.imgUrl)}" data-zoom-title="${esc(item.title)}" data-zoom-mf="${esc(mfUrl)}" title="Ampliar imagen">
              <img src="${esc(coreVis.imgUrl)}" alt="${esc(item.title)}" width="56" height="56" loading="lazy" decoding="async" class="card-thumb" referrerpolicy="no-referrer" crossorigin="anonymous" onerror="this.parentElement.remove()" />
            </button>
          ` : ''}
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-1.5 mb-0.5">
              <span class="pill" style="border-color:${catMeta.color};color:#fff;background:${catMeta.color}33;">${catMeta.icon} ${esc(item.section)}</span>
              ${item.done ? '<span class="pill pill-boost">✓ Completado</span>' : '<span class="pill pill-warn">⏳ Pendiente</span>'}
              ${bankHeaderBadgeHtml}
              ${precBadge}
            </div>
            <div class="text-sm font-bold leading-snug text-white">${esc(item.title)}</div>
            ${item.subzone ? `<div class="text-[11px] text-slate-300 mt-0.5">${esc(item.subzone)}</div>` : ''}
          </div>
        </div>
        <button type="button" id="btnCloseHdPopup" class="text-xs px-2 py-1 rounded-lg border border-slate-600 hover:bg-slate-700 text-slate-200 cursor-pointer shrink-0">✕</button>
      </div>
      ${coreRichHtml}
      ${coreAchHtml}
      ${excerpt ? `<p class="text-xs text-slate-300 leading-relaxed">${esc(excerpt)}${fullGuide.length > maxEx ? '…' : ''}</p>` : ''}
      <div class="flex flex-wrap items-center gap-1.5 pt-1">
        ${item.isMeditationDual ? `
          <button type="button" data-popup-sub="${esc(item.id)}::jason"
            class="px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${jMedDone ? 'bg-[#16a34a] text-white' : 'bg-slate-700 text-slate-100 hover:bg-slate-600'}">
            ${jMedDone ? '✓ Jason' : '○ Jason'}
          </button>
          <button type="button" data-popup-sub="${esc(item.id)}::lucia"
            class="px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${lMedDone ? 'bg-[#16a34a] text-white' : 'bg-slate-700 text-slate-100 hover:bg-slate-600'}">
            ${lMedDone ? '✓ Lucía' : '○ Lucía'}
          </button>
        ` : (bigBankProg ? (() => {
          const pm = computeMetrics();
          return `
            <button type="button" data-popup-sub="${esc(bigBankProg.bigBankId)}::registers"
              class="px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${bigBankProg.regDone ? 'bg-[#16a34a] text-white' : 'bg-slate-700 text-slate-100 hover:bg-slate-600'}">
              ${bigBankProg.regDone ? '✓ 💵 Cajas reg.' : '○ 💵 Cajas reg.'}
            </button>
            <button type="button" data-popup-sub="${esc(bigBankProg.bigBankId)}::safe"
              class="px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${bigBankProg.safeDone ? 'bg-[#16a34a] text-white' : 'bg-slate-700 text-slate-100 hover:bg-slate-600'}">
              ${bigBankProg.safeDone ? '✓ 🔐 Caja fuerte' : '○ 🔐 Caja fuerte'}
            </button>
            <button type="button" data-popup-sub="${esc(item.id)}::vault"
              class="px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${bigBankProg.vaultDone ? 'bg-[#16a34a] text-white' : 'bg-slate-700 text-slate-100 hover:bg-slate-600'}">
              ${bigBankProg.vaultDone ? `✓ 🏦 Cámara (${pm.vaultsDone}/8)` : `○ 🏦 Cámara (${pm.vaultsDone}/8)`}
            </button>
          `;
        })() : (smallBankProg ? `
          <button type="button" data-popup-sub="${esc(item.id)}::registers"
            class="px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${smallBankProg.regDone ? 'bg-[#16a34a] text-white' : 'bg-slate-700 text-slate-100 hover:bg-slate-600'}">
            ${smallBankProg.regDone ? '✓ 💵 Cajas reg.' : '○ 💵 Cajas reg.'}
          </button>
          <button type="button" data-popup-sub="${esc(item.id)}::safe"
            class="px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${smallBankProg.safeDone ? 'bg-[#16a34a] text-white' : 'bg-slate-700 text-slate-100 hover:bg-slate-600'}">
            ${smallBankProg.safeDone ? '✓ 🔐 Caja fuerte' : '○ 🔐 Caja fuerte'}
          </button>
          <button type="button" id="btnHdPopupToggle"
            class="px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              smallBankProg.done
                ? 'bg-slate-700 text-slate-100 hover:bg-slate-600'
                : 'bg-[#16a34a] text-white hover:opacity-90'
            }">
            ${smallBankProg.done ? '↩️ Reset' : '✓ Todo 2/2'}
          </button>
        ` : (item.isMulti ? `
          <button type="button" data-popup-jump="${esc(item.tab)}"
            class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 cursor-pointer">
            Abrir en ${esc(item.section)} →
          </button>
        ` : `
          <button type="button" id="btnHdPopupToggle"
            class="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              item.done
                ? 'bg-slate-700 text-slate-100 hover:bg-slate-600'
                : 'bg-[#16a34a] text-white hover:opacity-90'
            }">
            ${item.done ? '↩️ Marcar como pendiente' : '✓ Marcar como hecho'}
          </button>
        `)))}
        ${item.isCustomPin ? `
          <button type="button" id="btnHdDeleteCustomPin"
            class="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 border border-red-500/60 text-red-300 hover:bg-red-900/40 cursor-pointer">
            🗑️ Eliminar pin
          </button>
        ` : ''}
        ${copyCode && !coreCodeInfo ? `
          <button type="button" data-copy-code="${esc(copyCode)}"
            class="px-2.5 py-1.5 rounded-lg text-xs font-mono font-semibold bg-slate-800 border border-slate-600 text-sky-300 hover:bg-slate-700 cursor-pointer">
            📋 ${esc(copyCode)}
          </button>
        ` : ''}
        ${mfHex ? `
          <a href="${esc(mfUrl)}" target="_blank" rel="noopener noreferrer"
            class="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-pink-600/90 hover:bg-pink-500 text-white">
            📸 MetaForge ↗
          </a>
        ` : ''}
        ${(() => {
          const pVid = resolveItemVideo(item);
          if (!pVid) {
            return `
              <a href="${esc(youtubeSearchUrl(item.title))}" target="_blank" rel="noopener noreferrer"
                class="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 border border-slate-600 text-slate-200 hover:bg-slate-700">
                🔎 YouTube ES ↗
              </a>
            `;
          }
          return `
            <button type="button" data-popup-video="${esc(pVid.url)}" data-popup-vtitle="${esc(item.title)}" data-popup-vbadge="${esc(`Vídeo exacto (${pVid.lang || 'ES'})`)}"
              class="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 border border-amber-400/60 text-amber-300 hover:bg-slate-700 cursor-pointer">
              ▶️ Vídeo ${esc(pVid.lang || 'ES')}
            </button>
          `;
        })()}
        ${item.mapUrl && !item.isCustomPin ? `
          <a href="${esc(item.mapUrl)}" target="_blank" rel="noopener noreferrer"
            class="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 border border-slate-600 text-sky-300 hover:underline">
            🗺️ Ext ↗
          </a>
        ` : ''}
      </div>
    </div>
  `;
  pop.classList.remove('hidden');
  positionHdPopup(item.gx, item.gy);

  const closeBtn = document.getElementById('btnCloseHdPopup');
  if (closeBtn) closeBtn.addEventListener('click', () => { hdSelectedPinId = null; renderHdPopup(); scheduleHdDraw(); });

  const togBtn = document.getElementById('btnHdPopupToggle');
  if (togBtn) togBtn.addEventListener('click', () => {
    if (item.isCustomPin) {
      const idx = (userState.customPins || []).findIndex(x => x.id === item.id);
      if (idx >= 0) {
        pushUndo();
        userState.customPins[idx].done = !item.done;
        persistState(!item.done ? '✓ Pin propio completado' : 'Pin marcado como pendiente', { allowUndo: true });
      }
    } else if (item.isCustom) {
      const idx = userState.customTasks.findIndex(x => x.id === item.id);
      if (idx >= 0) {
        pushUndo();
        userState.customTasks[idx].done = !item.done;
        if (!item.done) recordSessionCompletion();
        persistState(!item.done ? '✓ Objetivo completado' : 'Objetivo marcado como pendiente', { allowUndo: true });
      }
    } else {
      setDone(item.id, !item.done);
    }
    render();
  });

  const delPinBtn = document.getElementById('btnHdDeleteCustomPin');
  if (delPinBtn) delPinBtn.addEventListener('click', () => {
    pushUndo();
    userState.customPins = (userState.customPins || []).filter(x => x.id !== item.id);
    hdSelectedPinId = null;
    persistState('🗑️ Pin personalizado eliminado', { allowUndo: true, skipAchToast: true });
    render();
  });

  pop.querySelectorAll('[data-popup-sub]').forEach(btn => {
    btn.addEventListener('click', () => {
      const sid = btn.dataset.popupSub;
      setSubDone(sid, !isSubDone(sid, false));
      render();
    });
  });

  const jumpBtn = pop.querySelector('[data-popup-jump]');
  if (jumpBtn) jumpBtn.addEventListener('click', () => {
    activeTab = jumpBtn.dataset.popupJump;
    ensureTabGroupOpen(activeTab);
    if (item.linkFold) setFoldOpen(item.linkFold, true);
    safeSet('gtavi_panel_active_tab', activeTab);
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  pop.querySelectorAll('[data-copy-code]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const code = btn.dataset.copyCode;
      try { await navigator.clipboard.writeText(code); showToast(`📋 Código ${code} copiado`); }
      catch (_) { showToast(`📋 Código: ${code}`); }
    });
  });

  pop.querySelectorAll('[data-popup-video]').forEach(btn => {
    btn.addEventListener('click', () => {
      openVideoModal(btn.dataset.popupVideo, btn.dataset.popupVtitle, btn.dataset.popupVbadge);
    });
  });
}

function getOrLoadHdTile(z, ty, tx) {
  const key = `${z},${ty},${tx}`;
  let img = hdTileCache.get(key);
  const now = Date.now();
  if (img) {
    // Si falló hace > 8s (microcorte o rate limit), reintentar automáticamente
    if (img._failedAt && (now - img._failedAt) > 8000) {
      img._failedAt = 0;
      img._mirrorIdx = 0;
      img._loaded = false;
      img.style.display = '';
      img.style.visibility = 'hidden';
      img.src = `${HD_TILE_BASES[0]}/${z}/${z},${ty},${tx}.jpg?r=${now}`;
    }
    return img;
  }
  img = document.createElement('img');
  img.className = 'synced-hd-tile';
  img.alt = '';
  img.decoding = 'async';
  img.referrerPolicy = 'no-referrer';
  img._mirrorIdx = 0;
  img._loaded = false;
  img._failedAt = 0;
  img.style.visibility = 'hidden';
  img.onload = function() {
    this._loaded = true;
    this._failedAt = 0;
    this.style.display = '';
    this.style.visibility = 'visible';
    scheduleHdDraw();
  };
  img.onerror = function() {
    this._mirrorIdx = (this._mirrorIdx || 0) + 1;
    if (this._mirrorIdx < HD_TILE_BASES.length) {
      const nextBase = HD_TILE_BASES[this._mirrorIdx];
      const delay = this._mirrorIdx * 180;
      setTimeout(() => {
        if (!this._loaded) {
          this.src = `${nextBase}/${z}/${z},${ty},${tx}.jpg`;
        }
      }, delay);
    } else {
      this._failedAt = Date.now();
      this.style.display = 'none';
      scheduleHdDraw();
    }
  };
  img.src = `${HD_TILE_BASES[0]}/${z}/${z},${ty},${tx}.jpg`;
  hdTileCache.set(key, img);
  return img;
}

window.addEventListener('online', () => {
  for (const img of hdTileCache.values()) {
    if (img._failedAt) img._failedAt = 1;
  }
  scheduleHdDraw();
});

function drawSyncedHdMap() {
  const vp = document.getElementById('syncedHdMapViewport');
  const tilesEl = document.getElementById('syncedHdTiles');
  const labelsEl = document.getElementById('syncedHdLabels');
  const routeSvg = document.getElementById('syncedHdRouteSvg');
  const pinsEl = document.getElementById('syncedHdPins');
  const statusEl = document.getElementById('syncedHdStatus');
  if (!vp || !tilesEl || !pinsEl || vp.classList.contains('hidden')) return;

  const vw = vp.clientWidth || 900;
  const vh = vp.clientHeight || 540;
  hdCam.z = Math.max(0.45, Math.min(5.0, hdCam.z));
  hdCam.cx = Math.max(-11500, Math.min(5500, hdCam.cx));
  hdCam.cy = Math.max(-10500, Math.min(10500, hdCam.cy));

  const ppm = Math.pow(2, hdCam.z - 5);
  const tz = Math.max(0, Math.min(5, Math.round(hdCam.z)));
  const nTiles = Math.pow(2, tz + 2);
  const tileWorldM = 32768 / nTiles;
  const tileDrawPx = tileWorldM * ppm;

  const minGx = hdCam.cx - (vw / 2) / ppm - tileWorldM * 0.5;
  const maxGx = hdCam.cx + (vw / 2) / ppm + tileWorldM * 0.5;
  const minGy = hdCam.cy - (vh / 2) / ppm - tileWorldM * 0.5;
  const maxGy = hdCam.cy + (vh / 2) / ppm + tileWorldM * 0.5;

  const txMin = Math.max(0, Math.floor((minGx + 16384) / tileWorldM));
  const txMax = Math.min(nTiles - 1, Math.floor((maxGx + 16384) / tileWorldM));
  const tyMin = Math.max(0, Math.floor((16384 - maxGy) / tileWorldM));
  const tyMax = Math.min(nTiles - 1, Math.floor((16384 - minGy) / tileWorldM));

  const activeKeys = new Set();
  const placeTile = (img, gx0, gy0, worldM, zIndex) => {
    const left = vw / 2 + (gx0 - hdCam.cx) * ppm;
    const top = vh / 2 - (gy0 - hdCam.cy) * ppm;
    const sz = Math.ceil(worldM * ppm + 1.0);
    img.style.width = `${sz}px`;
    img.style.height = `${sz}px`;
    img.style.zIndex = String(zIndex);
    img.style.transform = `translate3d(${Math.floor(left)}px, ${Math.floor(top)}px, 0)`;
    if (!img.parentNode) tilesEl.appendChild(img);
  };

  for (let ty = tyMin; ty <= tyMax; ty++) {
    const gy0 = 16384 - ty * tileWorldM;
    const gy1 = gy0 - tileWorldM;
    if (gy0 < -12500 || gy1 > 12500) continue;
    for (let tx = txMin; tx <= txMax; tx++) {
      const gx0 = -16384 + tx * tileWorldM;
      const gx1 = gx0 + tileWorldM;
      if (gx1 < -12500 || gx0 > 6000) continue;
      const key = `${tz},${ty},${tx}`;
      activeKeys.add(key);
      const img = getOrLoadHdTile(tz, ty, tx);
      placeTile(img, gx0, gy0, tileWorldM, 2);

      // Si la tesela actual aún está cargando o falló, dibujar la tesela padre (tz-1..0) debajo para evitar cuadrados azules
      if (!img._loaded && tz > 0) {
        let foundParent = false;
        for (let pz = tz - 1; pz >= 0; pz--) {
          const shift = tz - pz;
          const ptx = tx >> shift;
          const pty = ty >> shift;
          const pKey = `${pz},${pty},${ptx}`;
          const pImg = hdTileCache.get(pKey);
          if (pImg && pImg._loaded) {
            activeKeys.add(pKey);
            const pWorldM = 32768 / Math.pow(2, pz + 2);
            const pGx0 = -16384 + ptx * pWorldM;
            const pGy0 = 16384 - pty * pWorldM;
            placeTile(pImg, pGx0, pGy0, pWorldM, 1);
            foundParent = true;
            break;
          }
        }
        if (!foundParent) {
          const pz = tz - 1;
          const ptx = tx >> 1;
          const pty = ty >> 1;
          const pKey = `${pz},${pty},${ptx}`;
          activeKeys.add(pKey);
          const pImg = getOrLoadHdTile(pz, pty, ptx);
          const pWorldM = 32768 / Math.pow(2, pz + 2);
          const pGx0 = -16384 + ptx * pWorldM;
          const pGy0 = 16384 - pty * pWorldM;
          placeTile(pImg, pGx0, pGy0, pWorldM, 1);
        }
      }
    }
  }
  // Detach off-screen / old-zoom tiles without destroying cache
  for (const [k, img] of hdTileCache.entries()) {
    if (!activeKeys.has(k) && img.parentNode === tilesEl) {
      tilesEl.removeChild(img);
    }
  }

  // Draw crisp cartographic place labels (zoom-tiered + collision-free)
  if (labelsEl) {
    if (!hdShowLabels) {
      if (labelsEl.innerHTML) labelsEl.innerHTML = '';
    } else {
      const placed = [];
      const labelParts = [];
      const topSafe = vw < 640 ? 86 : 56;
      for (let i = 0; i < HD_MAP_LABELS.length; i++) {
        const [name, gx, gy, kind, minZ, maxZ] = HD_MAP_LABELS[i];
        if (hdCam.z < minZ || hdCam.z > maxZ) continue;
        const sx = vw / 2 + (gx - hdCam.cx) * ppm;
        const sy = vh / 2 - (gy - hdCam.cy) * ppm;
        if (sx < -80 || sx > vw + 80 || sy < topSafe || sy > vh - 26) continue;
        const charW = kind === 'city' ? 9.5 : (kind === 'district' ? 8.2 : 7.6);
        const hw = (name.length * charW + 18) * 0.5;
        const hh = kind === 'city' ? 13 : 11;
        let hit = false;
        for (let j = 0; j < placed.length; j++) {
          const p = placed[j];
          if (Math.abs(sx - p[0]) < (hw + p[2]) && Math.abs(sy - p[1]) < (hh + p[3])) {
            hit = true;
            break;
          }
        }
        if (hit) continue;
        placed.push([sx, sy, hw, hh]);
        labelParts.push(
          `<div class="hd-label hd-label-${kind}" style="transform:translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%);">${esc(name)}</div>`
        );
      }
      labelsEl.innerHTML = labelParts.join('');
    }
  }

  // Filter & draw synced pins + 60 FPS MetaForge Canvas + optional Auto-Route
  const copilotFocusActive = Boolean(hdCopilotFocus && Array.isArray(hdCopilotFocus.ids) && hdCopilotFocus.ids.length > 0);
  const copilotIdSet = copilotFocusActive ? new Set(hdCopilotFocus.ids) : null;
  const achModeActive = Boolean(!copilotFocusActive && MF_DATA && mfActivePreset === 'achievements' && mapCatFilter === 'ALL' && !nightOnly && !missableOnly && !strict100Only && !statBoostOnly && statusFilter !== 'noted');
  const uwModeActive = Boolean(!copilotFocusActive && !achModeActive && MF_DATA && mfActivePreset === 'underwater_33' && mapCatFilter === 'ALL' && !nightOnly && !missableOnly && !strict100Only && !statBoostOnly && statusFilter !== 'noted');
  const cardsModeActive = Boolean(!copilotFocusActive && !achModeActive && !uwModeActive && MF_DATA && (mfActivePreset === 'cards_all' || hdActiveCardSetId) && mapCatFilter === 'ALL' && !nightOnly && !missableOnly && !strict100Only && !statBoostOnly && statusFilter !== 'noted');
  const achMetrics = (achModeActive || hdActiveAchievementId || ACH_BY_PANEL_ID.size > 0 || ACH_BY_MF_HEX.size > 0) ? computeMetrics() : null;
  const activeAchTarget = (!copilotFocusActive && hdActiveAchievementId && ACHIEVEMENT_MAP_TARGETS[hdActiveAchievementId]) ? ACHIEVEMENT_MAP_TARGETS[hdActiveAchievementId] : null;
  const achIsolatedActive = Boolean(!copilotFocusActive && activeAchTarget && (activeAchTarget.isolatedHexMode || hdActiveAchSubId));
  const activeAchSpotlightHexes = (!copilotFocusActive && hdActiveAchievementId) ? getActiveAchSpotlightHexSet() : new Set();
  const remainingModeActive = Boolean(!copilotFocusActive && isRemaining100ModeActive());
  const remMetrics = remainingModeActive ? computeMetrics() : null;
  const remMfAchActive = Boolean(remainingModeActive && !nightOnly && !missableOnly && !strict100Only && !statBoostOnly && statusFilter !== 'noted');
  const remAchHexes = remMfAchActive ? getRemaining100Cache().hexes : null;

  const visiblePins = [];
  const matchingPending = [];
  const visiblePending = [];
  const visibleCoreIds = new Set();
  let totalMatching = 0;
  let doneMatching = 0;
  if (hdShowCorePins && !achModeActive && !uwModeActive && !cardsModeActive && !achIsolatedActive) {
    for (const item of hdPinsData) {
      if (copilotFocusActive) {
        if (!copilotIdSet.has(item.id)) continue;
        totalMatching++;
        if (item.done) doneMatching++;
        else matchingPending.push(item);
        if (item.done && item.id !== hdSelectedPinId) continue;
      } else {
        if (mapCatFilter !== 'ALL' && item.tab !== mapCatFilter) continue;
        if (!matchesZoneAndMacroFilter(item.zone)) continue;
        if (nightOnly && !isItemNight(item)) continue;
        if (missableOnly && !isItemMissable(item)) continue;
        if (strict100Only && !isItemStrict100(item)) continue;
        if (statBoostOnly && !isItemStatBoost(item)) continue;
        let remKeepDone = false;
        if (remainingModeActive) {
          if (!isCorePinNeededForRemaining(item, remMetrics)) continue;
          remKeepDone = isRem100BucketOn('ach_exact') && hasPendingLinkedAch(item.id, remMetrics);
        }
        totalMatching++;
        if (item.done) doneMatching++;
        else matchingPending.push(item);
        if (item.id !== hdSelectedPinId) {
          if (statusFilter === 'pending' && item.done && !remKeepDone) continue;
          if (statusFilter === 'done' && !item.done) continue;
          if (statusFilter === 'noted' && !(getNote(item.id) || '').trim()) continue;
        }
      }
      const sx = vw / 2 + (item.gx - hdCam.cx) * ppm;
      const sy = vh / 2 - (item.gy - hdCam.cy) * ppm;
      if (sx < -28 || sx > vw + 28 || sy < -28 || sy > vh + 28) continue;
      visiblePins.push({ item, sx, sy });
      visibleCoreIds.add(item.id);
      if (!item.done) visiblePending.push(item);
    }
  }

  // Render active MetaForge 9,660-pin layers on GPU-backed 2D Canvas (60 FPS)
  const canvas = document.getElementById('syncedHdMfCanvas');
  hdDrawnMfPins = [];
  let mfTotalMatching = 0;
  let mfDoneMatching = 0;
  const mfVisiblePending = [];
  const effMfSubs = getEffectiveMfSubSet();
  const targetZoneIdxSet = getActiveZoneIdxSet();

  if (canvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.max(1, Math.round(vw * dpr));
    const targetH = Math.max(1, Math.round(vh * dpr));
    if (canvas.width !== targetW || canvas.height !== targetH || hdLastCanvasDpr !== dpr || hdLastCanvasW !== vw || hdLastCanvasH !== vh) {
      canvas.width = targetW;
      canvas.height = targetH;
      hdLastCanvasW = vw;
      hdLastCanvasH = vh;
      hdLastCanvasDpr = dpr;
    }
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, vw, vh);

      if (MF_DATA && (copilotFocusActive || achModeActive || effMfSubs.size > 0 || activeAchSpotlightHexes.size > 0 || (remAchHexes && remAchHexes.size > 0))) {
        const padM = 20 / ppm;
        const cMinGx = hdCam.cx - (vw / 2) / ppm - padM;
        const cMaxGx = hdCam.cx + (vw / 2) / ppm + padM;
        const cMinGy = hdCam.cy - (vh / 2) / ppm - padM;
        const cMaxGy = hdCam.cy + (vh / 2) / ppm + padM;

        let baseR = hdCam.z < 1.25 ? 3.0 : (hdCam.z < 2.2 ? 4.4 : (hdCam.z < 3.15 ? 5.8 : 7.6));
        const activeEst = achModeActive ? ACH_EXACT_PRIMARY_HEXES.length : countActiveMfPins(effMfSubs);
        if (activeEst > 3500 && hdCam.z < 1.65) {
          baseR = Math.max(2.3, baseR - 0.8);
        }
        const strokeW = baseR >= 5 ? 1.5 : 1.0;
        const selectedMfHex = (hdSelectedPinId && hdSelectedPinId.startsWith('mf.')) ? hdSelectedPinId.slice(3) : null;
        const wantVisual = achModeActive || achIsolatedActive || hdCam.z >= 2.05;
        const visualPr = (achModeActive || achIsolatedActive)
          ? Math.max(12, Math.min(16, baseR * 2.1 + 4))
          : Math.max(10, Math.min(14.5, baseR * 1.9));
        let selectedDraw = null;
        let hoverDraw = null;
        const pendingByColor = new Map();
        const donePts = [];
        const highZoomVisuals = [];
        const achOverviewPins = [];

        const drawVisualMfPin = (it, pr, isHov, isSel) => {
          if (it.isAch && (it.achPending || it.achSpotlight) && !isSel && !isHov) {
            ctx.globalAlpha = 1;
            ctx.beginPath();
            ctx.arc(it.sx, it.sy, pr + 4, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(245, 158, 11, 0.25)';
            ctx.fill();
          }
          if (isSel || isHov) {
            ctx.globalAlpha = 1;
            ctx.beginPath();
            ctx.arc(it.sx, it.sy, pr + (isSel ? 5.5 : 3.5), 0, Math.PI * 2);
            ctx.fillStyle = isSel ? (it.isAch ? 'rgba(245, 158, 11, 0.4)' : 'rgba(236, 72, 153, 0.36)') : 'rgba(255, 255, 255, 0.22)';
            ctx.fill();
          }

          ctx.globalAlpha = it.done ? 0.78 : 0.96;
          ctx.beginPath();
          ctx.arc(it.sx, it.sy, pr, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(13, 19, 32, 0.94)';
          ctx.fill();
          ctx.lineWidth = (isSel || isHov || it.achSpotlight) ? 2.5 : (it.isAch ? 2.1 : 1.75);
          ctx.strokeStyle = isSel ? '#ffffff' : (isHov ? '#f8fafc' : (it.done ? '#22c55e' : (it.isAch ? '#f59e0b' : it.color)));
          ctx.stroke();

          const blipUrl = getMfCanvasBlipUrl(it.hex, it.subIdx);
          const blipImg = blipUrl ? getOrLoadMfBlip(blipUrl) : null;
          let drewImg = false;
          if (blipImg && blipImg.complete && blipImg.naturalWidth > 0) {
            try {
              const innerR = Math.max(4, pr - 2.4);
              ctx.save();
              ctx.beginPath();
              ctx.arc(it.sx, it.sy, innerR, 0, Math.PI * 2);
              ctx.clip();
              ctx.globalAlpha = it.done ? 0.55 : 0.98;
              ctx.drawImage(blipImg, it.sx - innerR, it.sy - innerR, innerR * 2, innerR * 2);
              ctx.restore();
              drewImg = true;
            } catch (_) {
              try { ctx.restore(); } catch (__) {}
            }
          }

          if (!drewImg && it.subMeta && it.subMeta[3]) {
            ctx.globalAlpha = it.done ? 0.55 : 1;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = `${Math.round(pr * 0.98)}px sans-serif`;
            ctx.fillStyle = '#ffffff';
            ctx.fillText(it.subMeta[3], it.sx, it.sy + 0.5);
          }

          if (it.done) {
            const bx = it.sx + pr * 0.68;
            const by = it.sy - pr * 0.68;
            ctx.globalAlpha = 1;
            ctx.beginPath();
            ctx.arc(bx, by, 4.8, 0, Math.PI * 2);
            ctx.fillStyle = '#16a34a';
            ctx.fill();
            ctx.lineWidth = 1.1;
            ctx.strokeStyle = '#ffffff';
            ctx.stroke();
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = 'bold 7.5px sans-serif';
            ctx.fillStyle = '#ffffff';
            ctx.fillText('✓', bx, by + 0.4);
          } else if (it.isAch) {
            const bx = it.sx - pr * 0.68;
            const by = it.sy - pr * 0.68;
            ctx.globalAlpha = 1;
            ctx.beginPath();
            ctx.arc(bx, by, 5.2, 0, Math.PI * 2);
            ctx.fillStyle = '#f59e0b';
            ctx.fill();
            ctx.lineWidth = 1.1;
            ctx.strokeStyle = '#0b111c';
            ctx.stroke();
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = 'bold 7.5px sans-serif';
            ctx.fillStyle = '#0b111c';
            ctx.fillText('★', bx, by + 0.4);
          }
          if (!it.done && it.hasCode) {
            const bx = it.sx + pr * 0.68;
            const by = it.sy + pr * 0.68;
            ctx.globalAlpha = 1;
            ctx.beginPath();
            ctx.arc(bx, by, 3.2, 0, Math.PI * 2);
            ctx.fillStyle = '#facc15';
            ctx.fill();
            ctx.lineWidth = 1;
            ctx.strokeStyle = '#0f172a';
            ctx.stroke();
          }
        };

        if (achModeActive) {
          for (let k = 0; k < ACH_EXACT_PRIMARY_HEXES.length; k++) {
            const rec = ACH_EXACT_PRIMARY_HEXES[k];
            const pIdx = rec.pIdx;
            const pin = MF_PINS[pIdx];
            if (!pin) continue;
            if (targetZoneIdxSet && !targetZoneIdxSet.has(MF_PIN_ZONE_IDX[pIdx])) continue;
            const done = areAllLinkedAchsDone(rec.entries, achMetrics);
            const isSpotlightPin = Boolean(hdActiveAchievementId && rec.entries.some(e => e.achId === hdActiveAchievementId));
            mfTotalMatching++;
            if (done) mfDoneMatching++;
            if (!isSpotlightPin) {
              if (statusFilter === 'pending' && done) continue;
              if (statusFilter === 'done' && !done) continue;
            }
            const gx = pin[1];
            const gy = pin[2];
            if (gx < cMinGx || gx > cMaxGx || gy < cMinGy || gy > cMaxGy) continue;
            const sx = vw / 2 + (gx - hdCam.cx) * ppm;
            const sy = vh / 2 - (gy - hdCam.cy) * ppm;
            const subIdx = pin[3];
            const subMeta = MF_SUBS[subIdx];
            const isSel = rec.hex === selectedMfHex;
            const isHov = rec.hex === hdMfHoverHex;
            const hasCode = !!(typeof MF_PIN_CODES !== 'undefined' && MF_PIN_CODES[rec.hex]);
            const entryObj = {
              i: pIdx, hex: rec.hex, sx, sy, color: '#f59e0b', done, subMeta, subIdx, hasCode,
              isSel, isHov, isAch: true, achPending: !done, achSpotlight: isSpotlightPin
            };
            if (isSel) selectedDraw = entryObj;
            else if (isHov) hoverDraw = entryObj;
            highZoomVisuals.push(entryObj);
            hdDrawnMfPins.push({ idx: pIdx, hex: rec.hex, sx, sy, r: visualPr + (isSel ? 3 : 0), done });
            if (!done && hdRouteActive) mfVisiblePending.push({ id: 'mf.' + rec.hex, gx, gy });
          }
        } else {
          for (let i = 0; i < MF_PINS.length; i++) {
            const pin = MF_PINS[i];
            const subIdx = pin[3];
            const hex = pin[0];
            const inEffSub = effMfSubs.has(subIdx);
            const inSpotlightExtra = activeAchSpotlightHexes.has(hex);
            const inRemAchExact = Boolean(remAchHexes && remAchHexes.has(hex));
            if (copilotFocusActive) {
              if (!copilotIdSet.has('mf.' + hex)) continue;
            } else {
              if (!inEffSub && !inSpotlightExtra && !inRemAchExact) continue;
              if (targetZoneIdxSet && !targetZoneIdxSet.has(MF_PIN_ZONE_IDX[i]) && !inSpotlightExtra) continue;
              const linkedPanelId = MF_TO_PANEL[hex];
              if (!uwModeActive && hdShowCorePins && linkedPanelId && visibleCoreIds.has(linkedPanelId) && !inSpotlightExtra && hex !== selectedMfHex) continue;
            }

            const subHitsForHex = (achIsolatedActive && inSpotlightExtra) ? (ACH_SUB_BY_MF_HEX.get(hex) || []) : null;
            const activeSubForHex = subHitsForHex
              ? ((hdActiveAchSubId && subHitsForHex.find(x => x.sub.sid === hdActiveAchSubId)) || subHitsForHex[0] || null)
              : null;
            const done = activeSubForHex
              ? isSubDone(activeSubForHex.sub.sid, !!activeSubForHex.sub.item.defaultDone)
              : (inRemAchExact ? false : isMfPinDone(hex));
            mfTotalMatching++;
            if (done) mfDoneMatching++;
            if (copilotFocusActive) {
              if (done && hex !== selectedMfHex) continue;
            } else if (achIsolatedActive && inSpotlightExtra && !hdActiveAchSubId && hex !== selectedMfHex) {
              if (statusFilter === 'pending' && done) continue;
              if (statusFilter === 'done' && !done) continue;
            } else if (!inSpotlightExtra && hex !== selectedMfHex) {
              if (statusFilter === 'pending' && done) continue;
              if (statusFilter === 'done' && !done) continue;
            }

            const gx = pin[1];
            const gy = pin[2];
            if (gx < cMinGx || gx > cMaxGx || gy < cMinGy || gy > cMaxGy) continue;

            const sx = vw / 2 + (gx - hdCam.cx) * ppm;
            const sy = vh / 2 - (gy - hdCam.cy) * ppm;
            const subMeta = MF_SUBS[subIdx];
            const color = subMeta ? subMeta[4] : '#ec4899';
            const isSel = hex === selectedMfHex;
            const isHov = hex === hdMfHoverHex;
            const r = (isSel || isHov) ? (baseR + 2.2) : baseR;
            const hasCode = !!(typeof MF_PIN_CODES !== 'undefined' && MF_PIN_CODES[hex]);
            const achHits = ACH_BY_MF_HEX.get(hex);
            const achSpotlight = inSpotlightExtra;
            const achPending = activeSubForHex
              ? !done
              : (inRemAchExact
                ? true
                : (achSpotlight
                  ? (hdActiveAchievementId ? !isAchEffectivelyDone(hdActiveAchievementId, achMetrics) : true)
                  : (achHits ? !areAllLinkedAchsDone(achHits, achMetrics) : false)));
            const isAch = Boolean(achSpotlight || achPending);

            if (isSel) {
              selectedDraw = { i, hex, sx, sy, r: r + 1.5, color, done, subMeta, subIdx, hasCode, gx, gy, isAch, achPending, achSpotlight };
            } else if (isHov) {
              hoverDraw = { i, hex, sx, sy, r, color, done, subMeta, subIdx, hasCode, isAch, achPending, achSpotlight };
            } else {
              if (done) {
                donePts.push(sx, sy);
              } else {
                let arr = pendingByColor.get(color);
                if (!arr) { arr = []; pendingByColor.set(color, arr); }
                arr.push(sx, sy);
              }
              if (isAch && achOverviewPins.length < 65) {
                achOverviewPins.push({ sx, sy, r, done, achSpotlight });
              }
            }

            if (wantVisual && highZoomVisuals.length <= 451) {
              highZoomVisuals.push({ i, hex, sx, sy, color, done, subMeta, subIdx, hasCode, isSel, isHov, isAch, achPending, achSpotlight });
            }

            hdDrawnMfPins.push({ idx: i, hex, sx, sy, r: wantVisual ? Math.max(r, visualPr) : r, done });
            if (!done && hdRouteActive && mfVisiblePending.length < 180) {
              mfVisiblePending.push({ id: 'mf.' + hex, gx, gy });
            }
          }
        }

        if (wantVisual && highZoomVisuals.length > 0 && highZoomVisuals.length <= 450) {
          for (let k = 0; k < highZoomVisuals.length; k++) {
            const it = highZoomVisuals[k];
            if (!it.isSel && !it.isHov && it.done) drawVisualMfPin(it, visualPr, false, false);
          }
          for (let k = 0; k < highZoomVisuals.length; k++) {
            const it = highZoomVisuals[k];
            if (!it.isSel && !it.isHov && !it.done) drawVisualMfPin(it, visualPr, false, false);
          }
          if (hoverDraw && (!selectedDraw || hoverDraw.hex !== selectedDraw.hex)) {
            drawVisualMfPin(hoverDraw, visualPr + 2, true, false);
          }
          if (selectedDraw) {
            drawVisualMfPin(selectedDraw, visualPr + 3, false, true);
          }
        } else {
          // Adjust hit-test radius back to compact baseR when falling back to overview batch mode
          if (wantVisual) {
            for (let k = 0; k < hdDrawnMfPins.length; k++) {
              hdDrawnMfPins[k].r = baseR + 2;
            }
          }
          const drawBatch = (pts, r, fill, stroke, alpha) => {
            if (!pts.length) return;
            ctx.globalAlpha = alpha;
            ctx.fillStyle = fill;
            ctx.beginPath();
            for (let k = 0; k < pts.length; k += 2) {
              const px = pts[k], py = pts[k + 1];
              ctx.moveTo(px + r, py);
              ctx.arc(px, py, r, 0, Math.PI * 2);
            }
            ctx.fill();
            if (stroke) {
              ctx.strokeStyle = stroke;
              ctx.stroke();
            }
          };

          const doBatchStroke = baseR >= 3.0 || hdDrawnMfPins.length <= 2500;
          ctx.lineWidth = strokeW;
          drawBatch(donePts, baseR, '#16a34a', doBatchStroke ? '#86efac' : '', 0.62);
          const batchStroke = doBatchStroke ? 'rgba(10, 15, 28, 0.92)' : '';
          for (const [col, pts] of pendingByColor.entries()) {
            drawBatch(pts, baseR, col, batchStroke, 0.94);
          }

          for (let k = 0; k < achOverviewPins.length; k++) {
            const ap = achOverviewPins[k];
            ctx.globalAlpha = 1;
            ctx.beginPath();
            ctx.arc(ap.sx, ap.sy, ap.r + (ap.achSpotlight ? 4.5 : 3), 0, Math.PI * 2);
            ctx.strokeStyle = '#f59e0b';
            ctx.lineWidth = ap.achSpotlight ? 2.2 : 1.5;
            ctx.stroke();
          }

          if (hoverDraw) {
            ctx.globalAlpha = hoverDraw.done ? 0.85 : 1;
            ctx.beginPath();
            ctx.arc(hoverDraw.sx, hoverDraw.sy, hoverDraw.r, 0, Math.PI * 2);
            ctx.fillStyle = hoverDraw.done ? '#16a34a' : hoverDraw.color;
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.fill();
            ctx.stroke();
          }

          if (selectedDraw) {
            ctx.globalAlpha = 1;
            ctx.beginPath();
            ctx.arc(selectedDraw.sx, selectedDraw.sy, selectedDraw.r + 4.5, 0, Math.PI * 2);
            ctx.fillStyle = selectedDraw.isAch ? 'rgba(245, 158, 11, 0.38)' : 'rgba(236, 72, 153, 0.35)';
            ctx.fill();

            ctx.beginPath();
            ctx.arc(selectedDraw.sx, selectedDraw.sy, selectedDraw.r, 0, Math.PI * 2);
            ctx.fillStyle = selectedDraw.done ? '#16a34a' : (selectedDraw.isAch ? '#f59e0b' : selectedDraw.color);
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2.4;
            ctx.fill();
            ctx.stroke();

            if (selectedDraw.subMeta && (selectedDraw.done || selectedDraw.r >= 6.5)) {
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.font = '11px sans-serif';
              ctx.fillStyle = '#ffffff';
              ctx.fillText(selectedDraw.done ? '✓' : selectedDraw.subMeta[3], selectedDraw.sx, selectedDraw.sy + 0.5);
            }
          }
        }
        ctx.globalAlpha = 1;
      }
    }
  }

  let routeInfo = { ordered: [], totalMeters: 0, stepMap: new Map() };
  const bRouteHud = document.getElementById('btnHdRoute');
  if (bRouteHud) bRouteHud.classList.toggle('is-on', hdRouteActive);
  if (hdRouteActive) {
    if (copilotFocusActive) {
      const byId = new Map();
      for (let i = 0; i < matchingPending.length; i++) {
        byId.set(matchingPending[i].id, matchingPending[i]);
      }
      if (MF_DATA) {
        for (let i = 0; i < hdCopilotFocus.ids.length; i++) {
          const cid = hdCopilotFocus.ids[i];
          if (cid && cid.startsWith('mf.') && !byId.has(cid)) {
            const hex = cid.slice(3);
            const pIdx = MF_PIN_BY_HEX.get(hex);
            if (pIdx !== undefined && MF_PINS[pIdx] && !isMfPinDone(hex)) {
              byId.set(cid, { id: cid, gx: MF_PINS[pIdx][1], gy: MF_PINS[pIdx][2] });
            }
          }
        }
      }
      const ordered = [];
      for (let i = 0; i < hdCopilotFocus.ids.length; i++) {
        const stop = byId.get(hdCopilotFocus.ids[i]);
        if (stop) ordered.push(stop);
      }
      let totalMeters = 0;
      const stepMap = new Map();
      for (let i = 0; i < ordered.length; i++) {
        stepMap.set(ordered[i].id, i + 1);
        if (i > 0) totalMeters += Math.hypot(ordered[i].gx - ordered[i - 1].gx, ordered[i].gy - ordered[i - 1].gy);
      }
      routeInfo = { ordered, totalMeters, stepMap };
    } else if (hdShowCorePins && !achModeActive && !uwModeActive && !cardsModeActive && !achIsolatedActive && (visiblePending.length >= 2 || matchingPending.length >= 2)) {
      routeInfo = computeHdRoute(matchingPending, visiblePending);
    } else if (mfVisiblePending.length >= 2) {
      routeInfo = computeHdRoute(mfVisiblePending, mfVisiblePending);
    }
  }
  if (routeSvg) {
    if (hdRouteActive && routeInfo.ordered.length >= 2) {
      const pts = routeInfo.ordered.map(p => {
        const x = vw / 2 + (p.gx - hdCam.cx) * ppm;
        const y = vh / 2 - (p.gy - hdCam.cy) * ppm;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      }).join(' ');
      routeSvg.setAttribute('viewBox', `0 0 ${vw} ${vh}`);
      routeSvg.innerHTML = `
        <polyline points="${pts}" fill="none" stroke="rgba(236,72,153,0.45)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
        <polyline points="${pts}" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-dasharray="8 6" stroke-linecap="round" stroke-linejoin="round" class="route-dash-line" />
      `;
    } else {
      routeSvg.innerHTML = '';
    }
  }

  pinsEl.innerHTML = (hdShowCorePins && !achModeActive && !uwModeActive && !cardsModeActive && !achIsolatedActive) ? visiblePins.map(({ item, sx, sy }) => {
    const meta = MAP_CAT_META[item.tab] || { icon: '📍', color: '#ec4899' };
    const active = item.id === hdSelectedPinId;
    const step = routeInfo.stepMap.get(item.id);
    const coreAchs = ACH_BY_PANEL_ID.get(item.id);
    const coreAchPending = coreAchs ? !areAllLinkedAchsDone(coreAchs, achMetrics) : false;
    const coreAchSpot = Boolean(hdActiveAchievementId && coreAchs && coreAchs.some(e => e.achId === hdActiveAchievementId));
    const showAchBadge = coreAchPending || coreAchSpot;
    const visAchs = coreAchs ? coreAchs.filter(e => !isItemSpoiler(e.ach)) : [];
    const achTitleHint = showAchBadge
      ? ` · 🏅 ${visAchs.length ? visAchs.map(e => e.ach.title).join(' / ') : 'Logro secreto'}`
      : '';
    return `<button type="button" data-hd-pin="${esc(item.id)}" title="${step ? `#${step} · ` : ''}${esc(item.title)}${esc(achTitleHint)}"
      class="hd-pin ${item.done ? 'is-done' : ''} ${showAchBadge ? 'is-ach-pin' : ''} ${active ? 'is-active' : ''}"
      style="background:${meta.color}; transform:translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) scale(${active ? 1.24 : 1}); z-index:${active ? 15 : (coreAchSpot ? 13 : (step ? 12 : (item.done ? 4 : 9)))};">
      ${item.done ? '✓' : (item.id.startsWith('pl.') ? '🎵' : meta.icon)}
      ${step ? `<span class="hd-pin-step">${step}</span>` : ''}
      ${showAchBadge ? '<span class="hd-pin-ach">🏅</span>' : ''}
    </button>`;
  }).join('') : '';

  if (statusEl) {
    const routeTxt = hdRouteActive && routeInfo.ordered.length >= 2
      ? ` · 🧭 Ruta: ${routeInfo.ordered.length} (${(routeInfo.totalMeters / 1000).toFixed(1)} km)`
      : '';
    const fTags = [];
    if (zoneFilter !== 'ALL') fTags.push('📍 ' + zoneFilter.replace('Vice City — ', 'VC · ').split('/')[0].trim());
    else if (macroRegionFilter !== 'ALL') {
      const mr = getMacroRegionById(macroRegionFilter);
      if (mr) fTags.push('🗾 ' + mr.label);
    }
    if (nightOnly) fTags.push('🌙 Noche');
    if (missableOnly) fTags.push('⚠️ Perd.');
    if (strict100Only) fTags.push('🎯 100%');
    if (statBoostOnly) fTags.push('⚡ Mejoras');
    if (statusFilter === 'noted') fTags.push('📝 Notas');
    else if (statusFilter === 'done') fTags.push('✓ Hechos');
    const filterTxt = fTags.length ? ` · ${fTags.join(' · ')}` : '';
    if (copilotFocusActive) {
      const copilotPend = (totalMatching - doneMatching) + (mfTotalMatching - mfDoneMatching);
      statusEl.textContent = `🎯 Copiloto (${hdCopilotFocus.label}): ${copilotPend} pend. · Z${hdCam.z.toFixed(1)}${routeTxt}`;
    } else if (uwModeActive) {
      statusEl.textContent = `🤿 33 Submarinos: ${mfTotalMatching - mfDoneMatching} pend. · ${mfDoneMatching}/${mfTotalMatching} hechos · Z${hdCam.z.toFixed(1)}${filterTxt}${routeTxt}`;
    } else if (achModeActive) {
      statusEl.textContent = `🏅 Logros: ${mfTotalMatching - mfDoneMatching} pend. · ${mfDoneMatching}/${mfTotalMatching} hechos · Z${hdCam.z.toFixed(1)}${filterTxt}${routeTxt}`;
    } else if (achIsolatedActive) {
      if (hdActiveAchSubId && ACH_SUB_MAP_TARGETS.has(hdActiveAchSubId)) {
        const subObj = ACH_SUB_MAP_TARGETS.get(hdActiveAchSubId);
        const sDone = isSubDone(subObj.sid, !!subObj.item.defaultDone);
        statusEl.textContent = `🏅 ${subObj.shortName}: ${subObj.stops.length} ${subObj.stops.length === 1 ? 'punto' : 'puntos'} · ${sDone ? '✓ Completada' : '⏳ Pendiente'} · Z${hdCam.z.toFixed(1)}${routeTxt}`;
      } else {
        const mSub = achMetrics || computeMetrics();
        const chk = mSub.achChecklistMap && mSub.achChecklistMap[hdActiveAchievementId];
        const doneChains = chk ? chk.doneCount : mfDoneMatching;
        const targetChains = chk ? chk.target : 8;
        const pendPins = Math.max(0, mfTotalMatching - mfDoneMatching);
        statusEl.textContent = `🏅 Strangers & Freaks: ${pendPins} pend. · ${doneChains}/${targetChains} cadenas · Z${hdCam.z.toFixed(1)}${filterTxt}${routeTxt}`;
      }
    } else if (cardsModeActive) {
      if (hdActiveCardSetId === 'REC_CARDS') {
        const mCard = achMetrics || computeMetrics();
        const pend = targetZoneIdxSet ? Math.max(0, mfTotalMatching - mfDoneMatching) : Math.max(0, mCard.cardsTotalRec - mCard.cardsCollectedRec);
        const done = targetZoneIdxSet ? mfDoneMatching : mCard.cardsCollectedRec;
        const tot = targetZoneIdxSet ? mfTotalMatching : mCard.cardsTotalRec;
        statusEl.textContent = `⭐ Cartas 15 rec.: ${pend} pend. · ${done}/${tot} cartas · Z${hdCam.z.toFixed(1)}${filterTxt}${routeTxt}`;
      } else if (hdActiveCardSetId && hdActiveCardSetId !== 'ALL_CARDS' && typeof getCardSetCatalog === 'function') {
        const cat = getCardSetCatalog(hdActiveCardSetId);
        const prog = getCardSetProgress(hdActiveCardSetId, userState);
        const title = cat ? cat.set.title : 'Set de Cartas';
        const pend = targetZoneIdxSet ? Math.max(0, mfTotalMatching - mfDoneMatching) : Math.max(0, prog.total - prog.done);
        const done = targetZoneIdxSet ? mfDoneMatching : prog.done;
        const tot = targetZoneIdxSet ? mfTotalMatching : prog.total;
        statusEl.textContent = `🃏 ${title}: ${pend} pend. · ${done}/${tot} cartas · Z${hdCam.z.toFixed(1)}${filterTxt}${routeTxt}`;
      } else {
        const mCard = achMetrics || computeMetrics();
        const pend = targetZoneIdxSet ? Math.max(0, mfTotalMatching - mfDoneMatching) : Math.max(0, mCard.cardsTotalAll - mCard.cardsCollectedTotal);
        const done = targetZoneIdxSet ? mfDoneMatching : mCard.cardsCollectedTotal;
        const tot = targetZoneIdxSet ? mfTotalMatching : mCard.cardsTotalAll;
        statusEl.textContent = `🃏 Cartas (18 sets): ${pend} pend. · ${done}/${tot} cartas (${mCard.cardSetsDone}/${mCard.cardSetsTotal} sets) · Z${hdCam.z.toFixed(1)}${filterTxt}${routeTxt}`;
      }
    } else if (remainingModeActive) {
      statusEl.textContent = `🏁 Pendientes: ${Math.max(0, totalMatching - doneMatching)} panel · +${Math.max(0, mfTotalMatching - mfDoneMatching)} capas · Z${hdCam.z.toFixed(1)}${filterTxt}${routeTxt}`;
    } else {
      const coreTxt = hdShowCorePins
        ? `${totalMatching - doneMatching} pend. · ${doneMatching}/${totalMatching} panel`
        : 'Solo capas MetaForge';
      const mfTxt = mfTotalMatching > 0
        ? ` · +${mfTotalMatching.toLocaleString('es-ES')} MetaForge (${mfDoneMatching} ✓)`
        : '';
      statusEl.textContent = `${coreTxt}${mfTxt} · Z${hdCam.z.toFixed(1)}${filterTxt}${routeTxt}`;
    }
  }

  if (hdSelectedPinId && typeof positionSelectedHdPopup === 'function') {
    positionSelectedHdPopup();
  }
}

function bindSyncedHdMapOnce() {
  if (hdEventsBound) return;
  const vp = document.getElementById('syncedHdMapViewport');
  const pinsEl = document.getElementById('syncedHdPins');
  const hoverTip = document.getElementById('syncedHdHoverTip');
  if (!vp || !pinsEl) return;
  hdEventsBound = true;

  const pointers = new Map();
  let dragging = false;
  let startX = 0, startY = 0, baseCx = 0, baseCy = 0, moved = 0;
  let pinchDist = 0, pinchZ = 1;

  const hideHoverTip = () => {
    if (hoverTip && !hoverTip.classList.contains('hidden')) hoverTip.classList.add('hidden');
    vp.classList.remove('is-mf-hover');
    if (hdMfHoverHex !== null) {
      hdMfHoverHex = null;
      scheduleHdDraw();
    }
  };

  vp.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, a, .hd-popup')) return;
    hideHoverTip();
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
      dragging = true;
      moved = 0;
      startX = e.clientX;
      startY = e.clientY;
      baseCx = hdCam.cx;
      baseCy = hdCam.cy;
      vp.classList.add('is-dragging');
    } else if (pointers.size === 2) {
      dragging = false;
      const pts = [...pointers.values()];
      pinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
      pinchZ = hdCam.z;
    }
  });

  vp.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) {
      // Lightweight canvas hover tooltip on desktop mouse
      if (!dragging && !hdDropPinMode && e.pointerType === 'mouse' && pointers.size === 0 && hdDrawnMfPins.length > 0 && !e.target.closest('button, a, .hd-popup')) {
        const rect = vp.getBoundingClientRect();
        const sx = e.clientX - rect.left;
        const sy = e.clientY - rect.top;
        const hit = hitTestMfCanvas(sx, sy);
        if (hit) {
          const p = MF_PINS[hit.idx];
          const subIdx = p ? p[3] : 0;
          const sub = p ? MF_SUBS[subIdx] : null;
          const lbl = p ? (p[4] || (sub ? sub[2] : 'Marcador')) : '';
          if (hoverTip && sub) {
            const thumb = getMfHoverThumbUrl(hit.hex, subIdx);
            const codeArr = MF_PIN_CODES[hit.hex];
            const codeChip = codeArr && codeArr[0]
              ? `<span style="color:#facc15;font-family:monospace;font-weight:700;margin-left:4px;">🔑 ${esc(codeArr[0])}</span>`
              : '';
            const subHits = ACH_SUB_BY_MF_HEX.get(hit.hex) || [];
            const achHits = (ACH_BY_MF_HEX.get(hit.hex) || []).filter(e => !isItemSpoiler(e.ach));
            const achLine = subHits.length
              ? `<div class="text-[10px] truncate" style="color:#fbbf24;font-weight:600;">🏅 ${esc(subHits[0].sub.shortName)} · ${esc(subHits[0].stopLabel)}</div>`
              : (achHits.length
                ? `<div class="text-[10px] truncate" style="color:#fbbf24;font-weight:600;">🏅 Logro: ${esc(achHits[0].ach.title)} (${achHits[0].ach.g}G)</div>`
                : '');
            hoverTip.innerHTML = `
              ${thumb ? `<img src="${esc(thumb)}" alt="" width="36" height="36" loading="lazy" decoding="async" class="hd-hover-thumb" referrerpolicy="no-referrer" crossorigin="anonymous" onerror="this.remove()" />` : `<span class="text-base shrink-0 leading-none">${sub[3]}</span>`}
              <div class="min-w-0 flex-1">
                <div class="font-semibold text-[11px] leading-tight text-white truncate">${hit.done ? '✓ ' : ''}${esc(lbl)}${codeChip}</div>
                <div class="text-[10px] text-slate-300 truncate">${esc(sub[2])}</div>
                ${achLine}
              </div>
            `;
            const tipLeft = Math.min(Math.max(8, sx + 14), Math.max(8, rect.width - 288));
            const tipTop = Math.max(8, Math.min(sy - 38, rect.height - (achLine ? 74 : 58)));
            hoverTip.style.left = `${tipLeft.toFixed(0)}px`;
            hoverTip.style.top = `${tipTop.toFixed(0)}px`;
            hoverTip.classList.remove('hidden');
          }
          vp.classList.add('is-mf-hover');
          if (hdMfHoverHex !== hit.hex) {
            hdMfHoverHex = hit.hex;
            scheduleHdDraw();
          }
        } else {
          hideHoverTip();
        }
      } else {
        hideHoverTip();
      }
      return;
    }
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const pts = [...pointers.values()];
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
      hdCam.z = Math.max(0.45, Math.min(5.0, pinchZ + Math.log2(dist / pinchDist)));
      moved = 20;
      scheduleHdDraw();
      return;
    }
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    moved = Math.max(moved, Math.hypot(dx, dy));
    const ppm = Math.pow(2, hdCam.z - 5);
    hdCam.cx = baseCx - dx / ppm;
    hdCam.cy = baseCy + dy / ppm;
    scheduleHdDraw();
  });

  const endPtr = (e) => {
    pointers.delete(e.pointerId);
    if (pointers.size === 0) {
      dragging = false;
      vp.classList.remove('is-dragging');
    }
  };
  vp.addEventListener('pointerup', endPtr);
  vp.addEventListener('pointercancel', endPtr);
  vp.addEventListener('pointerleave', (e) => {
    endPtr(e);
    hideHoverTip();
  });

  vp.addEventListener('click', (e) => {
    if (moved > 6) return;
    if (e.target.closest('button, a, .hd-popup')) return;
    const rect = vp.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    if (hdDropPinMode) {
      const vw = rect.width || 900;
      const vh = rect.height || 540;
      const ppm = Math.pow(2, hdCam.z - 5);
      const gx = Math.round(hdCam.cx + (sx - vw / 2) / ppm);
      const gy = Math.round(hdCam.cy - (sy - vh / 2) / ppm);
      openCustomPinModal(gx, gy);
      return;
    }
    if (hdDrawnMfPins.length > 0) {
      const hit = hitTestMfCanvas(sx, sy);
      if (hit) {
        hdSelectedPinId = 'mf.' + hit.hex;
        renderHdPopup();
        scheduleHdDraw();
        return;
      }
    }
    if (hdSelectedPinId) {
      hdSelectedPinId = null;
      renderHdPopup();
      scheduleHdDraw();
    }
  });

  // Smooth wheel zoom centered on cursor
  vp.addEventListener('wheel', (e) => {
    if (e.target.closest('.hd-popup')) return;
    e.preventDefault();
    hideHoverTip();
    const rect = vp.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const vw = rect.width || 900;
    const vh = rect.height || 540;
    const oldPpm = Math.pow(2, hdCam.z - 5);
    const gxUnder = hdCam.cx + (sx - vw / 2) / oldPpm;
    const gyUnder = hdCam.cy - (sy - vh / 2) / oldPpm;
    hdCam.z = Math.max(0.45, Math.min(5.0, hdCam.z + (e.deltaY < 0 ? 0.35 : -0.35)));
    const newPpm = Math.pow(2, hdCam.z - 5);
    hdCam.cx = gxUnder - (sx - vw / 2) / newPpm;
    hdCam.cy = gyUnder + (sy - vh / 2) / newPpm;
    scheduleHdDraw();
  }, { passive: false });

  // Delegated pin click
  pinsEl.addEventListener('click', (e) => {
    if (hdDropPinMode) return;
    const btn = e.target.closest('[data-hd-pin]');
    if (!btn) return;
    e.stopPropagation();
    hdSelectedPinId = btn.dataset.hdPin;
    renderHdPopup();
    scheduleHdDraw();
  });

  // Quick Jump buttons
  vp.querySelectorAll('[data-hd-jump]').forEach(btn => {
    btn.addEventListener('click', () => {
      const j = HD_JUMPS[btn.dataset.hdJump];
      if (!j) return;
      hdSelectedPinId = null;
      renderHdPopup();
      hdCam.cx = j.cx; hdCam.cy = j.cy; hdCam.z = j.z;
      scheduleHdDraw();
    });
  });

  const bRoute = document.getElementById('btnHdRoute');
  const bDrop = document.getElementById('btnHdDropPin');
  const bCancelDrop = document.getElementById('btnCancelHdPinMode');
  const bIn = document.getElementById('btnHdZoomIn');
  const bOut = document.getElementById('btnHdZoomOut');
  const bNight = document.getElementById('btnHdNight');
  const bLabels = document.getElementById('btnHdLabels');
  const bHide = document.getElementById('btnHdHideDone');
  if (bLabels) {
    bLabels.classList.toggle('is-on', hdShowLabels);
    bLabels.addEventListener('click', () => {
      hdShowLabels = !hdShowLabels;
      safeSet('gtavi_panel_hd_labels', hdShowLabels ? '1' : '0');
      bLabels.classList.toggle('is-on', hdShowLabels);
      scheduleHdDraw();
      showToast(hdShowLabels ? '🏷️ Nombres de zonas y barrios activados' : '🏷️ Nombres ocultos en el mapa');
    });
  }
  if (bRoute) bRoute.addEventListener('click', () => {
    hdRouteActive = !hdRouteActive;
    bRoute.classList.toggle('is-on', hdRouteActive);
    drawSyncedHdMap();
    showToast(hdRouteActive ? '🧭 Ruta óptima activada (se recalcula al marcar pines hechos)' : '🧭 Ruta automática desactivada');
  });
  if (bDrop) bDrop.addEventListener('click', () => {
    setHdDropPinMode(!hdDropPinMode);
    if (hdDropPinMode) showToast('📌 Pulsa cualquier punto del mapa para colocar tu pin');
  });
  if (bCancelDrop) bCancelDrop.addEventListener('click', () => setHdDropPinMode(false));
  if (bIn) bIn.addEventListener('click', () => { hdCam.z = Math.min(5.0, hdCam.z + 0.6); scheduleHdDraw(); });
  if (bOut) bOut.addEventListener('click', () => { hdCam.z = Math.max(0.45, hdCam.z - 0.6); scheduleHdDraw(); });
  if (bNight) bNight.addEventListener('click', () => {
    hdNightMode = !hdNightMode;
    vp.classList.toggle('is-night', hdNightMode);
    bNight.classList.toggle('is-on', hdNightMode);
    bNight.textContent = hdNightMode ? '☀️' : '🌙';
  });
  if (bHide) {
    bHide.classList.toggle('is-on', statusFilter === 'pending');
    bHide.addEventListener('click', () => {
      statusFilter = (statusFilter === 'pending') ? 'all' : 'pending';
      pruneHiddenSelectedHdPin();
      render();
      showToast(statusFilter === 'pending' ? '👁️ Mostrando solo pines pendientes' : '👁️ Mostrando pines pendientes y completados');
    });
  }

  // Instant In-Map Search (Places/Districts + Panel Pins + All 9,660 MetaForge Pins)
  const msIn = document.getElementById('hdMapSearchInput');
  const msClear = document.getElementById('btnClearHdMapSearch');
  const msRes = document.getElementById('hdMapSearchResults');
  const closeMapSearch = () => { if (msRes) msRes.classList.add('hidden'); };
  const runMapSearch = () => {
    if (!msIn || !msRes) return;
    const q = msIn.value.trim().toLowerCase();
    if (msClear) msClear.classList.toggle('hidden', !q);
    if (!q) { closeMapSearch(); return; }
    const placeHits = HD_MAP_LABELS
      .filter(l => l[0].toLowerCase().includes(q))
      .slice(0, 4);
    const pinHits = hdPinsData
      .filter(p => `${p.title} ${p.zone || ''} ${p.subzone || ''} ${p.safeCode || ''}`.toLowerCase().includes(q))
      .slice(0, 8);
    const shownPanelIds = new Set(pinHits.map(p => p.id));

    const mfHits = [];
    if (MF_DATA && q.length >= 2) {
      const exactStarts = [];
      const partials = [];
      for (let i = 0; i < MF_PINS.length; i++) {
        const p = MF_PINS[i];
        const linkedPid = MF_TO_PANEL[p[0]];
        if (linkedPid && shownPanelIds.has(linkedPid)) continue;
        const sub = MF_SUBS[p[3]];
        const nameLow = (p[4] || '').toLowerCase();
        const subLow = sub ? sub[2].toLowerCase() : '';
        const shortKeyLow = (sub && sub[1].includes('|')) ? sub[1].split('|')[1] : '';
        if (nameLow.includes(q) || subLow.includes(q) || shortKeyLow.includes(q)) {
          const hitObj = { idx: i, p, sub, name: p[4] || (sub ? sub[2] : 'Pin') };
          if (nameLow.startsWith(q)) {
            exactStarts.push(hitObj);
            if (exactStarts.length >= 12) break;
          } else if (partials.length < 12) {
            partials.push(hitObj);
          }
        }
      }
      mfHits.push(...exactStarts, ...partials.slice(0, Math.max(0, 12 - exactStarts.length)));
    }

    if (!placeHits.length && !pinHits.length && !mfHits.length) {
      msRes.innerHTML = `<div class="p-3 text-xs text-[var(--muted-foreground)]">Sin resultados en el mapa para "${esc(msIn.value.trim())}".</div>`;
      msRes.classList.remove('hidden');
      return;
    }
    const rows = [];
    placeHits.forEach(pl => {
      const nearbyPending = hdPinsData.filter(p => !p.done && Math.hypot(p.gx - pl[1], p.gy - pl[2]) <= 950).length;
      rows.push(`
        <button type="button" data-fly-place="${pl[1]},${pl[2]},${pl[3] === 'city' ? 2.15 : 2.75}" data-fly-name="${esc(pl[0])}"
          class="w-full text-left px-3 py-2 hover:bg-[var(--secondary)] cursor-pointer flex items-center justify-between gap-2 text-xs">
          <span class="font-bold truncate">🏷️ ${esc(pl[0])}</span>
          <span class="text-[11px] text-[var(--muted-foreground)] shrink-0">${nearbyPending} pend. cerca →</span>
        </button>
      `);
    });
    pinHits.forEach(p => {
      const meta = MAP_CAT_META[p.tab] || { icon: '📍' };
      rows.push(`
        <button type="button" data-fly-pin="${esc(p.id)}"
          class="w-full text-left px-3 py-2 hover:bg-[var(--secondary)] cursor-pointer flex items-center justify-between gap-2 text-xs">
          <span class="min-w-0 truncate">
            <span>${p.done ? '✅' : meta.icon}</span>
            <strong class="ml-1 ${p.done ? 'line-through text-[var(--muted-foreground)]' : ''}">${esc(p.title)}</strong>
            <span class="text-[11px] text-[var(--muted-foreground)] ml-1">· ${esc((p.zone || '').replace('Vice City — ', 'VC · '))}</span>
          </span>
          <span class="text-[11px] text-[var(--primary)] font-semibold shrink-0">Ir →</span>
        </button>
      `);
    });
    mfHits.forEach(({ p, sub, name }) => {
      const done = isMfPinDone(p[0]);
      const zoneEst = estimateZoneForCoords(p[1], p[2]);
      rows.push(`
        <button type="button" data-fly-mf="${esc(p[0])}"
          class="w-full text-left px-3 py-2 hover:bg-[var(--secondary)] cursor-pointer flex items-center justify-between gap-2 text-xs">
          <span class="min-w-0 truncate">
            <span>${done ? '✅' : (sub ? sub[3] : '📍')}</span>
            <strong class="ml-1 ${done ? 'line-through text-[var(--muted-foreground)]' : ''}">${esc(name)}</strong>
            <span class="text-[11px] text-[var(--muted-foreground)] ml-1">· ${esc(sub ? sub[2] : '')} · ${esc(zoneEst)}</span>
          </span>
          <span class="text-[11px] text-[var(--primary)] font-semibold shrink-0">MetaForge →</span>
        </button>
      `);
    });
    msRes.innerHTML = rows.join('');
    msRes.classList.remove('hidden');
  };
  if (msIn && msRes) {
    msIn.addEventListener('input', runMapSearch);
    msIn.addEventListener('focus', () => { if (msIn.value.trim()) runMapSearch(); });
    msRes.addEventListener('click', (e) => {
      const placeBtn = e.target.closest('[data-fly-place]');
      if (placeBtn) {
        const [gx, gy, z] = placeBtn.dataset.flyPlace.split(',').map(Number);
        realMapEngine = 'synced_hd';
        syncRealLeonidaMap(true);
        hdSelectedPinId = null;
        renderHdPopup();
        hdCam.cx = gx; hdCam.cy = gy; hdCam.z = z || 2.6;
        scheduleHdDraw();
        closeMapSearch();
        showToast(`🗺️ Centrado en ${placeBtn.dataset.flyName}`);
        return;
      }
      const pinBtn = e.target.closest('[data-fly-pin]');
      if (pinBtn) {
        const pid = pinBtn.dataset.flyPin;
        const target = hdPinsData.find(p => p.id === pid);
        if (target) {
          clearHdCopilotFocus(false);
          realMapEngine = 'synced_hd';
          mapCatFilter = 'ALL';
          zoneFilter = 'ALL';
          macroRegionFilter = 'ALL';
          hdShowCorePins = true;
          safeSet('gtavi_panel_hd_core_pins', '1');
          hdCam.cx = target.gx; hdCam.cy = target.gy; hdCam.z = 3.25;
          hdSelectedPinId = target.id;
          render();
          closeMapSearch();
        }
        return;
      }
      const mfBtn = e.target.closest('[data-fly-mf]');
      if (mfBtn) {
        const hex = mfBtn.dataset.flyMf;
        const pIdx = MF_PIN_BY_HEX.get(hex);
        if (pIdx !== undefined && MF_PINS[pIdx]) {
          const p = MF_PINS[pIdx];
          const sub = MF_SUBS[p[3]];
          clearHdCopilotFocus(false);
          realMapEngine = 'synced_hd';
          safeSet('gtavi_panel_map_engine', 'synced_hd');
          if (!mfActiveSubs.has(p[3])) {
            mfActiveSubs.add(p[3]);
            saveMfActiveSubs('custom');
          }
          hdCam.cx = p[1];
          hdCam.cy = p[2];
          hdCam.z = 3.4;
          hdSelectedPinId = 'mf.' + p[0];
          render();
          closeMapSearch();
          showToast(`📍 ${p[4] || (sub ? sub[2] : 'Pin')} (capa activada)`);
        }
      }
    });
    if (msClear) msClear.addEventListener('click', () => { msIn.value = ''; msClear.classList.add('hidden'); closeMapSearch(); });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#hdMapSearchWrap')) closeMapSearch();
    });
  }
  const mapCopilotBtn = document.querySelector('#hdMapSearchWrap [data-open-copilot]');
  if (mapCopilotBtn) mapCopilotBtn.addEventListener('click', () => openCopilotModal('route'));

  window.addEventListener('resize', () => {
    if (!vp.classList.contains('hidden')) scheduleHdDraw();
  });
}

function updateBackFromMapBtn() {
  const btn = document.getElementById('btnBackFromMap');
  if (!btn) return;
  if (activeTab === 'zonas' && lastTabBeforeMap && lastTabBeforeMap !== 'zonas') {
    const tabs = getTabs(computeMetrics());
    const prev = tabs.find(t => t.id === lastTabBeforeMap);
    btn.textContent = `← Volver a ${prev ? prev.label : 'sección'}`;
    btn.classList.remove('hidden');
  } else {
    btn.classList.add('hidden');
  }
}

function focusItemOnMap(itemId, opts = {}) {
  if (activeTab !== 'zonas') lastTabBeforeMap = activeTab;
  hdActiveAchievementId = null;
  hdActiveAchSubId = null;
  hdActiveCardSetId = null;
  if (!(opts && opts.keepCopilotFocus)) {
    clearHdCopilotFocus(false);
  }
  if (itemId && itemId.startsWith('mf.')) {
    const hex = itemId.slice(3);
    const pIdx = MF_PIN_BY_HEX.get(hex);
    if (pIdx !== undefined && MF_PINS[pIdx]) {
      const p = MF_PINS[pIdx];
      activeTab = 'zonas';
      ensureTabGroupOpen('zonas');
      safeSet('gtavi_panel_active_tab', 'zonas');
      realMapEngine = 'synced_hd';
      safeSet('gtavi_panel_map_engine', 'synced_hd');
      mapCatFilter = 'ALL';
      zoneFilter = 'ALL';
      macroRegionFilter = 'ALL';
      clearSearchInputs();
      if (!mfActiveSubs.has(p[3])) {
        mfActiveSubs.add(p[3]);
        saveMfActiveSubs('custom');
      }
      hdCam.cx = p[1];
      hdCam.cy = p[2];
      hdCam.z = 3.4;
      hdSelectedPinId = itemId;
      render();
      if (!realMapExpanded) window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
  }
  activeTab = 'zonas';
  ensureTabGroupOpen('zonas');
  safeSet('gtavi_panel_active_tab', 'zonas');
  realMapEngine = 'synced_hd';
  safeSet('gtavi_panel_map_engine', 'synced_hd');
  mapCatFilter = 'ALL';
  zoneFilter = 'ALL';
  macroRegionFilter = 'ALL';
  hdShowCorePins = true;
  safeSet('gtavi_panel_hd_core_pins', '1');
  if (mfActivePreset === 'achievements' || mfActivePreset === 'underwater_33' || mfActivePreset === 'cards_all') {
    mfActiveSubs = new Set();
    saveMfActiveSubs('only_panel');
  }
  clearSearchInputs();
  refreshHdPinsData();
  const lookupId = itemId && itemId.startsWith('bank.big_') ? ('vault.' + itemId.slice(9)) : itemId;
  const target = hdPinsData.find(p => p.id === lookupId);
  if (target) {
    hdCam.cx = target.gx;
    hdCam.cy = target.gy;
    hdCam.z = 3.2;
    hdSelectedPinId = target.id;
  }
  render();
  if (!realMapExpanded) window.scrollTo({ top: 0, behavior: 'smooth' });
}

const REAL_MAP_ENGINES = {
  synced_hd: {
    native: true,
    credit: 'Tiles HD: <a href="https://map.gtadb.org/" target="_blank" rel="noopener noreferrer" class="text-[var(--link)] hover:underline">gtadb.org</a> (CC BY 4.0) · 9.660 pines y fichas/fotos: <a href="https://metaforge.app/gta-6/map/leonida" target="_blank" rel="noopener noreferrer" class="text-[var(--link)] hover:underline font-semibold">MetaForge</a> · <strong>Sincronizado 100% con tu progreso</strong>.'
  },
  leonida_hd: {
    src: 'https://gta6map.page/embed/?lang=es',
    credit: 'Mapa interactivo: <a href="https://gta6map.page/" target="_blank" rel="noopener noreferrer" class="text-[var(--link)] hover:underline">gta6map.page</a> (base <a href="https://map.gtadb.org/" target="_blank" rel="noopener noreferrer" class="text-[var(--link)] hover:underline">map.gtadb.org</a> CC BY 4.0) · Pulsa <strong>Leyenda</strong> para filtrar los 3.002 pines o <strong>2.5D / Día / Noche</strong>.'
  },
  mapgenie: {
    src: 'https://mapgenie.io/grand-theft-auto-6/maps/leonida?embed=light',
    credit: 'Motor oficial de <a href="https://mapgenie.io/grand-theft-auto-6/maps/leonida" target="_blank" rel="noopener noreferrer" class="text-[var(--link)] hover:underline">MapGenie</a> (el mismo mapa que IGN, pero sin anuncios ni sobrecarga). Usa <strong>Day / Night</strong> abajo a la derecha.'
  }
};

function renderSyncedMapCatBar() {
  const bar = document.getElementById('syncedMapCatBar');
  if (!bar) return;
  bar.innerHTML = LEONIDA_MAP_CATS.map(c => {
    const on = mapCatFilter === c.id;
    return `
      <button type="button" data-map-cat="${c.id}"
        class="shrink-0 px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer transition inline-flex items-center gap-1.5 ${
          on
            ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-transparent'
            : 'bg-[var(--background)] text-[var(--muted-foreground)] border-[var(--border)] hover:text-[var(--foreground)]'
        }">
        <span style="width:7px;height:7px;border-radius:999px;background:${on ? '#fff' : c.color};display:inline-block;"></span>
        <span>${c.label}</span>
      </button>
    `;
  }).join('');
  bar.querySelectorAll('[data-map-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      const cid = btn.dataset.mapCat;
      hdActiveAchievementId = null;
      hdActiveAchSubId = null;
      hdActiveCardSetId = null;
      clearHdCopilotFocus(false);
      mapCatFilter = (cid !== 'ALL' && mapCatFilter === cid) ? 'ALL' : cid;
      if (mapCatFilter === 'custom_pin' || mfActivePreset === 'only_panel') {
        hdShowCorePins = true;
        safeSet('gtavi_panel_hd_core_pins', '1');
      }
      pruneHiddenSelectedHdPin();
      render();
    });
  });
}

function updateMapFsChromeState() {
  const sec = document.getElementById('realMapSection');
  if (sec) {
    sec.classList.toggle('is-fullscreen', realMapExpanded);
    sec.classList.toggle('is-panel-closed', realMapExpanded && !mapFsPanelOpen);
  }
  document.body.classList.toggle('map-fs-open', realMapExpanded);

  const btnExp = document.getElementById('btnMapExpand');
  if (btnExp) {
    btnExp.textContent = realMapExpanded ? '✕ Salir' : '⛶ Pantalla completa';
    btnExp.title = realMapExpanded
      ? 'Salir de pantalla completa (Esc / F)'
      : 'Abrir mapa en pantalla completa (tecla F)';
  }
  const btnHudFs = document.getElementById('btnHdFullscreen');
  if (btnHudFs) {
    btnHudFs.textContent = realMapExpanded ? '✕' : '⛶';
    btnHudFs.classList.toggle('is-on', realMapExpanded);
    btnHudFs.title = realMapExpanded
      ? 'Salir de pantalla completa (Esc / F)'
      : 'Abrir mapa en pantalla completa (F)';
  }
  const btnPanelTog = document.getElementById('btnHdToggleFsPanel');
  if (btnPanelTog) {
    btnPanelTog.classList.toggle('is-on', realMapExpanded && mapFsPanelOpen);
    btnPanelTog.setAttribute('aria-expanded', String(Boolean(realMapExpanded && mapFsPanelOpen)));
  }
  const btnClosePanel = document.getElementById('btnMapFsClosePanel');
  if (btnClosePanel) {
    btnClosePanel.textContent = window.innerWidth < 1024 ? '✕ Ver mapa' : '✕ Ocultar';
  }
  const btnNativeFs = document.getElementById('btnMapNativeFs');
  if (btnNativeFs) {
    if (!document.fullscreenEnabled) {
      btnNativeFs.classList.add('hidden');
    } else {
      btnNativeFs.classList.remove('hidden');
      const isNativeFs = !!document.fullscreenElement;
      btnNativeFs.textContent = isNativeFs ? '🗗 Salir TV' : '🖥️ Pantalla TV';
      btnNativeFs.classList.toggle('is-on', isNativeFs);
    }
  }
}

function setRealMapFullscreen(on) {
  const next = !!on;
  if (next && !realMapExpanded) {
    mapFsPanelOpen = window.innerWidth >= 1024;
  }
  realMapExpanded = next;
  if (!realMapExpanded && document.fullscreenElement) {
    try {
      const p = document.exitFullscreen();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (_) {}
  }
  syncRealLeonidaMap(activeTab === 'zonas');
  if (realMapEngine === 'synced_hd') {
    requestAnimationFrame(() => scheduleHdDraw());
    setTimeout(scheduleHdDraw, 140);
  }
}

function toggleMapFsPanel(forceVal) {
  mapFsPanelOpen = (typeof forceVal === 'boolean') ? forceVal : !mapFsPanelOpen;
  updateMapFsChromeState();
  if (realMapEngine === 'synced_hd') {
    requestAnimationFrame(() => scheduleHdDraw());
    setTimeout(scheduleHdDraw, 60);
  }
}

function syncRealLeonidaMap(showMap) {
  const sec = document.getElementById('realMapSection');
  const iframe = document.getElementById('realLeonidaIframe');
  const nativeVp = document.getElementById('syncedHdMapViewport');
  const wrap = document.getElementById('realMapFrameWrap');
  const credit = document.getElementById('realMapCredit');
  const catBar = document.getElementById('syncedMapCatBar');
  const mfControls = document.getElementById('mfLayerControls');
  if (!sec || !iframe || !nativeVp) return;

  sec.classList.toggle('hidden', !showMap);
  if (!showMap) {
    if (realMapExpanded) {
      realMapExpanded = false;
      if (document.fullscreenElement) {
        try {
          const p = document.exitFullscreen();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } catch (_) {}
      }
    }
    document.body.classList.remove('map-fs-open');
    sec.classList.remove('is-fullscreen', 'is-panel-closed');
    if (wrap) wrap.classList.remove('is-expanded');
    return;
  }

  const engineKey = REAL_MAP_ENGINES[realMapEngine] ? realMapEngine : 'synced_hd';
  const eng = REAL_MAP_ENGINES[engineKey];
  const isNative = !!eng.native;

  nativeVp.classList.toggle('hidden', !isNative);
  iframe.classList.toggle('hidden', isNative);
  if (catBar) {
    catBar.classList.toggle('hidden', !isNative);
    if (isNative) renderSyncedMapCatBar();
  }
  if (mfControls) {
    mfControls.classList.toggle('hidden', !isNative);
    if (isNative) renderMfLayerControls();
  }
  renderHdAchBanner();

  if (isNative) {
    bindSyncedHdMapOnce();
    const bHideEl = document.getElementById('btnHdHideDone');
    if (bHideEl) bHideEl.classList.toggle('is-on', statusFilter === 'pending');
    refreshHdPinsData();
    renderHdPopup();
    scheduleHdDraw();
  } else if (realMapLoadedEngine !== engineKey) {
    iframe.src = eng.src;
    realMapLoadedEngine = engineKey;
  }

  if (credit) credit.innerHTML = `<span>${eng.credit}</span>`;
  if (wrap) wrap.classList.toggle('is-expanded', realMapExpanded);
  updateMapFsChromeState();
  if (typeof syncFilterChipsUI === 'function') syncFilterChipsUI();

  document.querySelectorAll('[data-map-engine]').forEach(btn => {
    const on = btn.dataset.mapEngine === engineKey;
    btn.className = on
      ? 'px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition bg-[var(--primary)] text-[var(--primary-foreground)] border-transparent'
      : 'px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition bg-[var(--background)] text-[var(--muted-foreground)] border-[var(--border)] hover:text-[var(--foreground)]';
  });
}

// Bind persistent Real Map switcher & fullscreen/filter controls once
document.querySelectorAll('[data-map-engine]').forEach(btn => {
  btn.addEventListener('click', () => {
    realMapEngine = btn.dataset.mapEngine;
    safeSet('gtavi_panel_map_engine', realMapEngine);
    syncRealLeonidaMap(true);
  });
});
const btnMapExpandEl = document.getElementById('btnMapExpand');
if (btnMapExpandEl) {
  btnMapExpandEl.addEventListener('click', () => setRealMapFullscreen(!realMapExpanded));
}
const btnHdFsEl = document.getElementById('btnHdFullscreen');
if (btnHdFsEl) {
  btnHdFsEl.addEventListener('click', () => setRealMapFullscreen(!realMapExpanded));
}
const btnHdToggleFsPanelEl = document.getElementById('btnHdToggleFsPanel');
if (btnHdToggleFsPanelEl) {
  btnHdToggleFsPanelEl.addEventListener('click', () => toggleMapFsPanel());
}
const btnMapFsClosePanelEl = document.getElementById('btnMapFsClosePanel');
if (btnMapFsClosePanelEl) {
  btnMapFsClosePanelEl.addEventListener('click', () => toggleMapFsPanel(false));
}
const btnMapNativeFsEl = document.getElementById('btnMapNativeFs');
if (btnMapNativeFsEl) {
  btnMapNativeFsEl.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (document.documentElement && document.documentElement.requestFullscreen) {
        if (!realMapExpanded) setRealMapFullscreen(true);
        await document.documentElement.requestFullscreen();
      }
    } catch (_) {
      showToast('El navegador no permite pantalla completa automática aquí (usa F11)');
    }
  });
}
document.addEventListener('fullscreenchange', () => {
  updateMapFsChromeState();
  if (activeTab === 'zonas' && realMapEngine === 'synced_hd') {
    setTimeout(scheduleHdDraw, 120);
  }
});
const mapFsRegionEl = document.getElementById('mapFsRegionSelect');
if (mapFsRegionEl) {
  mapFsRegionEl.addEventListener('change', (e) => {
    clearHdCopilotFocus(false);
    const val = e.target.value || 'ALL';
    if (val === 'ALL') {
      zoneFilter = 'ALL';
      macroRegionFilter = 'ALL';
      hdCam.cx = HD_JUMPS.all.cx;
      hdCam.cy = HD_JUMPS.all.cy;
      hdCam.z = HD_JUMPS.all.z;
    } else if (val.startsWith('macro:')) {
      const mId = val.slice(6);
      const mr = getMacroRegionById(mId);
      macroRegionFilter = mr ? mr.id : 'ALL';
      zoneFilter = 'ALL';
      if (mr && mr.cam) {
        hdCam.cx = mr.cam.cx;
        hdCam.cy = mr.cam.cy;
        hdCam.z = mr.cam.z;
      }
    } else if (val.startsWith('zone:')) {
      const zName = val.slice(5);
      zoneFilter = zName;
      macroRegionFilter = 'ALL';
      if (ZONE_COORDS[zName]) {
        hdCam.cx = ZONE_COORDS[zName][0];
        hdCam.cy = ZONE_COORDS[zName][1];
        hdCam.z = zName.startsWith('Vice City') ? 2.6 : 2.1;
      }
    }
    pruneHiddenSelectedHdPin();
    render();
  });
}
const btnMapFsResetEl = document.getElementById('btnMapFsResetAll');
if (btnMapFsResetEl) {
  btnMapFsResetEl.addEventListener('click', () => {
    clearHdCopilotFocus(true);
    zoneFilter = 'ALL';
    macroRegionFilter = 'ALL';
    statusFilter = 'all';
    nightOnly = false;
    missableOnly = false;
    strict100Only = false;
    statBoostOnly = false;
    mapCatFilter = 'ALL';
    hdActiveAchievementId = null;
    hdActiveAchSubId = null;
    hdActiveCardSetId = null;
    const msIn = document.getElementById('hdMapSearchInput');
    const msClear = document.getElementById('btnClearHdMapSearch');
    const msRes = document.getElementById('hdMapSearchResults');
    if (msIn) msIn.value = '';
    if (msClear) msClear.classList.add('hidden');
    if (msRes) msRes.classList.add('hidden');
    hdCam.cx = HD_JUMPS.all.cx;
    hdCam.cy = HD_JUMPS.all.cy;
    hdCam.z = HD_JUMPS.all.z;
    pruneHiddenSelectedHdPin();
    render();
    showToast('🧹 Filtros del mapa limpiados');
  });
}

function renderZonasPlanner(m) {
  const all = buildUnifiedItems(m);
  const selectedZone = zoneFilter !== 'ALL' ? zoneFilter : null;
  const selectedMacro = !selectedZone && macroRegionFilter !== 'ALL' ? getMacroRegionById(macroRegionFilter) : null;

  // Apply category filter for checklist & zone counts
  const catFilteredAll = mapCatFilter === 'ALL'
    ? all
    : all.filter(i => i.tab === mapCatFilter);

  const macroCounts = LEONIDA_MACRO_REGIONS.map(mr => {
    const zSet = MACRO_REGION_ZONE_SETS.get(mr.id);
    const items = catFilteredAll.filter(i => zSet.has(i.zone));
    const pendItems = items.filter(i => !i.done);
    const pend = pendItems.length;
    const strictPend = pendItems.filter(i => isItemStrict100(i)).length;
    const nightPend = pendItems.filter(i => isItemNight(i)).length;
    const isExactActive = Boolean(selectedMacro && selectedMacro.id === mr.id);
    const isChildActive = Boolean(!selectedMacro && selectedZone && zSet.has(selectedZone));
    return {
      ...mr,
      total: items.length,
      pending: pend,
      done: items.length - pend,
      strictPend,
      nightPend,
      isExactActive,
      isChildActive
    };
  });

  const zoneCounts = D.ZONES.map(z => {
    const items = catFilteredAll.filter(i => i.zone === z);
    const pendItems = items.filter(i => !i.done);
    const pend = pendItems.length;
    const nightPend = pendItems.filter(i => isItemNight(i)).length;
    return { zone: z, total: items.length, pending: pend, done: items.length - pend, nightPend };
  });

  const filtered = catFilteredAll.filter(i => {
    if (!matchesZoneAndMacroFilter(i.zone)) return false;
    if (statusFilter === 'pending' && i.done) return false;
    if (statusFilter === 'done' && !i.done) return false;
    if (statusFilter === 'noted' && !(getNote(i.id) || '').trim()) return false;
    if (nightOnly && !isItemNight(i)) return false;
    if (missableOnly && !isItemMissable(i)) return false;
    if (strict100Only && !isItemStrict100(i)) return false;
    if (statBoostOnly && !isItemStatBoost(i)) return false;
    return true;
  });

  const activeCatObj = LEONIDA_MAP_CATS.find(c => c.id === mapCatFilter) || LEONIDA_MAP_CATS[0];

  const pickerBody = `
    <div class="space-y-3">
      ${(selectedZone || selectedMacro) ? `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs text-[var(--muted-foreground)]">
            ${selectedZone
              ? `Zona activa: <strong class="text-[var(--foreground)]">${esc(selectedZone)}</strong>`
              : `Macro-región activa: <strong class="text-[var(--foreground)]">${esc(selectedMacro.label)}</strong>`}
          </span>
          <button type="button" id="btnResetMapFilters" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 cursor-pointer">
            ✕ Ver todo Leonida
          </button>
        </div>
      ` : ''}
      ${realMapEngine !== 'synced_hd' ? `
      <!-- Category Filter Chips (only when external iframe engine is active) -->
      <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        ${LEONIDA_MAP_CATS.map(c => {
          const on = mapCatFilter === c.id;
          return `
            <button type="button" data-map-cat="${c.id}"
              class="shrink-0 px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer transition inline-flex items-center gap-1.5 ${
                on
                  ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-transparent'
                  : 'bg-[var(--background)] text-[var(--muted-foreground)] border-[var(--border)] hover:text-[var(--foreground)]'
              }">
              <span style="width:7px;height:7px;border-radius:999px;background:${on ? '#fff' : c.color};display:inline-block;"></span>
              <span>${c.label}</span>
            </button>
          `;
        }).join('')}
      </div>
      ` : ''}

      <!-- 6 Macro-Regions of Leonida Bar -->
      <div class="space-y-1.5">
        <div class="text-[11px] font-semibold text-[var(--muted-foreground)]">🗾 6 Macro-Regiones de Leonida (pulsa para centrar mapa y filtrar sus distritos):</div>
        <div class="macro-regions-grid">
          ${macroCounts.map(mc => {
            const isRegionDone = mc.total > 0 && mc.pending === 0;
            return `
              <button type="button" data-pick-macro="${esc(mc.id)}"
                class="macro-region-btn ${mc.isExactActive ? 'is-active' : (mc.isChildActive ? 'is-child-active' : '')} ${isRegionDone ? 'is-done-region' : ''}"
                title="${esc(mc.label)} · ${mc.zones.length} zonas · ${mc.pending} pendientes">
                <div class="flex items-center justify-between gap-1">
                  <span class="text-xs font-bold truncate">${esc(mc.label)}</span>
                  ${mc.nightPend > 0 ? `<span class="zone-night-pill" title="Objetivos nocturnos pendientes">🌙 ${mc.nightPend}</span>` : ''}
                </div>
                <div class="flex items-center justify-between gap-1 text-[11px] font-mono tabular-nums ${mc.isExactActive ? 'opacity-95' : 'text-[var(--muted-foreground)]'}">
                  <span>${isRegionDone ? '✓ Completado' : `${mc.pending} pend.`}</span>
                  <span>${mc.strictPend > 0 ? `🎯 ${mc.strictPend}` : `${mc.done}/${mc.total}`}</span>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Compact Zone Selector Grid -->
      <div class="zones-grid">
        ${zoneCounts.map(zc => {
          const active = selectedZone === zc.zone;
          const pct = zc.total > 0 ? Math.round((zc.done / zc.total) * 100) : 0;
          const isZoneDone = zc.total > 0 && zc.pending === 0;
          const dimmed = Boolean(selectedMacro && !MACRO_REGION_ZONE_SETS.get(selectedMacro.id).has(zc.zone));
          return `
            <button type="button" data-pick-zone="${esc(zc.zone)}" title="${esc(zc.zone)}"
              class="text-left p-2.5 rounded-lg border cursor-pointer transition space-y-1.5 ${
                active
                  ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-transparent'
                  : `bg-[var(--background)] border-[var(--card-border)] hover:border-[var(--primary)] ${isZoneDone ? 'card-completed' : ''} ${dimmed ? 'zone-card-dimmed' : ''}`
              }">
              <div class="flex items-center justify-between gap-1.5">
                <span class="text-xs font-semibold truncate">📍 ${esc(zc.zone)}</span>
                <div class="flex items-center gap-1 shrink-0">
                  ${zc.nightPend > 0 ? `<span class="zone-night-pill" title="Objetivos nocturnos pendientes en esta zona">🌙 ${zc.nightPend}</span>` : ''}
                  ${isZoneDone ? `<span class="text-[11px] font-bold ${active ? 'text-white' : 'text-[var(--success)]'}">✓</span>` : ''}
                </div>
              </div>
              <div class="flex items-center justify-between text-[11px] font-mono tabular-nums ${active ? 'opacity-90' : 'text-[var(--muted-foreground)]'}">
                <span class="${isZoneDone && !active ? 'text-[var(--success)] font-semibold' : ''}">${isZoneDone ? '✓ Completado' : `${zc.pending} pend.`}</span>
                <span>${zc.done}/${zc.total} (${pct}%)</span>
              </div>
              <div class="w-full h-1 rounded-full overflow-hidden ${active ? 'bg-black/25' : 'bg-[var(--secondary)]'}">
                <div class="h-full rounded-full" style="width:${pct}%; background-color:${active ? '#ffffff' : `var(${pct >= 100 ? '--success' : '--primary'})`};"></div>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;

  const listBody = filtered.length === 0 ? `
    <div class="p-5 text-center rounded-lg bg-[var(--background)] border border-[var(--card-border)] text-xs text-[var(--muted-foreground)]">
      No hay elementos que coincidan con esta zona y capa. Prueba a cambiar el filtro de categoría a <strong>Todo</strong>.
    </div>
  ` : `
    <div class="cards-grid">
      ${filtered.map(item => {
        const isVehCompound = item.id.startsWith('veh.') && !COMPOUND_VEHICLE_EXCLUDED.has(item.id);
        const vehWainkDone = isVehCompound && isSubDone(`${item.id}::waink`, false);
        const isRobCompound = isBigBankOrVaultId(item.id) || isRobberySubCheckItem(item.id);
        const robBadge = isRobCompound ? getRobberyProgressBadgeText(item.id) : '';
        return renderItemCard({
          id: item.id,
          tab: item.tab,
          title: item.title,
          zone: item.zone,
          subzone: item.subzone,
          badge: item.section,
          extraBadges: [item.badge !== item.section ? item.badge : '', vehWainkDone ? '📱 WAiNK ✓' : '', robBadge, item.time || '', item.prereq || ''].filter(Boolean),
          done: item.done,
          hideCheckbox: !!item.isMulti,
          isCustom: !!item.isCustom,
          safeCode: item.safeCode || '',
          cat: item.cat || '',
          stat: item.stat || '',
          strict: item.strict,
          prereq: item.prereq || '',
          mapUrl: item.mapUrl,
          altMapUrl: item.altMapUrl || '',
          videoUrl: item.videoUrl || '',
          summary: item.summary,
          guide: item.guide,
          customControlsHtml: isVehCompound
            ? buildVehicleCompoundControlsHtml(item.id, item.done)
            : (isRobCompound
              ? buildRobberyCompoundControlsHtml(item.id, item.done)
              : (item.isMulti ? `
                <button type="button" data-jump-tab="${item.tab}" class="text-xs px-2.5 py-1 rounded-lg bg-[var(--secondary)] hover:opacity-90 cursor-pointer">
                  Abrir en ${esc(item.section)} →
                </button>
              ` : ''))
        });
      }).join('')}
    </div>
  `;

  const activeAreaLabel = selectedZone || (selectedMacro ? selectedMacro.label : '');
  const listTitle = `${activeAreaLabel ? `📋 ${esc(activeAreaLabel)}` : '📋 Lista completa de objetivos del mapa'}${mapCatFilter !== 'ALL' ? ` · ${esc(activeCatObj.label)}` : ''}`;
  const listPool = catFilteredAll.filter(i => matchesZoneAndMacroFilter(i.zone));
  const listCompleted = listPool.length > 0 && listPool.every(i => i.done);

  return `
    ${renderFold('zonas.picker', '📍 Selector rápido por Macro-Región, Zona y Categoría', activeAreaLabel ? activeAreaLabel : `${zoneCounts.length} zonas`, pickerBody, {
      defaultOpen: true,
      compact: true,
      subtitle: 'Pulsa una macro-región o barrio para centrar el mapa arriba y filtrar la lista abajo.'
    })}
    ${renderFold('zonas.list', listTitle, `${filtered.length} elementos`, listBody, {
      defaultOpen: !!(selectedZone || selectedMacro || mapCatFilter !== 'ALL'),
      completed: listCompleted,
      subtitle: selectedZone || selectedMacro || mapCatFilter !== 'ALL'
        ? 'Mostrando elementos filtrados para esta región/zona/capa.'
        : 'Plegada por defecto para no saturar debajo del mapa — pulsa para ver los ' + filtered.length + ' objetivos.'
    })}
  `;
}
