// ============================================================================
// AUTO DUEL -- Shared Engine: psa-1.6-puretech-180
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'psa-1.6-puretech-180',
  definition: {
    engines: [
      {
        id: 'psa-1.6-puretech-180',
        fuelType: 'petrol',
        hp: 181,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@chain',
          peakTorque: '250 Nm @ 1,650 rpm',
          passingPunch: { en: 'Effortless & Quiet Pull', de: 'Müheloser, ruhiger Durchzug', ru: 'Лёгкий и тихий разгон' }
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: {
              en: ['Chain 4-Cyl (No Belt)', 'Mature EP6 Evo'],
              de: ['Kette (kein Ölbad)', 'Reifer EP6 Evo'],
              ru: ['Цепь (без ремня)', 'Зрелый EP6 Evo']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: 'PSA 1.6 PureTech 180 (EP6FADTX)' },
                  { k: 'engineCode', v: 'EP6FADTXD' },
                  { k: 'displacement', v: '1,598 cc' },
                  {
                    k: 'cylinders',
                    v: { en: '4-Cyl Inline · 16V', de: '4-Zyl. Reihe · 16V', ru: '4-цил. рядный · 16V' }
                  },
                  { k: 'output', v: '133 kW / 181 HP' },
                  {
                    k: 'fuelTiming',
                    v: { en: 'Petrol · Timing Chain', de: 'Benzin · Steuerkette', ru: 'Бензин · Цепь ГРМ' }
                  }
                ],
                note: {
                  en: 'Final-evolution EP6 with upgraded variable valve lift, OPF filter, and chain durability — the smart petrol pick.',
                  de: 'Letzte Evolutionsstufe des EP6 mit verbesserter Haltbarkeit — der eindeutig beste reine PSA-Benziner dieser Generation.',
                  ru: 'Финальная эволюция EP6 с доработанной цепью и фильтром OPF — самый удачный чистый бензин в линейке.'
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
                headline: 'Final-Evolution 1.6L Chain Turbo — Smartest Non-Hybrid PSA Petrol',
                strengths: [
                  'Zero wet-timing-belt risk compared to the smaller 1.2 PureTech 130',
                  'Seamless 8-speed Aisin EAT8 keeps engine relaxed and frugal on motorways'
                ],
                watchouts: [
                  'Still uses direct injection and a gasoline particulate filter (GPF) — occasional highway runs keep both happy',
                  'Verify clean annual oil records to maximize timing chain life'
                ],
                beforeYouBuy: [
                  'Confirm a quiet cold start with zero timing-chain rattle',
                  'Verify EAT8 fluid service history if mileage exceeds 60,000 km',
                  'Check coolant level and thermostat area for dry residue'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '15,000 km',
                    action: 'Full-synthetic oil change (annual max)',
                    cost: '€170–€240',
                    ifIgnored: 'Chain tensioner and turbo wear',
                    damageCost: '€1,200–€2,600'
                  },
                  {
                    tier: 'orange',
                    km: '60,000 km',
                    action: 'Aisin EAT8 ATF drain & fill + spark plugs',
                    cost: '€340–€520',
                    ifIgnored: 'Harsh shift feel over time',
                    damageCost: '€950–€2,400'
                  },
                  {
                    tier: 'yellow',
                    km: '100,000 km',
                    action: 'Thermostat housing & coolant hoses check',
                    cost: '€250–€480',
                    ifIgnored: 'Slow coolant loss or overheating',
                    damageCost: '€650–€1,400'
                  },
                  {
                    tier: 'orange',
                    km: '130,000 km',
                    action: 'HPFP & intake valve cleanliness check',
                    cost: '€380–€650',
                    ifIgnored: 'Slight hesitation under full load',
                    damageCost: '€850–€1,500'
                  },
                  {
                    tier: 'red',
                    km: '170,000 km',
                    action: 'Timing chain & guides inspection',
                    cost: '€950–€1,450',
                    ifIgnored: 'Chain stretch and timing fault codes',
                    damageCost: '€3,500–€5,200'
                  },
                  {
                    tier: 'red',
                    km: '230,000 km',
                    action: 'Turbo wastegate & engine mount refresh',
                    cost: '€850–€1,550',
                    ifIgnored: 'Boost loss and cabin vibration',
                    damageCost: '€1,800–€2,900'
                  }
                ]
              },
              de: {
                headline: 'Ausgereifter 1.6L-Ketten-Turbo — Klügster reiner PSA-Benziner',
                strengths: [
                  'Kein Ölbad-Zahnriemen-Risiko wie beim kleineren 1.2 PureTech 130',
                  'Geschmeidige 8-Stufen-Aisin-EAT8 hält Drehzahl und Geräusch niedrig'
                ],
                watchouts: [
                  'Direkteinspritzung und Ottopartikelfilter (OPF) mögen gelegentliche Überland-/Autobahnfahrten',
                  'Jährliche Ölwechsel sichern eine lange Steuerketten-Lebensdauer'
                ],
                beforeYouBuy: [
                  'Ruhigen Kaltstart ohne Steuerketten-Rasseln abwarten',
                  'Bei über 60.000 km auf dokumentierten EAT8-Ölwechsel achten',
                  'Kühlmittelstand und Thermostatbereich auf Rückstände prüfen'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '15.000 km',
                    action: 'Jährlicher Ölwechsel (Synthetik)',
                    cost: '170–240 €',
                    ifIgnored: 'Verschleiß an Kettenspanner und Turbo',
                    damageCost: '1.200–2.600 €'
                  },
                  {
                    tier: 'orange',
                    km: '60.000 km',
                    action: 'EAT8-Getriebeölwechsel & Zündkerzen',
                    cost: '340–520 €',
                    ifIgnored: 'Ruppigeres Schaltverhalten im Alter',
                    damageCost: '950–2.400 €'
                  },
                  {
                    tier: 'yellow',
                    km: '100.000 km',
                    action: 'Thermostatgehäuse & Kühlmittelschläuche prüfen',
                    cost: '250–480 €',
                    ifIgnored: 'Schleichender Kühlmittelverlust',
                    damageCost: '650–1.400 €'
                  },
                  {
                    tier: 'orange',
                    km: '130.000 km',
                    action: 'Hochdruckpumpe & Einlassventile prüfen',
                    cost: '380–650 €',
                    ifIgnored: 'Leichtes Ruckeln unter Volllast',
                    damageCost: '850–1.500 €'
                  },
                  {
                    tier: 'red',
                    km: '170.000 km',
                    action: 'Steuerkette & Führungen prüfen / ersetzen',
                    cost: '950–1.450 €',
                    ifIgnored: 'Kettenlängung und Steuerzeitenfehler',
                    damageCost: '3.500–5.200 €'
                  },
                  {
                    tier: 'red',
                    km: '230.000 km',
                    action: 'Turbolader-Wastegate & Motorlager erneuern',
                    cost: '850–1.550 €',
                    ifIgnored: 'Ladedruckverlust und Vibrationen',
                    damageCost: '1.800–2.900 €'
                  }
                ]
              },
              ru: {
                headline: 'Финальный цепной 1.6L турбо — самый разумный бензиновый PSA',
                strengths: [
                  'Нет риска ремня ГРМ в масле, как у младшего 1.2 PureTech 130',
                  'Плавный 8-ст. автомат Aisin EAT8 бережёт тишину и топливо на трассе'
                ],
                watchouts: [
                  'Прямой впрыск и фильтр OPF любят периодические выезды на трассу',
                  'Ежегодная замена масла продлевает ресурс цепи ГРМ'
                ],
                beforeYouBuy: [
                  'Проверьте тихий холодный запуск без шума цепи ГРМ',
                  'При пробеге свыше 60 тыс. км уточните замену масла в EAT8',
                  'Осмотрите уровень антифриза и область термостата'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '15 000 км',
                    action: 'Ежегодная замена синтетического масла',
                    cost: '€170–€240',
                    ifIgnored: 'Износ натяжителя цепи и турбины',
                    damageCost: '€1 200–€2 600'
                  },
                  {
                    tier: 'orange',
                    km: '60 000 км',
                    action: 'Замена масла в EAT8 и свечи зажигания',
                    cost: '€340–€520',
                    ifIgnored: 'Менее плавные переключения',
                    damageCost: '€950–€2 400'
                  },
                  {
                    tier: 'yellow',
                    km: '100 000 км',
                    action: 'Проверка термостата и патрубков охлаждения',
                    cost: '€250–€480',
                    ifIgnored: 'Медленная утечка антифриза',
                    damageCost: '€650–€1 400'
                  },
                  {
                    tier: 'orange',
                    km: '130 000 км',
                    action: 'Проверка ТНВД и чистоты впускных клапанов',
                    cost: '€380–€650',
                    ifIgnored: 'Лёгкие подёргивания под нагрузкой',
                    damageCost: '€850–€1 500'
                  },
                  {
                    tier: 'red',
                    km: '170 000 км',
                    action: 'Проверка и замена цепи ГРМ',
                    cost: '€950–€1 450',
                    ifIgnored: 'Растяжение цепи и ошибки фаз',
                    damageCost: '€3 500–€5 200'
                  },
                  {
                    tier: 'red',
                    km: '230 000 км',
                    action: 'Ревизия турбины и опор двигателя',
                    cost: '€850–€1 550',
                    ifIgnored: 'Потеря наддува и вибрации',
                    damageCost: '€1 800–€2 900'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 6.7,
            badges: {
              en: ['250 Nm @ 1,650', '8.0s 0–100 km/h'],
              de: ['250 Nm ab 1.650', '8,0s 0–100 km/h'],
              ru: ['250 Н·м @ 1 650', '8,0с до 100 км/ч']
            }
          }
        }
      }
    ]
  }
});
