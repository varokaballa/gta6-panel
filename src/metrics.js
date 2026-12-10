'use strict';

// ========================================================================
// 3. LIVE AGGREGATED METRICS + AUTO-LINKED ACHIEVEMENTS ENGINE
// ========================================================================
function computeMetrics(st = userState) {
  if (st === userState && _metricsCache.rev === stateRevision && _metricsCache.ref === userState && _metricsCache.value) {
    _metricsCache.hits++;
    return _metricsCache.value;
  }
  const sChecks = (st && st.checks) || {};
  const sSub = (st && st.subChecks) || {};
  const sCounters = (st && st.counters) || {};
  const sSeed = !!(st && st.profileMode === 'seed_varo');
  const sDone = (id, defVal = false) => {
    if (id && id.startsWith('card.') && typeof getCardSetProgress === 'function') {
      return getCardSetProgress(id, st).setDone;
    }
    if (typeof isRobberySubCheckItem === 'function' && isRobberySubCheckItem(id)) {
      return getRobberySubProgress(id, defVal, st).done;
    }
    if (Object.prototype.hasOwnProperty.call(sChecks, id)) return !!sChecks[id];
    if (id && id.startsWith('veh.') && !COMPOUND_VEHICLE_EXCLUDED.has(id) && Object.prototype.hasOwnProperty.call(sSub, `${id}::garage`)) {
      return !!sSub[`${id}::garage`];
    }
    return sSeed ? !!defVal : false;
  };
  const sSubDone = (sid, defVal = false) => {
    if (sid && sid.startsWith('vault.') && sid.endsWith('::vault')) {
      const vaultId = sid.slice(0, -7);
      const vDef = typeof getRobberyDefaultDone === 'function' ? getRobberyDefaultDone(vaultId) : false;
      return sDone(vaultId, defVal || vDef);
    }
    if (sid && (sid.endsWith('::registers') || sid.endsWith('::safe'))) {
      const baseId = sid.slice(0, sid.lastIndexOf('::'));
      if (typeof isRobberySubCheckItem === 'function' && isRobberySubCheckItem(baseId)) {
        const bDef = typeof getRobberyDefaultDone === 'function' ? getRobberyDefaultDone(baseId) : false;
        const prog = getRobberySubProgress(baseId, defVal || bDef, st);
        return sid.endsWith('::registers') ? prog.regDone : prog.safeDone;
      }
    }
    if (Object.prototype.hasOwnProperty.call(sSub, sid)) return !!sSub[sid];
    if (sid && sid.startsWith('veh.') && sid.endsWith('::garage')) {
      const vehId = sid.slice(0, -8);
      if (!COMPOUND_VEHICLE_EXCLUDED.has(vehId) && Object.prototype.hasOwnProperty.call(sChecks, vehId)) {
        return !!sChecks[vehId];
      }
    }
    return sSeed ? !!defVal : false;
  };
  const sCounter = (id, defVal = 0) => {
    const val = Object.prototype.hasOwnProperty.call(sCounters, id)
      ? sCounters[id]
      : (sSeed ? defVal : 0);
    const num = Number(val);
    return Math.max(0, Number.isFinite(num) ? num : 0);
  };

  // Randy: all 20 verified individual vehicles
  const randyDone = D.RANDY.filter(r => sDone(r.id, r.defaultDone)).length;
  const randyTotal = D.RANDY.length;

  // Garages: 18 unlockable (exclude optional editions from 18 denominator)
  const unlockGarages = D.GARAGES.filter(g => !g.category.startsWith('Opcional'));
  const garagesDone = unlockGarages.filter(g => sDone(g.id, g.defaultDone)).length;
  const purchasableGarages = D.GARAGES.filter(g => g.category.startsWith('Comprables'));
  const purchasableGaragesDone = purchasableGarages.filter(g => sDone(g.id, g.defaultDone)).length;
  const muralsDone = D.MURALS_1010.filter(m => sDone(m.id, m.defaultDone)).length;

  // 100% SEPARATED: Vaults (8) vs Bank Robberies (22 = 14 small + 8 large bank jobs) vs Payday Loans (7)
  const vaultsDone = D.VAULTS.filter(v => sDone(v.id, v.defaultDone)).length;
  const smallBanksDone = D.SMALL_BANKS.filter(b => sDone(b.id, b.defaultDone)).length;
  const largeBanksDone = (D.LARGE_BANK_JOBS || []).filter(b => sDone(b.id, b.defaultDone)).length;
  const banksDone = smallBanksDone + largeBanksDone;
  const loansDone = D.PAYDAY_LOANS.filter(l => sDone(l.id, l.defaultDone)).length;

  // Gang Ops: 39 standard (+1 UE). Uses seed base (12) only in seed_varo mode, else 0.
  const stdGangOps = D.GANG_OPS.filter(g => !g.id.endsWith('_ue'));
  const gangCheckedCount = stdGangOps.filter(g => sDone(g.id, false)).length;
  const gangBase = sSeed ? 12 : 0;
  const gangCounter = Object.prototype.hasOwnProperty.call(sCounters, 'c100.gang_ops')
    ? sCounter('c100.gang_ops', gangBase)
    : Math.max(gangBase, gangCheckedCount);
  const gangEffective = Math.min(39, Math.max(gangCounter, gangCheckedCount));
  const stdGangNames = [...new Set(stdGangOps.map(g => g.gang))];
  const allGangsHitOnce = stdGangNames.every(gn => stdGangOps.some(g => g.gang === gn && sDone(g.id, false)));

  // Shooting Ranges: 42 golds
  let rangeGoldsDone = 0;
  D.SHOOTING_RANGES.forEach(r => {
    for (let i = 0; i < r.golds; i++) {
      if (sSubDone(`${r.id}::g${i}`, false)) rangeGoldsDone++;
    }
  });

  // Drones: 42 trials (14 venues * 3) + venues with >= 1 win (for Top Fun achievement)
  let dronesDone = 0;
  let droneVenuesWon = 0;
  D.DRONE_VENUES.forEach(v => {
    let wonHere = 0;
    for (let i = 1; i <= 3; i++) {
      if (sSubDone(`${v.id}::r${i}`, false)) { dronesDone++; wonHere++; }
    }
    if (wonHere > 0) droneVenuesWon++;
  });

  // Kenton Sets (5 required of 7)
  const kentonSetsDone = D.KENTON_WRECKS.filter(w => w.countsForSet && sDone(w.id, false)).length;
  const underwaterCount = sCounter('c100.underwater', 1);

  // Bret Target Decks (15) & Bret Unique Snapmatic Animals (9 + 2 secrets)
  const bretDone = D.BRET_DECKS.filter(b => sDone(b.id, false)).length;
  const bretUniqueDone = (D.SNAPMATIC_ANIMALS || [])
    .filter(sa => !(sa.typeTag || '').startsWith('Secreto'))
    .some(sa => sDone(sa.linkedCheckId || sa.id, false))
    || sDone('bret.13', false) || sDone('bret.14', false) || sDone('bret.15', false);
  const animalsCount = sCounter('c100.animals', 23);

  // Collections: 18 Card Sets (15 for 100%, 3 for Don't Touch My Deck), 10 Meditation Spots (18 sessions), 7 Unique Playlist Posters (2 groups)
  let cardSetsChecked = 0;
  let cardsCollectedTotal = 0;
  let cardsTotalAll = 0;
  let cardsCollectedRec = 0;
  let cardsTotalRec = 0;
  let cardsInProgressSets = 0;
  (D.CARD_SETS || []).forEach(cs => {
    const prog = typeof getCardSetProgress === 'function'
      ? getCardSetProgress(cs.id, st)
      : { done: sDone(cs.id, false) ? (cs.cards || 0) : 0, total: cs.cards || 0, setDone: sDone(cs.id, false) };
    if (prog.setDone) cardSetsChecked++;
    else if (prog.done > 0) cardsInProgressSets++;
    cardsCollectedTotal += prog.done;
    cardsTotalAll += prog.total;
    if (cs.recommended) {
      cardsCollectedRec += prog.done;
      cardsTotalRec += prog.total;
    }
  });
  const legacyCardSets = ['c100.cards::set1', 'c100.cards::set2', 'c100.cards::set3']
    .filter(sid => sSubDone(sid, false)).length;
  const cardSetsDone = Math.max(cardSetsChecked, legacyCardSets);

  let meditationsDone = 0;
  let medSpotsComplete = 0;
  (D.MEDITATIONS || []).forEach(md => {
    if (md.sessions === 2) {
      const j = sSubDone(`${md.id}::jason`, false) ? 1 : 0;
      const l = sSubDone(`${md.id}::lucia`, false) ? 1 : 0;
      meditationsDone += (j + l);
      if (j && l) medSpotsComplete++;
    } else {
      const d = sDone(md.id, false) ? 1 : 0;
      meditationsDone += d;
      if (d) medSpotsComplete++;
    }
  });
  const playlistsDone = (D.PLAYLISTS || []).filter(p => sDone(p.id, false)).length;
  const playlistsTotal = (D.PLAYLISTS || []).length;
  const playlistGroups = [...new Set((D.PLAYLISTS || []).map(p => p.playlist))];
  const uniquePlaylistsDone = playlistGroups.filter(grp => {
    const grpItems = (D.PLAYLISTS || []).filter(p => p.playlist === grp);
    return grpItems.length > 0 && grpItems.every(p => sDone(p.id, false));
  }).length;
  const uniquePlaylistsTotal = playlistGroups.length;

  // Vehicles & Easter Eggs
  const ffCars = D.VEHICLES.filter(v => v.category.startsWith('Fast'));
  const ffDone = ffCars.filter(v => sDone(v.id, v.defaultDone)).length;
  const eggsDone = D.EASTER_EGGS.filter(e => sDone(e.id, e.defaultDone)).length;

  // Official 35 100% Checklist effective values (weighted + strict vs margin tracking + legacy check fallback)
  const LEGACY_CHECK_C100_IDS = new Set([
    'c100.story', 'c100.narcotics', 'c100.jewelry',
    'c100.marked_bills', 'c100.base_vehicles', 'c100.weapons'
  ]);
  let c100Completed = 0;
  let c100WeightedSum = 0;
  let c100TotalWeight = 0;
  let strictDone = 0;
  let strictTotal = 0;
  const c100Map = {};
  D.CHECKLIST_100.forEach(item => {
    if (item.strict) strictTotal++;
    let rawCur = 0;
    let cur = 0;
    let done = false;
    if (item.type === 'check') {
      done = sDone(item.id, item.defaultDone);
      rawCur = done ? item.target : 0;
      cur = rawCur;
    } else if (item.id === 'c100.gang_ops') {
      rawCur = gangEffective;
      cur = Math.min(item.target, rawCur);
      done = rawCur >= item.target;
    } else if (item.id === 'c100.bank_jobs') {
      rawCur = banksDone;
      cur = Math.min(item.target, rawCur);
      done = rawCur >= item.target;
    } else if (item.id === 'c100.payday_loans') {
      rawCur = loansDone;
      cur = Math.min(item.target, rawCur);
      done = rawCur >= item.target;
    } else if (item.id === 'c100.vaults') {
      rawCur = vaultsDone;
      cur = Math.min(item.target, rawCur);
      done = rawCur >= item.target;
    } else if (item.id === 'c100.kenton_sets') {
      rawCur = kentonSetsDone;
      cur = Math.min(item.target, rawCur);
      done = rawCur >= item.target;
    } else if (item.id === 'c100.underwater') {
      rawCur = underwaterCount;
      cur = Math.min(item.target, rawCur);
      done = rawCur >= item.target;
    } else if (item.id === 'c100.shooting_ranges') {
      rawCur = rangeGoldsDone;
      cur = Math.min(item.target, rawCur);
      done = rawCur >= item.target;
    } else if (item.id === 'c100.drones') {
      rawCur = dronesDone;
      cur = Math.min(item.target, rawCur);
      done = rawCur >= item.target;
    } else if (item.id === 'c100.bret_decks') {
      rawCur = bretDone;
      cur = Math.min(item.target, rawCur);
      done = rawCur >= item.target;
    } else if (item.id === 'c100.animals') {
      rawCur = animalsCount;
      cur = Math.min(item.target, rawCur);
      done = rawCur >= item.target;
    } else if (item.id === 'c100.cards') {
      rawCur = Math.max(0, sCounter(item.id, item.defaultCount), cardSetsDone);
      cur = Math.min(item.target, rawCur);
      done = rawCur >= item.target;
    } else if (item.id === 'c100.meditation') {
      rawCur = Math.max(0, sCounter(item.id, item.defaultCount), meditationsDone);
      cur = Math.min(item.target, rawCur);
      done = rawCur >= item.target;
    } else if (item.id === 'c100.playlists') {
      rawCur = Math.max(0, sCounter(item.id, item.defaultCount), uniquePlaylistsDone);
      cur = Math.min(item.target, rawCur);
      done = rawCur >= item.target;
    } else {
      if (
        LEGACY_CHECK_C100_IDS.has(item.id)
        && !Object.prototype.hasOwnProperty.call(sCounters, item.id)
        && Object.prototype.hasOwnProperty.call(sChecks, item.id)
      ) {
        rawCur = sChecks[item.id] ? item.target : 0;
      } else {
        rawCur = sCounter(item.id, item.defaultCount);
      }
      rawCur = Math.max(0, Number.isFinite(Number(rawCur)) ? Number(rawCur) : 0);
      cur = Math.min(item.target, rawCur);
      done = rawCur >= item.target;
    }
    if (done) {
      c100Completed++;
      if (item.strict) strictDone++;
    }
    const weight = Number(item.weight) > 0 ? Number(item.weight) : 1;
    c100TotalWeight += weight;
    const frac = item.target > 0 ? Math.min(1, cur / item.target) : (done ? 1 : 0);
    c100WeightedSum += frac * weight;
    c100Map[item.id] = { cur, rawCur, target: item.target, done };
  });
  const estPct = c100Completed >= D.CHECKLIST_100.length
    ? 100
    : Math.max(0, Math.min(100, Math.round((c100WeightedSum / (c100TotalWeight || 100)) * 1000) / 10));

  // Achievement sub-checklists (Strangers & Freaks, Master of None, Pest Control, Contact chains)
  const gangHasDoneMap = {};
  stdGangNames.forEach(gn => {
    gangHasDoneMap[gn] = stdGangOps.some(g => g.gang === gn && sDone(g.id, false));
  });
  const achChecklistMap = {};
  D.ACHIEVEMENTS.forEach(a => {
    if (!Array.isArray(a.checklist) || a.checklist.length === 0) return;
    const target = a.checklistTarget || a.checklist.filter(it => !it.optional).length;
    const itemsState = a.checklist.map(it => {
      const viaGang = !!(it.gangName && gangHasDoneMap[it.gangName]);
      const manualSub = sSubDone(it.sid, !!it.defaultDone);
      return {
        sid: it.sid,
        done: viaGang || manualSub,
        viaGang,
        manualSub
      };
    });
    const doneCount = itemsState.filter(x => x.done).length;
    achChecklistMap[a.id] = { doneCount, target, complete: doneCount >= target, itemsState };
  });
  const pestChecklistDone = !!achChecklistMap['ach.pest_control']?.complete;
  const strangersDoneCount = achChecklistMap['ach.strangers_freaks']?.doneCount || 0;
  const masterNoneDoneCount = achChecklistMap['ach.master_none']?.doneCount || 0;

  // Auto-linked achievements map (39 of 55 achievements linked directly to missions/sets/checklists!)
  const storyDone = !!c100Map['c100.story']?.done;
  const autoAchMap = {
    'ach.just_like_paradise': { unlocked: storyDone, reason: 'Historia Principal' },
    'ach.trust': { unlocked: storyDone, reason: 'Historia Principal' },
    'ach.paradise_lost': { unlocked: storyDone, reason: 'Historia Principal' },
    'ach.drug_money': { unlocked: storyDone, reason: 'Historia Principal' },
    'ach.vice_city_baby': { unlocked: storyDone, reason: 'Historia Principal' },
    'ach.break_the_bank': { unlocked: storyDone, reason: 'Historia Principal' },
    'ach.family_matters': { unlocked: storyDone, reason: 'Historia Principal' },
    'ach.dwnfall': { unlocked: storyDone, reason: 'Historia Principal' },
    'ach.hijacked': { unlocked: storyDone, reason: 'Historia Principal' },
    'ach.snow_storm': { unlocked: storyDone, reason: 'Historia Principal' },
    'ach.top_of_world': { unlocked: storyDone, reason: 'Historia Principal' },
    'ach.know_when_get_off': { unlocked: storyDone, reason: 'Historia Principal' },
    'ach.strangers_freaks': { unlocked: strangersDoneCount >= 8, reason: `${Math.min(8, strangersDoneCount)}/8 cadenas Extraños` },
    'ach.rehab': { unlocked: sSubDone('ach.rehab::m5', false) || !!achChecklistMap['ach.rehab']?.complete, reason: 'Misión Puff Puff Pass (Andy)' },
    'ach.no_boat_accident': { unlocked: sDone('dive.maritime_dispute', false) || sSubDone('ach.no_boat_accident::m3', false), reason: 'Misión Maritime Dispute' },
    'ach.lone_rider': { unlocked: sSubDone('ach.lone_rider::m5', false) || !!achChecklistMap['ach.lone_rider']?.complete, reason: 'Misión Hometown Heroes (Billy)' },
    'ach.supply_demand': { unlocked: sDone('randy.truffade_thrax', false) || randyDone >= randyTotal || sSubDone('ach.supply_demand::m5', false), reason: 'Delivery Day / Randy' },
    'ach.spin_on_this': { unlocked: sSubDone('ach.spin_on_this::m2', false) || !!achChecklistMap['ach.spin_on_this']?.complete, reason: 'Misión Spin On This (Tyrone)' },
    'ach.fair_game': { unlocked: bretUniqueDone, reason: 'Animal Único de Bret (Snapmatic/#13–15)' },
    'ach.baited_tackle': { unlocked: sDone('garage.scuttlebutt', false), reason: 'Garaje Scuttlebutt (Pesca Cal)' },
    'ach.max_withdrawal': { unlocked: vaultsDone >= 5, reason: '5/8 Cámaras Acorazadas' },
    'ach.pest_control': { unlocked: allGangsHitOnce || pestChecklistDone || gangEffective >= 39, reason: '1+ Op. en cada banda (9/9)' },
    'ach.dime_dollar': { unlocked: (c100Map['c100.marked_bills']?.cur || 0) >= 250000, reason: '250.000 $ Billetes Marcados' },
    'ach.master_none': { unlocked: masterNoneDoneCount >= 9, reason: `${masterNoneDoneCount}/9 tipos de actividad` },
    'ach.shootist': { unlocked: rangeGoldsDone >= 42, reason: '42/42 Oros Galerías de Tiro' },
    'ach.top_fun': { unlocked: droneVenuesWon >= D.DRONE_VENUES.length, reason: '14/14 sedes Drones Top Fun' },
    'ach.earn_cash': { unlocked: (c100Map['c100.races']?.cur || 0) >= 20, reason: '20 Carreras ganadas' },
    'ach.cunning_stunts': { unlocked: (c100Map['c100.stunts']?.cur || 0) >= 250, reason: '250 Acrobacias' },
    'ach.stick_fiddler': { unlocked: (c100Map['c100.video_games']?.cur || 0) >= 1, reason: '1 Videojuego Arcade' },
    'ach.one_last_thing': { unlocked: (c100Map['c100.challenges']?.cur || 0) >= 50, reason: '50 Desafíos' },
    'ach.bowling': { unlocked: sDone('gang.kingpin_bowling', false), reason: 'Op. Kingpin Bowling (0300)' },
    'ach.dont_touch_deck': { unlocked: Math.max(cardSetsDone, c100Map['c100.cards']?.cur || 0) >= 3, reason: '3 Sets de Cartas (Colecciones)' },
    'ach.positive_mental': { unlocked: Math.max(meditationsDone, sCounter('c100.meditation', 0), (c100Map['c100.meditation']?.done && sSeed ? 0 : 0)) >= 18 || sDone('med.ascent', false), reason: '18/18 Sesiones de Meditación (Ascent)' },
    'ach.you_wainker': { unlocked: (c100Map['c100.waink']?.cur || 0) >= 100, reason: '100 escaneos WAiNK' },
    'ach.whip_it_good': { unlocked: (c100Map['c100.base_vehicles']?.cur || 0) >= 100, reason: '100 Vehículos descubiertos' },
    'ach.little_boxes': { unlocked: purchasableGaragesDone >= purchasableGarages.length && purchasableGarages.length > 0, reason: '8/8 Garajes Comprables' },
    'ach.truth_out_there': { unlocked: sDone('egg.alien', false), reason: 'Easter Egg Abducción' },
    'ach.a_long_road': { unlocked: c100Completed >= D.CHECKLIST_100.length, reason: '35/35 Checklist 100%' }
  };

  // Resolve effective state for the first 54 achievements, then resolve Platinum (vice_got_price)
  const achEffectiveMap = {};
  let otherAchDone = 0;
  D.ACHIEVEMENTS.forEach(a => {
    if (a.id === 'ach.vice_got_price') return;
    const info = autoAchMap[a.id] || null;
    const autoOn = !!(info && info.unlocked);
    const hasExplicit = Object.prototype.hasOwnProperty.call(sChecks, a.id);
    const done = hasExplicit
      ? !!sChecks[a.id]
      : (autoOn || (sSeed ? !!a.defaultDone : false));
    if (done) otherAchDone++;
    achEffectiveMap[a.id] = {
      done,
      autoUnlocked: autoOn && (!hasExplicit || !!sChecks[a.id]),
      autoReason: info ? info.reason : ''
    };
  });

  const platAuto = otherAchDone >= (D.ACHIEVEMENTS.length - 1);
  autoAchMap['ach.vice_got_price'] = { unlocked: platAuto, reason: '54/54 Logros' };
  const hasExplicitPlat = Object.prototype.hasOwnProperty.call(sChecks, 'ach.vice_got_price');
  const platDone = hasExplicitPlat ? !!sChecks['ach.vice_got_price'] : platAuto;
  achEffectiveMap['ach.vice_got_price'] = {
    done: platDone,
    autoUnlocked: platAuto && (!hasExplicitPlat || !!sChecks['ach.vice_got_price']),
    autoReason: '54/54 Logros'
  };

  let achDone = 0;
  let achG = 0;
  let achAutoCount = 0;
  D.ACHIEVEMENTS.forEach(a => {
    const stA = achEffectiveMap[a.id];
    if (stA && stA.done) {
      achDone++;
      achG += a.g;
      if (stA.autoUnlocked) achAutoCount++;
    }
  });

  // Weapons, Full Vehicles, Chapter Missables, and 61 Cheats
  const vehDone = D.VEHICLES.filter(v => sDone(v.id, v.defaultDone)).length;
  const vehTotal = D.VEHICLES.length;
  const weaponsDone = (D.WEAPONS || []).filter(w => sDone(w.id, w.defaultDone)).length;
  const weaponsTotal = (D.WEAPONS || []).length;
  const missablesDone = (D.CHAPTER_MISSABLES || []).filter(cm => sDone(cm.id, false)).length;
  const missablesTotal = (D.CHAPTER_MISSABLES || []).length;

  const cheatAutoConditions = {
    story: { unlocked: storyDone, reason: 'Historia completada' },
    stunts50: { unlocked: (c100Map['c100.stunts']?.cur || 0) >= 50, reason: '50+ Acrobacias' },
    golds25: { unlocked: rangeGoldsDone >= 25, reason: '25+ Oros Tiro' },
    flamingos50: { unlocked: (c100Map['c100.flamingos']?.cur || 0) >= 50, reason: '50 Flamencos' },
    lyle_vamos: { unlocked: sDone('wpn.lyle_revolver', false), reason: 'Martha\'s Vamos / Lyle' }
  };
  const cheatsAutoMap = {};
  let cheatsDone = 0;
  (D.CHEATS || []).forEach(c => {
    const autoInfo = c.autoKey ? cheatAutoConditions[c.autoKey] : null;
    const autoOn = !!(autoInfo && autoInfo.unlocked);
    const hasExplicit = Object.prototype.hasOwnProperty.call(sChecks, c.id);
    const done = hasExplicit ? !!sChecks[c.id] : autoOn;
    if (done) cheatsDone++;
    cheatsAutoMap[c.id] = { done, autoUnlocked: autoOn && (!hasExplicit || !!sChecks[c.id]), reason: autoInfo ? autoInfo.reason : '' };
  });
  const cheatsTotal = (D.CHEATS || []).length;
  const styleItems = D.STYLE_ITEMS || [];
  const styleDone = styleItems.filter(x => sDone(x.id, false)).length;
  const styleTotal = styleItems.length;
  const moneyMethods = D.MONEY_METHODS || [];
  const moneyDone = moneyMethods.filter(x => sDone(x.id, false)).length;
  const moneyTotal = moneyMethods.length;

  const result = {
    randyDone, randyTotal,
    garagesDone, garagesTotal: 18, muralsDone, purchasableGaragesDone,
    vaultsDone, smallBanksDone, largeBanksDone, banksDone, loansDone,
    gangEffective, gangCheckedCount,
    rangeGoldsDone, dronesDone, droneVenuesWon,
    kentonSetsDone, underwaterCount,
    bretDone, animalsCount,
    cardSetsDone, cardSetsTotal: (D.CARD_SETS || []).length,
    cardsCollectedTotal, cardsTotalAll, cardsCollectedRec, cardsTotalRec, cardsInProgressSets,
    meditationsDone, medSpotsComplete, playlistsDone, playlistsTotal,
    uniquePlaylistsDone, uniquePlaylistsTotal,
    ffDone, ffTotal: ffCars.length, vehDone, vehTotal,
    weaponsDone, weaponsTotal,
    styleDone, styleTotal, moneyDone, moneyTotal,
    missablesDone, missablesTotal,
    cheatsDone, cheatsTotal, cheatsAutoMap, storyDone,
    eggsDone, eggsTotal: D.EASTER_EGGS.length,
    achDone, achTotal: D.ACHIEVEMENTS.length, achG, achAutoCount, achEffectiveMap, achChecklistMap,
    c100Completed, c100Total: D.CHECKLIST_100.length, c100Map, estPct, strictDone, strictTotal
  };
  if (st === userState) {
    _metricsCache.misses++;
    _metricsCache = { ..._metricsCache, rev: stateRevision, ref: userState, value: result };
  }
  return result;
}

function syncPrevUnlockedAchievements() {
  const m = computeMetrics();
  prevUnlockedAchIds = new Set(
    D.ACHIEVEMENTS.filter(a => m.achEffectiveMap[a.id]?.done).map(a => a.id)
  );
}

function detectNewlyUnlockedAchievements() {
  const m = computeMetrics();
  const nowSet = new Set(
    D.ACHIEVEMENTS.filter(a => m.achEffectiveMap[a.id]?.done).map(a => a.id)
  );
  if (!prevUnlockedAchIds) {
    prevUnlockedAchIds = nowSet;
    return [];
  }
  const newly = D.ACHIEVEMENTS.filter(a => nowSet.has(a.id) && !prevUnlockedAchIds.has(a.id) && m.achEffectiveMap[a.id]?.autoUnlocked);
  prevUnlockedAchIds = nowSet;
  return newly;
}

// ========================================================================
// 4. UNIFIED ITEM INDEX (FOR GLOBAL SEARCH, MAP PINS & FRIEND COMPARE)
// ========================================================================
function buildUnifiedItems(m, st = userState) {
  if (st === userState && (!m || m === _metricsCache.value) && _unifiedCache.rev === stateRevision && _unifiedCache.ref === userState && _unifiedCache.value) {
    _unifiedCache.hits++;
    return _unifiedCache.value;
  }
  const metrics = m || computeMetrics(st);
  const sChecks = (st && st.checks) || {};
  const sSub = (st && st.subChecks) || {};
  const sSeed = !!(st && st.profileMode === 'seed_varo');
  const sDone = (id, defVal = false) => {
    if (id && id.startsWith('card.') && typeof getCardSetProgress === 'function') {
      return getCardSetProgress(id, st).setDone;
    }
    if (typeof isRobberySubCheckItem === 'function' && isRobberySubCheckItem(id)) {
      return getRobberySubProgress(id, defVal, st).done;
    }
    if (Object.prototype.hasOwnProperty.call(sChecks, id)) return !!sChecks[id];
    if (id && id.startsWith('veh.') && !COMPOUND_VEHICLE_EXCLUDED.has(id) && Object.prototype.hasOwnProperty.call(sSub, `${id}::garage`)) {
      return !!sSub[`${id}::garage`];
    }
    return sSeed ? !!defVal : false;
  };
  const sSubDone = (sid, defVal = false) => {
    if (sid && sid.startsWith('vault.') && sid.endsWith('::vault')) {
      const vaultId = sid.slice(0, -7);
      const vDef = typeof getRobberyDefaultDone === 'function' ? getRobberyDefaultDone(vaultId) : false;
      return sDone(vaultId, defVal || vDef);
    }
    if (sid && (sid.endsWith('::registers') || sid.endsWith('::safe'))) {
      const baseId = sid.slice(0, sid.lastIndexOf('::'));
      if (typeof isRobberySubCheckItem === 'function' && isRobberySubCheckItem(baseId)) {
        const bDef = typeof getRobberyDefaultDone === 'function' ? getRobberyDefaultDone(baseId) : false;
        const prog = getRobberySubProgress(baseId, defVal || bDef, st);
        return sid.endsWith('::registers') ? prog.regDone : prog.safeDone;
      }
    }
    if (Object.prototype.hasOwnProperty.call(sSub, sid)) return !!sSub[sid];
    if (sid && sid.startsWith('veh.') && sid.endsWith('::garage')) {
      const vehId = sid.slice(0, -8);
      if (!COMPOUND_VEHICLE_EXCLUDED.has(vehId) && Object.prototype.hasOwnProperty.call(sChecks, vehId)) {
        return !!sChecks[vehId];
      }
    }
    return sSeed ? !!defVal : false;
  };

  const list = [];
  D.RANDY.forEach(r => {
    list.push({
      id: r.id, section: 'Lista de Randy', tab: 'randy',
      title: r.title, zone: r.zone, subzone: r.subzone,
      badge: r.priority === 'critica' ? '★ Misión Final' : 'Coche Randy',
      safeCode: r.safeCode || '',
      done: sDone(r.id, r.defaultDone), mapUrl: r.mapUrl, altMapUrl: r.altMapUrl, guide: r.guide, summary: r.summary
    });
  });
  D.GARAGES.forEach(g => {
    list.push({
      id: g.id, section: 'Garajes', tab: 'garages',
      title: g.title, zone: g.zone, subzone: g.unlock,
      badge: g.category,
      done: sDone(g.id, g.defaultDone), mapUrl: g.mapUrl, guide: g.guide, summary: g.summary
    });
  });
  D.MURALS_1010.forEach(mu => {
    list.push({
      id: mu.id, section: 'Murales 1010', tab: 'garages',
      title: 'Mural 1010: ' + mu.title, zone: mu.zone, subzone: mu.subzone,
      badge: 'Secreto 1010',
      done: sDone(mu.id, mu.defaultDone), mapUrl: mu.mapUrl, guide: mu.guide, summary: mu.subzone
    });
  });
  D.VAULTS.forEach(v => {
    list.push({
      id: v.id, section: 'Cámaras Acorazadas', tab: 'robberies',
      title: v.title, zone: v.zone, subzone: `${v.take} · Código: ${v.safeCode}`,
      badge: 'Cámara Acorazada', safeCode: v.safeCode,
      done: sDone(v.id, v.defaultDone), mapUrl: v.mapUrl, guide: v.guide, summary: `Botín: ${v.take}`
    });
  });
  D.SMALL_BANKS.forEach(b => {
    list.push({
      id: b.id, section: 'Atracos a Bancos (Pequeños)', tab: 'robberies',
      title: b.title, zone: b.zone, subzone: `${b.take} · Código: ${b.safeCode}`,
      badge: 'Banco Pequeño', safeCode: b.safeCode,
      done: sDone(b.id, b.defaultDone), mapUrl: b.mapUrl, guide: b.guide, summary: `Botín: ${b.take}`
    });
  });
  (D.LARGE_BANK_JOBS || []).forEach(b => {
    list.push({
      id: b.id, section: 'Atracos a Bancos (Grandes)', tab: 'robberies',
      title: b.title, zone: b.zone, subzone: `${b.take} · Código: ${b.safeCode}`,
      badge: 'Banco Grande', safeCode: b.safeCode, hideOnMap: true, vaultId: b.vaultId,
      done: sDone(b.id, b.defaultDone), mapUrl: b.mapUrl, guide: b.guide, summary: b.take
    });
  });
  D.PAYDAY_LOANS.forEach(l => {
    list.push({
      id: l.id, section: 'Préstamos a Corto Plazo', tab: 'robberies',
      title: l.title, zone: l.zone, subzone: l.take,
      badge: 'Payday Loan',
      done: sDone(l.id, l.defaultDone), mapUrl: l.mapUrl, guide: l.guide, summary: `Botín: ${l.take}`
    });
  });
  D.GANG_OPS.forEach(g => {
    list.push({
      id: g.id, section: 'Operaciones de Banda', tab: 'gangs',
      title: `${g.title} (${g.gang})`, zone: g.zone, subzone: `${g.subzone} · Código: ${g.safeCode}`,
      badge: g.gang, safeCode: g.safeCode, valuables: g.valuables, gang: g.gang,
      done: sDone(g.id, false), mapUrl: g.mapUrl, guide: `${g.valuables}\n\n${g.guide}`, summary: `Objetos clave: ${g.valuables}`
    });
  });
  D.SHOOTING_RANGES.forEach(r => {
    let gDone = 0;
    for (let i = 0; i < r.golds; i++) if (sSubDone(`${r.id}::g${i}`, false)) gDone++;
    list.push({
      id: r.id, section: 'Galerías de Tiro', tab: 'ranges_drones',
      title: r.title, zone: r.zone, subzone: `${r.venue} (${gDone}/${r.golds} oros)`,
      badge: 'Galería Tiro',
      done: gDone >= r.golds, isMulti: true, mapUrl: r.mapUrl, guide: r.guide, summary: `${gDone}/${r.golds} medallas de oro`
    });
  });
  D.DRONE_VENUES.forEach(v => {
    let dDone = 0;
    for (let i = 1; i <= 3; i++) if (sSubDone(`${v.id}::r${i}`, false)) dDone++;
    list.push({
      id: v.id, section: 'Drones Top Fun', tab: 'ranges_drones',
      title: `Dron Top Fun: ${v.title}`, zone: v.zone, subzone: `Par C1: ${v.par1} · Par C2: ${v.par2} (${dDone}/3)`,
      badge: 'Dron Top Fun',
      done: dDone >= 3, isMulti: true, mapUrl: v.mapUrl, guide: v.guide, summary: v.races
    });
  });
  D.DIVING_GUIDE.forEach(g => {
    list.push({
      id: g.id, section: 'Buceo y Equipo', tab: 'diving',
      title: g.title, zone: g.zone, subzone: 'Equipo / Misión clave de buceo',
      badge: 'Esencial',
      done: sDone(g.id, false), mapUrl: g.mapUrl, guide: g.guide, summary: g.guide
    });
  });
  D.KENTON_WRECKS.forEach(w => {
    list.push({
      id: w.id, section: 'Buceo y Kenton', tab: 'diving',
      title: w.title, zone: w.zone, subzone: `${w.subzone} (${w.treasures} tesoros)`,
      badge: 'Naufragio', finds: w.finds,
      done: sDone(w.id, w.defaultDone), mapUrl: w.mapUrl, guide: `Tesoros: ${w.finds}\n\n${w.guide}`, summary: w.finds
    });
  });
  D.BRET_DECKS.forEach(b => {
    list.push({
      id: b.id, section: 'Caza de Bret', tab: 'hunting',
      title: b.title, zone: b.zone, subzone: b.animals, animals: b.animals,
      badge: b.num >= 13 ? 'Animal Único' : 'Target Deck',
      done: sDone(b.id, false), mapUrl: b.mapUrl, guide: b.guide, summary: b.animals
    });
  });
  (D.SNAPMATIC_ANIMALS || []).filter(sa => !sa.inBretDecks).forEach(sa => {
    list.push({
      id: sa.id, section: 'Animales Snapmatic (11)', tab: 'hunting',
      title: `🐾 ${sa.title}`, zone: sa.zone, subzone: sa.subzone, animals: sa.title,
      badge: sa.typeTag,
      done: sDone(sa.id, false), mapUrl: sa.mapUrl, guide: sa.guide, summary: `${sa.payout} · ${sa.weapon} · ${sa.delivery}`
    });
  });
  (D.MEDITATIONS || []).forEach(md => {
    const isDual = md.sessions === 2;
    const jDone = isDual && sSubDone(`${md.id}::jason`, false);
    const lDone = isDual && sSubDone(`${md.id}::lucia`, false);
    const done = isDual ? (jDone && lDone) : sDone(md.id, false);
    list.push({
      id: md.id, section: 'Meditaciones (18)', tab: 'collections',
      title: `🧘 ${md.title}`, zone: md.zone,
      subzone: isDual ? `${md.subzone} (Jason: ${jDone ? '✓' : '⏳'} · Lucía: ${lDone ? '✓' : '⏳'})` : md.subzone,
      badge: isDual ? 'Jason + Lucía' : (md.num === 10 ? '★ Final' : 'Tutorial'),
      prereq: md.prereq || '', isMulti: isDual, isMeditationDual: isDual,
      done, mapUrl: md.mapUrl, guide: md.guide, summary: md.prereq
    });
  });
  (D.PLAYLISTS || []).forEach(pl => {
    list.push({
      id: pl.id, section: 'Playlists Únicas (WAiNK)', tab: 'collections',
      title: `🎵 ${pl.title}`, zone: pl.zone, subzone: pl.subzone,
      badge: pl.playlist.startsWith('The Sniper') ? 'On Demand' : 'Radio',
      done: sDone(pl.id, false), mapUrl: pl.mapUrl, guide: pl.guide, summary: pl.playlist
    });
  });
  D.VEHICLES.forEach(v => {
    list.push({
      id: v.id, section: 'Vehículos Exclusivos', tab: 'vehicles',
      title: v.title, zone: v.zone, subzone: v.subzone,
      badge: v.category, safeCode: v.safeCode || '',
      done: sDone(v.id, v.defaultDone), mapUrl: v.mapUrl, guide: v.guide, summary: v.subzone
    });
  });
  (D.WEAPONS || []).forEach(w => {
    list.push({
      id: w.id, section: 'Armas Únicas', tab: 'weapons',
      title: w.title, zone: w.zone, subzone: w.subzone,
      badge: w.cat.startsWith('★') ? '★ Standout' : '🏪 Tienda',
      prereq: w.prereq || '', cat: w.cat, safeCode: w.safeCode || '', videoUrl: w.videoUrl || '',
      done: sDone(w.id, w.defaultDone), mapUrl: w.mapUrl, guide: w.guide, summary: w.prereq || w.subzone
    });
  });
  D.EASTER_EGGS.forEach(e => {
    list.push({
      id: e.id, section: 'Easter Eggs y Atributos', tab: 'easter_eggs',
      title: e.title, zone: e.zone, subzone: e.subzone,
      badge: e.stat, time: e.time, prereq: e.prereq, cat: e.cat, stat: e.stat,
      safeCode: e.safeCode || '', videoUrl: e.videoUrl || '',
      done: sDone(e.id, e.defaultDone), mapUrl: e.mapUrl, altMapUrl: e.altMapUrl, guide: e.guide,
      summary: [e.time, e.prereq].filter(Boolean).join(' · ')
    });
  });
  (D.STYLE_ITEMS || []).forEach(s => {
    list.push({
      id: s.id, section: 'Ropa y Máscaras', tab: 'style_money',
      title: s.title, zone: s.zone, subzone: s.subzone,
      badge: s.badge || 'Estilo', prereq: s.prereq || '', cat: s.cat || '',
      gx: s.gx, gy: s.gy, videoUrl: s.videoUrl || '',
      done: sDone(s.id, false), mapUrl: s.mapUrl || D.MAPS.leonida_mapgenie, guide: s.guide, summary: s.subzone
    });
  });
  (D.MONEY_METHODS || []).forEach(mm => {
    list.push({
      id: mm.id, section: 'Dinero Rápido', tab: 'style_money',
      title: mm.title, zone: mm.zone, subzone: mm.subzone,
      badge: mm.badge || 'Dinero', prereq: mm.prereq || '', cat: mm.cat || '',
      gx: mm.gx, gy: mm.gy, videoUrl: mm.videoUrl || '',
      done: sDone(mm.id, false), mapUrl: mm.mapUrl || D.MAPS.leonida_mapgenie, guide: mm.guide, summary: mm.subzone
    });
  });
  D.ACHIEVEMENTS.forEach(a => {
    const stA = metrics.achEffectiveMap[a.id];
    list.push({
      id: a.id, section: 'Logros (55)', tab: 'achievements',
      title: `${a.title} (${a.g}G)`, zone: a.zone, subzone: a.cat, cat: a.cat,
      badge: stA?.autoUnlocked ? `⚡ Auto · ${a.g}G` : `${a.g}G`,
      safeCode: a.safeCode || '',
      checklist: a.checklist || null,
      checklistWarn: a.checklistWarn || '',
      done: !!stA?.done, mapUrl: D.MAPS.leonida_mapgenie, guide: a.guide, summary: a.summary || a.guide
    });
  });
  (D.CHECKLIST_100 || []).forEach(ci => {
    const stC = (metrics.c100Map && metrics.c100Map[ci.id]) || { cur: 0, target: ci.target, done: false };
    list.push({
      id: ci.id, section: '100% Oficial', tab: 'checklist100',
      title: ci.title, zone: ci.zone, subzone: ci.group,
      badge: stC.done ? '✓ Completo' : `${stC.cur}/${ci.target}`,
      strict: !!ci.strict,
      isMulti: ci.type !== 'check', linkFold: ci.linkFold || '', hideOnMap: true,
      done: !!stC.done, mapUrl: ci.mapUrl || D.MAPS.leonida_mapgenie, summary: ci.summary, guide: ci.guide
    });
  });
  (D.CARD_SETS || []).forEach(cs => {
    list.push({
      id: cs.id, section: 'Cartas Coleccionables', tab: 'collections', linkFold: 'col.cards',
      title: `${cs.title} (${cs.cards} cartas)`, zone: 'Todo Leonida (Múltiples Zonas)', subzone: cs.tier,
      badge: cs.recommended ? '⭐ Recomendado 100%' : 'Opcional (36 cartas)', hideOnMap: true,
      done: sDone(cs.id, false), mapUrl: D.MAPS.leonida_mapgenie, summary: cs.tier, guide: cs.guide
    });
  });
  (D.CHAPTER_MISSABLES || []).forEach(cm => {
    list.push({
      id: cm.id, section: 'Guía Anti-Perdibles', tab: 'guides',
      title: cm.title, zone: cm.zone, subzone: `Límite: ${cm.deadline}`,
      badge: '⚠️ Perdible', prereq: cm.deadline, hideOnMap: true,
      done: sDone(cm.id, false), mapUrl: D.MAPS.leonida_gtabase, summary: cm.chapter, guide: cm.guide
    });
  });
  (D.CHEATS || []).forEach(c => {
    const stC = metrics.cheatsAutoMap && metrics.cheatsAutoMap[c.id];
    list.push({
      id: c.id, section: `Trucos (${(D.CHEATS || []).length})`, tab: 'cheats',
      title: c.name, zone: 'Todo Leonida (Múltiples Zonas)', subzone: c.unlock,
      badge: c.cat, safeCode: c.code || '', hideOnMap: true,
      done: !!(stC && stC.done), mapUrl: D.MAPS.leonida_mapgenie, summary: c.unlock,
      guide: `Desbloqueo: ${c.unlock}\n${c.effect}`
    });
  });
  (D.CONTROLS_GUIDE || []).forEach((ctrl, idx) => {
    list.push({
      id: `ctrl.${idx}`, section: 'Controles Ocultos', tab: 'guides', linkFold: 'guides.controls',
      title: ctrl.title, zone: 'Todo Leonida (Múltiples Zonas)',
      subzone: `PS5: ${ctrl.ps5} · Xbox: ${ctrl.xbox}`,
      badge: ctrl.cat, isMulti: true, hideOnMap: true,
      done: false, mapUrl: D.MAPS.leonida_mapgenie, summary: ctrl.cat, guide: ctrl.desc
    });
  });
  (st.customTasks || []).forEach(ct => {
    list.push({
      id: ct.id, section: 'Mis Objetivos', tab: 'resumen',
      title: ct.title, zone: ct.zone, subzone: 'Objetivo personalizado',
      badge: 'Propio', isCustom: true,
      done: !!ct.done, mapUrl: ct.mapUrl || D.MAPS.leonida_mapgenie, guide: ct.guide || '', summary: ct.guide || ''
    });
  });
  (st.customPins || []).forEach(cp => {
    list.push({
      id: cp.id, section: 'Mis Pines del Mapa', tab: 'custom_pin',
      title: cp.title, zone: 'Pin Personalizado (Mapa HD)',
      subzone: `X: ${cp.gx} · Y: ${cp.gy}${cp.code ? ` · Código: ${cp.code}` : ''}`,
      badge: '📌 Mi Pin', safeCode: cp.code || '', isCustomPin: true,
      gx: cp.gx, gy: cp.gy,
      done: !!cp.done, mapUrl: D.MAPS.leonida_mapgenie, guide: cp.note || '', summary: cp.note || ''
    });
  });
  if (st === userState && (!m || m === _metricsCache.value)) {
    _unifiedCache.misses++;
    _unifiedCache = { ..._unifiedCache, rev: stateRevision, ref: userState, value: list };
  }
  return list;
}

function matchesFilters(item) {
  if (!matchesZoneAndMacroFilter(item.zone)) return false;
  if (statusFilter === 'pending' && item.done) return false;
  if (statusFilter === 'done' && !item.done) return false;
  if (statusFilter === 'noted' && !(getNote(item.id) || '').trim()) return false;
  if (nightOnly && !isItemNight(item)) return false;
  if (missableOnly && !isItemMissable(item)) return false;
  if (strict100Only && !isItemStrict100(item)) return false;
  if (statBoostOnly && !isItemStatBoost(item)) return false;
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    const checklistTxt = Array.isArray(item.checklist)
      ? item.checklist.map(c => `${c.label || ''} ${c.detail || ''}`).join(' ')
      : '';
    const hay = [
      item.title, item.zone, item.subzone, item.badge, item.summary, item.guide,
      item.time, item.prereq, item.cat, item.stat, item.checklistWarn, checklistTxt,
      item.safeCode, item.valuables, item.animals, item.finds, item.gang, getNote(item.id)
    ].filter(Boolean).join(' ').toLowerCase();
    if (!hay.includes(q)) return false;
  }
  return true;
}

// ============================================================================
// 4B. SPEEDRUN ANALYTICS, BREAKDOWN, NEXT BEST ACTIONS & SESSION PLANNER
// ============================================================================
function compute100Breakdown(m) {
  const groupOrder = ['Historia y Tareas', 'Exploración y Actividades', 'Descubrimiento'];
  const map = m && m.c100Map ? m.c100Map : {};
  let strictDoneAll = 0;
  let strictTotalAll = 0;
  let totalWeightAll = 0;
  let totalEarnedRaw = 0;
  let doneAll = 0;

  const groups = groupOrder.map(gName => {
    const items = (D.CHECKLIST_100 || []).filter(i => i.group === gName);
    let done = 0;
    let strictDone = 0;
    let strictTotal = 0;
    let weightEarnedRaw = 0;
    let weightTotal = 0;

    items.forEach(it => {
      const st = map[it.id] || { cur: 0, target: it.target, done: false };
      const w = Number(it.weight) > 0 ? Number(it.weight) : 1;
      const frac = it.target > 0 ? Math.min(1, (st.cur || 0) / it.target) : (st.done ? 1 : 0);
      weightTotal += w;
      weightEarnedRaw += frac * w;
      totalWeightAll += w;
      totalEarnedRaw += frac * w;
      if (st.done) {
        done++;
        doneAll++;
      }
      if (it.strict) {
        strictTotal++;
        strictTotalAll++;
        if (st.done) {
          strictDone++;
          strictDoneAll++;
        }
      }
    });

    return {
      name: gName,
      done,
      total: items.length,
      strictDone,
      strictTotal,
      strictLeft: Math.max(0, strictTotal - strictDone),
      weightEarned: Math.round(weightEarnedRaw * 10) / 10,
      weightTotal
    };
  });

  const totalCount = (D.CHECKLIST_100 || []).length;
  const remainingTotal = Math.max(0, totalCount - doneAll);
  const remainingStrict = Math.max(0, strictTotalAll - strictDoneAll);
  const remainingMargin = Math.max(0, remainingTotal - remainingStrict);
  const remainingWeightPct = remainingTotal === 0
    ? 0
    : Math.max(0, Math.round((totalWeightAll - totalEarnedRaw) * 10) / 10);

  return {
    remainingTotal,
    remainingStrict,
    remainingMargin,
    remainingWeightPct,
    groups
  };
}

function computeNextBestActions(m) {
  const unified = buildUnifiedItems(m);
  const pendingAll = unified.filter(it => !it.done && !it.hideOnMap && it.tab !== 'achievements' && it.tab !== 'custom_pin');
  const nightPending = pendingAll.filter(it => isItemNight(it));
  const statBoostEggs = unified.filter(it => it.id.startsWith('egg.') && (it.cat || '').includes('Mejoras Permanentes') && !it.done);
  const shirleyPending = statBoostEggs.find(it => it.id === 'egg.shirley_rum') || null;
  const actions = [];

  // 1. Mejoras Permanentes y Perdibles de Cap. 1
  if (statBoostEggs.length > 0) {
    const statStopIds = statBoostEggs.filter(it => canFocusItemOnMap(it)).map(it => it.id);
    if (shirleyPending) {
      actions.push({
        id: 'nba.stat_missable',
        tag: '⚠️ Perdible Cap. 1 + Atributo',
        title: `Recoge el Ron de Shirley (Cap. 1) + ${statBoostEggs.length} mejoras permanentes`,
        rationale: 'El Ron de Shirley solo aparece en el Cap. 1 y da Concentración permanente. Completa después las demás mejoras de Salud y Resistencia para facilitar todo el 100%.',
        remainingText: `${statBoostEggs.length} mejoras pend.`,
        score: 120,
        tab: 'easter_eggs',
        focusId: 'egg.shirley_rum',
        copilotMode: 'stats',
        stopIds: statStopIds
      });
    } else {
      actions.push({
        id: 'nba.stat_missable',
        tag: '⚡ Mejora permanente',
        title: 'Completa las mejoras permanentes de Salud, Resistencia y Concentración',
        rationale: 'Subir atributos permanentes antes de los atracos y desafíos duros reduce muertes y acelera carreras, tiroteos y nado.',
        remainingText: `${statBoostEggs.length} mejoras pend.`,
        score: 89 + Math.min(4, statBoostEggs.length),
        tab: 'easter_eggs',
        focusId: statBoostEggs[0].id,
        copilotMode: 'stats',
        stopIds: statStopIds
      });
    }
  }

  // 2. Buceo Sinergia (Kenton 5/7 + 33 Submarinos + Arpón nocturno)
  const kentonLeft = Math.max(0, 5 - m.kentonSetsDone);
  const uwLeft = Math.max(0, 33 - m.underwaterCount);
  const harpoonPending = !unified.some(it => it.id === 'dive.harpoon' && it.done);
  if (kentonLeft > 0 || uwLeft > 0 || harpoonPending) {
    const divingStops = pendingAll.filter(it => it.tab === 'diving' && canFocusItemOnMap(it));
    const firstDive = divingStops.find(it => it.id === 'dive.harpoon' || it.id.startsWith('kenton.')) || divingStops[0];
    actions.push({
      id: 'nba.diving_synergy',
      tag: 'Sinergia x3 · 100% Estricto',
      title: `Buceo Sinergia: Kenton (${m.kentonSetsDone}/5) + ${uwLeft} Submarinos${harpoonPending ? ' + Arpón nocturno' : ''}`,
      rationale: 'Cada pecio de Kenton suma progreso de descubrimientos submarinos (33/33 estricto) y reliquias de alto valor. Recoge primero el Arpón (02:00–04:00) contra tiburones.',
      remainingText: `${kentonLeft} pecios · ${uwLeft} sub.${harpoonPending ? ' · Arpón' : ''}`,
      score: 94 + (uwLeft > 0 && kentonLeft > 0 ? 3 : 0),
      tab: 'diving',
      focusId: firstDive ? firstDive.id : 'dive.gear',
      copilotMode: harpoonPending && kentonLeft === 0 && uwLeft === 0 ? 'night' : 'route',
      stopIds: divingStops.map(it => it.id)
    });
  }

  // 3. Caza Sinergia (Bret 15 listas con Jason + 100 Animales + Snapmatic)
  const bretLeft = Math.max(0, 15 - m.bretDone);
  const animLeft = Math.max(0, 100 - m.animalsCount);
  if (bretLeft > 0 || animLeft > 0) {
    const huntingStops = pendingAll.filter(it => it.tab === 'hunting' && canFocusItemOnMap(it));
    const firstHunt = huntingStops[0] || pendingAll.find(it => it.tab === 'hunting');
    actions.push({
      id: 'nba.hunting_synergy',
      tag: 'Sinergia x2 · Exclusivo Jason',
      title: `Caza Sinergia (con Jason): Bret ${m.bretDone}/15 + ${animLeft} Animales + Snapmatic`,
      rationale: 'Cambia a Jason para hacer las 15 listas estrictas de Bret mientras escaneas especies con prismáticos (100/255) y sacas el logro Fair Game con animales únicos.',
      remainingText: `${bretLeft} listas Bret · ${animLeft} animales`,
      score: 90 + (bretLeft > 0 ? 2 : 0),
      tab: 'hunting',
      fold: 'hunting.decks',
      focusId: firstHunt ? firstHunt.id : '',
      copilotMode: 'hunting',
      stopIds: huntingStops.map(it => it.id)
    });
  }

  // 4. Tanda de Precisión (42 Oros Galerías de Tiro + 42 Drones Top Fun)
  const goldsLeft = Math.max(0, 42 - m.rangeGoldsDone);
  const dronesLeft = Math.max(0, 42 - m.dronesDone);
  if (goldsLeft > 0 || dronesLeft > 0) {
    const rdStops = pendingAll.filter(it => it.tab === 'ranges_drones' && canFocusItemOnMap(it));
    const firstRd = rdStops[0] || pendingAll.find(it => it.tab === 'ranges_drones');
    actions.push({
      id: 'nba.precision',
      tag: '100% Estricto · 2 Logros',
      title: `Tanda de Precisión: Galerías de Tiro (${m.rangeGoldsDone}/42) + Drones (${m.dronesDone}/42)`,
      rationale: 'Ambos requisitos tienen 0 margen para el 100% oficial y desbloquean The Shootist (40G) y Top Fun (15G). Compra primero el pase de 5 $ en cada galería.',
      remainingText: `${goldsLeft} oros · ${dronesLeft} drones`,
      score: 86 + (goldsLeft > 0 && dronesLeft > 0 ? 2 : 0),
      tab: 'ranges_drones',
      fold: goldsLeft > 0 ? 'rd.ranges' : 'rd.drones',
      focusId: firstRd ? firstRd.id : '',
      copilotMode: 'route',
      stopIds: rdStops.map(it => it.id)
    });
  }

  // 5. Limpieza Bancos/Cámaras/Bandas (8 Cámaras + 22 Bancos + 7 Payday + 39 Bandas)
  const vaultsLeft = Math.max(0, 8 - m.vaultsDone);
  const banksLeft = Math.max(0, 22 - m.banksDone);
  const loansLeft = Math.max(0, 7 - m.loansDone);
  const gangsLeft = Math.max(0, 39 - m.gangEffective);
  if (vaultsLeft > 0 || banksLeft > 0 || loansLeft > 0 || gangsLeft > 0) {
    const goRob = (vaultsLeft + banksLeft + loansLeft) > 0;
    const crimeStops = pendingAll.filter(it => (it.tab === 'robberies' || it.tab === 'gangs') && canFocusItemOnMap(it));
    const firstCrime = pendingAll.find(it => (goRob ? it.tab === 'robberies' : it.tab === 'gangs'));
    actions.push({
      id: 'nba.heists_gangs',
      tag: '100% Estricto + Dinero',
      title: 'Limpieza Táctica: 8 Cámaras + 22 Bancos + 7 Payday + 39 Bandas',
      rationale: 'Los 4 bloques son 100% estrictos y además generan dinero para garajes, lavan 250k $ en billetes marcados y suman relojes de lujo/armas clave.',
      remainingText: `${vaultsLeft} cám. · ${banksLeft} bnc. · ${loansLeft} prést. · ${gangsLeft} bandas`,
      score: 84 + (vaultsLeft > 0 ? 3 : 0),
      tab: goRob ? 'robberies' : 'gangs',
      fold: goRob ? (vaultsLeft > 0 ? 'robberies.vaults' : (banksLeft > 0 ? 'robberies.banks22' : 'robberies.loans')) : '',
      focusId: firstCrime ? firstCrime.id : '',
      copilotMode: 'money',
      stopIds: crimeStops.map(it => it.id)
    });
  }

  // 6. Cadena Lista de Randy (20 coches -> Delivery Day + 200k $ Perista)
  const randyLeft = Math.max(0, m.randyTotal - m.randyDone);
  const fencedCur = (m.c100Map && m.c100Map['c100.vehicles_fenced']?.cur) || 0;
  const fencedLeft = Math.max(0, 200000 - fencedCur);
  if (randyLeft > 0 || fencedLeft > 0) {
    const randyStops = pendingAll.filter(it => it.tab === 'randy' && canFocusItemOnMap(it));
    const firstRandy = randyStops[0] || pendingAll.find(it => it.tab === 'randy');
    actions.push({
      id: 'nba.randy_chain',
      tag: 'Sinergia x2 · Delivery Day',
      title: `Cadena Lista de Randy (${m.randyDone}/${m.randyTotal}) → Delivery Day + 200k $ Perista`,
      rationale: 'Cada coche de Randy en estado impecable paga hasta +10.000 $ extra, llena el requisito estricto de 200.000 $ en peristas y desbloquea Delivery Day + garaje.',
      remainingText: `${randyLeft} coches${fencedLeft > 0 ? ` · ${fencedLeft.toLocaleString('es-ES')} $` : ''}`,
      score: 82 + (randyLeft > 0 && randyLeft <= 6 ? 6 : 0),
      tab: 'randy',
      focusId: firstRandy ? firstRandy.id : '',
      copilotMode: 'randy',
      stopIds: randyStops.map(it => it.id)
    });
  }

  // 7. Turno Nocturno Consolidado
  if (nightPending.length > 0) {
    const nightMappable = nightPending.filter(it => canFocusItemOnMap(it));
    const firstNight = nightMappable[0] || nightPending[0];
    actions.push({
      id: 'nba.night_shift',
      tag: '🌙 Ventana 22:00–04:00',
      title: `Turno Nocturno Consolidado (${nightPending.length} objetivos nocturnos)`,
      rationale: 'Encadena los eventos, spawns y secretos exclusivos de noche en una sola ventana horaria sin esperar ciclos día/noche.',
      remainingText: `${nightPending.length} nocturnos`,
      score: 79 + Math.min(8, nightPending.length),
      tab: firstNight.tab || 'resumen',
      focusId: canFocusItemOnMap(firstNight) ? firstNight.id : '',
      copilotMode: 'night',
      nightCount: nightPending.length,
      stopIds: nightMappable.map(it => it.id)
    });
  }

  // 8. Macro-Región más densa de Leonida
  let bestMacro = null;
  LEONIDA_MACRO_REGIONS.forEach(mr => {
    const zSet = MACRO_REGION_ZONE_SETS.get(mr.id);
    const items = pendingAll.filter(it => zSet.has(it.zone));
    if (!items.length) return;
    const strictPend = items.filter(it => isItemStrict100(it)).length;
    if (!bestMacro || items.length > bestMacro.pending || (items.length === bestMacro.pending && strictPend > bestMacro.strictPend)) {
      bestMacro = { id: mr.id, label: mr.label, pending: items.length, strictPend };
    }
  });
  if (bestMacro) {
    const denseSet = MACRO_REGION_ZONE_SETS.get(bestMacro.id);
    const denseStops = pendingAll.filter(it => denseSet && denseSet.has(it.zone) && canFocusItemOnMap(it));
    actions.push({
      id: 'nba.dense_macro',
      tag: '🗺️ Macro-Región Densa',
      title: `Barrido por zona: ${bestMacro.label}`,
      rationale: `Es la macro-región con mayor concentración de objetivos pendientes (${bestMacro.pending} totales${bestMacro.strictPend > 0 ? `, ${bestMacro.strictPend} estrictos del 100%` : ''}). Ábrela en Mapa y Zonas para limpiar sin viajes largos.`,
      remainingText: `${bestMacro.pending} pend.${bestMacro.strictPend > 0 ? ` · 🎯 ${bestMacro.strictPend}` : ''}`,
      score: 76 + Math.min(10, Math.floor(bestMacro.pending / 4)),
      tab: 'zonas',
      macroId: bestMacro.id,
      macroLabel: bestMacro.label,
      copilotMode: 'route',
      stopIds: denseStops.map(it => it.id)
    });
  }

  actions.sort((a, b) => b.score - a.score);
  return actions;
}

function estimateItemMinutes(item) {
  if (!item) return 6;
  const id = String(item.id || '');
  if (id.startsWith('range.') || id.startsWith('drone.')) return 12;
  if (id.startsWith('vault.') || id.startsWith('bank.big_')) return 10;
  if (id.startsWith('kenton.') || id.startsWith('bret.')) return 10;
  if (id.startsWith('gang.') || id.startsWith('randy.')) return 9;
  if (id.startsWith('bank.') || id.startsWith('dive.') || id.startsWith('money.')) return 8;
  if (id === 'egg.alien' || id === 'egg.hell_circles' || id === 'egg.mushrooms' || id === 'egg.rumba') return 8;
  if (id.startsWith('veh.')) return 7;
  if (id.startsWith('loan.') || id.startsWith('snap_animal.') || id.startsWith('wpn.') || id.startsWith('egg.')) return 6;
  if (id.startsWith('garage.') || id.startsWith('mural.') || id.startsWith('pl.') || id.startsWith('med.') || id.startsWith('style.')) return 5;
  return 6;
}

function buildSessionPlan(m, mode = sessionPlanMode, durationMin = sessionDurationMin) {
  const dur = [30, 60, 120].includes(Number(durationMin)) ? Number(durationMin) : 30;
  const maxStops = dur >= 120 ? 16 : (dur >= 60 ? 10 : 6);
  const all = buildUnifiedItems(m).filter(it => !it.done && !it.hideOnMap && it.tab !== 'achievements' && it.tab !== 'custom_pin');

  const getCoords = (it) => (typeof it.gx === 'number' && typeof it.gy === 'number')
    ? [it.gx, it.gy]
    : (resolveItemCoords(it)?.coords || null);

  let primaryPool = [];
  let secondaryPool = [];
  let totalPool = 0;
  let subtitle = '';
  let regionLabel = '';

  if (mode === 'speed100') {
    const strictPool = all.filter(it => isItemStrict100(it));
    const margin100Pool = (m.meditationsDone < 15)
      ? all.filter(it => !isItemStrict100(it) && it.id.startsWith('med.'))
      : [];
    const baseStrict = strictPool.length > 0 ? strictPool : margin100Pool;
    totalPool = baseStrict.length;
    const mappableStrict = baseStrict.filter(it => !!getCoords(it));
    const byMacro = new Map();
    mappableStrict.forEach(it => {
      const mr = getMacroRegionForZone(it.zone);
      const key = mr ? mr.id : '__other__';
      if (!byMacro.has(key)) byMacro.set(key, []);
      byMacro.get(key).push(it);
    });
    let bestMacroId = null;
    let bestArr = [];
    for (const [k, arr] of byMacro.entries()) {
      if (k === '__other__') continue;
      if (arr.length > bestArr.length) {
        bestMacroId = k;
        bestArr = arr;
      }
    }
    if (bestMacroId) {
      const mr = getMacroRegionById(bestMacroId);
      const bestSet = new Set(bestArr.map(x => x.id));
      primaryPool = bestArr;
      secondaryPool = baseStrict.filter(x => !bestSet.has(x.id));
      regionLabel = mr ? mr.label : '';
      subtitle = `Objetivos 100% estrictos agrupados en ${regionLabel || 'la macro-región más densa'} (${dur} min).`;
    } else if (baseStrict.length === 0) {
      primaryPool = [];
      subtitle = '¡Todos los objetivos 100% mapeables del panel completados! Revisa el Checklist 100% para contadores restantes.';
    } else {
      primaryPool = baseStrict;
      subtitle = `Ruta prioritaria de requisitos estrictos del 100% (${dur} min).`;
    }
  } else if (mode === 'stats') {
    primaryPool = all.filter(it => it.id.startsWith('egg.') && (it.cat || '').includes('Mejoras Permanentes'));
    totalPool = primaryPool.length;
    subtitle = `Mejoras permanentes de Salud, Resistencia y Concentración aún pendientes (${dur} min).`;
  } else if (mode === 'money') {
    primaryPool = all.filter(it => it.id.startsWith('money.') || it.id.startsWith('vault.') || it.id.startsWith('bank.') || it.id.startsWith('randy.') || it.id.startsWith('kenton.'));
    totalPool = primaryPool.length;
    subtitle = `Cámaras acorazadas (hasta 205k $), coches de Randy (30k $+), bancos y tesoros pendientes (${dur} min).`;
  } else if (mode === 'night') {
    primaryPool = all.filter(it => isItemNight(it));
    totalPool = primaryPool.length;
    subtitle = `Eventos, Easter Eggs y spawns exclusivos de 22:00–04:00 AM (${dur} min).`;
  } else if (mode === 'missable') {
    primaryPool = all.filter(it => isItemMissable(it));
    totalPool = primaryPool.length;
    subtitle = `Eventos de 1 solo intento o perdibles de capítulo: haz guardado manual antes de ir (${dur} min).`;
  } else {
    // quick15: pick the zone with the most mappable pending items and build a closed micro-route
    const mappable = all.filter(it => it.zone && it.zone !== 'Todo Leonida (Múltiples Zonas)' && getCoords(it));
    const byZone = new Map();
    mappable.forEach(it => {
      if (!byZone.has(it.zone)) byZone.set(it.zone, []);
      byZone.get(it.zone).push(it);
    });
    let bestZone = null, bestArr = [];
    for (const [z, arr] of byZone.entries()) {
      if (arr.length > bestArr.length) { bestZone = z; bestArr = arr; }
    }
    if (bestZone) {
      const mr = getMacroRegionForZone(bestZone);
      const bestSet = new Set(bestArr.map(x => x.id));
      primaryPool = bestArr;
      if (mr) {
        const zSet = MACRO_REGION_ZONE_SETS.get(mr.id);
        secondaryPool = mappable.filter(x => !bestSet.has(x.id) && zSet.has(x.zone));
      }
      totalPool = primaryPool.length + secondaryPool.length;
      regionLabel = bestZone.replace('Vice City — ', 'VC · ').split('/')[0].trim();
      subtitle = `Micro-ruta en ${bestZone} para limpiar rápido sin viajes largos (${dur} min).`;
    } else {
      primaryPool = all.slice();
      totalPool = primaryPool.length;
      subtitle = '¡No quedan objetivos pendientes agrupados!';
    }
  }

  const ordered = [];
  let estMinutes = 0;

  const appendNearestFrom = (sourceArr) => {
    const rem = sourceArr.slice();
    if (rem.length === 0) return;
    if (ordered.length === 0) {
      let cx = 0, cy = 0, cnt = 0;
      rem.forEach(it => {
        const c = getCoords(it);
        if (c) { cx += c[0]; cy += c[1]; cnt++; }
      });
      let startIdx = 0;
      if (cnt > 0) {
        cx /= cnt; cy /= cnt;
        let bestStartD = Infinity;
        for (let i = 0; i < rem.length; i++) {
          const c = getCoords(rem[i]);
          const d = c ? Math.hypot(c[0] - cx, c[1] - cy) : 999999;
          if (d < bestStartD) { bestStartD = d; startIdx = i; }
        }
      }
      const first = rem.splice(startIdx, 1)[0];
      const firstMin = estimateItemMinutes(first);
      ordered.push({ ...first, estMin: firstMin });
      estMinutes += firstMin;
    }
    while (ordered.length < maxStops && rem.length > 0) {
      const prev = ordered[ordered.length - 1];
      const pCoords = getCoords(prev);
      let bestI = 0, bestD = Infinity;
      if (pCoords) {
        for (let i = 0; i < rem.length; i++) {
          const c = getCoords(rem[i]);
          const d = c ? Math.hypot(c[0] - pCoords[0], c[1] - pCoords[1]) : 999999;
          if (d < bestD) { bestD = d; bestI = i; }
        }
      }
      const cand = rem[bestI];
      const candMin = estimateItemMinutes(cand);
      if (estMinutes + candMin > dur) {
        let fitIdx = -1, fitD = Infinity;
        for (let i = 0; i < rem.length; i++) {
          const mItem = estimateItemMinutes(rem[i]);
          if (estMinutes + mItem <= dur) {
            const c = getCoords(rem[i]);
            const d = (pCoords && c) ? Math.hypot(c[0] - pCoords[0], c[1] - pCoords[1]) : 999999;
            if (d < fitD) { fitD = d; fitIdx = i; }
          }
        }
        if (fitIdx === -1) break;
        const fitPick = rem.splice(fitIdx, 1)[0];
        const fitMin = estimateItemMinutes(fitPick);
        ordered.push({ ...fitPick, estMin: fitMin });
        estMinutes += fitMin;
      } else {
        rem.splice(bestI, 1);
        ordered.push({ ...cand, estMin: candMin });
        estMinutes += candMin;
      }
    }
  };

  appendNearestFrom(primaryPool);
  if (ordered.length < maxStops && estMinutes < dur && secondaryPool.length > 0) {
    appendNearestFrom(secondaryPool);
  }

  if (!regionLabel && ordered.length > 0) {
    const counts = new Map();
    ordered.forEach(st => {
      const mr = getMacroRegionForZone(st.zone);
      if (mr) counts.set(mr.label, (counts.get(mr.label) || 0) + 1);
    });
    let topLbl = '', topCnt = 0;
    for (const [lbl, cnt] of counts.entries()) {
      if (cnt > topCnt) { topLbl = lbl; topCnt = cnt; }
    }
    if (topCnt >= 2 || (ordered.length === 1 && topCnt === 1)) {
      regionLabel = topLbl;
    }
  }

  const nightCount = ordered.filter(st => isItemNight(st)).length;
  const strictCount = ordered.filter(st => isItemStrict100(st)).length;

  return {
    stops: ordered,
    totalPool,
    subtitle,
    estMinutes,
    durationMin: dur,
    nightCount,
    strictCount,
    regionLabel
  };
}
