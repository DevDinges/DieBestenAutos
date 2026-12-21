// ============================================================================
// AUTO DUEL -- Shared Engine: mb-3.0-om642-231
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'mb-3.0-om642-231',
  definition: {
    engines: [
      {
        id: 'mb-3.0-om642-231',
        fuelType: 'diesel',
        hp: 231,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@chain',
          peakTorque: '540 Nm @ 1,600 rpm',
          passingPunch: { en: 'Refined 540 Nm V6', de: 'Souveräner 540-Nm-V6', ru: 'Тяговитые 540 Н·м V6' }
        },
        subStats: {
          powertrainDurability: {
            score: 8.5,
            badges: {
              en: ['Updated 231 HP OM642 V6', 'Watch V-Valley Oil Cooler Seals'],
              de: ['Überarb. 231 PS OM642 V6', 'Ölkühlerdichtungen im V prüfen'],
              ru: ['Обновл. V6 OM642 (231 л.с.)', 'Прокладки теплообменника в развале']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'OM642 DE30 LA (231 HP) · 2,987 cc V6' },
                  {
                    k: 'architecture',
                    v: {
                      en: '72° V6 Aluminium Diesel · 540 Nm Torque Rating',
                      de: '72°-V6 Alu-Diesel · 540 Nm Drehmoment',
                      ru: 'V6 72° алюминиевый дизель · 540 Н·м крутящего момента'
                    }
                  }
                ],
                note: {
                  en: 'Ultimate all-season Autobahn cruiser combining 540 Nm V6 torque with effortless highway composure; watch V-valley oil cooler seals & intake swirl flaps.',
                  de: 'Ultimativer Allwetter-Autobahngleiter mit 540 Nm und hoher Autobahnruhe; Ölkühler im V und Drallklappen prüfen.',
                  ru: 'Идеальный всепогодный экспресс с 540 Н·м и уверенной тягой на трассе; проверяйте теплообменник и вихревые заслонки.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi',
              timingDrive: '@timingDynamic'
            },
            dossier: {
              en: {
                headline: 'Updated 231 HP / 540 Nm OM642 V6 (Shared with 231 HP C 350 CDI BlueEfficiency) + 4Matic AWD',
                strengths: [
                  'Facelift 2011+ builds upgraded the infamous V-valley oil cooler seals from orange to durable purple Viton.',
                  'Capable of 240,000–280,000+ km with timely 10,000–15,000 km oil changes.'
                ],
                watchouts: [
                  'On 2009–2010 builds, check for V-valley oil cooler leaks and turbo-drip damage to the EKAS swirl-flap motor.',
                  'Keep oil changes under 15,000 km and take regular highway runs to protect the DPF and turbo.'
                ],
                beforeYouBuy: [
                  'Start the engine cold and verify smooth idle with no injector knock or blue-grey smoke.',
                  'Check coolant level and inspect around the injectors and turbo pipes for oil mist or black tar.',
                  'Verify regular highway mileage and 10,000–15,000 km low-ash oil changes in the service book.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50,000 km • 1–3 yrs',
                    action: 'Annual 8-litre low-ash V6 diesel oil (10–15k), clean fuel filter & motorway runs for soot filter',
                    cost: '€220–350',
                    ifIgnored: 'Stretched oil services coke V6 turbo bearings & overload soot filter early',
                    damageCost: '€1,800–3,000'
                  },
                  {
                    tier: 'orange',
                    km: '50,000–100,000 km • 4–7 yrs',
                    action: 'Change 7G auto oil (60k / 4–5 yrs), check 6-yr aging red turbo intake seal/belt & 4MATIC transfer case & front differential oil',
                    cost: '€460–750',
                    ifIgnored: '500–620 Nm ages auto fluid fast & hardened 6-yr red rubber seal drips oil onto swirl motor',
                    damageCost: '€1,900–3,300'
                  },
                  {
                    tier: 'yellow',
                    km: '100,000–140,000 km • 7–9 yrs',
                    action: 'Change 7-speed gearbox, 4MATIC transfer case & front differential oil + turbo seal',
                    cost: '€450–700',
                    ifIgnored: 'Grinding AWD bearings, bumpy shifts & oil dripping onto flap motor (rubber/plastic & seals also harden with age)',
                    damageCost: '€2,200–3,800'
                  },
                  {
                    tier: 'red',
                    km: '140,000–190,000 km • 9–11 yrs',
                    action: 'Replace V-valley oil cooler seals & inspect front propshaft joint',
                    cost: '€1,050–1,650',
                    ifIgnored: 'Seized front shaft can smash the gearbox housing; oil ruins hoses (rubber/plastic & seals also harden with age)',
                    damageCost: '€3,500–6,000'
                  },
                  {
                    tier: 'orange',
                    km: '175,000–225,000 km • 11–13 yrs',
                    action: 'Clean soot filter, replace exhaust backpressure sensor & glow module',
                    cost: '€520–880',
                    ifIgnored: 'Limp-mode cutouts & winter starting trouble (components & fluids also degrade over years)',
                    damageCost: '€1,600–2,700'
                  },
                  {
                    tier: 'orange',
                    km: '210,000–250,000 km • 13–15+ yrs',
                    action: 'Check V6 timing chain, transfer case bearings & front 4MATIC driveshafts',
                    cost: '€1,300–2,100',
                    ifIgnored: 'Loud driveline whine & worn chain rattle on startup (components & fluids also degrade over years)',
                    damageCost: '€3,200–5,200'
                  }
                ]
              },
              de: {
                headline: 'Überarbeiteter 231-PS-V6 (technisch identisch zum C 350 CDI 231 PS) mit Allrad-Traktion',
                strengths: [
                  'Spätere Baujahre erhielten ab Werk die haltbareren lila Viton-Ölkühlerdichtungen.',
                  'Erreicht bei Ölwechseln alle 10.000–15.000 km rund 240.000–280.000+ km.'
                ],
                watchouts: [
                  'Vor-Facelift-Einheiten (2009–2010) auf Ölkühler-Undichtigkeit im V und den EKAS-Stellmotor kontrollieren.',
                  'Ölwechsel unter 15.000 km einhalten und regelmäßig Autobahn fahren, um DPF und Turbo zu schonen.'
                ],
                beforeYouBuy: [
                  'Am Getriebeübergang nach Ölpfützen (Ölkühler im V) und am Kreuzgelenk der vorderen Kardanwelle nach Spiel suchen.',
                  'Kalten Motor starten und auf ruhigen Leerlauf ohne Injektor-Nageln oder blauen Rauch achten.',
                  'Kühlmittelstand sowie Injektoren und Ladeluftrohre auf Ölnebel oder Verkokung prüfen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50.000 km • 1–3 J.',
                    action: 'Jährlich 8 Liter Low-Ash-V6-Öl (10–15 Tkm), Dieselfilter & regelmäßige Autobahn-Regeneration',
                    cost: '220–350 €',
                    ifIgnored: 'Überzogenes Altöl verkokt den großen V6-Turbolader & füllt den Partikelfilter früh',
                    damageCost: '1.800–3.000 €'
                  },
                  {
                    tier: 'orange',
                    km: '50.000–100.000 km • 4–7 J.',
                    action: '7G-Automatiköl (60 Tkm / 4–5 J.) wechseln, rote 6-J.-Turbodichtung/Riemen & 4MATIC-Verteilergetriebe- & Vorderachsöl prüfen',
                    cost: '460–750 €',
                    ifIgnored: '500–620 Nm altern Getriebeöl rasch; harte rote Dichtung tropft auf den Stellmotor',
                    damageCost: '1.900–3.300 €'
                  },
                  {
                    tier: 'yellow',
                    km: '100.000–140.000 km • 7–9 J.',
                    action: 'Automatik-, 4MATIC-Vorderachsöl & rote Turbodichtung tauschen',
                    cost: '450–700 €',
                    ifIgnored: 'Mahlende Allrad-Lager, harte Schaltung & verölter Klappenmotor (Gummi, Kunststoff & Dichtungen altern auch zeitlich)',
                    damageCost: '2.200–3.800 €'
                  },
                  {
                    tier: 'red',
                    km: '140.000–190.000 km • 9–11 J.',
                    action: 'Ölkühler-Dichtungen im V erneuern & vordere Kardanwelle prüfen',
                    cost: '1.050–1.650 €',
                    ifIgnored: 'Ausgeschlagenes Kardangelenk zerschlägt das Getriebegehäuse (Gummi, Kunststoff & Dichtungen altern auch zeitlich)',
                    damageCost: '3.500–6.000 €'
                  },
                  {
                    tier: 'orange',
                    km: '175.000–225.000 km • 11–13 J.',
                    action: 'Partikelfilter reinigen sowie Abgassensor & Glühsteuergerät tauschen',
                    cost: '520–880 €',
                    ifIgnored: 'Notlauf bei Volllast & Startprobleme bei Minusgraden (Bauteile & Flüssigkeiten altern auch mit den Jahren)',
                    damageCost: '1.600–2.700 €'
                  },
                  {
                    tier: 'orange',
                    km: '210.000–250.000 km • 13–15+ J.',
                    action: 'V6-Steuerkette, Verteilergetriebe-Lager & vordere Antriebswellen warten',
                    cost: '1.300–2.100 €',
                    ifIgnored: 'Lautes Heulen im Allradstrang & Kettenrasseln beim Start (Gummi, Kunststoff & Dichtungen altern auch zeitlich)',
                    damageCost: '3.200–5.200 €'
                  }
                ]
              },
              ru: {
                headline: 'Обновлённый V6 231 л.с. (идентичен C 350 CDI 231 л.с.) с постоянным полным приводом 4Matic',
                strengths: [
                  'Поздние версии с завода получили более стойкие фиолетовые прокладки теплообменника.',
                  'Способен пройти 240 000–280 000+ км при замене масла каждые 10 000–15 000 км.'
                ],
                watchouts: [
                  'На машинах 2009–2010 гг. проверять течь в развале V6 и сервопривод вихревых заслонок EKAS.',
                  'Меняйте масло чаще 15 000 км и регулярно выезжайте на трассу для защиты DPF и турбины.'
                ],
                beforeYouBuy: [
                  'Запустить дизель на холодную— работа должна быть ровной без стука форсунок и дыма.',
                  'Проверить уровень антифриза, форсунки и патрубки турбины на отсутствие нагара и подтёков масла.',
                  'Убедиться в трассовых пробегах и замене малозольного масла каждые 10 000–15 000 км.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50 000 км • 1–3 года',
                    action: 'Ежегодно 8 л малозольного масла (10–15 тыс. км), топливный фильтр и прогоны по трассе',
                    cost: '€220–350',
                    ifIgnored: 'Старое масло коксует турбину V6 и ускоряет засорение сажевого фильтра',
                    damageCost: '€1 800–3 000'
                  },
                  {
                    tier: 'orange',
                    km: '50 000–100 000 км • 4–7 лет',
                    action: 'Сменить масло 7G-Tronic (60 тыс. / 4–5 лет), проверить красное кольцо турбины (6 лет), раздатку и редуктор 4MATIC',
                    cost: '€460–750',
                    ifIgnored: 'Момент 500–620 Нм быстро старит масло, а дубовая к 6 годам резинка льёт на моторчик',
                    damageCost: '€1 900–3 300'
                  },
                  {
                    tier: 'yellow',
                    km: '100 000–140 000 км • 7–9 лет',
                    action: 'Сменить масло в АКПП, раздатке и переднем редукторе + кольцо турбины',
                    cost: '€450–700',
                    ifIgnored: 'Гул подшипников полного привода, пинки и поломка привода заслонок (узлы и жидкости также стареют с годами)',
                    damageCost: '€2 200–3 800'
                  },
                  {
                    tier: 'red',
                    km: '140 000–190 000 км • 9–11 лет',
                    action: 'Заменить прокладки теплообменника в развале и проверить передний кардан',
                    cost: '€1 050–1 650',
                    ifIgnored: 'Разбитая крестовина кардана пробивает корпус коробки передач (резина, пластик и уплотнения стареют и по годам)',
                    damageCost: '€3 500–6 000'
                  },
                  {
                    tier: 'orange',
                    km: '175 000–225 000 км • 11–13 лет',
                    action: 'Промыть сажевый фильтр, заменить датчик противодавления и блок розжига',
                    cost: '€520–880',
                    ifIgnored: 'Аварийный режим на трассе и проблемы с пуском зимой (узлы и жидкости также стареют с годами)',
                    damageCost: '€1 600–2 700'
                  },
                  {
                    tier: 'orange',
                    km: '210 000–250 000 км • 13–15+ лет',
                    action: 'Проверить цепь V6, подшипники раздатки и передние приводы 4MATIC',
                    cost: '€1 300–2 100',
                    ifIgnored: 'Гул в трансмиссии и треск цепи при запуске (узлы и жидкости также стареют с годами)',
                    damageCost: '€3 200–5 200'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 9.9,
            badges: {
              en: ['540 Nm Low-RPM Surge', 'Effortless 80–120 Passing'],
              de: ['540 Nm ab 1.400/min', 'Müheloses Überholen im 6.'],
              ru: ['540 Н·м с низов', 'Молниеносный обгон на трассе']
            }
          }
        }
      }
    ]
  }
});
