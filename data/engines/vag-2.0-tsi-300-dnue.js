// ============================================================================
// AUTO DUEL -- Shared Engine: vag-2.0-tsi-300-dnue
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'vag-2.0-tsi-300-dnue',
  definition: {
    engines: [
      {
        id: 'vag-2.0-tsi-300-dnue',
        fuelType: 'petrol',
        hp: 300,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@dualInj',
          timingDrive: '@chain',
          peakTorque: '400 Nm @ 2,000–5,200 rpm',
          passingPunch: {
            en: 'Ferocious · Instant IS38 Pull',
            de: 'Brachial · Sofortiger IS38-Schub',
            ru: 'Яростный · Мощный подхват IS38'
          }
        },
        subStats: {
          powertrainDurability: {
            score: 7.7,
            badges: {
              en: ['EA888 Gen3 IS38', 'Watch Thermostat'],
              de: ['EA888 Gen3 IS38', 'Thermostat prüfen'],
              ru: ['EA888 Gen3 IS38', 'Термостат']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '2.0 TSI / TFSI EA888 Gen3 IS38 (300 HP)',
                      de: '2.0 TSI / TFSI EA888 Gen3 IS38 (300 PS)',
                      ru: '2.0 TSI / TFSI EA888 Gen3 IS38 (300 л.с.)'
                    }
                  },
                  { k: 'engineCode', v: 'DNUE (OPF)' },
                  { k: 'displacement', v: '1,984 cc' },
                  {
                    k: 'output',
                    v: {
                      en: '221 kW (300 HP)',
                      de: '221 kW (300 PS)',
                      ru: '221 кВт (300 л.с.)'
                    }
                  }
                ],
                note: {
                  en: 'Reinforced internals, forged pistons, and IS38 turbocharger with particulate filter calibration.',
                  de: 'Verstärkte Innereien, Schmiedekolben & IS38-Turbolader mit OPF-Abstimmung.',
                  ru: 'Усиленная поршневая, кованые поршни и турбина IS38 с фильтром OPF.'
                }
              },
              forcedInduction: '@turboHotHatch',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Proven 300 PS EA888 Gen3 — Respect Thermostat Housing & Oil Intervals',
                strengths: [
                  'Forged high-output internals handle 300 PS stock and strong Stage 1–2 tuning easily.',
                  'Dual injection cuts intake carbon buildup vs. older direct-injection units.'
                ],
                watchouts: [
                  'Plastic water pump / thermostat module commonly leaks coolant past 60–110k km.',
                  'Stick to 10,000 km 5W-40 oil intervals for chain and turbo longevity.'
                ],
                beforeYouBuy: [
                  'Inspect thermostat housing area underneath for dried pink coolant crust.',
                  'Start dead cold and listen 3 seconds for any timing chain rattle.',
                  'Check documented oil-change intervals and inspect for prior tuning traces.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45,000 km / 1–3 yrs',
                    action: '10,000 km full-synthetic oil service & spark plugs',
                    cost: '€240–€350',
                    ifIgnored: 'Oil dilution and misfires under boost',
                    damageCost: '€900+'
                  },
                  {
                    tier: 'yellow',
                    km: '45,000–90,000 km / 3–6 yrs',
                    action: 'AWD coupling & wet-DSG fluid/filter service',
                    cost: '€460–€680',
                    ifIgnored: 'Clogged AWD pump screen kills rear drive',
                    damageCost: '€1,100–€1,800'
                  },
                  {
                    tier: 'orange',
                    km: '90,000–130,000 km / 6–9 yrs',
                    action: 'Water pump / thermostat module replacement',
                    cost: '€680–€1,050',
                    ifIgnored: 'Sudden coolant loss & overheating',
                    damageCost: '€2,200–€3,800'
                  },
                  {
                    tier: 'orange',
                    km: '130,000–175,000 km / 8–12 yrs',
                    action: 'Front brake discs & sport dampers refresh',
                    cost: '€900–€1,500',
                    ifIgnored: 'Brake fade & sloppy rebound control',
                    damageCost: '€1,600+'
                  },
                  {
                    tier: 'orange',
                    km: '175,000–215,000 km / 11–14 yrs',
                    action: 'Carbon valve walnut-blast & coil pack refresh',
                    cost: '€600–€950',
                    ifIgnored: 'Rough idle & lost top-end power',
                    damageCost: '€1,100+'
                  },
                  {
                    tier: 'red',
                    km: '215,000–250,000+ km / 13–16 yrs',
                    action: 'Timing chain kit & IS38 turbo wastegate inspection',
                    cost: '€1,400–€2,400',
                    ifIgnored: 'Chain stretch or turbo failure',
                    damageCost: '€3,500–€5,500'
                  }
                ]
              },
              de: {
                headline: 'Robuster 300-PS-EA888 Gen3 — Thermostatgehäuse & Ölwechsel beachten',
                strengths: [
                  'Verstärkte Innereien verkraften 300 PS Serie und Tuning mühelos.',
                  'Duale Einspritzung bremst Verkokung deutlich gegenüber älteren Direkteinspritzern.'
                ],
                watchouts: [
                  'Kunststoff-Wasserpumpe / Thermostatgehäuse leckt oft ab 60–110 Tkm.',
                  'Kurze Ölwechsel alle 10.000 km schützen Kette und IS38-Lader.'
                ],
                beforeYouBuy: [
                  'Thermostatgehäuse auf getrocknete rosa Kühlmittelreste prüfen.',
                  'Motor absolut kalt starten und 3 Sekunden auf Kettenrasseln achten.',
                  'Ölwechsel-Intervalle prüfen und auf frühere Software-Änderungen achten.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45.000 km / 1–3 J.',
                    action: 'Ölwechsel alle 10 Tkm & Zündkerzen prüfen',
                    cost: '240–350 €',
                    ifIgnored: 'Ölverdünnung und Zündaussetzer',
                    damageCost: '900 €+'
                  },
                  {
                    tier: 'yellow',
                    km: '45.000–90.000 km / 3–6 J.',
                    action: 'Allrad-Öl + Siebreinigung & Getriebeöl',
                    cost: '460–680 €',
                    ifIgnored: 'Verstopftes Pumpensieb ruiniert Antrieb',
                    damageCost: '1.100–1.800 €'
                  },
                  {
                    tier: 'orange',
                    km: '90.000–130.000 km / 6–9 J.',
                    action: 'Wasserpumpe / Thermostatgehäuse erneuern',
                    cost: '680–1.050 €',
                    ifIgnored: 'Kühlmittelverlust & Überhitzung',
                    damageCost: '2.200–3.800 €'
                  },
                  {
                    tier: 'orange',
                    km: '130.000–175.000 km / 8–12 J.',
                    action: 'Bremsscheiben vorn & Sportdämpfer erneuern',
                    cost: '900–1.500 €',
                    ifIgnored: 'Fading & schwammiges Fahrverhalten',
                    damageCost: '1.600 €+'
                  },
                  {
                    tier: 'orange',
                    km: '175.000–215.000 km / 11–14 J.',
                    action: 'Walnussstrahlen & Zündspulen erneuern',
                    cost: '600–950 €',
                    ifIgnored: 'Unrunder Leerlauf & Leistungsverlust',
                    damageCost: '1.100 €+'
                  },
                  {
                    tier: 'red',
                    km: '215.000–250.000+ km / 13–16 J.',
                    action: 'Steuerketten-Satz & IS38-Wastegate prüfen',
                    cost: '1.400–2.400 €',
                    ifIgnored: 'Kettenlängung oder Laderschaden',
                    damageCost: '3.500–5.500 €'
                  }
                ]
              },
              ru: {
                headline: 'Крепкий 300-сильный EA888 Gen3 — следите за термостатом и маслом',
                strengths: [
                  'Усиленная поршневая легко держит 300 л.с. в стоке и хороший тюнинг.',
                  'Двойной впрыск заметно снижает нагар на клапанах.'
                ],
                watchouts: [
                  'Пластиковая помпа / термостат часто текут после 60–110 тыс. км.',
                  'Меняйте масло каждые 10 тыс. км ради цепи и турбины IS38.'
                ],
                beforeYouBuy: [
                  'Осмотрите корпус термостата на розовые следы антифриза.',
                  'Запустите холодный мотор и послушайте, нет ли треска цепи.',
                  'Проверьте чеки обслуживания и отсутствие следов прошивки.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45 тыс. км / 1–3 г.',
                    action: 'Замена масла каждые 10 тыс. км и свечи',
                    cost: '€240–€350',
                    ifIgnored: 'Разжижение масла и пропуски',
                    damageCost: '€900+'
                  },
                  {
                    tier: 'yellow',
                    km: '45–90 тыс. км / 3–6 лет',
                    action: 'Масло полного привода + чистка сетки и масло DSG',
                    cost: '€460–€680',
                    ifIgnored: 'Отказ насоса полного привода',
                    damageCost: '€1 100–€1 800'
                  },
                  {
                    tier: 'orange',
                    km: '90–130 тыс. км / 6–9 лет',
                    action: 'Замена помпы и корпуса термостата',
                    cost: '€680–€1 050',
                    ifIgnored: 'Утечка антифриза и перегрев',
                    damageCost: '€2 200–€3 800'
                  },
                  {
                    tier: 'orange',
                    km: '130–175 тыс. км / 8–12 лет',
                    action: 'Тормоза спереди и спорт-амортизаторы',
                    cost: '€900–€1 500',
                    ifIgnored: 'Перегрев тормозов и раскачка',
                    damageCost: '€1 600+'
                  },
                  {
                    tier: 'orange',
                    km: '175–215 тыс. км / 11–14 лет',
                    action: 'Чистка впуска и замена катушек',
                    cost: '€600–€950',
                    ifIgnored: 'Неровный холостой ход и потеря тяги',
                    damageCost: '€1 100+'
                  },
                  {
                    tier: 'red',
                    km: '215–250+ тыс. км / 13–16 лет',
                    action: 'Комплект цепи ГРМ и ревизия IS38',
                    cost: '€1 400–€2 400',
                    ifIgnored: 'Растяжение цепи или отказ турбины',
                    damageCost: '€3 500–€5 500'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 9.2,
            badges: {
              en: ['400 Nm Flat', 'IS38 Instant Pull'],
              de: ['400 Nm Plateau', 'Brachialer Schub'],
              ru: ['400 Н·м полка', 'Мощный IS38']
            }
          }
        }
      }
    ]
  }
});
