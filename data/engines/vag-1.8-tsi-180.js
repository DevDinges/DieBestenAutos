// ============================================================================
// AUTO DUEL -- Shared Engine: vag-1.8-tsi-180
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'vag-1.8-tsi-180',
  definition: {
    engines: [
      {
        id: 'vag-1.8-tsi-180',
        fuelType: 'petrol',
        hp: 180,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@dualInj',
          timingDrive: '@chain',
          peakTorque: '250 Nm @ 1,250 rpm',
          passingPunch: {
            en: 'Strong 250 Nm · Crisp Turbo Pull',
            de: 'Starke 250 Nm · Flinker Turbo-Durchzug',
            ru: 'Бодрые 250 Н·м · Эластичный турбо'
          }
        },
        subStats: {
          powertrainDurability: {
            score: 7.8,
            badges: {
              en: ['EA888 Gen3 Chain', 'Watch Water Pump Housing'],
              de: ['EA888 Gen3 Kette', 'Wasserpumpen-Gehäuse prüfen'],
              ru: ['Цепной EA888 Gen3', 'Проверить корпус помпы']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.8 TSI / TFSI (180) I4 Turbo',
                      de: '1.8 TSI / TFSI (180) Reihenvierzylinder Turbo',
                      ru: '1.8 TSI / TFSI (180) R4 Турбо'
                    }
                  },
                  { k: 'engineCode', v: 'CJSA (EA888 Gen3) · 1,798 cc' },
                  {
                    k: 'output',
                    v: { en: '132 kW (180 HP)', de: '132 kW (180 PS)', ru: '132 кВт (180 л.с.)' }
                  }
                ],
                note: {
                  en: 'Huge leap over pre-2012 Gen 2 engines: EA888 Gen3 fixed the piston-ring oil consumption and chain tensioner flaws, and dual injection keeps intake valves clean.',
                  de: 'Großer Sprung gegenüber dem Gen-2-Vorgänger: Der EA888 Gen3 löst Ölverbrauchs- und Kettenprobleme und hält Ventile per Dual-Einspritzung sauber.',
                  ru: 'Огромный шаг вперёд после Gen 2: EA888 Gen3 избавился от масложора и слабых натяжителей, а двойной впрыск чистит впускные клапаны.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Modern MQB 1.8 EA888 Gen3 — Solves Earlier Chain & Oil Consumption Flaws',
                strengths: [
                  'Much higher reliability than pre-2012 EA888 Gen 2 engines.',
                  'Refined, quiet and strong across a broad torque band.',
                  'Capable of 240,000–280,000+ km with timely 10,000–15,000 km oil changes.'
                ],
                watchouts: [
                  'Plastic water-pump / thermostat housing seepage around 80,000–140,000 km.',
                  'Follow annual 10,000–15,000 km synthetic oil intervals and inspect coolant hoses for age seepage.'
                ],
                beforeYouBuy: [
                  'Inspect underbonnet for pink coolant crust around thermostat and water-pump housing.',
                  'Check full service history (10,000–15,000 km oil changes strongly preferred).',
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
                    action: 'Driveline / clutch pack service & piston ring / oil seal check',
                    cost: '€800–€1,600',
                    ifIgnored: 'Heavy oil consumption damages catalytic converter',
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
                headline: 'Moderner EA888 Gen3 (1.8 TSI/TFSI) — Löst alte Ketten- & Ölschwächen',
                strengths: [
                  'Deutlich zuverlässiger als die frühen EA888-Gen-2-Motoren vor 2012.',
                  'Laufruhig und kräftig über ein breites Drehzahlband.',
                  'Erreicht bei Ölwechseln alle 10.000–15.000 km problemlos 240.000–280.000+ km.'
                ],
                watchouts: [
                  'Undichtigkeiten am Kunststoff-Thermostatgehäuse zwischen 80.000 und 140.000 km.',
                  'Jährliche Ölwechsel (10.000–15.000 km) einhalten und Kühlerschläuche auf Alterungsrisse prüfen.'
                ],
                beforeYouBuy: [
                  'Kühlmittelreste am Thermostat- und Pumpengehäuse suchen.',
                  'Kurze, dokumentierte Ölwechselintervalle im Serviceheft prüfen.',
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
                    action: 'Kupplungs-/Getriebeservice & Ölverbrauchskontrolle',
                    cost: '800–1.600 €',
                    ifIgnored: 'Hoher Ölverbrauch ruiniert den Katalysator',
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
                headline: 'Современный EA888 Gen3 (1.8 TSI/TFSI) — избавлен от старых болезней',
                strengths: [
                  'Заметно надёжнее ранних двигателей EA888 Gen 2 до 2012 года.',
                  'Тихий, тяговитый и эластичный в широком диапазоне оборотов.',
                  'Способен пройти 240 000–280 000+ км при замене масла каждые 10 000–15 000 км.'
                ],
                watchouts: [
                  'Подтекания пластикового корпуса термостата и помпы к 80–140 тыс. км.',
                  'Соблюдайте замену масла раз в 10 000–15 000 км и проверяйте патрубки охлаждения.'
                ],
                beforeYouBuy: [
                  'Осмотрите корпус помпы и термостата на розовый налёт антифриза.',
                  'Убедитесь в регулярной замене масла не реже раза в 15 000 км.',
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
                    action: 'Сервис сцепления/КПП и контроль расхода масла',
                    cost: '€800–€1 600',
                    ifIgnored: 'Высокий расход масла выводит из строя катализатор',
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
            score: 6.7,
            badges: {
              en: ['250 Nm Turbo Torque', 'Clean Mid-Range Passing'],
              de: ['250 Nm Drehmoment', 'Sauberer Durchzug'],
              ru: ['250 Н·м крутящего момента', 'Уверенные обгоны']
            }
          }
        }
      }
    ]
  }
});
