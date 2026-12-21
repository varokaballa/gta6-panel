'use strict';

// ========================================================================
// 0. SAFE STORAGE WRAPPERS (COMPATIBLE CON IFRAME SANDBOX Y NAVEGADOR LOCAL)
// ========================================================================
let storageAvailable = false;
let storageWriteFailed = false;
function isQuotaExceededError(err) {
  return !!(err && (
    err.name === 'QuotaExceededError'
    || err.name === 'NS_ERROR_DOM_QUOTA_REACHED'
    || err.code === 22
    || err.code === 1014
  ));
}
try {
  const ls = window.localStorage;
  if (ls) {
    try {
      const k = '__gtavi_probe__';
      ls.setItem(k, '1');
      ls.removeItem(k);
      storageAvailable = true;
    } catch (err) {
      if (isQuotaExceededError(err)) {
        try {
          ls.getItem('__gtavi_probe__');
          storageAvailable = true;
          storageWriteFailed = true;
        } catch (_) {
          storageAvailable = false;
        }
      } else {
        storageAvailable = false;
      }
    }
  }
} catch (_) {
  storageAvailable = false;
}

function safeGet(key, fallback = null) {
  if (!storageAvailable) return fallback;
  try {
    const v = window.localStorage.getItem(key);
    return v !== null ? v : fallback;
  } catch (_) { return fallback; }
}

function safeSet(key, val) {
  if (!storageAvailable) return false;
  try {
    window.localStorage.setItem(key, val);
    return true;
  } catch (err) {
    if (isQuotaExceededError(err)) {
      console.warn('localStorage quota exceeded for key:', key, err);
    } else {
      console.warn('localStorage write failed for key:', key, err);
    }
    return false;
  }
}

// ========================================================================
// 0B. STANDALONE THEME DETECTION (ONLY WHEN OPENED OUTSIDE ANTIGRAVITY)
// ========================================================================
(function setupStandaloneThemeIfNeeded() {
  const bgVal = getComputedStyle(document.documentElement).getPropertyValue('--background').trim();
  if (!bgVal) {
    const themes = {
      dark: {
        '--background': '#0c1017',
        '--sidebar': '#131922',
        '--content': '#11161f',
        '--card': '#151c27',
        '--card-border': '#2a374b',
        '--border': '#33435b',
        '--foreground': '#f1f5f9',
        '--muted-foreground': '#aebbd0',
        '--placeholder': '#8b9bb2',
        '--primary': '#db2777',
        '--primary-foreground': '#ffffff',
        '--secondary': '#1f2937',
        '--secondary-foreground': '#e5e7eb',
        '--link': '#38bdf8',
        '--success': '#22c55e',
        '--warning': '#f59e0b',
        '--error': '#ef4444'
      },
      light: {
        '--background': '#f4f6f9',
        '--sidebar': '#ffffff',
        '--content': '#f8fafc',
        '--card': '#ffffff',
        '--card-border': '#e2e8f0',
        '--border': '#cbd5e1',
        '--foreground': '#0f172a',
        '--muted-foreground': '#475569',
        '--placeholder': '#94a3b8',
        '--primary': '#db2777',
        '--primary-foreground': '#ffffff',
        '--secondary': '#f1f5f9',
        '--secondary-foreground': '#1e293b',
        '--link': '#0284c7',
        '--success': '#16a34a',
        '--warning': '#d97706',
        '--error': '#dc2626'
      }
    };
    let mode = safeGet('gtavi_standalone_theme', 'dark');
    function applyStandalone(m) {
      const t = themes[m] || themes.dark;
      Object.keys(t).forEach(k => document.documentElement.style.setProperty(k, t[k]));
      document.documentElement.dataset.theme = m;
      safeSet('gtavi_standalone_theme', m);
    }
    applyStandalone(mode);
    const btn = document.getElementById('btnThemeStandalone');
    if (btn) {
      btn.classList.remove('hidden');
      btn.addEventListener('click', () => {
        mode = (mode === 'dark') ? 'light' : 'dark';
        applyStandalone(mode);
      });
    }
  }
})();

const D = window.GTAVI_DATA;

// ========================================================================
// 1. INDESTRUCTIBLE PERSISTENCE ENGINE (USER DELTA OVERLAY MODEL)
// ========================================================================
const STORAGE_KEY = 'gtavi_panel_user_delta_v1';
const AUTO_BACKUP_KEY = 'gtavi_panel_autobackup_prev';
const IDB_NAME = 'GTAVI_Panel_BackupDB';
const IDB_STORE = 'saves';
const isPlainObj = (v) => Boolean(v && typeof v === 'object' && !Array.isArray(v));
const UNSAFE_OBJECT_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function sanitizeHttpUrl(raw, fallback = '') {
  const s = String(raw || '').trim();
  if (!s) return fallback;
  try {
    const u = new URL(s);
    if (u.protocol === 'https:' || u.protocol === 'http:') return u.href;
  } catch (_) {}
  return fallback;
}

function cloneDefault(mode = 'fresh') {
  const resolved = (mode === 'seed_varo') ? 'seed_varo' : 'fresh';
  return {
    schemaVersion: 2,
    profileMode: resolved,
    officialPct: resolved === 'seed_varo' ? 67.4 : 0,
    checks: {},        // id -> boolean (explicit user override!)
    subChecks: {},     // id -> boolean (e.g. drone.hamlet::r1, range.griffin_3point::0, med.swamp::jason)
    counters: {},      // id -> number (explicit user override!)
    notes: {},         // id -> string
    customTasks: [],   // [{ id, title, zone, guide, mapUrl, done }]
    customPins: [],    // [{ id, title, code, note, gx, gy, done }]
    lastSaved: null
  };
}

function normalizeState(raw) {
  if (!isPlainObj(raw)) return cloneDefault('fresh');
  // Legacy schema v1 saves (without profileMode) belonged to the pre-seeded 67.4% profile;
  // detect them explicitly so partial JSON saves don't pollute fresh profiles with seed_varo.
  const isLegacyV1 = !raw.profileMode && (raw.schemaVersion === 1 || raw.officialPct === 67.4);
  const resolvedMode = (raw.profileMode === 'fresh' || raw.profileMode === 'seed_varo')
    ? raw.profileMode
    : (isLegacyV1 ? 'seed_varo' : 'fresh');
  const base = cloneDefault(resolvedMode);

  const rawPct = (typeof raw.officialPct === 'number')
    ? raw.officialPct
    : (typeof raw.officialPct === 'string' && raw.officialPct.trim() !== '' ? Number(raw.officialPct) : NaN);
  if (Number.isFinite(rawPct)) {
    const clamped = Math.max(0, Math.min(100, rawPct));
    base.officialPct = Math.round(clamped * 10) / 10;
  } else {
    base.officialPct = resolvedMode === 'seed_varo' ? 67.4 : 0;
  }

  if (isPlainObj(raw.checks)) {
    for (const k of Object.keys(raw.checks)) {
      if (typeof k === 'string' && k && !UNSAFE_OBJECT_KEYS.has(k)) {
        base.checks[k] = Boolean(raw.checks[k]);
      }
    }
  }
  if (isPlainObj(raw.subChecks)) {
    for (const k of Object.keys(raw.subChecks)) {
      if (typeof k === 'string' && k && !UNSAFE_OBJECT_KEYS.has(k)) {
        base.subChecks[k] = Boolean(raw.subChecks[k]);
      }
    }
  }
  if (isPlainObj(raw.counters)) {
    for (const k of Object.keys(raw.counters)) {
      if (typeof k !== 'string' || !k || UNSAFE_OBJECT_KEYS.has(k)) continue;
      const val = raw.counters[k];
      if (typeof val !== 'number' && (typeof val !== 'string' || val.trim() === '')) continue;
      const n = Number(val);
      if (Number.isFinite(n)) {
        base.counters[k] = Math.max(0, Math.round(n * 100) / 100);
      }
    }
  }
  if (isPlainObj(raw.notes)) {
    for (const k of Object.keys(raw.notes)) {
      if (typeof k !== 'string' || !k || UNSAFE_OBJECT_KEYS.has(k)) continue;
      const v = raw.notes[k];
      if (typeof v === 'string' && v.length > 0) {
        base.notes[k] = v;
      }
    }
  }

  // Silent migration for deduplicated Easter Egg IDs and legacy Card Set subChecks so existing progress is preserved 100%
  [
    ['egg.giant_crab', 'egg.karkinos'],
    ['egg.dexter_apartment', 'egg.dexter']
  ].forEach(([oldId, newId]) => {
    if (base.checks[oldId] === true && base.checks[newId] === undefined) {
      base.checks[newId] = true;
    }
    delete base.checks[oldId];
    if (typeof base.notes[oldId] === 'string' && base.notes[oldId].trim()) {
      if (!base.notes[newId]) base.notes[newId] = base.notes[oldId];
      else if (!base.notes[newId].includes(base.notes[oldId])) base.notes[newId] += '\n' + base.notes[oldId];
    }
    delete base.notes[oldId];
  });
  [
    ['c100.cards::set1', 'card.backyard_wrestling'],
    ['c100.cards::set2', 'card.delights']
  ].forEach(([oldSid, newCardId]) => {
    if (base.subChecks[oldSid] === true && base.checks[newCardId] === undefined) {
      base.checks[newCardId] = true;
    }
    delete base.subChecks[oldSid];
  });

  base.customTasks = Array.isArray(raw.customTasks)
    ? raw.customTasks
        .filter(t => isPlainObj(t) && typeof t.id === 'string' && t.id.trim() && typeof t.title === 'string' && t.title.trim())
        .map(t => ({
          id: t.id,
          title: t.title.trim(),
          zone: typeof t.zone === 'string' ? t.zone : 'Todo Leonida (Múltiples Zonas)',
          guide: typeof t.guide === 'string' ? t.guide : '',
          mapUrl: typeof t.mapUrl === 'string' ? sanitizeHttpUrl(t.mapUrl, '') : '',
          done: !!t.done
        }))
    : [];
  base.customPins = Array.isArray(raw.customPins)
    ? raw.customPins
        .filter(p => isPlainObj(p) && typeof p.id === 'string' && p.id.trim() && typeof p.gx === 'number' && Number.isFinite(p.gx) && typeof p.gy === 'number' && Number.isFinite(p.gy))
        .map(p => ({
          id: p.id,
          title: (typeof p.title === 'string' && p.title.trim()) ? p.title.trim() : 'Pin propio',
          code: typeof p.code === 'string' ? p.code : '',
          note: typeof p.note === 'string' ? p.note : '',
          gx: p.gx,
          gy: p.gy,
          done: !!p.done
        }))
    : [];
  base.lastSaved = (typeof raw.lastSaved === 'string' && raw.lastSaved.trim()) ? raw.lastSaved : null;
  return base;
}

function loadSyncState() {
  try {
    const raw = safeGet(STORAGE_KEY, null);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (isPlainObj(parsed) && (!parsed.schemaVersion || Number(parsed.schemaVersion) < 2)) {
        savePreOverwriteBackup('legacy_migration', parsed);
      }
      return normalizeState(parsed);
    }
  } catch (e) { console.warn('state read failed:', e); }
  try {
    const perfil = new URLSearchParams(window.location.search).get('perfil');
    if (perfil === 'postgame' || perfil === 'varo') return cloneDefault('seed_varo');
  } catch (_) {}
  return cloneDefault('fresh');
}

let userState = loadSyncState();
let stateRevision = 0;
let _metricsCache = { rev: -1, ref: null, value: null, hits: 0, misses: 0 };
let _unifiedCache = { rev: -1, ref: null, value: null, hits: 0, misses: 0 };
function bumpStateRevision() { stateRevision++; }
window.__GTAVI_PERF__ = () => ({
  stateRevision,
  metricsHits: _metricsCache.hits,
  metricsMisses: _metricsCache.misses,
  unifiedHits: _unifiedCache.hits,
  unifiedMisses: _unifiedCache.misses
});
let linkedFileHandle = null;
let expandAllGuides = false;
let activeTab = safeGet('gtavi_panel_active_tab', 'resumen');
const LEONIDA_MACRO_REGIONS = [
  {
    id: 'vice_city',
    label: '🌴 Vice City',
    zones: [
      'Vice City — Ocean Beach',
      'Vice City — Downtown',
      'Vice City — La Perle',
      'Vice City — Salton / Southside',
      'Vice City — Balsero / Little Cuba',
      'Vice City — Rockridge / Crosstown / Stockyard',
      'Vice City — Bayside / Vice Beach / Islas'
    ],
    cam: { cx: -120, cy: 480, z: 2.0 }
  },
  {
    id: 'keys',
    label: '🏝️ Key Lento / Keys',
    zones: [
      'Key Lento / Leonida Keys',
      'Dalton Island / Bobcat Key / Belpoint'
    ],
    cam: { cx: -4100, cy: -5850, z: 1.9 }
  },
  {
    id: 'gellhorn_kelly',
    label: '🏁 Port Gellhorn / Kelly',
    zones: [
      'Port Gellhorn / Kelly County',
      'Capri / Watson Bay / Mariana County'
    ],
    cam: { cx: -5900, cy: 1300, z: 1.6 }
  },
  {
    id: 'ambrosia',
    label: '🏭 Ambrosía / Costa Este',
    zones: [
      'Ambrosía / Grayson',
      'Belville / Waning Sands / Leonard County'
    ],
    cam: { cx: -1815, cy: 3740, z: 1.8 }
  },
  {
    id: 'grassrivers',
    label: '🐊 Grassrivers',
    zones: [
      'Grassrivers / Buckskin Swamp'
    ],
    cam: { cx: -3350, cy: -3450, z: 2.0 }
  },
  {
    id: 'kalaga',
    label: '⛰️ Mount Kalaga / Norte',
    zones: [
      'Mount Kalaga / Lummox County / Emerald Springs'
    ],
    cam: { cx: -3250, cy: 6150, z: 1.85 }
  }
];
const MACRO_REGION_BY_ID = new Map(LEONIDA_MACRO_REGIONS.map(r => [r.id, r]));
const MACRO_REGION_BY_ZONE = new Map();
const MACRO_REGION_ZONE_SETS = new Map();
LEONIDA_MACRO_REGIONS.forEach(r => {
  MACRO_REGION_ZONE_SETS.set(r.id, new Set(r.zones));
  r.zones.forEach(z => MACRO_REGION_BY_ZONE.set(z, r));
});
function getMacroRegionById(id) {
  return MACRO_REGION_BY_ID.get(id) || null;
}
function getMacroRegionForZone(zoneName) {
  return MACRO_REGION_BY_ZONE.get(zoneName) || null;
}
function matchesZoneAndMacroFilter(zoneName) {
  if (zoneFilter !== 'ALL') return zoneName === zoneFilter;
  if (macroRegionFilter !== 'ALL') {
    const zSet = MACRO_REGION_ZONE_SETS.get(macroRegionFilter);
    return zSet ? zSet.has(zoneName) : true;
  }
  return true;
}

let searchQuery = '';
let zoneFilter = 'ALL';
let macroRegionFilter = 'ALL';
let statusFilter = 'all';
let nightOnly = false;
let missableOnly = false;
let strict100Only = false;
let statBoostOnly = false;
let hideSpoilers = safeGet('gtavi_panel_hide_spoilers', '0') === '1';
let revealedSpoilers = new Set();
let expandedCards = new Set();
let expandedAchSteps = new Set();
let collapsedCards = new Set();
const cardRenderMeta = new Map();
let mobileFiltersOpen = false;
let pendingHashState = null;
const undoStack = [];
let prevUnlockedAchIds = null;
let mapCatFilter = 'ALL';
let realMapEngine = safeGet('gtavi_panel_map_engine', 'synced_hd');
let realMapLoadedEngine = null;
let realMapExpanded = false;
let mapFsPanelOpen = true;
let hdNightMode = false;
let hdShowLabels = safeGet('gtavi_panel_hd_labels', '1') !== '0';
let hdSelectedPinId = null;
let hdRouteActive = false;
let hdCopilotFocus = null;
let hdDropPinMode = false;
let pendingPinCoords = null;
let cheatFilter = 'ALL';
let colCardFilter = 'ALL';
let codesCatFilter = 'ALL';
let activeSocialTab = 'card';
let sessionPlanMode = 'stats';
let sessionDurationMin = 30;
const SESSION_TIMER_KEY = 'gtavi_session_timer_v1';
function safeSessionGet(key, fallback = null) {
  try {
    const ss = typeof window !== 'undefined' ? window.sessionStorage : null;
    if (!ss) return fallback;
    const v = ss.getItem(key);
    return v !== null ? v : fallback;
  } catch (_) {
    return fallback;
  }
}
function safeSessionSet(key, val) {
  try {
    const ss = typeof window !== 'undefined' ? window.sessionStorage : null;
    if (!ss) return false;
    ss.setItem(key, val);
    return true;
  } catch (_) {
    return false;
  }
}
function createDefaultSessionTimer(durMin = sessionDurationMin) {
  const safeMin = [30, 60, 120].includes(Number(durMin)) ? Number(durMin) : 30;
  return {
    running: false,
    durationSec: safeMin * 60,
    elapsedBeforeStartSec: 0,
    startedAtMs: null,
    doneInSession: 0,
    overtimeAlertShown: false
  };
}
function normalizeSessionTimer(raw) {
  const def = createDefaultSessionTimer(sessionDurationMin);
  if (!isPlainObj(raw)) return def;
  const durSec = Number(raw.durationSec);
  if (Number.isFinite(durSec) && durSec >= 60 && durSec <= 86400) {
    def.durationSec = Math.round(durSec);
  }
  const elapsed = Number(raw.elapsedBeforeStartSec);
  if (Number.isFinite(elapsed) && elapsed >= 0) {
    def.elapsedBeforeStartSec = Math.floor(elapsed);
  }
  const doneCnt = Number(raw.doneInSession);
  if (Number.isFinite(doneCnt) && doneCnt >= 0) {
    def.doneInSession = Math.floor(doneCnt);
  }
  def.running = Boolean(raw.running);
  const startedAt = Number(raw.startedAtMs);
  if (def.running && Number.isFinite(startedAt) && startedAt > 0) {
    def.startedAtMs = startedAt;
  } else {
    def.running = false;
    def.startedAtMs = null;
  }
  def.overtimeAlertShown = Boolean(raw.overtimeAlertShown);
  return def;
}
function loadSessionTimerState() {
  try {
    const raw = safeSessionGet(SESSION_TIMER_KEY, null);
    if (raw) return normalizeSessionTimer(JSON.parse(raw));
  } catch (_) {}
  return createDefaultSessionTimer(sessionDurationMin);
}
let sessionTimer = loadSessionTimerState();
if ([30, 60, 120].includes(Math.round(sessionTimer.durationSec / 60))) {
  sessionDurationMin = Math.round(sessionTimer.durationSec / 60);
}
function saveSessionTimerState() {
  return safeSessionSet(SESSION_TIMER_KEY, JSON.stringify(sessionTimer));
}
function getSessionElapsedSec(nowMs = Date.now()) {
  const base = Math.max(0, Number(sessionTimer.elapsedBeforeStartSec) || 0);
  if (!sessionTimer.running || !Number.isFinite(sessionTimer.startedAtMs) || sessionTimer.startedAtMs === null) {
    return Math.floor(base);
  }
  const delta = Math.max(0, Math.floor((nowMs - sessionTimer.startedAtMs) / 1000));
  return Math.floor(base) + delta;
}
function formatSessionClock(remSecOrOvertime) {
  const rem = (typeof remSecOrOvertime === 'number' && Number.isFinite(remSecOrOvertime))
    ? Math.trunc(remSecOrOvertime)
    : (Math.max(0, Number(sessionTimer.durationSec) || (sessionDurationMin * 60)) - getSessionElapsedSec());
  const isOver = rem < 0;
  const abs = Math.abs(rem);
  const mins = String(Math.floor(abs / 60)).padStart(2, '0');
  const secs = String(abs % 60).padStart(2, '0');
  return isOver ? `+${mins}:${secs}` : `${mins}:${secs}`;
}
function updateSessionPaceUiInPlace() {
  const clockEl = document.getElementById('sessionTimerClock');
  const toggleBtn = document.getElementById('btnSessionTimer');
  const paceEl = document.getElementById('sessionPacePill');
  const elapsed = getSessionElapsedSec();
  const isOvertime = sessionTimer.durationSec > 0 && elapsed >= sessionTimer.durationSec;
  if (clockEl) {
    clockEl.textContent = formatSessionClock();
    clockEl.classList.toggle('is-overtime', isOvertime);
  }
  if (toggleBtn) {
    toggleBtn.classList.toggle('is-running', !!sessionTimer.running);
    toggleBtn.textContent = sessionTimer.running ? '⏸️ Pausar' : '⏱️ Iniciar';
  }
  if (paceEl) {
    const showPace = Boolean(sessionTimer.running || sessionTimer.doneInSession > 0);
    paceEl.textContent = `✓ ${sessionTimer.doneInSession} en sesión`;
    paceEl.classList.toggle('hidden', !showPace);
  }
}
function recordSessionCompletion() {
  if (!sessionTimer || !sessionTimer.running) return false;
  sessionTimer.doneInSession = Math.max(0, Number(sessionTimer.doneInSession) || 0) + 1;
  saveSessionTimerState();
  updateSessionPaceUiInPlace();
  return true;
}
let copilotMode = 'route';
let copilotQueueIds = [];
let copilotIdx = 0;
let lastTabBeforeMap = null;
let foldStates = {};
try { foldStates = JSON.parse(safeGet('gtavi_panel_folds_v2', '{}')) || {}; } catch (_) { foldStates = {}; }
let sidebarGroupCollapsed = {};
try { sidebarGroupCollapsed = JSON.parse(safeGet('gtavi_panel_sidegroups_v1', '{}')) || {}; } catch (_) { sidebarGroupCollapsed = {}; }

function isAnyFilterActive() {
  return !!(searchQuery.trim() || zoneFilter !== 'ALL' || macroRegionFilter !== 'ALL' || statusFilter !== 'all' || nightOnly || missableOnly || strict100Only || statBoostOnly);
}
function isNarrowFilterActive() {
  // Only text search / zone / macro / night / missable / strict100 / statboost should auto-open content blocks; Pendientes keeps user fold state calm!
  return !!(searchQuery.trim() || zoneFilter !== 'ALL' || macroRegionFilter !== 'ALL' || nightOnly || missableOnly || strict100Only || statBoostOnly);
}
function isUtilityFold(key) {
  return !key || key.startsWith('vidbar.') || key === 'robberies.howcodes' || key === 'resumen.tips' || key === 'guides.controls' || key === 'zonas.picker';
}
function isFoldOpen(key, defaultOpen = true) {
  if (isNarrowFilterActive() && !isUtilityFold(key)) {
    if (Object.prototype.hasOwnProperty.call(foldStates, key)) return !!foldStates[key];
    return true;
  }
  if (Object.prototype.hasOwnProperty.call(foldStates, key)) return !!foldStates[key];
  return !!defaultOpen;
}
function setFoldOpen(key, open) {
  foldStates[key] = !!open;
  safeSet('gtavi_panel_folds_v2', JSON.stringify(foldStates));
}

function isSeedMode() {
  return userState.profileMode === 'seed_varo';
}

function pushUndo() {
  try {
    undoStack.push(JSON.stringify(userState));
    if (undoStack.length > 25) undoStack.shift();
  } catch (_) {}
}

function performUndo() {
  if (undoStack.length === 0) return false;
  try {
    const snap = JSON.parse(undoStack.pop());
    userState = normalizeState(snap);
    bumpStateRevision();
    persistState('↩️ Cambio deshecho', { skipAchToast: true });
    render();
    return true;
  } catch (_) {
    return false;
  }
}

function encodeStateForHash(obj) {
  const json = JSON.stringify(obj);
  const b64 = btoa(unescape(encodeURIComponent(json)));
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeStateFromHash(encoded) {
  let b64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
  while (b64.length % 4) b64 += '=';
  const json = decodeURIComponent(escape(atob(b64)));
  return JSON.parse(json);
}

function openIDB() {
  return new Promise((resolve, reject) => {
    try {
      const idb = window.indexedDB;
      if (!idb) return reject('No IDB');
      const req = idb.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    } catch (err) {
      reject(err);
    }
  });
}

async function mirrorToIDB(stateObj, keyName = 'latest') {
  if (!storageAvailable) return;
  try {
    const db = await openIDB();
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put(stateObj, keyName || 'latest');
  } catch (_) {}
}

async function recoverFromIDBIfEmpty() {
  if (!storageAvailable) return;
  try {
    const hasLocal = !!safeGet(STORAGE_KEY, null);
    if (hasLocal) return;
    const urlPerfil = new URLSearchParams(window.location.search).get('perfil');
    if (urlPerfil === 'postgame' || urlPerfil === 'varo' || urlPerfil === 'fresh' || urlPerfil === 'nuevo') return;
    const db = await openIDB();
    const tx = db.transaction(IDB_STORE, 'readonly');
    const req = tx.objectStore(IDB_STORE).get('latest');
    req.onsuccess = () => {
      if (req.result) {
        userState = normalizeState(req.result);
        bumpStateRevision();
        const wrote = safeSet(STORAGE_KEY, JSON.stringify(userState));
        if (storageAvailable && !wrote) storageWriteFailed = true;
        else if (wrote) storageWriteFailed = false;
        prevUnlockedAchIds = null;
        render();
        showToast(
          (storageAvailable && !wrote)
            ? '⚠️ Progreso recuperado desde copia interna, pero almacenamiento local está lleno: exporta .json'
            : '♻️ Progreso recuperado automáticamente desde copia interna.'
        );
      }
    };
  } catch (_) {}
}

function hasStateContent(st) {
  if (!isPlainObj(st)) return false;
  const hasChecks = isPlainObj(st.checks) && Object.keys(st.checks).length > 0;
  const hasSubChecks = isPlainObj(st.subChecks) && Object.keys(st.subChecks).length > 0;
  const hasCounters = isPlainObj(st.counters) && Object.keys(st.counters).length > 0;
  const hasNotes = isPlainObj(st.notes) && Object.values(st.notes).some(v => typeof v === 'string' && v.trim().length > 0);
  const hasTasks = Array.isArray(st.customTasks) && st.customTasks.length > 0;
  const hasPins = Array.isArray(st.customPins) && st.customPins.length > 0;
  const hasPct = typeof st.officialPct === 'number' && Number.isFinite(st.officialPct) && st.officialPct > 0;
  const isSeed = st.profileMode === 'seed_varo';
  return !!(hasChecks || hasSubChecks || hasCounters || hasNotes || hasTasks || hasPins || hasPct || isSeed);
}

function readPreOverwriteBackup() {
  try {
    const raw = safeGet(AUTO_BACKUP_KEY, null);
    if (!raw) return null;
    const snapshot = JSON.parse(raw);
    if (!isPlainObj(snapshot) || !isPlainObj(snapshot.state)) return null;
    return {
      reason: typeof snapshot.reason === 'string' && snapshot.reason ? snapshot.reason : 'manual_backup',
      savedAt: typeof snapshot.savedAt === 'string' ? snapshot.savedAt : null,
      state: normalizeState(snapshot.state)
    };
  } catch (_) {
    return null;
  }
}

function savePreOverwriteBackup(reason, sourceState = userState) {
  if (!isPlainObj(sourceState)) return false;
  if (reason !== 'legacy_migration' && !hasStateContent(sourceState)) {
    return false;
  }
  try {
    const snapshotState = JSON.parse(JSON.stringify(sourceState));
    const payload = {
      reason: typeof reason === 'string' && reason ? reason : 'manual_backup',
      savedAt: new Date().toISOString(),
      state: snapshotState
    };
    const wrote = safeSet(AUTO_BACKUP_KEY, JSON.stringify(payload));
    mirrorToIDB(payload, 'backup_prev');
    return wrote;
  } catch (err) {
    console.warn('Pre-overwrite backup failed:', err);
    return false;
  }
}

function restorePreOverwriteBackup() {
  const snap = readPreOverwriteBackup();
  if (!snap || !snap.state) {
    showToast('No hay copia automática previa disponible');
    return false;
  }
  pushUndo();
  userState = normalizeState(snap.state);
  bumpStateRevision();
  persistState('♻️ Copia previa restaurada', { skipAchToast: true, allowUndo: true });
  const modal = document.getElementById('saveModal');
  if (modal) modal.classList.add('hidden');
  render();
  return true;
}

async function writeToLinkedFile(stateObj) {
  if (!linkedFileHandle) return;
  try {
    const writable = await linkedFileHandle.createWritable();
    await writable.write(JSON.stringify(stateObj, null, 2));
    await writable.close();
  } catch (e) {
    console.warn('No se pudo escribir en archivo vinculado:', e);
    showToast('⚠️ No se pudo escribir en el archivo local vinculado (vuelve a vincularlo en Guardado).');
  }
}

function persistState(toastMsg, opts = {}) {
  bumpStateRevision();
  userState.lastSaved = new Date().toISOString();
  const wroteMain = safeSet(STORAGE_KEY, JSON.stringify(userState));
  if (storageAvailable && !wroteMain) {
    storageWriteFailed = true;
  } else if (wroteMain) {
    storageWriteFailed = false;
  }
  mirrorToIDB(userState);
  if (linkedFileHandle) writeToLinkedFile(userState);
  updateSaveBadge();
  if (!opts.skipAchToast) {
    const unlockedNow = detectNewlyUnlockedAchievements();
    if (unlockedNow.length > 0) {
      if (storageAvailable && !wroteMain) {
        showToast('⚠️ Almacenamiento local lleno: exporta tu copia .json en Guardado', !!opts.allowUndo);
        return;
      }
      const totalG = unlockedNow.reduce((s, a) => s + a.g, 0);
      const names = unlockedNow.slice(0, 2).map(a => a.title).join(', ')
        + (unlockedNow.length > 2 ? ` (+${unlockedNow.length - 2} más)` : '');
      showToast(`🏅 ¡Logro auto-desbloqueado: ${names}${totalG > 0 ? ` (+${totalG}G)` : ''}!`, !!opts.allowUndo);
      return;
    }
  } else {
    syncPrevUnlockedAchievements();
  }
  if (storageAvailable && !wroteMain) {
    showToast('⚠️ Almacenamiento local lleno: exporta tu copia .json en Guardado', !!opts.allowUndo);
    return;
  }
  if (toastMsg) showToast(toastMsg, !!opts.allowUndo);
}

function countUserChanges() {
  return Object.keys(userState.checks).length
    + Object.keys(userState.subChecks).length
    + Object.keys(userState.counters).length
    + Object.keys(userState.notes).filter(k => (userState.notes[k] || '').trim().length > 0).length
    + userState.customTasks.length
    + (userState.customPins ? userState.customPins.length : 0);
}

function updateSaveBadge() {
  const el = document.getElementById('saveStatusBadge');
  if (!el) return;
  const changes = countUserChanges();
  if (storageWriteFailed) {
    el.className = 'inline-flex items-center gap-1 font-medium text-[var(--error)] truncate';
    el.innerHTML = '<span>●</span> <span>Error al guardar (exporta .json)</span>';
  } else if (!storageAvailable && !linkedFileHandle) {
    el.className = 'inline-flex items-center gap-1 font-medium text-[var(--warning)] truncate';
    el.innerHTML = `<span>●</span><span>Vista previa (${changes} cambios)</span>`;
  } else {
    el.className = 'inline-flex items-center gap-1 font-medium text-[var(--success)] truncate';
    if (userState.lastSaved) {
      const d = new Date(userState.lastSaved);
      const hh = String(d.getHours()).padStart(2, '0');
      const mm = String(d.getMinutes()).padStart(2, '0');
      el.innerHTML = `<span>●</span><span>Guardado ${hh}:${mm} (${changes})</span>`;
    } else {
      const initialLbl = isSeedMode() ? 'Post-Game 67,4%' : 'partida nueva · 0%';
      el.innerHTML = `<span>●</span><span>Auto-guardado (${initialLbl})</span>`;
    }
  }
  const flb = document.getElementById('fileLinkBadge');
  if (flb) {
    if (linkedFileHandle) {
      flb.textContent = '🔗 ' + linkedFileHandle.name;
      flb.classList.remove('hidden');
    } else {
      flb.classList.add('hidden');
    }
  }
}

let toastTimer = null;
function showToast(msg, allowUndo = false) {
  const t = document.getElementById('toast');
  const mEl = document.getElementById('toastMsg');
  const uBtn = document.getElementById('btnToastUndo');
  if (!t || !mEl) return;
  mEl.textContent = msg;
  if (uBtn) uBtn.classList.toggle('hidden', !(allowUndo && undoStack.length > 0));
  t.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('hidden'), allowUndo ? 4200 : 2800);
}

// ========================================================================
// 2. EFFECTIVE VALUE HELPERS (USER OVERRIDE ALWAYS WINS OVER DEFAULT SEED)
// ========================================================================
const COMPOUND_VEHICLE_EXCLUDED = new Set(['veh.wyman_classics']);
const CARD_VARIANT_ORDER = ['Standard', 'Bronze', 'Silver', 'Gold'];
const CARD_CATALOG_BY_SET = new Map();
const CARD_BY_MF_HEX = new Map();
const CARD_SET_BY_SUB_IDX = new Map();
let cardCatalogReady = false;

function ensureCardCatalog() {
  if (cardCatalogReady) return;
  const mfData = typeof window !== 'undefined' ? window.GTAVI_MF_DATA : null;
  const mfMedia = typeof window !== 'undefined' ? window.GTAVI_MF_MEDIA : null;
  const cardSets = (typeof D !== 'undefined' && D && Array.isArray(D.CARD_SETS)) ? D.CARD_SETS : [];
  if (!cardSets.length || !mfData || !Array.isArray(mfData.subs) || !Array.isArray(mfData.pins)) return;
  cardCatalogReady = true;

  const subSlugToIdx = new Map();
  for (let i = 0; i < mfData.subs.length; i++) {
    const fullKey = String(mfData.subs[i][1] || '');
    const shortKey = fullKey.includes('|') ? fullKey.split('|')[1] : fullKey;
    if (shortKey) subSlugToIdx.set(shortKey, i);
  }
  const subIdxToPins = new Map();
  for (let i = 0; i < mfData.pins.length; i++) {
    const p = mfData.pins[i];
    const sIdx = p[3];
    if (!subIdxToPins.has(sIdx)) subIdxToPins.set(sIdx, []);
    subIdxToPins.get(sIdx).push(p);
  }
  const imgBase = (mfMedia && mfMedia.imgBase) ? mfMedia.imgBase : 'https://static.metaforge.app/gta-6/';
  const pinEntity = (mfMedia && mfMedia.pinEntity) ? mfMedia.pinEntity : null;
  const entities = (mfMedia && mfMedia.entities) ? mfMedia.entities : null;

  const getPinVisualInfo = (hex) => {
    const entId = pinEntity ? pinEntity[hex] : null;
    const ent = (entId != null && entities) ? entities[entId] : null;
    const rawImg = ent && ent[0] ? String(ent[0]) : '';
    const imgUrl = rawImg ? (/^https?:\/\//i.test(rawImg) ? rawImg : (imgBase + rawImg)) : '';
    const desc = (ent && ent[2]) ? String(ent[2]) : '';
    return { imgUrl, desc };
  };

  for (const cs of cardSets) {
    const subIdx = (cs.mfSub && subSlugToIdx.has(cs.mfSub)) ? subSlugToIdx.get(cs.mfSub) : -1;
    const rawPins = subIdx >= 0 ? (subIdxToPins.get(subIdx) || []) : [];
    const byTitle = new Map();
    for (const p of rawPins) {
      const hex = p[0];
      const gx = p[1];
      const gy = p[2];
      const rawTitle = String(p[4] || '').trim() || cs.title;
      let entry = byTitle.get(rawTitle);
      if (!entry) {
        const dashIdx = rawTitle.lastIndexOf(' - ');
        const name = dashIdx > 0 ? rawTitle.slice(0, dashIdx).trim() : rawTitle;
        const variant = dashIdx > 0 ? (rawTitle.slice(dashIdx + 3).trim() || 'Standard') : 'Standard';
        const vis = getPinVisualInfo(hex);
        entry = {
          setId: cs.id,
          setTitle: cs.title,
          subIdx,
          subSlug: cs.mfSub || '',
          title: rawTitle,
          name,
          variant,
          primaryHex: hex,
          hexes: [hex],
          coords: [[gx, gy, hex]],
          gx,
          gy,
          imgUrl: vis.imgUrl,
          desc: vis.desc
        };
        byTitle.set(rawTitle, entry);
      } else {
        if (!entry.hexes.includes(hex)) {
          entry.hexes.push(hex);
          entry.coords.push([gx, gy, hex]);
        }
        if (!entry.imgUrl || !entry.desc) {
          const vis = getPinVisualInfo(hex);
          if (!entry.imgUrl && vis.imgUrl) entry.imgUrl = vis.imgUrl;
          if (!entry.desc && vis.desc) entry.desc = vis.desc;
        }
      }
    }

    const cards = Array.from(byTitle.values()).sort((a, b) => {
      const nc = a.name.localeCompare(b.name, 'es', { sensitivity: 'base' });
      if (nc !== 0) return nc;
      const ai = CARD_VARIANT_ORDER.indexOf(a.variant);
      const bi = CARD_VARIANT_ORDER.indexOf(b.variant);
      const ao = ai >= 0 ? ai : 999;
      const bo = bi >= 0 ? bi : 999;
      if (ao !== bo) return ao - bo;
      return a.variant.localeCompare(b.variant, 'es', { sensitivity: 'base' });
    });
    cards.forEach((c, idx) => { c.idx = idx + 1; });

    CARD_CATALOG_BY_SET.set(cs.id, { set: cs, subIdx, subSlug: cs.mfSub || '', cards });
    if (subIdx >= 0) CARD_SET_BY_SUB_IDX.set(subIdx, cs.id);
    for (const entry of cards) {
      for (const h of entry.hexes) {
        CARD_BY_MF_HEX.set(h, entry);
      }
    }
  }
}

function getCardSetCatalog(setId) {
  ensureCardCatalog();
  return CARD_CATALOG_BY_SET.get(setId) || null;
}

function getCardByMfHex(hex32) {
  ensureCardCatalog();
  return CARD_BY_MF_HEX.get(hex32) || null;
}

function getCardSetProgress(setId, st = userState) {
  ensureCardCatalog();
  const sChecks = (st && st.checks) || {};
  const cat = CARD_CATALOG_BY_SET.get(setId);
  const csRef = cat ? cat.set : ((typeof D !== 'undefined' && D && Array.isArray(D.CARD_SETS)) ? D.CARD_SETS.find(c => c.id === setId) : null);
  const cards = cat ? cat.cards : [];
  const total = cards.length > 0 ? cards.length : (csRef ? (csRef.cards || 0) : 0);
  const setFlag = Object.prototype.hasOwnProperty.call(sChecks, setId) ? !!sChecks[setId] : false;

  if (!cards.length) {
    return {
      done: setFlag ? total : 0,
      total,
      explicitDone: setFlag ? total : 0,
      hasExplicitTouched: false,
      isLegacyFull: setFlag,
      setDone: setFlag
    };
  }

  let hasExplicitTouched = false;
  let hasExplicitFalse = false;
  let explicitDone = 0;
  for (const entry of cards) {
    let anyTouched = false;
    let anyDone = false;
    let allFalse = true;
    for (const h of entry.hexes) {
      const k = 'mf.' + h;
      if (Object.prototype.hasOwnProperty.call(sChecks, k)) {
        anyTouched = true;
        if (sChecks[k]) { anyDone = true; allFalse = false; }
      } else {
        allFalse = false;
      }
    }
    if (anyTouched) hasExplicitTouched = true;
    if (anyDone) explicitDone++;
    else if (anyTouched && allFalse) hasExplicitFalse = true;
  }

  const isLegacyFull = setFlag && !hasExplicitFalse && explicitDone < total;
  const done = isLegacyFull ? total : explicitDone;
  const setDone = isLegacyFull || (total > 0 ? done >= total : setFlag);
  return { done, total, explicitDone, hasExplicitTouched, isLegacyFull, setDone };
}

function isCardEntryDone(entry, st = userState) {
  if (!entry) return false;
  const prog = getCardSetProgress(entry.setId, st);
  if (prog.isLegacyFull) return true;
  const sChecks = (st && st.checks) || {};
  return entry.hexes.some(h => !!sChecks['mf.' + h]);
}

function setCardEntryDone(entry, val) {
  if (!entry) return null;
  const cat = getCardSetCatalog(entry.setId);
  const progBefore = getCardSetProgress(entry.setId, userState);
  pushUndo();
  if (!val && progBefore.isLegacyFull && cat && cat.cards.length) {
    for (const c of cat.cards) {
      for (const h of c.hexes) {
        userState.checks['mf.' + h] = true;
      }
    }
  }
  for (const h of entry.hexes) {
    userState.checks['mf.' + h] = !!val;
  }
  const total = cat && cat.cards.length ? cat.cards.length : progBefore.total;
  let doneAfter = 0;
  if (cat && cat.cards.length) {
    for (const c of cat.cards) {
      if (c.hexes.some(h => !!userState.checks['mf.' + h])) doneAfter++;
    }
  }
  if (total > 0 && doneAfter >= total) {
    userState.checks[entry.setId] = true;
  } else {
    userState.checks[entry.setId] = false;
  }
  if (val === true) recordSessionCompletion();
  const msg = (total > 0 && doneAfter >= total)
    ? `🃏 ¡Set completado: ${entry.setTitle} (${doneAfter}/${total})!`
    : `🃏 ${val ? '✓' : '↩️'} ${entry.title} (${doneAfter}/${total})`;
  persistState(msg, { allowUndo: true });
  return { done: doneAfter, total, setDone: total > 0 && doneAfter >= total };
}

let _robberyDefaultDoneMap = null;
function getRobberyDefaultDone(id) {
  if (!id) return false;
  if (!_robberyDefaultDoneMap) {
    _robberyDefaultDoneMap = new Map();
    const lists = [D.VAULTS, D.LARGE_BANK_JOBS, D.SMALL_BANKS, D.PAYDAY_LOANS];
    lists.forEach(arr => {
      if (!Array.isArray(arr)) return;
      arr.forEach(it => {
        if (it && it.id) _robberyDefaultDoneMap.set(it.id, !!it.defaultDone);
      });
    });
  }
  return !!_robberyDefaultDoneMap.get(id);
}

function isRobberySubCheckItem(id) {
  return Boolean(id && (id.startsWith('bank.') || id.startsWith('loan.')));
}

function isBigBankOrVaultId(id) {
  return Boolean(id && (id.startsWith('vault.') || id.startsWith('bank.big_')));
}

function getPairedBigBankIds(id) {
  if (!id) return null;
  if (id.startsWith('vault.')) {
    const slug = id.slice(6);
    return { vaultId: id, bigBankId: 'bank.big_' + slug };
  }
  if (id.startsWith('bank.big_')) {
    const slug = id.slice(9);
    return { vaultId: 'vault.' + slug, bigBankId: id };
  }
  return null;
}

function getRobberySubProgress(id, defaultVal, st = userState) {
  const hasOwn = (obj, k) => Object.prototype.hasOwnProperty.call(obj, k);
  const def = (typeof defaultVal === 'boolean')
    ? (defaultVal || getRobberyDefaultDone(id))
    : getRobberyDefaultDone(id);
  const sChecks = (st && st.checks) || {};
  const sSub = (st && st.subChecks) || {};
  const sSeed = !!(st && st.profileMode === 'seed_varo');
  const baseDone = hasOwn(sChecks, id) ? !!sChecks[id] : (sSeed ? !!def : false);
  const regKey = `${id}::registers`;
  const safeKey = `${id}::safe`;
  const hasReg = hasOwn(sSub, regKey);
  const hasSafe = hasOwn(sSub, safeKey);
  if (!hasReg && !hasSafe && baseDone) {
    return { regDone: true, safeDone: true, done: true, count: 2, total: 2, isLegacyFull: true };
  }
  const regDone = hasReg ? !!sSub[regKey] : false;
  const safeDone = hasSafe ? !!sSub[safeKey] : false;
  const done = (hasReg || hasSafe) ? (regDone && safeDone) : baseDone;
  return {
    regDone,
    safeDone,
    done,
    count: (regDone ? 1 : 0) + (safeDone ? 1 : 0),
    total: 2,
    isLegacyFull: false
  };
}

function getBigBankOverallProgress(id, st = userState) {
  const pair = getPairedBigBankIds(id);
  if (!pair) return null;
  const bankProg = getRobberySubProgress(pair.bigBankId, undefined, st);
  const sChecks = (st && st.checks) || {};
  const sSeed = !!(st && st.profileMode === 'seed_varo');
  const vaultDone = Object.prototype.hasOwnProperty.call(sChecks, pair.vaultId)
    ? !!sChecks[pair.vaultId]
    : (sSeed ? getRobberyDefaultDone(pair.vaultId) : false);
  const count = (bankProg.regDone ? 1 : 0) + (bankProg.safeDone ? 1 : 0) + (vaultDone ? 1 : 0);
  return {
    vaultId: pair.vaultId,
    bigBankId: pair.bigBankId,
    regDone: bankProg.regDone,
    safeDone: bankProg.safeDone,
    bankDone: bankProg.done,
    vaultDone,
    count,
    total: 3
  };
}

function isDone(id, defaultVal = false) {
  if (id && id.startsWith('card.')) {
    return getCardSetProgress(id, userState).setDone;
  }
  if (isRobberySubCheckItem(id)) {
    return getRobberySubProgress(id, defaultVal, userState).done;
  }
  if (Object.prototype.hasOwnProperty.call(userState.checks, id)) {
    return !!userState.checks[id];
  }
  if (id && id.startsWith('veh.') && !COMPOUND_VEHICLE_EXCLUDED.has(id)) {
    const gKey = `${id}::garage`;
    if (Object.prototype.hasOwnProperty.call(userState.subChecks, gKey)) {
      return !!userState.subChecks[gKey];
    }
  }
  return isSeedMode() ? !!defaultVal : false;
}

function setDone(id, val, toastMsg) {
  pushUndo();
  userState.checks[id] = !!val;
  if (id && id.startsWith('card.')) {
    const cat = getCardSetCatalog(id);
    if (cat && cat.cards.length) {
      for (const entry of cat.cards) {
        for (const h of entry.hexes) {
          userState.checks['mf.' + h] = !!val;
        }
      }
      if (!toastMsg) {
        toastMsg = val
          ? `🃏 ✓ ${cat.set.title} (${cat.cards.length}/${cat.cards.length} cartas)`
          : `🃏 ↩️ ${cat.set.title} (0/${cat.cards.length} cartas)`;
      }
    }
  } else if (id && id.startsWith('veh.') && !COMPOUND_VEHICLE_EXCLUDED.has(id)) {
    userState.subChecks[`${id}::garage`] = !!val;
  } else if (isRobberySubCheckItem(id)) {
    userState.subChecks[`${id}::registers`] = !!val;
    userState.subChecks[`${id}::safe`] = !!val;
    if (!toastMsg) {
      toastMsg = val
        ? '🏦 ✓ Cajas registradoras + Caja fuerte (2/2)'
        : '🏦 ↩️ Atraco marcado como pendiente (0/2)';
    }
  }
  if (val === true) recordSessionCompletion();
  persistState(toastMsg || (val ? '✓ Guardado como completado' : 'Desmarcado y guardado'), { allowUndo: true });
}

function isSubDone(subId, defaultVal = false) {
  if (subId && subId.startsWith('vault.') && subId.endsWith('::vault')) {
    const vaultId = subId.slice(0, -7);
    return isDone(vaultId, defaultVal || getRobberyDefaultDone(vaultId));
  }
  if (subId && (subId.endsWith('::registers') || subId.endsWith('::safe'))) {
    const baseId = subId.slice(0, subId.lastIndexOf('::'));
    if (isRobberySubCheckItem(baseId)) {
      const prog = getRobberySubProgress(baseId, defaultVal || getRobberyDefaultDone(baseId), userState);
      return subId.endsWith('::registers') ? prog.regDone : prog.safeDone;
    }
  }
  if (Object.prototype.hasOwnProperty.call(userState.subChecks, subId)) {
    return !!userState.subChecks[subId];
  }
  if (subId && subId.startsWith('veh.') && subId.endsWith('::garage')) {
    const vehId = subId.slice(0, -8);
    if (!COMPOUND_VEHICLE_EXCLUDED.has(vehId) && Object.prototype.hasOwnProperty.call(userState.checks, vehId)) {
      return !!userState.checks[vehId];
    }
  }
  return isSeedMode() ? !!defaultVal : false;
}

function setSubDone(subId, val, toastMsg) {
  if (subId && subId.startsWith('vault.') && subId.endsWith('::vault')) {
    const vaultId = subId.slice(0, -7);
    pushUndo();
    userState.checks[vaultId] = !!val;
    if (val === true) recordSessionCompletion();
    persistState(toastMsg || (val ? '🏦 Cámara acorazada completada' : '🏦 Cámara acorazada marcada como pendiente'), { allowUndo: true });
    return;
  }
  if (subId && (subId.endsWith('::registers') || subId.endsWith('::safe'))) {
    const baseId = subId.slice(0, subId.lastIndexOf('::'));
    if (isRobberySubCheckItem(baseId)) {
      const prev = getRobberySubProgress(baseId, getRobberyDefaultDone(baseId), userState);
      pushUndo();
      if (!val && prev.isLegacyFull) {
        userState.subChecks[`${baseId}::registers`] = true;
        userState.subChecks[`${baseId}::safe`] = true;
      }
      userState.subChecks[subId] = !!val;
      const regNow = !!userState.subChecks[`${baseId}::registers`];
      const safeNow = !!userState.subChecks[`${baseId}::safe`];
      const bothDone = regNow && safeNow;
      userState.checks[baseId] = bothDone;
      if (val === true) recordSessionCompletion();
      const partLabel = subId.endsWith('::registers') ? 'Cajas registradoras' : 'Caja fuerte';
      const defaultMsg = bothDone
        ? '🏦 ¡Atraco completo: Cajas + Caja fuerte (2/2)!'
        : (val
          ? `🏦 ${partLabel} ✓ (1/2 · falta ${subId.endsWith('::registers') ? 'Caja fuerte' : 'Cajas registradoras'})`
          : `🏦 ${partLabel} desmarcada (${(regNow || safeNow) ? '1/2' : '0/2'})`);
      persistState(toastMsg || defaultMsg, { allowUndo: true });
      return;
    }
  }
  pushUndo();
  userState.subChecks[subId] = !!val;
  if (subId && subId.startsWith('veh.') && subId.endsWith('::garage')) {
    const vehId = subId.slice(0, -8);
    if (!COMPOUND_VEHICLE_EXCLUDED.has(vehId)) {
      userState.checks[vehId] = !!val;
    }
  }
  if (val === true) recordSessionCompletion();
  persistState(toastMsg || (val ? '✓ Progreso guardado' : 'Desmarcado y guardado'), { allowUndo: true });
}

function getCounter(id, defaultVal = 0) {
  const val = Object.prototype.hasOwnProperty.call(userState.counters, id)
    ? userState.counters[id]
    : (isSeedMode() ? defaultVal : 0);
  const num = Number(val);
  return Math.max(0, Number.isFinite(num) ? num : 0);
}

function setCounter(id, val, min = 0, max = 9999999, toastMsg) {
  const parsed = typeof val === 'number'
    ? val
    : parseFloat(String(val ?? '').replace(',', '.').trim());
  if (!Number.isFinite(parsed)) return;
  const n = Math.max(min, Math.min(max, Math.round(parsed * 100) / 100));
  const hasPrev = Object.prototype.hasOwnProperty.call(userState.counters, id);
  const prev = hasPrev ? getCounter(id, 0) : undefined;
  if (prev === n) return;
  if (!hasPrev && !isSeedMode() && n === 0 && !userState.checks[id]) return;
  pushUndo();
  userState.counters[id] = n;
  if (n >= max && (prev === undefined || prev < max)) {
    recordSessionCompletion();
  }
  persistState(
    toastMsg || `✓ Contador actualizado (${n.toLocaleString('es-ES')}/${max.toLocaleString('es-ES')})`,
    { allowUndo: true }
  );
}

function getNote(id) {
  return userState.notes[id] || '';
}

function setNote(id, text) {
  if (!text || !text.trim()) {
    delete userState.notes[id];
  } else {
    userState.notes[id] = text;
  }
  persistState(null, { skipAchToast: true });
}

// ========================================================================
// 2B. TACTICAL CLASSIFIERS (NIGHT / MISSABLE / SPOILER / COPYABLE CODES)
// ========================================================================
const NIGHT_IDS = new Set([
  'dive.harpoon', 'bret.02', 'bret.07', 'bret.08', 'randy.bravado_banshee',
  'egg.alien', 'egg.hell_circles', 'egg.ghost_lady', 'egg.lighthouse_ghost',
  'egg.pennywise', 'egg.marbelle_hotel', 'egg.merman', 'egg.skunk_ape', 'egg.hurricane'
]);
const MISSABLE_IDS = new Set([
  'egg.shirley_rum', 'ach.positive_mental', 'c100.meditation', 'egg.iguanas',
  'egg.noflushers', 'egg.kyle_strawberry', 'egg.rumba', 'egg.hurricane',
  'egg.cool_dog', 'egg.karkinos',
  'wpn.donnie_revolver', 'wpn.monty_1922', 'wpn.gil_kalinga', 'wpn.francisco_lmg', 'wpn.furry_smg'
]);
const SPOILER_ACH_IDS = new Set([
  'ach.break_the_bank', 'ach.family_matters', 'ach.dwnfall',
  'ach.hijacked', 'ach.snow_storm', 'ach.top_of_world', 'ach.know_when_get_off'
]);
const SPOILER_EGG_IDS = new Set([
  'egg.alien', 'egg.hell_circles', 'egg.rumba', 'egg.hyde_island', 'egg.ghost_lady'
]);
const KNOWN_ITEM_CODES = {
  'garage.del_rio': '92665',
  'garage.southside_storage': '1010',
  'egg.rumba': '010317',
  'veh.thrax_node': '8554013',
  'egg.karkinos': '0072'
};
const STRICT_100_C100_IDS = new Set((D.CHECKLIST_100 || []).filter(c => c.strict).map(c => c.id));
const STRICT_100_PREFIXES = ['gang.', 'vault.', 'bank.', 'lbank.', 'loan.', 'range.', 'drone.', 'bret.', 'pl.', 'kenton.'];
const EGG_BY_ID = new Map((D.EASTER_EGGS || []).map(e => [e.id, e]));
const KNOWN_GAME_BUGS = {
  garage_full: {
    key: 'garage_full',
    short: 'Bug garaje "lleno"',
    fix: 'Vende un coche barato en el taller o saca y vuelve a meter 1 vehículo para forzar el recálculo de plazas.'
  },
  diving_suit_loss: {
    key: 'diving_suit_loss',
    short: 'Traje se quita en tierra',
    fix: 'El traje de buceo desaparece al pisar tierra firme; deja un bote o moto de agua cerca o re-equípalo en tu embarcación.'
  },
  workshop_reject: {
    key: 'workshop_reject',
    short: 'Taller rechaza / requiere útil',
    fix: 'Talleres/Moses rechazan vehículos especiales o gigantes; usa un garaje amplio y lleva Clonador de llaves + Cizalla.'
  },
  bret_jason_only: {
    key: 'bret_jason_only',
    short: 'Exclusivo de Jason',
    fix: 'Bret Vogel solo atiende a Jason; si vas con Lucía no llegan mensajes ni cuentan las entregas.'
  },
  meditation_ascent: {
    key: 'meditation_ascent',
    short: 'Desbloqueo cima #10',
    fix: '#10 Ascent requiere completar los 8 puntos regulares con AMBOS protagonistas; la meditación tutorial de Cap. 1 NO es obligatoria ni bloquea el logro.'
  }
};

function isItemStrict100(item) {
  if (!item) return false;
  if (item.strict === true) return true;
  const id = String(item.id || '');
  if (!id) return false;
  if (STRICT_100_C100_IDS.has(id)) return true;
  if (id.endsWith('_ue')) return false;
  return STRICT_100_PREFIXES.some(p => id.startsWith(p));
}

function isItemStatBoost(item) {
  if (!item) return false;
  const id = String(item.id || '');
  if (
    id === 'dive.harpoon'
    || id === 'c100.meditation'
    || id.startsWith('med.')
    || id === 'c100.shooting_ranges'
    || id.startsWith('range.')
  ) return true;
  const eggRef = id.startsWith('egg.') ? EGG_BY_ID.get(id) : null;
  const cat = String(item.cat || (eggRef && eggRef.cat) || '');
  const stat = String(item.stat || (eggRef && eggRef.stat) || '');
  if (id.startsWith('egg.') || cat || stat) {
    if (cat.includes('Mejoras Permanentes')) return true;
    if (/salud|resistencia|concentraci[oó]n|permanente/i.test(stat)) return true;
  }
  return false;
}

function getItemScopeMeta(item) {
  if (!item) return { key: 'optional', label: '✨ Coleccionismo opcional', cls: 'pill pill-scope' };
  const id = String(item.id || '');
  if (id.startsWith('ach.') || item.tab === 'achievements') {
    return { key: 'ach', label: '🏅 Logro', cls: 'pill pill-ach' };
  }
  if (id.startsWith('c100.') || item.tab === 'checklist100') {
    return isItemStrict100(item)
      ? { key: 'strict100', label: '🎯 100% Estricto', cls: 'pill pill-accent' }
      : { key: 'margin100', label: '📊 100% Con margen', cls: 'pill pill-scope' };
  }
  if (isItemStrict100(item)) {
    return { key: 'strict100', label: '🎯 100% Estricto', cls: 'pill pill-accent' };
  }
  if (isItemStatBoost(item)) {
    return { key: 'statboost', label: '⚡ Mejora permanente', cls: 'pill pill-boost' };
  }
  if (id.startsWith('card.') || id.startsWith('randy.')) {
    return { key: 'margin100', label: '📊 100% Con margen', cls: 'pill pill-scope' };
  }
  return { key: 'optional', label: '✨ Coleccionismo opcional', cls: 'pill pill-scope' };
}

function getItemKnownBug(item) {
  if (!item) return null;
  const id = String(item.id || '');
  if (id.startsWith('garage.')) return KNOWN_GAME_BUGS.garage_full;
  if (id === 'dive.gear' || id.startsWith('kenton.')) return KNOWN_GAME_BUGS.diving_suit_loss;
  if (
    id === 'veh.beer_monster'
    || id === 'veh.atlantic_volatus'
    || id === 'veh.black_widow_emerus'
    || id === 'veh.status_rsx'
  ) return KNOWN_GAME_BUGS.workshop_reject;
  if (id.startsWith('bret.')) return KNOWN_GAME_BUGS.bret_jason_only;
  if (id === 'c100.meditation' || id === 'med.ascent') return KNOWN_GAME_BUGS.meditation_ascent;
  return null;
}

function isItemNight(item) {
  if (!item) return false;
  if (NIGHT_IDS.has(item.id)) return true;
  const t = (item.time || '').toLowerCase();
  if (t.includes('🌙') || t.includes('noche') || t.includes('00:00') || t.includes('22:00') || t.includes('02:00') || t.includes('03:00')) return true;
  const txt = ((item.guide || '') + ' ' + (item.subzone || '')).toLowerCase();
  return txt.includes('de noche') || txt.includes('02:00–04:00') || txt.includes('00:00–04:00') || txt.includes('22:00–04:00');
}

function isItemMissable(item) {
  if (!item) return false;
  if (MISSABLE_IDS.has(item.id)) return true;
  const txt = ((item.prereq || '') + ' ' + (item.guide || '') + ' ' + (item.summary || '')).toLowerCase();
  return txt.includes('perdible') || txt.includes('1 intento') || txt.includes('guardar antes') || txt.includes('guardado manual');
}

function isItemSpoiler(item) {
  if (!hideSpoilers || !item || revealedSpoilers.has(item.id)) return false;
  if (item.cat && item.cat.startsWith('Secretos')) return true;
  if (SPOILER_ACH_IDS.has(item.id) || SPOILER_EGG_IDS.has(item.id)) return true;
  const pre = (item.prereq || '').toLowerCase();
  if (pre.includes('cap. 3') || pre.includes('cap. 4') || pre.includes('post-') || pre.includes('final')) return true;
  return false;
}

function extractCopyCode(item) {
  if (!item) return '';
  if (KNOWN_ITEM_CODES[item.id]) return KNOWN_ITEM_CODES[item.id];
  const sc = String(item.safeCode || '');
  const m = sc.match(/\b(\d{4,7})\b/);
  return m ? m[1] : '';
}

function canFocusItemOnMap(item) {
  if (!item || item.hideOnMap || item.tab === 'achievements') return false;
  if (item.isCustomPin || (typeof item.gx === 'number' && typeof item.gy === 'number')) return true;
  const id = String(item.id || '');
  if (!id || id.startsWith('c100.') || id.startsWith('ach.') || id.startsWith('cht.') || id.startsWith('miss.') || id.startsWith('ctrl.') || id.startsWith('card.') || id.startsWith('xcode.')) return false;
  if (!item.zone || item.zone === 'Todo Leonida (Múltiples Zonas)') return false;
  return !!resolveItemCoords(item);
}

function classifyPill(text, isPrimary = false) {
  const s = String(text || '');
  const low = s.toLowerCase();
  if (s.includes('🐞') || low.includes('bug ')) return 'pill pill-bug';
  if (s.includes('⚠️') || s.includes('⏳') || low.includes('perdible') || low.includes('misión final') || low.includes('1 intento')) return 'pill pill-warn';
  if (s.includes('🌙') || low.includes('noche') || low.includes('00:00') || low.includes('22:00') || low.includes('02:00')) return 'pill pill-night';
  if (s.includes('⚡') || low.includes('permanente') || low.includes('✓ completo') || low.includes('3/3 completo')) return 'pill pill-boost';
  if (s.includes('🎯') || low.includes('estricto')) return 'pill pill-accent';
  if (s.includes('📊') || low.includes('con margen') || low.includes('coleccionismo opcional')) return 'pill pill-scope';
  if (low.includes('código:') || /^\d{4,7}$/.test(s.trim())) return 'pill pill-code';
  return isPrimary ? 'pill' : 'pill pill-muted';
}
