// ============================================================================
// AUTO DUEL -- Shared Engine: bmw-2.0-b47-190
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'bmw-2.0-b47-190',
  definition: {
    engines: [
      {
        id: 'bmw-2.0-b47-190',
        fuelType: 'diesel',
        hp: 190,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@chain',
          peakTorque: '400 Nm @ 1,750 rpm',
          passingPunch: { en: 'Effortless · 400 Nm Sweet Spot', de: 'Souverän · 400 Nm Sweet-Spot', ru: 'Уверенная · 400 Н·м' }
        },
        subStats: {
          powertrainDurability: {
            score: 7.9,
            badges: { en: ['B47 Modular Block', '400 Nm · Euro 6'], de: ['B47-Block', '400 Nm · Euro 6'], ru: ['Блок B47', '400 Н·м · Euro 6'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 Turbo-Diesel (B47D20A)', de: '2.0L Reihenvierzylinder Turbodiesel (B47)', ru: '2.0L R4 турбодизель (B47D20A)' } },
                  { k: 'displacement', v: '1,995 cc' },
                  { k: 'output', v: { en: '140 kW (190 HP)', de: '140 kW (190 PS)', ru: '140 кВт (190 л.с.)' } }
                ],
                note: { en: 'Benchmark 2.0L Euro 6 turbo-diesel — strong 400 Nm pull and dramatically improved timing chain durability over the older N47.', de: 'Maßstab bei den 2.0L-Euro-6-Dieseln — starke 400 Nm Durchzug und deutlich haltbarere Steuerkette als beim alten N47.', ru: 'Эталонный 2.0L дизель Euro 6 — мощные 400 Н·м и гораздо более надёжная цепь ГРМ, чем у N47.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Modern 190 HP B47 Diesel — Quieter, Cleaner & Far Tougher Than N47',
                strengths: [
                  'Redesigned B47 modular block largely resolves the older N47 timing chain anxiety.',
                  'Smooth Euro 6 compliance with effortless 400 Nm torque and long highway tank range.'
                ],
                watchouts: [
                  'Verify completion of the manufacturer EGR cooler safety recall to prevent coolant leaks or intake soot.',
                  'Intake manifold swirl-flap soot buildup appears on city-only cars past 130,000 km.'
                ],
                beforeYouBuy: [
                  'Verify the manufacturer EGR cooler recall invoice is stamped complete.',
                  'Inspect the exhaust tip for clean metal (no black soot) confirming a healthy DPF.',
                  'Listen dead cold for smooth timing chain operation and check 12–15k km oil-change history.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '12–15k km oil changes & fuel filter', cost: '€195–€280', ifIgnored: 'Earlier turbo & chain wear', damageCost: '€1,600+' },
                  { tier: 'yellow', km: '60,000–110,000 km / 3–6 yrs', action: 'Gearbox fluid service & brake fluid', cost: '€280–€650', ifIgnored: 'Harsh shifts / valve wear', damageCost: '€1,800+' },
                  { tier: 'orange', km: '110,000–155,000 km / 6–9 yrs', action: 'EGR cooler check & intake cleaning', cost: '€420–€780', ifIgnored: 'Soot buildup & limp mode', damageCost: '€1,600+' },
                  { tier: 'orange', km: '150,000–195,000 km / 8–12 yrs', action: 'Crank pulley damper & glow plugs', cost: '€480–€760', ifIgnored: 'Thrown serpentine belt', damageCost: '€1,300+' },
                  { tier: 'orange', km: '190,000–240,000 km / 10–14 yrs', action: 'DPF ash cleaning & NOx/boost sensors', cost: '€650–€1,150', ifIgnored: 'Exhaust backpressure wears turbo', damageCost: '€2,400+' },
                  { tier: 'red', km: '235,000–300,000+ km / 13–16 yrs', action: 'Timing chain & injector flow inspection', cost: '€1,550–€2,350', ifIgnored: 'Chain skip / fuel failure', damageCost: '€4,500+' }
                ]
              },
              de: {
                headline: 'Moderner 190-PS-B47-Diesel — Leiser, sauberer & haltbarer als der N47',
                strengths: [
                  'Neu konstruierter B47-Block entschärft das bekannte N47-Steuerkettenrisiko deutlich.',
                  'Euro-6-Norm kombiniert mit mühelosen 400 Nm Durchzug und großer Langstreckenreichweite.'
                ],
                watchouts: [
                  'Erledigten Rückruf für den AGR-Kühler unbedingt schriftlich prüfen.',
                  'Ansaugbrücke verkokt bei viel Kurzstrecke ab ca. 130.000 km.'
                ],
                beforeYouBuy: [
                  'Nachweis über den getauschten AGR-Kühler (Rückruf) kontrollieren.',
                  'Auspuffendrohr auf blankes Metall (ohne Ruß) für intakten DPF prüfen.',
                  'Absolut kalt starten und auf ruhigen Kettenlauf sowie 12–15 Tkm-Ölwechsel achten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 12–15 Tkm & Kraftstofffilter', cost: '195–280 €', ifIgnored: 'Früherer Turbo-/Kettenverschleiß', damageCost: '1.600 €+' },
                  { tier: 'yellow', km: '60.000–110.000 km / 3–6 J.', action: 'Getriebeöl-Service & Bremsflüssigkeit', cost: '280–650 €', ifIgnored: 'Schaltstöße / Verschleiß', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '110.000–155.000 km / 6–9 J.', action: 'AGR-Kühler-Check & Ansaugung reinigen', cost: '420–780 €', ifIgnored: 'Verkokung & Notlauf', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '150.000–195.000 km / 8–12 J.', action: 'Schwingungsdämpfer & Glühkerzen', cost: '480–760 €', ifIgnored: 'Riemenriss', damageCost: '1.300 €+' },
                  { tier: 'orange', km: '190.000–240.000 km / 10–14 J.', action: 'DPF-Reinigung & Ladedrucksensoren', cost: '650–1.150 €', ifIgnored: 'Gegendruck schadet Turbo', damageCost: '2.400 €+' },
                  { tier: 'red', km: '235.000–300.000+ km / 13–16 J.', action: 'Steuerkette & Injektor-Prüfung', cost: '1.550–2.350 €', ifIgnored: 'Ketten-/Einspritzschaden', damageCost: '4.500 €+' }
                ]
              },
              ru: {
                headline: 'Современный дизель B47 (190 л.с.) — тише, чище и крепче N47',
                strengths: [
                  'Новый блок B47 в значительной степени решил проблему задней цепи N47.',
                  'Экологичный Euro 6, уверенные 400 Н·м и отличный запас хода на трассе.'
                ],
                watchouts: [
                  'Обязательно проверьте выполнение отзывной кампании по охладителю EGR.',
                  'Впускной коллектор зарастает сажей на городских авто к 130 тыс. км.'
                ],
                beforeYouBuy: [
                  'Убедитесь по документам, что охладитель EGR заменён по отзыву.',
                  'Осмотрите выхлопную трубу — отсутствие сажи говорит о живом DPF.',
                  'Проверьте тишину цепи на холодном пуске и историю частых замен масла (12–15 тыс. км).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло 12–15 тыс. км и топливный фильтр', cost: '€195–280', ifIgnored: 'Ускоренный износ турбины', damageCost: '€1 600+' },
                  { tier: 'yellow', km: '60–110 тыс. км / 3–6 лет', action: 'Обслуживание масла КПП и тормозной', cost: '€280–650', ifIgnored: 'Толчки и износ КПП', damageCost: '€1 800+' },
                  { tier: 'orange', km: '110–155 тыс. км / 6–9 лет', action: 'Охладитель EGR и чистка впуска', cost: '€420–780', ifIgnored: 'Нагар и аварийный режим', damageCost: '€1 600+' },
                  { tier: 'orange', km: '150–195 тыс. км / 8–12 лет', action: 'Демпфер коленвала и свечи накала', cost: '€480–760', ifIgnored: 'Обрыв приводного ремня', damageCost: '€1 300+' },
                  { tier: 'orange', km: '190–240 тыс. км / 10–14 лет', action: 'Чистка DPF и датчики наддува', cost: '€650–1 150', ifIgnored: 'Износ турбины от давления', damageCost: '€2 400+' },
                  { tier: 'red', km: '235–300+ тыс. км / 13–16 лет', action: 'Проверка цепи ГРМ и форсунок', cost: '€1 550–2 350', ifIgnored: 'Обрыв цепи / топливная', damageCost: '€4 500+' }
                ]
              }
            }
          },
          midRangeTorquePassing: { score: 9.2, badges: { en: ['400 Nm', '400 Nm Sweet Spot'], de: ['400 Nm', '400 Nm Sweet-Spot'], ru: ['400 Н·м', '400 Н·м'] } }
        }
      }
    ]
  }
});
