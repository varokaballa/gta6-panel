'use strict';

// ========================================================================
// 8. MAIN RENDER ORCHESTRATOR
// ========================================================================
let appMainEventsBound = false;
const pendingNotes = new Map();
let sessionTimerIntervalId = null;

function stopSessionTimerTicker() {
  if (sessionTimerIntervalId !== null) {
    clearInterval(sessionTimerIntervalId);
    sessionTimerIntervalId = null;
  }
}

function tickSessionTimer() {
  if (!sessionTimer.running) {
    stopSessionTimerTicker();
    return;
  }
  const elapsed = getSessionElapsedSec();
  const isOvertime = sessionTimer.durationSec > 0 && elapsed >= sessionTimer.durationSec;
  const clockEl = document.getElementById('sessionTimerClock');
  if (clockEl) {
    clockEl.textContent = formatSessionClock();
    clockEl.classList.toggle('is-overtime', isOvertime);
  }
  if (isOvertime && !sessionTimer.overtimeAlertShown) {
    sessionTimer.overtimeAlertShown = true;
    saveSessionTimerState();
    showToast(`⏱️ ¡Sesión completada! Has cerrado ${sessionTimer.doneInSession} objetivo(s) en esta tanda`);
  }
}

function ensureSessionTimerTicker() {
  if (!sessionTimer.running) {
    stopSessionTimerTicker();
    return;
  }
  if (sessionTimerIntervalId === null) {
    sessionTimerIntervalId = setInterval(tickSessionTimer, 1000);
  }
  tickSessionTimer();
}

function flushPendingNotes() {
  if (pendingNotes.size === 0) return;
  for (const [id, entry] of pendingNotes.entries()) {
    clearTimeout(entry.timer);
    setNote(id, entry.value);
  }
  pendingNotes.clear();
}

function render() {
  cardRenderMeta.clear();
  flushPendingNotes();
  const m = computeMetrics();
  renderTabs(m);
  updateSaveBadge();
  updateBackFromMapBtn();

  const main = document.getElementById('appMain');
  const useGlobalView = searchQuery.trim().length > 0
    || (activeTab === 'resumen' && (nightOnly || missableOnly || strict100Only || statBoostOnly || zoneFilter !== 'ALL' || macroRegionFilter !== 'ALL' || statusFilter !== 'all'));

  if (useGlobalView) {
    syncRealLeonidaMap(false);
    main.innerHTML = renderGlobalSearchResults(m);
    bindDynamicEvents(m);
    if (typeof refreshCardSetModalIfOpen === 'function') refreshCardSetModalIfOpen();
    return;
  }

  syncRealLeonidaMap(activeTab === 'zonas');

  let html = '';
  switch (activeTab) {
    case 'resumen': html = renderResumen(m); break;
    case 'zonas': html = renderZonasPlanner(m); break;
    case 'database': html = renderDatabase(m); break;
    case 'checklist100': html = renderChecklist100(m); break;
    case 'randy': html = renderRandy(m); break;
    case 'garages': html = renderGarages(m); break;
    case 'robberies': html = renderRobberies(m); break;
    case 'gangs': html = renderGangs(m); break;
    case 'ranges_drones': html = renderRangesDrones(m); break;
    case 'diving': html = renderDiving(m); break;
    case 'hunting': html = renderHunting(m); break;
    case 'collections': html = renderCollections(m); break;
    case 'vehicles': html = renderVehicles(m); break;
    case 'weapons': html = renderWeapons(m); break;
    case 'easter_eggs': html = renderEasterEggs(m); break;
    case 'style_money': html = renderStyleMoney(m); break;
    case 'guides': html = renderGuides(m); break;
    case 'cheats': html = renderCheats(m); break;
    case 'achievements': html = renderAchievements(m); break;
    default: html = renderResumen(m);
  }

  const secVideoBar = renderSectionVideoBar(activeTab);
  if (secVideoBar) {
    const firstClose = html.indexOf('</section>');
    if (firstClose !== -1) {
      html = html.slice(0, firstClose + 10) + secVideoBar + html.slice(firstClose + 10);
    } else {
      html = secVideoBar + html;
    }
  }

  const filtersBanner = renderActiveFiltersBanner();
  if (filtersBanner) html = filtersBanner + html;

  main.innerHTML = html;
  bindDynamicEvents(m);
  if (typeof refreshCardSetModalIfOpen === 'function') refreshCardSetModalIfOpen();
}

// ========================================================================
// 9. EVENT BINDINGS
// ========================================================================
function clearSearchInputs() {
  searchQuery = '';
  const gs = document.getElementById('globalSearch');
  const ms = document.getElementById('mobileSearch');
  const bc = document.getElementById('btnClearSearch');
  const bcm = document.getElementById('btnClearSearchMobile');
  if (gs) gs.value = '';
  if (ms) ms.value = '';
  if (bc) bc.classList.add('hidden');
  if (bcm) bcm.classList.add('hidden');
}

function handleJumpTabElement(el) {
  if (!el) return;
  const target = el.dataset.jumpTab;
  if (!target) return;
  const jumpFold = el.dataset.jumpFold || '';
  const jumpFocus = el.dataset.jumpFocus || '';
  if (target === 'zonas' && activeTab !== 'zonas') lastTabBeforeMap = activeTab;
  else if (target !== 'zonas') lastTabBeforeMap = null;
  activeTab = target;
  ensureTabGroupOpen(activeTab);
  safeSet('gtavi_panel_active_tab', activeTab);
  clearSearchInputs();
  if (jumpFold) {
    const exclusiveFolds = {
      robberies: ['robberies.vaults', 'robberies.banks22', 'robberies.loans'],
      collections: ['col.cards', 'col.meds', 'col.playlists'],
      ranges_drones: ['rd.ranges', 'rd.drones'],
      hunting: ['hunting.snapmatic', 'hunting.decks'],
      style_money: ['sm.money', 'sm.style']
    }[target];
    if (exclusiveFolds) {
      exclusiveFolds.forEach(k => setFoldOpen(k, k === jumpFold));
    } else {
      setFoldOpen(jumpFold, true);
    }
  }
  render();
  if (jumpFocus) {
    const cardEl = document.querySelector(`#appMain [data-card-id="${CSS.escape(jumpFocus)}"]`);
    if (cardEl) {
      const parentDet = cardEl.closest('details[data-fold-key]');
      if (parentDet && !parentDet.open) {
        parentDet.open = true;
        parentDet._prevOpen = true;
        if (parentDet.dataset.foldKey) setFoldOpen(parentDet.dataset.foldKey, true);
      }
      cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      cardEl.style.transition = 'box-shadow 0.25s ease';
      cardEl.style.boxShadow = '0 0 0 2px var(--primary), 0 0 18px color-mix(in srgb, var(--primary) 45%, transparent)';
      setTimeout(() => { cardEl.style.boxShadow = ''; }, 1800);
      return;
    }
  }
  if (jumpFold) {
    const det = document.querySelector(`#appMain details[data-fold-key="${CSS.escape(jumpFold)}"]`);
    if (det) { det.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function bindAppMainDelegationOnce() {
  if (appMainEventsBound) return;
  const main = document.getElementById('appMain');
  if (!main) return;
  appMainEventsBound = true;

  main.addEventListener('click', async (e) => {
    if (!e.target || !e.target.closest) return;

    const jumpEl = e.target.closest('[data-jump-tab]');
    if (jumpEl) {
      handleJumpTabElement(jumpEl);
      return;
    }

    const openFoldBtn = e.target.closest('[data-open-fold]');
    if (openFoldBtn) {
      const fk = openFoldBtn.dataset.openFold;
      const det = main.querySelector(`details[data-fold-key="${CSS.escape(fk)}"]`);
      if (det) {
        det.open = true;
        det._prevOpen = true;
        setFoldOpen(fk, true);
        det.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    const foldAllBtn = e.target.closest('[data-fold-all]');
    if (foldAllBtn) {
      const open = foldAllBtn.dataset.foldAll === 'open';
      main.querySelectorAll('details[data-fold-key]').forEach(det => {
        const k = det.dataset.foldKey;
        if (k && k.startsWith('vidbar.')) return;
        det.open = open;
        det._prevOpen = open;
        if (!searchQuery.trim() && k) setFoldOpen(k, open);
      });
      return;
    }

    const clearFilterBtn = e.target.closest('[data-clear-filter]');
    if (clearFilterBtn) {
      const kind = clearFilterBtn.dataset.clearFilter;
      if (kind === 'zone' || kind === 'all') zoneFilter = 'ALL';
      if (kind === 'macro' || kind === 'all') macroRegionFilter = 'ALL';
      if (kind === 'status' || kind === 'all') statusFilter = 'all';
      if (kind === 'night' || kind === 'all') nightOnly = false;
      if (kind === 'missable' || kind === 'all') missableOnly = false;
      if (kind === 'strict100' || kind === 'all') strict100Only = false;
      if (kind === 'statboost' || kind === 'all') statBoostOnly = false;
      pruneHiddenSelectedHdPin();
      render();
      return;
    }

    if (e.target.closest('[data-open-codes]')) {
      openCodesModal();
      return;
    }

    const socialBtn = e.target.closest('[data-open-social]');
    if (socialBtn) {
      openSocialModal(socialBtn.dataset.openSocial || 'card');
      return;
    }

    const videoBtn = e.target.closest('[data-open-video]');
    if (videoBtn) {
      openVideoModal(videoBtn.dataset.openVideo, videoBtn.dataset.videoTitle || 'Guía en vídeo', videoBtn.dataset.videoBadge || 'Guía YouTube');
      return;
    }

    const copilotBtn = e.target.closest('[data-open-copilot]');
    if (copilotBtn) {
      const mode = copilotBtn.dataset.openCopilot || 'route';
      const nbaId = copilotBtn.dataset.nbaId;
      if (nbaId) {
        const act = computeNextBestActions(computeMetrics()).find(a => a.id === nbaId);
        if (act && Array.isArray(act.stopIds) && act.stopIds.length) {
          openCopilotModal(mode, act.stopIds);
          return;
        }
      }
      openCopilotModal(mode);
      return;
    }

    const activateNightBtn = e.target.closest('[data-activate-night]');
    if (activateNightBtn) {
      nightOnly = true;
      if (statusFilter === 'done' || statusFilter === 'all') statusFilter = 'pending';
      pruneHiddenSelectedHdPin();
      render();
      showToast('🌙 Turno nocturno activado (22:00–04:00)');
      return;
    }

    const sessTimerBtn = e.target.closest('[data-session-timer]');
    if (sessTimerBtn) {
      const action = sessTimerBtn.dataset.sessionTimer;
      const nowMs = Date.now();
      if (action === 'toggle') {
        if (sessionTimer.running) {
          sessionTimer.elapsedBeforeStartSec = getSessionElapsedSec(nowMs);
          sessionTimer.running = false;
          sessionTimer.startedAtMs = null;
          saveSessionTimerState();
          stopSessionTimerTicker();
          updateSessionPaceUiInPlace();
          showToast(`⏸️ Cronómetro en pausa (${formatSessionClock()})`);
        } else {
          if (!Number.isFinite(sessionTimer.durationSec) || sessionTimer.durationSec <= 0) {
            sessionTimer.durationSec = sessionDurationMin * 60;
          }
          sessionTimer.startedAtMs = nowMs;
          sessionTimer.running = true;
          saveSessionTimerState();
          updateSessionPaceUiInPlace();
          ensureSessionTimerTicker();
          showToast('⏱️ Cronómetro de sesión iniciado');
        }
        return;
      }
      if (action === 'reset') {
        sessionTimer.running = false;
        sessionTimer.durationSec = sessionDurationMin * 60;
        sessionTimer.elapsedBeforeStartSec = 0;
        sessionTimer.startedAtMs = null;
        sessionTimer.doneInSession = 0;
        sessionTimer.overtimeAlertShown = false;
        saveSessionTimerState();
        stopSessionTimerTicker();
        updateSessionPaceUiInPlace();
        showToast('↺ Cronómetro de sesión reiniciado');
        return;
      }
    }

    const sessDurBtn = e.target.closest('[data-session-duration]');
    if (sessDurBtn) {
      const mins = Number(sessDurBtn.dataset.sessionDuration);
      if (mins === 30 || mins === 60 || mins === 120) {
        sessionDurationMin = mins;
        if (!sessionTimer.running && sessionTimer.elapsedBeforeStartSec === 0) {
          sessionTimer.durationSec = sessionDurationMin * 60;
          sessionTimer.overtimeAlertShown = false;
          saveSessionTimerState();
        }
        setFoldOpen('resumen.planner', true);
        render();
      }
      return;
    }

    const planModeBtn = e.target.closest('[data-plan-mode]');
    if (planModeBtn) {
      sessionPlanMode = planModeBtn.dataset.planMode;
      render();
      return;
    }

    const startPlanCopilotBtn = e.target.closest('[data-start-plan-copilot]');
    if (startPlanCopilotBtn) {
      const pm = startPlanCopilotBtn.dataset.startPlanCopilot;
      const plan = buildSessionPlan(computeMetrics(), pm, sessionDurationMin);
      openCopilotModal(pm === 'quick15' || pm === 'missable' || pm === 'speed100' ? 'custom_plan' : pm, plan.stops.map(s => s.id));
      return;
    }

    const startPlanMapBtn = e.target.closest('[data-start-plan-map]');
    if (startPlanMapBtn) {
      const plan = buildSessionPlan(computeMetrics(), sessionPlanMode, sessionDurationMin);
      const modeNames = {
        speed100: '100% Estricto',
        stats: 'Atributos Perm.',
        money: 'Dinero rápido',
        night: 'Turno Noche',
        quick15: 'Zona más densa',
        missable: 'Perdibles'
      };
      const planLabel = `${modeNames[sessionPlanMode] || 'Plan de Sesión'}${plan.regionLabel ? ' · ' + plan.regionLabel : ''}`;
      activateCopilotMapFocus(
        startPlanMapBtn.dataset.startPlanMap,
        plan.stops.map(s => s.id),
        planLabel,
        sessionPlanMode
      );
      return;
    }

    const nbaMapBtn = e.target.closest('[data-nba-map]');
    if (nbaMapBtn) {
      const actId = nbaMapBtn.dataset.nbaMap;
      const act = computeNextBestActions(computeMetrics()).find(a => a.id === actId);
      if (act) {
        const stopList = (Array.isArray(act.stopIds) && act.stopIds.length)
          ? act.stopIds
          : (act.focusId ? [act.focusId] : []);
        activateCopilotMapFocus(
          act.focusId || stopList[0] || '',
          stopList,
          act.title,
          act.copilotMode || 'route'
        );
      }
      return;
    }

    const jumpMacroBtn = e.target.closest('[data-jump-macro]');
    if (jumpMacroBtn) {
      clearHdCopilotFocus(false);
      const id = jumpMacroBtn.dataset.jumpMacro;
      const mr = getMacroRegionById(id);
      if (activeTab !== 'zonas') lastTabBeforeMap = activeTab;
      activeTab = 'zonas';
      ensureTabGroupOpen('zonas');
      safeSet('gtavi_panel_active_tab', 'zonas');
      clearSearchInputs();
      zoneFilter = 'ALL';
      macroRegionFilter = mr ? id : 'ALL';
      if (mr && mr.cam) {
        hdCam.cx = mr.cam.cx; hdCam.cy = mr.cam.cy; hdCam.z = mr.cam.z;
      } else {
        hdCam.cx = HD_JUMPS.all.cx; hdCam.cy = HD_JUMPS.all.cy; hdCam.z = HD_JUMPS.all.z;
      }
      pruneHiddenSelectedHdPin();
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (mr) showToast(`🗾 Macro-región: ${mr.label}`);
      return;
    }

    const pickMacroBtn = e.target.closest('[data-pick-macro]');
    if (pickMacroBtn) {
      clearHdCopilotFocus(false);
      const id = pickMacroBtn.dataset.pickMacro;
      macroRegionFilter = (id !== 'ALL' && macroRegionFilter === id) ? 'ALL' : id;
      zoneFilter = 'ALL';
      if (macroRegionFilter === 'ALL') {
        hdCam.cx = HD_JUMPS.all.cx; hdCam.cy = HD_JUMPS.all.cy; hdCam.z = HD_JUMPS.all.z;
        showToast('🗾 Filtro de macro-región limpiado (todo Leonida)');
      } else {
        const mr = getMacroRegionById(macroRegionFilter);
        if (mr && mr.cam) {
          hdCam.cx = mr.cam.cx; hdCam.cy = mr.cam.cy; hdCam.z = mr.cam.z;
        }
        showToast(`🗾 Filtrado por ${mr ? mr.label : macroRegionFilter} · Pulsa ✕ arriba para ver todo`);
      }
      if (activeTab === 'resumen') {
        lastTabBeforeMap = 'resumen';
        activeTab = 'zonas';
        ensureTabGroupOpen('zonas');
        safeSet('gtavi_panel_active_tab', activeTab);
      }
      pruneHiddenSelectedHdPin();
      render();
      return;
    }

    if (e.target.closest('#btnResetMapFilters')) {
      clearHdCopilotFocus(true);
      zoneFilter = 'ALL';
      macroRegionFilter = 'ALL';
      hdCam.cx = HD_JUMPS.all.cx; hdCam.cy = HD_JUMPS.all.cy; hdCam.z = HD_JUMPS.all.z;
      pruneHiddenSelectedHdPin();
      render();
      showToast('📍 Filtros de mapa limpiados (todo Leonida)');
      return;
    }

    const pickZoneBtn = e.target.closest('[data-pick-zone]');
    if (pickZoneBtn) {
      clearHdCopilotFocus(false);
      zoneFilter = pickZoneBtn.dataset.pickZone;
      macroRegionFilter = 'ALL';
      if (zoneFilter === 'ALL') {
        hdCam.cx = HD_JUMPS.all.cx; hdCam.cy = HD_JUMPS.all.cy; hdCam.z = HD_JUMPS.all.z;
        showToast('📍 Filtro de zona limpiado (todo Leonida)');
      } else {
        if (ZONE_COORDS[zoneFilter]) {
          hdCam.cx = ZONE_COORDS[zoneFilter][0];
          hdCam.cy = ZONE_COORDS[zoneFilter][1];
          hdCam.z = zoneFilter.startsWith('Vice City') ? 2.6 : 2.1;
        }
        showToast(`📍 Filtrado por ${zoneFilter} · Pulsa ✕ arriba para ver todo`);
      }
      if (activeTab === 'resumen') {
        lastTabBeforeMap = 'resumen';
        activeTab = 'zonas';
        ensureTabGroupOpen('zonas');
        safeSet('gtavi_panel_active_tab', activeTab);
      }
      pruneHiddenSelectedHdPin();
      render();
      return;
    }

    const focusMapBtn = e.target.closest('[data-focus-map]');
    if (focusMapBtn) {
      focusItemOnMap(focusMapBtn.dataset.focusMap);
      return;
    }

    const mapCatBtn = e.target.closest('[data-map-cat]');
    if (mapCatBtn) {
      const cid = mapCatBtn.dataset.mapCat;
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
      return;
    }

    const cheatFilterBtn = e.target.closest('[data-cheat-filter]');
    if (cheatFilterBtn) {
      cheatFilter = cheatFilterBtn.dataset.cheatFilter;
      render();
      return;
    }

    const colCardFilterBtn = e.target.closest('[data-col-card-filter]');
    if (colCardFilterBtn) {
      colCardFilter = colCardFilterBtn.dataset.colCardFilter;
      render();
      return;
    }

    const decBtn = e.target.closest('[data-counter-dec]');
    if (decBtn) {
      const id = decBtn.dataset.counterDec;
      const step = Number(decBtn.dataset.step) || 1;
      const max = Number(decBtn.dataset.max) || 999999;
      const inp = main.querySelector(`[data-counter-input="${CSS.escape(id)}"]`);
      const parsed = inp ? parseFloat(String(inp.value).replace(',', '.')) : getCounter(id, 0);
      const cur = Number.isFinite(parsed) ? parsed : 0;
      if (cur <= 0) return;
      const nextVal = Math.max(0, Math.min(max, cur - step));
      setCounter(id, nextVal, 0, max);
      render();
      return;
    }

    const incBtn = e.target.closest('[data-counter-inc]');
    if (incBtn) {
      const id = incBtn.dataset.counterInc;
      const step = Number(incBtn.dataset.step) || 1;
      const max = Number(incBtn.dataset.max) || 999999;
      const inp = main.querySelector(`[data-counter-input="${CSS.escape(id)}"]`);
      const parsed = inp ? parseFloat(String(inp.value).replace(',', '.')) : getCounter(id, 0);
      const cur = Number.isFinite(parsed) ? parsed : 0;
      if (cur >= max) return;
      const nextVal = Math.max(0, Math.min(max, cur + step));
      setCounter(id, nextVal, 0, max);
      render();
      return;
    }

    const setBtn = e.target.closest('[data-counter-set]');
    if (setBtn) {
      setCounter(
        setBtn.dataset.counterSet,
        Number(setBtn.dataset.val),
        0,
        Number(setBtn.dataset.max || setBtn.dataset.val),
        '✓ Requisito marcado al máximo'
      );
      render();
      return;
    }

    const revealBtn = e.target.closest('[data-reveal-spoiler]');
    if (revealBtn) {
      revealedSpoilers.add(revealBtn.dataset.revealSpoiler);
      render();
      return;
    }

    const copyBtn = e.target.closest('[data-copy-code]');
    if (copyBtn) {
      const code = copyBtn.dataset.copyCode;
      try {
        await navigator.clipboard.writeText(code);
        showToast(`📋 Código ${code} copiado al portapapeles`);
      } catch (_) {
        showToast(`📋 Código: ${code}`);
      }
      return;
    }

    const delCustomBtn = e.target.closest('[data-delete-custom]');
    if (delCustomBtn) {
      const id = delCustomBtn.dataset.deleteCustom;
      pushUndo();
      userState.customTasks = userState.customTasks.filter(x => x.id !== id);
      persistState('🗑️ Objetivo personalizado eliminado', { allowUndo: true });
      render();
      return;
    }

    if (e.target.closest('#btnResetFiltersInline')) {
      clearSearchInputs();
      zoneFilter = 'ALL';
      macroRegionFilter = 'ALL';
      statusFilter = 'all';
      nightOnly = false;
      missableOnly = false;
      strict100Only = false;
      statBoostOnly = false;
      pruneHiddenSelectedHdPin();
      render();
      return;
    }

    const guideBtn = e.target.closest('[data-toggle-guide]');
    if (guideBtn && !e.target.closest('a, input, textarea, select')) {
      const id = guideBtn.dataset.toggleGuide;
      if (expandAllGuides) {
        if (collapsedCards.has(id)) collapsedCards.delete(id);
        else collapsedCards.add(id);
      } else {
        if (expandedCards.has(id)) expandedCards.delete(id);
        else expandedCards.add(id);
      }
      const nowOpen = expandAllGuides ? !collapsedCards.has(id) : expandedCards.has(id);
      if (!nowOpen && pendingNotes.has(id)) {
        const pending = pendingNotes.get(id);
        clearTimeout(pending.timer);
        pendingNotes.delete(id);
        setNote(id, pending.value);
      }
      const slots = main.querySelectorAll(`[data-guide-slot="${CSS.escape(id)}"]`);
      const meta = cardRenderMeta.get(id);
      if (slots.length > 0 && meta) {
        const bodyHtml = nowOpen ? renderCardGuideBody(id, meta) : '';
        slots.forEach(slot => { slot.innerHTML = bodyHtml; });
        main.querySelectorAll(`button[data-toggle-guide="${CSS.escape(id)}"]`).forEach(btn => {
          btn.setAttribute('aria-expanded', nowOpen ? 'true' : 'false');
        });
        main.querySelectorAll(`[data-guide-toggle-label="${CSS.escape(id)}"]`).forEach(lbl => {
          lbl.textContent = nowOpen ? '▾ Ocultar guía' : '▸ Guía y nota';
        });
      } else {
        const sy = window.scrollY;
        render();
        window.scrollTo(0, sy);
      }
    }
  });

  main.addEventListener('change', (e) => {
    if (!e.target || !e.target.closest) return;

    const cb = e.target.closest('[data-toggle-id]');
    if (cb) {
      const id = cb.dataset.toggleId;
      if (cb.dataset.isCustom === '1') {
        const idx = userState.customTasks.findIndex(x => x.id === id);
        if (idx >= 0) {
          pushUndo();
          userState.customTasks[idx].done = cb.checked;
          if (cb.checked === true) recordSessionCompletion();
          persistState(cb.checked ? '✓ Objetivo completado' : 'Objetivo marcado como pendiente', { allowUndo: true });
        }
      } else {
        setDone(id, cb.checked);
      }
      render();
      return;
    }

    const subCb = e.target.closest('[data-subtoggle-id]');
    if (subCb) {
      setSubDone(subCb.dataset.subtoggleId, subCb.checked);
      render();
      return;
    }

    const cntInp = e.target.closest('[data-counter-input]');
    if (cntInp) {
      const id = cntInp.dataset.counterInput;
      const max = Number(cntInp.dataset.max) || 999999;
      setCounter(id, cntInp.value, 0, max, '✓ Contador actualizado y guardado');
      render();
    }
  });

  main.addEventListener('input', (e) => {
    const ta = e.target.closest && e.target.closest('[data-note-id]');
    if (!ta) return;
    const id = ta.dataset.noteId;
    const prev = pendingNotes.get(id);
    if (prev) clearTimeout(prev.timer);
    const value = ta.value;
    const timer = setTimeout(() => {
      pendingNotes.delete(id);
      setNote(id, value);
    }, 350);
    pendingNotes.set(id, { timer, value });
  });

  main.addEventListener('focusout', (e) => {
    const ta = e.target.closest && e.target.closest('[data-note-id]');
    if (!ta) return;
    const id = ta.dataset.noteId;
    const pending = pendingNotes.get(id);
    if (pending) {
      clearTimeout(pending.timer);
      pendingNotes.delete(id);
    }
    if (pending || ta.value !== getNote(id)) {
      setNote(id, ta.value);
    }
  });
}

function bindDynamicEvents(m) {
  bindAppMainDelegationOnce();

  // Persist collapsible <details class="ux-fold"> state (toggle does NOT bubble; guard against synthetic initial toggle!)
  document.querySelectorAll('#appMain details[data-fold-key]').forEach(det => {
    det._prevOpen = det.open;
    det.addEventListener('toggle', () => {
      if (det.open === det._prevOpen) return;
      det._prevOpen = det.open;
      if (!searchQuery.trim()) {
        setFoldOpen(det.dataset.foldKey, det.open);
      }
    });
  });

  if (activeTab === 'database') bindDatabaseEvents();
}

// ========================================================================
// 10. STATIC CONTROLS, TACTICAL FILTERS, SHORTCUTS, MODALS & HASH SYNC
// ========================================================================
function syncAllOfficialPctInputs() {
  document.querySelectorAll('[data-official-pct-input]').forEach(el => {
    el.value = String(userState.officialPct);
  });
}

function commitOfficialPctValue(rawVal) {
  const cleaned = String(rawVal ?? '').replace(',', '.').trim();
  const parsed = cleaned === '' ? NaN : parseFloat(cleaned);
  const clamped = Number.isFinite(parsed)
    ? Math.max(0, Math.min(100, parsed))
    : (Number(userState.officialPct) || 0);
  const rounded = Math.round(clamped * 10) / 10;
  if (rounded === userState.officialPct) {
    syncAllOfficialPctInputs();
    return;
  }
  pushUndo();
  userState.officialPct = rounded;
  persistState(`✓ Porcentaje actualizado a ${userState.officialPct}%`, { allowUndo: true, skipAchToast: true });
  render();
}

function syncOfficialPctToEstimated() {
  const m = computeMetrics();
  if (m.estPct === userState.officialPct) {
    syncAllOfficialPctInputs();
    showToast(`✓ Tu % en juego ya coincide con el estimado (${m.estPct}%)`);
    return;
  }
  pushUndo();
  userState.officialPct = m.estPct;
  persistState(`✓ % En juego sincronizado al estimado (${m.estPct}%)`, { allowUndo: true, skipAchToast: true });
  render();
}

document.addEventListener('change', (e) => {
  const inp = e.target.closest && e.target.closest('[data-official-pct-input]');
  if (!inp) return;
  commitOfficialPctValue(inp.value);
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  const inp = e.target.closest && e.target.closest('[data-official-pct-input]');
  if (!inp) return;
  e.preventDefault();
  commitOfficialPctValue(inp.value);
  inp.blur();
});

document.addEventListener('click', (e) => {
  const btn = e.target.closest && e.target.closest('[data-sync-est-pct]');
  if (btn) {
    syncOfficialPctToEstimated();
    return;
  }
  const focusAchBtn = e.target.closest && e.target.closest('[data-focus-ach]');
  if (focusAchBtn) {
    focusAchievementOnMap(focusAchBtn.dataset.focusAch);
    return;
  }
  const focusAchSubBtn = e.target.closest && e.target.closest('[data-focus-ach-sub]');
  if (focusAchSubBtn) {
    const [achId, sid, focusHex] = (focusAchSubBtn.dataset.focusAchSub || '').split(':::');
    if (achId && sid && typeof focusAchSubOnMap === 'function') {
      focusAchSubOnMap(achId, sid, focusHex || null);
    }
    return;
  }
  const toggleAchBtn = e.target.closest && e.target.closest('[data-toggle-ach]');
  if (toggleAchBtn) {
    const achId = toggleAchBtn.dataset.toggleAch;
    const m = computeMetrics();
    const curDone = !!(m.achEffectiveMap[achId] && m.achEffectiveMap[achId].done);
    setDone(achId, !curDone);
    render();
    return;
  }
  const toggleAchSubBtn = e.target.closest && e.target.closest('[data-toggle-ach-sub]');
  if (toggleAchSubBtn) {
    const sid = toggleAchSubBtn.dataset.toggleAchSub;
    const sub = typeof ACH_SUB_MAP_TARGETS !== 'undefined' ? ACH_SUB_MAP_TARGETS.get(sid) : null;
    const defDone = Boolean(sub && sub.item && sub.item.defaultDone);
    setSubDone(sid, !isSubDone(sid, defDone));
    render();
    return;
  }
  const toggleAchStepBtn = e.target.closest && e.target.closest('[data-toggle-ach-step]');
  if (toggleAchStepBtn) {
    const sid = toggleAchStepBtn.dataset.toggleAchStep;
    if (expandedAchSteps.has(sid)) expandedAchSteps.delete(sid);
    else expandedAchSteps.add(sid);
    render();
    return;
  }
  const toggleAllAchStepsBtn = e.target.closest && e.target.closest('[data-toggle-all-ach-steps]');
  if (toggleAllAchStepsBtn) {
    const achId = toggleAllAchStepsBtn.dataset.toggleAllAchSteps;
    const achObj = (D.ACHIEVEMENTS || []).find(x => x.id === achId);
    if (achObj && Array.isArray(achObj.checklist)) {
      const sids = achObj.checklist.filter(it => Array.isArray(it.steps) && it.steps.length).map(it => it.sid);
      const anyClosed = sids.some(s => !expandedAchSteps.has(s));
      sids.forEach(s => { if (anyClosed) expandedAchSteps.add(s); else expandedAchSteps.delete(s); });
      render();
    }
    return;
  }
  const jumpAchBtn = e.target.closest && e.target.closest('[data-jump-ach]');
  if (jumpAchBtn) {
    const achId = jumpAchBtn.dataset.jumpAch;
    lastTabBeforeMap = null;
    hdActiveAchievementId = null;
    hdActiveAchSubId = null;
    hdActiveCardSetId = null;
    activeTab = 'achievements';
    ensureTabGroupOpen('achievements');
    safeSet('gtavi_panel_active_tab', 'achievements');
    clearSearchInputs();
    render();
    const cardEl = document.querySelector(`#appMain [data-card-id="${CSS.escape(achId)}"]`);
    if (cardEl) {
      const parentDet = cardEl.closest('details[data-fold-key]');
      if (parentDet && !parentDet.open) {
        parentDet.open = true;
        parentDet._prevOpen = true;
        if (parentDet.dataset.foldKey) setFoldOpen(parentDet.dataset.foldKey, true);
      }
      cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      cardEl.style.transition = 'box-shadow 0.25s ease';
      cardEl.style.boxShadow = '0 0 0 2px #f59e0b, 0 0 24px rgba(245, 158, 11, 0.35)';
      setTimeout(() => { cardEl.style.boxShadow = ''; }, 1800);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return;
  }
  const openCardSetBtn = e.target.closest && e.target.closest('[data-open-card-set]');
  if (openCardSetBtn) {
    if (typeof openCardSetModal === 'function') {
      openCardSetModal(openCardSetBtn.dataset.openCardSet);
    }
    return;
  }
  const focusCardSetBtn = e.target.closest && e.target.closest('[data-focus-card-set]');
  if (focusCardSetBtn) {
    if (typeof focusCardSetOnMap === 'function') {
      focusCardSetOnMap(focusCardSetBtn.dataset.focusCardSet);
    }
    return;
  }
  const openAllPendingBtn = e.target.closest && e.target.closest('[data-open-all-pending-cards]');
  if (openAllPendingBtn) {
    if (typeof openAllPendingCardsModal === 'function') {
      openAllPendingCardsModal(openAllPendingBtn.dataset.openAllPendingCards === 'rec');
    }
    return;
  }
  const focusAllPendingBtn = e.target.closest && e.target.closest('[data-focus-all-pending-cards]');
  if (focusAllPendingBtn) {
    if (typeof focusAllPendingCardsOnMap === 'function') {
      focusAllPendingCardsOnMap(focusAllPendingBtn.dataset.focusAllPendingCards === 'rec');
    }
    return;
  }
  const clrCardSetBtn = e.target.closest && e.target.closest('#btnClearHdCardSetBanner');
  if (clrCardSetBtn) {
    hdActiveCardSetId = null;
    if (mfActivePreset === 'custom' || mfActivePreset === 'cards_all') {
      mfActiveSubs = buildPresetSubSet('weapons_cars');
      saveMfActiveSubs('weapons_cars');
    }
    hdSelectedPinId = null;
    render();
    showToast('🗺️ Filtro de cartas cerrado');
    return;
  }
  const clrCopilotBtn = e.target.closest && e.target.closest('#btnClearHdCopilotFocus');
  if (clrCopilotBtn) {
    clearHdCopilotFocus(true);
    render();
    showToast('🗺️ Modo Copiloto del mapa cerrado');
    return;
  }
  const reopenCopilotBtn = e.target.closest && e.target.closest('#btnReopenCopilotFromMap');
  if (reopenCopilotBtn) {
    openCopilotModal((hdCopilotFocus && hdCopilotFocus.mode) || 'route', hdCopilotFocus ? hdCopilotFocus.ids : null);
    return;
  }
  const onlySecBtn = e.target.closest && e.target.closest('#btnCopilotOnlySection');
  if (onlySecBtn && hdCopilotFocus && Array.isArray(hdCopilotFocus.sectionIds) && hdCopilotFocus.sectionIds.length) {
    const nextIds = hdCopilotFocus.sectionIds.slice();
    const nextLabel = hdCopilotFocus.sectionLabel || hdCopilotFocus.label;
    hdCopilotFocus = {
      ...hdCopilotFocus,
      label: nextLabel,
      ids: nextIds,
      sectionIds: []
    };
    const isStopPending = (sid) => sid && sid.startsWith('mf.') ? !isMfPinDone(sid.slice(3)) : !isDone(sid, false);
    const firstPend = nextIds.find(isStopPending) || nextIds[0];
    if (firstPend && (!hdSelectedPinId || !nextIds.includes(hdSelectedPinId) || !isStopPending(hdSelectedPinId))) {
      hdSelectedPinId = firstPend;
      refreshHdPinsData();
      const target = hdPinsData.find(p => p.id === firstPend);
      if (target) {
        hdCam.cx = target.gx;
        hdCam.cy = target.gy;
        hdCam.z = Math.max(hdCam.z, 2.35);
      }
    }
    pruneHiddenSelectedHdPin();
    render();
    showToast(`🎯 Mostrando solo: ${nextLabel}`);
    return;
  }
  const clrAchBtn = e.target.closest && e.target.closest('#btnClearHdAchBanner');
  if (clrAchBtn) {
    const wasIsolated = Boolean(
      hdActiveAchSubId
      || (hdActiveAchievementId && ACHIEVEMENT_MAP_TARGETS[hdActiveAchievementId] && ACHIEVEMENT_MAP_TARGETS[hdActiveAchievementId].isolatedHexMode)
    );
    hdActiveAchievementId = null;
    hdActiveAchSubId = null;
    hdActiveCardSetId = null;
    if (mfActivePreset === 'achievements' || wasIsolated) {
      mfActiveSubs = buildPresetSubSet('weapons_cars');
      saveMfActiveSubs('weapons_cars');
      hdSelectedPinId = null;
      render();
    } else {
      renderHdAchBanner();
      scheduleHdDraw();
    }
    return;
  }
  const outerJumpBtn = e.target.closest && e.target.closest('#hdAchBanner [data-jump-tab], #realMapSection [data-jump-tab]');
  if (outerJumpBtn) {
    handleJumpTabElement(outerJumpBtn);
    return;
  }
  const revealBtn = e.target.closest && e.target.closest('#syncedHdPopup [data-reveal-spoiler], #hdAchBanner [data-reveal-spoiler]');
  if (revealBtn) {
    revealedSpoilers.add(revealBtn.dataset.revealSpoiler);
    render();
  }
});

function populateZoneSelects() {
  const gz = document.getElementById('globalZoneFilter');
  const mz = document.getElementById('mobileZoneFilter');
  const cz = document.getElementById('customZone');
  const fsReg = document.getElementById('mapFsRegionSelect');
  D.ZONES.forEach(z => {
    if (gz) { const o = document.createElement('option'); o.value = z; o.textContent = '📍 ' + z; gz.appendChild(o); }
    if (mz) { const o = document.createElement('option'); o.value = z; o.textContent = '📍 ' + z; mz.appendChild(o); }
    if (cz) { const o = document.createElement('option'); o.value = z; o.textContent = z; cz.appendChild(o); }
  });
  if (fsReg) {
    const ogMacro = document.createElement('optgroup');
    ogMacro.label = '🗺️ Macro-Regiones (6)';
    LEONIDA_MACRO_REGIONS.forEach(mr => {
      const o = document.createElement('option');
      o.value = 'macro:' + mr.id;
      o.textContent = mr.label;
      ogMacro.appendChild(o);
    });
    fsReg.appendChild(ogMacro);
    const ogZones = document.createElement('optgroup');
    ogZones.label = '📍 Zonas detalladas (16)';
    D.ZONES.forEach(z => {
      const o = document.createElement('option');
      o.value = 'zone:' + z;
      o.textContent = '📍 ' + z;
      ogZones.appendChild(o);
    });
    fsReg.appendChild(ogZones);
  }
}

function handleTabNavClick(e) {
  const btn = e.target.closest('[data-tab]');
  if (!btn) return;
  activeTab = btn.dataset.tab;
  lastTabBeforeMap = null;
  ensureTabGroupOpen(activeTab);
  safeSet('gtavi_panel_active_tab', activeTab);
  if (searchQuery) clearSearchInputs();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
const desktopTabsEl = document.getElementById('mainTabs');
const mobileTabsEl = document.getElementById('mobileTabs');
if (desktopTabsEl) desktopTabsEl.addEventListener('click', handleTabNavClick);
if (mobileTabsEl) mobileTabsEl.addEventListener('click', handleTabNavClick);

const btnBackFromMapEl = document.getElementById('btnBackFromMap');
if (btnBackFromMapEl) {
  btnBackFromMapEl.addEventListener('click', () => {
    if (!lastTabBeforeMap || lastTabBeforeMap === 'zonas') return;
    activeTab = lastTabBeforeMap;
    lastTabBeforeMap = null;
    ensureTabGroupOpen(activeTab);
    safeSet('gtavi_panel_active_tab', activeTab);
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Debounced Global Search (Desktop + Mobile synced)
let searchTimer = null;
function onSearchChange(val) {
  searchQuery = val;
  const gs = document.getElementById('globalSearch');
  const ms = document.getElementById('mobileSearch');
  if (gs && gs.value !== val) gs.value = val;
  if (ms && ms.value !== val) ms.value = val;
  const bc = document.getElementById('btnClearSearch');
  const bcm = document.getElementById('btnClearSearchMobile');
  if (bc) bc.classList.toggle('hidden', !val);
  if (bcm) bcm.classList.toggle('hidden', !val);
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => render(), 100);
}
const searchInput = document.getElementById('globalSearch');
const mobileSearchInput = document.getElementById('mobileSearch');
if (searchInput) searchInput.addEventListener('input', () => onSearchChange(searchInput.value));
if (mobileSearchInput) mobileSearchInput.addEventListener('input', () => onSearchChange(mobileSearchInput.value));
const clearBtnD = document.getElementById('btnClearSearch');
const clearBtnM = document.getElementById('btnClearSearchMobile');
if (clearBtnD) clearBtnD.addEventListener('click', () => { clearSearchInputs(); render(); });
if (clearBtnM) clearBtnM.addEventListener('click', () => { clearSearchInputs(); render(); });

// Mobile Filter Drawer Toggle
const btnMobileFilters = document.getElementById('btnMobileFilters');
const mobileDrawer = document.getElementById('mobileFilterDrawer');
if (btnMobileFilters && mobileDrawer) {
  btnMobileFilters.addEventListener('click', () => {
    mobileFiltersOpen = !mobileFiltersOpen;
    mobileDrawer.classList.toggle('hidden', !mobileFiltersOpen);
    btnMobileFilters.setAttribute('aria-expanded', String(mobileFiltersOpen));
  });
}

// Zone & Status Selects (Desktop + Mobile)
const onZoneChange = (val) => {
  zoneFilter = val;
  macroRegionFilter = 'ALL';
  if (val === 'ALL') {
    hdCam.cx = HD_JUMPS.all.cx;
    hdCam.cy = HD_JUMPS.all.cy;
    hdCam.z = HD_JUMPS.all.z;
  } else if (ZONE_COORDS[val]) {
    hdCam.cx = ZONE_COORDS[val][0];
    hdCam.cy = ZONE_COORDS[val][1];
    hdCam.z = val.startsWith('Vice City') ? 2.6 : 2.1;
  }
  pruneHiddenSelectedHdPin();
  render();
};
const onStatusChange = (val) => { statusFilter = val; pruneHiddenSelectedHdPin(); render(); };
const gzEl = document.getElementById('globalZoneFilter');
const mzEl = document.getElementById('mobileZoneFilter');
const gsEl = document.getElementById('globalStatusFilter');
const msEl = document.getElementById('mobileStatusFilter');
if (gzEl) gzEl.addEventListener('change', (e) => onZoneChange(e.target.value));
if (mzEl) mzEl.addEventListener('change', (e) => onZoneChange(e.target.value));
if (gsEl) gsEl.addEventListener('change', (e) => onStatusChange(e.target.value));
if (msEl) msEl.addEventListener('change', (e) => onStatusChange(e.target.value));

// Tactical Quick Toggles (Desktop + Mobile)
const togglePending = () => {
  statusFilter = (statusFilter === 'pending') ? 'all' : 'pending';
  pruneHiddenSelectedHdPin();
  render();
};
const toggleNight = () => {
  nightOnly = !nightOnly;
  pruneHiddenSelectedHdPin();
  render();
  showToast(nightOnly ? '🌙 Mostrando solo eventos y objetivos nocturnos' : 'Filtro nocturno desactivado');
};
const toggleMissable = () => {
  missableOnly = !missableOnly;
  pruneHiddenSelectedHdPin();
  render();
  showToast(missableOnly ? '⚠️ Mostrando solo perdibles y eventos de 1 intento' : 'Filtro de perdibles desactivado');
};
const toggleStrict100 = () => {
  strict100Only = !strict100Only;
  pruneHiddenSelectedHdPin();
  render();
  showToast(strict100Only ? '🎯 Mostrando solo requisitos estrictos del 100% oficial' : 'Filtro 100% Estricto desactivado');
};
const toggleStatBoost = () => {
  statBoostOnly = !statBoostOnly;
  pruneHiddenSelectedHdPin();
  render();
  showToast(statBoostOnly ? '⚡ Mostrando solo mejoras permanentes y equipo clave' : 'Filtro de mejoras permanentes desactivado');
};
const toggleSpoilers = () => {
  hideSpoilers = !hideSpoilers;
  safeSet('gtavi_panel_hide_spoilers', hideSpoilers ? '1' : '0');
  if (!hideSpoilers) revealedSpoilers.clear();
  render();
  showToast(hideSpoilers ? '🙈 Modo Sin Spoilers activado (pulsa una tarjeta difuminada para revelarla)' : 'Modo Sin Spoilers desactivado');
};
const toggleAllGuides = () => {
  expandAllGuides = !expandAllGuides;
  collapsedCards.clear();
  if (!expandAllGuides) expandedCards.clear();
  render();
};
bindBoth('btnQuickPending', 'btnQuickPendingMobile', togglePending);
bindBoth('btnQuickNight', 'btnQuickNightMobile', toggleNight);
bindBoth('btnQuickMissable', 'btnQuickMissableMobile', toggleMissable);
bindBoth('btnQuickStrict100', 'btnQuickStrict100Mobile', toggleStrict100);
bindBoth('btnQuickStatBoost', 'btnQuickStatBoostMobile', toggleStatBoost);
bindBoth('btnToggleSpoilers', 'btnToggleSpoilersMobile', toggleSpoilers);
bindBoth('btnToggleAllGuides', 'btnToggleAllGuidesMobile', toggleAllGuides);
[
  ['btnMapFsPending', togglePending],
  ['btnMapFsNight', toggleNight],
  ['btnMapFsMissable', toggleMissable],
  ['btnMapFsStrict100', toggleStrict100],
  ['btnMapFsStatBoost', toggleStatBoost]
].forEach(([id, fn]) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', fn);
});

// Toast Undo Button
const btnToastUndo = document.getElementById('btnToastUndo');
if (btnToastUndo) btnToastUndo.addEventListener('click', performUndo);

// Boot
populateZoneSelects();
syncPrevUnlockedAchievements();
bindAppMainDelegationOnce();
render();
if (sessionTimer.running) {
  ensureSessionTimerTicker();
}
if (!checkIncomingHashSync()) {
  recoverFromIDBIfEmpty();
}

// Offline-first PWA Service Worker (safe on HTTPS & localhost; skipped on file://)
window.__GTAVI_SW_READY__ = false;
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  navigator.serviceWorker.register('./sw.js')
    .then(() => {
      window.__GTAVI_SW_READY__ = true;
      const el = document.getElementById('pwaOfflineStatus');
      if (el) el.textContent = 'Activo (caché local listo)';
    })
    .catch(() => {});
}
