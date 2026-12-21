// ============================================================================
// AUTO DUEL -- Shared Engine: mb-3.0-om642-265
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'mb-3.0-om642-265',
  definition: {
    engines: [
      {
        id: 'mb-3.0-om642-265',
        fuelType: 'diesel',
        hp: 265,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@chain',
          peakTorque: '620 Nm @ 1,600 rpm',
          passingPunch: { en: 'Locomotive 620 Nm V6 Thrust', de: 'Lokomotiv-Schub (620 Nm)', ru: 'Локомотивная тяга 620 Н·м' }
        },
        subStats: {
          powertrainDurability: {
            score: 8.8,
            badges: {
              en: ['Revised 265 HP OM642 LS', 'Factory Purple Viton Seals'],
              de: ['Überarbeiteter OM642 LS (265 PS)', 'Ab Werk Viton-Dichtungen'],
              ru: ['Доработанный OM642 LS (265 л.с.)', 'Усиленные прокладки Viton']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'OM642 LS (265 HP) · 2,987 cc V6' },
                  {
                    k: 'architecture',
                    v: {
                      en: '72° V6 Upgraded Diesel · 620 Nm + 7G-Tronic Plus',
                      de: '72°-V6 Überarbeiteter Diesel · 620 Nm + 7G-Tronic Plus',
                      ru: 'V6 72° модернизированный дизель · 620 Н·м + 7G-Tronic Plus'
                    }
                  }
                ],
                note: {
                  en: 'The diesel flagship: 620 Nm (more than a C63 AMG!) and 6.0 s sprint while still returning 7.2 L/100km; keep 7G-Tronic Plus oil fresh every 60,000 km.',
                  de: 'Das Diesel-Flaggschiff: 620 Nm (mehr als ein C63 AMG!) und 6,0 s bei 7,2 L Verbrauch; 7G-Tronic-Plus-Öl alle 60.000 km pflegen.',
                  ru: 'Дизельный флагман: 620 Н·м (больше, чем у C63 AMG!) и 6,0 с до 100 при расходе 7,2 л; меняйте масло в 7G-Tronic каждые 60 000 км.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi',
              timingDrive: '@timingDynamic'
            },
            dossier: {
              en: {
                headline: 'Ultimate Non-AMG Diesel Mercedes— Revised OM642 LS Delivers 620 Nm & Improved Reliability',
                strengths: [
                  'Upgraded ball-bearing Garrett turbocharger, improved oil cooler Viton seals, and cleaner combustion drop fuel consumption to ~7.2 L/100km.',
                  'Matches the V8 C 55 AMG’s real-world highway acceleration from 80 to 200 km/h while cruising at 1,800 rpm.',
                  'Expected to run 280,000–300,000+ km with basic scheduled maintenance.'
                ],
                watchouts: [
                  'Even with factory Viton updates, check V-valley cooler and turbo inlet seals past 180,000+ km.',
                  'Keep oil changes under 15,000 km and take regular highway runs to protect the DPF and turbo.'
                ],
                beforeYouBuy: [
                  'Ensure the 620 Nm V6 shifts smoothly through all 7 gears under both gentle and brisk throttle with zero shudder.',
                  'Inspect turbo intake seals, glow plug light behavior, and verify clean exhaust / soot filter status with zero fault lights.',
                  'Start the engine cold and verify smooth idle with no injector knock or blue-grey smoke.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50,000 km • 1–3 yrs',
                    action: 'Annual 8-litre low-ash V6 diesel oil (10–15k), clean fuel filter & motorway runs for soot filter',
                    cost: '€220–350',
                    ifIgnored: 'Stretched oil services coke V6 turbo bearings & overload soot filter early',
                    damageCost: '€1,800–3,000'
                  },
                  {
                    tier: 'orange',
                    km: '50,000–100,000 km • 4–7 yrs',
                    action: 'Change 7G auto oil (60k / 4–5 yrs), check 6-yr aging red turbo intake seal/belt & purple V-valley cooler seal dryness check',
                    cost: '€460–750',
                    ifIgnored: '500–620 Nm ages auto fluid fast & hardened 6-yr red rubber seal drips oil onto swirl motor',
                    damageCost: '€1,900–3,300'
                  },
                  {
                    tier: 'yellow',
                    km: '100,000–140,000 km • 7–9 yrs',
                    action: 'Change 7-speed gearbox oil & replace weeping turbo air inlet seal',
                    cost: '€380–600',
                    ifIgnored: '620 Nm wears old fluid fast; oil drips spoil swirl motor below (rubber/plastic & seals also harden with age)',
                    damageCost: '€1,600–2,800'
                  },
                  {
                    tier: 'orange',
                    km: '145,000–190,000 km • 9–11 yrs',
                    action: 'Replace V6 exhaust backpressure sensor, glow plugs & worn engine mounts',
                    cost: '€520–850',
                    ifIgnored: 'Power cuts on motorway & heavy V6 torque shakes cabin (rubber/plastic & seals also harden with age)',
                    damageCost: '€1,400–2,300'
                  },
                  {
                    tier: 'orange',
                    km: '175,000–225,000 km • 11–13 yrs',
                    action: 'Refresh purple V-valley oil cooler seals if weeping & clean soot filter',
                    cost: '€950–1,500',
                    ifIgnored: 'Oil puddles under car & choked exhaust straining turbocharger (rubber/plastic & seals also harden with age)',
                    damageCost: '€2,400–3,800'
                  },
                  {
                    tier: 'orange',
                    km: '210,000–250,000 km • 13–15+ yrs',
                    action: 'Check timing chain stretch, turbo actuator & propshaft flex discs',
                    cost: '€1,200–1,950',
                    ifIgnored: 'Chain rattle, driveline thump under hard pull & boost failure (rubber/plastic & seals also harden with age)',
                    damageCost: '€3,000–4,800'
                  }
                ]
              },
              de: {
                headline: 'Der ultimative nicht-AMG Diesel-Mercedes— 620 Nm mit überarbeitetem OM642 LS & Top-Verbrauch',
                strengths: [
                  'Kugelgelagerter Garrett-Lader, verbesserte Viton-Ölkühlerdichtungen und geringere Reibung drücken den Verbrauch auf ~7,2 L/100km.',
                  'Drückt zwischen 80 und 200 km/h wie ein Achtzylinder und bleibt dabei extrem sparsam.',
                  'Läuft bei normaler Grundwartung zuverlässig 280.000–300.000+ km.'
                ],
                watchouts: [
                  'Ab 180.000+ km trotzdem Ölkühler-Bereich und Turbo-Ansaugdichtung auf leichtes Schwitzen prüfen.',
                  'Ölwechsel unter 15.000 km einhalten und regelmäßig Autobahn fahren, um DPF und Turbo zu schonen.'
                ],
                beforeYouBuy: [
                  'Sicherstellen, dass die 7-Gang-Automatik die gewaltigen 620 Nm bei sanfter wie zügiger Fahrt völlig ruckfrei verarbeitet.',
                  'Turbo-Dichtung, Vorglühleuchte und Partikelfilter-Status ohne Fehleranzeige prüfen.',
                  'Kalten Motor starten und auf ruhigen Leerlauf ohne Injektor-Nageln oder blauen Rauch achten.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50.000 km • 1–3 J.',
                    action: 'Jährlich 8 Liter Low-Ash-V6-Öl (10–15 Tkm), Dieselfilter & regelmäßige Autobahn-Regeneration',
                    cost: '220–350 €',
                    ifIgnored: 'Überzogenes Altöl verkokt den großen V6-Turbolader & füllt den Partikelfilter früh',
                    damageCost: '1.800–3.000 €'
                  },
                  {
                    tier: 'orange',
                    km: '50.000–100.000 km • 4–7 J.',
                    action: '7G-Automatiköl (60 Tkm / 4–5 J.) wechseln, rote 6-J.-Turbodichtung/Riemen & trockenen Sitz im V-Motorraum prüfen',
                    cost: '460–750 €',
                    ifIgnored: '500–620 Nm altern Getriebeöl rasch; harte rote Dichtung tropft auf den Stellmotor',
                    damageCost: '1.900–3.300 €'
                  },
                  {
                    tier: 'yellow',
                    km: '100.000–140.000 km • 7–9 J.',
                    action: '7G-Automatiköl frühzeitig wechseln & Turbo-Ansaugdichtung erneuern',
                    cost: '380–600 €',
                    ifIgnored: '620 Nm altern altes Öl schnell; Öltropfen schädigen Klappenmotor',
                    damageCost: '1.600–2.800 €'
                  },
                  {
                    tier: 'orange',
                    km: '145.000–190.000 km • 9–11 J.',
                    action: 'Abgasgegendrucksensor, Glühkerzen & kräftig belastete Motorlager tauschen',
                    cost: '520–850 €',
                    ifIgnored: 'Notlauf bei Vollgas & spürbares Wanken beim Lastwechsel (Gummi, Kunststoff & Dichtungen altern auch zeitlich)',
                    damageCost: '1.400–2.300 €'
                  },
                  {
                    tier: 'orange',
                    km: '175.000–225.000 km • 11–13 J.',
                    action: 'Violette Ölkühler-Dichtungen bei Ölfeuchte erneuern & Partikelfilter reinigen',
                    cost: '950–1.500 €',
                    ifIgnored: 'Ölflecken unterm Auto & hohe Hitze am großen Turbolader (Gummi, Kunststoff & Dichtungen altern auch zeitlich)',
                    damageCost: '2.400–3.800 €'
                  },
                  {
                    tier: 'orange',
                    km: '210.000–250.000 km • 13–15+ J.',
                    action: 'Steuerkette, Turbo-Stellmotor & Kardan-Gelenkscheiben prüfen/tauschen',
                    cost: '1.200–1.950 €',
                    ifIgnored: 'Kettenrasseln, Schläge im Antrieb & aussetzender Ladedruck (Gummi, Kunststoff & Dichtungen altern auch zeitlich)',
                    damageCost: '3.000–4.800 €'
                  }
                ]
              },
              ru: {
                headline: 'Вершина дизельных Mercedes— обновлённый OM642 LS с 620 Н·м и улучшенными уплотнениями',
                strengths: [
                  'Новая турбина на шарикоподшипниках, заводские прокладки Viton и улучшенный тепловой режим снизили расход до ~7,2 л/100 км.',
                  'На обгонах с 80 до 200 км/ч едет на уровне спорткаров при минимальных оборотах.',
                  'При регулярном базовом обслуживании ресурс составляет 280 000–300 000+ км.'
                ],
                watchouts: [
                  'К пробегу 180+ тыс. км всё равно стоит инспектировать сухость развала V6 и стык впуска турбины.',
                  'Меняйте масло чаще 15 000 км и регулярно выезжайте на трассу для защиты DPF и турбины.'
                ],
                beforeYouBuy: [
                  'Убедитесь, что V6 с 620 Н·м плавно переключает все 7 передач при мягком и резком газе без вибраций.',
                  'Осмотрите входной патрубок турбины, работу свечей накала и отсутствие ошибок по сажевому фильтру.',
                  'Запустить дизель на холодную — работа должна быть ровной без стука форсунок и сизого дыма.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50 000 км • 1–3 года',
                    action: 'Ежегодно 8 л малозольного масла (10–15 тыс. км), топливный фильтр и прогоны по трассе',
                    cost: '€220–350',
                    ifIgnored: 'Старое масло коксует турбину V6 и ускоряет засорение сажевого фильтра',
                    damageCost: '€1 800–3 000'
                  },
                  {
                    tier: 'orange',
                    km: '50 000–100 000 км • 4–7 лет',
                    action: 'Сменить масло 7G-Tronic (60 тыс. / 4–5 лет), проверить красное кольцо турбины (6 лет) и сухость развала V6',
                    cost: '€460–750',
                    ifIgnored: 'Момент 500–620 Нм быстро старит масло, а дубовая к 6 годам резинка льёт на моторчик',
                    damageCost: '€1 900–3 300'
                  },
                  {
                    tier: 'yellow',
                    km: '100 000–140 000 км • 7–9 лет',
                    action: 'Сменить масло в 7-ступ. АКПП и заменить уплотнитель на впуске турбины',
                    cost: '€380–600',
                    ifIgnored: 'Момент 620 Нм быстро старит масло, а течь портит привод заслонок (узлы и жидкости также стареют с годами)',
                    damageCost: '€1 600–2 800'
                  },
                  {
                    tier: 'orange',
                    km: '145 000–190 000 км • 9–11 лет',
                    action: 'Заменить датчик противодавления выхлопа, свечи накала и опоры двигателя',
                    cost: '€520–850',
                    ifIgnored: 'Аварийный режим на обгоне и сильные толчки от тяги V6 (резина, пластик и уплотнения стареют и по годам)',
                    damageCost: '€1 400–2 300'
                  },
                  {
                    tier: 'orange',
                    km: '175 000–225 000 км • 11–13 лет',
                    action: 'При появлении течи обновить прокладки в развале V6 и промыть сажевый фильтр',
                    cost: '€950–1 500',
                    ifIgnored: 'Лужи масла под машиной и перегрев турбины из-за забитого выхлопа (резина, пластик и уплотнения стареют и по годам)',
                    damageCost: '€2 400–3 800'
                  },
                  {
                    tier: 'orange',
                    km: '210 000–250 000 км • 13–15+ лет',
                    action: 'Проверить цепь ГРМ, актуатор турбины и эластичные муфты кардана',
                    cost: '€1 200–1 950',
                    ifIgnored: 'Звон цепи, удары в трансмиссии под газом и потеря наддува (резина, пластик и уплотнения стареют и по годам)',
                    damageCost: '€3 000–4 800'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 9.9,
            badges: {
              en: ['620 Nm Low-RPM Surge', 'Effortless 80–120 Passing'],
              de: ['620 Nm ab 1.400/min', 'Müheloses Überholen im 6.'],
              ru: ['620 Н·м с низов', 'Молниеносный обгон на трассе']
            }
          }
        }
      }
    ]
  }
});
