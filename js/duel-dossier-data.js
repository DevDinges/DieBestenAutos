// ============================================================================
// AUTO DUEL — Engineering Dossier Data Resolution & Shared Dossier Builders
// ============================================================================

function resolveDossierSpecItem(entry) {
  if (!entry) return null;
  if (typeof entry === 'string' && entry.startsWith('@') && SPEC_DOSSIER_PRESETS[entry]) {
    return SPEC_DOSSIER_PRESETS[entry];
  }
  return entry;
}

function resolveDossierBracedToken(token, car) {
  if (token.startsWith('specs.')) {
    const sKey = token.slice(6);
    return car.specs ? resolveSpecEntry(car.specs[sKey]) : '—';
  }
  if (token === 'car.hp') {
    const hp = Number(car.hp) || 0;
    const kw = Math.round(hp * 0.7355);
    if (currentLang === 'de') return `${kw} kW (${hp} PS)`;
    if (currentLang === 'ru') return `${kw} кВт (${hp} л.с.)`;
    return `${kw} kW (${hp} HP)`;
  }
  if (token.startsWith('price.')) {
    const pm = getPriceBreakdownMetrics(car, t());
    const pField = token.slice(6);
    if (pField === 'retainedPct') return `${pm.retainedPct}%`;
    if (pField === 'annualLoss') {
      const suffix = currentLang === 'de' ? '/J.' : currentLang === 'ru' ? '/год' : '/yr';
      return `~${formatEuroAmount(pm.annualLoss)}${suffix}`;
    }
    if (pField === 'outlook') return pm.outlook;
  }
  return `{${token}}`;
}

function resolveDossierTechVal(val, car) {
  if (val == null) return '—';
  let resolved = resolveSpecEntry(val);
  if (typeof resolved === 'string' && resolved.startsWith('{') && resolved.endsWith('}') && car) {
    resolved = resolveDossierBracedToken(resolved.slice(1, -1), car);
  }
  let raw = '—';
  if (resolved != null) {
    raw = typeof resolved === 'string' ? resolved : resolved[currentLang] || resolved.en || '—';
  }
  return raw
    .replace(/✓/g, '<span class="spec-mark spec-mark-yes">✓</span>')
    .replace(/✕/g, '<span class="spec-mark spec-mark-no">✕</span>');
}

function pickLocalizedNote(obj, negative = false) {
  return { negative, text: obj[currentLang] || obj.en };
}

function resolveSprintPresetNote(rawStr) {
  const m = rawStr.match(/([\d.]+)/);
  const sec = m ? parseFloat(m[1]) : 10;
  if (sec <= 6.5) {
    return pickLocalizedNote({
      en: 'Blistering hot-hatch pace — genuine sports-car thrust off the line and on motorway merges.',
      de: 'Brachiale Hot-Hatch-Beschleunigung — echtes Sportwagen-Niveau beim Sprint und Einfädeln.',
      ru: 'Взрывной разгон уровня спорткара — молниеносные обгоны и старт с места.'
    });
  }
  if (sec <= 8.6) {
    return pickLocalizedNote({
      en: 'Brisk, effortless acceleration with plenty of reserve for fast highway merges.',
      de: 'Flotter, souveräner Sprint mit reichlich Leistungsreserve für schnelle Überholmanöver.',
      ru: 'Бодрая, уверенная динамика с хорошим запасом для быстрых перестроений.'
    });
  }
  if (sec <= 11.2) {
    return pickLocalizedNote({
      en: 'Solid everyday pace — smooth in city traffic and comfortable for normal highway cruising.',
      de: 'Solides Alltagstempo — harmonisch im Stadtverkehr und entspannt auf normalen Etappen.',
      ru: 'Уверенный повседневный темп — комфортно в городе и спокойно на трассе.'
    });
  }
  return pickLocalizedNote(
    {
      en: 'Relaxed, economy-first acceleration — built for calm city commuting rather than quick sprints.',
      de: 'Gemächliche, auf Effizienz ausgelegte Beschleunigung — klar für ruhigen Alltag statt Sprints.',
      ru: 'Спокойный экономичный разгон — рассчитан на неспешную городскую езду.'
    },
    true
  );
}

function resolveTopSpeedPresetNote(rawStr) {
  const m = rawStr.match(/(\d+)/);
  const vmax = m ? parseInt(m[1], 10) : 190;
  if (vmax >= 245) {
    return pickLocalizedNote({
      en: 'Unrestricted Autobahn express speed — effortless stability well past 200 km/h.',
      de: 'Echtes Autobahn-Express-Tempo — souveräne Stabilität weit jenseits der 200 km/h.',
      ru: 'Спорткаровская максималка — уверенная стабильность далеко за 200 км/ч.'
    });
  }
  if (vmax >= 205) {
    return pickLocalizedNote({
      en: 'Strong motorway cruising reserve — holds 130–160 km/h calmly without straining.',
      de: 'Souveräne Autobahn-Reserve — hält 130–160 km/h angenehm entspannt.',
      ru: 'Хороший запас по скорости — спокойно держит 130–160 км/ч без напряжения.'
    });
  }
  return pickLocalizedNote({
    en: 'Focused on urban efficiency and moderate highway speeds (120–130 km/h sweet spot).',
    de: 'Ausgelegt auf Effizienz und entspanntes Reisetempo (120–130 km/h Wohlfühlbereich).',
    ru: 'Оптимально для города и спокойного крейсерского темпа 110–130 км/ч.'
  });
}

function resolveTorquePresetNote(rawStr, car) {
  const ft = car && car.fuelType;
  const m = rawStr.match(/(\d+)/);
  const nm = m ? parseInt(m[1], 10) : 160;
  if (nm >= 320) {
    return pickLocalizedNote({
      en: 'Heavyweight mid-range muscle — pulls effortlessly from low rpm even in high gears.',
      de: 'Bärenstarker Durchzug aus dem Drehzahlkeller — zieht selbst in hohen Gängen mühelos an.',
      ru: 'Мощнейшая тяга с низов — легко ускоряется даже на высших передачах.'
    });
  }
  if (nm >= 200) {
    return pickLocalizedNote({
      en: 'Strong, usable mid-range pull that makes highway overtaking relaxed without frequent downshifts.',
      de: 'Kräftige Mitte für entspanntes Überholen auf Landstraße und Autobahn.',
      ru: 'Хорошая тяга в среднем диапазоне — уверенные обгоны без лишних переключений.'
    });
  }
  if (ft === 'hybrid') {
    return pickLocalizedNote({
      en: 'Electric motor fills in low-end torque instantly — effortless off the line and in city traffic, with steady, smooth highway acceleration.',
      de: 'Der E-Motor füllt das Drehmoment untenherum sofort auf — müheloser Antritt im Stadtverkehr und gleichmäßiger Schub auf der Autobahn.',
      ru: 'Электромотор мгновенно добавляет тягу с низов — лёгкий старт в городе и плавное, ровное ускорение на трассе.'
    });
  }
  return pickLocalizedNote({
    en: 'Modest naturally aspirated torque — smooth around town, rewards a downshift for brisk passing.',
    de: 'Typisches Saugmotor-Drehmoment — sanft im Alltag, verlangt beim Überholen einen Gang tiefer.',
    ru: 'Умеренный момент атмосферника — ровно в городе, но для обгона лучше переключиться ниже.'
  });
}

function resolvePassingPresetNote(_rawStr, car) {
  const ft = car && car.fuelType;
  const tqStr = car?.specs?.peakTorque ? String(resolveSpecEntry(car.specs.peakTorque)) : '';
  const tqM = tqStr.match(/(\d+)/);
  const nm = tqM ? parseInt(tqM[1], 10) : 160;
  if (nm >= 320) {
    return pickLocalizedNote({
      en: 'Instantaneous in-gear overtaking surge — clears slower traffic in a heartbeat.',
      de: 'Sofortiger Überholschub im hohen Gang — lässt langsamere Fahrzeuge mühelos hinter sich.',
      ru: 'Мгновенный подхват на обгоне — проходит фуры на одном дыхании.'
    });
  }
  if (ft === 'hybrid') {
    return pickLocalizedNote({
      en: 'Snappy electric response in city traffic; steady, predictable acceleration at motorway speeds.',
      de: 'Spontaner E-Antritt in der Stadt; auf der Autobahn gleichmäßig und ruhig.',
      ru: 'Бодрый электро-отклик в городе; ровный и спокойный разгон на трассе.'
    });
  }
  if (nm >= 200) {
    return pickLocalizedNote({
      en: 'Confident 80–120 km/h highway elasticity with minimal gear-shifting required.',
      de: 'Souveräne 80–120-km/h-Elastizität ohne hektisches Herunterschalten.',
      ru: 'Уверенная эластичность 80–120 км/ч без частых переключений.'
    });
  }
  return pickLocalizedNote({
    en: 'Predictable linear delivery — drop one or two gears for confident country-road overtakes.',
    de: 'Lineare Kraftentfaltung — für zügiges Überholen einfach ein bis zwei Gänge herunterschalten.',
    ru: 'Линейный характер — для быстрого обгона на трассе достаточно сбросить 1–2 передачи.'
  });
}

function resolveBrakingPresetNote(rawStr) {
  const m = rawStr.match(/([\d.]+)/);
  const dist = m ? parseFloat(m[1]) : 36.5;
  if (dist <= 34.5) {
    return pickLocalizedNote({
      en: 'Sports-car stopping distance — ferocious bite and high thermal stability under repeated hard stops.',
      de: 'Sportwagen-Bremsweg — enormer Biss und hohe Standfestigkeit selbst bei wiederholten Vollbremsungen.',
      ru: 'Тормозной путь уровня спорткара — мощнейшая хватка и стойкость к перегреву.'
    });
  }
  if (dist <= 36.8) {
    return pickLocalizedNote({
      en: 'Confident, short everyday stopping distance with reassuring pedal feel.',
      de: 'Verlässlicher, kurzer Alltags-Bremsweg mit gut dosierbarem Pedalgefühl.',
      ru: 'Короткий и уверенный тормозной путь с понятной педалью тормоза.'
    });
  }
  return pickLocalizedNote({
    en: 'Average stopping distance for its weight class — quality touring tyres noticeably sharpen wet braking.',
    de: 'Solider Bremsweg für die Gewichtsklasse — gute Markenreifen verkürzen den Nassbremsweg spürbar.',
    ru: 'Стандартный тормозной путь для своей массы — хорошие шины заметно улучшают торможение.'
  });
}

const PRESET_NOTE_RESOLVERS = {
  sprint0100: resolveSprintPresetNote,
  topSpeed: resolveTopSpeedPresetNote,
  peakTorque: resolveTorquePresetNote,
  passingPunch: resolvePassingPresetNote,
  braking1000: resolveBrakingPresetNote
};

function extractRawNoteText(rawNote) {
  if (!rawNote) return '';
  if (typeof rawNote === 'string') return rawNote;
  return rawNote[currentLang] || rawNote.en;
}

function resolveDynamicDossierNote(rowKey, item, car) {
  const rawVal = car && car.specs ? resolveSpecEntry(car.specs[rowKey]) : null;
  let rawStr = '';
  if (rawVal != null) {
    rawStr = typeof rawVal === 'string' ? rawVal : rawVal.en || '';
  }

  if (rowKey === 'towingBraked' && /^0\s*kg/i.test(rawStr.trim())) {
    return pickLocalizedNote(
      {
        en: 'Not approved for a tow bar — 0 kg towing capacity due to rear aero/exhaust layout or powertrain limits.',
        de: 'Keine Anhängerkupplung zugelassen — 0 kg Anhängelast aufgrund von Heckdiffusor/Abgasanlage oder Antrieb.',
        ru: 'Установка фаркопа не предусмотрена — буксировка прицепа запрещена (0 кг).'
      },
      true
    );
  }

  const isPresetRef = typeof item === 'string' && item.startsWith('@');
  if (isPresetRef && PRESET_NOTE_RESOLVERS[rowKey]) {
    return PRESET_NOTE_RESOLVERS[rowKey](rawStr, car);
  }

  const resolvedItem = resolveDossierSpecItem(item);
  const noteText = extractRawNoteText(resolvedItem && resolvedItem.note);
  return noteText ? { negative: Boolean(resolvedItem.negative), text: noteText } : null;
}

function buildMarketDepreciationDossierHtml(car, oppCar, ui) {
  const m = getPriceBreakdownMetrics(car, ui);
  const oppM = oppCar ? getPriceBreakdownMetrics(oppCar, ui) : null;
  const retWin = oppM && m.retainedPctNum > oppM.retainedPctNum + 0.05 ? 'is-win' : '';
  const lossWin = oppM && m.annualLoss < oppM.annualLoss - 5 ? 'is-win' : '';
  const yrSuffix = currentLang === 'de' ? '/J.' : currentLang === 'ru' ? '/год' : '/yr';
  const demandText = car?.specs?.resaleDemand
    ? resolveLocalizedSpecVal(car.specs.resaleDemand)
    : '';

  return `
    <div class="dossier-datasheet-box dossier-market-sheet">
      <div class="dossier-sheet-head">
        <span class="dossier-spec-card-label">${ui.priceTitle}</span>
        ${demandText ? `<span class="dossier-spec-card-pill">${demandText}</span>` : ''}
      </div>
      <div class="dossier-tech-table dossier-market-table">
        <div class="dossier-tech-row">
          <span class="dossier-tech-label">${ui.priceMsrpLabel}</span>
          <span class="dossier-tech-val">${formatEuroAmount(m.msrp)}</span>
        </div>
        <div class="dossier-tech-row">
          <span class="dossier-tech-label">${ui.priceCurrentLabel}</span>
          <span class="dossier-tech-val is-accent">${formatEuroAmount(m.used)}</span>
        </div>
        <div class="dossier-tech-row">
          <span class="dossier-tech-label">${ui.priceDepTotalLabel}</span>
          <span class="dossier-tech-val is-loss">-${formatEuroAmount(m.depTotal)} (-${m.depPct}%)</span>
        </div>
        <div class="dossier-tech-row">
          <span class="dossier-tech-label">${ui.priceRetainedLabel}</span>
          <span class="dossier-tech-val ${retWin}">${m.retainedPct}%</span>
        </div>
        <div class="dossier-tech-row">
          <span class="dossier-tech-label">${ui.priceAnnualLabel}</span>
          <span class="dossier-tech-val ${lossWin}">~${formatEuroAmount(m.annualLoss)}${yrSuffix}</span>
        </div>
      </div>
      <hr class="dossier-sheet-divider" aria-hidden="true" />
      <div class="dossier-market-outlook">
        <span class="dossier-market-outlook-label">${ui.priceOutlookLabel}</span>
        <span class="dossier-market-outlook-val">${m.outlook}</span>
      </div>
    </div>
  `;
}

function buildDossierTechTableHtml(techRows, car) {
  if (!techRows.length) return '';
  const rowsHtml = techRows
    .map((tr) => {
      const labelObj = DOSSIER_TECH_LABELS[tr.k];
      const labelTxt = labelObj ? labelObj[currentLang] || labelObj.en : tr.k;
      const valTxt = resolveDossierTechVal(tr.v, car);
      return `
        <div class="dossier-tech-row">
          <span class="dossier-tech-label">${labelTxt}</span>
          <span class="dossier-tech-val">${valTxt}</span>
        </div>
      `;
    })
    .join('');
  return `<div class="dossier-tech-table">${rowsHtml}</div>`;
}

function renderDossierSpecSectionHtml(row, breakdown, car) {
  const rawEntry = breakdown[row.key];
  const item = resolveDossierSpecItem(rawEntry);
  if (!item) return '';
  const hasSpec = car.specs && car.specs[row.key] != null;
  const valHtml = hasSpec ? resolveLocalizedSpecVal(car.specs[row.key]) : '';
  const specsList = Array.isArray(item.specs) ? item.specs : [];
  const techTableHtml = buildDossierTechTableHtml(specsList, car);
  const noteObj = resolveDynamicDossierNote(row.key, rawEntry, car);
  const noteHtml =
    noteObj && noteObj.text
      ? `<div class="dossier-sheet-note ${noteObj.negative ? 'is-negative' : ''}">
          <span class="dossier-sheet-note-icon" aria-hidden="true">${noteObj.negative ? '✕' : '✓'}</span>
          <span>${noteObj.text}</span>
        </div>`
      : '';
  const label = row.label[currentLang] || row.label.en;
  const pillHtml = valHtml ? `<span class="dossier-spec-card-pill">${valHtml}</span>` : '';

  return `
    <div class="dossier-sheet-section">
      <div class="dossier-sheet-head">
        <span class="dossier-spec-card-label">${label}</span>
        ${pillHtml}
      </div>
      ${techTableHtml}
      ${noteHtml}
    </div>
  `;
}

function mergeSpecBreakdowns(car, statKey) {
  if (!car) return null;
  const subObj = car.subStats ? car.subStats[statKey] : null;
  const sharedBd = car.sharedDossierBreakdowns ? car.sharedDossierBreakdowns[statKey] : null;
  const engineBd = subObj ? subObj.specBreakdown : null;
  if (!sharedBd && !engineBd) return null;
  return { ...(sharedBd || {}), ...(engineBd || {}) };
}

function buildDossierSpecBreakdownHtml(car, statKey, oppCar) {
  if (statKey === 'depreciationResale' && car && car.specs) {
    return buildMarketDepreciationDossierHtml(car, oppCar, t());
  }

  const breakdown = mergeSpecBreakdowns(car, statKey);
  const specRows = getActiveSpecRows()[statKey];
  if (!breakdown || !specRows || !specRows.length) return '';

  const sections = specRows
    .map((row) => renderDossierSpecSectionHtml(row, breakdown, car))
    .filter(Boolean);

  if (!sections.length) return '';
  return `<div class="dossier-datasheet-box">${sections.join('<hr class="dossier-sheet-divider" aria-hidden="true" />')}</div>`;
}

function buildRepairGuideAccordionHtml(car) {
  const guide = car?.subStats?.maintenanceRepairCosts?.repairGuide;
  if (!guide) return '';

  const rg = REPAIR_GUIDE_I18N[currentLang] || REPAIR_GUIDE_I18N.en;
  const routineItems = Array.isArray(guide.routine) ? guide.routine : [];
  const criticalItems = Array.isArray(guide.critical) ? guide.critical : [];
  if (!routineItems.length && !criticalItems.length) return '';

  const pick = (v) => (v == null ? '' : typeof v === 'string' ? v : v[currentLang] || v.en || '');
  const routineRowsHtml = routineItems
    .map(
      (item) => `
      <div class="rg-row rg-row-routine">
        <span class="rg-when">${pick(item.when)}</span>
        <span class="rg-action">${pick(item.action)}</span>
        <span class="rg-cost">${pick(item.cost)}</span>
      </div>
    `
    )
    .join('');

  const criticalRowsHtml = criticalItems.length
    ? criticalItems
        .map(
          (item) => `
      <div class="rg-row-wrap rg-row-critical">
        <div class="rg-row">
          <span class="rg-when is-crit">${pick(item.when)}</span>
          <span class="rg-action">${pick(item.action)}</span>
          <span class="rg-cost is-crit">${pick(item.cost)}</span>
        </div>
        ${
          item.risk
            ? `<div class="rg-risk-line">
                <span class="rg-risk-prefix">↳ ${rg.ifIgnored}</span>
                <span class="rg-risk-text">${pick(item.risk)}</span>
                ${item.damage ? `<span class="rg-damage-pill">${pick(item.damage)}</span>` : ''}
              </div>`
            : ''
        }
      </div>
    `
        )
        .join('')
    : `<div class="rg-empty-note">${rg.noneCritical}</div>`;

  return `
    <div class="dossier-roadmap-accordion dossier-datasheet-roadmap dossier-repair-guide">
      <button type="button" class="dossier-roadmap-toggle-btn rg-toggle-btn" id="dossier-roadmap-toggle" aria-expanded="false" data-show-label="${escapeHtmlAttr(rg.show)}" data-hide-label="${escapeHtmlAttr(rg.hide)}">
        <div class="rg-toggle-left">
          <span class="rg-toggle-title">${rg.title}</span>
          <div class="rg-count-pills">
            <span class="rg-count-pill is-routine">${routineItems.length} ${rg.routineTag}</span>
            <span class="rg-count-pill is-critical">${criticalItems.length} ${rg.criticalTag}</span>
          </div>
        </div>
        <span class="roadmap-toggle-cta">${rg.show}</span>
      </button>
      <div class="dossier-roadmap-drawer rg-drawer" id="dossier-roadmap-drawer">
        ${
          routineItems.length
            ? `<div class="rg-section"><div class="rg-section-head is-routine">${rg.routineTitle}</div><div class="rg-rows-list">${routineRowsHtml}</div></div><hr class="dossier-sheet-divider" aria-hidden="true" />`
            : ''
        }
        <div class="rg-section">
          <div class="rg-section-head is-critical">${rg.criticalTitle}</div>
          <div class="rg-rows-list">${criticalRowsHtml}</div>
        </div>
      </div>
    </div>
  `;
}

// Shared UI Builders (reused across Duel Arena & Vehicle In-Depth)
function buildSharedDepCurveGeometry(car, m, opts = {}) {
  const padL = opts.padL ?? 36;
  const padR = opts.padR ?? 14;
  const padT = opts.padT ?? 10;
  const padB = opts.padB ?? 20;
  const w = opts.w ?? 290;
  const h = opts.h ?? 114;
  const todayFracX = opts.todayFracX ?? 0.76;
  const steps = opts.steps ?? 14;

  const { startYr, todayYr, age, msrp, used, maxVal, valueAt, futureVal } =
    computeDepreciationCurveModel(car, m);
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const xFor = (frac) => (padL + frac * plotW).toFixed(1);
  const yFor = (val) => (padT + (1 - Math.max(0, Math.min(1, val / maxVal))) * plotH).toFixed(1);

  const samples = [];
  for (let i = 0; i <= steps; i++) {
    const tf = i / steps;
    samples.push({ x: xFor(tf * todayFracX), y: yFor(valueAt(tf)) });
  }
  const solidPath = samples.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${solidPath} L ${samples[steps].x} ${(padT + plotH).toFixed(1)} L ${samples[0].x} ${(padT + plotH).toFixed(1)} Z`;
  const fMidX = xFor(todayFracX + (1 - todayFracX) * 0.5);
  const fMidY = yFor(used + (futureVal - used) * 0.58);
  const fEndX = xFor(1.0);
  const fEndY = yFor(futureVal);
  const forecastPath = `M ${samples[steps].x} ${samples[steps].y} Q ${fMidX} ${fMidY}, ${fEndX} ${fEndY}`;

  return {
    startYr,
    todayYr,
    age,
    msrp,
    used,
    maxVal,
    futureVal,
    samples,
    steps,
    solidPath,
    areaPath,
    forecastPath,
    xFor,
    yFor,
    fEndX,
    fEndY,
    midT: 0.45,
    midCurveX: xFor(0.45 * todayFracX),
    midCurveY: yFor(valueAt(0.45)),
    padL,
    padR,
    w,
    h
  };
}

const NEGATIVE_SUBSTAT_BADGE_RE =
  /(thirsty|durstig|прожорлив|very high|mid-high|\bhigher\b|high .*insurance|\bhigh\b[^.;]*\b(?:tax|steuer|налог)|(?<!günstig\w*\s)teure|(?<![нН]е)дорог|costly|expensive|pricey|needs downshift|herunterschalten|пониженн|high-rev|drehzahl|крутить|sluggish|slow|modest|relaxed|calm|träg|gemächlich|медлен|спокойн|скромн|1[2-9][.,]\d\s*s\b|(?:^|\D)0\s*(?:\/\s*0\s*)?kg\b|no towing|keine anhäng|буксировка запрещ|choppy|hoppel|stiff|hartes|жёстк|loud|laut|громк|\bгул\w*|roar|wear|(?<!günstig\w*\s)(?<!günstige\s)verschleiß|износ|(?<!no\s)(?<!low\s)(?<!ohne\s)(?<!kein\s)risk|(?<!kein\s)(?<!ohne\s)risiko|(?<![нН]изкий\s)(?<![бБ]ез\s)(?<![нН]ет\s)риск|check |watch |inspect |prüfen|провер)/i;

function isNegativeSubStatBadge(text) {
  const s = String(text || '').trim();
  if (!s) return false;
  if (
    /^(no |zero |without |avoids?\s|cheap |low risk|kein\w* |ohne |günstig\w* |без |нет |недорог\w* |низк\w* риск)/i.test(
      s
    )
  ) {
    return false;
  }
  return NEGATIVE_SUBSTAT_BADGE_RE.test(s);
}

const ACCEL_GUIDANCE = {
  w: {
    en: 'Peak acceleration builds cleanly in the engine’s mid-to-upper rev band.',
    de: 'Volle Beschleunigung steht im mittleren bis oberen Drehzahlbereich bereit.',
    ru: 'Наилучшая динамика раскрывается в среднем и высоком диапазоне оборотов.'
  },
  b: {
    en: [
      'Test full-throttle acceleration from 60 to 100 km/h on an open road with zero hesitation.',
      'Confirm smooth throttle response without misfires or limp-mode warnings under load.'
    ],
    de: [
      'Durchzug von 60 auf 100 km/h ohne Ruckeln oder Zögern auf freier Strecke testen.',
      'Prüfen, ob der Motor unter Last sauber hochdreht ohne Notlauf-Meldung.'
    ],
    ru: [
      'Проверить разгон с 60 до 100 км/ч без рывков, провалов и затупов.',
      'Убедиться в ровной тяге под нагрузкой без перехода в аварийный режим.'
    ]
  }
};

function buildTorqueGuidance(isAutoTrans, isTurbo) {
  return {
    w: {
      en: 'Turbocharged or larger-displacement rivals feel punchier when fully loaded.',
      de: 'Bei voller Beladung spürt man mehr Elastizität vor allem bei hubraumstärkeren Motoren.',
      ru: 'При полной загрузке запас эластичности ниже, чем у более объёмных моторов.'
    },
    b: {
      en: [
        isAutoTrans
          ? 'Floor the accelerator smoothly from 50 km/h to verify instant, lag-free kickdown or electric-assist response.'
          : 'Accelerate firmly in 4th gear from 50 km/h to verify smooth, rattle-free mid-range pull.',
        isTurbo
          ? 'Check for any surging or boost drop-off during steady highway overtaking.'
          : 'Rev smoothly past 4,000 rpm once warm to confirm clean cam-phaser pull without flat spots.'
      ],
      de: [
        isAutoTrans
          ? 'Bei 50 km/h zügig durchtreten und auf spontanes Ansprechen ohne Ruckeln achten.'
          : 'Im 4. Gang ab 50 km/h beschleunigen und auf ruckfreien Durchzug achten.',
        isTurbo
          ? 'Auf gleichmäßigen Leistungsaufbau ohne Ladedruck-Schwankungen beim Überholen prüfen.'
          : 'Warmgefahren sauber über 4.000 U/min drehen, um gleichmäßigen Durchzug ohne Leistungsloch zu prüfen.'
      ],
      ru: [
        isAutoTrans
          ? 'Плавно нажать газ в пол с 50 км/ч — отклик должен быть быстрым и ровным без толчков.'
          : 'Плавно нажать газ на 4-й передаче с 50 км/ч — тяга должна нарастать ровно.',
        isTurbo
          ? 'Проверить отсутствие провалов и скачков наддува при ускорении на трассе.'
          : 'На прогретом моторе плавно раскрутить выше 4 000 об/мин — тяга должна быть ровной без провалов.'
      ]
    }
  };
}

function buildFuelGuidance(fuel) {
  const isHyb = fuel === 'hybrid';
  return {
    w: {
      en: isHyb
        ? 'Sustained motorway speeds above 130 km/h and cold winter trips raise fuel use.'
        : 'Brisk motorway driving and stop-and-go city traffic increase real-world fuel use.',
      de: isHyb
        ? 'Dauertempo über 130 km/h und kurze Winterfahrten erhöhen den Praxisverbrauch.'
        : 'Zügiges Autobahntempo und dichter Stadtverkehr treiben den Verbrauch nach oben.',
      ru: isHyb
        ? 'Скорость выше 130 км/ч и короткие зимние поездки заметно повышают расход.'
        : 'Быстрая езда по трассе и пробки ощутимо увеличивают реальный расход топлива.'
    },
    b: {
      en: [
        'Check the trip computer’s long-term average fuel consumption to see how the car was driven.',
        'Verify tire pressures, clean air filter, and smooth brake roll (dragging calipers hurt economy).'
      ],
      de: [
        'Langzeit-Durchschnittsverbrauch im Bordcomputer ablesen, um das bisherige Fahrprofil einzuschätzen.',
        'Reifendruck, Luftfilter und freigängige Bremsen prüfen — schwergängige Sättel treiben den Verbrauch hoch.'
      ],
      ru: [
        'Посмотреть долговременный средний расход на бортовом компьютере.',
        'Проверить давление в шинах и лёгкость качения (подклинивающие тормоза повышают расход).'
      ]
    }
  };
}

function buildTaxGuidance(fuel) {
  const isDiesel = fuel === 'diesel';
  return {
    w: {
      en: isDiesel
        ? 'Verify local Euro 5 vs Euro 6 diesel low-emission zone rules and higher annual diesel tax.'
        : 'Annual road tax and insurance premiums vary by local emissions rules, trim, and driver profile.',
      de: isDiesel
        ? 'Euro-5-/Euro-6-Umweltzonenregeln und die höhere jährliche Diesel-Kfz-Steuer einplanen.'
        : 'Steuer & Versicherung variieren je nach CO2-Einstufung, Motorisierung und regionaler Tarifklasse.',
      ru: isDiesel
        ? 'Учитывайте экологический класс (Euro 5/6) и повышенные ставки налога на дизель.'
        : 'Итоговая стоимость налога и страховки зависит от мощности, возраста и региона.'
    },
    b: {
      en: [
        'Verify the exact emission standard (Euro 5 / Euro 6) and CO2 figure on the registration document.',
        'Run an insurance quote using the exact engine HP and trim before finalizing purchase.'
      ],
      de: [
        'Schadstoffklasse (Euro 5 / Euro 6) und CO2-Wert direkt im Fahrzeugschein prüfen.',
        'Vor dem Kauf ein konkretes Versicherungsangebot für genau diese Motorisierung einholen.'
      ],
      ru: [
        'Проверить точный экологический класс (Euro 5/6) и выбросы CO2 в документах автомобиля.',
        'Заранее рассчитать стоимость страховки для конкретной мощности и комплектации.'
      ]
    }
  };
}

function getAutoStatGuidance(statKey, fuel, isAutoTrans, isTurbo) {
  if (statKey === 'accelerationOvertaking') return ACCEL_GUIDANCE;
  if (statKey === 'midRangeTorquePassing') return buildTorqueGuidance(isAutoTrans, isTurbo);
  if (statKey === 'efficiencyFuel') return buildFuelGuidance(fuel);
  if (statKey === 'taxInsuranceNorm') return buildTaxGuidance(fuel);
  return null;
}

const AUTO_FUEL_NOTES = {
  en: {
    hybrid: 'Hybrid electric assist delivers smooth city response with minimal mechanical strain.',
    diesel:
      'Strong low-rpm pull for highway trips; short city commutes require DPF regeneration runs.',
    petrol: 'Clean cold-weather warm-up with unrestricted low-emission city access.'
  },
  de: {
    hybrid: 'Elektro-Unterstützung sorgt für sanften Stadt-Antritt bei minimalem Verschleiß.',
    diesel:
      'Kräftiger Durchzug auf der Langstrecke; häufige Kurzstrecken fordern den Partikelfilter.',
    petrol: 'Schnelle Warmlaufphase im Winter und freie Fahrt in allen Umweltzonen.'
  },
  ru: {
    hybrid: 'Электротяга даёт плавный старт в городе при минимальной нагрузке на двигатель.',
    diesel: 'Уверенная тяга на трассе; частые короткие поездки требуют регулярного прожига DPF.',
    petrol: 'Быстрый прогрев зимой и отсутствие ограничений в городских эко-зонах.'
  }
};

function isPositiveBadge(b) {
  return Boolean(b && !isNegativeSubStatBadge(b));
}

function buildAutoStrengthsList(statKey, score, b0, b1, hp, fuel) {
  const lang = currentLang;
  const strengths = [];
  if (score < 7.0) {
    if (statKey === 'taxInsuranceNorm' && isPositiveBadge(b0) && isNegativeSubStatBadge(b1)) {
      const taxNote = {
        en: `${b0} keeps fixed annual road-tax rules straightforward for this class.`,
        de: `${b0} sorgt für eine klare, planbare jährliche Grundsteuer-Einstufung.`,
        ru: `${b0} обеспечивает понятный и прозрачный базовый расчёт налога.`
      };
      strengths.push(taxNote[lang]);
    }
    return strengths;
  }
  const isPerf = statKey === 'accelerationOvertaking' || statKey === 'midRangeTorquePassing';
  const hpTag = hp && isPerf ? ` (${hp})` : '';
  if (isPositiveBadge(b0)) strengths.push(`${b0}${hpTag}.`);
  if (score >= 7.5 && isPositiveBadge(b1)) strengths.push(`${b1}.`);
  if (!strengths.length && (statKey === 'efficiencyFuel' || statKey === 'taxInsuranceNorm')) {
    strengths.push(AUTO_FUEL_NOTES[lang][fuel]);
  }
  return strengths;
}

function getSubStatBadges(subObj, lang) {
  if (!subObj || !subObj.badges) return [];
  return subObj.badges[lang] || [];
}

function extractCarPowertrainFlags(car, subObj) {
  const safeCar = car || {};
  const lang = currentLang;
  const badges = getSubStatBadges(subObj, lang);
  const b0 = badges[0] || '';
  const b1 = badges[1] || '';
  const fuel = safeCar.fuelType || 'petrol';
  const hp = safeCar.hp ? `${safeCar.hp} HP` : '';
  const engineBadge = safeCar.engineBadge || '';
  const ident = `${safeCar.id || ''} ${engineBadge} ${safeCar.shortTitle || ''}`;
  const isTurbo =
    /(turbo|tfsi|tsi|thp|ecoboost|kompressor|cdi|tdi|d-4d|d-cat|crdi|tdci|i-dtec|i-ctdi|mzr-cd|bi-turbo)/i.test(
      ident
    ) && !/\bNA\b/i.test(engineBadge);
  const trSub = safeCar.subStats ? safeCar.subStats.transmissionDriveline : null;
  const trBadgeEn = String(getSubStatBadges(trSub, 'en')[0] || '');
  const isAutoTrans = /(e-cvt|cvt|dsg|powershift|7g-tronic|5g-tronic|tiptronic|auto|\bat\b)/i.test(
    `${trBadgeEn} ${safeCar.id || ''}`
  );
  return { lang, b0, b1, fuel, hp, isTurbo, isAutoTrans };
}

function buildAutoSubStatDossier(car, statKey) {
  const subObj = car && car.subStats ? car.subStats[statKey] : null;
  if (!subObj) return null;

  const { lang, b0, b1, fuel, hp, isTurbo, isAutoTrans } = extractCarPowertrainFlags(car, subObj);
  const score = Number(subObj.score || 0);
  const headline = [b0, b1].filter(Boolean).join(' • ') || car.engineBadge || car.shortTitle;
  const strengths = buildAutoStrengthsList(statKey, score, b0, b1, hp, fuel);
  const watchouts = [];
  if (score >= 7.0 && b1 && isNegativeSubStatBadge(b1)) watchouts.push(`${b1}.`);

  const entry = getAutoStatGuidance(statKey, fuel, isAutoTrans, isTurbo);
  if (entry && score >= 7.0) watchouts.push(entry.w[lang]);
  const beforeYouBuy = entry ? entry.b[lang] : [];
  return { headline, strengths, watchouts, beforeYouBuy };
}

function buildLowScoreBadgeReason(prefix, b1, texts) {
  return {
    en: [`${prefix}${texts.en[0]}`, b1 ? `${b1}.` : texts.en[1]],
    de: [`${prefix}${texts.de[0]}`, b1 ? `${b1}.` : texts.de[1]],
    ru: [`${prefix}${texts.ru[0]}`, b1 ? `${b1}.` : texts.ru[1]]
  };
}

function buildLowScoreTaxReason(prefix, b0, b1, fuel) {
  const taxIsBadgeOnly = b0 && !isNegativeSubStatBadge(b0) && b1 && isNegativeSubStatBadge(b1);
  if (taxIsBadgeOnly) {
    return {
      en: [
        `${b1}: Steep insurance risk class and performance premiums push annual fixed ownership costs well above standard hatchbacks.`,
        'Younger drivers or urban postcodes face especially high annual comprehensive insurance quotes.'
      ],
      de: [
        `${b1}: Hohe Versicherungseinstufung und sportliche Tarife treiben die jährlichen Fixkosten deutlich über klassenübliche Modelle.`,
        'Besonders Fahranfänger oder Großstadt-Tarife führen zu spürbar höheren Jahresprämien.'
      ],
      ru: [
        `${b1}: Высокий коэффициент риска и спортивные тарифы заметно увеличивают ежегодную стоимость страховки.`,
        'Для молодых водителей и жителей крупных городов полисы обходятся особенно дорого.'
      ]
    };
  }
  const dieselEn = fuel === 'diesel' ? 'older Euro emissions restrictions, ' : '';
  const dieselDe = fuel === 'diesel' ? ', strengere Euro-Umweltzonenregeln' : '';
  const dieselRu = fuel === 'diesel' ? ', ограничения по эконормам Euro' : '';
  return buildLowScoreBadgeReason(prefix, b1, {
    en: [
      `Higher annual road tax, ${dieselEn}or steeper insurance premiums than smaller base engines.`,
      'Factor local CO2/displacement tax and insurance quotes into your budget.'
    ],
    de: [
      `Höhere jährliche Kfz-Steuer${dieselDe} oder teurere Versicherung als bei kleineren Basis-Motoren.`,
      'Steuer & Versicherung für diese Motorisierung vor dem Kauf konkret prüfen.'
    ],
    ru: [
      `Повышенный транспортный налог${dieselRu} или более дорогая страховка по сравнению с базовыми версиями.`,
      'Заранее проверьте локальные ставки налога и страховки.'
    ]
  });
}

function buildPayloadTowingReason(b0, b1) {
  const lead = (fallback, suffix) => (b0 ? `${b0} (${b1 || suffix})` : fallback);
  return {
    en: [
      `${lead('0 kg towing homologation', '0 kg towing')}: Not rated or strictly limited for trailer towing.`,
      'Modest payload capacity limits heavy cargo or multi-passenger holiday loads.'
    ],
    de: [
      `${lead('Keine Anhänger-Freigabe', '0 kg Anhängelast')}: Keine oder stark eingeschränkte Anhängelast ab Werk.`,
      'Begrenzte Zuladung schränkt schwere Transporte oder volle Urlaubsbeladung ein.'
    ],
    ru: [
      `${lead('Буксировка не разрешена', 'буксировка запрещена')}: Отсутствует или жёстко ограничена допустимая масса прицепа.`,
      'Скромная грузоподъёмность ограничивает перевозку тяжёлых грузов с пассажирами.'
    ]
  };
}

function buildAccelReason(b0, hp, isAutoTrans) {
  const hpTag = hp ? `${hp} ` : '';
  const metric = hp || b0;
  return {
    en: [
      `Modest ${hpTag}power-to-weight ratio (${b0 || 'relaxed pace'}) holds back highway acceleration and quick overtakes.`,
      isAutoTrans
        ? 'Needs sustained high engine revs and longer overtaking gaps when loaded or climbing grades.'
        : 'Requires downshifting and longer overtaking gaps when loaded or climbing grades.'
    ],
    de: [
      `Zurückhaltendes Leistungsgewicht (${metric || 'gemächliches Tempo'}) begrenzt den Sprint und zügige Überholmanöver.`,
      isAutoTrans
        ? 'Beladen oder bergauf sind hohe Drehzahlen und mehr Überholweg nötig.'
        : 'Beladen oder bergauf sind rechtzeitiges Herunterschalten und mehr Überholweg nötig.'
    ],
    ru: [
      `Скромная энерговооружённость (${metric || 'спокойная динамика'}) ограничивает разгон и быстрые обгоны на трассе.`,
      isAutoTrans
        ? 'При загрузке и на подъёмах требуются высокие обороты и больший запас дистанции.'
        : 'При загрузке и на подъёмах требуются пониженная передача и больший запас дистанции.'
    ]
  };
}

function buildTorqueReason(b0, isAutoTrans) {
  return {
    en: [
      `Low torque reserves in higher gears (${b0 || 'modest mid-range'}) mean sluggish in-gear roll-on acceleration.`,
      isAutoTrans
        ? 'Needs sustained high revs to keep pace on steep hills or motorway merges.'
        : 'Needs higher revs and frequent downshifting to keep pace on steep hills or motorway merges.'
    ],
    de: [
      `Geringes Drehmoment in hohen Gängen (${b0 || 'schmaler Durchzug'}) sorgt für zähe Elastizität.`,
      isAutoTrans
        ? 'Steigungen und Auffahrten verlangen spürbar höhere Drehzahlen.'
        : 'Steigungen und Auffahrten verlangen höhere Drehzahlen und häufiges Herunterschalten.'
    ],
    ru: [
      `Небольшой запас тяги на средних оборотах (${b0 || 'скромная эластичность'}) снижает отклик на высших передачах.`,
      isAutoTrans
        ? 'На подъёмах и при обгонах силовой установке требуются высокие обороты.'
        : 'На подъёмах и при обгонах мотор приходится активно крутить и переключаться вниз.'
    ]
  };
}

function buildLowScorePowertrainReason(statKey, b0, b1, hp, isAutoTrans) {
  if (statKey === 'payloadTowing') return buildPayloadTowingReason(b0, b1);
  if (statKey === 'accelerationOvertaking') return buildAccelReason(b0, hp, isAutoTrans);
  return buildTorqueReason(b0, isAutoTrans);
}

const STATIC_LOW_SCORE_TEXTS = {
  transmissionDriveline: {
    en: [
      'Higher-risk automatic/dual-clutch setup where missed fluid intervals lead to jerky shifts and costly mechatronic or clutch repairs.',
      'Always verify documented transmission oil changes before buying.'
    ],
    de: [
      'Empfindlichere Getriebebauart — überzogene Ölwechsel führen schnell zu Ruckeln sowie teuren Mechatronik- oder Kupplungsschäden.',
      'Lückenlose Getriebeöl-Rechnungen sind vor dem Kauf Pflicht.'
    ],
    ru: [
      'Требовательная трансмиссия — пропущенная замена масла ведёт к рывкам и дорогому ремонту мехатроника или сцепления.',
      'Перед покупкой обязательны чеки о своевременной смене масла.'
    ]
  },
  maintenanceRepairCosts: {
    en: [
      'Significantly higher wear-part and specialist repair costs than mainstream rivals in this class.',
      'Major scheduled services and specialized parts add notable annual ownership cost.'
    ],
    de: [
      'Deutlich höhere Verschleißteil- und Werkstattkosten als bei normalen Klassenrivalen.',
      'Spezifische Komponenten und größere Wartungen treiben die laufenden Kosten spürbar hoch.'
    ],
    ru: [
      'Заметно более дорогие расходники и сложный ремонт по сравнению с обычными конкурентами.',
      'Специфические узлы и плановые работы ощутимо увеличивают стоимость владения.'
    ]
  },
  rideNoiseComfort: {
    en: [
      'Performance-focused suspension tuning and large wheels transmit sharp urban bumps and road noise into the cabin.',
      'Long motorway trips feel noticeably firmer and louder than standard trims.'
    ],
    de: [
      'Straffe Sportabstimmung und große Felgen geben harte Stöße und Abrollgeräusche spürbar in den Innenraum weiter.',
      'Auf langen Autobahnetappen deutlich härter und lauter als Standardmodelle.'
    ],
    ru: [
      'Жёсткая спортивная настройка подвески и крупные шины передают тычки от ям и гул дороги в салон.',
      'На дальних трассах заметно жёстче и шумнее обычных версий.'
    ]
  }
};

function getLowScoreReasonEntry(statKey, b0, b1, hp, fuel, isAutoTrans) {
  const prefix = b0 ? `${b0}: ` : '';
  if (STATIC_LOW_SCORE_TEXTS[statKey]) {
    return buildLowScoreBadgeReason(prefix, b1, STATIC_LOW_SCORE_TEXTS[statKey]);
  }
  if (statKey === 'efficiencyFuel') {
    return {
      en: [
        `${prefix}Noticeably higher real-world fuel consumption than modern downsized or hybrid rivals.`,
        'Urban stop-and-go traffic and fast motorway cruising quickly push fuel bills into the 9–11+ L/100km range.'
      ],
      de: [
        `${prefix}Deutlich höherer Praxisverbrauch als bei modernen Spar- oder Hybridmodellen.`,
        'Stadtverkehr und zügiges Autobahntempo treiben den Verbrauch spürbar in Richtung 9–11+ L/100km.'
      ],
      ru: [
        `${prefix}Заметно более высокий реальный расход топлива по сравнению с экономичными конкурентами.`,
        'Пробки и быстрая езда по трассе легко поднимают расход до 9–11+ л/100 км.'
      ]
    };
  }
  if (statKey === 'taxInsuranceNorm') return buildLowScoreTaxReason(prefix, b0, b1, fuel);
  if (
    statKey === 'payloadTowing' ||
    statKey === 'accelerationOvertaking' ||
    statKey === 'midRangeTorquePassing'
  ) {
    return buildLowScorePowertrainReason(statKey, b0, b1, hp, isAutoTrans);
  }
  return null;
}

function buildAutoLowScoreReasons(car, statKey, subObj) {
  const { lang, b0, b1, fuel, hp, isAutoTrans } = extractCarPowertrainFlags(car, subObj);
  const entry = getLowScoreReasonEntry(statKey, b0, b1, hp, fuel, isAutoTrans);
  if (entry) return entry[lang];

  return buildLowScoreBadgeReason(b0 ? `${b0}: ` : '', b1, {
    en: [
      'Noticeably weaker in real-world capability or reliability than most rivals in this segment.',
      'Check this category closely before committing to purchase.'
    ],
    de: [
      'Im Alltag spürbar schwächer oder anfälliger als die meisten Konkurrenten dieser Klasse.',
      'Diesen Punkt vor dem Kauf besonders gründlich prüfen.'
    ],
    ru: [
      'Заметно уступает большинству конкурентов в классе по надёжности или характеристикам.',
      'Обязательно проверьте этот аспект особенно внимательно перед покупкой.'
    ]
  })[lang];
}

const BADGE_HEADLINE_STATS = new Set([
  'maintenanceRepairCosts',
  'transmissionDriveline',
  'payloadTowing',
  'depreciationResale',
  'rideNoiseComfort',
  'electronicsReliability',
  'handlingAgility',
  'brakingPerformance'
]);

function pickDossierVariant(car, subObj, statKey) {
  const lang = currentLang;
  const engDossier = subObj && subObj.dossier ? subObj.dossier[lang] : null;
  if (engDossier) return { resolved: engDossier, isEngine: true };

  const groupMap =
    car.dossierGroup && car.dossierGroups ? car.dossierGroups[car.dossierGroup] : null;
  const groupDossier = groupMap && groupMap[statKey] ? groupMap[statKey][lang] : null;
  if (groupDossier) return { resolved: groupDossier, isEngine: false };

  const sharedMap = car.sharedDossiers ? car.sharedDossiers[statKey] : null;
  const sharedDossier = sharedMap ? sharedMap[lang] : null;
  return { resolved: sharedDossier || null, isEngine: false };
}

function finalizeDossierResolution(resolved, car, subObj, statKey, isEngine) {
  let out = resolved;
  if (!isEngine && BADGE_HEADLINE_STATS.has(statKey)) {
    const badgeHeadline = getSubStatBadges(subObj, currentLang).filter(Boolean).join(' — ');
    if (badgeHeadline) out = { ...out, headline: badgeHeadline };
  }
  if (statKey === 'powertrainDurability' && out.highMileage) {
    return { ...out, highMileage: null };
  }
  if (statKey === 'maintenanceRepairCosts' && !out.highMileage) {
    const ptSub = car.subStats ? car.subStats.powertrainDurability : null;
    const ptDossier = ptSub && ptSub.dossier ? ptSub.dossier[currentLang] : null;
    if (ptDossier && ptDossier.highMileage) return { ...out, highMileage: ptDossier.highMileage };
  }
  return out;
}

function getSubStatDossier(car, statKey) {
  if (!car) return null;
  const hasFullDossiers = Boolean(car.sharedDossiers || car.dossierGroups);
  const subObj = car.subStats ? car.subStats[statKey] : null;
  const picked = pickDossierVariant(car, subObj, statKey);
  const resolved =
    picked.resolved || (hasFullDossiers ? buildAutoSubStatDossier(car, statKey) : null);
  if (!resolved) return null;
  return finalizeDossierResolution(resolved, car, subObj, statKey, picked.isEngine);
}
