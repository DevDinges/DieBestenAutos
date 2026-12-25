// ============================================================================
// AUTO DUEL -- Shared Engine: psa-1.6-bluehdi-120
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'psa-1.6-bluehdi-120',
  definition: {
    engines: [
      {
        id: 'psa-1.6-bluehdi-120',
        fuelType: 'diesel',
        hp: 120,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          peakTorque: '300 Nm @ 1,750 rpm',
          passingPunch: { en: 'Easy 300 Nm Mid-Range', de: 'Entspannte 300 Nm Mitte', ru: 'Уверенные 300 Н·м в середине' }
        },
        subStats: {
          powertrainDurability: {
            score: 7.3,
            badges: {
              en: ['Durable DV6 Core', 'AdBlue Tank Risk'],
              de: ['Robuster DV6-Block', 'AdBlue-Tank prüfen'],
              ru: ['Надёжный блок DV6', 'Риск бака AdBlue']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: 'PSA 1.6 BlueHDi 120 (DV6FC)' },
                  { k: 'engineCode', v: 'DV6FC (BHZ)' },
                  { k: 'displacement', v: '1,560 cc' },
                  { k: 'cylinders', v: { en: '4-Cyl Inline · 8V', de: '4-Zyl. Reihe · 8V', ru: '4-цил. рядный · 8V' } },
                  { k: 'output', v: '88 kW / 120 HP' },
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
                  en: 'Mechanically rugged 8-valve turbo diesel — AdBlue tank crystallization is its single major Achilles heel.',
                  de: 'Mechanisch sehr robuster 8-Ventil-Diesel — der AdBlue-Tank ist seine einzige echte Achillesferse.',
                  ru: 'Механически очень крепкий 8-клапанный дизель — единственное слабое место это бак AdBlue.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Tough 1.6L DV6 Diesel — Watch AdBlue Tank & Scheduled Dry Belt',
                strengths: [
                  'Proven 8-valve mechanical base regularly passes 250,000+ km on motorway service',
                  'Real-world 1,000+ km range per fill-up at ~5.2 L/100km'
                ],
                watchouts: [
                  'AdBlue tank / integrated urea pump frequently fails due to crystallization (€950–€1,400 replacement)',
                  'Crystallized AdBlue injector and DPF clogging if driven purely on short city hops'
                ],
                beforeYouBuy: [
                  'Ask if the AdBlue tank or urea injector was already replaced with the revised unit',
                  'Check timing belt replacement receipt (due every 10 yrs / 160–180,000 km)',
                  'Test clutch bite and listen for dual-mass flywheel rattle at idle'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '20,000 km',
                    action: 'Oil & fuel filter service + AdBlue anti-crystal additive',
                    cost: '€210–€310',
                    ifIgnored: 'Injector wear & AdBlue crystallization',
                    damageCost: '€950–€1,600'
                  },
                  {
                    tier: 'orange',
                    km: '90,000 km',
                    action: 'AdBlue tank / pump & urea injector check',
                    cost: '€180–€350',
                    ifIgnored: 'Countdown no-start lockout in 1,100 km',
                    damageCost: '€1,000–€1,450'
                  },
                  {
                    tier: 'yellow',
                    km: '120,000 km',
                    action: 'Eolys DPF fluid pouch top-up / replacement',
                    cost: '€240–€380',
                    ifIgnored: 'Failed DPF regeneration cycles',
                    damageCost: '€750–€1,400'
                  },
                  {
                    tier: 'red',
                    km: '160,000–180,000 km',
                    action: 'Dry timing belt, water pump & tensioners kit (10 yrs)',
                    cost: '€650–€950',
                    ifIgnored: 'Snapped timing belt & valve contact',
                    damageCost: '€3,500–€5,200'
                  },
                  {
                    tier: 'orange',
                    km: '180,000 km',
                    action: 'Clutch & dual-mass flywheel (6-MT) check',
                    cost: '€1,100–€1,600',
                    ifIgnored: 'Slipping clutch or transmission chatter',
                    damageCost: '€1,500–€2,200'
                  },
                  {
                    tier: 'red',
                    km: '240,000 km',
                    action: 'DPF cleaning/replacement & injector seal check',
                    cost: '€650–€1,400',
                    ifIgnored: 'Backpressure & turbo oil-seal stress',
                    damageCost: '€1,800–€2,800'
                  }
                ]
              },
              de: {
                headline: 'Robuster 1.6L-DV6-Diesel — AdBlue-Tank & Zahnriemen beachten',
                strengths: [
                  'Bewährter 8-Ventil-Grundmotor schafft auf Langstrecke locker 250.000+ km',
                  'Über 1.000 km Reichweite pro Tankfüllung bei ~5,2 L/100km'
                ],
                watchouts: [
                  'AdBlue-Tank mit integrierter Pumpe fällt häufig durch Kristallisation aus (950–1.400 €)',
                  'Verklebte AdBlue-Düse und DPF-Beladung bei reinem Stadtverkehr'
                ],
                beforeYouBuy: [
                  'Fragen, ob AdBlue-Tank oder Einspritzdüse bereits gegen die revidierte Version getauscht wurden',
                  'Zahnriemen-Wechselnachweis prüfen (alle 10 Jahre / 160–180.000 km)',
                  'Kupplung und Zweimassenschwungrad im Leerlauf auf Klappern testen'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '20.000 km',
                    action: 'Öl- & Kraftstofffilter + AdBlue-Anti-Kristall-Additiv',
                    cost: '210–310 €',
                    ifIgnored: 'Injektorverschleiß & AdBlue-Kristallisation',
                    damageCost: '950–1.600 €'
                  },
                  {
                    tier: 'orange',
                    km: '90.000 km',
                    action: 'AdBlue-Tank / Pumpe & Dosierdüse prüfen',
                    cost: '180–350 €',
                    ifIgnored: 'Start-Sperre nach 1.100-km-Countdown',
                    damageCost: '1.000–1.450 €'
                  },
                  {
                    tier: 'yellow',
                    km: '120.000 km',
                    action: 'Eolys-DPF-Additivbeutel auffüllen / tauschen',
                    cost: '240–380 €',
                    ifIgnored: 'Abgebrochene DPF-Regenerationen',
                    damageCost: '750–1.400 €'
                  },
                  {
                    tier: 'red',
                    km: '160.000–180.000 km',
                    action: 'Trockener Zahnriemen-Satz inkl. Wasserpumpe (10 J.)',
                    cost: '650–950 €',
                    ifIgnored: 'Zahnriemenriss & Motorschaden',
                    damageCost: '3.500–5.200 €'
                  },
                  {
                    tier: 'orange',
                    km: '180.000 km',
                    action: 'Kupplung & Zweimassenschwungrad (6-Gang) prüfen',
                    cost: '1.100–1.600 €',
                    ifIgnored: 'Rutschen oder Getriebeklappern',
                    damageCost: '1.500–2.200 €'
                  },
                  {
                    tier: 'red',
                    km: '240.000 km',
                    action: 'DPF-Reinigung/-Tausch & Injektordichtungen',
                    cost: '650–1.400 €',
                    ifIgnored: 'Abgasgegendruck & Turbo-Belastung',
                    damageCost: '1.800–2.800 €'
                  }
                ]
              },
              ru: {
                headline: 'Крепкий дизель 1.6L DV6 — проверьте бак AdBlue и ремень ГРМ',
                strengths: [
                  'Проверенный 8-клапанный блок легко проходит 250 000+ км по трассе',
                  'Реальный запас хода свыше 1 000 км при расходе ~5,2 л/100 км'
                ],
                watchouts: [
                  'Бак AdBlue со встроенным насосом часто выходит из строя из-за кристаллизации (€950–1 400)',
                  'Забитая форсунка мочевины и сажевый фильтр DPF в городских пробках'
                ],
                beforeYouBuy: [
                  'Уточните, менялся ли бак AdBlue или форсунка на обновлённую ревизию',
                  'Проверьте отметку о замене сухого ремня ГРМ (10 лет / 160–180 тыс. км)',
                  'Оцените работу сцепления и отсутствие стука двухмассового маховика'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '20 000 км',
                    action: 'Замена масла, топливного фильтра и присадка в AdBlue',
                    cost: '€210–€310',
                    ifIgnored: 'Износ форсунок и кристаллизация мочевины',
                    damageCost: '€950–€1 600'
                  },
                  {
                    tier: 'orange',
                    km: '90 000 км',
                    action: 'Проверка бака/насоса AdBlue и форсунки',
                    cost: '€180–€350',
                    ifIgnored: 'Блокировка запуска через 1 100 км',
                    damageCost: '€1 000–€1 450'
                  },
                  {
                    tier: 'yellow',
                    km: '120 000 км',
                    action: 'Доливка/замена пакета присадки Eolys для DPF',
                    cost: '€240–€380',
                    ifIgnored: 'Сбои регенерации сажевого фильтра',
                    damageCost: '€750–€1 400'
                  },
                  {
                    tier: 'red',
                    km: '160 000–180 000 км',
                    action: 'Замена комплекта сухого ремня ГРМ с помпой (10 лет)',
                    cost: '€650–€950',
                    ifIgnored: 'Обрыв ремня и встреча клапанов',
                    damageCost: '€3 500–€5 200'
                  },
                  {
                    tier: 'orange',
                    km: '180 000 км',
                    action: 'Проверка сцепления и маховика (6-МКПП)',
                    cost: '€1 100–€1 600',
                    ifIgnored: 'Пробуксовка и вибрации',
                    damageCost: '€1 500–€2 200'
                  },
                  {
                    tier: 'red',
                    km: '240 000 км',
                    action: 'Мойка/замена DPF и медных шайб форсунок',
                    cost: '€650–€1 400',
                    ifIgnored: 'Высокое противодавление на турбине',
                    damageCost: '€1 800–€2 800'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 7.6,
            badges: {
              en: ['300 Nm @ 1,750', 'Calm Cruiser'],
              de: ['300 Nm ab 1.750', 'Ruhiger Gleiter'],
              ru: ['300 Н·м @ 1 750', 'Спокойный крейсер']
            }
          }
        }
      }
    ]
  }
});
