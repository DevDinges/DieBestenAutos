// ============================================================================
// AUTO DUEL -- Shared Engine: psa-1.6-thp-165
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'psa-1.6-thp-165',
  definition: {
    engines: [
      {
        id: 'psa-1.6-thp-165',
        fuelType: 'petrol',
        hp: 165,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@chain',
          peakTorque: '240 Nm @ 1,400 rpm',
          passingPunch: { en: 'Strong Early Turbo Pull', de: 'Starker früher Turbo-Schub', ru: 'Уверенная тяга с низов' }
        },
        subStats: {
          powertrainDurability: {
            score: 6.5,
            badges: {
              en: ['Updated EP6 Chain', 'Check HPFP/Valves'],
              de: ['Überarb. EP6-Kette', 'HPFP prüfen'],
              ru: ['Дораб. цепь EP6', 'Проверить ТНВД']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: 'PSA 1.6 THP 165 (EP6FDT)' },
                  { k: 'engineCode', v: 'EP6FDT (5GZ)' },
                  { k: 'displacement', v: '1,598 cc' },
                  {
                    k: 'cylinders',
                    v: { en: '4-Cyl Inline · 16V', de: '4-Zyl. Reihe · 16V', ru: '4-цил. рядный · 16V' }
                  },
                  { k: 'output', v: '121 kW / 165 HP' },
                  {
                    k: 'fuelTiming',
                    v: { en: 'Petrol · Timing Chain', de: 'Benzin · Steuerkette', ru: 'Бензин · Цепь ГРМ' }
                  }
                ],
                note: {
                  en: 'Much improved over early 2008–2013 Prince engines — far calmer daily manners and no wet timing belt.',
                  de: 'Deutlich standfester als frühe 2008–2013er THP-Motoren — ruhiger Lauf ohne Ölbad-Riemen.',
                  ru: 'Заметно надёжнее ранних моторов Prince — мягкая работа и отсутствие ремня в масле.'
                }
              },
              forcedInduction: {
                specs: [
                  {
                    k: 'forcedInduction',
                    v: {
                      en: 'Twin-Scroll Turbocharger',
                      de: 'Twin-Scroll-Abgasturbolader',
                      ru: 'Турбокомпрессор Twin-Scroll'
                    }
                  },
                  {
                    k: 'boostCooling',
                    v: { en: 'Air-to-Air Intercooler', de: 'Luft-Ladeluftkühler', ru: 'Воздушный интеркулер' }
                  }
                ],
                note: {
                  en: 'Twin-scroll housing delivers quick low-rpm boost; timely 10–15k km oil changes protect turbo bearings.',
                  de: 'Twin-Scroll sorgt für schnelles Ansprechen; pünktliche 10–15tkm-Ölwechsel schützen die Turbolager.',
                  ru: 'Twin-Scroll даёт быстрый отклик на низах; частая замена масла бережёт подшипники турбины.'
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
                headline: 'Matured EP6FDT 1.6L Turbo — Chain Tensioner & HPFP Still Key Checks',
                strengths: [
                  'Revised chain guides and tensioner dramatically reduced early THP failures',
                  'Smooth, effortless pairing with the Japanese Aisin EAT6 torque converter'
                ],
                watchouts: [
                  'High-pressure fuel pump (HPFP) and thermostat housing leaks remain known wear items around 90–140k km',
                  'Direct injection valves can accumulate carbon deposits with frequent cold city trips'
                ],
                beforeYouBuy: [
                  'Listen to a genuine cold start for 30 seconds for any metallic timing-chain rattle',
                  'Check coolant expansion tank and thermostat housing for pink/brown seepage',
                  'Confirm smooth EAT6 upshifts and reverse engagement once fully warmed up'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '15,000 km',
                    action: 'Full-synthetic oil change (never stretch past 1 yr)',
                    cost: '€160–€230',
                    ifIgnored: 'Faster timing chain & turbo bearing wear',
                    damageCost: '€1,200–€2,600'
                  },
                  {
                    tier: 'orange',
                    km: '60,000 km',
                    action: 'Aisin EAT6 ATF drain & fill + spark plugs',
                    cost: '€320–€480',
                    ifIgnored: 'Harsh shifting and solenoid wear',
                    damageCost: '€900–€2,200'
                  },
                  {
                    tier: 'orange',
                    km: '100,000 km',
                    action: 'Thermostat housing & HPFP pressure check',
                    cost: '€280–€650',
                    ifIgnored: 'Coolant leak or limp-mode fuel cuts',
                    damageCost: '€750–€1,400'
                  },
                  {
                    tier: 'yellow',
                    km: '120,000 km',
                    action: 'Intake-valve walnut blast if idling rough',
                    cost: '€420–€650',
                    ifIgnored: 'Misfires and sluggish throttle response',
                    damageCost: '€700–€1,200'
                  },
                  {
                    tier: 'red',
                    km: '150,000 km',
                    action: 'Timing chain stretch & tensioner preventive refresh',
                    cost: '€950–€1,450',
                    ifIgnored: 'Skipped tooth and bent intake valves',
                    damageCost: '€3,500–€5,500'
                  },
                  {
                    tier: 'red',
                    km: '220,000 km',
                    action: 'Turbo wastegate / oil-seal inspection & mounts',
                    cost: '€850–€1,600',
                    ifIgnored: 'Oil smoke and boost loss',
                    damageCost: '€1,800–€3,000'
                  }
                ]
              },
              de: {
                headline: 'Ausgereifter EP6FDT-1.6L-Turbo — Kette & Hochdruckpumpe prüfen',
                strengths: [
                  'Überarbeitete Kettenführungen haben frühe THP-Ausfälle drastisch reduziert',
                  'Sehr harmonische Kombination mit der Aisin-EAT6-Wandlerautomatik'
                ],
                watchouts: [
                  'Hochdruckpumpe (HPFP) und Thermostatgehäuse sind bekannte Verschleißteile bei 90–140 Tkm',
                  'Bei viel Kurzstrecke droht Verkokung an den Einlassventilen'
                ],
                beforeYouBuy: [
                  'Echten Kaltstart 30 Sekunden lang auf metallisches Kettenrasseln abhören',
                  'Kühlmittelbehälter und Thermostatgehäuse auf Undichtigkeiten prüfen',
                  'Sanfte Schaltvorgänge der EAT6 warm zwischen D und R testen'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '15.000 km',
                    action: 'Jährlicher Ölwechsel (nicht überziehen)',
                    cost: '160–230 €',
                    ifIgnored: 'Schnellerer Ketten- und Turbolager-Verschleiß',
                    damageCost: '1.200–2.600 €'
                  },
                  {
                    tier: 'orange',
                    km: '60.000 km',
                    action: 'EAT6-Getriebeölwechsel & Zündkerzen',
                    cost: '320–480 €',
                    ifIgnored: 'Ruppige Schaltvorgänge und Ventilverschleiß',
                    damageCost: '900–2.200 €'
                  },
                  {
                    tier: 'orange',
                    km: '100.000 km',
                    action: 'Thermostatgehäuse & HPFP-Druck prüfen',
                    cost: '280–650 €',
                    ifIgnored: 'Kühlmittelverlust oder Notlauf durch Kraftstoffmangel',
                    damageCost: '750–1.400 €'
                  },
                  {
                    tier: 'yellow',
                    km: '120.000 km',
                    action: 'Einlassventile bei unruhigem Leerlauf reinigen',
                    cost: '420–650 €',
                    ifIgnored: 'Aussetzer und träges Ansprechen',
                    damageCost: '700–1.200 €'
                  },
                  {
                    tier: 'red',
                    km: '150.000 km',
                    action: 'Steuerkette und Spanner vorsorglich erneuern',
                    cost: '950–1.450 €',
                    ifIgnored: 'Übergesprungene Kette und Ventilschaden',
                    damageCost: '3.500–5.500 €'
                  },
                  {
                    tier: 'red',
                    km: '220.000 km',
                    action: 'Turbolader-Wastegate & Dichtungen prüfen',
                    cost: '850–1.600 €',
                    ifIgnored: 'Ölrauch und Ladedruckverlust',
                    damageCost: '1.800–3.000 €'
                  }
                ]
              },
              ru: {
                headline: 'Доработанный 1.6L THP — проверьте натяжитель цепи и ТНВД',
                strengths: [
                  'Обновлённый привод ГРМ резко снизил риск ранних поломок THP',
                  'Отлично сочетается с надёжным японским автоматом Aisin EAT6'
                ],
                watchouts: [
                  'ТНВД и пластиковый корпус термостата часто требуют замены на 90–140 тыс. км',
                  'При коротких поездках возможен нагар на впускных клапанах'
                ],
                beforeYouBuy: [
                  'Послушайте холодный пуск первые 30 секунд на металлический звон цепи',
                  'Осмотрите расширительный бачок и корпус термостата на подтёки антифриза',
                  'Проверьте мягкость переключений EAT6 в прогретом состоянии'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '15 000 км',
                    action: 'Ежегодная замена масла (не затягивать)',
                    cost: '€160–€230',
                    ifIgnored: 'Ускоренный износ цепи и турбины',
                    damageCost: '€1 200–€2 600'
                  },
                  {
                    tier: 'orange',
                    km: '60 000 км',
                    action: 'Частичная замена ATF в EAT6 и свечи',
                    cost: '€320–€480',
                    ifIgnored: 'Толчки при переключении и износ соленоидов',
                    damageCost: '€900–€2 200'
                  },
                  {
                    tier: 'orange',
                    km: '100 000 км',
                    action: 'Проверка термостата и давления ТНВД',
                    cost: '€280–€650',
                    ifIgnored: 'Утечка антифриза или аварийный режим',
                    damageCost: '€750–€1 400'
                  },
                  {
                    tier: 'yellow',
                    km: '120 000 км',
                    action: 'Чистка впускных клапанов при неровной работе',
                    cost: '€420–€650',
                    ifIgnored: 'Пропуски зажигания и вялый отклик',
                    damageCost: '€700–€1 200'
                  },
                  {
                    tier: 'red',
                    km: '150 000 км',
                    action: 'Профилактическая замена цепи и натяжителя ГРМ',
                    cost: '€950–€1 450',
                    ifIgnored: 'Перескок цепи и загиб клапанов',
                    damageCost: '€3 500–€5 500'
                  },
                  {
                    tier: 'red',
                    km: '220 000 км',
                    action: 'Ревизия турбины и опор двигателя',
                    cost: '€850–€1 600',
                    ifIgnored: 'Дымление и потеря наддува',
                    damageCost: '€1 800–€3 000'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 6.6,
            badges: {
              en: ['240 Nm @ 1,400', 'Smooth 4-Cyl'],
              de: ['240 Nm ab 1.400', 'Ruhiger 4-Zyl.'],
              ru: ['240 Н·м @ 1 400', 'Ровный 4-цил.']
            }
          }
        }
      }
    ]
  }
});
