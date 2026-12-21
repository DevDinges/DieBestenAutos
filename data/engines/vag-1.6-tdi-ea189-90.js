// ============================================================================
// AUTO DUEL -- Shared Engine: vag-1.6-tdi-ea189-90
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'vag-1.6-tdi-ea189-90',
  definition: {
    engines: [
      {
        id: 'vag-1.6-tdi-ea189-90',
        fuelType: 'diesel',
        hp: 90,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          peakTorque: '230 Nm @ 1,500 rpm',
          passingPunch: {
            en: 'Frugal Low-End Commuter',
            de: 'Sparsam & entspannt',
            ru: 'Экономичная городская тяга'
          }
        },
        subStats: {
          powertrainDurability: {
            score: 5.7,
            badges: {
              en: ['Solid Bottom End • 210k Belt', 'Watch Piezo Injectors & EGR Cooler'],
              de: ['Robuster Rumpf • 210 Tkm Zahnriemen', 'Piezo-Injektoren & AGR-Kühler prüfen'],
              ru: ['Крепкий блок • Ремень 210 тыс.', 'Проверить пьезофорсунки и EGR']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'engineCode',
                    v: 'CAYB (EA189) · 1,598 cc'
                  },
                  {
                    k: 'architecture',
                    v: {
                      en: 'Inline-4 Common-Rail Diesel · 210k Timing Belt',
                      de: 'Reihenvierzylinder Common-Rail-Diesel · 210-Tkm-Zahnriemen',
                      ru: 'Рядный 4-цил. дизель Common-Rail · Ремень 210 тыс. км'
                    }
                  }
                ],
                note: {
                  en: 'Ultra-economical 1,195 km commuter; simple 5-MT avoids DSG bills, though EA189 EGR cooler and Siemens injectors remain watchouts.',
                  de: 'Extrem sparsamer 1.195-km-Pendler; simpler 5-Gang vermeidet DSG-Kosten, aber EA189-AGR-Kühler und Injektoren bleiben Schwachstellen.',
                  ru: 'Сверхэкономичный дизель с запасом хода 1 195 км; простая 5-МКПП, но следите за клапаном EGR и форсунками Siemens.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi',
              timingDrive: '@timingDynamic'
            },
            dossier: {
              en: {
                headline: 'Ultra-thrifty commuter diesel— check injector smoothness and EGR cooler history.',
                strengths: [
                  'Sub-5 L/100km economy.',
                  '210,000 km timing belt interval.',
                  'Reaches 200,000–250,000 km when oil, cooling, and timing care stay strictly on schedule.'
                ],
                watchouts: [
                  'Piezo injector knocking / rough idle when cold.',
                  'EGR valve & cooler leaks on DPF-equipped cars.'
                ],
                beforeYouBuy: [
                  'Check cold idle for smooth running (no injector knock).',
                  'Ask if EGR cooler was already replaced.',
                  'Verify highway DPF regens (not city-only).'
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
                headline: 'Sehr sparsamer Pendler-Diesel— Injektorenlauf & AGR-Kühler prüfen.',
                strengths: [
                  'Realverbrauch unter 5 L/100km.',
                  'Langes 210.000-km-Zahnriemenintervall.',
                  'Hält 200.000–250.000 km bei strikter Öl-, Kühlungs- und Steuerzeiten-Pflege.'
                ],
                watchouts: ['Nageln der Piezo-Injektoren im Kaltlauf.', 'AGR-Kühler-Undichtigkeiten.'],
                beforeYouBuy: [
                  'Kaltlauf auf sauberen Leerlauf ohne Nageln prüfen.',
                  'Nach bereits getauschtem AGR-Kühler fragen.',
                  'Kurzstrecken-Verstopfung des DPF ausschließen.'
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
                headline: 'Сверхэкономичный дизель— проверяйте плавность форсунок и клапан EGR.',
                strengths: [
                  'Реальный расход до 5 л/100 км.',
                  'Большой ресурс ремня ГРМ (210 тыс. км).',
                  'Проходит 200 000–250 000 км при строгом контроле масла, охлаждения и ГРМ.'
                ],
                watchouts: ['Стук пьезофорсунок на холодную.', 'Утечки или клин охладителя EGR.'],
                beforeYouBuy: [
                  'Оценить ровность работы на холодную (форсунки).',
                  'Уточнить, менялся ли радиатор EGR.',
                  'Исключить забитый DPF от коротких поездок.'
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
            score: 6.4,
            badges: {
              en: ['230 Nm @ 1,500 rpm', 'Decent Low-End Pull'],
              de: ['230 Nm ab 1.500 U/min', 'Ordentlicher Antritt untenrum'],
              ru: ['230 Н·м с 1500 об/мин', 'Уверенная тяга в городе']
            }
          }
        }
      }
    ]
  }
});
