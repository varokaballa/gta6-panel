'use strict';

// ========================================================================
// 7B. BASE DE DATOS Y COMPARADOR (VEHÍCULOS, ARMAS Y FAUNA DE METAFORGE)
// ========================================================================
let dbKind = 'v';
let dbQuery = '';
let dbCatFilter = 'ALL';
let dbOnlyStandout = false;
let dbSort = 'stat1';
let dbLimit = 36;
let dbShowCompare = true;
const dbCompare = { v: [null, null], w: [null, null] };
let dbCacheByKind = null;

function getDbItemsByKind(kind) {
  if (!dbCacheByKind) {
    dbCacheByKind = { v: [], w: [], a: [] };
    for (let idx = 0; idx < MF_ENTITIES.length; idx++) {
      const e = MF_ENTITIES[idx];
      const k = e[1];
      if ((k === 'v' || k === 'w' || k === 'a') && e[4]) {
        const meta = e[3] || {};
        dbCacheByKind[k].push({
          idx,
          kind: k,
          name: e[4],
          imgRel: e[0] || '',
          imgUrl: e[0] ? getMfImgUrl(e[0]) : '',
          desc: e[2] || '',
          meta,
          cat: meta.cat || meta.cls || (k === 'a' ? (meta.hab ? meta.hab.split(',')[0].trim() : 'Fauna') : 'General'),
          stand: Boolean(meta.stand || meta.uniq),
          pinHex: MF_ENTITY_TO_PIN.get(idx) || '',
          s1: Number(k === 'v' ? meta.spd : meta.dmg) || 0,
          s2: Number(meta.acc) || 0,
          s3: Number(meta.hnd) || 0,
          s4: Number(k === 'v' ? meta.str : meta.rng) || 0,
          sell: Number(meta.sell) || 0,
          reg: Number(meta.reg) || 0
        });
      }
    }
  }
  return dbCacheByKind[kind] || [];
}

function ensureDbCompareDefaults(kind) {
  if (kind !== 'v' && kind !== 'w') return [null, null];
  const list = getDbItemsByKind(kind);
  if (list.length === 0) return [null, null];
  const byIdx = new Map(list.map(it => [it.idx, it]));
  let [aIdx, bIdx] = dbCompare[kind];
  if (!byIdx.has(aIdx) || !byIdx.has(bIdx)) {
    const sorted = list.slice().sort((x, y) => (y.s1 + y.s2) - (x.s1 + x.s2));
    if (kind === 'v') {
      const hitA = list.find(x => /andrew node/i.test(x.name)) || sorted[0];
      const hitB = list.find(x => /royal ruby emerus/i.test(x.name) && x.idx !== hitA.idx) || sorted.find(x => x.idx !== hitA.idx) || hitA;
      aIdx = hitA.idx;
      bIdx = hitB.idx;
    } else {
      const hitA = list.find(x => /cold war 556/i.test(x.name)) || sorted[0];
      const hitB = list.find(x => /donnie/i.test(x.name) && x.idx !== hitA.idx) || sorted.find(x => x.idx !== hitA.idx) || hitA;
      aIdx = hitA.idx;
      bIdx = hitB.idx;
    }
    dbCompare[kind] = [aIdx, bIdx];
  }
  return [byIdx.get(aIdx), byIdx.get(bIdx)];
}

function getDbStatSpec(kind) {
  return kind === 'v'
    ? [
        { key: 's1', label: 'Velocidad' },
        { key: 's2', label: 'Aceleración' },
        { key: 's3', label: 'Manejo' },
        { key: 's4', label: 'Resistencia' }
      ]
    : [
        { key: 's1', label: 'Daño' },
        { key: 's2', label: 'Precisión' },
        { key: 's3', label: 'Manejo' },
        { key: 's4', label: 'Alcance' }
      ];
}

function renderDbComparatorInner() {
  if (dbKind !== 'v' && dbKind !== 'w') return '';
  const list = getDbItemsByKind(dbKind);
  if (list.length === 0) return '';
  const [itemA, itemB] = ensureDbCompareDefaults(dbKind);
  const specs = getDbStatSpec(dbKind);
  const sortedOpts = list.slice().sort((a, b) => a.name.localeCompare(b.name, 'es'));

  const renderSlotCard = (slot, item, other) => {
    if (!item) return '';
    const meta = item.meta || {};
    const mfHref = item.pinHex ? getMfMarkerUrl(item.pinHex) : '';
    return `
      <div class="rounded-xl bg-[var(--background)] border border-[var(--card-border)] overflow-hidden flex flex-col">
        <div class="p-2.5 border-b border-[var(--card-border)] flex items-center justify-between gap-2 bg-[var(--card)]">
          <span class="pill ${slot === 'A' ? 'pill-accent' : 'pill-warn'} font-mono font-bold">Slot ${slot}</span>
          <select id="dbPick${slot}" aria-label="Elegir ${slot === 'A' ? 'primero' : 'segundo'} para comparar"
            class="flex-1 min-w-0 px-2 py-1 text-xs rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] focus:outline-none focus:border-[var(--primary)]">
            ${sortedOpts.map(opt => `
              <option value="${opt.idx}" ${opt.idx === item.idx ? 'selected' : ''}>
                ${opt.stand ? '★ ' : ''}${esc(opt.name)}${opt.s1 ? ` (${opt.s1.toFixed(1)})` : ''}
              </option>
            `).join('')}
          </select>
        </div>
        ${item.imgUrl ? `
          <button type="button" class="db-card-img-wrap" data-zoom-img="${esc(item.imgUrl)}"
            data-zoom-title="${esc(item.name)}" data-zoom-mf="${esc(mfHref)}" title="Pulsa para ampliar">
            <img src="${esc(item.imgUrl)}" alt="${esc(item.name)}" width="320" height="180" loading="lazy" decoding="async" referrerpolicy="no-referrer" crossorigin="anonymous" onerror="this.parentElement.remove()" />
          </button>
        ` : ''}
        <div class="p-3 space-y-2.5 flex-1 flex flex-col justify-between">
          <div class="space-y-1.5">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <div class="text-sm font-bold leading-snug text-[var(--foreground)]">${esc(item.name)}</div>
                <div class="flex flex-wrap gap-1 mt-1">
                  ${item.stand ? `<span class="pill pill-warn">★ Standout</span>` : ''}
                  <span class="pill pill-muted">${esc(item.cat)}</span>
                  ${meta.mfg ? `<span class="pill pill-muted">${esc(meta.mfg)}</span>` : ''}
                  ${meta.cal ? `<span class="pill pill-muted">${esc(meta.cal)}</span>` : ''}
                </div>
              </div>
              ${item.pinHex ? `
                <button type="button" data-focus-map="mf.${esc(item.pinHex)}"
                  class="shrink-0 px-2 py-1 rounded-lg text-[11px] font-semibold bg-[var(--card)] border border-[var(--primary)]/50 text-[var(--primary)] hover:bg-[var(--secondary)] cursor-pointer">
                  🎯 Mapa
                </button>
              ` : ''}
            </div>
            <div class="space-y-1.5 pt-1">
              ${specs.map(sp => {
                const v = Number(item[sp.key]) || 0;
                const ov = other ? (Number(other[sp.key]) || 0) : v;
                const diff = Math.round((v - ov) * 10) / 10;
                const pct = Math.max(0, Math.min(100, Math.round((v / 10) * 100)));
                const deltaHtml = diff > 0
                  ? `<span class="db-delta-win">+${diff.toFixed(1)}</span>`
                  : (diff < 0 ? `<span class="db-delta-lose">${diff.toFixed(1)}</span>` : '');
                return `
                  <div>
                    <div class="flex items-center justify-between text-[11px] mb-0.5">
                      <span class="text-[var(--muted-foreground)]">${esc(sp.label)}</span>
                      <span class="flex items-center gap-1.5 font-mono font-semibold tabular-nums">
                        ${deltaHtml}
                        <span>${v > 0 ? v.toFixed(1) : '—'}</span>
                      </span>
                    </div>
                    <div class="mf-stat-bar"><div class="mf-stat-fill" style="width:${pct}%"></div></div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
          <div class="flex flex-wrap gap-1 pt-2 border-t border-[var(--card-border)]/70">
            ${item.sell ? `<span class="pill pill-muted">💵 Venta: $${item.sell.toLocaleString('es-ES')}</span>` : ''}
            ${item.reg ? `<span class="pill pill-muted">🧾 Reg: $${item.reg.toLocaleString('es-ES')}</span>` : ''}
            ${meta.trk ? `<span class="pill pill-muted">📡 ${esc(meta.trk)}</span>` : ''}
            ${meta.sec ? `<span class="pill pill-muted">🔐 ${esc(meta.sec)}</span>` : ''}
            ${meta.cls && !meta.mfg ? `<span class="pill pill-muted">🔫 ${esc(meta.cls)}</span>` : ''}
          </div>
        </div>
      </div>
    `;
  };

  return `
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 class="text-sm sm:text-base font-bold">⚖️ Comparador Cara a Cara (${dbKind === 'v' ? 'Vehículos' : 'Armas'})</h3>
        <p class="text-xs text-[var(--muted-foreground)]">Elige dos modelos abajo o pulsa <strong>⚖️ A / B</strong> en cualquier tarjeta del catálogo.</p>
      </div>
      <div class="flex items-center gap-1.5">
        <button type="button" id="btnDbSwap" class="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[var(--background)] border border-[var(--border)] hover:bg-[var(--secondary)] cursor-pointer">
          ⇄ Intercambiar
        </button>
        <button type="button" id="btnDbToggleCmp" class="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[var(--background)] border border-[var(--border)] hover:bg-[var(--secondary)] cursor-pointer">
          ${dbShowCompare ? '▾ Ocultar' : '▸ Abrir comparador'}
        </button>
      </div>
    </div>
    ${dbShowCompare ? `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-3 pt-2">
        ${renderSlotCard('A', itemA, itemB)}
        ${renderSlotCard('B', itemB, itemA)}
      </div>
    ` : ''}
  `;
}

function getDbFilteredItems() {
  const list = getDbItemsByKind(dbKind);
  const q = dbQuery.trim().toLowerCase();
  const filtered = list.filter(it => {
    if (dbCatFilter !== 'ALL' && it.cat !== dbCatFilter) return false;
    if (dbOnlyStandout && !it.stand) return false;
    if (!q) return true;
    const m = it.meta || {};
    return `${it.name} ${it.cat} ${it.desc} ${m.mfg || ''} ${m.cal || ''} ${m.hab || ''} ${m.wpn || ''}`.toLowerCase().includes(q);
  });
  filtered.sort((a, b) => {
    if (dbSort === 'name') return a.name.localeCompare(b.name, 'es');
    if (dbSort === 'price_desc') return (b.sell - a.sell) || (b.s1 - a.s1);
    if (dbSort === 'stat2') return (b.s2 - a.s2) || (b.s1 - a.s1);
    if (dbSort === 'stat3') return (b.s3 - a.s3) || (b.s1 - a.s1);
    return (b.s1 - a.s1) || (b.s2 - a.s2) || a.name.localeCompare(b.name, 'es');
  });
  return filtered;
}

function renderDbCatalogInner() {
  const filtered = getDbFilteredItems();
  const shown = filtered.slice(0, dbLimit);
  const isVehicle = dbKind === 'v';
  const isWeapon = dbKind === 'w';
  const isAnimal = dbKind === 'a';
  const cmpPair = dbCompare[dbKind] || [null, null];

  if (shown.length === 0) {
    return `
      <div class="p-6 text-center rounded-xl bg-[var(--card)] border border-[var(--border)] text-xs text-[var(--muted-foreground)]">
        No se encontraron resultados con ese filtro en la base de datos.
      </div>
    `;
  }

  const cardsHtml = shown.map(it => {
    const meta = it.meta || {};
    const mfHref = it.pinHex ? getMfMarkerUrl(it.pinHex) : '';
    const inA = (isVehicle || isWeapon) && cmpPair[0] === it.idx;
    const inB = (isVehicle || isWeapon) && cmpPair[1] === it.idx;
    return `
      <article class="rounded-xl bg-[var(--card)] border border-[var(--card-border)] overflow-hidden flex flex-col justify-between transition hover:border-[var(--primary)]/70">
        <div>
          ${it.imgUrl ? `
            <button type="button" class="db-card-img-wrap" data-zoom-img="${esc(it.imgUrl)}"
              data-zoom-title="${esc(it.name)}" data-zoom-mf="${esc(mfHref)}" title="Pulsa para ampliar foto">
              <img src="${esc(it.imgUrl)}" alt="${esc(it.name)}" width="320" height="180" loading="lazy" decoding="async" referrerpolicy="no-referrer" crossorigin="anonymous" onerror="this.parentElement.remove()" />
            </button>
          ` : ''}
          <div class="p-3 space-y-2">
            <div>
              <h4 class="text-sm font-bold leading-snug text-[var(--foreground)]">${esc(it.name)}</h4>
              <div class="flex flex-wrap gap-1 mt-1">
                ${it.stand ? `<span class="pill pill-warn">${isAnimal ? '★ Único' : '★ Standout'}</span>` : ''}
                <span class="pill pill-muted">${esc(it.cat)}</span>
                ${meta.mfg ? `<span class="pill pill-muted">${esc(meta.mfg)}</span>` : ''}
                ${meta.cal ? `<span class="pill pill-muted">${esc(meta.cal)}</span>` : ''}
              </div>
            </div>
            ${(isVehicle || isWeapon) && (it.s1 || it.s2 || it.s3 || it.s4) ? `
              <div class="grid grid-cols-2 gap-x-2.5 gap-y-1.5 pt-0.5">
                ${renderStatBarHtml(isVehicle ? 'Vel.' : 'Daño', it.s1)}
                ${renderStatBarHtml('Prec./Acel.', it.s2)}
                ${renderStatBarHtml('Manejo', it.s3)}
                ${renderStatBarHtml(isVehicle ? 'Resist.' : 'Alcance', it.s4)}
              </div>
            ` : ''}
            ${isVehicle && (it.sell || meta.trk) ? `
              <div class="flex flex-wrap gap-1 text-[11px]">
                ${it.sell ? `<span class="pill pill-muted">💵 $${it.sell.toLocaleString('es-ES')}</span>` : ''}
                ${meta.trk ? `<span class="pill pill-muted">📡 ${esc(meta.trk)}</span>` : ''}
              </div>
            ` : ''}
            ${isAnimal ? `
              <div class="space-y-1 text-xs text-[var(--muted-foreground)]">
                ${it.desc ? `<p class="line-clamp-2 leading-relaxed">${esc(it.desc)}</p>` : ''}
                <div class="flex flex-wrap gap-1 pt-0.5">
                  ${meta.hab ? `<span class="pill pill-muted">🌿 ${esc(meta.hab)}</span>` : ''}
                  ${meta.wpn ? `<span class="pill pill-muted">🎯 ${esc(meta.wpn)}</span>` : ''}
                </div>
              </div>
            ` : ''}
          </div>
        </div>
        <div class="px-3 py-2 border-t border-[var(--card-border)]/70 bg-[var(--background)]/60 flex flex-wrap items-center justify-between gap-1.5">
          <div class="flex flex-wrap items-center gap-1">
            ${(isVehicle || isWeapon) ? `
              <button type="button" data-db-cmp-a="${it.idx}"
                class="px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer ${inA ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-transparent' : 'bg-[var(--card)] border-[var(--border)] hover:bg-[var(--secondary)]'}">
                ⚖️ A
              </button>
              <button type="button" data-db-cmp-b="${it.idx}"
                class="px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer ${inB ? 'bg-[var(--warning)] text-black border-transparent' : 'bg-[var(--card)] border-[var(--border)] hover:bg-[var(--secondary)]'}">
                ⚖️ B
              </button>
            ` : ''}
            ${it.pinHex ? `
              <button type="button" data-focus-map="mf.${esc(it.pinHex)}"
                class="px-2 py-1 rounded-md text-[11px] font-semibold bg-[var(--card)] border border-[var(--primary)]/50 text-[var(--primary)] hover:bg-[var(--secondary)] cursor-pointer">
                🎯 Ver en mapa
              </button>
            ` : ''}
          </div>
          <span class="text-[11px] font-mono text-[var(--muted-foreground)]">${shown.indexOf(it) + 1}/${filtered.length}</span>
        </div>
      </article>
    `;
  }).join('');

  const moreCount = Math.min(36, filtered.length - shown.length);
  return `
    <div class="flex items-center justify-between text-xs text-[var(--muted-foreground)] px-0.5">
      <span>Mostrando <strong>${shown.length}</strong> de <strong>${filtered.length}</strong> entradas</span>
      ${filtered.length > shown.length ? `<span>Pulsa abajo para cargar más</span>` : ''}
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
      ${cardsHtml}
    </div>
    ${moreCount > 0 ? `
      <div class="pt-2 flex justify-center">
        <button type="button" id="btnDbMore"
          class="px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--card)] border border-[var(--primary)]/60 text-[var(--primary)] hover:bg-[var(--secondary)] cursor-pointer">
          + Cargar ${moreCount} más (${filtered.length - shown.length} restantes)
        </button>
      </div>
    ` : ''}
  `;
}

function updateDbComparatorDOM() {
  const wrap = document.getElementById('dbComparatorWrap');
  if (!wrap) return;
  wrap.innerHTML = renderDbComparatorInner();
  bindDbComparatorEvents();
}

function updateDbCatalogDOM() {
  const wrap = document.getElementById('dbCatalogWrap');
  if (!wrap) return;
  wrap.innerHTML = renderDbCatalogInner();
}

function bindDbComparatorEvents() {
  const wrap = document.getElementById('dbComparatorWrap');
  if (!wrap) return;
  const pA = document.getElementById('dbPickA');
  const pB = document.getElementById('dbPickB');
  if (pA) pA.addEventListener('change', () => {
    dbCompare[dbKind][0] = parseInt(pA.value, 10);
    updateDbComparatorDOM();
    updateDbCatalogDOM();
  });
  if (pB) pB.addEventListener('change', () => {
    dbCompare[dbKind][1] = parseInt(pB.value, 10);
    updateDbComparatorDOM();
    updateDbCatalogDOM();
  });
  const swap = document.getElementById('btnDbSwap');
  if (swap) swap.addEventListener('click', () => {
    const pair = dbCompare[dbKind];
    dbCompare[dbKind] = [pair[1], pair[0]];
    updateDbComparatorDOM();
    updateDbCatalogDOM();
  });
  const tog = document.getElementById('btnDbToggleCmp');
  if (tog) tog.addEventListener('click', () => {
    dbShowCompare = !dbShowCompare;
    updateDbComparatorDOM();
  });
}

function bindDatabaseEvents() {
  document.querySelectorAll('[data-db-kind]').forEach(btn => {
    btn.addEventListener('click', () => {
      dbKind = btn.dataset.dbKind;
      dbCatFilter = 'ALL';
      dbOnlyStandout = false;
      dbQuery = '';
      dbLimit = 36;
      dbSort = dbKind === 'a' ? 'name' : 'stat1';
      render();
    });
  });

  const sIn = document.getElementById('dbSearchInput');
  if (sIn) sIn.addEventListener('input', () => {
    dbQuery = sIn.value;
    dbLimit = 36;
    updateDbCatalogDOM();
  });

  const catSel = document.getElementById('dbCatSelect');
  if (catSel) catSel.addEventListener('change', () => {
    dbCatFilter = catSel.value;
    dbLimit = 36;
    updateDbCatalogDOM();
  });

  const sortSel = document.getElementById('dbSortSelect');
  if (sortSel) sortSel.addEventListener('change', () => {
    dbSort = sortSel.value;
    dbLimit = 36;
    updateDbCatalogDOM();
  });

  const stBtn = document.getElementById('btnDbStandout');
  if (stBtn) stBtn.addEventListener('click', () => {
    dbOnlyStandout = !dbOnlyStandout;
    stBtn.classList.toggle('is-on', dbOnlyStandout);
    dbLimit = 36;
    updateDbCatalogDOM();
  });

  bindDbComparatorEvents();

  const catWrap = document.getElementById('dbCatalogWrap');
  if (catWrap) {
    catWrap.addEventListener('click', (e) => {
      const cmpA = e.target.closest('[data-db-cmp-a]');
      if (cmpA) {
        dbShowCompare = true;
        dbCompare[dbKind][0] = parseInt(cmpA.dataset.dbCmpA, 10);
        updateDbComparatorDOM();
        updateDbCatalogDOM();
        showToast('⚖️ Cargado en Slot A del comparador');
        return;
      }
      const cmpB = e.target.closest('[data-db-cmp-b]');
      if (cmpB) {
        dbShowCompare = true;
        dbCompare[dbKind][1] = parseInt(cmpB.dataset.dbCmpB, 10);
        updateDbComparatorDOM();
        updateDbCatalogDOM();
        showToast('⚖️ Cargado en Slot B del comparador');
        return;
      }
      if (e.target.closest('#btnDbMore')) {
        dbLimit += 36;
        updateDbCatalogDOM();
      }
    });
  }
}

function renderDatabase() {
  const vCount = getDbItemsByKind('v').length;
  const wCount = getDbItemsByKind('w').length;
  const aCount = getDbItemsByKind('a').length;
  const curList = getDbItemsByKind(dbKind);
  const cats = ['ALL', ...new Set(curList.map(x => x.cat).filter(Boolean))].sort((a, b) => a === 'ALL' ? -1 : (b === 'ALL' ? 1 : a.localeCompare(b, 'es')));

  const kindTabs = [
    { id: 'v', label: `🏎️ Vehículos (${vCount})` },
    { id: 'w', label: `🔫 Armas (${wCount})` },
    { id: 'a', label: `🦌 Fauna (${aCount})` }
  ];

  return `
    <section class="rounded-xl bg-[var(--card)] border border-[var(--border)] p-4 lg:p-5 space-y-3">
      <div class="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 class="text-base sm:text-lg font-bold">📚 Base de Datos y Comparador (${vCount + wCount + aCount} fichas reales)</h2>
          <p class="text-xs sm:text-sm text-[var(--muted-foreground)]">
            Catálogo completo cacheado de <a href="https://metaforge.app/gta-6/database" target="_blank" rel="noopener noreferrer" class="text-[var(--link)] hover:underline">MetaForge</a>: compara coches o armas cara a cara, filtra por categoría/precio y salta directo a su pin en el mapa.
          </p>
        </div>
        <button type="button" data-open-codes="1"
          class="text-xs px-3 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] hover:bg-[var(--secondary)] font-medium cursor-pointer shrink-0">
          🔑 ${collectAllCodes().length} Códigos
        </button>
      </div>
      <div class="flex flex-wrap items-center gap-1.5">
        ${kindTabs.map(t => `
          <button type="button" data-db-kind="${t.id}"
            class="px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition ${
              dbKind === t.id
                ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-transparent'
                : 'bg-[var(--background)] text-[var(--muted-foreground)] border-[var(--border)] hover:text-[var(--foreground)]'
            }">
            ${esc(t.label)}
          </button>
        `).join('')}
      </div>
    </section>

    ${(dbKind === 'v' || dbKind === 'w') ? `
      <section id="dbComparatorWrap" class="rounded-xl bg-[var(--card)] border border-[var(--border)] p-4 lg:p-5 space-y-2.5">
        ${renderDbComparatorInner()}
      </section>
    ` : ''}

    <section class="rounded-xl bg-[var(--card)] border border-[var(--border)] p-3.5 space-y-2.5">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
        <div class="md:col-span-5 relative">
          <input id="dbSearchInput" type="search" value="${esc(dbQuery)}" autocomplete="off"
            placeholder="Buscar modelo, fabricante, calibre o hábitat..."
            class="w-full pl-7 pr-3 py-1.5 text-xs rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] placeholder:text-[var(--placeholder)] focus:outline-none focus:border-[var(--primary)]" />
          <span class="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-[var(--muted-foreground)] pointer-events-none">🔍</span>
        </div>
        <div class="md:col-span-3">
          <select id="dbCatSelect" aria-label="Filtrar categoría"
            class="w-full px-2.5 py-1.5 text-xs rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)]">
            ${cats.map(c => `<option value="${esc(c)}" ${dbCatFilter === c ? 'selected' : ''}>${c === 'ALL' ? 'Todas las categorías' : esc(c)}</option>`).join('')}
          </select>
        </div>
        <div class="md:col-span-2">
          <select id="dbSortSelect" aria-label="Ordenar por"
            class="w-full px-2.5 py-1.5 text-xs rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)]">
            ${dbKind === 'v' ? `
              <option value="stat1" ${dbSort === 'stat1' ? 'selected' : ''}>⚡ Velocidad</option>
              <option value="stat2" ${dbSort === 'stat2' ? 'selected' : ''}>🚀 Aceleración</option>
              <option value="stat3" ${dbSort === 'stat3' ? 'selected' : ''}>🏎️ Manejo</option>
              <option value="price_desc" ${dbSort === 'price_desc' ? 'selected' : ''}>💵 Precio venta</option>
              <option value="name" ${dbSort === 'name' ? 'selected' : ''}>🔤 Nombre A-Z</option>
            ` : (dbKind === 'w' ? `
              <option value="stat1" ${dbSort === 'stat1' ? 'selected' : ''}>💥 Daño</option>
              <option value="stat2" ${dbSort === 'stat2' ? 'selected' : ''}>🎯 Precisión</option>
              <option value="stat3" ${dbSort === 'stat3' ? 'selected' : ''}>✋ Manejo</option>
              <option value="name" ${dbSort === 'name' ? 'selected' : ''}>🔤 Nombre A-Z</option>
            ` : `
              <option value="name" ${dbSort === 'name' ? 'selected' : ''}>🔤 Nombre A-Z</option>
            `)}
          </select>
        </div>
        <div class="md:col-span-2 flex justify-end">
          <button type="button" id="btnDbStandout"
            class="w-full px-2.5 py-1.5 rounded-lg text-xs font-medium filter-chip justify-center ${dbOnlyStandout ? 'is-on' : ''}">
            ${dbKind === 'a' ? '★ Únicos' : '★ Standout'}
          </button>
        </div>
      </div>
    </section>

    <div id="dbCatalogWrap" class="space-y-3">
      ${renderDbCatalogInner()}
    </div>
  `;
}
