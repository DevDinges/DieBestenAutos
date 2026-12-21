// ============================================================================
// AUTO DUEL -- Shared Engine: mb-2.1-om651-136
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'mb-2.1-om651-136',
  definition: {
    engines: [
      {
        id: 'mb-2.1-om651-136',
        fuelType: 'diesel',
        hp: 136,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@chain',
          peakTorque: '360 Nm @ 1,600 rpm',
          passingPunch: { en: 'Strong 360 Nm Mid-Range', de: 'Souveräne 360 Nm Durchzug', ru: 'Уверенная тяга 360 Н·м' }
        },
        subStats: {
          powertrainDurability: {
            score: 8,
            badges: {
              en: ['360 Nm OM651 Workhorse', 'Verify Injector Recall & Chain'],
              de: ['360 Nm OM651 Dauerläufer', 'Injektor-Rückruf & Kette prüfen'],
              ru: ['Тяговитый OM651 (360 Н·м)', 'Проверить форсунки и цепь']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'OM651 DE22 LA · 2,143 cc' },
                  {
                    k: 'architecture',
                    v: {
                      en: 'Inline-4 Cast-Iron Diesel · Single Turbo + 360 Nm',
                      de: 'Reihenvierzylinder Grauguss · Mono-Turbo + 360 Nm',
                      ru: 'Рядный 4-цил. чугун · Одна турбина + 360 Н·м'
                    }
                  }
                ],
                note: {
                  en: 'Huge 90 Nm torque jump over the older OM646 C200 CDI while burning less fuel (1,200 km range); inspect coolant flange and rear timing chain.',
                  de: 'Satte 90 Nm mehr als der alte OM646 bei geringerem Verbrauch (1.200 km Reichweite); Kühlwasserstutzen & hintere Kette prüfen.',
                  ru: 'На 90 Н·м тяговитее старого OM646 при меньшем расходе (1 200 км на баке); следите за фланцем ОЖ и задней цепью.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi',
              timingDrive: '@timingDynamic'
            },
            dossier: {
              en: {
                headline: 'Huge 360 Nm Upgrade Over Earlier OM646— High-Mileage Champion Once Recall-Updated',
                strengths: [
                  'Despite keeping 136 HP for German insurance classes, torque jumps from 270 to 360 Nm for far stronger real-world flexibility.',
                  'Updated post-2011 OM651 units routinely clock 300,000–450,000 km on European highways.'
                ],
                watchouts: [
                  '2009–2011 cars must have had the Delphi piezo-injector replacement completed; listen for rear-mounted simplex timing chain rattle on cold start.',
                  'Inspect plastic water pump / thermostat neck coolant leaks and oil-cooler housing seals.'
                ],
                beforeYouBuy: [
                  'Listen closely on a cold start near the dashboard firewall— the timing chain is at the rear and rattling means an expensive job.',
                  'Check service invoices to verify early piezo fuel injectors were swapped under the factory recall.',
                  'Inspect around the left engine mount and plastic fuel filter neck for dried coolant leaks.'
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
                    action: 'Change 5-AT/7G auto oil (60–80k / 5 yrs) & check 6-yr aging rubber belt, hoses & plastic coolant housing & recall injectors',
                    cost: '€380–620',
                    ifIgnored: 'Aged automatic oil shifts hard & 6-yr heat-aged plastic/rubber leaks coolant/boost',
                    damageCost: '€1,400–2,400'
                  },
                  {
                    tier: 'yellow',
                    km: '100,000–140,000 km • 7–9 yrs',
                    action: 'Replace leaking plastic water pump & plastic coolant housing neck',
                    cost: '€380–620',
                    ifIgnored: 'Stealthy coolant leaks causing sudden overheating warning (rubber/plastic & seals also harden with age)',
                    damageCost: '€1,500–2,500'
                  },
                  {
                    tier: 'orange',
                    km: '135,000–180,000 km • 9–11 yrs',
                    action: 'Swap split boost hose, clean soot filter & service gearbox oil',
                    cost: '€480–800',
                    ifIgnored: 'Loss of boost power, warning lights & harsh shifting (rubber/plastic & seals also harden with age)',
                    damageCost: '€1,400–2,400'
                  },
                  {
                    tier: 'red',
                    km: '165,000–215,000 km • 11–13 yrs',
                    action: 'Replace stretched rear timing chain & guides (gearbox-out work)',
                    cost: '€1,350–2,100',
                    ifIgnored: 'Snapped timing chain destroying valves and camshafts (components & fluids also degrade over years)',
                    damageCost: '€3,800–5,800'
                  },
                  {
                    tier: 'orange',
                    km: '200,000–250,000 km • 13–15+ yrs',
                    action: 'Service diesel injectors, glow plugs & worn dual-mass flywheel / clutch',
                    cost: '€850–1,400',
                    ifIgnored: 'Rattling vibration at idle & slipping clutch under highway load (rubber/plastic & seals also harden with age)',
                    damageCost: '€2,000–3,100'
                  }
                ]
              },
              de: {
                headline: '90 Nm stärker als der alte OM646— nach Injektor-Update ein erstklassiger Langstreckenläufer',
                strengths: [
                  'Bei identischen 136 PS bietet der OM651 spürbar mehr Durchzug als der frühe OM646.',
                  'Ab Modelljahr 2012 technisch ausgereift für 300.000+ km.',
                  'Erreicht bei Ölwechseln alle 10.000–15.000 km rund 240.000–280.000+ km.'
                ],
                watchouts: [
                  'Baujahre 2009–2011 zwingend auf erfolgte Delphi-Injektor-Umrüstung prüfen; auf Rasseln der hinteren Steuerkette achten.',
                  'Kunststoff-Wasserpumpe und Ölfiltergehäuse-Dichtungen auf Dichtheit kontrollieren.'
                ],
                beforeYouBuy: [
                  'Nach Belegen fragen, ob anfällige frühe Piezo-Injektoren per Rückruf gegen die haltbareren Injektoren getauscht wurden.',
                  'Links am Motor und am Kraftstofffilter-Stutzen nach angetrockneten Kühlwasser-Spuren suchen.',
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
                    action: 'Automatiköl (60–80 Tkm / 5 J.) wechseln sowie 6-J.-Keilriemen, Schläuche & Kühlwasserstutzen & Injektoren prüfen',
                    cost: '380–620 €',
                    ifIgnored: 'Altes Getriebeöl ruckt & gealterte Kunststoff-/Gummiteile verlieren Wasser oder Druck',
                    damageCost: '1.400–2.400 €'
                  },
                  {
                    tier: 'yellow',
                    km: '100.000–140.000 km • 7–9 J.',
                    action: 'Kunststoff-Wasserpumpe & undichten Kühlwasserstutzen vorsorglich tauschen',
                    cost: '380–620 €',
                    ifIgnored: 'Schleichender Wasserverlust bis zur Überhitzung auf langer Fahrt (Gummi, Kunststoff & Dichtungen altern auch zeitlich)',
                    damageCost: '1.500–2.500 €'
                  },
                  {
                    tier: 'orange',
                    km: '135.000–180.000 km • 9–11 J.',
                    action: 'Ladedruckschlauch ersetzen, Partikelfilter reinigen & Getriebeöl wechseln',
                    cost: '480–800 €',
                    ifIgnored: 'Notlauf unter Last, Warnleuchten & ruckelnde Gangwechsel (Gummi, Kunststoff & Dichtungen altern auch zeitlich)',
                    damageCost: '1.400–2.400 €'
                  },
                  {
                    tier: 'red',
                    km: '165.000–215.000 km • 11–13 J.',
                    action: 'Hintere Steuerkette & Spanner tauschen (Ausbau des Getriebes nötig)',
                    cost: '1.350–2.100 €',
                    ifIgnored: 'Reißende Steuerkette mit schwerem Motorschaden im Zylinderkopf (Bauteile & Flüssigkeiten altern auch mit den Jahren)',
                    damageCost: '3.800–5.800 €'
                  },
                  {
                    tier: 'orange',
                    km: '200.000–250.000 km • 13–15+ J.',
                    action: 'Injektoren prüfen, Glühkerzen erneuern & Zweimassenschwungrad warten',
                    cost: '850–1.400 €',
                    ifIgnored: 'Klappern im Stand & durchrutschende Kupplung bei Überholmanövern (Bauteile & Flüssigkeiten altern auch mit den Jahren)',
                    damageCost: '2.000–3.100 €'
                  }
                ]
              },
              ru: {
                headline: 'На 90 Н·м тяговитее прежнего OM646— отличный трассовый дизель после отзывной кампании',
                strengths: [
                  'При тех же 136 л.с. (выгодная страховка в Германии) едет намного увереннее старого OM646.',
                  'Машины 2012–2014 гг. спокойно выхаживают за 350 тыс. км.',
                  'Способен пройти 240 000–280 000+ км при замене масла каждые 10 000–15 000 км.'
                ],
                watchouts: [
                  'На авто 2009–2011 гг. проверить замену проблемных форсунок Delphi и отсутствие шума задней цепи ГРМ.',
                  'Осматривать пластиковый узел помпы/термостата и прокладки теплообменника.'
                ],
                beforeYouBuy: [
                  'На холодную прислушайтесь в районе щита салона: цепь стоит сзади, и её лязг означает дорогой ремонт.',
                  'Уточните по чекам, заменили ли ранние капризные пьезофорсунки по отзывной кампании на надёжные.',
                  'Осмотрите левую часть мотора и штуцер топливного фильтра на следы подтекающего антифриза.'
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
                    action: 'Сменить масло АКПП (60–80 тыс. / 5 лет), проверить старые к 6 годам ремень, шланги и пластиковый патрубок и форсунки',
                    cost: '€380–620',
                    ifIgnored: 'Старая жидкость портит автомат, а пластик и резина к 6 годам теряют герметичность',
                    damageCost: '€1 400–2 400'
                  },
                  {
                    tier: 'yellow',
                    km: '100 000–140 000 км • 7–9 лет',
                    action: 'Заменить текущую пластиковую помпу и штуцер системы охлаждения',
                    cost: '€380–620',
                    ifIgnored: 'Незаметная потеря антифриза и перегрев на трассе (резина, пластик и уплотнения стареют и по годам)',
                    damageCost: '€1 500–2 500'
                  },
                  {
                    tier: 'orange',
                    km: '135 000–180 000 км • 9–11 лет',
                    action: 'Заменить лопнувший шланг наддува, промыть сажевый фильтр и сменить масло КПП',
                    cost: '€480–800',
                    ifIgnored: 'Падение тяги, аварийный режим и жёсткие переключения (резина, пластик и уплотнения стареют и по годам)',
                    damageCost: '€1 400–2 400'
                  },
                  {
                    tier: 'red',
                    km: '165 000–215 000 км • 11–13 лет',
                    action: 'Заменить заднюю цепь ГРМ и натяжитель (со снятием коробки передач)',
                    cost: '€1 350–2 100',
                    ifIgnored: 'Обрыв цепи с тяжёлым разрушением головки блока (узлы и жидкости также стареют с годами)',
                    damageCost: '€3 800–5 800'
                  },
                  {
                    tier: 'orange',
                    km: '200 000–250 000 км • 13–15+ лет',
                    action: 'Проверить форсунки, свечи накала и заменить двухмассовый маховик/сцепление',
                    cost: '€850–1 400',
                    ifIgnored: 'Стук на холостых и пробуксовка при обгоне (узлы и жидкости также стареют с годами)',
                    damageCost: '€2 000–3 100'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 8.6,
            badges: {
              en: ['360 Nm Strong Mid-Range', 'No Downshift Needed To Pass'],
              de: ['360 Nm kräftiger Durchzug', 'Überholen ohne Herunterschalten'],
              ru: ['360 Н·м тяги в середине', 'Уверенный обгон без кикдауна']
            }
          }
        }
      }
    ]
  }
});
