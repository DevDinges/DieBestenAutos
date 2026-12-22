// ============================================================================
// AUTO DUEL -- Shared Engine: vag-2.0-tdi-190
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'vag-2.0-tdi-190',
  definition: {
    engines: [
      {
        id: 'vag-2.0-tdi-190',
        fuelType: 'diesel',
        hp: 190,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          peakTorque: '400 Nm @ 1,900 rpm',
          passingPunch: { en: 'Effortless · Strong 400 Nm Pull', de: 'Souverän · Satte 400 Nm', ru: 'Уверенный · Мощные 400 Н·м' }
        },
        subStats: {
          powertrainDurability: {
            score: 7.7,
            badges: { en: ['Proven 190 EA288', 'Watch SCR & EGR'], de: ['Starker 190 EA288', 'SCR & AGR prüfen'], ru: ['Крепкий 190 EA288', 'SCR и EGR'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TDI EA288 (190 HP)', de: '2.0 TDI EA288 (190 PS)', ru: '2.0 TDI EA288 (190 л.с.)' } },
                  { k: 'engineCode', v: 'DDAA / DFCA / DFHA · 1,968 cc' },
                  { k: 'output', v: { en: '140 kW (190 HP)', de: '140 kW (190 PS)', ru: '140 кВт (190 л.с.)' } }
                ],
                note: { en: 'Upgraded 190 HP EA288 diesel combines 400 Nm overtaking pull with proven belt-driven durability.', de: 'Der 190-PS-EA288 kombiniert 400 Nm Überholkraft mit langlebiger Zahnriemen-Technik.', ru: 'Версия EA288 на 190 л.с. сочетает тягу 400 Н·м и надёжный ременной привод ГРМ.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'High-Output 2.0 TDI 190 — Strong Autobahn Benchmark Diesel',
                strengths: ['400 Nm of torque and a robust cast-iron block deliver effortless 250,000+ km motorway longevity.'],
                watchouts: ['AdBlue NOx sensors, EGR cooler soot buildup, and switchable water-pump sleeve faults.'],
                beforeYouBuy: [
                  'Verify clean coolant level and check whether the timing belt + water pump were replaced near 180–210k km.',
                  'Confirm no AdBlue warning countdowns or stored SCR heater/sensor faults.',
                  'Listen at cold idle for dual-mass flywheel clatter and test smooth DSG shifts.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '5W-30 oil every 15k km & annual fuel filter check', cost: '€210–€290', ifIgnored: 'Diluted oil & turbo wear', damageCost: '€1,200+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Wet DSG oil & filter + fuel filter service', cost: '€450–€620', ifIgnored: 'Harsh shifts & injector stress', damageCost: '€1,400–€2,200' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'AdBlue NOx sensor / heater or EGR cleaning', cost: '€580–€1,050', ifIgnored: 'AdBlue no-start countdown or limp mode', damageCost: '€1,600+' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Dual-mass flywheel (DMF) & front bushes', cost: '€1,150–€1,650', ifIgnored: 'Driveline vibration & tyre wear', damageCost: '€2,200+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Timing belt kit + switchable water pump', cost: '€690–€990', ifIgnored: 'Belt snap or overheating', damageCost: '€3,200–€4,800' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'DPF cleaning/replacement & turbo inspection', cost: '€1,150–€1,950', ifIgnored: 'High back-pressure & turbo failure', damageCost: '€2,900+' }
                ]
              },
              de: {
                headline: 'Starker 2.0 TDI 190 — Souveräner Langstrecken-Diesel',
                strengths: ['400 Nm und ein robuster Graugussblock sorgen für souveräne 250.000+ km auf Langstrecken.'],
                watchouts: ['AdBlue-NOx-Sensoren, verkokter AGR-Kühler und klemmende schaltbare Wasserpumpe.'],
                beforeYouBuy: [
                  'Kühlmittel prüfen und Zahnriemen- samt Wasserpumpenwechsel nahe 180–210 Tkm belegen lassen.',
                  'Sicherstellen, dass keine AdBlue-Restreichweiten- oder SCR-Fehlermeldungen vorliegen.',
                  'Im Kaltlauf auf ZMS-Klappern achten und geschmeidige DSG-Gangwechsel testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: '5W-30-Ölwechsel alle 15 Tkm & Filtercheck', cost: '210–290 €', ifIgnored: 'Ölverdünnung & Turboverschleiß', damageCost: '1.200 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Nass-DSG-Ölservice & Kraftstofffilter', cost: '450–620 €', ifIgnored: 'Schaltstöße & Injektor-Last', damageCost: '1.400–2.200 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'AdBlue-NOx-Sensor oder AGR-Kühler reinigen', cost: '580–1.050 €', ifIgnored: 'Startblockade oder Notlauf', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Zweimassenschwungrad (ZMS) & Querlenker', cost: '1.150–1.650 €', ifIgnored: 'Vibrationen & Reifenabrieb', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Zahnriemensatz + schaltbare Wasserpumpe', cost: '690–990 €', ifIgnored: 'Riemenriss oder Überhitzung', damageCost: '3.200–4.800 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'DPF-Reinigung & Turbolader-Prüfung', cost: '1.150–1.950 €', ifIgnored: 'Gegendruck & Turboschaden', damageCost: '2.900 €+' }
                ]
              },
              ru: {
                headline: 'Мощный 2.0 TDI 190 — эталонный дизель для трассы',
                strengths: ['Тяга 400 Н·м и чугунный блок обеспечивают лёгкий пробег за 250 000 км на трассе.'],
                watchouts: ['Датчики NOx системы AdBlue, закоксовывание EGR и клин шторки помпы.'],
                beforeYouBuy: [
                  'Проверьте чистоту антифриза и чеки замены ремня ГРМ с помпой к 180–210 тыс. км.',
                  'Убедитесь в отсутствии ошибок AdBlue и предупреждений о блокировке запуска.',
                  'Послушайте двухмассовый маховик на холодную и проверьте мягкость DSG.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло 5W-30 каждые 15 тыс. км и фильтр', cost: '€210–290', ifIgnored: 'Разжижение масла и износ турбины', damageCost: '€1 200+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло мокрого DSG и топливный фильтр', cost: '€450–620', ifIgnored: 'Толчки и нагрузка на форсунки', damageCost: '€1 400–2 200' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Датчик NOx AdBlue или чистка EGR', cost: '€580–1 050', ifIgnored: 'Блокировка запуска или аварийный режим', damageCost: '€1 600+' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Маховик ДММ и передние рычаги', cost: '€1 150–1 650', ifIgnored: 'Вибрации и износ шин', damageCost: '€2 200+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Комплект ремня ГРМ и водяной насос', cost: '€690–990', ifIgnored: 'Обрыв ремня или перегрев', damageCost: '€3 200–4 800' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Чистка DPF и ревизия турбокомпрессора', cost: '€1 150–1 950', ifIgnored: 'Противодавление и износ турбины', damageCost: '€2 900+' }
                ]
              }
            }
          },
          midRangeTorquePassing: { score: 9.2, badges: { en: ['400 Nm @ 1,900', 'Strong Pass'], de: ['400 Nm ab 1.900', 'Starker Durchzug'], ru: ['400 Н·м с 1 900', 'Уверенный обгон'] } }
        }
      }
    ]
  }
});
