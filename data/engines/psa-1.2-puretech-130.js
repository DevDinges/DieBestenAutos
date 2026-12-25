// ============================================================================
// AUTO DUEL -- Shared Engine: psa-1.2-puretech-130
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'psa-1.2-puretech-130',
  definition: {
    engines: [
      {
        id: 'psa-1.2-puretech-130',
        fuelType: 'petrol',
        hp: 131,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@wetBelt',
          peakTorque: '230 Nm @ 1,750 rpm',
          passingPunch: {
            en: 'Brisk in Town · Calm at 120+',
            de: 'Flott in der Stadt · Ruhig ab 120',
            ru: 'Бодрый в городе · Спокойный на трассе'
          }
        },
        subStats: {
          powertrainDurability: {
            score: 4.3,
            badges: {
              en: ['Wet-Belt Risk', 'Strict Oil Spec'],
              de: ['Ölbad-Riemen', 'Strikte Ölnorm'],
              ru: ['Ремень в масле', 'Строгое масло']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: 'PSA 1.2 PureTech 130 (EB2DTS / EB2ADTS)' },
                  { k: 'engineCode', v: 'EB2DTS / EB2ADTS' },
                  { k: 'displacement', v: '1,199 cc' },
                  {
                    k: 'cylinders',
                    v: { en: '3-Cyl Inline · 12V', de: '3-Zyl. Reihe · 12V', ru: '3-цил. рядный · 12V' }
                  },
                  { k: 'output', v: '96 kW / 131 HP' },
                  {
                    k: 'fuelTiming',
                    v: { en: 'Petrol · Wet Timing Belt', de: 'Benzin · Ölbad-Zahnriemen', ru: 'Бензин · Ремень ГРМ в масле' }
                  }
                ],
                note: {
                  en: 'Lively and frugal small turbo — durability hinges entirely on exact Stellantis-approved oil and early wet-belt replacements.',
                  de: 'Spritziger, sparsamer Kleinturbo — die Haltbarkeit steht und fällt mit korrektem Spezialöl und frühem Riemenwechsel.',
                  ru: 'Бодрый и экономичный турбомотор — ресурс целиком зависит от допуска масла и ранней замены ремня ГРМ.'
                }
              },
              forcedInduction: {
                specs: [
                  {
                    k: 'forcedInduction',
                    v: {
                      en: 'Single-Scroll Turbocharger',
                      de: 'Single-Scroll-Turbolader',
                      ru: 'Турбокомпрессор Single-Scroll'
                    }
                  },
                  {
                    k: 'boostCooling',
                    v: { en: 'Air-to-Air Intercooler', de: 'Luft-Ladeluftkühler', ru: 'Воздушный интеркулер' }
                  }
                ],
                note: {
                  en: 'Compact turbo builds torque early, but oil starvation from flaking belt debris can damage turbo bearings rapidly.',
                  de: 'Der kleine Turbo baut früh Druck auf; Ölmangel durch Riemenabrieb kann jedoch die Lagerung schnell schädigen.',
                  ru: 'Компактная турбина тянет с низов, но крошка от ремня в масле опасна для её подшипников.'
                }
              },
              injection: {
                specs: [
                  {
                    k: 'injectionSystem',
                    v: {
                      en: 'High-Pressure Direct Petrol Injection (GDI)',
                      de: 'Hochdruck-Benzin-Direkteinspritzung',
                      ru: 'Прямой впрыск бензина высокого давления'
                    }
                  },
                  {
                    k: 'valveWash',
                    v: {
                      en: '✕ Bypassed (Periodic walnut-blast check)',
                      de: '✕ Keine Ventilspülung (Verkokung prüfen)',
                      ru: '✕ Не омываются (проверять нагар)'
                    }
                  }
                ],
                note: {
                  en: 'Direct injection sharpens efficiency, though short-trip engines can accumulate intake-valve carbon over 80–120k km.',
                  de: 'Direkteinspritzung steigert die Effizienz; bei Kurzstrecke droht nach 80–120 Tkm Ventilverkokung.',
                  ru: 'Прямой впрыск улучшает экономичность, но при коротких поездках к 80–120 тыс. км возможен нагар.'
                }
              }
            },
            dossier: {
              en: {
                headline: 'Perky 1.2L Turbo — High Wet-Timing-Belt Risk Requires Strict Proof',
                strengths: [
                  'Smooth 230 Nm torque delivery makes urban and rural driving effortless',
                  'Very low road tax and solid real-world fuel economy for a compact SUV'
                ],
                watchouts: [
                  'Rubber timing belt runs in engine oil; fuel dilution degrades it, clogs the oil pickup strainer, and can starve engine/vacuum pump',
                  'Stellantis shortened replacement intervals to 6 yrs / 100,000 km — budget proactively'
                ],
                beforeYouBuy: [
                  'Shine a flashlight through the oil filler cap and check the wet belt surface for cracks or swollen edges',
                  'Demand invoice proof of the exact manufacturer-approved low-SAPS oil every 10,000–15,000 km / 1 year',
                  'Verify whether Stellantis extended belt warranty or recall cleanup of the oil sump strainer was performed'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '15,000 km',
                    action: 'Annual oil change (exact Stellantis spec) & belt visual check',
                    cost: '€160–€240',
                    ifIgnored: 'Accelerated belt degradation from fuel dilution',
                    damageCost: '€1,200–€3,500'
                  },
                  {
                    tier: 'orange',
                    km: '60,000 km',
                    action: 'Clean oil sump pickup strainer & inspect brake vacuum pump',
                    cost: '€250–€420',
                    ifIgnored: 'Low oil pressure warning & sudden loss of brake assist',
                    damageCost: '€1,800–€4,500'
                  },
                  {
                    tier: 'red',
                    km: '80,000–100,000 km',
                    action: 'Full wet timing belt kit replacement (6 yrs max)',
                    cost: '€750–€1,250',
                    ifIgnored: 'Snapped/stripped belt or catastrophic oil starvation',
                    damageCost: '€4,500–€6,500'
                  },
                  {
                    tier: 'yellow',
                    km: '120,000 km',
                    action: 'Spark plugs, ignition coils & intake-valve carbon check',
                    cost: '€280–€550',
                    ifIgnored: 'Misfires under boost and rough cold idle',
                    damageCost: '€600–€1,200'
                  },
                  {
                    tier: 'orange',
                    km: '160,000 km',
                    action: 'Oil consumption monitoring (piston ring wear check)',
                    cost: '€150–€300',
                    ifIgnored: 'Fouled catalytic converter and dry sump risk',
                    damageCost: '€1,500–€3,800'
                  },
                  {
                    tier: 'red',
                    km: '200,000–250,000 km',
                    action: 'Second wet timing belt kit & turbocharger bearing check',
                    cost: '€950–€1,800',
                    ifIgnored: 'Engine seizure or turbo shaft failure',
                    damageCost: '€4,500–€6,000'
                  }
                ]
              },
              de: {
                headline: 'Spritziger 1.2L-Turbo — Hohes Risiko beim Ölbad-Zahnriemen',
                strengths: [
                  'Kräftige 230 Nm sorgen für entspanntes Fahren in Stadt und Land',
                  'Sehr niedrige Kfz-Steuer und fairer Praxisverbrauch im SUV-Segment'
                ],
                watchouts: [
                  'Zahnriemen läuft im Motoröl; Kraftstoffeintrag löst ihn auf, verstopft das Ölsieb und gefährdet Motor sowie Unterdruckpumpe',
                  'Stellantis hat das Wechselintervall auf 6 Jahre / 100.000 km verkürzt — fest einplanen'
                ],
                beforeYouBuy: [
                  'Mit Taschenlampe durch den Öleinfülldeckel den Ölbad-Zahnriemen auf Risse oder Ausfransungen prüfen',
                  'Belege für lückenlose jährliche Ölwechsel mit exakter Stellantis-Freigabe verlangen',
                  'Prüfen, ob Ölsieb-Reinigung oder Kulanz-Riemenwechsel bereits dokumentiert sind'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '15.000 km',
                    action: 'Jährlicher Ölwechsel (exakte Herstellerfreigabe) & Riemen-Sichtprüfung',
                    cost: '160–240 €',
                    ifIgnored: 'Schnelle Riemen-Auflösung durch Ölverdünnung',
                    damageCost: '1.200–3.500 €'
                  },
                  {
                    tier: 'orange',
                    km: '60.000 km',
                    action: 'Ölsieb in der Ölwanne reinigen & Brems-Unterdruckpumpe prüfen',
                    cost: '250–420 €',
                    ifIgnored: 'Öldruckwarnung & plötzlich harter Bremspedal-Ausfall',
                    damageCost: '1.800–4.500 €'
                  },
                  {
                    tier: 'red',
                    km: '80.000–100.000 km',
                    action: 'Ölbad-Zahnriemen-Satz komplett erneuern (max. 6 Jahre)',
                    cost: '750–1.250 €',
                    ifIgnored: 'Riemenriss oder kapitaler Motorschaden durch Ölmangel',
                    damageCost: '4.500–6.500 €'
                  },
                  {
                    tier: 'yellow',
                    km: '120.000 km',
                    action: 'Zündkerzen, Spulen & Einlassventil-Verkokung prüfen',
                    cost: '280–550 €',
                    ifIgnored: 'Zündaussetzer unter Last und unruhiger Kaltlauf',
                    damageCost: '600–1.200 €'
                  },
                  {
                    tier: 'orange',
                    km: '160.000 km',
                    action: 'Ölverbrauch genau überwachen (Kolbenring-Verschleiß)',
                    cost: '150–300 €',
                    ifIgnored: 'Katalysator-Schaden und Risiko für Ölmangel',
                    damageCost: '1.500–3.800 €'
                  },
                  {
                    tier: 'red',
                    km: '200.000–250.000 km',
                    action: 'Zweiter Zahnriemen-Satz & Turbolader-Spiel prüfen',
                    cost: '950–1.800 €',
                    ifIgnored: 'Motorschaden oder Turbolader-Ausfall',
                    damageCost: '4.500–6.000 €'
                  }
                ]
              },
              ru: {
                headline: 'Живой 1.2L турбо — высокий риск из-за ремня ГРМ в масле',
                strengths: [
                  'Уверенные 230 Н·м делают езду по городу и пригороду лёгкой',
                  'Низкий налог и хороший расход для компактного кроссовера'
                ],
                watchouts: [
                  'Ремень ГРМ работает в масляной ванне; попадание бензина разрушает его, крошка забивает маслоприёмник и вакуумный насос',
                  'Интервал замены сокращён до 6 лет / 100 000 км — обязательно закладывайте в бюджет'
                ],
                beforeYouBuy: [
                  'С фонариком через маслозаливную горловину осмотрите поверхность ремня на трещины и вздутия',
                  'Потребуйте подтверждение ежегодной замены масла строго по допуску Stellantis',
                  'Уточните, выполнялись ли чистка сетки маслоприёмника и отзывные кампании по ремню'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '15 000 км',
                    action: 'Ежегодная замена масла (строгий допуск) и осмотр ремня',
                    cost: '€160–€240',
                    ifIgnored: 'Ускоренное разрушение ремня от разжижения масла',
                    damageCost: '€1 200–€3 500'
                  },
                  {
                    tier: 'orange',
                    km: '60 000 км',
                    action: 'Чистка сетки маслоприёмника и проверка вакуумного насоса',
                    cost: '€250–€420',
                    ifIgnored: 'Падение давления масла и отказ усилителя тормозов',
                    damageCost: '€1 800–€4 500'
                  },
                  {
                    tier: 'red',
                    km: '80 000–100 000 км',
                    action: 'Полная замена комплекта ремня ГРМ (макс. 6 лет)',
                    cost: '€750–€1 250',
                    ifIgnored: 'Обрыв ремня или масляное голодание мотора',
                    damageCost: '€4 500–€6 500'
                  },
                  {
                    tier: 'yellow',
                    km: '120 000 км',
                    action: 'Свечи, катушки зажигания и проверка нагара на клапанах',
                    cost: '€280–€550',
                    ifIgnored: 'Пропуски зажигания под наддувом',
                    damageCost: '€600–€1 200'
                  },
                  {
                    tier: 'orange',
                    km: '160 000 км',
                    action: 'Контроль расхода масла (износ поршневых колец)',
                    cost: '€150–€300',
                    ifIgnored: 'Забитый катализатор и риск масляного голодания',
                    damageCost: '€1 500–€3 800'
                  },
                  {
                    tier: 'red',
                    km: '200 000–250 000 км',
                    action: 'Вторая замена ремня ГРМ и проверка люфта турбины',
                    cost: '€950–€1 800',
                    ifIgnored: 'Клин двигателя или разрушение турбины',
                    damageCost: '€4 500–€6 000'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 6.4,
            badges: {
              en: ['230 Nm @ 1,750', 'Eager Low End'],
              de: ['230 Nm ab 1.750', 'Guter Antritt'],
              ru: ['230 Н·м @ 1 750', 'Бодрый старт']
            }
          }
        }
      }
    ]
  }
});
