// ============================================================================
// AUTO DUEL -- Shared Engine: bmw-2.0-n47-184
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'bmw-2.0-n47-184',
  definition: {
    engines: [
      {
        id: 'bmw-2.0-n47-184',
        fuelType: 'diesel',
        hp: 184,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@chain',
          peakTorque: '380 Nm @ 1,750 rpm',
          passingPunch: { en: 'Effortless · 380 Nm Mid-Range', de: 'Souverän · 380 Nm Durchzug', ru: 'Уверенная · 380 Н·м' }
        },
        subStats: {
          powertrainDurability: {
            score: 6.2,
            badges: { en: ['Check Rear Chain', 'Strong Core Block'], de: ['Hintere Kette prüfen', 'Robuster Grundblock'], ru: ['Проверь заднюю цепь', 'Крепкий блок'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 Turbo-Diesel (N47D20C)', de: '2.0L Reihenvierzylinder Turbodiesel (N47)', ru: '2.0L R4 турбодизель (N47D20C)' } },
                  { k: 'displacement', v: '1,995 cc' },
                  { k: 'output', v: { en: '135 kW (184 HP)', de: '135 kW (184 PS)', ru: '135 кВт (184 л.с.)' } }
                ],
                note: { en: 'Updated 184 HP N47C improves refinement, but rear timing chain wear remains the key inspection point.', de: 'Der überarbeitete 184-PS-N47C läuft kultivierter, die rückseitige Steuerkette bleibt aber der wichtigste Prüfpunkt.', ru: 'Обновлённый N47C (184 л.с.) тише, но задняя цепь ГРМ остаётся главным пунктом проверки.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Frugal 184 HP Diesel — Rear Timing Chain Is the Make-or-Break Item',
                strengths: [
                  'Core block, injectors, and turbo handle 300,000+ km comfortably on highway commutes.',
                  'Exceptional torque-to-fuel ratio unmatched by petrol rivals of the same era.'
                ],
                watchouts: [
                  'Rear-mounted timing chain sits against the firewall, requiring engine/gearbox removal if worn.',
                  'Short city drives rapidly clog the particulate filter and EGR cooler.'
                ],
                beforeYouBuy: [
                  'Listen dead cold near the rear of the engine bay for rhythmic metallic scraping or chain ticking.',
                  'Ask for invoices proving updated timing chain guides or 10–15k km oil-change intervals.',
                  'Check exhaust tailpipe for soot indicating a cracked or gutted particulate filter.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '12,000–15,000 km oil changes (halve factory interval)', cost: '€180–€250', ifIgnored: 'Accelerated timing chain guide wear', damageCost: '€1,800+' },
                  { tier: 'yellow', km: '60,000–110,000 km / 3–6 yrs', action: 'Fuel filter, glow plugs & harmonic balancer inspection', cost: '€240–€380', ifIgnored: 'Cold-start failures & shredded belt', damageCost: '€800–€1,500' },
                  { tier: 'orange', km: '110,000–150,000 km / 6–9 yrs', action: 'EGR valve cleaning & crankcase breather check', cost: '€220–€390', ifIgnored: 'Rough idle & intake soot buildup', damageCost: '€750–€1,300' },
                  { tier: 'red', km: '150,000–190,000 km / 8–12 yrs', action: 'Preventive timing chain kit (if any noise appears)', cost: '€1,500–€2,400', ifIgnored: 'Snapped chain destroying valves', damageCost: '€4,500–€6,500' },
                  { tier: 'orange', km: '180,000–220,000 km / 10–14 yrs', action: 'DPF ash cleaning & dual-mass flywheel / clutch', cost: '€1,100–€1,700', ifIgnored: 'Limp mode & heavy driveline vibration', damageCost: '€2,200+' },
                  { tier: 'red', km: '220,000–260,000+ km / 12–16 yrs', action: 'Turbo cartridge & high-pressure pump check', cost: '€950–€1,800', ifIgnored: 'Metal filings contaminating fuel system', damageCost: '€3,500–€5,000' }
                ]
              },
              de: {
                headline: 'Sparsamer 184-PS-Diesel — Hintere Steuerkette entscheidet über den Kauf',
                strengths: [
                  'Grundmotor, Injektoren und Lader schaffen auf Langstrecke problemlos 300.000+ km.',
                  'Starkes Verhältnis aus 380 Nm Durchzug und niedrigem Autobahnverbrauch.'
                ],
                watchouts: [
                  'Steuerkette sitzt spritzwandseitig — ein Wechsel erfordert den Ausbau von Motor oder Getriebe.',
                  'Viel Stadtverkehr setzt Partikelfilter (DPF) und AGR-System schnell zu.'
                ],
                beforeYouBuy: [
                  'Motor absolut kalt starten und hinten am Block auf metallisches Schaben oder Tickern hören.',
                  'Rechnungen für einen Steuerkettenwechsel oder verkürzte 15.000-km-Ölwechsel verlangen.',
                  'Endrohr auf schwarzen Ruß prüfen (Hinweis auf defekten oder entfernten DPF).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Ölwechsel alle 12–15 Tkm (Werksintervall halbieren)', cost: '180–250 €', ifIgnored: 'Schnellerer Ketten- & Spannerverschleiß', damageCost: '1.800 €+' },
                  { tier: 'yellow', km: '60.000–110.000 km / 3–6 J.', action: 'Kraftstofffilter, Glühkerzen & Schwingungsdämpfer', cost: '240–380 €', ifIgnored: 'Kaltstartprobleme & Riemenriss', damageCost: '800–1.500 €' },
                  { tier: 'orange', km: '110.000–150.000 km / 6–9 J.', action: 'AGR-Ventil reinigen & Kurbelgehäuseentlüftung', cost: '220–390 €', ifIgnored: 'Unrunder Lauf & starke Verkokung', damageCost: '750–1.300 €' },
                  { tier: 'red', km: '150.000–190.000 km / 8–12 J.', action: 'Steuerketten-Satz vorsorglich bei Geräuschen', cost: '1.500–2.400 €', ifIgnored: 'Kettenriss mit Motorschaden', damageCost: '4.500–6.500 €' },
                  { tier: 'orange', km: '180.000–220.000 km / 10–14 J.', action: 'DPF-Reinigung sowie Kupplung & ZMS', cost: '1.100–1.700 €', ifIgnored: 'Notlauf & starke Vibrationen', damageCost: '2.200 €+' },
                  { tier: 'red', km: '220.000–260.000+ km / 12–16 J.', action: 'Turbolader & Hochdruckpumpe prüfen', cost: '950–1.800 €', ifIgnored: 'Späne im gesamten Kraftstoffsystem', damageCost: '3.500–5.000 €' }
                ]
              },
              ru: {
                headline: 'Экономичный дизель 184 л.с. — всё решает состояние задней цепи ГРМ',
                strengths: [
                  'Блок, форсунки и турбина легко проходят 300 000+ км в трассовом режиме.',
                  'Выдающийся баланс тяги 380 Н·м и низкого расхода на трассе.'
                ],
                watchouts: [
                  'Цепь ГРМ расположена у моторного щита — замена требует снятия мотора или КПП.',
                  'Короткие городские поездки быстро забивают DPF и клапан EGR.'
                ],
                beforeYouBuy: [
                  'Запустите полностью холодный мотор и послушайте у моторного щита, нет ли шарканья цепи.',
                  'Запросите заказ-наряды на замену цепи или частые замены масла (10–15 тыс. км).',
                  'Проверьте выхлопную трубу на чёрную сажу (признак проблем с DPF).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Замена масла каждые 12–15 тыс. км', cost: '€180–250', ifIgnored: 'Ускоренный износ цепи ГРМ', damageCost: '€1 800+' },
                  { tier: 'yellow', km: '60–110 тыс. км / 3–6 лет', action: 'Топливный фильтр, свечи накала и демпфер коленвала', cost: '€240–380', ifIgnored: 'Тяжёлый пуск и обрыв ремня', damageCost: '€800–1 500' },
                  { tier: 'orange', km: '110–150 тыс. км / 6–9 лет', action: 'Чистка EGR и проверка вентиляции картера', cost: '€220–390', ifIgnored: 'Нагар во впуске и потеря тяги', damageCost: '€750–1 300' },
                  { tier: 'red', km: '150–190 тыс. км / 8–12 лет', action: 'Превентивная замена комплекта цепей ГРМ', cost: '€1 500–2 400', ifIgnored: 'Обрыв цепи и гибель клапанов', damageCost: '€4 500–6 500' },
                  { tier: 'orange', km: '180–220 тыс. км / 10–14 лет', action: 'Чистка сажевого фильтра (DPF) и замена сцепления/ДММ', cost: '€1 100–1 700', ifIgnored: 'Аварийный режим и вибрации', damageCost: '€2 200+' },
                  { tier: 'red', km: '220–260+ тыс. км / 12–16 лет', action: 'Ревизия турбины и проверка ТНВД', cost: '€950–1 800', ifIgnored: 'Стружка в топливной системе', damageCost: '€3 500–5 000' }
                ]
              }
            }
          },
          midRangeTorquePassing: { score: 8.9, badges: { en: ['380 Nm @ 1,750', 'Strong Highway'], de: ['380 Nm ab 1.750', 'Starker Durchzug'], ru: ['380 Н·м с 1 750', 'Мощный обгон'] } }
        }
      }
    ]
  }
});
