// ============================================================================
// AUTO DUEL -- Shared Engine: vag-1.6-tdi-ea189-105
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'vag-1.6-tdi-ea189-105',
  definition: {
    engines: [
      {
        id: 'vag-1.6-tdi-ea189-105',
        fuelType: 'diesel',
        hp: 105,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          peakTorque: '250 Nm @ 1,500 rpm',
          passingPunch: {
            en: 'Smooth 250 Nm Cruise',
            de: 'Ruhige 250 Nm',
            ru: 'Ровные 250 Н·м'
          }
        },
        subStats: {
          powertrainDurability: {
            score: 5.7,
            badges: {
              en: ['Tough Block • 210k Belt', 'Watch Piezo Injectors & EGR'],
              de: ['Robuster Block • 210 Tkm Riemen', 'Injektoren & AGR prüfen'],
              ru: ['Крепкий блок • Ремень 210 тыс.', 'Проверить форсунки и EGR']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'engineCode',
                    v: 'CAYC (EA189) · 1,598 cc'
                  },
                  {
                    k: 'architecture',
                    v: {
                      en: 'Inline-4 Common-Rail Diesel · Long-Life Belt',
                      de: 'Reihenvierzylinder Common-Rail · Langlebiger Zahnriemen',
                      ru: 'Рядный 4-цил. дизель Common-Rail · Долговечный ремень'
                    }
                  }
                ],
                note: {
                  en: 'Refined, thrifty Euro 5 commuter; pick the 5-MT over the dry 7-DSG and check if the EGR cooler was already replaced.',
                  de: 'Kultivierter, sparsamer Euro-5-Pendler; lieber mit 5-Gang als trockenem 7-DSG kaufen und AGR-Kühler-Historie prüfen.',
                  ru: 'Тихий и экономичный дизель Euro 5; лучше брать на 5-МКПП (без сухого DQ200) и проверить замену охладителя EGR.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi',
              timingDrive: '@timingDynamic'
            },
            dossier: {
              en: {
                headline: 'Frugal 105 HP Common-Rail — Low Highway Fuel Burn With Sensitive Injectors & EGR',
                strengths: [
                  'Low fuel bills and smooth common-rail torque.',
                  '210,000 km timing belt schedule.',
                  'Reaches 200,000–250,000 km when oil, cooling, and timing care stay strictly on schedule.'
                ],
                watchouts: [
                  'Piezo injector failure & EGR cooler leaks.',
                  'Keep oil changes under 15,000 km and take regular highway runs to protect the DPF and turbo.'
                ],
                beforeYouBuy: [
                  'Check cold start for injector knock or smoke.',
                  'Inspect EGR cooler area for coolant crust.',
                  'Start the engine cold and verify smooth idle with no injector knock or blue-grey smoke.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–60,000 km / 4 yrs',
                    action: 'Annual 15,000 km oil & filter service plus brake fluid every 2 yrs',
                    cost: '€160–€240',
                    ifIgnored: 'Long-life 30,000 km intervals carbonize turbo oil feed lines',
                    damageCost: '€1,100–€1,800'
                  },
                  {
                    tier: 'yellow',
                    km: '80,000–120,000 km / 6–8 yrs',
                    action: 'Replace coolant thermostat, glow plugs & inspect rubber boost hoses',
                    cost: '€250–€450',
                    ifIgnored: 'Cracked hoses or stuck thermostat block DPF regeneration',
                    damageCost: '€900–€1,600'
                  },
                  {
                    tier: 'orange',
                    km: '130,000–170,000 km / 8–10 yrs',
                    action: 'Dual-mass flywheel, clutch & EGR cooler / valve clean or replace',
                    cost: '€950–€1,550',
                    ifIgnored: 'Failing flywheel damages gearbox input bearing; clogged EGR stalls car',
                    damageCost: '€2,000–€3,000'
                  },
                  {
                    tier: 'orange',
                    km: '210,000 km / 7–10 yrs',
                    action: 'Full timing belt, water pump & auxiliary belt kit replacement',
                    cost: '€650–€950',
                    ifIgnored: 'Belt snap bends valves and destroys cylinder head',
                    damageCost: '€3,000–€5,000'
                  },
                  {
                    tier: 'red',
                    km: '170,000–210,000 km / 10+ yrs',
                    action: 'Professional DPF cleaning/replacement & injector seal / high-pressure pump check',
                    cost: '€600–€1,400',
                    ifIgnored: 'Fuel dilution in oil ruins turbocharger and main bearings',
                    damageCost: '€2,500–€4,500'
                  },
                  {
                    tier: 'red',
                    km: '210,000–250,000 km / 12+ yrs',
                    action: 'Overhaul front/rear suspension bushings, dampers & engine mounts',
                    cost: '€850–€1,450',
                    ifIgnored: 'Worn bushings ruin tires and cause MOT failure',
                    damageCost: '€1,500–€2,400'
                  }
                ]
              },
              de: {
                headline: 'Sparsamer 105-PS-Diesel — niedriger Verbrauch, aber empfindliche Injektoren und AGR',
                strengths: [
                  'Sehr niedriger Verbrauch und ruhiger Lauf.',
                  'Langes Zahnriemen-Intervall.',
                  'Hält 200.000–250.000 km bei strikter Öl-, Kühlungs- und Steuerzeiten-Pflege.'
                ],
                watchouts: [
                  'Defekte Piezo-Injektoren & AGR-Kühler.',
                  'Ölwechsel unter 15.000 km einhalten und regelmäßig Autobahn fahren, um DPF und Turbo zu schonen.'
                ],
                beforeYouBuy: [
                  'Kaltstart auf Injektor-Nageln prüfen.',
                  'AGR-Kühler auf Kühlmittelspuren checken.',
                  'Kalten Motor starten und auf ruhigen Leerlauf ohne Injektor-Nageln oder blauen Rauch achten.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–60.000 km / 4 J.',
                    action: 'Jährlicher Öl- & Filterwechsel (max. 15.000 km) + Bremsflüssigkeit alle 2 J.',
                    cost: '160–240 €',
                    ifIgnored: 'Longlife-30.000-km-Intervalle verkoken Turbo-Ölleitungen',
                    damageCost: '1.100–1.800 €'
                  },
                  {
                    tier: 'yellow',
                    km: '80.000–120.000 km / 6–8 J.',
                    action: 'Thermostat, Glühkerzen & alternde Ladedruckschläuche prüfen/tauschen',
                    cost: '250–450 €',
                    ifIgnored: 'Offenes Thermostat verhindert DPF-Regeneration',
                    damageCost: '900–1.600 €'
                  },
                  {
                    tier: 'orange',
                    km: '130.000–170.000 km / 8–10 J.',
                    action: 'Zweimassenschwungrad, Kupplung sowie AGR-Ventil/Kühler erneuern',
                    cost: '950–1.550 €',
                    ifIgnored: 'Defektes ZMS schädigt Getriebelager; verstopftes AGR legt Motor lahm',
                    damageCost: '2.000–3.000 €'
                  },
                  {
                    tier: 'orange',
                    km: '210.000 km / 7–10 J.',
                    action: 'Zahnriemen-Satz inkl. Wasserpumpe & Keilrippenriemen wechseln',
                    cost: '650–950 €',
                    ifIgnored: 'Riemenriss führt zum kapitalen Motorschaden',
                    damageCost: '3.000–5.000 €'
                  },
                  {
                    tier: 'red',
                    km: '170.000–210.000 km / 10+ J.',
                    action: 'DPF-Reinigung/-Tausch, Injektor-Dichtungen & Hochdruckpumpe prüfen',
                    cost: '600–1.400 €',
                    ifIgnored: 'Ölverdünnung zerstört Turbolader und Kurbelwellenlager',
                    damageCost: '2.500–4.500 €'
                  },
                  {
                    tier: 'red',
                    km: '210.000–250.000 km / 12+ J.',
                    action: 'Fahrwerkslager, Stoßdämpfer & Motorlager komplett überholen',
                    cost: '850–1.450 €',
                    ifIgnored: 'Ausgeschlagene Achsen, ungleicher Reifenabrieb & TÜV-Mängel',
                    damageCost: '1.500–2.400 €'
                  }
                ]
              },
              ru: {
                headline: 'Экономичный дизель 105 л.с. — малый расход, но капризные форсунки и клапан ЕГР',
                strengths: [
                  'Низкий расход топлива и тихая работа.',
                  'Большой интервал замены ремня ГРМ.',
                  'Проходит 200 000–250 000 км при строгом контроле масла, охлаждения и ГРМ.'
                ],
                watchouts: [
                  'Отказы пьезофорсунок и охладителя EGR.',
                  'Меняйте масло чаще 15 000 км и регулярно выезжайте на трассу для защиты DPF и турбины.'
                ],
                beforeYouBuy: [
                  'Проверить работу форсунок на холодную.',
                  'Осмотреть район EGR на подтёки антифриза.',
                  'Запустить дизель на холодную— работа должна быть ровной без стука форсунок и дыма.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–60 000 км / 4 года',
                    action: 'Ежегодная замена масла (раз в 10–15 тыс. км) и тормозной жидкости раз в 2 года',
                    cost: '€160–€240',
                    ifIgnored: 'Интервалы 30 тыс. км закоксовывают маслоподачу турбины',
                    damageCost: '€1 100–€1 800'
                  },
                  {
                    tier: 'yellow',
                    km: '80 000–120 000 км / 6–8 лет',
                    action: 'Замена термостата, свечей накала и проверка резиновых патрубков наддува',
                    cost: '€250–€450',
                    ifIgnored: 'Недогрев двигателя срывает прожиг сажевого фильтра',
                    damageCost: '€900–€1 600'
                  },
                  {
                    tier: 'orange',
                    km: '130 000–170 000 км / 8–10 лет',
                    action: 'Замена двухмассового маховика, сцепления и чистка/замена клапана EGR',
                    cost: '€950–€1 550',
                    ifIgnored: 'Разбитый маховик губит подшипник КПП; клин EGR душит мотор',
                    damageCost: '€2 000–€3 000'
                  },
                  {
                    tier: 'orange',
                    km: '210 000 km / 7–10 лет',
                    action: 'Замена комплекта ремня ГРМ, помпы и приводного ремня',
                    cost: '€650–€950',
                    ifIgnored: 'Обрыв ремня загибает клапаны и ломает ГБЦ',
                    damageCost: '€3 000–€5 000'
                  },
                  {
                    tier: 'red',
                    km: '170 000–210 000 km / 10+ лет',
                    action: 'Промывка/замена DPF, проверка форсунок и ТНВД на стружку',
                    cost: '€600–€1 400',
                    ifIgnored: 'Разжижение масла топливом или стружка убивают мотор',
                    damageCost: '€2 500–€4 500'
                  },
                  {
                    tier: 'red',
                    km: '210 000–250 000 км / 12+ лет',
                    action: 'Переборка сайлентблоков подвески, амортизаторов и опор двигателя',
                    cost: '€850–€1 450',
                    ifIgnored: 'Люфты в шасси, жор резины и непрохождение ТО',
                    damageCost: '€1 500–€2 400'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 6.7,
            badges: {
              en: ['250 Nm @ 1,500 rpm', 'Stronger Mid-Range Than 1.6 Petrol'],
              de: ['250 Nm ab 1.500 U/min', 'Kräftiger als 1.6 Benziner'],
              ru: ['250 Н·м с 1500 об/мин', 'Тяговитее бензинового 1.6']
            }
          }
        }
      }
    ]
  }
});
