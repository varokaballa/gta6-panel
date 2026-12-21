'use strict';

// ========================================================================
// 7. SECTION RENDERERS
// ========================================================================
function renderGlobalSearchResults(m) {
  const all = buildUnifiedItems(m).filter(matchesFilters);
  const mrActive = macroRegionFilter !== 'ALL' ? getMacroRegionById(macroRegionFilter) : null;
  const activeTags = [
    searchQuery.trim() ? `Búsqueda: "${searchQuery.trim()}"` : '',
    nightOnly ? '🌙 Solo nocturnos' : '',
    missableOnly ? '⚠️ Solo perdibles / 1 intento' : '',
    strict100Only ? '🎯 Solo 100% Estricto' : '',
    statBoostOnly ? '⚡ Solo Mejoras Permanentes' : '',
    zoneFilter !== 'ALL' ? `📍 ${zoneFilter}` : (mrActive ? `🗾 ${mrActive.label}` : ''),
    statusFilter !== 'all' ? `Estado: ${statusFilter}` : ''
  ].filter(Boolean);
  return `
    <section class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-xl bg-[var(--card)] border border-[var(--border)]">
        <div class="space-y-1">
          <h2 class="text-sm sm:text-base font-bold">🔍 Resultados filtrados en todo Leonida (${all.length})</h2>
          <div class="flex flex-wrap items-center gap-1.5">
            ${activeTags.map(t => `<span class="${classifyPill(t, true)}">${esc(t)}</span>`).join('')}
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-1.5">
          <div class="pct-inline-pill">
            <label for="globalOfficialPct" class="text-xs font-semibold text-[var(--foreground)]">🏆 % En juego:</label>
            <input id="globalOfficialPct" data-official-pct-input="1" type="number" step="0.1" min="0" max="100" inputmode="decimal"
              value="${userState.officialPct}" aria-label="Porcentaje en juego" class="pct-inline-input" />
            <span class="text-xs font-bold text-[var(--foreground)]">%</span>
          </div>
          <button type="button" data-sync-est-pct="1" title="Igualar tu % al estimado por el checklist (${m.estPct}%)"
            class="px-2 py-1.5 rounded-lg text-xs font-mono tabular-nums bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--primary)] cursor-pointer">
            Est. ${m.estPct}% ↻
          </button>
          <button type="button" id="btnResetFiltersInline" class="px-2.5 py-1.5 rounded-lg text-xs border border-[var(--border)] hover:bg-[var(--secondary)] cursor-pointer">
            Limpiar filtros
          </button>
        </div>
      </div>
      ${all.length === 0 ? `
        <div class="p-8 text-center rounded-xl bg-[var(--card)] border border-[var(--border)] text-xs text-[var(--muted-foreground)]">
          No se encontraron elementos con esa combinación de filtros.
        </div>
      ` : `
        <div class="cards-grid">
          ${all.map(item => {
            const isVehCompound = item.id.startsWith('veh.') && !COMPOUND_VEHICLE_EXCLUDED.has(item.id);
            const vehWainkDone = isVehCompound && isSubDone(`${item.id}::waink`, false);
            const isRobCompound = isBigBankOrVaultId(item.id) || isRobberySubCheckItem(item.id);
            const robBadge = isRobCompound ? getRobberyProgressBadgeText(item.id) : '';
            return renderItemCard({
              id: item.id,
              tab: item.tab,
              hideOnMap: !!item.hideOnMap,
              isCustomPin: !!item.isCustomPin,
              gx: item.gx,
              gy: item.gy,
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
                  : ((item.isMulti || item.hideOnMap || item.tab === 'achievements') ? `
                    <button type="button" data-jump-tab="${esc(item.tab)}"${item.linkFold ? ` data-jump-fold="${esc(item.linkFold)}"` : ''} class="text-xs px-2.5 py-1 rounded-lg bg-[var(--secondary)] hover:opacity-90 cursor-pointer font-medium">
                      Abrir en ${esc(item.section)} →
                    </button>
                  ` : ''))
            });
          }).join('')}
        </div>
      `}
    </section>
  `;
}

function renderResumen(m) {
  const randyLeft = Math.max(0, m.randyTotal - m.randyDone);
  const animalsLeft = Math.max(0, 100 - m.animalsCount);
  const plan = buildSessionPlan(m, sessionPlanMode, sessionDurationMin);
  const bd = compute100Breakdown(m);
  const nextActions = computeNextBestActions(m);
  const nightPendingCount = buildUnifiedItems(m).filter(it => !it.done && !it.hideOnMap && it.tab !== 'achievements' && it.tab !== 'custom_pin' && isItemNight(it)).length;
  const topAction = nextActions[0] || null;
  const runnerActions = nextActions.slice(1, 3);

  const cards = [
    { tab: 'checklist100', title: '100% Oficial (35 req.)', val: `${m.c100Completed} / ${m.c100Total}`, cur: m.c100Completed, max: m.c100Total, note: `Estimado: ${m.estPct}% · "A Long Road" (100G)` },
    { tab: 'randy', title: 'Lista de Randy', val: `${m.randyDone} / ${m.randyTotal}`, cur: m.randyDone, max: m.randyTotal, note: randyLeft === 0 ? '¡Lista completada! (Delivery Day)' : `${randyLeft} restante${randyLeft === 1 ? '' : 's'} (todos detallados)` },
    { tab: 'garages', title: 'Garajes Desbloqueables', val: `${m.garagesDone} / 18`, cur: m.garagesDone, max: 18, note: `Murales 1010: ${m.muralsDone}/5 · Comprables: ${m.purchasableGaragesDone}/8` },
    { tab: 'robberies', title: 'Cámaras y Bancos', val: `${m.vaultsDone}/8 · ${m.banksDone}/22 · ${m.loansDone}/7`, cur: m.vaultsDone + m.banksDone + m.loansDone, max: 37, note: 'Incluye códigos copiables en 1 clic' },
    { tab: 'gangs', title: 'Operaciones de Banda', val: `${m.gangEffective} / 39`, cur: m.gangEffective, max: 39, note: '9 bandas + códigos confirmados' },
    { tab: 'ranges_drones', title: 'Tiro (Oro) + Drones', val: `${m.rangeGoldsDone}/42 · ${m.dronesDone}/42`, cur: m.rangeGoldsDone + m.dronesDone, max: 84, note: `Sedes dron ganadas: ${m.droneVenuesWon}/14` },
    { tab: 'diving', title: 'Kenton + Submarinos', val: `${m.kentonSetsDone}/5 · ${m.underwaterCount}/33`, cur: m.kentonSetsDone + m.underwaterCount, max: 38, note: '8 pecios, 45 reliquias y arpón' },
    { tab: 'hunting', title: 'Bret + Animales', val: `${m.bretDone}/15 · ${m.animalsCount}/100`, cur: m.bretDone + m.animalsCount, max: 115, note: animalsLeft === 0 ? '100 animales estudiados ✓' : `Faltan ${animalsLeft} animales · Bret (Jason)` },
    { tab: 'collections', title: 'Cartas · Medit. · Playlists', val: `${m.cardSetsDone}/15 · ${m.meditationsDone}/18 · ${m.uniquePlaylistsDone}/2`, cur: Math.min(15, m.cardSetsDone) + m.meditationsDone + m.playlistsDone, max: 40, note: '18 sets cartas + 10 meditaciones + 2 playlists' },
    { tab: 'vehicles', title: 'Coches Top y F&F', val: `${m.vehDone} / ${m.vehTotal}`, cur: m.vehDone, max: m.vehTotal, note: `Top 10 Standout + ${m.ffDone}/${m.ffTotal} Fast & Furious` },
    { tab: 'weapons', title: 'Armas Únicas Standout', val: `${m.weaponsDone} / ${m.weaponsTotal}`, cur: m.weaponsDone, max: m.weaponsTotal, note: '15 perdibles/secretas + 8 tiendas + 3 virales' },
    { tab: 'easter_eggs', title: '🥚 Easter Eggs y Secretos', val: `${m.eggsDone} / ${m.eggsTotal}`, cur: m.eggsDone, max: m.eggsTotal, note: 'Mejoras permanentes + secretos' },
    { tab: 'style_money', title: 'Ropa, Máscaras y Dinero', val: `${m.styleDone}/${m.styleTotal} · ${m.moneyDone}/${m.moneyTotal}`, cur: m.styleDone + m.moneyDone, max: m.styleTotal + m.moneyTotal, note: 'Trajes tácticos, máscaras y farmeo 205k $' },
    { tab: 'cheats', title: '61 Trucos + Controles', val: `${m.cheatsDone} / ${m.cheatsTotal}`, cur: m.cheatsDone, max: m.cheatsTotal, note: `21 códigos D-Pad + ${m.missablesDone}/${m.missablesTotal} anti-perdibles` },
    { tab: 'achievements', title: 'Logros / Gamerscore', val: `${m.achDone}/55 (${m.achG}G)`, cur: m.achDone, max: 55, note: `${m.achAutoCount} auto-desbloqueados · ${m.achG}/1000G` }
  ];

  const customDone = userState.customTasks.filter(ct => !!ct.done).length;
  const customHtml = userState.customTasks.length > 0 ? renderFold(
    'resumen.custom',
    '📌 Tus Objetivos Personalizados',
    `${customDone}/${userState.customTasks.length}`,
    `<div class="cards-grid">
      ${userState.customTasks.map(ct => renderItemCard({
        id: ct.id, title: ct.title, zone: ct.zone, badge: 'Objetivo propio',
        done: !!ct.done, isCustom: true, mapUrl: ct.mapUrl || D.MAPS.leonida_mapgenie, guide: ct.guide
      })).join('')}
    </div>`,
    { defaultOpen: true, completed: customDone >= userState.customTasks.length }
  ) : '';

  const stageTag = m.c100Map['c100.story']?.done
    ? 'Estado Actual de tu Partida · Post-Game'
    : 'Estado Actual de tu Partida · Progreso Local';

  const heroSub = m.c100Completed === 0 && userState.officialPct === 0
    ? 'Partida nueva sin spoilers · Marca tus avances en cada sección: los logros vinculados se desbloquean solos y todo se guarda localmente.'
    : `Checklist 100%: ${m.c100Completed}/${m.c100Total} bloques (est. ${m.estPct}%) · Logros: ${m.achDone}/55 (${m.achG}G) · Easter Eggs: ${m.eggsDone}/${m.eggsTotal}.`;

  const heroBreakdownStrip = bd.remainingTotal === 0
    ? `<div class="hero-breakdown-strip"><span>🏆 <strong>35/35 bloques del 100% completados</strong> · 0 pendientes · Estimado 100%</span></div>`
    : `<div class="hero-breakdown-strip">
        <span>📊 Faltan <strong>${bd.remainingTotal}</strong> bloques (🎯 <strong>${bd.remainingStrict}</strong> estrictos · ${bd.remainingMargin} con margen)</span>
        <span>· ~<strong>${bd.remainingWeightPct}%</strong> restante</span>
        <span class="text-slate-300">${bd.groups.map(g => `${g.name.split(' ')[0]} ${g.done}/${g.total}`).join(' · ')}</span>
      </div>`;

  const nextBestStepHtml = !topAction ? `
    <section id="nextBestStepCard" class="next-best-card is-complete">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="space-y-1">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="pill pill-done">✓ 100% Táctico Alcanzado</span>
          </div>
          <h3 class="text-sm sm:text-base font-bold text-[var(--success)]">🏆 ¡Todas las sinergias y bloques principales completados!</h3>
          <p class="text-xs text-[var(--muted-foreground)]">No quedan objetivos pendientes en las rutas prioritarias de Leonida. Revisa Logros o Mapa HD si buscas coleccionismo libre.</p>
        </div>
        <button type="button" data-jump-tab="achievements" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 cursor-pointer">
          🏅 Ver Logros →
        </button>
      </div>
    </section>
  ` : `
    <section id="nextBestStepCard" class="next-best-card">
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div class="space-y-1.5 min-w-0 flex-1">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="pill pill-accent font-semibold">${esc(topAction.tag)}</span>
            <span class="pill pill-muted font-mono">🎯 Siguiente Mejor Acción (#1)</span>
            <span class="pill pill-warn font-mono">${esc(topAction.remainingText)}</span>
          </div>
          <h3 class="text-sm sm:text-base font-bold leading-snug text-[var(--foreground)]">${esc(topAction.title)}</h3>
          <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${esc(topAction.rationale)}</p>
        </div>
        <div class="flex flex-wrap items-center gap-1.5 min-w-0">
          ${topAction.macroId ? `
            <button type="button" data-jump-macro="${esc(topAction.macroId)}"
              class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 cursor-pointer">
              Abrir bloque →
            </button>
          ` : `
            <button type="button" data-jump-tab="${esc(topAction.tab)}"${topAction.fold ? ` data-jump-fold="${esc(topAction.fold)}"` : ''}${topAction.focusId ? ` data-jump-focus="${esc(topAction.focusId)}"` : ''}
              class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 cursor-pointer">
              Abrir bloque →
            </button>
          `}
          <button type="button" data-open-copilot="${esc(topAction.copilotMode || 'route')}" data-nba-id="${esc(topAction.id)}"
            class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--background)] border border-[var(--primary)]/60 text-[var(--primary)] hover:bg-[var(--secondary)] cursor-pointer">
            🎯 Copiloto
          </button>
          ${topAction.macroId ? `
            <button type="button" data-jump-macro="${esc(topAction.macroId)}"
              class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--secondary)] cursor-pointer">
              🗺️ Mapa
            </button>
          ` : (topAction.focusId ? `
            <button type="button" data-nba-map="${esc(topAction.id)}"
              class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--secondary)] cursor-pointer">
              🗺️ Mapa
            </button>
          ` : '')}
        </div>
      </div>
      ${(runnerActions.length > 0 || nightPendingCount > 0) ? `
        <div class="next-best-runners">
          <span class="text-[11px] font-semibold text-[var(--muted-foreground)]">También recomendado:</span>
          ${runnerActions.map(ra => ra.macroId ? `
            <button type="button" data-jump-macro="${esc(ra.macroId)}" class="next-best-chip">
              <span>${esc(ra.title)}</span>
              <span class="font-mono text-[10px] text-[var(--muted-foreground)]">· ${esc(ra.remainingText)}</span>
            </button>
          ` : `
            <button type="button" data-jump-tab="${esc(ra.tab)}"${ra.fold ? ` data-jump-fold="${esc(ra.fold)}"` : ''}${ra.focusId ? ` data-jump-focus="${esc(ra.focusId)}"` : ''} class="next-best-chip">
              <span>${esc(ra.title)}</span>
              <span class="font-mono text-[10px] text-[var(--muted-foreground)]">· ${esc(ra.remainingText)}</span>
            </button>
          `).join('')}
          ${nightPendingCount > 0 ? `
            <button type="button" data-activate-night="1" class="next-best-chip next-best-night-chip" title="Filtrar los objetivos nocturnos pendientes (22:00–04:00)">
              🌙 Turno nocturno (${nightPendingCount})
            </button>
          ` : ''}
        </div>
      ` : ''}
    </section>
  `;

  const sessionElapsedSec = getSessionElapsedSec();
  const sessionOvertime = sessionTimer.durationSec > 0 && sessionElapsedSec >= sessionTimer.durationSec;
  const showPace = Boolean(sessionTimer.running || sessionTimer.doneInSession > 0);

  const plannerBody = `
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-1.5">
          ${[
            { min: 30, label: '⏱️ 30 min' },
            { min: 60, label: '⏱️ 1 hora' },
            { min: 120, label: '⏱️ 2 horas' }
          ].map(d => `
            <button type="button" data-session-duration="${d.min}" class="filter-chip ${sessionDurationMin === d.min ? 'is-on' : ''}">
              ${d.label}
            </button>
          `).join('')}
          <div class="session-timer-bar">
            <span id="sessionTimerClock" class="session-timer-clock${sessionOvertime ? ' is-overtime' : ''}">${formatSessionClock()}</span>
            <button type="button" id="btnSessionTimer" data-session-timer="toggle" class="session-timer-btn ${sessionTimer.running ? 'is-running' : ''}">${sessionTimer.running ? '⏸️ Pausar' : '⏱️ Iniciar'}</button>
            <button type="button" id="btnSessionTimerReset" data-session-timer="reset" title="Reiniciar cronómetro de sesión" aria-label="Reiniciar cronómetro de sesión" class="session-timer-reset">↺</button>
            <span id="sessionPacePill" class="pill pill-boost font-mono ${showPace ? '' : 'hidden'}" title="Objetivos completados en esta sesión">✓ ${sessionTimer.doneInSession} en sesión</span>
          </div>
          <span class="hidden sm:inline text-[var(--muted-foreground)] text-xs px-0.5">|</span>
          ${[
            { id: 'speed100', label: '🏆 Ruta 100%' },
            { id: 'stats', label: '⭐ Subir atributos ya' },
            { id: 'money', label: '💰 Dinero rápido' },
            { id: 'night', label: '🌙 Turno Noche (22:00–04:00)' },
            { id: 'quick15', label: '⚡ Zona más densa' },
            { id: 'missable', label: '⚠️ Perdibles prioritarios' }
          ].map(p => `
            <button type="button" data-plan-mode="${p.id}" class="filter-chip ${sessionPlanMode === p.id ? 'is-on' : ''}">
              ${p.label}
            </button>
          `).join('')}
        </div>
        ${plan.stops.length > 0 ? `
          <div class="flex flex-wrap items-center gap-1.5">
            <button type="button" data-start-plan-copilot="${esc(sessionPlanMode)}"
              class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 cursor-pointer">
              🎯 Empezar en Copiloto
            </button>
            <button type="button" data-start-plan-map="${esc(plan.stops[0].id)}"
              class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--background)] border border-[var(--border)] hover:bg-[var(--secondary)] cursor-pointer">
              🧭 Ver ruta en Mapa (${plan.stops.length})
            </button>
          </div>
        ` : ''}
      </div>
      <div class="session-metrics-bar">
        <span>~${plan.estMinutes} min / ${plan.durationMin} min · ${plan.stops.length} paradas${plan.strictCount ? ` · 🎯 ${plan.strictCount} estrictas` : ''}${plan.nightCount ? ` · 🌙 ${plan.nightCount} noche` : ''}${plan.regionLabel ? ` · 📍 ${esc(plan.regionLabel)}` : ''}</span>
      </div>
      ${plan.stops.length === 0 ? `
        <div class="p-4 rounded-lg bg-[var(--background)] border border-[var(--card-border)] text-xs text-[var(--success)] font-medium">
          ✓ ¡Objetivo completado! No tienes nada pendiente en este bloque. Prueba otra categoría arriba.
        </div>
      ` : `
        <div class="session-stops-grid">
          ${plan.stops.map((st, idx) => {
            const vid = resolveItemVideo(st);
            const isStrict = isItemStrict100(st);
            const isNight = isItemNight(st);
            const canCheck = !st.isMulti;
            return `
              <div class="session-stop-card ${isNight ? 'is-night' : (isStrict ? 'is-strict' : '')}">
                <div class="space-y-1">
                  <div class="flex items-center justify-between gap-1">
                    <div class="flex items-center gap-1.5 min-w-0">
                      ${canCheck ? `<input type="checkbox" class="w-3.5 h-3.5 shrink-0 rounded cursor-pointer" data-toggle-id="${esc(st.id)}" ${st.isCustom ? 'data-is-custom="1"' : ''} ${st.done ? 'checked' : ''} title="Marcar completado" />` : ''}
                      <span class="pill pill-accent font-mono">#${idx + 1}</span>
                      <span class="text-[10px] font-mono text-[var(--muted-foreground)]">~${st.estMin}m</span>
                      ${isStrict ? '<span title="100% Estricto" class="text-[11px]">🎯</span>' : ''}
                      ${isNight ? '<span title="Nocturno (22:00–04:00)" class="text-[11px]">🌙</span>' : ''}
                    </div>
                    <span class="text-[10px] text-[var(--muted-foreground)] truncate">${esc((st.zone || '').replace('Vice City — ', 'VC · '))}</span>
                  </div>
                  <div class="text-xs font-bold leading-snug">${esc(st.title)}</div>
                  ${st.time ? `<div class="text-[10px] text-[var(--link)]">${esc(st.time)}</div>` : ''}
                </div>
                <div class="flex flex-wrap items-center gap-1 pt-1 border-t border-[var(--card-border)]/60">
                  ${st.zone && st.zone !== 'Todo Leonida (Múltiples Zonas)' ? `
                    <button type="button" data-start-plan-map="${esc(st.id)}" class="text-[11px] px-1.5 py-0.5 rounded bg-[var(--card)] border border-[var(--primary)]/50 text-[var(--primary)] cursor-pointer font-semibold">🎯 Mapa</button>
                  ` : ''}
                  ${vid ? `
                    <button type="button" data-open-video="${esc(vid.url)}" data-video-title="${esc(st.title)}" data-video-badge="Plan de sesión" class="text-[11px] px-1.5 py-0.5 rounded bg-[var(--card)] border border-[var(--warning)]/50 text-[var(--warning)] cursor-pointer font-semibold">▶️ Vídeo</button>
                  ` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `}
    </div>
  `;

  const cardsBody = `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5 gap-3">
      ${cards.map(c => {
        const isDoneCard = c.max > 0 && c.cur >= c.max;
        return `
        <button type="button" data-jump-tab="${c.tab}"
          class="text-left p-3.5 rounded-xl bg-[var(--background)] border border-[var(--card-border)] hover:border-[var(--primary)] cursor-pointer space-y-2 transition ${isDoneCard ? 'card-completed' : ''}">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs sm:text-sm font-semibold truncate">${esc(c.title)}</span>
            ${isDoneCard
              ? `<span class="pill pill-done font-semibold shrink-0 whitespace-nowrap">✓ Completado</span>`
              : `<span class="text-xs text-[var(--muted-foreground)] shrink-0">→</span>`}
          </div>
          <div class="text-base xl:text-lg font-bold font-mono tabular-nums ${isDoneCard ? 'text-[var(--success)]' : ''}">${esc(c.val)}</div>
          ${progressBar(c.cur, c.max, isDoneCard ? '--success' : '--primary')}
          <div class="text-xs text-[var(--muted-foreground)] truncate">${esc(c.note)}</div>
        </button>
      `;
      }).join('')}
    </div>
  `;

  const tipsBody = `
    <div class="grid grid-cols-1 xl:grid-cols-2 gap-3.5">
      <div class="rounded-lg bg-[var(--background)] border border-[var(--card-border)] p-3.5 space-y-2.5">
        <h4 class="text-xs sm:text-sm font-bold">🎯 Orden Táctico Recomendado</h4>
        <ol class="text-xs xl:text-sm leading-relaxed space-y-1.5 list-decimal pl-4 text-[var(--foreground)]">
          <li><strong>Completa la Lista de Randy (20 vehículos)</strong>: repara siempre al 100% para cobrar hasta +10.000 $ extra. El <em>Bravado Banshee</em> desbloquea <em>Capital Offense</em> y <em>Mansion Thrax</em> → <strong>Delivery Day</strong> (25.000 $, Tempesta, garaje y logro).</li>
          <li><strong>Desbloquea garajes rápidos</strong>: <em>Del Rio Blvd</em> (<code class="kbd-code">92665</code>), <em>McClane Garage</em> (East Hamlet) y los <em>5 Murales 1010</em> → <em>Southside Storage</em> (<code class="kbd-code">1010</code>).</li>
          <li><strong>7 Payday Loans + 8 Cámaras Acorazadas</strong>: usa chivatazos de Yasmani (10k $). Al completar 5 cámaras se auto-desbloquea <em>Maximum Withdrawal</em> (40G).</li>
          <li><strong>Limpia por zonas y aprovecha la noche</strong>: usa <button type="button" data-jump-tab="zonas" class="text-[var(--link)] underline cursor-pointer">🗺️ Mapa + Zonas</button> y el filtro <strong>🌙 Noche</strong> arriba cuando anochezca in-game.</li>
          <li><strong>Buceo (Kenton + 33 submarinos) y Caza (15 listas de Bret con Jason)</strong>: aprovecha para estudiar 100 animales con prismáticos.</li>
        </ol>
      </div>
      <div class="rounded-lg bg-[var(--background)] border border-[var(--card-border)] p-3.5 space-y-2.5">
        <h4 class="text-xs sm:text-sm font-bold">⚠️ Mecánicas Clave y Recordatorios Anti-Error</h4>
        <ul class="text-xs xl:text-sm leading-relaxed space-y-1.5 list-disc pl-4 text-[var(--foreground)]">
          <li><strong>Trucos:</strong> Deshabilitan logros y guardado en la ranura activa. Crea SIEMPRE una ranura manual aparte antes de usarlos.</li>
          <li><strong>Perdibles de Cap. 1:</strong> recoge el <em>Ron de Shirley</em> (salud permanente) antes de avanzar de capítulo. <em>(La meditación tutorial de casa de Jason NO es obligatoria para Positive Mental Attitude ni bloquea el 100%).</em></li>
          <li><strong>Logros auto-vinculados (39/55):</strong> marcar Historia, 5 Cámaras, 8 Garajes comprables, 42 Oros de Tiro, 14 Drones, Mansion Thrax, Bret, Abducción o el 100% los desbloquea solos.</li>
          <li><strong>Traje de buceo y Arpón:</strong> El traje se quita al pisar tierra firme. Arpón permanente con Jimmy el Borracho (02:00–04:00 AM, ≥ 5 $).</li>
          <li><strong>Bret Vogel es exclusivo de Jason:</strong> Cambia a Jason para recibir y entregar sus 15 listas de caza.</li>
        </ul>
      </div>
    </div>
  `;

  const totalCodesCount = collectAllCodes(m).length;
  const smallBentoCards = [
    { attr: 'data-jump-tab="checklist100"', img: 'wallpapers/thumbs/official-cover-art-landscape.webp', badge: `${m.c100Completed}/${m.c100Total}`, title: '100% Oficial', sub: `Est. ${m.estPct}% · 35 req.`, cur: m.c100Completed, max: m.c100Total },
    { attr: 'data-jump-tab="weapons"', img: 'wallpapers/thumbs/lock-and-load-landscape.webp', badge: `${m.weaponsDone}/${m.weaponsTotal}`, title: 'Armas Únicas', sub: 'Perdibles y Standout', cur: m.weaponsDone, max: m.weaponsTotal },
    { attr: 'data-jump-tab="vehicles"', img: 'progress/vehicles/royal-ruby-emerus.webp', badge: `${m.vehDone}/${m.vehTotal}`, title: 'Coches y Randy', sub: `Randy: ${m.randyDone}/${m.randyTotal}`, cur: m.vehDone, max: m.vehTotal },
    { attr: 'data-open-codes="1"', img: 'wallpapers/thumbs/robbery-landscape.webp', badge: `${totalCodesCount} códigos`, title: 'Códigos de Cajas', sub: 'Cajas, puertas y ordenadores', cur: 0, max: 0 },
    { attr: 'data-jump-tab="gangs"', img: 'wallpapers/thumbs/rooftop-landscape.webp', badge: `${m.gangEffective}/39`, title: 'Bandas y Bancos', sub: `Cámaras: ${m.vaultsDone}/8 · Bancos: ${m.banksDone}/22`, cur: m.gangEffective, max: 39 },
    { attr: 'data-jump-tab="hunting"', img: 'progress/wildlife/unique-panther.webp', badge: `${m.bretDone}/15 · ${m.animalsCount}/100`, title: 'Caza y Colecciones', sub: `Cartas: ${m.cardSetsDone}/15`, cur: m.bretDone + m.animalsCount, max: 115 },
    { attr: 'data-jump-tab="cheats"', img: 'wallpapers/thumbs/beach-landscape.webp', badge: `${m.cheatsDone}/${m.cheatsTotal}`, title: '61 Trucos', sub: 'Códigos D-Pad y retos', cur: m.cheatsDone, max: m.cheatsTotal },
    { attr: 'data-jump-tab="achievements"', img: 'wallpapers/thumbs/motel-landscape.webp', badge: `${m.achDone}/55`, title: 'Logros y Trofeos', sub: `${m.achG} / 1000G`, cur: m.achDone, max: 55 }
  ];

  return `
    <!-- Vice City Hero Player Status -->
    <section class="vc-hero-banner p-4 sm:p-5 lg:p-6">
      <img src="${esc(getMfImgUrl('wallpapers/thumbs/jason-and-lucia-landscape.webp'))}" alt="Vice City GTA VI"
        width="1200" height="420" fetchpriority="high" decoding="async"
        class="vc-hero-bg" crossorigin="anonymous" referrerpolicy="no-referrer" />
      <div class="vc-hero-scrim"></div>
      <div class="relative z-10 space-y-3">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div class="space-y-1 max-w-2xl">
            <div class="text-xs font-semibold uppercase tracking-wider text-pink-400">${stageTag}</div>
            <h2 class="text-lg sm:text-xl font-bold leading-tight text-white">Ruta Táctica al 100% y Colección Completa de Leonida</h2>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${heroSub}</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <div class="flex items-center gap-2 bg-slate-950/80 border border-slate-700/80 rounded-lg px-3 py-1.5 backdrop-blur-sm">
              <div class="text-xs text-slate-300">% En juego:</div>
              <input id="inputOfficialPct" data-official-pct-input="1" type="number" step="0.1" min="0" max="100" inputmode="decimal" value="${userState.officialPct}"
                class="w-16 text-right font-mono font-bold text-sm sm:text-base bg-transparent text-white border-b border-slate-500 focus:outline-none focus:border-pink-400 tabular-nums" />
              <span class="text-sm sm:text-base font-bold text-white">%</span>
            </div>
            <button type="button" id="btnSyncEstPct" data-sync-est-pct="1" title="Igualar tu % al estimado por el checklist (${m.estPct}%)"
              class="text-xs px-2.5 py-2 rounded-lg bg-slate-950/80 border border-slate-700 text-slate-200 hover:border-pink-400 cursor-pointer font-mono tabular-nums backdrop-blur-sm">
              Est. ${m.estPct}% ↻
            </button>
          </div>
        </div>

        ${progressBar(userState.officialPct, 100, '--primary')}
        ${heroBreakdownStrip}

        <div class="pt-1 flex flex-wrap items-center gap-2">
          <button type="button" data-jump-tab="zonas" class="text-sm px-4 py-2 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 font-bold cursor-pointer shadow-lg">🗺️ Abrir Mapa HD →</button>
          <button type="button" data-jump-tab="database" class="text-xs px-3 py-1.5 rounded-lg bg-slate-900/75 border border-slate-600 text-slate-200 hover:border-pink-400 font-medium cursor-pointer">📚 Base de Datos</button>
          <button type="button" data-open-copilot="route" class="text-xs px-3 py-1.5 rounded-lg bg-slate-900/75 border border-slate-600 text-slate-200 hover:border-pink-400 font-medium cursor-pointer">🎯 Copiloto</button>
          <button type="button" data-open-codes="1" class="text-xs px-3 py-1.5 rounded-lg bg-slate-900/75 border border-slate-600 text-slate-200 hover:border-pink-400 font-medium cursor-pointer">🔑 ${totalCodesCount} Códigos</button>
        </div>
      </div>
    </section>

    ${nextBestStepHtml}

    <!-- MetaForge-Style Visual Bento Hub with Live Progress -->
    <section id="resumenBentoHub" class="space-y-2.5 sm:space-y-3">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <button type="button" data-jump-tab="zonas" class="bento-card bento-card-lg">
          <img src="${esc(getMfImgUrl('wallpapers/thumbs/vice-city-postcard-landscape.webp'))}" alt="Mapa Interactivo HD de Leonida"
            width="640" height="360" loading="lazy" decoding="async"
            class="bento-bg" crossorigin="anonymous" referrerpolicy="no-referrer" />
          <div class="bento-scrim"></div>
          <span class="bento-badge">🗺️ 9.660 pines</span>
          <div class="bento-body">
            <div class="text-base sm:text-lg font-bold leading-snug text-white">Mapa Interactivo HD de Leonida</div>
            <div class="text-xs text-slate-300">Tiles HD · Pines visuales · Pop-ups con foto y códigos</div>
          </div>
        </button>

        <button type="button" data-jump-tab="database" class="bento-card bento-card-lg">
          <div class="bento-split">
            <img src="${esc(getMfImgUrl('progress/vehicles/andrew-nodes-thrax.webp'))}" alt="Andrew Node Thrax"
              width="320" height="360" loading="lazy" decoding="async"
              crossorigin="anonymous" referrerpolicy="no-referrer" />
            <img src="${esc(getMfImgUrl('progress/weapons/cold-war-556.webp'))}" alt="Cold War 556"
              width="320" height="360" loading="lazy" decoding="async"
              crossorigin="anonymous" referrerpolicy="no-referrer" />
          </div>
          <div class="bento-scrim"></div>
          <span class="bento-badge">⚖️ 560 coches · 203 armas</span>
          <div class="bento-body">
            <div class="text-base sm:text-lg font-bold leading-snug text-white">Base de Datos y Comparador</div>
            <div class="text-xs text-slate-300">Compara stats cara a cara, precios, calibres, fauna y salto al mapa</div>
          </div>
        </button>
      </div>

      <div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
        ${smallBentoCards.map(bc => {
          const pct = bc.max > 0 ? Math.min(100, Math.round((bc.cur / bc.max) * 100)) : 0;
          const doneB = bc.max > 0 && bc.cur >= bc.max;
          return `
            <button type="button" ${bc.attr} class="bento-card bento-card-sm">
              <img src="${esc(getMfImgUrl(bc.img))}" alt="${esc(bc.title)}" width="320" height="180" loading="lazy" decoding="async" class="bento-bg"
                crossorigin="anonymous" referrerpolicy="no-referrer" />
              <div class="bento-scrim"></div>
              <span class="bento-badge" ${doneB ? 'style="border-color:rgba(74,222,128,0.65);color:#86efac;"' : ''}>${doneB ? '✓ ' : ''}${esc(bc.badge)}</span>
              <div class="bento-body">
                <div class="text-xs sm:text-sm font-bold leading-snug text-white">${esc(bc.title)}</div>
                <div class="text-[11px] text-slate-300 truncate">${esc(bc.sub)}</div>
                ${bc.max > 0 ? `
                  <div class="mt-1 w-full h-1 rounded-full bg-white/15 overflow-hidden">
                    <div class="h-full rounded-full" style="width:${pct}%;background:${doneB ? '#22c55e' : '#ec4899'};"></div>
                  </div>
                ` : ''}
              </div>
            </button>
          `;
        }).join('')}
      </div>
    </section>

    ${renderFold('resumen.planner', '⚡ Planificador "¿Qué hago ahora?"', `${plan.stops.length} paradas · ~${plan.estMinutes} min`, plannerBody, {
      defaultOpen: true,
      subtitle: plan.subtitle
    })}

    ${renderFold('resumen.cards', '📊 Progreso Detallado por Sección', `${cards.length} secciones`, cardsBody, {
      defaultOpen: false,
      subtitle: 'Acceso rápido a las 15 secciones (Garajes, Tiro/Drones, Buceo/Kenton, Easter Eggs, Ropa/Dinero…).'
    })}

    ${renderFold('resumen.tips', '🎯 Orden Táctico Recomendado y Recordatorios Anti-Error', 'Guía rápida', tipsBody, {
      defaultOpen: false,
      compact: true,
      subtitle: 'Consejos clave sobre Randy, garajes, cámaras, perdibles de Cap. 1 y trucos.'
    })}

    ${customHtml}
  `;
}

function renderChecklist100(m) {
  const groups = ['Historia y Tareas', 'Exploración y Actividades', 'Descubrimiento'];
  const c100Complete = m.c100Total > 0 && m.c100Completed >= m.c100Total;
  const bd = compute100Breakdown(m);
  return `
    <section class="rounded-xl bg-[var(--card)] border border-[var(--border)] p-4 space-y-2 ${c100Complete ? 'card-completed' : ''}">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="text-base font-bold">🏆 Checklist Oficial 100% — Los 35 Requisitos ("A Long Road" · 100G)</h2>
            <span class="pill pill-accent font-semibold whitespace-nowrap">🏆 100% Oficial</span>
            ${c100Complete ? `<span class="pill pill-done font-semibold whitespace-nowrap">✓ Completado</span>` : ''}
          </div>
          <p class="text-xs text-[var(--muted-foreground)]">
            Nada es perdible tras la historia. Los requisitos vinculados y sus logros se actualizan solos.
          </p>
        </div>
        <a href="${D.MAPS.checklist_100}" target="_blank" rel="noopener noreferrer"
          class="text-xs px-3 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--link)] hover:underline font-medium">
          📖 Guía 100% PowerPyx ↗
        </a>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tabular-nums">
        <div class="flex flex-wrap items-center gap-2">
          <span>Requisitos completados: <strong>${m.c100Completed} / ${m.c100Total}</strong></span>
          <span class="pill ${m.strictDone >= m.strictTotal ? 'pill-done' : 'pill-muted'}">🎯 Estrictos: <strong>${m.strictDone}/${m.strictTotal}</strong></span>
        </div>
        <span>Estimado: <strong>${m.estPct}%</strong></span>
      </div>
      ${progressBar(m.c100Completed, m.c100Total, '--success')}
      <div id="c100BreakdownBox" class="c100-breakdown-box">
        <div class="c100-breakdown-summary">
          <span>
            ${bd.remainingTotal === 0
              ? '🏆 ¡35/35 bloques completados! ~0% restante'
              : `Faltan ${bd.remainingTotal} bloques: 🎯 ${bd.remainingStrict} estrictos · 📊 ${bd.remainingMargin} con margen · ~${bd.remainingWeightPct}% restante`}
          </span>
          <span class="text-[11px] font-mono text-[var(--muted-foreground)]">Desglose por grupo (peso oficial 100%)</span>
        </div>
        <div class="c100-breakdown-grid">
          ${bd.groups.map(g => {
            const grpPct = g.weightTotal > 0 ? Math.min(100, Math.round((g.weightEarned / g.weightTotal) * 100)) : 0;
            const grpDone = g.total > 0 && g.done >= g.total;
            return `
              <div class="c100-group-card">
                <div class="flex items-center justify-between gap-1.5">
                  <span class="text-xs font-bold truncate">${esc(g.name)}</span>
                  <span class="text-xs font-mono font-bold tabular-nums ${grpDone ? 'text-[var(--success)]' : ''}">${g.done}/${g.total}</span>
                </div>
                <div class="flex items-center justify-between gap-1 text-[11px] font-mono tabular-nums text-[var(--muted-foreground)]">
                  <span>${g.strictLeft === 0 ? '🎯 Estrictos ✓' : `🎯 ${g.strictLeft} estrictos pend.`}</span>
                  <span>${g.weightEarned}/${g.weightTotal}% (${grpPct}%)</span>
                </div>
                ${progressBar(g.weightEarned, g.weightTotal, grpDone ? '--success' : '--primary')}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </section>

    ${renderFoldControls('3 bloques del 100% oficial')}

    ${groups.map((gName, gIdx) => {
      const allInG = D.CHECKLIST_100.filter(i => i.group === gName);
      const doneInG = allInG.filter(i => m.c100Map[i.id]?.done).length;
      const items = allInG.filter(i => {
        const st = m.c100Map[i.id];
        return matchesFilters({ ...i, strict: i.strict, done: st.done });
      });
      if (items.length === 0) return '';
      const body = `
        <div class="cards-grid">
          ${items.map(item => {
            const st = m.c100Map[item.id];
            let ctrl = '';
            if (item.type === 'counter') {
              const maxCtrl = item.counterMax || item.target;
              const rawVal = Math.min(maxCtrl, st.rawCur !== undefined ? st.rawCur : st.cur);
              const unit = (item.id.includes('fenced') || item.id === 'c100.narcotics' || item.id === 'c100.jewelry' || item.id === 'c100.marked_bills') ? ' $' : '';
              ctrl = renderCounterControl(item.id, rawVal, maxCtrl, item.step || 1, unit);
              if (item.id === 'c100.cards') {
                const cardShortcuts = [
                  { attr: 'data-toggle-id="card.backyard_wrestling"', chk: isDone('card.backyard_wrestling', false), label: 'Set 1: Backyard Wrestling (12)' },
                  { attr: 'data-toggle-id="card.delights"', chk: isDone('card.delights', false), label: 'Set 2: Delights (18)' },
                  { attr: 'data-subtoggle-id="c100.cards::set3"', chk: isSubDone('c100.cards::set3', false) || m.cardSetsDone >= 3, label: 'Set 3: 3ª Colección completa' }
                ];
                ctrl += `
                  <div class="mt-2.5 pt-2 border-t border-[var(--card-border)] space-y-1.5">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <div class="text-[11px] text-[var(--muted-foreground)] font-medium">Sets completos (<em>Don't Touch My Deck</em> 30G = 3 sets · 100% = 15/18): <strong>${m.cardSetsDone}/15</strong></div>
                      <button type="button" data-jump-tab="collections" data-jump-fold="col.cards" class="text-[11px] px-2 py-0.5 rounded bg-[var(--secondary)] text-[var(--link)] hover:underline cursor-pointer font-semibold">🃏 Ver los 18 sets →</button>
                    </div>
                    <div class="flex flex-wrap gap-1.5">
                      ${cardShortcuts.map(cs => `
                        <label class="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg border border-[var(--border)] bg-[var(--background)] text-[11px] cursor-pointer select-none">
                          <input type="checkbox" ${cs.attr} ${cs.chk ? 'checked' : ''} class="w-3.5 h-3.5" />
                          <span class="${cs.chk ? 'line-through text-[var(--muted-foreground)]' : ''}">${esc(cs.label)}</span>
                        </label>
                      `).join('')}
                    </div>
                  </div>
                `;
              } else if (item.id === 'c100.meditation') {
                ctrl += `
                  <div class="mt-2 pt-2 border-t border-[var(--card-border)] flex flex-wrap items-center justify-between gap-2">
                    <span class="text-[11px] text-[var(--muted-foreground)]">Sesiones detalladas (Jason + Lucía): <strong>${m.meditationsDone}/18</strong></span>
                    <button type="button" data-jump-tab="collections" data-jump-fold="col.meds" class="text-[11px] px-2 py-0.5 rounded bg-[var(--secondary)] text-[var(--link)] hover:underline cursor-pointer font-semibold">🧘 Abrir los 10 puntos →</button>
                  </div>
                `;
              } else if (item.id === 'c100.playlists') {
                ctrl += `
                  <div class="mt-2 pt-2 border-t border-[var(--card-border)] flex flex-wrap items-center justify-between gap-2">
                    <span class="text-[11px] text-[var(--muted-foreground)]">Playlists detalladas: <strong>${m.uniquePlaylistsDone}/${m.uniquePlaylistsTotal} playlists · ${m.playlistsDone}/${m.playlistsTotal} pósters</strong></span>
                    <button type="button" data-jump-tab="collections" data-jump-fold="col.playlists" class="text-[11px] px-2 py-0.5 rounded bg-[var(--secondary)] text-[var(--link)] hover:underline cursor-pointer font-semibold">🎵 Ver pósters WAiNK →</button>
                  </div>
                `;
              } else if (item.id === 'c100.styles') {
                ctrl += `
                  <div class="mt-2 pt-2 border-t border-[var(--card-border)] flex flex-wrap items-center justify-between gap-2">
                    <span class="text-[11px] text-[var(--muted-foreground)]">Trajes secretos, máscaras y looks: <strong>${m.styleDone}/${m.styleTotal}</strong></span>
                    <button type="button" data-jump-tab="style_money" data-jump-fold="sm.style" class="text-[11px] px-2 py-0.5 rounded bg-[var(--secondary)] text-[var(--link)] hover:underline cursor-pointer font-semibold">👕 Ver guía Estilo →</button>
                  </div>
                `;
              } else if (item.id === 'c100.vehicles_fenced') {
                ctrl += `
                  <div class="mt-2 pt-2 border-t border-[var(--card-border)] flex flex-wrap items-center justify-between gap-2">
                    <span class="text-[11px] text-[var(--muted-foreground)]">Guía Moses (Cap. 2), Pay 'n' Spray y Lista Randy</span>
                    <button type="button" data-jump-tab="style_money" data-jump-fold="sm.money" class="text-[11px] px-2 py-0.5 rounded bg-[var(--secondary)] text-[var(--link)] hover:underline cursor-pointer font-semibold">💸 Ver guía Peristas →</button>
                  </div>
                `;
              }
            } else if (item.type === 'linked_counter') {
              ctrl = `
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-xs font-mono font-semibold tabular-nums">${st.cur} / ${item.target}</span>
                  <button type="button" data-jump-tab="${item.linkTab}" ${item.linkFold ? `data-jump-fold="${esc(item.linkFold)}"` : ''}
                    class="text-xs px-2.5 py-1 rounded-lg bg-[var(--secondary)] hover:opacity-90 cursor-pointer font-medium">
                    ${esc(item.linkLabel || 'Abrir guía y lista detallada →')}
                  </button>
                </div>
                <div class="mt-2">${progressBar(st.cur, item.target, st.done ? '--success' : '--primary')}</div>
              `;
            }
            return renderItemCard({
              id: item.id,
              tab: 'checklist100',
              title: item.title,
              zone: item.zone,
              badge: st.done ? '✓ Completo' : `${st.cur}/${item.target}`,
              extraBadges: [item.strict ? '🎯 Estricto (0 margen)' : `📊 Con margen (${item.target}/${item.totalInGame})`],
              strict: !!item.strict,
              done: st.done,
              hideCheckbox: item.type !== 'check',
              mapUrl: item.mapUrl,
              summary: item.summary,
              guide: item.guide,
              customControlsHtml: ctrl
            });
          }).join('')}
        </div>
      `;
      return renderFold(`c100.g${gIdx}`, esc(gName), `${doneInG}/${allInG.length}`, body, {
        defaultOpen: gIdx === 0,
        completed: allInG.length > 0 && doneInG >= allInG.length
      });
    }).join('')}
  `;
}

function renderRandy(m) {
  const items = D.RANDY.filter(r => matchesFilters({ ...r, done: isDone(r.id, r.defaultDone) }));
  const randyComplete = m.randyTotal > 0 && m.randyDone >= m.randyTotal;
  return `
    <section class="rounded-xl bg-[var(--card)] border border-[var(--border)] p-4 space-y-2.5 ${randyComplete ? 'card-completed' : ''}">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="text-base font-bold">🚗 Lista de Deseos de Randy — Los ${m.randyTotal} Vehículos (${m.randyDone} / ${m.randyTotal})</h2>
            ${randyComplete ? `<span class="pill pill-done font-semibold whitespace-nowrap">✓ Completado</span>` : ''}
          </div>
          <p class="text-xs text-[var(--muted-foreground)]">
            Bono impecable: <strong>repara siempre al 100% en la gasolinera al norte del taller de Randy</strong> para cobrar hasta +10.000 $ extra. Al marcar <em>Mansion Thrax</em> se auto-desbloquea el logro <strong>Supply & Demand (20G)</strong>.
          </p>
        </div>
        <a href="${D.MAPS.randy_guide}" target="_blank" rel="noopener noreferrer"
          class="text-xs px-3 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--link)] hover:underline font-medium">
          🗺️ Mapa y Guía Randy ↗
        </a>
      </div>
      ${progressBar(m.randyDone, m.randyTotal, randyComplete ? '--success' : '--primary')}
    </section>

    <section class="cards-grid">
      ${items.map(r => renderItemCard({
        id: r.id,
        title: r.title,
        zone: r.zone,
        subzone: `${r.subzone} · ${r.requirements}`,
        badge: r.priority === 'critica' ? '★ MISIÓN FINAL' : (r.priority === 'mision' ? 'Encargo Fijo' : 'Pizarra Randy'),
        extraBadges: [r.safeCode ? `Código: ${r.safeCode}` : '', r.reward].filter(Boolean),
        safeCode: r.safeCode || '',
        done: isDone(r.id, r.defaultDone),
        mapUrl: r.mapUrl,
        altMapUrl: r.altMapUrl,
        summary: r.summary,
        guide: r.guide
      })).join('')}
    </section>
  `;
}

function renderGarages(m) {
  const cats = ['Desbloqueables por Misión / Secreto', 'Comprables (Vice City Real Estate)', 'Desbloqueados por Historia', 'Opcional (Edición / GTA+)'];
  const murals = D.MURALS_1010.filter(x => matchesFilters({ ...x, done: isDone(x.id, false) }));
  const garagesComplete = m.garagesDone >= 18;
  return `
    <section class="rounded-xl bg-[var(--card)] border border-[var(--border)] p-4 space-y-2.5 ${garagesComplete ? 'card-completed' : ''}">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="text-base font-bold">🏠 Garajes (${m.garagesDone} / 18 Desbloqueables) + Murales 1010 (${m.muralsDone}/5)</h2>
            <span class="pill pill-accent font-semibold whitespace-nowrap">🏆 18 Desbloqueables</span>
            <span class="pill pill-scope whitespace-nowrap">✨ 3 Opcionales (Edición / GTA+)</span>
            ${garagesComplete ? `<span class="pill pill-done font-semibold whitespace-nowrap">✓ Completado</span>` : ''}
          </div>
          <p class="text-xs text-[var(--muted-foreground)] mt-1">
            Código Del Rio Blvd: <code class="kbd-code">92665</code> · Southside Storage: <code class="kbd-code">1010</code>.
          </p>
        </div>
        <div class="flex gap-1.5">
          <a href="${D.MAPS.garages}" target="_blank" rel="noopener noreferrer"
            class="text-xs px-3 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--link)] hover:underline font-medium">
            🗺️ Mapa Garajes ↗
          </a>
          <a href="${D.MAPS.murals_1010}" target="_blank" rel="noopener noreferrer"
            class="text-xs px-3 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--link)] hover:underline font-medium">
            🎨 Murales 1010 ↗
          </a>
        </div>
      </div>
      ${renderBugAlertStrip(KNOWN_GAME_BUGS.garage_full)}
      ${progressBar(m.garagesDone, 18, garagesComplete ? '--success' : '--primary')}
    </section>

    ${renderFoldControls('Murales 1010 y 4 categorías de garajes')}

    <!-- 5 Murales 1010 Block -->
    ${murals.length > 0 ? renderFold(
      'garages.murals',
      `🎨 Secreto de los 5 Murales 1010 → Southside Storage + Cheetah '95`,
      `${m.muralsDone}/5`,
      `<div class="cards-grid">
        ${murals.map(mu => renderItemCard({
          id: mu.id,
          title: mu.title,
          zone: mu.zone,
          subzone: mu.subzone,
          badge: 'Mural 1010',
          done: isDone(mu.id, false),
          mapUrl: mu.mapUrl,
          guide: mu.guide
        })).join('')}
      </div>`,
      {
        defaultOpen: true,
        completed: m.muralsDone >= 5,
        subtitle: 'Usa CÁMARA del móvil (NO WAiNK) para fotografiar los 5 murales.',
        rightHtml: '<span class="pill pill-accent whitespace-nowrap">🏆 Desbloqueables</span>'
      }
    ) : ''}

    ${cats.map((cat, idx) => {
      const allInCat = D.GARAGES.filter(g => g.category === cat);
      const doneInCat = allInCat.filter(g => isDone(g.id, g.defaultDone)).length;
      const items = allInCat.filter(g => matchesFilters({ ...g, done: isDone(g.id, g.defaultDone) }));
      if (items.length === 0) return '';
      const isOptCat = cat.startsWith('Opcional');
      const body = `
        <div class="cards-grid">
          ${items.map(g => renderItemCard({
            id: g.id,
            title: g.title,
            zone: g.zone,
            subzone: `${g.unlock} · ${g.spots} plaza${g.spots > 1 ? 's' : ''}`,
            badge: `${g.spots} plaza${g.spots > 1 ? 's' : ''}`,
            done: isDone(g.id, g.defaultDone),
            mapUrl: g.mapUrl,
            summary: g.summary,
            guide: g.guide
          })).join('')}
        </div>
      `;
      return renderFold(`garages.c${idx}`, esc(cat), `${doneInCat}/${allInCat.length}`, body, {
        defaultOpen: idx === 0,
        completed: allInCat.length > 0 && doneInCat >= allInCat.length,
        subtitle: isOptCat ? 'Exclusivo de edición/suscripción: NO cuenta para los 18 desbloqueables ni para el 100%.' : '',
        rightHtml: isOptCat
          ? '<span class="pill pill-scope whitespace-nowrap">✨ Opcional (Edición / GTA+)</span>'
          : '<span class="pill pill-accent whitespace-nowrap">🏆 Desbloqueables</span>'
      });
    }).join('')}
  `;
}

function renderRobberies(m) {
  const vaults = D.VAULTS.filter(v => matchesFilters({ ...v, done: isDone(v.id, v.defaultDone) }));
  const smalls = D.SMALL_BANKS.filter(b => matchesFilters({ ...b, done: isDone(b.id, b.defaultDone) }));
  const bigBanks = (D.LARGE_BANK_JOBS || []).filter(b => matchesFilters({ ...b, done: isDone(b.id, b.defaultDone) }));
  const loans = D.PAYDAY_LOANS.filter(l => matchesFilters({ ...l, done: isDone(l.id, l.defaultDone) }));
  const codeGuideBody = `
    <div class="space-y-2 text-xs leading-relaxed text-[var(--muted-foreground)]">
      <div>En atracos libres los códigos de bancos y tiendas <strong>cambian en cada robo</strong> (no hay código fijo):</div>
      <div>• <strong>Método 1 (Personal):</strong> pulsa <code class="kbd-code">L3 + R3</code> (Concentración) al entrar → el juego resalta al empleado que sabe el código; apúntale y pulsa <em>¿Código de caja fuerte?</em></div>
      <div>• <strong>Método 2 (PC Oficina):</strong> entra en el despacho o sala de seguridad y lee el correo del ordenador → el juego guarda el código en tus <strong>Notas</strong> abajo a la derecha.</div>
      <div>• <strong>Método 3 (Fuerza / Chivatazo):</strong> compra chivatazo a Yasmani (5k–10k $) o vuela la caja con <strong>C4</strong> (185 $ en Iron &amp; Oak). En las <strong>8 Grandes Cámaras</strong>, entra cuando el furgón blindado abra la puerta acorazada con <strong>Dye Pack Jammer</strong>.</div>
      <div class="pt-1.5 border-t border-[var(--card-border)] flex flex-wrap items-center gap-x-3 gap-y-1">
        <strong class="text-[var(--foreground)]">💰 Potencial total:</strong>
        <span>8 Cámaras: <strong class="text-[var(--success)]">1.230.000 $</strong></span>
        <span>· 14 Bancos peq.: <strong class="text-[var(--success)]">355.000 $</strong></span>
        <span>· 35 Smash 'n' Grab (34 para 100%): <strong class="text-[var(--success)]">582.000 $</strong></span>
        <span>· 10 Alijos: <strong class="text-[var(--success)]">49.685 $</strong></span>
      </div>
    </div>
  `;

  const banks22Body = `
    <div class="space-y-4">
      ${smalls.length > 0 ? `
        <div class="space-y-2">
          <h4 class="text-xs sm:text-sm font-bold px-0.5 text-[var(--primary)]">🏦 14 Bancos Pequeños (${m.smallBanksDone}/14 · Caja registradora + Caja fuerte)</h4>
          <div class="cards-grid">
            ${smalls.map(b => renderItemCard({
              id: b.id, title: b.title, zone: b.zone,
              subzone: `Botín: ${b.take} · Seguridad: ${b.security}`,
              badge: 'Banco Pequeño',
              extraBadges: [b.safeCode ? `Código: ${b.safeCode}` : '', getRobberyProgressBadgeText(b.id)].filter(Boolean),
              safeCode: b.safeCode,
              done: isDone(b.id, b.defaultDone),
              mapUrl: b.mapUrl, guide: b.guide,
              customControlsHtml: buildRobberyCompoundControlsHtml(b.id, b.defaultDone)
            })).join('')}
          </div>
        </div>
      ` : ''}
      ${bigBanks.length > 0 ? `
        <div class="space-y-2">
          <h4 class="text-xs sm:text-sm font-bold px-0.5 text-[var(--warning)]">🏛️ 8 Bancos Grandes como Atraco a Banco (${m.largeBanksDone}/8 · 100% independiente de su cámara)</h4>
          <div class="cards-grid">
            ${bigBanks.map(b => renderItemCard({
              id: b.id, title: b.title, zone: b.zone,
              subzone: `${b.take} · Seguridad: ${b.security}`,
              badge: 'Banco Grande',
              extraBadges: [b.safeCode ? `Código: ${b.safeCode}` : '', getRobberyProgressBadgeText(b.id)].filter(Boolean),
              safeCode: b.safeCode,
              done: isDone(b.id, b.defaultDone),
              mapUrl: b.mapUrl, guide: b.guide,
              customControlsHtml: buildRobberyCompoundControlsHtml(b.id, b.defaultDone)
            })).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;

  return `
    <section class="rounded-xl bg-[var(--card)] border border-[var(--border)] p-4 space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="text-base font-bold">🏦 Cámaras Acorazadas (${m.vaultsDone}/8) · Atracos a Bancos (${m.banksDone}/22) · Préstamos (${m.loansDone}/7)</h2>
          <p class="text-xs text-[var(--muted-foreground)]">
            <strong>Desglose por objetivo + 100% separados:</strong> marca por separado <em>💵 Cajas registradoras</em>, <em>🔐 Caja fuerte</em> y <em>🏦 Cámara acorazada</em> en cada banco o desde <strong>Mi Mapa HD</strong>. Al completar Cajas + Caja fuerte se marca el Atraco a Banco (0/22); marcar una Cámara (0/8) nunca marca el atraco ni al revés.
          </p>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <button type="button" data-open-codes="1"
            class="text-xs px-3 py-1.5 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 font-semibold cursor-pointer">
            🔑 ${collectAllCodes(m).length} Códigos
          </button>
          <a href="${D.MAPS.banks_guide}" target="_blank" rel="noopener noreferrer"
            class="text-xs px-3 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--link)] hover:underline font-medium">
            🗺️ 22 Bancos ↗
          </a>
          <a href="${D.MAPS.payday_loans}" target="_blank" rel="noopener noreferrer"
            class="text-xs px-3 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--link)] hover:underline font-medium">
            🗺️ 7 Préstamos ↗
          </a>
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs">
        <button type="button" data-open-fold="robberies.vaults"
          class="text-left p-2.5 rounded-lg bg-[var(--background)] border border-[var(--card-border)] hover:border-[var(--primary)] cursor-pointer transition ${m.vaultsDone >= 8 ? 'card-completed' : ''}">
          <div class="flex items-center justify-between gap-1.5 font-semibold mb-1">
            <span>🔐 Cámaras Acorazadas: ${m.vaultsDone} / 8</span>
            ${m.vaultsDone >= 8 ? `<span class="text-[var(--success)] font-bold shrink-0">✓</span>` : `<span class="text-[var(--muted-foreground)]">↓</span>`}
          </div>
          ${progressBar(m.vaultsDone, 8, m.vaultsDone >= 8 ? '--success' : '--primary')}
          <div class="text-[11px] ${m.vaultsDone >= 8 ? 'text-[var(--success)] font-semibold' : 'text-[var(--muted-foreground)]'} mt-1">${m.vaultsDone >= 8 ? '✓ Completado · 8/8 cámaras' : 'Requisito 100% aparte · Logro a 5/8'}</div>
        </button>
        <button type="button" data-open-fold="robberies.banks22"
          class="text-left p-2.5 rounded-lg bg-[var(--background)] border border-[var(--card-border)] hover:border-[var(--primary)] cursor-pointer transition ${m.banksDone >= 22 ? 'card-completed' : ''}">
          <div class="flex items-center justify-between gap-1.5 font-semibold mb-1">
            <span>🏦 Atracos a Bancos: ${m.banksDone} / 22</span>
            ${m.banksDone >= 22 ? `<span class="text-[var(--success)] font-bold shrink-0">✓</span>` : `<span class="text-[var(--muted-foreground)]">↓</span>`}
          </div>
          ${progressBar(m.banksDone, 22, m.banksDone >= 22 ? '--success' : '--primary')}
          <div class="text-[11px] ${m.banksDone >= 22 ? 'text-[var(--success)] font-semibold' : 'text-[var(--muted-foreground)]'} mt-1">${m.banksDone >= 22 ? '✓ Completado · 22/22 bancos' : `${m.smallBanksDone}/14 peq. + ${m.largeBanksDone}/8 grandes (aparte)`}</div>
        </button>
        <button type="button" data-open-fold="robberies.loans"
          class="text-left p-2.5 rounded-lg bg-[var(--background)] border border-[var(--card-border)] hover:border-[var(--primary)] cursor-pointer transition ${m.loansDone >= 7 ? 'card-completed' : ''}">
          <div class="flex items-center justify-between gap-1.5 font-semibold mb-1">
            <span>💸 Préstamos (Payday): ${m.loansDone} / 7</span>
            ${m.loansDone >= 7 ? `<span class="text-[var(--success)] font-bold shrink-0">✓</span>` : `<span class="text-[var(--muted-foreground)]">↓</span>`}
          </div>
          ${progressBar(m.loansDone, 7, m.loansDone >= 7 ? '--success' : '--primary')}
          <div class="text-[11px] ${m.loansDone >= 7 ? 'text-[var(--success)] font-semibold' : 'text-[var(--muted-foreground)]'} mt-1">${m.loansDone >= 7 ? '✓ Completado · 7/7 locales' : 'Requisito 100% aparte (7 locales)'}</div>
        </button>
      </div>
    </section>

    ${renderFold('robberies.howcodes', '🎲 Cómo sacar el código de cualquier banco o Payday Loan + Botín total', 'Guía rápida', codeGuideBody, {
      defaultOpen: false,
      compact: true,
      accent: 'warn',
      subtitle: 'L3+R3 (empleado), PC de oficina, Yasmani, C4 y furgones blindados.'
    })}

    ${renderFoldControls('3 requisitos 100% independientes (8 cámaras · 22 bancos · 7 préstamos)')}

    ${vaults.length > 0 ? renderFold(
      'robberies.vaults',
      '🔐 Las 8 Cámaras Acorazadas (Requisito 100% independiente · hasta 205.000 $ c/u)',
      `${m.vaultsDone}/8`,
      `<div class="cards-grid">
        ${vaults.map(v => renderItemCard({
          id: v.id, title: v.title, zone: v.zone,
          subzone: `Botín: ${v.take} · Seguridad: ${v.security}`,
          badge: 'Cámara Acorazada',
          extraBadges: [v.safeCode ? `Código: ${v.safeCode}` : '', getRobberyProgressBadgeText(v.id)].filter(Boolean),
          safeCode: v.safeCode,
          done: isDone(v.id, v.defaultDone),
          mapUrl: v.mapUrl, guide: v.guide,
          customControlsHtml: buildRobberyCompoundControlsHtml(v.id, v.defaultDone)
        })).join('')}
      </div>`,
      { defaultOpen: true, completed: m.vaultsDone >= 8, subtitle: 'Solo cuenta para "Cámaras Acorazadas (0/8)" y el logro Maximum Withdrawal (5/8).' }
    ) : ''}

    ${(smalls.length + bigBanks.length) > 0 ? renderFold(
      'robberies.banks22',
      '🏦 Los 22 Atracos a Bancos (Requisito 100% independiente · 14 pequeños + 8 grandes)',
      `${m.banksDone}/22`,
      banks22Body,
      { defaultOpen: false, completed: m.banksDone >= 22, subtitle: 'Solo cuenta para "Atracos a Bancos Completados (0/22)". No modifica las Cámaras Acorazadas.' }
    ) : ''}

    ${loans.length > 0 ? renderFold(
      'robberies.loans',
      '💸 Los 7 Préstamos a Corto Plazo (Payday Loans)',
      `${m.loansDone}/7`,
      `<div class="cards-grid">
        ${loans.map(l => renderItemCard({
          id: l.id, title: l.title, zone: l.zone,
          subzone: `Botín: ${l.take} · Seguridad: ${l.security}`,
          badge: 'Payday Loan',
          extraBadges: [getRobberyProgressBadgeText(l.id)].filter(Boolean),
          done: isDone(l.id, l.defaultDone),
          mapUrl: l.mapUrl, guide: l.guide,
          customControlsHtml: buildRobberyCompoundControlsHtml(l.id, l.defaultDone)
        })).join('')}
      </div>`,
      { defaultOpen: false, completed: m.loansDone >= 7 }
    ) : ''}
  `;
}

function renderGangs(m) {
  const gangsOrder = [...new Set(D.GANG_OPS.map(g => g.gang))];
  const gangsComplete = m.gangEffective >= 39;
  return `
    <section class="rounded-xl bg-[var(--card)] border border-[var(--border)] p-4 space-y-3 ${gangsComplete ? 'card-completed' : ''}">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="text-base font-bold">💀 Operaciones de Banda (${m.gangEffective} / 39)</h2>
            ${gangsComplete ? `<span class="pill pill-done font-semibold whitespace-nowrap">✓ Completado</span>` : ''}
          </div>
          <p class="text-xs text-[var(--muted-foreground)]">
            19 salen por historia y 20 son ocultas (aparecen en amarillo al acercarte). Recoge TODOS los <strong>?</strong> (armas únicas, relojes, cajas fuertes y vehículos).
          </p>
        </div>
        <a href="${D.MAPS.gangs_guide}" target="_blank" rel="noopener noreferrer"
          class="text-xs px-3 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--link)] hover:underline font-medium">
          🗺️ Mapa 39 Bandas ↗
        </a>
      </div>
      <div class="p-3 rounded-lg bg-[var(--background)] border border-[var(--card-border)]">
        <div class="text-xs font-semibold mb-1.5">Contador total de Operaciones de Banda (marcadas abajo: ${m.gangCheckedCount}):</div>
        ${renderCounterControl('c100.gang_ops', m.gangEffective, 39, 1)}
      </div>
    </section>

    ${renderFoldControls(`${gangsOrder.length} bandas · 39 operaciones`)}

    ${gangsOrder.map((gangName, idx) => {
      const allInG = D.GANG_OPS.filter(g => g.gang === gangName);
      const doneInG = allInG.filter(g => isDone(g.id, false)).length;
      const items = allInG.filter(g => matchesFilters({ ...g, done: isDone(g.id, false) }));
      if (items.length === 0) return '';
      const body = `
        <div class="cards-grid">
          ${items.map(g => renderItemCard({
            id: g.id,
            title: g.title,
            zone: g.zone,
            subzone: `${g.subzone} · Valiosos: ${g.valuables}`,
            badge: `Código: ${g.safeCode}`,
            safeCode: g.safeCode,
            done: isDone(g.id, false),
            mapUrl: g.mapUrl,
            guide: g.guide
          })).join('')}
        </div>
      `;
      return renderFold(`gangs.g${idx}`, `⚔️ ${esc(gangName)}`, `${doneInG}/${allInG.length}`, body, {
        defaultOpen: idx === 0,
        completed: allInG.length > 0 && doneInG >= allInG.length
      });
    }).join('')}
  `;
}

function renderRangesDrones(m) {
  const ranges = D.SHOOTING_RANGES.filter(r => {
    let gd = 0; for (let i = 0; i < r.golds; i++) if (isSubDone(`${r.id}::g${i}`, false)) gd++;
    return matchesFilters({ ...r, done: gd >= r.golds });
  });
  const drones = D.DRONE_VENUES.filter(v => {
    let dd = 0; for (let i = 1; i <= 3; i++) if (isSubDone(`${v.id}::r${i}`, false)) dd++;
    return matchesFilters({ ...v, done: dd >= 3 });
  });

  const rangesBody = `
    <div class="cards-grid">
      ${ranges.map(r => {
        let gd = 0;
        const checksHtml = r.tiers.map((tier, idx) => {
          const sid = `${r.id}::g${idx}`;
          const chk = isSubDone(sid, false);
          if (chk) gd++;
          return `
            <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[var(--border)] bg-[var(--background)] text-xs cursor-pointer select-none">
              <input type="checkbox" data-subtoggle-id="${esc(sid)}" ${chk ? 'checked' : ''} class="w-3.5 h-3.5" />
              <span class="${chk ? 'line-through text-[var(--muted-foreground)]' : ''}">🥇 ${esc(tier)}</span>
            </label>
          `;
        }).join('');
        return renderItemCard({
          id: r.id, title: r.title, zone: r.zone, subzone: r.venue,
          badge: `${gd}/${r.golds} Oros`,
          done: gd >= r.golds, hideCheckbox: true,
          mapUrl: r.mapUrl, guide: r.guide,
          customControlsHtml: `<div class="flex flex-wrap gap-1.5">${checksHtml}</div>`
        });
      }).join('')}
    </div>
  `;

  const dronesBody = `
    <div class="cards-grid">
      ${drones.map(v => {
        let dd = 0;
        const labels = [`C1 (Par ${v.par1})`, `C2 (Par ${v.par2})`, `C3 (Solo terminar)`];
        const checksHtml = labels.map((lbl, idx) => {
          const sid = `${v.id}::r${idx + 1}`;
          const chk = isSubDone(sid, false);
          if (chk) dd++;
          return `
            <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[var(--border)] bg-[var(--background)] text-xs cursor-pointer select-none">
              <input type="checkbox" data-subtoggle-id="${esc(sid)}" ${chk ? 'checked' : ''} class="w-3.5 h-3.5" />
              <span class="${chk ? 'line-through text-[var(--muted-foreground)]' : ''}">${esc(lbl)}</span>
            </label>
          `;
        }).join('');
        return renderItemCard({
          id: v.id, title: v.title, zone: v.zone, subzone: v.races,
          badge: `${dd}/3 · Dif: ${v.difficulty}`,
          done: dd >= 3, hideCheckbox: true,
          mapUrl: v.mapUrl, guide: v.guide,
          customControlsHtml: `<div class="flex flex-wrap gap-1.5">${checksHtml}</div>`
        });
      }).join('')}
    </div>
  `;

  return `
    <section class="rounded-xl bg-[var(--card)] border border-[var(--border)] p-4 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="text-base font-bold">🎯 Galerías de Tiro (${m.rangeGoldsDone}/42 Oros) & 🛸 Drones Top Fun (${m.dronesDone}/42)</h2>
          <p class="text-xs text-[var(--muted-foreground)]">
            Marca cada medalla de oro y cada circuito de dron individualmente. Se suman al instante a tu Checklist 100%.
          </p>
        </div>
        <div class="flex gap-1.5">
          <a href="${D.MAPS.shooting_ranges}" target="_blank" rel="noopener noreferrer"
            class="text-xs px-3 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--link)] hover:underline font-medium">
            🗺️ Mapa Tiro ↗
          </a>
          <a href="${D.MAPS.drone_races}" target="_blank" rel="noopener noreferrer"
            class="text-xs px-3 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--link)] hover:underline font-medium">
            🗺️ Mapa 14 Drones ↗
          </a>
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
        <div class="p-2.5 rounded-lg bg-[var(--background)] border border-[var(--card-border)] ${m.rangeGoldsDone >= 42 ? 'card-completed' : ''}">
          <div class="flex items-center justify-between gap-2 font-semibold mb-1">
            <span>Galerías de Tiro (Oro): ${m.rangeGoldsDone} / 42 (Logro The Shootist · 40G)</span>
            ${m.rangeGoldsDone >= 42 ? `<span class="pill pill-done font-semibold whitespace-nowrap shrink-0">✓ Completado</span>` : ''}
          </div>
          ${progressBar(m.rangeGoldsDone, 42, m.rangeGoldsDone >= 42 ? '--success' : '--primary')}
        </div>
        <div class="p-2.5 rounded-lg bg-[var(--background)] border border-[var(--card-border)] ${m.dronesDone >= 42 ? 'card-completed' : ''}">
          <div class="flex items-center justify-between gap-2 font-semibold mb-1">
            <span>Drones Top Fun: ${m.dronesDone} / 42 (Logro Top Fun · 15G)</span>
            ${m.dronesDone >= 42 ? `<span class="pill pill-done font-semibold whitespace-nowrap shrink-0">✓ Completado</span>` : ''}
          </div>
          ${progressBar(m.dronesDone, 42, m.dronesDone >= 42 ? '--success' : '--primary')}
        </div>
      </div>
    </section>

    ${(ranges.length > 0 || drones.length > 0) ? renderFoldControls('2 bloques de tiro y drones') : ''}

    ${ranges.length > 0 ? renderFold('rd.ranges', '🔫 Galerías de Tiro — Griffin (18 Oros) y Rodgers Ranch (24 Oros)', `${m.rangeGoldsDone}/42`, rangesBody, {
      defaultOpen: true,
      completed: m.rangeGoldsDone >= 42,
      subtitle: 'Compra el pase de 5 $ al dependiente en cada galería para activar los desafíos.'
    }) : ''}

    ${drones.length > 0 ? renderFold('rd.drones', '🛸 Las 14 Sedes de Drones Top Fun (42 Contrarrelojes)', `${m.dronesDone}/42`, dronesBody, {
      defaultOpen: false,
      completed: m.dronesDone >= 42,
      subtitle: 'En C3 basta con terminar sin tiempo límite. Baja sensibilidad de cámara a ≤ 4.'
    }) : ''}
  `;
}

function renderDiving(m) {
  const wrecks = D.KENTON_WRECKS.filter(w => matchesFilters({ ...w, done: isDone(w.id, w.defaultDone) }));
  const guides = D.DIVING_GUIDE.filter(g => matchesFilters({ ...g, done: isDone(g.id, false) }));
  const guidesDone = D.DIVING_GUIDE.filter(g => isDone(g.id, false)).length;
  return `
    <section class="rounded-xl bg-[var(--card)] border border-[var(--border)] p-4 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="text-base font-bold">🤿 Buceo, Encargos de Kenton (${m.kentonSetsDone}/5 de 7) y Submarinos (${m.underwaterCount}/33)</h2>
          <p class="text-xs text-[var(--muted-foreground)]">
            Haz los 7 pecios igualmente porque TODOS cuentan para los 33 Descubrimientos Submarinos. Visita el icono verde <strong>KR</strong> en Key Lento entre entregas.
          </p>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <a href="${D.MAPS.shipwrecks}" target="_blank" rel="noopener noreferrer"
            class="text-xs px-3 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--link)] hover:underline font-medium">
            🗺️ Naufragios ↗
          </a>
          <a href="${D.MAPS.treasures}" target="_blank" rel="noopener noreferrer"
            class="text-xs px-3 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--link)] hover:underline font-medium">
            🗺️ 45 Tesoros ↗
          </a>
          <a href="${D.MAPS.underwater_guide}" target="_blank" rel="noopener noreferrer"
            class="text-xs px-3 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--link)] hover:underline font-medium">
            📖 33 Submarinos ↗
          </a>
        </div>
      </div>

      <div class="p-3 rounded-lg bg-[var(--background)] border border-[var(--card-border)] space-y-2">
        <div class="text-xs font-semibold">Contador de los 33 Descubrimientos Submarinos (Mariana, Kelly, Vice-Dale y Leonard):</div>
        ${renderCounterControl('c100.underwater', m.underwaterCount, 33, 1)}
        <p class="text-xs text-[var(--muted-foreground)]">
          Puntos clave fuera de naufragios: <strong>Mariana</strong> (Underwater Hotel y Trolley Car Reefs al oeste de Key Lento), <strong>Kelly</strong> (Selfie Circle y Burg Facility 3), <strong>Vice-Dale</strong> (Kraken Sculpture), <strong>Leonard</strong> (Burg Facility 2).
        </p>
      </div>
      ${renderBugAlertStrip(KNOWN_GAME_BUGS.diving_suit_loss)}
    </section>

    ${(wrecks.length > 0 || guides.length > 0) ? renderFoldControls('2 bloques de buceo y Kenton') : ''}

    ${wrecks.length > 0 ? renderFold(
      'diving.wrecks',
      '🏴‍☠️ Los 8 Naufragios y sus 45 Reliquias',
      `${m.kentonSetsDone}/5 sets`,
      `<div class="cards-grid">
        ${wrecks.map(w => renderItemCard({
          id: w.id, title: w.title, zone: w.zone,
          subzone: `${w.subzone} · ${w.treasures} piezas`,
          badge: w.countsForSet ? 'Set Kenton' : 'Historia',
          done: isDone(w.id, w.defaultDone),
          mapUrl: w.mapUrl,
          summary: `Reliquias: ${w.finds}`,
          guide: w.guide
        })).join('')}
      </div>`,
      { defaultOpen: true, completed: m.kentonSetsDone >= 5 }
    ) : ''}

    ${guides.length > 0 ? renderFold(
      'diving.gear',
      '⚓ Equipo Imprescindible (Traje de Buceo, Arpón) y Misión Final',
      `${guidesDone}/${D.DIVING_GUIDE.length}`,
      `<div class="cards-grid">
        ${guides.map(g => renderItemCard({
          id: g.id, title: g.title, zone: g.zone, badge: 'Esencial',
          done: isDone(g.id, false), mapUrl: g.mapUrl, guide: g.guide
        })).join('')}
      </div>`,
      { defaultOpen: false, compact: true, completed: D.DIVING_GUIDE.length > 0 && guidesDone >= D.DIVING_GUIDE.length }
    ) : ''}
  `;
}

function renderHunting(m) {
  const snapList = (D.SNAPMATIC_ANIMALS || []);
  const snapDone = snapList.filter(sa => isDone(sa.linkedCheckId || sa.id, false)).length;
  const snapFiltered = snapList.filter(sa => matchesFilters({ ...sa, id: sa.linkedCheckId || sa.id, done: isDone(sa.linkedCheckId || sa.id, false) }));
  const decks = D.BRET_DECKS.filter(b => matchesFilters({ ...b, done: isDone(b.id, false) }));
  const regularDecks = decks.filter(b => b.num <= 12);
  const uniqueDecks = decks.filter(b => b.num >= 13);

  const snapBody = `
    <div class="cards-grid">
      ${snapFiltered.map(sa => {
        const checkId = sa.linkedCheckId || sa.id;
        return renderItemCard({
          id: checkId,
          title: sa.title,
          zone: sa.zone,
          subzone: sa.subzone,
          badge: sa.typeTag,
          extraBadges: [sa.payout, sa.delivery],
          done: isDone(checkId, false),
          mapUrl: sa.mapUrl,
          guide: sa.guide
        });
      }).join('')}
    </div>
  `;

  const decksBody = `
    <div class="space-y-3">
      ${regularDecks.length > 0 ? `
        <div class="cards-grid">
          ${regularDecks.map(b => renderItemCard({
            id: b.id, title: b.title, zone: b.zone,
            subzone: `Objetivos: ${b.animals}`,
            badge: `Lista ${b.num}/15`,
            done: isDone(b.id, false),
            mapUrl: b.mapUrl, guide: b.guide
          })).join('')}
        </div>
      ` : ''}
      ${uniqueDecks.length > 0 ? `
        <div class="rounded-xl bg-[var(--background)] border border-[var(--card-border)] p-3 space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-bold">★ Listas #13–#15 (Animales Únicos — sincronizados con el bloque Snapmatic arriba)</span>
            <button type="button" data-open-fold="hunting.snapmatic"
              class="text-xs px-2.5 py-1 rounded-lg bg-[var(--secondary)] text-[var(--link)] hover:opacity-90 font-semibold cursor-pointer">
              Ver ficha arriba ↑
            </button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-2">
            ${uniqueDecks.map(b => {
              const done = isDone(b.id, false);
              return `
                <label data-card-id="${esc(b.id)}" class="flex items-start gap-2 p-2 rounded-lg border ${done ? 'border-[var(--success)]/35 bg-[var(--success)]/5' : 'border-[var(--card-border)] bg-[var(--card)]/50 hover:bg-[var(--secondary)]/40'} text-xs cursor-pointer transition-colors">
                  <input type="checkbox" data-toggle-id="${esc(b.id)}" ${done ? 'checked' : ''} class="mt-0.5 w-3.5 h-3.5 shrink-0 rounded" />
                  <span class="min-w-0 flex-1 leading-snug">
                    <span class="font-semibold block ${done ? 'line-through text-[var(--muted-foreground)]' : ''}">${esc(b.title)}</span>
                    <span class="text-[11px] text-[var(--muted-foreground)]">${esc(b.animals)}</span>
                  </span>
                </label>
              `;
            }).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;

  return `
    <section class="rounded-xl bg-[var(--card)] border border-[var(--border)] p-4 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="text-base font-bold">🦌 Caza de Bret (${m.bretDone}/15), Snapmatic Únicos (${snapDone}/${snapList.length}) y Animales (${m.animalsCount}/100)</h2>
          <p class="text-xs text-[var(--muted-foreground)]">
            <strong>¡EXCLUSIVO DE JASON!</strong> Completa <em>Veteran Hunted</em> en Lummox County para conseguir el rifle <em>Killtelligence SM-69</em> (y tras la Lista #1 te da el <em>Wortham W-22</em> para caza menor). Bret acepta calidad <strong>Buena o Prístina</strong>; los animales grandes se fotografían para que los recoja.
          </p>
        </div>
        <a href="${D.MAPS.hunting}" target="_blank" rel="noopener noreferrer"
          class="text-xs px-3 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--link)] hover:underline font-medium">
          🗺️ Mapa 23 Zonas Caza ↗
        </a>
      </div>

      <div class="p-3 rounded-lg bg-[var(--background)] border border-[var(--card-border)] space-y-2">
        <div class="text-xs font-semibold">Animales Estudiados con Prismáticos (100 de 255 — L1/LB → Zoom ↑ → mantener R1/RB):</div>
        ${renderCounterControl('c100.animals', m.animalsCount, 100, 1)}
        <p class="text-xs text-[var(--muted-foreground)]">
          Consejo rápido para llegar a 100 sin esfuerzo: estudia <strong>todas las razas de perros y gatos</strong> en paseos y barrios de Vice City, <strong>peces</strong> nadando cerca mientras haces Kenton, <strong>aves</strong> en playas/muelles y fauna de Grassrivers + Mount Kalaga.
        </p>
      </div>
      ${renderBugAlertStrip(KNOWN_GAME_BUGS.bret_jason_only)}
    </section>

    ${(snapFiltered.length > 0 || decks.length > 0) ? renderFoldControls('2 bloques de caza') : ''}

    ${snapFiltered.length > 0 ? renderFold(
      'hunting.snapmatic',
      `🐾 Los 11 Animales Únicos Snapmatic y Secretos (hasta ~192.000 $)`,
      `${snapDone}/${snapList.length}`,
      snapBody,
      {
        defaultOpen: true,
        completed: snapDone >= snapList.length,
        subtitle: 'Solo Pantera (#13), Coyote (#14) y Zorro Blanco (#15) son obligatorios para el 100 %. No salen si llueve.'
      }
    ) : ''}

    ${decks.length > 0 ? renderFold(
      'hunting.decks',
      '🎯 Las 15 Target Decks de Bret Vogel (12 Multi-Animal + 3 Únicos)',
      `${m.bretDone}/15`,
      decksBody,
      {
        defaultOpen: false,
        completed: m.bretDone >= 15
      }
    ) : ''}

    ${snapFiltered.length === 0 && decks.length === 0 ? `
      <div class="p-6 text-center rounded-xl bg-[var(--card)] border border-[var(--border)] text-xs text-[var(--muted-foreground)]">
        No se encontraron animales ni listas de caza que coincidan con los filtros actuales.
      </div>
    ` : ''}
  `;
}

function renderVehicles(m) {
  const cats = [
    'Top 10 Standout (Más Rápidos y Raros)',
    'Exclusivos del Mapa',
    'Fast & Furious (6)',
    'Especiales y Mecánicas'
  ];
  const vehComplete = m.vehTotal > 0 && m.vehDone >= m.vehTotal;
  const compoundVehicles = D.VEHICLES.filter(v => !COMPOUND_VEHICLE_EXCLUDED.has(v.id));
  const compoundTotal = compoundVehicles.length;
  const wainkDoneCount = compoundVehicles.filter(v => isSubDone(`${v.id}::waink`, false)).length;
  return `
    <section class="rounded-xl bg-[var(--card)] border border-[var(--border)] p-4 space-y-2.5 ${vehComplete ? 'card-completed' : ''}">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="text-base font-bold">🏎️ Top 10 Standout, Exclusivos y los 6 de Fast & Furious (${m.vehDone}/${m.vehTotal})</h2>
            <span class="pill pill-scope font-semibold whitespace-nowrap">✨ Coleccionismo / Post-Game Opcional</span>
            <span class="pill pill-ach whitespace-nowrap">🏅 Logros: On the Spot / Whip It Good</span>
            ${vehComplete ? `<span class="pill pill-done font-semibold whitespace-nowrap">✓ Completado</span>` : ''}
          </div>
          <p class="text-xs text-[var(--muted-foreground)] mt-1">
            Incluye el <strong>#1 más rápido (Andrew Node's Thrax, Vel 9.2, sin rastreador)</strong>, las motos gratuitas sin clonador, el <strong>Coquette Olvido</strong> y los 6 guiños a Fast & Furious (el #7 <em>Devil's Rope Gauntlet</em> está listado en F&F #5 para no duplicarlo).
          </p>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <a href="${D.MAPS.vehicles}" target="_blank" rel="noopener noreferrer"
            class="text-xs px-3 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--link)] hover:underline font-medium">
            🗺️ Mapa Vehículos ↗
          </a>
          <a href="${D.MAPS.ff_guide}" target="_blank" rel="noopener noreferrer"
            class="text-xs px-3 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--link)] hover:underline font-medium">
            📖 Guía F&F ↗
          </a>
        </div>
      </div>
      <div class="flex flex-wrap items-center gap-1.5">
        <span class="pill ${wainkDoneCount >= compoundTotal ? 'pill-done' : 'pill-scope'} font-mono">📱 Escaneados WAiNK: ${wainkDoneCount}/${compoundTotal}</span>
        <span class="pill ${vehComplete ? 'pill-done' : 'pill-muted'} font-mono">🏠 Registrados en garaje: ${m.vehDone}/${m.vehTotal}</span>
      </div>
      ${renderBugAlertStrip(KNOWN_GAME_BUGS.workshop_reject)}
      ${progressBar(m.vehDone, m.vehTotal, vehComplete ? '--success' : '--primary')}
    </section>

    ${renderFoldControls(`${cats.length} categorías de vehículos`)}

    ${cats.map((cat, idx) => {
      const allInCat = D.VEHICLES.filter(v => v.category === cat);
      const doneInCat = allInCat.filter(v => isDone(v.id, v.defaultDone)).length;
      const items = allInCat.filter(v => matchesFilters({ ...v, done: isDone(v.id, v.defaultDone) }));
      if (items.length === 0) return '';
      const body = `
        <div class="cards-grid">
          ${items.map(v => {
            const isCompound = !COMPOUND_VEHICLE_EXCLUDED.has(v.id);
            const cardDone = isDone(v.id, v.defaultDone);
            const wainkDone = isCompound && isSubDone(`${v.id}::waink`, false);
            return renderItemCard({
              id: v.id, title: v.title, zone: v.zone, subzone: v.subzone,
              badge: v.category.startsWith('Top 10') ? '★ Standout' : v.category,
              extraBadges: [wainkDone ? '📱 WAiNK ✓' : ''].filter(Boolean),
              safeCode: v.safeCode || '',
              done: cardDone,
              mapUrl: v.mapUrl, guide: v.guide,
              customControlsHtml: isCompound ? buildVehicleCompoundControlsHtml(v.id, cardDone) : ''
            });
          }).join('')}
        </div>
      `;
      return renderFold(`veh.c${idx}`, esc(cat), `${doneInCat}/${allInCat.length}`, body, {
        defaultOpen: idx === 0,
        completed: allInCat.length > 0 && doneInCat >= allInCat.length
      });
    }).join('')}
  `;
}

function renderEasterEggs(m) {
  const cats = [...new Set(D.EASTER_EGGS.map(e => e.cat || 'Easter Eggs'))];
  const eggsComplete = m.eggsTotal > 0 && m.eggsDone >= m.eggsTotal;
  return `
    <section class="rounded-xl bg-[var(--card)] border border-[var(--border)] p-4 space-y-2.5 ${eggsComplete ? 'card-completed' : ''}">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="text-base font-bold">🥚 Easter Eggs, Mejoras Permanentes y Secretos de Leonida (${m.eggsDone}/${m.eggsTotal})</h2>
            <span class="pill pill-scope font-semibold whitespace-nowrap">✨ Coleccionismo / Post-Game Opcional</span>
            <span class="pill pill-boost whitespace-nowrap">⚡ 9 Mejoras Permanentes</span>
            <span class="pill pill-ach whitespace-nowrap">🏅 Logros vinculados</span>
            ${eggsComplete ? `<span class="pill pill-done font-semibold whitespace-nowrap">✓ Completado</span>` : ''}
          </div>
          <p class="text-xs text-[var(--muted-foreground)] mt-1">
            Mejoras permanentes de <strong>Salud</strong>, <strong>Resistencia</strong> y <strong>Concentración</strong>, misiones secretas y encuentros paranormales con horario y paso a paso. ⚠️ Haz <strong>guardado manual</strong> antes de encuentros de 1 intento.
          </p>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <a href="${D.MAPS.easter_eggs}" target="_blank" rel="noopener noreferrer"
            class="text-xs px-3 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--link)] hover:underline font-medium">
            🗺️ Easter Eggs ↗
          </a>
          <a href="${D.MAPS.random_events}" target="_blank" rel="noopener noreferrer"
            class="text-xs px-3 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--link)] hover:underline font-medium">
            🗺️ Aleatorios ↗
          </a>
          <a href="${D.MAPS.stat_boosts_guide}" target="_blank" rel="noopener noreferrer"
            class="text-xs px-3 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--link)] hover:underline font-medium">
            📖 Mejoras ↗
          </a>
        </div>
      </div>
      ${progressBar(m.eggsDone, m.eggsTotal, eggsComplete ? '--success' : '--primary')}
    </section>

    ${renderFoldControls(`${cats.length} categorías · ${m.eggsTotal} secretos`)}

    ${cats.map((cat, idx) => {
      const allInCat = D.EASTER_EGGS.filter(e => (e.cat || 'Easter Eggs') === cat);
      const doneInCat = allInCat.filter(e => isDone(e.id, e.defaultDone)).length;
      const items = allInCat.filter(e => matchesFilters({ ...e, done: isDone(e.id, e.defaultDone) }));
      if (items.length === 0) return '';
      const body = `
        <div class="cards-grid">
          ${items.map(e => renderItemCard({
            id: e.id,
            title: e.title,
            zone: e.zone,
            subzone: e.subzone,
            badge: e.stat,
            extraBadges: [e.time, e.prereq].filter(Boolean),
            time: e.time || '',
            prereq: e.prereq || '',
            cat: e.cat || '',
            stat: e.stat || '',
            done: isDone(e.id, e.defaultDone),
            safeCode: e.safeCode || '',
            videoUrl: e.videoUrl || '',
            mapUrl: e.mapUrl,
            altMapUrl: e.altMapUrl || '',
            guide: e.guide
          })).join('')}
        </div>
      `;
      return renderFold(`eggs.c${idx}`, esc(cat), `${doneInCat}/${allInCat.length}`, body, {
        defaultOpen: idx === 0,
        completed: allInCat.length > 0 && doneInCat >= allInCat.length
      });
    }).join('')}
  `;
}

function renderAchievements(m) {
  const cats = [...new Set(D.ACHIEVEMENTS.map(a => a.cat))];
  const achComplete = m.achDone >= 55;
  const firstIncompleteIdx = cats.findIndex(cat => {
    const all = D.ACHIEVEMENTS.filter(a => a.cat === cat);
    const done = all.filter(a => !!m.achEffectiveMap[a.id]?.done).length;
    return done < all.length;
  });
  const defaultOpenIdx = firstIncompleteIdx >= 0 ? firstIncompleteIdx : 0;

  const renderAchChecklist = (a) => {
    if (!Array.isArray(a.checklist) || a.checklist.length === 0) return '';
    const chkInfo = (m.achChecklistMap && m.achChecklistMap[a.id]) || { doneCount: 0, target: a.checklistTarget || a.checklist.length, complete: false, itemsState: [] };
    const spoilerMasked = isItemSpoiler({ id: a.id, cat: a.cat, prereq: a.prereq });
    const hasMapSubs = a.checklist.some(it => Array.isArray(it.mapStops) && it.mapStops.length > 0);
    const hasStepSubs = a.checklist.some(it => Array.isArray(it.steps) && it.steps.length > 0);
    const allStepsOpen = hasStepSubs && a.checklist.every(it => !Array.isArray(it.steps) || !it.steps.length || expandedAchSteps.has(it.sid));
    return `
      <div class="mt-1.5 rounded-lg bg-[var(--background)]/80 border border-[var(--card-border)] p-2.5 space-y-2 ${spoilerMasked ? 'spoiler-blur' : ''}"
        ${spoilerMasked ? `data-reveal-spoiler="${esc(a.id)}" title="Pulsa para revelar spoiler"` : ''}>
        <div class="flex flex-wrap items-center justify-between gap-1.5">
          <span class="text-[11px] font-semibold uppercase tracking-wide text-[var(--foreground)]">📋 Qué hay que hacer exactamente</span>
          <div class="flex flex-wrap items-center gap-1.5">
            ${hasMapSubs ? `
              <button type="button" data-focus-ach="${esc(a.id)}"
                class="text-[11px] px-2 py-0.5 rounded-md bg-[var(--card)] border border-[var(--primary)]/50 text-[var(--primary)] hover:bg-[var(--secondary)] cursor-pointer font-semibold">
                🗺️ Ver en mapa (${a.checklist.length})
              </button>
            ` : ''}
            ${hasStepSubs ? `
              <button type="button" data-toggle-all-ach-steps="${esc(a.id)}"
                class="text-[11px] px-2 py-0.5 rounded-md bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--primary)] cursor-pointer font-medium">
                ${allStepsOpen ? '▴ Cerrar guías' : '📖 Abrir guías'}
              </button>
            ` : ''}
            <span class="pill ${chkInfo.complete ? 'pill-done' : 'pill-muted'} font-mono font-semibold">${chkInfo.doneCount}/${chkInfo.target}${chkInfo.complete ? ' ✓' : ''}</span>
          </div>
        </div>
        ${a.checklistWarn ? `
          <div class="text-[11px] leading-snug px-2 py-1.5 rounded-md bg-[var(--warning)]/10 border border-[var(--warning)]/40 text-[var(--foreground)]">
            ${esc(a.checklistWarn)}
          </div>
        ` : ''}
        <div class="space-y-1.5">
          ${a.checklist.map((it, i) => {
            const stIt = chkInfo.itemsState[i] || { done: isSubDone(it.sid, !!it.defaultDone), viaGang: false };
            const checked = !!stIt.done;
            const hasRichRow = Boolean((Array.isArray(it.steps) && it.steps.length) || (Array.isArray(it.mapStops) && it.mapStops.length));
            if (!hasRichRow) {
              return `
                <label class="flex items-start gap-2 text-xs p-1.5 rounded-md border ${checked ? 'border-[var(--success)]/35 bg-[var(--success)]/5' : 'border-[var(--card-border)]/70 bg-[var(--card)]/50 hover:bg-[var(--secondary)]/40'} cursor-pointer transition-colors">
                  <input type="checkbox" data-subtoggle-id="${esc(it.sid)}" ${checked ? 'checked' : ''} ${stIt.viaGang ? 'disabled title="Completado automáticamente desde la pestaña Bandas"' : ''} class="mt-0.5 w-3.5 h-3.5 shrink-0 rounded" />
                  <span class="min-w-0 flex-1 leading-snug">
                    <span class="font-medium ${checked ? 'line-through text-[var(--muted-foreground)]' : 'text-[var(--foreground)]'}">${esc(it.label)}</span>
                    ${stIt.viaGang ? `<span class="ml-1 pill pill-done text-[10px]">⚡ Bandas</span>` : ''}
                    ${it.optional ? `<span class="ml-1 pill pill-muted text-[10px]">Reserva</span>` : ''}
                    ${it.detail ? `<span class="block text-[11px] text-[var(--muted-foreground)] mt-0.5">${esc(it.detail)}</span>` : ''}
                  </span>
                </label>
              `;
            }
            const stepsOpen = expandedAchSteps.has(it.sid);
            const stops = Array.isArray(it.mapStops) ? it.mapStops : [];
            const reqs = Array.isArray(it.reqs) ? it.reqs : [];
            return `
              <div data-ach-sub-row="${esc(it.sid)}" class="rounded-lg border p-2 space-y-1.5 transition-colors ${checked ? 'border-[var(--success)]/35 bg-[var(--success)]/5' : 'border-[var(--card-border)]/80 bg-[var(--card)]/60'}">
                <div class="space-y-1.5">
                  <label class="flex items-start gap-2 text-xs cursor-pointer w-full">
                    <input type="checkbox" data-subtoggle-id="${esc(it.sid)}" ${checked ? 'checked' : ''} ${stIt.viaGang ? 'disabled title="Completado automáticamente desde la pestaña Bandas"' : ''} class="mt-0.5 w-3.5 h-3.5 shrink-0 rounded" />
                    <span class="min-w-0 flex-1 leading-snug">
                      <span class="font-semibold ${checked ? 'line-through text-[var(--muted-foreground)]' : 'text-[var(--foreground)]'}">${esc(it.label)}</span>
                      ${stIt.viaGang ? `<span class="ml-1 pill pill-done text-[10px]">⚡ Bandas</span>` : ''}
                      ${it.optional ? `<span class="ml-1 pill pill-muted text-[10px]">Reserva</span>` : ''}
                    </span>
                  </label>
                  <div class="flex flex-wrap items-center gap-1">
                    ${stops.length > 0 ? `
                      <button type="button" data-focus-ach-sub="${esc(a.id)}:::${esc(it.sid)}"
                        class="text-[11px] px-2 py-0.5 rounded-md bg-[var(--background)] border border-[var(--primary)]/50 text-[var(--primary)] hover:bg-[var(--secondary)] cursor-pointer font-semibold">
                        🎯 Mapa${stops.length > 1 ? ` (${stops.length})` : ''}
                      </button>
                    ` : ''}
                    ${Array.isArray(it.steps) && it.steps.length > 0 ? `
                      <button type="button" data-toggle-ach-step="${esc(it.sid)}" aria-expanded="${stepsOpen ? 'true' : 'false'}"
                        class="text-[11px] px-2 py-0.5 rounded-md bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--primary)] cursor-pointer font-medium">
                        ${stepsOpen ? '▴ Ocultar' : '📖 Paso a paso'}
                      </button>
                    ` : ''}
                    ${it.code ? `
                      <button type="button" data-copy-code="${esc(it.code)}" title="Copiar código ${esc(it.code)}"
                        class="text-[11px] px-2 py-0.5 rounded-md bg-[var(--background)] border border-[var(--border)] text-[var(--link)] hover:border-[var(--primary)] cursor-pointer font-mono font-semibold">
                        📋 ${esc(it.code)}
                      </button>
                    ` : ''}
                  </div>
                </div>
                ${it.where ? `<div class="text-[11px] text-[var(--foreground)]/90 leading-snug">📍 ${esc(it.where)}</div>` : ''}
                ${reqs.length > 0 ? `<div class="flex flex-wrap items-center gap-1">${reqs.map(r => `<span class="${classifyPill(r, false)}">${esc(r)}</span>`).join('')}</div>` : ''}
                ${!stepsOpen && it.detail ? `<div class="text-[11px] text-[var(--muted-foreground)] leading-snug">${esc(it.detail)}</div>` : ''}
                ${stepsOpen ? `
                  <div class="ach-steps-box space-y-2">
                    <ol class="ach-steps-list">
                      ${it.steps.map(st => `<li>${esc(st)}</li>`).join('')}
                    </ol>
                    ${stops.length > 0 ? `
                      <div class="flex flex-wrap items-center gap-1 pt-0.5">
                        <span class="text-[10px] font-semibold uppercase tracking-wide text-[var(--muted-foreground)] mr-0.5">Puntos en mapa:</span>
                        ${stops.map(st => `
                          <button type="button" data-focus-ach-sub="${esc(a.id)}:::${esc(it.sid)}:::${esc(st.hex)}"
                            class="ach-chain-chip">
                            🎯 ${esc(st.label)}
                          </button>
                        `).join('')}
                      </div>
                    ` : ''}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  };

  return `
    <section class="rounded-xl bg-[var(--card)] border border-[var(--border)] p-4 space-y-2.5 ${achComplete ? 'card-completed' : ''}">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="text-base font-bold">🏅 Los 55 Logros / Trofeos (${m.achDone}/55 · ${m.achG}G / 1000G)</h2>
            <span class="pill pill-ach font-semibold whitespace-nowrap">🏅 Logros (55 · 1000G)</span>
            ${achComplete ? `<span class="pill pill-done font-semibold whitespace-nowrap">✓ Completado</span>` : ''}
          </div>
          <p class="text-xs text-[var(--muted-foreground)]">
            <strong>39 logros auto-vinculados</strong> + <strong>checklists paso a paso</strong> en los logros con varias misiones/actividades (<em>Strangers &amp; Freaks</em>, <em>Master of None</em>, <em>Pest Control</em> y cadenas de contactos) + soluciones exactas de los 9 secretos. Activa <strong>🙈 Sin Spoilers</strong> arriba si prefieres ocultar secretos.
          </p>
        </div>
        <a href="https://metaforge.app/gta-6/gta-6-achievements-trophies-list" target="_blank" rel="noopener noreferrer"
          class="text-xs px-3 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--link)] hover:underline font-medium">
          📖 Lista Completa ↗
        </a>
      </div>
      ${progressBar(m.achG, 1000, achComplete ? '--success' : '--primary')}
    </section>

    ${renderFoldControls(`${cats.length} categorías de logros`)}

    ${cats.map((cat, idx) => {
      const allInCat = D.ACHIEVEMENTS.filter(a => a.cat === cat);
      const doneInCat = allInCat.filter(a => !!m.achEffectiveMap[a.id]?.done).length;
      const items = allInCat.filter(a => matchesFilters({ ...a, done: !!m.achEffectiveMap[a.id]?.done }));
      if (items.length === 0) return '';
      const body = `
        <div class="cards-grid">
          ${items.map(a => {
            const st = m.achEffectiveMap[a.id] || { done: false, autoUnlocked: false, autoReason: '' };
            const chkInfo = m.achChecklistMap && m.achChecklistMap[a.id];
            const extra = [];
            if (chkInfo && !st.done) extra.push(`📋 ${chkInfo.doneCount}/${chkInfo.target}`);
            if (st.autoUnlocked) extra.push(`⚡ Auto · ${st.autoReason}`);
            else if (st.autoReason) extra.push(`🔗 Auto: ${st.autoReason}`);
            const linkBtn = a.linkTab ? `
              <div class="pt-1">
                <button type="button" data-jump-tab="${esc(a.linkTab)}"${a.linkFold ? ` data-jump-fold="${esc(a.linkFold)}"` : ''}${a.focusId ? ` data-jump-focus="${esc(a.focusId)}"` : ''}
                  class="text-xs px-2.5 py-1 rounded-lg bg-[var(--secondary)] text-[var(--link)] hover:opacity-90 font-semibold cursor-pointer">
                  ${esc(a.linkLabel || 'Ir a sección relacionada →')}
                </button>
              </div>
            ` : '';
            return renderItemCard({
              id: a.id, title: a.title, zone: a.zone, cat: a.cat,
              badge: `${a.g}G`,
              extraBadges: extra,
              safeCode: a.safeCode || '',
              done: st.done,
              mapUrl: D.MAPS.leonida_mapgenie,
              summary: a.summary || a.guide,
              guide: a.guide,
              customControlsHtml: renderAchChecklist(a) + linkBtn
            });
          }).join('')}
        </div>
      `;
      return renderFold(`ach.c${idx}`, esc(cat), `${doneInCat}/${allInCat.length}`, body, {
        defaultOpen: idx === defaultOpenIdx,
        completed: allInCat.length > 0 && doneInCat >= allInCat.length
      });
    }).join('')}
  `;
}

function renderWeapons(m) {
  const cats = [...new Set((D.WEAPONS || []).map(w => w.cat))];
  const weapComplete = m.weaponsTotal > 0 && m.weaponsDone >= m.weaponsTotal;
  return `
    <section class="rounded-xl bg-[var(--card)] border border-[var(--border)] p-4 space-y-2.5 ${weapComplete ? 'card-completed' : ''}">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="text-base font-bold">🔫 Armas Únicas Standout — Perdibles, Secretas y Tiendas (${m.weaponsDone}/${m.weaponsTotal})</h2>
            <span class="pill pill-scope font-semibold whitespace-nowrap">✨ Coleccionismo / Post-Game Opcional</span>
            ${weapComplete ? `<span class="pill pill-done font-semibold whitespace-nowrap">✓ Completado</span>` : ''}
          </div>
          <p class="text-xs text-[var(--muted-foreground)]">
            Las <strong>Armas Standout (icono dorado)</strong> quedan guardadas para siempre en tu armería/maletero. ⚠️ ¡Atención a las <strong>5 perdibles</strong> en misiones de Cap. 1–4!
          </p>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <a href="${D.MAPS.weapons}" target="_blank" rel="noopener noreferrer"
            class="text-xs px-3 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--link)] hover:underline font-medium">
            🗺️ Mapa Armas ↗
          </a>
          <button type="button" data-jump-tab="guides"
            class="text-xs px-3 py-1.5 rounded-lg bg-[var(--secondary)] hover:opacity-90 font-medium cursor-pointer">
            ⚠️ Ver Anti-Perdibles →
          </button>
        </div>
      </div>
      ${progressBar(m.weaponsDone, m.weaponsTotal, weapComplete ? '--success' : '--primary')}
    </section>

    ${renderFoldControls(`${cats.length} categorías de armas`)}

    ${cats.map((cat, idx) => {
      const allInCat = D.WEAPONS.filter(w => w.cat === cat);
      const doneInCat = allInCat.filter(w => isDone(w.id, w.defaultDone)).length;
      const items = allInCat.filter(w => matchesFilters({ ...w, done: isDone(w.id, w.defaultDone) }));
      if (items.length === 0) return '';
      const body = `
        <div class="cards-grid">
          ${items.map(w => renderItemCard({
            id: w.id, title: w.title, zone: w.zone, subzone: w.subzone,
            badge: w.cat.startsWith('★') ? '★ Standout' : (w.cat.startsWith('🎬') ? '🎬 Viral' : '🏪 Tienda'),
            extraBadges: w.prereq ? [w.prereq] : [],
            prereq: w.prereq || '',
            safeCode: w.safeCode || '',
            videoUrl: w.videoUrl || '',
            cat: w.cat,
            done: isDone(w.id, w.defaultDone),
            mapUrl: w.mapUrl, guide: w.guide
          })).join('')}
        </div>
      `;
      return renderFold(`weap.c${idx}`, esc(cat), `${doneInCat}/${allInCat.length}`, body, {
        defaultOpen: idx === 0,
        completed: allInCat.length > 0 && doneInCat >= allInCat.length
      });
    }).join('')}
  `;
}

function renderGuides(m) {
  const chapters = [...new Set((D.CHAPTER_MISSABLES || []).map(c => c.chapter))];
  const q = searchQuery.trim().toLowerCase();
  const visibleControls = (D.CONTROLS_GUIDE || []).map((c, idx) => ({ ...c, _idx: idx })).filter(c => {
    if (!q) return true;
    return `${c.title} ${c.cat} ${c.ps5} ${c.xbox} ${c.desc}`.toLowerCase().includes(q);
  });
  const ctrlCats = [...new Set(visibleControls.map(c => c.cat))];
  const totalCtrls = (D.CONTROLS_GUIDE || []).length;

  const controlsBody = `
    <div class="space-y-4">
      ${ctrlCats.map(cat => {
        const list = visibleControls.filter(c => c.cat === cat);
        return `
          <div class="space-y-2">
            <h4 class="text-xs sm:text-sm font-bold px-0.5 text-[var(--primary)]">${esc(cat)}</h4>
            <div class="cards-grid">
              ${list.map(ctrl => `
                <article data-card-id="ctrl.${ctrl._idx}" class="rounded-xl bg-[var(--background)] border border-[var(--card-border)] p-3.5 space-y-2">
                  <div class="font-semibold text-sm leading-snug">${esc(ctrl.title)}</div>
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span class="ctrl-key"><strong class="text-[var(--link)]">PS5:</strong> ${esc(ctrl.ps5)}</span>
                    <span class="ctrl-key"><strong class="text-[var(--success)]">Xbox:</strong> ${esc(ctrl.xbox)}</span>
                  </div>
                  <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${esc(ctrl.desc)}</p>
                </article>
              `).join('')}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  const chaptersHtml = chapters.map((ch, idx) => {
    const allInCh = D.CHAPTER_MISSABLES.filter(c => c.chapter === ch);
    const doneInCh = allInCh.filter(c => isDone(c.id, false)).length;
    const filteredInCh = allInCh.filter(c => matchesFilters({ ...c, done: isDone(c.id, false) }));
    if (filteredInCh.length === 0) return '';
    const body = `
      <div class="cards-grid">
        ${filteredInCh.map(cm => renderItemCard({
          id: cm.id,
          title: cm.title,
          zone: cm.zone,
          subzone: `Límite: ${cm.deadline}`,
          badge: '⚠️ Perdible',
          extraBadges: [cm.deadline],
          prereq: cm.deadline,
          done: isDone(cm.id, false),
          mapUrl: D.MAPS.leonida_gtabase,
          guide: cm.guide
        })).join('')}
      </div>
    `;
    return renderFold(`guides.ch${idx}`, `📖 ${esc(ch)}`, `${doneInCh}/${allInCh.length}`, body, {
      defaultOpen: idx === 0,
      completed: allInCh.length > 0 && doneInCh >= allInCh.length
    });
  }).join('');

  const controlsHtml = visibleControls.length > 0 ? renderFold(
    'guides.controls',
    `🎮 Los ${totalCtrls} Controles Ocultos y Mecánicas Secretas de GTA VI`,
    `${visibleControls.length} mecánicas`,
    controlsBody,
    {
      defaultOpen: !!q,
      subtitle: 'Piloto automático cinematográfico, radio a pie con auriculares, dejar motor encendido, empujar coches y más.'
    }
  ) : '';

  const missablesComplete = m.missablesTotal > 0 && m.missablesDone >= m.missablesTotal;
  return `
    <!-- BLOCK 1: CHAPTER-BY-CHAPTER ANTI-MISSABLE CHECKLIST -->
    <section class="rounded-xl bg-[var(--card)] border border-[var(--border)] p-4 space-y-2.5 ${missablesComplete ? 'card-completed' : ''}">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="text-base font-bold">⚠️ Guía Anti-Perdibles por Capítulos (${m.missablesDone}/${m.missablesTotal}) + ${totalCtrls} Controles Ocultos</h2>
            ${missablesComplete ? `<span class="pill pill-done font-semibold whitespace-nowrap">✓ Completado</span>` : ''}
          </div>
          <p class="text-xs text-[var(--muted-foreground)]">
            Nada del <strong>100% oficial</strong> es perdible, pero SÍ hay mejoras permanentes, armas Standout doradas y misiones con reloj de arena que caducan al avanzar de capítulo.
          </p>
        </div>
        <button type="button" data-jump-tab="weapons"
          class="text-xs px-3 py-1.5 rounded-lg bg-[var(--secondary)] hover:opacity-90 font-medium cursor-pointer">
          🔫 Ir a Armas Únicas →
        </button>
      </div>
      ${progressBar(m.missablesDone, m.missablesTotal, missablesComplete ? '--success' : '--warning')}
    </section>

    ${renderFoldControls(`${chapters.length} capítulos + ${totalCtrls} controles ocultos`)}

    ${chaptersHtml}

    <!-- BLOCK 2: HIDDEN CONTROLS & SECRET MECHANICS -->
    ${controlsHtml}

    ${!chaptersHtml && !controlsHtml ? `
      <div class="p-6 text-center rounded-xl bg-[var(--card)] border border-[var(--border)] text-xs text-[var(--muted-foreground)]">
        No se encontraron guías anti-perdibles ni controles ocultos con los filtros actuales.
      </div>
    ` : ''}
  `;
}

function renderCheats(m) {
  const filterChips = [
    { id: 'ALL', label: `Todos (${D.CHEATS.length})` },
    { id: 'CONFIRMED', label: `✅ Códigos D-Pad (${D.CHEATS.filter(c => c.code).length})` },
    { id: 'Jugador (10)', label: 'Jugador (10)' },
    { id: 'Combate (11)', label: 'Combate (11)' },
    { id: 'Vehículos (21)', label: 'Vehículos (21)' },
    { id: 'Entorno (3)', label: 'Entorno (3)' },
    { id: 'Filtros de Pantalla (16)', label: 'Filtros (16)' }
  ];

  const visible = D.CHEATS.filter(c => {
    if (cheatFilter === 'CONFIRMED' && !c.code) return false;
    if (cheatFilter !== 'ALL' && cheatFilter !== 'CONFIRMED' && c.cat !== cheatFilter) return false;
    const st = m.cheatsAutoMap[c.id];
    if (statusFilter === 'pending' && st?.done) return false;
    if (statusFilter === 'done' && !st?.done) return false;
    return true;
  });

  const cats = [...new Set(visible.map(c => c.cat))];
  const renderDpad = (seq) => seq.split(/\s+/).filter(Boolean).map(k => `<span class="dpad-key">${esc(k)}</span>`).join('');
  const cheatsComplete = m.cheatsTotal > 0 && m.cheatsDone >= m.cheatsTotal;

  return `
    <section class="rounded-xl bg-[var(--card)] border border-[var(--border)] p-4 space-y-3 ${cheatsComplete ? 'card-completed' : ''}">
      <div class="flex flex-wrap items-start justify-between gap-2">
        <div class="space-y-1">
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="text-base font-bold">🕹️ Los 61 Trucos de GTA VI (${m.cheatsDone}/${m.cheatsTotal} desbloqueados)</h2>
            ${cheatsComplete ? `<span class="pill pill-done font-semibold whitespace-nowrap">✓ Completado</span>` : ''}
          </div>
          <p class="text-xs text-[var(--muted-foreground)]">
            Todos los códigos de cruceta confirmados (idénticos en PS5 y Xbox) + los 61 retos necesarios para desbloquear cada truco. Los vinculados a tu checklist (Historia, 50 Acrobacias, 25 Oros de Tiro, 50 Flamencos, Martha's Vamos) se marcan solos.
          </p>
        </div>
        <span class="pill ${m.storyDone ? 'pill-boost' : 'pill-warn'}">
          ${m.storyDone ? '⚡ Historia completada: Trucos activables' : '🔒 Requiere completar la Historia (91 misiones)'}
        </span>
      </div>

      <!-- Activation & Warning Callout -->
      <div class="p-3 rounded-lg bg-[var(--background)] border border-[var(--card-border)] space-y-1.5 text-xs">
        <div class="flex flex-wrap items-center gap-1.5">
          <strong>Cómo activarlos:</strong>
          <span class="ctrl-key">1. Acabar Historia</span>
          <span>→</span>
          <span class="ctrl-key">2. Abrir móvil (↑)</span>
          <span>→</span>
          <span class="ctrl-key">3. Mantener L1+R1 / LB+RB</span>
          <span>→</span>
          <span class="ctrl-key">4. Introducir cruceta</span>
        </div>
        <div class="text-[var(--warning)] font-medium">
          ⚠️ AVISO: Activar cualquier truco deshabilita logros/trofeos y el guardado en la sesión actual. Crea SIEMPRE una ranura manual aparte antes de usarlos.
        </div>
      </div>

      ${progressBar(m.cheatsDone, m.cheatsTotal, cheatsComplete ? '--success' : '--primary')}

      <!-- Category Filter Pills -->
      <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        ${filterChips.map(fc => {
          const on = cheatFilter === fc.id;
          return `
            <button type="button" data-cheat-filter="${esc(fc.id)}"
              class="shrink-0 px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer transition ${
                on
                  ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-transparent'
                  : 'bg-[var(--background)] text-[var(--muted-foreground)] border-[var(--border)] hover:text-[var(--foreground)]'
              }">
              ${esc(fc.label)}
            </button>
          `;
        }).join('')}
      </div>
    </section>

    ${cats.length > 1 ? renderFoldControls(`${cats.length} categorías de trucos`) : ''}

    ${cats.map((cat, idx) => {
      const items = visible.filter(c => c.cat === cat);
      const allCat = D.CHEATS.filter(c => c.cat === cat);
      const doneCat = allCat.filter(c => m.cheatsAutoMap[c.id]?.done).length;
      const body = `
        <div class="cards-grid">
          ${items.map(c => {
            const st = m.cheatsAutoMap[c.id] || { done: false, autoUnlocked: false, reason: '' };
            const cVis = getPanelItemVisual(c.id);
            return `
              <article data-card-id="${esc(c.id)}" class="item-card ${st.done ? 'is-done' : ''} rounded-xl bg-[var(--background)] border border-[var(--card-border)] p-3.5 space-y-2">
                <div class="flex items-start gap-2.5">
                  <input type="checkbox" data-toggle-id="${esc(c.id)}" ${st.done ? 'checked' : ''}
                    class="mt-1 w-4 h-4 shrink-0 rounded" aria-label="${esc(c.name)}" />
                  <div class="min-w-0 flex-1 space-y-1.5">
                    <div class="flex flex-wrap items-center justify-between gap-1.5">
                      <div class="flex items-center gap-2 min-w-0">
                        ${cVis ? `
                          <button type="button" class="card-thumb-wrap is-${esc(cVis.shape)} is-compact"
                            data-zoom-img="${esc(cVis.imgUrl)}" data-zoom-title="${esc(c.name)}" title="Ampliar imagen">
                            <img src="${esc(cVis.imgUrl)}" alt="${esc(c.name)}" width="44" height="44" class="card-thumb" loading="lazy" decoding="async" referrerpolicy="no-referrer" crossorigin="anonymous" onerror="this.parentElement.remove()" />
                          </button>
                        ` : ''}
                        <span class="font-semibold text-sm leading-snug ${st.done ? 'line-through text-[var(--muted-foreground)]' : ''}">${esc(c.name)}</span>
                      </div>
                      <div class="flex flex-wrap items-center gap-1">
                        ${st.done ? `<span class="pill pill-done font-semibold whitespace-nowrap">✓ Completado</span>` : ''}
                        ${st.autoUnlocked ? `<span class="pill pill-boost">⚡ Auto · ${esc(st.reason)}</span>` : ''}
                        ${c.code ? `
                          <button type="button" data-copy-code="${esc(c.code)}" title="Copiar secuencia de cruceta"
                            class="pill pill-code cursor-pointer hover:opacity-80">📋 Copiar</button>
                        ` : `<span class="pill pill-muted">Reto in-game</span>`}
                      </div>
                    </div>
                    ${c.code ? `
                      <div class="flex flex-wrap items-center gap-1 pt-0.5">${renderDpad(c.code)}</div>
                    ` : ''}
                    <div class="text-xs text-[var(--muted-foreground)]">
                      <strong class="text-[var(--foreground)]">Desbloqueo:</strong> ${esc(c.unlock)}
                    </div>
                    <div class="text-xs text-[var(--muted-foreground)]">${esc(c.effect)}</div>
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `;
      return renderFold(`cheats.c${idx}`, `🕹️ ${esc(cat)}`, `${doneCat}/${allCat.length}`, body, {
        defaultOpen: idx === 0 || cheatFilter !== 'ALL',
        completed: allCat.length > 0 && doneCat >= allCat.length
      });
    }).join('')}
  `;
}

function renderCollections(m) {
  const cardSets = D.CARD_SETS || [];
  const recSets = cardSets.filter(c => c.recommended);
  const inProgCnt = cardSets.filter(c => {
    const pr = getCardSetProgress(c.id);
    return pr.done > 0 && !pr.setDone;
  }).length;
  const visibleCards = cardSets.filter(c => {
    const prog = getCardSetProgress(c.id);
    const done = prog.setDone;
    if (colCardFilter === 'REC' && !c.recommended) return false;
    if (colCardFilter === 'PENDING' && done) return false;
    if (colCardFilter === 'IN_PROGRESS' && !(prog.done > 0 && !prog.setDone)) return false;
    const cat = typeof getCardSetCatalog === 'function' ? getCardSetCatalog(c.id) : null;
    const cardNamesTxt = cat && cat.cards.length ? cat.cards.map(x => x.title).join(' ') : '';
    return matchesFilters({ ...c, zone: 'Todo Leonida (Múltiples Zonas)', subzone: c.tier, finds: cardNamesTxt, done });
  });
  const totalCardsRec = recSets.reduce((s, c) => s + c.cards, 0);
  const totalCardsAll = cardSets.reduce((s, c) => s + c.cards, 0);

  const meds = D.MEDITATIONS || [];
  const visibleMeds = meds.filter(md => {
    const isDual = md.sessions === 2;
    const jDone = isDual && isSubDone(`${md.id}::jason`, false);
    const lDone = isDual && isSubDone(`${md.id}::lucia`, false);
    const done = isDual ? (jDone && lDone) : isDone(md.id, false);
    return matchesFilters({ ...md, done });
  });

  const playlists = D.PLAYLISTS || [];
  const visiblePlaylists = playlists.filter(pl => matchesFilters({ ...pl, done: isDone(pl.id, false) }));
  const plGroups = [...new Set(visiblePlaylists.map(p => p.playlist))];
  const allColEmpty = visibleCards.length === 0 && visibleMeds.length === 0 && visiblePlaylists.length === 0;

  const remCardsAll = Math.max(0, m.cardsTotalAll - m.cardsCollectedTotal);

  const cardsBody = `
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <p class="text-xs text-[var(--muted-foreground)]">
          💡 <strong>Truco 100%:</strong> si eliges los <strong>15 sets más cortos</strong> (${totalCardsRec} cartas vs ${totalCardsAll}), te ahorras <strong>108 cartas</strong> · Llevas <strong class="text-[var(--foreground)] font-mono">🃏 ${m.cardsCollectedTotal}/${m.cardsTotalAll}</strong> cartas (<strong class="font-mono">${m.cardsCollectedRec}/${m.cardsTotalRec}</strong> en los 15 rec.).
        </p>
        <div class="flex flex-wrap items-center gap-1.5">
          <button type="button" data-open-all-pending-cards="all"
            class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 cursor-pointer">
            🃏 Ver todas pendientes (${remCardsAll})
          </button>
          <button type="button" data-focus-all-pending-cards="all"
            title="Abrir Mi Mapa HD mostrando únicamente las cartas pendientes (sin pines completados ni del panel)"
            class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[var(--background)] border border-[var(--primary)]/60 text-[var(--primary)] hover:bg-[var(--secondary)] cursor-pointer">
            🗺️ Pendientes en Mapa (${remCardsAll})
          </button>
          ${[
            { id: 'ALL', label: `Todos (${cardSets.length})` },
            { id: 'REC', label: '⭐ 15 Recomendados' },
            { id: 'IN_PROGRESS', label: `🔄 En progreso (${inProgCnt})` },
            { id: 'PENDING', label: '⏳ Pendientes' }
          ].map(fc => {
            const on = colCardFilter === fc.id;
            return `
              <button type="button" data-col-card-filter="${fc.id}"
                class="px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer transition ${
                  on
                    ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-transparent'
                    : 'bg-[var(--background)] text-[var(--muted-foreground)] border-[var(--border)] hover:text-[var(--foreground)]'
                }">
                ${fc.label}
              </button>
            `;
          }).join('')}
        </div>
      </div>
      ${visibleCards.length === 0 ? `
        <div class="p-4 text-center rounded-lg bg-[var(--background)] border border-[var(--card-border)] text-xs text-[var(--muted-foreground)]">
          No hay sets de cartas que coincidan con los filtros actuales.
        </div>
      ` : `
        <div class="cards-grid">
          ${visibleCards.map(cs => {
            const prog = getCardSetProgress(cs.id);
            const done = prog.setDone;
            const rem = Math.max(0, prog.total - prog.done);
            const pct = prog.total > 0 ? Math.round((prog.done / prog.total) * 100) : 0;
            const barVar = done ? '--success' : (prog.done > 0 ? '--warning' : '--primary');
            const customControlsHtml = `
              <div class="space-y-1.5">
                <div class="flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums">
                  <span class="${done ? 'text-[var(--success)] font-bold' : (prog.done > 0 ? 'text-[var(--warning)] font-semibold' : 'text-[var(--muted-foreground)]')}">
                    🃏 ${prog.done}/${prog.total} cartas ${done ? '✓' : (prog.done > 0 ? `(${pct}%)` : '')}
                  </span>
                  <span class="text-[var(--muted-foreground)]">${rem > 0 ? `Faltan ${rem}` : 'Set completo'}</span>
                </div>
                ${progressBar(prog.done, Math.max(1, prog.total), barVar)}
                <div class="flex flex-wrap items-center gap-1.5 pt-0.5">
                  <button type="button" data-open-card-set="${esc(cs.id)}"
                    class="text-[11px] px-2.5 py-1 rounded-md bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--primary)] cursor-pointer font-semibold">
                    🃏 Ver cartas (${prog.done}/${prog.total})
                  </button>
                  <button type="button" data-focus-card-set="${esc(cs.id)}"
                    title="Ver solo las cartas de este set en Mi Mapa HD"
                    class="text-[11px] px-2.5 py-1 rounded-md bg-[var(--background)] border border-[var(--primary)]/50 text-[var(--primary)] hover:bg-[var(--secondary)] cursor-pointer font-semibold">
                    🎯 Mapa (${rem > 0 ? `${rem} pend.` : prog.total})
                  </button>
                </div>
              </div>
            `;
            return renderItemCard({
              id: cs.id,
              title: `${cs.title} (${cs.cards} cartas)`,
              zone: 'Todo Leonida (Múltiples Zonas)',
              subzone: cs.tier,
              badge: cs.recommended ? '⭐ Recomendado 100%' : 'Opcional (36 cartas)',
              extraBadges: [`${prog.done}/${prog.total} cartas`],
              done,
              mapUrl: D.MAPS.leonida_mapgenie,
              summary: cs.tier,
              guide: cs.guide,
              customControlsHtml
            });
          }).join('')}
        </div>
      `}
    </div>
  `;

  const medsBody = visibleMeds.length === 0 ? `
    <div class="p-4 text-center rounded-lg bg-[var(--background)] border border-[var(--card-border)] text-xs text-[var(--muted-foreground)]">
      No hay puntos de meditación que coincidan con los filtros actuales.
    </div>
  ` : `
    <div class="cards-grid">
      ${visibleMeds.map(md => {
        const isDual = md.sessions === 2;
        const jDone = isDual && isSubDone(`${md.id}::jason`, false);
        const lDone = isDual && isSubDone(`${md.id}::lucia`, false);
        const done = isDual ? (jDone && lDone) : isDone(md.id, false);
        const dualControls = isDual ? `
          <div class="flex flex-wrap items-center gap-2 pt-0.5">
            <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[var(--border)] bg-[var(--background)] text-xs font-medium cursor-pointer select-none">
              <input type="checkbox" data-subtoggle-id="${esc(md.id)}::jason" ${jDone ? 'checked' : ''} class="w-3.5 h-3.5" />
              <span class="${jDone ? 'line-through text-[var(--muted-foreground)]' : ''}">🧔 Jason</span>
            </label>
            <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[var(--border)] bg-[var(--background)] text-xs font-medium cursor-pointer select-none">
              <input type="checkbox" data-subtoggle-id="${esc(md.id)}::lucia" ${lDone ? 'checked' : ''} class="w-3.5 h-3.5" />
              <span class="${lDone ? 'line-through text-[var(--muted-foreground)]' : ''}">👩 Lucía</span>
            </label>
            <span class="text-[11px] font-mono text-[var(--muted-foreground)]">${(jDone ? 1 : 0) + (lDone ? 1 : 0)}/2</span>
          </div>
        ` : '';
        return renderItemCard({
          id: md.id,
          title: md.title,
          zone: md.zone,
          subzone: md.subzone,
          badge: isDual ? `${(jDone ? 1 : 0) + (lDone ? 1 : 0)}/2 sesiones` : (md.num === 10 ? '★ Cumbre Final' : '✅ Cap. 1 / Tutorial'),
          extraBadges: [md.prereq],
          done,
          hideCheckbox: isDual,
          customControlsHtml: dualControls,
          prereq: md.prereq,
          mapUrl: md.mapUrl,
          summary: md.subzone,
          guide: md.guide
        });
      }).join('')}
    </div>
  `;

  const playlistsBody = plGroups.length === 0 ? `
    <div class="p-4 text-center rounded-lg bg-[var(--background)] border border-[var(--card-border)] text-xs text-[var(--muted-foreground)]">
      No hay pósters de playlists que coincidan con los filtros actuales.
    </div>
  ` : `
    <div class="space-y-4">
      ${plGroups.map(grp => {
        const allGrpItems = playlists.filter(p => p.playlist === grp);
        const grpItems = visiblePlaylists.filter(p => p.playlist === grp);
        const grpDone = allGrpItems.filter(p => isDone(p.id, false)).length;
        return `
          <div class="space-y-2">
            <h4 class="text-xs sm:text-sm font-bold px-0.5">🎶 ${esc(grp)} · ${grpDone}/${allGrpItems.length}</h4>
            <div class="cards-grid">
              ${grpItems.map(pl => renderItemCard({
                id: pl.id,
                title: pl.title,
                zone: pl.zone,
                subzone: pl.subzone,
                badge: pl.playlist.startsWith('The Sniper') ? 'On Demand' : 'Radio',
                extraBadges: ['WAiNK'],
                done: isDone(pl.id, false),
                mapUrl: pl.mapUrl,
                summary: pl.subzone,
                guide: pl.guide
              })).join('')}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  return `
    <!-- Collections Header Banner -->
    <section class="rounded-xl bg-[var(--card)] border border-[var(--border)] p-4 space-y-3">
      <div class="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 class="text-base font-bold">🃏 Colecciones de Leonida — 18 Sets de Cartas, 10 Meditaciones y 2 Playlists</h2>
          <p class="text-xs text-[var(--muted-foreground)] mt-0.5">
            Sincronizado con el 100% Oficial, tus pines en Mi Mapa HD y los logros <em>Don't Touch My Deck</em> (30G) y <em>Positive Mental Attitude</em> (10G).
          </p>
        </div>
        <button type="button" data-jump-tab="zonas" class="text-xs px-3 py-1.5 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 font-semibold cursor-pointer">
          🗺️ Ver puntos en Mapa HD
        </button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div class="p-3 rounded-lg bg-[var(--background)] border border-[var(--card-border)] space-y-1.5 ${m.cardSetsDone >= 15 ? 'card-completed' : ''}">
          <div class="flex items-center justify-between gap-1.5 font-semibold">
            <span>🃏 Sets de Cartas (100% = 15/18)</span>
            <span class="font-mono tabular-nums ${m.cardSetsDone >= 15 ? 'text-[var(--success)] font-bold' : ''}">${m.cardSetsDone >= 15 ? '✓ ' : ''}${m.cardSetsDone}/15</span>
          </div>
          ${progressBar(Math.min(15, m.cardSetsDone), 15, m.cardSetsDone >= 15 ? '--success' : '--primary')}
          <div class="text-[11px] ${m.cardSetsDone >= 15 ? 'text-[var(--success)] font-semibold' : 'text-[var(--muted-foreground)]'}">
            ${m.cardSetsDone >= 15 ? '✓ Completado · 15/18 sets para 100%' : (m.cardSetsDone >= 3 ? '✓ Logro Don\'t Touch My Deck (3/3) desbloqueado' : `Faltan ${3 - m.cardSetsDone} sets para Don't Touch My Deck (30G)`)}
          </div>
          <div class="text-[11px] font-mono tabular-nums text-[var(--muted-foreground)]">
            🃏 ${m.cardsCollectedTotal}/${m.cardsTotalAll} cartas (${m.cardsCollectedRec}/${m.cardsTotalRec} rec.${m.cardsInProgressSets > 0 ? ` · ${m.cardsInProgressSets} en curso` : ''})
          </div>
        </div>
        <div class="p-3 rounded-lg bg-[var(--background)] border border-[var(--card-border)] space-y-1.5 ${m.meditationsDone >= 18 ? 'card-completed' : ''}">
          <div class="flex items-center justify-between gap-1.5 font-semibold">
            <span>🧘 Meditaciones (Jason + Lucía)</span>
            <span class="font-mono tabular-nums ${m.meditationsDone >= 18 ? 'text-[var(--success)] font-bold' : ''}">${m.meditationsDone >= 18 ? '✓ ' : ''}${m.meditationsDone}/18</span>
          </div>
          ${progressBar(m.meditationsDone, 18, m.meditationsDone >= 18 ? '--success' : '--primary')}
          <div class="text-[11px] ${m.meditationsDone >= 18 ? 'text-[var(--success)] font-semibold' : 'text-[var(--muted-foreground)]'}">
            ${m.meditationsDone >= 18 ? '✓ Completado · Positive Mental Attitude (10G)' : '1 Tutorial + 8 sitios × 2 + 1 Cumbre Ascent'}
          </div>
        </div>
        <div class="p-3 rounded-lg bg-[var(--background)] border border-[var(--card-border)] space-y-1.5 ${m.uniquePlaylistsTotal > 0 && m.uniquePlaylistsDone >= m.uniquePlaylistsTotal ? 'card-completed' : ''}">
          <div class="flex items-center justify-between gap-1.5 font-semibold">
            <span>🎵 Playlists Únicas (100% = 2/2)</span>
            <span class="font-mono tabular-nums ${m.uniquePlaylistsTotal > 0 && m.uniquePlaylistsDone >= m.uniquePlaylistsTotal ? 'text-[var(--success)] font-bold' : ''}">${m.uniquePlaylistsTotal > 0 && m.uniquePlaylistsDone >= m.uniquePlaylistsTotal ? '✓ ' : ''}${m.uniquePlaylistsDone}/${m.uniquePlaylistsTotal} (${m.playlistsDone}/${m.playlistsTotal})</span>
          </div>
          ${progressBar(m.playlistsDone, m.playlistsTotal, m.uniquePlaylistsTotal > 0 && m.uniquePlaylistsDone >= m.uniquePlaylistsTotal ? '--success' : '--primary')}
          <div class="text-[11px] ${m.uniquePlaylistsTotal > 0 && m.uniquePlaylistsDone >= m.uniquePlaylistsTotal ? 'text-[var(--success)] font-semibold' : 'text-[var(--muted-foreground)]'}">
            ${m.uniquePlaylistsTotal > 0 && m.uniquePlaylistsDone >= m.uniquePlaylistsTotal ? '✓ Completado · 2/2 playlists (7/7 pósters)' : `${m.uniquePlaylistsDone}/${m.uniquePlaylistsTotal} playlists · ${m.playlistsDone}/${m.playlistsTotal} pósters WAiNK`}
          </div>
        </div>
      </div>
    </section>

    ${allColEmpty ? `
      <div class="p-6 text-center rounded-xl bg-[var(--card)] border border-[var(--border)] text-xs text-[var(--muted-foreground)]">
        No se encontraron colecciones con los filtros actuales.
      </div>
    ` : ''}

    ${renderFoldControls('3 bloques de colecciones')}

    ${(visibleCards.length > 0 || colCardFilter !== 'ALL') ? renderFold('col.cards', '🃏 Los 18 Sets de Cartas Coleccionables (15 para el 100%)', `${m.cardSetsDone}/15 · ${m.cardsCollectedTotal}/${m.cardsTotalAll} cartas`, cardsBody, { defaultOpen: true, completed: m.cardSetsDone >= 15 }) : ''}
    ${visibleMeds.length > 0 ? renderFold('col.meds', '🧘 Los 10 Puntos de Meditación — 18 Sesiones Totales (10G)', `${m.meditationsDone}/18`, medsBody, {
      defaultOpen: false,
      completed: m.meditationsDone >= 18,
      subtitle: 'Completa los #2–#9 con Jason y con Lucía para desbloquear #10 Ascent en Mount Kalaga.'
    }) : ''}
    ${visiblePlaylists.length > 0 ? renderFold('col.playlists', '🎵 Posters de Playlists Únicas — 2 Playlists / 7 Pósters WAiNK', `${m.uniquePlaylistsDone}/${m.uniquePlaylistsTotal} · ${m.playlistsDone}/${m.playlistsTotal}`, playlistsBody, {
      defaultOpen: false,
      completed: m.uniquePlaylistsTotal > 0 && m.uniquePlaylistsDone >= m.uniquePlaylistsTotal,
      subtitle: 'Escanea con WAiNK para desbloquear ambas playlists únicas en el móvil y la radio.'
    }) : ''}
  `;
}

function renderStyleMoney(m) {
  const styleItems = (D.STYLE_ITEMS || []).filter(s => matchesFilters({ ...s, done: isDone(s.id, false), summary: s.subzone }));
  const moneyItems = (D.MONEY_METHODS || []).filter(mm => matchesFilters({ ...mm, done: isDone(mm.id, false), summary: mm.subzone }));
  const styleCats = [...new Set(styleItems.map(x => x.cat))];
  const moneyCats = [...new Set(moneyItems.map(x => x.cat))];
  const smTotal = m.styleTotal + m.moneyTotal;
  const smDone = m.styleDone + m.moneyDone;
  const smComplete = smTotal > 0 && smDone >= smTotal;

  const moneyBody = `
    <div class="space-y-4">
      ${moneyCats.map(cat => `
        <div class="space-y-2">
          <h4 class="text-xs sm:text-sm font-bold px-0.5 text-[var(--warning)]">${esc(cat)}</h4>
          <div class="cards-grid">
            ${moneyItems.filter(x => x.cat === cat).map(mm => renderItemCard({
              id: mm.id, tab: 'style_money', title: mm.title, zone: mm.zone, subzone: mm.subzone,
              badge: mm.badge, extraBadges: [mm.prereq], done: isDone(mm.id, false),
              mapUrl: mm.mapUrl, videoUrl: mm.videoUrl || '', summary: mm.subzone, guide: mm.guide
            })).join('')}
          </div>
        </div>
      `).join('')}
    </div>
  `;

  const styleBody = `
    <div class="space-y-4">
      ${styleCats.map(cat => `
        <div class="space-y-2">
          <h4 class="text-xs sm:text-sm font-bold px-0.5">${esc(cat)}</h4>
          <div class="cards-grid">
            ${styleItems.filter(x => x.cat === cat).map(s => renderItemCard({
              id: s.id, tab: 'style_money', title: s.title, zone: s.zone, subzone: s.subzone,
              badge: s.badge, extraBadges: [s.prereq], done: isDone(s.id, false),
              mapUrl: s.mapUrl, videoUrl: s.videoUrl || '', summary: s.subzone, guide: s.guide
            })).join('')}
          </div>
        </div>
      `).join('')}
    </div>
  `;

  return `
    <section class="rounded-xl bg-[var(--card)] border border-[var(--border)] p-4 lg:p-5 space-y-2.5 ${smComplete ? 'card-completed' : ''}">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="text-base sm:text-lg font-bold">👕 Ropa, Máscaras Únicas (${m.styleDone}/${m.styleTotal}) y 💸 Dinero Rápido (${m.moneyDone}/${m.moneyTotal})</h2>
            <span class="pill pill-scope font-semibold whitespace-nowrap">✨ Coleccionismo / Post-Game Opcional</span>
            <span class="pill pill-ach whitespace-nowrap">🏅 Vinculado: Estilos 100% / Treat Yo Self</span>
            ${smComplete ? `<span class="pill pill-done font-semibold whitespace-nowrap">✓ Completado</span>` : ''}
          </div>
          <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
            Conjuntos secretos de Easter Eggs, trajes tácticos, máscaras para reducir <strong>Appearance Heat</strong> + los mejores métodos de dinero (hasta <strong>205.000 $ / 5 min</strong>).
          </p>
        </div>
        <button type="button" data-open-copilot="money"
          class="text-xs px-3 py-1.5 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 font-semibold cursor-pointer">
          🎯 Modo Copiloto Dinero
        </button>
      </div>
      ${progressBar(smDone, smTotal, smComplete ? '--success' : '--primary')}
    </section>

    ${(moneyItems.length > 0 || styleItems.length > 0) ? renderFoldControls('2 bloques de dinero y estilo') : ''}

    ${moneyItems.length > 0 ? renderFold('sm.money', '💸 Métodos de Dinero Rápido por Capítulo', `${m.moneyDone}/${m.moneyTotal}`, moneyBody, {
      defaultOpen: true,
      completed: m.moneyTotal > 0 && m.moneyDone >= m.moneyTotal
    }) : ''}
    ${styleItems.length > 0 ? renderFold('sm.style', '👕 Trajes Secretos, Tácticos, Máscaras y Revistas', `${m.styleDone}/${m.styleTotal}`, styleBody, {
      defaultOpen: false,
      completed: m.styleTotal > 0 && m.styleDone >= m.styleTotal
    }) : ''}
  `;
}
