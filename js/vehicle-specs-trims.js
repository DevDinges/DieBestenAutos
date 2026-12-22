// ============================================================================
// AUTO DUEL — Single-Car Specs, Trims & Tuning Stage Tab Builders
// ============================================================================

function getTransmissionTypeSpec(gearboxRaw) {
  if (gearboxRaw == null) return null;
  const resolved = resolveSpecEntry(gearboxRaw);
  const en = typeof resolved === 'string' ? resolved : resolved.en || '';
  if (!en) return null;
  const hasManual = /\b(?:manual|5-mt|6-mt|5mt|6mt)\b/i.test(en);
  const hasAuto =
    /\b(?:auto|automatic|e-?cvt|cvt|dsg|s-tronic|7g(?:-?tronic)?|powershift|tiptronic|steptronic|multidrive|\d-?at)\b/i.test(
      en
    );
  if (hasManual && hasAuto) {
    return { en: 'Manual / Automatic', de: 'Schaltgetriebe / Automatik', ru: 'Механика / Автомат' };
  }
  if (hasAuto) return { en: 'Automatic', de: 'Automatik', ru: 'Автомат' };
  return { en: 'Manual', de: 'Schaltgetriebe', ru: 'Механика' };
}

function getEnthusiastSpecSections(vt) {
  return [
    {
      cat: 'powertrain',
      title: vt.secPowertrain,
      keys: [
        'engineName',
        'forcedInduction',
        'injection',
        'redlineRpm',
        'peakTorque',
        'gearbox',
        'transmissionType',
        'clutchDmf',
        'driveline',
        'timingDrive',
        'shiftFeel',
        'exhaustNote'
      ]
    },
    {
      cat: 'perf',
      title: vt.secPerfChassis,
      keys: [
        'sprint0100',
        'quarterMile',
        'sprint100200',
        'topSpeed',
        'kerbWeight',
        'powerToWeight',
        'chassisFeel',
        'steeringRack',
        'braking1000',
        'brakeSetup',
        'tractionDiff'
      ]
    },
    {
      cat: 'tuning',
      title: vt.tabs.tuning,
      keys: [
        'stage1Gain',
        'maxStageHp',
        'internalsLimit',
        'aftermarketSupport',
        'trackCooling',
        'driverAidsOff',
        'bespokeHardware'
      ]
    },
    {
      cat: 'eff',
      title: vt.secEffOwnership,
      keys: [
        'realWorldFuel',
        'knownWeakPoints',
        'trackConsumables',
        'partsCostTier',
        'rideTuning',
        'bootVolume',
        'valueRetention',
        'resaleDemand'
      ]
    }
  ];
}

function getMainstreamSpecSections(vt) {
  return [
    {
      cat: 'powertrain',
      title: vt.secPowertrain,
      keys: [
        'engineName',
        'forcedInduction',
        'injection',
        'gearbox',
        'transmissionType',
        'clutchDmf',
        'driveline',
        'timingDrive'
      ]
    },
    {
      cat: 'perf',
      title: vt.secPerfChassis,
      keys: [
        'sprint0100',
        'topSpeed',
        'peakTorque',
        'passingPunch',
        'chassisFeel',
        'tractionDiff',
        'braking1000',
        'brakeSetup',
        'suspensionWear'
      ]
    },
    {
      cat: 'dim',
      title: vt.secDimSpace,
      keys: [
        'rearRoom',
        'isofixEntry',
        'bootVolume',
        'seatUtility',
        'payloadRoof',
        'towingBraked',
        'turningCircle',
        'visibility'
      ]
    },
    {
      cat: 'comfort',
      title: vt.secComfortSafety,
      keys: [
        'rideTuning',
        'highwayNoise',
        'cabinMaterials',
        'controls',
        'euroNcap',
        'safetyTech',
        'rustProtection',
        'starterAlternator',
        'electronicsRisk'
      ]
    },
    {
      cat: 'eff',
      title: vt.secEffOwnership,
      keys: [
        'realWorldFuel',
        'tankRange',
        'euroNorm',
        'taxInsurance',
        'serviceWear',
        'valueRetention',
        'resaleDemand'
      ]
    }
  ];
}

function buildVehicleSpecRowHtml(car, rowKey, rowLabelMap) {
  const raw =
    rowKey === 'transmissionType'
      ? getTransmissionTypeSpec(car.specs && car.specs.gearbox)
      : car.specs
        ? car.specs[rowKey]
        : null;
  if (raw == null) return '';
  const lblObj = rowLabelMap[rowKey];
  const lbl = lblObj ? lblObj[currentLang] || lblObj.en : rowKey;
  const valHtml = formatPowerUnit(resolveLocalizedSpecVal(raw));
  const plainVal = resolvePlainSpecText(raw);
  const negCls = /^0\s*kg/i.test(plainVal) ? 'is-negative' : '';
  const tipBody = getSpecValueTooltip(rowKey, raw);
  const tipAttrs = tipBody
    ? `data-tip-title="${escapeHtmlAttr(`${lbl}: ${plainVal}`)}" data-tip-body="${escapeHtmlAttr(tipBody)}"`
    : '';
  return `
    <div class="v-spec-row ${tipBody ? 'has-tip' : ''}" ${tipAttrs}>
      <span class="v-spec-k">${lbl}</span>
      <span class="v-spec-v ${negCls}">${valHtml}</span>
    </div>
  `;
}

function buildVehicleTabSpecsHtml(car, vt) {
  const rowLabelMap = {
    transmissionType: { en: 'Transmission Type', de: 'Getriebeart', ru: 'Тип КПП' }
  };
  const enthRows = typeof ENTHUSIAST_SPEC_ROWS !== 'undefined' ? ENTHUSIAST_SPEC_ROWS : {};
  [SUB_STAT_SPEC_ROWS, enthRows].forEach((dict) => {
    Object.values(dict).forEach((arr) => {
      arr.forEach((r) => {
        rowLabelMap[r.key] = r.label;
      });
    });
  });

  const sections = isEnthusiastMode()
    ? getEnthusiastSpecSections(vt)
    : getMainstreamSpecSections(vt);
  const cardsHtml = sections
    .map((sec) => {
      const rowsHtml = sec.keys
        .map((rk) => buildVehicleSpecRowHtml(car, rk, rowLabelMap))
        .filter(Boolean)
        .join('');
      return `
        <div class="v-spec-group-card" data-spec-cat="${sec.cat}">
          <h4 class="v-spec-group-title">${sec.title}</h4>
          <div class="v-spec-rows-list">${rowsHtml}</div>
        </div>
      `;
    })
    .join('');

  return `
    <div class="v-section-header">
      <h3 class="v-section-heading">${vt.specsTitle}</h3>
      <span class="v-card-hint" style="margin:0;">${vt.specsHint}</span>
    </div>
    <div class="v-specs-grid">${cardsHtml}</div>
  `;
}

const TRIM_TIER_LUT = {
  2: [2, 7],
  3: [2, 4, 7],
  4: [2, 3, 4, 7],
  5: [2, 3, 4, 6, 7],
  6: [1, 2, 3, 4, 6, 7],
  7: [1, 2, 3, 4, 5, 6, 7],
  8: [1, 2, 3, 4, 5, 6, 7, 8],
  9: [1, 2, 3, 4, 5, 6, 7, 8, 9]
};

function getTrimTierClass(index, total, explicitTierClass) {
  if (typeof explicitTierClass === 'string' && /^tier-(10|[1-9])$/.test(explicitTierClass)) {
    return explicitTierClass;
  }
  const lut = TRIM_TIER_LUT[Math.max(2, total)];
  if (lut) return `tier-${lut[index] || total}`;
  const scaled = Math.min(10, Math.max(1, Math.round((index / Math.max(1, total - 1)) * 9) + 1));
  return `tier-${scaled}`;
}

function resolveTrimCabinNote(td, car, cat, cabinKey) {
  const map = td.cabinByPowertrain;
  if (!map) return null;
  if (typeof map.en === 'string' || typeof map.de === 'string' || typeof map.ru === 'string') {
    return map;
  }
  return map[car.selectedEngineId] || map[cat] || map[cabinKey] || map.default || null;
}

function normalizeTrimListField(field, lang) {
  if (!field) return [];
  const raw = field[lang] || field.en;
  if (Array.isArray(raw)) return raw;
  return typeof raw === 'string' && raw.trim() ? [raw] : [];
}

function buildTrimsInteriorGridHtml(td, cabinNoteObj, cabinKey, lang, vt) {
  const pick = pickLocalizedInDepthValue;
  const interiorList = normalizeTrimListField(td.interiorNotes, lang)
    .map(
      (note) =>
        `<li><span class="v-interior-icon" aria-hidden="true">◆</span><span>${note}</span></li>`
    )
    .join('');
  const faceliftList = normalizeTrimListField(td.faceliftUpgrades, lang)
    .map(
      (up) => `<li><span class="v-interior-icon" aria-hidden="true">✦</span><span>${up}</span></li>`
    )
    .join('');
  const engineBox = cabinNoteObj
    ? `<div class="v-interior-engine-box ${cabinKey === 'hybrid' ? 'is-hybrid' : ''}">
         <span class="v-interior-engine-kicker">${vt.trimsEngineCabinTitle}</span>
         <p class="v-interior-engine-text">${pick(cabinNoteObj)}</p>
       </div>`
    : '';

  return `
    <div class="v-interior-grid">
      <div class="v-ed-card v-interior-card">
        <div class="v-interior-card-head">
          <h3>${vt.trimsInteriorTitle}</h3>
          <span class="v-interior-kicker">${vt.trimsInteriorKicker}</span>
        </div>
        <ul class="v-interior-list">${interiorList}</ul>
        ${engineBox}
      </div>
      <div class="v-ed-card v-interior-card is-facelift">
        <div class="v-interior-card-head">
          <h3>${pick(td.faceliftTitle) || vt.trimsFaceliftTitle}</h3>
          <span class="v-interior-kicker">${pick(td.faceliftKicker) || vt.trimsFaceliftKicker}</span>
        </div>
        <ul class="v-interior-list">${faceliftList}</ul>
      </div>
    </div>
  `;
}

function buildTrimCardsHtml(trims, totalTrims, lang, vt) {
  const pick = pickLocalizedInDepthValue;
  return trims
    .map((tr, idx) => {
      const resolvedTier = getTrimTierClass(idx, totalTrims, tr.tierClass);
      const sweetPill = tr.isSweetSpot
        ? `<span class="v-trim-sweet-pill">${vt.trimsSweetSpotBadge}</span>`
        : '';
      const hlHtml = (tr.highlights[lang] || tr.highlights.en)
        .map(
          (hl) =>
            `<li><span class="v-trim-bullet" aria-hidden="true">▸</span><span>${hl}</span></li>`
        )
        .join('');
      return `
        <div class="v-trim-card ${resolvedTier} ${tr.isSweetSpot ? 'is-sweet-spot' : ''}">
          <div class="v-trim-card-head">
            <span class="v-trim-tier-tag">${pick(tr.tier)}</span>
            ${sweetPill}
          </div>
          <h4 class="v-trim-name">${pick(tr.name)}</h4>
          <span class="v-trim-delta">${pick(tr.delta)}</span>
          <p class="v-trim-summary">${pick(tr.summary)}</p>
          <ul class="v-trim-highlights">${hlHtml}</ul>
        </div>
      `;
    })
    .join('');
}

function buildTrimMatrixCardHtml(td, totalTrims, vt) {
  const pick = pickLocalizedInDepthValue;
  const optShort = vt.trimsLegendOpt.split(' / ')[0];
  const cellHtml = (code) => {
    if (code === 'std') return `<span class="v-tm-std" aria-label="${vt.trimsLegendStd}">✓</span>`;
    if (code === 'opt') return `<span class="v-tm-opt">${optShort}</span>`;
    return `<span class="v-tm-no" aria-label="${vt.trimsLegendNone}">—</span>`;
  };
  const matrixRowsHtml = td.matrix
    .map(
      (row) =>
        `<tr><td>${pick(row.feature || row.label)}</td>${row.vals.map((v) => `<td>${cellHtml(v)}</td>`).join('')}</tr>`
    )
    .join('');
  const thHtml = td.trims
    .map(
      (tr, idx) =>
        `<th class="${getTrimTierClass(idx, totalTrims, tr.tierClass)} ${tr.isSweetSpot ? 'is-sweet-spot' : ''}">${pick(tr.name)}</th>`
    )
    .join('');

  return `
    <div class="v-ed-card">
      <div class="v-trim-matrix-head">
        <h3 style="margin:0;">${vt.trimsMatrixTitle}</h3>
        <div class="v-trim-matrix-legend">
          <span><strong class="v-tm-std">✓</strong> ${vt.trimsLegendStd}</span>
          <span><span class="v-tm-opt">${optShort}</span> ${vt.trimsLegendOpt}</span>
          <span><span class="v-tm-no">—</span> ${vt.trimsLegendNone}</span>
        </div>
      </div>
      <div class="v-trim-matrix-wrap">
        <table class="v-trim-matrix-table">
          <thead><tr><th>${vt.trimsMatrixFeatureCol}</th>${thHtml}</tr></thead>
          <tbody>${matrixRowsHtml}</tbody>
        </table>
      </div>
    </div>
  `;
}

function buildVehicleTabTrimsHtml(car, vt) {
  const entry = getCarInDepthEntry(car);
  const td = entry && entry.trimsData;
  if (!td) return '';
  const pick = pickLocalizedInDepthValue;
  const lang = currentLang === 'de' || currentLang === 'ru' ? currentLang : 'en';
  const cat = getEngineCategory(car);
  const cabinKey = cat === 'hybrid' ? 'hybrid' : 'conventional';
  const cabinNoteObj = resolveTrimCabinNote(td, car, cat, cabinKey);
  const totalTrims = td.trims.length;
  const isScrollable = totalTrims > 4;

  const trimCardsHtml = buildTrimCardsHtml(td.trims, totalTrims, lang, vt);
  const scrollNav = isScrollable
    ? `<div class="v-trim-scroll-nav" aria-label="${escapeHtmlAttr(vt.ariaScrollTrims)}">
         <button type="button" class="v-trim-scroll-btn" data-v-trim-scroll="-1" aria-label="${escapeHtmlAttr(vt.ariaScrollLeft)}">‹</button>
         <button type="button" class="v-trim-scroll-btn" data-v-trim-scroll="1" aria-label="${escapeHtmlAttr(vt.ariaScrollRight)}">›</button>
       </div>`
    : '';

  return `
    <div class="v-trims-layout">
      <div class="v-section-header">
        <h3 class="v-section-heading">${pick(td.sectionTitle) || vt.trimsSectionTitle}</h3>
        <div class="v-trims-scroll-controls">
          <span class="v-card-hint" style="margin:0;">${pick(td.sectionHint) || vt.trimsSectionHint}</span>
          ${scrollNav}
        </div>
      </div>
      <div class="v-trims-cards-grid ${isScrollable ? 'is-scrollable' : ''}" ${isScrollable ? 'id="v-trims-scroll-track"' : ''} data-trim-count="${totalTrims}">${trimCardsHtml}</div>
      ${buildTrimMatrixCardHtml(td, totalTrims, vt)}
      ${buildTrimsInteriorGridHtml(td, cabinNoteObj, cabinKey, lang, vt)}
    </div>
  `;
}

function buildNaTuningRowHtml(stageTitle, ui) {
  return `
    <tr class="is-na">
      <td>
        <div class="v-tt-stage-cell">
          <span class="v-tt-stage-name">${stageTitle}</span>
          <span class="v-tuning-risk-badge risk-stock">N/A</span>
        </div>
      </td>
      <td colspan="6" class="v-tt-na-msg">${ui.tuningStageNotAvailable}</td>
      <td class="v-tt-cost">—</td>
    </tr>
  `;
}

function formatDeltaPill(val, stockVal) {
  const diff = Math.max(0, Number(val || 0) - stockVal);
  return diff > 0 ? `<span class="v-tuning-delta-pill">+${diff}</span>` : '';
}

function buildTuningRowMetrics(st, stockHp, stockNm, kerbVal) {
  const isStock = st.id === 'stock';
  return {
    isStock,
    risk: st.riskTier || (isStock ? 'stock' : 'safe'),
    ptw: computePowerToWeightStr(kerbVal, Number(st.hp || 0)) || '—',
    modsText: pickLocalizedInDepthValue(st.mods) || '—',
    notesText: pickLocalizedInDepthValue(st.notes),
    hpCell: formatPowerUnit(`${st.hp} HP`) + (isStock ? '' : formatDeltaPill(st.hp, stockHp)),
    nmCell: `${st.nm} Nm${isStock ? '' : formatDeltaPill(st.nm, stockNm)}`
  };
}

function buildTuningStageRowHtml(meta, st, stockHp, stockNm, kerbVal, riskLabelMap, ui) {
  if (!st && !vehicleShowNaStages) return '';
  const stLabel = st ? pickLocalizedInDepthValue(st.label) : '';
  const stageTitle = stLabel || pickLocalizedInDepthValue(meta.label);
  if (!st) return buildNaTuningRowHtml(stageTitle, ui);

  const m = buildTuningRowMetrics(st, stockHp, stockNm, kerbVal);
  const notesHtml = m.notesText ? `<div class="v-tt-notes">${m.notesText}</div>` : '';
  return `
    <tr class="${m.isStock ? 'is-stock' : ''}">
      <td>
        <div class="v-tt-stage-cell">
          <span class="v-tt-stage-name">${stageTitle}</span>
          <span class="v-tuning-risk-badge risk-${m.risk}">${riskLabelMap[m.risk] || m.risk}</span>
        </div>
      </td>
      <td class="v-tt-num">${m.hpCell}</td>
      <td class="v-tt-num">${m.nmCell}</td>
      <td class="v-tt-num">${st.sprint0100 || '—'}</td>
      <td class="v-tt-num">${st.quarterMile || '—'}</td>
      <td class="v-tt-num">${st.sprint100200 || '—'}</td>
      <td class="v-tt-num">${m.ptw}</td>
      <td class="v-tt-mods"><div>${m.modsText}</div>${notesHtml}</td>
      <td class="v-tt-cost">${st.estCost || '—'}</td>
    </tr>
  `;
}

function getTuningRiskLabels(ui) {
  return {
    stock: ui.tuningStageRiskStock || 'Factory Spec',
    safe: ui.tuningStageRiskSafe || 'Stock-Safe',
    moderate: ui.tuningStageRiskModerate || 'Supporting Mods',
    built: ui.tuningStageRiskBuilt || 'Built Internals'
  };
}

function getTuningStageOrderList(stages) {
  if (typeof TUNING_STAGE_ORDER !== 'undefined') return TUNING_STAGE_ORDER;
  return stages.map((s) => ({ id: s.id, label: s.label || { en: s.id, de: s.id, ru: s.id } }));
}

function buildVehicleTabTuningStagesHtml(car, vt) {
  const ui = t();
  const stages = (car && car.availableStages) || [];
  if (!stages.length)
    return `<div class="v-ed-card"><p class="v-card-hint">${ui.tuningStageNoData}</p></div>`;

  const stockStage = stages.find((s) => s.id === 'stock') || stages[0];
  const stockHp = Number((stockStage && stockStage.hp) || car.stockHp || car.hp || 0);
  const stockNm = Number((stockStage && stockStage.nm) || 0);
  const kerbVal = car.specs ? car.specs.kerbWeight : null;
  const riskLabelMap = getTuningRiskLabels(ui);
  const stageById = new Map(stages.map((s) => [s.id, s]));
  const rowsHtml = getTuningStageOrderList(stages)
    .map((meta) =>
      buildTuningStageRowHtml(
        meta,
        stageById.get(meta.id),
        stockHp,
        stockNm,
        kerbVal,
        riskLabelMap,
        ui
      )
    )
    .filter(Boolean)
    .join('');

  const pwrHdr = pickLocalizedInDepthValue({ de: 'Leistung', ru: 'Мощность', en: 'Power' });
  const trqHdr = pickLocalizedInDepthValue({ de: 'Drehmoment', ru: 'Момент', en: 'Torque' });
  return `
    <div class="v-tuning-head">
      <div>
        <h3 class="v-section-heading">${vt.tabs.tuning || ui.tuningStagesTab}</h3>
        <p class="v-card-hint" style="margin:2px 0 0;">${formatPowerUnit(`${car.fullName}`)}</p>
      </div>
      <button type="button" class="v-tuning-na-toggle" id="v-tuning-na-toggle">
        <span>${vehicleShowNaStages ? '☑' : '☐'}</span>
        <span>${ui.tuningStageShowNa}</span>
      </button>
    </div>
    <div class="v-tuning-table-wrap">
      <table class="v-tuning-table">
        <thead>
          <tr>
            <th>${ui.tuningStageLabel || 'Stage'}</th>
            <th>${pwrHdr}</th>
            <th>${trqHdr}</th>
            <th>0–100</th>
            <th>${ui.tuningStageQuarterMile}</th>
            <th>${ui.tuningStage100200}</th>
            <th>${ui.tuningStagePowerToWeight}</th>
            <th>${ui.tuningStageMods}</th>
            <th>${ui.tuningStageCost}</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
  `;
}
