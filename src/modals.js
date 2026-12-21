'use strict';

// ========================================================================
// 10B. GLOBAL COMMAND PALETTE (CTRL+K / CMD+K) & FAST KEYBOARD SHORTCUTS
// ========================================================================
const MODAL_IDS = [
  'cmdPaletteModal', 'saveModal', 'codesModal', 'socialModal',
  'customModal', 'customPinModal', 'copilotModal', 'videoModal', 'cardSetModal', 'imgLightboxModal'
];
function isAnyModalOpen() {
  return MODAL_IDS.some(id => {
    const el = document.getElementById(id);
    return el && !el.classList.contains('hidden');
  });
}

function focusCustomPin(pinId) {
  focusItemOnMap(pinId);
}

const TAB_SHORTCUT_MAP = {
  '1': 'resumen',
  '2': 'zonas',
  '3': 'checklist100',
  '4': 'randy',
  '5': 'robberies',
  '6': 'gangs',
  '7': 'ranges_drones',
  '8': 'diving',
  '9': 'hunting',
  '0': 'achievements'
};

const cmdPaletteModal = document.getElementById('cmdPaletteModal');
const cmdPaletteInput = document.getElementById('cmdPaletteInput');
const cmdPaletteList = document.getElementById('cmdPaletteList');
const cmdPaletteCount = document.getElementById('cmdPaletteCount');
let cmdPaletteEntries = [];
let cmdPaletteActiveIdx = 0;

function scoreCmdMatch(q, title, code = '', extra = '') {
  if (!q) return 0;
  const t = String(title || '').toLowerCase();
  const tClean = t.replace(/^[^a-z0-9áéíóúüñ]+/i, '');
  const c = String(code || '').toLowerCase();
  const ex = String(extra || '').toLowerCase();
  if (t === q || tClean === q || (c && c === q)) return 1000;
  if (t.startsWith(q) || tClean.startsWith(q) || (c && c.startsWith(q))) return 750;
  if (t.includes(' ' + q) || t.includes('· ' + q) || t.includes('- ' + q)) return 520;
  if (t.includes(q) || (c && c.includes(q))) return 340;
  if (ex.includes(q)) return 120;
  return 0;
}

function setCmdPaletteActive(nextIdx) {
  if (!cmdPaletteEntries.length || !cmdPaletteList) return;
  cmdPaletteActiveIdx = ((nextIdx % cmdPaletteEntries.length) + cmdPaletteEntries.length) % cmdPaletteEntries.length;
  const rows = cmdPaletteList.querySelectorAll('[data-cmd-idx]');
  rows.forEach((row, i) => {
    const active = i === cmdPaletteActiveIdx;
    row.classList.toggle('is-active', active);
    row.setAttribute('aria-selected', active ? 'true' : 'false');
    if (active && typeof row.scrollIntoView === 'function') {
      row.scrollIntoView({ block: 'nearest' });
    }
  });
}

function activateCmdPaletteEntry(entry) {
  if (!entry) return;
  if (entry.kind === 'tab') {
    closeCmdPalette();
    handleJumpTabElement({ dataset: { jumpTab: entry.tab.id } });
    return;
  }
  if (entry.kind === 'action') {
    closeCmdPalette();
    entry.action.run();
    return;
  }
  if (entry.kind === 'item') {
    const item = entry.item;
    closeCmdPalette();
    if (item.isCustomPin || item.tab === 'custom_pin') {
      focusCustomPin(item.id);
      return;
    }
    if (item.tab === 'codes' || String(item.id || '').startsWith('xcode.')) {
      openCodesModal();
      if (codesSearchInput) {
        codesSearchInput.value = item.safeCode || item.title || '';
        renderCodesModal();
      }
      return;
    }
    if (!matchesZoneAndMacroFilter(item.zone)) {
      zoneFilter = 'ALL';
      macroRegionFilter = 'ALL';
    }
    if (statusFilter === 'pending' && item.done) statusFilter = 'all';
    if (statusFilter === 'done' && !item.done) statusFilter = 'all';
    if (statusFilter === 'noted' && !(getNote(item.id) || '').trim()) statusFilter = 'all';
    if (nightOnly && !isItemNight(item)) nightOnly = false;
    if (missableOnly && !isItemMissable(item)) missableOnly = false;
    if (strict100Only && !isItemStrict100(item)) strict100Only = false;
    if (statBoostOnly && !isItemStatBoost(item)) statBoostOnly = false;
    if (item.tab === 'cheats') cheatFilter = 'ALL';
    if (item.tab === 'collections' && String(item.id || '').startsWith('card.')) colCardFilter = 'ALL';

    let jumpFold = '';
    if (item.isCustom) jumpFold = 'resumen.custom';
    else if (item.tab !== 'checklist100' && item.linkFold) jumpFold = item.linkFold;
    else if (item.tab === 'robberies') {
      if (item.id.startsWith('vault.')) jumpFold = 'robberies.vaults';
      else if (item.id.startsWith('bank.')) jumpFold = 'robberies.banks22';
      else if (item.id.startsWith('loan.')) jumpFold = 'robberies.loans';
    } else if (item.tab === 'collections') {
      if (item.id.startsWith('card.')) jumpFold = 'col.cards';
      else if (item.id.startsWith('med.')) jumpFold = 'col.meds';
      else if (item.id.startsWith('pl.')) jumpFold = 'col.playlists';
    } else if (item.tab === 'ranges_drones') {
      if (item.id.startsWith('range.')) jumpFold = 'rd.ranges';
      else if (item.id.startsWith('drone.')) jumpFold = 'rd.drones';
    } else if (item.tab === 'hunting') {
      if (item.id.startsWith('snap_animal.')) jumpFold = 'hunting.snapmatic';
      else if (item.id.startsWith('bret.')) jumpFold = 'hunting.decks';
    } else if (item.tab === 'style_money') {
      if (item.id.startsWith('money.')) jumpFold = 'sm.money';
      else if (item.id.startsWith('style.')) jumpFold = 'sm.style';
    }
    handleJumpTabElement({ dataset: { jumpTab: item.tab, jumpFold, jumpFocus: item.id } });
  }
}

function renderCmdPaletteResults(query = '', preserveIdx = false) {
  if (!cmdPaletteList) return;
  const m = computeMetrics();
  const tabs = getTabs(m);
  const runSessionPreset = (mins, mode = 'speed100') => {
    sessionDurationMin = mins;
    sessionPlanMode = mode;
    if (!sessionTimer.running && sessionTimer.elapsedBeforeStartSec === 0) {
      sessionTimer.durationSec = mins * 60;
      sessionTimer.overtimeAlertShown = false;
      saveSessionTimerState();
    }
    zoneFilter = 'ALL';
    macroRegionFilter = 'ALL';
    statusFilter = 'all';
    nightOnly = false;
    missableOnly = false;
    strict100Only = false;
    statBoostOnly = false;
    handleJumpTabElement({ dataset: { jumpTab: 'resumen', jumpFold: 'resumen.planner' } });
    showToast(`⏱️ Sesión ${mins === 120 ? '2 horas' : (mins === 60 ? '1 hora' : '30 min')} · 🏆 Ruta 100%`);
  };
  const quickActions = [
    { id: 'act.copilot', icon: '🎯', title: 'Copiloto / Siguiente parada', keywords: 'copiloto ruta parada sofa gps', badge: 'Copiloto', run: () => openCopilotModal('route') },
    { id: 'act.session30', icon: '⏱️', title: 'Sesión 30 min · 🏆 Ruta 100%', keywords: 'sesion 30 min minutos ruta 100 speedrun planificador', badge: '30 min', run: () => runSessionPreset(30, 'speed100') },
    { id: 'act.session60', icon: '⏱️', title: 'Sesión 1 hora (60 min) · 🏆 Ruta 100%', keywords: 'sesion 1 hora 60 min minutos ruta 100 speedrun planificador', badge: '1 hora', run: () => runSessionPreset(60, 'speed100') },
    { id: 'act.session120', icon: '⏱️', title: 'Sesión 2 horas (120 min) · 🏆 Ruta 100%', keywords: 'sesion 2 horas 120 min minutos ruta 100 speedrun planificador', badge: '2 horas', run: () => runSessionPreset(120, 'speed100') },
    { id: 'act.codes', icon: '🔑', title: 'Directorio de Códigos', keywords: 'codigos cajas fuertes puertas garajes passwords c', badge: 'Códigos (C)', run: () => openCodesModal() },
    { id: 'act.save', icon: '💾', title: 'Guardado / Backup y Sincronización', keywords: 'guardar backup json exportar importar enlace', badge: 'Guardado', run: () => openSaveModal() },
    { id: 'act.pending', icon: '⏳', title: `Alternar Pendientes (${statusFilter === 'pending' ? 'Activo' : 'Inactivo'})`, keywords: 'pendientes filtrar ocultar completados', badge: statusFilter === 'pending' ? 'ON' : 'OFF', run: () => togglePending() },
    { id: 'act.night', icon: '🌙', title: `Alternar Noche 22:00–04:00 (${nightOnly ? 'Activo' : 'Inactivo'})`, keywords: 'noche nocturno horario 22:00 04:00', badge: nightOnly ? 'ON' : 'OFF', run: () => toggleNight() },
    { id: 'act.missable', icon: '⚠️', title: `Alternar Perdibles (${missableOnly ? 'Activo' : 'Inactivo'})`, keywords: 'perdibles missable 1 intento capitulo', badge: missableOnly ? 'ON' : 'OFF', run: () => toggleMissable() },
    { id: 'act.strict100', icon: '🎯', title: `Alternar 100% Estricto (${strict100Only ? 'Activo' : 'Inactivo'})`, keywords: 'estricto 100 oficial obligatorio margen', badge: strict100Only ? 'ON' : 'OFF', run: () => toggleStrict100() },
    { id: 'act.statboost', icon: '⚡', title: `Alternar Mejoras Permanentes (${statBoostOnly ? 'Activo' : 'Inactivo'})`, keywords: 'mejoras permanentes salud resistencia concentracion boost', badge: statBoostOnly ? 'ON' : 'OFF', run: () => toggleStatBoost() },
    { id: 'act.custom', icon: '➕', title: 'Añadir Objetivo Propio', keywords: 'nuevo objetivo propio nota tarea personalizada', badge: '+ Objetivo', run: () => openCustomModal() }
  ];

  const q = String(query || '').trim().toLowerCase();
  let entries = [];

  if (!q) {
    entries = [
      ...quickActions.map(a => ({ kind: 'action', action: a, score: 100 })),
      ...tabs.slice(0, 17).map(t => ({ kind: 'tab', tab: t, score: 50 }))
    ];
  } else {
    const scored = [];
    tabs.forEach(t => {
      const s = scoreCmdMatch(q, t.label, t.id, `${t.badge} pestaña seccion`);
      if (s > 0) scored.push({ kind: 'tab', tab: t, score: s + 40 });
    });
    quickActions.forEach(a => {
      const s = scoreCmdMatch(q, a.title, '', `${a.keywords} ${a.badge}`);
      if (s > 0) scored.push({ kind: 'action', action: a, score: s + 30 });
    });
    const allItems = buildUnifiedItems(m);
    for (let i = 0; i < allItems.length; i++) {
      const item = allItems[i];
      const copyCode = extractCopyCode(item);
      const extra = [item.section, item.zone, item.subzone, item.badge, item.summary, item.safeCode, item.gang, item.animals, item.valuables, getNote(item.id)].filter(Boolean).join(' ');
      const s = scoreCmdMatch(q, item.title, copyCode || item.safeCode || '', extra);
      if (s > 0) {
        scored.push({
          kind: 'item',
          item,
          copyCode,
          score: s + (!item.done ? 15 : 0)
        });
      }
    }
    (D.EXTRA_CODES || []).forEach(ec => {
      const extra = [ec.catGroup, ec.zone, ec.subzone, ec.displayCode].filter(Boolean).join(' ');
      const s = scoreCmdMatch(q, ec.title, ec.code, extra);
      if (s > 0) {
        const done = isDone(ec.id, false);
        scored.push({
          kind: 'item',
          item: {
            id: ec.id,
            tab: 'codes',
            section: ec.catGroup,
            title: ec.title,
            zone: ec.zone,
            subzone: ec.subzone,
            safeCode: ec.code,
            hideOnMap: true,
            done
          },
          copyCode: ec.code,
          score: s - 5 + (!done ? 10 : 0)
        });
      }
    });
    scored.sort((a, b) => b.score - a.score);
    entries = scored.slice(0, 24);
  }

  cmdPaletteEntries = entries;
  if (!preserveIdx) {
    cmdPaletteActiveIdx = 0;
  } else if (cmdPaletteActiveIdx >= entries.length) {
    cmdPaletteActiveIdx = Math.max(0, entries.length - 1);
  }

  if (cmdPaletteCount) {
    cmdPaletteCount.textContent = entries.length > 0 ? `${entries.length} resultado${entries.length === 1 ? '' : 's'}` : '0 resultados';
  }

  if (entries.length === 0) {
    cmdPaletteList.innerHTML = `<div class="cmd-empty">No hay coincidencias para "<strong>${esc(query)}</strong>". Prueba con otro término, código o pestaña.</div>`;
    return;
  }

  cmdPaletteList.innerHTML = entries.map((entry, idx) => {
    const activeCls = idx === cmdPaletteActiveIdx ? 'is-active' : '';
    if (entry.kind === 'tab') {
      const t = entry.tab;
      return `
        <div class="cmd-row ${activeCls}" data-cmd-idx="${idx}" role="option" aria-selected="${idx === cmdPaletteActiveIdx ? 'true' : 'false'}">
          <div class="cmd-row-main">
            <span class="cmd-row-status">${t.icon}</span>
            <div class="cmd-row-text">
              <div class="cmd-row-title">${esc(t.label)}</div>
              <div class="cmd-row-meta">
                <span class="pill pill-scope">Pestaña</span>
                <span class="pill pill-muted font-mono">${esc(t.badge)}</span>
              </div>
            </div>
          </div>
          <div class="cmd-row-actions">
            <span class="text-xs font-mono text-[var(--muted-foreground)]">↵ Abrir</span>
          </div>
        </div>
      `;
    }
    if (entry.kind === 'action') {
      const a = entry.action;
      return `
        <div class="cmd-row ${activeCls}" data-cmd-idx="${idx}" data-cmd-action="${esc(a.id)}" role="option" aria-selected="${idx === cmdPaletteActiveIdx ? 'true' : 'false'}">
          <div class="cmd-row-main">
            <span class="cmd-row-status">${a.icon}</span>
            <div class="cmd-row-text">
              <div class="cmd-row-title">${esc(a.title)}</div>
              <div class="cmd-row-meta">
                <span class="pill pill-accent">Acción táctica</span>
                <span class="pill pill-scope">${esc(a.badge)}</span>
              </div>
            </div>
          </div>
          <div class="cmd-row-actions">
            <span class="text-xs font-mono text-[var(--muted-foreground)]">↵ Ejecutar</span>
          </div>
        </div>
      `;
    }
    const item = entry.item;
    const code = entry.copyCode || extractCopyCode(item);
    const canMap = canFocusItemOnMap(item);
    const canToggle = !item.isMulti && !item.isCustomPin;
    return `
      <div class="cmd-row ${activeCls}" data-cmd-idx="${idx}" role="option" aria-selected="${idx === cmdPaletteActiveIdx ? 'true' : 'false'}">
        <div class="cmd-row-main">
          <span class="cmd-row-status ${item.done ? 'is-done' : ''}">${item.done ? '✓' : '⏳'}</span>
          <div class="cmd-row-text">
            <div class="cmd-row-title ${item.done ? 'is-done' : ''}">${esc(item.title)}</div>
            <div class="cmd-row-meta">
              <span class="pill pill-scope">${esc(item.section)}</span>
              ${item.zone ? `<span>📍 ${esc(item.zone)}</span>` : ''}
              ${isItemNight(item) ? '<span class="pill pill-night">🌙 Noche</span>' : ''}
              ${isItemMissable(item) ? '<span class="pill pill-warn">⚠️ Perdible</span>' : ''}
            </div>
          </div>
        </div>
        <div class="cmd-row-actions">
          ${code ? `
            <button type="button" class="cmd-act-btn is-code" data-cmd-copy="${esc(code)}" title="Copiar código ${esc(code)}">
              📋 ${esc(code)}
            </button>
          ` : ''}
          ${canMap ? `
            <button type="button" class="cmd-act-btn is-map" data-cmd-map-id="${esc(item.id)}" title="Ubicar en Mi Mapa HD">
              🎯 Mapa
            </button>
          ` : ''}
          ${canToggle ? `
            <button type="button" class="cmd-act-btn ${item.done ? 'is-done' : ''}" data-cmd-toggle-id="${esc(item.id)}" title="${item.done ? 'Marcar como pendiente' : 'Marcar como completado'}">
              ${item.done ? '✓ Hecho' : '✓'}
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
}

function exitNativeFullscreenIfNeeded() {
  try {
    if (document.fullscreenElement && typeof document.exitFullscreen === 'function') {
      document.exitFullscreen().catch(() => {});
    }
  } catch (_) {}
}

function openCmdPalette() {
  if (!cmdPaletteModal) return;
  exitNativeFullscreenIfNeeded();
  if (cmdPaletteInput) cmdPaletteInput.value = '';
  cmdPaletteActiveIdx = 0;
  renderCmdPaletteResults('');
  cmdPaletteModal.classList.remove('hidden');
  if (cmdPaletteInput) {
    cmdPaletteInput.focus();
    setTimeout(() => cmdPaletteInput.focus(), 10);
  }
}

function closeCmdPalette() {
  if (!cmdPaletteModal) return;
  cmdPaletteModal.classList.add('hidden');
  if (cmdPaletteInput && document.activeElement === cmdPaletteInput && typeof cmdPaletteInput.blur === 'function') {
    cmdPaletteInput.blur();
  }
}

const btnOpenCmdPalette = document.getElementById('btnOpenCmdPalette');
const btnCloseCmdPalette = document.getElementById('btnCloseCmdPalette');
if (btnOpenCmdPalette) btnOpenCmdPalette.addEventListener('click', openCmdPalette);
if (btnCloseCmdPalette) btnCloseCmdPalette.addEventListener('click', closeCmdPalette);
if (cmdPaletteModal) {
  cmdPaletteModal.addEventListener('click', (e) => {
    if (e.target === cmdPaletteModal) closeCmdPalette();
  });
}
if (cmdPaletteInput) {
  cmdPaletteInput.addEventListener('input', () => {
    renderCmdPaletteResults(cmdPaletteInput.value);
  });
}
if (cmdPaletteList) {
  cmdPaletteList.addEventListener('click', async (e) => {
    const copyBtn = e.target.closest('[data-cmd-copy]');
    if (copyBtn) {
      const code = copyBtn.dataset.cmdCopy;
      try {
        await navigator.clipboard.writeText(code);
        showToast(`📋 Código ${code} copiado`);
      } catch (_) {
        showToast(`📋 Código: ${code}`);
      }
      return;
    }
    const mapBtn = e.target.closest('[data-cmd-map-id]');
    if (mapBtn) {
      const id = mapBtn.dataset.cmdMapId;
      closeCmdPalette();
      focusItemOnMap(id);
      return;
    }
    const togBtn = e.target.closest('[data-cmd-toggle-id]');
    if (togBtn) {
      const id = togBtn.dataset.cmdToggleId;
      const entry = cmdPaletteEntries.find(x => x.kind === 'item' && x.item.id === id);
      const item = entry ? entry.item : null;
      if (item && item.isCustom) {
        const idx = userState.customTasks.findIndex(x => x.id === id);
        if (idx >= 0) {
          pushUndo();
          userState.customTasks[idx].done = !userState.customTasks[idx].done;
          if (userState.customTasks[idx].done) recordSessionCompletion();
          persistState(userState.customTasks[idx].done ? '✓ Objetivo completado' : 'Objetivo marcado como pendiente', { allowUndo: true });
        }
      } else {
        setDone(id, !(item ? item.done : isDone(id, false)));
      }
      render();
      renderCmdPaletteResults(cmdPaletteInput ? cmdPaletteInput.value : '', true);
      return;
    }
    const row = e.target.closest('[data-cmd-idx]');
    if (row) {
      const idx = Number(row.dataset.cmdIdx);
      if (Number.isInteger(idx) && cmdPaletteEntries[idx]) {
        activateCmdPaletteEntry(cmdPaletteEntries[idx]);
      }
    }
  });
}

// Keyboard Shortcuts: Ctrl+K (palette), / (search), 1-9/0 (tabs), C (codes), M (map), ? (help), Esc (close modal / clear search), Ctrl+Z (undo)
document.addEventListener('keydown', (e) => {
  const activeEl = document.activeElement;
  const tag = (activeEl && activeEl.tagName) || '';
  const isEditable = !!(activeEl && (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || activeEl.isContentEditable));
  const isVisiblyFocused = !!(activeEl && (
    typeof activeEl.getClientRects === 'function'
      ? activeEl.getClientRects().length > 0
      : !(activeEl.closest && activeEl.closest('.hidden'))
  ));
  const typing = isEditable && isVisiblyFocused;

  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (cmdPaletteModal && !cmdPaletteModal.classList.contains('hidden')) {
      closeCmdPalette();
    } else {
      openCmdPalette();
    }
    return;
  }

  if (cmdPaletteModal && !cmdPaletteModal.classList.contains('hidden')) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeCmdPalette();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setCmdPaletteActive(cmdPaletteActiveIdx + 1);
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setCmdPaletteActive(cmdPaletteActiveIdx - 1);
      return;
    }
    if (e.key === 'Enter') {
      const inListBtn = e.target && e.target.closest && e.target.closest('#cmdPaletteList button');
      const isCloseBtn = e.target && e.target.id === 'btnCloseCmdPalette';
      if (!inListBtn && !isCloseBtn) {
        e.preventDefault();
        if (cmdPaletteEntries[cmdPaletteActiveIdx]) {
          activateCmdPaletteEntry(cmdPaletteEntries[cmdPaletteActiveIdx]);
        }
      }
      return;
    }
  }

  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !typing) {
    if (performUndo()) e.preventDefault();
    return;
  }
  if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey && !isAnyModalOpen()) {
    e.preventDefault();
    if (window.innerWidth >= 1024 && searchInput) {
      searchInput.focus();
      searchInput.select();
    } else if (mobileDrawer && mobileSearchInput) {
      mobileFiltersOpen = true;
      mobileDrawer.classList.remove('hidden');
      mobileSearchInput.focus();
    }
    return;
  }
  if (e.key === 'Escape') {
    const lbm = document.getElementById('imgLightboxModal');
    const vm = document.getElementById('videoModal');
    const csm = document.getElementById('cardSetModal');
    const cm = document.getElementById('copilotModal');
    if (cmdPaletteModal && !cmdPaletteModal.classList.contains('hidden')) {
      closeCmdPalette();
    } else if (lbm && !lbm.classList.contains('hidden')) {
      closeImgLightbox();
    } else if (vm && !vm.classList.contains('hidden')) {
      closeVideoModal();
    } else if (csm && !csm.classList.contains('hidden')) {
      closeCardSetModal();
    } else if (cm && !cm.classList.contains('hidden')) {
      closeCopilotModal();
    } else if (codesModal && !codesModal.classList.contains('hidden')) {
      codesModal.classList.add('hidden');
    } else if (customPinModal && !customPinModal.classList.contains('hidden')) {
      customPinModal.classList.add('hidden');
    } else if (socialModal && !socialModal.classList.contains('hidden')) {
      socialModal.classList.add('hidden');
    } else if (saveModal && !saveModal.classList.contains('hidden')) {
      saveModal.classList.add('hidden');
    } else if (customModal && !customModal.classList.contains('hidden')) {
      customModal.classList.add('hidden');
    } else if (hdDropPinMode) {
      setHdDropPinMode(false);
    } else if (realMapExpanded && mapFsPanelOpen && window.innerWidth < 1024) {
      toggleMapFsPanel(false);
    } else if (realMapExpanded) {
      setRealMapFullscreen(false);
    } else if (searchQuery) {
      clearSearchInputs();
      render();
    }
    return;
  }

  if (!typing && !e.ctrlKey && !e.metaKey && !e.altKey && !isAnyModalOpen()) {
    if (Object.prototype.hasOwnProperty.call(TAB_SHORTCUT_MAP, e.key)) {
      e.preventDefault();
      const targetTab = TAB_SHORTCUT_MAP[e.key];
      if (targetTab === 'zonas' && activeTab !== 'zonas') lastTabBeforeMap = activeTab;
      else if (targetTab !== 'zonas') lastTabBeforeMap = null;
      activeTab = targetTab;
      if (searchQuery) clearSearchInputs();
      ensureTabGroupOpen(activeTab);
      safeSet('gtavi_panel_active_tab', activeTab);
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const lowKey = e.key.toLowerCase();
    if (lowKey === 'f' && activeTab === 'zonas') {
      e.preventDefault();
      setRealMapFullscreen(!realMapExpanded);
      return;
    }
    if (lowKey === 'c') {
      e.preventDefault();
      openCodesModal();
      return;
    }
    if (lowKey === 'm') {
      e.preventDefault();
      if (activeTab === 'zonas') {
        activeTab = (lastTabBeforeMap && lastTabBeforeMap !== 'zonas') ? lastTabBeforeMap : 'resumen';
        lastTabBeforeMap = null;
      } else {
        lastTabBeforeMap = activeTab;
        activeTab = 'zonas';
      }
      if (searchQuery) clearSearchInputs();
      ensureTabGroupOpen(activeTab);
      safeSet('gtavi_panel_active_tab', activeTab);
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (e.key === '?') {
      e.preventDefault();
      showToast('Atajos: Ctrl+K paleta · / buscar · 1–9/0 pestañas · C códigos · M mapa · Ctrl+Z deshacer');
    }
  }
});

// Save Modal
const saveModal = document.getElementById('saveModal');
let resetArmed = false;
let seedArmed = false;
function formatBackupReason(reason) {
  const map = {
    legacy_migration: 'Migración v1 → v2',
    file_link_import: 'Archivo vinculado',
    json_file_import: 'Importación .json',
    paste_code_restore: 'Restauración por código',
    hash_auto: 'Enlace sincronizado automático',
    hash_confirm_import: 'Enlace sincronizado',
    manual_reset: 'Reinicio a 0%',
    load_seed_preset: 'Plantilla Post-Game'
  };
  return map[reason] || String(reason || 'Copia automática');
}

function openSaveModal() {
  resetArmed = false;
  seedArmed = false;
  const rstBtn = document.getElementById('btnResetState');
  if (rstBtn) rstBtn.textContent = '🆕 Reiniciar todo a 0%';
  const seedBtn = document.getElementById('btnLoadSeedPreset');
  if (seedBtn) seedBtn.textContent = '📦 Plantilla Post-Game (67,4%)';
  const box = document.getElementById('storageStatsBox');
  const changes = countUserChanges();
  const profileLabel = isSeedMode() ? 'Plantilla Post-Game (67,4%)' : 'Partida nueva desde 0%';
  const modeLabel = storageWriteFailed
    ? `<span class="text-[var(--error)] font-semibold">⚠️ Error al guardar en localStorage (almacenamiento lleno). Exporta tu copia .json abajo${linkedFileHandle ? ' · Archivo vinculado ' + esc(linkedFileHandle.name) : ''}</span>`
    : (storageAvailable
      ? `Activo (localStorage + IndexedDB ${linkedFileHandle ? '+ Archivo local ' + esc(linkedFileHandle.name) : ''})`
      : `Modo vista previa aislada (sandbox). Para auto-guardado automático en disco, descarga este HTML y ábrelo en Chrome/Edge/Safari, o usa Descargar .json / Copiar código aquí abajo.`);
  const autoBackup = readPreOverwriteBackup();
  const backupDt = autoBackup && autoBackup.savedAt ? new Date(autoBackup.savedAt) : null;
  const backupDateLabel = (backupDt && !isNaN(backupDt.getTime())) ? backupDt.toLocaleString('es-ES') : 'Fecha desconocida';
  const hasSwSupport = typeof navigator !== 'undefined' && 'serviceWorker' in navigator;
  const hasSwController = Boolean(hasSwSupport && navigator.serviceWorker && navigator.serviceWorker.controller);
  const isSwSecureHost = typeof location !== 'undefined' && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1');
  const pwaStatus = (window.__GTAVI_SW_READY__ || hasSwController)
    ? 'Activo (caché local listo)'
    : ((typeof location !== 'undefined' && location.protocol === 'file:') || !isSwSecureHost || !hasSwSupport
      ? 'Disponible al abrir vía HTTPS'
      : 'Cargando Service Worker...');
  box.innerHTML = `
    <div><strong>Estado de persistencia:</strong> ${modeLabel}</div>
    <div><strong>📶 Modo offline PWA:</strong> <span id="pwaOfflineStatus">${esc(pwaStatus)}</span></div>
    <div><strong>Perfil base activo:</strong> ${profileLabel}</div>
    <div><strong>Cambios propios en sesión:</strong> ${changes} (${Object.keys(userState.checks).length} marcas, ${Object.keys(userState.subChecks).length} sub-marcas, ${Object.keys(userState.counters).length} contadores, ${Object.keys(userState.notes).length} notas, ${userState.customTasks.length} objetivos, ${(userState.customPins || []).length} pines mapa)</div>
    <div><strong>Último cambio:</strong> ${userState.lastSaved ? new Date(userState.lastSaved).toLocaleString('es-ES') : `Sin modificaciones aún (${profileLabel})`}</div>
    ${autoBackup ? `
      <div class="pt-2 mt-2 border-t border-[var(--border)]">
        <div><strong>Copia automática previa:</strong> ${esc(backupDateLabel)} · <span class="text-[var(--muted-foreground)]">${esc(formatBackupReason(autoBackup.reason))}</span></div>
        <button id="btnRestoreAutoBackup" type="button" class="mt-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--background)] border border-[var(--warning)]/60 text-[var(--warning)] hover:bg-[var(--secondary)] cursor-pointer">♻️ Restaurar copia automática previa</button>
      </div>
    ` : ''}
  `;
  const restoreAutoBtn = document.getElementById('btnRestoreAutoBackup');
  if (restoreAutoBtn) {
    restoreAutoBtn.addEventListener('click', restorePreOverwriteBackup);
  }
  const fsMsg = document.getElementById('fsApiMessage');
  if (!window.showSaveFilePicker) {
    fsMsg.textContent = 'Nota: Esta vista/navegador no expone File System Access API. Usa la Opción 2 (Descargar .json) o la Opción 4 (Enlace con tu progreso).';
  } else {
    fsMsg.textContent = linkedFileHandle
      ? `✅ Sincronizando automáticamente en: ${linkedFileHandle.name}`
      : 'Compatible con tu navegador. Pulsa arriba para vincular un archivo .json en tu PC.';
  }
  saveModal.classList.remove('hidden');
}
document.getElementById('btnOpenSaveModal').addEventListener('click', openSaveModal);
document.getElementById('btnCloseSaveModal').addEventListener('click', () => saveModal.classList.add('hidden'));
saveModal.addEventListener('click', (e) => { if (e.target === saveModal) saveModal.classList.add('hidden'); });

// File System Access API
document.getElementById('btnLinkNewFile').addEventListener('click', async () => {
  if (!window.showSaveFilePicker) {
    showToast('Usa Descargar .json o Enlace con progreso en este navegador.');
    return;
  }
  try {
    linkedFileHandle = await window.showSaveFilePicker({
      suggestedName: 'mi_progreso_gtavi.json',
      types: [{ description: 'Progreso GTA VI JSON', accept: { 'application/json': ['.json'] } }]
    });
    await writeToLinkedFile(userState);
    updateSaveBadge();
    openSaveModal();
    showToast('🔗 Archivo local vinculado y guardado');
  } catch (e) { /* cancelled */ }
});

document.getElementById('btnOpenLinkedFile').addEventListener('click', async () => {
  if (!window.showOpenFilePicker) {
    showToast('Usa Importar .json en este navegador.');
    return;
  }
  try {
    const [handle] = await window.showOpenFilePicker({
      types: [{ description: 'Progreso GTA VI JSON', accept: { 'application/json': ['.json'] } }]
    });
    const file = await handle.getFile();
    const data = JSON.parse(await file.text());
    if (!isPlainObj(data)) {
      showToast('❌ El archivo JSON no contiene un progreso válido');
      return;
    }
    savePreOverwriteBackup('file_link_import');
    pushUndo();
    userState = normalizeState(data);
    bumpStateRevision();
    linkedFileHandle = handle;
    persistState('📂 Progreso cargado y archivo vinculado', { skipAchToast: true, allowUndo: true });
    openSaveModal();
    render();
  } catch (e) { /* cancelled */ }
});

// Export / Import JSON
document.getElementById('btnExportJson').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(userState, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const dt = new Date().toISOString().slice(0, 10);
  a.download = `mi_progreso_gtavi_${dt}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('⬇️ Copia .json descargada');
});

document.getElementById('inputImportJson').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (!isPlainObj(parsed)) throw new Error('Invalid save object');
      savePreOverwriteBackup('json_file_import');
      pushUndo();
      userState = normalizeState(parsed);
      bumpStateRevision();
      persistState('♻️ Progreso importado correctamente', { skipAchToast: true, allowUndo: true });
      saveModal.classList.add('hidden');
      render();
    } catch (err) {
      showToast('❌ Archivo JSON no válido');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
});

// Quick Copy / Paste Backup Code
document.getElementById('btnCopyCode').addEventListener('click', async () => {
  const box = document.getElementById('backupCodeBox');
  const code = JSON.stringify(userState);
  box.value = code;
  box.select();
  try {
    await navigator.clipboard.writeText(code);
    showToast('📋 Código copiado al portapapeles');
  } catch (_) {
    showToast('📋 Código generado en el recuadro (copia con Ctrl+C)');
  }
});

document.getElementById('btnPasteRestore').addEventListener('click', () => {
  const raw = document.getElementById('backupCodeBox').value.trim();
  if (!raw) { showToast('Pega primero un código de respaldo'); return; }
  try {
    const parsed = JSON.parse(raw);
    if (!isPlainObj(parsed)) throw new Error('Invalid save object');
    savePreOverwriteBackup('paste_code_restore');
    pushUndo();
    userState = normalizeState(parsed);
    bumpStateRevision();
    persistState('♻️ Progreso restaurado desde código', { skipAchToast: true, allowUndo: true });
    saveModal.classList.add('hidden');
    render();
  } catch (_) {
    showToast('❌ El código pegado no es un JSON válido');
  }
});

// Share clean link for friends (starts at 0% on any fresh browser)
const getBaseShareUrl = () => {
  const isHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';
  if (!isHttp) return 'https://varokaballa.github.io/gta6-panel/';
  let p = window.location.pathname || '/';
  if (!p.endsWith('/') && !p.endsWith('.html')) p += '/';
  return `${window.location.origin}${p}`;
};

const shareBtn = document.getElementById('btnShareCleanLink');
if (shareBtn) {
  shareBtn.addEventListener('click', async () => {
    const cleanUrl = getBaseShareUrl();
    try {
      await navigator.clipboard.writeText(cleanUrl);
      showToast('🔗 Enlace limpio copiado (empieza en 0% en navegadores nuevos)');
    } catch (_) {
      const box = document.getElementById('backupCodeBox');
      if (box) { box.value = cleanUrl; box.select(); }
      showToast('🔗 Enlace listo en el recuadro superior (copia con Ctrl+C)');
    }
  });
}

// Copy PC <-> Mobile sync link with progress encoded in #save=...
const syncLinkBtn = document.getElementById('btnCopySyncLink');
if (syncLinkBtn) {
  syncLinkBtn.addEventListener('click', async () => {
    try {
      const payload = encodeStateForHash(userState);
      const syncUrl = `${getBaseShareUrl()}#save=${payload}`;
      try {
        await navigator.clipboard.writeText(syncUrl);
        showToast('📱 Enlace con tu progreso copiado (ábrelo en tu móvil para sincronizar)');
      } catch (_) {
        const box = document.getElementById('backupCodeBox');
        if (box) { box.value = syncUrl; box.select(); }
        showToast('📱 Enlace con progreso generado en el recuadro superior');
      }
    } catch (_) {
      showToast('❌ No se pudo generar el enlace sincronizado');
    }
  });
}

// Incoming #save=... Hash Sync Handler
function checkIncomingHashSync() {
  try {
    const h = window.location.hash || '';
    if (!h.startsWith('#save=')) return false;
    let encoded = h.slice(6).trim();
    if (!encoded) return false;
    if (encoded.includes('%')) {
      try { encoded = decodeURIComponent(encoded); } catch (_) {}
    }
    const parsed = decodeStateFromHash(encoded);
    if (!isPlainObj(parsed)) return false;
    const normalized = normalizeState(parsed);

    // If this browser has NO saved progress yet, apply immediately without extra click!
    const hasExistingLocal = !!safeGet(STORAGE_KEY, null) && (countUserChanges() > 0 || userState.officialPct > 0 || isSeedMode());
    if (!hasExistingLocal) {
      if (hasStateContent(userState)) savePreOverwriteBackup('hash_auto');
      pushUndo();
      userState = normalized;
      bumpStateRevision();
      cleanUrlHash();
      persistState(`📱 Progreso sincronizado automáticamente (${normalized.officialPct}%)`, { skipAchToast: true, allowUndo: true });
      render();
      return true;
    }

    // Otherwise ask before overwriting existing progress on this device
    pendingHashState = normalized;
    const banner = document.getElementById('hashImportBanner');
    const txt = document.getElementById('hashImportText');
    const ch = Object.keys(normalized.checks).length + Object.keys(normalized.subChecks).length + Object.keys(normalized.counters).length;
    if (txt) {
      txt.innerHTML = `📱 <strong>Enlace de progreso detectado:</strong> ${normalized.officialPct}% en juego · ${ch} marcas/contadores (${normalized.profileMode === 'seed_varo' ? 'Post-Game' : 'Partida nueva'}).`;
    }
    if (banner) banner.classList.remove('hidden');
    return true;
  } catch (err) {
    console.warn('Invalid #save hash:', err);
    return false;
  }
}
window.addEventListener('hashchange', checkIncomingHashSync);

const cleanUrlHash = () => {
  try { window.history.replaceState(null, '', window.location.pathname + window.location.search); } catch (_) {}
};
const btnConfirmHash = document.getElementById('btnConfirmHashImport');
const btnDismissHash = document.getElementById('btnDismissHashImport');
if (btnConfirmHash) {
  btnConfirmHash.addEventListener('click', () => {
    if (!pendingHashState) return;
    savePreOverwriteBackup('hash_confirm_import');
    pushUndo();
    userState = pendingHashState;
    bumpStateRevision();
    pendingHashState = null;
    document.getElementById('hashImportBanner').classList.add('hidden');
    cleanUrlHash();
    persistState('📱 Progreso sincronizado en este dispositivo', { skipAchToast: true, allowUndo: true });
    render();
  });
}
if (btnDismissHash) {
  btnDismissHash.addEventListener('click', () => {
    pendingHashState = null;
    document.getElementById('hashImportBanner').classList.add('hidden');
    cleanUrlHash();
  });
}

// Reset state to 0% (2-click confirmation, sandbox-safe without window.confirm)
document.getElementById('btnResetState').addEventListener('click', () => {
  const btn = document.getElementById('btnResetState');
  if (!resetArmed) {
    resetArmed = true;
    btn.textContent = '⚠️ Pulsa otra vez para reiniciar a 0%';
    return;
  }
  resetArmed = false;
  btn.textContent = '🆕 Reiniciar todo a 0%';
  savePreOverwriteBackup('manual_reset');
  pushUndo();
  userState = cloneDefault('fresh');
  bumpStateRevision();
  persistState('🆕 Todo reiniciado a 0%', { skipAchToast: true, allowUndo: true });
  saveModal.classList.add('hidden');
  render();
});

// Load Post-Game 67.4% preset (2-click confirmation)
const seedPresetBtn = document.getElementById('btnLoadSeedPreset');
if (seedPresetBtn) {
  seedPresetBtn.addEventListener('click', () => {
    if (!seedArmed) {
      seedArmed = true;
      seedPresetBtn.textContent = '⚠️ Pulsa otra vez para cargar Post-Game (67,4%)';
      return;
    }
    seedArmed = false;
    seedPresetBtn.textContent = '📦 Plantilla Post-Game (67,4%)';
    savePreOverwriteBackup('load_seed_preset');
    pushUndo();
    userState = cloneDefault('seed_varo');
    bumpStateRevision();
    persistState('📦 Plantilla Post-Game (67,4%) cargada', { skipAchToast: true, allowUndo: true });
    saveModal.classList.add('hidden');
    render();
  });
}

// Custom Task Modal
const customModal = document.getElementById('customModal');
const openCustomModal = () => {
  document.getElementById('customTitle').value = '';
  document.getElementById('customGuide').value = '';
  document.getElementById('customMapUrl').value = '';
  customModal.classList.remove('hidden');
};
bindBoth('btnAddCustom', 'btnAddCustomMobile', openCustomModal);
const closeCustom = () => customModal.classList.add('hidden');
document.getElementById('btnCloseCustomModal').addEventListener('click', closeCustom);
document.getElementById('btnCancelCustom').addEventListener('click', closeCustom);
customModal.addEventListener('click', (e) => { if (e.target === customModal) closeCustom(); });

document.getElementById('btnSaveCustom').addEventListener('click', () => {
  const title = document.getElementById('customTitle').value.trim();
  if (!title) { showToast('Escribe un título para tu objetivo'); return; }
  const rawMapUrl = document.getElementById('customMapUrl').value.trim();
  const safeMapUrl = typeof sanitizeHttpUrl === 'function' ? sanitizeHttpUrl(rawMapUrl, '') : rawMapUrl;
  if (rawMapUrl && !safeMapUrl) {
    showToast('⚠️ El enlace al mapa debe empezar por https://');
    return;
  }
  const ct = {
    id: 'custom.' + Date.now(),
    title,
    zone: document.getElementById('customZone').value,
    guide: document.getElementById('customGuide').value.trim(),
    mapUrl: safeMapUrl || D.MAPS.leonida_mapgenie,
    done: false
  };
  pushUndo();
  userState.customTasks.unshift(ct);
  persistState('✅ Objetivo propio añadido y guardado', { skipAchToast: true, allowUndo: true });
  closeCustom();
  render();
});

// ========================================================================
// 11. MASTER CODES DIRECTORY MODAL (🔑 TODOS LOS CÓDIGOS)
// ========================================================================
const codesModal = document.getElementById('codesModal');
const codesSearchInput = document.getElementById('codesSearch');

function collectAllCodes(m = null) {
  const metrics = m || computeMetrics();
  const all = buildUnifiedItems(metrics);
  const out = [];
  const seen = new Set();
  const seenMfHex = new Set();
  all.forEach(item => {
    if (item.tab === 'achievements' || item.hideOnMap || seen.has(item.id)) return;
    const copyCode = extractCopyCode(item);
    if (!copyCode) return;
    seen.add(item.id);
    const linkedHex = !item.isCustomPin ? getPanelMfHex(item.id) : '';
    if (linkedHex) seenMfHex.add(linkedHex);
    const displayCode = item.id === 'egg.karkinos'
      ? '0072 / 0212'
      : (item.safeCode && /\d{4,7}/.test(item.safeCode) && item.safeCode.length <= 28 ? item.safeCode : copyCode);
    let catGroup = 'Secretos y Coches';
    let kind = 'fixed';
    if (item.tab === 'garages') catGroup = 'Puertas y Garajes';
    else if (item.tab === 'robberies') { catGroup = 'Bancos (Pool / Misión)'; kind = 'random'; }
    else if (item.tab === 'gangs') catGroup = 'Bandas';
    else if (item.tab === 'custom_pin') catGroup = 'Mis Pines';
    out.push({
      id: item.id,
      title: item.title,
      zone: item.zone,
      section: item.section,
      catGroup,
      kind,
      copyCode,
      displayCode,
      done: !!item.done,
      isCustomPin: !!item.isCustomPin,
      hasMapPin: canFocusItemOnMap(item),
      subzone: item.subzone || ''
    });
  });
  (D.EXTRA_CODES || []).forEach(ec => {
    if (seen.has(ec.id)) return;
    seen.add(ec.id);
    out.push({
      id: ec.id,
      title: ec.title,
      zone: ec.zone,
      section: ec.catGroup,
      catGroup: ec.catGroup,
      kind: ec.kind || 'fixed',
      copyCode: ec.code,
      displayCode: ec.displayCode || ec.code,
      done: isDone(ec.id, false),
      isCustomPin: false,
      hasMapPin: false,
      subzone: ec.subzone || ''
    });
  });

  const parseMfCodeEntry = (rawCode, noteTxt) => {
    const isRand = !rawCode || /random|varía/i.test(rawCode);
    const directDigits = /^[0-9#*]{3,12}$/.test(rawCode) ? rawCode : '';
    const noteDigits = !directDigits ? ((noteTxt.match(/\b\d{4,6}\b/) || [])[0] || '') : '';
    const copyVal = directDigits || noteDigits || (isRand ? '' : rawCode);
    return { isRand, copyVal, display: rawCode || 'Random' };
  };

  for (const [hex, arr] of Object.entries(MF_PIN_CODES)) {
    if (seenMfHex.has(hex)) continue;
    const [rawCode = '', noteTxt = '', areaTxt = '', safeName = '', safeKind = 'safe'] = arr || [];
    const pIdx = MF_PIN_BY_HEX.get(hex);
    const pin = (pIdx !== undefined && MF_PINS[pIdx]) ? MF_PINS[pIdx] : null;
    const { isRand, copyVal, display } = parseMfCodeEntry(String(rawCode), String(noteTxt));
    out.push({
      id: 'mf.' + hex,
      title: safeName || (pin && pin[4]) || 'Caja fuerte / Puerta',
      zone: areaTxt || (pin ? estimateZoneForCoords(pin[1], pin[2]) : 'Leonida'),
      section: 'MetaForge',
      catGroup: safeKind === 'computer' ? 'Ordenadores MetaForge' : 'Cajas MetaForge',
      kind: isRand ? 'random' : (safeKind === 'computer' ? 'password' : 'fixed'),
      copyCode: copyVal,
      displayCode: display,
      done: isMfPinDone(hex),
      isCustomPin: false,
      isMfPin: true,
      mfHex: hex,
      hasMapPin: Boolean(pin),
      subzone: noteTxt
    });
  }

  for (const ex of MF_EXTRA_CODES) {
    const [exId, rawCode = '', noteTxt = '', areaTxt = '', safeName = '', safeKind = 'safe'] = ex || [];
    if (!exId) continue;
    const cid = 'mfcode.' + exId;
    if (seen.has(cid)) continue;
    seen.add(cid);
    const { isRand, copyVal, display } = parseMfCodeEntry(String(rawCode), String(noteTxt));
    out.push({
      id: cid,
      title: safeName || 'Caja fuerte',
      zone: areaTxt || 'Leonida',
      section: 'MetaForge',
      catGroup: safeKind === 'computer' ? 'Ordenadores MetaForge' : 'Cajas MetaForge',
      kind: isRand ? 'random' : (safeKind === 'computer' ? 'password' : 'fixed'),
      copyCode: copyVal,
      displayCode: display,
      done: isDone(cid, false),
      isCustomPin: false,
      hasMapPin: false,
      subzone: noteTxt
    });
  }
  return out;
}

function renderCodesModal() {
  const allCodes = collectAllCodes();
  const q = (codesSearchInput ? codesSearchInput.value : '').trim().toLowerCase();
  const catCounts = new Map();
  allCodes.forEach(c => catCounts.set(c.catGroup, (catCounts.get(c.catGroup) || 0) + 1));
  const cats = ['ALL', ...catCounts.keys()];

  const chipsEl = document.getElementById('codesCatChips');
  if (chipsEl) {
    chipsEl.innerHTML = cats.map(cat => {
      const on = codesCatFilter === cat;
      const lbl = cat === 'ALL' ? `Todos (${allCodes.length})` : `${cat} (${catCounts.get(cat)})`;
      return `
        <button type="button" data-codes-cat="${esc(cat)}"
          class="px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer transition ${
            on
              ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-transparent'
              : 'bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--border)] hover:text-[var(--foreground)]'
          }">
          ${esc(lbl)}
        </button>
      `;
    }).join('');
    chipsEl.querySelectorAll('[data-codes-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        codesCatFilter = btn.dataset.codesCat;
        renderCodesModal();
      });
    });
  }

  const filtered = allCodes.filter(c => {
    if (codesCatFilter !== 'ALL' && c.catGroup !== codesCatFilter) return false;
    if (!q) return true;
    return `${c.title} ${c.zone} ${c.section} ${c.copyCode} ${c.displayCode} ${c.subzone}`.toLowerCase().includes(q);
  });

  const doneCount = allCodes.filter(c => c.done).length;
  const sumEl = document.getElementById('codesSummary');
  if (sumEl) {
    sumEl.textContent = `${allCodes.length} códigos y contraseñas verificados en todo Leonida (${doneCount} usados · ${allCodes.length - doneCount} pendientes).`;
  }

  const listEl = document.getElementById('codesList');
  if (!listEl) return;
  if (filtered.length === 0) {
    listEl.innerHTML = '<div class="p-6 text-center text-xs text-[var(--muted-foreground)]">No se encontraron códigos con ese filtro.</div>';
    return;
  }
  const kindPill = (k) => {
    if (k === 'password') return '<span class="pill pill-night">💻 Password</span>';
    if (k === 'mission') return '<span class="pill pill-accent">📖 Misión</span>';
    if (k === 'random') return '<span class="pill pill-warn">🎲 Cambia en libre</span>';
    return '<span class="pill pill-boost">✅ Fijo</span>';
  };
  listEl.innerHTML = filtered.map(c => `
    <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--card-border)] flex flex-wrap items-center justify-between gap-2.5 ${c.done ? 'opacity-70' : ''}">
      <div class="min-w-0 flex-1 space-y-0.5">
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="pill pill-muted">${esc(c.catGroup)}</span>
          ${kindPill(c.kind)}
          ${c.done ? '<span class="pill pill-boost">✓ Hecho</span>' : ''}
        </div>
        <div class="text-xs sm:text-sm font-bold leading-snug ${c.done ? 'line-through text-[var(--muted-foreground)]' : ''}">${esc(c.title)}</div>
        <div class="text-[11px] text-[var(--muted-foreground)] leading-snug">📍 ${esc(c.zone)}${c.subzone ? ` · ${esc(c.subzone)}` : ''}</div>
      </div>
      <div class="flex flex-wrap items-center gap-1.5 shrink-0">
        ${c.copyCode ? `
          <button type="button" data-code-copy="${esc(c.copyCode)}" title="Copiar código ${esc(c.copyCode)}"
            class="px-3 py-1.5 rounded-lg text-xs font-mono font-bold bg-[var(--card)] border border-[var(--primary)] text-[var(--foreground)] hover:bg-[var(--secondary)] cursor-pointer">
            📋 ${esc(c.displayCode)}
          </button>
        ` : `
          <span class="px-2.5 py-1.5 rounded-lg text-xs font-mono font-semibold bg-[var(--card)] border border-[var(--border)] text-[var(--muted-foreground)]">
            🎲 ${esc(c.displayCode)}
          </span>
        `}
        ${c.hasMapPin ? `
          <button type="button" data-code-focus="${esc(c.id)}" title="Ir a este pin en Mi Mapa HD"
            class="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[var(--card)] border border-[var(--border)] hover:bg-[var(--secondary)] cursor-pointer">
            🎯 Mapa
          </button>
        ` : ''}
        <button type="button" data-code-toggle="${esc(c.id)}" data-code-pin="${c.isCustomPin ? '1' : '0'}" title="${c.done ? 'Marcar pendiente' : 'Marcar usado'}"
          class="px-2 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border)] hover:bg-[var(--secondary)] cursor-pointer">
          ${c.done ? '↩️' : '✓'}
        </button>
      </div>
    </div>
  `).join('');

  listEl.querySelectorAll('[data-code-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const code = btn.dataset.codeCopy;
      try { await navigator.clipboard.writeText(code); showToast(`📋 Código ${code} copiado`); }
      catch (_) { showToast(`📋 Código: ${code}`); }
    });
  });
  listEl.querySelectorAll('[data-code-focus]').forEach(btn => {
    btn.addEventListener('click', () => {
      codesModal.classList.add('hidden');
      focusItemOnMap(btn.dataset.codeFocus);
    });
  });
  listEl.querySelectorAll('[data-code-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.codeToggle;
      const isPin = btn.dataset.codePin === '1';
      if (isPin) {
        const idx = (userState.customPins || []).findIndex(x => x.id === id);
        if (idx >= 0) {
          pushUndo();
          userState.customPins[idx].done = !userState.customPins[idx].done;
          persistState('✓ Estado del pin actualizado', { allowUndo: true });
        }
      } else if (id.startsWith('mf.')) {
        toggleMfPinDone(id.slice(3));
      } else {
        const cur = allCodes.find(x => x.id === id);
        setDone(id, !(cur && cur.done));
      }
      render();
      renderCodesModal();
    });
  });
}

function openCodesModal() {
  codesCatFilter = 'ALL';
  if (codesSearchInput) codesSearchInput.value = '';
  renderCodesModal();
  codesModal.classList.remove('hidden');
  if (codesSearchInput) setTimeout(() => codesSearchInput.focus(), 40);
}

bindBoth('btnOpenCodesModal', 'btnOpenCodesModalMobile', openCodesModal);
document.getElementById('btnCloseCodesModal').addEventListener('click', () => codesModal.classList.add('hidden'));
codesModal.addEventListener('click', (e) => { if (e.target === codesModal) codesModal.classList.add('hidden'); });
if (codesSearchInput) codesSearchInput.addEventListener('input', renderCodesModal);

// ========================================================================
// 12. CUSTOM MAP PIN MODAL (📌 PINES PROPIOS EN MI MAPA HD)
// ========================================================================
const customPinModal = document.getElementById('customPinModal');
function openCustomPinModal(gx, gy) {
  pendingPinCoords = { gx, gy };
  const badge = document.getElementById('cpCoordsBadge');
  if (badge) badge.textContent = `Coordenadas reales en Leonida · X: ${gx} m · Y: ${gy} m`;
  document.getElementById('cpTitle').value = '';
  document.getElementById('cpCode').value = '';
  document.getElementById('cpNote').value = '';
  customPinModal.classList.remove('hidden');
  setTimeout(() => document.getElementById('cpTitle').focus(), 40);
}
const closeCustomPinModal = () => {
  customPinModal.classList.add('hidden');
  pendingPinCoords = null;
};
document.getElementById('btnCloseCustomPinModal').addEventListener('click', closeCustomPinModal);
document.getElementById('btnCancelCustomPin').addEventListener('click', closeCustomPinModal);
customPinModal.addEventListener('click', (e) => { if (e.target === customPinModal) closeCustomPinModal(); });

document.getElementById('btnSaveCustomPin').addEventListener('click', () => {
  const title = document.getElementById('cpTitle').value.trim();
  if (!title) { showToast('Escribe un nombre para tu pin'); return; }
  if (!pendingPinCoords) return;
  const pin = {
    id: 'pin.' + Date.now(),
    title,
    code: document.getElementById('cpCode').value.trim(),
    note: document.getElementById('cpNote').value.trim(),
    gx: pendingPinCoords.gx,
    gy: pendingPinCoords.gy,
    done: false
  };
  pushUndo();
  if (!Array.isArray(userState.customPins)) userState.customPins = [];
  userState.customPins.unshift(pin);
  hdSelectedPinId = pin.id;
  setHdDropPinMode(false);
  closeCustomPinModal();
  persistState('📌 Pin propio guardado en Mi Mapa HD', { skipAchToast: true, allowUndo: true });
  render();
});

// ========================================================================
// 13. SOCIAL MODAL: VICE CITY SHARE CARD (PNG) & FRIEND COMPARATOR (🆚)
// ========================================================================
const socialModal = document.getElementById('socialModal');
const shareNickInput = document.getElementById('shareCardNick');
if (shareNickInput) {
  shareNickInput.value = safeGet('gtavi_panel_nickname', 'Jugador de Leonida');
}

function drawRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function renderShareCardCanvas() {
  const canvas = document.getElementById('shareCardCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const m = computeMetrics();
  const nick = (shareNickInput && shareNickInput.value.trim()) ? shareNickInput.value.trim() : 'Jugador de Leonida';
  const W = 1200, H = 630;

  // 1. Vice City Neon Dark Twilight Background
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, '#070b16');
  bgGrad.addColorStop(0.52, '#160d2d');
  bgGrad.addColorStop(1, '#09182c');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Ambient Pink & Cyan Radial Glows
  const glow1 = ctx.createRadialGradient(210, 120, 20, 210, 120, 420);
  glow1.addColorStop(0, 'rgba(236, 72, 153, 0.34)');
  glow1.addColorStop(1, 'rgba(236, 72, 153, 0)');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, W, H);

  const glow2 = ctx.createRadialGradient(1020, 520, 20, 1020, 520, 460);
  glow2.addColorStop(0, 'rgba(56, 189, 248, 0.28)');
  glow2.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, W, H);

  // Subtle Synthwave Grid at Bottom
  ctx.save();
  ctx.strokeStyle = 'rgba(236, 72, 153, 0.12)';
  ctx.lineWidth = 1;
  for (let y = 470; y <= H; y += 26) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  for (let x = -120; x <= W + 120; x += 75) {
    ctx.beginPath(); ctx.moveTo(W / 2 + (x - W / 2) * 0.45, 470); ctx.lineTo(x, H); ctx.stroke();
  }
  ctx.restore();

  // Outer Card Neon Frame
  drawRoundRect(ctx, 24, 24, W - 48, H - 48, 26);
  ctx.strokeStyle = 'rgba(236, 72, 153, 0.48)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Top Brand Header
  const badgeGrad = ctx.createLinearGradient(56, 52, 124, 120);
  badgeGrad.addColorStop(0, '#ec4899');
  badgeGrad.addColorStop(1, '#38bdf8');
  drawRoundRect(ctx, 56, 52, 66, 66, 16);
  ctx.fillStyle = badgeGrad;
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 32px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('VI', 89, 86);

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#f472b6';
  ctx.font = '700 15px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText('GRAND THEFT AUTO VI · PANEL TÁCTICO LEONIDA 100%', 140, 74);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 34px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(nick, 140, 113);

  // Right Top Gamerscore Pill
  drawRoundRect(ctx, W - 310, 56, 252, 58, 14);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#38bdf8';
  ctx.font = '700 13px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('LOGROS / GAMERSCORE', W - 290, 78);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 22px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(`${m.achG} / 1000G (${m.achDone}/55)`, W - 290, 104);

  // Left Panel: Big Circular 100% Gauge
  drawRoundRect(ctx, 56, 146, 385, 390, 22);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const cx = 248, cy = 305, rad = 112;
  const pctVal = Math.max(0, Math.min(100, Number(userState.officialPct) || m.estPct));
  ctx.beginPath();
  ctx.arc(cx, cy, rad, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
  ctx.lineWidth = 18;
  ctx.stroke();

  const ringGrad = ctx.createLinearGradient(cx - rad, cy - rad, cx + rad, cy + rad);
  ringGrad.addColorStop(0, '#ec4899');
  ringGrad.addColorStop(0.55, '#a855f7');
  ringGrad.addColorStop(1, '#38bdf8');
  ctx.beginPath();
  ctx.arc(cx, cy, rad, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * (pctVal / 100)));
  ctx.strokeStyle = ringGrad;
  ctx.lineWidth = 18;
  ctx.lineCap = 'round';
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 54px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(`${pctVal.toFixed(1)}%`, cx, cy + 12);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 15px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText('PROGRESO 100% OFICIAL', cx, cy + 44);

  // Sub-stats under gauge
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 16px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(`Checklist: ${m.c100Completed}/${m.c100Total} · Est. ${m.estPct}%`, cx, 472);
  ctx.fillStyle = '#f472b6';
  ctx.font = '600 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(`🥚 ${m.eggsDone}/${m.eggsTotal} Secretos · 🔫 ${m.weaponsDone}/${m.weaponsTotal} Armas · 🕹️ ${m.cheatsDone}/${m.cheatsTotal} Trucos`, cx, 504);

  // Right Panel: 6 Progress Bars Grid
  const bars = [
    { label: '🏆 Checklist 100% Oficial', cur: m.c100Completed, max: m.c100Total, txt: `${m.c100Completed} / ${m.c100Total}`, color: '#ec4899' },
    { label: '🚗 Lista de Randy (Coches)', cur: m.randyDone, max: m.randyTotal, txt: `${m.randyDone} / ${m.randyTotal}`, color: '#f43f5e' },
    { label: '🏠 Garajes + Murales 1010', cur: m.garagesDone + m.muralsDone, max: 23, txt: `${m.garagesDone}/18 · ${m.muralsDone}/5`, color: '#38bdf8' },
    { label: '🏦 Bancos, Cámaras y Bandas', cur: m.vaultsDone + m.banksDone + m.loansDone + m.gangEffective, max: 76, txt: `${m.banksDone}/22 · ${m.gangEffective}/39`, color: '#f59e0b' },
    { label: '🎯 Tiro (Oros) + Drones Top Fun', cur: m.rangeGoldsDone + m.dronesDone, max: 84, txt: `${m.rangeGoldsDone}/42 · ${m.dronesDone}/42`, color: '#a855f7' },
    { label: '🃏 Cartas (15) + Meditaciones (18)', cur: Math.min(15, m.cardSetsDone) + m.meditationsDone, max: 33, txt: `${m.cardSetsDone}/15 · ${m.meditationsDone}/18`, color: '#14b8a6' }
  ];

  ctx.textAlign = 'left';
  const rx = 466, rw = 678, rh = 56, gap = 11;
  bars.forEach((b, i) => {
    const y = 146 + i * (rh + gap);
    drawRoundRect(ctx, rx, y, rw, rh, 14);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.74)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = '#f1f5f9';
    ctx.font = '700 16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(b.label, rx + 18, y + 24);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '700 15px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(b.txt, rx + rw - 18, y + 24);
    ctx.textAlign = 'left';

    // Bar Track
    drawRoundRect(ctx, rx + 18, y + 35, rw - 36, 10, 5);
    ctx.fillStyle = 'rgba(148, 163, 184, 0.18)';
    ctx.fill();

    const ratio = b.max > 0 ? Math.min(1, b.cur / b.max) : 0;
    if (ratio > 0) {
      drawRoundRect(ctx, rx + 18, y + 35, Math.max(12, (rw - 36) * ratio), 10, 5);
      ctx.fillStyle = ratio >= 1 ? '#22c55e' : b.color;
      ctx.fill();
    }
  });

  // Footer
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 14px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textAlign = 'left';
  ctx.fillText('varokaballa.github.io/gta6-panel', 56, H - 46);
  ctx.textAlign = 'right';
  ctx.fillText(`Leonida Tactical Card · ${new Date().toLocaleDateString('es-ES')}`, W - 56, H - 46);
}

function parseFriendSaveInput(raw) {
  const s = String(raw || '').trim();
  if (!s) throw new Error('Vacío');
  // 1. Direct JSON object
  if (s.startsWith('{')) return normalizeState(JSON.parse(s));
  // 2. Full URL or #save=... string
  const idx = s.indexOf('#save=');
  let payload = idx >= 0 ? s.slice(idx + 6).trim() : s;
  const hashEnd = payload.indexOf(' ');
  if (hashEnd >= 0) payload = payload.slice(0, hashEnd);
  if (payload.includes('%')) {
    try { payload = decodeURIComponent(payload); } catch (_) {}
  }
  return normalizeState(decodeStateFromHash(payload));
}

function renderFriendComparison(friendState, friendName) {
  const box = document.getElementById('cmpResults');
  if (!box) return;
  const myM = computeMetrics(userState);
  const frM = computeMetrics(friendState);
  const fName = (friendName || '').trim() || 'Tu Amigo';

  const myItems = buildUnifiedItems(myM, userState).filter(i => i.tab !== 'custom_pin' && i.tab !== 'resumen');
  const frItems = buildUnifiedItems(frM, friendState).filter(i => i.tab !== 'custom_pin' && i.tab !== 'resumen');
  const myMap = new Map(myItems.map(i => [i.id, i]));
  const frMap = new Map(frItems.map(i => [i.id, i]));

  const friendOnly = frItems.filter(fi => fi.done && myMap.has(fi.id) && !myMap.get(fi.id).done);
  const myOnly = myItems.filter(mi => mi.done && frMap.has(mi.id) && !frMap.get(mi.id).done);

  const rows = [
    { lbl: '🏆 % En Juego', a: userState.officialPct, b: friendState.officialPct, aTxt: `${userState.officialPct}%`, bTxt: `${friendState.officialPct}%` },
    { lbl: '📊 100% Oficial (35)', a: myM.c100Completed, b: frM.c100Completed, aTxt: `${myM.c100Completed}/35`, bTxt: `${frM.c100Completed}/35` },
    { lbl: '🏅 Logros / G', a: myM.achG, b: frM.achG, aTxt: `${myM.achDone}/55 (${myM.achG}G)`, bTxt: `${frM.achDone}/55 (${frM.achG}G)` },
    { lbl: '🚗 Lista de Randy', a: myM.randyDone, b: frM.randyDone, aTxt: `${myM.randyDone}/${myM.randyTotal}`, bTxt: `${frM.randyDone}/${frM.randyTotal}` },
    { lbl: '🏠 Garajes + 1010', a: myM.garagesDone + myM.muralsDone, b: frM.garagesDone + frM.muralsDone, aTxt: `${myM.garagesDone}/18 · ${myM.muralsDone}/5`, bTxt: `${frM.garagesDone}/18 · ${frM.muralsDone}/5` },
    { lbl: '🏦 Bancos + Cámaras', a: myM.vaultsDone + myM.banksDone + myM.loansDone, b: frM.vaultsDone + frM.banksDone + frM.loansDone, aTxt: `${myM.banksDone}/22 · ${myM.vaultsDone}/8`, bTxt: `${frM.banksDone}/22 · ${frM.vaultsDone}/8` },
    { lbl: '🎯 Tiro + Drones', a: myM.rangeGoldsDone + myM.dronesDone, b: frM.rangeGoldsDone + frM.dronesDone, aTxt: `${myM.rangeGoldsDone}/42 · ${myM.dronesDone}/42`, bTxt: `${frM.rangeGoldsDone}/42 · ${frM.dronesDone}/42` },
    { lbl: '🃏 Cartas + Meditaciones', a: myM.cardSetsDone + myM.meditationsDone, b: frM.cardSetsDone + frM.meditationsDone, aTxt: `${myM.cardSetsDone}/15 · ${myM.meditationsDone}/18`, bTxt: `${frM.cardSetsDone}/15 · ${frM.meditationsDone}/18` },
    { lbl: '🔫 Armas + 🥚 Secretos', a: myM.weaponsDone + myM.eggsDone, b: frM.weaponsDone + frM.eggsDone, aTxt: `${myM.weaponsDone}/${myM.weaponsTotal} · ${myM.eggsDone}/${myM.eggsTotal}`, bTxt: `${frM.weaponsDone}/${frM.weaponsTotal} · ${frM.eggsDone}/${frM.eggsTotal}` }
  ];

  box.innerHTML = `
    <div class="rounded-xl bg-[var(--background)] border border-[var(--card-border)] overflow-hidden">
      <div class="grid grid-cols-3 gap-2 px-3 py-2 text-xs font-bold border-b border-[var(--border)] bg-[var(--secondary)]">
        <span>Categoría</span>
        <span class="text-center text-[var(--primary)]">🎮 Tú</span>
        <span class="text-center text-[var(--link)]">🤝 ${esc(fName)}</span>
      </div>
      <div class="divide-y divide-[var(--card-border)] text-xs">
        ${rows.map(r => `
          <div class="grid grid-cols-3 gap-2 px-3 py-1.5 items-center font-mono tabular-nums">
            <span class="font-sans font-medium truncate">${r.lbl}</span>
            <span class="text-center ${r.a > r.b ? 'text-[var(--success)] font-bold' : ''}">${r.a > r.b ? '👑 ' : ''}${r.aTxt}</span>
            <span class="text-center ${r.b > r.a ? 'text-[var(--success)] font-bold' : ''}">${r.b > r.a ? '👑 ' : ''}${r.bTxt}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
      <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--card-border)] space-y-2">
        <div class="font-bold text-[var(--warning)]">🔥 Lo que ${esc(fName)} encontró y te falta (${friendOnly.length})</div>
        ${friendOnly.length === 0 ? '<p class="text-[var(--muted-foreground)]">¡Nada! Tienes todo lo que tiene tu amigo.</p>' : `
          <div class="space-y-1.5 max-h-60 overflow-y-auto thin-scroll pr-1">
            ${friendOnly.slice(0, 40).map(item => `
              <div class="flex items-center justify-between gap-2 p-2 rounded-lg bg-[var(--card)] border border-[var(--card-border)]">
                <div class="min-w-0">
                  <div class="font-semibold truncate">${esc(item.title)}</div>
                  <div class="text-[11px] text-[var(--muted-foreground)] truncate">${esc(item.section)} · ${esc(item.zone)}</div>
                </div>
                ${canFocusItemOnMap(item) ? `
                  <button type="button" data-cmp-focus="${esc(item.id)}" class="shrink-0 px-2 py-1 rounded bg-[var(--secondary)] text-[11px] font-medium hover:opacity-85 cursor-pointer">
                    🎯 Mapa
                  </button>
                ` : ''}
              </div>
            `).join('')}
            ${friendOnly.length > 40 ? `<div class="text-[11px] text-[var(--muted-foreground)] text-center pt-1">… y ${friendOnly.length - 40} elementos más.</div>` : ''}
          </div>
        `}
      </div>

      <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--card-border)] space-y-2">
        <div class="font-bold text-[var(--success)]">👑 Ventaja tuya: tú lo tienes y ${esc(fName)} NO (${myOnly.length})</div>
        ${myOnly.length === 0 ? '<p class="text-[var(--muted-foreground)]">Aún no tienes elementos exclusivos frente a esta partida.</p>' : `
          <div class="space-y-1.5 max-h-60 overflow-y-auto thin-scroll pr-1">
            ${myOnly.slice(0, 40).map(item => `
              <div class="p-2 rounded-lg bg-[var(--card)] border border-[var(--card-border)]">
                <div class="font-semibold truncate">${esc(item.title)}</div>
                <div class="text-[11px] text-[var(--muted-foreground)] truncate">${esc(item.section)} · ${esc(item.zone)}</div>
              </div>
            `).join('')}
            ${myOnly.length > 40 ? `<div class="text-[11px] text-[var(--muted-foreground)] text-center pt-1">… y ${myOnly.length - 40} elementos más.</div>` : ''}
          </div>
        `}
      </div>
    </div>
  `;

  box.querySelectorAll('[data-cmp-focus]').forEach(btn => {
    btn.addEventListener('click', () => {
      socialModal.classList.add('hidden');
      focusItemOnMap(btn.dataset.cmpFocus);
    });
  });
}

function switchSocialTab(tab) {
  activeSocialTab = tab === 'compare' ? 'compare' : 'card';
  document.getElementById('socialTabCard').classList.toggle('hidden', activeSocialTab !== 'card');
  document.getElementById('socialTabCompare').classList.toggle('hidden', activeSocialTab !== 'compare');
  socialModal.querySelectorAll('[data-social-tab]').forEach(btn => {
    const on = btn.dataset.socialTab === activeSocialTab;
    btn.className = on
      ? 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] cursor-pointer'
      : 'px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--card)] border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer';
  });
  if (activeSocialTab === 'card') renderShareCardCanvas();
}

function openSocialModal(tab = 'card') {
  switchSocialTab(tab);
  socialModal.classList.remove('hidden');
}

bindBoth('btnOpenSocialModal', 'btnOpenSocialModalMobile', () => openSocialModal('card'));
const btnSocialFromSave = document.getElementById('btnOpenSocialFromSave');
if (btnSocialFromSave) {
  btnSocialFromSave.addEventListener('click', () => {
    saveModal.classList.add('hidden');
    openSocialModal('card');
  });
}
document.getElementById('btnCloseSocialModal').addEventListener('click', () => socialModal.classList.add('hidden'));
socialModal.addEventListener('click', (e) => { if (e.target === socialModal) socialModal.classList.add('hidden'); });
socialModal.querySelectorAll('[data-social-tab]').forEach(btn => {
  btn.addEventListener('click', () => switchSocialTab(btn.dataset.socialTab));
});

if (shareNickInput) {
  shareNickInput.addEventListener('input', () => {
    safeSet('gtavi_panel_nickname', shareNickInput.value);
    renderShareCardCanvas();
  });
}

document.getElementById('btnDownloadCardPng').addEventListener('click', () => {
  renderShareCardCanvas();
  const canvas = document.getElementById('shareCardCanvas');
  if (!canvas) return;
  const a = document.createElement('a');
  const dt = new Date().toISOString().slice(0, 10);
  a.download = `gtavi_tarjeta_progreso_${dt}.png`;
  a.href = canvas.toDataURL('image/png');
  a.click();
  showToast('📸 Tarjeta Vice City PNG descargada');
});

document.getElementById('btnCopyCardPng').addEventListener('click', () => {
  renderShareCardCanvas();
  const canvas = document.getElementById('shareCardCanvas');
  if (!canvas || !canvas.toBlob) { showToast('Usa Descargar PNG en este navegador'); return; }
  canvas.toBlob(async (blob) => {
    try {
      if (navigator.clipboard && window.ClipboardItem && blob) {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        showToast('📋 Tarjeta PNG copiada al portapapeles (pégala en WhatsApp/Discord)');
      } else {
        showToast('Usa "Descargar PNG" para guardar y enviar la tarjeta');
      }
    } catch (_) {
      showToast('Usa "Descargar PNG" para guardar y enviar la tarjeta');
    }
  }, 'image/png');
});

document.getElementById('btnRunCompare').addEventListener('click', () => {
  const raw = document.getElementById('cmpFriendInput').value;
  const name = document.getElementById('cmpFriendName').value;
  try {
    const friendState = parseFriendSaveInput(raw);
    renderFriendComparison(friendState, name);
    showToast('🆚 Comparación completada (tu partida está intacta)');
  } catch (_) {
    showToast('❌ Enlace #save=... o código JSON no válido');
  }
});

document.getElementById('btnCompareDemoPostgame').addEventListener('click', () => {
  const demo = cloneDefault('seed_varo');
  renderFriendComparison(demo, 'Post-Game (67,4%)');
  showToast('🆚 Comparado contra plantilla Post-Game (67,4%)');
});

// ========================================================================
// 14. ACCESSIBLE FONT SIZE SWITCHER (Normal +30 / Grande A+ / Compacto A-)
// ========================================================================
const FONT_MODES = [
  { id: 'normal', short: 'Aa', mobile: '🔤 Letra: Cómoda', toast: '🔤 Tamaño de letra: Cómoda (predeterminado)' },
  { id: 'large', short: 'A+', mobile: '🔤 Letra: Grande (A+)', toast: '🔤 Tamaño de letra: Grande (A+)' },
  { id: 'compact', short: 'A-', mobile: '🔤 Letra: Compacta', toast: '🔤 Tamaño de letra: Compacta (A-)' }
];
let fontSizeMode = safeGet('gtavi_panel_font_size', 'normal');
if (!FONT_MODES.some(f => f.id === fontSizeMode)) fontSizeMode = 'normal';

function applyFontSizeMode(mode, notify = false) {
  fontSizeMode = mode;
  const meta = FONT_MODES.find(f => f.id === mode) || FONT_MODES[0];
  if (mode === 'normal') document.documentElement.removeAttribute('data-font-size');
  else document.documentElement.setAttribute('data-font-size', mode);
  safeSet('gtavi_panel_font_size', mode);
  const bDesk = document.getElementById('btnFontSize');
  const bMob = document.getElementById('btnFontSizeMobile');
  if (bDesk) {
    bDesk.textContent = meta.short;
    bDesk.classList.toggle('border-[var(--primary)]', mode === 'large');
  }
  if (bMob) {
    bMob.textContent = meta.mobile;
    bMob.classList.toggle('is-on', mode === 'large');
  }
  if (notify) showToast(meta.toast);
}

const cycleFontSize = () => {
  const idx = FONT_MODES.findIndex(f => f.id === fontSizeMode);
  const next = FONT_MODES[(idx + 1) % FONT_MODES.length];
  applyFontSizeMode(next.id, true);
};
bindBoth('btnFontSize', 'btnFontSizeMobile', cycleFontSize);
applyFontSizeMode(fontSizeMode, false);

// ========================================================================
// 15. EMBEDDED FULLSCREEN VIDEO PLAYER (#videoModal) & MODO COPILOTO (#copilotModal)
// ========================================================================
function openVideoModal(url, title = 'Guía en Vídeo', badge = 'Guía YouTube') {
  exitNativeFullscreenIfNeeded();
  const modal = document.getElementById('videoModal');
  const iframe = document.getElementById('videoModalIframe');
  const titleEl = document.getElementById('videoModalTitle');
  const badgeEl = document.getElementById('videoModalBadge');
  const openYt = document.getElementById('btnVideoOpenYt');
  const searchYt = document.getElementById('btnVideoSearchYt');
  if (!modal || !iframe) return;

  const vid = extractYouTubeId(url);
  if (!vid) {
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
    return;
  }
  if (titleEl) titleEl.textContent = title;
  if (badgeEl) badgeEl.textContent = badge;
  if (openYt) openYt.href = `https://www.youtube.com/watch?v=${vid}`;
  if (searchYt) searchYt.href = `https://www.youtube.com/results?search_query=${encodeURIComponent('GTA 6 ' + title)}`;
  iframe.src = `https://www.youtube-nocookie.com/embed/${vid}?autoplay=1&rel=0&fs=1&modestbranding=1`;
  modal.classList.remove('hidden');
}

function closeVideoModal() {
  const modal = document.getElementById('videoModal');
  const iframe = document.getElementById('videoModalIframe');
  if (iframe) iframe.src = '';
  if (modal) modal.classList.add('hidden');
}

document.getElementById('btnCloseVideoModal').addEventListener('click', closeVideoModal);
document.getElementById('videoModal').addEventListener('click', (e) => {
  if (e.target.id === 'videoModal') closeVideoModal();
});
document.getElementById('btnVideoFullscreen').addEventListener('click', () => {
  const iframe = document.getElementById('videoModalIframe');
  if (!iframe) return;
  const req = iframe.requestFullscreen || iframe.webkitRequestFullscreen || iframe.mozRequestFullScreen || iframe.msRequestFullscreen;
  if (req) {
    try { req.call(iframe); } catch (_) { showToast('💡 Pulsa el icono [ ] de pantalla completa dentro del reproductor'); }
  } else {
    showToast('💡 Pulsa el icono [ ] de pantalla completa en la esquina del vídeo');
  }
});

function buildCopilotQueue(mode, explicitIds = null) {
  const m = computeMetrics();
  const all = buildUnifiedItems(m);
  if (explicitIds && explicitIds.length) {
    return explicitIds.filter(id => {
      const it = all.find(x => x.id === id);
      return it && !it.done;
    });
  }
  let pool = all.filter(it => !it.done && !it.hideOnMap && it.tab !== 'achievements' && it.tab !== 'custom_pin');
  if (mode === 'stats') {
    pool = pool.filter(it => it.id.startsWith('egg.') && (it.cat || '').includes('Mejoras Permanentes'));
  } else if (mode === 'night') {
    pool = pool.filter(it => isItemNight(it));
  } else if (mode === 'money') {
    pool = pool.filter(it => it.id.startsWith('vault.') || it.id.startsWith('bank.') || it.id.startsWith('randy.') || it.id.startsWith('money.'));
  } else if (mode === 'randy') {
    pool = pool.filter(it => it.tab === 'randy');
  } else if (mode === 'eggs') {
    pool = pool.filter(it => it.tab === 'easter_eggs');
  } else if (mode === 'weapons') {
    pool = pool.filter(it => it.tab === 'weapons');
  } else if (mode === 'hunting') {
    pool = pool.filter(it => it.tab === 'hunting');
  } else {
    // route: nearest-neighbor starting from current HD map camera, respecting ALL active map filters!
    refreshHdPinsData();
    const pendingPins = hdPinsData.filter(p =>
      !p.done
      && (mapCatFilter === 'ALL' || p.tab === mapCatFilter)
      && matchesZoneAndMacroFilter(p.zone)
      && (!nightOnly || isItemNight(p))
      && (!missableOnly || isItemMissable(p))
      && (!strict100Only || isItemStrict100(p))
      && (!statBoostOnly || isItemStatBoost(p))
    );
    if (pendingPins.length >= 2) {
      const r = computeHdRoute(pendingPins, pendingPins);
      if (r.ordered.length > 0) return r.ordered.map(x => x.id);
    }
    if (pendingPins.length === 1) return [pendingPins[0].id];
    const anyMapFilter = mapCatFilter !== 'ALL' || zoneFilter !== 'ALL' || macroRegionFilter !== 'ALL' || nightOnly || missableOnly || strict100Only || statBoostOnly;
    if (anyMapFilter) return [];
  }
  // Order remaining pool by proximity to camera when possible
  const withPos = pool.map(it => {
    const c = (typeof it.gx === 'number') ? [it.gx, it.gy] : resolveItemCoords(it)?.coords;
    return { it, c };
  });
  const out = [];
  let cx = hdCam.cx, cy = hdCam.cy;
  const rem = withPos.slice();
  while (rem.length > 0 && out.length < 25) {
    let bestI = 0, bestD = Infinity;
    for (let i = 0; i < rem.length; i++) {
      const d = rem[i].c ? Math.hypot(rem[i].c[0] - cx, rem[i].c[1] - cy) : 99999;
      if (d < bestD) { bestD = d; bestI = i; }
    }
    const pick = rem.splice(bestI, 1)[0];
    out.push(pick.it.id);
    if (pick.c) { cx = pick.c[0]; cy = pick.c[1]; }
  }
  return out;
}

function renderCopilotModal() {
  const body = document.getElementById('copilotBody');
  const pill = document.getElementById('copilotProgressPill');
  if (!body) return;

  document.querySelectorAll('[data-copilot-mode]').forEach(btn => {
    btn.classList.toggle('is-on', btn.dataset.copilotMode === copilotMode);
  });

  const m = computeMetrics();
  const all = buildUnifiedItems(m);
  // Drop already-completed items from queue dynamically
  copilotQueueIds = copilotQueueIds.filter(id => {
    const it = all.find(x => x.id === id);
    return it && !it.done;
  });
  if (copilotIdx >= copilotQueueIds.length) copilotIdx = 0;

  if (copilotQueueIds.length === 0) {
    if (pill) pill.textContent = '✓ Todo hecho';
    body.innerHTML = `
      <div class="p-6 text-center rounded-xl bg-[var(--background)] border border-[var(--success)]/50 space-y-2">
        <div class="text-2xl">🏆</div>
        <div class="text-base font-bold text-[var(--success)]">¡Todo completado en este modo!</div>
        <p class="text-xs text-[var(--muted-foreground)]">Elige otra categoría en la barra de arriba para seguir tu sesión.</p>
      </div>
    `;
    return;
  }

  const curId = copilotQueueIds[copilotIdx];
  const item = all.find(x => x.id === curId);
  if (!item) return;

  const nextItem = copilotQueueIds.length > 1 ? all.find(x => x.id === copilotQueueIds[(copilotIdx + 1) % copilotQueueIds.length]) : null;
  const vid = resolveItemVideo(item);
  const copyCode = extractCopyCode(item);
  const canMap = canFocusItemOnMap(item);

  if (pill) pill.textContent = `Parada ${copilotIdx + 1} / ${copilotQueueIds.length}`;

  body.innerHTML = `
    <div class="space-y-3">
      <div class="flex flex-wrap items-center gap-1.5">
        <span class="pill pill-accent">${esc(item.section)}</span>
        ${item.zone ? `<span class="pill pill-muted">📍 ${esc(item.zone)}</span>` : ''}
        ${item.time ? `<span class="pill pill-night">${esc(item.time)}</span>` : ''}
        ${isItemMissable(item) ? `<span class="pill pill-warn">⚠️ Perdible / 1 intento</span>` : ''}
      </div>

      <div>
        <h3 class="text-lg sm:text-xl font-bold leading-snug">${esc(item.title)}</h3>
        ${item.subzone ? `<p class="text-sm text-[var(--muted-foreground)] mt-1">${esc(item.subzone)}</p>` : ''}
      </div>

      ${copyCode ? `
        <div class="flex items-center justify-between gap-2 p-3 rounded-xl bg-[var(--background)] border border-[var(--primary)]/50">
          <div>
            <div class="text-[11px] text-[var(--muted-foreground)]">Código confirmado</div>
            <div class="text-lg font-mono font-black tracking-wider text-[var(--link)]">${esc(copyCode)}</div>
          </div>
          <button type="button" id="btnCopilotCopyCode" data-code="${esc(copyCode)}"
            class="px-3 py-2 rounded-lg text-xs font-semibold bg-[var(--card)] border border-[var(--border)] hover:bg-[var(--secondary)] cursor-pointer">
            📋 Copiar código
          </button>
        </div>
      ` : ''}

      ${item.guide ? `
        <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--card-border)] guide-text text-[var(--foreground)] max-h-60 overflow-y-auto thin-scroll">
          ${esc(item.guide)}
        </div>
      ` : ''}

      <!-- GIANT SOFA-FRIENDLY ACTION BUTTONS -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
        <button type="button" id="btnCopilotDoneNext"
          class="w-full py-3 px-4 rounded-xl text-sm font-bold bg-[#16a34a] text-white hover:opacity-90 cursor-pointer shadow-lg">
          ✓ Hecho → Siguiente parada
        </button>
        <button type="button" id="btnCopilotSkip"
          class="w-full py-3 px-4 rounded-xl text-sm font-semibold bg-[var(--background)] border border-[var(--border)] hover:bg-[var(--secondary)] cursor-pointer">
          ⏭️ Saltar por ahora
        </button>
      </div>

      <div class="flex flex-wrap items-center gap-2 pt-1">
        ${vid ? `
          <button type="button" id="btnCopilotVideo"
            class="flex-1 min-w-[160px] py-2 px-3 rounded-lg text-xs font-bold bg-[var(--background)] border border-[var(--warning)]/60 text-[var(--warning)] hover:bg-[var(--secondary)] cursor-pointer">
            ▶️ Ver vídeo (${esc(vid.lang || 'ES')}) · pantalla completa
          </button>
        ` : `
          <a href="${esc(youtubeSearchUrl(item.title))}" target="_blank" rel="noopener noreferrer"
            class="flex-1 min-w-[160px] text-center py-2 px-3 rounded-lg text-xs font-semibold bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--secondary)]">
            🔎 Buscar guía en español (YouTube) ↗
          </a>
        `}
        ${canMap ? `
          <button type="button" id="btnCopilotFocusMap"
            class="flex-1 min-w-[140px] py-2 px-3 rounded-lg text-xs font-bold bg-[var(--background)] border border-[var(--primary)]/60 text-[var(--primary)] hover:bg-[var(--secondary)] cursor-pointer">
            🎯 Ver exacto en Mi Mapa HD
          </button>
        ` : ''}
      </div>

      ${nextItem ? `
        <div class="p-2.5 rounded-lg bg-[var(--background)] border border-[var(--card-border)] text-xs text-[var(--muted-foreground)] flex items-center justify-between gap-2">
          <span class="truncate"><strong>Después:</strong> ${esc(nextItem.title)}</span>
          <span class="shrink-0 text-[11px]">${esc((nextItem.zone || '').replace('Vice City — ', 'VC · '))}</span>
        </div>
      ` : ''}
    </div>
  `;

  const bDone = document.getElementById('btnCopilotDoneNext');
  if (bDone) bDone.addEventListener('click', () => {
    if (item.isMulti) {
      closeCopilotModal();
      activeTab = item.tab;
      ensureTabGroupOpen(activeTab);
      if (item.linkFold) setFoldOpen(item.linkFold, true);
      safeSet('gtavi_panel_active_tab', activeTab);
      render();
      showToast('👉 Marca sus sub-pasos en esta sección');
      return;
    }
    if (item.isCustom) {
      const idx = userState.customTasks.findIndex(x => x.id === item.id);
      if (idx >= 0) {
        pushUndo();
        userState.customTasks[idx].done = true;
        recordSessionCompletion();
        persistState('✓ Objetivo completado', { allowUndo: true });
      }
    } else {
      setDone(item.id, true);
    }
    render();
    renderCopilotModal();
  });

  const bSkip = document.getElementById('btnCopilotSkip');
  if (bSkip) bSkip.addEventListener('click', () => {
    copilotIdx = (copilotIdx + 1) % Math.max(1, copilotQueueIds.length);
    renderCopilotModal();
  });

  const bVid = document.getElementById('btnCopilotVideo');
  if (bVid && vid) bVid.addEventListener('click', () => {
    openVideoModal(vid.url, item.title, vid.exact ? 'Vídeo específico' : vid.label);
  });

  const bMap = document.getElementById('btnCopilotFocusMap');
  if (bMap) bMap.addEventListener('click', () => {
    const modeLabels = {
      route: 'Ruta Cercana',
      stats: 'Atributos Perm.',
      night: 'Turno Noche',
      money: 'Dinero / Bancos',
      randy: 'Lista de Randy',
      eggs: 'Easter Eggs',
      weapons: 'Armas',
      hunting: 'Animales / Caza',
      custom_plan: 'Plan de Sesión'
    };
    const modeLabel = modeLabels[copilotMode] || 'Ruta Copiloto';
    const rotatedQueue = copilotQueueIds.slice(copilotIdx).concat(copilotQueueIds.slice(0, copilotIdx));
    const secPool = all.filter(x => !x.done && x.section === item.section && canFocusItemOnMap(x));
    const secPos = new Map();
    secPool.forEach(x => {
      const c = (typeof x.gx === 'number' && typeof x.gy === 'number') ? [x.gx, x.gy] : resolveItemCoords(x)?.coords;
      if (c) secPos.set(x.id, c);
    });
    const secOrdered = [item.id];
    let curCoord = secPos.get(item.id) || [hdCam.cx, hdCam.cy];
    const secRem = secPool.filter(x => x.id !== item.id);
    while (secRem.length > 0) {
      let bestI = 0, bestD = Infinity;
      for (let i = 0; i < secRem.length; i++) {
        const c = secPos.get(secRem[i].id);
        const d = c ? Math.hypot(c[0] - curCoord[0], c[1] - curCoord[1]) : 999999;
        if (d < bestD) { bestD = d; bestI = i; }
      }
      const pick = secRem.splice(bestI, 1)[0];
      secOrdered.push(pick.id);
      if (secPos.has(pick.id)) curCoord = secPos.get(pick.id);
    }
    closeCopilotModal();
    activateCopilotMapFocus(item.id, rotatedQueue, modeLabel, copilotMode, {
      sectionLabel: item.section,
      sectionIds: secOrdered
    });
  });

  const bCopy = document.getElementById('btnCopilotCopyCode');
  if (bCopy) bCopy.addEventListener('click', async () => {
    const c = bCopy.dataset.code;
    try { await navigator.clipboard.writeText(c); showToast(`📋 Código ${c} copiado`); }
    catch (_) { showToast(`📋 Código: ${c}`); }
  });
}

function openCopilotModal(mode = 'route', explicitIds = null) {
  exitNativeFullscreenIfNeeded();
  copilotMode = mode;
  copilotIdx = 0;
  copilotQueueIds = buildCopilotQueue(mode, explicitIds);
  renderCopilotModal();
  document.getElementById('copilotModal').classList.remove('hidden');
}

function closeCopilotModal() {
  document.getElementById('copilotModal').classList.add('hidden');
}

document.getElementById('btnCloseCopilotModal').addEventListener('click', closeCopilotModal);
document.getElementById('copilotModal').addEventListener('click', (e) => {
  if (e.target.id === 'copilotModal') closeCopilotModal();
});
document.querySelectorAll('[data-copilot-mode]').forEach(btn => {
  btn.addEventListener('click', () => {
    copilotMode = btn.dataset.copilotMode;
    copilotIdx = 0;
    copilotQueueIds = buildCopilotQueue(copilotMode);
    renderCopilotModal();
  });
});

// Image Lightbox Modal (MetaForge full-size artwork viewer)
function openImgLightbox(url, title = 'Vista previa', mfUrl = '') {
  exitNativeFullscreenIfNeeded();
  const modal = document.getElementById('imgLightboxModal');
  const img = document.getElementById('imgLightboxImg');
  const cap = document.getElementById('imgLightboxCaption');
  const ext = document.getElementById('imgLightboxExt');
  if (!modal || !img || !url) return;
  img.src = url;
  img.alt = title || 'Imagen';
  if (cap) cap.textContent = title || 'Vista previa';
  if (ext) {
    if (mfUrl) {
      ext.href = mfUrl;
      ext.classList.remove('hidden');
    } else {
      ext.href = url;
      ext.classList.remove('hidden');
    }
    ext.textContent = mfUrl ? '📸 Abrir ficha en MetaForge ↗' : 'Abrir imagen ↗';
  }
  modal.classList.remove('hidden');
}

function closeImgLightbox() {
  const modal = document.getElementById('imgLightboxModal');
  const img = document.getElementById('imgLightboxImg');
  if (modal) modal.classList.add('hidden');
  if (img) img.removeAttribute('src');
}

const btnCloseLb = document.getElementById('btnCloseImgLightbox');
if (btnCloseLb) btnCloseLb.addEventListener('click', closeImgLightbox);
const lbModalEl = document.getElementById('imgLightboxModal');
if (lbModalEl) lbModalEl.addEventListener('click', (e) => {
  if (e.target === lbModalEl) closeImgLightbox();
});

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-zoom-img]');
  if (!trigger) return;
  e.stopPropagation();
  const url = trigger.getAttribute('data-zoom-img');
  if (!url) return;
  openImgLightbox(
    url,
    trigger.getAttribute('data-zoom-title') || 'Imagen de MetaForge',
    trigger.getAttribute('data-zoom-mf') || ''
  );
});

// ========================================================================
// 15. TRADING CARD SET ALBUM MODAL (480 INDIVIDUAL CARDS)
// ========================================================================
let activeCardSetModalId = null;
let cardSetModalStatus = 'all';
let cardSetModalVariant = 'ALL';
let cardSetModalScope = 'ALL';
let cardSetModalSetFilter = 'ALL';
let cardSetModalQuery = '';
let cardSetModalBound = false;

function getCardVariantTone(variant) {
  const v = String(variant || '').trim().toLowerCase();
  if (!v || v === 'standard' || v === 'white') return '';
  if (v.includes('gold')) return 'tone-gold';
  if (v.includes('silver')) return 'tone-silver';
  if (v.includes('bronze')) return 'tone-bronze';
  if (v.includes('pink')) return 'tone-pink';
  if (v.includes('purple')) return 'tone-purple';
  if (v.includes('blue')) return 'tone-blue';
  if (v.includes('teal')) return 'tone-teal';
  if (v.includes('red') || v.includes('maroon')) return 'tone-red';
  if (v.includes('orange')) return 'tone-orange';
  if (v.includes('yellow')) return 'tone-yellow';
  if (v.includes('green')) return 'tone-green';
  return '';
}

function bindCardSetModalOnce() {
  if (cardSetModalBound) return;
  const modal = document.getElementById('cardSetModal');
  if (!modal) return;
  cardSetModalBound = true;

  const btnClose = document.getElementById('btnCloseCardSetModal');
  if (btnClose) btnClose.addEventListener('click', closeCardSetModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeCardSetModal();
  });

  const searchIn = document.getElementById('cardSetSearchInput');
  if (searchIn) {
    searchIn.addEventListener('input', () => {
      cardSetModalQuery = searchIn.value || '';
      renderCardSetModalBody(false);
    });
  }

  const btnMap = document.getElementById('btnCardSetViewMap');
  if (btnMap) {
    btnMap.addEventListener('click', () => {
      const sid = activeCardSetModalId;
      if (!sid) return;
      const isAll = sid === 'ALL_CARDS';
      const recOnly = cardSetModalScope === 'REC';
      closeCardSetModal();
      if (isAll) {
        if (typeof focusAllPendingCardsOnMap === 'function') focusAllPendingCardsOnMap(recOnly);
      } else {
        if (typeof focusCardSetOnMap === 'function') focusCardSetOnMap(sid);
      }
    });
  }

  const btnMarkAll = document.getElementById('btnCardSetMarkAll');
  if (btnMarkAll) {
    btnMarkAll.addEventListener('click', () => {
      if (!activeCardSetModalId || activeCardSetModalId === 'ALL_CARDS') return;
      setDone(activeCardSetModalId, true);
      render();
    });
  }

  const btnClearAll = document.getElementById('btnCardSetClearAll');
  if (btnClearAll) {
    btnClearAll.addEventListener('click', () => {
      if (!activeCardSetModalId || activeCardSetModalId === 'ALL_CARDS') return;
      setDone(activeCardSetModalId, false);
      render();
    });
  }

  const statusBar = document.getElementById('cardSetStatusBar');
  if (statusBar) {
    statusBar.addEventListener('click', (e) => {
      const b = e.target.closest('[data-cs-status]');
      if (!b) return;
      cardSetModalStatus = b.dataset.csStatus || 'all';
      renderCardSetModalBody(false);
    });
  }

  const variantBar = document.getElementById('cardSetVariantBar');
  if (variantBar) {
    variantBar.addEventListener('click', (e) => {
      const scopeBtn = e.target.closest('[data-cs-scope]');
      if (scopeBtn) {
        cardSetModalScope = scopeBtn.dataset.csScope === 'REC' ? 'REC' : 'ALL';
        cardSetModalSetFilter = 'ALL';
        renderCardSetModalBody(false);
        return;
      }
      const setBtn = e.target.closest('[data-cs-set]');
      if (setBtn) {
        cardSetModalSetFilter = setBtn.dataset.csSet || 'ALL';
        renderCardSetModalBody(false);
        return;
      }
      const b = e.target.closest('[data-cs-variant]');
      if (!b) return;
      cardSetModalVariant = b.dataset.csVariant || 'ALL';
      renderCardSetModalBody(false);
    });
  }

  const grid = document.getElementById('cardSetCardsGrid');
  if (grid) {
    grid.addEventListener('change', (e) => {
      const cb = e.target.closest('[data-card-toggle-hex]');
      if (!cb) return;
      const entry = typeof getCardByMfHex === 'function' ? getCardByMfHex(cb.dataset.cardToggleHex) : null;
      if (!entry) return;
      setCardEntryDone(entry, cb.checked);
      render();
    });
    grid.addEventListener('click', (e) => {
      const mapBtn = e.target.closest('[data-focus-card-pin]');
      if (!mapBtn) return;
      const hex = mapBtn.dataset.focusCardPin;
      const sid = mapBtn.dataset.cardSetId || activeCardSetModalId;
      closeCardSetModal();
      if (typeof focusCardSetOnMap === 'function' && sid && sid !== 'ALL_CARDS') {
        focusCardSetOnMap(sid, hex);
      } else {
        focusItemOnMap('mf.' + hex);
      }
    });
  }
}

function openCardSetModal(setId) {
  const cat = typeof getCardSetCatalog === 'function' ? getCardSetCatalog(setId) : null;
  const modal = document.getElementById('cardSetModal');
  if (!cat || !modal) return;
  bindCardSetModalOnce();
  if (activeCardSetModalId !== setId) {
    cardSetModalStatus = 'all';
    cardSetModalVariant = 'ALL';
    cardSetModalScope = 'ALL';
    cardSetModalSetFilter = 'ALL';
    cardSetModalQuery = '';
    const searchIn = document.getElementById('cardSetSearchInput');
    if (searchIn) searchIn.value = '';
  }
  activeCardSetModalId = setId;
  renderCardSetModalBody(false);
  modal.classList.remove('hidden');
}

function openAllPendingCardsModal(recOnly = false) {
  const modal = document.getElementById('cardSetModal');
  if (!modal) return;
  bindCardSetModalOnce();
  activeCardSetModalId = 'ALL_CARDS';
  cardSetModalStatus = 'pending';
  cardSetModalScope = recOnly ? 'REC' : 'ALL';
  cardSetModalSetFilter = 'ALL';
  cardSetModalVariant = 'ALL';
  cardSetModalQuery = '';
  const searchIn = document.getElementById('cardSetSearchInput');
  if (searchIn) searchIn.value = '';
  renderCardSetModalBody(false);
  modal.classList.remove('hidden');
}

function closeCardSetModal() {
  const modal = document.getElementById('cardSetModal');
  if (modal) modal.classList.add('hidden');
  activeCardSetModalId = null;
}

function refreshCardSetModalIfOpen() {
  const modal = document.getElementById('cardSetModal');
  if (!modal || modal.classList.contains('hidden') || !activeCardSetModalId) return;
  renderCardSetModalBody(true);
}

function renderCardSetModalBody(preserveScroll = false) {
  if (!activeCardSetModalId || typeof getCardSetCatalog !== 'function') return;
  const isAllMode = activeCardSetModalId === 'ALL_CARDS';
  const grid = document.getElementById('cardSetCardsGrid');
  const prevScroll = (preserveScroll && grid) ? grid.scrollTop : 0;

  const thumb = document.getElementById('cardSetModalThumb');
  const titleEl = document.getElementById('cardSetModalTitle');
  const badgesEl = document.getElementById('cardSetModalBadges');
  const counterEl = document.getElementById('cardSetModalCounter');
  const barEl = document.getElementById('cardSetModalProgressBar');
  const btnMap = document.getElementById('btnCardSetViewMap');
  const btnMarkAll = document.getElementById('btnCardSetMarkAll');
  const btnClearAll = document.getElementById('btnCardSetClearAll');
  const statusBar = document.getElementById('cardSetStatusBar');
  const variantBar = document.getElementById('cardSetVariantBar');

  let cardsPool = [];
  let doneCnt = 0;
  let totalCnt = 0;
  let emptySubject = '';

  if (isAllMode) {
    const allSets = (D && Array.isArray(D.CARD_SETS)) ? D.CARD_SETS : [];
    const poolSets = cardSetModalScope === 'REC' ? allSets.filter(cs => cs.recommended) : allSets;
    const m = computeMetrics();
    const remAll = Math.max(0, m.cardsTotalAll - m.cardsCollectedTotal);
    const remRec = Math.max(0, m.cardsTotalRec - m.cardsCollectedRec);
    const perSetMatchCount = new Map();

    for (const cs of poolSets) {
      const cat = getCardSetCatalog(cs.id);
      if (!cat) continue;
      let sc = 0;
      for (const c of cat.cards) {
        const d = isCardEntryDone(c, userState);
        if (d) doneCnt++;
        if (
          cardSetModalStatus === 'all'
          || (cardSetModalStatus === 'pending' && !d)
          || (cardSetModalStatus === 'done' && d)
        ) {
          sc++;
        }
        cardsPool.push(c);
      }
      perSetMatchCount.set(cs.id, sc);
    }
    totalCnt = cardsPool.length;
    const rem = Math.max(0, totalCnt - doneCnt);
    const pct = totalCnt > 0 ? Math.round((doneCnt / totalCnt) * 100) : 0;
    const isComplete = totalCnt > 0 && rem === 0;
    emptySubject = cardSetModalScope === 'REC' ? 'los 15 sets recomendados' : 'los 18 sets de cartas';

    if (thumb) thumb.classList.add('hidden');
    if (titleEl) {
      titleEl.textContent = cardSetModalScope === 'REC'
        ? `Cartas de los 15 Sets Recomendados (${totalCnt})`
        : `Todas las Cartas Coleccionables (${totalCnt})`;
    }
    if (badgesEl) {
      badgesEl.innerHTML = [
        `<span class="pill pill-accent font-mono">🃏 ${m.cardSetsDone}/15 sets para 100%</span>`,
        `<span class="pill pill-scope">📊 100% Con margen</span>`,
        `<span class="pill ${isComplete ? 'pill-done' : 'pill-warn'} font-mono">${isComplete ? '✓ Completado' : `⏳ ${rem} pendientes`}</span>`
      ].join('');
    }
    if (counterEl) {
      counterEl.textContent = `🃏 ${doneCnt}/${totalCnt} cartas (${pct}%) · ${rem > 0 ? `Faltan ${rem}` : '✓ Completado'}`;
    }
    if (barEl) {
      barEl.style.width = `${pct}%`;
      barEl.style.backgroundColor = `var(${isComplete ? '--success' : (doneCnt > 0 ? '--warning' : '--primary')})`;
    }
    if (btnMap) btnMap.textContent = `🎯 Ver pendientes en Mapa (${rem})`;
    if (btnMarkAll) btnMarkAll.classList.add('hidden');
    if (btnClearAll) btnClearAll.classList.add('hidden');

    if (statusBar) {
      const stOpts = [
        { id: 'all', label: `Todas (${totalCnt})` },
        { id: 'pending', label: `⏳ Faltan (${rem})` },
        { id: 'done', label: `✓ Tengo (${doneCnt})` }
      ];
      statusBar.innerHTML = stOpts.map(opt => {
        const on = cardSetModalStatus === opt.id;
        return `
          <button type="button" data-cs-status="${opt.id}"
            class="px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer transition ${
              on
                ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-transparent font-semibold'
                : 'bg-[var(--background)] text-[var(--muted-foreground)] border-[var(--border)] hover:text-[var(--foreground)]'
            }">${opt.label}</button>
        `;
      }).join('');
    }

    if (cardSetModalSetFilter !== 'ALL' && !poolSets.some(cs => cs.id === cardSetModalSetFilter)) {
      cardSetModalSetFilter = 'ALL';
    }
    if (variantBar) {
      variantBar.classList.remove('hidden');
      variantBar.classList.add('is-all-bar');
      const scopeChips = [
        { id: 'ALL', label: `🃏 Los 18 sets (${remAll} pend.)` },
        { id: 'REC', label: `⭐ Solo 15 rec. (${remRec} pend.)` }
      ].map(sp => {
        const on = cardSetModalScope === sp.id;
        return `
          <button type="button" data-cs-scope="${sp.id}"
            class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border cursor-pointer transition ${
              on
                ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-transparent'
                : 'bg-[var(--background)] border-[var(--border)] text-[var(--foreground)] hover:border-[var(--primary)]'
            }">${esc(sp.label)}</button>
        `;
      }).join('');

      const setChips = [
        `<button type="button" data-cs-set="ALL"
          class="px-2 py-0.5 rounded-full text-[11px] font-medium border cursor-pointer transition ${
            cardSetModalSetFilter === 'ALL'
              ? 'bg-[var(--primary)]/20 border-[var(--primary)] text-[var(--primary)] font-semibold'
              : 'bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
          }">Todos los sets</button>`
      ].concat(poolSets.map(cs => {
        const cnt = perSetMatchCount.get(cs.id) || 0;
        if (cnt === 0 && cardSetModalSetFilter !== cs.id) return '';
        const on = cardSetModalSetFilter === cs.id;
        return `
          <button type="button" data-cs-set="${esc(cs.id)}"
            class="px-2 py-0.5 rounded-full text-[11px] font-medium border cursor-pointer transition ${
              on
                ? 'bg-[var(--primary)]/20 border-[var(--primary)] text-[var(--primary)] font-semibold'
                : 'bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
            }">${esc(cs.title)} (${cnt})</button>
        `;
      })).join('');

      variantBar.innerHTML = scopeChips + setChips;
    }
  } else {
    const cat = getCardSetCatalog(activeCardSetModalId);
    if (!cat) return;
    const prog = getCardSetProgress(activeCardSetModalId, userState);
    doneCnt = prog.done;
    totalCnt = prog.total;
    const rem = Math.max(0, totalCnt - doneCnt);
    const pct = totalCnt > 0 ? Math.round((doneCnt / totalCnt) * 100) : 0;
    cardsPool = cat.cards;
    emptySubject = cat.set.title;

    if (thumb) {
      const vis = typeof getPanelItemVisual === 'function' ? getPanelItemVisual(activeCardSetModalId) : null;
      const coverUrl = (vis && vis.imgUrl) || (cat.cards[0] && cat.cards[0].imgUrl) || '';
      if (coverUrl) {
        thumb.src = coverUrl;
        thumb.alt = cat.set.title;
        thumb.classList.remove('hidden');
      } else {
        thumb.classList.add('hidden');
      }
    }
    if (titleEl) titleEl.textContent = `${cat.set.title} (${totalCnt} cartas)`;
    if (badgesEl) {
      badgesEl.innerHTML = [
        `<span class="pill ${cat.set.recommended ? 'pill-boost' : 'pill-muted'}">${cat.set.recommended ? '⭐ Recomendado 100%' : 'Opcional (36 cartas)'}</span>`,
        `<span class="pill pill-scope">📊 100% Con margen</span>`,
        `<span class="pill ${prog.setDone ? 'pill-done' : 'pill-warn'} font-mono">${prog.setDone ? '✓ Set completo' : `${rem} pendientes`}</span>`
      ].join('');
    }
    if (counterEl) {
      counterEl.textContent = `🃏 ${doneCnt}/${totalCnt} cartas (${pct}%) · ${rem > 0 ? `Faltan ${rem}` : '✓ Set completo'}`;
    }
    if (barEl) {
      barEl.style.width = `${pct}%`;
      barEl.style.backgroundColor = `var(${prog.setDone ? '--success' : (doneCnt > 0 ? '--warning' : '--primary')})`;
    }
    if (btnMap) btnMap.textContent = '🎯 Ver set en Mapa';
    if (btnMarkAll) {
      btnMarkAll.classList.remove('hidden');
      btnMarkAll.disabled = prog.setDone;
      btnMarkAll.classList.toggle('opacity-50', prog.setDone);
    }
    if (btnClearAll) {
      btnClearAll.classList.remove('hidden');
      btnClearAll.disabled = doneCnt === 0 && !prog.setDone;
      btnClearAll.classList.toggle('opacity-50', doneCnt === 0 && !prog.setDone);
    }

    if (statusBar) {
      const stOpts = [
        { id: 'all', label: `Todas (${totalCnt})` },
        { id: 'pending', label: `⏳ Faltan (${rem})` },
        { id: 'done', label: `✓ Tengo (${doneCnt})` }
      ];
      statusBar.innerHTML = stOpts.map(opt => {
        const on = cardSetModalStatus === opt.id;
        return `
          <button type="button" data-cs-status="${opt.id}"
            class="px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer transition ${
              on
                ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-transparent font-semibold'
                : 'bg-[var(--background)] text-[var(--muted-foreground)] border-[var(--border)] hover:text-[var(--foreground)]'
            }">${opt.label}</button>
        `;
      }).join('');
    }

    const variantSet = [];
    const variantCounts = new Map();
    for (const c of cat.cards) {
      if (!variantCounts.has(c.variant)) {
        variantSet.push(c.variant);
        variantCounts.set(c.variant, 0);
      }
      variantCounts.set(c.variant, variantCounts.get(c.variant) + 1);
    }
    variantSet.sort((a, b) => {
      const ai = CARD_VARIANT_ORDER.indexOf(a);
      const bi = CARD_VARIANT_ORDER.indexOf(b);
      const ao = ai >= 0 ? ai : 999;
      const bo = bi >= 0 ? bi : 999;
      if (ao !== bo) return ao - bo;
      return a.localeCompare(b, 'es', { sensitivity: 'base' });
    });
    if (cardSetModalVariant !== 'ALL' && !variantCounts.has(cardSetModalVariant)) {
      cardSetModalVariant = 'ALL';
    }

    if (variantBar) {
      variantBar.classList.remove('is-all-bar');
      if (variantSet.length > 1) {
        variantBar.classList.remove('hidden');
        const vOpts = [{ id: 'ALL', label: `Todas las variantes (${cat.cards.length})` }]
          .concat(variantSet.map(v => ({ id: v, label: `${v} (${variantCounts.get(v)})` })));
        variantBar.innerHTML = vOpts.map(vo => {
          const on = cardSetModalVariant === vo.id;
          return `
            <button type="button" data-cs-variant="${esc(vo.id)}"
              class="px-2 py-0.5 rounded-full text-[11px] font-medium border cursor-pointer transition ${
                on
                  ? 'bg-[var(--primary)]/20 border-[var(--primary)] text-[var(--primary)] font-semibold'
                  : 'bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
              }">${esc(vo.label)}</button>
          `;
        }).join('');
      } else {
        variantBar.innerHTML = '';
        variantBar.classList.add('hidden');
      }
    }
  }

  if (!grid) return;
  const q = cardSetModalQuery.trim().toLowerCase();
  const filtered = cardsPool.filter(c => {
    const done = isCardEntryDone(c, userState);
    if (cardSetModalStatus === 'pending' && done) return false;
    if (cardSetModalStatus === 'done' && !done) return false;
    if (isAllMode) {
      if (cardSetModalSetFilter !== 'ALL' && c.setId !== cardSetModalSetFilter) return false;
    } else if (cardSetModalVariant !== 'ALL' && c.variant !== cardSetModalVariant) {
      return false;
    }
    if (q) {
      const zone = typeof estimateZoneForCoords === 'function' ? estimateZoneForCoords(c.gx, c.gy) : '';
      const hay = `${c.title} ${c.name} ${c.variant} ${c.setTitle || ''} ${zone} ${c.desc || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (!filtered.length) {
    grid.innerHTML = `<div class="card-album-empty p-6 text-center rounded-xl bg-[var(--background)] border border-[var(--card-border)] text-xs text-[var(--muted-foreground)]">No hay cartas que coincidan con los filtros actuales en ${esc(emptySubject)}.</div>`;
  } else {
    grid.innerHTML = filtered.map(c => {
      const cDone = isCardEntryDone(c, userState);
      const zoneFull = typeof estimateZoneForCoords === 'function' ? estimateZoneForCoords(c.gx, c.gy) : 'Leonida';
      const zoneShort = zoneFull.replace('Vice City — ', 'VC · ').split('/')[0].trim();
      const mfUrl = typeof getMfMarkerUrl === 'function' ? getMfMarkerUrl(c.primaryHex) : '#';
      const toneCls = getCardVariantTone(c.variant);
      const chkId = `csCard_${c.primaryHex}`;
      return `
        <div class="card-album-row ${cDone ? 'is-done' : ''}" data-card-hex="${esc(c.primaryHex)}">
          <input id="${esc(chkId)}" type="checkbox" class="card-album-check" data-card-toggle-hex="${esc(c.primaryHex)}" ${cDone ? 'checked' : ''} aria-label="${esc(c.title)}" />
          ${c.imgUrl ? `
            <button type="button" class="card-album-thumb-btn" data-zoom-img="${esc(c.imgUrl)}" data-zoom-title="${esc(c.title)}" data-zoom-mf="${esc(mfUrl)}" title="Ampliar carta ${esc(c.title)}">
              <img src="${esc(c.imgUrl)}" alt="${esc(c.title)}" width="56" height="56" class="card-album-thumb" loading="lazy" decoding="async" referrerpolicy="no-referrer" crossorigin="anonymous" onerror="this.parentElement.remove()" />
            </button>
          ` : ''}
          <label for="${esc(chkId)}" class="min-w-0 flex-1 cursor-pointer space-y-0.5">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="text-[11px] font-mono text-[var(--muted-foreground)]">#${c.idx}</span>
              <span class="text-xs font-bold leading-snug ${cDone ? 'line-through text-[var(--muted-foreground)]' : 'text-[var(--foreground)]'}">${esc(c.name)}</span>
              <span class="card-variant-pill ${toneCls}">${esc(c.variant)}</span>
              ${isAllMode ? `<span class="pill pill-muted card-set-mini-pill" title="${esc(c.setTitle)}">${esc(c.setTitle)}</span>` : ''}
            </div>
            <div class="flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--muted-foreground)] leading-snug">
              <span>📍 ${esc(zoneShort)}</span>
              ${c.hexes.length > 1 ? `<span class="text-[var(--primary)] font-semibold">· ${c.hexes.length} ubicaciones</span>` : ''}
            </div>
          </label>
          <button type="button" data-focus-card-pin="${esc(c.primaryHex)}" data-card-set-id="${esc(c.setId)}"
            title="Ver ${esc(c.title)} en Mi Mapa HD"
            class="shrink-0 px-2 py-1 rounded-md text-[11px] font-semibold bg-[var(--card)] border border-[var(--primary)]/50 text-[var(--primary)] hover:bg-[var(--secondary)] cursor-pointer">
            🎯 Mapa
          </button>
        </div>
      `;
    }).join('');
  }

  if (preserveScroll) {
    grid.scrollTop = prevScroll;
  } else {
    grid.scrollTop = 0;
  }
}
