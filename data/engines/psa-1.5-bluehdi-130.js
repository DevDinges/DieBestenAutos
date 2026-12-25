// ============================================================================
// AUTO DUEL -- Shared Engine: psa-1.5-bluehdi-130
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'psa-1.5-bluehdi-130',
  definition: {
    engines: [
      {
        id: 'psa-1.5-bluehdi-130',
        fuelType: 'diesel',
        hp: 131,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          peakTorque: '300 Nm @ 1,750 rpm',
          passingPunch: {
            en: 'Easy 300 Nm Autobahn Pull',
            de: 'Souveräne 300 Nm auf Autobahn',
            ru: 'Спокойные 300 Н·м на трассе'
          }
        },
        subStats: {
          powertrainDurability: {
            score: 6.2,
            badges: {
              en: ['Euro 6d Frugal', '7→8mm Cam Chain'],
              de: ['Sparsam Euro 6d', '7→8-mm-Kette'],
              ru: ['Экономичный 6d', 'Цепь 7→8 мм']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: 'PSA 1.5 BlueHDi 130 (DV5RC)' },
                  { k: 'engineCode', v: 'DV5RC (YHZ)' },
                  { k: 'displacement', v: '1,499 cc' },
                  {
                    k: 'cylinders',
                    v: { en: '4-Cyl Inline · 16V', de: '4-Zyl. Reihe · 16V', ru: '4-цил. рядный · 16V' }
                  },
                  { k: 'output', v: '96 kW / 131 HP' },
                  {
                    k: 'fuelTiming',
                    v: {
                      en: 'Diesel · Dry Belt + Cam Chain',
                      de: 'Diesel · Zahnriemen + NW-Kette',
                      ru: 'Дизель · Ремень + цепь р/в'
                    }
                  }
                ],
                note: {
                  en: 'Extremely efficient Euro 6d commuter — pre-2023 cars must be checked for the Stellantis 7 mm → 8 mm camshaft chain retrofit.',
                  de: 'Sehr sparsamer Euro-6d-Begleiter — Fahrzeuge vor 2023 unbedingt auf das 7-mm- auf 8-mm-Ketten-Update prüfen.',
                  ru: 'Очень экономичный дизель Euro 6d — машины до 2023 года важно проверить на замену 7-мм цепи на 8-мм.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Efficient Euro 6d Commuter — Verify 7 mm → 8 mm Camshaft Chain Upgrade',
                strengths: [
                  'Superb ~5.3 L/100km mixed consumption with ~1,000 km practical motorway range',
                  'Euro 6d emissions badge ensures full access to European low-emission zones'
                ],
                watchouts: [
                  '2018–early 2023 DV5 engines used a thin 7 mm camshaft linking chain that can stretch or snap (updated to 8 mm in 02/2023)',
                  'AdBlue tank/pump crystallization remains a known €950–€1,400 repair risk'
                ],
                beforeYouBuy: [
                  'Verify Stellantis build date (post-02/2023 has 8 mm chain) or invoice proof of the 8 mm chain retrofit kit',
                  'Listen to a genuine cold start for metallic ticking from the upper camshaft housing',
                  'Confirm AdBlue tank history and clean annual service records using exact low-SAPS 0W-20/5W-30 oil'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '15,000–20,000 km',
                    action: 'Oil & fuel filter service (exact 5W-30 RCP spec for 7mm chains)',
                    cost: '€210–€310',
                    ifIgnored: 'Accelerated 7 mm camshaft chain wear',
                    damageCost: '€1,500–€4,500'
                  },
                  {
                    tier: 'red',
                    km: '80,000–130,000 km',
                    action: 'Preventive 7 mm → 8 mm camshaft chain kit retrofit (pre-2023)',
                    cost: '€1,400–€2,200',
                    ifIgnored: 'Snapped cam chain & bent valves',
                    damageCost: '€4,500–€6,500'
                  },
                  {
                    tier: 'orange',
                    km: '90,000–140,000 km',
                    action: 'AdBlue tank / pump & injector inspection',
                    cost: '€180–€350',
                    ifIgnored: 'No-start countdown lockout',
                    damageCost: '€950–€1,400'
                  },
                  {
                    tier: 'red',
                    km: '160,000–180,000 km',
                    action: 'Dry timing belt kit & water pump replacement (10 yrs)',
                    cost: '€650–€950',
                    ifIgnored: 'Snapped belt & major engine damage',
                    damageCost: '€3,500–€5,200'
                  },
                  {
                    tier: 'orange',
                    km: '180,000 km',
                    action: 'Clutch + DMF (6-MT) or EAT8 ATF refresh check',
                    cost: '€380–€1,500',
                    ifIgnored: 'Slipping clutch or rough shifts',
                    damageCost: '€1,500–€2,600'
                  },
                  {
                    tier: 'red',
                    km: '240,000 km',
                    action: 'DPF ash cleaning & injector seal service',
                    cost: '€650–€1,400',
                    ifIgnored: 'Excess backpressure & turbo wear',
                    damageCost: '€1,800–€2,900'
                  }
                ]
              },
              de: {
                headline: 'Sparsamer Euro-6d-Allrounder — 7-mm- auf 8-mm-Nockenwellenkette prüfen',
                strengths: [
                  'Hervorragende ~5,3 L/100km Praxisverbrauch und rund 1.000 km Reichweite',
                  'Euro-6d-Norm sichert freie Fahrt in europäischen Umweltzonen'
                ],
                watchouts: [
                  'DV5-Motoren bis Anfang 2023 nutzen eine dünne 7-mm-Nockenwellenkette, die reißen kann (ab 02/2023 verstärkte 8-mm-Kette)',
                  'AdBlue-Tank / Förderpumpe bleibt ein bekanntes 950–1.400-€-Risiko'
                ],
                beforeYouBuy: [
                  'Baudatum prüfen (ab 02/2023 ab Werk 8-mm-Kette) oder Nachweis über Umrüstung verlangen',
                  'Kaltstart auf metallisches Tickern im oberen Ventildeckel-Bereich abhören',
                  'AdBlue-Historie und pünktliche Ölwechsel nach aktueller Stellantis-Freigabe prüfen'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '15.000–20.000 km',
                    action: 'Öl- & Kraftstofffilterwechsel (aktuelle 5W-30-RCP-Norm)',
                    cost: '210–310 €',
                    ifIgnored: 'Erhöhter Verschleiß der 7-mm-Kette',
                    damageCost: '1.500–4.500 €'
                  },
                  {
                    tier: 'red',
                    km: '80.000–130.000 km',
                    action: 'Vorsorglicher Umbau 7-mm- → 8-mm-Ketten-Satz (vor 2023)',
                    cost: '1.400–2.200 €',
                    ifIgnored: 'Kettenriss und kapitaler Ventilschaden',
                    damageCost: '4.500–6.500 €'
                  },
                  {
                    tier: 'orange',
                    km: '90.000–140.000 km',
                    action: 'AdBlue-Tank / Pumpe & Dosierdüse prüfen',
                    cost: '180–350 €',
                    ifIgnored: 'Start-Sperre durch Countdown',
                    damageCost: '950–1.400 €'
                  },
                  {
                    tier: 'red',
                    km: '160.000–180.000 km',
                    action: 'Trockener Zahnriemen-Satz inkl. Wasserpumpe (10 J.)',
                    cost: '650–950 €',
                    ifIgnored: 'Riemenriss & Motorschaden',
                    damageCost: '3.500–5.200 €'
                  },
                  {
                    tier: 'orange',
                    km: '180.000 km',
                    action: 'Kupplung/ZMS (6-Gang) oder EAT8-Ölwechsel',
                    cost: '380–1.500 €',
                    ifIgnored: 'Rutschen oder ruppige Schaltvorgänge',
                    damageCost: '1.500–2.600 €'
                  },
                  {
                    tier: 'red',
                    km: '240.000 km',
                    action: 'DPF-Reinigung & Injektordichtungen',
                    cost: '650–1.400 €',
                    ifIgnored: 'Gegendruck & Turbolader-Schaden',
                    damageCost: '1.800–2.900 €'
                  }
                ]
              },
              ru: {
                headline: 'Экономичный Euro 6d — обязательно проверьте замену цепи 7 мм на 8 мм',
                strengths: [
                  'Отличный расход ~5,3 л/100 км и реальный запас хода ~1 000 км',
                  'Стандарт Euro 6d открывает доступ во все экологические зоны Европы'
                ],
                watchouts: [
                  'На моторах DV5 до 02/2023 ставилась тонкая 7-мм цепь распредвалов, склонная к обрыву (позже усилена до 8 мм)',
                  'Бак/насос AdBlue остаётся известным риском (€950–1 400)'
                ],
                beforeYouBuy: [
                  'Проверьте дату выпуска (после 02/2023 стоит 8-мм цепь) или заказ-наряд на модернизацию',
                  'Послушайте холодный пуск на металлический шелест в верхней части ГБЦ',
                  'Проверьте историю бака AdBlue и соблюдение допуска масла Stellantis'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '15 000–20 000 км',
                    action: 'Замена масла и топливного фильтра (допуск 5W-30 RCP)',
                    cost: '€210–€310',
                    ifIgnored: 'Ускоренный износ 7-мм цепи',
                    damageCost: '€1 500–€4 500'
                  },
                  {
                    tier: 'red',
                    km: '80 000–130 000 км',
                    action: 'Модернизация цепи распредвалов 7 мм → 8 мм (до 2023)',
                    cost: '€1 400–€2 200',
                    ifIgnored: 'Обрыв цепи и загиб клапанов',
                    damageCost: '€4 500–€6 500'
                  },
                  {
                    tier: 'orange',
                    km: '90 000–140 000 км',
                    action: 'Проверка бака/насоса и форсунки AdBlue',
                    cost: '€180–€350',
                    ifIgnored: 'Блокировка запуска двигателя',
                    damageCost: '€950–€1 400'
                  },
                  {
                    tier: 'red',
                    km: '160 000–180 000 км',
                    action: 'Замена сухого ремня ГРМ с помпой (10 лет)',
                    cost: '€650–€950',
                    ifIgnored: 'Обрыв ремня и капремонт',
                    damageCost: '€3 500–€5 200'
                  },
                  {
                    tier: 'orange',
                    km: '180 000 км',
                    action: 'Сцепление/ДММ (6-МКПП) или масло EAT8',
                    cost: '€380–€1 500',
                    ifIgnored: 'Пробуксовка или толчки АКПП',
                    damageCost: '€1 500–€2 600'
                  },
                  {
                    tier: 'red',
                    km: '240 000 км',
                    action: 'Чистка DPF и шайбы форсунок',
                    cost: '€650–€1 400',
                    ifIgnored: 'Противодавление и износ турбины',
                    damageCost: '€1 800–€2 900'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 7.6,
            badges: {
              en: ['300 Nm @ 1,750', '1,000 km Range'],
              de: ['300 Nm ab 1.750', '1.000 km Reichw.'],
              ru: ['300 Н·м @ 1 750', '1 000 км хода']
            }
          }
        }
      }
    ]
  }
});
