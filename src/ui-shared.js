'use strict';

// ========================================================================
// 5. HTML ESCAPING & REUSABLE UI BUILDERS
// ========================================================================
function esc(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function progressBar(cur, max, colorVar = '--primary') {
  const pct = max > 0 ? Math.min(100, Math.round((cur / max) * 100)) : 0;
  return `
    <div class="w-full h-2 rounded-full bg-[var(--secondary)] overflow-hidden">
      <div class="h-full rounded-full progress-bar-fill" style="width:${pct}%; background-color: var(${colorVar});"></div>
    </div>
  `;
}

function extractYouTubeId(url) {
  if (!url) return '';
  const m = String(url).match(/(?:youtube\.com\/(?:watch\?.*?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : '';
}

function youtubeSearchUrl(title) {
  const clean = String(title || '').replace(/[★🦀🦜🩸🌴✈️👠🧟⭐🔥👽🦶⛲👻🎯🔫🦌🚗🏦💀🛸🤿🃏🧘🎵🏎️👕💸🕹️]/g, '').trim();
  return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(`GTA 6 ${clean} guia español`);
}

function resolveItemVideo(opts) {
  const vg = D.VIDEO_GUIDES || { byItem: {} };
  const id = opts.id || '';
  if (vg.byItem && vg.byItem[id]) return { ...vg.byItem[id], exact: true };
  if (opts.videoUrl) return { url: opts.videoUrl, label: opts.title || 'Guía en vídeo', lang: 'ES', exact: true };
  if (id.startsWith('mural.')) return { url: 'https://www.youtube.com/watch?v=z-Tnj-KhV84', label: 'Misterio 1010: Los 5 Murales + Cheetah', lang: 'ES', exact: true };
  if (id.startsWith('veh.ff_')) return { url: 'https://www.youtube.com/watch?v=n25U6ZIHl1Y', label: 'Todos los Coches Fast & Furious en GTA VI', lang: 'EN', exact: true };
  if (id.startsWith('pl.')) return { url: 'https://www.youtube.com/watch?v=szVKH6CAPys', label: 'Los 7 Posters de Playlists Únicas (WAiNK)', lang: 'EN', exact: true };
  if (id.startsWith('card.')) return { url: 'https://www.youtube.com/watch?v=pswoO1qeYM0', label: 'Guía 100% Cartas Coleccionables', lang: 'EN', exact: true };
  if (id.startsWith('med.')) return { url: 'https://www.youtube.com/watch?v=ToOuwXo_3WI', label: 'Las 10 Zonas de Meditación (18 sesiones)', lang: 'EN', exact: true };
  return null;
}

function renderFold(key, title, badgeText, bodyHtml, opts = {}) {
  const { defaultOpen = true, subtitle = '', compact = false, rightHtml = '', accent = '', completed = false } = opts;
  const open = isFoldOpen(key, defaultOpen);
  const cls = `${compact ? 'ux-fold ux-fold-compact' : 'ux-fold'}${completed ? ' is-completed' : ''}`;
  const titleColor = accent === 'warn' ? 'text-[var(--warning)]' : (accent === 'primary' ? 'text-[var(--primary)]' : '');
  const badgeHtml = completed
    ? `<span class="pill pill-done font-semibold whitespace-nowrap">Completado${badgeText ? ` · <span class="font-mono">${esc(badgeText)}</span>` : ''}</span>`
    : (badgeText ? `<span class="pill pill-muted font-mono whitespace-nowrap">${esc(badgeText)}</span>` : '');
  return `
    <details class="${cls}" data-fold-key="${esc(key)}" ${open ? 'open' : ''}>
      <summary>
        <div class="flex items-center gap-2 min-w-0 flex-1">
          <span class="ux-fold-chev">▸</span>
          ${completed ? `<span class="ux-done-check" title="Bloque completado" aria-label="Completado">✓</span>` : ''}
          <div class="min-w-0">
            <div class="text-xs sm:text-sm font-bold leading-snug ${titleColor}">${title}</div>
            ${subtitle ? `<div class="text-[11px] text-[var(--muted-foreground)] leading-snug">${esc(subtitle)}</div>` : ''}
          </div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          ${badgeHtml}
          ${rightHtml}
        </div>
      </summary>
      <div class="ux-fold-body">${bodyHtml}</div>
    </details>
  `;
}

function renderFoldControls(extraLeftHtml = '') {
  return `
    <div class="flex flex-wrap items-center justify-between gap-2 px-0.5 text-xs">
      <div class="text-[var(--muted-foreground)]">${extraLeftHtml || 'Pulsa cualquier bloque para desplegar o plegar.'}</div>
      <div class="flex items-center gap-1.5">
        <button type="button" data-fold-all="open"
          class="px-2.5 py-1 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--secondary)] cursor-pointer">
          ▾ Desplegar bloques
        </button>
        <button type="button" data-fold-all="close"
          class="px-2.5 py-1 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--secondary)] cursor-pointer">
          ▸ Plegar bloques
        </button>
      </div>
    </div>
  `;
}

function renderActiveFiltersBanner() {
  const chips = [];
  if (zoneFilter !== 'ALL') chips.push({ kind: 'zone', label: `📍 Zona: ${zoneFilter}` });
  if (macroRegionFilter !== 'ALL') {
    const mr = getMacroRegionById(macroRegionFilter);
    if (mr) chips.push({ kind: 'macro', label: `🗾 Región: ${mr.label}` });
  }
  if (statusFilter !== 'all') {
    const lbl = statusFilter === 'pending' ? '⏳ Solo Pendientes' : (statusFilter === 'done' ? '✓ Solo Completados' : '📝 Solo Con Notas');
    chips.push({ kind: 'status', label: lbl });
  }
  if (nightOnly) chips.push({ kind: 'night', label: '🌙 Solo Noche (22:00–04:00)' });
  if (missableOnly) chips.push({ kind: 'missable', label: '⚠️ Solo Perdibles / 1 intento' });
  if (strict100Only) chips.push({ kind: 'strict100', label: '🎯 Solo 100% Estricto' });
  if (statBoostOnly) chips.push({ kind: 'statboost', label: '⚡ Solo Mejoras Permanentes' });
  if (!chips.length) return '';
  return `
    <div class="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-[var(--card)] border border-[var(--primary)]/55 text-xs">
      <div class="flex flex-wrap items-center gap-1.5">
        <span class="font-semibold text-[var(--muted-foreground)]">Filtros activos:</span>
        ${chips.map(c => `
          <button type="button" data-clear-filter="${c.kind}" title="Quitar este filtro"
            class="px-2 py-0.5 rounded-full bg-[var(--primary)]/15 border border-[var(--primary)]/50 text-[var(--foreground)] hover:bg-[var(--secondary)] cursor-pointer font-medium">
            ${esc(c.label)} ✕
          </button>
        `).join('')}
      </div>
      <button type="button" data-clear-filter="all"
        class="px-2.5 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)] hover:bg-[var(--secondary)] cursor-pointer font-medium">
        Ver todo
      </button>
    </div>
  `;
}

function renderBugAlertStrip(bug) {
  if (!bug) return '';
  return `
    <div class="bug-alert-box">
      <strong>🐞 ${esc(bug.short)}:</strong> ${esc(bug.fix)}
    </div>
  `;
}

function buildVehicleCompoundControlsHtml(vehId, defaultGarageDone = false) {
  if (!vehId || !vehId.startsWith('veh.') || COMPOUND_VEHICLE_EXCLUDED.has(vehId)) return '';
  const wainkDone = isSubDone(`${vehId}::waink`, false);
  const garageDone = isSubDone(`${vehId}::garage`, defaultGarageDone);
  return `
    <div class="flex flex-wrap gap-1.5 pt-0.5">
      <label class="compound-sub-pill ${wainkDone ? 'is-checked' : ''}">
        <input type="checkbox" data-subtoggle-id="${esc(vehId)}::waink" ${wainkDone ? 'checked' : ''} />
        <span>📱 Escaneado (WAiNK)</span>
      </label>
      <label class="compound-sub-pill ${garageDone ? 'is-checked' : ''}">
        <input type="checkbox" data-subtoggle-id="${esc(vehId)}::garage" ${garageDone ? 'checked' : ''} />
        <span>🏠 Registrado en garaje</span>
      </label>
    </div>
  `;
}

function getRobberyProgressBadgeText(itemId) {
  if (!itemId) return '';
  if (typeof isBigBankOrVaultId === 'function' && isBigBankOrVaultId(itemId)) {
    const prog = getBigBankOverallProgress(itemId);
    if (!prog || prog.count === 0) return '';
    if (prog.count === 3) return '🏦 3/3 Completo';
    const missing = [];
    if (!prog.regDone) missing.push('Cajas');
    if (!prog.safeDone) missing.push('Caja fuerte');
    if (!prog.vaultDone) missing.push('Cámara');
    return `⏳ ${prog.count}/3 · Falta ${missing.join(' + ')}`;
  }
  if (typeof isRobberySubCheckItem === 'function' && isRobberySubCheckItem(itemId)) {
    const prog = getRobberySubProgress(itemId, undefined, userState);
    if (prog.count !== 1) return '';
    return prog.regDone ? '⏳ 1/2 · Falta Caja fuerte' : '⏳ 1/2 · Faltan Cajas reg.';
  }
  return '';
}

function buildRobberyCompoundControlsHtml(itemId, defaultDone = false) {
  if (!itemId) return '';
  if (typeof isBigBankOrVaultId === 'function' && isBigBankOrVaultId(itemId)) {
    const big = getBigBankOverallProgress(itemId);
    if (!big) return '';
    const pillCls = big.count === 3 ? 'pill-boost' : (big.count > 0 ? 'pill-warn' : 'pill-muted');
    return `
      <div class="flex flex-wrap items-center gap-1.5 pt-0.5">
        <label class="compound-sub-pill ${big.regDone ? 'is-checked' : ''}">
          <input type="checkbox" data-subtoggle-id="${esc(big.bigBankId)}::registers" ${big.regDone ? 'checked' : ''} />
          <span>💵 Cajas registradoras</span>
        </label>
        <label class="compound-sub-pill ${big.safeDone ? 'is-checked' : ''}">
          <input type="checkbox" data-subtoggle-id="${esc(big.bigBankId)}::safe" ${big.safeDone ? 'checked' : ''} />
          <span>🔐 Caja fuerte</span>
        </label>
        <label class="compound-sub-pill ${big.vaultDone ? 'is-checked' : ''}">
          <input type="checkbox" data-subtoggle-id="${esc(big.vaultId)}::vault" ${big.vaultDone ? 'checked' : ''} />
          <span>🏦 Cámara acorazada</span>
        </label>
        <span class="pill ${pillCls} font-mono">${big.count}/3</span>
      </div>
    `;
  }
  if (typeof isRobberySubCheckItem === 'function' && isRobberySubCheckItem(itemId)) {
    const sub = getRobberySubProgress(itemId, defaultDone, userState);
    const pillCls = sub.count === 2 ? 'pill-boost' : (sub.count > 0 ? 'pill-warn' : 'pill-muted');
    return `
      <div class="flex flex-wrap items-center gap-1.5 pt-0.5">
        <label class="compound-sub-pill ${sub.regDone ? 'is-checked' : ''}">
          <input type="checkbox" data-subtoggle-id="${esc(itemId)}::registers" ${sub.regDone ? 'checked' : ''} />
          <span>💵 Cajas registradoras</span>
        </label>
        <label class="compound-sub-pill ${sub.safeDone ? 'is-checked' : ''}">
          <input type="checkbox" data-subtoggle-id="${esc(itemId)}::safe" ${sub.safeDone ? 'checked' : ''} />
          <span>🔐 Caja fuerte</span>
        </label>
        <span class="pill ${pillCls} font-mono">${sub.count}/2</span>
      </div>
    `;
  }
  return '';
}

function renderSectionVideoBar(tabKey) {
  const vids = D.VIDEO_GUIDES?.sectionBars?.[tabKey];
  if (!vids || !vids.length) return '';
  const esCount = vids.filter(v => v.lang !== 'EN').length;
  const badge = esCount > 0 ? `${vids.length} vídeos · ${esCount} ES` : `${vids.length} vídeos (EN)`;
  const btns = `
    <div class="flex flex-wrap items-center gap-1.5">
      ${vids.map(v => {
        const lang = v.lang || 'ES';
        return `
          <button type="button" data-open-video="${esc(v.url)}" data-video-title="${esc(v.title)}" data-video-badge="Guía YouTube (${lang})"
            class="text-xs px-2.5 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--warning)]/45 text-[var(--warning)] hover:bg-[var(--secondary)] font-semibold cursor-pointer inline-flex items-center gap-1.5">
            <span>▶</span><span>${esc(v.title)}</span>
            <span class="text-[10px] px-1 py-0.2 rounded font-mono ${lang === 'ES' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-500/25 text-slate-300'}">${lang}</span>
          </button>
        `;
      }).join('')}
    </div>
  `;
  return renderFold(`vidbar.${tabKey}`, `🎬 Guías en vídeo de esta sección (pantalla completa)`, badge, btns, {
    defaultOpen: false,
    compact: true,
    accent: 'warn'
  });
}

function renderCardGuideBody(id, meta) {
  if (!meta) return '';
  const { title = '', guide = '', resolvedVid = null, spoilerMasked = false, knownBug = null } = meta;
  const note = getNote(id);
  return `
    <div class="pt-2 space-y-2.5">
      ${knownBug ? `
        <div class="bug-alert-box">
          <strong>🐞 Bug conocido — Solución rápida:</strong> ${esc(knownBug.fix)}
        </div>
      ` : ''}
      ${guide ? `
        <div class="p-2.5 rounded-lg bg-[var(--background)] border border-[var(--card-border)] text-xs guide-text text-[var(--foreground)] ${spoilerMasked ? 'spoiler-blur' : ''}"
          ${spoilerMasked ? `data-reveal-spoiler="${esc(id)}"` : ''}>${esc(guide)}</div>
      ` : ''}
      ${!resolvedVid ? `
        <div class="flex items-center justify-end">
          <a href="${esc(youtubeSearchUrl(title))}" target="_blank" rel="noopener noreferrer"
            class="text-[11px] px-2.5 py-1 rounded-md bg-[var(--background)] border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:underline">
            🔎 Buscar guía en vídeo en español (YouTube) ↗
          </a>
        </div>
      ` : ''}
      <div>
        <label class="block text-[11px] text-[var(--muted-foreground)] mb-1">📝 Tu nota personal (se guarda automáticamente):</label>
        <textarea data-note-id="${esc(id)}" rows="2" placeholder="Escribe aquí apuntes, horario, si ya viste el coche, código..."
          class="w-full p-2 text-xs rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] placeholder:text-[var(--placeholder)] focus:outline-none focus:border-[var(--primary)]">${esc(note)}</textarea>
      </div>
    </div>
  `;
}

function renderItemCard(opts) {
  const {
    id, title, zone, subzone = '', badge = '', extraBadges = [],
    done = false, mapUrl = D.MAPS.leonida_mapgenie, altMapUrl = '', videoUrl = '',
    summary = '', guide = '', hideCheckbox = false, customControlsHtml = '',
    isCustom = false, isCustomPin = false, hideOnMap = false, gx = undefined, gy = undefined,
    safeCode = '', time = '', prereq = '', cat = '', tab = '', stat = '', strict = undefined
  } = opts;
  const note = getNote(id);
  const isOpen = expandAllGuides ? !collapsedCards.has(id) : expandedCards.has(id);
  const zoneShort = zone ? zone.replace('Vice City — ', 'VC · ') : '';
  const copyCode = extractCopyCode({ id, safeCode });
  const spoilerMasked = isItemSpoiler({ id, cat, prereq });
  const isAchCard = id.startsWith('ach.');
  const achTarget = isAchCard ? (ACHIEVEMENT_MAP_TARGETS[id] || null) : null;
  const achPinCnt = achTarget ? getAchMapPinCount(id) : 0;
  const canFocusMap = canFocusItemOnMap({ id, zone, cat, tab, hideOnMap, isCustomPin, gx, gy });
  const resolvedVid = resolveItemVideo({ id, title, videoUrl, tab });
  const knownBug = getItemKnownBug({ id, tab, cat });
  cardRenderMeta.set(id, { id, title, guide, resolvedVid, spoilerMasked, knownBug });
  const mfHex = (!isCustom && !isCustomPin) ? getPanelMfHex(id) : '';
  const effMfHex = mfHex || (achTarget && achTarget.pinHex && !spoilerMasked ? achTarget.pinHex : '');
  const itemMedia = (!isCustom && !isCustomPin) ? getPanelItemVisual(id) : null;
  const effMfUrl = effMfHex ? getMfMarkerUrl(effMfHex) : '';
  const linkedAchs = (!isAchCard && !isCustom && !isCustomPin) ? (ACH_BY_PANEL_ID.get(id) || []) : [];
  const visibleLinkedAchs = linkedAchs.filter(e => !isItemSpoiler(e.ach));

  const allExtra = extraBadges.filter(Boolean);
  const hasDoneBadge = /complet/i.test(badge || '');
  const hasChecklistScopeBadge = [badge, ...allExtra].some(b => /estricto|con margen/i.test(String(b || '')));
  const scopeMeta = (!isCustom && !isCustomPin && !hasChecklistScopeBadge)
    ? getItemScopeMeta({ id, tab, cat, stat, strict })
    : null;
  const renderedBadgeText = [badge, ...allExtra].filter(Boolean).join(' ');
  const autoMissable = !/⚠️|perdible|1 intento/i.test(renderedBadgeText)
    && isItemMissable({ id, prereq, guide, summary });
  const badgeHtml = [
    badge && !(done && hasDoneBadge) ? `<span class="${classifyPill(badge, true)}">${esc(badge)}</span>` : '',
    scopeMeta ? `<span class="${esc(scopeMeta.cls)}">${esc(scopeMeta.label)}</span>` : '',
    ...allExtra.map(b => `<span class="${classifyPill(b, false)}">${esc(b)}</span>`),
    knownBug ? `<span class="pill pill-bug" title="${esc(knownBug.fix)}">🐞 ${esc(knownBug.short)}</span>` : '',
    autoMissable ? `<span class="pill pill-warn">⚠️ Perdible / 1 intento</span>` : '',
    ...visibleLinkedAchs.map(e => `<span class="pill pill-ach" title="Completa aquí el logro ${esc(e.ach.title)} (${e.ach.g}G)">🏅 Logro: ${esc(e.ach.title)}</span>`),
    note ? `<span class="pill pill-warn" title="Tienes una nota guardada">📝 Nota</span>` : ''
  ].filter(Boolean).join('');

  return `
    <article data-card-id="${esc(id)}"
      class="item-card rounded-xl bg-[var(--card)] border border-[var(--card-border)] p-3 sm:p-3.5 ${done ? 'is-done' : ''}">
      <div class="flex items-start gap-2.5 sm:gap-3">
        ${hideCheckbox ? '' : `
          <input type="checkbox" class="mt-0.5 w-4 h-4 shrink-0 rounded"
            data-toggle-id="${esc(id)}" ${isCustom ? 'data-is-custom="1"' : ''} ${done ? 'checked' : ''} />
        `}
        <div class="flex-1 min-w-0 space-y-2">
          <!-- Band 1: Clickable Thumbnail + Title + Semantic Status Pills -->
          <div class="min-w-0">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-start gap-2.5 min-w-0 flex-1">
                ${itemMedia && itemMedia.imgUrl ? `
                  <button type="button" class="card-thumb-wrap is-${esc(itemMedia.shape)} ${spoilerMasked ? 'spoiler-blur' : ''}"
                    ${spoilerMasked
                      ? `data-reveal-spoiler="${esc(id)}" title="Pulsa para revelar spoiler"`
                      : `data-zoom-img="${esc(itemMedia.imgUrl)}" data-zoom-title="${esc(title)}" data-zoom-mf="${esc(effMfUrl)}" title="Ampliar imagen"`}>
                    <img src="${esc(itemMedia.imgUrl)}" alt="${esc(title)}" width="56" height="56" class="card-thumb" loading="lazy" decoding="async" referrerpolicy="no-referrer" crossorigin="anonymous" onerror="this.parentElement.remove()" />
                  </button>
                ` : ''}
                <div class="min-w-0 flex-1 ${spoilerMasked ? 'spoiler-blur' : ''}"
                  ${spoilerMasked ? `data-reveal-spoiler="${esc(id)}" title="Pulsa para revelar spoiler"` : `data-toggle-guide="${esc(id)}" style="cursor:pointer;"`}>
                  <h3 class="text-sm font-semibold leading-snug ${done ? 'line-through text-[var(--muted-foreground)]' : ''}">
                    ${esc(title)}
                  </h3>
                  ${subzone ? `<p class="text-xs text-[var(--muted-foreground)] mt-0.5 leading-snug">${esc(subzone)}</p>` : ''}
                </div>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                ${done ? `<span class="pill pill-done font-semibold whitespace-nowrap">✓ Completado</span>` : ''}
                ${isCustom ? `
                  <button type="button" data-delete-custom="${esc(id)}" title="Eliminar objetivo propio"
                    class="shrink-0 text-xs px-2 py-1 rounded-lg border border-[var(--error)] text-[var(--error)] hover:opacity-80 cursor-pointer">
                    🗑️
                  </button>
                ` : ''}
              </div>
            </div>
            ${badgeHtml ? `<div class="flex flex-wrap items-center gap-1.5 mt-1.5">${badgeHtml}</div>` : ''}
          </div>

          ${summary && summary !== subzone ? `
            <p class="text-xs text-[var(--muted-foreground)] leading-relaxed ${spoilerMasked ? 'spoiler-blur' : ''}"
              ${spoilerMasked ? `data-reveal-spoiler="${esc(id)}" title="Pulsa para revelar spoiler"` : ''}>
              ${esc(summary)}
            </p>
          ` : ''}

          ${customControlsHtml ? `<div>${customControlsHtml}</div>` : ''}

          <!-- Band 2: Clean Action Footer (Zone · Synced Map · Exact Video · External Map · Copy Code · Guide) -->
          <div class="pt-1.5 border-t border-[var(--card-border)]/60 flex flex-wrap items-center justify-between gap-1.5">
            <div class="flex flex-wrap items-center gap-1.5">
              ${zone ? `
                <button type="button" data-pick-zone="${esc(zone)}" title="Filtrar todo lo de esta zona"
                  class="text-[11px] px-2 py-0.5 rounded-md bg-[var(--background)] border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer">
                  📍 ${esc(zoneShort)}
                </button>
              ` : ''}
              ${canFocusMap ? `
                <button type="button" data-focus-map="${esc(id)}" title="Ubicar y marcar en Mi Mapa HD Sincronizado"
                  class="text-[11px] px-2 py-0.5 rounded-md bg-[var(--background)] border border-[var(--primary)]/50 text-[var(--primary)] hover:bg-[var(--secondary)] cursor-pointer font-semibold">
                  🎯 Ver en mapa
                </button>
              ` : ''}
              ${achTarget && achPinCnt > 0 ? `
                <button type="button" data-focus-ach="${esc(id)}" title="Ubicar en Mi Mapa HD: ${esc(achTarget.label)}"
                  class="text-[11px] px-2 py-0.5 rounded-md bg-[var(--background)] border border-[var(--primary)]/50 text-[var(--primary)] hover:bg-[var(--secondary)] cursor-pointer font-semibold">
                  🎯 Ver en mapa${achPinCnt > 1 ? ` (${achPinCnt})` : ''}
                </button>
              ` : ''}
              ${resolvedVid ? `
                <button type="button" data-open-video="${esc(resolvedVid.url)}" data-video-title="${esc(title)}" data-video-badge="${esc(`Vídeo exacto (${resolvedVid.lang || 'ES'})`)}"
                  title="${esc(resolvedVid.label || 'Ver guía en vídeo aquí mismo (pantalla completa)')}"
                  class="text-[11px] px-2 py-0.5 rounded-md bg-[var(--background)] border border-[var(--warning)]/50 text-[var(--warning)] hover:bg-[var(--secondary)] cursor-pointer inline-flex items-center gap-1 font-semibold">
                  ▶️ Vídeo ${esc(resolvedVid.lang || 'ES')}
                </button>
              ` : ''}
              ${effMfHex ? `
                <a href="${esc(effMfUrl)}" target="_blank" rel="noopener noreferrer"
                  title="Ver foto real y ficha detallada en MetaForge"
                  class="text-[11px] px-2 py-0.5 rounded-md bg-[var(--background)] border border-[var(--primary)]/40 text-[var(--primary)] hover:bg-[var(--secondary)] inline-flex items-center gap-1 font-semibold">
                  📸 MetaForge ↗
                </a>
              ` : ''}
              ${mapUrl ? `
                <a href="${esc(mapUrl)}" target="_blank" rel="noopener noreferrer"
                  class="text-[11px] px-2 py-0.5 rounded-md bg-[var(--background)] border border-[var(--border)] text-[var(--link)] hover:underline inline-flex items-center gap-1 font-medium">
                  🗺️ Ext ↗
                </a>
              ` : ''}
              ${altMapUrl ? `
                <a href="${esc(altMapUrl)}" target="_blank" rel="noopener noreferrer"
                  class="text-[11px] px-2 py-0.5 rounded-md bg-[var(--background)] border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--link)] inline-flex items-center gap-1">
                  Guía ↗
                </a>
              ` : ''}
              ${copyCode ? `
                <button type="button" data-copy-code="${esc(copyCode)}" title="Copiar código al portapapeles"
                  class="text-[11px] px-2 py-0.5 rounded-md bg-[var(--background)] border border-[var(--border)] text-[var(--link)] hover:bg-[var(--secondary)] cursor-pointer font-mono font-semibold">
                  📋 ${esc(copyCode)}
                </button>
              ` : ''}
            </div>
            <button type="button" data-toggle-guide="${esc(id)}" aria-expanded="${isOpen ? 'true' : 'false'}"
              class="text-[11px] font-medium text-[var(--link)] hover:underline cursor-pointer inline-flex items-center gap-1">
              <span data-guide-toggle-label="${esc(id)}">${isOpen ? '▾ Ocultar guía' : '▸ Guía y nota'}</span>
            </button>
          </div>

          <div data-guide-slot="${esc(id)}">${isOpen ? renderCardGuideBody(id, cardRenderMeta.get(id)) : ''}</div>
        </div>
      </div>
    </article>
  `;
}

function renderCounterControl(id, cur, max, step = 1, unit = '') {
  const pct = max > 0 ? Math.min(100, Math.round((cur / max) * 100)) : 0;
  return `
    <div class="flex flex-wrap items-center gap-2">
      <div class="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--background)] overflow-hidden">
        <button type="button" data-counter-dec="${esc(id)}" data-step="${step}" data-max="${max}"
          class="px-2.5 py-1 text-xs font-bold hover:bg-[var(--secondary)] cursor-pointer">−</button>
        <input type="number" data-counter-input="${esc(id)}" data-max="${max}" value="${cur}" min="0" max="${max}"
          class="w-20 text-center text-xs font-mono font-semibold bg-transparent text-[var(--foreground)] py-1 focus:outline-none tabular-nums" />
        <button type="button" data-counter-inc="${esc(id)}" data-step="${step}" data-max="${max}"
          class="px-2.5 py-1 text-xs font-bold hover:bg-[var(--secondary)] cursor-pointer">+</button>
      </div>
      <span class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">/ ${max.toLocaleString('es-ES')}${unit} (${pct}%)</span>
      ${cur < max ? `
        <button type="button" data-counter-set="${esc(id)}" data-val="${max}" data-max="${max}"
          class="text-xs px-2 py-1 rounded-lg border border-[var(--border)] hover:bg-[var(--secondary)] text-[var(--success)] cursor-pointer">
          ✓ Marcar ${max.toLocaleString('es-ES')}
        </button>
      ` : `<span class="text-xs font-semibold text-[var(--success)]">✓ Completado</span>`}
    </div>
    <div class="mt-2">${progressBar(cur, max, cur >= max ? '--success' : '--primary')}</div>
  `;
}

// ========================================================================
// 6. TABS DEFINITION (DESKTOP SIDEBAR + MOBILE HORIZONTAL STRIP)
// ========================================================================
function getTabs(m) {
  return [
    { id: 'resumen', icon: '⚡', label: 'Resumen', badge: `${userState.officialPct}%`, cur: userState.officialPct, max: 100 },
    { id: 'zonas', icon: '🗺️', label: 'Mapa y Zonas', badge: 'HD', cur: 0, max: 0 },
    { id: 'database', icon: '📚', label: 'Base de Datos', badge: '763', cur: 0, max: 0 },
    { id: 'checklist100', icon: '🏆', label: '100% Oficial', badge: `${m.c100Completed}/${m.c100Total}`, cur: m.c100Completed, max: m.c100Total },
    { id: 'randy', icon: '🚗', label: 'Lista de Randy', badge: `${m.randyDone}/${m.randyTotal}`, cur: m.randyDone, max: m.randyTotal },
    { id: 'garages', icon: '🏠', label: 'Garajes + 1010', badge: `${m.garagesDone}/${m.garagesTotal}`, cur: m.garagesDone, max: m.garagesTotal },
    { id: 'robberies', icon: '🏦', label: 'Bancos y Cámaras', badge: `${m.vaultsDone}/8 · ${m.banksDone}/22`, cur: m.vaultsDone + m.banksDone + m.loansDone, max: 37 },
    { id: 'gangs', icon: '💀', label: 'Bandas', badge: `${m.gangEffective}/39`, cur: m.gangEffective, max: 39 },
    { id: 'ranges_drones', icon: '🎯', label: 'Tiro y Drones', badge: `${m.rangeGoldsDone}/42 · ${m.dronesDone}/42`, cur: m.rangeGoldsDone + m.dronesDone, max: 84 },
    { id: 'diving', icon: '🤿', label: 'Buceo y Kenton', badge: `${m.kentonSetsDone}/5 · ${m.underwaterCount}/33`, cur: m.kentonSetsDone + m.underwaterCount, max: 38 },
    { id: 'hunting', icon: '🦌', label: 'Caza y Animales', badge: `${m.bretDone}/15 · ${m.animalsCount}/100`, cur: m.bretDone + m.animalsCount, max: 115 },
    { id: 'collections', icon: '🃏', label: 'Colecciones', badge: `${m.cardSetsDone}/15 · ${m.meditationsDone}/18`, cur: Math.min(15, m.cardSetsDone) + m.meditationsDone + m.playlistsDone, max: 40 },
    { id: 'vehicles', icon: '🏎️', label: 'Coches Top y F&F', badge: `${m.vehDone}/${m.vehTotal}`, cur: m.vehDone, max: m.vehTotal },
    { id: 'weapons', icon: '🔫', label: 'Armas Únicas', badge: `${m.weaponsDone}/${m.weaponsTotal}`, cur: m.weaponsDone, max: m.weaponsTotal },
    { id: 'easter_eggs', icon: '🥚', label: 'Easter Eggs', badge: `${m.eggsDone}/${m.eggsTotal}`, cur: m.eggsDone, max: m.eggsTotal },
    { id: 'style_money', icon: '👕', label: 'Ropa y Dinero', badge: `${m.styleDone}/${m.styleTotal} · 💰`, cur: m.styleDone + m.moneyDone, max: m.styleTotal + m.moneyTotal },
    { id: 'guides', icon: '🎮', label: 'Controles y Cap.', badge: `${m.missablesDone}/${m.missablesTotal}`, cur: m.missablesDone, max: m.missablesTotal },
    { id: 'cheats', icon: '🕹️', label: '61 Trucos', badge: `${m.cheatsDone}/${m.cheatsTotal}`, cur: m.cheatsDone, max: m.cheatsTotal },
    { id: 'achievements', icon: '🏅', label: 'Logros', badge: `${m.achDone}/55`, cur: m.achDone, max: 55 }
  ];
}

function syncFilterChipsUI() {
  const pendingOn = statusFilter === 'pending';
  const setCls = (id, base, on, onCls) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.className = on ? `${base} ${onCls}` : base;
  };
  setCls('btnQuickPending', 'filter-chip', pendingOn, 'is-on');
  setCls('btnQuickPendingMobile', 'filter-chip', pendingOn, 'is-on');
  setCls('btnMapFsPending', 'filter-chip', pendingOn, 'is-on');
  const bHudPend = document.getElementById('btnHdHideDone');
  if (bHudPend) bHudPend.classList.toggle('is-on', pendingOn);
  setCls('btnQuickNight', 'filter-chip', nightOnly, 'is-on-night');
  setCls('btnQuickNightMobile', 'filter-chip', nightOnly, 'is-on-night');
  setCls('btnMapFsNight', 'filter-chip', nightOnly, 'is-on-night');
  setCls('btnQuickMissable', 'filter-chip', missableOnly, 'is-on-warn');
  setCls('btnQuickMissableMobile', 'filter-chip', missableOnly, 'is-on-warn');
  setCls('btnMapFsMissable', 'filter-chip', missableOnly, 'is-on-warn');
  setCls('btnQuickStrict100', 'filter-chip', strict100Only, 'is-on');
  setCls('btnQuickStrict100Mobile', 'filter-chip', strict100Only, 'is-on');
  setCls('btnMapFsStrict100', 'filter-chip', strict100Only, 'is-on');
  setCls('btnQuickStatBoost', 'filter-chip', statBoostOnly, 'is-on-boost');
  setCls('btnQuickStatBoostMobile', 'filter-chip', statBoostOnly, 'is-on-boost');
  setCls('btnMapFsStatBoost', 'filter-chip', statBoostOnly, 'is-on-boost');
  setCls('btnToggleSpoilers', 'filter-chip', hideSpoilers, 'is-on');
  setCls('btnToggleSpoilersMobile', 'filter-chip', hideSpoilers, 'is-on');
  setCls('btnToggleAllGuides', 'filter-chip', expandAllGuides, 'is-on');
  setCls('btnToggleAllGuidesMobile', 'filter-chip', expandAllGuides, 'is-on');

  const gz = document.getElementById('globalZoneFilter');
  const mz = document.getElementById('mobileZoneFilter');
  if (gz) gz.value = zoneFilter;
  if (mz) mz.value = zoneFilter;

  const fsReg = document.getElementById('mapFsRegionSelect');
  if (fsReg) {
    if (zoneFilter !== 'ALL') fsReg.value = 'zone:' + zoneFilter;
    else if (macroRegionFilter !== 'ALL') fsReg.value = 'macro:' + macroRegionFilter;
    else fsReg.value = 'ALL';
  }

  const gs = document.getElementById('globalStatusFilter');
  const ms = document.getElementById('mobileStatusFilter');
  if (gs) gs.value = statusFilter;
  if (ms) ms.value = statusFilter;

  const activeCount = (searchQuery.trim() ? 1 : 0)
    + (zoneFilter !== 'ALL' ? 1 : 0)
    + (macroRegionFilter !== 'ALL' ? 1 : 0)
    + (statusFilter !== 'all' ? 1 : 0)
    + (nightOnly ? 1 : 0)
    + (missableOnly ? 1 : 0)
    + (strict100Only ? 1 : 0)
    + (statBoostOnly ? 1 : 0)
    + (hideSpoilers ? 1 : 0);
  const badge = document.getElementById('mobileFilterCount');
  if (badge) {
    badge.textContent = String(activeCount);
    badge.classList.toggle('hidden', activeCount === 0);
  }
  const fsMapActiveCount = (zoneFilter !== 'ALL' ? 1 : 0)
    + (macroRegionFilter !== 'ALL' ? 1 : 0)
    + (statusFilter !== 'all' ? 1 : 0)
    + (nightOnly ? 1 : 0)
    + (missableOnly ? 1 : 0)
    + (strict100Only ? 1 : 0)
    + (statBoostOnly ? 1 : 0)
    + (mapCatFilter !== 'ALL' ? 1 : 0)
    + (hdActiveAchievementId ? 1 : 0)
    + (hdActiveCardSetId ? 1 : 0);
  const fsBadge = document.getElementById('hdFsFilterBadge');
  if (fsBadge) {
    fsBadge.textContent = String(fsMapActiveCount);
    fsBadge.classList.toggle('hidden', fsMapActiveCount === 0);
  }
}

const SIDEBAR_GROUPS = [
  { id: 'core', label: 'Principal', tabs: ['resumen', 'zonas', 'database', 'checklist100'] },
  { id: 'progress', label: 'Misiones y 100%', tabs: ['randy', 'garages', 'robberies', 'gangs', 'ranges_drones', 'diving', 'hunting', 'collections'] },
  { id: 'loot', label: 'Exclusivos y Botín', tabs: ['vehicles', 'weapons', 'easter_eggs', 'style_money'] },
  { id: 'extras', label: 'Guías, Trucos y Logros', tabs: ['guides', 'cheats', 'achievements'] }
];

function ensureTabGroupOpen(tabId) {
  const grp = SIDEBAR_GROUPS.find(g => g.tabs.includes(tabId));
  if (grp && sidebarGroupCollapsed[grp.id]) {
    sidebarGroupCollapsed[grp.id] = false;
    safeSet('gtavi_panel_sidegroups_v1', JSON.stringify(sidebarGroupCollapsed));
  }
}

function renderTabs(m) {
  const tabs = getTabs(m);
  const tabMap = new Map(tabs.map(t => [t.id, t]));
  const desktopNav = document.getElementById('mainTabs');
  if (desktopNav) {
    const renderTabBtn = (t) => {
      const isActive = (activeTab === t.id);
      const pct = t.max > 0 ? Math.min(100, Math.round((t.cur / t.max) * 100)) : 0;
      const isDoneTab = t.max > 0 && t.cur >= t.max;
      return `
        <button type="button" data-tab="${t.id}"
          class="sidebar-tab w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer border ${
            isActive
              ? 'is-active text-[var(--foreground)]'
              : 'border-transparent text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--card)]'
          }">
          <div class="flex items-center justify-between gap-2">
            <span class="inline-flex items-center gap-2 truncate">
              <span class="text-sm leading-none">${t.icon}</span>
              <span class="truncate ${isActive ? 'font-semibold' : ''}">${esc(t.label)}</span>
            </span>
            <span class="text-[11px] font-mono tabular-nums px-1.5 py-0.5 rounded shrink-0 ${
              isDoneTab
                ? 'sidebar-badge-done'
                : (isActive ? 'bg-[var(--primary)]/20 text-[var(--foreground)] font-semibold' : 'bg-[var(--secondary)] text-[var(--muted-foreground)]')
            }">${isDoneTab ? `✓ ${esc(t.badge)}` : esc(t.badge)}</span>
          </div>
          ${t.max > 0 ? `
            <div class="mt-1 w-full h-1 rounded-full bg-[var(--secondary)] overflow-hidden">
              <div class="h-full rounded-full progress-bar-fill" style="width:${pct}%; background-color: var(${pct >= 100 ? '--success' : '--primary'});"></div>
            </div>
          ` : ''}
        </button>
      `;
    };
    desktopNav.innerHTML = SIDEBAR_GROUPS.map(grp => {
      const grpTabs = grp.tabs.map(id => tabMap.get(id)).filter(Boolean);
      const collapsed = !!sidebarGroupCollapsed[grp.id];
      return `
        <div class="space-y-0.5">
          <button type="button" data-sidebar-group="${grp.id}" class="sidebar-group-btn" aria-expanded="${!collapsed}">
            <span>${esc(grp.label)}</span>
            <span style="transform:rotate(${collapsed ? '0deg' : '90deg'}); transition:transform 140ms ease;">▸</span>
          </button>
          <div class="${collapsed ? 'hidden' : 'space-y-0.5'}">
            ${grpTabs.map(renderTabBtn).join('')}
          </div>
        </div>
      `;
    }).join('');
    desktopNav.querySelectorAll('[data-sidebar-group]').forEach(btn => {
      btn.addEventListener('click', () => {
        const gid = btn.dataset.sidebarGroup;
        sidebarGroupCollapsed[gid] = !sidebarGroupCollapsed[gid];
        safeSet('gtavi_panel_sidegroups_v1', JSON.stringify(sidebarGroupCollapsed));
        renderTabs(computeMetrics());
      });
    });
  }

  const mobileNav = document.getElementById('mobileTabs');
  if (mobileNav) {
    mobileNav.innerHTML = tabs.map(t => {
      const isActive = (activeTab === t.id);
      const isDoneTab = t.max > 0 && t.cur >= t.max;
      return `
        <button type="button" data-tab="${t.id}"
          class="tab-btn shrink-0 px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer inline-flex items-center gap-1.5 border ${
            isActive
              ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-transparent'
              : 'bg-[var(--card)] text-[var(--foreground)] border-[var(--border)] hover:bg-[var(--secondary)]'
          }">
          <span>${t.icon} ${esc(t.label)}</span>
          <span class="text-[11px] font-mono tabular-nums px-1 rounded ${
            isActive
              ? 'bg-black/20'
              : (isDoneTab ? 'sidebar-badge-done' : 'bg-[var(--secondary)] text-[var(--muted-foreground)]')
          }">${isDoneTab ? `✓ ${esc(t.badge)}` : esc(t.badge)}</span>
        </button>
      `;
    }).join('');
  }

  const sf = document.getElementById('sidebarFooter');
  if (sf) {
    sf.innerHTML = `
      <div class="pct-sidebar-row">
        <label for="sidebarOfficialPct" class="font-medium text-[var(--foreground)]">🏆 % En juego</label>
        <div class="flex items-center gap-1 shrink-0">
          <div class="pct-inline-pill pct-inline-pill-sm">
            <input id="sidebarOfficialPct" data-official-pct-input="1" type="number" step="0.1" min="0" max="100" inputmode="decimal"
              value="${userState.officialPct}" aria-label="Porcentaje en juego (barra lateral)"
              class="pct-inline-input pct-inline-input-sm" />
            <span class="text-[11px] font-bold text-[var(--foreground)]">%</span>
          </div>
          <button type="button" data-sync-est-pct="1" title="Igualar tu % al estimado (${m.estPct}%)"
            aria-label="Sincronizar con estimado ${m.estPct}%"
            class="px-1.5 py-0.5 rounded-md border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:border-[var(--primary)] cursor-pointer font-mono text-[11px]">
            ↻
          </button>
        </div>
      </div>
      <div class="flex items-center justify-between font-mono tabular-nums">
        <span>Est. 100%</span>
        <strong class="text-[var(--foreground)]">${m.estPct}%</strong>
      </div>
      <div class="flex items-center justify-between font-mono tabular-nums">
        <span>Logros</span>
        <strong class="text-[var(--foreground)]">${m.achG} / 1000G</strong>
      </div>
      <div class="pt-1 text-[10px] opacity-80 truncate" title="Ctrl+K paleta · / buscar · 1–9/0 pestañas · C códigos · M mapa · ? ayuda · Ctrl+Z deshacer">⌨️ Ctrl+K · / · 1-9 · C · M · Ctrl+Z</div>
    `;
  }

  const mobPct = document.getElementById('mobileOfficialPct');
  if (mobPct && document.activeElement !== mobPct) {
    mobPct.value = String(userState.officialPct);
  }
  const mobSync = document.getElementById('btnMobileSyncEstPct');
  if (mobSync) {
    mobSync.textContent = `Est. ${m.estPct}% ↻`;
    mobSync.title = `Igualar tu % al estimado por el checklist (${m.estPct}%)`;
  }

  syncFilterChipsUI();
}

// Shared dual desktop/mobile click binder (used by modals.js & app.js)
const bindBoth = (id1, id2, fn) => {
  const e1 = document.getElementById(id1);
  const e2 = document.getElementById(id2);
  if (e1) e1.addEventListener('click', fn);
  if (e2) e2.addEventListener('click', fn);
};
