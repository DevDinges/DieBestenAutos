// ============================================================================
// AUTO DUEL -- Shared Engine: hmg-1.6-gdi-135
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'hmg-1.6-gdi-135',
  definition: {
    engines: [
      {
        id: 'hmg-1.6-gdi-135',
        fuelType: 'petrol',
        hp: 135,
        specOverrides: {
          forcedInduction: '@na',
          injection: '@direct',
          timingDrive: '@chain',
          peakTorque: '165 Nm @ 4,850 rpm',
          passingPunch: { en: 'Linear · Needs Downshifts', de: 'Linear · Braucht Drehzahl', ru: 'Линейная · Требует понижения' }
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: {
              en: ['Chain-Driven Non-Turbo 1.6', 'Keep Catalytic Converter Checked'],
              de: ['Ketten-Saugmotor ohne Turbo', 'Katalysator & Öl im Blick behalten'],
              ru: ['Цепной атмосферник 1.6', 'Контроль катализатора и масла']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.6L Gamma GDI I4', de: '1.6L Gamma GDI Reihenvierzylinder', ru: '1.6L Gamma GDI R4' } },
                  { k: 'engineCode', v: 'G4FD (Gamma) · 1,591 cc' },
                  { k: 'displacement', v: '1,591 cc · I4 GDI' },
                  { k: 'output', v: { en: '99 kW (135 HP)', de: '99 kW (135 PS)', ru: '99 кВт (135 л.с.)' } },
                  { k: 'architecture', v: { en: 'Inline-4 Aluminium · Direct Injection (No Turbo)', de: 'Reihenvierzylinder Alu · Direkteinspritzung (Sauger)', ru: 'Рядный 4-цил. алюминий · Прямой впрыск (атмосферник)' } }
                ],
                note: {
                  en: 'Simple naturally aspirated chain-driven petrol engine without turbo or DPF; inspect close-coupled exhaust catalyst health past 120,000 km.',
                  de: 'Unkomplizierter, langlebiger Ketten-Saugmotor ohne Turbolader oder DPF; Krümmer-Katalysator ab 120.000 km im Blick behalten.',
                  ru: 'Простой цепной атмосферник без турбины и сажевого фильтра; после 120 000 км важно контролировать состояние катализатора.'
                }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Simple Turbo-Free 1.6L Direct-Injection Chain Petrol — Best Everyday Reliability',
                strengths: [
                  'Easily handles short urban errands and cold winters without diesel soot clogs or expensive turbo rebuilds.',
                  'Capable of 240,000–280,000+ km with timely 10,000–12,000 km oil changes and healthy ignition coils/plugs.'
                ],
                watchouts: [
                  'On cars run on poor fuel or with misfires, the honeycomb inside the close-coupled exhaust catalyst can crumble and ceramic dust can score cylinders if ignored.',
                  'Strictly urban drivers build up dark carbon deposits on the intake valves over 100,000 km — regular highway drives and clean fuel help.'
                ],
                beforeYouBuy: [
                  'Have a workshop inspect the exhaust catalytic converter with a tiny camera — crumbling ceramic honeycomb should be replaced before it damages cylinder walls.',
                  'Listen to a stone-cold start near the engine bay: a light high-pressure fuel-pump tick is normal, whereas loud metallic knock or timing-chain rattle is a clear warning.',
                  'Verify annual 10,000–12,000 km oil-change stamps and steady warm idle without misfire hesitation under light throttle.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50,000 km • 1–3 yrs',
                    action: 'Annual fresh oil (never past 12,000 km) & air/cabin filter service',
                    cost: '€150–€240',
                    ifIgnored: 'Stale oil leaves carbon deposits around piston rings early',
                    damageCost: '€1,400–€2,200'
                  },
                  {
                    tier: 'yellow',
                    km: '50,000–100,000 km • 4–7 yrs',
                    action: 'Replace spark plugs, brake fluid & inspect serpentine drive belt/hoses',
                    cost: '€240–€390',
                    ifIgnored: 'Weak spark plugs trigger misfires that overheat the catalytic converter',
                    damageCost: '€1,100–€1,900'
                  },
                  {
                    tier: 'red',
                    km: '100,000–140,000 km • 7–9 yrs',
                    action: 'Borescope/replace aging catalytic converter & clean intake valve carbon',
                    cost: '€450–€850',
                    ifIgnored: 'Crumbling ceramic dust gets pulled into cylinders and scores engine walls',
                    damageCost: '€2,600–€4,200'
                  },
                  {
                    tier: 'orange',
                    km: '140,000–180,000 km • 9–11 yrs',
                    action: 'Inspect timing chain tensioner slack & clean throttle/PCV breather',
                    cost: '€480–€850',
                    ifIgnored: 'Stretched chain clatters on cold startup and throws cam timing off',
                    damageCost: '€1,500–€2,400'
                  },
                  {
                    tier: 'orange',
                    km: '180,000–220,000 km • 11–13 yrs',
                    action: 'Replace aging water pump, thermostat housing & coolant flush',
                    cost: '€340–€580',
                    ifIgnored: 'Cracked aged plastic coolant pipes overheat the aluminium cylinder head',
                    damageCost: '€1,400–€2,300'
                  },
                  {
                    tier: 'yellow',
                    km: '210,000–250,000+ km • 13–15+ yrs',
                    action: 'Renew aging radiator hoses, engine rubber mounts & ignition coils',
                    cost: '€380–€640',
                    ifIgnored: 'Brittle hoses split on long trips and worn mounts transmit cabin vibration',
                    damageCost: '€1,100–€1,800'
                  }
                ]
              },
              de: {
                headline: 'Schlichter 1.6L-Kettenbenziner ohne Turbo — vernünftiger Alltags-Antrieb',
                strengths: [
                  'Ideal für Kurzstrecken und Winterbetrieb ohne verstopfte Partikelfilter oder teure Turbolader-Schäden.',
                  'Erreicht bei Ölwechseln alle 10.000–12.000 km problemlos rund 240.000–280.000+ km Laufleistung.'
                ],
                watchouts: [
                  'Nach Zündaussetzern oder hohem Alter bröckelt teils die Keramik im krümmernahen Katalysator und kann Zylinderriefen verursachen.',
                  'Wie bei vielen Direkteinspritzern lagern lange Stadtphasen über 100.000 km Ölkohle an den Einlassventilen ab.'
                ],
                beforeYouBuy: [
                  'In der Werkstatt kurz per Endoskop in den Katalysator schauen lassen — bröckelnde Keramik kann den Motor ruinieren.',
                  'Kaltstart genau anhören: Ein leises Ticken der Hochdruckpumpe ist normal, lautes Klopfen oder Steuerketten-Rasseln dagegen ein klares Warnsignal.',
                  'Kurze 10.000–12.000-km-Ölwechselhistorie und sauberen, ruckelfreien Leerlauf sowie Durchzug ohne Aussetzer prüfen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50.000 km • 1–3 J.',
                    action: 'Jährlicher Ölwechsel (max. 12.000 km) & Luftfilter erneuern',
                    cost: '150–240 €',
                    ifIgnored: 'Altes Öl verkokt die Kolbenringe frühzeitig',
                    damageCost: '1.400–2.200 €'
                  },
                  {
                    tier: 'yellow',
                    km: '50.000–100.000 km • 4–7 J.',
                    action: 'Zündkerzen & Bremsflüssigkeit tauschen sowie Keilriemen/Schläuche prüfen',
                    cost: '240–390 €',
                    ifIgnored: 'Alte Kerzen sorgen für Aussetzer und überhitzen den Katalysator',
                    damageCost: '1.100–1.900 €'
                  },
                  {
                    tier: 'red',
                    km: '100.000–140.000 km • 7–9 J.',
                    action: 'Katalysator per Kamera prüfen / erneuern & Einlassventile reinigen',
                    cost: '450–850 €',
                    ifIgnored: 'Bröckelnder Kat-Staub wird angesaugt und zerkratzt die Zylinderwände',
                    damageCost: '2.600–4.200 €'
                  },
                  {
                    tier: 'orange',
                    km: '140.000–180.000 km • 9–11 J.',
                    action: 'Kettenspanner samt Steuerkette kontrollieren & Kurbelgehäuseentlüftung prüfen',
                    cost: '480–850 €',
                    ifIgnored: 'Rasselnde, gelängte Steuerkette beim Kaltstart oder unrunder Lauf',
                    damageCost: '1.500–2.400 €'
                  },
                  {
                    tier: 'orange',
                    km: '180.000–220.000 km • 11–13 J.',
                    action: 'Gealterte Wasserpumpe, Kunststoff-Thermostat & Kühlmittel ersetzen',
                    cost: '340–580 €',
                    ifIgnored: 'Spröder Kunststoff reißt und führt zu Überhitzung am Alu-Zylinderkopf',
                    damageCost: '1.400–2.300 €'
                  },
                  {
                    tier: 'yellow',
                    km: '210.000–250.000+ km • 13–15+ J.',
                    action: 'Alternde Kühlschläuche, Motorlager-Gummis & Zündspulen auffrischen',
                    cost: '380–640 €',
                    ifIgnored: 'Poröse Schläuche platzen auf Reisen & Vibrationen durch harte Lager',
                    damageCost: '1.100–1.800 €'
                  }
                ]
              },
              ru: {
                headline: 'Простой цепной атмосферник 1.6L без турбины — практичный выбор на каждый день',
                strengths: [
                  'Спокойно переносит короткие поездки по городу и зимние прогревы без риска поломок турбины или сажевого фильтра.',
                  'Способен пройти 240 000–280 000+ км при замене масла каждые 10 000–12 000 км и исправной системе зажигания.'
                ],
                watchouts: [
                  'При пропусках зажигания или плохом бензине соты катколлектора могут крошиться, а керамическая пыль — задирать цилиндры.',
                  'При преимущественно городской езде к 100 000+ км на впускных клапанах прямого впрыска постепенно накапливается нагар.'
                ],
                beforeYouBuy: [
                  'Попросите мастера глянуть эндоскопом на состояние катализатора: при начале разрушения керамики её нужно менять срочно ради спасения мотора.',
                  'Послушайте холодный запуск у капота: лёгкий стрекот форсунок GDI нормален, а громкий стук или звон цепи — повод отказаться от машины.',
                  'Проверьте регулярность замены масла (раз в 10–12 тыс. км) и ровную работу без провалов и троения при плавном разгоне.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50 тыс. км • 1–3 г.',
                    action: 'Ежегодная замена масла (не реже 12 тыс. км) и фильтров',
                    cost: '€150–€240',
                    ifIgnored: 'Перепробег на масле быстро закоксовывает поршневые кольца',
                    damageCost: '€1 400–€2 200'
                  },
                  {
                    tier: 'yellow',
                    km: '50–100 тыс. км • 4–7 лет',
                    action: 'Заменить свечи, тормозную жидкость и проверить приводной ремень/шланги',
                    cost: '€240–€390',
                    ifIgnored: 'Старые свечи дают пропуски и перегревают нежный катализатор',
                    damageCost: '€1 100–€1 900'
                  },
                  {
                    tier: 'red',
                    km: '100–140 тыс. км • 7–9 лет',
                    action: 'Эндоскопия / замена стареющего катализатора и чистка впускных клапанов',
                    cost: '€450–€850',
                    ifIgnored: 'Пыль разрушенного катализатора попадает в цилиндры и вызывает задиры',
                    damageCost: '€2 600–€4 200'
                  },
                  {
                    tier: 'orange',
                    km: '140–180 тыс. км • 9–11 лет',
                    action: 'Проверить натяжение цепи ГРМ и почистить вентиляцию картера / дроссель',
                    cost: '€480–€850',
                    ifIgnored: 'Растянутая цепь гремит на холодную и сбивает фазы газораспределения',
                    damageCost: '€1 500–€2 400'
                  },
                  {
                    tier: 'orange',
                    km: '180–220 тыс. км • 11–13 лет',
                    action: 'Обновить помпу, пластиковый корпус термостата и заменить антифриз',
                    cost: '€340–€580',
                    ifIgnored: 'Хрупкий старый пластик даёт течь и ведёт к перегреву алюминиевой ГБЦ',
                    damageCost: '€1 400–€2 300'
                  },
                  {
                    tier: 'yellow',
                    km: '210–250+ тыс. км • 13–15+ лет',
                    action: 'Заменить стареющие патрубки охлаждения, подушки мотора и катушки',
                    cost: '€380–€640',
                    ifIgnored: 'Высохшие патрубки лопаются на трассе и растут вибрации на кузове',
                    damageCost: '€1 100–€1 800'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 4.5,
            badges: {
              en: ['165 Nm • Needs Downshifts', 'Short Lower Gears Help City'],
              de: ['165 Nm • Drehzahl nötig', 'Kurz übersetzt für die Stadt'],
              ru: ['165 Н·м • Требует понижения', 'Короткие нижние передачи для города']
            }
          }
        }
      }
    ]
  }
});
