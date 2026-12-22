// ============================================================================
// AUTO DUEL -- Shared Engine: bmw-2.0-n47-143
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'bmw-2.0-n47-143',
  definition: {
    engines: [
      {
        id: 'bmw-2.0-n47-143',
        fuelType: 'diesel',
        hp: 143,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@chain',
          peakTorque: '320 Nm @ 1,750 rpm',
          passingPunch: { en: 'Strong · 320 Nm Effortless Cruise', de: 'Kräftig · 320 Nm Reisetempo', ru: 'Уверенная · 320 Н·м' }
        },
        subStats: {
          powertrainDurability: {
            score: 5.9,
            badges: { en: ['Check Rear Chain', 'Broad Parts Supply'], de: ['Hintere Kette prüfen', 'Großer Teilemarkt'], ru: ['Проверь заднюю цепь', 'Много запчастей'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 Turbo-Diesel (N47D20)', de: '2.0L Reihenvierzylinder Turbodiesel (N47)', ru: '2.0L R4 турбодизель (N47D20)' } },
                  { k: 'displacement', v: '1,995 cc' },
                  { k: 'output', v: { en: '105 kW (143 HP)', de: '105 kW (143 PS)', ru: '105 кВт (143 л.с.)' } }
                ],
                note: { en: 'Massive EU fleet bestseller — prioritize post-2010 cars or verified timing chain replacement.', de: 'Riesiger Flotten-Bestseller — bevorzugt ab 2010 oder mit belegtem Kettenwechsel kaufen.', ru: 'Популярнейший корпоративный мотор — выбирайте выпуск от 2010 года или с заменённой цепью.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Frugal 143 HP Diesel — Verify Rear Timing Chain First',
                strengths: ['320 Nm hits the daily-driver sweet spot with near-5.0 L/100km economy.', 'Excellent parts availability and strong core durability once chain is done.'],
                watchouts: ['Firewall-side N47 timing chain wear affects 2007–2009 builds most sharply.', 'DPF and EGR clog rapidly on urban short-hop schedules.'],
                beforeYouBuy: [
                  'Listen dead cold at the rear of the block for metallic chain scraping.',
                  'Request invoices confirming updated timing chain guides or 12–15k km oil changes.',
                  'Check exhaust tip for soot indicating particulate filter failure.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '12–15k km oil changes', cost: '€180–€245', ifIgnored: 'Accelerated chain wear', damageCost: '€1,800+' },
                  { tier: 'yellow', km: '60,000–110,000 km / 3–6 yrs', action: 'Fuel filter, glow plugs & pulley check', cost: '€240–€370', ifIgnored: 'Cold-start failures & belt risk', damageCost: '€800+' },
                  { tier: 'orange', km: '110,000–150,000 km / 6–9 yrs', action: 'EGR cleaning & crankcase breather', cost: '€220–€390', ifIgnored: 'Soot buildup & limp mode', damageCost: '€750+' },
                  { tier: 'red', km: '140,000–185,000 km / 8–12 yrs', action: 'Preventive timing chain kit if noisy', cost: '€1,500–€2,400', ifIgnored: 'Snapped chain wrecks valves', damageCost: '€4,500–€6,500' },
                  { tier: 'orange', km: '180,000–220,000 km / 10–14 yrs', action: 'DPF cleaning & clutch/DMF kit', cost: '€1,100–€1,700', ifIgnored: 'Heavy vibration & limp mode', damageCost: '€2,200+' },
                  { tier: 'red', km: '220,000–265,000+ km / 12–16 yrs', action: 'Turbo cartridge & HPFP inspection', cost: '€950–€1,800', ifIgnored: 'Metal filings in fuel rail', damageCost: '€3,500+' }
                ]
              },
              de: {
                headline: 'Sparsamer 143-PS-Diesel — Zuerst die hintere N47-Kette prüfen',
                strengths: ['320 Nm treffen den Alltags-Sweet-Spot bei rund 5,0–5,5 L/100km.', 'Sehr große Teileversorgung und langlebiger Kern nach Kettenwechsel.'],
                watchouts: ['Spritzwandseitige N47-Steuerkette trifft Baujahre 2007–2009 besonders oft.', 'DPF und AGR leiden stark unter Kurzstrecke.'],
                beforeYouBuy: [
                  'Absolut kalt starten und hinten am Block auf metallisches Schaben hören.',
                  'Belege für Steuerketten-Tausch oder 15.000-km-Ölwechsel verlangen.',
                  'Auspuffendrohr auf schwarzen Ruß prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 12–15 Tkm', cost: '180–245 €', ifIgnored: 'Schnellerer Kettenverschleiß', damageCost: '1.800 €+' },
                  { tier: 'yellow', km: '60.000–110.000 km / 3–6 J.', action: 'Kraftstofffilter & Glühkerzen', cost: '240–370 €', ifIgnored: 'Kaltstartprobleme', damageCost: '800 €+' },
                  { tier: 'orange', km: '110.000–150.000 km / 6–9 J.', action: 'AGR reinigen & Entlüftung prüfen', cost: '220–390 €', ifIgnored: 'Verkokung & Notlauf', damageCost: '750 €+' },
                  { tier: 'red', km: '140.000–185.000 km / 8–12 J.', action: 'Steuerketten-Satz vorsorglich bei Geräusch', cost: '1.500–2.400 €', ifIgnored: 'Kettenriss / Motorschaden', damageCost: '4.500–6.500 €' },
                  { tier: 'orange', km: '180.000–220.000 km / 10–14 J.', action: 'DPF-Reinigung & Kupplung/ZMS', cost: '1.100–1.700 €', ifIgnored: 'Vibrationen & Notlauf', damageCost: '2.200 €+' },
                  { tier: 'red', km: '220.000–265.000+ km / 12–16 J.', action: 'Turbo & Hochdruckpumpe prüfen', cost: '950–1.800 €', ifIgnored: 'Späne im Kraftstoffsystem', damageCost: '3.500 €+' }
                ]
              },
              ru: {
                headline: 'Экономичный дизель 143 л.с. — сначала проверьте заднюю цепь N47',
                strengths: ['320 Н·м идеально подходят на каждый день при расходе ~5,0–5,5 л.', 'Огромный выбор запчастей и крепкий блок после замены цепи.'],
                watchouts: ['Задняя цепь ГРМ особенно часто беспокоит машины 2007–2009 гг.', 'Городские пробки быстро забивают DPF и EGR.'],
                beforeYouBuy: [
                  'Запустите холодный мотор и послушайте у моторного щита шум цепи.',
                  'Спросите чеки на замену цепи или интервалы масла 12–15 тыс. км.',
                  'Проверьте чистоту выхлопной трубы (DPF).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло каждые 12–15 тыс. км', cost: '€180–245', ifIgnored: 'Износ цепи ГРМ', damageCost: '€1 800+' },
                  { tier: 'yellow', km: '60–110 тыс. км / 3–6 лет', action: 'Топливный фильтр и свечи накала', cost: '€240–370', ifIgnored: 'Тяжёлый старт', damageCost: '€800+' },
                  { tier: 'orange', km: '110–150 тыс. км / 6–9 лет', action: 'Чистка EGR и вентиляция картера', cost: '€220–390', ifIgnored: 'Нагар во впуске', damageCost: '€750+' },
                  { tier: 'red', km: '140–185 тыс. км / 8–12 лет', action: 'Комплект задних цепей ГРМ', cost: '€1 500–2 400', ifIgnored: 'Обрыв цепи', damageCost: '€4 500–6 500' },
                  { tier: 'orange', km: '180–220 тыс. км / 10–14 лет', action: 'Чистка DPF и сцепление/ДММ', cost: '€1 100–1 700', ifIgnored: 'Вибрации / авар. режим', damageCost: '€2 200+' },
                  { tier: 'red', km: '220–265+ тыс. км / 12–16 лет', action: 'Ревизия турбины и ТНВД', cost: '€950–1 800', ifIgnored: 'Стружка в системе', damageCost: '€3 500+' }
                ]
              }
            }
          },
          midRangeTorquePassing: { score: 7.9, badges: { en: ['320 Nm @ 1,750', 'Strong Cruise'], de: ['320 Nm ab 1.750', 'Kräftiger Zug'], ru: ['320 Н·м с 1 750', 'Уверенная тяга'] } }
        }
      }
    ]
  }
});
