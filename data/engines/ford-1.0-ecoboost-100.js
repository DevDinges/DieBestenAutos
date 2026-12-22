// ============================================================================
// AUTO DUEL -- Shared Engine: ford-1.0-ecoboost-100
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'ford-1.0-ecoboost-100',
  definition: {
    engines: [
      {
        id: 'ford-1.0-ecoboost-100',
        fuelType: 'petrol',
        hp: 100,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@wetBelt',
          peakTorque: '170 Nm @ 1,400 rpm',
          passingPunch: {
            en: 'Peppy Low-End Urban Pull',
            de: 'Spritzig untenrum in der Stadt',
            ru: 'Живая тяга в городе с низов'
          }
        },
        subStats: {
          powertrainDurability: {
            score: 4.9,
            badges: {
              en: ['Wet Timing Belt', 'Strict 5W-20'],
              de: ['Ölbad-Zahnriemen', 'Strikt 5W-20'],
              ru: ['Ремень в масле', 'Строго 5W-20']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.0L EcoBoost (100) I3 Turbo',
                      de: '1.0L EcoBoost (100) R3 Turbo',
                      ru: '1.0L EcoBoost (100) R3 Турбо'
                    }
                  },
                  { k: 'engineCode', v: 'M2DA / M2DB / SFJA / SFJB' },
                  { k: 'displacement', v: '999 cc' },
                  { k: 'cylinders', v: '3 / 12V' },
                  { k: 'output', v: '74 kW / 100 PS' },
                  {
                    k: 'fuelTiming',
                    v: {
                      en: 'Petrol · Wet Timing Belt',
                      de: 'Benzin · Ölbad-Zahnriemen',
                      ru: 'Бензин · Ремень в масле'
                    }
                  }
                ],
                note: {
                  en: 'Compact cast-iron-block 3-cylinder turbo with oil-bathed timing and oil pump belts requiring strict WSS-M2C948-B 5W-20 oil discipline.',
                  de: 'Kompakter Dreizylinder-Turbo mit Graugussblock und Ölbad-Zahnriemen; strikte Freigabe WSS-M2C948-B 5W-20 ist zwingend.',
                  ru: 'Компактный 3-цилиндровый турбомотор с чугунным блоком и ремнём ГРМ в масле; требуется строгий допуск 5W-20 WSS-M2C948-B.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Frugal 1.0L EcoBoost — Wet Timing Belt Demands Strict Oil Proof',
                strengths: [
                  'Strong low-end turbo pull and very low annual road tax.',
                  'Compact 3-cylinder stays frugal when driven gently in everyday traffic.'
                ],
                watchouts: [
                  'Oil-bathed wet timing belt degrades early with wrong oil or overdue changes.',
                  'Early 2012–2014 coolant degas hoses crack and can cause sudden overheating.'
                ],
                beforeYouBuy: [
                  'Verify every oil-change invoice specifies Ford WSS-M2C948-B 5W-20 oil.',
                  'Check coolant level and ask whether the wet timing belt and oil pump belt were replaced.',
                  'Listen for turbo wastegate rattle on cold start and verify smooth warm idle.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '45,000 km', action: 'Iridium spark plugs & strict 5W-20 WSS-M2C948-B oil', cost: '€190–€280', ifIgnored: 'Wet belt degradation starts early', damageCost: '€2,400–€4,500' },
                  { tier: 'yellow', km: '75,000 km', action: 'Coolant degas hose & expansion tank cap check', cost: '€140–€260', ifIgnored: 'Sudden coolant loss & overheat', damageCost: '€3,200–€5,500' },
                  { tier: 'orange', km: '100,000 km', action: 'Oil sump strainer check for rubber belt debris', cost: '€260–€410', ifIgnored: 'Oil starvation damages turbo/bearings', damageCost: '€3,500–€5,800' },
                  { tier: 'orange', km: '120,000 km', action: 'Proactive wet timing belt + oil pump belt kit (early!)', cost: '€1,100–€1,650', ifIgnored: 'Snapped wet belt destroys engine', damageCost: '€4,200–€6,500' },
                  { tier: 'red', km: '160,000 km', action: 'Turbo wastegate actuator & vacuum pump check', cost: '€580–€1,050', ifIgnored: 'Boost fault or hard brake pedal', damageCost: '€1,500–€2,600' },
                  { tier: 'red', km: '200,000 km', action: 'Injectors, clutch/DMF & intake valve walnut blast', cost: '€1,200–€1,950', ifIgnored: 'Rough running & heavy wear', damageCost: '€2,600–€4,200' }
                ]
              },
              de: {
                headline: 'Sparsamer 1.0L EcoBoost — Ölbad-Zahnriemen erfordert strenge Ölpflege',
                strengths: [
                  'Lebendiger Turbo-Durchzug und sehr niedrige Kfz-Steuer.',
                  'Sparsamer Verbrauch bei ruhiger Alltagsfahrweise.'
                ],
                watchouts: [
                  'Ölbad-Zahnriemen zersetzt sich bei falschem Öl oder überzogenen Intervallen vorzeitig.',
                  'Frühe Kühlmittelleitungen (2012–2014) neigen zu Rissen und Überhitzung.'
                ],
                beforeYouBuy: [
                  'Jede Ölrechnung auf Freigabe Ford WSS-M2C948-B 5W-20 prüfen.',
                  'Kühlmittelstand checken und nach bereits getauschtem Zahn- und Ölpumpenriemen fragen.',
                  'Auf Rasseln am Turbo-Gestänge und sauberen Kaltstart achten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '45.000 km', action: 'Iridium-Kerzen & strikt 5W-20 nach WSS-M2C948-B', cost: '€190–€280', ifIgnored: 'Ölbad-Zahnriemen löst sich vorzeitig auf', damageCost: '€2.400–€4.500' },
                  { tier: 'yellow', km: '75.000 km', action: 'Kühlmittel-Entlüftungsschlauch & Deckel prüfen', cost: '€140–€260', ifIgnored: 'Plötzlicher Kühlwasserverlust & Überhitzung', damageCost: '€3.200–€5.500' },
                  { tier: 'orange', km: '100.000 km', action: 'Ölsieb in der Ölwanne auf Riemenabrieb prüfen', cost: '€260–€410', ifIgnored: 'Ölmangel schädigt Turbo und Lager', damageCost: '€3.500–€5.800' },
                  { tier: 'orange', km: '120.000 km', action: 'Ölbad-Zahnriemen + Ölpumpenriemen vorzeitig wechseln', cost: '€1.100–€1.650', ifIgnored: 'Riemenriss verursacht Motorschaden', damageCost: '€4.200–€6.500' },
                  { tier: 'red', km: '160.000 km', action: 'Turbo-Wastegate & Vakuumpumpe prüfen', cost: '€580–€1.050', ifIgnored: 'Ladedruckfehler oder hartes Bremspedal', damageCost: '€1.500–€2.600' },
                  { tier: 'red', km: '200.000 km', action: 'Injektoren, Kupplung/ZMS & Ventilreinigung', cost: '€1.200–€1.950', ifIgnored: 'Unrunder Lauf und Verschleiß', damageCost: '€2.600–€4.200' }
                ]
              },
              ru: {
                headline: 'Экономичный 1.0L EcoBoost — ремень в масле требует строгого ТО',
                strengths: [
                  'Бодрая тяга с низов и минимальный транспортный налог.',
                  'Скромный расход топлива при спокойной городской езде.'
                ],
                watchouts: [
                  'Ремень ГРМ в масле разрушается от неподходящего масла или затянутых интервалов.',
                  'Трубки охлаждения (2012–2014) трескаются с риском перегрева.'
                ],
                beforeYouBuy: [
                  'Проверьте каждый чек на масло с допуском Ford WSS-M2C948-B 5W-20.',
                  'Осмотрите бачок антифриза и уточните, менялся ли мокрый ремень ГРМ и маслонасоса.',
                  'Прислушайтесь к люфту актуатора турбины и ровному прогреву.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '45 000 км', action: 'Иридиевые свечи и строго масло 5W-20 WSS-M2C948-B', cost: '€190–€280', ifIgnored: 'Ускоренное разрушение ремня в масле', damageCost: '€2 400–€4 500' },
                  { tier: 'yellow', km: '75 000 км', action: 'Трубка отвода воздуха бачка антифриза и крышка', cost: '€140–€260', ifIgnored: 'Потеря антифриза и перегрев', damageCost: '€3 200–€5 500' },
                  { tier: 'orange', km: '100 000 км', action: 'Проверка маслоприёмника на крошку от ремня', cost: '€260–€410', ifIgnored: 'Масляное голодание убивает турбину', damageCost: '€3 500–€5 800' },
                  { tier: 'orange', km: '120 000 км', action: 'Досрочная замена ремня ГРМ и маслонасоса в масле', cost: '€1 100–€1 650', ifIgnored: 'Обрыв ремня и капремонт двигателя', damageCost: '€4 200–€6 500' },
                  { tier: 'red', km: '160 000 км', action: 'Актуатор турбины и вакуумный насос тормозов', cost: '€580–€1 050', ifIgnored: 'Ошибка наддува или тугая педаль', damageCost: '€1 500–€2 600' },
                  { tier: 'red', km: '200 000 км', action: 'Форсунки, сцепление/ДММ и чистка клапанов', cost: '€1 200–€1 950', ifIgnored: 'Неровная работа и износ', damageCost: '€2 600–€4 200' }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 5.4,
            badges: {
              en: ['170 Nm @ 1,400', 'Quick Spool'],
              de: ['170 Nm @ 1.400', 'Gutes Ansprechverhalten'],
              ru: ['170 Н·м @ 1 400', 'Ранний спул']
            }
          }
        }
      }
    ]
  }
});
