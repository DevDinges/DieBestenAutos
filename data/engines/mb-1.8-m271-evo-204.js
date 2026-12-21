// ============================================================================
// AUTO DUEL -- Shared Engine: mb-1.8-m271-evo-204
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'mb-1.8-m271-evo-204',
  definition: {
    engines: [
      {
        id: 'mb-1.8-m271-evo-204',
        fuelType: 'petrol',
        hp: 204,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@chain',
          peakTorque: '310 Nm @ 2,000 rpm',
          passingPunch: { en: 'Strong 310 Nm Mid-Range', de: 'Kräftige 310 Nm Durchzug', ru: 'Мощная тяга 310 Н·м' }
        },
        subStats: {
          powertrainDurability: {
            score: 4.6,
            badges: {
              en: ['High-Output M271 EVO', 'Timing Chain & Turbo Heat Watch'],
              de: ['Hochbelasteter M271 EVO', 'Steuerkette & Turbo-Öl prüfen'],
              ru: ['Форсированный M271 EVO', 'Контроль цепи ГРМ и турбины']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'M271 EVO (204 HP) · 1,796 cc' },
                  {
                    k: 'architecture',
                    v: {
                      en: 'Inline-4 High-Boost Turbo DI · 310 Nm',
                      de: 'Reihenvierzylinder High-Boost Turbo · 310 Nm',
                      ru: 'Рядный 4-цил. форсированный турбо · 310 Н·м'
                    }
                  }
                ],
                note: {
                  en: 'Matches the old V6 for speed (7.2 s) while saving 1.5–2.0 L/100km; higher boost makes M271 EVO chain & cam-phaser maintenance vital.',
                  de: 'So schnell wie der alte V6 (7,2 s) bei 1,5–2 L weniger Verbrauch; M271-EVO-Kette und Versteller sind Pflicht-Check.',
                  ru: 'Едет на уровне старого V6 (7,2 с), но заметно экономичнее; строго следите за цепью и муфтами M271 EVO.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol',
              timingDrive: '@timingDynamic'
            },
            dossier: {
              en: {
                headline: 'High-Boost 204 HP Turbo — High-Stress M271 Timing Chain & Cam Gear Risk',
                lowScoreReasons: [
                  'Premature M271 EVO Timing Chain & Cam Adjuster Failure: Pushing 204 HP / 310 Nm through a thin simplex timing chain wears the chain and camshaft adjuster sprockets between 80,000 and 130,000 km (€1,800–€2,800 repair).',
                  'Short-Trip Fuel Dilution & Oil Filter Housing Leaks: Petrol diluting the engine oil speeds up chain and turbo bearing wear, while plastic oil-filter/coolant housings leak.'
                ],
                strengths: [
                  'Strong 310 Nm turbo punch with a light 4-cylinder front-axle balance.',
                  'Can reach 200,000–240,000+ km once updated timing chain/cam gears are fitted and oil is changed every 10,000 km.'
                ],
                watchouts: [
                  'Inspect turbo oil-feed/coolant lines and crankcase breather hoses for heat-hardened seepage.',
                  'Verify high-pressure fuel pump behavior — rough cold starts can warn of fuel pressure wear.'
                ],
                beforeYouBuy: [
                  'Demand documented invoices showing the timing chain and both camshaft adjuster gears were replaced.',
                  'Start the engine dead cold and listen for a 2-second metallic chain rattle or slow cranking.',
                  'Smell the oil dipstick for raw petrol and check the plastic oil filter housing for oil or coolant puddles.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50,000 km • 1–3 yrs',
                    action: 'Change synthetic oil every 10–12,000 km / 1 yr & flush brake fluid at 2 yrs (high-output 204 hp turbo)',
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
                    km: '100,000–130,000 km • 7–9 yrs',
                    action: 'Reseal plastic oil filter housing, cam magnets & boost hoses',
                    cost: '€360–580',
                    ifIgnored: 'Boost drops under load & oil damages engine wiring (rubber/plastic & seals also harden with age)',
                    damageCost: '€1,500–2,500'
                  },
                  {
                    tier: 'red',
                    km: '110,000–150,000 km • 9–11 yrs',
                    action: 'Replace timing chain, tensioner & both cam adjuster gears',
                    cost: '€1,700–2,600',
                    ifIgnored: 'Jumped chain & heavy internal engine valve damage (components & fluids also degrade over years)',
                    damageCost: '€4,200–6,400'
                  },
                  {
                    tier: 'orange',
                    km: '145,000–185,000 km • 11–13 yrs',
                    action: 'Replace turbo oil/coolant lines & check high-pressure fuel pump',
                    cost: '€650–1,050',
                    ifIgnored: 'Burnt oil smoke, fuel dilution & starved turbo bearings (rubber/plastic & seals also harden with age)',
                    damageCost: '€2,000–3,200'
                  },
                  {
                    tier: 'orange',
                    km: '185,000–235,000 km • 13–15+ yrs',
                    action: 'Clean intake valve carbon, swap water pump & service automatic transmission',
                    cost: '€650–1,000',
                    ifIgnored: 'Misfires under full throttle & worn gearbox clutches (rubber/plastic & seals also harden with age)',
                    damageCost: '€1,900–3,000'
                  }
                ]
              },
              de: {
                headline: 'Starker 204-PS-Turbo — höchste Belastung für die anfällige M271-Steuerkette',
                lowScoreReasons: [
                  'Vorzeitiger Verschleiß von Steuerkette & Nockenwellenverstellern (M271 EVO): 204 PS / 310 Nm belasten die dünne Simplex-Kette stark — Kettenlängung und eingelaufene Versteller treten oft schon bei 80.000–130.000 km auf (1.800–2.800 €).',
                  'Ölverdünnung durch Kurzstrecken & Ölfiltergehäuse: Kraftstoff im Öl beschleunigt Ketten- und Turboverschleiß; zudem werden Kunststoff-Ölfiltergehäuse häufig undicht.'
                ],
                strengths: [
                  'Kräftige 310 Nm Drehmoment bei angenehm geringem Gewicht auf der Vorderachse.',
                  'Erreicht 200.000–240.000+ km, sobald Kette & Versteller erneuert sind und Öl alle 10.000 km gewechselt wird.'
                ],
                watchouts: [
                  'Öl- und Kühlmittelleitungen am Turbolader sowie Kurbelgehäuse-Schläuche auf Hitze-Alterung prüfen.',
                  'Auf sauberes Startverhalten achten — langes Orgeln deutet oft auf die Hochdruck-Kraftstoffpumpe hin.'
                ],
                beforeYouBuy: [
                  'Rechnungen verlangen, die den Tausch von Steuerkette und beiden Nockenwellenverstellern belegen.',
                  'Motor völlig kalt starten und genau auf 2-sekündiges Kettenrasseln oder träges Anspringen achten.',
                  'Am Ölmessstab riechen (Benzingeruch?) und das Kunststoff-Ölfiltergehäuse auf Öl-/Kühlmittelspuren prüfen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50.000 km • 1–3 J.',
                    action: 'Motoröl alle 10–12.000 km / 1 J. wechseln & Bremsflüssigkeit alle 2 J. (starker 204-PS-Turbo)',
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
                    km: '100.000–130.000 km • 7–9 J.',
                    action: 'Ölfiltergehäuse, Verstellmagnete & Ladedruckschläuche erneuern',
                    cost: '360–580 €',
                    ifIgnored: 'Leistungsabfall unter Last & Kriechöl im Kabelbaum (Gummi, Kunststoff & Dichtungen altern auch zeitlich)',
                    damageCost: '1.500–2.500 €'
                  },
                  {
                    tier: 'red',
                    km: '110.000–150.000 km • 9–11 J.',
                    action: 'Steuerkette, Spanner & beide Nockenwellenversteller ersetzen',
                    cost: '1.700–2.600 €',
                    ifIgnored: 'Kettenübersprung mit schwerem Motorschaden an den Ventilen (Bauteile & Flüssigkeiten altern auch mit den Jahren)',
                    damageCost: '4.200–6.400 €'
                  },
                  {
                    tier: 'orange',
                    km: '145.000–185.000 km • 11–13 J.',
                    action: 'Turbo-Öl-/Kühlleitungen tauschen & Hochdruckpumpe prüfen',
                    cost: '650–1.050 €',
                    ifIgnored: 'Ölrauch, Ölverdünnung durch Benzin & trockengelaufener Turbo (Gummi, Kunststoff & Dichtungen altern auch zeitlich)',
                    damageCost: '2.000–3.200 €'
                  },
                  {
                    tier: 'orange',
                    km: '185.000–235.000 km • 13–15+ J.',
                    action: 'Einlassventile reinigen, Wasserpumpe erneuern & Getriebeöl wechseln',
                    cost: '650–1.000 €',
                    ifIgnored: 'Zündaussetzer bei Vollgas & verschleißende Getriebekupplungen (Gummi, Kunststoff & Dichtungen altern auch zeitlich)',
                    damageCost: '1.900–3.000 €'
                  }
                ]
              },
              ru: {
                headline: 'Мощный 204-сильный турбо — повышенный риск износа цепи и звёзд M271 EVO',
                lowScoreReasons: [
                  'Растяжение тонкой цепи ГРМ и износ фазорегуляторов (M271 EVO): Высокий наддув (204 л.с. / 310 Н·м) ускоряет износ однорядной цепи и муфт распредвалов уже к 80–130 тыс. км (ремонт €1 800–2 800).',
                  'Разжижение масла бензином и течи корпуса фильтра: Попадание топлива в масло в городе губит цепь и турбину, а пластиковый стакан фильтра часто подтекает.'
                ],
                strengths: [
                  'Мощная тяга 310 Н·м в сочетании с лёгкой 4-цилиндровой передней осью.',
                  'Проходит 200 000–240 000+ км после замены цепи со звёздами и при замене масла каждые 10 000 км.'
                ],
                watchouts: [
                  'Следите за масляными и водяными трубками турбины и шлангами вентиляции картера.',
                  'Долгий запуск на холодную часто указывает на износ ТНВД.'
                ],
                beforeYouBuy: [
                  'Запросить чеки о замене цепи ГРМ вместе с обоими фазорегуляторами распредвалов.',
                  'Выполнить полностью холодный запуск и послушать 2-секундный треск цепи или долгий пуск.',
                  'Понюхать масляный щуп (нет ли запаха бензина) и осмотреть пластиковый корпус фильтра на подтёки.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50 000 км • 1–3 года',
                    action: 'Менять масло каждые 10–12 тыс. км / 1 год и тормозную жидкость раз в 2 года (мощный 204-сильный турбо)',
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
                    km: '100 000–130 000 км • 7–9 лет',
                    action: 'Переуплотнить корпус фильтра, датчики спереди и патрубки наддува',
                    cost: '€360–580',
                    ifIgnored: 'Провалы тяги и попадание масла в электропроводку (резина, пластик и уплотнения стареют и по годам)',
                    damageCost: '€1 500–2 500'
                  },
                  {
                    tier: 'red',
                    km: '110 000–150 000 км • 9–11 лет',
                    action: 'Заменить цепь ГРМ, натяжитель и оба фазорегулятора',
                    cost: '€1 700–2 600',
                    ifIgnored: 'Перескок цепи с серьёзным повреждением клапанов (узлы и жидкости также стареют с годами)',
                    damageCost: '€4 200–6 400'
                  },
                  {
                    tier: 'orange',
                    km: '145 000–185 000 км • 11–13 лет',
                    action: 'Заменить трубки охлаждения и масла турбины, проверить ТНВД',
                    cost: '€650–1 050',
                    ifIgnored: 'Дым от сгоревшего масла и износ подшипников турбины (узлы и жидкости также стареют с годами)',
                    damageCost: '€2 000–3 200'
                  },
                  {
                    tier: 'orange',
                    km: '185 000–235 000 км • 13–15+ лет',
                    action: 'Очистить клапаны от нагара, поменять помпу и масло в АКПП',
                    cost: '€650–1 000',
                    ifIgnored: 'Пропуски зажигания под нагрузкой и износ фрикционов коробки (резина, пластик и уплотнения стареют и по годам)',
                    damageCost: '€1 900–3 000'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 7.7,
            badges: {
              en: ['310 Nm Strong Mid-Range', 'No Downshift Needed To Pass'],
              de: ['310 Nm kräftiger Durchzug', 'Überholen ohne Herunterschalten'],
              ru: ['310 Н·м тяги в середине', 'Уверенный обгон без кикдауна']
            }
          }
        }
      }
    ]
  }
});
