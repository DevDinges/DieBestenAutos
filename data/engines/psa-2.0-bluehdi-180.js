// ============================================================================
// AUTO DUEL -- Shared Engine: psa-2.0-bluehdi-180
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'psa-2.0-bluehdi-180',
  definition: {
    engines: [
      {
        id: 'psa-2.0-bluehdi-180',
        fuelType: 'diesel',
        hp: 177,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          peakTorque: '400 Nm @ 2,000 rpm',
          passingPunch: { en: 'Huge 400 Nm Overtake', de: 'Souveräne 400 Nm Durchzug', ru: 'Мощный обгон с 400 Н·м' }
        },
        subStats: {
          powertrainDurability: {
            score: 8.2,
            badges: {
              en: ['Tough DW10FC', 'Check AdBlue Tank'],
              de: ['Robuster DW10FC', 'AdBlue prüfen'],
              ru: ['Крепкий DW10FC', 'Проверить AdBlue']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: 'PSA 2.0 BlueHDi 180 (DW10FC)' },
                  { k: 'engineCode', v: 'DW10FC (AHW)' },
                  { k: 'displacement', v: '1,997 cc' },
                  {
                    k: 'cylinders',
                    v: { en: '4-Cyl Inline · 16V', de: '4-Zyl. Reihe · 16V', ru: '4-цил. рядный · 16V' }
                  },
                  { k: 'output', v: '130 kW / 177 HP' },
                  {
                    k: 'fuelTiming',
                    v: {
                      en: 'Diesel · Dry Timing Belt',
                      de: 'Diesel · Trockener Zahnriemen',
                      ru: 'Дизель · Сухой ремень ГРМ'
                    }
                  }
                ],
                note: {
                  en: 'Flagship non-hybrid cruiser combining 400 Nm, 2,000 kg towing, and Aisin torque-converter smoothness.',
                  de: 'Souveräner Langstrecken-Diesel mit 400 Nm, hoher Anhängelast und sanfter Aisin-Automatik.',
                  ru: 'Лучший негибридный круизер с моментом 400 Н·м, прицепом 2 000 кг и мягким автоматом Aisin.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Flagship 2.0L DW10FC Diesel — Effortless 400 Nm Cruiser for High Miles',
                strengths: [
                  'Proven 2.0L cast-iron diesel pairs effortlessly with the Aisin EAT8 / EAT6 torque converter',
                  'Best-in-lineup 2,000 kg braked towing capacity with no dual-mass flywheel to wear out'
                ],
                watchouts: [
                  'AdBlue tank/pump crystallization can strike past 80–140,000 km',
                  'Higher annual road tax, tyres (often 19" on GT), and brake load than lighter engines'
                ],
                beforeYouBuy: [
                  'Confirm AdBlue tank replacement history and dry-belt schedule status',
                  'Test EAT8/EAT6 shift smoothness warm and verify ATF change if >60,000 km',
                  'Inspect 19" GT tyres and front brake discs for lip wear'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '20,000 km',
                    action: 'Oil & fuel filter service + AdBlue additive',
                    cost: '€230–€330',
                    ifIgnored: 'Injector and urea-pump deposits',
                    damageCost: '€950–€1,600'
                  },
                  {
                    tier: 'orange',
                    km: '60,000 km',
                    action: 'Aisin EAT8 / EAT6 ATF drain & fill',
                    cost: '€320–€480',
                    ifIgnored: 'Harsh shifting under 400 Nm torque',
                    damageCost: '€1,100–€2,600'
                  },
                  {
                    tier: 'orange',
                    km: '100,000 km',
                    action: 'AdBlue tank / pump & dosing injector check',
                    cost: '€180–€350',
                    ifIgnored: 'No-start countdown lockout',
                    damageCost: '€950–€1,400'
                  },
                  {
                    tier: 'red',
                    km: '160,000–180,000 km',
                    action: 'Dry timing belt kit + water pump (10 yrs)',
                    cost: '€680–€980',
                    ifIgnored: 'Snapped timing belt & valve damage',
                    damageCost: '€3,800–€5,800'
                  },
                  {
                    tier: 'yellow',
                    km: '180,000 km',
                    action: 'Eolys DPF fluid & front brake discs check',
                    cost: '€520–€880',
                    ifIgnored: 'Longer stopping distance / DPF load',
                    damageCost: '€1,100–€1,900'
                  },
                  {
                    tier: 'red',
                    km: '260,000 km',
                    action: 'DPF ash cleaning & turbo oil-feed inspection',
                    cost: '€700–€1,450',
                    ifIgnored: 'Turbo bearing wear from backpressure',
                    damageCost: '€1,800–€3,000'
                  }
                ]
              },
              de: {
                headline: 'Flaggschiff 2.0L-DW10FC-Diesel — Souveräne 400 Nm für Vielfahrer',
                strengths: [
                  'Sehr stabiler 2.0L-Graugussdiesel in Top-Harmonie mit der Aisin-Wandlerautomatik',
                  'Beste Anhängelast im Programm (2.000 kg), kein verschleißanfälliges ZMS'
                ],
                watchouts: [
                  'AdBlue-Tank / Förderpumpe kann ab 80–140.000 km ausfallen',
                  'Höhere laufende Kosten für Steuer, große Bremsen und oft 19"-Reifen (GT)'
                ],
                beforeYouBuy: [
                  'AdBlue-Historie und Zahnriemen-Intervallstatus prüfen',
                  'EAT8 / EAT6 warm auf weiche Gangwechsel testen und ATF-Wechsel prüfen',
                  '19"-GT-Reifen und vordere Bremsscheiben auf Verschleiß kontrollieren'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '20.000 km',
                    action: 'Öl- & Kraftstofffilter + AdBlue-Additiv',
                    cost: '230–330 €',
                    ifIgnored: 'Ablagerungen an Düse und Pumpe',
                    damageCost: '950–1.600 €'
                  },
                  {
                    tier: 'orange',
                    km: '60.000 km',
                    action: 'Aisin EAT8 / EAT6 Getriebeölwechsel',
                    cost: '320–480 €',
                    ifIgnored: 'Ruppige Schaltvorgänge unter 400 Nm',
                    damageCost: '1.100–2.600 €'
                  },
                  {
                    tier: 'orange',
                    km: '100.000 km',
                    action: 'AdBlue-Tank / Pumpe & Dosierdüse prüfen',
                    cost: '180–350 €',
                    ifIgnored: 'Start-Sperre durch Countdown',
                    damageCost: '950–1.400 €'
                  },
                  {
                    tier: 'red',
                    km: '160.000–180.000 km',
                    action: 'Trockener Zahnriemen-Satz + Wasserpumpe (10 J.)',
                    cost: '680–980 €',
                    ifIgnored: 'Riemenriss & Motorschaden',
                    damageCost: '3.800–5.800 €'
                  },
                  {
                    tier: 'yellow',
                    km: '180.000 km',
                    action: 'Eolys-DPF-Stand & vordere Bremsscheiben',
                    cost: '520–880 €',
                    ifIgnored: 'Längerer Bremsweg / DPF-Beladung',
                    damageCost: '1.100–1.900 €'
                  },
                  {
                    tier: 'red',
                    km: '260.000 km',
                    action: 'DPF-Reinigung & Turbolader-Ölleitung prüfen',
                    cost: '700–1.450 €',
                    ifIgnored: 'Lagerverschleiß durch Gegendruck',
                    damageCost: '1.800–3.000 €'
                  }
                ]
              },
              ru: {
                headline: 'Флагманский дизель 2.0L DW10FC — тяга 400 Н·м для больших пробегов',
                strengths: [
                  'Крепкий чугунный 2.0L дизель отлично дружит с автоматом Aisin',
                  'Лучшие в линейке 2 000 кг прицепа и отсутствие двухмассового маховика'
                ],
                watchouts: [
                  'Бак/насос AdBlue может отказать на 80–140 тыс. км',
                  'Выше налог, нагрузка на тормоза и цена 19" шин на версии GT'
                ],
                beforeYouBuy: [
                  'Уточните историю замены бака AdBlue и срок замены ремня ГРМ',
                  'Проверьте плавность переключений EAT8/EAT6 на горячую',
                  'Осмотрите шины и износ передних тормозных дисков'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '20 000 км',
                    action: 'Масло, топливный фильтр и присадка в AdBlue',
                    cost: '€230–€330',
                    ifIgnored: 'Отложения в форсунке и насосе',
                    damageCost: '€950–€1 600'
                  },
                  {
                    tier: 'orange',
                    km: '60 000 км',
                    action: 'Замена масла ATF в Aisin EAT8 / EAT6',
                    cost: '€320–€480',
                    ifIgnored: 'Рывки при переключении под 400 Н·м',
                    damageCost: '€1 100–€2 600'
                  },
                  {
                    tier: 'orange',
                    km: '100 000 км',
                    action: 'Проверка бака/насоса AdBlue и форсунки',
                    cost: '€180–€350',
                    ifIgnored: 'Блокировка запуска двигателя',
                    damageCost: '€950–€1 400'
                  },
                  {
                    tier: 'red',
                    km: '160 000–180 000 км',
                    action: 'Замена сухого ремня ГРМ с помпой (10 лет)',
                    cost: '€680–€980',
                    ifIgnored: 'Обрыв ремня и капремонт',
                    damageCost: '€3 800–€5 800'
                  },
                  {
                    tier: 'yellow',
                    km: '180 000 км',
                    action: 'Уровень Eolys (DPF) и передние тормозные диски',
                    cost: '€520–€880',
                    ifIgnored: 'Увеличение тормозного пути / сбой DPF',
                    damageCost: '€1 100–€1 900'
                  },
                  {
                    tier: 'red',
                    km: '260 000 км',
                    action: 'Мойка DPF и проверка маслоподачи турбины',
                    cost: '€700–€1 450',
                    ifIgnored: 'Износ подшипников турбины',
                    damageCost: '€1 800–€3 000'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 9.2,
            badges: {
              en: ['400 Nm @ 2,000', '2,000 kg Tow'],
              de: ['400 Nm ab 2.000', '2.000 kg Anh.'],
              ru: ['400 Н·м @ 2 000', '2 000 кг прицеп']
            }
          }
        }
      }
    ]
  }
});
