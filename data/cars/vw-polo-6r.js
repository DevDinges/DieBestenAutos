// ============================================================================
// AUTO DUEL -- Vehicle Dossier: VW Polo V (6R/6C) (2009-2017)
// Hero spec: 5-door 6C Facelift Comfortline in Pure White (LC9A) with LEDs
// ============================================================================
registerAutoDuelVehicle({
  roster: {
    id: 'vw-polo-6r',
    number: '38',
    carType: 'subcompact',
    gridOrder: 38,
    gridLabel: 'VW Polo (6R/6C)',
    yearMake: '2009-2017 VOLKSWAGEN',
    shortTitle: 'POLO (6R/6C)',
    fullName: '2009-2017 Volkswagen Polo V (6R/6C)',
    rarityClass: 'rarity-common',
    rarityLabel: {
      en: 'CITY BENCHMARK',
      de: 'KLEINWAGEN-KLASSIKER',
      ru: 'ГОРОДСКОЙ ЭТАЛОН'
    },
    drivetrain: 'FWD',
    image: 'assets/vw-polo-6r.webp',
    defaultEngineId: '1.2-tsi-90',
    productionSite: {
      country: 'ES',
      en: 'Spain (Pamplona) · South Africa',
      de: 'Spanien (Pamplona) · Südafrika',
      ru: 'Испания (Памплона) · ЮАР'
    },
    sharedSpecs: {
      rustProtection: '@rustGood',
      suspensionWear: '@suspTorsion',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: {
        en: 'Composed Urban Comfort',
        de: 'Ausgewogener Stadt-Komfort',
        ru: 'Собранный городской комфорт'
      },
      highwayNoise: {
        en: '~70 dB · Tidy for Class',
        de: '~70 dB · Klassenüblich ruhig',
        ru: '~70 дБ · Тихо для класса'
      },
      cabinMaterials: {
        en: 'Soft Upper Dash (6C) · Sturdy Cloth',
        de: 'Soft-Touch-Cockpit (6C) · Robuster Stoff',
        ru: 'Мягкая панель (6C) · Плотная ткань'
      },
      controls: '@physButtons',
      turningCircle: '10.6 m',
      visibility: {
        en: 'Clear All-Round · Slim Pillars',
        de: 'Gute Rundumsicht · Schlanke Säulen',
        ru: 'Хороший обзор · Узкие стойки'
      },
      euroNcap: '★★★★★ (2009)',
      safetyTech: {
        en: '✓ ESP · ✓ 6 Airbags · Opt. Front Assist',
        de: '✓ ESP · ✓ 6 Airbags · Opt. Front Assist',
        ru: '✓ ESP · ✓ 6 подушек · Опц. Front Assist'
      },
      rearRoom: {
        en: 'Two Adults Comfortable · Snug Center',
        de: 'Zwei Erwachsene bequem · Mitte schmal',
        ru: 'Двое взрослых удобно · Узкий центр'
      },
      isofixEntry: {
        en: '✓ 2× ISOFIX · Wide 5-Door Access',
        de: '✓ 2× ISOFIX · Guter 5-Türer-Zustieg',
        ru: '✓ 2× ISOFIX · Удобные 5 дверей'
      },
      bootVolume: '280 L / 952 L',
      seatUtility: {
        en: '60/40 Split Bench · Double Floor',
        de: '60/40 geteilt · Doppelter Ladeboden',
        ru: 'Спинка 60/40 · Двойной пол'
      },
      driveline: 'FWD · Open Diff',
      chassisFeel: {
        en: 'Grown-Up, Stable & Predictable',
        de: 'Erwachsen, stabil & berechenbar',
        ru: 'Взрослое, стабильное шасси'
      },
      tractionDiff: {
        en: 'FWD · Electronic Traction (XDS opt.)',
        de: 'FWD · Traktionskontrolle (XDS opt.)',
        ru: 'FWD · Антипробуксовка (опц. XDS)'
      },
      braking1000: '~36.0 m',
      brakeSetup: '@discs4',
      valueRetention: '@retHigh',
      resaleDemand: '@demFast'
    },
    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            {
              k: 'architecture',
              v: {
                en: 'VW MQ200 / MQ250 Synchronized Manual',
                de: 'VW MQ200 / MQ250 Schaltgetriebe',
                ru: 'VW MQ200 / MQ250 синхрон. МКПП'
              }
            },
            {
              k: 'gearsStages',
              v: {
                en: '5 or 6 Forward + Reverse',
                de: '5 oder 6 Vorwärts + Rückwärts',
                ru: '5 или 6 вперёд + задняя'
              }
            },
            {
              k: 'fluidService',
              v: {
                en: '75W Gear Oil (~100,000–120,000 km)',
                de: '75W Getriebeöl (~100.000–120.000 km)',
                ru: 'Масло 75W (~100–120 тыс. км)'
              }
            }
          ],
          note: {
            en: 'Light, reliable shift action; manual variants avoid dry-clutch DSG bills.',
            de: 'Leichtgängig und robust; Handschalter vermeiden teure DQ200-DSG-Kosten.',
            ru: 'Лёгкая и надёжная механика без рисков сухого робота DSG.'
          }
        },
        clutchDmf: '@clutchSingle',
        driveline: '@driveFwd'
      },
      buildQualityRust: {
        rustProtection: '@rustGalvanized12y',
        suspensionWear: '@suspTorsionBeam'
      },
      electronicsReliability: {
        starterAlternator: '@starterStandard12v',
        electronicsRisk: '@elecSimpleEps'
      },
      rideNoiseComfort: {
        rideTuning: {
          specs: [
            {
              k: 'damperSetup',
              v: {
                en: 'McPherson Front / Torsion-Beam Rear',
                de: 'McPherson vorn / Verbundlenker hinten',
                ru: 'McPherson спереди / Балка сзади'
              }
            }
          ],
          note: {
            en: 'Grown-up motorway composure for a sub-4-metre car.',
            de: 'Erstaunlich erwachsene Autobahnruhe für einen unter 4 m langen Kleinwagen.',
            ru: 'Взрослая устойчивость на трассе для автомобиля короче 4 метров.'
          }
        },
        highwayNoise: {
          specs: [
            {
              k: 'cabinNoise130',
              v: {
                en: '~70 dB(A) at 130 km/h',
                de: '~70 dB(A) bei 130 km/h',
                ru: '~70 дБ(А) при 130 км/ч'
              }
            }
          ],
          note: {
            en: 'Well-damped wind noise; tyres are audible on coarse asphalt.',
            de: 'Gut gedämmte Windgeräusche; Abrollgeräusche auf rauem Asphalt hörbar.',
            ru: 'Тихие аэродинамические шумы; шины слышны на грубом асфальте.'
          }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            {
              k: 'dashTrim',
              v: {
                en: 'Slush-Molded Upper Dash (Comfortline+) · Solid Dials',
                de: 'Unterschäumtes Armaturenbrett (ab Comfortline) · Solide Schalter',
                ru: 'Мягкий верх панели (Comfortline+) · Крепкие кнопки'
              }
            }
          ],
          note: {
            en: 'Class-leading ergonomics; 6C facelift added cleaner MIB audio screens.',
            de: 'Vorbildliche Ergonomie; 6C-Facelift brachte modernere MIB-Displays.',
            ru: 'Эталонная эргономика; рестайлинг 6C добавил экраны MIB.'
          }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [
            {
              k: 'turningDiam',
              v: '10.6 m'
            },
            {
              k: 'bodyDimensions',
              v: '3,970 × 1,682 mm'
            }
          ],
          note: {
            en: 'Effortless city parking in tight European side streets.',
            de: 'Sehr handlich in engen Innenstädten und Tiefgaragen.',
            ru: 'Лёгкая парковка в тесных европейских дворах.'
          }
        },
        visibility: {
          specs: [
            {
              k: 'sightlines',
              v: {
                en: 'Square Greenhouse · Slim A-Pillars',
                de: 'Klare Glasflächen · Schlanke A-Säulen',
                ru: 'Большая площадь остекления · Узкие стойки'
              }
            }
          ],
          note: {
            en: 'Easy corner judgment even without a rear camera.',
            de: 'Gute Einschätzung der Ecken auch ohne Rückfahrkamera.',
            ru: 'Габариты отлично чувствуются даже без камеры.'
          }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            {
              k: 'ncapOverall',
              v: '★★★★★ (2009)'
            },
            {
              k: 'airbagsCount',
              v: {
                en: '6 Airbags',
                de: '6 Airbags',
                ru: '6 подушек'
              }
            }
          ],
          note: {
            en: 'Strong crash structure; 6C added Multi-Collision Brake and optional Front Assist.',
            de: 'Stabile Sicherheitszelle; 6C mit Multikollisionsbremse & opt. Front Assist.',
            ru: 'Крепкий кузов; в 6C добавили автотормоз после ДТП и опц. Front Assist.'
          }
        },
        safetyTech: {
          specs: [
            {
              k: 'activeAssists',
              v: {
                en: '✓ ESP · Opt. Front Assist AEB (6C)',
                de: '✓ ESP · Opt. Front Assist Notbrems (6C)',
                ru: '✓ ESP · Опц. Front Assist AEB (6C)'
              }
            }
          ],
          note: {
            en: 'Look for 6C Comfortline/Highline models with Front Assist and parking sensors.',
            de: 'Beim 6C gezielt nach Front Assist und Parksensoren suchen.',
            ru: 'На 6C стоит искать версии с Front Assist и парктрониками.'
          }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [
            {
              k: 'wheelbase',
              v: '2,470 mm'
            }
          ],
          note: {
            en: 'Fine for two adults or child seats; narrow width for three across.',
            de: 'Gut für zwei Erwachsene oder Kindersitze; zu dritt hinten eng.',
            ru: 'Нормально для двоих взрослых или кресел; втроём тесно.'
          }
        },
        isofixEntry: {
          specs: [
            {
              k: 'isofixAccess',
              v: {
                en: '✓ 2× ISOFIX · 5-Door Practicality',
                de: '✓ 2× ISOFIX · Praktischer 5-Türer',
                ru: '✓ 2× ISOFIX · Удобные задние двери'
              }
            }
          ],
          note: {
            en: 'Prefer the 5-door shell for daily family or passenger use.',
            de: 'Für den Alltag klar den 5-Türer bevorzugen.',
            ru: 'Для семьи и пассажиров однозначно лучше 5-дверный кузов.'
          }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [
            {
              k: 'bootUpDown',
              v: '280 L / 952 L'
            }
          ],
          note: {
            en: 'Variable double floor helps create a flat loading bay.',
            de: 'Variabler Doppelboden sorgt für eine ebene Ladefläche.',
            ru: 'Двойной пол формирует ровную погрузочную площадку.'
          }
        },
        seatUtility: {
          specs: [
            {
              k: 'foldingMech',
              v: {
                en: '60/40 Split-Fold Rear Bench',
                de: '60/40 umklappbare Rückbank',
                ru: 'Складывание спинки 60/40'
              }
            }
          ],
          note: {
            en: 'Check base Trendline cars — early ones occasionally lacked split folding.',
            de: 'Bei Basis-Trendline prüfen, ob die Rückbank geteilt umklappbar ist.',
            ru: 'В базовом Trendline спинка иногда бывает цельной.'
          }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [
            {
              k: 'maxPayload',
              v: '460–495 kg'
            },
            {
              k: 'roofLoad',
              v: '75 kg'
            }
          ],
          note: {
            en: 'Solid roof-box rating for a subcompact hatchback.',
            de: 'Gute 75 kg Dachlast für einen Kleinwagen.',
            ru: 'Достойная нагрузка на крышу (75 кг) для B-класса.'
          }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: {
        sprint0100: '@sprintDynamic',
        topSpeed: '@vmaxDynamic'
      },
      midRangeTorquePassing: {
        peakTorque: '@torqueDynamic',
        passingPunch: '@passingDynamic'
      },
      handlingAgility: {
        chassisFeel: {
          specs: [
            {
              k: 'kerbWeight',
              v: '1,050–1,190 kg'
            }
          ],
          note: {
            en: 'Safe, neutral front-drive handling tuned for everyday confidence.',
            de: 'Sicheres, neutrales Fahrverhalten mit viel Alltagsvertrauen.',
            ru: 'Надёжная и понятная управляемость на каждый день.'
          }
        },
        tractionDiff: '@tractionFwdOpen'
      },
      brakingPerformance: {
        braking1000: '@brakingDistDynamic',
        brakeSetup: '@brakeSetupDiscs4'
      },
      efficiencyFuel: {
        realWorldFuel: '@fuelDynamic',
        tankRange: '@tankDynamic'
      },
      taxInsuranceNorm: {
        euroNorm: '@euroDynamic',
        taxInsurance: '@taxInsDynamic'
      },
      maintenanceRepairCosts: {
        timingDrive: '@timingDynamic',
        serviceWear: '@serviceDynamic'
      },
      depreciationResale: {
        valueRetention: '@retentionDynamic',
        resaleDemand: '@demandDynamic'
      }
    },
    sharedBuyerFit: {
      cards: {
        poloCityEase: {
          en: 'You park in tight city streets: Its 3.97 m length, slim pillars, and 10.6 m turning circle make urban life effortless.',
          de: 'Du parkst oft in engen Innenstädten: 3,97 m Länge, schlanke Säulen und 10,6 m Wendekreis machen den Alltag mühelos.',
          ru: 'Ты паркуешься в тесном городе: Длина 3,97 м, тонкие стойки и разворот 10,6 м упрощают каждый день.'
        },
        poloResaleValue: {
          en: 'You want rock-solid resale & parts access: Every independent garage knows PQ25/Polo parts inside out.',
          de: 'Du willst starken Restwert & günstige Teile: Jede freie Werkstatt kennt den Polo V in- und auswendig.',
          ru: 'Тебе важна ликвидность и дешёвый сервис: Polo V отлично знает любой профильный и обычный сервис.'
        },
        poloSmallBoot: {
          en: 'You haul strollers or family holiday luggage: The 280 L boot fills quickly compared with compact hatchbacks.',
          de: 'Du transportierst oft Kinderwagen oder Urlaubsgepäck: 280 L Kofferraum sind schnell voll.',
          ru: 'Ты возишь коляску или большой багаж: 280 литров заполняются быстрее, чем у гольф-класса.'
        },
        poloDryDsgWatch: {
          en: 'You drive mostly stop-go traffic with an automatic: The optional dry DQ200 7-DSG wears clutches faster in heavy jams.',
          de: 'Du fährst mit Automatik viel Stop-and-Go: Das trockene DQ200 7-DSG verschleißt im Stau schneller.',
          ru: 'Ты часто стоишь в пробках на автомате: Сухой 7-DSG DQ200 быстрее изнашивает сцепления.'
        },
        poloSlowBase: {
          en: 'You commute daily on the autobahn: Entry MPI engines need high revs and patience for safe overtaking.',
          de: 'Du pendelst täglich über die Autobahn: Die Basis-MPI-Sauger brauchen viel Drehzahl beim Überholen.',
          ru: 'Ты ежедневно ездишь по трассе: Базовым атмосферникам MPI не хватает запаса при обгонах.'
        }
      }
    },
    buyerFitGroups: {
      'petrol-na': {
        summary: {
          en: 'Simple, low-cost city commuter with dependable non-turbo mechanics and tiny parking footprint.',
          de: 'Unkomplizierter, sparsamer Stadtflitzer mit robuster Sauger-Technik und minimalen Kosten.',
          ru: 'Простой и недорогой городской хэтчбек с надёжным атмосферным мотором.'
        },
        ideal: ['poloCityEase', 'globalSimpleNoTurbo', 'poloResaleValue'],
        skip: ['poloSlowBase', 'poloSmallBoot', 'poloDryDsgWatch']
      },
      'turbo-petrol': {
        summary: {
          en: 'Best all-round Polo V formula: lively turbo torque, grown-up motorway stability, and modest fuel bills.',
          de: 'Beste Allround-Formel im Polo V: kräftiger Turbo-Durchzug, ruhige Autobahnfahrt und wenig Verbrauch.',
          ru: 'Лучший универсальный Polo V: бодрая турбо-тяга, комфорт на трассе и скромный расход.'
        },
        ideal: ['poloCityEase', 'globalPetrolCityZones', 'poloResaleValue'],
        skip: ['poloDryDsgWatch', 'poloSmallBoot', 'globalDieselLongRange']
      },
      'diesel-cr': {
        summary: {
          en: 'Ultra-frugal long-distance commuter delivering ~1,000 km per tank; avoid short city-only runs.',
          de: 'Extrem sparsamer Langstrecken-Pendler mit ca. 1.000 km Reichweite; reine Kurzstrecke meiden.',
          ru: 'Сверхэкономичный дизель для трассы (~1 000 км на баке); избегайте коротких поездок.'
        },
        ideal: ['globalDieselLongRange', 'poloCityEase', 'poloResaleValue'],
        skip: ['globalDieselShortTripRisk', 'poloDryDsgWatch', 'poloSmallBoot']
      }
    },
    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Solid Galvanized Shell — Check Lower Wishbone Bushes & Rear Silencer',
          strengths: ['Galvanized steel body holds up well against winter road salt when washed regularly.'],
          watchouts: [
            'Front wishbone rear rubber bushes, tailgate lock microswitches, and rear exhaust silencer hangers wear with age.'
          ],
          beforeYouBuy: [
            'Inspect sills, rear wheel arches, and lower suspension arms underneath.',
            'Check front electric windows and door-lock indicators for smooth operation.'
          ]
        },
        de: {
          headline: 'Solide verzinkte Karosserie — Querlenkerbuchsen & Endtopf prüfen',
          strengths: ['Verzinkte Karosserie schützt bei normaler Pflege gut vor Streusalz-Rost.'],
          watchouts: ['Hintere Querlenkerbuchsen, Türschloss-Mikroschalter und Endschalldämpfer-Halter altern typisch.'],
          beforeYouBuy: [
            'Schweller, hintere Radläufe und Querlenker von unten sichten.',
            'Fensterheber und Zentralverriegelung an allen Türen durchtesten.'
          ]
        },
        ru: {
          headline: 'Крепкий оцинкованный кузов — проверьте сайлентблоки и глушитель',
          strengths: ['Оцинковка хорошо держит зимние реагенты при регулярной мойке.'],
          watchouts: ['Сайлентблоки передних рычагов, микрики замков дверей и крепления задней банки выхлопа.'],
          beforeYouBuy: [
            'Осмотрите пороги, задние арки и рычаги подвески снизу.',
            'Проверьте работу всех стеклоподъёмников и центрального замка.'
          ]
        }
      }
    },
    dossierGroups: {
      'polo-6r-chassis': ['buildQualityRust'],
      'polo-6c-chassis': ['buildQualityRust']
    },
    sharedGearboxes: {
      '5-mt': {
        category: 'manual',
        label: {
          en: '5-Speed Manual',
          de: '5-Gang-Schaltgetriebe',
          ru: '5-ст. Механика'
        },
        shortLabel: {
          en: '5-MT',
          de: '5-Gang',
          ru: '5-МКПП'
        },
        subLabel: {
          en: 'MQ200 · 5-Speed Manual',
          de: 'MQ200 · 5-Gang-Schaltgetriebe',
          ru: 'MQ200 · 5-ст. механика'
        },
        specOverrides: {
          gearbox: '@manual5',
          clutchDmf: '@singleClutch'
        }
      },
      '6-mt': {
        category: 'manual',
        label: {
          en: '6-Speed Manual',
          de: '6-Gang-Schaltgetriebe',
          ru: '6-ст. Механика'
        },
        shortLabel: {
          en: '6-MT',
          de: '6-Gang',
          ru: '6-МКПП'
        },
        subLabel: {
          en: 'MQ200/MQ250 · 6-Speed Manual',
          de: 'MQ200/MQ250 · 6-Gang-Schaltgetriebe',
          ru: 'MQ200/MQ250 · 6-ст. механика'
        },
        specOverrides: {
          gearbox: '@manual6',
          clutchDmf: '@singleClutch'
        }
      },
      '7-dsg': {
        category: 'automatic',
        label: {
          en: '7-Speed Dry DSG',
          de: '7-Gang-DSG (trocken)',
          ru: '7-ст. DSG (сухой)'
        },
        shortLabel: {
          en: '7-DSG',
          de: '7-DSG',
          ru: '7-DSG'
        },
        subLabel: {
          en: 'DQ200 · 7-Speed Dry Dual-Clutch',
          de: 'DQ200 · Trockenes 7-Gang-DSG',
          ru: 'DQ200 · Сухой 7-ст. робот'
        },
        specOverrides: {
          gearbox: '@dsg7Dry',
          clutchDmf: '@dualClutchDry'
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 6.2,
            badges: {
              en: ['DQ200 Dry 7-DSG', 'Check Mechatronic'],
              de: ['DQ200 Trocken-7-DSG', 'Mechatronik prüfen'],
              ru: ['Сухой DQ200 7-DSG', 'Тест мехатроника']
            }
          }
        },
        dossier: {
          en: {
            headline: 'Snappy DQ200 Dry Dual-Clutch — Check Clutch Wear & Mechatronic Pressure',
            strengths: ['Fast, seamless shifts and relaxed highway cruising once up to speed.'],
            watchouts: [
              'Dry clutch packs wear faster in heavy traffic; mechatronic accumulator leaks can trigger limp mode.'
            ],
            beforeYouBuy: ['Accelerate gently from a standstill in 2nd gear on a warm gearbox to check for shudder.']
          },
          de: {
            headline: 'Schnelles DQ200 Trocken-DSG — Kupplung & Mechatronik warm testen',
            strengths: ['Flotte, komfortable Schaltvorgänge und niedrige Autobahndrehzahl.'],
            watchouts: [
              'Trockenkupplungen verschleißen im Stau schneller; Mechatronik-Druckspeicher ist ein bekanntes Thema.'
            ],
            beforeYouBuy: ['Warmgefahren sanft im 2. Gang beschleunigen und auf leichtes Ruckeln achten.']
          },
          ru: {
            headline: 'Быстрый сухой робот DQ200 — проверяйте сцепления и мехатроник',
            strengths: ['Мгновенные переключения и комфортные обороты на трассе.'],
            watchouts: ['Сухие сцепления быстрее изнашиваются в пробках; возможны утечки давления мехатроника.'],
            beforeYouBuy: ['На прогретой коробке плавно разгонитесь на 2-й передаче — рывков быть не должно.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: {
                en: '60,000–80,000 km',
                de: '60.000–80.000 km',
                ru: '60–80 тыс. км'
              },
              action: {
                en: 'DQ200 gear & hydraulic oil inspection / refresh',
                de: 'DQ200 Getriebe- & Hydrauliköl prüfen / erneuern',
                ru: 'Проверка и замена масла в DQ200'
              },
              cost: '€220–€340'
            }
          ],
          critical: [
            {
              when: {
                en: '100,000–160,000 km',
                de: '100.000–160.000 km',
                ru: '100–160 тыс. км'
              },
              action: {
                en: 'Dry dual-clutch pack or mechatronic unit repair',
                de: 'Trockenkupplungssatz oder Mechatronik-Reparatur',
                ru: 'Замена сухого сцепления или ремонт мехатроника'
              },
              cost: '€1,100–€2,100',
              risk: {
                en: 'Judder in 2nd gear or sudden loss of drive',
                de: 'Rupfen im 2. Gang oder plötzlicher Ausfall',
                ru: 'Вибрации на 2-й передаче или потеря тяги'
              },
              damage: '€2,100–€3,000'
            }
          ]
        }
      }
    },
    engines: [
      {
        id: '1.2-mpi-70',
        defaultGearboxId: '5-mt',
        gearboxes: [
          {
            id: '5-mt',
            isDefault: true
          }
        ],
        buyerFitGroup: 'petrol-na',
        dossierGroup: 'polo-6r-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 70,
        drivetrain: 'FWD',
        engineBadge: '1.2 MPI • 70 HP',
        engineSubLabel: {
          en: 'CGPA (06/2009–03/2014) • 5-MT • 112 Nm',
          de: 'CGPA (06/2009–03/2014) • 5-Gang • 112 Nm',
          ru: 'CGPA (06/2009–03/2014) • 5-МКПП • 112 Н·м'
        },
        originalMsrp: {
          en: '€13,900 New',
          de: '13.900 € Neu',
          ru: '€13 900 новый'
        },
        estUsedPrice: '€4,600',
        perkLabel: {
          en: 'Simple Port Injection • No Turbo • Cheap Tax',
          de: 'Robuster Sauger • Kein Turbo • Günstige Steuer',
          ru: 'Простой атмосферник • Без турбины • Малый налог'
        },
        remarkablePositives: {
          en: [
            'Simple port-injected 3-cyl without turbo',
            'Crisp MQ200 5-speed manual shifts',
            'Tiny 10.6 m turning circle for city parking',
            'Clear outward sightlines & physical dials',
            '5.7–6.5 L/100km & very low road tax'
          ],
          de: [
            'Schlichter Saugmotor ohne Turbo-Risiko',
            'Präzises MQ200 5-Gang-Schaltgetriebe',
            'Handliche 10,6 m Wendekreis in der Stadt',
            'Gute Rundumsicht & echte Drehregler',
            '5,7–6,5 L/100km & sehr niedrige Steuer'
          ],
          ru: [
            'Простой атмосферник без турбины',
            'Чёткая 5-ступенчатая механика MQ200',
            'Разворот 10,6 м — удобен в городе',
            'Отличный обзор и физические крутилки',
            'Расход 5,7–6,5 л/100 км и малый налог'
          ]
        },
        notableNegatives: {
          en: [
            'Early timing-chain tensioner needs cold check',
            '14.1 s 0–100 feels slow on highways',
            '280 L boot fits light shopping only',
            'Coarse 3-cyl buzz above 4,000 rpm',
            'Entry Trendline lacks split-rear basics'
          ],
          de: [
            'Steuerkettenspanner kalt auf Rasseln prüfen',
            '14,1 s auf 100 auf Autobahn recht zäh',
            '280 L Kofferraum nur für leichtes Gepäck',
            'Rauer Dreizylinder-Klang ab 4.000 U/min',
            'Basis-Trendline oft spartanisch ausgestattet'
          ],
          ru: [
            'Слушать натяжитель цепи на холодную',
            'Разгон 14,1 с слабый на трассе',
            'Багажник 280 л только для покупок',
            'Шум трёх цилиндров выше 4 000 об/мин',
            'Базовый Trendline бедно оснащён'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.2 MPI (70) I3 Port-Inj.',
            de: '1.2 MPI (70) Dreizylinder-Sauger',
            ru: '1.2 MPI (70) R3 Атмосферный'
          },
          forcedInduction: '@na',
          injection: '@port',
          timingDrive: '@chain',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '800 kg',
          payloadRoof: '465 kg · 75 kg Roof',
          sprint0100: '14.1 s',
          topSpeed: '165 km/h',
          peakTorque: '112 Nm @ 3,000 rpm',
          passingPunch: {
            en: 'City Pace · Plan Overtakes',
            de: 'Stadttauglich · Überholen planen',
            ru: 'Для города · Обгон с запасом'
          },
          realWorldFuel: '5.7–6.5 L/100km',
          tankRange: '45 L (~740 km)',
          euroNorm: 'Euro 5 (Petrol)',
          taxInsurance: '@tierVeryLow',
          serviceWear: '@tierLow'
        },
        subStats: {
          powertrainDurability: {
            score: 6.9,
            badges: {
              en: ['CGPA Sauger', 'Check Chain'],
              de: ['CGPA Sauger', 'Kette prüfen'],
              ru: ['Мотор CGPA', 'Проверить цепь']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.2 MPI (70) I3 Naturally Aspirated',
                      de: '1.2 MPI (70) Dreizylinder-Sauger',
                      ru: '1.2 MPI (70) R3 Атмосферный'
                    }
                  },
                  {
                    k: 'engineCode',
                    v: 'CGPA'
                  },
                  {
                    k: 'displacement',
                    v: '1,198 cc · I3'
                  },
                  {
                    k: 'output',
                    v: {
                      en: '51 kW (70 HP)',
                      de: '51 kW (70 PS)',
                      ru: '51 кВт (70 л.с.)'
                    }
                  }
                ],
                note: {
                  en: 'Simple port-injected commuter unit; listen for cold timing-chain rattle.',
                  de: 'Einfacher Saugmotor für Kurzstrecke; Steuerkette kalt prüfen.',
                  ru: 'Простой городской атмосферник; слушайте цепь на холодном пуске.'
                }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Simple Urban Three-Cylinder — Watch Cold Timing-Chain Rattle',
                strengths: [
                  'No turbocharger, direct injection, or particulate filter to fail.',
                  'Inexpensive oil, plugs, and ignition-coil servicing.'
                ],
                watchouts: [
                  'Early CGPA timing chains can jump if tensioners wear.',
                  'Catalytic converter sits close to the exhaust manifold and dislikes misfires.'
                ],
                beforeYouBuy: [
                  'Start stone-cold and listen for metallic chain rattle in the first 3 seconds.',
                  'Check oil level and service stamps for annual oil changes.',
                  'Inspect exhaust flex pipe underneath for rust or blows.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45,000 km / 1–3 yrs',
                    action: 'Annual oil change (10,000–12,000 km) & filter service',
                    cost: '€150–€210',
                    ifIgnored: 'Early timing-chain guide wear',
                    damageCost: '€800+'
                  },
                  {
                    tier: 'yellow',
                    km: '45,000–90,000 km / 3–6 yrs',
                    action: 'Spark plugs, coil-pack check & brake fluid',
                    cost: '€190–€290',
                    ifIgnored: 'Three-cylinder misfires under load',
                    damageCost: '€450–€800'
                  },
                  {
                    tier: 'orange',
                    km: '90,000–130,000 km / 6–9 yrs',
                    action: 'Inspect timing chain tensioner & replace if noisy',
                    cost: '€620–€980',
                    ifIgnored: 'Jumped chain & bent valves',
                    damageCost: '€2,200–€3,600'
                  },
                  {
                    tier: 'orange',
                    km: '130,000–170,000 km / 8–11 yrs',
                    action: 'Clutch kit & front lower control-arm bushes',
                    cost: '€560–€950',
                    ifIgnored: 'Slipping clutch or clunking axle',
                    damageCost: '€1,100+'
                  },
                  {
                    tier: 'orange',
                    km: '170,000–210,000 km / 11–14 yrs',
                    action: 'Water pump, thermostat & damper refresh',
                    cost: '€480–€820',
                    ifIgnored: 'Coolant seepage & harsh ride',
                    damageCost: '€1,300–€2,100'
                  },
                  {
                    tier: 'red',
                    km: '210,000–250,000+ km / 14+ yrs',
                    action: 'Catalytic converter, wheel bearings & exhaust mount',
                    cost: '€580–€1,150',
                    ifIgnored: 'Failed emissions or bearing noise',
                    damageCost: '€1,200–€2,000'
                  }
                ]
              },
              de: {
                headline: 'Schlichter Stadt-Dreizylinder — Steuerkette beim Kaltstart prüfen',
                strengths: [
                  'Weder Turbolader noch Direkteinspritzung oder Partikelfilter verbaut.',
                  'Günstiger Service mit preiswerten Zündspulen und Kerzen.'
                ],
                watchouts: [
                  'Frühe Kettenspanner können bei Kurzstrecke und altem Öl verschleißen.',
                  'Krümmernaher Katalysator reagiert empfindlich auf Zündaussetzer.'
                ],
                beforeYouBuy: [
                  'Völlig kalt starten und in den ersten 3 Sekunden auf Kettenrasseln hören.',
                  'Ölstand und jährliche Ölwechsel-Einträge im Serviceheft prüfen.',
                  'Flexrohr unter dem Wagen auf Rost oder Undichtigkeit kontrollieren.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45.000 km / 1–3 J.',
                    action: 'Jährlicher Ölwechsel (10–12 Tkm) & Filter',
                    cost: '150–210 €',
                    ifIgnored: 'Früher Verschleiß an Kettenspanner',
                    damageCost: '800 €+'
                  },
                  {
                    tier: 'yellow',
                    km: '45.000–90.000 km / 3–6 J.',
                    action: 'Zündkerzen, Zündspulen & Bremsflüssigkeit',
                    cost: '190–290 €',
                    ifIgnored: 'Zündaussetzer beim Dreizylinder',
                    damageCost: '450–800 €'
                  },
                  {
                    tier: 'orange',
                    km: '90.000–130.000 km / 6–9 J.',
                    action: 'Steuerkette & Spanner bei Rasseln ersetzen',
                    cost: '620–980 €',
                    ifIgnored: 'Übergesprungene Kette / Ventilschaden',
                    damageCost: '2.200–3.600 €'
                  },
                  {
                    tier: 'orange',
                    km: '130.000–170.000 km / 8–11 J.',
                    action: 'Kupplungssatz & vordere Querlenkerlager',
                    cost: '560–950 €',
                    ifIgnored: 'Rutschende Kupplung oder Poltern',
                    damageCost: '1.100 €+'
                  },
                  {
                    tier: 'orange',
                    km: '170.000–210.000 km / 11–14 J.',
                    action: 'Wasserpumpe, Thermostat & Stoßdämpfer',
                    cost: '480–820 €',
                    ifIgnored: 'Kühlmittelverlust & polterndes Fahrwerk',
                    damageCost: '1.300–2.100 €'
                  },
                  {
                    tier: 'red',
                    km: '210.000–250.000+ km / 14+ J.',
                    action: 'Katalysator, Radlager & Auspuffaufhängung',
                    cost: '580–1.150 €',
                    ifIgnored: 'AU-Durchfall oder Radlager-Schaden',
                    damageCost: '1.200–2.000 €'
                  }
                ]
              },
              ru: {
                headline: 'Простой городской мотор — слушайте цепь ГРМ на холодную',
                strengths: [
                  'Нет турбины, прямого впрыска и дорогих узлов наддува.',
                  'Недорогое обслуживание свечей, катушек и фильтров.'
                ],
                watchouts: [
                  'Изношенный натяжитель цепи может вызвать перескок на холодном пуске.',
                  'Близкий катализатор не любит длительной езды с пропусками зажигания.'
                ],
                beforeYouBuy: [
                  'Запустите полностью холодный мотор и послушайте цепь первые 3 секунды.',
                  'Проверьте уровень масла и регулярность ежегодных замен.',
                  'Осмотрите гофру выхлопа снизу на коррозию и прогар.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45 тыс. км / 1–3 г.',
                    action: 'Ежегодная замена масла (10–12 тыс. км) и фильтров',
                    cost: '€150–210',
                    ifIgnored: 'Ускоренный износ натяжителя цепи',
                    damageCost: '€800+'
                  },
                  {
                    tier: 'yellow',
                    km: '45–90 тыс. км / 3–6 лет',
                    action: 'Свечи, проверка катушек и тормозной жидкости',
                    cost: '€190–290',
                    ifIgnored: 'Пропуски зажигания под нагрузкой',
                    damageCost: '€450–800'
                  },
                  {
                    tier: 'orange',
                    km: '90–130 тыс. км / 6–9 лет',
                    action: 'Замена цепи ГРМ и натяжителя при шуме',
                    cost: '€620–980',
                    ifIgnored: 'Перескок цепи и загиб клапанов',
                    damageCost: '€2 200–3 600'
                  },
                  {
                    tier: 'orange',
                    km: '130–170 тыс. км / 8–11 лет',
                    action: 'Комплект сцепления и сайлентблоки рычагов',
                    cost: '€560–950',
                    ifIgnored: 'Пробуксовка сцепления и стуки',
                    damageCost: '€1 100+'
                  },
                  {
                    tier: 'orange',
                    km: '170–210 тыс. км / 11–14 лет',
                    action: 'Помпа, термостат и амортизаторы',
                    cost: '€480–820',
                    ifIgnored: 'Течь антифриза и жёсткий ход',
                    damageCost: '€1 300–2 100'
                  },
                  {
                    tier: 'red',
                    km: '210–250+ тыс. км / 14+ лет',
                    action: 'Катализатор, ступичные подшипники и выхлоп',
                    cost: '€580–1 150',
                    ifIgnored: 'Провал техосмотра и гул колёс',
                    damageCost: '€1 200–2 000'
                  }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 8.1,
            badges: {
              en: ['MQ200 5-MT', 'FWD Layout'],
              de: ['MQ200 5-Gang', 'FWD Antrieb'],
              ru: ['MQ200 5-МКПП', 'Привод FWD']
            }
          },
          buildQualityRust: {
            score: 7.8,
            badges: {
              en: ['Galvanized PQ25', '12-Yr Rust Warranty'],
              de: ['Verzinktes PQ25', '12 J. Rostgarantie'],
              ru: ['Оцинкованный PQ25', 'Гарантия 12 лет']
            }
          },
          electronicsReliability: {
            score: 7.6,
            badges: {
              en: ['Simple PQ25 Bus', 'Check Door Locks'],
              de: ['Solide Elektrik', 'Türschlösser prüfen'],
              ru: ['Простая электрика', 'Проверить замки']
            }
          },
          rideNoiseComfort: {
            score: 6.7,
            badges: {
              en: ['~70 dB @ 130 km/h', 'City-Tuned Ride'],
              de: ['~70 dB bei 130 km/h', 'Stadt-Komfort'],
              ru: ['~70 дБ при 130 км/ч', 'Городская настройка']
            }
          },
          interiorQualityFeatures: {
            score: 6.9,
            badges: {
              en: ['Physical Dials', 'Tidy Ergonomics'],
              de: ['Echte Drehregler', 'Klare Ergonomie'],
              ru: ['Физ. крутилки', 'Понятная эргономика']
            }
          },
          visibilityManeuverability: {
            score: 8.2,
            badges: {
              en: ['10.6 m Turning', '3.97 m Length'],
              de: ['10,6 m Wendekreis', '3,97 m Länge'],
              ru: ['Разворот 10,6 м', 'Длина 3,97 м']
            }
          },
          safetyProtection: {
            score: 7.6,
            badges: {
              en: ['5★ Euro NCAP', '6 Airbags + ESP'],
              de: ['5★ Euro NCAP', '6 Airbags + ESP'],
              ru: ['5★ Euro NCAP', '6 подушек + ESP']
            }
          },
          passengerSpaceErgonomics: {
            score: 6.5,
            badges: {
              en: ['2,470 mm Wheelbase', '2× ISOFIX'],
              de: ['2.470 mm Radstand', '2× ISOFIX'],
              ru: ['База 2 470 мм', '2× ISOFIX']
            }
          },
          interiorBootSpace: {
            score: 5.1,
            badges: {
              en: ['280 L / 952 L', 'Split-Fold Bench'],
              de: ['280 L / 952 L', 'Umklappbare Bank'],
              ru: ['280 л / 952 л', 'Складной диван']
            }
          },
          payloadTowing: {
            score: 5.7,
            badges: {
              en: ['800 kg Braked', '465 kg Payload'],
              de: ['800 kg Zuglast', '465 kg Zuladung'],
              ru: ['Прицеп 800 kg', 'Нагрузка 465 kg']
            }
          },
          accelerationOvertaking: {
            score: 3.1,
            badges: {
              en: ['14.1 s 0–100', '165 km/h Top'],
              de: ['14,1 s 0–100', '165 km/h Spitze'],
              ru: ['14,1 s до 100', 'Макс. 165 km/h']
            }
          },
          midRangeTorquePassing: {
            score: 4.2,
            badges: {
              en: ['112 Nm @ 3,000', 'City Pace · Plan Overtakes'],
              de: ['112 Nm @ 3.000', 'Stadttauglich · Überholen planen'],
              ru: ['112 Н·м @ 3 000', 'Для города · Обгон с запасом']
            }
          },
          handlingAgility: {
            score: 6.9,
            badges: {
              en: ['Light PQ25 Chassis', 'Predictable FWD'],
              de: ['Leichtes PQ25', 'Sicheres FWD'],
              ru: ['Лёгкое шасси PQ25', 'Предсказуемый FWD']
            }
          },
          brakingPerformance: {
            score: 7.7,
            badges: {
              en: ['4× Discs · ~36.8 m', 'Stable Pedal'],
              de: ['4× Scheiben · ~36,8 m', 'Stabiles Pedal'],
              ru: ['4× диски · ~36,8 m', 'Ровная педаль']
            }
          },
          efficiencyFuel: {
            score: 7.5,
            badges: {
              en: ['5.7–6.5 L/100km', '45 L Tank'],
              de: ['5,7–6,5 L/100km', '45 L Tank'],
              ru: ['5,7–6,5 л/100 км', 'Бак 45 л']
            }
          },
          taxInsuranceNorm: {
            score: 9.2,
            badges: {
              en: ['Euro 5', 'Low Polo Tax'],
              de: ['Euro 5 Petrol', 'Günstige Steuer'],
              ru: ['Euro 5 (Бенз)', 'Низкий налог']
            }
          },
          maintenanceRepairCosts: {
            score: 7.7,
            badges: {
              en: ['Cheap VW Parts', 'Check Chain'],
              de: ['Günstige VW-Teile', 'Kette prüfen'],
              ru: ['Доступные запчасти', 'Контроль цепи']
            },
            repairGuide: {
              routine: [
                {
                  when: {
                    en: '80,000–120,000 km',
                    de: '80.000–120.000 km',
                    ru: '80–120 тыс. км'
                  },
                  action: {
                    en: 'Timing chain & tensioner noise check / replacement',
                    de: 'Steuerkette & Spanner prüfen / bei Rasseln tauschen',
                    ru: 'Проверка / замена цепи ГРМ и натяжителя'
                  },
                  cost: '€620–€980'
                },
                {
                  when: {
                    en: '60,000 km / 4 yrs',
                    de: '60.000 km / 4 Jahre',
                    ru: '60 000 км / 4 года'
                  },
                  action: {
                    en: 'Spark plugs & intake air filter service',
                    de: 'Zündkerzen & Luftfilter-Service',
                    ru: 'Свечи зажигания и воздушный фильтр'
                  },
                  cost: '€150–€240'
                }
              ],
              critical: [
                {
                  when: {
                    en: '90,000–140,000 km',
                    de: '90.000–140.000 km',
                    ru: '90–140 тыс. км'
                  },
                  action: {
                    en: 'Plastic water-pump / thermostat housing seepage',
                    de: 'Undichtes Kunststoff-Wasserpumpen- / Thermostatmodul',
                    ru: 'Подтекание пластикового модуля помпы и термостата'
                  },
                  cost: '€450–€740',
                  risk: {
                    en: 'Slow coolant loss causing head overheating',
                    de: 'Schleichender Kühlmittelverlust & Überhitzung',
                    ru: 'Потеря антифриза и перегрев ГБЦ'
                  },
                  damage: '€1,600–€2,900'
                },
                {
                  when: {
                    en: '90,000–150,000 km',
                    de: '90.000–150.000 km',
                    ru: '90–150 тыс. км'
                  },
                  action: {
                    en: 'Front wishbone rear bushes & door-lock microswitches',
                    de: 'Hintere Querlenkerbuchsen & Türschloss-Mikroschalter',
                    ru: 'Сайлентблоки рычагов и микропереключатели замков'
                  },
                  cost: '€280–€520',
                  risk: {
                    en: 'Uneven tyre wear & central-locking faults',
                    de: 'Ungleicher Reifenabrieb & ZV-Ausfälle',
                    ru: 'Износ шин и сбои центрального замка'
                  },
                  damage: '€750–€1,300'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.6,
            badges: {
              en: ['Strong Polo Demand', 'Easy Resale'],
              de: ['Hohe Polo-Nachfrage', 'Schneller Verkauf'],
              ru: ['Высокий спрос', 'Быстрая продажа']
            }
          }
        }
      },
      {
        id: '1.4-mpi-85',
        defaultGearboxId: '5-mt',
        gearboxes: [
          {
            id: '5-mt',
            isDefault: true
          },
          {
            id: '7-dsg',
            estUsedPrice: '€5,700',
            specOverrides: {
              sprint0100: '11.9 s',
              topSpeed: '177 km/h',
              realWorldFuel: '5.9–6.7 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 4.6,
                badges: {
                  en: ['11.9 s 0–100 (DSG)'],
                  de: ['11,9 s 0–100 (DSG)'],
                  ru: ['11,9 s до 100 (DSG)']
                }
              },
              efficiencyFuel: {
                score: 7.3,
                badges: {
                  en: ['5.9–6.7 L/100km (DSG)'],
                  de: ['5,9–6,7 L/100km (DSG)'],
                  ru: ['5,9–6,7 л/100 км (DSG)']
                }
              }
            }
          }
        ],
        buyerFitGroup: 'petrol-na',
        dossierGroup: 'polo-6r-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 85,
        drivetrain: 'FWD',
        engineBadge: '1.4 MPI • 85 HP',
        engineSubLabel: {
          en: 'CGGB (06/2009–03/2014) • 5-MT / 7-DSG • 132 Nm',
          de: 'CGGB (06/2009–03/2014) • 5-Gang / 7-DSG • 132 Nm',
          ru: 'CGGB (06/2009–03/2014) • 5-МКПП / 7-DSG • 132 Н·м'
        },
        originalMsrp: {
          en: '€15,400 New',
          de: '15.400 € Neu',
          ru: '€15 400 новый'
        },
        estUsedPrice: '€5,100',
        perkLabel: {
          en: 'Very Durable Belt Four-Cyl • Ideal City Car',
          de: 'Sehr robuster Riemen-Vierzylinder • Top Stadtauto',
          ru: 'Надёжный ременной R4 • Лучший простой 6R'
        },
        remarkablePositives: {
          en: [
            'Rock-solid belt-driven 4-cyl CGGB engine',
            'Smooth idle with zero turbo complexity',
            'Crisp 5-MT avoids DQ200 dry-clutch risks',
            '10.6 m turning circle & easy visibility',
            '5.9–6.7 L/100km & affordable insurance'
          ],
          de: [
            'Sehr robuster 4-Zylinder CGGB mit Zahnriemen',
            'Ruhiger Leerlauf ganz ohne Turbo-Technik',
            '5-Gang-Schalter vermeidet DQ200-DSG-Risiken',
            '10,6 m Wendekreis & übersichtliche Karosserie',
            '5,9–6,7 L/100km & günstige Steuer & Versicherung'
          ],
          ru: [
            'Очень надёжный ременной R4 CGGB',
            'Ровный холостой ход без турбосложностей',
            'Простая 5-МКПП без рисков сухого DQ200',
            'Разворот 10,6 м и отличный обзор',
            'Расход 5,9–6,7 л/100 км и дешёвый сервис'
          ]
        },
        notableNegatives: {
          en: [
            'Optional DQ200 7-DSG dislikes heavy traffic',
            '11.9 s sprint needs revs for overtaking',
            'Two-belt timing kit must be changed on age',
            '280 L boot smaller than rivals like Jazz',
            'Cabin plastics feel firm on early 6R'
          ],
          de: [
            'Optionales DQ200 7-DSG mag keinen Stau',
            '11,9 s Sprint verlangt beim Überholen Drehzahl',
            'Doppel-Zahnriemen nach Alter regelmäßig wechseln',
            '280 L Kofferraum kleiner als beim Jazz',
            'Hartplastik im frühen 6R-Innenraum'
          ],
          ru: [
            'Опциональный DQ200 не любит городские пробки',
            'Разгон 11,9 с требует высоких оборотов',
            'Два ремня ГРМ требуют замены по сроку',
            'Багажник 280 л меньше, чем у Jazz',
            'Жёсткий пластик в ранних Polo 6R'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.4 MPI (85) I4 Port-Inj.',
            de: '1.4 MPI (85) Reihenvierzylinder-Sauger',
            ru: '1.4 MPI (85) R4 Атмосферный'
          },
          forcedInduction: '@na',
          injection: '@port',
          timingDrive: '@belt',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '1,000 kg',
          payloadRoof: '475 kg · 75 kg Roof',
          sprint0100: '11.9 s',
          topSpeed: '177 km/h',
          peakTorque: '132 Nm @ 3,800 rpm',
          passingPunch: {
            en: 'Smooth · Needs Downshifts',
            de: 'Gleichmäßig · Runterschalten nötig',
            ru: 'Ровный · Нужно понижать передачу'
          },
          realWorldFuel: '5.9–6.7 L/100km',
          tankRange: '45 L (~715 km)',
          euroNorm: 'Euro 5 (Petrol)',
          taxInsurance: '@tierLow',
          serviceWear: '@tierLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.6,
            badges: {
              en: ['CGGB 4-Cyl', 'Belt Drive'],
              de: ['CGGB 4-Zyl.', 'Zahnriemen'],
              ru: ['Мотор CGGB', 'Ремень ГРМ']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.4 MPI (85) I4 Naturally Aspirated',
                      de: '1.4 MPI (85) Reihenvierzylinder-Sauger',
                      ru: '1.4 MPI (85) R4 Атмосферный'
                    }
                  },
                  {
                    k: 'engineCode',
                    v: 'CGGB'
                  },
                  {
                    k: 'displacement',
                    v: '1,390 cc · I4'
                  },
                  {
                    k: 'output',
                    v: {
                      en: '63 kW (85 HP)',
                      de: '63 kW (85 PS)',
                      ru: '63 кВт (85 л.с.)'
                    }
                  }
                ],
                note: {
                  en: 'Arguably the most reliable pre-facelift Polo V engine; simple port injection and twin timing belts.',
                  de: 'Wohl der zuverlässigste Vor-Facelift-Motor im Polo V; schlichter Sauger mit Zahnriemen.',
                  ru: 'Самый надёжный мотор дорестайлингового Polo V: простой впрыск и ремень ГРМ.'
                }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Dependable Four-Cylinder Sauger — The Smartest Pre-Facelift Pick',
                strengths: [
                  'Proven EA111 1.4 16V architecture routinely clears 250,000+ km.',
                  'Port injection keeps intake valves clean and tolerates short city trips.'
                ],
                watchouts: [
                  'Age-based twin timing belt & water-pump replacement must not be delayed.',
                  'Minor oil consumption can appear past 160,000 km on neglected cars.'
                ],
                beforeYouBuy: [
                  'Verify invoice for timing belt + water pump change within the last 6–7 years.',
                  'Check coolant tank for pink residue and listen for smooth cold idle.',
                  'Prefer the 5-speed manual over the dry 7-speed DSG for lowest risk.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45,000 km / 1–3 yrs',
                    action: 'Annual oil service (15,000 km max) & cabin filter',
                    cost: '€170–€240',
                    ifIgnored: 'Accelerated varnish & ring fouling',
                    damageCost: '€500+'
                  },
                  {
                    tier: 'yellow',
                    km: '45,000–90,000 km / 3–6 yrs',
                    action: 'Spark plugs, air filter & brake fluid flush',
                    cost: '€200–€310',
                    ifIgnored: 'Misfires or sluggish cold starts',
                    damageCost: '€550–€950'
                  },
                  {
                    tier: 'orange',
                    km: '90,000–135,000 km / 6–9 yrs',
                    action: 'Water pump / thermostat housing & coolant flush',
                    cost: '€450–€740',
                    ifIgnored: 'Coolant loss & overheating',
                    damageCost: '€1,600–€2,900'
                  },
                  {
                    tier: 'orange',
                    km: '135,000–180,000 km / 9–12 yrs',
                    action: 'Clutch kit & front wishbone rear bushes',
                    cost: '€620–€1,150',
                    ifIgnored: 'Driveline judder or uneven tyre wear',
                    damageCost: '€1,300+'
                  },
                  {
                    tier: 'orange',
                    km: '180,000–215,000 km / 11–14 yrs',
                    action: 'Timing belt kit, tensioner & rear dampers',
                    cost: '€580–€900',
                    ifIgnored: 'Timing belt failure bends valves',
                    damageCost: '€2,600–€4,200'
                  },
                  {
                    tier: 'red',
                    km: '215,000–250,000+ km / 13–16 yrs',
                    action: 'Exhaust flex pipe, catalytic check & mount refresh',
                    cost: '€650–€1,250',
                    ifIgnored: 'Failed emissions inspection',
                    damageCost: '€1,600–€2,800'
                  }
                ]
              },
              de: {
                headline: 'Zuverlässiger Vierzylinder-Sauger — Die vernünftigste 6R-Wahl',
                strengths: [
                  'Bewährter 1.4-16V-Aufbau erreicht bei Pflege problemlos 250.000+ km.',
                  'Saugrohreinspritzung verträgt Kurzstrecken ohne Verkokungsrisiko.'
                ],
                watchouts: [
                  'Doppel-Zahnriemen und Wasserpumpe strikt nach Alter wechseln.',
                  'Bei ungepflegten Exemplaren ab 160.000 km leichter Ölverbrauch möglich.'
                ],
                beforeYouBuy: [
                  'Rechnung für Zahnriemen- und Wasserpumpenwechsel (max. 6–7 Jahre alt) prüfen.',
                  'Ausgleichsbehälter auf rosa Kühlmittelreste und ruhigen Kaltlauf prüfen.',
                  'Handschalter dem trockenen 7-Gang-DSG für maximale Ruhe vorziehen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45.000 km / 1–3 J.',
                    action: 'Jährlicher Ölwechsel (max. 15 Tkm) & Innenraumfilter',
                    cost: '170–240 €',
                    ifIgnored: 'Verkokung & erhöhter Verschleiß',
                    damageCost: '500 €+'
                  },
                  {
                    tier: 'yellow',
                    km: '45.000–90.000 km / 3–6 J.',
                    action: 'Zündkerzen, Luftfilter & Bremsflüssigkeit',
                    cost: '200–310 €',
                    ifIgnored: 'Zündaussetzer oder rauer Kaltlauf',
                    damageCost: '550–950 €'
                  },
                  {
                    tier: 'orange',
                    km: '90.000–135.000 km / 6–9 J.',
                    action: 'Wasserpumpe / Thermostatgehäuse & Kühlmittel',
                    cost: '450–740 €',
                    ifIgnored: 'Kühlmittelverlust & Überhitzung',
                    damageCost: '1.600–2.900 €'
                  },
                  {
                    tier: 'orange',
                    km: '135.000–180.000 km / 9–12 J.',
                    action: 'Kupplungssatz & hintere Querlenkerbuchsen',
                    cost: '620–1.150 €',
                    ifIgnored: 'Rupfen oder Sägezahn-Verschleiß',
                    damageCost: '1.300 €+'
                  },
                  {
                    tier: 'orange',
                    km: '180.000–215.000 km / 11–14 J.',
                    action: 'Zahnriemen-Satz inkl. Spannrolle & Stoßdämpfer',
                    cost: '580–900 €',
                    ifIgnored: 'Zahnriemenriss / Motorschaden',
                    damageCost: '2.600–4.200 €'
                  },
                  {
                    tier: 'red',
                    km: '215.000–250.000+ km / 13–16 J.',
                    action: 'Flexrohr, Kat-Prüfung & Motorlager erneuern',
                    cost: '650–1.250 €',
                    ifIgnored: 'Nicht bestandene AU',
                    damageCost: '1.600–2.800 €'
                  }
                ]
              },
              ru: {
                headline: 'Надёжный 4-цилиндровый атмосферник — лучший выбор среди Polo 6R',
                strengths: [
                  'Проверенная конструкция 1.4 16V легко проходит 250 000+ км.',
                  'Распределённый впрыск не боится коротких городских поездок.'
                ],
                watchouts: [
                  'Нельзя затягивать замену двойного ремня ГРМ и помпы по возрасту.',
                  'На запущенных машинах после 160 тыс. км возможен небольшой угар масла.'
                ],
                beforeYouBuy: [
                  'Проверьте чеки замены ремня ГРМ и помпы за последние 6–7 лет.',
                  'Осмотрите бачок антифриза и оцените ровность работы на холодную.',
                  'Выбирайте 5-МКПП вместо сухого 7-DSG для минимальных рисков.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45 тыс. км / 1–3 г.',
                    action: 'Замена масла (не реже 15 тыс. км) и салонного фильтра',
                    cost: '€170–240',
                    ifIgnored: 'Закоксовывание колец',
                    damageCost: '€500+'
                  },
                  {
                    tier: 'yellow',
                    km: '45–90 тыс. км / 3–6 лет',
                    action: 'Свечи, воздушный фильтр и тормозная жидкость',
                    cost: '€200–310',
                    ifIgnored: 'Пропуски зажигания и трудный пуск',
                    damageCost: '€550–950'
                  },
                  {
                    tier: 'orange',
                    km: '90–135 тыс. км / 6–9 лет',
                    action: 'Помпа / корпус термостата и антифриз',
                    cost: '€450–740',
                    ifIgnored: 'Утечка антифриза и перегрев',
                    damageCost: '€1 600–2 900'
                  },
                  {
                    tier: 'orange',
                    km: '135–180 тыс. км / 9–12 лет',
                    action: 'Комплект сцепления и сайлентблоки рычагов',
                    cost: '€620–1 150',
                    ifIgnored: 'Рывки и неравномерный износ шин',
                    damageCost: '€1 300+'
                  },
                  {
                    tier: 'orange',
                    km: '180–215 тыс. км / 11–14 лет',
                    action: 'Комплект ремня ГРМ и задние амортизаторы',
                    cost: '€580–900',
                    ifIgnored: 'Обрыв ремня и загиб клапанов',
                    damageCost: '€2 600–4 200'
                  },
                  {
                    tier: 'red',
                    km: '215–250+ тыс. км / 13–16 лет',
                    action: 'Гофра выхлопа, проверка катализатора и опор',
                    cost: '€650–1 250',
                    ifIgnored: 'Провал проверки выхлопа',
                    damageCost: '€1 600–2 800'
                  }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 8.1,
            badges: {
              en: ['MQ200 5-MT', 'FWD Layout'],
              de: ['MQ200 5-Gang', 'FWD Antrieb'],
              ru: ['MQ200 5-МКПП', 'Привод FWD']
            }
          },
          buildQualityRust: {
            score: 7.8,
            badges: {
              en: ['Galvanized PQ25', '12-Yr Rust Warranty'],
              de: ['Verzinktes PQ25', '12 J. Rostgarantie'],
              ru: ['Оцинкованный PQ25', 'Гарантия 12 лет']
            }
          },
          electronicsReliability: {
            score: 7.6,
            badges: {
              en: ['Simple PQ25 Bus', 'Check Door Locks'],
              de: ['Solide Elektrik', 'Türschlösser prüfen'],
              ru: ['Простая электрика', 'Проверить замки']
            }
          },
          rideNoiseComfort: {
            score: 6.9,
            badges: {
              en: ['~70 dB @ 130 km/h', 'City-Tuned Ride'],
              de: ['~70 dB bei 130 km/h', 'Stadt-Komfort'],
              ru: ['~70 дБ при 130 км/ч', 'Городская настройка']
            }
          },
          interiorQualityFeatures: {
            score: 7,
            badges: {
              en: ['Physical Dials', 'Tidy Ergonomics'],
              de: ['Echte Drehregler', 'Klare Ergonomie'],
              ru: ['Физ. крутилки', 'Понятная эргономика']
            }
          },
          visibilityManeuverability: {
            score: 8.2,
            badges: {
              en: ['10.6 m Turning', '3.97 m Length'],
              de: ['10,6 m Wendekreis', '3,97 m Länge'],
              ru: ['Разворот 10,6 м', 'Длина 3,97 м']
            }
          },
          safetyProtection: {
            score: 7.6,
            badges: {
              en: ['5★ Euro NCAP', '6 Airbags + ESP'],
              de: ['5★ Euro NCAP', '6 Airbags + ESP'],
              ru: ['5★ Euro NCAP', '6 подушек + ESP']
            }
          },
          passengerSpaceErgonomics: {
            score: 6.5,
            badges: {
              en: ['2,470 mm Wheelbase', '2× ISOFIX'],
              de: ['2.470 mm Radstand', '2× ISOFIX'],
              ru: ['База 2 470 мм', '2× ISOFIX']
            }
          },
          interiorBootSpace: {
            score: 5.1,
            badges: {
              en: ['280 L / 952 L', 'Split-Fold Bench'],
              de: ['280 L / 952 L', 'Umklappbare Bank'],
              ru: ['280 л / 952 л', 'Складной диван']
            }
          },
          payloadTowing: {
            score: 6.3,
            badges: {
              en: ['1,000 kg Braked', '475 kg Payload'],
              de: ['1.000 kg Zuglast', '475 kg Zuladung'],
              ru: ['Прицеп 1,000 kg', 'Нагрузка 475 kg']
            }
          },
          accelerationOvertaking: {
            score: 4.6,
            badges: {
              en: ['11.9 s 0–100', '177 km/h Top'],
              de: ['11,9 s 0–100', '177 km/h Spitze'],
              ru: ['11,9 s до 100', 'Макс. 177 km/h']
            }
          },
          midRangeTorquePassing: {
            score: 4.2,
            badges: {
              en: ['132 Nm @ 3,800', 'Smooth · Needs Downshifts'],
              de: ['132 Nm @ 3.800', 'Gleichmäßig · Runterschalten nötig'],
              ru: ['132 Н·м @ 3 800', 'Ровный · Нужно понижать передачу']
            }
          },
          handlingAgility: {
            score: 6.9,
            badges: {
              en: ['Light PQ25 Chassis', 'Predictable FWD'],
              de: ['Leichtes PQ25', 'Sicheres FWD'],
              ru: ['Лёгкое шасси PQ25', 'Предсказуемый FWD']
            }
          },
          brakingPerformance: {
            score: 7.7,
            badges: {
              en: ['4× Discs · ~36.4 m', 'Stable Pedal'],
              de: ['4× Scheiben · ~36,4 m', 'Stabiles Pedal'],
              ru: ['4× диски · ~36,4 m', 'Ровная педаль']
            }
          },
          efficiencyFuel: {
            score: 7.3,
            badges: {
              en: ['5.9–6.7 L/100km', '45 L Tank'],
              de: ['5,9–6,7 L/100km', '45 L Tank'],
              ru: ['5,9–6,7 л/100 км', 'Бак 45 л']
            }
          },
          taxInsuranceNorm: {
            score: 8.6,
            badges: {
              en: ['Euro 5', 'Low Polo Tax'],
              de: ['Euro 5 Petrol', 'Günstige Steuer'],
              ru: ['Euro 5 (Бенз)', 'Низкий налог']
            }
          },
          maintenanceRepairCosts: {
            score: 8.5,
            badges: {
              en: ['Cheap VW Parts', '180–210k Belt'],
              de: ['Günstige VW-Teile', '180–210 Tkm Riemen'],
              ru: ['Доступные запчасти', 'Ремень 180–210 тыс.']
            },
            repairGuide: {
              routine: [
                {
                  when: {
                    en: '180,000–210,000 km / 10 yrs',
                    de: '180.000–210.000 km / 10 Jahre',
                    ru: '180–210 тыс. км / 10 лет'
                  },
                  action: {
                    en: 'Timing belt kit, tensioner & water pump',
                    de: 'Zahnriemen-Satz inkl. Spannrolle & Wasserpumpe',
                    ru: 'Комплект ремня ГРМ, натяжитель и помпа'
                  },
                  cost: '€580–€900'
                },
                {
                  when: {
                    en: '60,000 km / 4 yrs',
                    de: '60.000 km / 4 Jahre',
                    ru: '60 000 км / 4 года'
                  },
                  action: {
                    en: 'Spark plugs & intake air filter service',
                    de: 'Zündkerzen & Luftfilter-Service',
                    ru: 'Свечи зажигания и воздушный фильтр'
                  },
                  cost: '€150–€240'
                }
              ],
              critical: [
                {
                  when: {
                    en: '90,000–140,000 km',
                    de: '90.000–140.000 km',
                    ru: '90–140 тыс. км'
                  },
                  action: {
                    en: 'Plastic water-pump / thermostat housing seepage',
                    de: 'Undichtes Kunststoff-Wasserpumpen- / Thermostatmodul',
                    ru: 'Подтекание пластикового модуля помпы и термостата'
                  },
                  cost: '€450–€740',
                  risk: {
                    en: 'Slow coolant loss causing head overheating',
                    de: 'Schleichender Kühlmittelverlust & Überhitzung',
                    ru: 'Потеря антифриза и перегрев ГБЦ'
                  },
                  damage: '€1,600–€2,900'
                },
                {
                  when: {
                    en: '90,000–150,000 km',
                    de: '90.000–150.000 km',
                    ru: '90–150 тыс. км'
                  },
                  action: {
                    en: 'Front wishbone rear bushes & door-lock microswitches',
                    de: 'Hintere Querlenkerbuchsen & Türschloss-Mikroschalter',
                    ru: 'Сайлентблоки рычагов и микропереключатели замков'
                  },
                  cost: '€280–€520',
                  risk: {
                    en: 'Uneven tyre wear & central-locking faults',
                    de: 'Ungleicher Reifenabrieb & ZV-Ausfälle',
                    ru: 'Износ шин и сбои центрального замка'
                  },
                  damage: '€750–€1,300'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.6,
            badges: {
              en: ['Strong Polo Demand', 'Easy Resale'],
              de: ['Hohe Polo-Nachfrage', 'Schneller Verkauf'],
              ru: ['Высокий спрос', 'Быстрая продажа']
            }
          }
        }
      },
      {
        id: '1.2-tsi-105-6r',
        engineRef: 'vag-1.2-tsi-ea111-105',
        defaultGearboxId: '6-mt',
        gearboxes: [
          {
            id: '6-mt',
            isDefault: true
          },
          {
            id: '7-dsg',
            estUsedPrice: '€6,000',
            specOverrides: {
              sprint0100: '9.7 s',
              topSpeed: '190 km/h',
              realWorldFuel: '5.7–6.5 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 6.2,
                badges: {
                  en: ['9.7 s 0–100 (DSG)'],
                  de: ['9,7 s 0–100 (DSG)'],
                  ru: ['9,7 s до 100 (DSG)']
                }
              },
              efficiencyFuel: {
                score: 7.5,
                badges: {
                  en: ['5.7–6.5 L/100km (DSG)'],
                  de: ['5,7–6,5 L/100km (DSG)'],
                  ru: ['5,7–6,5 л/100 км (DSG)']
                }
              }
            }
          }
        ],
        buyerFitGroup: 'turbo-petrol',
        dossierGroup: 'polo-6r-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 105,
        drivetrain: 'FWD',
        engineBadge: '1.2 TSI (6R) • 105 HP',
        engineSubLabel: {
          en: 'CBZB (11/2009–03/2014) • 6-MT / 7-DSG • 175 Nm',
          de: 'CBZB (11/2009–03/2014) • 6-Gang / 7-DSG • 175 Nm',
          ru: 'CBZB (11/2009–03/2014) • 6-МКПП / 7-DSG • 175 Н·м'
        },
        originalMsrp: {
          en: '€17,200 New',
          de: '17.200 € Neu',
          ru: '€17 200 новый'
        },
        estUsedPrice: '€5,300',
        perkLabel: {
          en: 'Brisk 9.7 s Sprint • Verify Updated Chain Kit',
          de: 'Flotte 9,7 s • Verstärkte Steuerkette prüfen',
          ru: 'Бодрые 9,7 с • Проверить замену цепи ГРМ'
        },
        remarkablePositives: {
          en: [
            '175 Nm turbo torque hits 100 in 9.7 s',
            '6-speed manual cruises relaxed on highways',
            '1,200 kg braked towing for a small car',
            '5.6–6.4 L/100km everyday economy',
            'Strong Polo resale & parts availability'
          ],
          de: [
            '175 Nm Turbodruck schaffen 0–100 in 9,7 s',
            '6-Gang-Schalter dreht auf Autobahn ruhig',
            '1.200 kg Anhängelast für einen Kleinwagen',
            '5,6–6,4 L/100km sparsamer Realverbrauch',
            'Starker Polo-Restwert & günstige Teile'
          ],
          ru: [
            '175 Н·м разгоняют до 100 за 9,7 с',
            '6-МКПП держит низкие обороты на трассе',
            'Буксировка 1 200 кг для компактного авто',
            'Экономичный расход 5,6–6,4 л/100 км',
            'Высокая ликвидность и дешёвые запчасти'
          ]
        },
        notableNegatives: {
          en: [
            'EA111 simplex chain stretches prematurely',
            'Wastegate actuator sticks on early builds',
            'Optional DQ200 7-DSG adds repair risk',
            'Direct injection fouls intake valves over time',
            '280 L boot stays modest for holidays'
          ],
          de: [
            'EA111-Simplex-Steuerkette längt sich früh',
            'Wastegate-Gestänge klemmt bei frühen Baujahren',
            'Optionales DQ200 7-DSG birgt Reparaturrisiko',
            'Direkteinspritzung verkokt Einlassventile',
            '280 L Kofferraum knapp für Urlaubsgepäck'
          ],
          ru: [
            'Тонкая цепь EA111 рано растягивается',
            'Закисает тяга вестгейта на ранних авто',
            'Сухой 7-DSG DQ200 добавляет риск ремонта',
            'Прямой впрыск даёт нагар на клапанах',
            'Багажник 280 л тесен для дальних поездок'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.2 TSI (105) I4 Turbo (EA111)',
            de: '1.2 TSI (105) Reihenvierzylinder (Kette)',
            ru: '1.2 TSI (105) R4 Турбо (Цепь)'
          },
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,200 kg',
          payloadRoof: '490 kg · 75 kg Roof',
          sprint0100: '9.7 s',
          topSpeed: '190 km/h',
          realWorldFuel: '5.6–6.4 L/100km',
          tankRange: '45 L (~750 km)',
          euroNorm: 'Euro 5 (Petrol)',
          taxInsurance: '@tierLow',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: {
            score: 8,
            badges: {
              en: ['MQ200 6-MT', 'FWD Layout'],
              de: ['MQ200 6-Gang', 'FWD Antrieb'],
              ru: ['MQ200 6-МКПП', 'Привод FWD']
            }
          },
          buildQualityRust: {
            score: 7.8,
            badges: {
              en: ['Galvanized PQ25', '12-Yr Rust Warranty'],
              de: ['Verzinktes PQ25', '12 J. Rostgarantie'],
              ru: ['Оцинкованный PQ25', 'Гарантия 12 лет']
            }
          },
          electronicsReliability: {
            score: 7.6,
            badges: {
              en: ['Simple PQ25 Bus', 'Check Door Locks'],
              de: ['Solide Elektrik', 'Türschlösser prüfen'],
              ru: ['Простая электрика', 'Проверить замки']
            }
          },
          rideNoiseComfort: {
            score: 6.9,
            badges: {
              en: ['~70 dB @ 130 km/h', 'City-Tuned Ride'],
              de: ['~70 dB bei 130 km/h', 'Stadt-Komfort'],
              ru: ['~70 дБ при 130 км/ч', 'Городская настройка']
            }
          },
          interiorQualityFeatures: {
            score: 7,
            badges: {
              en: ['Physical Dials', 'Tidy Ergonomics'],
              de: ['Echte Drehregler', 'Klare Ergonomie'],
              ru: ['Физ. крутилки', 'Понятная эргономика']
            }
          },
          visibilityManeuverability: {
            score: 8.2,
            badges: {
              en: ['10.6 m Turning', '3.97 m Length'],
              de: ['10,6 m Wendekreis', '3,97 m Länge'],
              ru: ['Разворот 10,6 м', 'Длина 3,97 м']
            }
          },
          safetyProtection: {
            score: 7.6,
            badges: {
              en: ['5★ Euro NCAP', '6 Airbags + ESP'],
              de: ['5★ Euro NCAP', '6 Airbags + ESP'],
              ru: ['5★ Euro NCAP', '6 подушек + ESP']
            }
          },
          passengerSpaceErgonomics: {
            score: 6.5,
            badges: {
              en: ['2,470 mm Wheelbase', '2× ISOFIX'],
              de: ['2.470 mm Radstand', '2× ISOFIX'],
              ru: ['База 2 470 мм', '2× ISOFIX']
            }
          },
          interiorBootSpace: {
            score: 5.1,
            badges: {
              en: ['280 L / 952 L', 'Split-Fold Bench'],
              de: ['280 L / 952 L', 'Umklappbare Bank'],
              ru: ['280 л / 952 л', 'Складной диван']
            }
          },
          payloadTowing: {
            score: 6.8,
            badges: {
              en: ['1,200 kg Braked', '490 kg Payload'],
              de: ['1.200 kg Zuglast', '490 kg Zuladung'],
              ru: ['Прицеп 1,200 kg', 'Нагрузка 490 kg']
            }
          },
          accelerationOvertaking: {
            score: 6.2,
            badges: {
              en: ['9.7 s 0–100', '190 km/h Top'],
              de: ['9,7 s 0–100', '190 km/h Spitze'],
              ru: ['9,7 s до 100', 'Макс. 190 km/h']
            }
          },
          handlingAgility: {
            score: 7.1,
            badges: {
              en: ['Light PQ25 Chassis', 'Predictable FWD'],
              de: ['Leichtes PQ25', 'Sicheres FWD'],
              ru: ['Лёгкое шасси PQ25', 'Предсказуемый FWD']
            }
          },
          brakingPerformance: {
            score: 7.7,
            badges: {
              en: ['4× Discs · ~36.0 m', 'Stable Pedal'],
              de: ['4× Scheiben · ~36,0 m', 'Stabiles Pedal'],
              ru: ['4× диски · ~36,0 m', 'Ровная педаль']
            }
          },
          efficiencyFuel: {
            score: 7.6,
            badges: {
              en: ['5.6–6.4 L/100km', '45 L Tank'],
              de: ['5,6–6,4 L/100km', '45 L Tank'],
              ru: ['5,6–6,4 л/100 км', 'Бак 45 л']
            }
          },
          taxInsuranceNorm: {
            score: 8.6,
            badges: {
              en: ['Euro 5', 'Low Polo Tax'],
              de: ['Euro 5 Petrol', 'Günstige Steuer'],
              ru: ['Euro 5 (Бенз)', 'Низкий налог']
            }
          },
          maintenanceRepairCosts: {
            score: 4.9,
            badges: {
              en: ['Cheap VW Parts', 'Check Chain'],
              de: ['Günstige VW-Teile', 'Kette prüfen'],
              ru: ['Доступные запчасти', 'Контроль цепи']
            },
            repairGuide: {
              routine: [
                {
                  when: {
                    en: '80,000–120,000 km',
                    de: '80.000–120.000 km',
                    ru: '80–120 тыс. км'
                  },
                  action: {
                    en: 'Timing chain & tensioner noise check / replacement',
                    de: 'Steuerkette & Spanner prüfen / bei Rasseln tauschen',
                    ru: 'Проверка / замена цепи ГРМ и натяжителя'
                  },
                  cost: '€620–€980'
                },
                {
                  when: {
                    en: '60,000 km / 4 yrs',
                    de: '60.000 km / 4 Jahre',
                    ru: '60 000 км / 4 года'
                  },
                  action: {
                    en: 'Spark plugs & intake air filter service',
                    de: 'Zündkerzen & Luftfilter-Service',
                    ru: 'Свечи зажигания и воздушный фильтр'
                  },
                  cost: '€150–€240'
                }
              ],
              critical: [
                {
                  when: {
                    en: '90,000–140,000 km',
                    de: '90.000–140.000 km',
                    ru: '90–140 тыс. км'
                  },
                  action: {
                    en: 'Plastic water-pump / thermostat housing seepage',
                    de: 'Undichtes Kunststoff-Wasserpumpen- / Thermostatmodul',
                    ru: 'Подтекание пластикового модуля помпы и термостата'
                  },
                  cost: '€450–€740',
                  risk: {
                    en: 'Slow coolant loss causing head overheating',
                    de: 'Schleichender Kühlmittelverlust & Überhitzung',
                    ru: 'Потеря антифриза и перегрев ГБЦ'
                  },
                  damage: '€1,600–€2,900'
                },
                {
                  when: {
                    en: '90,000–150,000 km',
                    de: '90.000–150.000 km',
                    ru: '90–150 тыс. км'
                  },
                  action: {
                    en: 'Front wishbone rear bushes & door-lock microswitches',
                    de: 'Hintere Querlenkerbuchsen & Türschloss-Mikroschalter',
                    ru: 'Сайлентблоки рычагов и микропереключатели замков'
                  },
                  cost: '€280–€520',
                  risk: {
                    en: 'Uneven tyre wear & central-locking faults',
                    de: 'Ungleicher Reifenabrieb & ZV-Ausfälle',
                    ru: 'Износ шин и сбои центрального замка'
                  },
                  damage: '€750–€1,300'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.6,
            badges: {
              en: ['Strong Polo Demand', 'Easy Resale'],
              de: ['Hohe Polo-Nachfrage', 'Schneller Verkauf'],
              ru: ['Высокий спрос', 'Быстрая продажа']
            }
          }
        }
      },
      {
        id: '1.0-mpi-60',
        defaultGearboxId: '5-mt',
        gearboxes: [
          {
            id: '5-mt',
            isDefault: true
          }
        ],
        buyerFitGroup: 'petrol-na',
        dossierGroup: 'polo-6c-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 60,
        drivetrain: 'FWD',
        engineBadge: '1.0 MPI (60) • 60 HP',
        engineSubLabel: {
          en: 'CHYA (04/2014–09/2017) • 5-MT • 95 Nm',
          de: 'CHYA (04/2014–09/2017) • 5-Gang • 95 Nm',
          ru: 'CHYA (04/2014–09/2017) • 5-МКПП • 95 Н·м'
        },
        originalMsrp: {
          en: '€12,600 New',
          de: '12.600 € Neu',
          ru: '€12 600 новый'
        },
        estUsedPrice: '€6,100',
        perkLabel: {
          en: 'EA211 Belt • Rock-Bottom Tax & Insurance',
          de: 'EA211 Zahnriemen • Minimale Kosten',
          ru: 'Ременной EA211 • Минимальный налог'
        },
        remarkablePositives: {
          en: [
            'Bulletproof EA211 belt-driven port injection',
            '5.0–5.8 L/100km city-friendly fuel burn',
            'Lowest tax and insurance tier in lineup',
            'Updated 6C cabin with better infotainment',
            'Easy 10.6 m turning circle & light clutch'
          ],
          de: [
            'Sehr robuster EA211-Sauger mit Zahnriemen',
            '5,0–5,8 L/100km sparsamer Stadtverbrauch',
            'Niedrigste Steuer-&-Versicherungs-Stufe',
            'Moderneres 6C-Cockpit & Infotainment',
            'Handliche 10,6 m Wendekreis & leichte Kupplung'
          ],
          ru: [
            'Неубиваемый ременной атмосферник EA211',
            'Экономичные 5,0–5,8 л/100 км в городе',
            'Минимальный налог и страховка в линейке',
            'Обновлённый салон 6C и мультимедиа',
            'Разворот 10,6 м и лёгкое сцепление'
          ]
        },
        notableNegatives: {
          en: [
            '15.5 s 0–100 feels severely underpowered',
            '95 Nm struggles uphill with four adults',
            'No automatic gearbox option available',
            'Short 5th gear raises motorway noise',
            'Modest 280 L boot limits family use'
          ],
          de: [
            '15,5 s auf 100 wirken sehr zäh',
            '95 Nm kämpfen bergauf mit vier Personen',
            'Keine Automatik-Option erhältlich',
            'Kurzer 5. Gang erhöht Autobahnlautstärke',
            '280 L Kofferraum begrenzen Familientauglichkeit'
          ],
          ru: [
            '15,5 с до 100 км/ч — откровенно медленно',
            '95 Н·м тяжело тянут в гору с пассажирами',
            'Нет версии с автоматической коробкой',
            'Короткая 5-я передача шумит на трассе',
            'Багажник 280 л мал для семьи'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.0 MPI (60) I3 Port-Inj.',
            de: '1.0 MPI (60) Dreizylinder-Sauger',
            ru: '1.0 MPI (60) R3 Атмосферный'
          },
          forcedInduction: '@na',
          injection: '@port',
          timingDrive: '@belt',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '800 kg',
          payloadRoof: '460 kg · 75 kg Roof',
          sprint0100: '15.5 s',
          topSpeed: '161 km/h',
          peakTorque: '95 Nm @ 3,000 rpm',
          passingPunch: {
            en: 'Strictly Urban · Slow Passing',
            de: 'Reiner Stadtbetrieb · Zäh',
            ru: 'Только город · Слабый обгон'
          },
          realWorldFuel: '5.0–5.8 L/100km',
          tankRange: '45 L (~830 km)',
          euroNorm: 'Euro 6 (Petrol)',
          taxInsurance: '@tierVeryLow',
          serviceWear: '@tierVeryLow'
        },
        subStats: {
          powertrainDurability: {
            score: 9,
            badges: {
              en: ['CHYA EA211', 'Belt Drive'],
              de: ['CHYA EA211', 'Zahnriemen'],
              ru: ['Мотор CHYA', 'Ремень ГРМ']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.0 MPI (60) I3 Naturally Aspirated',
                      de: '1.0 MPI (60) Dreizylinder-Sauger',
                      ru: '1.0 MPI (60) R3 Атмосферный'
                    }
                  },
                  {
                    k: 'engineCode',
                    v: 'CHYA'
                  },
                  {
                    k: 'displacement',
                    v: '999 cc · I3'
                  },
                  {
                    k: 'output',
                    v: {
                      en: '44 kW (60 HP)',
                      de: '44 kW (60 PS)',
                      ru: '44 кВт (60 л.с.)'
                    }
                  }
                ],
                note: {
                  en: 'Ultra-simple EA211 belt engine built for cheap urban mileage.',
                  de: 'Extrem einfacher EA211-Zahnriemenmotor für günstige Stadtfahrten.',
                  ru: 'Сверхпростой ременной двигатель EA211 для бюджетной езды по городу.'
                }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Ultra-Simple City Engine — Built for Low Costs, Not Speed',
                strengths: [
                  'No turbocharger, high-pressure pump, or dual-mass flywheel.',
                  'Proven toothed timing belt keeps maintenance predictable past 200,000 km.'
                ],
                watchouts: [
                  'Water-pump / thermostat housing can weep coolant around 100–140k km.',
                  'Strictly suited to flat city commuting due to 95 Nm peak torque.'
                ],
                beforeYouBuy: [
                  'Inspect coolant level and thermostat area for pink crusty residue.',
                  'Test clutch bite point — many base 60 HP cars served learner drivers.',
                  'Verify the 6C electric steering rack feels smooth with no dead spots.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45,000 km / 1–3 yrs',
                    action: 'Annual oil service (15,000 km max) & cabin filter',
                    cost: '€170–€240',
                    ifIgnored: 'Accelerated varnish & ring fouling',
                    damageCost: '€500+'
                  },
                  {
                    tier: 'yellow',
                    km: '45,000–90,000 km / 3–6 yrs',
                    action: 'Spark plugs, air filter & brake fluid flush',
                    cost: '€200–€310',
                    ifIgnored: 'Misfires or sluggish cold starts',
                    damageCost: '€550–€950'
                  },
                  {
                    tier: 'orange',
                    km: '90,000–135,000 km / 6–9 yrs',
                    action: 'Water pump / thermostat housing & coolant flush',
                    cost: '€450–€740',
                    ifIgnored: 'Coolant loss & overheating',
                    damageCost: '€1,600–€2,900'
                  },
                  {
                    tier: 'orange',
                    km: '135,000–180,000 km / 9–12 yrs',
                    action: 'Clutch kit & front wishbone rear bushes',
                    cost: '€620–€1,150',
                    ifIgnored: 'Driveline judder or uneven tyre wear',
                    damageCost: '€1,300+'
                  },
                  {
                    tier: 'orange',
                    km: '180,000–215,000 km / 11–14 yrs',
                    action: 'Timing belt kit, tensioner & rear dampers',
                    cost: '€580–€900',
                    ifIgnored: 'Timing belt failure bends valves',
                    damageCost: '€2,600–€4,200'
                  },
                  {
                    tier: 'red',
                    km: '215,000–250,000+ km / 13–16 yrs',
                    action: 'Exhaust flex pipe, catalytic check & mount refresh',
                    cost: '€650–€1,250',
                    ifIgnored: 'Failed emissions inspection',
                    damageCost: '€1,600–€2,800'
                  }
                ]
              },
              de: {
                headline: 'Unverwüstlicher Stadtmotor — Für Minimalkosten statt Tempo',
                strengths: [
                  'Kein Turbo, keine Hochdruckpumpe und kein Zweimassenschwungrad.',
                  'Langlebiger Zahnriemen hält Wartungskosten über 200.000 km niedrig.'
                ],
                watchouts: [
                  'Wasserpumpen-/Thermostatmodul schwitzt gelegentlich bei 100–140 Tkm.',
                  'Mit 95 Nm klar für flachen Stadt- und Kurzstreckenverkehr gedacht.'
                ],
                beforeYouBuy: [
                  'Kühlmittelstand und Thermostatbereich auf rosa Spuren prüfen.',
                  'Kupplung prüfen — viele 60-PS-Basismodelle liefen als Fahrschul- oder Pflegedienstwagen.',
                  'Elektromechanische 6C-Lenkung auf gleichmäßiges Gefühl testen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45.000 km / 1–3 J.',
                    action: 'Jährlicher Ölwechsel (max. 15 Tkm) & Innenraumfilter',
                    cost: '170–240 €',
                    ifIgnored: 'Verkokung & erhöhter Verschleiß',
                    damageCost: '500 €+'
                  },
                  {
                    tier: 'yellow',
                    km: '45.000–90.000 km / 3–6 J.',
                    action: 'Zündkerzen, Luftfilter & Bremsflüssigkeit',
                    cost: '200–310 €',
                    ifIgnored: 'Zündaussetzer oder rauer Kaltlauf',
                    damageCost: '550–950 €'
                  },
                  {
                    tier: 'orange',
                    km: '90.000–135.000 km / 6–9 J.',
                    action: 'Wasserpumpe / Thermostatgehäuse & Kühlmittel',
                    cost: '450–740 €',
                    ifIgnored: 'Kühlmittelverlust & Überhitzung',
                    damageCost: '1.600–2.900 €'
                  },
                  {
                    tier: 'orange',
                    km: '135.000–180.000 km / 9–12 J.',
                    action: 'Kupplungssatz & hintere Querlenkerbuchsen',
                    cost: '620–1.150 €',
                    ifIgnored: 'Rupfen oder Sägezahn-Verschleiß',
                    damageCost: '1.300 €+'
                  },
                  {
                    tier: 'orange',
                    km: '180.000–215.000 km / 11–14 J.',
                    action: 'Zahnriemen-Satz inkl. Spannrolle & Stoßdämpfer',
                    cost: '580–900 €',
                    ifIgnored: 'Zahnriemenriss / Motorschaden',
                    damageCost: '2.600–4.200 €'
                  },
                  {
                    tier: 'red',
                    km: '215.000–250.000+ km / 13–16 J.',
                    action: 'Flexrohr, Kat-Prüfung & Motorlager erneuern',
                    cost: '650–1.250 €',
                    ifIgnored: 'Nicht bestandene AU',
                    damageCost: '1.600–2.800 €'
                  }
                ]
              },
              ru: {
                headline: 'Неприхотливый городской мотор — максимум простоты и экономии',
                strengths: [
                  'Нет турбины, ТНВД и двухмассового маховика.',
                  'Надёжный ремень ГРМ сохраняет низкую цену сервиса после 200 тыс. км.'
                ],
                watchouts: [
                  'Корпус помпы и термостата иногда подтекает на 100–140 тыс. км.',
                  'С моментом 95 Н·м подходит преимущественно для спокойного города.'
                ],
                beforeYouBuy: [
                  'Проверьте уровень антифриза и следы подтёков у термостата.',
                  'Оцените состояние сцепления — базовые версии часто работали в службах доставки.',
                  'Проверьте плавность электроусилителя руля 6C.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45 тыс. км / 1–3 г.',
                    action: 'Замена масла (не реже 15 тыс. км) и салонного фильтра',
                    cost: '€170–240',
                    ifIgnored: 'Закоксовывание колец',
                    damageCost: '€500+'
                  },
                  {
                    tier: 'yellow',
                    km: '45–90 тыс. км / 3–6 лет',
                    action: 'Свечи, воздушный фильтр и тормозная жидкость',
                    cost: '€200–310',
                    ifIgnored: 'Пропуски зажигания и трудный пуск',
                    damageCost: '€550–950'
                  },
                  {
                    tier: 'orange',
                    km: '90–135 тыс. км / 6–9 лет',
                    action: 'Помпа / корпус термостата и антифриз',
                    cost: '€450–740',
                    ifIgnored: 'Утечка антифриза и перегрев',
                    damageCost: '€1 600–2 900'
                  },
                  {
                    tier: 'orange',
                    km: '135–180 тыс. км / 9–12 лет',
                    action: 'Комплект сцепления и сайлентблоки рычагов',
                    cost: '€620–1 150',
                    ifIgnored: 'Рывки и неравномерный износ шин',
                    damageCost: '€1 300+'
                  },
                  {
                    tier: 'orange',
                    km: '180–215 тыс. км / 11–14 лет',
                    action: 'Комплект ремня ГРМ и задние амортизаторы',
                    cost: '€580–900',
                    ifIgnored: 'Обрыв ремня и загиб клапанов',
                    damageCost: '€2 600–4 200'
                  },
                  {
                    tier: 'red',
                    km: '215–250+ тыс. км / 13–16 лет',
                    action: 'Гофра выхлопа, проверка катализатора и опор',
                    cost: '€650–1 250',
                    ifIgnored: 'Провал проверки выхлопа',
                    damageCost: '€1 600–2 800'
                  }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 8.2,
            badges: {
              en: ['MQ100 5-MT', 'FWD Layout'],
              de: ['MQ100 5-Gang', 'FWD Antrieb'],
              ru: ['MQ100 5-МКПП', 'Привод FWD']
            }
          },
          buildQualityRust: {
            score: 7.8,
            badges: {
              en: ['Galvanized PQ25', '12-Yr Rust Warranty'],
              de: ['Verzinktes PQ25', '12 J. Rostgarantie'],
              ru: ['Оцинкованный PQ25', 'Гарантия 12 лет']
            }
          },
          electronicsReliability: {
            score: 7.9,
            badges: {
              en: ['Simple PQ25 Bus', 'Check Door Locks'],
              de: ['Solide Elektrik', 'Türschlösser prüfen'],
              ru: ['Простая электрика', 'Проверить замки']
            }
          },
          rideNoiseComfort: {
            score: 7,
            badges: {
              en: ['~70 dB @ 130 km/h', 'City-Tuned Ride'],
              de: ['~70 dB bei 130 km/h', 'Stadt-Komfort'],
              ru: ['~70 дБ при 130 км/ч', 'Городская настройка']
            }
          },
          interiorQualityFeatures: {
            score: 7.3,
            badges: {
              en: ['Physical Dials', 'Tidy Ergonomics'],
              de: ['Echte Drehregler', 'Klare Ergonomie'],
              ru: ['Физ. крутилки', 'Понятная эргономика']
            }
          },
          visibilityManeuverability: {
            score: 8.2,
            badges: {
              en: ['10.6 m Turning', '3.97 m Length'],
              de: ['10,6 m Wendekreis', '3,97 m Länge'],
              ru: ['Разворот 10,6 м', 'Длина 3,97 м']
            }
          },
          safetyProtection: {
            score: 7.6,
            badges: {
              en: ['5★ Euro NCAP', '6 Airbags + ESP'],
              de: ['5★ Euro NCAP', '6 Airbags + ESP'],
              ru: ['5★ Euro NCAP', '6 подушек + ESP']
            }
          },
          passengerSpaceErgonomics: {
            score: 6.5,
            badges: {
              en: ['2,470 mm Wheelbase', '2× ISOFIX'],
              de: ['2.470 mm Radstand', '2× ISOFIX'],
              ru: ['База 2 470 мм', '2× ISOFIX']
            }
          },
          interiorBootSpace: {
            score: 5.1,
            badges: {
              en: ['280 L / 952 L', 'Split-Fold Bench'],
              de: ['280 L / 952 L', 'Umklappbare Bank'],
              ru: ['280 л / 952 л', 'Складной диван']
            }
          },
          payloadTowing: {
            score: 5.7,
            badges: {
              en: ['800 kg Braked', '460 kg Payload'],
              de: ['800 kg Zuglast', '460 kg Zuladung'],
              ru: ['Прицеп 800 kg', 'Нагрузка 460 kg']
            }
          },
          accelerationOvertaking: {
            score: 2.5,
            badges: {
              en: ['15.5 s 0–100', '161 km/h Top'],
              de: ['15,5 s 0–100', '161 km/h Spitze'],
              ru: ['15,5 s до 100', 'Макс. 161 km/h']
            }
          },
          midRangeTorquePassing: {
            score: 3.9,
            badges: {
              en: ['95 Nm @ 3,000', 'Strictly Urban · Slow Passing'],
              de: ['95 Nm @ 3.000', 'Reiner Stadtbetrieb · Zäh'],
              ru: ['95 Н·м @ 3 000', 'Только город · Слабый обгон']
            }
          },
          handlingAgility: {
            score: 6.9,
            badges: {
              en: ['Light PQ25 Chassis', 'Predictable FWD'],
              de: ['Leichtes PQ25', 'Sicheres FWD'],
              ru: ['Лёгкое шасси PQ25', 'Предсказуемый FWD']
            }
          },
          brakingPerformance: {
            score: 7.7,
            badges: {
              en: ['4× Discs · ~36.6 m', 'Stable Pedal'],
              de: ['4× Scheiben · ~36,6 m', 'Stabiles Pedal'],
              ru: ['4× диски · ~36,6 m', 'Ровная педаль']
            }
          },
          efficiencyFuel: {
            score: 8.2,
            badges: {
              en: ['5.0–5.8 L/100km', '45 L Tank'],
              de: ['5,0–5,8 L/100km', '45 L Tank'],
              ru: ['5,0–5,8 л/100 км', 'Бак 45 л']
            }
          },
          taxInsuranceNorm: {
            score: 9.2,
            badges: {
              en: ['Euro 6', 'Low Polo Tax'],
              de: ['Euro 6 Petrol', 'Günstige Steuer'],
              ru: ['Euro 6 (Бенз)', 'Низкий налог']
            }
          },
          maintenanceRepairCosts: {
            score: 9.0,
            badges: {
              en: ['Cheap VW Parts', '180–210k Belt'],
              de: ['Günstige VW-Teile', '180–210 Tkm Riemen'],
              ru: ['Доступные запчасти', 'Ремень 180–210 тыс.']
            },
            repairGuide: {
              routine: [
                {
                  when: {
                    en: '180,000–210,000 km / 10 yrs',
                    de: '180.000–210.000 km / 10 Jahre',
                    ru: '180–210 тыс. км / 10 лет'
                  },
                  action: {
                    en: 'Timing belt kit, tensioner & water pump',
                    de: 'Zahnriemen-Satz inkl. Spannrolle & Wasserpumpe',
                    ru: 'Комплект ремня ГРМ, натяжитель и помпа'
                  },
                  cost: '€580–€900'
                },
                {
                  when: {
                    en: '60,000 km / 4 yrs',
                    de: '60.000 km / 4 Jahre',
                    ru: '60 000 км / 4 года'
                  },
                  action: {
                    en: 'Spark plugs & intake air filter service',
                    de: 'Zündkerzen & Luftfilter-Service',
                    ru: 'Свечи зажигания и воздушный фильтр'
                  },
                  cost: '€150–€240'
                }
              ],
              critical: [
                {
                  when: {
                    en: '90,000–140,000 km',
                    de: '90.000–140.000 km',
                    ru: '90–140 тыс. км'
                  },
                  action: {
                    en: 'Plastic water-pump / thermostat housing seepage',
                    de: 'Undichtes Kunststoff-Wasserpumpen- / Thermostatmodul',
                    ru: 'Подтекание пластикового модуля помпы и термостата'
                  },
                  cost: '€450–€740',
                  risk: {
                    en: 'Slow coolant loss causing head overheating',
                    de: 'Schleichender Kühlmittelverlust & Überhitzung',
                    ru: 'Потеря антифриза и перегрев ГБЦ'
                  },
                  damage: '€1,600–€2,900'
                },
                {
                  when: {
                    en: '90,000–150,000 km',
                    de: '90.000–150.000 km',
                    ru: '90–150 тыс. км'
                  },
                  action: {
                    en: 'Front wishbone rear bushes & door-lock microswitches',
                    de: 'Hintere Querlenkerbuchsen & Türschloss-Mikroschalter',
                    ru: 'Сайлентблоки рычагов и микропереключатели замков'
                  },
                  cost: '€280–€520',
                  risk: {
                    en: 'Uneven tyre wear & central-locking faults',
                    de: 'Ungleicher Reifenabrieb & ZV-Ausfälle',
                    ru: 'Износ шин и сбои центрального замка'
                  },
                  damage: '€750–€1,300'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.6,
            badges: {
              en: ['Strong Polo Demand', 'Easy Resale'],
              de: ['Hohe Polo-Nachfrage', 'Schneller Verkauf'],
              ru: ['Высокий спрос', 'Быстрая продажа']
            }
          }
        }
      },
      {
        id: '1.0-mpi-75',
        defaultGearboxId: '5-mt',
        gearboxes: [
          {
            id: '5-mt',
            isDefault: true
          }
        ],
        buyerFitGroup: 'petrol-na',
        dossierGroup: 'polo-6c-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 75,
        drivetrain: 'FWD',
        engineBadge: '1.0 MPI (75) • 75 HP',
        engineSubLabel: {
          en: 'CHYB (04/2014–09/2017) • 5-MT • 95 Nm',
          de: 'CHYB (04/2014–09/2017) • 5-Gang • 95 Nm',
          ru: 'CHYB (04/2014–09/2017) • 5-МКПП • 95 Н·м'
        },
        originalMsrp: {
          en: '€14,100 New',
          de: '14.100 € Neu',
          ru: '€14 100 новый'
        },
        estUsedPrice: '€6,600',
        perkLabel: {
          en: 'Simple Euro 6 Sauger • 5.1–5.9 L/100km',
          de: 'Schlichter Euro-6-Sauger • 5,1–5,9 L/100km',
          ru: 'Простой Euro 6 • 5,1–5,9 л/100 км'
        },
        remarkablePositives: {
          en: [
            'Rock-solid EA211 belt-driven architecture',
            ' Euro 6 compliant & ultra-low running costs',
            '5.1–5.9 L/100km in real urban commuting',
            'Crisp 6C steering & upgraded MIB screen',
            'Strong resale among first-time drivers'
          ],
          de: [
            'Sehr robuster EA211-Zahnriemen-Sauger',
            'Euro 6 & extrem niedrige Unterhaltskosten',
            '5,1–5,9 L/100km im realen Stadtalltag',
            'Präzisere 6C-Lenkung & besseres Infotainment',
            'Hoher Wiederverkaufswert bei Fahranfängern'
          ],
          ru: [
            'Очень надёжный ременной мотор EA211',
            'Euro 6 и минимальная стоимость владения',
            'Реальные 5,1–5,9 л/100 км в городе',
            'Точный руль 6C и свежая мультимедиа',
            'Высокий спрос у начинающих водителей'
          ]
        },
        notableNegatives: {
          en: [
            'Still only 95 Nm — weak mid-range punch',
            '14.3 s 0–100 needs planning on autobahn',
            'Manual 5-speed only, no DSG offered',
            'Water-pump housing can seep past 100k km',
            'Modest 280 L boot for larger suitcases'
          ],
          de: [
            'Nur 95 Nm — wenig Durchzug im Alltag',
            '14,3 s auf 100 erfordert vorausschauendes Fahren',
            'Nur 5-Gang-Schalter, keine Automatik',
            'Wasserpumpenmodul ab 100 Tkm teils undicht',
            '280 L Kofferraum für große Koffer knapp'
          ],
          ru: [
            'Всего 95 Н·м — слабая тяга на средних',
            '14,3 с до 100 км/ч требуют запаса при обгоне',
            'Только 5-МКПП, автомата не было',
            'Помпа иногда подтекает после 100 тыс. км',
            'Багажник 280 л невелик для чемоданов'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.0 MPI (75) I3 Port-Inj.',
            de: '1.0 MPI (75) Dreizylinder-Sauger',
            ru: '1.0 MPI (75) R3 Атмосферный'
          },
          forcedInduction: '@na',
          injection: '@port',
          timingDrive: '@belt',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '800 kg',
          payloadRoof: '465 kg · 75 kg Roof',
          sprint0100: '14.3 s',
          topSpeed: '173 km/h',
          peakTorque: '95 Nm @ 3,000 rpm',
          passingPunch: {
            en: 'City Pace · Rev to Pass',
            de: 'Stadttauglich · Drehzahl nötig',
            ru: 'Для города · Крутить при обгоне'
          },
          realWorldFuel: '5.1–5.9 L/100km',
          tankRange: '45 L (~820 km)',
          euroNorm: 'Euro 6 (Petrol)',
          taxInsurance: '@tierVeryLow',
          serviceWear: '@tierVeryLow'
        },
        subStats: {
          powertrainDurability: {
            score: 9,
            badges: {
              en: ['CHYB EA211', 'Belt Drive'],
              de: ['CHYB EA211', 'Zahnriemen'],
              ru: ['Мотор CHYB', 'Ремень ГРМ']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.0 MPI (75) I3 Naturally Aspirated',
                      de: '1.0 MPI (75) Dreizylinder-Sauger',
                      ru: '1.0 MPI (75) R3 Атмосферный'
                    }
                  },
                  {
                    k: 'engineCode',
                    v: 'CHYB'
                  },
                  {
                    k: 'displacement',
                    v: '999 cc · I3'
                  },
                  {
                    k: 'output',
                    v: {
                      en: '55 kW (75 HP)',
                      de: '55 kW (75 PS)',
                      ru: '55 кВт (75 л.с.)'
                    }
                  }
                ],
                note: {
                  en: 'Higher-revving tune of the 1.0 MPI; same dependable EA211 belt hardware.',
                  de: 'Drehfreudigere Abstimmung des 1.0 MPI mit identisch robuster EA211-Technik.',
                  ru: 'Более бодрая прошивка 1.0 MPI с той же надёжной основой EA211.'
                }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Dependable Facelift Base Engine — Ideal for Stress-Free City Miles',
                strengths: [
                  'Simple port injection prevents intake valve carbon buildup.',
                  'Strong reliability ratings in European inspections with very low repair costs.'
                ],
                watchouts: [
                  'Coolant module seepage past 100,000 km is the main non-routine expense.',
                  'Identical 95 Nm peak torque means overtaking still demands patience.'
                ],
                beforeYouBuy: [
                  'Check coolant reservoir level and lower thermostat housing for pink residue.',
                  'Verify smooth shifting into reverse and second gear when cold.',
                  'Inspect front brake discs for lip wear on city-only cars.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45,000 km / 1–3 yrs',
                    action: 'Annual oil service (15,000 km max) & cabin filter',
                    cost: '€170–€240',
                    ifIgnored: 'Accelerated varnish & ring fouling',
                    damageCost: '€500+'
                  },
                  {
                    tier: 'yellow',
                    km: '45,000–90,000 km / 3–6 yrs',
                    action: 'Spark plugs, air filter & brake fluid flush',
                    cost: '€200–€310',
                    ifIgnored: 'Misfires or sluggish cold starts',
                    damageCost: '€550–€950'
                  },
                  {
                    tier: 'orange',
                    km: '90,000–135,000 km / 6–9 yrs',
                    action: 'Water pump / thermostat housing & coolant flush',
                    cost: '€450–€740',
                    ifIgnored: 'Coolant loss & overheating',
                    damageCost: '€1,600–€2,900'
                  },
                  {
                    tier: 'orange',
                    km: '135,000–180,000 km / 9–12 yrs',
                    action: 'Clutch kit & front wishbone rear bushes',
                    cost: '€620–€1,150',
                    ifIgnored: 'Driveline judder or uneven tyre wear',
                    damageCost: '€1,300+'
                  },
                  {
                    tier: 'orange',
                    km: '180,000–215,000 km / 11–14 yrs',
                    action: 'Timing belt kit, tensioner & rear dampers',
                    cost: '€580–€900',
                    ifIgnored: 'Timing belt failure bends valves',
                    damageCost: '€2,600–€4,200'
                  },
                  {
                    tier: 'red',
                    km: '215,000–250,000+ km / 13–16 yrs',
                    action: 'Exhaust flex pipe, catalytic check & mount refresh',
                    cost: '€650–€1,250',
                    ifIgnored: 'Failed emissions inspection',
                    damageCost: '€1,600–€2,800'
                  }
                ]
              },
              de: {
                headline: 'Robuster Facelift-Sauger — Ideal für stressfreien Stadtverkehr',
                strengths: [
                  'Saugrohreinspritzung verhindert Verkokung an den Einlassventilen.',
                  'Top-Zuverlässigkeit im TÜV-Alter mit minimalen Reparaturkosten.'
                ],
                watchouts: [
                  'Schwitzendes Wasserpumpenmodul ab 100.000 km als wichtigste Schwachstelle.',
                  'Gleiche 95 Nm wie der 60-PS-Motor — Überholen braucht weiterhin Geduld.'
                ],
                beforeYouBuy: [
                  'Kühlmittelstand und Thermostatgehäuse auf rosa Verkrustung prüfen.',
                  'Kalten Schaltweg in den 2. Gang und Rückwärtsgang testen.',
                  'Vordere Bremsscheiben bei reinen Stadtautos auf Verschleiß prüfen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45.000 km / 1–3 J.',
                    action: 'Jährlicher Ölwechsel (max. 15 Tkm) & Innenraumfilter',
                    cost: '170–240 €',
                    ifIgnored: 'Verkokung & erhöhter Verschleiß',
                    damageCost: '500 €+'
                  },
                  {
                    tier: 'yellow',
                    km: '45.000–90.000 km / 3–6 J.',
                    action: 'Zündkerzen, Luftfilter & Bremsflüssigkeit',
                    cost: '200–310 €',
                    ifIgnored: 'Zündaussetzer oder rauer Kaltlauf',
                    damageCost: '550–950 €'
                  },
                  {
                    tier: 'orange',
                    km: '90.000–135.000 km / 6–9 J.',
                    action: 'Wasserpumpe / Thermostatgehäuse & Kühlmittel',
                    cost: '450–740 €',
                    ifIgnored: 'Kühlmittelverlust & Überhitzung',
                    damageCost: '1.600–2.900 €'
                  },
                  {
                    tier: 'orange',
                    km: '135.000–180.000 km / 9–12 J.',
                    action: 'Kupplungssatz & hintere Querlenkerbuchsen',
                    cost: '620–1.150 €',
                    ifIgnored: 'Rupfen oder Sägezahn-Verschleiß',
                    damageCost: '1.300 €+'
                  },
                  {
                    tier: 'orange',
                    km: '180.000–215.000 km / 11–14 J.',
                    action: 'Zahnriemen-Satz inkl. Spannrolle & Stoßdämpfer',
                    cost: '580–900 €',
                    ifIgnored: 'Zahnriemenriss / Motorschaden',
                    damageCost: '2.600–4.200 €'
                  },
                  {
                    tier: 'red',
                    km: '215.000–250.000+ km / 13–16 J.',
                    action: 'Flexrohr, Kat-Prüfung & Motorlager erneuern',
                    cost: '650–1.250 €',
                    ifIgnored: 'Nicht bestandene AU',
                    damageCost: '1.600–2.800 €'
                  }
                ]
              },
              ru: {
                headline: 'Надёжный атмосферник рестайлинга — идеален для города',
                strengths: [
                  'Распределённый впрыск исключает нагар на впускных клапанах.',
                  'Высокая надёжность и минимальная стоимость запчастей.'
                ],
                watchouts: [
                  'Подтекание корпуса помпы после 100 тыс. км — главный нюанс.',
                  'Те же 95 Н·м — обгоны на трассе требуют запаса дистанции.'
                ],
                beforeYouBuy: [
                  'Проверьте уровень антифриза и следы подтёков у термостата.',
                  'Оцените чёткость включения второй и задней передачи на холодную.',
                  'Осмотрите износ передних тормозных дисков на городских авто.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45 тыс. км / 1–3 г.',
                    action: 'Замена масла (не реже 15 тыс. км) и салонного фильтра',
                    cost: '€170–240',
                    ifIgnored: 'Закоксовывание колец',
                    damageCost: '€500+'
                  },
                  {
                    tier: 'yellow',
                    km: '45–90 тыс. км / 3–6 лет',
                    action: 'Свечи, воздушный фильтр и тормозная жидкость',
                    cost: '€200–310',
                    ifIgnored: 'Пропуски зажигания и трудный пуск',
                    damageCost: '€550–950'
                  },
                  {
                    tier: 'orange',
                    km: '90–135 тыс. км / 6–9 лет',
                    action: 'Помпа / корпус термостата и антифриз',
                    cost: '€450–740',
                    ifIgnored: 'Утечка антифриза и перегрев',
                    damageCost: '€1 600–2 900'
                  },
                  {
                    tier: 'orange',
                    km: '135–180 тыс. км / 9–12 лет',
                    action: 'Комплект сцепления и сайлентблоки рычагов',
                    cost: '€620–1 150',
                    ifIgnored: 'Рывки и неравномерный износ шин',
                    damageCost: '€1 300+'
                  },
                  {
                    tier: 'orange',
                    km: '180–215 тыс. км / 11–14 лет',
                    action: 'Комплект ремня ГРМ и задние амортизаторы',
                    cost: '€580–900',
                    ifIgnored: 'Обрыв ремня и загиб клапанов',
                    damageCost: '€2 600–4 200'
                  },
                  {
                    tier: 'red',
                    km: '215–250+ тыс. км / 13–16 лет',
                    action: 'Гофра выхлопа, проверка катализатора и опор',
                    cost: '€650–1 250',
                    ifIgnored: 'Провал проверки выхлопа',
                    damageCost: '€1 600–2 800'
                  }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 8.2,
            badges: {
              en: ['MQ100 5-MT', 'FWD Layout'],
              de: ['MQ100 5-Gang', 'FWD Antrieb'],
              ru: ['MQ100 5-МКПП', 'Привод FWD']
            }
          },
          buildQualityRust: {
            score: 7.8,
            badges: {
              en: ['Galvanized PQ25', '12-Yr Rust Warranty'],
              de: ['Verzinktes PQ25', '12 J. Rostgarantie'],
              ru: ['Оцинкованный PQ25', 'Гарантия 12 лет']
            }
          },
          electronicsReliability: {
            score: 7.9,
            badges: {
              en: ['Simple PQ25 Bus', 'Check Door Locks'],
              de: ['Solide Elektrik', 'Türschlösser prüfen'],
              ru: ['Простая электрика', 'Проверить замки']
            }
          },
          rideNoiseComfort: {
            score: 7,
            badges: {
              en: ['~70 dB @ 130 km/h', 'City-Tuned Ride'],
              de: ['~70 dB bei 130 km/h', 'Stadt-Komfort'],
              ru: ['~70 дБ при 130 км/ч', 'Городская настройка']
            }
          },
          interiorQualityFeatures: {
            score: 7.3,
            badges: {
              en: ['Physical Dials', 'Tidy Ergonomics'],
              de: ['Echte Drehregler', 'Klare Ergonomie'],
              ru: ['Физ. крутилки', 'Понятная эргономика']
            }
          },
          visibilityManeuverability: {
            score: 8.2,
            badges: {
              en: ['10.6 m Turning', '3.97 m Length'],
              de: ['10,6 m Wendekreis', '3,97 m Länge'],
              ru: ['Разворот 10,6 м', 'Длина 3,97 м']
            }
          },
          safetyProtection: {
            score: 7.6,
            badges: {
              en: ['5★ Euro NCAP', '6 Airbags + ESP'],
              de: ['5★ Euro NCAP', '6 Airbags + ESP'],
              ru: ['5★ Euro NCAP', '6 подушек + ESP']
            }
          },
          passengerSpaceErgonomics: {
            score: 6.5,
            badges: {
              en: ['2,470 mm Wheelbase', '2× ISOFIX'],
              de: ['2.470 mm Radstand', '2× ISOFIX'],
              ru: ['База 2 470 мм', '2× ISOFIX']
            }
          },
          interiorBootSpace: {
            score: 5.1,
            badges: {
              en: ['280 L / 952 L', 'Split-Fold Bench'],
              de: ['280 L / 952 L', 'Umklappbare Bank'],
              ru: ['280 л / 952 л', 'Складной диван']
            }
          },
          payloadTowing: {
            score: 5.7,
            badges: {
              en: ['800 kg Braked', '465 kg Payload'],
              de: ['800 kg Zuglast', '465 kg Zuladung'],
              ru: ['Прицеп 800 kg', 'Нагрузка 465 kg']
            }
          },
          accelerationOvertaking: {
            score: 3,
            badges: {
              en: ['14.3 s 0–100', '173 km/h Top'],
              de: ['14,3 s 0–100', '173 km/h Spitze'],
              ru: ['14,3 s до 100', 'Макс. 173 km/h']
            }
          },
          midRangeTorquePassing: {
            score: 3.9,
            badges: {
              en: ['95 Nm @ 3,000', 'City Pace · Rev to Pass'],
              de: ['95 Nm @ 3.000', 'Stadttauglich · Drehzahl nötig'],
              ru: ['95 Н·м @ 3 000', 'Для города · Крутить при обгоне']
            }
          },
          handlingAgility: {
            score: 6.9,
            badges: {
              en: ['Light PQ25 Chassis', 'Predictable FWD'],
              de: ['Leichtes PQ25', 'Sicheres FWD'],
              ru: ['Лёгкое шасси PQ25', 'Предсказуемый FWD']
            }
          },
          brakingPerformance: {
            score: 7.7,
            badges: {
              en: ['4× Discs · ~36.5 m', 'Stable Pedal'],
              de: ['4× Scheiben · ~36,5 m', 'Stabiles Pedal'],
              ru: ['4× диски · ~36,5 m', 'Ровная педаль']
            }
          },
          efficiencyFuel: {
            score: 8.1,
            badges: {
              en: ['5.1–5.9 L/100km', '45 L Tank'],
              de: ['5,1–5,9 L/100km', '45 L Tank'],
              ru: ['5,1–5,9 л/100 км', 'Бак 45 л']
            }
          },
          taxInsuranceNorm: {
            score: 9.2,
            badges: {
              en: ['Euro 6', 'Low Polo Tax'],
              de: ['Euro 6 Petrol', 'Günstige Steuer'],
              ru: ['Euro 6 (Бенз)', 'Низкий налог']
            }
          },
          maintenanceRepairCosts: {
            score: 9.0,
            badges: {
              en: ['Cheap VW Parts', '180–210k Belt'],
              de: ['Günstige VW-Teile', '180–210 Tkm Riemen'],
              ru: ['Доступные запчасти', 'Ремень 180–210 тыс.']
            },
            repairGuide: {
              routine: [
                {
                  when: {
                    en: '180,000–210,000 km / 10 yrs',
                    de: '180.000–210.000 km / 10 Jahre',
                    ru: '180–210 тыс. км / 10 лет'
                  },
                  action: {
                    en: 'Timing belt kit, tensioner & water pump',
                    de: 'Zahnriemen-Satz inkl. Spannrolle & Wasserpumpe',
                    ru: 'Комплект ремня ГРМ, натяжитель и помпа'
                  },
                  cost: '€580–€900'
                },
                {
                  when: {
                    en: '60,000 km / 4 yrs',
                    de: '60.000 km / 4 Jahre',
                    ru: '60 000 км / 4 года'
                  },
                  action: {
                    en: 'Spark plugs & intake air filter service',
                    de: 'Zündkerzen & Luftfilter-Service',
                    ru: 'Свечи зажигания и воздушный фильтр'
                  },
                  cost: '€150–€240'
                }
              ],
              critical: [
                {
                  when: {
                    en: '90,000–140,000 km',
                    de: '90.000–140.000 km',
                    ru: '90–140 тыс. км'
                  },
                  action: {
                    en: 'Plastic water-pump / thermostat housing seepage',
                    de: 'Undichtes Kunststoff-Wasserpumpen- / Thermostatmodul',
                    ru: 'Подтекание пластикового модуля помпы и термостата'
                  },
                  cost: '€450–€740',
                  risk: {
                    en: 'Slow coolant loss causing head overheating',
                    de: 'Schleichender Kühlmittelverlust & Überhitzung',
                    ru: 'Потеря антифриза и перегрев ГБЦ'
                  },
                  damage: '€1,600–€2,900'
                },
                {
                  when: {
                    en: '90,000–150,000 km',
                    de: '90.000–150.000 km',
                    ru: '90–150 тыс. км'
                  },
                  action: {
                    en: 'Front wishbone rear bushes & door-lock microswitches',
                    de: 'Hintere Querlenkerbuchsen & Türschloss-Mikroschalter',
                    ru: 'Сайлентблоки рычагов и микропереключатели замков'
                  },
                  cost: '€280–€520',
                  risk: {
                    en: 'Uneven tyre wear & central-locking faults',
                    de: 'Ungleicher Reifenabrieb & ZV-Ausfälle',
                    ru: 'Износ шин и сбои центрального замка'
                  },
                  damage: '€750–€1,300'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.6,
            badges: {
              en: ['Strong Polo Demand', 'Easy Resale'],
              de: ['Hohe Polo-Nachfrage', 'Schneller Verkauf'],
              ru: ['Высокий спрос', 'Быстрая продажа']
            }
          }
        }
      },
      {
        id: '1.0-tsi-95',
        defaultGearboxId: '5-mt',
        gearboxes: [
          {
            id: '5-mt',
            isDefault: true
          },
          {
            id: '7-dsg',
            estUsedPrice: '€7,900',
            specOverrides: {
              sprint0100: '10.5 s',
              topSpeed: '191 km/h',
              realWorldFuel: '5.0–5.8 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 5.7,
                badges: {
                  en: ['10.5 s 0–100 (DSG)'],
                  de: ['10,5 s 0–100 (DSG)'],
                  ru: ['10,5 s до 100 (DSG)']
                }
              },
              efficiencyFuel: {
                score: 8.2,
                badges: {
                  en: ['5.0–5.8 L/100km (DSG)'],
                  de: ['5,0–5,8 L/100km (DSG)'],
                  ru: ['5,0–5,8 л/100 км (DSG)']
                }
              }
            }
          }
        ],
        buyerFitGroup: 'turbo-petrol',
        dossierGroup: 'polo-6c-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 95,
        drivetrain: 'FWD',
        engineBadge: '1.0 TSI (95) • 95 HP',
        engineSubLabel: {
          en: 'CHZB (11/2014–09/2017) • 5-MT / 7-DSG • 160 Nm',
          de: 'CHZB (11/2014–09/2017) • 5-Gang / 7-DSG • 160 Nm',
          ru: 'CHZB (11/2014–09/2017) • 5-МКПП / 7-DSG • 160 Н·м'
        },
        originalMsrp: {
          en: '€16,900 New',
          de: '16.900 € Neu',
          ru: '€16 900 новый'
        },
        estUsedPrice: '€7,200',
        perkLabel: {
          en: 'EA211 Turbo Efficiency • 4.9–5.7 L/100km',
          de: 'EA211 Turbo-Effizienz • 4,9–5,7 L/100km',
          ru: 'Экономичный EA211 • 4,9–5,7 л/100 км'
        },
        remarkablePositives: {
          en: [
            'Modern belt-driven EA211 1.0 TSI reliability',
            '160 Nm turbo pull beats every MPI engine',
            '4.9–5.7 L/100km everyday petrol economy',
            'Low Euro 6 tax and cheap insurance',
            'Crisp 6C cabin with modern optional LEDs'
          ],
          de: [
            'Moderner EA211 1.0 TSI mit Zahnriemen',
            '160 Nm Durchzug klar über jedem MPI-Sauger',
            '4,9–5,7 L/100km sehr sparsamer Realverbrauch',
            'Günstige Euro-6-Steuer & Versicherung',
            'Modernes 6C-Cockpit mit optionalem LED-Licht'
          ],
          ru: [
            'Современный ременной EA211 1.0 TSI',
            '160 Н·м тяги заметно бодрее всех MPI',
            'Реальный расход 4,9–5,7 л/100 км',
            'Низкий налог Euro 6 и страховка',
            'Обновлённый салон 6C с опцией LED-фар'
          ]
        },
        notableNegatives: {
          en: [
            'Three-cylinder thrum noticeable at cold idle',
            'Optional DQ200 dry 7-DSG dislikes traffic',
            'Plastic water-pump housing can seep early',
            '5-speed manual lacks a relaxed 6th gear',
            'Rear legroom tight for tall adults'
          ],
          de: [
            'Dreizylinder-Klang im Kaltleerlauf spürbar',
            'Trockenes 7-DSG (DQ200) mag keinen Stau',
            'Kunststoff-Wasserpumpe teils früh undicht',
            '5-Gang-Schalter fehlt ein langer 6. Gang',
            'Fond-Beinfreiheit für Große etwas knapp'
          ],
          ru: [
            'Вибрация трёх цилиндров на холодном пуске',
            'Сухой 7-DSG DQ200 не любит пробки',
            'Пластиковая помпа иногда течёт раньше срока',
            '5-МКПП не хватает 6-й передачи на трассе',
            'Сзади тесновато высоким пассажирам'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.0 TSI (95) I3 Turbo',
            de: '1.0 TSI (95) Dreizylinder-Turbo',
            ru: '1.0 TSI (95) R3 Турбо'
          },
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@belt',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '1,000 kg',
          payloadRoof: '480 kg · 75 kg Roof',
          sprint0100: '10.5 s',
          topSpeed: '191 km/h',
          peakTorque: '160 Nm @ 1,500 rpm',
          passingPunch: {
            en: 'Responsive · Low-End Turbo',
            de: 'Elastisch · Guter Durchzug',
            ru: 'Бодрый · Ровный турбо-подхват'
          },
          realWorldFuel: '4.9–5.7 L/100km',
          tankRange: '45 L (~850 km)',
          euroNorm: 'Euro 6 (Petrol)',
          taxInsurance: '@tierLow',
          serviceWear: '@tierLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8,
            badges: {
              en: ['CHZB EA211', 'Belt Drive'],
              de: ['CHZB EA211', 'Zahnriemen'],
              ru: ['Мотор CHZB', 'Ремень ГРМ']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.0 TSI (95) I3 Turbo',
                      de: '1.0 TSI (95) Dreizylinder-Turbo',
                      ru: '1.0 TSI (95) R3 Турбо'
                    }
                  },
                  {
                    k: 'engineCode',
                    v: 'CHZB'
                  },
                  {
                    k: 'displacement',
                    v: '999 cc · I3 Turbo'
                  },
                  {
                    k: 'output',
                    v: {
                      en: '70 kW (95 HP)',
                      de: '70 kW (95 PS)',
                      ru: '70 кВт (95 л.с.)'
                    }
                  }
                ],
                note: {
                  en: 'Light, frugal EA211 turbo triple with long-life timing belt.',
                  de: 'Leichter, sparsamer EA211-Turbodreizylinder mit langlebigem Zahnriemen.',
                  ru: 'Лёгкий и экономичный турбо-3-цилиндровый EA211 с ремнём ГРМ.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Frugal Belt-Driven EA211 Triple — Big Step Over MPI',
                strengths: [
                  'Long-life timing belt avoids early EA111 chain stretch issues.',
                  'Strong low-rpm torque makes town and motorway driving effortless.'
                ],
                watchouts: [
                  'Plastic water-pump/thermostat housing seepage around 90–140k km.',
                  'Turbo wastegate actuator rattle can occur on high-mileage urban cars.'
                ],
                beforeYouBuy: [
                  'Inspect coolant level and thermostat area for pink crusty marks.',
                  'Listen at cold start for smooth idle without metallic wastegate rattle.',
                  'Check service records for annual 15,000 km oil changes.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45,000 km / 1–3 yrs',
                    action: 'Annual oil service (15,000 km max) & cabin filter',
                    cost: '€170–€240',
                    ifIgnored: 'Accelerated varnish & ring fouling',
                    damageCost: '€500+'
                  },
                  {
                    tier: 'yellow',
                    km: '45,000–90,000 km / 3–6 yrs',
                    action: 'Spark plugs, air filter & brake fluid flush',
                    cost: '€200–€310',
                    ifIgnored: 'Misfires or sluggish cold starts',
                    damageCost: '€550–€950'
                  },
                  {
                    tier: 'orange',
                    km: '90,000–135,000 km / 6–9 yrs',
                    action: 'Water pump / thermostat housing & coolant flush',
                    cost: '€450–€740',
                    ifIgnored: 'Coolant loss & overheating',
                    damageCost: '€1,600–€2,900'
                  },
                  {
                    tier: 'orange',
                    km: '135,000–180,000 km / 9–12 yrs',
                    action: 'Clutch kit & front wishbone rear bushes',
                    cost: '€620–€1,150',
                    ifIgnored: 'Driveline judder or uneven tyre wear',
                    damageCost: '€1,300+'
                  },
                  {
                    tier: 'orange',
                    km: '180,000–215,000 km / 11–14 yrs',
                    action: 'Timing belt kit, tensioner & rear dampers',
                    cost: '€580–€900',
                    ifIgnored: 'Timing belt failure bends valves',
                    damageCost: '€2,600–€4,200'
                  },
                  {
                    tier: 'red',
                    km: '215,000–250,000+ km / 13–16 yrs',
                    action: 'Exhaust flex pipe, catalytic check & mount refresh',
                    cost: '€650–€1,250',
                    ifIgnored: 'Failed emissions inspection',
                    damageCost: '€1,600–€2,800'
                  }
                ]
              },
              de: {
                headline: 'Sparsamer EA211-Zahnriemen-Turbo — Großer Sprung zum MPI',
                strengths: [
                  'Robuster Zahnriemen beendet die Steuerketten-Probleme früherer Jahre.',
                  'Kräftiges Drehmoment ab 1.500 U/min macht Alltag & Autobahn angenehm.'
                ],
                watchouts: [
                  'Kunststoff-Wasserpumpenmodul kann ab 90–140 Tkm schwitzen.',
                  'Wastegate-Gestänge am Turbo rasselt bei hohen Laufleistungen gelegentlich.'
                ],
                beforeYouBuy: [
                  'Kühlmittelstand und Wasserpumpen-Umfeld auf rosa Spuren prüfen.',
                  'Beim Kaltstart auf sauberen Leerlauf ohne Turbo-Rasseln achten.',
                  'Kurze 15.000-km-Ölwechsel im Serviceheft bevorzugen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45.000 km / 1–3 J.',
                    action: 'Jährlicher Ölwechsel (max. 15 Tkm) & Innenraumfilter',
                    cost: '170–240 €',
                    ifIgnored: 'Verkokung & erhöhter Verschleiß',
                    damageCost: '500 €+'
                  },
                  {
                    tier: 'yellow',
                    km: '45.000–90.000 km / 3–6 J.',
                    action: 'Zündkerzen, Luftfilter & Bremsflüssigkeit',
                    cost: '200–310 €',
                    ifIgnored: 'Zündaussetzer oder rauer Kaltlauf',
                    damageCost: '550–950 €'
                  },
                  {
                    tier: 'orange',
                    km: '90.000–135.000 km / 6–9 J.',
                    action: 'Wasserpumpe / Thermostatgehäuse & Kühlmittel',
                    cost: '450–740 €',
                    ifIgnored: 'Kühlmittelverlust & Überhitzung',
                    damageCost: '1.600–2.900 €'
                  },
                  {
                    tier: 'orange',
                    km: '135.000–180.000 km / 9–12 J.',
                    action: 'Kupplungssatz & hintere Querlenkerbuchsen',
                    cost: '620–1.150 €',
                    ifIgnored: 'Rupfen oder Sägezahn-Verschleiß',
                    damageCost: '1.300 €+'
                  },
                  {
                    tier: 'orange',
                    km: '180.000–215.000 km / 11–14 J.',
                    action: 'Zahnriemen-Satz inkl. Spannrolle & Stoßdämpfer',
                    cost: '580–900 €',
                    ifIgnored: 'Zahnriemenriss / Motorschaden',
                    damageCost: '2.600–4.200 €'
                  },
                  {
                    tier: 'red',
                    km: '215.000–250.000+ km / 13–16 J.',
                    action: 'Flexrohr, Kat-Prüfung & Motorlager erneuern',
                    cost: '650–1.250 €',
                    ifIgnored: 'Nicht bestandene AU',
                    damageCost: '1.600–2.800 €'
                  }
                ]
              },
              ru: {
                headline: 'Экономичный ременной EA211 Turbo — заметно лучше атмосферных MPI',
                strengths: [
                  'Ремень ГРМ избавил мотор от проблем с растяжением цепи прошлых лет.',
                  'Уверенная тяга с 1 500 об/мин удобна и в городе, и на трассе.'
                ],
                watchouts: [
                  'Подтекание пластикового модуля помпы на пробеге 90–140 тыс. км.',
                  'Возможен лёгкий дребезг тяги актуатора турбины на больших пробегах.'
                ],
                beforeYouBuy: [
                  'Проверьте уровень антифриза и следы розовых подтёков у помпы.',
                  'Послушайте холодный запуск — без постороннего звона турбины.',
                  'Предпочитайте машины с заменой масла раз в 10–15 тыс. км.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45 тыс. км / 1–3 г.',
                    action: 'Замена масла (не реже 15 тыс. км) и салонного фильтра',
                    cost: '€170–240',
                    ifIgnored: 'Закоксовывание колец',
                    damageCost: '€500+'
                  },
                  {
                    tier: 'yellow',
                    km: '45–90 тыс. км / 3–6 лет',
                    action: 'Свечи, воздушный фильтр и тормозная жидкость',
                    cost: '€200–310',
                    ifIgnored: 'Пропуски зажигания и трудный пуск',
                    damageCost: '€550–950'
                  },
                  {
                    tier: 'orange',
                    km: '90–135 тыс. км / 6–9 лет',
                    action: 'Помпа / корпус термостата и антифриз',
                    cost: '€450–740',
                    ifIgnored: 'Утечка антифриза и перегрев',
                    damageCost: '€1 600–2 900'
                  },
                  {
                    tier: 'orange',
                    km: '135–180 тыс. км / 9–12 лет',
                    action: 'Комплект сцепления и сайлентблоки рычагов',
                    cost: '€620–1 150',
                    ifIgnored: 'Рывки и неравномерный износ шин',
                    damageCost: '€1 300+'
                  },
                  {
                    tier: 'orange',
                    km: '180–215 тыс. км / 11–14 лет',
                    action: 'Комплект ремня ГРМ и задние амортизаторы',
                    cost: '€580–900',
                    ifIgnored: 'Обрыв ремня и загиб клапанов',
                    damageCost: '€2 600–4 200'
                  },
                  {
                    tier: 'red',
                    km: '215–250+ тыс. км / 13–16 лет',
                    action: 'Гофра выхлопа, проверка катализатора и опор',
                    cost: '€650–1 250',
                    ifIgnored: 'Провал проверки выхлопа',
                    damageCost: '€1 600–2 800'
                  }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 8.2,
            badges: {
              en: ['MQ200 5-MT', 'FWD Layout'],
              de: ['MQ200 5-Gang', 'FWD Antrieb'],
              ru: ['MQ200 5-МКПП', 'Привод FWD']
            }
          },
          buildQualityRust: {
            score: 7.8,
            badges: {
              en: ['Galvanized PQ25', '12-Yr Rust Warranty'],
              de: ['Verzinktes PQ25', '12 J. Rostgarantie'],
              ru: ['Оцинкованный PQ25', 'Гарантия 12 лет']
            }
          },
          electronicsReliability: {
            score: 7.9,
            badges: {
              en: ['Simple PQ25 Bus', 'Check Door Locks'],
              de: ['Solide Elektrik', 'Türschlösser prüfen'],
              ru: ['Простая электрика', 'Проверить замки']
            }
          },
          rideNoiseComfort: {
            score: 7,
            badges: {
              en: ['~70 dB @ 130 km/h', 'City-Tuned Ride'],
              de: ['~70 dB bei 130 km/h', 'Stadt-Komfort'],
              ru: ['~70 дБ при 130 км/ч', 'Городская настройка']
            }
          },
          interiorQualityFeatures: {
            score: 7.3,
            badges: {
              en: ['Physical Dials', 'Tidy Ergonomics'],
              de: ['Echte Drehregler', 'Klare Ergonomie'],
              ru: ['Физ. крутилки', 'Понятная эргономика']
            }
          },
          visibilityManeuverability: {
            score: 8.2,
            badges: {
              en: ['10.6 m Turning', '3.97 m Length'],
              de: ['10,6 m Wendekreis', '3,97 m Länge'],
              ru: ['Разворот 10,6 м', 'Длина 3,97 м']
            }
          },
          safetyProtection: {
            score: 7.6,
            badges: {
              en: ['5★ Euro NCAP', '6 Airbags + ESP'],
              de: ['5★ Euro NCAP', '6 Airbags + ESP'],
              ru: ['5★ Euro NCAP', '6 подушек + ESP']
            }
          },
          passengerSpaceErgonomics: {
            score: 6.5,
            badges: {
              en: ['2,470 mm Wheelbase', '2× ISOFIX'],
              de: ['2.470 mm Radstand', '2× ISOFIX'],
              ru: ['База 2 470 мм', '2× ISOFIX']
            }
          },
          interiorBootSpace: {
            score: 5.1,
            badges: {
              en: ['280 L / 952 L', 'Split-Fold Bench'],
              de: ['280 L / 952 L', 'Umklappbare Bank'],
              ru: ['280 л / 952 л', 'Складной диван']
            }
          },
          payloadTowing: {
            score: 6.3,
            badges: {
              en: ['1,000 kg Braked', '480 kg Payload'],
              de: ['1.000 kg Zuglast', '480 kg Zuladung'],
              ru: ['Прицеп 1,000 kg', 'Нагрузка 480 kg']
            }
          },
          accelerationOvertaking: {
            score: 5.7,
            badges: {
              en: ['10.5 s 0–100', '191 km/h Top'],
              de: ['10,5 s 0–100', '191 km/h Spitze'],
              ru: ['10,5 s до 100', 'Макс. 191 km/h']
            }
          },
          midRangeTorquePassing: {
            score: 5.3,
            badges: {
              en: ['160 Nm @ 1,500', 'Responsive · Low-End Turbo'],
              de: ['160 Nm @ 1.500', 'Elastisch · Guter Durchzug'],
              ru: ['160 Н·м @ 1 500', 'Бодрый · Ровный турбо-подхват']
            }
          },
          handlingAgility: {
            score: 7.1,
            badges: {
              en: ['Light PQ25 Chassis', 'Predictable FWD'],
              de: ['Leichtes PQ25', 'Sicheres FWD'],
              ru: ['Лёгкое шасси PQ25', 'Предсказуемый FWD']
            }
          },
          brakingPerformance: {
            score: 7.7,
            badges: {
              en: ['4× Discs · ~35.8 m', 'Stable Pedal'],
              de: ['4× Scheiben · ~35,8 m', 'Stabiles Pedal'],
              ru: ['4× диски · ~35,8 m', 'Ровная педаль']
            }
          },
          efficiencyFuel: {
            score: 8.3,
            badges: {
              en: ['4.9–5.7 L/100km', '45 L Tank'],
              de: ['4,9–5,7 L/100km', '45 L Tank'],
              ru: ['4,9–5,7 л/100 км', 'Бак 45 л']
            }
          },
          taxInsuranceNorm: {
            score: 8.6,
            badges: {
              en: ['Euro 6', 'Low Polo Tax'],
              de: ['Euro 6 Petrol', 'Günstige Steuer'],
              ru: ['Euro 6 (Бенз)', 'Низкий налог']
            }
          },
          maintenanceRepairCosts: {
            score: 8.2,
            badges: {
              en: ['Cheap VW Parts', '180–210k Belt'],
              de: ['Günstige VW-Teile', '180–210 Tkm Riemen'],
              ru: ['Доступные запчасти', 'Ремень 180–210 тыс.']
            },
            repairGuide: {
              routine: [
                {
                  when: {
                    en: '180,000–210,000 km / 10 yrs',
                    de: '180.000–210.000 km / 10 Jahre',
                    ru: '180–210 тыс. км / 10 лет'
                  },
                  action: {
                    en: 'Timing belt kit, tensioner & water pump',
                    de: 'Zahnriemen-Satz inkl. Spannrolle & Wasserpumpe',
                    ru: 'Комплект ремня ГРМ, натяжитель и помпа'
                  },
                  cost: '€580–€900'
                },
                {
                  when: {
                    en: '60,000 km / 4 yrs',
                    de: '60.000 km / 4 Jahre',
                    ru: '60 000 км / 4 года'
                  },
                  action: {
                    en: 'Spark plugs & intake air filter service',
                    de: 'Zündkerzen & Luftfilter-Service',
                    ru: 'Свечи зажигания и воздушный фильтр'
                  },
                  cost: '€150–€240'
                }
              ],
              critical: [
                {
                  when: {
                    en: '90,000–140,000 km',
                    de: '90.000–140.000 km',
                    ru: '90–140 тыс. км'
                  },
                  action: {
                    en: 'Plastic water-pump / thermostat housing seepage',
                    de: 'Undichtes Kunststoff-Wasserpumpen- / Thermostatmodul',
                    ru: 'Подтекание пластикового модуля помпы и термостата'
                  },
                  cost: '€450–€740',
                  risk: {
                    en: 'Slow coolant loss causing head overheating',
                    de: 'Schleichender Kühlmittelverlust & Überhitzung',
                    ru: 'Потеря антифриза и перегрев ГБЦ'
                  },
                  damage: '€1,600–€2,900'
                },
                {
                  when: {
                    en: '90,000–150,000 km',
                    de: '90.000–150.000 km',
                    ru: '90–150 тыс. км'
                  },
                  action: {
                    en: 'Front wishbone rear bushes & door-lock microswitches',
                    de: 'Hintere Querlenkerbuchsen & Türschloss-Mikroschalter',
                    ru: 'Сайлентблоки рычагов и микропереключатели замков'
                  },
                  cost: '€280–€520',
                  risk: {
                    en: 'Uneven tyre wear & central-locking faults',
                    de: 'Ungleicher Reifenabrieb & ZV-Ausfälle',
                    ru: 'Износ шин и сбои центрального замка'
                  },
                  damage: '€750–€1,300'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.6,
            badges: {
              en: ['Strong Polo Demand', 'Easy Resale'],
              de: ['Hohe Polo-Nachfrage', 'Schneller Verkauf'],
              ru: ['Высокий спрос', 'Быстрая продажа']
            }
          }
        }
      },
      {
        id: '1.0-tsi-110',
        engineRef: 'vag-1.0-tsi-110',
        defaultGearboxId: '6-mt',
        gearboxes: [
          {
            id: '6-mt',
            isDefault: true
          },
          {
            id: '7-dsg',
            estUsedPrice: '€8,600',
            specOverrides: {
              sprint0100: '9.3 s',
              topSpeed: '197 km/h',
              realWorldFuel: '5.0–5.8 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 6.5,
                badges: {
                  en: ['9.3 s 0–100 (DSG)'],
                  de: ['9,3 s 0–100 (DSG)'],
                  ru: ['9,3 s до 100 (DSG)']
                }
              },
              efficiencyFuel: {
                score: 8.2,
                badges: {
                  en: ['5.0–5.8 L/100km (DSG)'],
                  de: ['5,0–5,8 L/100km (DSG)'],
                  ru: ['5,0–5,8 л/100 км (DSG)']
                }
              }
            }
          }
        ],
        buyerFitGroup: 'turbo-petrol',
        dossierGroup: 'polo-6c-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 110,
        drivetrain: 'FWD',
        engineBadge: '1.0 TSI (110) • 110 HP',
        engineSubLabel: {
          en: 'CHZC (11/2014–09/2017) • 6-MT / 7-DSG • 200 Nm',
          de: 'CHZC (11/2014–09/2017) • 6-Gang / 7-DSG • 200 Nm',
          ru: 'CHZC (11/2014–09/2017) • 6-МКПП / 7-DSG • 200 Н·м'
        },
        originalMsrp: {
          en: '€18,200 New',
          de: '18.200 € Neu',
          ru: '€18 200 новый'
        },
        estUsedPrice: '€7,900',
        perkLabel: {
          en: '200 Nm Punch • 6-Speed Manual • 9.3 s',
          de: '200 Nm Durchzug • 6-Gang • 9,3 s Sprint',
          ru: 'Тяга 200 Н·м • 6-МКПП • 9,3 с до 100'
        },
        remarkablePositives: {
          en: [
            '200 Nm makes Polo feel genuinely brisk (9.3 s)',
            '6-speed manual keeps highway rpm relaxed',
            'Belt-driven EA211 avoids chain headaches',
            '5.0–5.8 L/100km & low Euro 6 road tax',
            'Strong resale & broad parts supply'
          ],
          de: [
            '200 Nm machen den Polo richtig flott (9,3 s)',
            '6-Gang senkt Autobahndrehzahl spürbar',
            'EA211-Zahnriemen vermeidet Kettenprobleme',
            '5,0–5,8 L/100km & günstige Euro-6-Steuer',
            'Starker Restwert & gute Teileversorgung'
          ],
          ru: [
            '200 Н·м делают Polo очень бодрым (9,3 с)',
            '6-МКПП держит тихие обороты на трассе',
            'Ременной EA211 без проблем с цепью',
            'Расход 5,0–5,8 л/100 км и малый налог',
            'Высокая ликвидность и доступные запчасти'
          ]
        },
        notableNegatives: {
          en: [
            'Three-cylinder vibration felt at cold idle',
            'Optional DQ200 7-DSG needs warm test',
            'Water-pump housing seepage past 90k km',
            'Higher used price than 1.2 TSI (90)',
            'Compact 280 L boot stays modest'
          ],
          de: [
            'Dreizylinder-Vibration im Kaltleerlauf spürbar',
            'Optionales DQ200 7-DSG warm testen',
            'Wasserpumpenmodul ab 90 Tkm prüfen',
            'Auf dem Gebrauchtmarkt teurer als 1.2 TSI 90',
            'Kofferraum bleibt bei kompakten 280 L'
          ],
          ru: [
            'Вибрация трёх цилиндров на холодную',
            'Сухой 7-DSG DQ200 проверять прогретым',
            'Проверить помпу после 90 тыс. км',
            'Дороже на вторичке, чем 1.2 TSI (90)',
            'Багажник остаётся скромным (280 л)'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.0 TSI (110) I3 Turbo',
            de: '1.0 TSI (110) Dreizylinder-Turbo',
            ru: '1.0 TSI (110) R3 Турбо'
          },
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,100 kg',
          payloadRoof: '490 kg · 75 kg Roof',
          sprint0100: '9.3 s',
          topSpeed: '197 km/h',
          realWorldFuel: '5.0–5.8 L/100km',
          tankRange: '45 L (~835 km)',
          euroNorm: 'Euro 6 (Petrol)',
          taxInsurance: '@tierLow',
          serviceWear: '@tierLow'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.2,
            badges: {
              en: ['MQ200 6-MT', 'FWD Layout'],
              de: ['MQ200 6-Gang', 'FWD Antrieb'],
              ru: ['MQ200 6-МКПП', 'Привод FWD']
            }
          },
          buildQualityRust: {
            score: 7.8,
            badges: {
              en: ['Galvanized PQ25', '12-Yr Rust Warranty'],
              de: ['Verzinktes PQ25', '12 J. Rostgarantie'],
              ru: ['Оцинкованный PQ25', 'Гарантия 12 лет']
            }
          },
          electronicsReliability: {
            score: 7.9,
            badges: {
              en: ['Simple PQ25 Bus', 'Check Door Locks'],
              de: ['Solide Elektrik', 'Türschlösser prüfen'],
              ru: ['Простая электрика', 'Проверить замки']
            }
          },
          rideNoiseComfort: {
            score: 7,
            badges: {
              en: ['~70 dB @ 130 km/h', 'City-Tuned Ride'],
              de: ['~70 dB bei 130 km/h', 'Stadt-Komfort'],
              ru: ['~70 дБ при 130 км/ч', 'Городская настройка']
            }
          },
          interiorQualityFeatures: {
            score: 7.3,
            badges: {
              en: ['Physical Dials', 'Tidy Ergonomics'],
              de: ['Echte Drehregler', 'Klare Ergonomie'],
              ru: ['Физ. крутилки', 'Понятная эргономика']
            }
          },
          visibilityManeuverability: {
            score: 8.2,
            badges: {
              en: ['10.6 m Turning', '3.97 m Length'],
              de: ['10,6 m Wendekreis', '3,97 m Länge'],
              ru: ['Разворот 10,6 м', 'Длина 3,97 м']
            }
          },
          safetyProtection: {
            score: 7.6,
            badges: {
              en: ['5★ Euro NCAP', '6 Airbags + ESP'],
              de: ['5★ Euro NCAP', '6 Airbags + ESP'],
              ru: ['5★ Euro NCAP', '6 подушек + ESP']
            }
          },
          passengerSpaceErgonomics: {
            score: 6.5,
            badges: {
              en: ['2,470 mm Wheelbase', '2× ISOFIX'],
              de: ['2.470 mm Radstand', '2× ISOFIX'],
              ru: ['База 2 470 мм', '2× ISOFIX']
            }
          },
          interiorBootSpace: {
            score: 5.1,
            badges: {
              en: ['280 L / 952 L', 'Split-Fold Bench'],
              de: ['280 L / 952 L', 'Umklappbare Bank'],
              ru: ['280 л / 952 л', 'Складной диван']
            }
          },
          payloadTowing: {
            score: 6.6,
            badges: {
              en: ['1,100 kg Braked', '490 kg Payload'],
              de: ['1.100 kg Zuglast', '490 kg Zuladung'],
              ru: ['Прицеп 1,100 kg', 'Нагрузка 490 kg']
            }
          },
          accelerationOvertaking: {
            score: 6.5,
            badges: {
              en: ['9.3 s 0–100', '197 km/h Top'],
              de: ['9,3 s 0–100', '197 km/h Spitze'],
              ru: ['9,3 s до 100', 'Макс. 197 km/h']
            }
          },
          handlingAgility: {
            score: 7.2,
            badges: {
              en: ['Light PQ25 Chassis', 'Predictable FWD'],
              de: ['Leichtes PQ25', 'Sicheres FWD'],
              ru: ['Лёгкое шасси PQ25', 'Предсказуемый FWD']
            }
          },
          brakingPerformance: {
            score: 7.7,
            badges: {
              en: ['4× Discs · ~35.5 m', 'Stable Pedal'],
              de: ['4× Scheiben · ~35,5 m', 'Stabiles Pedal'],
              ru: ['4× диски · ~35,5 m', 'Ровная педаль']
            }
          },
          efficiencyFuel: {
            score: 8.2,
            badges: {
              en: ['5.0–5.8 L/100km', '45 L Tank'],
              de: ['5,0–5,8 L/100km', '45 L Tank'],
              ru: ['5,0–5,8 л/100 км', 'Бак 45 л']
            }
          },
          taxInsuranceNorm: {
            score: 8.6,
            badges: {
              en: ['Euro 6', 'Low Polo Tax'],
              de: ['Euro 6 Petrol', 'Günstige Steuer'],
              ru: ['Euro 6 (Бенз)', 'Низкий налог']
            }
          },
          maintenanceRepairCosts: {
            score: 8.1,
            badges: {
              en: ['Cheap VW Parts', '180–210k Belt'],
              de: ['Günstige VW-Teile', '180–210 Tkm Riemen'],
              ru: ['Доступные запчасти', 'Ремень 180–210 тыс.']
            },
            repairGuide: {
              routine: [
                {
                  when: {
                    en: '180,000–210,000 km / 10 yrs',
                    de: '180.000–210.000 km / 10 Jahre',
                    ru: '180–210 тыс. км / 10 лет'
                  },
                  action: {
                    en: 'Timing belt kit, tensioner & water pump',
                    de: 'Zahnriemen-Satz inkl. Spannrolle & Wasserpumpe',
                    ru: 'Комплект ремня ГРМ, натяжитель и помпа'
                  },
                  cost: '€580–€900'
                },
                {
                  when: {
                    en: '60,000 km / 4 yrs',
                    de: '60.000 km / 4 Jahre',
                    ru: '60 000 км / 4 года'
                  },
                  action: {
                    en: 'Spark plugs & intake air filter service',
                    de: 'Zündkerzen & Luftfilter-Service',
                    ru: 'Свечи зажигания и воздушный фильтр'
                  },
                  cost: '€150–€240'
                }
              ],
              critical: [
                {
                  when: {
                    en: '90,000–140,000 km',
                    de: '90.000–140.000 km',
                    ru: '90–140 тыс. км'
                  },
                  action: {
                    en: 'Plastic water-pump / thermostat housing seepage',
                    de: 'Undichtes Kunststoff-Wasserpumpen- / Thermostatmodul',
                    ru: 'Подтекание пластикового модуля помпы и термостата'
                  },
                  cost: '€450–€740',
                  risk: {
                    en: 'Slow coolant loss causing head overheating',
                    de: 'Schleichender Kühlmittelverlust & Überhitzung',
                    ru: 'Потеря антифриза и перегрев ГБЦ'
                  },
                  damage: '€1,600–€2,900'
                },
                {
                  when: {
                    en: '90,000–150,000 km',
                    de: '90.000–150.000 km',
                    ru: '90–150 тыс. км'
                  },
                  action: {
                    en: 'Front wishbone rear bushes & door-lock microswitches',
                    de: 'Hintere Querlenkerbuchsen & Türschloss-Mikroschalter',
                    ru: 'Сайлентблоки рычагов и микропереключатели замков'
                  },
                  cost: '€280–€520',
                  risk: {
                    en: 'Uneven tyre wear & central-locking faults',
                    de: 'Ungleicher Reifenabrieb & ZV-Ausfälle',
                    ru: 'Износ шин и сбои центрального замка'
                  },
                  damage: '€750–€1,300'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.6,
            badges: {
              en: ['Strong Polo Demand', 'Easy Resale'],
              de: ['Hohe Polo-Nachfrage', 'Schneller Verkauf'],
              ru: ['Высокий спрос', 'Быстрая продажа']
            }
          }
        }
      },
      {
        id: '1.2-tsi-90',
        defaultGearboxId: '5-mt',
        gearboxes: [
          {
            id: '5-mt',
            isDefault: true
          },
          {
            id: '7-dsg',
            estUsedPrice: '€8,000',
            specOverrides: {
              sprint0100: '10.8 s',
              topSpeed: '184 km/h',
              realWorldFuel: '5.3–6.1 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 5.4,
                badges: {
                  en: ['10.8 s 0–100 (DSG)'],
                  de: ['10,8 s 0–100 (DSG)'],
                  ru: ['10,8 s до 100 (DSG)']
                }
              },
              efficiencyFuel: {
                score: 7.9,
                badges: {
                  en: ['5.3–6.1 L/100km (DSG)'],
                  de: ['5,3–6,1 L/100km (DSG)'],
                  ru: ['5,3–6,1 л/100 км (DSG)']
                }
              }
            }
          }
        ],
        buyerFitGroup: 'turbo-petrol',
        dossierGroup: 'polo-6c-chassis',
        isDefault: true,
        fuelType: 'petrol',
        hp: 90,
        drivetrain: 'FWD',
        engineBadge: '1.2 TSI (90) • 90 HP',
        engineSubLabel: {
          en: 'CJZC (04/2014–09/2017) • 5-MT / 7-DSG • 160 Nm',
          de: 'CJZC (04/2014–09/2017) • 5-Gang / 7-DSG • 160 Nm',
          ru: 'CJZC (04/2014–09/2017) • 5-МКПП / 7-DSG • 160 Н·м'
        },
        originalMsrp: {
          en: '€16,800 New',
          de: '16.800 € Neu',
          ru: '€16 800 новый'
        },
        estUsedPrice: '€7,300',
        perkLabel: {
          en: 'Sweet-Spot 4-Cyl EA211 • Smooth & Belt-Driven',
          de: 'Ideal-Motor: 4-Zyl. EA211 • Laufruhig & Zahnriemen',
          ru: 'Лучший выбор: 4-цил. EA211 • Тихий и надёжный'
        },
        remarkablePositives: {
          en: [
            'Smooth 4-cylinder EA211 beats 3-cyl vibes',
            'Belt drive ends early EA111 chain worries',
            '5.2–6.0 L/100km everyday petrol economy',
            '10.6 m turning circle & crisp 6C controls',
            'Top resale demand across German used market'
          ],
          de: [
            'Ruhiger 4-Zylinder EA211 statt Dreizylinder-Klang',
            'Zahnriemen beendet frühe EA111-Kettenprobleme',
            '5,2–6,0 L/100km sparsamer Alltagsverbrauch',
            '10,6 m Wendekreis & klare 6C-Bedienung',
            'Sehr hohe Nachfrage auf dem Gebrauchtwagenmarkt'
          ],
          ru: [
            'Тихий 4-цилиндровый EA211 без вибраций R3',
            'Ремень ГРМ убрал проблему цепи EA111',
            'Реальный расход 5,2–6,0 л/100 км',
            'Разворот 10,6 м и понятная эргономика 6C',
            'Отличная ликвидность на вторичном рынке'
          ]
        },
        notableNegatives: {
          en: [
            'Plastic water-pump housing seeps at 90–140k km',
            'Optional DQ200 dry 7-DSG dislikes traffic',
            '5-speed manual turns higher rpm on autobahn',
            '280 L boot trails roomier subcompacts',
            'Rear seat best suited for two adults'
          ],
          de: [
            'Wasserpumpenmodul schwitzt bei 90–140 Tkm',
            'Trockenes DQ200 7-DSG mag keinen Dauerstau',
            '5-Gang dreht auf der Autobahn etwas höher',
            '280 L Kofferraum kleiner als mancher Rivale',
            'Rückbank eher für zwei Erwachsene ideal'
          ],
          ru: [
            'Модуль помпы подтекает на 90–140 тыс. км',
            'Сухой 7-DSG DQ200 не любит плотные пробки',
            'На 5-МКПП выше обороты на высокой скорости',
            'Багажник 280 л скромнее части конкурентов',
            'Второй ряд рассчитан на двоих взрослых'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.2 TSI (90) I4 Turbo (EA211)',
            de: '1.2 TSI (90) Reihenvierzylinder Turbo',
            ru: '1.2 TSI (90) R4 Турбо (EA211)'
          },
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@belt',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '1,000 kg',
          payloadRoof: '485 kg · 75 kg Roof',
          sprint0100: '10.8 s',
          topSpeed: '184 km/h',
          peakTorque: '160 Nm @ 1,400 rpm',
          passingPunch: {
            en: 'Smooth · Effortless Urban Pull',
            de: 'Elastisch · Ruhiger Turbo-Schub',
            ru: 'Ровный · Лёгкий городской подхват'
          },
          realWorldFuel: '5.2–6.0 L/100km',
          tankRange: '45 L (~805 km)',
          euroNorm: 'Euro 6 (Petrol)',
          taxInsurance: '@tierLow',
          serviceWear: '@tierLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.2,
            badges: {
              en: ['CJZC EA211', 'Belt Drive'],
              de: ['CJZC EA211', 'Zahnriemen'],
              ru: ['Мотор CJZC', 'Ремень ГРМ']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.2 TSI (90) I4 Turbo (EA211)',
                      de: '1.2 TSI (90) Reihenvierzylinder Turbo',
                      ru: '1.2 TSI (90) R4 Турбо (EA211)'
                    }
                  },
                  {
                    k: 'engineCode',
                    v: 'CJZC'
                  },
                  {
                    k: 'displacement',
                    v: '1,197 cc · I4 Turbo'
                  },
                  {
                    k: 'output',
                    v: {
                      en: '66 kW (90 HP)',
                      de: '66 kW (90 PS)',
                      ru: '66 кВт (90 л.с.)'
                    }
                  }
                ],
                note: {
                  en: 'The golden-middle Polo V engine: silky 4-cyl refinement, toothed timing belt, and low upkeep.',
                  de: 'Die goldene Mitte im Polo V: ruhiger Vierzylinder, Zahnriemen und günstige Wartung.',
                  ru: 'Золотая середина Polo V: тихая «четвёрка», ремень ГРМ и недорогой сервис.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Sweet-Spot Facelift 4-Cylinder — Smooth, Frugal & Belt-Driven',
                strengths: [
                  'Significantly smoother and quieter at idle than 3-cylinder 1.0 MPI/TSI options.',
                  'Belt-driven EA211 hardware delivers strong reliability with annual oil changes.'
                ],
                watchouts: [
                  'Water-pump / thermostat housing leaks are the classic 90–140k km expense.',
                  'Turbo wastegate linkage can rattle gently on higher-mileage urban cars.'
                ],
                beforeYouBuy: [
                  'Inspect coolant level and around the water-pump module for pink crust.',
                  'Listen cold for steady idle and clean turbo spool without metallic buzz.',
                  'Pick the crisp 5-speed manual if your commute involves stop-go traffic.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45,000 km / 1–3 yrs',
                    action: 'Annual oil service (15,000 km max) & cabin filter',
                    cost: '€170–€240',
                    ifIgnored: 'Accelerated varnish & ring fouling',
                    damageCost: '€500+'
                  },
                  {
                    tier: 'yellow',
                    km: '45,000–90,000 km / 3–6 yrs',
                    action: 'Spark plugs, air filter & brake fluid flush',
                    cost: '€200–€310',
                    ifIgnored: 'Misfires or sluggish cold starts',
                    damageCost: '€550–€950'
                  },
                  {
                    tier: 'orange',
                    km: '90,000–135,000 km / 6–9 yrs',
                    action: 'Water pump / thermostat housing & coolant flush',
                    cost: '€450–€740',
                    ifIgnored: 'Coolant loss & overheating',
                    damageCost: '€1,600–€2,900'
                  },
                  {
                    tier: 'orange',
                    km: '135,000–180,000 km / 9–12 yrs',
                    action: 'Clutch kit & front wishbone rear bushes',
                    cost: '€620–€1,150',
                    ifIgnored: 'Driveline judder or uneven tyre wear',
                    damageCost: '€1,300+'
                  },
                  {
                    tier: 'orange',
                    km: '180,000–215,000 km / 11–14 yrs',
                    action: 'Timing belt kit, tensioner & rear dampers',
                    cost: '€580–€900',
                    ifIgnored: 'Timing belt failure bends valves',
                    damageCost: '€2,600–€4,200'
                  },
                  {
                    tier: 'red',
                    km: '215,000–250,000+ km / 13–16 yrs',
                    action: 'Exhaust flex pipe, catalytic check & mount refresh',
                    cost: '€650–€1,250',
                    ifIgnored: 'Failed emissions inspection',
                    damageCost: '€1,600–€2,800'
                  }
                ]
              },
              de: {
                headline: 'Sweet-Spot-Vierzylinder — Ruhig, sparsam und mit Zahnriemen',
                strengths: [
                  'Spürbar ruhiger und kultivierter als die 3-Zylinder-Alternativen.',
                  'Zahnriemen-EA211 gilt bei jährlichem Ölwechsel als sehr zuverlässig.'
                ],
                watchouts: [
                  'Wasserpumpen-/Thermostatmodul wird zwischen 90–140 Tkm häufig leicht undicht.',
                  'Wastegate-Gestänge am Turbo kann im Alter leicht rasseln.'
                ],
                beforeYouBuy: [
                  'Kühlmittelstand und Bereich um die Wasserpumpe auf rosa Reste prüfen.',
                  'Kaltstart auf ruhigen Vierzylinder-Leerlauf ohne metallisches Rasseln prüfen.',
                  'Im dichten Stadtverkehr den robusten 5-Gang-Schalter bevorzugen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45.000 km / 1–3 J.',
                    action: 'Jährlicher Ölwechsel (max. 15 Tkm) & Innenraumfilter',
                    cost: '170–240 €',
                    ifIgnored: 'Verkokung & erhöhter Verschleiß',
                    damageCost: '500 €+'
                  },
                  {
                    tier: 'yellow',
                    km: '45.000–90.000 km / 3–6 J.',
                    action: 'Zündkerzen, Luftfilter & Bremsflüssigkeit',
                    cost: '200–310 €',
                    ifIgnored: 'Zündaussetzer oder rauer Kaltlauf',
                    damageCost: '550–950 €'
                  },
                  {
                    tier: 'orange',
                    km: '90.000–135.000 km / 6–9 J.',
                    action: 'Wasserpumpe / Thermostatgehäuse & Kühlmittel',
                    cost: '450–740 €',
                    ifIgnored: 'Kühlmittelverlust & Überhitzung',
                    damageCost: '1.600–2.900 €'
                  },
                  {
                    tier: 'orange',
                    km: '135.000–180.000 km / 9–12 J.',
                    action: 'Kupplungssatz & hintere Querlenkerbuchsen',
                    cost: '620–1.150 €',
                    ifIgnored: 'Rupfen oder Sägezahn-Verschleiß',
                    damageCost: '1.300 €+'
                  },
                  {
                    tier: 'orange',
                    km: '180.000–215.000 km / 11–14 J.',
                    action: 'Zahnriemen-Satz inkl. Spannrolle & Stoßdämpfer',
                    cost: '580–900 €',
                    ifIgnored: 'Zahnriemenriss / Motorschaden',
                    damageCost: '2.600–4.200 €'
                  },
                  {
                    tier: 'red',
                    km: '215.000–250.000+ km / 13–16 J.',
                    action: 'Flexrohr, Kat-Prüfung & Motorlager erneuern',
                    cost: '650–1.250 €',
                    ifIgnored: 'Nicht bestandene AU',
                    damageCost: '1.600–2.800 €'
                  }
                ]
              },
              ru: {
                headline: 'Идеальный 4-цилиндровый мотор — тихий, экономичный и ременной',
                strengths: [
                  'Заметно мягче и тише на холостых, чем трёхцилиндровые версии.',
                  'Ременной EA211 надёжен при ежегодной замене масла раз в 10–15 тыс. км.'
                ],
                watchouts: [
                  'Подтекание модуля помпы/термостата — типичный расход на 90–140 тыс. км.',
                  'На больших пробегах возможен лёгкий звон тяги актуатора турбины.'
                ],
                beforeYouBuy: [
                  'Проверьте уровень антифриза и следы розовых подтёков у помпы.',
                  'На холодном запуске оцените ровный ход без металлического звона.',
                  'Для частых пробок лучше выбирать простую 5-МКПП вместо сухого DSG.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45 тыс. км / 1–3 г.',
                    action: 'Замена масла (не реже 15 тыс. км) и салонного фильтра',
                    cost: '€170–240',
                    ifIgnored: 'Закоксовывание колец',
                    damageCost: '€500+'
                  },
                  {
                    tier: 'yellow',
                    km: '45–90 тыс. км / 3–6 лет',
                    action: 'Свечи, воздушный фильтр и тормозная жидкость',
                    cost: '€200–310',
                    ifIgnored: 'Пропуски зажигания и трудный пуск',
                    damageCost: '€550–950'
                  },
                  {
                    tier: 'orange',
                    km: '90–135 тыс. км / 6–9 лет',
                    action: 'Помпа / корпус термостата и антифриз',
                    cost: '€450–740',
                    ifIgnored: 'Утечка антифриза и перегрев',
                    damageCost: '€1 600–2 900'
                  },
                  {
                    tier: 'orange',
                    km: '135–180 тыс. км / 9–12 лет',
                    action: 'Комплект сцепления и сайлентблоки рычагов',
                    cost: '€620–1 150',
                    ifIgnored: 'Рывки и неравномерный износ шин',
                    damageCost: '€1 300+'
                  },
                  {
                    tier: 'orange',
                    km: '180–215 тыс. км / 11–14 лет',
                    action: 'Комплект ремня ГРМ и задние амортизаторы',
                    cost: '€580–900',
                    ifIgnored: 'Обрыв ремня и загиб клапанов',
                    damageCost: '€2 600–4 200'
                  },
                  {
                    tier: 'red',
                    km: '215–250+ тыс. км / 13–16 лет',
                    action: 'Гофра выхлопа, проверка катализатора и опор',
                    cost: '€650–1 250',
                    ifIgnored: 'Провал проверки выхлопа',
                    damageCost: '€1 600–2 800'
                  }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 8.2,
            badges: {
              en: ['MQ200 5-MT', 'FWD Layout'],
              de: ['MQ200 5-Gang', 'FWD Antrieb'],
              ru: ['MQ200 5-МКПП', 'Привод FWD']
            }
          },
          buildQualityRust: {
            score: 7.8,
            badges: {
              en: ['Galvanized PQ25', '12-Yr Rust Warranty'],
              de: ['Verzinktes PQ25', '12 J. Rostgarantie'],
              ru: ['Оцинкованный PQ25', 'Гарантия 12 лет']
            }
          },
          electronicsReliability: {
            score: 7.9,
            badges: {
              en: ['Simple PQ25 Bus', 'Check Door Locks'],
              de: ['Solide Elektrik', 'Türschlösser prüfen'],
              ru: ['Простая электрика', 'Проверить замки']
            }
          },
          rideNoiseComfort: {
            score: 7.1,
            badges: {
              en: ['~70 dB @ 130 km/h', 'City-Tuned Ride'],
              de: ['~70 dB bei 130 km/h', 'Stadt-Komfort'],
              ru: ['~70 дБ при 130 км/ч', 'Городская настройка']
            }
          },
          interiorQualityFeatures: {
            score: 7.3,
            badges: {
              en: ['Physical Dials', 'Tidy Ergonomics'],
              de: ['Echte Drehregler', 'Klare Ergonomie'],
              ru: ['Физ. крутилки', 'Понятная эргономика']
            }
          },
          visibilityManeuverability: {
            score: 8.2,
            badges: {
              en: ['10.6 m Turning', '3.97 m Length'],
              de: ['10,6 m Wendekreis', '3,97 m Länge'],
              ru: ['Разворот 10,6 м', 'Длина 3,97 м']
            }
          },
          safetyProtection: {
            score: 7.6,
            badges: {
              en: ['5★ Euro NCAP', '6 Airbags + ESP'],
              de: ['5★ Euro NCAP', '6 Airbags + ESP'],
              ru: ['5★ Euro NCAP', '6 подушек + ESP']
            }
          },
          passengerSpaceErgonomics: {
            score: 6.5,
            badges: {
              en: ['2,470 mm Wheelbase', '2× ISOFIX'],
              de: ['2.470 mm Radstand', '2× ISOFIX'],
              ru: ['База 2 470 мм', '2× ISOFIX']
            }
          },
          interiorBootSpace: {
            score: 5.1,
            badges: {
              en: ['280 L / 952 L', 'Split-Fold Bench'],
              de: ['280 L / 952 L', 'Umklappbare Bank'],
              ru: ['280 л / 952 л', 'Складной диван']
            }
          },
          payloadTowing: {
            score: 6.3,
            badges: {
              en: ['1,000 kg Braked', '485 kg Payload'],
              de: ['1.000 kg Zuglast', '485 kg Zuladung'],
              ru: ['Прицеп 1,000 kg', 'Нагрузка 485 kg']
            }
          },
          accelerationOvertaking: {
            score: 5.4,
            badges: {
              en: ['10.8 s 0–100', '184 km/h Top'],
              de: ['10,8 s 0–100', '184 km/h Spitze'],
              ru: ['10,8 s до 100', 'Макс. 184 km/h']
            }
          },
          midRangeTorquePassing: {
            score: 5.3,
            badges: {
              en: ['160 Nm @ 1,400', 'Smooth · Effortless Urban Pull'],
              de: ['160 Nm @ 1.400', 'Elastisch · Ruhiger Turbo-Schub'],
              ru: ['160 Н·м @ 1 400', 'Ровный · Лёгкий городской подхват']
            }
          },
          handlingAgility: {
            score: 7.1,
            badges: {
              en: ['Light PQ25 Chassis', 'Predictable FWD'],
              de: ['Leichtes PQ25', 'Sicheres FWD'],
              ru: ['Лёгкое шасси PQ25', 'Предсказуемый FWD']
            }
          },
          brakingPerformance: {
            score: 7.7,
            badges: {
              en: ['4× Discs · ~35.8 m', 'Stable Pedal'],
              de: ['4× Scheiben · ~35,8 m', 'Stabiles Pedal'],
              ru: ['4× диски · ~35,8 m', 'Ровная педаль']
            }
          },
          efficiencyFuel: {
            score: 8,
            badges: {
              en: ['5.2–6.0 L/100km', '45 L Tank'],
              de: ['5,2–6,0 L/100km', '45 L Tank'],
              ru: ['5,2–6,0 л/100 км', 'Бак 45 л']
            }
          },
          taxInsuranceNorm: {
            score: 8.6,
            badges: {
              en: ['Euro 6', 'Low Polo Tax'],
              de: ['Euro 6 Petrol', 'Günstige Steuer'],
              ru: ['Euro 6 (Бенз)', 'Низкий налог']
            }
          },
          maintenanceRepairCosts: {
            score: 8.3,
            badges: {
              en: ['Cheap VW Parts', '180–210k Belt'],
              de: ['Günstige VW-Teile', '180–210 Tkm Riemen'],
              ru: ['Доступные запчасти', 'Ремень 180–210 тыс.']
            },
            repairGuide: {
              routine: [
                {
                  when: {
                    en: '180,000–210,000 km / 10 yrs',
                    de: '180.000–210.000 km / 10 Jahre',
                    ru: '180–210 тыс. км / 10 лет'
                  },
                  action: {
                    en: 'Timing belt kit, tensioner & water pump',
                    de: 'Zahnriemen-Satz inkl. Spannrolle & Wasserpumpe',
                    ru: 'Комплект ремня ГРМ, натяжитель и помпа'
                  },
                  cost: '€580–€900'
                },
                {
                  when: {
                    en: '60,000 km / 4 yrs',
                    de: '60.000 km / 4 Jahre',
                    ru: '60 000 км / 4 года'
                  },
                  action: {
                    en: 'Spark plugs & intake air filter service',
                    de: 'Zündkerzen & Luftfilter-Service',
                    ru: 'Свечи зажигания и воздушный фильтр'
                  },
                  cost: '€150–€240'
                }
              ],
              critical: [
                {
                  when: {
                    en: '90,000–140,000 km',
                    de: '90.000–140.000 km',
                    ru: '90–140 тыс. км'
                  },
                  action: {
                    en: 'Plastic water-pump / thermostat housing seepage',
                    de: 'Undichtes Kunststoff-Wasserpumpen- / Thermostatmodul',
                    ru: 'Подтекание пластикового модуля помпы и термостата'
                  },
                  cost: '€450–€740',
                  risk: {
                    en: 'Slow coolant loss causing head overheating',
                    de: 'Schleichender Kühlmittelverlust & Überhitzung',
                    ru: 'Потеря антифриза и перегрев ГБЦ'
                  },
                  damage: '€1,600–€2,900'
                },
                {
                  when: {
                    en: '90,000–150,000 km',
                    de: '90.000–150.000 km',
                    ru: '90–150 тыс. км'
                  },
                  action: {
                    en: 'Front wishbone rear bushes & door-lock microswitches',
                    de: 'Hintere Querlenkerbuchsen & Türschloss-Mikroschalter',
                    ru: 'Сайлентблоки рычагов и микропереключатели замков'
                  },
                  cost: '€280–€520',
                  risk: {
                    en: 'Uneven tyre wear & central-locking faults',
                    de: 'Ungleicher Reifenabrieb & ZV-Ausfälle',
                    ru: 'Износ шин и сбои центрального замка'
                  },
                  damage: '€750–€1,300'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.6,
            badges: {
              en: ['Strong Polo Demand', 'Easy Resale'],
              de: ['Hohe Polo-Nachfrage', 'Schneller Verkauf'],
              ru: ['Высокий спрос', 'Быстрая продажа']
            }
          }
        }
      },
      {
        id: '1.2-tsi-110',
        defaultGearboxId: '6-mt',
        gearboxes: [
          {
            id: '6-mt',
            isDefault: true
          },
          {
            id: '7-dsg',
            estUsedPrice: '€8,500',
            specOverrides: {
              sprint0100: '9.3 s',
              topSpeed: '196 km/h',
              realWorldFuel: '5.3–6.1 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 6.5,
                badges: {
                  en: ['9.3 s 0–100 (DSG)'],
                  de: ['9,3 s 0–100 (DSG)'],
                  ru: ['9,3 s до 100 (DSG)']
                }
              },
              efficiencyFuel: {
                score: 7.9,
                badges: {
                  en: ['5.3–6.1 L/100km (DSG)'],
                  de: ['5,3–6,1 L/100km (DSG)'],
                  ru: ['5,3–6,1 л/100 км (DSG)']
                }
              }
            }
          }
        ],
        buyerFitGroup: 'turbo-petrol',
        dossierGroup: 'polo-6c-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 110,
        drivetrain: 'FWD',
        engineBadge: '1.2 TSI (110) • 110 HP',
        engineSubLabel: {
          en: 'CJZD (04/2014–09/2017) • 6-MT / 7-DSG • 175 Nm',
          de: 'CJZD (04/2014–09/2017) • 6-Gang / 7-DSG • 175 Nm',
          ru: 'CJZD (04/2014–09/2017) • 6-МКПП / 7-DSG • 175 Н·м'
        },
        originalMsrp: {
          en: '€17,900 New',
          de: '17.900 € Neu',
          ru: '€17 900 новый'
        },
        estUsedPrice: '€7,800',
        perkLabel: {
          en: '110 HP 4-Cyl + 6-Speed Manual • 9.3 s',
          de: '110 PS 4-Zyl. + 6-Gang • 9,3 s Sprint',
          ru: '110 л.с. R4 + 6-МКПП • 9,3 с до 100'
        },
        remarkablePositives: {
          en: [
            'Smooth 4-cyl EA211 with brisk 9.3 s sprint',
            '6-speed manual excels on daily autobahn runs',
            'Belt drive keeps timing maintenance simple',
            '1,100 kg braked towing & 5.2–6.0 L/100km',
            'Very popular Euro 6 Comfortline/Highline'
          ],
          de: [
            'Ruhiger 4-Zyl. EA211 mit flotten 9,3 s Sprint',
            '6-Gang glänzt auf täglichen Autobahnfahrten',
            'Zahnriemen hält Wartung planbar und günstig',
            '1.100 kg Zuglast & 5,2–6,0 L/100km Verbrauch',
            'Sehr begehrter Euro-6-Gebrauchtwagen'
          ],
          ru: [
            'Тихий 4-цил. EA211 с разгоном 9,3 с',
            '6-МКПП отлично подходит для трассы',
            'Ремень ГРМ прост и предсказуем в сервисе',
            'Буксировка 1 100 кг и 5,2–6,0 л/100 км',
            'Высокий спрос в хороших комплектациях'
          ]
        },
        notableNegatives: {
          en: [
            'Water-pump housing seepage around 100k km',
            'Optional DQ200 7-DSG dislikes heavy traffic',
            'Slightly firmer on 16–17" Highline wheels',
            'Modest 280 L boot limits bulky loads',
            'Commanding price premium on clean examples'
          ],
          de: [
            'Wasserpumpenmodul ab ca. 100 Tkm prüfen',
            'Trockenes DQ200 7-DSG mag keinen Stau',
            'Mit 16–17" Highline-Felgen etwas straffer',
            '280 L Kofferraum bleiben kompakt',
            'Gepflegte Exemplare sind preisstabil teuer'
          ],
          ru: [
            'Проверить помпу ближе к 100 тыс. км',
            'Сухой 7-DSG DQ200 не любит пробки',
            'Жёстче на 16–17" дисках Highline',
            'Скромный багажник 280 л',
            'Ухоженные машины заметно дороже'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.2 TSI (110) I4 Turbo (EA211)',
            de: '1.2 TSI (110) Reihenvierzylinder Turbo',
            ru: '1.2 TSI (110) R4 Турбо (EA211)'
          },
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@belt',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,100 kg',
          payloadRoof: '490 kg · 75 kg Roof',
          sprint0100: '9.3 s',
          topSpeed: '196 km/h',
          peakTorque: '175 Nm @ 1,400 rpm',
          passingPunch: {
            en: 'Responsive · Smooth Turbo Pull',
            de: 'Elastisch · Sauberer Turbo-Schub',
            ru: 'Бодрый · Ровная турбо-тяга'
          },
          realWorldFuel: '5.2–6.0 L/100km',
          tankRange: '45 L (~805 km)',
          euroNorm: 'Euro 6 (Petrol)',
          taxInsurance: '@tierLow',
          serviceWear: '@tierLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: {
              en: ['CJZD EA211', 'Belt Drive'],
              de: ['CJZD EA211', 'Zahnriemen'],
              ru: ['Мотор CJZD', 'Ремень ГРМ']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.2 TSI (110) I4 Turbo (EA211)',
                      de: '1.2 TSI (110) Reihenvierzylinder Turbo',
                      ru: '1.2 TSI (110) R4 Турбо (EA211)'
                    }
                  },
                  {
                    k: 'engineCode',
                    v: 'CJZD'
                  },
                  {
                    k: 'displacement',
                    v: '1,197 cc · I4 Turbo'
                  },
                  {
                    k: 'output',
                    v: {
                      en: '81 kW (110 HP)',
                      de: '81 kW (110 PS)',
                      ru: '81 кВт (110 л.с.)'
                    }
                  }
                ],
                note: {
                  en: 'Pairs 4-cylinder smoothness with 6-speed gearing; widely loved in 6C Comfortline/Highline.',
                  de: 'Kombiniert Vierzylinder-Laufruhe mit 6-Gang-Getriebe — sehr beliebt im 6C.',
                  ru: 'Сочетает плавность 4 цилиндров с 6-МКПП — отличный мотор для Polo 6C.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Top All-Round 6C Four-Cylinder — Fast Enough, Quiet & Efficient',
                strengths: [
                  'Best blend of refinement, 6-speed highway gearing, and low tax.',
                  'Belt-driven EA211 avoids the timing-chain failures of early 6R 1.2 TSI models.'
                ],
                watchouts: [
                  'Coolant pump module leaks and occasional wastegate actuator rattle.',
                  'Verify 15,000 km annual oil changes rather than 30,000 km LongLife runs.'
                ],
                beforeYouBuy: [
                  'Inspect around water pump and thermostat housing for pink coolant crust.',
                  'Test acceleration through 3rd and 4th gear for clean, surge-free boost.',
                  'Check manual clutch pedal weight and smooth 1st-to-2nd shift when cold.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45,000 km / 1–3 yrs',
                    action: 'Annual oil service (15,000 km max) & cabin filter',
                    cost: '€170–€240',
                    ifIgnored: 'Accelerated varnish & ring fouling',
                    damageCost: '€500+'
                  },
                  {
                    tier: 'yellow',
                    km: '45,000–90,000 km / 3–6 yrs',
                    action: 'Spark plugs, air filter & brake fluid flush',
                    cost: '€200–€310',
                    ifIgnored: 'Misfires or sluggish cold starts',
                    damageCost: '€550–€950'
                  },
                  {
                    tier: 'orange',
                    km: '90,000–135,000 km / 6–9 yrs',
                    action: 'Water pump / thermostat housing & coolant flush',
                    cost: '€450–€740',
                    ifIgnored: 'Coolant loss & overheating',
                    damageCost: '€1,600–€2,900'
                  },
                  {
                    tier: 'orange',
                    km: '135,000–180,000 km / 9–12 yrs',
                    action: 'Clutch kit & front wishbone rear bushes',
                    cost: '€620–€1,150',
                    ifIgnored: 'Driveline judder or uneven tyre wear',
                    damageCost: '€1,300+'
                  },
                  {
                    tier: 'orange',
                    km: '180,000–215,000 km / 11–14 yrs',
                    action: 'Timing belt kit, tensioner & rear dampers',
                    cost: '€580–€900',
                    ifIgnored: 'Timing belt failure bends valves',
                    damageCost: '€2,600–€4,200'
                  },
                  {
                    tier: 'red',
                    km: '215,000–250,000+ km / 13–16 yrs',
                    action: 'Exhaust flex pipe, catalytic check & mount refresh',
                    cost: '€650–€1,250',
                    ifIgnored: 'Failed emissions inspection',
                    damageCost: '€1,600–€2,800'
                  }
                ]
              },
              de: {
                headline: 'Bester Allround-6C — Flott genug, laufruhig und sparsam',
                strengths: [
                  'Beste Mischung aus Laufruhe, 6-Gang-Autobahnübersetzung und niedrigen Kosten.',
                  'Zahnriemen-EA211 vermeidet die Steuerketten-Probleme des frühen 6R 1.2 TSI.'
                ],
                watchouts: [
                  'Undichte Wasserpumpenmodule und leichtes Wastegate-Rasseln beachten.',
                  'Kurze 15.000-km-Ölwechsel sind dem 30.000er-LongLife-Intervall klar überlegen.'
                ],
                beforeYouBuy: [
                  'Wasserpumpe und Thermostatgehäuse auf rosa Kühlmittelreste prüfen.',
                  'Im 3. und 4. Gang sauber durchbeschleunigen (gleichmäßiger Ladedruck).',
                  'Kupplungsgefühl und kalten Wechsel vom 1. in den 2. Gang testen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45.000 km / 1–3 J.',
                    action: 'Jährlicher Ölwechsel (max. 15 Tkm) & Innenraumfilter',
                    cost: '170–240 €',
                    ifIgnored: 'Verkokung & erhöhter Verschleiß',
                    damageCost: '500 €+'
                  },
                  {
                    tier: 'yellow',
                    km: '45.000–90.000 km / 3–6 J.',
                    action: 'Zündkerzen, Luftfilter & Bremsflüssigkeit',
                    cost: '200–310 €',
                    ifIgnored: 'Zündaussetzer oder rauer Kaltlauf',
                    damageCost: '550–950 €'
                  },
                  {
                    tier: 'orange',
                    km: '90.000–135.000 km / 6–9 J.',
                    action: 'Wasserpumpe / Thermostatgehäuse & Kühlmittel',
                    cost: '450–740 €',
                    ifIgnored: 'Kühlmittelverlust & Überhitzung',
                    damageCost: '1.600–2.900 €'
                  },
                  {
                    tier: 'orange',
                    km: '135.000–180.000 km / 9–12 J.',
                    action: 'Kupplungssatz & hintere Querlenkerbuchsen',
                    cost: '620–1.150 €',
                    ifIgnored: 'Rupfen oder Sägezahn-Verschleiß',
                    damageCost: '1.300 €+'
                  },
                  {
                    tier: 'orange',
                    km: '180.000–215.000 km / 11–14 J.',
                    action: 'Zahnriemen-Satz inkl. Spannrolle & Stoßdämpfer',
                    cost: '580–900 €',
                    ifIgnored: 'Zahnriemenriss / Motorschaden',
                    damageCost: '2.600–4.200 €'
                  },
                  {
                    tier: 'red',
                    km: '215.000–250.000+ km / 13–16 J.',
                    action: 'Flexrohr, Kat-Prüfung & Motorlager erneuern',
                    cost: '650–1.250 €',
                    ifIgnored: 'Nicht bestandene AU',
                    damageCost: '1.600–2.800 €'
                  }
                ]
              },
              ru: {
                headline: 'Лучший универсальный Polo 6C — тихий, бодрый и экономичный',
                strengths: [
                  'Оптимальное сочетание плавности, 6-МКПП на трассе и невысоких расходов.',
                  'Ременной EA211 полностью избавлен от проблем цепи раннего 6R 1.2 TSI.'
                ],
                watchouts: [
                  'Возможны подтекание модуля помпы и лёгкий люфт тяги актуатора турбины.',
                  'Предпочтительна замена масла раз в 10–15 тыс. км вместо LongLife.'
                ],
                beforeYouBuy: [
                  'Осмотрите район помпы и термостата на следы розового антифриза.',
                  'Проверьте ровный разгон на 3-й и 4-й передаче без провалов наддува.',
                  'Оцените лёгкость сцепления и переключение с 1-й на 2-ю на холодную.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45 тыс. км / 1–3 г.',
                    action: 'Замена масла (не реже 15 тыс. км) и салонного фильтра',
                    cost: '€170–240',
                    ifIgnored: 'Закоксовывание колец',
                    damageCost: '€500+'
                  },
                  {
                    tier: 'yellow',
                    km: '45–90 тыс. км / 3–6 лет',
                    action: 'Свечи, воздушный фильтр и тормозная жидкость',
                    cost: '€200–310',
                    ifIgnored: 'Пропуски зажигания и трудный пуск',
                    damageCost: '€550–950'
                  },
                  {
                    tier: 'orange',
                    km: '90–135 тыс. км / 6–9 лет',
                    action: 'Помпа / корпус термостата и антифриз',
                    cost: '€450–740',
                    ifIgnored: 'Утечка антифриза и перегрев',
                    damageCost: '€1 600–2 900'
                  },
                  {
                    tier: 'orange',
                    km: '135–180 тыс. км / 9–12 лет',
                    action: 'Комплект сцепления и сайлентблоки рычагов',
                    cost: '€620–1 150',
                    ifIgnored: 'Рывки и неравномерный износ шин',
                    damageCost: '€1 300+'
                  },
                  {
                    tier: 'orange',
                    km: '180–215 тыс. км / 11–14 лет',
                    action: 'Комплект ремня ГРМ и задние амортизаторы',
                    cost: '€580–900',
                    ifIgnored: 'Обрыв ремня и загиб клапанов',
                    damageCost: '€2 600–4 200'
                  },
                  {
                    tier: 'red',
                    km: '215–250+ тыс. км / 13–16 лет',
                    action: 'Гофра выхлопа, проверка катализатора и опор',
                    cost: '€650–1 250',
                    ifIgnored: 'Провал проверки выхлопа',
                    damageCost: '€1 600–2 800'
                  }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 8.2,
            badges: {
              en: ['MQ200 6-MT', 'FWD Layout'],
              de: ['MQ200 6-Gang', 'FWD Antrieb'],
              ru: ['MQ200 6-МКПП', 'Привод FWD']
            }
          },
          buildQualityRust: {
            score: 7.8,
            badges: {
              en: ['Galvanized PQ25', '12-Yr Rust Warranty'],
              de: ['Verzinktes PQ25', '12 J. Rostgarantie'],
              ru: ['Оцинкованный PQ25', 'Гарантия 12 лет']
            }
          },
          electronicsReliability: {
            score: 7.9,
            badges: {
              en: ['Simple PQ25 Bus', 'Check Door Locks'],
              de: ['Solide Elektrik', 'Türschlösser prüfen'],
              ru: ['Простая электрика', 'Проверить замки']
            }
          },
          rideNoiseComfort: {
            score: 7.1,
            badges: {
              en: ['~70 dB @ 130 km/h', 'City-Tuned Ride'],
              de: ['~70 dB bei 130 km/h', 'Stadt-Komfort'],
              ru: ['~70 дБ при 130 км/ч', 'Городская настройка']
            }
          },
          interiorQualityFeatures: {
            score: 7.3,
            badges: {
              en: ['Physical Dials', 'Tidy Ergonomics'],
              de: ['Echte Drehregler', 'Klare Ergonomie'],
              ru: ['Физ. крутилки', 'Понятная эргономика']
            }
          },
          visibilityManeuverability: {
            score: 8.2,
            badges: {
              en: ['10.6 m Turning', '3.97 m Length'],
              de: ['10,6 m Wendekreis', '3,97 m Länge'],
              ru: ['Разворот 10,6 м', 'Длина 3,97 м']
            }
          },
          safetyProtection: {
            score: 7.6,
            badges: {
              en: ['5★ Euro NCAP', '6 Airbags + ESP'],
              de: ['5★ Euro NCAP', '6 Airbags + ESP'],
              ru: ['5★ Euro NCAP', '6 подушек + ESP']
            }
          },
          passengerSpaceErgonomics: {
            score: 6.5,
            badges: {
              en: ['2,470 mm Wheelbase', '2× ISOFIX'],
              de: ['2.470 mm Radstand', '2× ISOFIX'],
              ru: ['База 2 470 мм', '2× ISOFIX']
            }
          },
          interiorBootSpace: {
            score: 5.1,
            badges: {
              en: ['280 L / 952 L', 'Split-Fold Bench'],
              de: ['280 L / 952 L', 'Umklappbare Bank'],
              ru: ['280 л / 952 л', 'Складной диван']
            }
          },
          payloadTowing: {
            score: 6.6,
            badges: {
              en: ['1,100 kg Braked', '490 kg Payload'],
              de: ['1.100 kg Zuglast', '490 kg Zuladung'],
              ru: ['Прицеп 1,100 kg', 'Нагрузка 490 kg']
            }
          },
          accelerationOvertaking: {
            score: 6.5,
            badges: {
              en: ['9.3 s 0–100', '196 km/h Top'],
              de: ['9,3 s 0–100', '196 km/h Spitze'],
              ru: ['9,3 s до 100', 'Макс. 196 km/h']
            }
          },
          midRangeTorquePassing: {
            score: 5.5,
            badges: {
              en: ['175 Nm @ 1,400', 'Responsive · Smooth Turbo Pull'],
              de: ['175 Nm @ 1.400', 'Elastisch · Sauberer Turbo-Schub'],
              ru: ['175 Н·м @ 1 400', 'Бодрый · Ровная турбо-тяга']
            }
          },
          handlingAgility: {
            score: 7.2,
            badges: {
              en: ['Light PQ25 Chassis', 'Predictable FWD'],
              de: ['Leichtes PQ25', 'Sicheres FWD'],
              ru: ['Лёгкое шасси PQ25', 'Предсказуемый FWD']
            }
          },
          brakingPerformance: {
            score: 7.7,
            badges: {
              en: ['4× Discs · ~35.5 m', 'Stable Pedal'],
              de: ['4× Scheiben · ~35,5 m', 'Stabiles Pedal'],
              ru: ['4× диски · ~35,5 m', 'Ровная педаль']
            }
          },
          efficiencyFuel: {
            score: 8,
            badges: {
              en: ['5.2–6.0 L/100km', '45 L Tank'],
              de: ['5,2–6,0 L/100km', '45 L Tank'],
              ru: ['5,2–6,0 л/100 км', 'Бак 45 л']
            }
          },
          taxInsuranceNorm: {
            score: 8.6,
            badges: {
              en: ['Euro 6', 'Low Polo Tax'],
              de: ['Euro 6 Petrol', 'Günstige Steuer'],
              ru: ['Euro 6 (Бенз)', 'Низкий налог']
            }
          },
          maintenanceRepairCosts: {
            score: 8.3,
            badges: {
              en: ['Cheap VW Parts', '180–210k Belt'],
              de: ['Günstige VW-Teile', '180–210 Tkm Riemen'],
              ru: ['Доступные запчасти', 'Ремень 180–210 тыс.']
            },
            repairGuide: {
              routine: [
                {
                  when: {
                    en: '180,000–210,000 km / 10 yrs',
                    de: '180.000–210.000 km / 10 Jahre',
                    ru: '180–210 тыс. км / 10 лет'
                  },
                  action: {
                    en: 'Timing belt kit, tensioner & water pump',
                    de: 'Zahnriemen-Satz inkl. Spannrolle & Wasserpumpe',
                    ru: 'Комплект ремня ГРМ, натяжитель и помпа'
                  },
                  cost: '€580–€900'
                },
                {
                  when: {
                    en: '60,000 km / 4 yrs',
                    de: '60.000 km / 4 Jahre',
                    ru: '60 000 км / 4 года'
                  },
                  action: {
                    en: 'Spark plugs & intake air filter service',
                    de: 'Zündkerzen & Luftfilter-Service',
                    ru: 'Свечи зажигания и воздушный фильтр'
                  },
                  cost: '€150–€240'
                }
              ],
              critical: [
                {
                  when: {
                    en: '90,000–140,000 km',
                    de: '90.000–140.000 km',
                    ru: '90–140 тыс. км'
                  },
                  action: {
                    en: 'Plastic water-pump / thermostat housing seepage',
                    de: 'Undichtes Kunststoff-Wasserpumpen- / Thermostatmodul',
                    ru: 'Подтекание пластикового модуля помпы и термостата'
                  },
                  cost: '€450–€740',
                  risk: {
                    en: 'Slow coolant loss causing head overheating',
                    de: 'Schleichender Kühlmittelverlust & Überhitzung',
                    ru: 'Потеря антифриза и перегрев ГБЦ'
                  },
                  damage: '€1,600–€2,900'
                },
                {
                  when: {
                    en: '90,000–150,000 km',
                    de: '90.000–150.000 km',
                    ru: '90–150 тыс. км'
                  },
                  action: {
                    en: 'Front wishbone rear bushes & door-lock microswitches',
                    de: 'Hintere Querlenkerbuchsen & Türschloss-Mikroschalter',
                    ru: 'Сайлентблоки рычагов и микропереключатели замков'
                  },
                  cost: '€280–€520',
                  risk: {
                    en: 'Uneven tyre wear & central-locking faults',
                    de: 'Ungleicher Reifenabrieb & ZV-Ausfälle',
                    ru: 'Износ шин и сбои центрального замка'
                  },
                  damage: '€750–€1,300'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.6,
            badges: {
              en: ['Strong Polo Demand', 'Easy Resale'],
              de: ['Hohe Polo-Nachfrage', 'Schneller Verkauf'],
              ru: ['Высокий спрос', 'Быстрая продажа']
            }
          }
        }
      },
      {
        id: '1.4-tsi-150-act',
        engineRef: 'vag-1.4-tsi-150-cod',
        defaultGearboxId: '6-mt',
        gearboxes: [
          {
            id: '6-mt',
            isDefault: true
          },
          {
            id: '7-dsg',
            estUsedPrice: '€11,200',
            specOverrides: {
              sprint0100: '7.8 s',
              topSpeed: '220 km/h',
              realWorldFuel: '5.7–6.5 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 7.8,
                badges: {
                  en: ['7.8 s 0–100 (DSG)'],
                  de: ['7,8 s 0–100 (DSG)'],
                  ru: ['7,8 s до 100 (DSG)']
                }
              },
              efficiencyFuel: {
                score: 7.5,
                badges: {
                  en: ['5.7–6.5 L/100km (DSG)'],
                  de: ['5,7–6,5 L/100km (DSG)'],
                  ru: ['5,7–6,5 л/100 км (DSG)']
                }
              }
            }
          }
        ],
        buyerFitGroup: 'turbo-petrol',
        dossierGroup: 'polo-6c-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 150,
        drivetrain: 'FWD',
        engineBadge: '1.4 TSI ACT BlueGT • 150 HP',
        engineSubLabel: {
          en: 'CZEA (04/2014–09/2017) • 6-MT / 7-DSG • 250 Nm',
          de: 'CZEA (04/2014–09/2017) • 6-Gang / 7-DSG • 250 Nm',
          ru: 'CZEA (04/2014–09/2017) • 6-МКПП / 7-DSG • 250 Н·м'
        },
        originalMsrp: {
          en: '€21,200 New',
          de: '21.200 € Neu',
          ru: '€21 200 новый'
        },
        estUsedPrice: '€10,400',
        perkLabel: {
          en: 'Cylinder Deactivation • 7.8 s • Non-GTI Flagship',
          de: 'Zylinderabschaltung • 7,8 s • Top Nicht-GTI',
          ru: 'Отключение цилиндров • 7,8 с • Топ не-GTI'
        },
        remarkablePositives: {
          en: [
            '7.8 s 0–100 and 220 km/h top speed',
            'ACT shuts 2 cylinders for 5.6–6.4 L/100km',
            'BlueGT gets 15 mm lowered sport chassis',
            'Cheaper insurance than full Polo GTI',
            'Rare, sought-after enthusiast sleeper'
          ],
          de: [
            '7,8 s auf 100 und 220 km/h Spitze',
            'ACT-Abschaltung spart auf 5,6–6,4 L/100km',
            'BlueGT mit 15 mm tieferem Sportfahrwerk',
            'Günstigere Versicherung als Polo GTI',
            'Gefragter, seltener Alltags-Sleeper'
          ],
          ru: [
            '7,8 с до 100 и максималка 220 км/ч',
            'ACT отключает 2 цилиндра (5,6–6,4 л/100 км)',
            'Sport-подвеска BlueGT ниже на 15 мм',
            'Дешевле по страховке, чем Polo GTI',
            'Редкий и ликвидный городской «слипер»'
          ]
        },
        notableNegatives: {
          en: [
            'Higher €10,400+ used price near GTI territory',
            'DQ200 dry 7-DSG is torque-limited at 250 Nm',
            'Firm 17" wheels transmit urban potholes',
            'ACT actuators & water pump add watchouts',
            'Check for prior tuning or hard track use'
          ],
          de: [
            'Mit 10.400 €+ nah am GTI-Gebrauchtpreis',
            'Trockenes DQ200 7-DSG am 250-Nm-Limit',
            '17-Zoll-Felgen geben Schlaglöcher straff weiter',
            'ACT-Steller & Wasserpumpe beachten',
            'Auf Chiptuning oder harte Nutzung prüfen'
          ],
          ru: [
            'Цена от €10 400 близка к Polo GTI',
            'Сухой 7-DSG DQ200 на пределе 250 Н·м',
            '17-дюймовые колёса жестковаты на ямах',
            'Проверить актуаторы ACT и помпу',
            'Исключить чип-тюнинг и жёсткий износ'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.4 TSI ACT (150) I4 Turbo',
            de: '1.4 TSI ACT (150) Reihenvierzylinder Turbo',
            ru: '1.4 TSI ACT (150) R4 Турбо'
          },
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,200 kg',
          payloadRoof: '485 kg · 75 kg Roof',
          sprint0100: '7.8 s',
          topSpeed: '220 km/h',
          realWorldFuel: '5.6–6.4 L/100km',
          tankRange: '45 L (~750 km)',
          euroNorm: 'Euro 6 (Petrol)',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.1,
            badges: {
              en: ['MQ250 6-MT', 'FWD Layout'],
              de: ['MQ250 6-Gang', 'FWD Antrieb'],
              ru: ['MQ250 6-МКПП', 'Привод FWD']
            }
          },
          buildQualityRust: {
            score: 7.8,
            badges: {
              en: ['Galvanized PQ25', '12-Yr Rust Warranty'],
              de: ['Verzinktes PQ25', '12 J. Rostgarantie'],
              ru: ['Оцинкованный PQ25', 'Гарантия 12 лет']
            }
          },
          electronicsReliability: {
            score: 7.7,
            badges: {
              en: ['Simple PQ25 Bus', 'Check Door Locks'],
              de: ['Solide Elektrik', 'Türschlösser prüfen'],
              ru: ['Простая электрика', 'Проверить замки']
            }
          },
          rideNoiseComfort: {
            score: 6.4,
            badges: {
              en: ['~70 dB @ 130 km/h', 'City-Tuned Ride'],
              de: ['~70 dB bei 130 km/h', 'Stadt-Komfort'],
              ru: ['~70 дБ при 130 км/ч', 'Городская настройка']
            }
          },
          interiorQualityFeatures: {
            score: 7.5,
            badges: {
              en: ['Physical Dials', 'Tidy Ergonomics'],
              de: ['Echte Drehregler', 'Klare Ergonomie'],
              ru: ['Физ. крутилки', 'Понятная эргономика']
            }
          },
          visibilityManeuverability: {
            score: 8.2,
            badges: {
              en: ['10.6 m Turning', '3.97 m Length'],
              de: ['10,6 m Wendekreis', '3,97 m Länge'],
              ru: ['Разворот 10,6 м', 'Длина 3,97 м']
            }
          },
          safetyProtection: {
            score: 7.6,
            badges: {
              en: ['5★ Euro NCAP', '6 Airbags + ESP'],
              de: ['5★ Euro NCAP', '6 Airbags + ESP'],
              ru: ['5★ Euro NCAP', '6 подушек + ESP']
            }
          },
          passengerSpaceErgonomics: {
            score: 6.5,
            badges: {
              en: ['2,470 mm Wheelbase', '2× ISOFIX'],
              de: ['2.470 mm Radstand', '2× ISOFIX'],
              ru: ['База 2 470 мм', '2× ISOFIX']
            }
          },
          interiorBootSpace: {
            score: 5.1,
            badges: {
              en: ['280 L / 952 L', 'Split-Fold Bench'],
              de: ['280 L / 952 L', 'Umklappbare Bank'],
              ru: ['280 л / 952 л', 'Складной диван']
            }
          },
          payloadTowing: {
            score: 6.8,
            badges: {
              en: ['1,200 kg Braked', '485 kg Payload'],
              de: ['1.200 kg Zuglast', '485 kg Zuladung'],
              ru: ['Прицеп 1,200 kg', 'Нагрузка 485 kg']
            }
          },
          accelerationOvertaking: {
            score: 7.8,
            badges: {
              en: ['7.8 s 0–100', '220 km/h Top'],
              de: ['7,8 s 0–100', '220 km/h Spitze'],
              ru: ['7,8 s до 100', 'Макс. 220 km/h']
            }
          },
          handlingAgility: {
            score: 7.8,
            badges: {
              en: ['Light PQ25 Chassis', 'Predictable FWD'],
              de: ['Leichtes PQ25', 'Sicheres FWD'],
              ru: ['Лёгкое шасси PQ25', 'Предсказуемый FWD']
            }
          },
          brakingPerformance: {
            score: 7.7,
            badges: {
              en: ['4× Discs · ~34.9 m', 'Stable Pedal'],
              de: ['4× Scheiben · ~34,9 m', 'Stabiles Pedal'],
              ru: ['4× диски · ~34,9 m', 'Ровная педаль']
            }
          },
          efficiencyFuel: {
            score: 7.6,
            badges: {
              en: ['5.6–6.4 L/100km', '45 L Tank'],
              de: ['5,6–6,4 L/100km', '45 L Tank'],
              ru: ['5,6–6,4 л/100 км', 'Бак 45 л']
            }
          },
          taxInsuranceNorm: {
            score: 7.8,
            badges: {
              en: ['Euro 6', 'Low Polo Tax'],
              de: ['Euro 6 Petrol', 'Günstige Steuer'],
              ru: ['Euro 6 (Бенз)', 'Низкий налог']
            }
          },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: {
              en: ['Cheap VW Parts', '180–210k Belt'],
              de: ['Günstige VW-Teile', '180–210 Tkm Riemen'],
              ru: ['Доступные запчасти', 'Ремень 180–210 тыс.']
            },
            repairGuide: {
              routine: [
                {
                  when: {
                    en: '180,000–210,000 km / 10 yrs',
                    de: '180.000–210.000 km / 10 Jahre',
                    ru: '180–210 тыс. км / 10 лет'
                  },
                  action: {
                    en: 'Timing belt kit, tensioner & water pump',
                    de: 'Zahnriemen-Satz inkl. Spannrolle & Wasserpumpe',
                    ru: 'Комплект ремня ГРМ, натяжитель и помпа'
                  },
                  cost: '€580–€900'
                },
                {
                  when: {
                    en: '60,000 km / 4 yrs',
                    de: '60.000 km / 4 Jahre',
                    ru: '60 000 км / 4 года'
                  },
                  action: {
                    en: 'Spark plugs & intake air filter service',
                    de: 'Zündkerzen & Luftfilter-Service',
                    ru: 'Свечи зажигания и воздушный фильтр'
                  },
                  cost: '€150–€240'
                }
              ],
              critical: [
                {
                  when: {
                    en: '90,000–140,000 km',
                    de: '90.000–140.000 km',
                    ru: '90–140 тыс. км'
                  },
                  action: {
                    en: 'Plastic water-pump / thermostat housing seepage',
                    de: 'Undichtes Kunststoff-Wasserpumpen- / Thermostatmodul',
                    ru: 'Подтекание пластикового модуля помпы и термостата'
                  },
                  cost: '€450–€740',
                  risk: {
                    en: 'Slow coolant loss causing head overheating',
                    de: 'Schleichender Kühlmittelverlust & Überhitzung',
                    ru: 'Потеря антифриза и перегрев ГБЦ'
                  },
                  damage: '€1,600–€2,900'
                },
                {
                  when: {
                    en: '90,000–150,000 km',
                    de: '90.000–150.000 km',
                    ru: '90–150 тыс. км'
                  },
                  action: {
                    en: 'Front wishbone rear bushes & door-lock microswitches',
                    de: 'Hintere Querlenkerbuchsen & Türschloss-Mikroschalter',
                    ru: 'Сайлентблоки рычагов и микропереключатели замков'
                  },
                  cost: '€280–€520',
                  risk: {
                    en: 'Uneven tyre wear & central-locking faults',
                    de: 'Ungleicher Reifenabrieb & ZV-Ausfälle',
                    ru: 'Износ шин и сбои центрального замка'
                  },
                  damage: '€750–€1,300'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.6,
            badges: {
              en: ['Strong Polo Demand', 'Easy Resale'],
              de: ['Hohe Polo-Nachfrage', 'Schneller Verkauf'],
              ru: ['Высокий спрос', 'Быстрая продажа']
            }
          }
        }
      },
      {
        id: '1.2-tdi-75',
        defaultGearboxId: '5-mt',
        gearboxes: [
          {
            id: '5-mt',
            isDefault: true
          }
        ],
        buyerFitGroup: 'diesel-cr',
        dossierGroup: 'polo-6r-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 75,
        drivetrain: 'FWD',
        engineBadge: '1.2 TDI BlueMotion • 75 HP',
        engineSubLabel: {
          en: 'CFWA (10/2009–03/2014) • 5-MT • 180 Nm',
          de: 'CFWA (10/2009–03/2014) • 5-Gang • 180 Nm',
          ru: 'CFWA (10/2009–03/2014) • 5-МКПП • 180 Н·м'
        },
        originalMsrp: {
          en: '€16,800 New',
          de: '16.800 € Neu',
          ru: '€16 800 новый'
        },
        estUsedPrice: '€4,800',
        perkLabel: {
          en: '3.9–4.5 L/100km • ~1,070 km Tank Range',
          de: '3,9–4,5 L/100km • ~1.070 km Reichweite',
          ru: '3,9–4,5 л/100 км • Запас хода ~1 070 км'
        },
        remarkablePositives: {
          en: [
            '3.9–4.5 L/100km hyper-frugal real economy',
            '~1,070 km range from a tiny 45 L tank',
            'Low annual tax and simple 5-MT gearbox',
            'Long 210,000 km timing belt interval',
            'Cheap commuter entry price under €5,000'
          ],
          de: [
            'Extrem sparsame 3,9–4,5 L/100km im Alltag',
            '~1.070 km Reichweite aus 45-Liter-Tank',
            'Niedrige Steuer & robustes 5-Gang-Getriebe',
            'Langes 210.000-km-Zahnriemenintervall',
            'Günstiger Pendler-Einstieg unter 5.000 €'
          ],
          ru: [
            'Рекордно низкие 3,9–4,5 л/100 км',
            'Запас хода ~1 070 км на баке 45 л',
            'Низкий налог и простая 5-МКПП',
            'Интервал ремня ГРМ 210 тыс. км',
            'Доступная цена входа до €5 000'
          ]
        },
        notableNegatives: {
          en: [
            '13.9 s sprint & coarse 3-cyl diesel clatter',
            'EGR cooler & piezo injectors fail expensively',
            'Euro 5 diesel faces city low-emission bans',
            'Short trips quickly clog DPF filter',
            'Long gearing feels sluggish below 1,500 rpm'
          ],
          de: [
            '13,9 s Sprint & rauer Dreizylinder-Dieselklang',
            'AGR-Kühler & Injektoren teuer im Defektfall',
            'Euro-5-Diesel von Fahrverboten betroffen',
            'Kurzstrecke setzt DPF schnell zu',
            'Lange Übersetzung wirkt unter 1.500 U/min träge'
          ],
          ru: [
            '13,9 с до 100 и шумный 3-цил. дизель',
            'Дорогие в замене EGR и форсунки',
            'Euro 5 ограничен в ряде экозон Европы',
            'Короткие поездки быстро забивают DPF',
            'Длинные передачи вялые ниже 1 500 об/мин'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.2 TDI (75) I3 Diesel',
            de: '1.2 TDI (75) Dreizylinder-Diesel',
            ru: '1.2 TDI (75) R3 Дизель'
          },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '1,000 kg',
          payloadRoof: '465 kg · 75 kg Roof',
          sprint0100: '13.9 s',
          topSpeed: '173 km/h',
          peakTorque: '180 Nm @ 2,000 rpm',
          passingPunch: {
            en: 'Frugal Cruise · Plan Overtakes',
            de: 'Sparsam · Überholen planen',
            ru: 'Экономичный · Обгон с запасом'
          },
          realWorldFuel: '3.9–4.5 L/100km',
          tankRange: '45 L (~1,070 km)',
          euroNorm: 'Euro 5 (Diesel)',
          taxInsurance: '@tierLow',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 6.2,
            badges: {
              en: ['CFWA 3-Cyl', '210k Belt'],
              de: ['CFWA 3-Zyl.', '210 Tkm Riemen'],
              ru: ['Мотор CFWA', 'Ремень 210 тыс.']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.2 TDI (75) I3 Common-Rail Diesel',
                      de: '1.2 TDI (75) Dreizylinder-Turbodiesel',
                      ru: '1.2 TDI (75) R3 Турбодизель'
                    }
                  },
                  {
                    k: 'engineCode',
                    v: 'CFWA'
                  },
                  {
                    k: 'displacement',
                    v: '1,199 cc · I3 Diesel'
                  },
                  {
                    k: 'output',
                    v: {
                      en: '55 kW (75 HP)',
                      de: '55 kW (75 PS)',
                      ru: '55 кВт (75 л.с.)'
                    }
                  }
                ],
                note: {
                  en: 'Built purely for record fuel economy; rough sound and sensitive EGR/injectors.',
                  de: 'Kompromisslos auf Verbrauch getrimmt; rauer Lauf und sensible AGR/Injektoren.',
                  ru: 'Создан ради минимального расхода; шумноват, требует контроля EGR и форсунок.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Record-Economy Commuter Diesel — Strictly for Long Distances',
                strengths: [
                  'Sub-4.5 L/100km consumption delivers huge motorway range.',
                  'Simple 5-speed manual avoids DSG repair bills.'
                ],
                watchouts: [
                  'EGR valve/cooler failures and piezo injector knocking are common past 140k km.',
                  'Euro 5 diesel restrictions apply in some European low-emission zones.'
                ],
                beforeYouBuy: [
                  'Check cold idle for smooth running with no injector knock or white smoke.',
                  'Ask for proof of EGR cooler replacement and regular highway DPF regens.',
                  'Verify timing belt age and mileage before buying high-km fleet cars.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45,000 km / 1–3 yrs',
                    action: 'Annual oil service (15,000 km max) & fuel filter',
                    cost: '€180–€260',
                    ifIgnored: 'Oil dilution & turbo oil-line varnish',
                    damageCost: '€900+'
                  },
                  {
                    tier: 'yellow',
                    km: '45,000–90,000 km / 3–6 yrs',
                    action: 'Glow plugs, thermostat check & brake fluid',
                    cost: '€230–€360',
                    ifIgnored: 'Cold-start smoke & blocked DPF regen',
                    damageCost: '€750–€1,400'
                  },
                  {
                    tier: 'orange',
                    km: '90,000–135,000 km / 6–9 yrs',
                    action: 'EGR cooler / valve cleaning & boost hose check',
                    cost: '€480–€880',
                    ifIgnored: 'Limp mode & soot blockage',
                    damageCost: '€1,500–€2,400'
                  },
                  {
                    tier: 'orange',
                    km: '135,000–180,000 km / 9–12 yrs',
                    action: 'Clutch / dual-mass flywheel & wishbone bushes',
                    cost: '€780–€1,380',
                    ifIgnored: 'Gearbox input bearing wear',
                    damageCost: '€1,800+'
                  },
                  {
                    tier: 'orange',
                    km: '180,000–215,000 km / 11–14 yrs',
                    action: 'Timing belt kit, water pump & tensioner',
                    cost: '€640–€960',
                    ifIgnored: 'Belt failure bends valves',
                    damageCost: '€2,900–€4,600'
                  },
                  {
                    tier: 'red',
                    km: '215,000–250,000+ km / 13–16 yrs',
                    action: 'DPF cleaning/replacement & injector seal check',
                    cost: '€680–€1,450',
                    ifIgnored: 'Fuel dilution ruins main bearings',
                    damageCost: '€2,500–€4,200'
                  }
                ]
              },
              de: {
                headline: 'Sparweltmeister-Diesel — Ausschließlich für echte Langstrecken',
                strengths: [
                  'Unter 4,5 L/100km Realverbrauch für enorme Reichweiten.',
                  'Robustes 5-Gang-Schaltgetriebe ohne DSG-Risiko.'
                ],
                watchouts: [
                  'AGR-Kühler und Piezo-Injektoren ab ca. 140 Tkm als Kostenrisiko.',
                  'Euro-5-Diesel in einzelnen Umweltzonen eingeschränkt.'
                ],
                beforeYouBuy: [
                  'Kaltstart auf ruhigen Lauf ohne Injektor-Nageln oder weißen Rauch prüfen.',
                  'Nach bereits getauschtem AGR-Kühler und Langstreckennutzung fragen.',
                  'Zahnriemen-Alter bei ehemaligen Flottenwagen genau belegen lassen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45.000 km / 1–3 J.',
                    action: 'Jährlicher Ölwechsel (max. 15 Tkm) & Kraftstofffilter',
                    cost: '180–260 €',
                    ifIgnored: 'Ölverdünnung & verkokte Turboleitung',
                    damageCost: '900 €+'
                  },
                  {
                    tier: 'yellow',
                    km: '45.000–90.000 km / 3–6 J.',
                    action: 'Glühkerzen, Thermostat & Bremsflüssigkeit',
                    cost: '230–360 €',
                    ifIgnored: 'Startrauch & gestörte DPF-Regeneration',
                    damageCost: '750–1.400 €'
                  },
                  {
                    tier: 'orange',
                    km: '90.000–135.000 km / 6–9 J.',
                    action: 'AGR-Kühler/-Ventil reinigen & Ladeluftschläuche',
                    cost: '480–880 €',
                    ifIgnored: 'Notlauf & starke Verrußung',
                    damageCost: '1.500–2.400 €'
                  },
                  {
                    tier: 'orange',
                    km: '135.000–180.000 km / 9–12 J.',
                    action: 'Kupplung / ZMS & Querlenkerbuchsen',
                    cost: '780–1.380 €',
                    ifIgnored: 'Lagerschaden am Getriebe',
                    damageCost: '1.800 €+'
                  },
                  {
                    tier: 'orange',
                    km: '180.000–215.000 km / 11–14 J.',
                    action: 'Zahnriemen-Satz inkl. Wasserpumpe & Spanner',
                    cost: '640–960 €',
                    ifIgnored: 'Riemenriss / Motorschaden',
                    damageCost: '2.900–4.600 €'
                  },
                  {
                    tier: 'red',
                    km: '215.000–250.000+ km / 13–16 J.',
                    action: 'DPF-Reinigung/-Tausch & Injektor-Dichtungen',
                    cost: '680–1.450 €',
                    ifIgnored: 'Ölverdünnung schädigt Kurbelwellenlager',
                    damageCost: '2.500–4.200 €'
                  }
                ]
              },
              ru: {
                headline: 'Рекордно экономичный дизель — только для длинных трассовых пробегов',
                strengths: [
                  'Реальный расход до 4,5 л/100 км даёт огромный запас хода.',
                  'Простая 5-МКПП исключает дорогие ремонты робота DSG.'
                ],
                watchouts: [
                  'Отказы клапана EGR и пьезофорсунок часто встречаются после 140 тыс. км.',
                  'Эконорма Euro 5 ограничена в некоторых европейских городах.'
                ],
                beforeYouBuy: [
                  'Оцените холодный пуск — без стука форсунок и дыма.',
                  'Уточните историю замены EGR и трассовый режим эксплуатации DPF.',
                  'Проверьте возраст и пробег ремня ГРМ у бывших корпоративных авто.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45 тыс. км / 1–3 г.',
                    action: 'Ежегодная замена масла (до 15 тыс. км) и топливного фильтра',
                    cost: '€180–260',
                    ifIgnored: 'Разжижение масла и нагар в турбине',
                    damageCost: '€900+'
                  },
                  {
                    tier: 'yellow',
                    km: '45–90 тыс. км / 3–6 лет',
                    action: 'Свечи накала, термостат и тормозная жидкость',
                    cost: '€230–360',
                    ifIgnored: 'Дым при пуске и срыв прожига DPF',
                    damageCost: '€750–1 400'
                  },
                  {
                    tier: 'orange',
                    km: '90–135 тыс. км / 6–9 лет',
                    action: 'Чистка/замена клапана EGR и патрубков наддува',
                    cost: '€480–880',
                    ifIgnored: 'Аварийный режим и забитый впуск',
                    damageCost: '€1 500–2 400'
                  },
                  {
                    tier: 'orange',
                    km: '135–180 тыс. км / 9–12 лет',
                    action: 'Сцепление / двухмассовый маховик и сайлентблоки',
                    cost: '€780–1 380',
                    ifIgnored: 'Износ подшипника КПП',
                    damageCost: '€1 800+'
                  },
                  {
                    tier: 'orange',
                    km: '180–215 тыс. км / 11–14 лет',
                    action: 'Комплект ремня ГРМ, помпа и натяжитель',
                    cost: '€640–960',
                    ifIgnored: 'Обрыв ремня и загиб клапанов',
                    damageCost: '€2 900–4 600'
                  },
                  {
                    tier: 'red',
                    km: '215–250+ тыс. км / 13–16 лет',
                    action: 'Промывка/замена DPF и проверка форсунок',
                    cost: '€680–1 450',
                    ifIgnored: 'Топливо в масле губит вкладыши',
                    damageCost: '€2 500–4 200'
                  }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 8.1,
            badges: {
              en: ['MQ200 5-MT', 'FWD Layout'],
              de: ['MQ200 5-Gang', 'FWD Antrieb'],
              ru: ['MQ200 5-МКПП', 'Привод FWD']
            }
          },
          buildQualityRust: {
            score: 7.8,
            badges: {
              en: ['Galvanized PQ25', '12-Yr Rust Warranty'],
              de: ['Verzinktes PQ25', '12 J. Rostgarantie'],
              ru: ['Оцинкованный PQ25', 'Гарантия 12 лет']
            }
          },
          electronicsReliability: {
            score: 7.6,
            badges: {
              en: ['Simple PQ25 Bus', 'Check Door Locks'],
              de: ['Solide Elektrik', 'Türschlösser prüfen'],
              ru: ['Простая электрика', 'Проверить замки']
            }
          },
          rideNoiseComfort: {
            score: 6.6,
            badges: {
              en: ['~70 dB @ 130 km/h', 'City-Tuned Ride'],
              de: ['~70 dB bei 130 km/h', 'Stadt-Komfort'],
              ru: ['~70 дБ при 130 км/ч', 'Городская настройка']
            }
          },
          interiorQualityFeatures: {
            score: 6.9,
            badges: {
              en: ['Physical Dials', 'Tidy Ergonomics'],
              de: ['Echte Drehregler', 'Klare Ergonomie'],
              ru: ['Физ. крутилки', 'Понятная эргономика']
            }
          },
          visibilityManeuverability: {
            score: 8.2,
            badges: {
              en: ['10.6 m Turning', '3.97 m Length'],
              de: ['10,6 m Wendekreis', '3,97 m Länge'],
              ru: ['Разворот 10,6 м', 'Длина 3,97 м']
            }
          },
          safetyProtection: {
            score: 7.6,
            badges: {
              en: ['5★ Euro NCAP', '6 Airbags + ESP'],
              de: ['5★ Euro NCAP', '6 Airbags + ESP'],
              ru: ['5★ Euro NCAP', '6 подушек + ESP']
            }
          },
          passengerSpaceErgonomics: {
            score: 6.5,
            badges: {
              en: ['2,470 mm Wheelbase', '2× ISOFIX'],
              de: ['2.470 mm Radstand', '2× ISOFIX'],
              ru: ['База 2 470 мм', '2× ISOFIX']
            }
          },
          interiorBootSpace: {
            score: 5.1,
            badges: {
              en: ['280 L / 952 L', 'Split-Fold Bench'],
              de: ['280 L / 952 L', 'Umklappbare Bank'],
              ru: ['280 л / 952 л', 'Складной диван']
            }
          },
          payloadTowing: {
            score: 6.2,
            badges: {
              en: ['1,000 kg Braked', '465 kg Payload'],
              de: ['1.000 kg Zuglast', '465 kg Zuladung'],
              ru: ['Прицеп 1,000 kg', 'Нагрузка 465 kg']
            }
          },
          accelerationOvertaking: {
            score: 3.3,
            badges: {
              en: ['13.9 s 0–100', '173 km/h Top'],
              de: ['13,9 s 0–100', '173 km/h Spitze'],
              ru: ['13,9 s до 100', 'Макс. 173 km/h']
            }
          },
          midRangeTorquePassing: {
            score: 5.6,
            badges: {
              en: ['180 Nm @ 2,000', 'Frugal Cruise · Plan Overtakes'],
              de: ['180 Nm @ 2.000', 'Sparsam · Überholen planen'],
              ru: ['180 Н·м @ 2 000', 'Экономичный · Обгон с запасом']
            }
          },
          handlingAgility: {
            score: 6.9,
            badges: {
              en: ['Light PQ25 Chassis', 'Predictable FWD'],
              de: ['Leichtes PQ25', 'Sicheres FWD'],
              ru: ['Лёгкое шасси PQ25', 'Предсказуемый FWD']
            }
          },
          brakingPerformance: {
            score: 7.7,
            badges: {
              en: ['4× Discs · ~36.6 m', 'Stable Pedal'],
              de: ['4× Scheiben · ~36,6 m', 'Stabiles Pedal'],
              ru: ['4× диски · ~36,6 m', 'Ровная педаль']
            }
          },
          efficiencyFuel: {
            score: 9.4,
            badges: {
              en: ['3.9–4.5 L/100km', '45 L Tank'],
              de: ['3,9–4,5 L/100km', '45 L Tank'],
              ru: ['3,9–4,5 л/100 км', 'Бак 45 л']
            }
          },
          taxInsuranceNorm: {
            score: 8.6,
            badges: {
              en: ['Euro 5', 'Low Polo Tax'],
              de: ['Euro 5 Diesel', 'Günstige Steuer'],
              ru: ['Euro 5 (Диз.)', 'Низкий налог']
            }
          },
          maintenanceRepairCosts: {
            score: 6.7,
            badges: {
              en: ['Cheap VW Parts', '180–210k Belt'],
              de: ['Günstige VW-Teile', '180–210 Tkm Riemen'],
              ru: ['Доступные запчасти', 'Ремень 180–210 тыс.']
            },
            repairGuide: {
              routine: [
                {
                  when: {
                    en: '180,000–210,000 km / 10 yrs',
                    de: '180.000–210.000 km / 10 Jahre',
                    ru: '180–210 тыс. км / 10 лет'
                  },
                  action: {
                    en: 'Timing belt kit, tensioner & water pump',
                    de: 'Zahnriemen-Satz inkl. Spannrolle & Wasserpumpe',
                    ru: 'Комплект ремня ГРМ, натяжитель и помпа'
                  },
                  cost: '€640–€960'
                },
                {
                  when: {
                    en: '60,000 km / 4 yrs',
                    de: '60.000 km / 4 Jahre',
                    ru: '60 000 км / 4 года'
                  },
                  action: {
                    en: 'Fuel filter & glow-plug inspection',
                    de: 'Kraftstofffilter & Glühkerzen-Prüfung',
                    ru: 'Топливный фильтр и проверка свечей накала'
                  },
                  cost: '€160–€260'
                }
              ],
              critical: [
                {
                  when: {
                    en: '100,000–160,000 km',
                    de: '100.000–160.000 km',
                    ru: '100–160 тыс. км'
                  },
                  action: {
                    en: 'EGR cooler / valve fouling & leaks',
                    de: 'AGR-Kühler / AGR-Ventil verkokt oder undicht',
                    ru: 'Загрязнение или течь охладителя EGR'
                  },
                  cost: '€520–€950',
                  risk: {
                    en: 'Limp mode, coolant loss & failed emissions',
                    de: 'Notlauf, Kühlmittelverlust & AU-Mangel',
                    ru: 'Аварийный режим, потеря антифриза и отказ ТО'
                  },
                  damage: '€1,400–€2,400'
                },
                {
                  when: {
                    en: '150,000–210,000 km',
                    de: '150.000–210.000 km',
                    ru: '150–210 тыс. км'
                  },
                  action: {
                    en: 'DPF ash loading & injector seal wear',
                    de: 'DPF-Aschebeladung & Injektor-Dichtungen',
                    ru: 'Заполнение сажевого фильтра и кольца форсунок'
                  },
                  cost: '€650–€1,350',
                  risk: {
                    en: 'Frequent regenerations & oil dilution',
                    de: 'Häufige Regeneration & Ölverdünnung',
                    ru: 'Частые прожиги и попадание топлива в масло'
                  },
                  damage: '€2,000–€3,800'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.6,
            badges: {
              en: ['Strong Polo Demand', 'Easy Resale'],
              de: ['Hohe Polo-Nachfrage', 'Schneller Verkauf'],
              ru: ['Высокий спрос', 'Быстрая продажа']
            }
          }
        }
      },
      {
        id: '1.6-tdi-90',
        engineRef: 'vag-1.6-tdi-ea189-90',
        defaultGearboxId: '5-mt',
        gearboxes: [
          {
            id: '5-mt',
            isDefault: true
          },
          {
            id: '7-dsg',
            estUsedPrice: '€5,900',
            specOverrides: {
              sprint0100: '11.5 s',
              topSpeed: '180 km/h',
              realWorldFuel: '4.4–5.0 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 4.9,
                badges: {
                  en: ['11.5 s 0–100 (DSG)'],
                  de: ['11,5 s 0–100 (DSG)'],
                  ru: ['11,5 s до 100 (DSG)']
                }
              },
              efficiencyFuel: {
                score: 8.9,
                badges: {
                  en: ['4.4–5.0 L/100km (DSG)'],
                  de: ['4,4–5,0 L/100km (DSG)'],
                  ru: ['4,4–5,0 л/100 км (DSG)']
                }
              }
            }
          }
        ],
        buyerFitGroup: 'diesel-cr',
        dossierGroup: 'polo-6r-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 90,
        drivetrain: 'FWD',
        engineBadge: '1.6 TDI (90) • 90 HP',
        engineSubLabel: {
          en: 'CAYB (06/2009–03/2014) • 5-MT / 7-DSG • 230 Nm',
          de: 'CAYB (06/2009–03/2014) • 5-Gang / 7-DSG • 230 Nm',
          ru: 'CAYB (06/2009–03/2014) • 5-МКПП / 7-DSG • 230 Н·м'
        },
        originalMsrp: {
          en: '€18,200 New',
          de: '18.200 € Neu',
          ru: '€18 200 новый'
        },
        estUsedPrice: '€5,200',
        perkLabel: {
          en: '230 Nm Highway Torque • 4.2–4.8 L/100km',
          de: '230 Nm Durchzug • 4,2–4,8 L/100km',
          ru: '230 Н·м для трассы • 4,2–4,8 л/100 км'
        },
        remarkablePositives: {
          en: [
            '4-cyl refinement beats 1.2/1.4 TDI clatter',
            '230 Nm pulls easily at motorway speeds',
            '4.2–4.8 L/100km (~1,000 km range)',
            '1,200 kg braked towing capacity',
            'Durable belt-driven EA189 bottom end'
          ],
          de: [
            '4-Zyl. deutlich ruhiger als 1.2/1.4 TDI',
            '230 Nm ziehen souverän auf der Autobahn',
            '4,2–4,8 L/100km (~1.000 km Reichweite)',
            '1.200 kg gebremste Anhängelast',
            'Robuster EA189-Rumpf mit Zahnriemen'
          ],
          ru: [
            '4 цилиндра тише и мягче 1.2/1.4 TDI',
            '230 Н·м уверенно тянут на трассе',
            'Расход 4,2–4,8 л/100 км (~1 000 км)',
            'Буксировка прицепа до 1 200 кг',
            'Крепкий ременной низ мотора EA189'
          ]
        },
        notableNegatives: {
          en: [
            'EA189 EGR cooler & piezo injectors costly',
            'Euro 5 diesel faces urban zone bans',
            'Optional DQ200 7-DSG adds clutch risk',
            'Short city commutes clog DPF quickly',
            'Check emission-update service paperwork'
          ],
          de: [
            'EA189-AGR-Kühler & Injektoren sind teuer',
            'Euro-5-Diesel in Umweltzonen eingeschränkt',
            'Optionales DQ200 7-DSG erhöht Risiko',
            'Kurzstrecken verstopfen den DPF schnell',
            'Software-/Abgasupdate-Historie prüfen'
          ],
          ru: [
            'Дорогие охладитель EGR и пьезофорсунки',
            'Euro 5 ограничен в ряде экозон',
            'Опциональный DQ200 повышает риск ремонта',
            'Короткие поездки забивают сажевый DPF',
            'Проверить историю дилерских обновлений'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.6 TDI (90) I4 Diesel (EA189)',
            de: '1.6 TDI (90) Reihenvierzylinder Diesel',
            ru: '1.6 TDI (90) R4 Дизель (EA189)'
          },
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '1,200 kg',
          payloadRoof: '490 kg · 75 kg Roof',
          sprint0100: '11.5 s',
          topSpeed: '180 km/h',
          realWorldFuel: '4.2–4.8 L/100km',
          tankRange: '45 L (~1,000 km)',
          euroNorm: 'Euro 5 (Diesel)',
          taxInsurance: '@tierLow',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.1,
            badges: {
              en: ['MQ200 5-MT', 'FWD Layout'],
              de: ['MQ200 5-Gang', 'FWD Antrieb'],
              ru: ['MQ200 5-МКПП', 'Привод FWD']
            }
          },
          buildQualityRust: {
            score: 7.8,
            badges: {
              en: ['Galvanized PQ25', '12-Yr Rust Warranty'],
              de: ['Verzinktes PQ25', '12 J. Rostgarantie'],
              ru: ['Оцинкованный PQ25', 'Гарантия 12 лет']
            }
          },
          electronicsReliability: {
            score: 7.6,
            badges: {
              en: ['Simple PQ25 Bus', 'Check Door Locks'],
              de: ['Solide Elektrik', 'Türschlösser prüfen'],
              ru: ['Простая электрика', 'Проверить замки']
            }
          },
          rideNoiseComfort: {
            score: 6.9,
            badges: {
              en: ['~70 dB @ 130 km/h', 'City-Tuned Ride'],
              de: ['~70 dB bei 130 km/h', 'Stadt-Komfort'],
              ru: ['~70 дБ при 130 км/ч', 'Городская настройка']
            }
          },
          interiorQualityFeatures: {
            score: 7,
            badges: {
              en: ['Physical Dials', 'Tidy Ergonomics'],
              de: ['Echte Drehregler', 'Klare Ergonomie'],
              ru: ['Физ. крутилки', 'Понятная эргономика']
            }
          },
          visibilityManeuverability: {
            score: 8.2,
            badges: {
              en: ['10.6 m Turning', '3.97 m Length'],
              de: ['10,6 m Wendekreis', '3,97 m Länge'],
              ru: ['Разворот 10,6 м', 'Длина 3,97 м']
            }
          },
          safetyProtection: {
            score: 7.6,
            badges: {
              en: ['5★ Euro NCAP', '6 Airbags + ESP'],
              de: ['5★ Euro NCAP', '6 Airbags + ESP'],
              ru: ['5★ Euro NCAP', '6 подушек + ESP']
            }
          },
          passengerSpaceErgonomics: {
            score: 6.5,
            badges: {
              en: ['2,470 mm Wheelbase', '2× ISOFIX'],
              de: ['2.470 mm Radstand', '2× ISOFIX'],
              ru: ['База 2 470 мм', '2× ISOFIX']
            }
          },
          interiorBootSpace: {
            score: 5.1,
            badges: {
              en: ['280 L / 952 L', 'Split-Fold Bench'],
              de: ['280 L / 952 L', 'Umklappbare Bank'],
              ru: ['280 л / 952 л', 'Складной диван']
            }
          },
          payloadTowing: {
            score: 6.8,
            badges: {
              en: ['1,200 kg Braked', '490 kg Payload'],
              de: ['1.200 kg Zuglast', '490 kg Zuladung'],
              ru: ['Прицеп 1,200 kg', 'Нагрузка 490 kg']
            }
          },
          accelerationOvertaking: {
            score: 4.9,
            badges: {
              en: ['11.5 s 0–100', '180 km/h Top'],
              de: ['11,5 s 0–100', '180 km/h Spitze'],
              ru: ['11,5 s до 100', 'Макс. 180 km/h']
            }
          },
          handlingAgility: {
            score: 6.9,
            badges: {
              en: ['Light PQ25 Chassis', 'Predictable FWD'],
              de: ['Leichtes PQ25', 'Sicheres FWD'],
              ru: ['Лёгкое шасси PQ25', 'Предсказуемый FWD']
            }
          },
          brakingPerformance: {
            score: 7.7,
            badges: {
              en: ['4× Discs · ~36.0 m', 'Stable Pedal'],
              de: ['4× Scheiben · ~36,0 m', 'Stabiles Pedal'],
              ru: ['4× диски · ~36,0 m', 'Ровная педаль']
            }
          },
          efficiencyFuel: {
            score: 9.1,
            badges: {
              en: ['4.2–4.8 L/100km', '45 L Tank'],
              de: ['4,2–4,8 L/100km', '45 L Tank'],
              ru: ['4,2–4,8 л/100 км', 'Бак 45 л']
            }
          },
          taxInsuranceNorm: {
            score: 8.6,
            badges: {
              en: ['Euro 5', 'Low Polo Tax'],
              de: ['Euro 5 Diesel', 'Günstige Steuer'],
              ru: ['Euro 5 (Диз.)', 'Низкий налог']
            }
          },
          maintenanceRepairCosts: {
            score: 6.5,
            badges: {
              en: ['Cheap VW Parts', '180–210k Belt'],
              de: ['Günstige VW-Teile', '180–210 Tkm Riemen'],
              ru: ['Доступные запчасти', 'Ремень 180–210 тыс.']
            },
            repairGuide: {
              routine: [
                {
                  when: {
                    en: '180,000–210,000 km / 10 yrs',
                    de: '180.000–210.000 km / 10 Jahre',
                    ru: '180–210 тыс. км / 10 лет'
                  },
                  action: {
                    en: 'Timing belt kit, tensioner & water pump',
                    de: 'Zahnriemen-Satz inkl. Spannrolle & Wasserpumpe',
                    ru: 'Комплект ремня ГРМ, натяжитель и помпа'
                  },
                  cost: '€640–€960'
                },
                {
                  when: {
                    en: '60,000 km / 4 yrs',
                    de: '60.000 km / 4 Jahre',
                    ru: '60 000 км / 4 года'
                  },
                  action: {
                    en: 'Fuel filter & glow-plug inspection',
                    de: 'Kraftstofffilter & Glühkerzen-Prüfung',
                    ru: 'Топливный фильтр и проверка свечей накала'
                  },
                  cost: '€160–€260'
                }
              ],
              critical: [
                {
                  when: {
                    en: '100,000–160,000 km',
                    de: '100.000–160.000 km',
                    ru: '100–160 тыс. км'
                  },
                  action: {
                    en: 'EGR cooler / valve fouling & leaks',
                    de: 'AGR-Kühler / AGR-Ventil verkokt oder undicht',
                    ru: 'Загрязнение или течь охладителя EGR'
                  },
                  cost: '€520–€950',
                  risk: {
                    en: 'Limp mode, coolant loss & failed emissions',
                    de: 'Notlauf, Kühlmittelverlust & AU-Mangel',
                    ru: 'Аварийный режим, потеря антифриза и отказ ТО'
                  },
                  damage: '€1,400–€2,400'
                },
                {
                  when: {
                    en: '150,000–210,000 km',
                    de: '150.000–210.000 km',
                    ru: '150–210 тыс. км'
                  },
                  action: {
                    en: 'DPF ash loading & injector seal wear',
                    de: 'DPF-Aschebeladung & Injektor-Dichtungen',
                    ru: 'Заполнение сажевого фильтра и кольца форсунок'
                  },
                  cost: '€650–€1,350',
                  risk: {
                    en: 'Frequent regenerations & oil dilution',
                    de: 'Häufige Regeneration & Ölverdünnung',
                    ru: 'Частые прожиги и попадание топлива в масло'
                  },
                  damage: '€2,000–€3,800'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.6,
            badges: {
              en: ['Strong Polo Demand', 'Easy Resale'],
              de: ['Hohe Polo-Nachfrage', 'Schneller Verkauf'],
              ru: ['Высокий спрос', 'Быстрая продажа']
            }
          }
        }
      },
      {
        id: '1.6-tdi-105',
        engineRef: 'vag-1.6-tdi-ea189-105',
        defaultGearboxId: '5-mt',
        gearboxes: [
          {
            id: '5-mt',
            isDefault: true
          }
        ],
        buyerFitGroup: 'diesel-cr',
        dossierGroup: 'polo-6r-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 105,
        drivetrain: 'FWD',
        engineBadge: '1.6 TDI (105) • 105 HP',
        engineSubLabel: {
          en: 'CAYC (06/2009–03/2014) • 5-MT • 250 Nm',
          de: 'CAYC (06/2009–03/2014) • 5-Gang • 250 Nm',
          ru: 'CAYC (06/2009–03/2014) • 5-МКПП • 250 Н·м'
        },
        originalMsrp: {
          en: '€19,100 New',
          de: '19.100 € Neu',
          ru: '€19 100 новый'
        },
        estUsedPrice: '€5,600',
        perkLabel: {
          en: '250 Nm Long-Distance Punch • 5-MT Only',
          de: '250 Nm Langstrecken-Kraft • Nur 5-Gang',
          ru: '250 Н·м для трассы • Только 5-МКПП'
        },
        remarkablePositives: {
          en: [
            '250 Nm torque effortlessly climbs hills',
            '10.4 s sprint feels lively in a light Polo',
            '4.3–4.9 L/100km (~980 km range)',
            'Simple 5-MT avoids DQ200 DSG bills',
            '1,200 kg braked towing capacity'
          ],
          de: [
            '250 Nm meistern Steigungen mühelos',
            '10,4 s Sprint im leichten Polo sehr spritzig',
            '4,3–4,9 L/100km (~980 km Reichweite)',
            'Schlichter 5-Gang ohne DSG-Risiko',
            '1.200 kg gebremste Anhängelast'
          ],
          ru: [
            '250 Н·м легко тянут в любые подъёмы',
            '10,4 с до 100 бодры в лёгком Polo',
            'Расход 4,3–4,9 л/100 км (~980 км)',
            'Простая 5-МКПП без рисков DSG',
            'Буксировка прицепа до 1 200 кг'
          ]
        },
        notableNegatives: {
          en: [
            'EGR cooler & piezo injectors are pricey',
            'No automatic gearbox option on 105 HP',
            'Euro 5 diesel faces city zone limits',
            'DPF dislikes frequent short city trips',
            '5-MT lacks 6th gear for quiet 150 km/h'
          ],
          de: [
            'AGR-Kühler & Piezo-Injektoren kostspielig',
            'Keine Automatik-Option für 105 PS',
            'Euro-5-Diesel teils in Umweltzonen gesperrt',
            'DPF verträgt keine reinen Kurzstrecken',
            '5-Gang ohne 6. Gang für leise 150 km/h'
          ],
          ru: [
            'Дорогие охладитель EGR и форсунки',
            'На 105 л.с. не предлагался автомат',
            'Euro 5 ограничен в ряде экозон',
            'Сажевый DPF не любит короткие поездки',
            'Не хватает 6-й передачи для тихих 150 км/ч'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.6 TDI (105) I4 Diesel (EA189)',
            de: '1.6 TDI (105) Reihenvierzylinder Diesel',
            ru: '1.6 TDI (105) R4 Дизель (EA189)'
          },
          gearbox: '@manual5',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,200 kg',
          payloadRoof: '495 kg · 75 kg Roof',
          sprint0100: '10.4 s',
          topSpeed: '190 km/h',
          realWorldFuel: '4.3–4.9 L/100km',
          tankRange: '45 L (~980 km)',
          euroNorm: 'Euro 5 (Diesel)',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.1,
            badges: {
              en: ['MQ250 5-MT', 'FWD Layout'],
              de: ['MQ250 5-Gang', 'FWD Antrieb'],
              ru: ['MQ250 5-МКПП', 'Привод FWD']
            }
          },
          buildQualityRust: {
            score: 7.8,
            badges: {
              en: ['Galvanized PQ25', '12-Yr Rust Warranty'],
              de: ['Verzinktes PQ25', '12 J. Rostgarantie'],
              ru: ['Оцинкованный PQ25', 'Гарантия 12 лет']
            }
          },
          electronicsReliability: {
            score: 7.6,
            badges: {
              en: ['Simple PQ25 Bus', 'Check Door Locks'],
              de: ['Solide Elektrik', 'Türschlösser prüfen'],
              ru: ['Простая электрика', 'Проверить замки']
            }
          },
          rideNoiseComfort: {
            score: 6.9,
            badges: {
              en: ['~70 dB @ 130 km/h', 'City-Tuned Ride'],
              de: ['~70 dB bei 130 km/h', 'Stadt-Komfort'],
              ru: ['~70 дБ при 130 км/ч', 'Городская настройка']
            }
          },
          interiorQualityFeatures: {
            score: 7,
            badges: {
              en: ['Physical Dials', 'Tidy Ergonomics'],
              de: ['Echte Drehregler', 'Klare Ergonomie'],
              ru: ['Физ. крутилки', 'Понятная эргономика']
            }
          },
          visibilityManeuverability: {
            score: 8.2,
            badges: {
              en: ['10.6 m Turning', '3.97 m Length'],
              de: ['10,6 m Wendekreis', '3,97 m Länge'],
              ru: ['Разворот 10,6 м', 'Длина 3,97 м']
            }
          },
          safetyProtection: {
            score: 7.6,
            badges: {
              en: ['5★ Euro NCAP', '6 Airbags + ESP'],
              de: ['5★ Euro NCAP', '6 Airbags + ESP'],
              ru: ['5★ Euro NCAP', '6 подушек + ESP']
            }
          },
          passengerSpaceErgonomics: {
            score: 6.5,
            badges: {
              en: ['2,470 mm Wheelbase', '2× ISOFIX'],
              de: ['2.470 mm Radstand', '2× ISOFIX'],
              ru: ['База 2 470 мм', '2× ISOFIX']
            }
          },
          interiorBootSpace: {
            score: 5.1,
            badges: {
              en: ['280 L / 952 L', 'Split-Fold Bench'],
              de: ['280 L / 952 L', 'Umklappbare Bank'],
              ru: ['280 л / 952 л', 'Складной диван']
            }
          },
          payloadTowing: {
            score: 6.8,
            badges: {
              en: ['1,200 kg Braked', '495 kg Payload'],
              de: ['1.200 kg Zuglast', '495 kg Zuladung'],
              ru: ['Прицеп 1,200 kg', 'Нагрузка 495 kg']
            }
          },
          accelerationOvertaking: {
            score: 5.7,
            badges: {
              en: ['10.4 s 0–100', '190 km/h Top'],
              de: ['10,4 s 0–100', '190 km/h Spitze'],
              ru: ['10,4 s до 100', 'Макс. 190 km/h']
            }
          },
          handlingAgility: {
            score: 7.1,
            badges: {
              en: ['Light PQ25 Chassis', 'Predictable FWD'],
              de: ['Leichtes PQ25', 'Sicheres FWD'],
              ru: ['Лёгкое шасси PQ25', 'Предсказуемый FWD']
            }
          },
          brakingPerformance: {
            score: 7.7,
            badges: {
              en: ['4× Discs · ~35.8 m', 'Stable Pedal'],
              de: ['4× Scheiben · ~35,8 m', 'Stabiles Pedal'],
              ru: ['4× диски · ~35,8 m', 'Ровная педаль']
            }
          },
          efficiencyFuel: {
            score: 9,
            badges: {
              en: ['4.3–4.9 L/100km', '45 L Tank'],
              de: ['4,3–4,9 L/100km', '45 L Tank'],
              ru: ['4,3–4,9 л/100 км', 'Бак 45 л']
            }
          },
          taxInsuranceNorm: {
            score: 7.8,
            badges: {
              en: ['Euro 5', 'Low Polo Tax'],
              de: ['Euro 5 Diesel', 'Günstige Steuer'],
              ru: ['Euro 5 (Диз.)', 'Низкий налог']
            }
          },
          maintenanceRepairCosts: {
            score: 6.5,
            badges: {
              en: ['Cheap VW Parts', '180–210k Belt'],
              de: ['Günstige VW-Teile', '180–210 Tkm Riemen'],
              ru: ['Доступные запчасти', 'Ремень 180–210 тыс.']
            },
            repairGuide: {
              routine: [
                {
                  when: {
                    en: '180,000–210,000 km / 10 yrs',
                    de: '180.000–210.000 km / 10 Jahre',
                    ru: '180–210 тыс. км / 10 лет'
                  },
                  action: {
                    en: 'Timing belt kit, tensioner & water pump',
                    de: 'Zahnriemen-Satz inkl. Spannrolle & Wasserpumpe',
                    ru: 'Комплект ремня ГРМ, натяжитель и помпа'
                  },
                  cost: '€640–€960'
                },
                {
                  when: {
                    en: '60,000 km / 4 yrs',
                    de: '60.000 km / 4 Jahre',
                    ru: '60 000 км / 4 года'
                  },
                  action: {
                    en: 'Fuel filter & glow-plug inspection',
                    de: 'Kraftstofffilter & Glühkerzen-Prüfung',
                    ru: 'Топливный фильтр и проверка свечей накала'
                  },
                  cost: '€160–€260'
                }
              ],
              critical: [
                {
                  when: {
                    en: '100,000–160,000 km',
                    de: '100.000–160.000 km',
                    ru: '100–160 тыс. км'
                  },
                  action: {
                    en: 'EGR cooler / valve fouling & leaks',
                    de: 'AGR-Kühler / AGR-Ventil verkokt oder undicht',
                    ru: 'Загрязнение или течь охладителя EGR'
                  },
                  cost: '€520–€950',
                  risk: {
                    en: 'Limp mode, coolant loss & failed emissions',
                    de: 'Notlauf, Kühlmittelverlust & AU-Mangel',
                    ru: 'Аварийный режим, потеря антифриза и отказ ТО'
                  },
                  damage: '€1,400–€2,400'
                },
                {
                  when: {
                    en: '150,000–210,000 km',
                    de: '150.000–210.000 km',
                    ru: '150–210 тыс. км'
                  },
                  action: {
                    en: 'DPF ash loading & injector seal wear',
                    de: 'DPF-Aschebeladung & Injektor-Dichtungen',
                    ru: 'Заполнение сажевого фильтра и кольца форсунок'
                  },
                  cost: '€650–€1,350',
                  risk: {
                    en: 'Frequent regenerations & oil dilution',
                    de: 'Häufige Regeneration & Ölverdünnung',
                    ru: 'Частые прожиги и попадание топлива в масло'
                  },
                  damage: '€2,000–€3,800'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.6,
            badges: {
              en: ['Strong Polo Demand', 'Easy Resale'],
              de: ['Hohe Polo-Nachfrage', 'Schneller Verkauf'],
              ru: ['Высокий спрос', 'Быстрая продажа']
            }
          }
        }
      },
      {
        id: '1.4-tdi-90',
        defaultGearboxId: '5-mt',
        gearboxes: [
          {
            id: '5-mt',
            isDefault: true
          },
          {
            id: '7-dsg',
            estUsedPrice: '€7,900',
            specOverrides: {
              sprint0100: '10.9 s',
              topSpeed: '184 km/h',
              realWorldFuel: '4.1–4.7 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 5.3,
                badges: {
                  en: ['10.9 s 0–100 (DSG)'],
                  de: ['10,9 s 0–100 (DSG)'],
                  ru: ['10,9 s до 100 (DSG)']
                }
              },
              efficiencyFuel: {
                score: 9.2,
                badges: {
                  en: ['4.1–4.7 L/100km (DSG)'],
                  de: ['4,1–4,7 L/100km (DSG)'],
                  ru: ['4,1–4,7 л/100 км (DSG)']
                }
              }
            }
          }
        ],
        buyerFitGroup: 'diesel-cr',
        dossierGroup: 'polo-6c-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 90,
        drivetrain: 'FWD',
        engineBadge: '1.4 TDI (90) • 90 HP',
        engineSubLabel: {
          en: 'CUSB (04/2014–09/2017) • 5-MT / 7-DSG • 230 Nm',
          de: 'CUSB (04/2014–09/2017) • 5-Gang / 7-DSG • 230 Nm',
          ru: 'CUSB (04/2014–09/2017) • 5-МКПП / 7-DSG • 230 Н·м'
        },
        originalMsrp: {
          en: '€19,300 New',
          de: '19.300 € Neu',
          ru: '€19 300 новый'
        },
        estUsedPrice: '€7,200',
        perkLabel: {
          en: 'Euro 6 EA288 Diesel • 4.0–4.6 L/100km',
          de: 'Euro-6-EA288-Diesel • 4,0–4,6 L/100km',
          ru: 'Дизель Euro 6 EA288 • 4,0–4,6 л/100 км'
        },
        remarkablePositives: {
          en: [
            'Euro 6 compliant for urban low-emission zones',
            '4.0–4.6 L/100km everyday economy (~1,050 km)',
            '230 Nm at 1,500 rpm pulls cleanly',
            '1,100 kg braked towing & 210k timing belt',
            'Updated 6C cabin & safety features'
          ],
          de: [
            'Euro 6 frei für Innenstadt-Umweltzonen',
            '4,0–4,6 L/100km (~1.050 km Reichweite)',
            '230 Nm ab 1.500 U/min ziehen kraftvoll',
            '1.100 kg Zuglast & 210.000-km-Zahnriemen',
            'Moderneres 6C-Cockpit & Sicherheit'
          ],
          ru: [
            'Euro 6 — свободный въезд в экозоны',
            'Реальные 4,0–4,6 л/100 км (~1 050 км)',
            '230 Н·м с 1 500 об/мин тянут уверенно',
            'Прицеп 1 100 кг и ремень на 210 тыс. км',
            'Обновлённый салон 6C и безопасность'
          ]
        },
        notableNegatives: {
          en: [
            'Gruff 3-cyl diesel sound vs 1.6 TDI',
            'Switchable water pump can stick & overheat',
            'Optional DQ200 dry 7-DSG dislikes traffic',
            'Dual-mass flywheel wears in city use',
            'Short commutes risk DPF/EGR soot buildup'
          ],
          de: [
            'Rauer 3-Zylinder-Klang als im 1.6 TDI',
            'Schaltbare Wasserpumpe klemmt teils',
            'Trockenes DQ200 7-DSG mag keinen Stau',
            'Zweimassenschwungrad leidet im Stadtbetrieb',
            'Kurzstrecke erhöht DPF-/AGR-Risiko'
          ],
          ru: [
            'Более грубый звук R3, чем у 1.6 TDI',
            'Управляемая помпа иногда клинит',
            'Сухой 7-DSG DQ200 не любит пробки',
            'Двухмассовый маховик устаёт в городе',
            'Короткие поездки забивают DPF и EGR'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.4 TDI (90) I3 Diesel (EA288)',
            de: '1.4 TDI (90) Dreizylinder-Diesel',
            ru: '1.4 TDI (90) R3 Дизель (EA288)'
          },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          gearbox: '@manual5',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,100 kg',
          payloadRoof: '490 kg · 75 kg Roof',
          sprint0100: '10.9 s',
          topSpeed: '184 km/h',
          peakTorque: '230 Nm @ 1,500 rpm',
          passingPunch: {
            en: 'Punchy Low-End · Quiet Cruise',
            de: 'Kräftig untenrum · Sparsam',
            ru: 'Бодрые низы · Экономичный круиз'
          },
          realWorldFuel: '4.0–4.6 L/100km',
          tankRange: '45 L (~1,050 km)',
          euroNorm: 'Euro 6 (Diesel)',
          taxInsurance: '@tierLow',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: {
              en: ['CUSB EA288', '210k Belt'],
              de: ['CUSB EA288', '210 Tkm Riemen'],
              ru: ['Мотор CUSB', 'Ремень 210 тыс.']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.4 TDI (90) I3 Common-Rail Diesel',
                      de: '1.4 TDI (90) Dreizylinder-Turbodiesel',
                      ru: '1.4 TDI (90) R3 Турбодизель'
                    }
                  },
                  {
                    k: 'engineCode',
                    v: 'CUSB'
                  },
                  {
                    k: 'displacement',
                    v: '1,422 cc · I3 Diesel'
                  },
                  {
                    k: 'output',
                    v: {
                      en: '66 kW (90 HP)',
                      de: '66 kW (90 PS)',
                      ru: '66 кВт (90 л.с.)'
                    }
                  }
                ],
                note: {
                  en: 'Euro 6 EA288 three-cylinder replacing the 1.6 TDI; very thrifty on highway commutes.',
                  de: 'Euro-6-EA288-Dreizylinder als Nachfolger des 1.6 TDI; extrem sparsam auf Pendelstrecken.',
                  ru: 'Дизель Euro 6 серии EA288 на смену 1.6 TDI; очень экономичен на трассе.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Euro 6 Highway Economizer — Watch Switchable Water Pump',
                strengths: [
                  '4.0–4.6 L/100km consumption with 230 Nm low-end pull.',
                  'Euro 6 status avoids older Euro 5 urban diesel restrictions.'
                ],
                watchouts: [
                  'Switchable EA288 water pump sleeve can stick around 110–160k km.',
                  'Audible 3-cylinder diesel vibration at idle and low speeds.'
                ],
                beforeYouBuy: [
                  'Check coolant level and ask if the water pump was already replaced.',
                  'Test warm clutch bite for dual-mass flywheel chatter.',
                  'Verify regular motorway mileage for healthy DPF regeneration.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45,000 km / 1–3 yrs',
                    action: 'Annual oil service (15,000 km max) & fuel filter',
                    cost: '€180–€260',
                    ifIgnored: 'Oil dilution & turbo oil-line varnish',
                    damageCost: '€900+'
                  },
                  {
                    tier: 'yellow',
                    km: '45,000–90,000 km / 3–6 yrs',
                    action: 'Glow plugs, thermostat check & brake fluid',
                    cost: '€230–€360',
                    ifIgnored: 'Cold-start smoke & blocked DPF regen',
                    damageCost: '€750–€1,400'
                  },
                  {
                    tier: 'orange',
                    km: '90,000–135,000 km / 6–9 yrs',
                    action: 'EGR cooler / valve cleaning & boost hose check',
                    cost: '€480–€880',
                    ifIgnored: 'Limp mode & soot blockage',
                    damageCost: '€1,500–€2,400'
                  },
                  {
                    tier: 'orange',
                    km: '135,000–180,000 km / 9–12 yrs',
                    action: 'Clutch / dual-mass flywheel & wishbone bushes',
                    cost: '€780–€1,380',
                    ifIgnored: 'Gearbox input bearing wear',
                    damageCost: '€1,800+'
                  },
                  {
                    tier: 'orange',
                    km: '180,000–215,000 km / 11–14 yrs',
                    action: 'Timing belt kit, water pump & tensioner',
                    cost: '€640–€960',
                    ifIgnored: 'Belt failure bends valves',
                    damageCost: '€2,900–€4,600'
                  },
                  {
                    tier: 'red',
                    km: '215,000–250,000+ km / 13–16 yrs',
                    action: 'DPF cleaning/replacement & injector seal check',
                    cost: '€680–€1,450',
                    ifIgnored: 'Fuel dilution ruins main bearings',
                    damageCost: '€2,500–€4,200'
                  }
                ]
              },
              de: {
                headline: 'Euro-6-Sparer für Vielfahrer — Schaltbare Wasserpumpe prüfen',
                strengths: [
                  '4,0–4,6 L/100km im Alltag mit kräftigen 230 Nm ab 1.500 U/min.',
                  'Euro 6 sichert Zufahrt in alle gängigen Umweltzonen.'
                ],
                watchouts: [
                  'Schaltbare EA288-Wasserpumpe klemmt teils bei 110–160 Tkm.',
                  'Deutlich hörbarer Dreizylinder-Dieselklang im Leerlauf.'
                ],
                beforeYouBuy: [
                  'Kühlmittelstand prüfen und nach Wasserpumpen-Tausch fragen.',
                  'Kupplung warm auf Zweimassenschwungrad-Geräusche testen.',
                  'Regelmäßige Autobahnfahrten für gesunde DPF-Regeneration erfragen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45.000 km / 1–3 J.',
                    action: 'Jährlicher Ölwechsel (max. 15 Tkm) & Kraftstofffilter',
                    cost: '180–260 €',
                    ifIgnored: 'Ölverdünnung & verkokte Turboleitung',
                    damageCost: '900 €+'
                  },
                  {
                    tier: 'yellow',
                    km: '45.000–90.000 km / 3–6 J.',
                    action: 'Glühkerzen, Thermostat & Bremsflüssigkeit',
                    cost: '230–360 €',
                    ifIgnored: 'Startrauch & gestörte DPF-Regeneration',
                    damageCost: '750–1.400 €'
                  },
                  {
                    tier: 'orange',
                    km: '90.000–135.000 km / 6–9 J.',
                    action: 'AGR-Kühler/-Ventil reinigen & Ladeluftschläuche',
                    cost: '480–880 €',
                    ifIgnored: 'Notlauf & starke Verrußung',
                    damageCost: '1.500–2.400 €'
                  },
                  {
                    tier: 'orange',
                    km: '135.000–180.000 km / 9–12 J.',
                    action: 'Kupplung / ZMS & Querlenkerbuchsen',
                    cost: '780–1.380 €',
                    ifIgnored: 'Lagerschaden am Getriebe',
                    damageCost: '1.800 €+'
                  },
                  {
                    tier: 'orange',
                    km: '180.000–215.000 km / 11–14 J.',
                    action: 'Zahnriemen-Satz inkl. Wasserpumpe & Spanner',
                    cost: '640–960 €',
                    ifIgnored: 'Riemenriss / Motorschaden',
                    damageCost: '2.900–4.600 €'
                  },
                  {
                    tier: 'red',
                    km: '215.000–250.000+ km / 13–16 J.',
                    action: 'DPF-Reinigung/-Tausch & Injektor-Dichtungen',
                    cost: '680–1.450 €',
                    ifIgnored: 'Ölverdünnung schädigt Kurbelwellenlager',
                    damageCost: '2.500–4.200 €'
                  }
                ]
              },
              ru: {
                headline: 'Экономичный дизель Euro 6 — следите за управляемой помпой',
                strengths: [
                  'Реальный расход 4,0–4,6 л/100 км и уверенные 230 Н·м с низов.',
                  'Норма Euro 6 позволяет свободно въезжать в городские экозоны.'
                ],
                watchouts: [
                  'Управляемая помпа EA288 может заклинить на 110–160 тыс. км.',
                  'Ощутимый звук и вибрация 3-цилиндрового дизеля на холостых.'
                ],
                beforeYouBuy: [
                  'Проверьте уровень антифриза и уточните, менялась ли помпа.',
                  'Оцените работу сцепления на прогретом авто (двухмассовый маховик).',
                  'Убедитесь, что машина регулярно ездила по трассе для прожига DPF.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45 тыс. км / 1–3 г.',
                    action: 'Ежегодная замена масла (до 15 тыс. км) и топливного фильтра',
                    cost: '€180–260',
                    ifIgnored: 'Разжижение масла и нагар в турбине',
                    damageCost: '€900+'
                  },
                  {
                    tier: 'yellow',
                    km: '45–90 тыс. км / 3–6 лет',
                    action: 'Свечи накала, термостат и тормозная жидкость',
                    cost: '€230–360',
                    ifIgnored: 'Дым при пуске и срыв прожига DPF',
                    damageCost: '€750–1 400'
                  },
                  {
                    tier: 'orange',
                    km: '90–135 тыс. км / 6–9 лет',
                    action: 'Чистка/замена клапана EGR и патрубков наддува',
                    cost: '€480–880',
                    ifIgnored: 'Аварийный режим и забитый впуск',
                    damageCost: '€1 500–2 400'
                  },
                  {
                    tier: 'orange',
                    km: '135–180 тыс. км / 9–12 лет',
                    action: 'Сцепление / двухмассовый маховик и сайлентблоки',
                    cost: '€780–1 380',
                    ifIgnored: 'Износ подшипника КПП',
                    damageCost: '€1 800+'
                  },
                  {
                    tier: 'orange',
                    km: '180–215 тыс. км / 11–14 лет',
                    action: 'Комплект ремня ГРМ, помпа и натяжитель',
                    cost: '€640–960',
                    ifIgnored: 'Обрыв ремня и загиб клапанов',
                    damageCost: '€2 900–4 600'
                  },
                  {
                    tier: 'red',
                    km: '215–250+ тыс. км / 13–16 лет',
                    action: 'Промывка/замена DPF и проверка форсунок',
                    cost: '€680–1 450',
                    ifIgnored: 'Топливо в масле губит вкладыши',
                    damageCost: '€2 500–4 200'
                  }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 8.1,
            badges: {
              en: ['MQ250 5-MT', 'FWD Layout'],
              de: ['MQ250 5-Gang', 'FWD Antrieb'],
              ru: ['MQ250 5-МКПП', 'Привод FWD']
            }
          },
          buildQualityRust: {
            score: 7.8,
            badges: {
              en: ['Galvanized PQ25', '12-Yr Rust Warranty'],
              de: ['Verzinktes PQ25', '12 J. Rostgarantie'],
              ru: ['Оцинкованный PQ25', 'Гарантия 12 лет']
            }
          },
          electronicsReliability: {
            score: 7.9,
            badges: {
              en: ['Simple PQ25 Bus', 'Check Door Locks'],
              de: ['Solide Elektrik', 'Türschlösser prüfen'],
              ru: ['Простая электрика', 'Проверить замки']
            }
          },
          rideNoiseComfort: {
            score: 6.9,
            badges: {
              en: ['~70 dB @ 130 km/h', 'City-Tuned Ride'],
              de: ['~70 dB bei 130 km/h', 'Stadt-Komfort'],
              ru: ['~70 дБ при 130 км/ч', 'Городская настройка']
            }
          },
          interiorQualityFeatures: {
            score: 7.3,
            badges: {
              en: ['Physical Dials', 'Tidy Ergonomics'],
              de: ['Echte Drehregler', 'Klare Ergonomie'],
              ru: ['Физ. крутилки', 'Понятная эргономика']
            }
          },
          visibilityManeuverability: {
            score: 8.2,
            badges: {
              en: ['10.6 m Turning', '3.97 m Length'],
              de: ['10,6 m Wendekreis', '3,97 m Länge'],
              ru: ['Разворот 10,6 м', 'Длина 3,97 м']
            }
          },
          safetyProtection: {
            score: 7.6,
            badges: {
              en: ['5★ Euro NCAP', '6 Airbags + ESP'],
              de: ['5★ Euro NCAP', '6 Airbags + ESP'],
              ru: ['5★ Euro NCAP', '6 подушек + ESP']
            }
          },
          passengerSpaceErgonomics: {
            score: 6.5,
            badges: {
              en: ['2,470 mm Wheelbase', '2× ISOFIX'],
              de: ['2.470 mm Radstand', '2× ISOFIX'],
              ru: ['База 2 470 мм', '2× ISOFIX']
            }
          },
          interiorBootSpace: {
            score: 5.1,
            badges: {
              en: ['280 L / 952 L', 'Split-Fold Bench'],
              de: ['280 L / 952 L', 'Umklappbare Bank'],
              ru: ['280 л / 952 л', 'Складной диван']
            }
          },
          payloadTowing: {
            score: 6.6,
            badges: {
              en: ['1,100 kg Braked', '490 kg Payload'],
              de: ['1.100 kg Zuglast', '490 kg Zuladung'],
              ru: ['Прицеп 1,100 kg', 'Нагрузка 490 kg']
            }
          },
          accelerationOvertaking: {
            score: 5.3,
            badges: {
              en: ['10.9 s 0–100', '184 km/h Top'],
              de: ['10,9 s 0–100', '184 km/h Spitze'],
              ru: ['10,9 s до 100', 'Макс. 184 km/h']
            }
          },
          midRangeTorquePassing: {
            score: 6.4,
            badges: {
              en: ['230 Nm @ 1,500', 'Punchy Low-End · Quiet Cruise'],
              de: ['230 Nm @ 1.500', 'Kräftig untenrum · Sparsam'],
              ru: ['230 Н·м @ 1 500', 'Бодрые низы · Экономичный круиз']
            }
          },
          handlingAgility: {
            score: 6.9,
            badges: {
              en: ['Light PQ25 Chassis', 'Predictable FWD'],
              de: ['Leichtes PQ25', 'Sicheres FWD'],
              ru: ['Лёгкое шасси PQ25', 'Предсказуемый FWD']
            }
          },
          brakingPerformance: {
            score: 7.7,
            badges: {
              en: ['4× Discs · ~35.8 m', 'Stable Pedal'],
              de: ['4× Scheiben · ~35,8 m', 'Stabiles Pedal'],
              ru: ['4× диски · ~35,8 m', 'Ровная педаль']
            }
          },
          efficiencyFuel: {
            score: 9.3,
            badges: {
              en: ['4.0–4.6 L/100km', '45 L Tank'],
              de: ['4,0–4,6 L/100km', '45 L Tank'],
              ru: ['4,0–4,6 л/100 км', 'Бак 45 л']
            }
          },
          taxInsuranceNorm: {
            score: 8.6,
            badges: {
              en: ['Euro 6', 'Low Polo Tax'],
              de: ['Euro 6 Diesel', 'Günstige Steuer'],
              ru: ['Euro 6 (Диз.)', 'Низкий налог']
            }
          },
          maintenanceRepairCosts: {
            score: 7.3,
            badges: {
              en: ['Cheap VW Parts', '180–210k Belt'],
              de: ['Günstige VW-Teile', '180–210 Tkm Riemen'],
              ru: ['Доступные запчасти', 'Ремень 180–210 тыс.']
            },
            repairGuide: {
              routine: [
                {
                  when: {
                    en: '180,000–210,000 km / 10 yrs',
                    de: '180.000–210.000 km / 10 Jahre',
                    ru: '180–210 тыс. км / 10 лет'
                  },
                  action: {
                    en: 'Timing belt kit, tensioner & water pump',
                    de: 'Zahnriemen-Satz inkl. Spannrolle & Wasserpumpe',
                    ru: 'Комплект ремня ГРМ, натяжитель и помпа'
                  },
                  cost: '€640–€960'
                },
                {
                  when: {
                    en: '60,000 km / 4 yrs',
                    de: '60.000 km / 4 Jahre',
                    ru: '60 000 км / 4 года'
                  },
                  action: {
                    en: 'Fuel filter & glow-plug inspection',
                    de: 'Kraftstofffilter & Glühkerzen-Prüfung',
                    ru: 'Топливный фильтр и проверка свечей накала'
                  },
                  cost: '€160–€260'
                }
              ],
              critical: [
                {
                  when: {
                    en: '100,000–160,000 km',
                    de: '100.000–160.000 km',
                    ru: '100–160 тыс. км'
                  },
                  action: {
                    en: 'EGR cooler / valve fouling & leaks',
                    de: 'AGR-Kühler / AGR-Ventil verkokt oder undicht',
                    ru: 'Загрязнение или течь охладителя EGR'
                  },
                  cost: '€520–€950',
                  risk: {
                    en: 'Limp mode, coolant loss & failed emissions',
                    de: 'Notlauf, Kühlmittelverlust & AU-Mangel',
                    ru: 'Аварийный режим, потеря антифриза и отказ ТО'
                  },
                  damage: '€1,400–€2,400'
                },
                {
                  when: {
                    en: '150,000–210,000 km',
                    de: '150.000–210.000 km',
                    ru: '150–210 тыс. км'
                  },
                  action: {
                    en: 'DPF ash loading & injector seal wear',
                    de: 'DPF-Aschebeladung & Injektor-Dichtungen',
                    ru: 'Заполнение сажевого фильтра и кольца форсунок'
                  },
                  cost: '€650–€1,350',
                  risk: {
                    en: 'Frequent regenerations & oil dilution',
                    de: 'Häufige Regeneration & Ölverdünnung',
                    ru: 'Частые прожиги и попадание топлива в масло'
                  },
                  damage: '€2,000–€3,800'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.6,
            badges: {
              en: ['Strong Polo Demand', 'Easy Resale'],
              de: ['Hohe Polo-Nachfrage', 'Schneller Verkauf'],
              ru: ['Высокий спрос', 'Быстрая продажа']
            }
          }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    {
      name: 'Pure White',
      code: 'LC9A',
      hex: '#f4f6f9',
      glow: 'rgba(244, 246, 249, 0.18)',
      isDefault: true
    },
    {
      name: 'Reflex Silver Metallic',
      code: 'LA7W',
      hex: '#b8bec5',
      glow: 'rgba(184, 190, 197, 0.16)'
    },
    {
      name: 'Deep Black Pearl',
      code: 'LC9X',
      hex: '#14171c',
      glow: 'rgba(65, 76, 92, 0.18)'
    },
    {
      name: 'Flash Red',
      code: 'LP3G',
      hex: '#c81d25',
      glow: 'rgba(200, 29, 37, 0.2)'
    },
    {
      name: 'Pepper Grey Metallic',
      code: 'LD7R',
      hex: '#5c6066',
      glow: 'rgba(92, 96, 102, 0.18)'
    },
    {
      name: 'Blue Silk Metallic',
      code: 'LD5L',
      hex: '#28527a',
      glow: 'rgba(40, 82, 122, 0.2)'
    },
    {
      name: 'Sunset Red Metallic',
      code: 'LA3X',
      hex: '#8f242c',
      glow: 'rgba(143, 36, 44, 0.2)'
    },
    {
      name: 'Cornflower Blue',
      code: 'LD5C',
      hex: '#3b73b9',
      glow: 'rgba(59, 115, 185, 0.2)'
    }
  ],
  engineDates: {
    '1.2-mpi-70': '06/2009–03/2014',
    '1.4-mpi-85': '06/2009–03/2014',
    '1.2-tsi-105-6r': '11/2009–03/2014',
    '1.0-mpi-60': '04/2014–09/2017',
    '1.0-mpi-75': '04/2014–09/2017',
    '1.0-tsi-95': '11/2014–09/2017',
    '1.0-tsi-110': '11/2014–09/2017',
    '1.2-tsi-90': '04/2014–09/2017',
    '1.2-tsi-110': '04/2014–09/2017',
    '1.4-tsi-150-act': '04/2014–09/2017',
    '1.2-tdi-75': '10/2009–03/2014',
    '1.6-tdi-90': '06/2009–03/2014',
    '1.6-tdi-105': '06/2009–03/2014',
    '1.4-tdi-90': '04/2014–09/2017'
  },
  inDepth: {
    defaultEngineId: '1.2-tsi-90',
    defaultGroupKey: 'turbo-petrol',
    verdict: {
      en: 'The VW Polo V (6R/6C) feels **remarkably grown-up for a subcompact**: clean ergonomics, composed motorway damping, and a solid galvanized body have kept it among Germany’s most sought-after used cars. Post-facelift **6C models (2014–2017)** are the clear pick thanks to belt-driven **EA211 engines**, improved electric steering, and optional LED headlights with Front Assist.\n\nIf you want the safest everyday formula, choose the **6C 1.2 TSI (90 HP) or 1.2 TSI (110 HP) with a manual gearbox** in Comfortline trim. Treat early **6R 1.2 TSI (chain stretch)**, **EA189 diesels (EGR/injectors)**, and the **optional dry DQ200 7-DSG** with extra inspection care.',
      de: 'Der VW Polo V (6R/6C) fährt sich **für einen Kleinwagen erstaunlich erwachsen**: klare Ergonomie, ruhige Autobahnabstimmung und eine solide verzinkte Karosserie machen ihn zu einem der beliebtesten Gebrauchtwagen Deutschlands. **Facelift-Modelle (6C, 2014–2017)** sind die klar bessere Wahl dank **EA211-Zahnriemenmotoren**, verfeinerter Lenkung und optionalem LED-Licht samt Front Assist.\n\nDie stimmigste Empfehlung bleibt der **6C 1.2 TSI (90 PS) oder 1.2 TSI (110 PS) als Handschalter** in Comfortline-Ausstattung. Frühe **6R 1.2 TSI (Steuerkette)**, **EA189-Diesel (AGR/Injektoren)** und das **trockene DQ200 7-DSG** sollten beim Kauf besonders sorgfältig geprüft werden.',
      ru: 'VW Polo V (6R/6C) ощущается **удивительно взрослым для B-класса**: безупречная эргономика, устойчивость на трассе и оцинкованный кузов сделали его одним из самых популярных авто на вторичке. **Рестайлинг 6C (2014–2017)** заметно выгоднее благодаря **ременным моторам EA211**, улучшенному рулевому и опции LED-фар с Front Assist.\n\nЛучшая формула на каждый день — **6C 1.2 TSI (90 или 110 л.с.) на механике** в комплектации Comfortline. Ранние **6R 1.2 TSI (цепь ГРМ)**, **дизели EA189 (EGR/форсунки)** и **сухой 7-DSG DQ200** требуют внимательной диагностики перед покупкой.'
    },
    engineCosts: {
      '1.2-mpi-70': {
        group: 'petrol-na',
        avgFuelL100: 6.1,
        fuelPrice: 1.72,
        tax: 48,
        ins: 490,
        service: 210
      },
      '1.4-mpi-85': {
        group: 'petrol-na',
        avgFuelL100: 6.3,
        fuelPrice: 1.72,
        tax: 86,
        ins: 510,
        service: 220
      },
      '1.2-tsi-105-6r': {
        group: 'turbo-petrol',
        avgFuelL100: 6,
        fuelPrice: 1.72,
        tax: 62,
        ins: 540,
        service: 250
      },
      '1.0-mpi-60': {
        group: 'petrol-na',
        avgFuelL100: 5.4,
        fuelPrice: 1.72,
        tax: 32,
        ins: 450,
        service: 195
      },
      '1.0-mpi-75': {
        group: 'petrol-na',
        avgFuelL100: 5.5,
        fuelPrice: 1.72,
        tax: 36,
        ins: 470,
        service: 195
      },
      '1.0-tsi-95': {
        group: 'turbo-petrol',
        avgFuelL100: 5.3,
        fuelPrice: 1.72,
        tax: 40,
        ins: 510,
        service: 230
      },
      '1.0-tsi-110': {
        group: 'turbo-petrol',
        avgFuelL100: 5.4,
        fuelPrice: 1.72,
        tax: 44,
        ins: 530,
        service: 235
      },
      '1.2-tsi-90': {
        group: 'turbo-petrol',
        avgFuelL100: 5.6,
        fuelPrice: 1.72,
        tax: 54,
        ins: 520,
        service: 230
      },
      '1.2-tsi-110': {
        group: 'turbo-petrol',
        avgFuelL100: 5.6,
        fuelPrice: 1.72,
        tax: 60,
        ins: 545,
        service: 235
      },
      '1.4-tsi-150-act': {
        group: 'turbo-petrol',
        avgFuelL100: 6,
        fuelPrice: 1.72,
        tax: 78,
        ins: 680,
        service: 280
      },
      '1.2-tdi-75': {
        group: 'diesel-cr',
        avgFuelL100: 4.2,
        fuelPrice: 1.62,
        tax: 114,
        ins: 530,
        service: 255
      },
      '1.6-tdi-90': {
        group: 'diesel-cr',
        avgFuelL100: 4.5,
        fuelPrice: 1.62,
        tax: 152,
        ins: 560,
        service: 265
      },
      '1.6-tdi-105': {
        group: 'diesel-cr',
        avgFuelL100: 4.6,
        fuelPrice: 1.62,
        tax: 152,
        ins: 585,
        service: 270
      },
      '1.4-tdi-90': {
        group: 'diesel-cr',
        avgFuelL100: 4.3,
        fuelPrice: 1.62,
        tax: 136,
        ins: 560,
        service: 265
      }
    },
    groups: {
      'petrol-na': {
        stats: {
          en: [
            {
              source: 'TÜV Report',
              value: 'Low Defect Rate',
              note: 'Simple MPI engines age well when annual oil changes are kept.'
            },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Very Reliable',
              note: 'Minimal turbo or DPF complexity keeps breakdown rates low.'
            },
            {
              source: 'Owner Survey',
              value: '91% Satisfaction',
              note: 'Praised for low tax, cheap insurance, and easy city parking.'
            }
          ],
          de: [
            {
              source: 'TÜV-Report',
              value: 'Gute Mängelquote',
              note: 'Schlichte MPI-Sauger altern bei jährlichem Ölwechsel unauffällig.'
            },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Sehr zuverlässig',
              note: 'Ohne Turbo und DPF deutlich weniger Liegenbleiber.'
            },
            {
              source: 'Käufer-Feedback',
              value: '91 % Zufriedenheit',
              note: 'Beliebt für niedrige Steuer, günstige Versicherung & Handlichkeit.'
            }
          ],
          ru: [
            {
              source: 'Отчёт TÜV',
              value: 'Низкий % поломок',
              note: 'Простые моторы MPI спокойно переносят городской режим.'
            },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Очень надёжен',
              note: 'Отсутствие турбины и DPF снижает риск поломок в дороге.'
            },
            {
              source: 'Опрос владельцев',
              value: '91% довольны',
              note: 'Ценят за низкие налоги, страховку и лёгкую парковку.'
            }
          ]
        },
        extendedChecks: {
          en: [
            'Listen cold for timing-chain rattle on 1.2 MPI (CGPA) engines.',
            'Check coolant tank around the water pump on EA211 1.0 MPI cars.',
            'Verify base Trendline cars actually include split-folding rear seats and AC.'
          ],
          de: [
            'Beim 1.2 MPI (CGPA) kalt auf Rasseln der Steuerkette achten.',
            'Beim 1.0 MPI (EA211) Kühlmittelbehälter und Wasserpumpe prüfen.',
            'Bei Trendline prüfen, ob Klimaanlage und geteilte Rückbank verbaut sind.'
          ],
          ru: [
            'На 1.2 MPI (CGPA) послушайте цепь ГРМ на холодном пуске.',
            'На 1.0 MPI (EA211) осмотрите помпу и уровень антифриза.',
            'В базе Trendline проверьте наличие кондиционера и складной спинки.'
          ]
        },
        savingsNote: {
          en: 'Naturally aspirated MPI motors skip turbo, high-pressure injector, and DPF bills altogether.',
          de: 'Saugmotoren sparen teure Turbo-, Direkteinspritz- und Partikelfilter-Reparaturen.',
          ru: 'Атмосферные MPI избавляют от расходов на турбину, прямой впрыск и сажевый фильтр.'
        },
        market: {
          supplyDemand: {
            en: 'Massive EU supply; clean Comfortline cars sell within days.',
            de: 'Riesiges Angebot; gepflegte Comfortline-Wagen sind schnell verkauft.',
            ru: 'Огромный выбор; ухоженные Comfortline уходят за считанные дни.'
          },
          sweetSpot: {
            en: '2015–2017 6C 1.0 MPI (75) Comfortline under 90,000 km (€6,400–€7,400).',
            de: '2015–2017 6C 1.0 MPI (75) Comfortline unter 90 Tkm (6.400–7.400 €).',
            ru: '2015–2017 6C 1.0 MPI (75) Comfortline до 90 тыс. км (€6 400–7 400).'
          },
          outlook3to5yr: {
            en: 'Slow, predictable depreciation backed by first-time driver demand.',
            de: 'Sehr langsamer Wertverlust dank hoher Nachfrage bei Fahranfängern.',
            ru: 'Медленное снижение цены благодаря спросу новичков.'
          }
        },
        watchoutExtra: {
          en: [
            'Inspect front brake discs and clutch bite on former learner or city-only cars.',
            'Check door-lock microswitches and rear tailgate latch operation.'
          ],
          de: [
            'Bremsscheiben und Kupplung bei ehemaligen Stadt-/Fahrschulwagen prüfen.',
            'Türschloss-Mikroschalter und Heckklappenschloss durchtesten.'
          ],
          ru: [
            'Проверьте диски и сцепление на бывших городских или учебных авто.',
            'Протестируйте микрики дверных замков и замок багажника.'
          ]
        }
      },
      'turbo-petrol': {
        stats: {
          en: [
            {
              source: 'TÜV Report',
              value: 'Above Average (6C)',
              note: 'EA211 facelift cars outperform early EA111 chain models.'
            },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Solid Score',
              note: 'Water-pump leaks & early 1.2 chain issues are the main callouts.'
            },
            {
              source: 'Owner Survey',
              value: '92% Satisfaction',
              note: '6C 1.2 TSI (90/110) manual widely rated the best all-round Polo.'
            }
          ],
          de: [
            {
              source: 'TÜV-Report',
              value: 'Über Schnitt (6C)',
              note: 'EA211-Facelift klar robuster als frühe EA111-Kettenmotoren.'
            },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Solide Bilanz',
              note: 'Wasserpumpenmodul & frühe 1.2-Kette sind Hauptursachen.'
            },
            {
              source: 'Käufer-Feedback',
              value: '92 % Zufriedenheit',
              note: '6C 1.2 TSI (90/110) Schalter gilt als bester Allround-Polo.'
            }
          ],
          ru: [
            {
              source: 'Отчёт TÜV',
              value: 'Выше среднего (6C)',
              note: 'Рестайлинг EA211 надёжнее ранних цепных EA111.'
            },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Хороший результат',
              note: 'Основные обращения — помпа и цепь раннего 1.2 TSI.'
            },
            {
              source: 'Опрос владельцев',
              value: '92% довольны',
              note: '6C 1.2 TSI (90/110) МКПП — лучший универсальный Polo.'
            }
          ]
        },
        extendedChecks: {
          en: [
            'Inspect water-pump/thermostat housing for pink coolant crust on all EA211 cars.',
            'Confirm updated timing-chain kit invoice on 2009–2013 6R 1.2 TSI models.',
            'Test DQ200 7-DSG warm in 2nd gear for clutch shudder or hesitation.'
          ],
          de: [
            'Wasserpumpenmodul bei allen EA211 auf rosa Kühlmittelreste prüfen.',
            'Beim 6R 1.2 TSI (2009–2013) Rechnung für verstärkten Kettensatz zeigen lassen.',
            'DQ200 7-DSG warm im 2. Gang auf Kupplungsrupfen testen.'
          ],
          ru: [
            'Осмотрите модуль помпы EA211 на следы розового антифриза.',
            'На 6R 1.2 TSI (2009–2013) требуйте чек замены цепи ГРМ.',
            'Проверьте прогретый DQ200 на 2-й передаче на отсутствие рывков.'
          ]
        },
        savingsNote: {
          en: 'Choosing a 6C EA211 manual avoids both EA111 timing-chain replacements and DQ200 DSG rebuilds.',
          de: 'Ein 6C-EA211-Handschalter spart sowohl Steuerketten- als auch DQ200-DSG-Folgekosten.',
          ru: 'Механический 6C EA211 избавляет и от замены цепи EA111, и от ремонта сухого DSG.'
        },
        market: {
          supplyDemand: {
            en: 'High demand for clean 6C Comfortline/Highline manuals with LED lights.',
            de: 'Sehr hohe Nachfrage nach 6C Comfortline/Highline Schaltern mit LED.',
            ru: 'Высокий спрос на 6C Comfortline/Highline на механике с LED-фарами.'
          },
          sweetSpot: {
            en: '2015–2017 6C 1.2 TSI (90/110) Comfortline MT under 110,000 km (€7,100–€8,600).',
            de: '2015–2017 6C 1.2 TSI (90/110) Comfortline Schalter unter 110 Tkm (7.100–8.600 €).',
            ru: '2015–2017 6C 1.2 TSI (90/110) Comfortline МКПП до 110 тыс. км (€7 100–8 600).'
          },
          outlook3to5yr: {
            en: 'Strong residual value retention thanks to Euro 6 status and belt drive.',
            de: 'Sehr hoher Werterhalt dank Euro-6-Norm und Zahnriemen.',
            ru: 'Высокая остаточная стоимость благодаря Euro 6 и ремню ГРМ.'
          }
        },
        watchoutExtra: {
          en: [
            'Check BlueGT 1.4 ACT cars for non-OEM remaps or lowered aftermarket coils.',
            'Test front wishbone rear bushes over speed bumps for knocking.'
          ],
          de: [
            'BlueGT 1.4 ACT auf Chiptuning oder Nachrüst-Fahrwerke prüfen.',
            'Hintere Querlenkerbuchsen über Bodenwellen auf Poltern testen.'
          ],
          ru: [
            'Проверьте BlueGT 1.4 ACT на отсутствие чип-тюнинга и чужой подвески.',
            'Послушайте сайлентблоки передних рычагов на лежачих полицейских.'
          ]
        }
      },
      'diesel-cr': {
        stats: {
          en: [
            {
              source: 'TÜV Report',
              value: 'Average (High Miles)',
              note: 'Strong chassis durability; emissions & EGR items drive defects.'
            },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Moderate',
              note: 'EGR coolers, injectors, and stuck EA288 water pumps dominate.'
            },
            {
              source: 'Owner Survey',
              value: '86% Satisfaction',
              note: 'Loved for 4.0–4.6 L/100km economy by high-mileage commuters.'
            }
          ],
          de: [
            {
              source: 'TÜV-Report',
              value: 'Durchschnitt (Vielfahrer)',
              note: 'Solide Substanz; AGR & Abgaswerte verursachen die meisten Mängel.'
            },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Mittelmäßig',
              note: 'AGR-Kühler, Injektoren & klemmende EA288-Pumpen dominieren.'
            },
            {
              source: 'Käufer-Feedback',
              value: '86 % Zufriedenheit',
              note: 'Von Pendlern wegen 4,0–4,6 L/100km Realverbrauch geschätzt.'
            }
          ],
          ru: [
            {
              source: 'Отчёт TÜV',
              value: 'Средний (большие пробеги)',
              note: 'Крепкое шасси; замечания чаще по EGR и экологии.'
            },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Умеренный',
              note: 'Основные поломки: EGR, форсунки и помпа EA288.'
            },
            {
              source: 'Опрос владельцев',
              value: '86% довольны',
              note: 'Ценят за реальные 4,0–4,6 л/100 км на трассе.'
            }
          ]
        },
        extendedChecks: {
          en: [
            'Inspect cold start for injector knock or blue-grey smoke.',
            'Verify EGR cooler replacement receipt on 6R EA189 diesels.',
            'Confirm timing belt interval and water-pump swap on 6C 1.4 TDI cars.'
          ],
          de: [
            'Kaltstart auf Injektor-Nageln oder bläulich-grauen Rauch prüfen.',
            'Beim 6R EA189-Diesel nach AGR-Kühler-Tauschbeleg fragen.',
            'Beim 6C 1.4 TDI Zahnriemen- und Wasserpumpen-Service belegen lassen.'
          ],
          ru: [
            'На холодном запуске проверьте стук форсунок и цвет выхлопа.',
            'На 6R EA189 уточните историю замены охладителя EGR.',
            'На 6C 1.4 TDI проверьте замену ремня ГРМ и помпы.'
          ]
        },
        savingsNote: {
          en: 'Only pays off above ~18,000 km/year of highway driving; city-only use risks costly DPF and EGR repairs.',
          de: 'Lohnt sich erst ab ca. 18.000 km/Jahr Langstrecke; Kurzstrecke riskiert teure DPF-/AGR-Schäden.',
          ru: 'Окупается при пробегах от ~18 000 км/год по трассе; город быстро губит DPF и EGR.'
        },
        market: {
          supplyDemand: {
            en: 'Modest prices on Euro 5 6R diesels; Euro 6 1.4 TDI commands a premium.',
            de: 'Günstige Preise bei Euro-5-6R-Dieseln; Euro-6-1.4-TDI deutlich teurer.',
            ru: 'Доступные цены на дизели 6R Euro 5; Euro 6 1.4 TDI заметно дороже.'
          },
          sweetSpot: {
            en: '2015–2017 6C 1.4 TDI (90) Comfortline MT with documented belt/pump service (€6,800–€7,800).',
            de: '2015–2017 6C 1.4 TDI (90) Comfortline Schalter mit belegter Wartung (6.800–7.800 €).',
            ru: '2015–2017 6C 1.4 TDI (90) Comfortline МКПП с историей ТО (€6 800–7 800).'
          },
          outlook3to5yr: {
            en: 'Steady value on Euro 6 6C models; softer resale on Euro 5 6R diesels.',
            de: 'Stabiler Wert bei Euro-6-6C; schwächerer Restwert bei Euro-5-6R.',
            ru: 'Стабильная цена у Euro 6 6C; ниже ликвидность у Euro 5 6R.'
          }
        },
        watchoutExtra: {
          en: [
            'Check dual-mass flywheel noise at shutdown on 1.6 TDI (105) and 1.4 TDI.',
            'Inspect oil filler cap for diesel dilution or sludge.'
          ],
          de: [
            'Beim Abstellen auf Zweimassenschwungrad-Klappern achten (1.6 TDI 105 / 1.4 TDI).',
            'Öleinfülldeckel auf Kraftstoffgeruch oder Schlamm prüfen.'
          ],
          ru: [
            'Слушайте двухмассовый маховик при глушении (1.6 TDI 105 / 1.4 TDI).',
            'Осмотрите маслозаливную горловину на запах топлива и эмульсию.'
          ]
        }
      }
    },
    trimsData: {
      sectionTitle: {
        en: 'EU / DE Trim Levels',
        de: 'EU / DE Ausstattungslinien',
        ru: 'Европейские комплектации'
      },
      sectionHint: {
        en: 'Used-market price gaps reflect comparable mileage and condition',
        de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand',
        ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии'
      },
      faceliftTitle: {
        en: '6R → 6C Facelift Upgrades (04/2014)',
        de: '6R → 6C Facelift-Upgrades (04/2014)',
        ru: 'Обновления рестайлинга 6R → 6C (04/2014)'
      },
      faceliftKicker: {
        en: '6C Facelift',
        de: '6C Facelift',
        ru: 'Рестайлинг 6C'
      },
      trims: [
        {
          id: 'trendline',
          tierClass: 'tier-1',
          tier: {
            en: 'Entry',
            de: 'Basis',
            ru: 'Базовая'
          },
          name: {
            en: 'Trendline',
            de: 'Trendline',
            ru: 'Trendline'
          },
          delta: {
            en: '-€700 – €1,100',
            de: '-700 – 1.100 €',
            ru: '-€700 – €1 100'
          },
          isSweetSpot: false,
          summary: {
            en: 'Fleet-oriented base trim with steel wheels; AC and split rear seat were often optional on early 6R.',
            de: 'Nüchterne Basis mit Stahlfelgen; Klima & geteilte Rückbank beim frühen 6R oft nur optional.',
            ru: 'Базовая версия на штампованных дисках; кондиционер и складная спинка часто были опцией.'
          },
          highlights: {
            en: ['ESP & 6 Airbags', 'Steel Wheels'],
            de: ['ESP & 6 Airbags', 'Stahlfelgen'],
            ru: ['ESP и 6 подушек', 'Стальные диски']
          }
        },
        {
          id: 'comfortline',
          tierClass: 'tier-4',
          tier: {
            en: 'Recommended',
            de: 'Empfehlung',
            ru: 'Рекомендуем'
          },
          name: {
            en: 'Comfortline',
            de: 'Comfortline',
            ru: 'Comfortline'
          },
          delta: {
            en: 'Baseline',
            de: 'Preis-Basis',
            ru: 'База цены'
          },
          isSweetSpot: true,
          summary: {
            en: 'Most common & best-value trim: soft-touch dash, body-colored mirrors, split seat, and common 15" alloys & LEDs.',
            de: 'Häufigste & beste Wahl: Soft-Touch-Cockpit, lackierte Spiegel, geteilte Bank, oft 15"-Alus & LED-Licht.',
            ru: 'Самая популярная версия: мягкая панель, окрашенные зеркала, спинка 60/40, часто литьё 15" и LED.'
          },
          highlights: {
            en: ['Soft-Touch Dash', 'Body-Colored Mirrors', '60/40 Split Seat'],
            de: ['Soft-Touch-Cockpit', 'Lackierte Spiegel', '60/40 Rückbank'],
            ru: ['Мягкая панель', 'Зеркала в цвет', 'Спинка 60/40']
          }
        },
        {
          id: 'highline',
          tierClass: 'tier-6',
          tier: {
            en: 'Upper',
            de: 'Gehoben',
            ru: 'Высокая'
          },
          name: {
            en: 'Highline',
            de: 'Highline',
            ru: 'Highline'
          },
          delta: {
            en: '+€800 – €1,400',
            de: '+800 – 1.400 €',
            ru: '+€800 – €1 400'
          },
          isSweetSpot: false,
          summary: {
            en: 'Adds sport seats, front fog lights, chrome trim, Climatronic & leather multifunction wheel.',
            de: 'Mit Sportsitzen, Nebelscheinwerfern, Chromdetails, Climatronic & Leder-Multifunktionslenkrad.',
            ru: 'Спортивные сиденья, противотуманки, хром, климат-контроль и кожаный мультируль.'
          },
          highlights: {
            en: ['Sport Seats', 'Climatronic', 'Leather MFSW'],
            de: ['Sportsitze', 'Climatronic', 'Lederlenkrad'],
            ru: ['Спорт-сиденья', 'Климат-контроль', 'Кожаный руль']
          }
        },
        {
          id: 'crosspolo',
          tierClass: 'tier-5',
          tier: {
            en: 'Lifestyle',
            de: 'Lifestyle',
            ru: 'Лайфстайл'
          },
          name: {
            en: 'CrossPolo',
            de: 'CrossPolo',
            ru: 'CrossPolo'
          },
          delta: {
            en: '+€900 – €1,500',
            de: '+900 – 1.500 €',
            ru: '+€900 – €1 500'
          },
          isSweetSpot: false,
          summary: {
            en: 'Raised 15 mm suspension, roof rails, plastic wheel-arch cladding & 17" alloys (FWD only).',
            de: '15 mm höheres Fahrwerk, Dachreling, Radlauf-Beplankung & 17"-Alus (weiterhin Frontantrieb).',
            ru: 'Клиренс +15 мм, рейлинги, пластиковый обвес и 17" диски (только передний привод).'
          },
          highlights: {
            en: ['+15 mm Clearance', 'Roof Rails', '17" Alloys'],
            de: ['+15 mm Bodenfreiheit', 'Dachreling', '17"-Alus'],
            ru: ['+15 мм клиренс', 'Рейлинги', '17" диски']
          }
        },
        {
          id: 'bluegt',
          tierClass: 'tier-8',
          tier: {
            en: 'Flagship',
            de: 'Topmodell',
            ru: 'Флагман'
          },
          name: {
            en: 'BlueGT',
            de: 'BlueGT',
            ru: 'BlueGT'
          },
          delta: {
            en: '+€2,200 – €3,200',
            de: '+2.200 – 3.200 €',
            ru: '+€2 200 – €3 200'
          },
          isSweetSpot: false,
          summary: {
            en: '1.4 TSI ACT (150 HP) exclusive trim: -15 mm sport chassis, Alcantara seats, twin exhaust & 17" alloys.',
            de: 'Exklusiv für 1.4 TSI ACT (150 PS): 15 mm tieferes Sportfahrwerk, Alcantara-Sitze & Doppelendrohr.',
            ru: 'Только для 1.4 TSI ACT (150 л.с.): занижение -15 мм, алькантара и двойной выхлоп.'
          },
          highlights: {
            en: ['150 HP ACT', 'Sport Chassis -15 mm', 'Alcantara Trim'],
            de: ['150 PS ACT', 'Sportfahrwerk -15 mm', 'Alcantara-Sitze'],
            ru: ['150 л.с. ACT', 'Спорт-шасси -15 мм', 'Алькантара']
          }
        }
      ],
      matrix: [
        {
          feature: {
            en: 'Soft-Touch Upper Dash',
            de: 'Unterschäumtes Cockpit',
            ru: 'Мягкая панель'
          },
          vals: ['no', 'std', 'std', 'std', 'std']
        },
        {
          feature: {
            en: '60/40 Split-Fold Rear Seat',
            de: 'Geteilte Rückbank (60/40)',
            ru: 'Складная спинка 60/40'
          },
          vals: ['opt', 'std', 'std', 'std', 'std']
        },
        {
          feature: {
            en: 'Alloy Wheels (15–17")',
            de: 'Leichtmetallfelgen (15–17")',
            ru: 'Литые диски (15–17")'
          },
          vals: ['no', 'opt', 'std', 'std', 'std']
        },
        {
          feature: {
            en: 'Front Fog Lights',
            de: 'Nebelscheinwerfer vorn',
            ru: 'Противотуманные фары'
          },
          vals: ['no', 'opt', 'std', 'std', 'std']
        },
        {
          feature: {
            en: 'Climatronic Auto AC',
            de: 'Climatronic Klimaautomatik',
            ru: 'Климат-контроль Climatronic'
          },
          vals: ['no', 'opt', 'std', 'opt', 'opt']
        },
        {
          feature: {
            en: 'LED Headlights (6C)',
            de: 'LED-Scheinwerfer (6C)',
            ru: 'LED-фары (6C)'
          },
          vals: ['no', 'opt', 'opt', 'opt', 'opt']
        },
        {
          feature: {
            en: 'Front Assist AEB (6C)',
            de: 'Front Assist Notbrems (6C)',
            ru: 'Автоторможение Front Assist'
          },
          vals: ['no', 'opt', 'opt', 'opt', 'opt']
        },
        {
          feature: {
            en: 'Sport Chassis (-15 mm)',
            de: 'Sportfahrwerk (-15 mm)',
            ru: 'Спорт-подвеска (-15 мм)'
          },
          vals: ['no', 'no', 'opt', 'no', 'std']
        }
      ],
      interiorNotes: {
        en: [
          'Clean analog dials with crisp white backlighting and sturdy rotary climate controls.',
          'Comfortline and above add a noticeably nicer slush-molded upper dash than Trendline.'
        ],
        de: [
          'Gut ablesbare Instrumente mit weißer Beleuchtung und echte Drehregler für die Klima.',
          'Ab Comfortline spürbar hochwertigeres, unterschäumtes Armaturenbrett.'
        ],
        ru: [
          'Читаемые приборы с белой подсветкой и удобные крутилки климата.',
          'С Comfortline верх панели мягкий и выглядит заметно дороже базы.'
        ]
      },
      cabinByPowertrain: {
        petrol: {
          en: '4-cyl 1.2 TSI / 1.4 MPI idle smoothly; 1.0 MPI/TSI triples have a faint thrum.',
          de: 'Vierzylinder 1.2 TSI / 1.4 MPI laufen sehr ruhig; 1.0er Dreizylinder leicht kernig.',
          ru: '4-цил. 1.2 TSI / 1.4 MPI работают тихо; у 1.0 R3 лёгкая вибрация.'
        },
        diesel: {
          en: '1.6 TDI feels calmer than the gruff 3-cyl 1.2 TDI and 1.4 TDI at city speeds.',
          de: '1.6 TDI wirkt im Stadtverkehr ruhiger als die kernigen Dreizylinder 1.2/1.4 TDI.',
          ru: '1.6 TDI в городе мягче и тише, чем трёхцилиндровые 1.2 и 1.4 TDI.'
        }
      },
      faceliftUpgrades: {
        en: [
          'Switched petrol lineup to belt-driven EA211 (1.0 MPI/TSI & 1.2 TSI 90/110) and diesel to Euro 6 EA288 1.4 TDI.',
          'Added optional LED headlights, MIB touch infotainment, electromechanical steering, and Front Assist AEB.',
          'Refreshed bumpers with chrome accent bar and sharper 6C faceted rear taillights.'
        ],
        de: [
          'Umstellung auf EA211-Zahnriemen-Benziner (1.0 MPI/TSI & 1.2 TSI 90/110) sowie Euro-6-EA288 1.4 TDI.',
          'Neu optional: LED-Scheinwerfer, MIB-Touchscreen, elektromechanische Lenkung & Front Assist.',
          'Überarbeitete Stoßfänger mit Chromleiste und modernere 6C-Rückleuchten.'
        ],
        ru: [
          'Переход на ременные бензиновые EA211 (1.0 MPI/TSI и 1.2 TSI 90/110) и дизель Euro 6 EA288 1.4 TDI.',
          'Появились опциональные LED-фары, мультимедиа MIB, новый электроусилитель и Front Assist.',
          'Обновлённые бамперы с хром-полосой и гранёные задние фонари 6C.'
        ]
      }
    }
  }
});
