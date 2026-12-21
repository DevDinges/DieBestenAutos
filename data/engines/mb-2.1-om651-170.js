// ============================================================================
// AUTO DUEL -- Shared Engine: mb-2.1-om651-170
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'mb-2.1-om651-170',
  definition: {
    engines: [
      {
        id: 'mb-2.1-om651-170',
        fuelType: 'diesel',
        hp: 170,
        specOverrides: {
          forcedInduction: '@twinTurbo',
          injection: '@commonRail',
          timingDrive: '@chain',
          peakTorque: '400 Nm @ 1,400 rpm',
          passingPunch: { en: 'Instant 400 Nm Twin-Turbo', de: 'Sofortige 400 Nm (Bi-Turbo)', ru: 'Мгновенные 400 Н·м (Би-турбо)' }
        },
        subStats: {
          powertrainDurability: {
            score: 8.3,
            badges: {
              en: ['400 Nm Sequential Bi-Turbo', 'Verify Recall Injectors & Chain'],
              de: ['400 Nm Register-Bi-Turbo', 'Injektor-Update & Kette prüfen'],
              ru: ['Би-турбо OM651 (400 Н·м)', 'Обновл. форсунки и цепь ГРМ']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'OM651 DE22 LA (170 HP) · 2,143 cc' },
                  {
                    k: 'architecture',
                    v: {
                      en: 'Inline-4 Cast-Iron · Sequential Twin-Turbo + Rear Chain',
                      de: 'Reihenvierzylinder Grauguss · Stufenaufladung + Heckkette',
                      ru: 'Рядный 4-цил. чугун · Последовательный би-турбо + задняя цепь'
                    }
                  }
                ],
                note: {
                  en: 'The #1 European bestseller Mercedes: 400 Nm from just 1,400 rpm, 1,180 km range, and slick 7G-Tronic Plus; watch rear chain tensioner & coolant flange.',
                  de: 'Der meistgekaufte Mercedes: 400 Nm schon ab 1.400/min, 1.180 km Reichweite und 7G-Tronic Plus; hintere Kette & Kühlwasserflansch prüfen.',
                  ru: 'Хит продаж Mercedes: 400 Н·м с 1 400 об/мин, 1 180 км на баке и 7G-Tronic Plus; контролируйте цепь и фланец ОЖ.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi',
              timingDrive: '@timingDynamic'
            },
            dossier: {
              en: {
                headline: 'The Iconic Mercedes C 220 CDI— Sequential Bi-Turbo Torque Built for 400,000+ km Autobahn Life',
                strengths: [
                  'A small high-pressure turbo eliminates lag at 1,400 rpm while the large turbo delivers 400 Nm effortlessly on the Autobahn.',
                  'Every independent Mercedes specialist knows the OM651 inside-out with plentiful OEM and aftermarket parts.',
                  'Capable of 240,000–280,000+ km with timely 10,000–15,000 km oil changes.'
                ],
                watchouts: [
                  'Confirm 2009–2011 cars received the Mercedes recall replacement of Delphi piezo injectors; listen for cold-start chain rattle from the rear-mounted timing chain.',
                  'Inspect the plastic coolant outlet / water pump housing and oil-filter cooler seals for slow seepage.'
                ],
                beforeYouBuy: [
                  'Confirm with paperwork that early piezo fuel injectors (on 2009–2011 models) were replaced under the Mercedes recall.',
                  'Test brisk highway acceleration— a split twin-turbo boost hose or plastic intake leak will trigger instant limp mode.',
                  'Start the engine cold and verify smooth idle with no injector knock or blue-grey smoke.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50,000 km • 1–3 yrs',
                    action: 'Annual 10–15,000 km low-ash oil (never 25k!), diesel fuel filter & regular highway runs',
                    cost: '€190–310',
                    ifIgnored: 'Diluted 25k oil wears chain/turbos early & city commutes choke soot filter',
                    damageCost: '€1,600–2,800'
                  },
                  {
                    tier: 'yellow',
                    km: '50,000–100,000 km • 4–7 yrs',
                    action: 'Change 5-AT/7G auto oil (60–80k / 5 yrs) & check 6-yr aging rubber belt, hoses & twin-turbo hoses & plastic water pump',
                    cost: '€380–620',
                    ifIgnored: 'Aged automatic oil shifts hard & 6-yr heat-aged plastic/rubber leaks coolant/boost',
                    damageCost: '€1,400–2,400'
                  },
                  {
                    tier: 'yellow',
                    km: '100,000–140,000 km • 7–9 yrs',
                    action: 'Replace leaking plastic water pump & plastic fuel filter coolant neck',
                    cost: '€380–620',
                    ifIgnored: 'Coolant loss cracks engine head if driven low on fluid (rubber/plastic & seals also harden with age)',
                    damageCost: '€1,600–2,600'
                  },
                  {
                    tier: 'orange',
                    km: '135,000–180,000 km • 9–11 yrs',
                    action: 'Replace split twin-turbo boost hoses & clean soot filter / EGR valve',
                    cost: '€480–820',
                    ifIgnored: 'Sudden limp mode when overtaking & choked exhaust (rubber/plastic & seals also harden with age)',
                    damageCost: '€1,500–2,500'
                  },
                  {
                    tier: 'red',
                    km: '160,000–210,000 km • 11–13 yrs',
                    action: 'Replace rear timing chain & tensioner (requires gearbox removal)',
                    cost: '€1,400–2,150',
                    ifIgnored: 'Snapped single-row rear chain destroys internal engine parts (components & fluids also degrade over years)',
                    damageCost: '€4,000–6,000'
                  },
                  {
                    tier: 'orange',
                    km: '200,000–250,000 km • 13–15+ yrs',
                    action: 'Service injectors, twin-turbo vacuum valves & 7-speed oil / flywheel',
                    cost: '€900–1,450',
                    ifIgnored: 'Smoky starts, sluggish twin-turbo handoff & transmission wear (components & fluids also degrade over years)',
                    damageCost: '€2,200–3,400'
                  }
                ]
              },
              de: {
                headline: 'Der meistgekaufte Mercedes Deutschlands— 400 Nm Register-Bi-Turbo für höchste Laufleistungen',
                strengths: [
                  'Kleiner Lader für spontanen Antritt ab 1.400 U/min, großer Lader für souveränes Autobahntempo mit 400 Nm.',
                  'Jede freie Werkstatt kennt den OM651 perfekt— günstige Versorgung für 400.000+ km.',
                  'Erreicht bei Ölwechseln alle 10.000–15.000 km rund 240.000–280.000+ km.'
                ],
                watchouts: [
                  'Bei Baujahren 2009–2011 prüfen, ob der Rückruf der Delphi-Injektoren durchgeführt wurde; hintere Steuerkette beim Kaltstart abhören.',
                  'Kunststoff-Wasserpumpe, Kühlmittelstutzen am Kraftstofffilter und Ölfiltergehäuse-Dichtung.'
                ],
                beforeYouBuy: [
                  'Bei 2009–2011er Modellen per Rechnung prüfen, ob frühe Piezo-Injektoren im Werk-Rückruf ersetzt wurden.',
                  'Zügig auf Landstraße/Autobahn durchbeschleunigen– gerissene Biturbo-Schläuche lösen sofort den Notlauf aus.',
                  'Kalten Motor starten und auf ruhigen Leerlauf ohne Injektor-Nageln oder blauen Rauch achten.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50.000 km • 1–3 J.',
                    action: 'Jährlich alle 10–15 Tkm Low-Ash-Öl (nie 25 Tkm!), Dieselfilter & regelmäßige Autobahnfahrten',
                    cost: '190–310 €',
                    ifIgnored: 'Mit Diesel verdünntes 25.000er-Öl verschleißt Kette/Lader; Stadtbetrieb verrußt DPF',
                    damageCost: '1.600–2.800 €'
                  },
                  {
                    tier: 'yellow',
                    km: '50.000–100.000 km • 4–7 J.',
                    action: 'Automatiköl (60–80 Tkm / 5 J.) wechseln sowie 6-J.-Keilriemen, Schläuche & Biturbo-Schläuche & Wasserpumpe prüfen',
                    cost: '380–620 €',
                    ifIgnored: 'Altes Getriebeöl ruckt & gealterte Kunststoff-/Gummiteile verlieren Wasser oder Druck',
                    damageCost: '1.400–2.400 €'
                  },
                  {
                    tier: 'yellow',
                    km: '100.000–140.000 km • 7–9 J.',
                    action: 'Kunststoff-Wasserpumpe & Kühlwasserstutzen am Kraftstofffilter erneuern',
                    cost: '380–620 €',
                    ifIgnored: 'Unbemerkter Wasserverlust bis zur Überhitzung auf der Autobahn (Gummi, Kunststoff & Dichtungen altern auch zeitlich)',
                    damageCost: '1.600–2.600 €'
                  },
                  {
                    tier: 'orange',
                    km: '135.000–180.000 km • 9–11 J.',
                    action: 'Biturbo-Ladeluftschläuche tauschen & Partikelfilter samt Abgasventil reinigen',
                    cost: '480–820 €',
                    ifIgnored: 'Plötzlicher Leistungsverlust beim Überholen & verstopfter Auspuff (Gummi, Kunststoff & Dichtungen altern auch zeitlich)',
                    damageCost: '1.500–2.500 €'
                  },
                  {
                    tier: 'red',
                    km: '160.000–210.000 km • 11–13 J.',
                    action: 'Hintere Steuerkette & Spanner ersetzen (Getriebeausbau erforderlich)',
                    cost: '1.400–2.150 €',
                    ifIgnored: 'Reißende Einreihkette führt zum Totalschaden am Zylinderkopf (Bauteile & Flüssigkeiten altern auch mit den Jahren)',
                    damageCost: '4.000–6.000 €'
                  },
                  {
                    tier: 'orange',
                    km: '200.000–250.000 km • 13–15+ J.',
                    action: 'Injektoren prüfen, Turbo-Unterdruckventile & Getriebeöl/Schwungrad warten',
                    cost: '900–1.450 €',
                    ifIgnored: 'Ruckelnder Biturbo-Übergang, Qualm & Getriebeverschleiß (Bauteile & Flüssigkeiten altern auch mit den Jahren)',
                    damageCost: '2.200–3.400 €'
                  }
                ]
              },
              ru: {
                headline: 'Главный бестселлер Mercedes— двухступенчатый би-турбо 400 Н·м с огромным пробеговым потенциалом',
                strengths: [
                  'Малая даёт мгновенный подхват с 1 400 об/мин, а большая уверенно тянет на автобане (400 Н·м).',
                  'Мотор OM651 отлично изучен всеми сервисами и обеспечен запчастями.',
                  'Способен пройти 240 000–280 000+ км при замене масла каждые 10 000–15 000 км.'
                ],
                watchouts: [
                  'На машинах 2009–2011 гг. убедитесь в замене пьезофорсунок Delphi по отзыву и отсутствии звона задней цепи на холодную.',
                  'Проверяйте пластиковую помпу, патрубок у топливного фильтра и уплотнения теплообменника.'
                ],
                beforeYouBuy: [
                  'На машинах 2009–2011 годов проверьте отметку о замене проблемных пьезофорсунок по отзыву.',
                  'Ускорьтесь по трассе: треснувший патрубок битурбо или трещина впуска сразу вызывают аварийный режим.',
                  'Запустить дизель на холодную— работа должна быть ровной без стука форсунок и дыма.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50 000 км • 1–3 года',
                    action: 'Масло Low-Ash строго раз в 10–15 тыс. (не 25 тыс.!), топливный фильтр и выезд на трассу',
                    cost: '€190–310',
                    ifIgnored: 'Разжиженное масло изнашивает цепь и турбину, а пробки рано забивают фильтр сажи',
                    damageCost: '€1 600–2 800'
                  },
                  {
                    tier: 'yellow',
                    km: '50 000–100 000 км • 4–7 лет',
                    action: 'Сменить масло АКПП (60–80 тыс. / 5 лет), проверить старые к 6 годам ремень, шланги и шланги битурбо и помпу',
                    cost: '€380–620',
                    ifIgnored: 'Старая жидкость портит автомат, а пластик и резина к 6 годам теряют герметичность',
                    damageCost: '€1 400–2 400'
                  },
                  {
                    tier: 'yellow',
                    km: '100 000–140 000 км • 7–9 лет',
                    action: 'Заменить текущую пластиковую помпу и штуцер охлаждения у фильтра',
                    cost: '€380–620',
                    ifIgnored: 'Скрытая утечка антифриза приведёт к перегреву головки блока (резина, пластик и уплотнения стареют и по годам)',
                    damageCost: '€1 600–2 600'
                  },
                  {
                    tier: 'orange',
                    km: '135 000–180 000 км • 9–11 лет',
                    action: 'Заменить шланги битурбо-наддува, промыть сажевый фильтр и клапан ЕГР',
                    cost: '€480–820',
                    ifIgnored: 'Потеря тяги на обгоне и забитый выхлоп (резина, пластик и уплотнения стареют и по годам)',
                    damageCost: '€1 500–2 500'
                  },
                  {
                    tier: 'red',
                    km: '160 000–210 000 км • 11–13 лет',
                    action: 'Заменить заднюю цепь ГРМ и натяжитель (со снятием КПП)',
                    cost: '€1 400–2 150',
                    ifIgnored: 'Обрыв однорядной цепи полностью выводит двигатель из строя (узлы и жидкости также стареют с годами)',
                    damageCost: '€4 000–6 000'
                  },
                  {
                    tier: 'orange',
                    km: '200 000–250 000 км • 13–15+ лет',
                    action: 'Обслужить форсунки, вакуумные клапаны турбин и масло в АКПП/маховик',
                    cost: '€900–1 450',
                    ifIgnored: 'Провал между турбинами, дым и износ трансмиссии (узлы и жидкости также стареют с годами)',
                    damageCost: '€2 200–3 400'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 9.2,
            badges: {
              en: ['400 Nm Strong Mid-Range', 'No Downshift Needed To Pass'],
              de: ['400 Nm kräftiger Durchzug', 'Überholen ohne Herunterschalten'],
              ru: ['400 Н·м тяги в середине', 'Уверенный обгон без кикдауна']
            }
          }
        }
      }
    ]
  }
});
