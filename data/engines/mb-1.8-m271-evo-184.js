// ============================================================================
// AUTO DUEL -- Shared Engine: mb-1.8-m271-evo-184
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'mb-1.8-m271-evo-184',
  definition: {
    engines: [
      {
        id: 'mb-1.8-m271-evo-184',
        fuelType: 'petrol',
        hp: 184,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@chain',
          peakTorque: '270 Nm @ 1,800 rpm',
          passingPunch: { en: 'Brisk 270 Nm Autobahn Pull', de: 'Flotter 270-Nm-Durchzug', ru: 'Уверенный подхват 270 Н·м' }
        },
        subStats: {
          powertrainDurability: {
            score: 4.6,
            badges: {
              en: ['M271 EVO Chain & Gear Risk', 'Check Verified Chain Overhaul'],
              de: ['M271 EVO Ketten- & Verstellerrisiko', 'Ketten-Beleg verlangen'],
              ru: ['Риск цепи и звёзд M271 EVO', 'Нужна история замены ГРМ']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'M271 EVO (184 HP) · 1,796 cc' },
                  {
                    k: 'architecture',
                    v: {
                      en: 'Inline-4 Direct-Injection Turbo · Simplex Chain',
                      de: 'Reihenvierzylinder Turbo-DI · Simplex-Kette',
                      ru: 'Рядный 4-цил. турбо DI · Цепь M271 EVO'
                    }
                  }
                ],
                note: {
                  en: 'Sub-8-second pace with sensible 7.8 L/100km economy; always confirm updated M271 EVO cam adjusters and chain on cold start.',
                  de: 'Unter 8 Sekunden auf 100 bei fairen 7,8 L/100km; unbedingt M271-EVO-Steuerkette und Versteller beim Kaltstart prüfen.',
                  ru: 'Разгон 7,8 с при умеренном расходе 7,8 л; обязательно проверьте цепь и муфты M271 EVO на холодную.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol',
              timingDrive: '@timingDynamic'
            },
            dossier: {
              en: {
                headline: 'Punchy 184 HP Turbo Four — Vulnerable M271 Timing Chain & Cam Adjusters',
                lowScoreReasons: [
                  'M271 EVO Timing Chain & Cam Gear Wear: Thin simplex timing chain and camshaft adjuster sprockets wear prematurely between 90,000 and 140,000 km (€1,800–€2,600 repair).',
                  'Short-Trip Petrol Dilution & Filter Housing Leaks: Fuel thinning the oil speeds up chain wear, while plastic oil-filter housings seep oil or coolant.'
                ],
                strengths: [
                  'Strong 270 Nm low-end turbo torque makes everyday passing effortless.',
                  'Can reach 200,000–250,000+ km once updated timing chain and cam gears are fitted and oil is changed every 10,000 km.'
                ],
                watchouts: [
                  'Check high-pressure fuel pump and thermostat housing for age seepage past 120,000 km.',
                  'Keep 10,000–12,000 km synthetic oil intervals to avoid fuel dilution.'
                ],
                beforeYouBuy: [
                  'Demand a dead-cold startup and listen for a 2-second metallic chain rattle or slow cranking.',
                  'Look for workshop invoices proving timing chain and camshaft adjuster gear replacement.',
                  'Check around the plastic oil filter housing and turbo pipes for wet oil or coolant spots.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50,000 km • 1–3 yrs',
                    action: 'Change synthetic oil every 10–12,000 km / 1 yr & flush brake fluid at 2 yrs (1.8L turbo 184 hp)',
                    cost: '€160–260',
                    ifIgnored: 'Long 25k oil intervals thin oil & wear the slim timing chain early',
                    damageCost: '€1,800–3,200'
                  },
                  {
                    tier: 'yellow',
                    km: '50,000–100,000 km • 4–7 yrs',
                    action: 'Change 5-AT/7G gearbox oil (60k / 4–5 yrs), fit cam-sensor oil blockers & check 6-yr rubber hoses',
                    cost: '€380–620',
                    ifIgnored: 'Aged gearbox oil shifts harshly & perished hoses/seals weep oil into wiring',
                    damageCost: '€1,500–2,600'
                  },
                  {
                    tier: 'yellow',
                    km: '100,000–135,000 km • 7–9 yrs',
                    action: 'Replace leaking oil filter housing seals & add oil-blocker wire leads',
                    cost: '€340–540',
                    ifIgnored: 'Coolant/oil mixing leak & engine oil damaging main wiring',
                    damageCost: '€1,400–2,400'
                  },
                  {
                    tier: 'red',
                    km: '115,000–155,000 km • 9–11 yrs',
                    action: 'Replace timing chain, tensioner & both variable cam gears',
                    cost: '€1,650–2,550',
                    ifIgnored: 'Skipped chain destroys cylinder head valves in seconds (components & fluids also degrade over years)',
                    damageCost: '€4,200–6,200'
                  },
                  {
                    tier: 'orange',
                    km: '150,000–195,000 km • 11–13 yrs',
                    action: 'Check high-pressure fuel pump, injectors & clean intake valves',
                    cost: '€600–1,000',
                    ifIgnored: 'Hard starts, petrol in engine oil & sluggish passing power (rubber/plastic & seals also harden with age)',
                    damageCost: '€1,800–2,900'
                  },
                  {
                    tier: 'orange',
                    km: '190,000–240,000 km • 13–15+ yrs',
                    action: 'Replace turbo oil/coolant pipes, thermostat & 7-speed gearbox oil',
                    cost: '€580–900',
                    ifIgnored: 'Turbo oil leaks onto exhaust & jerky automatic shifts (rubber/plastic & seals also harden with age)',
                    damageCost: '€1,800–2,800'
                  }
                ]
              },
              de: {
                headline: 'Durchzugsstarker 184-PS-Turbo — M271-Steuerkette & Nockenwellenversteller anfällig',
                lowScoreReasons: [
                  'Verschleiß von M271-Steuerkette & Verstellern: Die dünne Simplex-Kette und beide Nockenwellenversteller verschleißen oft zwischen 90.000 und 140.000 km (1.800–2.600 €).',
                  'Ölverdünnung durch Kurzstrecken & Ölfiltergehäuse: Benzin im Öl beschleunigt den Kettenverschleiß; das Kunststoff-Ölfiltergehäuse wird oft undicht.'
                ],
                strengths: [
                  'Kräftige 270 Nm Drehmoment ab niedrigster Drehzahl sorgen für souveränen Alltagsdurchzug.',
                  'Erreicht 200.000–250.000+ km, sobald Kette & Versteller erneuert sind und Öl alle 10.000 km gewechselt wird.'
                ],
                watchouts: [
                  'Hochdruck-Kraftstoffpumpe und Thermostatgehäuse ab ca. 120.000 km auf Undichtigkeit prüfen.',
                  'Ölwechsel alle 10.000–12.000 km einhalten, um Ölverdünnung zu begrenzen.'
                ],
                beforeYouBuy: [
                  'Echten Kaltstart verlangen und genau auf kurzes Kettenrasseln oder langsames Durchdrehen achten.',
                  'Rechnungen über bereits erneuerte Steuerkette und Nockenwellenversteller prüfen.',
                  'Rund um das Kunststoff-Ölfiltergehäuse und die Turborohre auf Öl- oder Kühlmittelspuren schauen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50.000 km • 1–3 J.',
                    action: 'Motoröl alle 10–12.000 km / 1 J. wechseln & Bremsflüssigkeit alle 2 J. (1.8L Turbo 184 PS)',
                    cost: '160–260 €',
                    ifIgnored: 'Zu lange 25.000er-Intervalle lassen die schmale Steuerkette früh verschleißen',
                    damageCost: '1.800–3.200 €'
                  },
                  {
                    tier: 'yellow',
                    km: '50.000–100.000 km • 4–7 J.',
                    action: 'Automatiköl (60 Tkm / 4–5 J.) wechseln, Ölstoppkabel verbauen & 6-J.-Schläuche prüfen',
                    cost: '380–620 €',
                    ifIgnored: 'Gealtertes Getriebeöl schaltet hart & poröse 6-J.-Dichtungen ölen den Kabelbaum ein',
                    damageCost: '1.500–2.600 €'
                  },
                  {
                    tier: 'yellow',
                    km: '100.000–135.000 km • 7–9 J.',
                    action: 'Ölfiltergehäuse abdichten & Ölstoppkabel an den Verstellmagneten verbauen',
                    cost: '340–540 €',
                    ifIgnored: 'Öl-/Wasserverlust sowie verölter Motorkabelbaum (Gummi, Kunststoff & Dichtungen altern auch zeitlich)',
                    damageCost: '1.400–2.400 €'
                  },
                  {
                    tier: 'red',
                    km: '115.000–155.000 km • 9–11 J.',
                    action: 'Steuerkette, Spanner & beide Nockenwellenversteller erneuern',
                    cost: '1.650–2.550 €',
                    ifIgnored: 'Übersprungene Kette zerstört die Ventile im Zylinderkopf (Bauteile & Flüssigkeiten altern auch mit den Jahren)',
                    damageCost: '4.200–6.200 €'
                  },
                  {
                    tier: 'orange',
                    km: '150.000–195.000 km • 11–13 J.',
                    action: 'Hochdruckpumpe & Injektoren prüfen sowie Einlassventile reinigen',
                    cost: '600–1.000 €',
                    ifIgnored: 'Startprobleme, Ölverdünnung durch Benzin & zäher Durchzug (Gummi, Kunststoff & Dichtungen altern auch zeitlich)',
                    damageCost: '1.800–2.900 €'
                  },
                  {
                    tier: 'orange',
                    km: '190.000–240.000 km • 13–15+ J.',
                    action: 'Turbo-Leitungen, Thermostat & Automatikgetriebeöl wechseln',
                    cost: '580–900 €',
                    ifIgnored: 'Öltropfen auf dem Auspuff & ruckelige Gangwechsel (Gummi, Kunststoff & Dichtungen altern auch zeitlich)',
                    damageCost: '1.800–2.800 €'
                  }
                ]
              },
              ru: {
                headline: 'Бодрый турбо 184 л.с. — уязвимые цепь ГРМ и фазорегуляторы M271 EVO',
                lowScoreReasons: [
                  'Износ цепи и звёзд распредвалов M271 EVO: Однорядная цепь и фазорегуляторы часто требуют замены уже к 90–140 тыс. км (€1 800–2 600).',
                  'Разжижение масла бензином и течи корпуса фильтра: Короткие поездки ускоряют износ цепи, а пластиковый стакан фильтра часто подтекает.'
                ],
                strengths: [
                  'Уверенные 270 Н·м тяги с низов делают обгоны в городе и на трассе лёгкими.',
                  'Проходит 200 000–250 000+ км после обновления цепи со звёздами и при замене масла каждые 10 000 км.'
                ],
                watchouts: [
                  'Проверяйте ТНВД и корпус термостата на течи после 120 000 км.',
                  'Соблюдайте короткие интервалы смены масла (10–12 тыс. км).'
                ],
                beforeYouBuy: [
                  'Выполнить холодный пуск и послушать отсутствие 2-секундного треска цепи.',
                  'Запросить заказ-наряды на замену цепи и фазорегуляторов распредвалов.',
                  'Осмотреть пластиковый корпус фильтра и патрубки турбины на подтёки масла и антифриза.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50 000 км • 1–3 года',
                    action: 'Менять масло каждые 10–12 тыс. км / 1 год и тормозную жидкость раз в 2 года (1.8 турбо 184 л.с.)',
                    cost: '€160–260',
                    ifIgnored: 'Редкие ТО по 25 тыс. км быстро изнашивают тонкую цепь ГРМ',
                    damageCost: '€1 800–3 200'
                  },
                  {
                    tier: 'yellow',
                    km: '50 000–100 000 км • 4–7 лет',
                    action: 'Сменить масло в АКПП (60 тыс. / 4–5 лет), поставить маслосъёмные жгуты и проверить шланги',
                    cost: '€380–620',
                    ifIgnored: 'Старое масло даёт пинки, а рассохшиеся к 6 годам трубки и уплотнения текут',
                    damageCost: '€1 500–2 600'
                  },
                  {
                    tier: 'yellow',
                    km: '100 000–135 000 км • 7–9 лет',
                    action: 'Заменить прокладки корпуса фильтра и поставить защитные жгуты датчиков',
                    cost: '€340–540',
                    ifIgnored: 'Течь масла с антифризом и попадание масла в проводку мотора (резина, пластик и уплотнения стареют и по годам)',
                    damageCost: '€1 400–2 400'
                  },
                  {
                    tier: 'red',
                    km: '115 000–155 000 км • 9–11 лет',
                    action: 'Заменить цепь ГРМ, натяжитель и оба фазорегулятора',
                    cost: '€1 650–2 550',
                    ifIgnored: 'Перескок цепи приводит к встрече поршней с клапанами (узлы и жидкости также стареют с годами)',
                    damageCost: '€4 200–6 200'
                  },
                  {
                    tier: 'orange',
                    km: '150 000–195 000 км • 11–13 лет',
                    action: 'Проверить ТНВД с форсунками и очистить впускные клапаны от нагара',
                    cost: '€600–1 000',
                    ifIgnored: 'Трудный пуск, разжижение масла бензином и падение мощности (узлы и жидкости также стареют с годами)',
                    damageCost: '€1 800–2 900'
                  },
                  {
                    tier: 'orange',
                    km: '190 000–240 000 км • 13–15+ лет',
                    action: 'Заменить трубки турбины, термостат и масло в 7-ступенчатом автомате',
                    cost: '€580–900',
                    ifIgnored: 'Подтекание масла на выпуск и толчки автоматической коробки (резина, пластик и уплотнения стареют и по годам)',
                    damageCost: '€1 800–2 800'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 7.1,
            badges: {
              en: ['270 Nm Boost From Low RPM', 'Easy Highway Overtaking'],
              de: ['270 Nm früher Schub', 'Guter Durchzug auf Autobahn'],
              ru: ['270 Н·м ровной тяги', 'Лёгкий обгон на трассе']
            }
          }
        }
      }
    ]
  }
});
