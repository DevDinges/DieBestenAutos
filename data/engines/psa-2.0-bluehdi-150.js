// ============================================================================
// AUTO DUEL -- Shared Engine: psa-2.0-bluehdi-150
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'psa-2.0-bluehdi-150',
  definition: {
    engines: [
      {
        id: 'psa-2.0-bluehdi-150',
        fuelType: 'diesel',
        hp: 150,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          peakTorque: '370 Nm @ 2,000 rpm',
          passingPunch: { en: 'Effortless 370 Nm Surge', de: 'Souveräne 370 Nm Schubkraft', ru: 'Мощная тяга 370 Н·м' }
        },
        subStats: {
          powertrainDurability: {
            score: 8.3,
            badges: {
              en: ['300k+ DW10 Block', 'Check AdBlue Tank'],
              de: ['300tkm+ DW10-Block', 'AdBlue prüfen'],
              ru: ['Ресурс 300+ ткм', 'Проверить AdBlue']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: 'PSA 2.0 BlueHDi 150 (DW10FD)' },
                  { k: 'engineCode', v: 'DW10FD (AHX)' },
                  { k: 'displacement', v: '1,997 cc' },
                  {
                    k: 'cylinders',
                    v: { en: '4-Cyl Inline · 16V', de: '4-Zyl. Reihe · 16V', ru: '4-цил. рядный · 16V' }
                  },
                  { k: 'output', v: '110 kW / 150 HP' },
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
                  en: 'Arguably the single most mechanically durable modern 2.0-liter PSA diesel fitted to EMP2 models.',
                  de: 'Mechanisch wohl der haltbarste moderne 2.0-Liter-PSA-Diesel der EMP2-Baureihen.',
                  ru: 'Механически самый выносливый и ресурсный современный 2.0-литровый дизель PSA на платформе EMP2.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Benchmark 2.0L DW10 Diesel — Built for 300,000+ km Highway Duty',
                strengths: [
                  'Overbuilt cast-iron 2.0L block with proven Delphi injection and dry timing belt',
                  'Effortless 370 Nm torque makes towing and mountain passes relaxed'
                ],
                watchouts: [
                  'AdBlue tank / urea pump crystallization remains the main unplanned cost',
                  'Higher torque puts heavy load on the dual-mass flywheel past 160,000 km'
                ],
                beforeYouBuy: [
                  'Confirm timing belt kit receipt if approaching 10 yrs / 180,000 km',
                  'Check AdBlue tank replacement history and test cold-start clutch smoothness',
                  'Verify highway-heavy usage rather than short urban commutes'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '20,000 km',
                    action: 'Oil & fuel filter service + AdBlue additive',
                    cost: '€220–€320',
                    ifIgnored: 'Injector and urea-pump deposits',
                    damageCost: '€950–€1,600'
                  },
                  {
                    tier: 'orange',
                    km: '100,000 km',
                    action: 'AdBlue tank / pump & dosing injector check',
                    cost: '€180–€350',
                    ifIgnored: 'Countdown no-start lockout',
                    damageCost: '€950–€1,400'
                  },
                  {
                    tier: 'yellow',
                    km: '130,000 km',
                    action: 'Eolys DPF fluid check & glow plugs',
                    cost: '€280–€450',
                    ifIgnored: 'Rough winter cold starts / DPF load',
                    damageCost: '€800–€1,500'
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
                    tier: 'orange',
                    km: '190,000 km',
                    action: 'Clutch + dual-mass flywheel refresh',
                    cost: '€1,200–€1,700',
                    ifIgnored: 'Slipping clutch under 370 Nm load',
                    damageCost: '€1,600–€2,400'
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
                headline: 'Referenz-2.0L-DW10-Diesel — Gebaut für 300.000+ km Langstrecke',
                strengths: [
                  'Sehr stabiler 2.0L-Graugussblock mit zuverlässiger Einspritzung und trockenem Zahnriemen',
                  'Souveräne 370 Nm machen Anhängerbetrieb und Passstraßen mühelos'
                ],
                watchouts: [
                  'AdBlue-Tank / Förderpumpe bleibt das Hauptrisiko für außerplanmäßige Kosten',
                  'Hohes Drehmoment belastet das Zweimassenschwungrad ab ~160.000 km'
                ],
                beforeYouBuy: [
                  'Zahnriemen-Wechselnachweis prüfen (10 Jahre / 180.000 km)',
                  'AdBlue-Historie erfragen und Kupplung/ZMS beim Kaltstart testen',
                  'Langstrecken-Profil gegenüber reinem Kurzstreckenbetrieb bevorzugen'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '20.000 km',
                    action: 'Öl- & Kraftstofffilter + AdBlue-Additiv',
                    cost: '220–320 €',
                    ifIgnored: 'Ablagerungen an Düse und Pumpe',
                    damageCost: '950–1.600 €'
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
                    tier: 'yellow',
                    km: '130.000 km',
                    action: 'Eolys-DPF-Stand & Glühkerzen prüfen',
                    cost: '280–450 €',
                    ifIgnored: 'Schlechter Kaltstart / DPF-Beladung',
                    damageCost: '800–1.500 €'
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
                    tier: 'orange',
                    km: '190.000 km',
                    action: 'Kupplung + Zweimassenschwungrad erneuern',
                    cost: '1.200–1.700 €',
                    ifIgnored: 'Durchrutschen bei 370 Nm',
                    damageCost: '1.600–2.400 €'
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
                headline: 'Эталонный дизель 2.0L DW10 — создан для 300 000+ км по трассе',
                strengths: [
                  'Очень крепкий чугунный блок 2.0L с надёжным впрыском и сухим ремнём ГРМ',
                  'Тяга 370 Н·м позволяет легко тянуть прицеп и уверенно идти на обгон'
                ],
                watchouts: [
                  'Бак/насос AdBlue остаётся главным риском незапланированных затрат',
                  'Высокий момент нагружает двухмассовый маховик после 160 000 км'
                ],
                beforeYouBuy: [
                  'Проверьте замену сухого ремня ГРМ (10 лет / 180 000 км)',
                  'Уточните историю замены бака AdBlue и проверьте маховик на холодную',
                  'Отдавайте предпочтение машинам с трассовым пробегом'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '20 000 км',
                    action: 'Масло, топливный фильтр и присадка в AdBlue',
                    cost: '€220–€320',
                    ifIgnored: 'Отложения в форсунке и насосе',
                    damageCost: '€950–€1 600'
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
                    tier: 'yellow',
                    km: '130 000 км',
                    action: 'Уровень Eolys (DPF) и свечи накаливания',
                    cost: '€280–€450',
                    ifIgnored: 'Трудный зимний пуск / сбой DPF',
                    damageCost: '€800–€1 500'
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
                    tier: 'orange',
                    km: '190 000 км',
                    action: 'Замена сцепления и маховика (ДММ)',
                    cost: '€1 200–€1 700',
                    ifIgnored: 'Пробуксовка под моментом 370 Н·м',
                    damageCost: '€1 600–€2 400'
                  },
                  {
                    tier: 'red',
                    km: '260 000 км',
                    action: 'Мойка DPF и маслоподача турбины',
                    cost: '€700–€1 450',
                    ifIgnored: 'Износ подшипников турбины',
                    damageCost: '€1 800–€3 000'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 8.7,
            badges: {
              en: ['370 Nm @ 2,000', '1,800 kg Tow'],
              de: ['370 Nm ab 2.000', '1.800 kg Anh.'],
              ru: ['370 Н·м @ 2 000', '1 800 кг прицеп']
            }
          }
        }
      }
    ]
  }
});
