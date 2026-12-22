registerAutoDuelVehicle({
  roster: {
    id: 'vw-tiguan-5n',
    number: '52',
    carType: 'suv',
    gridOrder: 52,
    gridLabel: 'VW Tiguan (5N)',
    yearMake: '2007-2016 VOLKSWAGEN',
    shortTitle: 'TIGUAN (5N)',
    fullName: '2007-2016 Volkswagen Tiguan (5N)',
    rarityClass: 'rarity-common',
    rarityLabel: { en: 'COMPACT SUV BENCHMARK', de: 'KOMPAKT-SUV-KLASSIKER', ru: 'БЕСТСЕЛЛЕР SUV' },
    drivetrain: 'AWD',
    image: 'assets/vw-tiguan-5n.webp',
    defaultEngineId: '2.0-tdi-140',
    productionSite: { country: 'DE', en: 'Germany (Wolfsburg)', de: 'Deutschland (Wolfsburg)', ru: 'Германия (Вольфсбург)' },
    sharedSpecs: {
      rustProtection: '@rustVeryGood',
      suspensionWear: '@suspMultiLink',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: { en: 'Composed Comfort · Firm R-Line', de: 'Komfortables SUV · Straffes R-Line', ru: 'Комфортная · Плотный R-Line' },
      highwayNoise: { en: '~69 dB · Quiet SUV Cabin', de: '~69 dB · Ruhiger SUV-Innenraum', ru: '~69 дБ · Тихий салон SUV' },
      cabinMaterials: { en: 'Soft-Touch Dash · Durable Cloth', de: 'Soft-Touch-Cockpit · Robuste Stoffe', ru: 'Мягкий пластик · Прочная ткань' },
      controls: '@physButtons',
      turningCircle: '12.0 m',
      visibility: { en: 'High Seating · Wide C-Pillars', de: 'Hohe Sitzposition · Breite C-Säule', ru: 'Высокая посадка · Широкие стойки' },
      euroNcap: '★★★★★ (2009)',
      safetyTech: {
        en: '✓ ESP · ✓ 6 Airbags · Opt. ParkAssist',
        de: '✓ ESP · ✓ 6 Airbags · Opt. ParkAssist',
        ru: '✓ ESP · ✓ 6 подушек · Опц. ParkAssist'
      },
      rearRoom: { en: 'Sliding Bench · Generous Headroom', de: 'Schiebe-Rückbank · Viel Kopffreiheit', ru: 'Сдвижной ряд · Много места сверху' },
      isofixEntry: { en: '✓ 2× ISOFIX · High Door Access', de: '✓ 2× ISOFIX · Bequemer Einstieg', ru: '✓ 2× ISOFIX · Удобная посадка' },
      bootVolume: '470 L / 1,510 L',
      seatUtility: { en: '60/40 Sliding & Folding Bench', de: '60/40 verschieb- & klappbare Bank', ru: 'Сдвижная спинка 60/40' },
      payloadRoof: '580 kg · 100 kg Roof',
      driveline: '@awdHaldex',
      chassisFeel: { en: 'Plantable & Golf-Like Balance', de: 'Sicher & Pkw-ähnliches Fahrverhalten', ru: 'Собранное, как у Golf, шасси' },
      tractionDiff: { en: 'FWD or 4MOTION Haldex AWD', de: 'FWD oder 4MOTION Haldex-Allrad', ru: 'FWD или полный 4MOTION Haldex' },
      braking1000: '~36.5 m',
      brakeSetup: '@discs4',
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demFast'
    },
    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            {
              k: 'architecture',
              v: { en: 'VW MQ250 / MQ350 6-Speed Manual', de: 'VW MQ250 / MQ350 6-Gang-Schaltgetriebe', ru: 'VW MQ250 / MQ350 6-ст. МКПП' }
            },
            {
              k: 'gearsStages',
              v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' }
            },
            {
              k: 'fluidService',
              v: { en: '75W Gear Oil (~100,000–120,000 km)', de: '75W Getriebeöl (~100.000–120.000 km)', ru: 'Масло 75W (~100–120 тыс. км)' }
            }
          ],
          note: {
            en: 'Proven VW synchronized 6-speed manual with light throws and strong durability across all Tiguan 5N engines.',
            de: 'Bewährtes VW-6-Gang-Schaltgetriebe mit sauberer Führung und hoher Standfestigkeit.',
            ru: 'Проверенная 6-ст. механика VW с чётким ходом и высоким ресурсом.'
          }
        },
        clutchDmf: '@clutchDmf',
        driveline: '@driveFwd'
      },
      buildQualityRust: { rustProtection: '@rustGalvanized12y', suspensionWear: '@suspMultiLink' },
      electronicsReliability: { starterAlternator: '@starterStandard12v', electronicsRisk: '@elecSimpleEps' },
      rideNoiseComfort: {
        rideTuning: {
          specs: [
            {
              k: 'damperSetup',
              v: {
                en: 'McPherson Front / Multi-Link Rear (DCC opt.)',
                de: 'McPherson vorn / Mehrlenker hinten (DCC opt.)',
                ru: 'McPherson спереди / Многорычажка (DCC опц.)'
              }
            }
          ],
          note: {
            en: 'Well-damped family SUV ride; optional DCC adaptive dampers improve compliance on larger 18–19" R-Line wheels.',
            de: 'Ausgewogener SUV-Komfort; optionales DCC hilft spürbar auf großen 18–19"-Felgen.',
            ru: 'Сбалансированный ход; опция адаптивных амортизаторов DCC смягчает крупные диски.'
          }
        },
        highwayNoise: {
          specs: [
            {
              k: 'cabinNoise130',
              v: { en: '~69 dB(A) at 130 km/h', de: '~69 dB(A) bei 130 km/h', ru: '~69 дБ(А) при 130 км/ч' }
            }
          ],
          note: {
            en: 'Low wind and engine intrusion for a tall first-generation compact SUV.',
            de: 'Geringe Wind- und Motorgeräusche für einen kompakten SUV dieser Bauzeit.',
            ru: 'Невысокий уровень шума ветра и мотора для высокого кроссовера тех лет.'
          }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            {
              k: 'dashTrim',
              v: {
                en: 'Soft-Touch Upper Dash · VW Golf Plus Derived',
                de: 'Soft-Touch-Armaturenbrett · Golf-Plus-Basis',
                ru: 'Мягкая панель · На базе Golf Plus'
              }
            }
          ],
          note: {
            en: 'Ages remarkably well with durable switches, though the upright layout feels older than Tiguan II (AD1).',
            de: 'Alterungsbeständige Schalter und solide Verarbeitung, optisch jedoch klar älter als der Nachfolger.',
            ru: 'Износостойкие кнопки и крепкая сборка, хотя дизайн заметно старше Tiguan II.'
          }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [
            { k: 'turningDiam', v: '12.0 m' },
            { k: 'bodyDimensions', v: '4,426 × 1,809 mm' }
          ],
          note: {
            en: 'Easy compact footprint for urban garages, though steering lock is wider than a Golf.',
            de: 'Handliche Außenmaße für Innenstädte, Wendekreis jedoch spürbar größer als beim Golf.',
            ru: 'Компактные габариты для города, но радиус разворота шире, чем у Golf.'
          }
        },
        visibility: {
          specs: [
            {
              k: 'sightlines',
              v: {
                en: 'Commanding Front View · Thick C-Pillars',
                de: 'Gute Übersicht vorn · Breite C-Säulen',
                ru: 'Хороший обзор вперёд · Широкие стойки'
              }
            }
          ],
          note: {
            en: 'High seating gives great forward sightlines; rear parking sensors or camera are worthwhile.',
            de: 'Hohe Sitzposition sorgt für besten Überblick; Rückfahrkamera oder Sensoren sind empfehlenswert.',
            ru: 'Высокая посадка удобна в потоке; парктроники или камера сзади очень полезны.'
          }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            { k: 'ncapOverall', v: '★★★★★ (2009)' },
            {
              k: 'airbagsCount',
              v: { en: '6 Airbags', de: '6 Airbags', ru: '6 подушек' }
            }
          ],
          note: {
            en: 'Strong crash cell for its era; 5-star Euro NCAP adult protection rating.',
            de: 'Stabile Fahrgastzelle mit 5 Sternen im Euro-NCAP-Crashtest 2009.',
            ru: 'Крепкая силовая структура кузова с оценкой 5 звёзд Euro NCAP 2009.'
          }
        },
        safetyTech: {
          specs: [
            {
              k: 'activeAssists',
              v: {
                en: '✓ ESP · Opt. ParkAssist / Fatigue Alert',
                de: '✓ ESP · Opt. ParkAssist / Müdigkeitserkennung',
                ru: '✓ ESP · Опц. автопарковщик ParkAssist'
              }
            }
          ],
          note: {
            en: 'Facelift models added optional fatigue detection, Light Assist, and Lane Assist.',
            de: 'Facelift-Modelle boten optional Müdigkeitserkennung, Light Assist und Spurhalteassistent.',
            ru: 'После рестайлинга появились контроль усталости, Light Assist и удержание в полосе.'
          }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [
            { k: 'wheelbase', v: '2,604 mm' }
          ],
          note: {
            en: 'Sliding 16 cm rear bench lets you trade legroom against luggage volume in seconds.',
            de: 'Um 16 cm verschiebbare Rückbank schafft flexibel Beinfreiheit oder extra Kofferraum.',
            ru: 'Задний диван двигается на 16 см, меняя баланс между ногами и багажником.'
          }
        },
        isofixEntry: {
          specs: [
            {
              k: 'isofixAccess',
              v: { en: '✓ 2× ISOFIX · Elevated Step-In', de: '✓ 2× ISOFIX · Hoher Einstieg', ru: '✓ 2× ISOFIX · Удобная высота' }
            }
          ],
          note: {
            en: 'High hip point makes strapping in child seats very back-friendly.',
            de: 'Die erhöhte Sitzposition schont beim Anschnallen von Kindersitzen den Rücken.',
            ru: 'Высокая посадка позволяет удобно пристёгивать детские кресла.'
          }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [
            { k: 'bootUpDown', v: '470 L / 1,510 L' }
          ],
          note: {
            en: 'Boxy load bay expands nicely when sliding the rear bench forward; foldable passenger seat fits long cargo.',
            de: 'Gut nutzbarer Kofferraum; umklappbarer Beifahrersitz erlaubt sogar sehr lange Gegenstände.',
            ru: 'Удобный квадратный багажник; складная спинка переднего кресла удобна для длинномеров.'
          }
        },
        seatUtility: {
          specs: [
            {
              k: 'foldingMech',
              v: { en: '60/40 Sliding Bench + Flat Fold', de: '60/40 Schiebe-Bank + flaches Umklappen', ru: 'Сдвижной диван 60/40' }
            }
          ],
          note: {
            en: 'Practical everyday flexibility for strollers, skis, or holiday luggage.',
            de: 'Hohe Alltagstauglichkeit für Kinderwagen, Ski oder Urlaubsgepäck.',
            ru: 'Отличная гибкость для коляски, лыж и багажа в путешествиях.'
          }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [
            { k: 'maxPayload', v: '580 kg' },
            { k: 'roofLoad', v: '100 kg' }
          ],
          note: {
            en: 'Stout 100 kg roof load handles large roof boxes or bikes with ease.',
            de: 'Starke 100 kg Dachlast tragen problemlos große Dachboxen oder Fahrräder.',
            ru: 'Высокая нагрузка на крышу 100 кг рассчитана на крупные боксы и велосипеды.'
          }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [
            { k: 'kerbWeight', v: '1,480–1,680 kg' }
          ],
          note: {
            en: 'Derived from PQ35/PQ46 underpinnings with confident, car-like body control.',
            de: 'Bewährte PQ35/PQ46-Basis sorgt für sicheres, Pkw-ähnliches Handling.',
            ru: 'Проверенная база PQ35/PQ46 даёт понятную, легковую управляемость.'
          }
        },
        tractionDiff: '@tractionFwdOpen'
      },
      brakingPerformance: { braking1000: '@brakingDistDynamic', brakeSetup: '@brakeSetupDiscs4' },
      efficiencyFuel: { realWorldFuel: '@fuelDynamic', tankRange: '@tankDynamic' },
      taxInsuranceNorm: { euroNorm: '@euroDynamic', taxInsurance: '@taxInsDynamic' },
      maintenanceRepairCosts: { timingDrive: '@timingDynamic', serviceWear: '@serviceDynamic' },
      depreciationResale: { valueRetention: '@retentionDynamic', resaleDemand: '@demandDynamic' }
    },
    sharedBuyerFit: {
      cards: {
        tiguanFamilySpace: {
          en: 'You want effortless family versatility: The high seating, sliding rear bench, and 100 kg roof load handle daily errands and holidays easily.',
          de: 'Du suchst maximale Familien-Flexibilität: Hohe Sitzposition, Schiebe-Rückbank und 100 kg Dachlast meistern Alltag und Urlaub.',
          ru: 'Тебе нужна семейная практичность: высокая посадка, сдвижной ряд и крыша 100 кг удобны для города и поездок.'
        },
        tiguanTowingAwd: {
          en: 'You tow caravans or drive in winter mountains: 4MOTION Haldex AWD and up to 2,200–2,500 kg braked towing shine.',
          de: 'Du ziehst Anhänger oder fährst in die Berge: 4MOTION-Allrad und 2.200–2.500 kg Zuglast bieten starke Reserven.',
          ru: 'Ты возишь прицеп или ездишь в горы: полный привод 4MOTION и тяга до 2 200–2 500 кг дают запас уверенности.'
        },
        tiguanEa111Risk: {
          en: 'You want zero engine headaches: Early EA111 chain/twincharger units carry steep piston and timing-chain repair risks.',
          de: 'Du willst absolute Ruhe beim Motor: Frühe EA111-Ketten- und Twincharger-Motoren bergen hohe Reparaturrisiken.',
          ru: 'Ты хочешь беспроблемный мотор: ранние цепные EA111 и Twincharger несут риск дорогого ремонта.'
        },
        tiguanDatedCabin: {
          en: 'You crave modern digital screens: The Golf-Plus-derived cockpit relies on physical dials and dated pre-2015 navigation units.',
          de: 'Du wünschst dir moderne Digital-Displays: Das Cockpit basiert auf dem Golf Plus mit älteren Navis vor 2015.',
          ru: 'Тебе важна современная цифровая панель: салон в стиле Golf Plus использует старые головные устройства.'
        },
        tiguanEa888Thirst: {
          en: 'You watch fuel bills closely: The 2.0 TSI drinks 9–10.5 L/100km and demands oil-consumption verification.',
          de: 'Du achtest stark auf Spritkosten: Der 2.0 TSI verbraucht 9–10,5 L/100km und braucht Ölverbrauchs-Prüfung.',
          ru: 'Ты считаешь расходы на бензин: 2.0 TSI расходует 9–10,5 л/100 км и требует контроля масла.'
        },
        tiguanEuro6Clean: {
          en: 'You want future-proof city access: Late 2015 Euro 6 EA211/EA288 engines combine improved reliability with low emissions.',
          de: 'Du willst freie Fahrt in alle Städte: Späte 2015er Euro-6-Motoren (EA211/EA288) verbinden Haltbarkeit mit Zukunftssicherheit.',
          ru: 'Тебе важен свободный въезд в города: поздние моторы 2015 г. (EA211/EA288) сочетают надёжность и Euro 6.'
        }
      }
    },
    buyerFitGroups: {
      'petrol-ea111': {
        summary: {
          en: 'Affordable entry into a practical compact SUV — buy single-turbo CAXA with chain proof, avoid unverified Twinchargers.',
          de: 'Günstiger Einstieg in den Tiguan 5N — nur CAXA mit Ketten-Nachweis kaufen, ungeprüfte Twincharger meiden.',
          ru: 'Доступный вход в сегмент Tiguan 5N — берите CAXA с заменённой цепью, избегайте непроверенных Twincharger.'
        },
        ideal: ['tiguanFamilySpace', 'globalPetrolCityZones', 'tiguanTowingAwd'],
        skip: ['tiguanEa111Risk', 'tiguanDatedCabin', 'globalHotHatchRunningCosts']
      },
      'petrol-ea211': {
        summary: {
          en: 'The smartest petrol Tiguan 5N: belt-driven Euro 6 reliability, calm running costs, and strong resale value.',
          de: 'Der vernünftigste Benziner im Tiguan 5N: robuster Euro-6-Zahnriemen, gute Kosten und hoher Restwert.',
          ru: 'Самый разумный бензиновый Tiguan 5N: ременной Euro 6, спокойное содержание и высокий спрос.'
        },
        ideal: ['tiguanFamilySpace', 'tiguanEuro6Clean', 'globalPetrolCityZones'],
        skip: ['tiguanDatedCabin', 'globalHotHatchStiff', 'tiguanEa888Thirst']
      },
      'petrol-ea888': {
        summary: {
          en: 'Fast, confident 4MOTION SUV with bulletproof DQ500 DSG — budget for fuel and verify oil-burn/chain history.',
          de: 'Schneller, souveräner 4MOTION-SUV mit starkem DQ500-DSG — Spritkosten und Öl-/Kettenhistorie einplanen.',
          ru: 'Быстрый полноприводный кроссовер с крепкой DQ500 — учитывайте расход и проверьте масло и цепь.'
        },
        ideal: ['tiguanFamilySpace', 'tiguanTowingAwd', 'globalPetrolCityZones'],
        skip: ['tiguanEa888Thirst', 'tiguanDatedCabin', 'globalDieselShortTripRisk']
      },
      'diesel-ea189': {
        summary: {
          en: 'The German market bestseller: proven torque, 1,000+ km range, and top towing strength for highway and family duty.',
          de: 'Der deutsche Bestseller: bewährtes Drehmoment, über 1.000 km Reichweite und starke Zugkraft.',
          ru: 'Хит немецкого рынка: проверенная тяга, 1 000+ км на баке и отличные буксировочные качества.'
        },
        ideal: ['tiguanFamilySpace', 'tiguanTowingAwd', 'globalDieselShortTripRisk'],
        skip: ['tiguanDatedCabin', 'globalPetrolCityZones', 'globalHotHatchStiff']
      },
      'diesel-ea288': {
        summary: {
          en: 'Peak Tiguan 5N: refined Euro 6 EA288 diesel, DQ500 wet DSG, and top resale — priced close to early Tiguan II.',
          de: 'Bester Tiguan 5N: kultivierter Euro-6-EA288, starkes DQ500-DSG und Top-Restwert nahe frühem Tiguan II.',
          ru: 'Лучший Tiguan 5N: тихий Euro 6 EA288, крепкая DQ500 и ликвидность по цене близко к Tiguan II.'
        },
        ideal: ['tiguanFamilySpace', 'tiguanTowingAwd', 'tiguanEuro6Clean'],
        skip: ['tiguanDatedCabin', 'globalDieselShortTripRisk', 'globalPetrolCityZones']
      }
    },
    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Galvanized PQ35 Shell — Check Subframe & Sunroof Drains',
          strengths: ['Galvanized steel body panels resist cosmetic rust well across Europe.'],
          watchouts: [
            'Rear subframe mounts, lower door seals, and clogged panoramic sunroof drains cause water ingress.'
          ],
          beforeYouBuy: [
            'Inspect rear carpets and spare-wheel well for dampness.',
            'Check rear suspension subframe and coil springs for salt corrosion.'
          ]
        },
        de: {
          headline: 'Verzinkte PQ35-Karosserie — Achsträger & Dachabläufe prüfen',
          strengths: ['Verzinkte Karosserie zeigt bei guter Pflege kaum sichtbaren Rost.'],
          watchouts: ['Hinterachsträger, gebrochene Heckfedern und verstopfte Panoramadach-Abläufe prüfen.'],
          beforeYouBuy: [
            'Fußräume und Reserveradmulde auf Feuchtigkeit kontrollieren.',
            'Hinterachsträger und Federn mit Taschenlampe auf Rost prüfen.'
          ]
        },
        ru: {
          headline: 'Оцинкованный кузов PQ35 — проверьте подрамник и дренажи',
          strengths: ['Оцинкованные панели хорошо сопротивляются поверхностной коррозии.'],
          watchouts: ['Задний подрамник, пружины и забитые дренажи панорамной крыши вызывают протечки.'],
          beforeYouBuy: [
            'Проверьте ковры и нишу запаски на сухость.',
            'Осмотрите задний подрамник и пружины на следы соли и коррозии.'
          ]
        }
      }
    },
    dossierGroups: {
      'tiguan-chassis': ['buildQualityRust']
    },
    sharedGearboxes: {
      '6-mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'MQ250 / MQ350 · 6-Speed Manual', de: 'MQ250 / MQ350 · Schaltgetriebe', ru: 'MQ250 / MQ350 · Механика' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' }
      },
      '6-at': {
        category: 'automatic',
        label: { en: '6-Speed Torque Auto', de: '6-Stufen-Wandlerautomatik', ru: '6-ст. Автомат' },
        shortLabel: { en: '6-AT', de: '6-AT', ru: '6-АКПП' },
        subLabel: { en: 'AQ250 (09M) · Torque Converter', de: 'AQ250 (09M) · Wandlerautomatik', ru: 'AQ250 (09M) · Гидроавтомат' },
        specOverrides: { gearbox: '@auto6', clutchDmf: '@torqueConv' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: {
                    en: 'Aisin 09M / AQ250 6-Speed Torque Auto',
                    de: 'Aisin 09M / AQ250 6-Stufen-Wandlerautomatik',
                    ru: 'Aisin 09M / AQ250 6-ст. гидроавтомат'
                  }
                },
                {
                  k: 'gearsStages',
                  v: { en: '6 Forward + Lock-Up Converter', de: '6 Vorwärts + Wandlerüberbrückung', ru: '6 вперёд + блокировка ГТ' }
                },
                {
                  k: 'fluidService',
                  v: { en: 'ATF Fluid Change (~60,000 km)', de: 'ATF-Ölwechsel (~60.000 km)', ru: 'Замена масла ATF (~60 000 км)' }
                }
              ],
              note: {
                en: 'Smooth early pre-facelift automatic with durable hardware when ATF fluid is refreshed every 60,000 km.',
                de: 'Sanfte Vor-Facelift-Automatik mit hoher Haltbarkeit bei ATF-Wechsel alle 60.000 km.',
                ru: 'Плавный дорестайлинговый автомат, надёжный при замене ATF раз в 60 тыс. км.'
              }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 7.9,
            badges: {
              en: ['Smooth Aisin 6-AT', 'Refresh ATF 60k'],
              de: ['Sanfte Aisin 6-AT', 'ATF alle 60 Tkm'],
              ru: ['Плавная Aisin 6-AT', 'ATF раз в 60к']
            }
          }
        },
        dossier: {
          en: {
            headline: 'Durable Aisin 09M Torque Converter — Change ATF Every 60,000 km',
            strengths: ['Smooth creeping and towing with no dual-clutch judder.'],
            watchouts: ['Delayed or flaring 2–3 shifts point to aged ATF or valve-body wear.'],
            beforeYouBuy: ['Test warm Drive-to-Reverse engagement and smooth upshifts on hills.']
          },
          de: {
            headline: 'Robuste Aisin-09M-Wandlerautomatik — ATF alle 60.000 km wechseln',
            strengths: ['Sanftes Rangieren und Anfahren mit Anhänger ohne DSG-Ruckeln.'],
            watchouts: ['Verzögerte 2–3-Schaltungen deuten auf altes ATF oder Schieberkasten hin.'],
            beforeYouBuy: ['Warmgefahrenen Wechsel zwischen D und R sowie Lastwechsel testen.']
          },
          ru: {
            headline: 'Надёжный автомат Aisin 09M — меняйте ATF каждые 60 000 км',
            strengths: ['Плавный старт и буксировка без рывков робота.'],
            watchouts: ['Затяжные переключения 2–3 говорят о старом масле или гидроблоке.'],
            beforeYouBuy: ['Проверьте плавность D/R на прогретой коробке и работу под нагрузкой.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
              action: { en: 'Aisin 09M ATF drain & fill service', de: 'Aisin-09M-ATF-Getriebeölwechsel', ru: 'Замена масла ATF в АКПП Aisin 09M' },
              cost: '€260–€390'
            }
          ],
          critical: []
        }
      },
      '6-dsg-wet': {
        category: 'automatic',
        label: { en: '6-Speed Wet DSG', de: '6-Gang Nass-DSG', ru: '6-ст. Мокрый DSG' },
        shortLabel: { en: '6-DSG', de: '6-DSG', ru: '6-DSG' },
        subLabel: { en: 'DQ250 (02E) · Wet Dual-Clutch', de: 'DQ250 (02E) · Nass-DKG', ru: 'DQ250 (02E) · Мокрый робот' },
        specOverrides: { gearbox: '@dsg6Wet', clutchDmf: '@dualClutchWet' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: { en: 'VW DQ250 (02E) 6-Speed Wet Dual-Clutch', de: 'VW DQ250 (02E) 6-Gang Nass-DSG', ru: 'VW DQ250 (02E) 6-ст. мокрый DSG' }
                },
                {
                  k: 'gearsStages',
                  v: { en: '6 Forward + Reverse (Oil-Bathed)', de: '6 Vorwärts + Rückwärts (Ölbad)', ru: '6 вперёд + задняя (в масле)' }
                },
                {
                  k: 'fluidService',
                  v: { en: 'DSG Oil & Filter (Every 60,000 km)', de: 'DSG-Öl & Filter (alle 60.000 km)', ru: 'Масло DSG и фильтр (60 000 км)' }
                }
              ],
              note: {
                en: 'Proven wet-clutch DSG far more durable than dry DQ200 units when fluid and filter are changed every 60,000 km.',
                de: 'Bewährtes Nass-DSG, deutlich standfester als das trockene DQ200 bei pünktlichem 60.000-km-Service.',
                ru: 'Надёжный мокрый робот, заметно крепче сухого DQ200 при замене масла каждые 60 тыс. км.'
              }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 8.1,
            badges: {
              en: ['Proven Wet DQ250', '60k Oil & Filter'],
              de: ['Bewährtes DQ250', '60 Tkm Öl & Filter'],
              ru: ['Надёжная DQ250', 'Масло и фильтр 60к']
            }
          }
        },
        dossier: {
          en: {
            headline: 'Proven Wet-Clutch DQ250 — Keep Strict 60,000 km Oil Services',
            strengths: ['Crisp shifts and strong thermal capacity compared with dry DQ200.'],
            watchouts: ['Mechatronic unit or dual-mass flywheel noise on skipped fluid changes.'],
            beforeYouBuy: ['Verify stamped 60,000 km DSG fluid/filter changes and smooth creep from rest.']
          },
          de: {
            headline: 'Bewährtes Nass-DQ250 — strikte 60.000-km-Ölwechsel einhalten',
            strengths: ['Schnelle Schaltvorgänge und deutlich stabiler als das trockene DQ200.'],
            watchouts: ['Mechatronik oder ZMS-Rasseln bei überzogenen Ölwechseln.'],
            beforeYouBuy: ['60.000-km-DSG-Service-Nachweis und sanftes Anfahren im Kriechgang prüfen.']
          },
          ru: {
            headline: 'Надёжная мокрая DQ250 — меняйте масло каждые 60 000 км',
            strengths: ['Быстрые переключения и высокий ресурс по сравнению с сухой DQ200.'],
            watchouts: ['Отказы мехатроника или стук маховика при пропусках ТО.'],
            beforeYouBuy: ['Проверьте отметки замены масла DSG каждые 60 тыс. км и плавность старта.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
              action: {
                en: 'DQ250 wet DSG oil & cartridge filter change',
                de: 'DQ250-DSG-Öl- & Filterwechsel',
                ru: 'Замена масла и фильтра DQ250 DSG'
              },
              cost: '€280–€420'
            }
          ],
          critical: []
        }
      },
      '7-dsg-wet': {
        category: 'automatic',
        label: { en: '7-Speed Wet DSG', de: '7-Gang Nass-DSG', ru: '7-ст. Мокрый DSG' },
        shortLabel: { en: '7-DSG', de: '7-DSG', ru: '7-DSG' },
        subLabel: { en: 'DQ500 (0BH) · Wet Dual-Clutch', de: 'DQ500 (0BH) · Nass-DKG', ru: 'DQ500 (0BH) · Мокрый робот' },
        specOverrides: { gearbox: '@dsg7Wet', clutchDmf: '@dualClutchWet' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: { en: 'VW DQ500 (0BH) 7-Speed Wet Dual-Clutch', de: 'VW DQ500 (0BH) 7-Gang Nass-DSG', ru: 'VW DQ500 (0BH) 7-ст. мокрый DSG' }
                },
                {
                  k: 'gearsStages',
                  v: { en: '7 Forward + Reverse (600 Nm Rated)', de: '7 Vorwärts + Rückwärts (bis 600 Nm)', ru: '7 вперёд + задняя (до 600 Н·м)' }
                },
                {
                  k: 'fluidService',
                  v: { en: 'DSG Oil & Filter (Every 60,000 km)', de: 'DSG-Öl & Filter (alle 60.000 km)', ru: 'Масло DSG и фильтр (60 000 км)' }
                }
              ],
              note: {
                en: 'Heavy-duty commercial-grade wet DSG rated up to 600 Nm — one of the toughest dual-clutch units fitted to any compact SUV.',
                de: 'Extrem robustes Nass-DSG (bis 600 Nm ausgelegt) — eines der haltbarsten Doppelkupplungsgetriebe im Segment.',
                ru: 'Сверхвыносливый мокрый робот (рассчитан на 600 Н·м) — один из самых крепких в классе.'
              }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 8.6,
            badges: {
              en: ['Heavy-Duty DQ500', '600 Nm Wet Rating'],
              de: ['Starkes DQ500-DSG', 'Bis 600 Nm ausgelegt'],
              ru: ['Мощная DQ500', 'Запас до 600 Н·м']
            }
          }
        },
        dossier: {
          en: {
            headline: 'Overbuilt DQ500 7-Speed Wet DSG — Best Gearbox in the Tiguan 5N',
            strengths: ['Rated to 600 Nm — handles heavy towing and highway cruising effortlessly.'],
            watchouts: ['Mechatronic pressure-sensor glitches are rare but possible past 150,000 km.'],
            beforeYouBuy: ['Check 60,000 km oil-change stamps and verify crisp, jerk-free shifts from cold.']
          },
          de: {
            headline: 'Überdimensioniertes DQ500-7-DSG — Bestes Getriebe im Tiguan 5N',
            strengths: ['Für bis zu 600 Nm ausgelegt — meistert Anhängerbetrieb und Langstrecke mühelos.'],
            watchouts: ['Drucksensoren der Mechatronik können über 150.000 km vereinzelt ausfallen.'],
            beforeYouBuy: ['60.000-km-Ölwechsel belegen lassen und ruckfreies Schalten kalt testen.']
          },
          ru: {
            headline: 'Сверхнадёжная DQ500 7-DSG — лучшая коробка в Tiguan 5N',
            strengths: ['Рассчитана на 600 Н·м — без труда переносит прицеп и трассовые нагрузки.'],
            watchouts: ['Датчики давления мехатроника изредка требуют внимания после 150 тыс. км.'],
            beforeYouBuy: ['Проверьте отметки замены масла раз в 60 тыс. км и плавность переключений.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
              action: {
                en: 'DQ500 wet DSG oil & cartridge filter service',
                de: 'DQ500-DSG-Öl- & Filterwechsel',
                ru: 'Замена масла и фильтра DQ500 DSG'
              },
              cost: '€310–€460'
            }
          ],
          critical: []
        }
      }
    },
    engines: [
      {
        id: '1.4-tsi-122',
        engineRef: 'vag-1.4-tsi-ea111-122',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true }
        ],
        buyerFitGroup: 'petrol-ea111',
        dossierGroup: 'tiguan-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 122,
        drivetrain: 'FWD',
        engineBadge: '1.4L TSI • 122 HP',
        engineSubLabel: { en: 'EA111 CAXA (08/2010–05/2015) • FWD', de: 'EA111 CAXA (08/2010–05/2015) • FWD', ru: 'EA111 CAXA (08/2010–05/2015) • FWD' },
        originalMsrp: { en: '€24,575 New', de: '24.575 € Neu', ru: '€24 575 новый' },
        estUsedPrice: '€9,400',
        perkLabel: {
          en: 'Simple Single-Turbo Entry • Watch Chain',
          de: 'Solider Basis-Turbo • Kette prüfen',
          ru: 'Простой базовый турбо • Проверка цепи'
        },
        remarkablePositives: {
          en: [
            'Single-turbo CAXA avoids twincharger piston failures',
            'Smooth 200 Nm pull suits relaxed town driving',
            'Sliding rear bench and 470 L boot stay practical',
            'Elevated driving view and crisp physical dials',
            'Low annual tax and modest insurance banding'
          ],
          de: [
            'Einfacher CAXA-Turbo ohne Twincharger-Kolbenrisiko',
            'Geschmeidige 200 Nm passen gut zum Stadtverkehr',
            'Verschiebbare Rückbank und 470 L Kofferraum',
            'Hohe Sitzposition und klare physische Regler',
            'Günstige Steuer & Versicherung im Unterhalt'
          ],
          ru: [
            'Простой турбо CAXA без проблем Twincharger',
            'Плавные 200 Н·м удобны в городском потоке',
            'Сдвижной задний ряд и багажник 470 л',
            'Высокая посадка и физические кнопки климата',
            'Низкий налог и доступная страховка'
          ]
        },
        notableNegatives: {
          en: [
            'EA111 timing chain tensioner risks cold-start rattle',
            'Modest 10.9 s sprint struggles with full holiday load',
            'FWD lacks 4MOTION traction in snow or towing',
            'Panoramic sunroof drains can clog and leak inside',
            'Real-world 7.4–8.2 L/100km adds up on motorways'
          ],
          de: [
            'EA111-Steuerkettenspanner neigt zum Kaltstart-Rasseln',
            '10,9 s Sprint wirkt voll beladen etwas zäh',
            'Ohne Allrad weniger Traktion bei Schnee und Hänger',
            'Panoramadach-Abläufe verstopfen gelegentlich',
            '7,4–8,2 L/100km steigen bei Autobahn-Tempo spürbar'
          ],
          ru: [
            'Натяжитель цепи EA111 требует контроля на холодную',
            'Разгон 10,9 с скромноват с полной загрузкой',
            'Без 4MOTION слабее зацеп зимой и с прицепом',
            'Дренажи панорамной крыши иногда забиваются',
            'Расход 7,4–8,2 л/100 км растёт на трассе'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L I4 TSI 122 (Chain)', de: '1.4L Reihenvierzylinder TSI 122 (Kette)', ru: '1.4L R4 TSI 122 (Цепь)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          driveline: 'FWD · Open Diff',
          towingBraked: '1,800 kg',
          sprint0100: '10.9 s',
          topSpeed: '185 km/h',
          realWorldFuel: '7.4–8.2 L/100km',
          tankRange: '64 L (~820 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: {
            score: 7.7,
            badges: {
              en: ['Robust MQ250 6-MT', 'Light Clutch Feel'],
              de: ['Solide MQ250 6-Gang', 'Leichte Kupplung'],
              ru: ['Крепкая МКПП MQ250', 'Лёгкое сцепление']
            }
          },
          buildQualityRust: {
            score: 7.3,
            badges: {
              en: ['Galvanized PQ35 Shell', 'Solid Cabin · Watch Subframe'],
              de: ['Verzinkte PQ35-Karosserie', 'Solide · Achsträger prüfen'],
              ru: ['Оцинкованный кузов PQ35', 'Крепкий · Осмотр подрамника']
            }
          },
          electronicsReliability: {
            score: 7,
            badges: {
              en: ['Mature VW Electrics', 'Watch Sunroof Drains & EPB'],
              de: ['Ausgereifte VW-Elektrik', 'Dachabläufe & EPB prüfen'],
              ru: ['Зрелая электрика VW', 'Контроль дренажей и EPB']
            }
          },
          rideNoiseComfort: {
            score: 7.4,
            badges: {
              en: ['Composed SUV Ride', '~69 dB Highway Cabin'],
              de: ['Komfortables SUV-Fahrwerk', '~69 dB bei Autobahntempo'],
              ru: ['Комфортная подвеска SUV', '~69 дБ на трассе']
            }
          },
          interiorQualityFeatures: {
            score: 7.5,
            badges: {
              en: ['Physical Climate Dials', 'Solid Soft-Touch Dash'],
              de: ['Echte Klima-Drehregler', 'Solides Soft-Touch-Cockpit'],
              ru: ['Физические крутилки климата', 'Качественный мягкий пластик']
            }
          },
          visibilityManeuverability: {
            score: 7.6,
            badges: {
              en: ['High Seating Position', '4.43 m Easy Footprint'],
              de: ['Hohe Sitzposition', 'Kompakte 4,43 m Länge'],
              ru: ['Высокая посадка', 'Компактные 4,43 м длины']
            }
          },
          safetyProtection: {
            score: 7.2,
            badges: {
              en: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Standard'],
              de: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Serie'],
              ru: ['5★ Euro NCAP (2009)', '6 подушек и ESP в базе']
            }
          },
          passengerSpaceErgonomics: {
            score: 7.8,
            badges: {
              en: ['Sliding Rear Bench', 'Airy Upright Headroom'],
              de: ['Verschiebbare Rückbank', 'Luftige Kopffreiheit'],
              ru: ['Сдвижной задний ряд', 'Большой запас над головой']
            }
          },
          interiorBootSpace: {
            score: 7.8,
            badges: {
              en: ['470–1,510 L Boot', 'Practical Upright Bay'],
              de: ['470–1.510 L Kofferraum', 'Praktisches Ladeformat'],
              ru: ['Багажник 470–1 510 л', 'Удобная форма проёма']
            }
          },
          payloadTowing: {
            score: 8.9,
            badges: {
              en: ['1,800 kg Braked', '100 kg Roof Load'],
              de: ['1.800 kg Zuglast', '100 kg Dachlast'],
              ru: ['Прицеп 1 800 кг', 'Крыша 100 кг']
            }
          },
          accelerationOvertaking: {
            score: 5.4,
            badges: {
              en: ['0–100 km/h: 10.9 s', '185 km/h Top Speed'],
              de: ['0–100 km/h: 10,9 s', '185 km/h Spitze'],
              ru: ['0–100 км/ч: 10,9 с', 'Макс. 185 км/ч']
            }
          },
          handlingAgility: {
            score: 7.2,
            badges: {
              en: ['Neutral FWD Balance', 'Light Steering'],
              de: ['Sicheres FWD-Fahrverhalten', 'Leichte Lenkung'],
              ru: ['Понятный FWD-баланс', 'Лёгкий руль']
            }
          },
          brakingPerformance: {
            score: 7.4,
            badges: {
              en: ['4× Discs · ~36.8 m', 'Sure-Footed Stop'],
              de: ['4× Scheiben · ~36,8 m', 'Standfeste Bremse'],
              ru: ['4× диски · ~36,8 m', 'Надёжное торможение']
            }
          },
          efficiencyFuel: {
            score: 5.8,
            badges: {
              en: ['7.4–8.2 L/100km', '64 L Tank'],
              de: ['7,4–8,2 L/100km', '64 L Tank'],
              ru: ['7,4–8,2 л/100 км', 'Бак 64 л']
            }
          },
          taxInsuranceNorm: {
            score: 7.7,
            badges: {
              en: ['Euro 5 · Low Tax'],
              de: ['Euro 5 · Günstige Steuer'],
              ru: ['Euro 5 · Малый налог']
            }
          },
          maintenanceRepairCosts: {
            score: 7.0,
            badges: {
              en: ['Budget For Chain Job'],
              de: ['Kette einplanen'],
              ru: ['Учесть замену цепи']
            },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: {
                    en: 'Spark plugs, coil inspection & coolant check',
                    de: 'Zündkerzen, Zündspulen & Kühlmittel prüfen',
                    ru: 'Свечи, проверка катушек и антифриза'
                  },
                  cost: '€190–€290'
                },
                {
                  when: { en: '80,000–100,000 km', de: '80.000–100.000 km', ru: '80–100 тыс. км' },
                  action: {
                    en: 'Cold-start timing chain rattle inspection',
                    de: 'Steuerkette beim Kaltstart auf Rasseln prüfen',
                    ru: 'Проверка цепи ГРМ при холодном запуске'
                  },
                  cost: '€80–€140'
                }
              ],
              critical: [
                {
                  when: { en: '85,000–125,000 km', de: '85.000–125.000 km', ru: '85–125 тыс. км' },
                  action: {
                    en: 'Timing chain & tensioner kit replacement',
                    de: 'Steuerketten-Satz inkl. Kettenspanner erneuern',
                    ru: 'Замена комплекта цепи ГРМ и натяжителя'
                  },
                  cost: '€750–€1,150',
                  risk: {
                    en: 'Chain jump bends intake/exhaust valves',
                    de: 'Kettenübersprung verursacht Ventil-Kollision',
                    ru: 'Перескок цепи загибает клапаны'
                  },
                  damage: '€3,000–€4,500'
                },
                {
                  when: { en: '95,000–145,000 km', de: '95.000–145.000 km', ru: '95–145 тыс. км' },
                  action: {
                    en: 'Turbo wastegate actuator & coolant pump',
                    de: 'Turbolader-Wastegate & Wasserpumpe',
                    ru: 'Актуатор турбины и водяная помпа'
                  },
                  cost: '€480–€850',
                  risk: {
                    en: 'Boost loss or sudden coolant leak',
                    de: 'Ladedruckverlust oder Kühlmittelverlust',
                    ru: 'Потеря наддува или утечка антифриза'
                  },
                  damage: '€1,600–€2,600'
                }
              ]
            }
          },
          depreciationResale: {
            score: 9.3,
            badges: {
              en: ['Steady Private Demand'],
              de: ['Stabile Nachfrage'],
              ru: ['Стабильный спрос']
            }
          }
        }
      },
      {
        id: '1.4-tsi-125',
        engineRef: 'vag-1.4-tsi-125',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true }
        ],
        buyerFitGroup: 'petrol-ea211',
        dossierGroup: 'tiguan-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 125,
        drivetrain: 'FWD',
        engineBadge: '1.4L TSI • 125 HP',
        engineSubLabel: { en: 'EA211 CZCA (05/2015–01/2016) • FWD', de: 'EA211 CZCA (05/2015–01/2016) • FWD', ru: 'EA211 CZCA (05/2015–01/2016) • FWD' },
        originalMsrp: { en: '€25,975 New', de: '25.975 € Neu', ru: '€25 975 новый' },
        estUsedPrice: '€12,800',
        perkLabel: {
          en: '✦ Belt-Driven EA211 • Euro 6 Petrol Pick',
          de: '✦ Zahnriemen-EA211 • Euro-6-Benziner-Tipp',
          ru: '✦ Ременной EA211 • Лучший базовый бензин'
        },
        remarkablePositives: {
          en: [
            'Belt-driven EA211 fixes old EA111 chain failures',
            'Crisp 200 Nm torque from 1,400 rpm in city traffic',
            'Sliding rear bench and versatile 470 L boot',
            'Quiet ~68 dB cruise with Euro 6 city-zone access',
            'Low tax, simple 6-MT and strong resale values'
          ],
          de: [
            'Zahnriemen-EA211 löst alte EA111-Kettenprobleme',
            'Spritzige 200 Nm ab 1.400 U/min im Stadtverkehr',
            'Verschiebbare Rückbank und variabler 470-L-Kofferraum',
            'Ruhiger ~68-dB-Komfort mit Euro-6-Zufahrt',
            'Günstige Steuer, robuste 6-Gang & starker Restwert'
          ],
          ru: [
            'Ременной EA211 избавлен от проблем старых цепей',
            'Живые 200 Н·м с 1 400 об/мин в городе',
            'Сдвижной задний ряд и удобный багажник 470 л',
            'Тихий салон (~68 дБ) и допуск Euro 6 в города',
            'Низкий налог, надёжная 6-МКПП и высокая ликвидность'
          ]
        },
        notableNegatives: {
          en: [
            'Rare late-2015 build commands a steep price premium',
            'Plastic water-pump module can seep coolant with age',
            'FWD only — no 4MOTION traction for heavy towing',
            '10.6 s sprint feels modest fully loaded uphill',
            'High-speed motorway economy climbs near 7.8 L'
          ],
          de: [
            'Seltene späte 2015er-Baujahre kosten deutlich Aufpreis',
            'Kunststoff-Wasserpumpe schwitzt teils im Alter',
            'Nur Frontantrieb — kein 4MOTION für schwere Hänger',
            '10,6 s Sprint wirkt bergauf voll beladen verhalten',
            'Verbrauch steigt auf schnellen Autobahnen Richtung 7,8 L'
          ],
          ru: [
            'Редкие поздние машины 2015 года заметно дороже',
            'Пластиковый модуль помпы может подтекать с возрастом',
            'Только передний привод без муфты 4MOTION',
            'Разгон 10,6 с скромноват на подъёмах с грузом',
            'На высокой скорости расход приближается к 7,8 л'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L I4 TSI 125 (EA211 Belt)', de: '1.4L Reihenvierzylinder TSI 125 (Riemen)', ru: '1.4L R4 TSI 125 (Ремень)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          driveline: 'FWD · Open Diff',
          towingBraked: '1,800 kg',
          sprint0100: '10.6 s',
          topSpeed: '186 km/h',
          realWorldFuel: '6.9–7.7 L/100km',
          tankRange: '64 L (~875 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierLow'
        },
        subStats: {
          transmissionDriveline: {
            score: 7.8,
            badges: {
              en: ['Smooth MQ250 6-MT', 'Low Service Cost'],
              de: ['Leichte MQ250 6-Gang', 'Geringe Kosten'],
              ru: ['Чёткая МКПП MQ250', 'Недорогой сервис']
            }
          },
          buildQualityRust: {
            score: 7.3,
            badges: {
              en: ['Galvanized PQ35 Shell', 'Solid Cabin · Watch Subframe'],
              de: ['Verzinkte PQ35-Karosserie', 'Solide · Achsträger prüfen'],
              ru: ['Оцинкованный кузов PQ35', 'Крепкий · Осмотр подрамника']
            }
          },
          electronicsReliability: {
            score: 7,
            badges: {
              en: ['Mature VW Electrics', 'Watch Sunroof Drains & EPB'],
              de: ['Ausgereifte VW-Elektrik', 'Dachabläufe & EPB prüfen'],
              ru: ['Зрелая электрика VW', 'Контроль дренажей и EPB']
            }
          },
          rideNoiseComfort: {
            score: 7.5,
            badges: {
              en: ['Composed SUV Ride', '~69 dB Highway Cabin'],
              de: ['Komfortables SUV-Fahrwerk', '~69 dB bei Autobahntempo'],
              ru: ['Комфортная подвеска SUV', '~69 дБ на трассе']
            }
          },
          interiorQualityFeatures: {
            score: 7.5,
            badges: {
              en: ['Physical Climate Dials', 'Solid Soft-Touch Dash'],
              de: ['Echte Klima-Drehregler', 'Solides Soft-Touch-Cockpit'],
              ru: ['Физические крутилки климата', 'Качественный мягкий пластик']
            }
          },
          visibilityManeuverability: {
            score: 7.6,
            badges: {
              en: ['High Seating Position', '4.43 m Easy Footprint'],
              de: ['Hohe Sitzposition', 'Kompakte 4,43 m Länge'],
              ru: ['Высокая посадка', 'Компактные 4,43 м длины']
            }
          },
          safetyProtection: {
            score: 7.4,
            badges: {
              en: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Standard'],
              de: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Serie'],
              ru: ['5★ Euro NCAP (2009)', '6 подушек и ESP в базе']
            }
          },
          passengerSpaceErgonomics: {
            score: 7.8,
            badges: {
              en: ['Sliding Rear Bench', 'Airy Upright Headroom'],
              de: ['Verschiebbare Rückbank', 'Luftige Kopffreiheit'],
              ru: ['Сдвижной задний ряд', 'Большой запас над головой']
            }
          },
          interiorBootSpace: {
            score: 7.8,
            badges: {
              en: ['470–1,510 L Boot', 'Practical Upright Bay'],
              de: ['470–1.510 L Kofferraum', 'Praktisches Ladeformat'],
              ru: ['Багажник 470–1 510 л', 'Удобная форма проёма']
            }
          },
          payloadTowing: {
            score: 8.9,
            badges: {
              en: ['1,800 kg Braked', '100 kg Roof Load'],
              de: ['1.800 kg Zuglast', '100 kg Dachlast'],
              ru: ['Прицеп 1 800 кг', 'Крыша 100 кг']
            }
          },
          accelerationOvertaking: {
            score: 5.6,
            badges: {
              en: ['0–100 km/h: 10.6 s', '186 km/h Top Speed'],
              de: ['0–100 km/h: 10,6 s', '186 km/h Spitze'],
              ru: ['0–100 км/ч: 10,6 с', 'Макс. 186 км/ч']
            }
          },
          handlingAgility: {
            score: 7.2,
            badges: {
              en: ['Predictable FWD', 'Light Urban Steering'],
              de: ['Sicheres FWD-Handling', 'Leichte Lenkung'],
              ru: ['Понятный FWD', 'Лёгкий городской руль']
            }
          },
          brakingPerformance: {
            score: 7.4,
            badges: {
              en: ['4× Discs · ~36.6 m', 'Sure-Footed Stop'],
              de: ['4× Scheiben · ~36,6 m', 'Standfeste Bremse'],
              ru: ['4× диски · ~36,6 m', 'Надёжное торможение']
            }
          },
          efficiencyFuel: {
            score: 6.3,
            badges: {
              en: ['6.9–7.7 L/100km', '64 L Tank'],
              de: ['6,9–7,7 L/100km', '64 L Tank'],
              ru: ['6,9–7,7 л/100 км', 'Бак 64 л']
            }
          },
          taxInsuranceNorm: {
            score: 8.1,
            badges: {
              en: ['Euro 6 · Low Tax'],
              de: ['Euro 6 · Günstige Steuer'],
              ru: ['Euro 6 · Низкий налог']
            }
          },
          maintenanceRepairCosts: {
            score: 8.2,
            badges: {
              en: ['Belt-Driven EA211'],
              de: ['Zahnriemen-EA211'],
              ru: ['Ременной EA211']
            },
            repairGuide: {
              routine: [
                {
                  when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' },
                  action: {
                    en: 'Timing belt kit + tensioner & water pump',
                    de: 'Zahnriemen-Satz inkl. Spannrolle & Wasserpumpe',
                    ru: 'Замена комплекта ремня ГРМ и помпы'
                  },
                  cost: '€620–€950'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: {
                    en: 'Spark plugs & coolant thermostat visual check',
                    de: 'Zündkerzen & Thermostat-Dichtigkeit prüfen',
                    ru: 'Свечи и осмотр корпуса термостата'
                  },
                  cost: '€200–€310'
                }
              ],
              critical: [
                {
                  when: { en: '90,000–135,000 km', de: '90.000–135.000 km', ru: '90–135 тыс. км' },
                  action: {
                    en: 'Plastic water-pump / thermostat housing module',
                    de: 'Kunststoff-Wasserpumpen-/Thermostatmodul',
                    ru: 'Пластиковый модуль помпы и термостата'
                  },
                  cost: '€480–€780',
                  risk: {
                    en: 'Coolant seepage leads to head-gasket overheat',
                    de: 'Kühlmittelverlust führt zur Überhitzung',
                    ru: 'Утечка антифриза и перегрев'
                  },
                  damage: '€1,800–€3,200'
                },
                {
                  when: { en: '130,000–185,000 km', de: '130.000–185.000 km', ru: '130–185 тыс. км' },
                  action: {
                    en: 'Turbo wastegate linkage & intake valve clean',
                    de: 'Turbolader-Gestänge & Einlasskanal-Reinigung',
                    ru: 'Тяга актуатора турбины и чистка впуска'
                  },
                  cost: '€420–€790',
                  risk: {
                    en: 'Stuck actuator triggers limp mode',
                    de: 'Klemmendes Gestänge verursacht Notlauf',
                    ru: 'Заклинивание вызывает аварийный режим'
                  },
                  damage: '€1,400–€2,200'
                }
              ]
            }
          },
          depreciationResale: {
            score: 9.6,
            badges: {
              en: ['High Euro 6 Demand'],
              de: ['Hohe Euro-6-Nachfrage'],
              ru: ['Высокий спрос Euro 6']
            }
          }
        }
      },
      {
        id: '1.4-tsi-150-ea111',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true }
        ],
        buyerFitGroup: 'petrol-ea111',
        dossierGroup: 'tiguan-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 150,
        drivetrain: 'AWD',
        engineBadge: '1.4L TSI Twincharger • 150 HP',
        engineSubLabel: {
          en: 'EA111 BWK / CAVA (10/2007–05/2011) • 4MOTION',
          de: 'EA111 BWK / CAVA (10/2007–05/2011) • 4MOTION',
          ru: 'EA111 BWK / CAVA (10/2007–05/2011) • 4MOTION'
        },
        originalMsrp: { en: '€27,475 New', de: '27.475 € Neu', ru: '€27 475 новый' },
        estUsedPrice: '€7,900',
        perkLabel: {
          en: '⚠ High Risk: Twincharger Pistons & Chain',
          de: '⚠ Hohes Risiko: Kolben & Steuerkette',
          ru: '⚠ Риск: поршни и цепь Twincharger'
        },
        remarkablePositives: {
          en: [
            'Low entry purchase price reflects known engine risk',
            'Strong 240 Nm low-end punch with zero lag',
            '4MOTION AWD traction and 2,000 kg towing rating',
            'Upright 470 L family cabin with sliding rear bench',
            'Comfortable suspension and predictable winter handling'
          ],
          de: [
            'Günstiger Einstiegspreis wegen bekanntem Motorrisiko',
            'Kräftige 240 Nm ohne Turboloch ab Leerlaufdrehzahl',
            '4MOTION-Allrad und 2.000 kg Anhängelast',
            'Praktischer 470-L-Kofferraum mit Schiebe-Rückbank',
            'Komfortables Fahrwerk und sichere Winter-Traktion'
          ],
          ru: [
            'Низкая цена на вторичке из-за рисков мотора',
            'Уверенные 240 Н·м без турбоямы с самых низов',
            'Полный привод 4MOTION и прицеп до 2 000 кг',
            'Практичный салон и багажник 470 л',
            'Комфортная подвеска и цепкий зимний ход'
          ]
        },
        notableNegatives: {
          en: [
            'Severe risk of cracked piston ringlands (€3.5k–€5.5k)',
            'Timing chain stretch and supercharger clutch failures',
            'Requires strict RON 98 fuel and 10k km oil changes',
            'Thirsty 8.3–9.3 L/100km under spirited driving',
            'Hard to resell privately without engine rebuild proof'
          ],
          de: [
            'Hohes Risiko für Kolbenstegbruch (3.500–5.500 €)',
            'Steuerketten-Längung und defekte Kompressor-Kupplung',
            'Braucht Super Plus (ROZ 98) & 10.000-km-Ölwechsel',
            'Hoher Verbrauch von 8,3–9,3 L/100km im Alltag',
            'Schwerer Wiederverkauf ohne belegte Motorrevision'
          ],
          ru: [
            'Высокий риск трещин поршней (€3 500–5 500)',
            'Растяжение цепи и поломки муфты компрессора',
            'Требует бензин АИ-98 и масло раз в 10 тыс. км',
            'Прожорлив: 8,3–9,3 л/100 км в реальной езде',
            'Трудно продать без документов о капремонте'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L I4 TSI Twincharger 150', de: '1.4L Reihenvierzylinder Twincharger 150', ru: '1.4L R4 TSI Twincharger 150' },
          forcedInduction: '@supercharger',
          injection: '@direct',
          timingDrive: '@chain',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          driveline: '@awdHaldex',
          towingBraked: '2,000 kg',
          sprint0100: '9.6 s',
          topSpeed: '192 km/h',
          peakTorque: '240 Nm @ 1,750 rpm',
          passingPunch: { en: 'Instant · Supercharger + Turbo', de: 'Spontan · Kompressor + Turbo', ru: 'Мгновенная · Компрессор + Турбо' },
          realWorldFuel: '8.3–9.3 L/100km',
          tankRange: '64 L (~725 km)',
          euroNorm: 'Euro 4 / 5',
          taxInsurance: '@tierMod',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 3.8,
            badges: {
              en: ['BWK / CAVA Twincharger', 'High Piston & Chain Risk'],
              de: ['BWK / CAVA Twincharger', 'Hohes Kolben- & Kettenrisiko'],
              ru: ['BWK / CAVA Twincharger', 'Риск поршней и цепи']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: { en: '1.4 TSI Twincharger (150) I4', de: '1.4 TSI Twincharger (150) Reihenvierzylinder', ru: '1.4 TSI Twincharger (150) R4' }
                  },
                  { k: 'engineCode', v: 'BWK / CAVA (EA111)' },
                  { k: 'displacement', v: '1,390 cc · Supercharger + Turbo' },
                  {
                    k: 'output',
                    v: { en: '110 kW (150 HP)', de: '110 kW (150 PS)', ru: '110 кВт (150 л.с.)' }
                  }
                ],
                note: {
                  en: 'Complex twin-boosted EA111 notorious for piston ringland cracking, timing-chain stretch, and expensive water-pump magnetic clutches.',
                  de: 'Komplexer Doppelauflader mit berüchtigtem Risiko für Kolbenstegbruch, Steuerketten-Längung und teure Wasserpumpen-Magnetkupplungen.',
                  ru: 'Сложный мотор с компрессором и турбиной, известный трещинами поршней, растяжением цепи и дорогой помпой с муфтой.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Notorious Early Twincharger — Budget For Major Engine Risk',
                strengths: ['Strong lag-free torque from low rpm when healthy.'],
                watchouts: [
                  'Frequent piston ringland cracking and severe oil burning (€3,500–€5,500).',
                  'Timing chain tensioner failure and costly supercharger water-pump clutch.'
                ],
                beforeYouBuy: [
                  'Demand a cylinder compression test before signing.',
                  'Check for documented piston and timing-chain rebuild invoices.',
                  'Listen dead cold for chain rattle or uneven idle misfires.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–35,000 km / 1–2 yrs',
                    action: 'Strict 10,000 km high-grade oil & RON 98 fuel',
                    cost: '€180–€250',
                    ifIgnored: 'Detonation and piston ringland cracking risk',
                    damageCost: '€3,500–€5,500'
                  },
                  {
                    tier: 'yellow',
                    km: '35,000–70,000 km / 3–5 yrs',
                    action: 'Spark plugs, coil packs & cylinder compression check',
                    cost: '€260–€420',
                    ifIgnored: 'Misfires rapidly damage pistons and catalyst',
                    damageCost: '€3,800–€5,800'
                  },
                  {
                    tier: 'orange',
                    km: '70,000–105,000 km / 5–8 yrs',
                    action: 'Preventive timing chain kit + magnetic water pump clutch',
                    cost: '€1,100–€1,650',
                    ifIgnored: 'Chain jump or failed supercharger coolant clutch',
                    damageCost: '€3,500–€5,200'
                  },
                  {
                    tier: 'orange',
                    km: '105,000–145,000 km / 7–10 yrs',
                    action: 'Injector test, intake carbon clean & clutch / DSG service',
                    cost: '€850–€1,450',
                    ifIgnored: 'Lean misfire melts piston crowns under boost',
                    damageCost: '€4,000–€6,000'
                  },
                  {
                    tier: 'red',
                    km: '145,000–190,000 km / 9–12 yrs',
                    action: 'Engine teardown / forged piston refresh if oil use climbs',
                    cost: '€2,800–€4,600',
                    ifIgnored: 'Cracked ringlands cause sudden loss of compression',
                    damageCost: '€5,000–€6,800'
                  },
                  {
                    tier: 'red',
                    km: '190,000–250,000+ km / 12–16 yrs',
                    action: 'Turbocharger rebuild, supercharger belt & suspension overhaul',
                    cost: '€1,400–€2,400',
                    ifIgnored: 'Compounded boost, oil and chassis failures',
                    damageCost: '€3,500–€5,500'
                  }
                ]
              },
              de: {
                headline: 'Anfälliger Früher Twincharger — Hohes Motorschaden-Risiko',
                strengths: ['Kräftiger, spontaner Durchzug ohne Turboloch im Neuzustand.'],
                watchouts: [
                  'Häufiger Kolbenstegbruch und hoher Ölverbrauch (3.500–5.500 €).',
                  'Steuerketten-Längung und teure Magnetkupplung der Wasserpumpe.'
                ],
                beforeYouBuy: [
                  'Vor dem Kauf zwingend eine Kompressionsprüfung verlangen.',
                  'Nach Rechnungen für Kolben- und Steuerketten-Revision fragen.',
                  'Beim Kaltstart genau auf Kettenrasseln und unrunden Leerlauf achten.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–35.000 km / 1–2 J.',
                    action: 'Strikte 10.000-km-Ölwechsel & Super Plus (ROZ 98)',
                    cost: '180–250 €',
                    ifIgnored: 'Klopfende Verbrennung fördert Kolbenstegbruch',
                    damageCost: '3.500–5.500 €'
                  },
                  {
                    tier: 'yellow',
                    km: '35.000–70.000 km / 3–5 J.',
                    action: 'Zündkerzen, Zündspulen & Kompressionstest',
                    cost: '260–420 €',
                    ifIgnored: 'Aussetzer beschädigen Kolben und Katalysator',
                    damageCost: '3.800–5.800 €'
                  },
                  {
                    tier: 'orange',
                    km: '70.000–105.000 km / 5–8 J.',
                    action: 'Steuerketten-Satz & Magnetkupplung der Wasserpumpe',
                    cost: '1.100–1.650 €',
                    ifIgnored: 'Kettenübersprung oder Ausfall des Kompressor-Antriebs',
                    damageCost: '3.500–5.200 €'
                  },
                  {
                    tier: 'orange',
                    km: '105.000–145.000 km / 7–10 J.',
                    action: 'Injektoren prüfen, Einlass reinigen & Kupplung/DSG',
                    cost: '850–1.450 €',
                    ifIgnored: 'Abmagern zerstört Kolbenboden unter Last',
                    damageCost: '4.000–6.000 €'
                  },
                  {
                    tier: 'red',
                    km: '145.000–190.000 km / 9–12 J.',
                    action: 'Motorrevision / verstärkte Kolben bei hohem Ölverbrauch',
                    cost: '2.800–4.600 €',
                    ifIgnored: 'Kolbenstegbruch mit plötzlichem Kompressionsverlust',
                    damageCost: '5.000–6.800 €'
                  },
                  {
                    tier: 'red',
                    km: '190.000–250.000+ km / 12–16 J.',
                    action: 'Turbolader-Revision, Kompressorriemen & Fahrwerk',
                    cost: '1.400–2.400 €',
                    ifIgnored: 'Folgeschäden an Aufladung und Motorblock',
                    damageCost: '3.500–5.500 €'
                  }
                ]
              },
              ru: {
                headline: 'Проблемный ранний Twincharger — высокий риск капремонта',
                strengths: ['Бодрая тяга без турбоямы с самых низких оборотов.'],
                watchouts: [
                  'Частые трещины перегородок поршней и масложор (€3 500–5 500).',
                  'Растяжение цепи ГРМ и дорогая магнитная муфта помпы.'
                ],
                beforeYouBuy: [
                  'Обязательно сделайте замер компрессии перед покупкой.',
                  'Требуйте подтверждение ремонта поршневой и цепи ГРМ.',
                  'На холодную слушайте цепь и проверяйте ровность холостого хода.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–35 тыс. км / 1–2 г.',
                    action: 'Замена масла каждые 10 тыс. км и бензин АИ-98',
                    cost: '€180–250',
                    ifIgnored: 'Детонация ведёт к разрушению перегородок поршней',
                    damageCost: '€3 500–5 500'
                  },
                  {
                    tier: 'yellow',
                    km: '35–70 тыс. км / 3–5 лет',
                    action: 'Свечи, катушки и замер компрессии в цилиндрах',
                    cost: '€260–420',
                    ifIgnored: 'Пропуски зажигания быстро убивают поршни',
                    damageCost: '€3 800–5 800'
                  },
                  {
                    tier: 'orange',
                    km: '70–105 тыс. км / 5–8 лет',
                    action: 'Комплект цепи ГРМ и помпа с магнитной муфтой',
                    cost: '€1 100–1 650',
                    ifIgnored: 'Перескок цепи или отказ привода компрессора',
                    damageCost: '€3 500–5 200'
                  },
                  {
                    tier: 'orange',
                    km: '105–145 тыс. км / 7–10 лет',
                    action: 'Проверка форсунок, чистка впуска и сцепление/DSG',
                    cost: '€850–1 450',
                    ifIgnored: 'Бедная смесь прогорает поршень под наддувом',
                    damageCost: '€4 000–6 000'
                  },
                  {
                    tier: 'red',
                    km: '145–190 тыс. км / 9–12 лет',
                    action: 'Капремонт / замена поршневой при росте расхода масла',
                    cost: '€2 800–4 600',
                    ifIgnored: 'Разрушение поршневых колец и потеря компрессии',
                    damageCost: '€5 000–6 800'
                  },
                  {
                    tier: 'red',
                    km: '190–250+ тыс. км / 12–16 лет',
                    action: 'Ремонт турбины, ремня компрессора и подвески',
                    cost: '€1 400–2 400',
                    ifIgnored: 'Комплексные поломки наддува и мотора',
                    damageCost: '€3 500–5 500'
                  }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 7.6,
            badges: {
              en: ['Tough MQ350 6-MT', 'Haldex AWD Fluid 60k'],
              de: ['Robuste MQ350 6-Gang', 'Haldex-Öl alle 60 Tkm'],
              ru: ['Крепкая МКПП MQ350', 'Масло Haldex раз в 60к']
            }
          },
          buildQualityRust: {
            score: 7.3,
            badges: {
              en: ['Galvanized PQ35 Shell', 'Solid Cabin · Watch Subframe'],
              de: ['Verzinkte PQ35-Karosserie', 'Solide · Achsträger prüfen'],
              ru: ['Оцинкованный кузов PQ35', 'Крепкий · Осмотр подрамника']
            }
          },
          electronicsReliability: {
            score: 7,
            badges: {
              en: ['Mature VW Electrics', 'Watch Sunroof Drains & EPB'],
              de: ['Ausgereifte VW-Elektrik', 'Dachabläufe & EPB prüfen'],
              ru: ['Зрелая электрика VW', 'Контроль дренажей и EPB']
            }
          },
          rideNoiseComfort: {
            score: 7.3,
            badges: {
              en: ['Composed SUV Ride', '~69 dB Highway Cabin'],
              de: ['Komfortables SUV-Fahrwerk', '~69 dB bei Autobahntempo'],
              ru: ['Комфортная подвеска SUV', '~69 дБ на трассе']
            }
          },
          interiorQualityFeatures: {
            score: 7.5,
            badges: {
              en: ['Physical Climate Dials', 'Solid Soft-Touch Dash'],
              de: ['Echte Klima-Drehregler', 'Solides Soft-Touch-Cockpit'],
              ru: ['Физические крутилки климата', 'Качественный мягкий пластик']
            }
          },
          visibilityManeuverability: {
            score: 7.6,
            badges: {
              en: ['High Seating Position', '4.43 m Easy Footprint'],
              de: ['Hohe Sitzposition', 'Kompakte 4,43 m Länge'],
              ru: ['Высокая посадка', 'Компактные 4,43 м длины']
            }
          },
          safetyProtection: {
            score: 7,
            badges: {
              en: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Standard'],
              de: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Serie'],
              ru: ['5★ Euro NCAP (2009)', '6 подушек и ESP в базе']
            }
          },
          passengerSpaceErgonomics: {
            score: 7.8,
            badges: {
              en: ['Sliding Rear Bench', 'Airy Upright Headroom'],
              de: ['Verschiebbare Rückbank', 'Luftige Kopffreiheit'],
              ru: ['Сдвижной задний ряд', 'Большой запас над головой']
            }
          },
          interiorBootSpace: {
            score: 7.8,
            badges: {
              en: ['470–1,510 L Boot', 'Practical Upright Bay'],
              de: ['470–1.510 L Kofferraum', 'Praktisches Ladeformat'],
              ru: ['Багажник 470–1 510 л', 'Удобная форма проёма']
            }
          },
          payloadTowing: {
            score: 9.3,
            badges: {
              en: ['2,000 kg Braked', '100 kg Roof Load'],
              de: ['2.000 kg Zuglast', '100 kg Dachlast'],
              ru: ['Прицеп 2 000 кг', 'Крыша 100 кг']
            }
          },
          accelerationOvertaking: {
            score: 6.3,
            badges: {
              en: ['0–100 km/h: 9.6 s', '192 km/h Top Speed'],
              de: ['0–100 km/h: 9,6 s', '192 km/h Spitze'],
              ru: ['0–100 км/ч: 9,6 с', 'Макс. 192 км/ч']
            }
          },
          midRangeTorquePassing: {
            score: 6.6,
            badges: {
              en: ['240 Nm @ 1,750 rpm', 'Instant Twin-Boost Pull'],
              de: ['240 Nm @ 1.750 U/min', 'Spontaner Doppel-Schub'],
              ru: ['240 Н·м @ 1 750 об/мин', 'Мгновенная тяга']
            }
          },
          handlingAgility: {
            score: 7.5,
            badges: {
              en: ['4MOTION Grip', 'Secure Cornering'],
              de: ['4MOTION-Traktion', 'Sichere Kurvenlage'],
              ru: ['Зацеп 4MOTION', 'Уверенно в поворотах']
            }
          },
          brakingPerformance: {
            score: 7.4,
            badges: {
              en: ['4× Discs · ~36.8 m', 'Sure-Footed Stop'],
              de: ['4× Scheiben · ~36,8 m', 'Standfeste Bremse'],
              ru: ['4× диски · ~36,8 m', 'Надёжное торможение']
            }
          },
          efficiencyFuel: {
            score: 4.8,
            badges: {
              en: ['8.3–9.3 L/100km', '64 L Tank'],
              de: ['8,3–9,3 L/100km', '64 L Tank'],
              ru: ['8,3–9,3 л/100 км', 'Бак 64 л']
            }
          },
          taxInsuranceNorm: {
            score: 6.8,
            badges: {
              en: ['Euro 4/5 · Mid Tax'],
              de: ['Euro 4/5 · Mittlere Steuer'],
              ru: ['Euro 4/5 · Средний налог']
            }
          },
          maintenanceRepairCosts: {
            score: 4.4,
            badges: {
              en: ['High Engine Risk'],
              de: ['Hohes Reparaturrisiko'],
              ru: ['Высокий риск ремонта']
            },
            repairGuide: {
              routine: [
                {
                  when: { en: '30,000–45,000 km', de: '30.000–45.000 km', ru: '30–45 тыс. км' },
                  action: {
                    en: 'Spark plugs, coil health & compression check',
                    de: 'Zündkerzen, Zündspulen & Kompression prüfen',
                    ru: 'Свечи, катушки и замер компрессии'
                  },
                  cost: '€240–€380'
                },
                {
                  when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' },
                  action: {
                    en: 'Haldex AWD coupling fluid & strainer clean',
                    de: 'Haldex-Allradkupplungsöl & Sieb reinigen',
                    ru: 'Замена масла и чистка сетки муфты Haldex'
                  },
                  cost: '€140–€220'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: {
                    en: 'Supercharger drive belt & coolant circuit check',
                    de: 'Kompressor-Antriebsriemen & Kühlsystem prüfen',
                    ru: 'Ремень компрессора и проверка охлаждения'
                  },
                  cost: '€180–€290'
                }
              ],
              critical: [
                {
                  when: { en: '65,000–115,000 km', de: '65.000–115.000 km', ru: '65–115 тыс. км' },
                  action: {
                    en: 'Piston ringland / compression failure check',
                    de: 'Kolbenstegbruch / Kompressionsverlust prüfen',
                    ru: 'Риск разрушения перегородок поршней'
                  },
                  cost: '€2,800–€4,600',
                  risk: {
                    en: 'Cracked piston causes severe misfire and engine loss',
                    de: 'Kolbenriss führt zu Motorschaden',
                    ru: 'Трещина поршня ведёт к капремонту'
                  },
                  damage: '€4,800–€6,500'
                },
                {
                  when: { en: '75,000–110,000 km', de: '75.000–110.000 km', ru: '75–110 тыс. км' },
                  action: {
                    en: 'Timing chain & magnetic water-pump clutch',
                    de: 'Steuerkette & Magnetkupplung Wasserpumpe',
                    ru: 'Цепь ГРМ и магнитная муфта помпы'
                  },
                  cost: '€1,100–€1,650',
                  risk: {
                    en: 'Chain jump or lost supercharger drive',
                    de: 'Kettenübersprung oder Ausfall Kompressor',
                    ru: 'Перескок цепи или отказ компрессора'
                  },
                  damage: '€3,500–€5,200'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.9,
            badges: {
              en: ['Slow Buyer Demand'],
              de: ['Zäher Wiederverkauf'],
              ru: ['Низкий спрос']
            }
          }
        }
      },
      {
        id: '1.4-tsi-160-ea111',
        engineRef: 'vag-1.4-tsi-ea111-160',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-dsg-wet',
            estUsedPrice: '€9,900',
            specOverrides: { sprint0100: '9.0 s', topSpeed: '196 km/h', realWorldFuel: '8.4–9.4 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 6.9,
                badges: {
                  en: ['0–100 km/h: 9.0 s', '196 km/h Top Speed'],
                  de: ['0–100 km/h: 9,0 s', '196 km/h Spitze'],
                  ru: ['0–100 км/ч: 9,0 с', 'Макс. 196 км/ч']
                }
              },
              efficiencyFuel: {
                score: 4.7,
                badges: {
                  en: ['8.4–9.4 L/100km', '64 L Tank'],
                  de: ['8,4–9,4 L/100km', '64 L Tank'],
                  ru: ['8,4–9,4 л/100 км', 'Бак 64 л']
                }
              }
            }
          }
        ],
        buyerFitGroup: 'petrol-ea111',
        dossierGroup: 'tiguan-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 160,
        drivetrain: 'AWD',
        engineBadge: '1.4L TSI Twincharger • 160 HP',
        engineSubLabel: {
          en: 'EA111 CAVD / CTHD (06/2011–05/2015) • 4MOTION',
          de: 'EA111 CAVD / CTHD (06/2011–05/2015) • 4MOTION',
          ru: 'EA111 CAVD / CTHD (06/2011–05/2015) • 4MOTION'
        },
        originalMsrp: { en: '€28,950 New', de: '28.950 € Neu', ru: '€28 950 новый' },
        estUsedPrice: '€9,100',
        perkLabel: { en: '⚠ Revised CTHD Better, Still High Risk', de: '⚠ CTHD verbessert, dennoch Risiko', ru: '⚠ CTHD лучше, но риск остаётся' },
        remarkablePositives: {
          en: [
            'Punchy 8.9 s sprint with lag-free twin charging',
            'Updated post-2012 CTHD pistons improve durability slightly',
            '4MOTION grip and optional smooth wet 6-DSG',
            'Generous 470 L boot and sliding rear seating',
            'Undercuts cleaner EA211 models by thousands'
          ],
          de: [
            'Flotter 8,9-s-Sprint dank direkter Doppelaufladung',
            'Spätere CTHD-Kolben (ab 2012) etwas standfester',
            '4MOTION-Allrad und optionales nasses 6-DSG',
            'Großer 470-L-Kofferraum mit Schiebe-Rückbank',
            'Deutlich günstiger als spätere EA211-Modelle'
          ],
          ru: [
            'Бодрый разгон 8,9 с без задержек наддува',
            'Поздний CTHD (с 2012 г.) немного крепче по поршням',
            'Полный привод 4MOTION и опциональная 6-DSG',
            'Вместительный багажник 470 л и сдвижной ряд',
            'Заметно дешевле более свежих EA211'
          ]
        },
        notableNegatives: {
          en: [
            'Still carries twincharger piston and chain failure risk',
            'Costly supercharger water-pump clutch repairs',
            'Thirsty 8.1–9.1 L/100km demands RON 98 petrol',
            'Complex dual-boost plumbing raises workshop labour',
            'Weak resale unless CTHD code is documented'
          ],
          de: [
            'Weiterhin Twincharger-Risiko bei Kolben und Kette',
            'Teure Reparaturen an Kompressor-Wasserpumpenkupplung',
            '8,1–9,1 L/100km und Empfehlung für Super Plus',
            'Komplexe Doppelaufladung erhöht Werkstattkosten',
            'Schwacher Wiederverkauf ohne belegten CTHD-Code'
          ],
          ru: [
            'Сохраняется риск трещин поршней и растяжения цепи',
            'Дорогая замена магнитной муфты водяной помпы',
            'Расход 8,1–9,1 л/100 км и нужен бензин АИ-98',
            'Сложная компоновка повышает цену работ в сервисе',
            'Сложная продажа без подтверждения ревизии CTHD'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L I4 TSI Twincharger 160', de: '1.4L Reihenvierzylinder Twincharger 160', ru: '1.4L R4 TSI Twincharger 160' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          driveline: '@awdHaldex',
          towingBraked: '2,000 kg',
          sprint0100: '8.9 s',
          topSpeed: '198 km/h',
          realWorldFuel: '8.1–9.1 L/100km',
          tankRange: '64 L (~745 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierMod',
          serviceWear: '@tierHigh'
        },
        subStats: {
          transmissionDriveline: {
            score: 7.7,
            badges: {
              en: ['6-MT & Wet 6-DSG', '60k DSG/Haldex Oil'],
              de: ['6-Gang & nasses 6-DSG', '60 Tkm Ölwechsel'],
              ru: ['6-МКПП и мокрая 6-DSG', 'Масло раз в 60к']
            }
          },
          buildQualityRust: {
            score: 7.3,
            badges: {
              en: ['Galvanized PQ35 Shell', 'Solid Cabin · Watch Subframe'],
              de: ['Verzinkte PQ35-Karosserie', 'Solide · Achsträger prüfen'],
              ru: ['Оцинкованный кузов PQ35', 'Крепкий · Осмотр подрамника']
            }
          },
          electronicsReliability: {
            score: 7,
            badges: {
              en: ['Mature VW Electrics', 'Watch Sunroof Drains & EPB'],
              de: ['Ausgereifte VW-Elektrik', 'Dachabläufe & EPB prüfen'],
              ru: ['Зрелая электрика VW', 'Контроль дренажей и EPB']
            }
          },
          rideNoiseComfort: {
            score: 7.4,
            badges: {
              en: ['Composed SUV Ride', '~69 dB Highway Cabin'],
              de: ['Komfortables SUV-Fahrwerk', '~69 dB bei Autobahntempo'],
              ru: ['Комфортная подвеска SUV', '~69 дБ на трассе']
            }
          },
          interiorQualityFeatures: {
            score: 7.5,
            badges: {
              en: ['Physical Climate Dials', 'Solid Soft-Touch Dash'],
              de: ['Echte Klima-Drehregler', 'Solides Soft-Touch-Cockpit'],
              ru: ['Физические крутилки климата', 'Качественный мягкий пластик']
            }
          },
          visibilityManeuverability: {
            score: 7.6,
            badges: {
              en: ['High Seating Position', '4.43 m Easy Footprint'],
              de: ['Hohe Sitzposition', 'Kompakte 4,43 m Länge'],
              ru: ['Высокая посадка', 'Компактные 4,43 м длины']
            }
          },
          safetyProtection: {
            score: 7.2,
            badges: {
              en: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Standard'],
              de: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Serie'],
              ru: ['5★ Euro NCAP (2009)', '6 подушек и ESP в базе']
            }
          },
          passengerSpaceErgonomics: {
            score: 7.8,
            badges: {
              en: ['Sliding Rear Bench', 'Airy Upright Headroom'],
              de: ['Verschiebbare Rückbank', 'Luftige Kopffreiheit'],
              ru: ['Сдвижной задний ряд', 'Большой запас над головой']
            }
          },
          interiorBootSpace: {
            score: 7.8,
            badges: {
              en: ['470–1,510 L Boot', 'Practical Upright Bay'],
              de: ['470–1.510 L Kofferraum', 'Praktisches Ladeformat'],
              ru: ['Багажник 470–1 510 л', 'Удобная форма проёма']
            }
          },
          payloadTowing: {
            score: 9.3,
            badges: {
              en: ['2,000 kg Braked', '100 kg Roof Load'],
              de: ['2.000 kg Zuglast', '100 kg Dachlast'],
              ru: ['Прицеп 2 000 кг', 'Крыша 100 кг']
            }
          },
          accelerationOvertaking: {
            score: 6.8,
            badges: {
              en: ['0–100 km/h: 8.9 s', '198 km/h Top Speed'],
              de: ['0–100 km/h: 8,9 s', '198 km/h Spitze'],
              ru: ['0–100 км/ч: 8,9 с', 'Макс. 198 км/ч']
            }
          },
          handlingAgility: {
            score: 7.5,
            badges: {
              en: ['4MOTION Grip', 'Secure Cornering'],
              de: ['4MOTION-Traktion', 'Sichere Kurvenlage'],
              ru: ['Зацеп 4MOTION', 'Уверенно в поворотах']
            }
          },
          brakingPerformance: {
            score: 7.4,
            badges: {
              en: ['4× Discs · ~36.5 m', 'Sure-Footed Stop'],
              de: ['4× Scheiben · ~36,5 m', 'Standfeste Bremse'],
              ru: ['4× диски · ~36,5 m', 'Надёжное торможение']
            }
          },
          efficiencyFuel: {
            score: 5,
            badges: {
              en: ['8.1–9.1 L/100km', '64 L Tank'],
              de: ['8,1–9,1 L/100km', '64 L Tank'],
              ru: ['8,1–9,1 л/100 км', 'Бак 64 л']
            }
          },
          taxInsuranceNorm: {
            score: 6.9,
            badges: {
              en: ['Euro 5 · Mid Tax'],
              de: ['Euro 5 · Mittlere Steuer'],
              ru: ['Euro 5 · Средний налог']
            }
          },
          maintenanceRepairCosts: {
            score: 4.8,
            badges: {
              en: ['Complex Twincharger'],
              de: ['Komplexe Technik'],
              ru: ['Сложный наддув']
            },
            repairGuide: {
              routine: [
                {
                  when: { en: '30,000–45,000 km', de: '30.000–45.000 km', ru: '30–45 тыс. км' },
                  action: {
                    en: 'Spark plugs, coil health & compression check',
                    de: 'Zündkerzen, Zündspulen & Kompression prüfen',
                    ru: 'Свечи, катушки и замер компрессии'
                  },
                  cost: '€240–€380'
                },
                {
                  when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' },
                  action: {
                    en: 'Haldex AWD coupling fluid & strainer clean',
                    de: 'Haldex-Allradkupplungsöl & Sieb reinigen',
                    ru: 'Замена масла и чистка сетки муфты Haldex'
                  },
                  cost: '€140–€220'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: {
                    en: 'Supercharger drive belt & coolant circuit check',
                    de: 'Kompressor-Antriebsriemen & Kühlsystem prüfen',
                    ru: 'Ремень компрессора и проверка охлаждения'
                  },
                  cost: '€180–€290'
                }
              ],
              critical: [
                {
                  when: { en: '65,000–115,000 km', de: '65.000–115.000 km', ru: '65–115 тыс. км' },
                  action: {
                    en: 'Piston ringland / compression failure check',
                    de: 'Kolbenstegbruch / Kompressionsverlust prüfen',
                    ru: 'Риск разрушения перегородок поршней'
                  },
                  cost: '€2,800–€4,600',
                  risk: {
                    en: 'Cracked piston causes severe misfire and engine loss',
                    de: 'Kolbenriss führt zu Motorschaden',
                    ru: 'Трещина поршня ведёт к капремонту'
                  },
                  damage: '€4,800–€6,500'
                },
                {
                  when: { en: '75,000–110,000 km', de: '75.000–110.000 km', ru: '75–110 тыс. км' },
                  action: {
                    en: 'Timing chain & magnetic water-pump clutch',
                    de: 'Steuerkette & Magnetkupplung Wasserpumpe',
                    ru: 'Цепь ГРМ и магнитная муфта помпы'
                  },
                  cost: '€1,100–€1,650',
                  risk: {
                    en: 'Chain jump or lost supercharger drive',
                    de: 'Kettenübersprung oder Ausfall Kompressor',
                    ru: 'Перескок цепи или отказ компрессора'
                  },
                  damage: '€3,500–€5,200'
                }
              ]
            }
          },
          depreciationResale: {
            score: 9.0,
            badges: {
              en: ['Cautious Market'],
              de: ['Vorsichtiger Markt'],
              ru: ['Осторожный спрос']
            }
          }
        }
      },
      {
        id: '1.4-tsi-150-ea211',
        engineRef: 'vag-1.4-tsi-150-cod',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-dsg-wet',
            estUsedPrice: '€15,600',
            specOverrides: { sprint0100: '9.2 s', topSpeed: '196 km/h', realWorldFuel: '7.2–8.0 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 6.8,
                badges: {
                  en: ['0–100 km/h: 9.2 s', '196 km/h Top Speed'],
                  de: ['0–100 km/h: 9,2 s', '196 km/h Spitze'],
                  ru: ['0–100 км/ч: 9,2 с', 'Макс. 196 км/ч']
                }
              },
              efficiencyFuel: {
                score: 6,
                badges: {
                  en: ['7.2–8.0 L/100km', '64 L Tank'],
                  de: ['7,2–8,0 L/100km', '64 L Tank'],
                  ru: ['7,2–8,0 л/100 км', 'Бак 64 л']
                }
              }
            }
          }
        ],
        buyerFitGroup: 'petrol-ea211',
        dossierGroup: 'tiguan-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 150,
        drivetrain: 'AWD',
        engineBadge: '1.4L TSI • 150 HP',
        engineSubLabel: {
          en: 'EA211 CZDA (05/2015–01/2016) • FWD / 4MOTION',
          de: 'EA211 CZDA (05/2015–01/2016) • FWD / 4MOTION',
          ru: 'EA211 CZDA (05/2015–01/2016) • FWD / 4MOTION'
        },
        originalMsrp: { en: '€28,900 New', de: '28.900 € Neu', ru: '€28 900 новый' },
        estUsedPrice: '€14,500',
        perkLabel: {
          en: '✦ Best Petrol 5N • Belt-Driven Euro 6',
          de: '✦ Bester 5N-Benziner • Euro-6-Zahnriemen',
          ru: '✦ Лучший бензин 5N • Ременной Euro 6'
        },
        remarkablePositives: {
          en: [
            'Modern belt-driven EA211 replaces fragile Twincharger',
            'Crisp 250 Nm mid-range with smooth 9.3 s sprint',
            'Available with 4MOTION grip and wet 6-DSG',
            'Euro 6 petrol grants unrestricted city access',
            'Strongest used resale among Tiguan 5N petrols'
          ],
          de: [
            'Moderner Zahnriemen-EA211 ersetzt den Twincharger',
            'Souveräne 250 Nm mit flottem 9,3-s-Sprint',
            'Optional mit 4MOTION-Allrad und nassem 6-DSG',
            'Euro-6-Benziner mit freier Innenstadt-Zufahrt',
            'Stärkster Restwert unter den Tiguan-5N-Benzinern'
          ],
          ru: [
            'Современный ременной EA211 вместо Twincharger',
            'Уверенные 250 Н·м и бодрые 9,3 с до 100 км/ч',
            'Доступен полный привод 4MOTION и мокрая 6-DSG',
            'Euro 6 обеспечивает свободный въезд в города',
            'Лучшая ликвидность среди бензиновых 5N'
          ]
        },
        notableNegatives: {
          en: [
            'Produced under a year — hard to find cleanly specced',
            'Top money nears entry prices of newer Tiguan II AD1',
            'Plastic water-pump thermostat module can seep',
            'Slightly thirstier than 2.0 TDI 150 on long runs',
            'Wet 6-DSG and Haldex require 60k km fluid services'
          ],
          de: [
            'Nur kurz gebaut — gute Exemplare sind selten',
            'Preisniveau nähert sich frühen Tiguan II (AD1)',
            'Kunststoff-Wasserpumpenmodul kann schwitzen',
            'Auf Langstrecken durstiger als der 2.0 TDI 150',
            '6-DSG und Haldex brauchen 60.000-km-Ölwechsel'
          ],
          ru: [
            'Выпускался меньше года — трудно найти ухоженный',
            'Цена близка к ранним Tiguan II (AD1)',
            'Пластиковый модуль помпы может подтекать',
            'На трассе прожорливее дизеля 2.0 TDI 150',
            '6-DSG и Haldex требуют замены масла раз в 60к'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L I4 TSI 150 (EA211 Belt)', de: '1.4L Reihenvierzylinder TSI 150 (Riemen)', ru: '1.4L R4 TSI 150 (Ремень)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          driveline: '@awdHaldex',
          towingBraked: '2,000 kg',
          sprint0100: '9.3 s',
          topSpeed: '198 km/h',
          realWorldFuel: '7.0–7.8 L/100km',
          tankRange: '64 L (~860 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.1,
            badges: {
              en: ['6-MT & Wet 6-DSG', '60k DSG/Haldex Oil'],
              de: ['6-Gang & nasses 6-DSG', '60 Tkm Ölwechsel'],
              ru: ['6-МКПП и мокрая 6-DSG', 'Масло раз в 60к']
            }
          },
          buildQualityRust: {
            score: 7.3,
            badges: {
              en: ['Galvanized PQ35 Shell', 'Solid Cabin · Watch Subframe'],
              de: ['Verzinkte PQ35-Karosserie', 'Solide · Achsträger prüfen'],
              ru: ['Оцинкованный кузов PQ35', 'Крепкий · Осмотр подрамника']
            }
          },
          electronicsReliability: {
            score: 7,
            badges: {
              en: ['Mature VW Electrics', 'Watch Sunroof Drains & EPB'],
              de: ['Ausgereifte VW-Elektrik', 'Dachabläufe & EPB prüfen'],
              ru: ['Зрелая электрика VW', 'Контроль дренажей и EPB']
            }
          },
          rideNoiseComfort: {
            score: 7.5,
            badges: {
              en: ['Composed SUV Ride', '~69 dB Highway Cabin'],
              de: ['Komfortables SUV-Fahrwerk', '~69 dB bei Autobahntempo'],
              ru: ['Комфортная подвеска SUV', '~69 дБ на трассе']
            }
          },
          interiorQualityFeatures: {
            score: 7.5,
            badges: {
              en: ['Physical Climate Dials', 'Solid Soft-Touch Dash'],
              de: ['Echte Klima-Drehregler', 'Solides Soft-Touch-Cockpit'],
              ru: ['Физические крутилки климата', 'Качественный мягкий пластик']
            }
          },
          visibilityManeuverability: {
            score: 7.6,
            badges: {
              en: ['High Seating Position', '4.43 m Easy Footprint'],
              de: ['Hohe Sitzposition', 'Kompakte 4,43 m Länge'],
              ru: ['Высокая посадка', 'Компактные 4,43 м длины']
            }
          },
          safetyProtection: {
            score: 7.4,
            badges: {
              en: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Standard'],
              de: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Serie'],
              ru: ['5★ Euro NCAP (2009)', '6 подушек и ESP в базе']
            }
          },
          passengerSpaceErgonomics: {
            score: 7.8,
            badges: {
              en: ['Sliding Rear Bench', 'Airy Upright Headroom'],
              de: ['Verschiebbare Rückbank', 'Luftige Kopffreiheit'],
              ru: ['Сдвижной задний ряд', 'Большой запас над головой']
            }
          },
          interiorBootSpace: {
            score: 7.8,
            badges: {
              en: ['470–1,510 L Boot', 'Practical Upright Bay'],
              de: ['470–1.510 L Kofferraum', 'Praktisches Ladeformat'],
              ru: ['Багажник 470–1 510 л', 'Удобная форма проёма']
            }
          },
          payloadTowing: {
            score: 9.3,
            badges: {
              en: ['2,000 kg Braked', '100 kg Roof Load'],
              de: ['2.000 kg Zuglast', '100 kg Dachlast'],
              ru: ['Прицеп 2 000 кг', 'Крыша 100 кг']
            }
          },
          accelerationOvertaking: {
            score: 6.5,
            badges: {
              en: ['0–100 km/h: 9.3 s', '198 km/h Top Speed'],
              de: ['0–100 km/h: 9,3 s', '198 km/h Spitze'],
              ru: ['0–100 км/ч: 9,3 с', 'Макс. 198 км/ч']
            }
          },
          handlingAgility: {
            score: 7.5,
            badges: {
              en: ['4MOTION Grip', 'Composed SUV Balance'],
              de: ['4MOTION-Traktion', 'Sichere SUV-Balance'],
              ru: ['Зацеп 4MOTION', 'Собранный баланс']
            }
          },
          brakingPerformance: {
            score: 7.4,
            badges: {
              en: ['4× Discs · ~36.4 m', 'Sure-Footed Stop'],
              de: ['4× Scheiben · ~36,4 m', 'Standfeste Bremse'],
              ru: ['4× диски · ~36,4 m', 'Надёжное торможение']
            }
          },
          efficiencyFuel: {
            score: 6.2,
            badges: {
              en: ['7.0–7.8 L/100km', '64 L Tank'],
              de: ['7,0–7,8 L/100km', '64 L Tank'],
              ru: ['7,0–7,8 л/100 км', 'Бак 64 л']
            }
          },
          taxInsuranceNorm: {
            score: 8,
            badges: {
              en: ['Euro 6 · Low Tax'],
              de: ['Euro 6 · Günstige Steuer'],
              ru: ['Euro 6 · Низкий налог']
            }
          },
          maintenanceRepairCosts: {
            score: 7.9,
            badges: {
              en: ['Belt-Driven EA211'],
              de: ['Zahnriemen-EA211'],
              ru: ['Ременной EA211']
            },
            repairGuide: {
              routine: [
                {
                  when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' },
                  action: {
                    en: 'Timing belt kit + tensioner & water pump',
                    de: 'Zahnriemen-Satz inkl. Spannrolle & Wasserpumpe',
                    ru: 'Замена комплекта ремня ГРМ и помпы'
                  },
                  cost: '€620–€950'
                },
                {
                  when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' },
                  action: {
                    en: 'Haldex AWD coupling fluid & strainer clean',
                    de: 'Haldex-Allradkupplungsöl & Sieb reinigen',
                    ru: 'Замена масла и чистка сетки муфты Haldex'
                  },
                  cost: '€140–€220'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: {
                    en: 'Spark plugs & coolant thermostat visual check',
                    de: 'Zündkerzen & Thermostat-Dichtigkeit prüfen',
                    ru: 'Свечи и осмотр корпуса термостата'
                  },
                  cost: '€200–€310'
                }
              ],
              critical: [
                {
                  when: { en: '90,000–135,000 km', de: '90.000–135.000 km', ru: '90–135 тыс. км' },
                  action: {
                    en: 'Plastic water-pump / thermostat housing module',
                    de: 'Kunststoff-Wasserpumpen-/Thermostatmodul',
                    ru: 'Пластиковый модуль помпы и термостата'
                  },
                  cost: '€480–€780',
                  risk: {
                    en: 'Coolant seepage leads to head-gasket overheat',
                    de: 'Kühlmittelverlust führt zur Überhitzung',
                    ru: 'Утечка антифриза и перегрев'
                  },
                  damage: '€1,800–€3,200'
                },
                {
                  when: { en: '130,000–185,000 km', de: '130.000–185.000 km', ru: '130–185 тыс. км' },
                  action: {
                    en: 'Turbo wastegate linkage & intake valve clean',
                    de: 'Turbolader-Gestänge & Einlasskanal-Reinigung',
                    ru: 'Тяга актуатора турбины и чистка впуска'
                  },
                  cost: '€420–€790',
                  risk: {
                    en: 'Stuck actuator triggers limp mode',
                    de: 'Klemmendes Gestänge verursacht Notlauf',
                    ru: 'Заклинивание вызывает аварийный режим'
                  },
                  damage: '€1,400–€2,200'
                }
              ]
            }
          },
          depreciationResale: {
            score: 9.6,
            badges: {
              en: ['Top Petrol Resale'],
              de: ['Top-Restwert Benziner'],
              ru: ['Лучшая цена перепродажи']
            }
          }
        }
      },
      {
        id: '2.0-tsi-180',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '7-dsg-wet',
            estUsedPrice: '€12,200',
            specOverrides: { sprint0100: '7.9 s', topSpeed: '202 km/h', realWorldFuel: '9.2–10.4 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 7.8,
                badges: {
                  en: ['0–100 km/h: 7.9 s', '202 km/h Top Speed'],
                  de: ['0–100 km/h: 7,9 s', '202 km/h Spitze'],
                  ru: ['0–100 км/ч: 7,9 с', 'Макс. 202 км/ч']
                }
              },
              efficiencyFuel: {
                score: 3.8,
                badges: {
                  en: ['9.2–10.4 L/100km', '64 L Tank'],
                  de: ['9,2–10,4 L/100km', '64 L Tank'],
                  ru: ['9,2–10,4 л/100 км', 'Бак 64 л']
                }
              }
            }
          }
        ],
        buyerFitGroup: 'petrol-ea888',
        dossierGroup: 'tiguan-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 180,
        drivetrain: 'AWD',
        engineBadge: '2.0L TSI • 180 HP',
        engineSubLabel: {
          en: 'EA888 Gen2 CCZD (06/2011–05/2015) • 4MOTION',
          de: 'EA888 Gen2 CCZD (06/2011–05/2015) • 4MOTION',
          ru: 'EA888 Gen2 CCZD (06/2011–05/2015) • 4MOTION'
        },
        originalMsrp: { en: '€31,850 New', de: '31.850 € Neu', ru: '€31 850 новый' },
        estUsedPrice: '€11,200',
        perkLabel: {
          en: 'Strong 4MOTION Pull • Check Oil Use & Chain',
          de: 'Starker Allrad-Turbo • Öl & Kette prüfen',
          ru: 'Мощный 4MOTION • Контроль масла и цепи'
        },
        remarkablePositives: {
          en: [
            'Effortless 280 Nm torque and 7.9 s sprint with DSG',
            'Heavy-duty DQ500 wet 7-DSG handles 600 Nm easily',
            '4MOTION AWD with up to 2,200 kg towing capacity',
            'Refined petrol acoustics and confident autobahn pace',
            'Well-equipped Sport & Style / R-Line examples common'
          ],
          de: [
            'Souveräne 280 Nm und 7,9 s Sprint mit DSG',
            'Extrem robustes DQ500-7-DSG (bis 600 Nm ausgelegt)',
            '4MOTION-Allrad mit bis zu 2.200 kg Anhängelast',
            'Kultivierter Benziner für souveränes Autobahntempo',
            'Oft gut ausgestattet als Sport & Style / R-Line'
          ],
          ru: [
            'Уверенные 280 Н·м и 7,9 с до 100 км/ч с DSG',
            'Выносливая мокрая 7-DSG DQ500 (запас до 600 Н·м)',
            'Полный привод 4MOTION и прицеп до 2 200 кг',
            'Тихий и резвый бензиновый ход на трассе',
            'Часто встречается в богатых версиях R-Line'
          ]
        },
        notableNegatives: {
          en: [
            'EA888 Gen2 piston rings can burn excessive oil',
            'Early timing chain tensioner needs documented update',
            'Thirsty 9.0–10.2 L/100km hurts high-mileage budgets',
            'Intake valves build carbon over direct injection',
            'Haldex and DQ500 oil changes add regular upkeep'
          ],
          de: [
            'EA888-Gen2-Kolbenringe neigen teils zu hohem Ölverbrauch',
            'Früher Kettenspanner sollte belegbar getauscht sein',
            'Hoher Verbrauch von 9,0–10,2 L/100km im Alltag',
            'Einlassventile verkoken durch Direkteinspritzung',
            'Haldex- und DQ500-Ölwechsel kosten regelmäßig extra'
          ],
          ru: [
            'Кольца EA888 Gen2 склонны к повышенному масложору',
            'Ранний натяжитель цепи требует обязательной замены',
            'Большой расход 9,0–10,2 л/100 км в обычной езде',
            'Впускные клапаны покрываются нагаром от DI',
            'Обслуживание Haldex и DQ500 добавляет затрат'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 TSI 180 (EA888 Gen2)', de: '2.0L Reihenvierzylinder TSI 180 (EA888)', ru: '2.0L R4 TSI 180 (EA888 Gen2)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@chain',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          driveline: '@awdHaldex',
          towingBraked: '2,200 kg',
          sprint0100: '7.9 s',
          topSpeed: '204 km/h',
          peakTorque: '280 Nm @ 1,700 rpm',
          passingPunch: { en: 'Strong · Effortless Autobahn Pull', de: 'Kräftig · Souveräner Durchzug', ru: 'Мощная · Лёгкий обгон на трассе' },
          realWorldFuel: '9.0–10.2 L/100km',
          tankRange: '64 L (~665 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierModHigh',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 5.4,
            badges: {
              en: ['EA888 Gen2 CCZD', 'Watch Oil Burn & Chain'],
              de: ['EA888 Gen2 CCZD', 'Ölverbrauch & Kette prüfen'],
              ru: ['EA888 Gen2 CCZD', 'Контроль масла и цепи']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: { en: '2.0 TSI (180) EA888 Gen2 I4', de: '2.0 TSI (180) EA888 Gen2 R4', ru: '2.0 TSI (180) EA888 Gen2 R4' }
                  },
                  { k: 'engineCode', v: 'CCZD (EA888 Gen2)' },
                  { k: 'displacement', v: '1,984 cc · I4 Turbo' },
                  {
                    k: 'output',
                    v: { en: '132 kW (180 HP)', de: '132 kW (180 PS)', ru: '132 кВт (180 л.с.)' }
                  }
                ],
                note: {
                  en: 'Quick and tunable cast-iron block paired with bulletproof DQ500 DSG, but watch oil consumption and chain tensioner history.',
                  de: 'Durchzugsstarker Grauguss-Block mit robustem DQ500-DSG, aber Ölverbrauch und Kettenspanner genau prüfen.',
                  ru: 'Крепкий чугунный блок с выносливой DQ500, но нужно следить за расходом масла и натяжителем цепи.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Effortless 4MOTION Cruiser — Verify Oil Burn & Chain Tensioner',
                strengths: [
                  'Strong 280 Nm torque and broad aftermarket parts availability.',
                  'Pairs with the ultra-durable DQ500 7-speed wet DSG.'
                ],
                watchouts: [
                  'Oil-control ring coking causes heavy oil burn on neglected cars.',
                  'Original timing chain tensioner can skip if never updated.'
                ],
                beforeYouBuy: [
                  'Ask explicitly how many litres of oil it uses per 5,000 km.',
                  'Check receipts for updated chain tensioner and PCV valve.',
                  'Inspect tailpipes for heavy greasy soot.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45,000 km / 1–3 yrs',
                    action: 'Oil change every 10,000 km & oil-level monitoring',
                    cost: '€190–€270',
                    ifIgnored: 'Clogged piston oil-control rings cause heavy oil burn',
                    damageCost: '€3,000–€4,800'
                  },
                  {
                    tier: 'yellow',
                    km: '45,000–85,000 km / 3–6 yrs',
                    action: 'PCV oil separator, spark plugs & Haldex AWD oil',
                    cost: '€320–€480',
                    ifIgnored: 'Torn PCV diaphragm blows rear main crankshaft seal',
                    damageCost: '€900–€1,400'
                  },
                  {
                    tier: 'orange',
                    km: '85,000–125,000 km / 6–9 yrs',
                    action: 'Updated timing chain tensioner kit & water pump module',
                    cost: '€950–€1,450',
                    ifIgnored: 'Early tensioner tooth slip bends all intake valves',
                    damageCost: '€3,500–€5,500'
                  },
                  {
                    tier: 'orange',
                    km: '125,000–165,000 km / 8–11 yrs',
                    action: 'Intake valve carbon clean, DQ500 DSG oil & bushes',
                    cost: '€750–€1,250',
                    ifIgnored: 'Rough cold misfires and gearbox mechatronic wear',
                    damageCost: '€1,800–€2,800'
                  },
                  {
                    tier: 'red',
                    km: '165,000–210,000 km / 10–13 yrs',
                    action: 'Piston/ring revision if oil use exceeds 0.5 L/1,000 km',
                    cost: '€2,800–€4,400',
                    ifIgnored: 'Fouled catalysts and starved bearings under boost',
                    damageCost: '€4,500–€6,200'
                  },
                  {
                    tier: 'red',
                    km: '210,000–250,000+ km / 13–16 yrs',
                    action: 'Turbo wastegate/cartridge & intake manifold flaps',
                    cost: '€1,200–€1,950',
                    ifIgnored: 'Loss of boost and failed emissions inspection',
                    damageCost: '€2,500–€3,800'
                  }
                ]
              },
              de: {
                headline: 'Souveräner Allrad-Gleiter — Ölverbrauch & Spanner prüfen',
                strengths: [
                  'Kräftige 280 Nm und enorme Ersatzteil-Verfügbarkeit.',
                  'Kombiniert mit dem extrem haltbaren DQ500-7-DSG.'
                ],
                watchouts: [
                  'Verkokte Ölabstreifringe führen bei Kurzstrecke zu hohem Ölverbrauch.',
                  'Ursprünglicher Kettenspanner kann ohne Update überspringen.'
                ],
                beforeYouBuy: [
                  'Offen nach dem Ölverbrauch pro 5.000 km fragen.',
                  'Rechnungen für Kettenspanner-Update und KGE prüfen.',
                  'Auspuffendrohre auf stark öligen Ruß kontrollieren.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45.000 km / 1–3 J.',
                    action: 'Ölwechsel alle 10.000 km & Ölstand regelmäßig prüfen',
                    cost: '190–270 €',
                    ifIgnored: 'Verkokte Ölabstreifringe führen zu starkem Ölverbrauch',
                    damageCost: '3.000–4.800 €'
                  },
                  {
                    tier: 'yellow',
                    km: '45.000–85.000 km / 3–6 J.',
                    action: 'Kurbelgehäuse-Entlüftung, Zündkerzen & Haldex-Öl',
                    cost: '320–480 €',
                    ifIgnored: 'Defekte KGE zerstört den Kurbelwellen-Simmerring',
                    damageCost: '900–1.400 €'
                  },
                  {
                    tier: 'orange',
                    km: '85.000–125.000 km / 6–9 J.',
                    action: 'Steuerketten-Satz (neuer Spanner) & Wasserpumpe',
                    cost: '950–1.450 €',
                    ifIgnored: 'Spanner-Versagen zerstört Ventile und Zylinderkopf',
                    damageCost: '3.500–5.500 €'
                  },
                  {
                    tier: 'orange',
                    km: '125.000–165.000 km / 8–11 J.',
                    action: 'Einlassventil-Strahlen, DQ500-DSG-Öl & Achslager',
                    cost: '750–1.250 €',
                    ifIgnored: 'Kaltstart-Aussetzer und Mechatronik-Verschleiß',
                    damageCost: '1.800–2.800 €'
                  },
                  {
                    tier: 'red',
                    km: '165.000–210.000 km / 10–13 J.',
                    action: 'Kolben-/Abstreifring-Revision bei >0,5 L Öl/1.000 km',
                    cost: '2.800–4.400 €',
                    ifIgnored: 'Katalysator-Schaden oder Lagerschaden unter Last',
                    damageCost: '4.500–6.200 €'
                  },
                  {
                    tier: 'red',
                    km: '210.000–250.000+ km / 13–16 J.',
                    action: 'Turbolader-Wastegate & Saugrohrklappen-Modul',
                    cost: '1.200–1.950 €',
                    ifIgnored: 'Ladedruckverlust und AU-Mangel',
                    damageCost: '2.500–3.800 €'
                  }
                ]
              },
              ru: {
                headline: 'Быстрый полноприводный кроссовер — проверьте масло и цепь',
                strengths: [
                  'Мощная тяга 280 Н·м и широкий выбор запчастей.',
                  'Сочетается с очень крепкой мокрой 7-DSG DQ500.'
                ],
                watchouts: [
                  'Закоксовывание маслосъёмных колец вызывает сильный масложор.',
                  'Ранний натяжитель цепи без замены может перескочить.'
                ],
                beforeYouBuy: [
                  'Уточните реальный расход масла на 5 000 км пробега.',
                  'Проверьте документы о замене натяжителя цепи и ВКГ.',
                  'Осмотрите выхлопные трубы на жирный масляный налёт.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45 тыс. км / 1–3 г.',
                    action: 'Замена масла каждые 10 тыс. км и контроль уровня',
                    cost: '€190–270',
                    ifIgnored: 'Закоксовывание маслосъёмных колец и масложор',
                    damageCost: '€3 000–4 800'
                  },
                  {
                    tier: 'yellow',
                    km: '45–85 тыс. км / 3–6 лет',
                    action: 'Маслоотделитель ВКГ, свечи и масло муфты Haldex',
                    cost: '€320–480',
                    ifIgnored: 'Порванная мембрана ВКГ выдавливает задний сальник',
                    damageCost: '€900–1 400'
                  },
                  {
                    tier: 'orange',
                    km: '85–125 тыс. км / 6–9 лет',
                    action: 'Цепь ГРМ с обновлённым натяжителем и помпа',
                    cost: '€950–1 450',
                    ifIgnored: 'Перескок цепи загибает клапаны ГБЦ',
                    damageCost: '€3 500–5 500'
                  },
                  {
                    tier: 'orange',
                    km: '125–165 тыс. км / 8–11 лет',
                    action: 'Чистка впуска, масло DQ500 DSG и сайлентблоки',
                    cost: '€750–1 250',
                    ifIgnored: 'Троение на холодную и износ мехатроника',
                    damageCost: '€1 800–2 800'
                  },
                  {
                    tier: 'red',
                    km: '165–210 тыс. км / 10–13 лет',
                    action: 'Замена поршневой при расходе масла >0,5 л/1 000 км',
                    cost: '€2 800–4 400',
                    ifIgnored: 'Выход из строя катализатора и вкладышей',
                    damageCost: '€4 500–6 200'
                  },
                  {
                    tier: 'red',
                    km: '210–250+ тыс. км / 13–16 лет',
                    action: 'Ремонт турбины и заслонок впускного коллектора',
                    cost: '€1 200–1 950',
                    ifIgnored: 'Потеря наддува и ошибки экологии',
                    damageCost: '€2 500–3 800'
                  }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 8.4,
            badges: {
              en: ['Heavy-Duty DQ500 DSG', '60k DSG/Haldex Oil'],
              de: ['Starkes DQ500-DSG', '60 Tkm Ölwechsel'],
              ru: ['Мощная DQ500 DSG', 'Масло раз в 60к']
            }
          },
          buildQualityRust: {
            score: 7.3,
            badges: {
              en: ['Galvanized PQ35 Shell', 'Solid Cabin · Watch Subframe'],
              de: ['Verzinkte PQ35-Karosserie', 'Solide · Achsträger prüfen'],
              ru: ['Оцинкованный кузов PQ35', 'Крепкий · Осмотр подрамника']
            }
          },
          electronicsReliability: {
            score: 7,
            badges: {
              en: ['Mature VW Electrics', 'Watch Sunroof Drains & EPB'],
              de: ['Ausgereifte VW-Elektrik', 'Dachabläufe & EPB prüfen'],
              ru: ['Зрелая электрика VW', 'Контроль дренажей и EPB']
            }
          },
          rideNoiseComfort: {
            score: 7.4,
            badges: {
              en: ['Composed SUV Ride', '~69 dB Highway Cabin'],
              de: ['Komfortables SUV-Fahrwerk', '~69 dB bei Autobahntempo'],
              ru: ['Комфортная подвеска SUV', '~69 дБ на трассе']
            }
          },
          interiorQualityFeatures: {
            score: 7.5,
            badges: {
              en: ['Physical Climate Dials', 'Solid Soft-Touch Dash'],
              de: ['Echte Klima-Drehregler', 'Solides Soft-Touch-Cockpit'],
              ru: ['Физические крутилки климата', 'Качественный мягкий пластик']
            }
          },
          visibilityManeuverability: {
            score: 7.6,
            badges: {
              en: ['High Seating Position', '4.43 m Easy Footprint'],
              de: ['Hohe Sitzposition', 'Kompakte 4,43 m Länge'],
              ru: ['Высокая посадка', 'Компактные 4,43 м длины']
            }
          },
          safetyProtection: {
            score: 7.2,
            badges: {
              en: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Standard'],
              de: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Serie'],
              ru: ['5★ Euro NCAP (2009)', '6 подушек и ESP в базе']
            }
          },
          passengerSpaceErgonomics: {
            score: 7.8,
            badges: {
              en: ['Sliding Rear Bench', 'Airy Upright Headroom'],
              de: ['Verschiebbare Rückbank', 'Luftige Kopffreiheit'],
              ru: ['Сдвижной задний ряд', 'Большой запас над головой']
            }
          },
          interiorBootSpace: {
            score: 7.8,
            badges: {
              en: ['470–1,510 L Boot', 'Practical Upright Bay'],
              de: ['470–1.510 L Kofferraum', 'Praktisches Ladeformat'],
              ru: ['Багажник 470–1 510 л', 'Удобная форма проёма']
            }
          },
          payloadTowing: {
            score: 9.3,
            badges: {
              en: ['2,200 kg Braked', '100 kg Roof Load'],
              de: ['2.200 kg Zuglast', '100 kg Dachlast'],
              ru: ['Прицеп 2 200 кг', 'Крыша 100 кг']
            }
          },
          accelerationOvertaking: {
            score: 7.5,
            badges: {
              en: ['0–100 km/h: 7.9 s', '204 km/h Top Speed'],
              de: ['0–100 km/h: 7,9 s', '204 km/h Spitze'],
              ru: ['0–100 км/ч: 7,9 с', 'Макс. 204 км/ч']
            }
          },
          midRangeTorquePassing: {
            score: 7.2,
            badges: {
              en: ['280 Nm @ 1,700 rpm', 'Effortless Passing'],
              de: ['280 Nm @ 1.700 U/min', 'Souveräner Durchzug'],
              ru: ['280 Н·м @ 1 700 об/мин', 'Лёгкий обгон']
            }
          },
          handlingAgility: {
            score: 7.6,
            badges: {
              en: ['4MOTION Grip', 'Confident Chassis'],
              de: ['4MOTION-Traktion', 'Stabiles Fahrwerk'],
              ru: ['Зацеп 4MOTION', 'Уверенное шасси']
            }
          },
          brakingPerformance: {
            score: 7.4,
            badges: {
              en: ['4× Discs · ~36.0 m', 'Sure-Footed Stop'],
              de: ['4× Scheiben · ~36,0 m', 'Standfeste Bremse'],
              ru: ['4× диски · ~36,0 m', 'Надёжное торможение']
            }
          },
          efficiencyFuel: {
            score: 4,
            badges: {
              en: ['9.0–10.2 L/100km', '64 L Tank'],
              de: ['9,0–10,2 L/100km', '64 L Tank'],
              ru: ['9,0–10,2 л/100 км', 'Бак 64 л']
            }
          },
          taxInsuranceNorm: {
            score: 6.2,
            badges: {
              en: ['Euro 5 · Higher Tax'],
              de: ['Euro 5 · Höhere Steuer'],
              ru: ['Euro 5 · Выше налог']
            }
          },
          maintenanceRepairCosts: {
            score: 6.0,
            badges: {
              en: ['Oil/Chain Watchout'],
              de: ['Öl & Kette beachten'],
              ru: ['Следить за маслом']
            },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' },
                  action: {
                    en: 'Haldex AWD coupling fluid & strainer clean',
                    de: 'Haldex-Allradkupplungsöl & Sieb reinigen',
                    ru: 'Замена масла и чистка сетки муфты Haldex'
                  },
                  cost: '€140–€220'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: {
                    en: 'Spark plugs, coil packs & PCV diaphragm check',
                    de: 'Zündkerzen, Spulen & Kurbelgehäuse-Entlüftung',
                    ru: 'Свечи, катушки и проверка мембраны ВКГ'
                  },
                  cost: '€260–€420'
                },
                {
                  when: { en: '90,000–120,000 km', de: '90.000–120.000 km', ru: '90–120 тыс. км' },
                  action: {
                    en: 'Intake valve carbon clean (direct injection)',
                    de: 'Einlassventil-Reinigung (Direkteinspritzung)',
                    ru: 'Чистка впускных клапанов от нагара'
                  },
                  cost: '€380–€650'
                }
              ],
              critical: [
                {
                  when: { en: '85,000–130,000 km', de: '85.000–130.000 km', ru: '85–130 тыс. км' },
                  action: {
                    en: 'Timing chain & updated tensioner replacement',
                    de: 'Steuerketten-Satz inkl. neuem Spanner erneuern',
                    ru: 'Замена цепи ГРМ и нового натяжителя'
                  },
                  cost: '€950–€1,450',
                  risk: {
                    en: 'Chain jump destroys valves and cylinder head',
                    de: 'Kettenübersprung zerstört Ventile & Kopf',
                    ru: 'Перескок цепи ломает клапаны и ГБЦ'
                  },
                  damage: '€3,500–€5,500'
                },
                {
                  when: { en: '110,000–175,000 km', de: '110.000–175.000 km', ru: '110–175 тыс. км' },
                  action: {
                    en: 'Piston oil-control ring revision (oil burn)',
                    de: 'Kolbenring-Revision bei starkem Ölverbrauch',
                    ru: 'Замена поршневых колец (масложор)'
                  },
                  cost: '€2,800–€4,400',
                  risk: {
                    en: 'Heavy oil consumption ruins catalyst & bearings',
                    de: 'Hoher Ölverbrauch schädigt Kat & Lager',
                    ru: 'Масложор убивает катализатор и вкладыши'
                  },
                  damage: '€4,500–€6,200'
                }
              ]
            }
          },
          depreciationResale: {
            score: 9.1,
            badges: {
              en: ['Steady AWD Demand'],
              de: ['Gute Allrad-Nachfrage'],
              ru: ['Стабильный спрос AWD']
            }
          }
        }
      },
      {
        id: '2.0-tsi-210',
        engineRef: 'vag-2.0-tsi-ea888-210',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '7-dsg-wet',
            estUsedPrice: '€13,200',
            specOverrides: { sprint0100: '7.3 s', topSpeed: '213 km/h', realWorldFuel: '9.5–10.7 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 8.3,
                badges: {
                  en: ['0–100 km/h: 7.3 s', '213 km/h Top Speed'],
                  de: ['0–100 km/h: 7,3 s', '213 km/h Spitze'],
                  ru: ['0–100 км/ч: 7,3 с', 'Макс. 213 км/ч']
                }
              },
              efficiencyFuel: {
                score: 3.5,
                badges: {
                  en: ['9.5–10.7 L/100km', '64 L Tank'],
                  de: ['9,5–10,7 L/100km', '64 L Tank'],
                  ru: ['9,5–10,7 л/100 км', 'Бак 64 л']
                }
              }
            }
          }
        ],
        buyerFitGroup: 'petrol-ea888',
        dossierGroup: 'tiguan-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 210,
        drivetrain: 'AWD',
        engineBadge: '2.0L TSI • 210 HP',
        engineSubLabel: {
          en: 'EA888 Gen2 CCZB (06/2011–05/2015) • 4MOTION',
          de: 'EA888 Gen2 CCZB (06/2011–05/2015) • 4MOTION',
          ru: 'EA888 Gen2 CCZB (06/2011–05/2015) • 4MOTION'
        },
        originalMsrp: { en: '€34,250 New', de: '34.250 € Neu', ru: '€34 250 новый' },
        estUsedPrice: '€12,200',
        perkLabel: {
          en: 'Fastest Tiguan 5N • 7.3 s Sprint & DQ500',
          de: 'Schnellster Tiguan 5N • 7,3 s & DQ500',
          ru: 'Самый быстрый 5N • 7,3 с и DQ500'
        },
        remarkablePositives: {
          en: [
            'Hot-hatch-rivaling 7.3 s sprint and 215 km/h vmax',
            'Bulletproof DQ500 7-DSG handles full torque with ease',
            '4MOTION grip and 2,200 kg towing versatility',
            'R-Line chassis feels surprisingly taut on B-roads',
            'Rare flagship petrol with strong enthusiast appeal'
          ],
          de: [
            'Flotter 7,3-s-Sprint und 215 km/h Spitze',
            'Extrem haltbares DQ500-7-DSG mit hohen Reserven',
            '4MOTION-Allrad und 2.200 kg Anhängelast',
            'Straffes R-Line-Fahrwerk fährt sich überraschend agil',
            'Seltener Top-Benziner mit Liebhaber-Potenzial'
          ],
          ru: [
            'Быстрый разгон 7,3 с и максималка 215 км/ч',
            'Выносливая 7-DSG DQ500 с огромным запасом',
            'Полный привод 4MOTION и прицеп до 2 200 кг',
            'Собранная подвеска R-Line приятно едет в поворотах',
            'Редкий флагманский бензин с хорошим спросом'
          ]
        },
        notableNegatives: {
          en: [
            'EA888 Gen2 oil consumption and chain tensioner risk',
            'Heavy 9.3–10.5 L/100km fuel bills on daily commutes',
            'Higher tax, insurance, and tyre wear on 19" rims',
            'Firm R-Line ride jostles over broken city tarmac',
            'Direct-injection carbon buildup past 100,000 km'
          ],
          de: [
            'EA888-Gen2-Ölverbrauch und Kettenspanner-Risiko',
            '9,3–10,5 L/100km machen den Alltag spürbar teuer',
            'Höhere Steuer, Versicherung und 19"-Reifenkosten',
            'Straffes R-Line-Fahrwerk auf schlechten Straßen',
            'Einlassventil-Verkokung ab rund 100.000 km'
          ],
          ru: [
            'Риск масложора и натяжителя цепи EA888 Gen2',
            'Расход 9,3–10,5 л/100 км ощутим в городе',
            'Выше налог, страховка и цена 19-дюймовых шин',
            'Жёсткая подвеска R-Line на разбитом асфальте',
            'Нагар на впускных клапанах после 100 тыс. км'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 TSI 210 (EA888 Gen2)', de: '2.0L Reihenvierzylinder TSI 210 (EA888)', ru: '2.0L R4 TSI 210 (EA888 Gen2)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          driveline: '@awdHaldex',
          towingBraked: '2,200 kg',
          sprint0100: '7.3 s',
          topSpeed: '215 km/h',
          realWorldFuel: '9.3–10.5 L/100km',
          tankRange: '64 L (~645 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierModHigh',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.4,
            badges: {
              en: ['Heavy-Duty DQ500 DSG', '60k DSG/Haldex Oil'],
              de: ['Starkes DQ500-DSG', '60 Tkm Ölwechsel'],
              ru: ['Мощная DQ500 DSG', 'Масло раз в 60к']
            }
          },
          buildQualityRust: {
            score: 7.3,
            badges: {
              en: ['Galvanized PQ35 Shell', 'Solid Cabin · Watch Subframe'],
              de: ['Verzinkte PQ35-Karosserie', 'Solide · Achsträger prüfen'],
              ru: ['Оцинкованный кузов PQ35', 'Крепкий · Осмотр подрамника']
            }
          },
          electronicsReliability: {
            score: 7,
            badges: {
              en: ['Mature VW Electrics', 'Watch Sunroof Drains & EPB'],
              de: ['Ausgereifte VW-Elektrik', 'Dachabläufe & EPB prüfen'],
              ru: ['Зрелая электрика VW', 'Контроль дренажей и EPB']
            }
          },
          rideNoiseComfort: {
            score: 7.2,
            badges: {
              en: ['Composed SUV Ride', '~69 dB Highway Cabin'],
              de: ['Komfortables SUV-Fahrwerk', '~69 dB bei Autobahntempo'],
              ru: ['Комфортная подвеска SUV', '~69 дБ на трассе']
            }
          },
          interiorQualityFeatures: {
            score: 7.5,
            badges: {
              en: ['Physical Climate Dials', 'Solid Soft-Touch Dash'],
              de: ['Echte Klima-Drehregler', 'Solides Soft-Touch-Cockpit'],
              ru: ['Физические крутилки климата', 'Качественный мягкий пластик']
            }
          },
          visibilityManeuverability: {
            score: 7.6,
            badges: {
              en: ['High Seating Position', '4.43 m Easy Footprint'],
              de: ['Hohe Sitzposition', 'Kompakte 4,43 m Länge'],
              ru: ['Высокая посадка', 'Компактные 4,43 м длины']
            }
          },
          safetyProtection: {
            score: 7.2,
            badges: {
              en: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Standard'],
              de: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Serie'],
              ru: ['5★ Euro NCAP (2009)', '6 подушек и ESP в базе']
            }
          },
          passengerSpaceErgonomics: {
            score: 7.8,
            badges: {
              en: ['Sliding Rear Bench', 'Airy Upright Headroom'],
              de: ['Verschiebbare Rückbank', 'Luftige Kopffreiheit'],
              ru: ['Сдвижной задний ряд', 'Большой запас над головой']
            }
          },
          interiorBootSpace: {
            score: 7.8,
            badges: {
              en: ['470–1,510 L Boot', 'Practical Upright Bay'],
              de: ['470–1.510 L Kofferraum', 'Praktisches Ladeformat'],
              ru: ['Багажник 470–1 510 л', 'Удобная форма проёма']
            }
          },
          payloadTowing: {
            score: 9.3,
            badges: {
              en: ['2,200 kg Braked', '100 kg Roof Load'],
              de: ['2.200 kg Zuglast', '100 kg Dachlast'],
              ru: ['Прицеп 2 200 кг', 'Крыша 100 кг']
            }
          },
          accelerationOvertaking: {
            score: 8.1,
            badges: {
              en: ['0–100 km/h: 7.3 s', '215 km/h Top Speed'],
              de: ['0–100 km/h: 7,3 s', '215 km/h Spitze'],
              ru: ['0–100 км/ч: 7,3 с', 'Макс. 215 км/ч']
            }
          },
          handlingAgility: {
            score: 7.8,
            badges: {
              en: ['4MOTION Grip', 'Taut R-Line Feel'],
              de: ['4MOTION-Traktion', 'Straffes R-Line-Gefühl'],
              ru: ['Зацеп 4MOTION', 'Собранный R-Line']
            }
          },
          brakingPerformance: {
            score: 7.4,
            badges: {
              en: ['4× Discs · ~35.6 m', 'Sure-Footed Stop'],
              de: ['4× Scheiben · ~35,6 m', 'Standfeste Bremse'],
              ru: ['4× диски · ~35,6 m', 'Надёжное торможение']
            }
          },
          efficiencyFuel: {
            score: 3.7,
            badges: {
              en: ['9.3–10.5 L/100km', '64 L Tank'],
              de: ['9,3–10,5 L/100km', '64 L Tank'],
              ru: ['9,3–10,5 л/100 км', 'Бак 64 л']
            }
          },
          taxInsuranceNorm: {
            score: 6,
            badges: {
              en: ['Euro 5 · Higher Tax'],
              de: ['Euro 5 · Höhere Steuer'],
              ru: ['Euro 5 · Выше налог']
            }
          },
          maintenanceRepairCosts: {
            score: 6.0,
            badges: {
              en: ['Oil/Chain Watchout'],
              de: ['Öl & Kette beachten'],
              ru: ['Следить за маслом']
            },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' },
                  action: {
                    en: 'Haldex AWD coupling fluid & strainer clean',
                    de: 'Haldex-Allradkupplungsöl & Sieb reinigen',
                    ru: 'Замена масла и чистка сетки муфты Haldex'
                  },
                  cost: '€140–€220'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: {
                    en: 'Spark plugs, coil packs & PCV diaphragm check',
                    de: 'Zündkerzen, Spulen & Kurbelgehäuse-Entlüftung',
                    ru: 'Свечи, катушки и проверка мембраны ВКГ'
                  },
                  cost: '€260–€420'
                },
                {
                  when: { en: '90,000–120,000 km', de: '90.000–120.000 km', ru: '90–120 тыс. км' },
                  action: {
                    en: 'Intake valve carbon clean (direct injection)',
                    de: 'Einlassventil-Reinigung (Direkteinspritzung)',
                    ru: 'Чистка впускных клапанов от нагара'
                  },
                  cost: '€380–€650'
                }
              ],
              critical: [
                {
                  when: { en: '85,000–130,000 km', de: '85.000–130.000 km', ru: '85–130 тыс. км' },
                  action: {
                    en: 'Timing chain & updated tensioner replacement',
                    de: 'Steuerketten-Satz inkl. neuem Spanner erneuern',
                    ru: 'Замена цепи ГРМ и нового натяжителя'
                  },
                  cost: '€950–€1,450',
                  risk: {
                    en: 'Chain jump destroys valves and cylinder head',
                    de: 'Kettenübersprung zerstört Ventile & Kopf',
                    ru: 'Перескок цепи ломает клапаны и ГБЦ'
                  },
                  damage: '€3,500–€5,500'
                },
                {
                  when: { en: '110,000–175,000 km', de: '110.000–175.000 km', ru: '110–175 тыс. км' },
                  action: {
                    en: 'Piston oil-control ring revision (oil burn)',
                    de: 'Kolbenring-Revision bei starkem Ölverbrauch',
                    ru: 'Замена поршневых колец (масложор)'
                  },
                  cost: '€2,800–€4,400',
                  risk: {
                    en: 'Heavy oil consumption ruins catalyst & bearings',
                    de: 'Hoher Ölverbrauch schädigt Kat & Lager',
                    ru: 'Масложор убивает катализатор и вкладыши'
                  },
                  damage: '€4,500–€6,200'
                }
              ]
            }
          },
          depreciationResale: {
            score: 9.1,
            badges: {
              en: ['Strong Flagship Appeal'],
              de: ['Gefragtes Topmodell'],
              ru: ['Редкий топ-мотор']
            }
          }
        }
      },
      {
        id: '2.0-tdi-110',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true }
        ],
        buyerFitGroup: 'diesel-ea189',
        dossierGroup: 'tiguan-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 110,
        drivetrain: 'FWD',
        engineBadge: '2.0L TDI • 110 HP',
        engineSubLabel: { en: 'EA189 CFFD (05/2010–05/2015) • FWD', de: 'EA189 CFFD (05/2010–05/2015) • FWD', ru: 'EA189 CFFD (05/2010–05/2015) • FWD' },
        originalMsrp: { en: '€26,475 New', de: '26.475 € Neu', ru: '€26 475 новый' },
        estUsedPrice: '€9,600',
        perkLabel: {
          en: 'Frugal 5.3–6.1 L Diesel • Easy Maintenance',
          de: 'Sparsamer 5,3–6,1-L-Diesel • Robust',
          ru: 'Экономный дизель 5,3–6,1 л • Надёжный'
        },
        remarkablePositives: {
          en: [
            'Low-stress EA189 block easily exceeds 250,000+ km',
            'Frugal 5.3–6.1 L/100km gives ~1,120 km tank range',
            'Simpler FWD layout avoids Haldex and DSG costs',
            'Smooth 280 Nm torque handles calm commuting well',
            'Generous 470 L boot and upright family ergonomics'
          ],
          de: [
            'Entlasteter EA189-Block schafft locker 250.000+ km',
            'Sparsame 5,3–6,1 L/100km (~1.120 km Reichweite)',
            'Simpler FWD spart Haldex- und DSG-Wartungskosten',
            'Geschmeidige 280 Nm reichen für entspanntes Pendeln',
            'Großer 470-L-Kofferraum und praktische Sitzhöhe'
          ],
          ru: [
            'Нефорсированный EA189 легко ходит 250 000+ км',
            'Экономичные 5,3–6,1 л/100 км (~1 120 км на баке)',
            'Простой FWD избавляет от трат на Haldex и DSG',
            'Плавные 280 Н·м удобны для спокойных поездок',
            'Вместительный багажник 470 л и удобная посадка'
          ]
        },
        notableNegatives: {
          en: [
            'Slow 11.9 s sprint feels breathless overtaking uphill',
            'FWD only — weaker winter grip than 4MOTION rivals',
            'Euro 5 diesel faces some European city-zone limits',
            'EGR valve and DPF clog on short urban trips',
            'Rarely optioned with top trims like R-Line'
          ],
          de: [
            'Träge 11,9 s auf 100 km/h kosten Überhol-Reserven',
            'Nur Frontantrieb — im Winter hinter 4MOTION zurück',
            'Euro-5-Diesel unterliegt teils Fahrverbots-Grenzen',
            'AGR-Ventil und DPF verrußen bei reiner Kurzstrecke',
            'Selten in gehobenen Ausstattungen verfügbar'
          ],
          ru: [
            'Медлительный разгон 11,9 с на обгонах в горку',
            'Только передний привод без 4MOTION',
            'Euro 5 попадает под часть городских ограничений',
            'EGR и DPF страдают от коротких поездок',
            'Редко встречается в богатых комплектациях'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 TDI 110 (EA189 Belt)', de: '2.0L Reihenvierzylinder TDI 110 (Riemen)', ru: '2.0L R4 TDI 110 (Ремень)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          driveline: 'FWD · Open Diff',
          towingBraked: '1,800 kg',
          sprint0100: '11.9 s',
          topSpeed: '175 km/h',
          peakTorque: '280 Nm @ 1,750 rpm',
          passingPunch: { en: 'Calm · Modest Highway Reserve', de: 'Ruhig · Mäßige Reserve', ru: 'Спокойная · Малый запас на трассе' },
          realWorldFuel: '5.3–6.1 L/100km',
          tankRange: '64 L (~1,120 km)',
          euroNorm: 'Euro 5 (Diesel)',
          taxInsurance: '@tierMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.2,
            badges: {
              en: ['EA189 CFFD Common-Rail', '210k Belt · Low-Stress'],
              de: ['EA189 CFFD Common-Rail', '210 Tkm Riemen · Robust'],
              ru: ['EA189 CFFD Common-Rail', 'Ремень 210к · Ресурсный']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: { en: '2.0 TDI (110) EA189 I4', de: '2.0 TDI (110) EA189 R4', ru: '2.0 TDI (110) EA189 R4' }
                  },
                  { k: 'engineCode', v: 'CFFD (EA189)' },
                  { k: 'displacement', v: '1,968 cc · I4 Turbo-Diesel' },
                  {
                    k: 'output',
                    v: { en: '81 kW (110 HP)', de: '81 kW (110 PS)', ru: '81 кВт (110 л.с.)' }
                  }
                ],
                note: {
                  en: 'Detuned 2.0L cast-iron diesel designed for maximum fuel economy and longevity in calmer commuter use.',
                  de: 'Gedrosselter 2.0-L-Diesel mit Fokus auf geringen Verbrauch und sehr hohe Laufleistung.',
                  ru: 'Дефорсированный 2-литровый дизель для максимальной экономии и долговечности.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Ultra-Frugal Entry Diesel — Built For Relaxed High Mileage',
                strengths: [
                  'Detuned EA189 hardware runs under minimal thermal stress.',
                  'Delivers 1,100+ km tank range with very affordable running costs.'
                ],
                watchouts: [
                  'EGR valve and DPF clog if driven exclusively on short hops.',
                  'Verify timing belt date (210k km) and clean fuel filter history.'
                ],
                beforeYouBuy: [
                  'Check DPF ash load and regular motorway driving history.',
                  'Verify timing belt and water pump replacement invoice.',
                  'Start dead cold and check for smooth idle without injector knock.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–60,000 km / 1–4 yrs',
                    action: 'Annual 15,000 km oil & filter service + brake fluid',
                    cost: '€160–€240',
                    ifIgnored: 'Stretched 30k oil intervals carbonize turbo feed',
                    damageCost: '€1,100–€1,800'
                  },
                  {
                    tier: 'yellow',
                    km: '60,000–120,000 km / 4–8 yrs',
                    action: 'Thermostat, glow plugs & Haldex AWD fluid (if fitted)',
                    cost: '€260–€460',
                    ifIgnored: 'Cold-running engine blocks DPF regeneration',
                    damageCost: '€900–€1,600'
                  },
                  {
                    tier: 'orange',
                    km: '120,000–170,000 km / 8–10 yrs',
                    action: 'Dual-mass flywheel, clutch & EGR cooler/valve service',
                    cost: '€950–€1,550',
                    ifIgnored: 'Failing DMF damages gearbox bearing; EGR stalls car',
                    damageCost: '€2,000–€3,000'
                  },
                  {
                    tier: 'orange',
                    km: '170,000–210,000 km / 7–10 yrs',
                    action: 'Full timing belt kit, water pump & auxiliary belt',
                    cost: '€650–€950',
                    ifIgnored: 'Belt snap bends valves and destroys cylinder head',
                    damageCost: '€3,000–€5,000'
                  },
                  {
                    tier: 'red',
                    km: '190,000–235,000 km / 10+ yrs',
                    action: 'DPF cleaning/replacement & injector / HPFP check',
                    cost: '€600–€1,400',
                    ifIgnored: 'Fuel dilution or metal swarf ruins turbo and bearings',
                    damageCost: '€2,500–€4,500'
                  },
                  {
                    tier: 'red',
                    km: '215,000–250,000+ km / 12+ yrs',
                    action: 'Suspension bushings, dampers & engine mounts refresh',
                    cost: '€850–€1,450',
                    ifIgnored: 'Uneven tyre wear and inspection failure',
                    damageCost: '€1,500–€2,400'
                  }
                ]
              },
              de: {
                headline: 'Sehr sparsamer Basis-Diesel — Gemacht für hohe Laufleistungen',
                strengths: [
                  'Entlastete EA189-Technik läuft mit minimaler thermischer Belastung.',
                  'Über 1.100 km Reichweite bei sehr geringen Kosten.'
                ],
                watchouts: [
                  'AGR und DPF verrußen bei reiner Stadt-Kurzstrecke.',
                  'Zahnriemen-Intervall (210 Tkm) und Dieselfilter-Historie prüfen.'
                ],
                beforeYouBuy: [
                  'DPF-Aschewert und Langstrecken-Nutzung kontrollieren.',
                  'Rechnung für Zahnriemen- und Wasserpumpen-Wechsel prüfen.',
                  'Kaltstart auf ruhigen Lauf ohne Nageln oder Rauch achten.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–60.000 km / 1–4 J.',
                    action: 'Jährlicher Ölwechsel (max. 15 Tkm) & Bremsflüssigkeit',
                    cost: '160–240 €',
                    ifIgnored: 'Longlife-Intervalle verkoken Turbo-Ölleitungen',
                    damageCost: '1.100–1.800 €'
                  },
                  {
                    tier: 'yellow',
                    km: '60.000–120.000 km / 4–8 J.',
                    action: 'Thermostat, Glühkerzen & Haldex-Ölwechsel (bei 4MOTION)',
                    cost: '260–460 €',
                    ifIgnored: 'Offenes Thermostat verhindert DPF-Regeneration',
                    damageCost: '900–1.600 €'
                  },
                  {
                    tier: 'orange',
                    km: '120.000–170.000 km / 8–10 J.',
                    action: 'ZMS, Kupplung & AGR-Ventil/-Kühler prüfen/tauschen',
                    cost: '950–1.550 €',
                    ifIgnored: 'Defektes ZMS schädigt Getriebe; AGR legt Motor lahm',
                    damageCost: '2.000–3.000 €'
                  },
                  {
                    tier: 'orange',
                    km: '170.000–210.000 km / 7–10 J.',
                    action: 'Zahnriemen-Satz inkl. Wasserpumpe & Keilrippenriemen',
                    cost: '650–950 €',
                    ifIgnored: 'Riemenriss führt zum kapitalen Motorschaden',
                    damageCost: '3.000–5.000 €'
                  },
                  {
                    tier: 'red',
                    km: '190.000–235.000 km / 10+ J.',
                    action: 'DPF-Reinigung/-Tausch & Injektor-/CP4-Prüfung',
                    cost: '600–1.400 €',
                    ifIgnored: 'Ölverdünnung oder Späne zerstören Turbo und Lager',
                    damageCost: '2.500–4.500 €'
                  },
                  {
                    tier: 'red',
                    km: '215.000–250.000+ km / 12+ J.',
                    action: 'Fahrwerkslager, Stoßdämpfer & Motorlager überholen',
                    cost: '850–1.450 €',
                    ifIgnored: 'Ungleicher Reifenabrieb & HU-Mängel',
                    damageCost: '1.500–2.400 €'
                  }
                ]
              },
              ru: {
                headline: 'Сверхэкономичный базовый дизель — создан для больших пробегов',
                strengths: [
                  'Дефорсированный блок EA189 работает с большим запасом прочности.',
                  'Запас хода 1 100+ км при невысоких расходах.'
                ],
                watchouts: [
                  'EGR и DPF забиваются при исключительно городской езде.',
                  'Проверьте замену ремня ГРМ (210 тыс. км) и топливного фильтра.'
                ],
                beforeYouBuy: [
                  'Оцените загрузку DPF и долю трассовых пробегов.',
                  'Проверьте дату замены ремня ГРМ и помпы.',
                  'Запустите холодный мотор — работа должна быть ровной и без дыма.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–60 тыс. км / 1–4 г.',
                    action: 'Ежегодное ТО: масло (до 15 тыс. км) и тормозная жидкость',
                    cost: '€160–240',
                    ifIgnored: 'Интервалы 30 тыс. км закоксовывают маслоподачу турбины',
                    damageCost: '€1 100–1 800'
                  },
                  {
                    tier: 'yellow',
                    km: '60–120 тыс. км / 4–8 лет',
                    action: 'Термостат, свечи накала и масло Haldex (для 4MOTION)',
                    cost: '€260–460',
                    ifIgnored: 'Недогрев двигателя срывает прожиг сажевого фильтра',
                    damageCost: '€900–1 600'
                  },
                  {
                    tier: 'orange',
                    km: '120–170 тыс. км / 8–10 лет',
                    action: 'Двухмассовый маховик, сцепление и клапан/охладитель EGR',
                    cost: '€950–1 550',
                    ifIgnored: 'Разбитый маховик губит КПП; клин EGR душит мотор',
                    damageCost: '€2 000–3 000'
                  },
                  {
                    tier: 'orange',
                    km: '170–210 тыс. км / 7–10 лет',
                    action: 'Комплект ремня ГРМ, помпа и приводной ремень',
                    cost: '€650–950',
                    ifIgnored: 'Обрыв ремня загибает клапаны и ломает ГБЦ',
                    damageCost: '€3 000–5 000'
                  },
                  {
                    tier: 'red',
                    km: '190–235 тыс. км / 10+ лет',
                    action: 'Промывка/замена DPF, проверка форсунок и ТНВД CP4',
                    cost: '€600–1 400',
                    ifIgnored: 'Стружка или топливо в масле убивают мотор',
                    damageCost: '€2 500–4 500'
                  },
                  {
                    tier: 'red',
                    km: '215–250+ тыс. км / 12+ лет',
                    action: 'Переборка сайлентблоков, амортизаторов и опор двигателя',
                    cost: '€850–1 450',
                    ifIgnored: 'Износ шин и непрохождение техосмотра',
                    damageCost: '€1 500–2 400'
                  }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 7.9,
            badges: {
              en: ['Robust MQ350 6-MT', 'Low Driveline Stress'],
              de: ['Robuste MQ350 6-Gang', 'Geringe Belastung'],
              ru: ['Крепкая МКПП MQ350', 'Малая нагрузка']
            }
          },
          buildQualityRust: {
            score: 7.3,
            badges: {
              en: ['Galvanized PQ35 Shell', 'Solid Cabin · Watch Subframe'],
              de: ['Verzinkte PQ35-Karosserie', 'Solide · Achsträger prüfen'],
              ru: ['Оцинкованный кузов PQ35', 'Крепкий · Осмотр подрамника']
            }
          },
          electronicsReliability: {
            score: 7,
            badges: {
              en: ['Mature VW Electrics', 'Watch Sunroof Drains & EPB'],
              de: ['Ausgereifte VW-Elektrik', 'Dachabläufe & EPB prüfen'],
              ru: ['Зрелая электрика VW', 'Контроль дренажей и EPB']
            }
          },
          rideNoiseComfort: {
            score: 7.4,
            badges: {
              en: ['Composed SUV Ride', '~69 dB Highway Cabin'],
              de: ['Komfortables SUV-Fahrwerk', '~69 dB bei Autobahntempo'],
              ru: ['Комфортная подвеска SUV', '~69 дБ на трассе']
            }
          },
          interiorQualityFeatures: {
            score: 7.5,
            badges: {
              en: ['Physical Climate Dials', 'Solid Soft-Touch Dash'],
              de: ['Echte Klima-Drehregler', 'Solides Soft-Touch-Cockpit'],
              ru: ['Физические крутилки климата', 'Качественный мягкий пластик']
            }
          },
          visibilityManeuverability: {
            score: 7.6,
            badges: {
              en: ['High Seating Position', '4.43 m Easy Footprint'],
              de: ['Hohe Sitzposition', 'Kompakte 4,43 m Länge'],
              ru: ['Высокая посадка', 'Компактные 4,43 м длины']
            }
          },
          safetyProtection: {
            score: 7.2,
            badges: {
              en: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Standard'],
              de: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Serie'],
              ru: ['5★ Euro NCAP (2009)', '6 подушек и ESP в базе']
            }
          },
          passengerSpaceErgonomics: {
            score: 7.8,
            badges: {
              en: ['Sliding Rear Bench', 'Airy Upright Headroom'],
              de: ['Verschiebbare Rückbank', 'Luftige Kopffreiheit'],
              ru: ['Сдвижной задний ряд', 'Большой запас над головой']
            }
          },
          interiorBootSpace: {
            score: 7.8,
            badges: {
              en: ['470–1,510 L Boot', 'Practical Upright Bay'],
              de: ['470–1.510 L Kofferraum', 'Praktisches Ladeformat'],
              ru: ['Багажник 470–1 510 л', 'Удобная форма проёма']
            }
          },
          payloadTowing: {
            score: 8.9,
            badges: {
              en: ['1,800 kg Braked', '100 kg Roof Load'],
              de: ['1.800 kg Zuglast', '100 kg Dachlast'],
              ru: ['Прицеп 1 800 кг', 'Крыша 100 кг']
            }
          },
          accelerationOvertaking: {
            score: 4.6,
            badges: {
              en: ['0–100 km/h: 11.9 s', '175 km/h Top Speed'],
              de: ['0–100 km/h: 11,9 s', '175 km/h Spitze'],
              ru: ['0–100 км/ч: 11,9 с', 'Макс. 175 км/ч']
            }
          },
          midRangeTorquePassing: {
            score: 7.2,
            badges: {
              en: ['280 Nm @ 1,750 rpm', 'Calm Highway Pull'],
              de: ['280 Nm @ 1.750 U/min', 'Ruhiger Durchzug'],
              ru: ['280 Н·м @ 1 750 об/мин', 'Спокойная тяга']
            }
          },
          handlingAgility: {
            score: 7.1,
            badges: {
              en: ['Predictable FWD', 'Calm Steering'],
              de: ['Sicheres FWD', 'Ruhige Lenkung'],
              ru: ['Понятный FWD', 'Спокойный руль']
            }
          },
          brakingPerformance: {
            score: 7.4,
            badges: {
              en: ['4× Discs · ~37.0 m', 'Sure-Footed Stop'],
              de: ['4× Scheiben · ~37,0 m', 'Standfeste Bremse'],
              ru: ['4× диски · ~37,0 m', 'Надёжное торможение']
            }
          },
          efficiencyFuel: {
            score: 7.9,
            badges: {
              en: ['5.3–6.1 L/100km', '64 L Tank'],
              de: ['5,3–6,1 L/100km', '64 L Tank'],
              ru: ['5,3–6,1 л/100 км', 'Бак 64 л']
            }
          },
          taxInsuranceNorm: {
            score: 6.9,
            badges: {
              en: ['Euro 5 · Diesel Tax'],
              de: ['Euro 5 · Diesel-Steuer'],
              ru: ['Euro 5 · Диз. налог']
            }
          },
          maintenanceRepairCosts: {
            score: 7.9,
            badges: {
              en: ['210k Belt · Simple FWD'],
              de: ['210 Tkm Riemen · Simpel'],
              ru: ['Ремень 210к · Простой FWD']
            },
            repairGuide: {
              routine: [
                {
                  when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' },
                  action: {
                    en: 'Timing belt kit, water pump & auxiliary belt',
                    de: 'Zahnriemen-Satz inkl. Wasserpumpe & Rippenriemen',
                    ru: 'Замена комплекта ремня ГРМ и помпы'
                  },
                  cost: '€650–€950'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: {
                    en: 'Diesel fuel filter & glow plug resistance check',
                    de: 'Dieselfilter-Wechsel & Glühkerzen-Prüfung',
                    ru: 'Топливный фильтр и проверка свечей накала'
                  },
                  cost: '€150–€260'
                }
              ],
              critical: [
                {
                  when: { en: '120,000–175,000 km', de: '120.000–175.000 km', ru: '120–175 тыс. км' },
                  action: {
                    en: 'EGR valve / cooler & dual-mass flywheel',
                    de: 'AGR-Ventil / -Kühler & Zweimassenschwungrad',
                    ru: 'Клапан/охладитель EGR и двухмассовый маховик'
                  },
                  cost: '€950–€1,550',
                  risk: {
                    en: 'Coolant leak, limp mode or gearbox bearing load',
                    de: 'Kühlmittelverlust, Notlauf oder Getriebeschaden',
                    ru: 'Утечка антифриза или нагрузка на КПП'
                  },
                  damage: '€2,000–€3,000'
                },
                {
                  when: { en: '175,000–230,000 km', de: '175.000–230.000 km', ru: '175–230 тыс. км' },
                  action: {
                    en: 'DPF ash cleaning & high-pressure fuel pump check',
                    de: 'DPF-Reinigung & Hochdruckpumpen-Prüfung',
                    ru: 'Чистка DPF и проверка ТНВД CP4 на стружку'
                  },
                  cost: '€600–€1,400',
                  risk: {
                    en: 'Oil dilution or metal swarf ruins injectors & turbo',
                    de: 'Ölverdünnung oder Späne zerstören Injektoren',
                    ru: 'Разжижение масла или стружка портят топливную'
                  },
                  damage: '€2,500–€4,500'
                }
              ]
            }
          },
          depreciationResale: {
            score: 9.2,
            badges: {
              en: ['Steady Budget Demand'],
              de: ['Gute Budget-Nachfrage'],
              ru: ['Стабильный спрос']
            }
          }
        }
      },
      {
        id: '2.0-tdi-140',
        engineRef: 'vag-2.0-tdi-ea189-140',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '7-dsg-wet',
            estUsedPrice: '€12,400',
            specOverrides: { sprint0100: '10.2 s', topSpeed: '188 km/h', realWorldFuel: '6.1–6.9 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 6.1,
                badges: {
                  en: ['0–100 km/h: 10.2 s', '188 km/h Top Speed'],
                  de: ['0–100 km/h: 10,2 s', '188 km/h Spitze'],
                  ru: ['0–100 км/ч: 10,2 с', 'Макс. 188 км/ч']
                }
              },
              efficiencyFuel: {
                score: 7.1,
                badges: {
                  en: ['6.1–6.9 L/100km', '64 L Tank'],
                  de: ['6,1–6,9 L/100km', '64 L Tank'],
                  ru: ['6,1–6,9 л/100 км', 'Бак 64 л']
                }
              }
            }
          },
          {
            id: '6-at',
            estUsedPrice: '€10,900',
            specOverrides: { sprint0100: '10.7 s', topSpeed: '182 km/h', realWorldFuel: '6.7–7.5 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 5.7,
                badges: {
                  en: ['0–100 km/h: 10.7 s', '182 km/h Top Speed'],
                  de: ['0–100 km/h: 10,7 s', '182 km/h Spitze'],
                  ru: ['0–100 км/ч: 10,7 с', 'Макс. 182 км/ч']
                }
              },
              efficiencyFuel: {
                score: 6.5,
                badges: {
                  en: ['6.7–7.5 L/100km', '64 L Tank'],
                  de: ['6,7–7,5 L/100km', '64 L Tank'],
                  ru: ['6,7–7,5 л/100 км', 'Бак 64 л']
                }
              }
            }
          }
        ],
        buyerFitGroup: 'diesel-ea189',
        dossierGroup: 'tiguan-chassis',
        isDefault: true,
        fuelType: 'diesel',
        hp: 140,
        drivetrain: 'AWD',
        engineBadge: '2.0L TDI • 140 HP',
        engineSubLabel: {
          en: 'EA189 CBAB / CFFB (10/2007–05/2015) • FWD / 4MOTION',
          de: 'EA189 CBAB / CFFB (10/2007–05/2015) • FWD / 4MOTION',
          ru: 'EA189 CBAB / CFFB (10/2007–05/2015) • FWD / 4MOTION'
        },
        originalMsrp: { en: '€28,900 New', de: '28.900 € Neu', ru: '€28 900 новый' },
        estUsedPrice: '€11,400',
        perkLabel: {
          en: '✦ #1 Tiguan 5N Bestseller • Sweet-Spot 4MOTION',
          de: '✦ #1 Tiguan-5N-Bestseller • Top-Allrounder',
          ru: '✦ Хит продаж 5N • Оптимальный 4MOTION'
        },
        remarkablePositives: {
          en: [
            'Huge market choice makes clean examples easy to find',
            'Proven EA189 torque pairs nicely with 4MOTION grip',
            'Tow up to 2,200–2,500 kg (Track & Style/Field)',
            '5.7–6.5 L/100km yields ~1,050 km motorway range',
            'Choice of 6-MT, early 6-AT, or tough DQ500 7-DSG'
          ],
          de: [
            'Riesiges Angebot erleichtert die Suche nach Top-Autos',
            'Bewährtes EA189-Drehmoment harmoniert mit 4MOTION',
            'Hohe Anhängelast bis 2.200–2.500 kg (Offroad-Paket)',
            '5,7–6,5 L/100km für rund 1.050 km Reichweite',
            'Wahl aus 6-Gang, 6-AT oder starkem DQ500-7-DSG'
          ],
          ru: [
            'Огромный выбор на рынке упрощает поиск живой машины',
            'Проверенная тяга EA189 отлично дружит с 4MOTION',
            'Буксировка до 2 200–2 500 кг (версия Track)',
            'Расход 5,7–6,5 л/100 км (~1 050 км на баке)',
            'Выбор из 6-МКПП, 6-АКПП или крепкой DQ500 7-DSG'
          ]
        },
        notableNegatives: {
          en: [
            'Euro 5 diesel faces some urban low-emission limits',
            'EA189 EGR cooler and DPF dislike short city hops',
            'Verify timing belt (210k km) and Haldex 60k service',
            'Modest 10.2 s sprint feels calm rather than rapid',
            'Dual-mass flywheel wear shows up past 150,000 km'
          ],
          de: [
            'Euro-5-Diesel unterliegt teils Einfahr-Beschränkungen',
            'AGR-Kühler und DPF mögen keine reinen Kurzstrecken',
            'Zahnriemen (210 Tkm) und Haldex-Öl (60 Tkm) prüfen',
            '10,2 s Sprint wirkt souverän, aber nicht sportlich',
            'ZMS-Verschleiß kündigt sich oft ab 150.000 km an'
          ],
          ru: [
            'Euro 5 имеет часть городских ограничений в ЕС',
            'Охладитель EGR и DPF не любят короткие поездки',
            'Нужно проверить ремень ГРМ (210к) и масло Haldex',
            'Разгон 10,2 с спокойный, без спортивного запаса',
            'Двухмассовый маховик изнашивается к 150 тыс. км'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 TDI 140 (EA189 Belt)', de: '2.0L Reihenvierzylinder TDI 140 (Riemen)', ru: '2.0L R4 TDI 140 (Ремень)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          driveline: '@awdHaldex',
          towingBraked: '2,200 kg',
          sprint0100: '10.2 s',
          topSpeed: '190 km/h',
          realWorldFuel: '5.7–6.5 L/100km',
          tankRange: '64 L (~1,050 km)',
          euroNorm: 'Euro 5 (Diesel)',
          taxInsurance: '@tierMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.3,
            badges: {
              en: ['6-MT / 6-AT / DQ500', '60k DSG/Haldex Oil'],
              de: ['6-Gang / 6-AT / DQ500', '60 Tkm Ölwechsel'],
              ru: ['6-МКПП / 6-АКПП / DQ500', 'Масло раз в 60к']
            }
          },
          buildQualityRust: {
            score: 7.3,
            badges: {
              en: ['Galvanized PQ35 Shell', 'Solid Cabin · Watch Subframe'],
              de: ['Verzinkte PQ35-Karosserie', 'Solide · Achsträger prüfen'],
              ru: ['Оцинкованный кузов PQ35', 'Крепкий · Осмотр подрамника']
            }
          },
          electronicsReliability: {
            score: 7,
            badges: {
              en: ['Mature VW Electrics', 'Watch Sunroof Drains & EPB'],
              de: ['Ausgereifte VW-Elektrik', 'Dachabläufe & EPB prüfen'],
              ru: ['Зрелая электрика VW', 'Контроль дренажей и EPB']
            }
          },
          rideNoiseComfort: {
            score: 7.4,
            badges: {
              en: ['Composed SUV Ride', '~69 dB Highway Cabin'],
              de: ['Komfortables SUV-Fahrwerk', '~69 dB bei Autobahntempo'],
              ru: ['Комфортная подвеска SUV', '~69 дБ на трассе']
            }
          },
          interiorQualityFeatures: {
            score: 7.5,
            badges: {
              en: ['Physical Climate Dials', 'Solid Soft-Touch Dash'],
              de: ['Echte Klima-Drehregler', 'Solides Soft-Touch-Cockpit'],
              ru: ['Физические крутилки климата', 'Качественный мягкий пластик']
            }
          },
          visibilityManeuverability: {
            score: 7.6,
            badges: {
              en: ['High Seating Position', '4.43 m Easy Footprint'],
              de: ['Hohe Sitzposition', 'Kompakte 4,43 m Länge'],
              ru: ['Высокая посадка', 'Компактные 4,43 м длины']
            }
          },
          safetyProtection: {
            score: 7.2,
            badges: {
              en: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Standard'],
              de: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Serie'],
              ru: ['5★ Euro NCAP (2009)', '6 подушек и ESP в базе']
            }
          },
          passengerSpaceErgonomics: {
            score: 7.8,
            badges: {
              en: ['Sliding Rear Bench', 'Airy Upright Headroom'],
              de: ['Verschiebbare Rückbank', 'Luftige Kopffreiheit'],
              ru: ['Сдвижной задний ряд', 'Большой запас над головой']
            }
          },
          interiorBootSpace: {
            score: 7.8,
            badges: {
              en: ['470–1,510 L Boot', 'Practical Upright Bay'],
              de: ['470–1.510 L Kofferraum', 'Praktisches Ladeformat'],
              ru: ['Багажник 470–1 510 л', 'Удобная форма проёма']
            }
          },
          payloadTowing: {
            score: 9.3,
            badges: {
              en: ['2,200 kg Braked', '100 kg Roof Load'],
              de: ['2.200 kg Zuglast', '100 kg Dachlast'],
              ru: ['Прицеп 2 200 кг', 'Крыша 100 кг']
            }
          },
          accelerationOvertaking: {
            score: 5.9,
            badges: {
              en: ['0–100 km/h: 10.2 s', '190 km/h Top Speed'],
              de: ['0–100 km/h: 10,2 s', '190 km/h Spitze'],
              ru: ['0–100 км/ч: 10,2 с', 'Макс. 190 км/ч']
            }
          },
          handlingAgility: {
            score: 7.5,
            badges: {
              en: ['4MOTION Grip', 'Secure All-Weather'],
              de: ['4MOTION-Traktion', 'Sicher bei jedem Wetter'],
              ru: ['Зацеп 4MOTION', 'Уверенно в любую погоду']
            }
          },
          brakingPerformance: {
            score: 7.4,
            badges: {
              en: ['4× Discs · ~36.5 m', 'Sure-Footed Stop'],
              de: ['4× Scheiben · ~36,5 m', 'Standfeste Bremse'],
              ru: ['4× диски · ~36,5 m', 'Надёжное торможение']
            }
          },
          efficiencyFuel: {
            score: 7.5,
            badges: {
              en: ['5.7–6.5 L/100km', '64 L Tank'],
              de: ['5,7–6,5 L/100km', '64 L Tank'],
              ru: ['5,7–6,5 л/100 км', 'Бак 64 л']
            }
          },
          taxInsuranceNorm: {
            score: 6.8,
            badges: {
              en: ['Euro 5 · Diesel Tax'],
              de: ['Euro 5 · Diesel-Steuer'],
              ru: ['Euro 5 · Диз. налог']
            }
          },
          maintenanceRepairCosts: {
            score: 8.1,
            badges: {
              en: ['Huge Parts Choice'],
              de: ['Günstige Teilevielfalt'],
              ru: ['Огромный выбор запчастей']
            },
            repairGuide: {
              routine: [
                {
                  when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' },
                  action: {
                    en: 'Timing belt kit, water pump & auxiliary belt',
                    de: 'Zahnriemen-Satz inkl. Wasserpumpe & Rippenriemen',
                    ru: 'Замена комплекта ремня ГРМ и помпы'
                  },
                  cost: '€650–€950'
                },
                {
                  when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' },
                  action: {
                    en: 'Haldex AWD coupling fluid & strainer clean',
                    de: 'Haldex-Allradkupplungsöl & Sieb reinigen',
                    ru: 'Замена масла и чистка сетки муфты Haldex'
                  },
                  cost: '€140–€220'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: {
                    en: 'Diesel fuel filter & glow plug resistance check',
                    de: 'Dieselfilter-Wechsel & Glühkerzen-Prüfung',
                    ru: 'Топливный фильтр и проверка свечей накала'
                  },
                  cost: '€150–€260'
                }
              ],
              critical: [
                {
                  when: { en: '120,000–175,000 km', de: '120.000–175.000 km', ru: '120–175 тыс. км' },
                  action: {
                    en: 'EGR valve / cooler & dual-mass flywheel',
                    de: 'AGR-Ventil / -Kühler & Zweimassenschwungrad',
                    ru: 'Клапан/охладитель EGR и двухмассовый маховик'
                  },
                  cost: '€950–€1,550',
                  risk: {
                    en: 'Coolant leak, limp mode or gearbox bearing load',
                    de: 'Kühlmittelverlust, Notlauf oder Getriebeschaden',
                    ru: 'Утечка антифриза или нагрузка на КПП'
                  },
                  damage: '€2,000–€3,000'
                },
                {
                  when: { en: '175,000–230,000 km', de: '175.000–230.000 km', ru: '175–230 тыс. км' },
                  action: {
                    en: 'DPF ash cleaning & high-pressure fuel pump check',
                    de: 'DPF-Reinigung & Hochdruckpumpen-Prüfung',
                    ru: 'Чистка DPF и проверка ТНВД CP4 на стружку'
                  },
                  cost: '€600–€1,400',
                  risk: {
                    en: 'Oil dilution or metal swarf ruins injectors & turbo',
                    de: 'Ölverdünnung oder Späne zerstören Injektoren',
                    ru: 'Разжижение масла или стружка портят топливную'
                  },
                  damage: '€2,500–€4,500'
                }
              ]
            }
          },
          depreciationResale: {
            score: 9.3,
            badges: {
              en: ['#1 Tiguan Demand'],
              de: ['Stärkste Nachfrage'],
              ru: ['Хит вторички']
            }
          }
        }
      },
      {
        id: '2.0-tdi-150',
        engineRef: 'vag-2.0-tdi-150',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '7-dsg-wet',
            estUsedPrice: '€16,200',
            specOverrides: { sprint0100: '9.6 s', topSpeed: '192 km/h', realWorldFuel: '5.8–6.6 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 6.5,
                badges: {
                  en: ['0–100 km/h: 9.6 s', '192 km/h Top Speed'],
                  de: ['0–100 km/h: 9,6 s', '192 km/h Spitze'],
                  ru: ['0–100 км/ч: 9,6 с', 'Макс. 192 км/ч']
                }
              },
              efficiencyFuel: {
                score: 7.4,
                badges: {
                  en: ['5.8–6.6 L/100km', '64 L Tank'],
                  de: ['5,8–6,6 L/100km', '64 L Tank'],
                  ru: ['5,8–6,6 л/100 км', 'Бак 64 л']
                }
              }
            }
          }
        ],
        buyerFitGroup: 'diesel-ea288',
        dossierGroup: 'tiguan-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 150,
        drivetrain: 'AWD',
        engineBadge: '2.0L TDI • 150 HP',
        engineSubLabel: {
          en: 'EA288 CUVC (05/2015–01/2016) • FWD / 4MOTION',
          de: 'EA288 CUVC (05/2015–01/2016) • FWD / 4MOTION',
          ru: 'EA288 CUVC (05/2015–01/2016) • FWD / 4MOTION'
        },
        originalMsrp: { en: '€31,150 New', de: '31.150 € Neu', ru: '€31 150 новый' },
        estUsedPrice: '€15,100',
        perkLabel: {
          en: '✦ Best Overall 5N • Euro 6 EA288 Sweet Spot',
          de: '✦ Bester 5N insgesamt • Euro-6-EA288',
          ru: '✦ Лучший Tiguan 5N • Euro 6 EA288'
        },
        remarkablePositives: {
          en: [
            'Euro 6 EA288 avoids EA189 software-update baggage',
            'Smooth 340 Nm pull and 5.5–6.3 L/100km economy',
            'Pairs with ultra-durable DQ500 wet 7-DSG',
            'Often fitted with upgraded 2015 MIB2 infotainment',
            'Class-leading resale value among all Tiguan 5Ns'
          ],
          de: [
            'Euro-6-EA288 ohne alte EA189-Software-Altlasten',
            'Souveräne 340 Nm bei 5,5–6,3 L/100km Verbrauch',
            'Kombiniert mit dem haltbaren DQ500-7-DSG',
            'Oft mit modernem MIB2-Infotainment (ab 2015)',
            'Stärkster Werterhalt aller Tiguan-5N-Versionen'
          ],
          ru: [
            'Euro 6 EA288 без проблем софта раннего EA189',
            'Уверенные 340 Н·м при расходе 5,5–6,3 л/100 км',
            'Сочетается с крепкой мокрой 7-DSG DQ500',
            'Часто оснащается обновлённой мультимедиа MIB2',
            'Лучшая остаточная стоимость среди всех 5N'
          ]
        },
        notableNegatives: {
          en: [
            'Switchable water-pump sleeve can stick past 110k km',
            'Short 9-month run keeps used prices noticeably high',
            'Requires AdBlue refills alongside annual servicing',
            'Price approaches early second-gen Tiguan II (AD1)',
            'Short city commutes still risk EGR/DPF buildup'
          ],
          de: [
            'Schaltbare Wasserpumpe klemmt teils ab 110 Tkm',
            'Kurze Bauzeit sorgt für hohe Gebrauchtwagenpreise',
            'AdBlue-Nachfüllung zusätzlich zum Jahresservice nötig',
            'Preislich nahe an frühen Tiguan II (AD1)',
            'Reine Kurzstrecke belastet weiterhin AGR und DPF'
          ],
          ru: [
            'Управляемая помпа может заклинить после 110к км',
            'Короткий выпуск держит цены на вторичке высокими',
            'Требует доливки AdBlue между плановыми ТО',
            'По цене близок к ранним Tiguan II (AD1)',
            'Короткие поездки всё так же вредят EGR и DPF'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 TDI 150 (EA288 Belt)', de: '2.0L Reihenvierzylinder TDI 150 (Riemen)', ru: '2.0L R4 TDI 150 (Ремень)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          driveline: '@awdHaldex',
          towingBraked: '2,200 kg',
          sprint0100: '9.8 s',
          topSpeed: '193 km/h',
          realWorldFuel: '5.5–6.3 L/100km',
          tankRange: '64 L (~1,085 km)',
          euroNorm: 'Euro 6 (Diesel)',
          taxInsurance: '@tierMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.4,
            badges: {
              en: ['6-MT & DQ500 7-DSG', '60k DSG/Haldex Oil'],
              de: ['6-Gang & DQ500-7-DSG', '60 Tkm Ölwechsel'],
              ru: ['6-МКПП и DQ500 7-DSG', 'Масло раз в 60к']
            }
          },
          buildQualityRust: {
            score: 7.3,
            badges: {
              en: ['Galvanized PQ35 Shell', 'Solid Cabin · Watch Subframe'],
              de: ['Verzinkte PQ35-Karosserie', 'Solide · Achsträger prüfen'],
              ru: ['Оцинкованный кузов PQ35', 'Крепкий · Осмотр подрамника']
            }
          },
          electronicsReliability: {
            score: 7,
            badges: {
              en: ['Mature VW Electrics', 'Watch Sunroof Drains & EPB'],
              de: ['Ausgereifte VW-Elektrik', 'Dachabläufe & EPB prüfen'],
              ru: ['Зрелая электрика VW', 'Контроль дренажей и EPB']
            }
          },
          rideNoiseComfort: {
            score: 7.5,
            badges: {
              en: ['Composed SUV Ride', '~69 dB Highway Cabin'],
              de: ['Komfortables SUV-Fahrwerk', '~69 dB bei Autobahntempo'],
              ru: ['Комфортная подвеска SUV', '~69 дБ на трассе']
            }
          },
          interiorQualityFeatures: {
            score: 7.5,
            badges: {
              en: ['Physical Climate Dials', 'Solid Soft-Touch Dash'],
              de: ['Echte Klima-Drehregler', 'Solides Soft-Touch-Cockpit'],
              ru: ['Физические крутилки климата', 'Качественный мягкий пластик']
            }
          },
          visibilityManeuverability: {
            score: 7.6,
            badges: {
              en: ['High Seating Position', '4.43 m Easy Footprint'],
              de: ['Hohe Sitzposition', 'Kompakte 4,43 m Länge'],
              ru: ['Высокая посадка', 'Компактные 4,43 м длины']
            }
          },
          safetyProtection: {
            score: 7.4,
            badges: {
              en: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Standard'],
              de: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Serie'],
              ru: ['5★ Euro NCAP (2009)', '6 подушек и ESP в базе']
            }
          },
          passengerSpaceErgonomics: {
            score: 7.8,
            badges: {
              en: ['Sliding Rear Bench', 'Airy Upright Headroom'],
              de: ['Verschiebbare Rückbank', 'Luftige Kopffreiheit'],
              ru: ['Сдвижной задний ряд', 'Большой запас над головой']
            }
          },
          interiorBootSpace: {
            score: 7.8,
            badges: {
              en: ['470–1,510 L Boot', 'Practical Upright Bay'],
              de: ['470–1.510 L Kofferraum', 'Praktisches Ladeformat'],
              ru: ['Багажник 470–1 510 л', 'Удобная форма проёма']
            }
          },
          payloadTowing: {
            score: 9.3,
            badges: {
              en: ['2,200 kg Braked', '100 kg Roof Load'],
              de: ['2.200 kg Zuglast', '100 kg Dachlast'],
              ru: ['Прицеп 2 200 кг', 'Крыша 100 кг']
            }
          },
          accelerationOvertaking: {
            score: 6.2,
            badges: {
              en: ['0–100 km/h: 9.8 s', '193 km/h Top Speed'],
              de: ['0–100 km/h: 9,8 s', '193 km/h Spitze'],
              ru: ['0–100 км/ч: 9,8 с', 'Макс. 193 км/ч']
            }
          },
          handlingAgility: {
            score: 7.5,
            badges: {
              en: ['4MOTION Grip', 'Refined Cruise'],
              de: ['4MOTION-Traktion', 'Ruhiger Langstrecker'],
              ru: ['Зацеп 4MOTION', 'Спокойная трасса']
            }
          },
          brakingPerformance: {
            score: 7.4,
            badges: {
              en: ['4× Discs · ~36.4 m', 'Sure-Footed Stop'],
              de: ['4× Scheiben · ~36,4 m', 'Standfeste Bremse'],
              ru: ['4× диски · ~36,4 m', 'Надёжное торможение']
            }
          },
          efficiencyFuel: {
            score: 7.7,
            badges: {
              en: ['5.5–6.3 L/100km', '64 L Tank'],
              de: ['5,5–6,3 L/100km', '64 L Tank'],
              ru: ['5,5–6,3 л/100 км', 'Бак 64 л']
            }
          },
          taxInsuranceNorm: {
            score: 7.4,
            badges: {
              en: ['Euro 6 · Clean Access'],
              de: ['Euro 6 · Freie Zufahrt'],
              ru: ['Euro 6 · Свободный въезд']
            }
          },
          maintenanceRepairCosts: {
            score: 8.0,
            badges: {
              en: ['210k Belt · EA288'],
              de: ['210 Tkm Riemen · EA288'],
              ru: ['Ремень 210к · EA288']
            },
            repairGuide: {
              routine: [
                {
                  when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' },
                  action: {
                    en: 'Timing belt kit, water pump & auxiliary belt',
                    de: 'Zahnriemen-Satz inkl. Wasserpumpe & Rippenriemen',
                    ru: 'Замена комплекта ремня ГРМ и помпы'
                  },
                  cost: '€650–€950'
                },
                {
                  when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' },
                  action: {
                    en: 'Haldex AWD coupling fluid & strainer clean',
                    de: 'Haldex-Allradkupplungsöl & Sieb reinigen',
                    ru: 'Замена масла и чистка сетки муфты Haldex'
                  },
                  cost: '€140–€220'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: {
                    en: 'Diesel fuel filter & glow plug resistance check',
                    de: 'Dieselfilter-Wechsel & Glühkerzen-Prüfung',
                    ru: 'Топливный фильтр и проверка свечей накала'
                  },
                  cost: '€150–€260'
                }
              ],
              critical: [
                {
                  when: { en: '120,000–175,000 km', de: '120.000–175.000 km', ru: '120–175 тыс. км' },
                  action: {
                    en: 'EGR valve / cooler & dual-mass flywheel',
                    de: 'AGR-Ventil / -Kühler & Zweimassenschwungrad',
                    ru: 'Клапан/охладитель EGR и двухмассовый маховик'
                  },
                  cost: '€950–€1,550',
                  risk: {
                    en: 'Coolant leak, limp mode or gearbox bearing load',
                    de: 'Kühlmittelverlust, Notlauf oder Getriebeschaden',
                    ru: 'Утечка антифриза или нагрузка на КПП'
                  },
                  damage: '€2,000–€3,000'
                },
                {
                  when: { en: '175,000–230,000 km', de: '175.000–230.000 km', ru: '175–230 тыс. км' },
                  action: {
                    en: 'DPF ash cleaning & high-pressure fuel pump check',
                    de: 'DPF-Reinigung & Hochdruckpumpen-Prüfung',
                    ru: 'Чистка DPF и проверка ТНВД CP4 на стружку'
                  },
                  cost: '€600–€1,400',
                  risk: {
                    en: 'Oil dilution or metal swarf ruins injectors & turbo',
                    de: 'Ölverdünnung oder Späne zerstören Injektoren',
                    ru: 'Разжижение масла или стружка портят топливную'
                  },
                  damage: '€2,500–€4,500'
                }
              ]
            }
          },
          depreciationResale: {
            score: 9.6,
            badges: {
              en: ['Top 5N Resale'],
              de: ['Bester 5N-Restwert'],
              ru: ['Топ-ликвидность 5N']
            }
          }
        }
      },
      {
        id: '2.0-tdi-170',
        engineRef: 'vag-2.0-tdi-ea189-170',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true }
        ],
        buyerFitGroup: 'diesel-ea189',
        dossierGroup: 'tiguan-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 170,
        drivetrain: 'AWD',
        engineBadge: '2.0L TDI • 170 HP',
        engineSubLabel: {
          en: 'EA189 CBBB / CFGB (03/2008–11/2012) • 4MOTION',
          de: 'EA189 CBBB / CFGB (03/2008–11/2012) • 4MOTION',
          ru: 'EA189 CBBB / CFGB (03/2008–11/2012) • 4MOTION'
        },
        originalMsrp: { en: '€31,725 New', de: '31.725 € Neu', ru: '€31 725 новый' },
        estUsedPrice: '€10,800',
        perkLabel: {
          en: 'Strong 350 Nm Towing Horse • 4MOTION',
          de: 'Starker 350-Nm-Zugwagen • 4MOTION',
          ru: 'Тягач 350 Н·м • Полный привод 4MOTION'
        },
        remarkablePositives: {
          en: [
            'Punchy 350 Nm torque effortlessly pulls heavy trailers',
            '8.9 s sprint keeps pace with fast autobahn traffic',
            '5.9–6.7 L/100km yields ~1,015 km tank range',
            'Proven EA189 Common-Rail fixes old PD weaknesses',
            'Value buy compared with newer 177/184 HP diesels'
          ],
          de: [
            'Kräftige 350 Nm ziehen schwere Hänger mühelos',
            '8,9 s Sprint hält auf der Autobahn locker mit',
            '5,9–6,7 L/100km (~1.015 km Tankreichweite)',
            'Bewährter Common-Rail ohne alte PD-Probleme',
            'Preis-Tipp gegenüber späteren 177/184-PS-Modellen'
          ],
          ru: [
            'Мощные 350 Н·м легко тянут тяжёлые прицепы',
            'Разгон 8,9 с уверенно держит темп трассы',
            'Расход 5,9–6,7 л/100 км (~1 015 км на баке)',
            'Надёжный Common-Rail без болезней старых PD',
            'Выгоднее более свежих дизелей 177/184 л.с.'
          ]
        },
        notableNegatives: {
          en: [
            'Manual 6-MT only — no DSG automatic offered',
            'Euro 4/5 diesel faces urban low-emission limits',
            'EGR cooler leaks and swirl-flap wear with age',
            'Clutch and dual-mass flywheel work hard when towing',
            'Higher mileage common on older 2008–2012 stock'
          ],
          de: [
            'Nur als 6-Gang-Handschalter ohne DSG erhältlich',
            'Euro 4/5 unterliegt teils Fahrverbots-Einschränkungen',
            'AGR-Kühler und Drallklappen altern im Betrieb',
            'Kupplung und ZMS verschleißen beim Ziehen schneller',
            'Ältere 2008–2012er oft mit hoher Laufleistung'
          ],
          ru: [
            'Только 6-МКПП — без варианта с автоматом DSG',
            'Euro 4/5 попадает под часть городских запретов',
            'Охладитель EGR и заслонки требуют внимания',
            'Сцепление и маховик нагружены при буксировке',
            'Часто встречаются машины с большим пробегом'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 TDI 170 (EA189 Belt)', de: '2.0L Reihenvierzylinder TDI 170 (Riemen)', ru: '2.0L R4 TDI 170 (Ремень)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          driveline: '@awdHaldex',
          towingBraked: '2,200 kg',
          sprint0100: '8.9 s',
          topSpeed: '201 km/h',
          realWorldFuel: '5.9–6.7 L/100km',
          tankRange: '64 L (~1,015 km)',
          euroNorm: 'Euro 4 / 5 (Diesel)',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: {
            score: 8,
            badges: {
              en: ['Tough MQ350 6-MT', 'Haldex AWD Fluid 60k'],
              de: ['Starke MQ350 6-Gang', 'Haldex-Öl alle 60 Tkm'],
              ru: ['Крепкая МКПП MQ350', 'Масло Haldex раз в 60к']
            }
          },
          buildQualityRust: {
            score: 7.3,
            badges: {
              en: ['Galvanized PQ35 Shell', 'Solid Cabin · Watch Subframe'],
              de: ['Verzinkte PQ35-Karosserie', 'Solide · Achsträger prüfen'],
              ru: ['Оцинкованный кузов PQ35', 'Крепкий · Осмотр подрамника']
            }
          },
          electronicsReliability: {
            score: 7,
            badges: {
              en: ['Mature VW Electrics', 'Watch Sunroof Drains & EPB'],
              de: ['Ausgereifte VW-Elektrik', 'Dachabläufe & EPB prüfen'],
              ru: ['Зрелая электрика VW', 'Контроль дренажей и EPB']
            }
          },
          rideNoiseComfort: {
            score: 7.3,
            badges: {
              en: ['Composed SUV Ride', '~69 dB Highway Cabin'],
              de: ['Komfortables SUV-Fahrwerk', '~69 dB bei Autobahntempo'],
              ru: ['Комфортная подвеска SUV', '~69 дБ на трассе']
            }
          },
          interiorQualityFeatures: {
            score: 7.5,
            badges: {
              en: ['Physical Climate Dials', 'Solid Soft-Touch Dash'],
              de: ['Echte Klima-Drehregler', 'Solides Soft-Touch-Cockpit'],
              ru: ['Физические крутилки климата', 'Качественный мягкий пластик']
            }
          },
          visibilityManeuverability: {
            score: 7.6,
            badges: {
              en: ['High Seating Position', '4.43 m Easy Footprint'],
              de: ['Hohe Sitzposition', 'Kompakte 4,43 m Länge'],
              ru: ['Высокая посадка', 'Компактные 4,43 м длины']
            }
          },
          safetyProtection: {
            score: 7.1,
            badges: {
              en: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Standard'],
              de: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Serie'],
              ru: ['5★ Euro NCAP (2009)', '6 подушек и ESP в базе']
            }
          },
          passengerSpaceErgonomics: {
            score: 7.8,
            badges: {
              en: ['Sliding Rear Bench', 'Airy Upright Headroom'],
              de: ['Verschiebbare Rückbank', 'Luftige Kopffreiheit'],
              ru: ['Сдвижной задний ряд', 'Большой запас над головой']
            }
          },
          interiorBootSpace: {
            score: 7.8,
            badges: {
              en: ['470–1,510 L Boot', 'Practical Upright Bay'],
              de: ['470–1.510 L Kofferraum', 'Praktisches Ladeformat'],
              ru: ['Багажник 470–1 510 л', 'Удобная форма проёма']
            }
          },
          payloadTowing: {
            score: 9.3,
            badges: {
              en: ['2,200 kg Braked', '100 kg Roof Load'],
              de: ['2.200 kg Zuglast', '100 kg Dachlast'],
              ru: ['Прицеп 2 200 кг', 'Крыша 100 кг']
            }
          },
          accelerationOvertaking: {
            score: 6.9,
            badges: {
              en: ['0–100 km/h: 8.9 s', '201 km/h Top Speed'],
              de: ['0–100 km/h: 8,9 s', '201 km/h Spitze'],
              ru: ['0–100 км/ч: 8,9 с', 'Макс. 201 км/ч']
            }
          },
          handlingAgility: {
            score: 7.5,
            badges: {
              en: ['4MOTION Grip', 'Confident Towing'],
              de: ['4MOTION-Traktion', 'Stabil im Hängerbetrieb'],
              ru: ['Зацеп 4MOTION', 'Уверенно с прицепом']
            }
          },
          brakingPerformance: {
            score: 7.4,
            badges: {
              en: ['4× Discs · ~36.2 m', 'Sure-Footed Stop'],
              de: ['4× Scheiben · ~36,2 m', 'Standfeste Bremse'],
              ru: ['4× диски · ~36,2 m', 'Надёжное торможение']
            }
          },
          efficiencyFuel: {
            score: 7.3,
            badges: {
              en: ['5.9–6.7 L/100km', '64 L Tank'],
              de: ['5,9–6,7 L/100km', '64 L Tank'],
              ru: ['5,9–6,7 л/100 км', 'Бак 64 л']
            }
          },
          taxInsuranceNorm: {
            score: 6.6,
            badges: {
              en: ['Euro 4/5 · Diesel Tax'],
              de: ['Euro 4/5 · Diesel-Steuer'],
              ru: ['Euro 4/5 · Диз. налог']
            }
          },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: {
              en: ['Strong Towing Value'],
              de: ['Solide Zug-Technik'],
              ru: ['Крепкий тягач']
            },
            repairGuide: {
              routine: [
                {
                  when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' },
                  action: {
                    en: 'Timing belt kit, water pump & auxiliary belt',
                    de: 'Zahnriemen-Satz inkl. Wasserpumpe & Rippenriemen',
                    ru: 'Замена комплекта ремня ГРМ и помпы'
                  },
                  cost: '€650–€950'
                },
                {
                  when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' },
                  action: {
                    en: 'Haldex AWD coupling fluid & strainer clean',
                    de: 'Haldex-Allradkupplungsöl & Sieb reinigen',
                    ru: 'Замена масла и чистка сетки муфты Haldex'
                  },
                  cost: '€140–€220'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: {
                    en: 'Diesel fuel filter & glow plug resistance check',
                    de: 'Dieselfilter-Wechsel & Glühkerzen-Prüfung',
                    ru: 'Топливный фильтр и проверка свечей накала'
                  },
                  cost: '€150–€260'
                }
              ],
              critical: [
                {
                  when: { en: '120,000–175,000 km', de: '120.000–175.000 km', ru: '120–175 тыс. км' },
                  action: {
                    en: 'EGR valve / cooler & dual-mass flywheel',
                    de: 'AGR-Ventil / -Kühler & Zweimassenschwungrad',
                    ru: 'Клапан/охладитель EGR и двухмассовый маховик'
                  },
                  cost: '€950–€1,550',
                  risk: {
                    en: 'Coolant leak, limp mode or gearbox bearing load',
                    de: 'Kühlmittelverlust, Notlauf oder Getriebeschaden',
                    ru: 'Утечка антифриза или нагрузка на КПП'
                  },
                  damage: '€2,000–€3,000'
                },
                {
                  when: { en: '175,000–230,000 km', de: '175.000–230.000 km', ru: '175–230 тыс. км' },
                  action: {
                    en: 'DPF ash cleaning & high-pressure fuel pump check',
                    de: 'DPF-Reinigung & Hochdruckpumpen-Prüfung',
                    ru: 'Чистка DPF и проверка ТНВД CP4 на стружку'
                  },
                  cost: '€600–€1,400',
                  risk: {
                    en: 'Oil dilution or metal swarf ruins injectors & turbo',
                    de: 'Ölverdünnung oder Späne zerstören Injektoren',
                    ru: 'Разжижение масла или стружка портят топливную'
                  },
                  damage: '€2,500–€4,500'
                }
              ]
            }
          },
          depreciationResale: {
            score: 9.1,
            badges: {
              en: ['Popular Towing Rig'],
              de: ['Gefragter Zugwagen'],
              ru: ['Спрос для прицепа']
            }
          }
        }
      },
      {
        id: '2.0-tdi-177',
        engineRef: 'vag-2.0-tdi-ea189-177',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '7-dsg-wet',
            estUsedPrice: '€14,100',
            specOverrides: { sprint0100: '8.5 s', topSpeed: '202 km/h', realWorldFuel: '6.2–7.0 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 7.3,
                badges: {
                  en: ['0–100 km/h: 8.5 s', '202 km/h Top Speed'],
                  de: ['0–100 km/h: 8,5 s', '202 km/h Spitze'],
                  ru: ['0–100 км/ч: 8,5 с', 'Макс. 202 км/ч']
                }
              },
              efficiencyFuel: {
                score: 7,
                badges: {
                  en: ['6.2–7.0 L/100km', '64 L Tank'],
                  de: ['6,2–7,0 L/100km', '64 L Tank'],
                  ru: ['6,2–7,0 л/100 км', 'Бак 64 л']
                }
              }
            }
          }
        ],
        buyerFitGroup: 'diesel-ea189',
        dossierGroup: 'tiguan-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 177,
        drivetrain: 'AWD',
        engineBadge: '2.0L TDI • 177 HP',
        engineSubLabel: {
          en: 'EA189 CFGC (11/2012–05/2015) • 4MOTION',
          de: 'EA189 CFGC (11/2012–05/2015) • 4MOTION',
          ru: 'EA189 CFGC (11/2012–05/2015) • 4MOTION'
        },
        originalMsrp: { en: '€33,650 New', de: '33.650 € Neu', ru: '€33 650 новый' },
        estUsedPrice: '€13,100',
        perkLabel: {
          en: '380 Nm Facelift Flagship • DQ500 + 4MOTION',
          de: '380 Nm Facelift-Topdiesel • DQ500',
          ru: '380 Н·м топ-дизель • DQ500 + 4MOTION'
        },
        remarkablePositives: {
          en: [
            'Effortless 380 Nm mid-range torque for heavy towing',
            'Pairs with heavy-duty DQ500 7-speed wet DSG',
            'Brisk 8.5 s sprint with ~1,000 km tank range',
            'Mature facelift CFGC resolves early EA189 teething bugs',
            'Rich Sport & Style / R-Line equipment standard'
          ],
          de: [
            'Mühelose 380 Nm Durchzug für schwere Anhänger',
            'Starkes DQ500-7-DSG mit hohen Drehmoment-Reserven',
            'Flotte 8,5 s Sprint bei ~1.000 km Reichweite',
            'Ausgereifter CFGC ohne frühe EA189-Kinderkrankheiten',
            'Häufig umfangreich ausgestattet als R-Line / Offroad'
          ],
          ru: [
            'Могучие 380 Н·м легко тянут любой прицеп',
            'Очень выносливая мокрая 7-DSG DQ500',
            'Быстрые 8,5 с до 100 км/ч (~1 000 км на баке)',
            'Зрелый мотор CFGC без ранних болячек EA189',
            'Часто в богатых версиях R-Line и Track'
          ]
        },
        notableNegatives: {
          en: [
            'Euro 5 emissions rating faces some city restrictions',
            'EGR cooler and DPF need regular motorway runs',
            'DQ500 and Haldex oil services add regular costs',
            'Higher insurance and diesel tax than 1.4 TSI',
            'Well-kept low-km examples sell at steep premiums'
          ],
          de: [
            'Euro-5-Einstufung unterliegt teils Fahrverboten',
            'AGR-Kühler und DPF brauchen regelmäßige Autobahn',
            'DQ500- und Haldex-Ölwechsel kosten regelmäßig extra',
            'Höhere Steuer & Versicherung als beim 1.4 TSI',
            'Gepflegte Exemplare mit wenig km sind teuer'
          ],
          ru: [
            'Стандарт Euro 5 ограничивает въезд в ряд зон ЕС',
            'EGR и DPF требуют регулярных поездок по трассе',
            'Замена масла в DQ500 и Haldex увеличивает чек',
            'Налог и страховка выше, чем у 1.4 TSI',
            'Машины с малым пробегом держат высокую цену'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 TDI 177 (EA189 Belt)', de: '2.0L Reihenvierzylinder TDI 177 (Riemen)', ru: '2.0L R4 TDI 177 (Ремень)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          driveline: '@awdHaldex',
          towingBraked: '2,200 kg',
          sprint0100: '8.5 s',
          topSpeed: '202 km/h',
          realWorldFuel: '6.0–6.8 L/100km',
          tankRange: '64 L (~1,000 km)',
          euroNorm: 'Euro 5 (Diesel)',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.4,
            badges: {
              en: ['6-MT & DQ500 7-DSG', '60k DSG/Haldex Oil'],
              de: ['6-Gang & DQ500-7-DSG', '60 Tkm Ölwechsel'],
              ru: ['6-МКПП и DQ500 7-DSG', 'Масло раз в 60к']
            }
          },
          buildQualityRust: {
            score: 7.3,
            badges: {
              en: ['Galvanized PQ35 Shell', 'Solid Cabin · Watch Subframe'],
              de: ['Verzinkte PQ35-Karosserie', 'Solide · Achsträger prüfen'],
              ru: ['Оцинкованный кузов PQ35', 'Крепкий · Осмотр подрамника']
            }
          },
          electronicsReliability: {
            score: 7,
            badges: {
              en: ['Mature VW Electrics', 'Watch Sunroof Drains & EPB'],
              de: ['Ausgereifte VW-Elektrik', 'Dachabläufe & EPB prüfen'],
              ru: ['Зрелая электрика VW', 'Контроль дренажей и EPB']
            }
          },
          rideNoiseComfort: {
            score: 7.4,
            badges: {
              en: ['Composed SUV Ride', '~69 dB Highway Cabin'],
              de: ['Komfortables SUV-Fahrwerk', '~69 dB bei Autobahntempo'],
              ru: ['Комфортная подвеска SUV', '~69 дБ на трассе']
            }
          },
          interiorQualityFeatures: {
            score: 7.5,
            badges: {
              en: ['Physical Climate Dials', 'Solid Soft-Touch Dash'],
              de: ['Echte Klima-Drehregler', 'Solides Soft-Touch-Cockpit'],
              ru: ['Физические крутилки климата', 'Качественный мягкий пластик']
            }
          },
          visibilityManeuverability: {
            score: 7.6,
            badges: {
              en: ['High Seating Position', '4.43 m Easy Footprint'],
              de: ['Hohe Sitzposition', 'Kompakte 4,43 m Länge'],
              ru: ['Высокая посадка', 'Компактные 4,43 м длины']
            }
          },
          safetyProtection: {
            score: 7.2,
            badges: {
              en: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Standard'],
              de: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Serie'],
              ru: ['5★ Euro NCAP (2009)', '6 подушек и ESP в базе']
            }
          },
          passengerSpaceErgonomics: {
            score: 7.8,
            badges: {
              en: ['Sliding Rear Bench', 'Airy Upright Headroom'],
              de: ['Verschiebbare Rückbank', 'Luftige Kopffreiheit'],
              ru: ['Сдвижной задний ряд', 'Большой запас над головой']
            }
          },
          interiorBootSpace: {
            score: 7.8,
            badges: {
              en: ['470–1,510 L Boot', 'Practical Upright Bay'],
              de: ['470–1.510 L Kofferraum', 'Praktisches Ladeformat'],
              ru: ['Багажник 470–1 510 л', 'Удобная форма проёма']
            }
          },
          payloadTowing: {
            score: 9.3,
            badges: {
              en: ['2,200 kg Braked', '100 kg Roof Load'],
              de: ['2.200 kg Zuglast', '100 kg Dachlast'],
              ru: ['Прицеп 2 200 кг', 'Крыша 100 кг']
            }
          },
          accelerationOvertaking: {
            score: 7.1,
            badges: {
              en: ['0–100 km/h: 8.5 s', '202 km/h Top Speed'],
              de: ['0–100 km/h: 8,5 s', '202 km/h Spitze'],
              ru: ['0–100 км/ч: 8,5 с', 'Макс. 202 км/ч']
            }
          },
          handlingAgility: {
            score: 7.6,
            badges: {
              en: ['4MOTION Grip', 'Highway Stability'],
              de: ['4MOTION-Traktion', 'Satt auf der Bahn'],
              ru: ['Зацеп 4MOTION', 'Устойчив на трассе']
            }
          },
          brakingPerformance: {
            score: 7.4,
            badges: {
              en: ['4× Discs · ~36.0 m', 'Sure-Footed Stop'],
              de: ['4× Scheiben · ~36,0 m', 'Standfeste Bremse'],
              ru: ['4× диски · ~36,0 m', 'Надёжное торможение']
            }
          },
          efficiencyFuel: {
            score: 7.2,
            badges: {
              en: ['6.0–6.8 L/100km', '64 L Tank'],
              de: ['6,0–6,8 L/100km', '64 L Tank'],
              ru: ['6,0–6,8 л/100 км', 'Бак 64 л']
            }
          },
          taxInsuranceNorm: {
            score: 6.7,
            badges: {
              en: ['Euro 5 · Diesel Tax'],
              de: ['Euro 5 · Diesel-Steuer'],
              ru: ['Euro 5 · Диз. налог']
            }
          },
          maintenanceRepairCosts: {
            score: 7.7,
            badges: {
              en: ['210k Belt · DQ500'],
              de: ['210 Tkm Riemen · DQ500'],
              ru: ['Ремень 210к · DQ500']
            },
            repairGuide: {
              routine: [
                {
                  when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' },
                  action: {
                    en: 'Timing belt kit, water pump & auxiliary belt',
                    de: 'Zahnriemen-Satz inkl. Wasserpumpe & Rippenriemen',
                    ru: 'Замена комплекта ремня ГРМ и помпы'
                  },
                  cost: '€650–€950'
                },
                {
                  when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' },
                  action: {
                    en: 'Haldex AWD coupling fluid & strainer clean',
                    de: 'Haldex-Allradkupplungsöl & Sieb reinigen',
                    ru: 'Замена масла и чистка сетки муфты Haldex'
                  },
                  cost: '€140–€220'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: {
                    en: 'Diesel fuel filter & glow plug resistance check',
                    de: 'Dieselfilter-Wechsel & Glühkerzen-Prüfung',
                    ru: 'Топливный фильтр и проверка свечей накала'
                  },
                  cost: '€150–€260'
                }
              ],
              critical: [
                {
                  when: { en: '120,000–175,000 km', de: '120.000–175.000 km', ru: '120–175 тыс. км' },
                  action: {
                    en: 'EGR valve / cooler & dual-mass flywheel',
                    de: 'AGR-Ventil / -Kühler & Zweimassenschwungrad',
                    ru: 'Клапан/охладитель EGR и двухмассовый маховик'
                  },
                  cost: '€950–€1,550',
                  risk: {
                    en: 'Coolant leak, limp mode or gearbox bearing load',
                    de: 'Kühlmittelverlust, Notlauf oder Getriebeschaden',
                    ru: 'Утечка антифриза или нагрузка на КПП'
                  },
                  damage: '€2,000–€3,000'
                },
                {
                  when: { en: '175,000–230,000 km', de: '175.000–230.000 km', ru: '175–230 тыс. км' },
                  action: {
                    en: 'DPF ash cleaning & high-pressure fuel pump check',
                    de: 'DPF-Reinigung & Hochdruckpumpen-Prüfung',
                    ru: 'Чистка DPF и проверка ТНВД CP4 на стружку'
                  },
                  cost: '€600–€1,400',
                  risk: {
                    en: 'Oil dilution or metal swarf ruins injectors & turbo',
                    de: 'Ölverdünnung oder Späne zerstören Injektoren',
                    ru: 'Разжижение масла или стружка портят топливную'
                  },
                  damage: '€2,500–€4,500'
                }
              ]
            }
          },
          depreciationResale: {
            score: 9.3,
            badges: {
              en: ['High Towing Demand'],
              de: ['Sehr gefragt (Zug)'],
              ru: ['Отличный спрос']
            }
          }
        }
      },
      {
        id: '2.0-tdi-184',
        engineRef: 'vag-2.0-tdi-184',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '7-dsg-wet',
            estUsedPrice: '€17,400',
            specOverrides: { sprint0100: '8.3 s', topSpeed: '204 km/h', realWorldFuel: '6.1–6.9 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 7.5,
                badges: {
                  en: ['0–100 km/h: 8.3 s', '204 km/h Top Speed'],
                  de: ['0–100 km/h: 8,3 s', '204 km/h Spitze'],
                  ru: ['0–100 км/ч: 8,3 с', 'Макс. 204 км/ч']
                }
              },
              efficiencyFuel: {
                score: 7.1,
                badges: {
                  en: ['6.1–6.9 L/100km', '64 L Tank'],
                  de: ['6,1–6,9 L/100km', '64 L Tank'],
                  ru: ['6,1–6,9 л/100 км', 'Бак 64 л']
                }
              }
            }
          }
        ],
        buyerFitGroup: 'diesel-ea288',
        dossierGroup: 'tiguan-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 184,
        drivetrain: 'AWD',
        engineBadge: '2.0L TDI • 184 HP',
        engineSubLabel: {
          en: 'EA288 CUWA (05/2015–01/2016) • 4MOTION',
          de: 'EA288 CUWA (05/2015–01/2016) • 4MOTION',
          ru: 'EA288 CUWA (05/2015–01/2016) • 4MOTION'
        },
        originalMsrp: { en: '€34,850 New', de: '34.850 € Neu', ru: '€34 850 новый' },
        estUsedPrice: '€16,300',
        perkLabel: {
          en: '✦ Top Euro 6 Diesel • 380 Nm + DQ500',
          de: '✦ Top Euro-6-Diesel • 380 Nm + DQ500',
          ru: '✦ Топ-дизель Euro 6 • 380 Н·м + DQ500'
        },
        remarkablePositives: {
          en: [
            'Effortless 380 Nm Euro 6 EA288 with 8.3 s sprint',
            'Bulletproof DQ500 wet 7-DSG and 4MOTION traction',
            'Clean Euro 6 access with 5.9–6.7 L/100km economy',
            'Often paired with loaded R-Line / Lounge trims',
            'Strongest flagship resale among all Tiguan 5Ns'
          ],
          de: [
            'Souveräne 380 Nm Euro-6-EA288 mit 8,3 s Sprint',
            'Robustes DQ500-7-DSG und sichere 4MOTION-Traktion',
            'Freie Euro-6-Zufahrt bei 5,9–6,7 L/100km',
            'Oft voll ausgestattet als R-Line oder Lounge',
            'Stärkster Flaggschiff-Restwert aller Tiguan 5N'
          ],
          ru: [
            'Мощные 380 Н·м Euro 6 EA288 и 8,3 с до 100 км/ч',
            'Неубиваемая DQ500 7-DSG и привод 4MOTION',
            'Допуск Euro 6 при расходе 5,9–6,7 л/100 км',
            'Часто в максимальных версиях R-Line / Lounge',
            'Высочайшая ликвидность среди всех 5N'
          ]
        },
        notableNegatives: {
          en: [
            'Most expensive Tiguan 5N — rivals early Tiguan II AD1',
            'Very short 9-month run makes clean cars hard to find',
            'Switchable water-pump sleeve can stick past 110k km',
            'AdBlue plus DQ500/Haldex oil services raise upkeep',
            'Early 184 HP EA288 units can consume some oil'
          ],
          de: [
            'Teuerster Tiguan 5N — auf Niveau früher Tiguan II',
            'Sehr kurze Bauzeit erschwert die Suche nach Top-Autos',
            'Schaltbare Wasserpumpe klemmt teils ab 110 Tkm',
            'AdBlue sowie DQ500-/Haldex-Service erhöhen Kosten',
            'Frühe 184-PS-EA288 verbrauchen teils etwas Öl'
          ],
          ru: [
            'Самый дорогой 5N — близок по цене к Tiguan II AD1',
            'Короткий выпуск делает поиск живой машины сложным',
            'Управляемая помпа может заклинить после 110к км',
            'AdBlue и ТО для DQ500/Haldex повышают бюджет',
            'Ранние EA288 184 л.с. иногда подъедают масло'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 TDI 184 (EA288 Belt)', de: '2.0L Reihenvierzylinder TDI 184 (Riemen)', ru: '2.0L R4 TDI 184 (Ремень)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          driveline: '@awdHaldex',
          towingBraked: '2,200 kg',
          sprint0100: '8.3 s',
          topSpeed: '204 km/h',
          realWorldFuel: '5.9–6.7 L/100km',
          tankRange: '64 L (~1,015 km)',
          euroNorm: 'Euro 6 (Diesel)',
          taxInsurance: '@tierModHigh',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.4,
            badges: {
              en: ['6-MT & DQ500 7-DSG', '60k DSG/Haldex Oil'],
              de: ['6-Gang & DQ500-7-DSG', '60 Tkm Ölwechsel'],
              ru: ['6-МКПП и DQ500 7-DSG', 'Масло раз в 60к']
            }
          },
          buildQualityRust: {
            score: 7.3,
            badges: {
              en: ['Galvanized PQ35 Shell', 'Solid Cabin · Watch Subframe'],
              de: ['Verzinkte PQ35-Karosserie', 'Solide · Achsträger prüfen'],
              ru: ['Оцинкованный кузов PQ35', 'Крепкий · Осмотр подрамника']
            }
          },
          electronicsReliability: {
            score: 7,
            badges: {
              en: ['Mature VW Electrics', 'Watch Sunroof Drains & EPB'],
              de: ['Ausgereifte VW-Elektrik', 'Dachabläufe & EPB prüfen'],
              ru: ['Зрелая электрика VW', 'Контроль дренажей и EPB']
            }
          },
          rideNoiseComfort: {
            score: 7.4,
            badges: {
              en: ['Composed SUV Ride', '~69 dB Highway Cabin'],
              de: ['Komfortables SUV-Fahrwerk', '~69 dB bei Autobahntempo'],
              ru: ['Комфортная подвеска SUV', '~69 дБ на трассе']
            }
          },
          interiorQualityFeatures: {
            score: 7.5,
            badges: {
              en: ['Physical Climate Dials', 'Solid Soft-Touch Dash'],
              de: ['Echte Klima-Drehregler', 'Solides Soft-Touch-Cockpit'],
              ru: ['Физические крутилки климата', 'Качественный мягкий пластик']
            }
          },
          visibilityManeuverability: {
            score: 7.6,
            badges: {
              en: ['High Seating Position', '4.43 m Easy Footprint'],
              de: ['Hohe Sitzposition', 'Kompakte 4,43 m Länge'],
              ru: ['Высокая посадка', 'Компактные 4,43 м длины']
            }
          },
          safetyProtection: {
            score: 7.4,
            badges: {
              en: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Standard'],
              de: ['5★ Euro NCAP (2009)', '6 Airbags & ESP Serie'],
              ru: ['5★ Euro NCAP (2009)', '6 подушек и ESP в базе']
            }
          },
          passengerSpaceErgonomics: {
            score: 7.8,
            badges: {
              en: ['Sliding Rear Bench', 'Airy Upright Headroom'],
              de: ['Verschiebbare Rückbank', 'Luftige Kopffreiheit'],
              ru: ['Сдвижной задний ряд', 'Большой запас над головой']
            }
          },
          interiorBootSpace: {
            score: 7.8,
            badges: {
              en: ['470–1,510 L Boot', 'Practical Upright Bay'],
              de: ['470–1.510 L Kofferraum', 'Praktisches Ladeformat'],
              ru: ['Багажник 470–1 510 л', 'Удобная форма проёма']
            }
          },
          payloadTowing: {
            score: 9.3,
            badges: {
              en: ['2,200 kg Braked', '100 kg Roof Load'],
              de: ['2.200 kg Zuglast', '100 kg Dachlast'],
              ru: ['Прицеп 2 200 кг', 'Крыша 100 кг']
            }
          },
          accelerationOvertaking: {
            score: 7.3,
            badges: {
              en: ['0–100 km/h: 8.3 s', '204 km/h Top Speed'],
              de: ['0–100 km/h: 8,3 s', '204 km/h Spitze'],
              ru: ['0–100 км/ч: 8,3 с', 'Макс. 204 км/ч']
            }
          },
          handlingAgility: {
            score: 7.7,
            badges: {
              en: ['4MOTION Grip', 'Fast Highway SUV'],
              de: ['4MOTION-Traktion', 'Souveräner Autobahn-SUV'],
              ru: ['Зацеп 4MOTION', 'Быстрый трассовый SUV']
            }
          },
          brakingPerformance: {
            score: 7.4,
            badges: {
              en: ['4× Discs · ~35.9 m', 'Sure-Footed Stop'],
              de: ['4× Scheiben · ~35,9 m', 'Standfeste Bremse'],
              ru: ['4× диски · ~35,9 m', 'Надёжное торможение']
            }
          },
          efficiencyFuel: {
            score: 7.3,
            badges: {
              en: ['5.9–6.7 L/100km', '64 L Tank'],
              de: ['5,9–6,7 L/100km', '64 L Tank'],
              ru: ['5,9–6,7 л/100 км', 'Бак 64 л']
            }
          },
          taxInsuranceNorm: {
            score: 7.2,
            badges: {
              en: ['Euro 6 · Clean Access'],
              de: ['Euro 6 · Freie Zufahrt'],
              ru: ['Euro 6 · Свободный въезд']
            }
          },
          maintenanceRepairCosts: {
            score: 7.8,
            badges: {
              en: ['210k Belt · EA288'],
              de: ['210 Tkm Riemen · EA288'],
              ru: ['Ремень 210к · EA288']
            },
            repairGuide: {
              routine: [
                {
                  when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' },
                  action: {
                    en: 'Timing belt kit, water pump & auxiliary belt',
                    de: 'Zahnriemen-Satz inkl. Wasserpumpe & Rippenriemen',
                    ru: 'Замена комплекта ремня ГРМ и помпы'
                  },
                  cost: '€650–€950'
                },
                {
                  when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' },
                  action: {
                    en: 'Haldex AWD coupling fluid & strainer clean',
                    de: 'Haldex-Allradkupplungsöl & Sieb reinigen',
                    ru: 'Замена масла и чистка сетки муфты Haldex'
                  },
                  cost: '€140–€220'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: {
                    en: 'Diesel fuel filter & glow plug resistance check',
                    de: 'Dieselfilter-Wechsel & Glühkerzen-Prüfung',
                    ru: 'Топливный фильтр и проверка свечей накала'
                  },
                  cost: '€150–€260'
                }
              ],
              critical: [
                {
                  when: { en: '120,000–175,000 km', de: '120.000–175.000 km', ru: '120–175 тыс. км' },
                  action: {
                    en: 'EGR valve / cooler & dual-mass flywheel',
                    de: 'AGR-Ventil / -Kühler & Zweimassenschwungrad',
                    ru: 'Клапан/охладитель EGR и двухмассовый маховик'
                  },
                  cost: '€950–€1,550',
                  risk: {
                    en: 'Coolant leak, limp mode or gearbox bearing load',
                    de: 'Kühlmittelverlust, Notlauf oder Getriebeschaden',
                    ru: 'Утечка антифриза или нагрузка на КПП'
                  },
                  damage: '€2,000–€3,000'
                },
                {
                  when: { en: '175,000–230,000 km', de: '175.000–230.000 km', ru: '175–230 тыс. км' },
                  action: {
                    en: 'DPF ash cleaning & high-pressure fuel pump check',
                    de: 'DPF-Reinigung & Hochdruckpumpen-Prüfung',
                    ru: 'Чистка DPF и проверка ТНВД CP4 на стружку'
                  },
                  cost: '€600–€1,400',
                  risk: {
                    en: 'Oil dilution or metal swarf ruins injectors & turbo',
                    de: 'Ölverdünnung oder Späne zerstören Injektoren',
                    ru: 'Разжижение масла или стружка портят топливную'
                  },
                  damage: '€2,500–€4,500'
                }
              ]
            }
          },
          depreciationResale: {
            score: 9.6,
            badges: {
              en: ['Flagship Euro 6'],
              de: ['Top Euro-6-Wert'],
              ru: ['Топ-цена Euro 6']
            }
          }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Reflexsilber Metallic', code: 'LA7W', hex: '#c5cad0', glow: 'rgba(197, 202, 208, 0.22)', isDefault: true },
    { name: 'Pure White', code: 'LC9A', hex: '#f2f4f6', glow: 'rgba(242, 244, 246, 0.18)' },
    { name: 'Deep Black Perleffekt', code: 'LC9X', hex: '#17191d', glow: 'rgba(65, 76, 92, 0.2)' },
    { name: 'Pepper Grey Metallic', code: 'LD7R', hex: '#63686d', glow: 'rgba(99, 104, 109, 0.2)' },
    { name: 'Night Blue Metallic', code: 'LH5X', hex: '#1d3354', glow: 'rgba(29, 51, 84, 0.24)' },
    { name: 'Toffee Brown Metallic', code: 'LH8Z', hex: '#544237', glow: 'rgba(84, 66, 55, 0.22)' },
    { name: 'Titanium Beige Metallic', code: 'LA1X', hex: '#a69e8e', glow: 'rgba(166, 158, 142, 0.2)' },
    { name: 'Wild Cherry Red Metallic', code: 'LA3T', hex: '#7d1d26', glow: 'rgba(125, 29, 38, 0.22)' }
  ],
  engineDates: {
    '1.4-tsi-122': '08/2010–05/2015',
    '1.4-tsi-125': '05/2015–01/2016',
    '1.4-tsi-150-ea111': '10/2007–05/2011',
    '1.4-tsi-160-ea111': '06/2011–05/2015',
    '1.4-tsi-150-ea211': '05/2015–01/2016',
    '2.0-tsi-180': '06/2011–05/2015',
    '2.0-tsi-210': '06/2011–05/2015',
    '2.0-tdi-110': '05/2010–05/2015',
    '2.0-tdi-140': '10/2007–05/2015',
    '2.0-tdi-150': '05/2015–01/2016',
    '2.0-tdi-170': '03/2008–11/2012',
    '2.0-tdi-177': '11/2012–05/2015',
    '2.0-tdi-184': '05/2015–01/2016'
  },
  inDepth: {
    defaultEngineId: '2.0-tdi-140',
    defaultGroupKey: 'diesel-ea189',
    verdict: {
      en: 'The **Volkswagen Tiguan (5N)** became Germany’s benchmark compact SUV by blending **Golf-like driving polish** with genuine family practicality, a **sliding rear bench**, and up to **2,200–2,500 kg towing** capacity. Well-kept facelift cars (2011–2016) age cleanly inside thanks to solid switchgear, physical climate dials, and galvanized bodywork.\n\n**Powertrain choice makes or breaks ownership.** Skip unverified **EA111 Twinchargers (150/160 HP)** and watch oil consumption on **EA888 Gen2 2.0 TSIs**. Instead, target the bestseller **2.0 TDI 140/177 (EA189)** for towing value, or step up to the **2015 Euro 6 EA211 1.4 TSI (125/150)** or **EA288 2.0 TDI (150/184)** with the rock-solid **DQ500 wet 7-DSG**.',
      de: 'Der **Volkswagen Tiguan (5N)** wurde in Deutschland zum Maßstab unter den Kompakt-SUVs: Er verbindet **Pkw-ähnliches Fahrverhalten** mit hoher Alltagstauglichkeit, **verschiebbarer Rückbank** und bis zu **2.200–2.500 kg Anhängelast**. Gepflegte Facelift-Modelle (2011–2016) altern dank robuster Schalter, echter Drehregler und verzinkter Karosserie erfreulich würdevoll.\n\n**Die Motorwahl entscheidet über Glück oder Kostenfalle.** Meide ungeprüfte **EA111-Twincharger (150/160 PS)** und prüfe bei **EA888-Gen2-2.0-TSIs** den Ölverbrauch. Die besten Käufe sind der Bestseller **2.0 TDI 140/177 (EA189)** sowie die späten **2015er Euro-6-Motoren** (**EA211 1.4 TSI 125/150** oder **EA288 2.0 TDI 150/184**) mit dem extrem haltbaren **DQ500-7-DSG**.',
      ru: '**Volkswagen Tiguan (5N)** стал эталонным компактным кроссовером в Германии, объединив **легковую управляемость**, **сдвижной задний ряд** и буксировку до **2 200–2 500 кг**. Ухоженные рестайлинговые машины (2011–2016) отлично сохраняются благодаря качественным кнопкам, физическим крутилкам климата и оцинкованному кузову.\n\n**Выбор двигателя решает всё.** Избегайте непроверенных **EA111 Twincharger (150/160 л.с.)** и проверяйте расход масла у **EA888 Gen2 (2.0 TSI)**. Оптимальный выбор — хит **2.0 TDI 140/177 (EA189)** или поздние **Euro 6 (2015 г.)**: ременной **EA211 1.4 TSI (125/150)** и **EA288 2.0 TDI (150/184)** с неубиваемой **DQ500 7-DSG**.'
    },
    engineCosts: {
      '1.4-tsi-122': { group: 'petrol-ea111', avgFuelL100: 7.8, fuelPrice: 1.72, tax: 136, ins: 590, service: 310 },
      '1.4-tsi-125': { group: 'petrol-ea211', avgFuelL100: 7.3, fuelPrice: 1.72, tax: 112, ins: 580, service: 290 },
      '1.4-tsi-150-ea111': { group: 'petrol-ea111', avgFuelL100: 8.8, fuelPrice: 1.76, tax: 158, ins: 640, service: 430 },
      '1.4-tsi-160-ea111': { group: 'petrol-ea111', avgFuelL100: 8.6, fuelPrice: 1.76, tax: 154, ins: 650, service: 420 },
      '1.4-tsi-150-ea211': { group: 'petrol-ea211', avgFuelL100: 7.4, fuelPrice: 1.72, tax: 120, ins: 610, service: 310 },
      '2.0-tsi-180': { group: 'petrol-ea888', avgFuelL100: 9.6, fuelPrice: 1.72, tax: 224, ins: 690, service: 390 },
      '2.0-tsi-210': { group: 'petrol-ea888', avgFuelL100: 9.9, fuelPrice: 1.76, tax: 238, ins: 730, service: 410 },
      '2.0-tdi-110': { group: 'diesel-ea189', avgFuelL100: 5.7, fuelPrice: 1.62, tax: 268, ins: 620, service: 320 },
      '2.0-tdi-140': { group: 'diesel-ea189', avgFuelL100: 6.1, fuelPrice: 1.62, tax: 282, ins: 660, service: 340 },
      '2.0-tdi-150': { group: 'diesel-ea288', avgFuelL100: 5.9, fuelPrice: 1.62, tax: 248, ins: 650, service: 340 },
      '2.0-tdi-170': { group: 'diesel-ea189', avgFuelL100: 6.3, fuelPrice: 1.62, tax: 298, ins: 690, service: 360 },
      '2.0-tdi-177': { group: 'diesel-ea189', avgFuelL100: 6.4, fuelPrice: 1.62, tax: 298, ins: 700, service: 370 },
      '2.0-tdi-184': { group: 'diesel-ea288', avgFuelL100: 6.3, fuelPrice: 1.62, tax: 268, ins: 720, service: 380 }
    },
    groups: {
      'petrol-ea111': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Solid Chassis', note: 'Brakes & body age well; inspect rear coil springs & chain history.' },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Chain Alerts',
              note: 'Cold-start timing-chain tensioner issues drive callouts on EA111.'
            },
            { source: 'Owner Survey', value: 'Split Verdict', note: 'CAXA 122 owners satisfied; Twincharger 150/160 bills hurt scores.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solides Chassis', note: 'Karosserie & Bremsen gut; hintere Federn & Steuerkette prüfen.' },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Ketten-Hinweise',
              note: 'Steuerkettenspanner führen beim EA111 zu häufigeren Ausfällen.'
            },
            { source: 'Käufer-Feedback', value: 'Geteiltes Bild', note: 'CAXA-122-Fahrer zufrieden; Twincharger-Kosten drücken die Quote.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкий кузов', note: 'Тормоза и кузов служат долго; проверьте пружины и цепь ГРМ.' },
            { source: 'ADAC Pannenstatistik', value: 'Риски по цепи', note: 'Натяжитель цепи ГРМ — главная причина обращений по EA111.' },
            { source: 'Опрос владельцев', value: 'Разные оценки', note: 'CAXA 122 хвалят, но ремонты Twincharger сильно портят статистику.' }
          ]
        },
        extendedChecks: {
          en: [
            'Listen dead cold for 3 seconds for timing-chain rattle.',
            'On 150/160 Twinchargers, demand a cylinder compression test.',
            'Check panoramic sunroof drains and rear carpet dryness.'
          ],
          de: [
            'Motor absolut kalt starten und 3 Sekunden auf Kettenrasseln achten.',
            'Bei 150/160-PS-Twinchargern zwingend Kompression messen lassen.',
            'Panoramadach-Abläufe und trockenen Fußraum prüfen.'
          ],
          ru: [
            'Слушайте цепь первые 3 секунды на полностью холодном моторе.',
            'На Twincharger 150/160 обязательно замерьте компрессию.',
            'Проверьте дренажи панорамы и сухость ковров в салоне.'
          ]
        },
        savingsNote: {
          en: 'Single-turbo CAXA 122 avoids costly supercharger clutches and piston rebuilds that plague Twincharger models.',
          de: 'Der einfache CAXA-122 vermeidet teure Kompressor-Kupplungen und Kolbenrevisionen der Twincharger.',
          ru: 'Монотурбо CAXA 122 избавляет от дорогой муфты компрессора и ремонта поршней Twincharger.'
        },
        market: {
          supplyDemand: {
            en: 'Plentiful supply keeps entry prices low; Twinchargers linger longer unless recently rebuilt.',
            de: 'Großes Angebot drückt Einstiegspreise; Twincharger stehen oft länger ohne Revisionsbeleg.',
            ru: 'Широкий выбор держит низкие цены; Twincharger долго продаются без ремонта.'
          },
          sweetSpot: {
            en: '2012–2014 1.4 TSI 122 (CAXA) Sport & Style with documented chain update (€8,800–€10,600).',
            de: '2012–2014 1.4 TSI 122 (CAXA) Sport & Style mit Ketten-Nachweis (8.800–10.600 €).',
            ru: '2012–2014 1.4 TSI 122 (CAXA) Sport & Style с заменённой цепью (€8 800–10 600).'
          },
          outlook3to5yr: {
            en: 'Steady decline to €6,200–€7,800 for clean CAXA cars; unverified Twinchargers drop steeply.',
            de: 'Stabiler Verlauf auf ca. 6.200–7.800 € bei gepflegten CAXA; Twincharger verlieren stärker.',
            ru: 'Плавное снижение до €6 200–7 800 для CAXA; Twincharger дешевеют быстрее.'
          }
        },
        watchoutExtra: {
          en: [
            'Inspect rear coil springs for snapping at the bottom seat.',
            'Avoid cars running extended 30,000 km LongLife oil intervals.'
          ],
          de: [
            'Hintere Fahrwerksfedern auf Bruch am unteren Federteller prüfen.',
            'Fahrzeuge mit überzogenen 30.000-km-Longlife-Intervallen meiden.'
          ],
          ru: [
            'Проверьте задние пружины на излом нижнего витка.',
            'Избегайте машин с интервалом замены масла 30 тыс. км.'
          ]
        }
      },
      'petrol-ea211': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Top 5N Petrol', note: 'Late 2015–2016 models score above SUV segment average.' },
            { source: 'ADAC Pannenstatistik', value: 'Very Low', note: 'Belt-driven EA211 eliminates earlier timing-chain breakdowns.' },
            { source: 'Owner Survey', value: '91% Satisfied', note: 'Praised for quiet cruise, Euro 6 access, and low running bills.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Bester 5N-Benziner', note: 'Späte 2015/2016er liegen über dem Kompakt-SUV-Schnitt.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr selten', note: 'EA211-Zahnriemen beseitigt frühere Steuerketten-Pannen.' },
            { source: 'Käufer-Feedback', value: '91 % zufrieden', note: 'Gelobt für ruhigen Lauf, Euro 6 und faire Unterhaltskosten.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Лучший бензин 5N', note: 'Поздние машины 2015–2016 гг. выше среднего по классу.' },
            { source: 'ADAC Pannenstatistik', value: 'Очень редко', note: 'Ременной EA211 избавил от поломок цепи ГРМ.' },
            { source: 'Опрос владельцев', value: '91% довольны', note: 'Хвалят тишину, допуск Euro 6 и умеренное ТО.' }
          ]
        },
        extendedChecks: {
          en: [
            'Inspect plastic water-pump/thermostat housing for pink coolant crust.',
            'Verify clean 15,000 km annual oil-change history.',
            'Test smooth 6-DSG shift quality if fitted on 150 HP 4MOTION.'
          ],
          de: [
            'Kunststoff-Wasserpumpenmodul auf rosa Kühlmittelkrusten prüfen.',
            'Jährliche 15.000-km-Ölwechsel im Scheckheft kontrollieren.',
            'Bei 150 PS DSG auf ruckfreies Schalten und 60-Tkm-Ölwechsel achten.'
          ],
          ru: [
            'Осмотрите модуль помпы и термостата на розовые подтёки антифриза.',
            'Проверьте ежегодные замены масла раз в 15 тыс. км.',
            'На 150 л.с. с 6-DSG проверьте плавность переключений и замену масла.'
          ]
        },
        savingsNote: {
          en: 'Belt-driven EA211 saves €1,000+ over older chain motors while keeping Euro 6 city-zone access.',
          de: 'Der Zahnriemen-EA211 spart über 1.000 € gegenüber Kettenmotoren und sichert Euro-6-Zufahrt.',
          ru: 'Ременной EA211 экономит свыше €1 000 на ремонте цепи и сохраняет допуск Euro 6.'
        },
        market: {
          supplyDemand: {
            en: 'Very scarce 9-month build — clean examples sell fast at strong prices.',
            de: 'Sehr seltene 9-Monats-Bauzeit — gepflegte Wagen verkaufen sich schnell.',
            ru: 'Редкий 9-месячный выпуск — ухоженные экземпляры уходят быстро.'
          },
          sweetSpot: {
            en: '2015 1.4 TSI 150 (EA211) Lounge / Sport & Style under 110,000 km (€13,200–€15,800).',
            de: '2015er 1.4 TSI 150 (EA211) Lounge / Sport & Style unter 110 Tkm (13.200–15.800 €).',
            ru: '2015 1.4 TSI 150 (EA211) Lounge / Sport & Style до 110 тыс. км (€13 200–15 800).'
          },
          outlook3to5yr: {
            en: 'Strong retention (€9,800–€11,800 in 3–5 yrs) backed by scarcity and Euro 6 demand.',
            de: 'Hoher Restwert (9.800–11.800 € in 3–5 Jahren) dank Seltenheit und Euro 6.',
            ru: 'Отличное сохранение цены (€9 800–11 800 через 3–5 лет).'
          }
        },
        watchoutExtra: {
          en: [
            'Check turbo wastegate rod for metallic rattle on cold start.',
            'Compare asking price against early 2016 Tiguan II (AD1) listings.'
          ],
          de: [
            'Turbo-Wastegate-Gestänge beim Kaltstart auf Rasseln prüfen.',
            'Preis immer mit frühen 2016er Tiguan II (AD1) vergleichen.'
          ],
          ru: [
            'Слушайте тягу актуатора турбины при холодном запуске.',
            'Сравнивайте цену с ранними Tiguan II (AD1) 2016 года.'
          ]
        }
      },
      'petrol-ea888': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Solid Body', note: 'Stout chassis & DQ500 DSG; engine oil burn is the main caveat.' },
            { source: 'ADAC Pannenstatistik', value: 'Moderate', note: 'Chain tensioners and coil packs cause most roadside callouts.' },
            { source: 'Owner Survey', value: 'High Pace', note: 'Loved for 4MOTION performance, criticized for 9–10.5 L/100km thirst.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Starkes Chassis', note: 'Robuste Karosserie & DQ500; Ölverbrauch ist der Hauptpunkt.' },
            { source: 'ADAC Pannenstatistik', value: 'Mittel', note: 'Kettenspanner und Zündspulen sind häufigste Pannengründe.' },
            { source: 'Käufer-Feedback', value: 'Top-Fahrleistung', note: 'Gelobt für 4MOTION-Schub, kritisiert für 9–10,5 L Verbrauch.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкий кузов', note: 'Отличное шасси и DQ500; главный нюанс — расход масла.' },
            { source: 'ADAC Pannenstatistik', value: 'Средний', note: 'Натяжители цепи и катушки — частые причины обращений.' },
            { source: 'Опрос владельцев', value: 'Отличная тяга', note: 'Хвалят динамику 4MOTION, ругают расход 9–10,5 л/100 км.' }
          ]
        },
        extendedChecks: {
          en: [
            'Ask for documented oil consumption per 5,000 km.',
            'Verify updated timing chain tensioner invoice.',
            'Confirm 60,000 km DQ500 DSG and Haldex AWD fluid changes.'
          ],
          de: [
            'Nach realem Ölverbrauch pro 5.000 km fragen.',
            'Rechnung für aktualisierten Steuerkettenspanner prüfen.',
            '60.000-km-Ölwechsel für DQ500-DSG und Haldex belegen lassen.'
          ],
          ru: [
            'Уточните реальный расход масла на 5 000 км пробега.',
            'Проверьте документы на замену натяжителя цепи.',
            'Сверьте обслуживание DQ500 DSG и Haldex раз в 60 тыс. км.'
          ]
        },
        savingsNote: {
          en: 'Choosing a verified post-update EA888 with DQ500 avoids €3,000+ piston/chain surprises.',
          de: 'Ein geprüfter EA888 mit neuem Spanner und DQ500 schützt vor über 3.000 € Motor-Folgekosten.',
          ru: 'Проверенный EA888 с новым натяжителем и DQ500 уберегает от ремонта на €3 000+.'
        },
        market: {
          supplyDemand: {
            en: 'Smaller supply of clean, untuned R-Line 2.0 TSI cars keeps prices firm.',
            de: 'Kleines Angebot an unverbastelten R-Line 2.0 TSI hält Preise stabil.',
            ru: 'Небольшой выбор нечипованных R-Line 2.0 TSI держит цены.'
          },
          sweetSpot: {
            en: '2012–2014 2.0 TSI 180 or 210 DQ500 with tensioner receipt (€11,500–€13,900).',
            de: '2012–2014 2.0 TSI 180/210 DQ500 mit Spanner-Beleg (11.500–13.900 €).',
            ru: '2012–2014 2.0 TSI 180/210 DQ500 с документами по цепи (€11 500–13 900).'
          },
          outlook3to5yr: {
            en: 'Gradual drop to €8,200–€10,200 for clean stock examples.',
            de: 'Ruhiger Verlauf auf ca. 8.200–10.200 € für gepflegte Serienfahrzeuge.',
            ru: 'Плавное снижение до €8 200–10 200 для ухоженного стока.'
          }
        },
        watchoutExtra: {
          en: [
            'Inspect tailpipes for heavy oily soot indicating piston-ring wear.',
            'Verify PCV diaphragm condition to prevent rear main seal leaks.'
          ],
          de: [
            'Endrohre auf öligen Ruß als Zeichen für Kolbenring-Verschleiß prüfen.',
            'Kurbelgehäuse-Entlüftung prüfen (schützt den Simmerring).'
          ],
          ru: [
            'Проверьте выхлопные трубы на жирный масляный нагар.',
            'Оцените состояние мембраны ВКГ, чтобы не текло с сальника.'
          ]
        }
      },
      'diesel-ea189': {
        stats: {
          en: [
            {
              source: 'TÜV Report',
              value: 'Segment Leader',
              note: 'Strong crash cell and long-lived diesel block; check springs & subframe.'
            },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Very Reliable',
              note: 'EA189 Common-Rail rarely leaves owners stranded when serviced.'
            },
            { source: 'Owner Survey', value: '92% Satisfied', note: 'Praised for towing strength, DQ500 DSG, and 1,000+ km tank range.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Klassenprimus', note: 'Solider Diesel & Karosserie; Federn und Hinterachsträger prüfen.' },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Sehr zuverlässig',
              note: 'EA189-Common-Rail bleibt bei Wartung äußerst selten liegen.'
            },
            { source: 'Käufer-Feedback', value: '92 % zufrieden', note: 'Gelobt für Zugkraft, DQ500-DSG und 1.000+ km Reichweite.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Лидер класса', note: 'Крепкий дизель и кузов; осмотрите пружины и задний подрамник.' },
            { source: 'ADAC Pannenstatistik', value: 'Очень надёжен', note: 'EA189 Common-Rail крайне редко подводит при хорошем ТО.' },
            { source: 'Опрос владельцев', value: '92% довольны', note: 'Хвалят тягу, DQ500 DSG и запас хода свыше 1 000 км.' }
          ]
        },
        extendedChecks: {
          en: [
            'Verify timing belt & water-pump change (180–210k km).',
            'Check DPF ash load and EGR cooler replacement history.',
            'Confirm 60,000 km Haldex AWD and DQ500 DSG fluid changes.'
          ],
          de: [
            'Zahnriemen- und Wasserpumpen-Tausch belegen lassen (180–210 Tkm).',
            'DPF-Aschewert und AGR-Kühler-Historie prüfen.',
            '60.000-km-Ölwechsel für Haldex und DQ500-DSG kontrollieren.'
          ],
          ru: [
            'Подтвердите замену ремня ГРМ и помпы (180–210 тыс. км).',
            'Проверьте загрузку DPF и историю охладителя EGR.',
            'Сверьте замену масла Haldex и DQ500 DSG раз в 60 тыс. км.'
          ]
        },
        savingsNote: {
          en: '1,000+ km range and durable EA189 hardware make it the lowest-risk high-mileage Tiguan 5N.',
          de: 'Über 1.000 km Reichweite und robuste EA189-Technik machen ihn zum günstigsten Langstrecken-5N.',
          ru: 'Запас хода 1 000+ км и крепкий EA189 делают его самым выгодным 5N для больших пробегов.'
        },
        market: {
          supplyDemand: {
            en: 'Broadest supply in the entire lineup — easy to compare trims, mileage, and history.',
            de: 'Größtes Angebot der gesamten Baureihe — ideal zum Vergleichen von Zustand und Ausstattung.',
            ru: 'Самый широкий выбор среди всех моторов — легко найти идеальный экземпляр.'
          },
          sweetSpot: {
            en: '2012–2014 2.0 TDI 140 or 177 4MOTION Sport & Style (<150k km, €10,800–€13,800).',
            de: '2012–2014 2.0 TDI 140/177 4MOTION Sport & Style (<150 Tkm, 10.800–13.800 €).',
            ru: '2012–2014 2.0 TDI 140/177 4MOTION Sport & Style (<150к км, €10 800–13 800).'
          },
          outlook3to5yr: {
            en: 'Gradual drop to €7,200–€9,400 backed by enduring towing and rural demand.',
            de: 'Langsamer Wertverlust (ca. 7.200–9.400 € in 3–5 Jahren) dank Zugwagen-Nachfrage.',
            ru: 'Медленное снижение цены (€7 200–9 400 через 3–5 лет) благодаря спросу.'
          }
        },
        watchoutExtra: {
          en: [
            'Listen for dual-mass flywheel rattle during cold idle and shutdown.',
            'Verify diesel-filter changes to protect the CP4 high-pressure pump.'
          ],
          de: [
            'Beim Kaltstart und Abstellen auf ZMS-Klappern achten.',
            'Regelmäßige Dieselfilter-Wechsel zum Schutz der CP4-Pumpe prüfen.'
          ],
          ru: [
            'Слушайте стук двухмассового маховика на холодную и при глушении.',
            'Проверьте регулярность замены топливного фильтра (защита CP4).'
          ]
        }
      },
      'diesel-ea288': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Best-in-Class', note: 'Final-year 2015–2016 Tiguan 5N delivers peak build maturity.' },
            { source: 'ADAC Pannenstatistik', value: 'Very Low', note: 'Reliable EA288 block; watch switchable water pump past 110k km.' },
            { source: 'Owner Survey', value: '94% Satisfied', note: 'Favorite all-rounder for Euro 6 compliance, towing, and DQ500 DSG.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Klassenbeste Reife', note: 'Die letzten Baujahre 2015–2016 erreichen höchste Qualität.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr selten', note: 'Robuster EA288; schaltbare Wasserpumpe ab 110 Tkm prüfen.' },
            { source: 'Käufer-Feedback', value: '94 % zufrieden', note: 'Favorit wegen Euro 6, Zugkraft und DQ500-7-DSG.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Лучший в классе', note: 'Финальные выпуски 2015–2016 гг. — пик надёжности 5N.' },
            { source: 'ADAC Pannenstatistik', value: 'Очень редко', note: 'Надёжный EA288; проверьте помпу после 110 тыс. км.' },
            { source: 'Опрос владельцев', value: '94% довольны', note: 'Фаворит за Euro 6, тягу и мокрую коробку DQ500.' }
          ]
        },
        extendedChecks: {
          en: [
            'Ask if the switchable water pump has been replaced.',
            'Verify warning-free AdBlue/SCR and DPF dashboard status.',
            'Check 60,000 km DQ500 DSG and Haldex oil-change stamps.'
          ],
          de: [
            'Fragen, ob die schaltbare Wasserpumpe bereits erneuert wurde.',
            'Fehlerfreies AdBlue-/SCR- und DPF-System prüfen.',
            '60.000-km-Ölwechsel für DQ500-DSG und Haldex belegen lassen.'
          ],
          ru: [
            'Уточните, менялась ли управляемая водяная помпа.',
            'Проверьте отсутствие ошибок по AdBlue/SCR и DPF.',
            'Сверьте отметки замены масла DQ500 и Haldex раз в 60 тыс. км.'
          ]
        },
        savingsNote: {
          en: 'Euro 6 compliance and 210,000 km belt intervals keep long-distance ownership predictable.',
          de: 'Euro-6-Zufahrt und 210.000-km-Zahnriemen halten Langstreckenkosten bestens planbar.',
          ru: 'Допуск Euro 6 и ремень ГРМ на 210 тыс. км делают трассовую эксплуатацию предсказуемой.'
        },
        market: {
          supplyDemand: {
            en: 'Limited 2015–2016 supply drives strong competition for low-mileage examples.',
            de: 'Knappes Angebot aus 2015–2016 führt zu hoher Nachfrage nach gepflegten Autos.',
            ru: 'Ограниченный выпуск 2015–2016 гг. создаёт высокий спрос на ухоженные машины.'
          },
          sweetSpot: {
            en: '2015 2.0 TDI 150 4MOTION DQ500 Lounge / Sport & Style (€14,800–€17,200).',
            de: '2015er 2.0 TDI 150 4MOTION DQ500 Lounge / Sport & Style (14.800–17.200 €).',
            ru: '2015 2.0 TDI 150 4MOTION DQ500 Lounge / Sport & Style (€14 800–17 200).'
          },
          outlook3to5yr: {
            en: 'Highest retention in the 5N range (€10,600–€12,800 in 3–5 yrs).',
            de: 'Stärkster Restwert im gesamten 5N-Portfolio (10.600–12.800 € in 3–5 Jahren).',
            ru: 'Лучший остаток цены в линейке 5N (€10 600–12 800 через 3–5 лет).'
          }
        },
        watchoutExtra: {
          en: [
            'Inspect oil history closely on early 184 HP CUWA engines.',
            'Always cross-shop pricing against early 2016 Tiguan II (AD1) models.'
          ],
          de: [
            'Ölverbrauch bei frühen 184-PS-CUWA-Motoren genau beobachten.',
            'Preis immer mit frühen 2016er Tiguan II (AD1) vergleichen.'
          ],
          ru: [
            'На ранних CUWA 184 л.с. внимательно следите за расходом масла.',
            'Сравнивайте цену с ранними Tiguan II (AD1) 2016 года.'
          ]
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: {
        en: 'Used-market price gaps reflect comparable mileage and condition',
        de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand',
        ru: 'Разница в цене указана при сопоставимом пробеге и состоянии'
      },
      faceliftTitle: { en: 'Mid-Cycle Facelift & 2015 Updates', de: 'Facelift & 2015er-Updates', ru: 'Рестайлинг и обновления 2015 г.' },
      faceliftKicker: { en: 'Facelift', de: 'Facelift', ru: 'Рестайлинг' },
      trims: [
        {
          id: 'trend-fun',
          tierClass: 'tier-1',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Trend & Fun', de: 'Trend & Fun', ru: 'Trend & Fun' },
          delta: { en: '-€1,000 – €1,500', de: '-1.000 – 1.500 €', ru: '-€1 000 – €1 500' },
          isSweetSpot: false,
          summary: {
            en: 'Simple steel-wheel entry spec with manual AC and black roof rails.',
            de: 'Einfache Basis mit Stahlfelgen, manueller Klima und schwarzer Reling.',
            ru: 'Простая база на штамповке с кондиционером и чёрными рейлингами.'
          },
          highlights: {
            en: ['6 Airbags & ESP', 'Sliding Rear Bench'],
            de: ['6 Airbags & ESP', 'Schiebe-Rückbank'],
            ru: ['6 подушек и ESP', 'Сдвижной задний ряд']
          }
        },
        {
          id: 'track-field',
          tierClass: 'tier-3',
          tier: { en: 'Off-Road', de: 'Offroad', ru: 'Оффроуд' },
          name: { en: 'Track & Field', de: 'Offroad & Field', ru: 'Track & Field' },
          delta: { en: '-€400 – €700', de: '-400 – 700 €', ru: '-€400 – €700' },
          isSweetSpot: false,
          summary: {
            en: '28° off-road bumper angle, underbody protection, and hill-descent mode.',
            de: '28°-Offroad-Front, Unterfahrschutz und Bergabfahrhilfe.',
            ru: 'Скошенный бампер 28°, защита днища и помощь при спуске.'
          },
          highlights: {
            en: ['28° Approach Bumper', 'Off-Road Mode'],
            de: ['28°-Offroad-Front', 'Offroad-Modus'],
            ru: ['Бампер 28°', 'Режим Off-Road']
          }
        },
        {
          id: 'sport-style',
          tierClass: 'tier-5',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Sport & Style', de: 'Sport & Style', ru: 'Sport & Style' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: {
            en: 'Sweet spot: 17" alloys, chrome trim, silver roof rails, sports seats & dual-zone climate.',
            de: 'Preis-Leistungs-Sieger: 17"-Alufelgen, Chrom-Paket, silberne Reling & Sportsitze.',
            ru: 'Оптимум: литые диски 17", хром, серебристые рейлинги и климат.'
          },
          highlights: {
            en: ['17" OEM Alloys', 'Chrome Trim & Silver Rails', 'Dual-Zone Climatronic'],
            de: ['17"-Alufelgen', 'Chrom & Silber-Reling', 'Klimaautomatik'],
            ru: ['Диски 17"', 'Хром и рейлинги', 'Климат-контроль']
          }
        },
        {
          id: 'track-style',
          tierClass: 'tier-6',
          tier: { en: 'Towing Spec', de: 'Zug-Komfort', ru: 'Тяга и комфорт' },
          name: { en: 'Track & Style', de: 'Offroad & Style', ru: 'Track & Style' },
          delta: { en: '+€500 – €900', de: '+500 – 900 €', ru: '+€500 – €900' },
          isSweetSpot: false,
          summary: {
            en: 'Combines 28° off-road nose with chrome trim, higher towing & comfort seats.',
            de: 'Kombiniert 28°-Offroad-Front mit Chrom, hoher Zuglast & Komfortsitzen.',
            ru: 'Сочетает оффроуд-бампер 28° с хромом и комфортным салоном.'
          },
          highlights: {
            en: ['28° Off-Road Nose', 'Up to 2,500 kg Towing', 'Silver Roof Rails'],
            de: ['28°-Offroad-Front', 'Bis 2.500 kg Zuglast', 'Silber-Reling'],
            ru: ['Бампер 28°', 'Прицеп до 2 500 кг', 'Серебристые рейлинги']
          }
        },
        {
          id: 'cup-lounge',
          tierClass: 'tier-7',
          tier: { en: 'Special Edition', de: 'Sondermodell', ru: 'Спецверсия' },
          name: { en: 'Cup / Lounge', de: 'Cup / Lounge', ru: 'Cup / Lounge' },
          delta: { en: '+€900 – €1,400', de: '+900 – 1.400 €', ru: '+€900 – €1 400' },
          isSweetSpot: false,
          summary: {
            en: 'Late 2014–2016 value packs adding ParkAssist, heated seats & modern audio.',
            de: 'Späte Sondermodelle mit ParkAssist, Sitzheizung & besserem Audio.',
            ru: 'Поздние спецверсии с автопарковщиком, подогревом и лучшим аудио.'
          },
          highlights: {
            en: ['ParkAssist Included', 'Heated Front Seats', 'Privacy Glass'],
            de: ['ParkAssist Serie', 'Sitzheizung vorn', 'Abgedunkelte Scheiben'],
            ru: ['ParkAssist в базе', 'Подогрев сидений', 'Тонировка']
          }
        },
        {
          id: 'r-line',
          tierClass: 'tier-9',
          tier: { en: 'Flagship', de: 'Topmodell', ru: 'Флагман' },
          name: { en: 'R-Line', de: 'R-Line', ru: 'R-Line' },
          delta: { en: '+€1,600 – €2,600', de: '+1.600 – 2.600 €', ru: '+€1 600 – €2 600' },
          isSweetSpot: false,
          summary: {
            en: 'Body-colored bumpers, roof spoiler, 19" Mallory alloys & firmer sport chassis.',
            de: 'Lackierte Stoßfänger, Dachspoiler, 19"-Mallory-Felgen & Sportfahrwerk.',
            ru: 'Обвес в цвет кузова, спойлер, диски 19" Mallory и спортподвеска.'
          },
          highlights: {
            en: ['R-Line Body Kit', '19" Mallory Alloys', 'Sport Suspension'],
            de: ['R-Line-Optikpaket', '19"-Mallory-Felgen', 'Sportfahrwerk'],
            ru: ['Обвес R-Line', 'Диски 19" Mallory', 'Спортподвеска']
          }
        }
      ],
      matrix: [
        {
          feature: { en: 'Dual-Zone Climatronic', de: 'Klimaautomatik', ru: 'Климат-контроль' },
          vals: ['opt', 'opt', 'std', 'std', 'std', 'std']
        },
        {
          feature: { en: 'Silver Roof Rails & Chrome', de: 'Silberne Reling & Chrom', ru: 'Серебристые рейлинги и хром' },
          vals: ['no', 'no', 'std', 'std', 'std', 'std']
        },
        {
          feature: { en: '28° Off-Road Bumper', de: '28°-Offroad-Stoßfänger', ru: 'Оффроуд-бампер 28°' },
          vals: ['no', 'std', 'no', 'std', 'no', 'no']
        },
        {
          feature: { en: '17–19" Alloy Wheels', de: 'Alufelgen 17–19"', ru: 'Литые диски 17–19"' },
          vals: ['opt', 'opt', 'std', 'std', 'std', 'std']
        },
        {
          feature: { en: 'Heated Front Seats', de: 'Sitzheizung vorn', ru: 'Подогрев сидений' },
          vals: ['opt', 'opt', 'opt', 'opt', 'std', 'opt']
        },
        {
          feature: { en: 'Rear Parking Sensors', de: 'Parksensoren hinten', ru: 'Парктроники сзади' },
          vals: ['opt', 'opt', 'opt', 'opt', 'std', 'opt']
        },
        {
          feature: { en: 'R-Line Body Kit & Spoiler', de: 'R-Line-Optikpaket', ru: 'Обвес R-Line и спойлер' },
          vals: ['no', 'no', 'no', 'no', 'no', 'std']
        },
        {
          feature: { en: 'Bi-Xenon LED DRL', de: 'Bi-Xenon mit LED-TFL', ru: 'Би-ксенон с LED ДХО' },
          vals: ['no', 'opt', 'opt', 'opt', 'opt', 'opt']
        }
      ],
      interiorNotes: {
        en: [
          'Golf-Plus-derived upper dash features soft-touch plastics and physical rotary climate dials.',
          'Sliding rear bench moves 16 cm fore/aft to prioritize legroom or luggage bay volume.',
          'Fold-flat front passenger seat (when optioned) lets you carry items over 2.5 m long.'
        ],
        de: [
          'Das vom Golf Plus abgeleitete Cockpit bietet Soft-Touch-Kunststoffe und echte Drehregler.',
          'Die um 16 cm verschiebbare Rückbank schafft flexibel mehr Beinfreiheit oder Kofferraum.',
          'Die optional umklappbare Beifahrersitzlehne ermöglicht Ladegut über 2,5 m Länge.'
        ],
        ru: [
          'Салон на базе Golf Plus отличается мягким пластиком и удобными физическими крутилками.',
          'Задний диван сдвигается на 16 см, гибко распределяя место для ног или багажа.',
          'Опционально складная спинка переднего пассажирского кресла вмещает длинномеры до 2,5 м.'
        ]
      },
      cabinByPowertrain: {
        default: {
          en: 'Elevated SUV seating gives commanding sightlines; firm bolsters on Sport & Style / R-Line suit long trips.',
          de: 'Hohe SUV-Sitzposition für beste Übersicht; gute Seitenführung ab Sport & Style auf Langstrecken.',
          ru: 'Высокая посадка даёт отличный обзор; кресла Sport & Style и R-Line удобны в дальних поездках.'
        },
        petrol: {
          en: 'Whisper-quiet idle and refined acoustics on EA211 1.4 TSI; 2.0 TSI adds brisk highway urgency.',
          de: 'Sehr ruhiger Leerlauf beim EA211 1.4 TSI; der 2.0 TSI sorgt für souveräne Autobahndynamik.',
          ru: 'Тихий холостой ход на EA211 1.4 TSI; 2.0 TSI радует бодрым подхватом на трассе.'
        },
        diesel: {
          en: 'Well-damped Common-Rail murmur settles quietly at 130 km/h; DQ500 wet 7-DSG keeps revs low.',
          de: 'Gut gedämmter Common-Rail-Lauf bei 130 km/h; das DQ500-7-DSG senkt das Drehzahlniveau.',
          ru: 'Хорошая шумоизоляция дизеля на 130 км/ч; DQ500 7-DSG держит низкие обороты.'
        }
      },
      faceliftUpgrades: {
        en: [
          'Mid-2011 facelift introduced sharper angular headlights, L-shaped LED taillights, and cleaner Touareg-style twin-slat chrome grille.',
          'Added optional fatigue detection, Dynamic Light Assist, Lane Assist, and updated white-illuminated instrument cluster.',
          'Final May 2015 update brought Euro 6 EA211/EA288 engines and modern MIB2 touchscreen infotainment.'
        ],
        de: [
          'Das Facelift 2011 brachte kantigere Scheinwerfer, L-förmige LED-Rückleuchten und den breiten Chrom-Doppelsteg-Grill.',
          'Neu als Option: Müdigkeitserkennung, Dynamic Light Assist, Spurhalteassistent sowie weiß beleuchtete Instrumente.',
          'Ab Mai 2015 folgten Euro-6-Motoren (EA211/EA288) und das moderne MIB2-Infotainment.'
        ],
        ru: [
          'Рестайлинг 2011 года принес угловатые фары, L-образные LED-фонари и хромированную решётку в стиле Touareg.',
          'Добавили опции контроля усталости, Dynamic Light Assist, удержание в полосе и белую подсветку приборов.',
          'Обновление в мае 2015 года добавило моторы Euro 6 (EA211/EA288) и современную мультимедиа MIB2.'
        ]
      }
    }
  }
});
