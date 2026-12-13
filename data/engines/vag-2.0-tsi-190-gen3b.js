// ============================================================================
// AUTO DUEL -- Shared Engine: vag-2.0-tsi-190-gen3b
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'vag-2.0-tsi-190-gen3b',
  definition: {
    engines: [
      {
        id: 'vag-2.0-tsi-190-gen3b',
        fuelType: 'petrol',
        hp: 190,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@dualInj',
          timingDrive: '@chain',
          peakTorque: '320 Nm @ 1,500 rpm',
          passingPunch: {
            en: 'Swift 320 Nm · Effortless Pull',
            de: 'Starke 320 Nm · Souveräner Durchzug',
            ru: 'Мощные 320 Н·м · Уверенный подхват'
          }
        },
        subStats: {
          powertrainDurability: {
            score: 7.8,
            badges: {
              en: ['EA888 Gen3B Chain', 'Watch Water Pump Housing'],
              de: ['EA888 Gen3B Kette', 'Wasserpumpen-Gehäuse prüfen'],
              ru: ['Цепной EA888 Gen3B', 'Проверить корпус помпы']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '2.0 TSI / TFSI (190) EA888 Gen3B',
                      de: '2.0 TSI / TFSI (190) EA888 Gen3B',
                      ru: '2.0 TSI / TFSI (190) EA888 Gen3B'
                    }
                  },
                  { k: 'engineCode', v: 'DKZA (EA888 Gen3B) · 1,984 cc' },
                  {
                    k: 'output',
                    v: { en: '140 kW (190 HP)', de: '140 kW (190 PS)', ru: '140 кВт (190 л.с.)' }
                  }
                ],
                note: {
                  en: 'Miller-B-cycle 190 HP EA888 Gen3B combines crisp 320 Nm pull with clean Euro 6d-TEMP OPF emissions and low motorway fuel burn.',
                  de: 'Miller-B-Zyklus (190 PS, EA888 Gen3B) verbindet kräftige 320 Nm mit sauberer Euro-6d-TEMP-Norm inkl. OPF und geringem Reiseverbrauch.',
                  ru: '190-сильный EA888 Gen3B с циклом Миллера-B сочетает тягу 320 Н·м, чистые нормы Euro 6d-TEMP (OPF) и экономичность на трассе.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Mature MQB 2.0 EA888 Gen3B — Strong Internals, Check Water Pump Housing',
                strengths: [
                  'Refined B-cycle combustion eliminates early EA888 piston-ring oil consumption.',
                  'Effortless 320 Nm mid-range while remaining quiet and frugal on the motorway.',
                  'Capable of 240,000–280,000+ km with timely 10,000–15,000 km oil changes.'
                ],
                watchouts: [
                  'Plastic water-pump / thermostat housing seepage remains a common 80,000–140,000 km item.',
                  'OPF particulate filter prefers regular warm motorway runs over exclusively short trips.'
                ],
                beforeYouBuy: [
                  'Inspect underbonnet for dried pink coolant crust around thermostat and water-pump housing.',
                  'Check full service history with 10,000–15,000 km oil changes.',
                  'Listen to a stone-cold start for steady idle and zero metallic timing-chain rattle.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50,000 km / 3–4 yrs',
                    action: 'Strict 10,000–12,000 km full-synthetic oil changes & spark plugs',
                    cost: '€150–€230',
                    ifIgnored: 'Extended oil intervals accelerate timing chain and turbo wear',
                    damageCost: '€1,300–€2,400'
                  },
                  {
                    tier: 'yellow',
                    km: '60,000–90,000 km / 5–7 yrs',
                    action: 'Inspect plastic coolant pump housing, hoses & PCV valve diaphragm',
                    cost: '€280–€480',
                    ifIgnored: 'Cracked plastic cooling parts cause sudden overheating',
                    damageCost: '€1,000–€2,000'
                  },
                  {
                    tier: 'orange',
                    km: '120,000–160,000 km / 8–10 yrs',
                    action: 'Intake valve inspection & turbo wastegate actuator check',
                    cost: '€380–€750',
                    ifIgnored: 'Carbon buildup causes misfires; seized wastegate cuts boost',
                    damageCost: '€1,100–€1,900'
                  },
                  {
                    tier: 'orange',
                    km: '150,000–200,000 km / 6–9 yrs',
                    action: 'Timing chain stretch & tensioner check — full chain & guide rail kit',
                    cost: '€850–€1,450',
                    ifIgnored: 'Jumped timing chain bends valves and wrecks top end',
                    damageCost: '€2,800–€4,800'
                  },
                  {
                    tier: 'red',
                    km: '160,000–200,000 km / 10–12 yrs',
                    action: 'Transmission service, OPF pressure check & seal inspection',
                    cost: '€800–€1,600',
                    ifIgnored: 'Oil leaks or exhaust backpressure damage catalytic assembly',
                    damageCost: '€2,200–€3,800'
                  },
                  {
                    tier: 'red',
                    km: '200,000–250,000 km / 12+ yrs',
                    action: 'Refresh suspension wishbones, dampers, wheel bearings & engine mounts',
                    cost: '€800–€1,400',
                    ifIgnored: 'Clunking front axle and uneven tyre wear',
                    damageCost: '€1,400–€2,200'
                  }
                ]
              },
              de: {
                headline: 'Ausgereifter EA888 Gen3B (190 PS) — Solider Block, Wasserpumpe prüfen',
                strengths: [
                  'Überarbeiteter B-Zyklus beendet die alten Kolbenring-Ölprobleme.',
                  'Souveräne 320 Nm bei ruhiger und sparsamer Autobahn-Abstimmung.',
                  'Erreicht bei Ölwechseln alle 10.000–15.000 km rund 240.000–280.000+ km.'
                ],
                watchouts: [
                  'Undichtigkeiten am Kunststoff-Thermostatgehäuse zwischen 80.000 und 140.000 km.',
                  'OPF-Partikelfilter dankt regelmäßige warme Überlandfahrten statt reiner Kurzstrecke.'
                ],
                beforeYouBuy: [
                  'Kühlmittelreste am Thermostat- und Pumpengehäuse suchen.',
                  'Kurze Ölwechselintervalle (10.000–15.000 km) im Serviceheft prüfen.',
                  'Beim Kaltstart auf ruhigen Leerlauf ohne metallisches Steuerketten-Rasseln achten.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50.000 km / 3–4 J.',
                    action: 'Strikter 10.000–12.000 km Ölwechsel & Zündkerzen-Service',
                    cost: '150–230 €',
                    ifIgnored: 'Lange Intervalle beschleunigen Ketten- & Turboverschleiß',
                    damageCost: '1.300–2.400 €'
                  },
                  {
                    tier: 'yellow',
                    km: '60.000–90.000 km / 5–7 J.',
                    action: 'Kunststoff-Wasserpumpe, Schläuche & Kurbelgehäuseentlüftung prüfen',
                    cost: '280–480 €',
                    ifIgnored: 'Spröde Kunststoffteile führen zu plötzlichem Kühlmittelverlust',
                    damageCost: '1.000–2.000 €'
                  },
                  {
                    tier: 'orange',
                    km: '120.000–160.000 km / 8–10 J.',
                    action: 'Einlassventile prüfen & Turbolader-Gestänge kontrollieren',
                    cost: '380–750 €',
                    ifIgnored: 'Zündaussetzer durch Ruß; klemmendes Gestänge kostet Ladedruck',
                    damageCost: '1.100–1.900 €'
                  },
                  {
                    tier: 'orange',
                    km: '150.000–200.000 km / 6–9 J.',
                    action: 'Steuerkettenlängung prüfen — Steuerkettensatz inkl. Spanner & Schienen',
                    cost: '850–1.450 €',
                    ifIgnored: 'Übersprungene Kette verursacht kapitalen Motorschaden',
                    damageCost: '2.800–4.800 €'
                  },
                  {
                    tier: 'red',
                    km: '160.000–200.000 km / 10–12 J.',
                    action: 'Getriebeservice, OPF-Prüfung & Dichtungs-Check',
                    cost: '800–1.600 €',
                    ifIgnored: 'Ölverlust oder Abgasgegendruck schaden dem Kat-Modul',
                    damageCost: '2.200–3.800 €'
                  },
                  {
                    tier: 'red',
                    km: '200.000–250.000 km / 12+ J.',
                    action: 'Querlenker, Stoßdämpfer, Radlager & Motorlager überholen',
                    cost: '800–1.400 €',
                    ifIgnored: 'Polternde Vorderachse & TÜV-Durchfall',
                    damageCost: '1.400–2.200 €'
                  }
                ]
              },
              ru: {
                headline: 'Зрелый EA888 Gen3B (190 л.с.) — крепкая механика, следите за помпой',
                strengths: [
                  'Доработанный цикл B избавлен от проблем с масложором ранних версий.',
                  'Уверенная тяга 320 Н·м при высокой экономичности и тишине на трассе.',
                  'Способен пройти 240 000–280 000+ км при замене масла каждые 10 000–15 000 км.'
                ],
                watchouts: [
                  'Подтекания пластикового корпуса термостата и помпы к 80–140 тыс. км.',
                  'Сажевый фильтр OPF любит регулярные загородные поездки вместо коротких пробок.'
                ],
                beforeYouBuy: [
                  'Осмотрите корпус помпы и термостата на розовый налёт антифриза.',
                  'Убедитесь в замене масла раз в 10–15 тыс. км по сервисной истории.',
                  'Послушайте запуск на холодную — холостой ход должен быть ровным без звона цепи.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50 000 км / 3–4 года',
                    action: 'Строгая замена масла каждые 10–12 тыс. км и свечей зажигания',
                    cost: '€150–€230',
                    ifIgnored: 'Редкие ТО ускоряют износ цепи ГРМ и турбины',
                    damageCost: '€1 300–€2 400'
                  },
                  {
                    tier: 'yellow',
                    km: '60 000–90 000 км / 5–7 лет',
                    action: 'Проверка пластиковой помпы, патрубков и мембраны ВКГ',
                    cost: '€280–€480',
                    ifIgnored: 'Трещины пластика вызывают утечку антифриза и перегрев',
                    damageCost: '€1 000–€2 000'
                  },
                  {
                    tier: 'orange',
                    km: '120 000–160 000 км / 8–10 лет',
                    action: 'Проверка впускных клапанов и актуатора турбины',
                    cost: '€380–€750',
                    ifIgnored: 'Пропуски зажигания и потеря наддува',
                    damageCost: '€1 100–€1 900'
                  },
                  {
                    tier: 'orange',
                    km: '150 000–200 000 км / 6–9 лет',
                    action: 'Контроль растяжения цепи ГРМ — замена комплекта цепи и натяжителя',
                    cost: '€850–€1 450',
                    ifIgnored: 'Перескок цепи ведёт к встрече клапанов с поршнями',
                    damageCost: '€2 800–€4 800'
                  },
                  {
                    tier: 'red',
                    km: '160 000–200 000 км / 10–12 лет',
                    action: 'Сервис КПП, диагностика OPF и проверка сальников',
                    cost: '€800–€1 600',
                    ifIgnored: 'Утечки масла или противодавление вредят катализатору',
                    damageCost: '€2 200–€3 800'
                  },
                  {
                    tier: 'red',
                    km: '200 000–250 000 км / 12+ лет',
                    action: 'Обновление рычагов подвески, амортизаторов, ступиц и опор мотора',
                    cost: '€800–€1 400',
                    ifIgnored: 'Стуки в подвеске и неравномерный износ шин',
                    damageCost: '€1 400–€2 200'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 7.9,
            badges: {
              en: ['320 Nm Turbo Torque', 'Clean Mid-Range Passing'],
              de: ['320 Nm Drehmoment', 'Sauberer Durchzug'],
              ru: ['320 Н·м крутящего момента', 'Уверенные обгоны']
            }
          }
        }
      }
    ]
  }
});
