registerAutoDuelVehicle({
  roster: {
    id: 'honda-jazz-gd',
    number: '26',
    carType: 'subcompact',
    gridOrder: 26,
    gridLabel: 'Honda Jazz (GD)',
    yearMake: '2001-2008 HONDA',
    shortTitle: 'JAZZ (GD)',
    fullName: '2001-2008 Honda Jazz (GD)',
    rarityClass: 'rarity-dependable',
    rarityLabel: { en: 'SPACE WIZARD', de: 'RAUMWUNDER', ru: 'МАСТЕР ПРОСТРАНСТВА' },
    drivetrain: 'FWD',
    image: 'assets/honda-jazz-gd.webp',
    defaultEngineId: '1.4-idsi',
    productionSite: {
      country: 'JP',
      en: 'Japan (Suzuka)',
      de: 'Japan (Suzuka)',
      ru: 'Япония (Судзука)'
    },

    sharedSpecs: {
      rustProtection: '@rustWatch',
      suspensionWear: '@suspTorsion',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLow',
      rideTuning: {
        en: 'Firm Urban Torsion Beam · Agile City Tuning',
        de: 'Straffe Stadt-Abstimmung · Handliche Verbundlenkerachse',
        ru: 'Упругая городская подвеска · Манёвренная балка'
      },
      highwayNoise: {
        en: '~73 dB · Noticeable Wind & Road Noise',
        de: '~73 dB · Hörbare Wind- & Abrollgeräusche',
        ru: '~73 дБ · Заметный шум ветра и шин'
      },
      cabinMaterials: {
        en: 'Durable Hard Plastics · Practical Storage',
        de: 'Robuster Hartkunststoff · Viele Ablagen',
        ru: 'Износостойкий жёсткий пластик · Много ниш'
      },
      controls: '@physButtons',
      turningCircle: '9.8 m',
      visibility: {
        en: 'Tall Airy Greenhouse · Clear Sightlines',
        de: 'Hohe Verglasung · Sehr gute Rundumsicht',
        ru: 'Высокое остекление · Отличная обзорность'
      },
      euroNcap: '★★★★☆ (2004)',
      safetyTech: {
        en: '✓ ABS · ✓ 4 Airbags · Opt. VSA/ESP',
        de: '✓ ABS · ✓ 4 Airbags · Opt. VSA/ESP',
        ru: '✓ ABS · ✓ 4 подушки · Опц. VSA/ESP'
      },
      rearRoom: {
        en: 'Class-Leading Headroom · Flat Floor',
        de: 'Klassenbeste Kopffreiheit · Flacher Boden',
        ru: 'Рекордный запас над головой · Ровный пол'
      },
      isofixEntry: {
        en: '✓ 2× ISOFIX · Wide 80° Rear Doors',
        de: '✓ 2× ISOFIX · Weite 80°-Fondtüren',
        ru: '✓ 2× ISOFIX · Широкие двери (80°)'
      },
      bootVolume: '380 L / 1,323 L',
      seatUtility: {
        en: 'Magic Seats · Flip-Up & Flat-Fold Rear Bench',
        de: 'hochklappbare Sitze · Komplett flacher Ladeboden',
        ru: 'Складные вверх сиденья · Ровный пол при сложении'
      },
      payloadRoof: '430 kg · 50 kg Roof',
      driveline: 'FWD · Open Diff',
      chassisFeel: {
        en: 'Light Nimble Steering · Upright Body Roll',
        de: 'Leichtgängig & wendig · Seitenneigung in Kurven',
        ru: 'Лёгкий манёвренный руль · Крены в поворотах'
      },
      tractionDiff: {
        en: 'FWD · Open Diff · Opt. VSA',
        de: 'Frontantrieb · Offenes Diff · Opt. VSA',
        ru: 'Передний привод · Свободный дифф. · Опц. VSA'
      },
      braking1000: '~39.5 m',
      brakeSetup: '@discs4',
      valueRetention: '@retHigh',
      resaleDemand: '@demFast'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: '@gbManual5Honda',
        clutchDmf: '@clutchSingle',
        driveline: '@driveFwd'
      },
      buildQualityRust: {
        rustProtection: {
          specs: [
            {
              k: 'bodyProtection',
              v: {
                en: 'Partial Zinc Coating · Watch Rear Arches & Sills',
                de: 'Teilverzinkt · Radläufe hinten & Schweller prüfen',
                ru: 'Частичная оцинковка · Проверьте арки и пороги'
              }
            },
            {
              k: 'underbody',
              v: {
                en: 'Basic Underbody Seal · Roof Seam Sealer Ages',
                de: 'Einfacher Unterbodenschutz · Dachnaht-Dichtung altert',
                ru: 'Базовый антикор · Старение герметика крыши'
              }
            },
            {
              k: 'rustWarranty',
              v: {
                en: '6 Years (Expired — Inspect Physically)',
                de: '6 Jahre (Abgelaufen — physisch prüfen)',
                ru: '6 лет (истекла — осматривайте кузов)'
              }
            }
          ],
          note: {
            en: 'Mechanics outlast the bodywork if winter road salt is ignored; check rear wheel-arch lips, sills, and spare-wheel well for roof-seam moisture.',
            de: 'Die Technik überlebt das Blech, wenn Streusalz nicht abgewaschen wird; hintere Radläufe, Schweller und Reserveradmulde (Dachnaht) genau prüfen.',
            ru: 'Механика переживает кузов при зимних реагентах: внимательно осмотрите задние арки, пороги и нишу запаски на предмет течи швов крыши.'
          }
        },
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
                en: 'Firm Urban MacPherson / Torsion-Beam Setup',
                de: 'Straffes Stadt-Fahrwerk (McPherson / Verbundlenker)',
                ru: 'Упругая городская подвеска (McPherson / балка)'
              }
            },
            {
              k: 'seatSupport',
              v: {
                en: 'Upright Easy-Entry Seating · Short Lower Cushions',
                de: 'Aufrechte Sitzposition · Kurze Beinauflage',
                ru: 'Высокая посадка · Коротковатая подушка'
              }
            }
          ],
          note: {
            en: 'Easy step-in height and upright posture suit city errands, though short seat cushions and firm rear dampers show on long motorway trips.',
            de: 'Bequemer Einstieg und gute Übersicht in der Stadt; auf langen Strecken fallen kurze Sitzflächen und die straffe Hinterachse auf.',
            ru: 'Удобная высокая посадка в городе, но на длинных перегонах ощущаются короткие подушки и жёсткость задней балки.'
          }
        },
        highwayNoise: {
          specs: [
            {
              k: 'cabinNoise130',
              v: {
                en: '~73 dB(A) at 130 km/h (Short 5th Gear)',
                de: '~73 dB(A) bei 130 km/h (Kurzer 5. Gang)',
                ru: '~73 дБ(А) при 130 км/ч (короткая 5-я передача)'
              }
            },
            {
              k: 'acousticGlass',
              v: {
                en: 'Light Sound Deadening · Audible Wind & Tyre Hum',
                de: 'Leichte Dämmung · Hörbare Wind- & Abrollgeräusche',
                ru: 'Лёгкая шумоизоляция · Слышен ветер и шины'
              }
            }
          ],
          note: {
            en: 'Whisper-quiet in town, but around 3,800 rpm at 130 km/h plus light door insulation make sustained autobahn cruising tiring.',
            de: 'In der Stadt angenehm leise, aber rund 3.800 U/min bei 130 km/h und leichte Türdämmung machen lange Autobahnetappen hörbar.',
            ru: 'Тихий в городе, но на 130 км/ч (~3 800 об/мин) шум ветра и арок становится заметным.'
          }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            {
              k: 'dashTrim',
              v: {
                en: 'Hard Scratch-Resistant Plastics · Clever Dual Gloveboxes',
                de: 'Robuster Hartkunststoff · Doppel-Handschuhfach',
                ru: 'Жёсткий износостойкий пластик · Двойной бардачок'
              }
            },
            {
              k: 'buildFit',
              v: {
                en: 'Tight Assembly · Few Squeaks Despite Age',
                de: 'Solide Passungen · Wenig Klappern trotz Alter',
                ru: 'Плотная сборка · Мало сверчков даже с возрастом'
              }
            }
          ],
          note: {
            en: 'No soft-touch luxury, yet switchgear clicks cleanly and cabin storage outsmarts larger hatchbacks.',
            de: 'Kein Soft-Touch-Luxus, aber präzise rastende Schalter und mehr clevere Ablagen als mancher Kompaktwagen.',
            ru: 'Без мягкого пластика, но сборка крепкая, а обилие полочек и ниш превосходит более крупные авто.'
          }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [
            { k: 'turningDiam', v: '9.8 m' },
            { k: 'bodyDimensions', v: '3,845 × 1,675 mm' }
          ],
          note: {
            en: 'Tiny 3.85 m footprint and tight 9.8 m turning circle slip into city gaps effortlessly.',
            de: 'Nur 3,85 m Länge und 9,8 m Wendekreis machen jede enge Parklücke zum Kinderspiel.',
            ru: 'Длина всего 3,85 м и разворот 9,8 м позволяют парковаться практически в любом дворе.'
          }
        },
        visibility: {
          specs: [
            {
              k: 'sightlines',
              v: {
                en: 'Tall Greenhouse · Quarter Glass · Upright Tailgate',
                de: 'Große Fensterflächen · Dreiecksfenster · Steiles Heck',
                ru: 'Высокое остекление · Форточки · Вертикальная корма'
              }
            },
            {
              k: 'parkingAids',
              v: {
                en: 'Rare Rear Sensors (Easy Visual Judging)',
                de: 'Seltene Parksensoren (Leicht abschätzbares Heck)',
                ru: 'Редкие парктроники (отличный обзор назад)'
              }
            }
          ],
          note: {
            en: 'Commanding upright seating and vertical rear hatch let you judge every corner by eye.',
            de: 'Hohe Sitzposition und steiles Heck erlauben millimetergenaues Einparken nach Sicht.',
            ru: 'Высокая посадка и вертикальная дверь багажника позволяют легко чувствовать габариты.'
          }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            { k: 'ncapOverall', v: '★★★★☆ (2004)' },
            {
              k: 'airbagsCount',
              v: {
                en: '4 Airbags (Front + Side) · Optional Curtain',
                de: '4 Airbags (Front + Seite) · Kopfairbags optional',
                ru: '4 подушки (фронт + бок) · Шторки опционально'
              }
            }
          ],
          note: {
            en: 'Solid 4-star 2004 crash score for a subcompact; prioritize 2005+ facelift examples with side airbags.',
            de: 'Solide 4 Sterne (2004) für einen Kleinwagen; Facelift-Modelle ab 2005 bieten meist bessere Sicherheitsausstattung.',
            ru: 'Достойные 4 звезды Euro NCAP (2004) для класса B; лучше искать рестайлинг с боковыми подушками.'
          }
        },
        safetyTech: {
          specs: [
            {
              k: 'activeAssists',
              v: {
                en: '✓ ABS/EBD Standard · Optional VSA (ESP) on Late Facelifts',
                de: '✓ ABS/EBD Serie · VSA (ESP) optional bei späten Facelifts',
                ru: '✓ ABS/EBD в базе · VSA (ESP) опционально на поздних авто'
              }
            }
          ],
          note: {
            en: 'Many early GD trims lack electronic stability control (VSA/ESP); check for the VSA switch near the steering column on 2006–2008 cars.',
            de: 'Frühe GD-Modelle haben oft kein ESP (VSA); bei Baujahr 2006–2008 gezielt auf die VSA-Taste achten.',
            ru: 'Ранние версии часто без ESP (VSA); на машинах 2006–2008 годов ищите кнопку VSA слева от руля.'
          }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [
            { k: 'wheelbase', v: '2,450 mm' },
            {
              k: 'rearLegHead',
              v: {
                en: 'Generous Adult Headroom · Upright Bench',
                de: 'Sehr viel Kopffreiheit · Aufrechte Rückbank',
                ru: 'Огромный запас над головой · Вертикальная спинка'
              }
            }
          ],
          note: {
            en: 'Central fuel-tank layout frees remarkable cabin height and flat-floor footroom for a 3.85 m car.',
            de: 'Mittig platzierter Tank schafft außergewöhnliche Kopffreiheit und einen flachen Boden auf nur 3,85 m Länge.',
            ru: 'Центральное расположение бензобака дало рекордную высоту салона и ровный пол при длине 3,85 м.'
          }
        },
        isofixEntry: {
          specs: [
            {
              k: 'isofixAccess',
              v: {
                en: '✓ 2× ISOFIX · Wide 80° Rear Doors',
                de: '✓ 2× ISOFIX · Weit öffnende 80°-Fondtüren',
                ru: '✓ 2× ISOFIX · Широкое открытие дверей (80°)'
              }
            }
          ],
          note: {
            en: 'Wide-opening rear doors and high roofline make loading child seats far easier than typical subcompacts.',
            de: 'Weit öffnende Fondtüren und hohe Dachlinie erleichtern das Anschnallen von Kindersitzen spürbar.',
            ru: 'Широкие задние двери и высокая крыша делают установку детских кресел очень удобной.'
          }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [
            { k: 'bootUpDown', v: '380 L / 1,323 L' },
            {
              k: 'loadSill',
              v: {
                en: 'Low ~600 mm Lip · Wide Square Opening',
                de: 'Niedrige ~600 mm Ladekante · Breite Öffnung',
                ru: 'Низкий порог ~600 мм · Широкий проём'
              }
            }
          ],
          note: {
            en: '380 L beats many larger C-segment hatchbacks; folding the rear bench yields a 1,323 L flat van-like floor.',
            de: '380 L schlagen viele größere Kompaktwagen; umgeklappt entsteht eine 1.323 L große, topfebene Ladefläche.',
            ru: 'Багажник 380 л больше, чем у многих авто классом выше, а при сложении сидений даёт ровные 1 323 л.'
          }
        },
        seatUtility: {
          specs: [
            {
              k: 'foldingMech',
              v: {
                en: '60/40 Magic Seats (Flip-Up Cushions + Dive-Down Flat)',
                de: '60/40 hochklappbare Sitze (Sitzfläche hoch / Lehne flach)',
                ru: '60/40 складные вверх сиденья (подушки вверх / спинки в ровный пол)'
              }
            }
          ],
          note: {
            en: 'Cinema-style flip-up rear cushions carry tall plants, bikes, or boxes upright behind the front seats.',
            de: 'Hochklappbare Sitzflächen schaffen vertikalen Stauraum für Fahrräder, Pflanzen oder hohe Kartons im Fond.',
            ru: 'Поднимающиеся вверх задние подушки позволяют перевозить высокие грузы, растения или велосипед стоя.'
          }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [
            { k: 'maxPayload', v: '430 kg' },
            { k: 'roofLoad', v: '50 kg' }
          ],
          note: {
            en: 'Strong 430 kg payload for bulky cargo, though 50 kg roof limit and modest torque suit light trailers only.',
            de: 'Gute 430 kg Zuladung für Sperrgut; 50 kg Dachlast und kleines Drehmoment begrenzen schwere Lasten.',
            ru: 'Хорошая грузоподъёмность 430 кг, но крыша до 50 кг и скромный момент не рассчитаны на тяжёлые прицепы.'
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
            { k: 'kerbWeight', v: '1,071 kg' },
            {
              k: 'handlingChar',
              v: {
                en: 'Nimble Urban Steering · Noticeable Roll at Speed',
                de: 'Wendig in der Stadt · Seitenneigung bei Tempo',
                ru: 'Юркий в городе · Заметные крены на скорости'
              }
            },
            { k: 'tyreSizes', v: '175/65 R14 · 185/55 R15' }
          ],
          note: {
            en: 'Featherweight 1.07 t kerb weight makes city darts lively; tall body leans safely into fast bends.',
            de: 'Geringe 1,07 t Leergewicht sorgen für agiles Stadt-Handling; hoher Aufbau neigt sich in schnellen Kurven spürbar.',
            ru: 'Малый вес (~1 071 кг) делает машину живой в городе, но высокий кузов кренится в быстрых поворотах.'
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
        jazzGdMagicSpace: {
          en: 'You need maximum space in a tiny footprint: Flip-up rear seats and a 380 L boot swallow bulky cargo that stalls rivals.',
          de: 'Du brauchst maximalen Platz auf Mini-Grundfläche: Hochklappbare Sitze und 380 L Kofferraum schlucken Sperrgut mühelos.',
          ru: 'Тебе нужен максимум места при минимуме длины: Складные вверх сиденья и багажник 380 л вмещают крупный груз.'
        },
        jazzGdEuro4Urban: {
          en: 'You drive daily in city low-emission zones: Clean Euro 4 petrol status keeps urban access hassle-free and road tax tiny.',
          de: 'Du fährst täglich in Umweltzonen: Sauberer Euro-4-Benziner sichert freie Fahrt mit minimaler Kfz-Steuer.',
          ru: 'Ты ездишь по центру города: Бензиновый стандарт Euro 4 даёт свободный въезд в экозоны и минимальный налог.'
        },
        jazzGdBudgetParts: {
          en: 'You want rock-bottom running bills: 5.5–6.3 L/100km economy, timing chain durability, and cheap 14–15" tyres keep budgets light.',
          de: 'Du willst extrem niedrige Kosten: 5,5–6,3 L/100km, Steuerkette und günstige 14–15-Zoll-Reifen schonen dein Konto.',
          ru: 'Ты ищешь минимальные расходы: Расход 5,5–6,3 л/100 км, цепной привод ГРМ и недорогие шины R14–R15.'
        },
        jazzGdHighwayNoise: {
          en: 'You commute long autobahn distances: ~73 dB cabin noise at 130 km/h and modest 78–83 HP power feel strained uphill.',
          de: 'Du fährst täglich lange Autobahnstrecken: ~73 dB Geräuschpegel bei 130 km/h und 78–83 PS wirken bergauf angestrengt.',
          ru: 'Ты часто ездишь далеко по трассе: Шум ~73 дБ на 130 км/ч и мощность 78–83 л.с. утомляют на затяжных подъёмах.'
        },
        jazzGdRustWatch: {
          en: 'You want a zero-inspection winter beater: Older GD shells need careful checks on rear wheel arches, sills, and boot-well seals.',
          de: 'Du willst ein rostfreies Winterauto ohne Check: Ältere GD-Karosserien brauchen Kontrolle an Radläufen, Schwellern und Reserveradmulde.',
          ru: 'Ты не хочешь проверять кузов: Возрастные экземпляры требуют осмотра задних арок, порогов и ниши запаски.'
        },
        jazzGdPlushRide: {
          en: 'You expect plush executive ride comfort: Firm torsion-beam rear suspension and short seat cushions feel choppy over broken tarmac.',
          de: 'Du erwartest sänftenartigen Federungskomfort: Die straffe Hinterachse und kurze Sitzpolster reichen Querfugen trocken durch.',
          ru: 'Ты ждёшь мягкой плавности хода: Жёсткая задняя балка и короткие подушки заметно передают стыки асфальта.'
        }
      }
    },
    buyerFitGroups: {
      'idsi-petrol': {
        summary: {
          en: 'Unbeatable city-sized packaging with frugal, chain-driven reliability — just check rear-arch rust and roof-seam water leaks.',
          de: 'Unschlagbares Raumwunder im Kleinwagenformat mit sparsamem Ketten-Motor — nur Radlaufrost und Dachnaht-Dichtheit prüfen.',
          ru: 'Рекордная практичность в малом формате с экономичным цепным мотором — важно лишь проверить арки и герметичность багажника.'
        },
        ideal: ['jazzGdMagicSpace', 'globalSimpleNoTurbo', 'jazzGdEuro4Urban', 'jazzGdBudgetParts'],
        skip: ['jazzGdHighwayNoise', 'jazzGdRustWatch', 'jazzGdPlushRide']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Check Rear Wheel Arches, Sills & Spare-Wheel Well Moisture',
          strengths: [
            'Mechanical drivetrain regularly outlasts 250,000+ km with minimal chassis complexity.',
            'Torsion-beam rear axle uses just two main bushes and rarely fails alignment.'
          ],
          watchouts: [
            'Rear wheel-arch lips, outer sills, and inner fuel-filler pocket rust in salted winters.',
            'Cracked roof-rail seam sealer or rear tail-light gaskets leak rainwater into the spare-wheel well.'
          ],
          beforeYouBuy: [
            'Lift the boot carpet and inspect the spare-wheel well for standing water or rust stains.',
            'Run your hand inside both rear wheel-arch lips for bubbling paint or filler.',
            'Check front wishbone rear bushes and exhaust back-box brackets underneath.'
          ]
        },
        de: {
          headline: 'Radläufe hinten, Schweller & Reserveradmulde auf Feuchtigkeit prüfen',
          strengths: [
            'Die robuste Mechanik überlebt bei Pflege problemlos 250.000+ km ohne komplexe Achsen.',
            'Die simple Verbundlenker-Hinterachse besitzt kaum Verschleißteile.'
          ],
          watchouts: [
            'Hintere Radlaufkanten, Schwellerenden und Tankstutzenbereich rosten bei Streusalz-Einsatz.',
            'Poröse Dachnaht-Dichtmasse oder Rücklichtdichtungen lassen Regenwasser in die Reserveradmulde laufen.'
          ],
          beforeYouBuy: [
            'Kofferraummatte anheben und Reserveradmulde auf Feuchtigkeit oder Rostspuren prüfen.',
            'Mit den Fingern die Innenkanten beider hinterer Radläufe auf Blasen abtasten.',
            'Hintere Querlenkerbuchsen vorn und Auspuffhalterungen von unten begutachten.'
          ]
        },
        ru: {
          headline: 'Проверьте задние арки, пороги и нишу запаски на воду',
          strengths: [
            'Простая механика легко ходит 250 000+ км без дорогих ремонтов многорычажки.',
            'Задняя торсионная балка имеет минимум сайлентблоков и почти не сбивает развал.'
          ],
          watchouts: [
            'Кромки задних арок, пороги и зона лючка бензобака ржавеют от зимних реагентов.',
            'Трещины герметика водостоков крыши или прокладок фонарей пропускают воду в нишу запаски.'
          ],
          beforeYouBuy: [
            'Поднимите пол багажника и проверьте нишу запаски на влагу или следы ржавчины.',
            'Проведите рукой по внутренней кромке задних арок в поисках вздутий краски.',
            'Осмотрите задние сайлентблоки передних рычагов и крепления глушителя снизу.'
          ]
        }
      },
      transmissionDriveline: {
        en: {
          headline: 'Crisp 5-Speed Manual — Listen for Input-Shaft Bearing Whir',
          strengths: [
            'Light clutch pedal, solid single-mass flywheel (no DMF), and precise urban shift linkage.',
            'Inexpensive clutch kit replacements (~€400–€550) when finally worn.'
          ],
          watchouts: [
            '5-MT input-shaft bearing can whine in neutral with clutch released (quiets when pedal is pressed).',
            'Fresh Honda MTF-3 fluid every 80,000–100,000 km keeps synchros and bearings healthy.'
          ],
          beforeYouBuy: [
            'Idle in neutral with clutch released, then press the pedal to spot any bearing noise change.',
            'Shift smoothly into 1st and Reverse without notchiness or crunching.',
            'Check driveshaft CV boots for cracks or flung grease.'
          ]
        },
        de: {
          headline: 'Leichtgängiges 5-Gang-Getriebe — Eingangslager im Leerlauf anhören',
          strengths: [
            'Leichte Kupplung, robustes Einmassenschwungrad (kein ZMS) und präzise Schaltwege.',
            'Ein späterer Kupplungstausch bleibt mit ~400–550 € angenehm günstig.'
          ],
          watchouts: [
            'Das Getriebeeingangslager kann im Leerlauf surren (wird beim Treten der Kupplung leise).',
            'Frisches Honda-MTF-3-Getriebeöl alle 80.000–100.000 km schützt Lager und Synchronringe.'
          ],
          beforeYouBuy: [
            'Im Leerlauf bei gelöster Kupplung horchen, dann Pedal treten und auf Geräuschänderung achten.',
            '1. Gang und Rückwärtsgang im Stand sauber ohne Kratzen einlegen.',
            'Antriebswellen-Manschetten auf Risse oder Fettaustritt prüfen.'
          ]
        },
        ru: {
          headline: 'Лёгкая 5-ст. механика — слушайте подшипник первичного вала',
          strengths: [
            'Мягкое сцепление, надёжный одномассовый маховик (без ДММ) и чёткая кулиса.',
            'Замена комплекта сцепления при износе обходится недорого (~€400–550).'
          ],
          watchouts: [
            'Подшипник первичного вала может шуметь на холостых и затихать при выжиме сцепления.',
            'Свежее масло Honda MTF-3 раз в 80–100 тыс. км продлевает ресурс подшипников.'
          ],
          beforeYouBuy: [
            'На холостом ходу отпустите и выжмите сцепление, прислушиваясь к шуму коробки.',
            'Проверьте чёткость включения 1-й и задней передач без хруста.',
            'Осмотрите пыльники ШРУСов на трещины и следы смазки.'
          ]
        }
      }
    },
    dossierGroups: {
      'standard-chassis': ['buildQualityRust', 'transmissionDriveline']
    },

    sharedGearboxes: {
      '5-mt': {
        category: 'manual',
        label: { en: '5-Speed Manual', de: '5-Gang-Schaltgetriebe', ru: '5-ст. Механика' },
        shortLabel: { en: '5-MT', de: '5-Gang', ru: '5-МКПП' },
        subLabel: { en: 'Honda S20 · 5-Speed Manual', de: 'Honda S20 · 5-Gang-Schaltgetriebe', ru: 'Honda S20 · 5-ст. механика' },
        specOverrides: { gearbox: '@manual5', clutchDmf: '@singleClutch' }
      },
      'cvt-7': {
        category: 'automatic',
        label: { en: 'CVT-7 Automatic', de: 'CVT-7 Automatik', ru: 'Вариатор CVT-7' },
        shortLabel: { en: 'CVT-7', de: 'CVT-7', ru: 'CVT-7' },
        subLabel: { en: 'Honda SWRA · Steel-Belt CVT', de: 'Honda SWRA · Schubgliederband-CVT', ru: 'Honda SWRA · Клиноременный вариатор' },
        specOverrides: { gearbox: '@cvt', clutchDmf: '@noClutch' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: '@gbCvtHonda',
            clutchDmf: {
              specs: [
                { k: 'clutchType', v: { en: 'Wet Multi-Plate Start Clutch', de: 'Nasse Anfahrkupplung', ru: 'Мокрая стартовая муфта' } },
                { k: 'flywheel', v: { en: 'Flexplate (✕ No DMF)', de: 'Mitnehmerscheibe (✕ Kein ZMS)', ru: 'Ведущий диск (✕ Без ДММ)' } },
                { k: 'lifespan', v: { en: '180,000+ km with 40k km HMMF changes', de: '180.000+ km bei 40.000-km-HMMF-Wechsel', ru: '180 000+ км при замене HMMF раз в 40 тыс. км' } }
              ],
              note: {
                en: 'Judder on pull-away signals overdue Honda HMMF fluid or worn start clutch.',
                de: 'Ruckeln beim Anfahren weist auf überfälliges Honda-HMMF-Öl oder verschlissene Anfahrkupplung hin.',
                ru: 'Вибрация при трогании указывает на старое масло HMMF или износ стартовой муфты.'
              }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 6.8,
            badges: {
              en: ['Smooth City CVT', '40k km Fluid Strict'],
              de: ['Sanfte Stadt-CVT', '40-Tkm-Ölwechsel'],
              ru: ['Плавный вариатор', 'Масло раз в 40 тыс.']
            }
          }
        },
        dossier: {
          en: {
            headline: 'Smooth City CVT-7 — Demands Strict 40,000 km Honda HMMF Fluid',
            strengths: [
              'Effortless stop-and-go driving with steering-wheel 7-speed simulated paddle mode.',
              'Lasts well when serviced strictly with genuine Honda HMMF / CVTF fluid.'
            ],
            watchouts: [
              'Start-clutch shudder when pulling away from standstill if fluid intervals were skipped.',
              'Higher real-world fuel use (~0.4 L/100km) and softer acceleration than the 5-MT.'
            ],
            beforeYouBuy: [
              'Creep slowly forward from a stop without throttle and feel for any judder or vibration.',
              'Test both Drive and Reverse engagement when fully warmed up.',
              'Check invoices specifically for Honda HMMF / CVTF fluid changes.'
            ]
          },
          de: {
            headline: 'Komfortable Stadt-CVT — Braucht strikt alle 40.000 km Honda-HMMF-Öl',
            strengths: [
              'Sehr angenehmes Fahren im Stadtverkehr inklusive 7-Stufen-Schaltpaddles am Lenkrad.',
              'Bei konsequentem Original-Honda-HMMF-Wechsel langlebiger als ihr Ruf.'
            ],
            watchouts: [
              'Rupfen/Ruckeln beim Anfahren aus dem Stand deutet auf versäumten Ölwechsel oder Anfahrkupplung hin.',
              'Verbraucht im Alltag rund 0,4 L/100km mehr und beschleunigt zäher als der Handschalter.'
            ],
            beforeYouBuy: [
              'Aus dem Stand ganz sanft anrollen und auf Ruckeln oder Brummen der Anfahrkupplung achten.',
              'Im warmen Zustand zügiges Einlegen von D und R ohne Schläge prüfen.',
              'Rechnungen gezielt auf regelmäßige Honda-HMMF-/CVTF-Ölwechsel kontrollieren.'
            ]
          },
          ru: {
            headline: 'Плавный городской вариатор — строгая замена Honda HMMF каждые 40 тыс. км',
            strengths: [
              'Комфортная езда в пробках без толчков и режим 7 виртуальных передач на руле.',
              'Служит долго при регулярном обновлении оригинальной жидкости Honda HMMF.'
            ],
            watchouts: [
              'Вибрация при трогании с места говорит о просроченной замене масла или износе стартовой муфты.',
              'Расход примерно на 0,4 л/100 км выше, а разгон спокойнее, чем с механикой.'
            ],
            beforeYouBuy: [
              'Плавно троньтесь с места без сильного газа и проверьте отсутствие дрожи.',
              'На прогретом авто проверьте быстрое и мягкое включение D и R.',
              'Ищите в заказ-нарядах регулярную замену именно Honda HMMF / CVTF.'
            ]
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '40,000 km / 2–3 yrs', de: '40.000 km / 2–3 Jahre', ru: '40 000 км / 2–3 года' },
              action: { en: 'Honda HMMF / CVTF drain & fill (crucial for start clutch)', de: 'Honda HMMF / CVTF-Getriebeölwechsel (gegen Anfahrrupfen)', ru: 'Частичная замена масла Honda HMMF / CVTF' },
              cost: '€120–€180'
            }
          ],
          critical: [
            {
              when: { en: '140,000–200,000 km', de: '140.000–200.000 km', ru: '140–200 тыс. км' },
              action: { en: 'CVT start-clutch pack & valve body refresh', de: 'CVT-Anfahrkupplung & Schaltschieber überholen', ru: 'Замена стартового пакета и чистка гидроблока CVT' },
              cost: '€450–€850',
              risk: { en: 'Severe launch judder or loss of forward creep', de: 'Starkes Anfahrruckeln oder fehlender Vortrieb', ru: 'Сильная вибрация на старте или пробуксовка' },
              damage: '€1,400–€2,200'
            }
          ]
        }
      }
    },

    engines: [
      {
        id: '1.2-idsi',
        defaultGearboxId: '5-mt',
        gearboxes: [{ id: '5-mt', isDefault: true }],
        buyerFitGroup: 'idsi-petrol',
        dossierGroup: 'standard-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 78,
        drivetrain: 'FWD',
        engineBadge: '1.2L i-DSI • 78 HP',
        engineSubLabel: {
          en: 'L12A1 8v i-DSI (03/2002–10/2008) • 5-MT • 110 Nm',
          de: 'L12A1 8v i-DSI (03/2002–10/2008) • 5-Gang • 110 Nm',
          ru: 'L12A1 8v i-DSI (03/2002–10/2008) • 5-МКПП • 110 Н·м'
        },
        originalMsrp: { en: '€13,590 New', de: '13.590 € Neu', ru: '€13 590 новый' },
        estUsedPrice: '€2,600',
        perkLabel: {
          en: 'Ultra-Frugal City Chain Motor • Lowest Tax',
          de: 'Sparsamer Ketten-Citymotor • Minimale Kosten',
          ru: 'Сверхэкономичный цепной мотор • Минимум затрат'
        },
        remarkablePositives: {
          en: [
            'Bullet-proof timing-chain L12A1 block built for 250k+ km',
            'Nimble 9.8 m turning circle and effortless city parking',
            'Class-leading 380 L boot with flip-up Magic Seats',
            'Upright seating and tall airy glasshouse visibility',
            'Real-world 5.3–6.1 L/100km with rock-bottom insurance'
          ],
          de: [
            'Unverwüstlicher Steuerketten-L12A1-Motor für 250.000+ km',
            'Winziger 9,8 m Wendekreis für jede Innenstadtlücke',
            'Klassenbester 380-L-Kofferraum mit hochklappbaren Sitzen',
            'Hohe Sitzposition und überragende Rundumsicht',
            'Sparsame 5,3–6,1 L/100km bei winziger Steuer & Versicherung'
          ],
          ru: [
            'Неубиваемый цепной мотор L12A1 с ресурсом 250 000+ км',
            'Юркий разворот 9,8 м и лёгкая городская парковка',
            'Огромный багажник 380 л и складные вверх сиденья',
            'Высокая посадка и отличная обзорность вокруг',
            'Реальный расход 5,3–6,1 л/100 км и копеечный налог'
          ]
        },
        notableNegatives: {
          en: [
            'Rear wheel-arch rust and boot-well water leaks on old shells',
            'Slow 13.7s 0–100 km/h sprint strains on autobahn merges',
            'Noticeable ~73 dB wind and tyre noise above 120 km/h',
            'Firm torsion-beam rear axle thumps over potholes',
            '8 spark plugs and rear-bank coils add minor tune-up cost'
          ],
          de: [
            'Rost an hinteren Radläufen und Feuchtigkeit in der Reserveradmulde',
            'Zähe 13,7s auf 100 km/h erfordern Geduld beim Überholen',
            'Deutliche ~73 dB Wind- & Abrollgeräusche ab 120 km/h',
            'Straffe Hinterachse poltert trocken über Schlaglöcher',
            '8 Zündkerzen und hintere Zündspulen erhöhen Wartungsaufwand leicht'
          ],
          ru: [
            'Коррозия задних арок и течь воды в нишу запаски с возрастом',
            'Разгон 13,7 с требует запаса дистанции при обгонах на трассе',
            'Заметный шум ветра и шин (~73 дБ) быстрее 120 км/ч',
            'Жёсткая задняя балка чувствительно проходит ямы',
            '8 свечей зажигания и задние катушки чуть усложняют ТО'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.2L I4 i-DSI Dual-Spark',
            de: '1.2L Reihenvierzylinder i-DSI Sauger',
            ru: '1.2L R4 i-DSI Атмосферный'
          },
          forcedInduction: '@na',
          injection: '@port',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '1,000 kg',
          sprint0100: '13.7 s',
          topSpeed: '170 km/h',
          peakTorque: '110 Nm @ 2,800 rpm',
          passingPunch: {
            en: 'Willing Below 80 · Slow Above 100 km/h',
            de: 'Munter bis 80 · Zäh ab 100 km/h',
            ru: 'Бодрый до 80 · Спокойный после 100 км/ч'
          },
          realWorldFuel: '5.3–6.1 L/100km',
          tankRange: '42 L (~735 km)',
          euroNorm: 'Euro 4',
          taxInsurance: '@tierVeryLow',
          timingDrive: '@chain',
          serviceWear: '@tierVeryLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.6,
            badges: {
              en: ['Chain i-DSI Block', '250k+ km Proven'],
              de: ['Ketten-i-DSI-Motor', '250.000+ km bewährt'],
              ru: ['Цепной мотор i-DSI', 'Ресурс 250 000+ км']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.2L L12A1 Inline-4 SOHC 8v (Dual-Spark i-DSI)',
                      de: '1.2L L12A1 Reihenvierzylinder 8V (Doppelzündung)',
                      ru: '1.2L L12A1 рядный 4-цил. 8V (i-DSI, 8 свечей)'
                    }
                  },
                  { k: 'displacement', v: '1,246 cc' },
                  {
                    k: 'output',
                    v: { en: '57 kW (78 HP)', de: '57 kW (78 PS)', ru: '57 кВт (78 л.с.)' }
                  }
                ],
                note: {
                  en: 'Dual-plug sequential ignition burns lean mixtures cleanly at low revs with a lifetime timing chain.',
                  de: 'Doppelzündung verbrennt im niedrigen Drehzahlbereich extrem effizient und nutzt eine langlebige Steuerkette.',
                  ru: 'Две свечи на цилиндр обеспечивают экономичное сгорание на низах и сочетаются с вечной цепью ГРМ.'
                }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Frugal Dual-Spark Chain Engine — Watch Rear Coils & EGR',
                strengths: [
                  'Simple port injection and timing chain regularly exceed 250,000–300,000 km.',
                  'No turbocharger, dual-mass flywheel, or high-pressure direct-injection pumps.'
                ],
                watchouts: [
                  'Rear-row ignition coils suffer heat stress and cause low-rev hesitation under load.',
                  'EGR plate passages clog over 120,000 km, causing slight stumbling at steady throttle.'
                ],
                beforeYouBuy: [
                  'Accelerate firmly in 3rd gear from 1,500 rpm and feel for any misfire or stumble.',
                  'Check if valve clearance and all 8 spark plugs were serviced within 40,000–60,000 km.',
                  'Inspect oil filler cap and sump seam for clean oil and dry gaskets.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil service & first valve-lash check', cost: '€150–€220', ifIgnored: 'Noisy valvetrain', damageCost: '€350+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Replace all 8 spark plugs & clean EGR plate', cost: '€160–€240', ifIgnored: 'Misfires & coil overload', damageCost: '€450–€750' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Coolant flush, serpentine belt & gearbox MTF-3 oil', cost: '€180–€270', ifIgnored: 'Belt snap or stiff shifts', damageCost: '€700–€1,300' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Rear-bank ignition coils & 5-MT input bearing check', cost: '€260–€480', ifIgnored: 'Chronic misfire & gearbox whine', damageCost: '€900+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Clutch kit, front wishbone bushes & exhaust back-box', cost: '€520–€780', ifIgnored: 'Clutch slip & inspection failure', damageCost: '€950+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Rear wheel-arch rust treatment & suspension dampers', cost: '€600–€1,100', ifIgnored: 'Structural sill/arch corrosion', damageCost: '€1,800+' }
                ]
              },
              de: {
                headline: 'Sparsamer Doppelzündungs-Kettenmotor — Spulen & AGR beachten',
                strengths: [
                  'Robuste Saugrohreinspritzung und Steuerkette schaffen regelmäßig 250.000–300.000 km.',
                  'Kein Turbolader, kein Zweimassenschwungrad und keine teuren Hochdruckpumpen.'
                ],
                watchouts: [
                  'Hintere Zündspulen leiden unter Stauhitze und führen zu Ruckeln beim Beschleunigen.',
                  'AGR-Kanäle setzen sich ab ca. 120.000 km zu und erzeugen leichtes Teillastruckeln.'
                ],
                beforeYouBuy: [
                  'Im 3. Gang ab 1.500 U/min kräftig durchbeschleunigen und auf Aussetzer achten.',
                  'Prüfen, ob Ventilspiel und alle 8 Zündkerzen regelmäßig gewartet wurden.',
                  'Öleinfülldeckel und Ölwanne auf sauberes Öl und trockene Dichtungen kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel & erste Ventilspiel-Kontrolle', cost: '150–220 €', ifIgnored: 'Klappernde Ventile', damageCost: '350 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Alle 8 Zündkerzen tauschen & AGR-Platte reinigen', cost: '160–240 €', ifIgnored: 'Aussetzer & Spulenschaden', damageCost: '450–750 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Kühlmittel, Keilrippenriemen & MTF-3-Getriebeöl', cost: '180–270 €', ifIgnored: 'Riemenriss oder hakelige Gänge', damageCost: '700–1.300 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Hintere Zündspulen & Getriebeeingangslager prüfen', cost: '260–480 €', ifIgnored: 'Dauerruckeln & Getriebesurren', damageCost: '900 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Kupplung, Querlenkerlager & Endschalldämpfer', cost: '520–780 €', ifIgnored: 'Kupplungsrutschen & HU-Mangel', damageCost: '950 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Radlauf-Rostschutz hinten & Stoßdämpfer erneuern', cost: '600–1.100 €', ifIgnored: 'Schwellerschaden durch Rost', damageCost: '1.800 €+' }
                ]
              },
              ru: {
                headline: 'Экономичный цепной мотор — следите за задними катушками и EGR',
                strengths: [
                  'Простой распределённый впрыск и цепь ГРМ спокойно ходят 250–300 тыс. км.',
                  'Нет турбины, двухмассового маховика и дорогого прямого впрыска.'
                ],
                watchouts: [
                  'Катушки заднего ряда страдают от жары и вызывают подёргивания под нагрузкой.',
                  'Каналы клапана EGR закоксовываются к 120 тыс. км, вызывая рывки на малом газу.'
                ],
                beforeYouBuy: [
                  'Ускорьтесь с 1 500 об/мин на 3-й передаче, проверяя отсутствие провалов.',
                  'Уточните, когда менялись все 8 свечей и регулировались клапаны.',
                  'Осмотрите маслозаливную горловину и стык поддона на сухость и чистоту.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное ТО и проверка зазоров клапанов', cost: '€150–220', ifIgnored: 'Стук клапанов', damageCost: '€350+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Замена 8 свечей зажигания и чистка плиты EGR', cost: '€160–240', ifIgnored: 'Пропуски и выход катушек', damageCost: '€450–750' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Антифриз, приводной ремень и масло МКПП MTF-3', cost: '€180–270', ifIgnored: 'Обрыв ремня или тугие передачи', damageCost: '€700–1 300' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Задние катушки зажигания и подшипник вала МКПП', cost: '€260–480', ifIgnored: 'Хронические провалы и гул КПП', damageCost: '€900+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Сцепление, сайлентблоки рычагов и глушитель', cost: '€520–780', ifIgnored: 'Пробуксовка и провал ТО', damageCost: '€950+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Антикор задних арок и замена амортизаторов', cost: '€600–1 100', ifIgnored: 'Сквозная коррозия порогов', damageCost: '€1 800+' }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 7.4,
            badges: { en: ['Light 5-MT', 'Check Input Bearing'], de: ['Leichte 5-Gang', 'Lager anhören'], ru: ['Лёгкая 5-МКПП', 'Слушать подшипник'] }
          },
          buildQualityRust: {
            score: 5.8,
            badges: { en: ['Watch Rear Arches', 'Check Boot Leaks'], de: ['Radläufe prüfen', 'Mulde trocken?'], ru: ['Проверять арки', 'Вода в запаске'] }
          },
          electronicsReliability: {
            score: 8.6,
            badges: { en: ['Simple CAN-Bus', 'EPS Steering'], de: ['Schlichte Elektrik', 'EPS-Lenkung'], ru: ['Простая электрика', 'Надёжный ЭУР'] }
          },
          rideNoiseComfort: {
            score: 5.5,
            badges: { en: ['Firm City Ride', '~73 dB @ 130'], de: ['Straff in Stadt', '~73 dB bei 130'], ru: ['Жёсткий в городе', '~73 дБ на 130'] }
          },
          interiorQualityFeatures: {
            score: 6.1,
            badges: { en: ['Durable Plastics', 'Dual Glovebox'], de: ['Robuste Stoffe', 'Viele Ablagen'], ru: ['Крепкий пластик', 'Много ниш'] }
          },
          visibilityManeuverability: {
            score: 9.2,
            badges: { en: ['9.8m Turning', 'Airy Sightlines'], de: ['9,8m Wendekreis', 'Top Rundumsicht'], ru: ['Разворот 9,8м', 'Отличный обзор'] }
          },
          safetyProtection: {
            score: 6.4,
            badges: { en: ['4★ Euro NCAP', 'Opt. VSA/ESP'], de: ['4★ Euro NCAP', 'VSA/ESP selten'], ru: ['4★ Euro NCAP', 'ESP опционально'] }
          },
          passengerSpaceErgonomics: {
            score: 7.9,
            badges: { en: ['Tall Headroom', 'Flat Rear Floor'], de: ['Viel Kopffreiheit', 'Flacher Boden'], ru: ['Высокий потолок', 'Ровный пол'] }
          },
          interiorBootSpace: {
            score: 6.6,
            badges: { en: ['380L / 1,323L', 'Flip-Up Seats'], de: ['380L / 1.323L', 'Klapp-Sitze'], ru: ['380 л / 1 323 л', 'Сиденья вверх'] }
          },
          payloadTowing: {
            score: 5.7,
            badges: { en: ['430 kg Payload', '1,000 kg Braked'], de: ['430 kg Zuladung', '1.000 kg Zuglast'], ru: ['Нагрузка 430 кг', 'Прицеп 1 000 кг'] }
          },
          accelerationOvertaking: {
            score: 3.4,
            badges: { en: ['13.7s 0–100 km/h', '170 km/h Top'], de: ['13,7s 0–100 km/h', '170 km/h Spitze'], ru: ['13,7с до 100 км/ч', 'Макс. 170 км/ч'] }
          },
          midRangeTorquePassing: {
            score: 4.1,
            badges: { en: ['110 Nm @ 2,800', 'City-Focused'], de: ['110 Nm @ 2.800', 'Stadt-Abstimmung'], ru: ['110 Н·м @ 2 800', 'Для города'] }
          },
          handlingAgility: {
            score: 6.5,
            badges: { en: ['1,071 kg Nimble', 'Upright Roll'], de: ['1.071 kg wendig', 'Seitenneigung'], ru: ['Лёгкий 1 071 кг', 'Крены в виражах'] }
          },
          brakingPerformance: {
            score: 5.5,
            badges: { en: ['4× Discs', '~39.5m Stop'], de: ['4× Scheiben', '~39,5m Bremsweg'], ru: ['4× диски', '~39,5м торможение'] }
          },
          efficiencyFuel: {
            score: 7.9,
            badges: { en: ['5.3–6.1 L/100km', '42L (~735 km)'], de: ['5,3–6,1 L/100km', '42L (~735 km)'], ru: ['5,3–6,1 л/100 км', '42 л (~735 км)'] }
          },
          taxInsuranceNorm: {
            score: 8.8,
            badges: { en: ['Euro 4 Petrol', 'Tiny Road Tax'], de: ['Euro 4 Benziner', 'Mini-Steuer'], ru: ['Euro 4 Бензин', 'Минимальный налог'] }
          },
          maintenanceRepairCosts: {
            score: 8.7,
            badges: { en: ['Cheap 14–15" Tyres', 'Simple Chain DIY'], de: ['Günstige 14–15"', 'Simpler Service'], ru: ['Дешёвые шины R14', 'Простое ТО'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '40,000–80,000 km', de: '40.000–80.000 km', ru: '40–80 тыс. км' },
                  action: { en: '8× i-DSI spark plugs & mechanical valve-lash adjustment', de: '8× i-DSI-Zündkerzen & Ventilspiel einstellen', ru: 'Замена 8 свечей i-DSI и регулировка клапанов' },
                  cost: '€160–€240'
                },
                {
                  when: { en: '80,000–100,000 km', de: '80.000–100.000 km', ru: '80–100 тыс. км' },
                  action: { en: 'Honda MTF-3 gearbox oil & engine coolant flush', de: 'Honda MTF-3-Getriebeöl & Kühlmittel wechseln', ru: 'Замена масла МКПП Honda MTF-3 и антифриза' },
                  cost: '€140–€210'
                }
              ],
              critical: [
                {
                  when: { en: '120,000–160,000 km', de: '120.000–160.000 km', ru: '120–160 тыс. км' },
                  action: { en: 'Rear-bank ignition coils & EGR plate decarbonizing', de: 'Hintere Zündspulen & AGR-Platte reinigen', ru: 'Замена задних катушек и чистка плиты EGR' },
                  cost: '€240–€420',
                  risk: { en: 'Low-rev stumble and catalytic converter overheating', de: 'Ruckeln bei Teillast & Kat-Belastung', ru: 'Рывки под нагрузкой и перегрев катализатора' },
                  damage: '€750–€1,200'
                },
                {
                  when: { en: '130,000–180,000 km', de: '130.000–180.000 km', ru: '130–180 тыс. км' },
                  action: { en: '5-MT input-shaft bearing kit (if whining in neutral)', de: '5-Gang-Eingangslager erneuern (bei Surren)', ru: 'Замена подшипника первичного вала 5-МКПП' },
                  cost: '€380–€620',
                  risk: { en: 'Bearing seizure damaging gearbox casing', de: 'Lagerschaden mit Folgeschaden am Getriebe', ru: 'Разрушение подшипника и износ валов КПП' },
                  damage: '€1,100–€1,600'
                },
                {
                  when: { en: '12–18+ yrs', de: '12–18+ Jahre', ru: '12–18+ лет' },
                  action: { en: 'Rear wheel-arch rust repair & roof-rail seam resealing', de: 'Radlauf-Entrostung hinten & Dachnaht abdichten', ru: 'Ремонт задних арок и герметизация швов крыши' },
                  cost: '€300–€750',
                  risk: { en: 'Structural sill rot & standing water in boot well', de: 'Durchrostung & Wasser in der Reserveradmulde', ru: 'Сквозная коррозия и вода в багажнике' },
                  damage: '€1,200+'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.0,
            badges: { en: ['Strong Budget Demand', 'Bottomed Value'], de: ['Sehr gefragt', 'Kaum Wertverlust'], ru: ['Высокий спрос', 'Цена на дне'] }
          }
        }
      },
      {
        id: '1.4-idsi',
        defaultGearboxId: '5-mt',
        gearboxes: [
          { id: '5-mt', isDefault: true },
          {
            id: 'cvt-7',
            estUsedPrice: '€3,400',
            specOverrides: {
              sprint0100: '14.1 s',
              topSpeed: '160 km/h',
              towingBraked: '800 kg',
              realWorldFuel: '5.9–6.7 L/100km',
              tankRange: '42 L (~665 km)'
            },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 2.8,
                badges: {
                  en: ['14.1s 0–100 km/h', '160 km/h Top'],
                  de: ['14,1s 0–100 km/h', '160 km/h Spitze'],
                  ru: ['14,1с до 100 км/ч', 'Макс. 160 км/ч']
                }
              },
              efficiencyFuel: {
                score: 7.3,
                badges: {
                  en: ['5.9–6.7 L/100km', '42L (~665 km)'],
                  de: ['5,9–6,7 L/100km', '42L (~665 km)'],
                  ru: ['5,9–6,7 л/100 км', '42 л (~665 км)']
                }
              }
            }
          }
        ],
        buyerFitGroup: 'idsi-petrol',
        dossierGroup: 'standard-chassis',
        isDefault: true,
        fuelType: 'petrol',
        hp: 83,
        drivetrain: 'FWD',
        engineBadge: '1.4L i-DSI • 83 HP',
        engineSubLabel: {
          en: 'L13A1 8v i-DSI (03/2002–10/2008) • 5-MT / CVT-7 • 119 Nm',
          de: 'L13A1 8v i-DSI (03/2002–10/2008) • 5-Gang / CVT-7 • 119 Nm',
          ru: 'L13A1 8v i-DSI (03/2002–10/2008) • 5-МКПП / CVT-7 • 119 Н·м'
        },
        originalMsrp: { en: '€15,490 New', de: '15.490 € Neu', ru: '€15 490 новый' },
        estUsedPrice: '€3,100',
        perkLabel: {
          en: 'Sweet-Spot Lineup • More Low-Rev Torque',
          de: 'Bester Allrounder • Mehr Drehmoment',
          ru: 'Оптимальный выбор • Больше тяги на низах'
        },
        remarkablePositives: {
          en: [
            'Proven chain-driven L13A1 block built for 250k+ km',
            'Slightly punchier 119 Nm pull in daily city traffic',
            'Class-leading 380 L boot with flip-up Magic Seats',
            '9.8 m turning circle and panoramic city visibility',
            '5.5–6.3 L/100km economy with tiny tax and insurance'
          ],
          de: [
            'Bewährter Steuerketten-L13A1-Motor für 250.000+ km',
            'Spürbar kräftigere 119 Nm im täglichen Stadtverkehr',
            'Klassenbester 380-L-Kofferraum mit hochklappbaren Sitzen',
            '9,8 m Wendekreis und vorbildliche Rundumsicht',
            '5,5–6,3 L/100km Verbrauch bei minimalen Fixkosten'
          ],
          ru: [
            'Надёжный цепной мотор L13A1 с ресурсом 250 000+ км',
            'Более уверенная тяга 119 Н·м в городском потоке',
            'Багажник 380 л и складные вверх сиденья',
            'Разворот 9,8 м и отличная обзорность вокруг',
            'Расход 5,5–6,3 л/100 км при минимальных налогах'
          ]
        },
        notableNegatives: {
          en: [
            'Rear wheel-arch rust and roof-seam boot leaks on old cars',
            'Modest 12.9s sprint still needs downshifts on highways',
            'Noticeable ~73 dB wind and road noise at 130 km/h',
            'Firm torsion-beam rear axle over rough urban tarmac',
            'Optional CVT-7 demands strict 40,000 km HMMF fluid'
          ],
          de: [
            'Radlaufrost hinten und Dachnaht-Lecks bei älteren Wagen',
            'Gemütliche 12,9s auf 100 km/h verlangen Drehzahl auf der Bahn',
            'Hörbare ~73 dB Wind- & Abrollgeräusche bei 130 km/h',
            'Straffe Hinterachse poltert über rauen Stadtasphalt',
            'Optionale CVT-7-Automatik braucht strikte 40-Tkm-Ölwechsel'
          ],
          ru: [
            'Коррозия задних арок и течь швов крыши в багажник',
            'Разгон 12,9 с всё равно требует пониженных передач на трассе',
            'Заметный шум ветра и дороги (~73 дБ) на 130 км/ч',
            'Жёсткая задняя балка на разбитых городских дорогах',
            'Вариатор CVT-7 требует строгой замены HMMF каждые 40 тыс. км'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.4L I4 i-DSI Dual-Spark',
            de: '1.4L Reihenvierzylinder i-DSI Sauger',
            ru: '1.4L R4 i-DSI Атмосферный'
          },
          forcedInduction: '@na',
          injection: '@port',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '1,000 kg',
          sprint0100: '12.9 s',
          topSpeed: '170 km/h',
          peakTorque: '119 Nm @ 2,800 rpm',
          passingPunch: {
            en: 'Adequate in Town · Downshifts on Motorway',
            de: 'Flott in der Stadt · Auf der Bahn schalten',
            ru: 'Достаточный в городе · На трассе крутить'
          },
          realWorldFuel: '5.5–6.3 L/100km',
          tankRange: '42 L (~710 km)',
          euroNorm: 'Euro 4',
          taxInsurance: '@tierVeryLow',
          timingDrive: '@chain',
          serviceWear: '@tierVeryLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.6,
            badges: {
              en: ['Chain i-DSI Block', '250k+ km Proven'],
              de: ['Ketten-i-DSI-Motor', '250.000+ km bewährt'],
              ru: ['Цепной мотор i-DSI', 'Ресурс 250 000+ км']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.4L L13A1 Inline-4 SOHC 8v (Dual-Spark i-DSI)',
                      de: '1.4L L13A1 Reihenvierzylinder 8V (Doppelzündung)',
                      ru: '1.4L L13A1 рядный 4-цил. 8V (i-DSI, 8 свечей)'
                    }
                  },
                  { k: 'displacement', v: '1,339 cc' },
                  {
                    k: 'output',
                    v: { en: '61 kW (83 HP)', de: '61 kW (83 PS)', ru: '61 кВт (83 л.с.)' }
                  }
                ],
                note: {
                  en: 'Best-selling European GD engine: long-stroke 1,339 cc block pairs peak torque at just 2,800 rpm with a lifetime timing chain.',
                  de: 'Meistverkaufter GD-Motor: Langhuber mit vollem Drehmoment schon bei 2.800 U/min und robuster Steuerkette.',
                  ru: 'Самый популярный мотор серии GD: длинноходный блок 1 339 см³ выдаёт пик тяги уже на 2 800 об/мин и оснащён цепью ГРМ.'
                }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Sweet-Spot Chain Engine — Watch Rear Coils & EGR Plate',
                strengths: [
                  'Peak 119 Nm at 2,800 rpm makes urban driving noticeably calmer than the 1.2.',
                  'Simple port injection and timing chain regularly reach 250,000–300,000 km.'
                ],
                watchouts: [
                  'Rear-row ignition coils age from exhaust heat and cause slight hesitation under load.',
                  'Clogged EGR plate passages past 120,000 km trigger light surging at cruise.'
                ],
                beforeYouBuy: [
                  'Pull cleanly from 1,500 rpm in 3rd gear to confirm smooth ignition without stutter.',
                  'Check records for 8-spark-plug and valve-clearance maintenance.',
                  'Inspect oil filler cap and sump gasket for dry, clean maintenance.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil service & first valve-lash check', cost: '€150–€220', ifIgnored: 'Noisy valvetrain', damageCost: '€350+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Replace all 8 spark plugs & clean EGR plate', cost: '€160–€240', ifIgnored: 'Misfires & coil overload', damageCost: '€450–€750' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Coolant flush, belt & gearbox oil (MTF-3 / HMMF)', cost: '€180–€280', ifIgnored: 'Belt snap or transmission wear', damageCost: '€800–€1,500' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Rear-bank ignition coils & input bearing / CVT check', cost: '€260–€500', ifIgnored: 'Chronic misfire or gearbox whine', damageCost: '€950+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Clutch kit, front wishbone bushes & exhaust back-box', cost: '€520–€780', ifIgnored: 'Clutch slip & inspection failure', damageCost: '€950+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Rear wheel-arch rust treatment & suspension dampers', cost: '€600–€1,100', ifIgnored: 'Structural sill/arch corrosion', damageCost: '€1,800+' }
                ]
              },
              de: {
                headline: 'Bester Kettenmotor der Baureihe — Spulen & AGR beachten',
                strengths: [
                  '119 Nm bereits bei 2.800 U/min machen Stadt- und Landstraßenfahrten entspannter als im 1.2.',
                  'Saugrohreinspritzung und Steuerkette erreichen bei Pflege 250.000–300.000 km.'
                ],
                watchouts: [
                  'Hintere Zündspulen altern durch Hitzestau und verursachen leichtes Ruckeln beim Gasgeben.',
                  'Verkokte AGR-Kanäle ab ca. 120.000 km führen zu sanftem Konstantfahrruckeln.'
                ],
                beforeYouBuy: [
                  'Im 3. Gang ab 1.500 U/min sauber herausbeschleunigen und auf Zündaussetzer prüfen.',
                  'Nachweise für 8-fach-Zündkerzenwechsel und Ventilspiel-Kontrolle sichten.',
                  'Öleinfüllstutzen und Ölwanne auf sauberes Öl und trockene Dichtflächen prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel & erste Ventilspiel-Kontrolle', cost: '150–220 €', ifIgnored: 'Klappernde Ventile', damageCost: '350 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Alle 8 Zündkerzen tauschen & AGR-Platte reinigen', cost: '160–240 €', ifIgnored: 'Aussetzer & Spulenschaden', damageCost: '450–750 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Kühlmittel, Riemen & Getriebeöl (MTF-3 / HMMF)', cost: '180–280 €', ifIgnored: 'Riemenriss oder Getriebeverschleiß', damageCost: '800–1.500 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Hintere Zündspulen & Getriebelager / CVT prüfen', cost: '260–500 €', ifIgnored: 'Dauerruckeln oder Getriebegeräusche', damageCost: '950 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Kupplung, Querlenkerlager & Endschalldämpfer', cost: '520–780 €', ifIgnored: 'Kupplungsrutschen & HU-Mangel', damageCost: '950 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Radlauf-Rostschutz hinten & Stoßdämpfer erneuern', cost: '600–1.100 €', ifIgnored: 'Schwellerschaden durch Rost', damageCost: '1.800 €+' }
                ]
              },
              ru: {
                headline: 'Оптимальный цепной мотор — следите за катушками и EGR',
                strengths: [
                  'Тяга 119 Н·м уже при 2 800 об/мин делает городскую езду заметно увереннее, чем на 1.2.',
                  'Простой впрыск и цепь ГРМ спокойно выхаживают 250–300 тыс. км.'
                ],
                watchouts: [
                  'Задние катушки зажигания стареют от нагрева и вызывают рывки при разгоне.',
                  'Забитые каналы плиты EGR после 120 тыс. км дают лёгкие подёргивания на ровном ходу.'
                ],
                beforeYouBuy: [
                  'Плавно ускорьтесь с 1 500 об/мин на 3-й передаче, проверяя ровность тяги.',
                  'Проверьте отметки о замене всех 8 свечей и регулировке зазоров клапанов.',
                  'Осмотрите горловину и поддон двигателя на чистоту масла и отсутствие течей.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное ТО и проверка зазоров клапанов', cost: '€150–220', ifIgnored: 'Стук клапанов', damageCost: '€350+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Замена 8 свечей зажигания и чистка плиты EGR', cost: '€160–240', ifIgnored: 'Пропуски и выход катушек', damageCost: '€450–750' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Антифриз, ремень и масло КПП (MTF-3 / HMMF)', cost: '€180–280', ifIgnored: 'Обрыв ремня или износ КПП', damageCost: '€800–1 500' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Задние катушки зажигания и ревизия КПП / CVT', cost: '€260–500', ifIgnored: 'Провалы тяги или шум трансмиссии', damageCost: '€950+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Сцепление, сайлентблоки рычагов и глушитель', cost: '€520–780', ifIgnored: 'Пробуксовка и провал ТО', damageCost: '€950+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Антикор задних арок и замена амортизаторов', cost: '€600–1 100', ifIgnored: 'Сквозная коррозия порогов', damageCost: '€1 800+' }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 7.4,
            badges: { en: ['Light 5-MT', 'CVT-7 Available'], de: ['Leichte 5-Gang', 'CVT-7 optional'], ru: ['Лёгкая 5-МКПП', 'Есть CVT-7'] }
          },
          buildQualityRust: {
            score: 5.8,
            badges: { en: ['Watch Rear Arches', 'Check Boot Leaks'], de: ['Radläufe prüfen', 'Mulde trocken?'], ru: ['Проверять арки', 'Вода в запаске'] }
          },
          electronicsReliability: {
            score: 8.6,
            badges: { en: ['Simple CAN-Bus', 'EPS Steering'], de: ['Schlichte Elektrik', 'EPS-Lenkung'], ru: ['Простая электрика', 'Надёжный ЭУР'] }
          },
          rideNoiseComfort: {
            score: 5.6,
            badges: { en: ['Firm City Ride', '~73 dB @ 130'], de: ['Straff in Stadt', '~73 dB bei 130'], ru: ['Жёсткий в городе', '~73 дБ на 130'] }
          },
          interiorQualityFeatures: {
            score: 6.2,
            badges: { en: ['Durable Plastics', 'Dual Glovebox'], de: ['Robuste Stoffe', 'Viele Ablagen'], ru: ['Крепкий пластик', 'Много ниш'] }
          },
          visibilityManeuverability: {
            score: 9.2,
            badges: { en: ['9.8m Turning', 'Airy Sightlines'], de: ['9,8m Wendekreis', 'Top Rundumsicht'], ru: ['Разворот 9,8м', 'Отличный обзор'] }
          },
          safetyProtection: {
            score: 6.4,
            badges: { en: ['4★ Euro NCAP', 'Opt. VSA/ESP'], de: ['4★ Euro NCAP', 'VSA/ESP selten'], ru: ['4★ Euro NCAP', 'ESP опционально'] }
          },
          passengerSpaceErgonomics: {
            score: 7.9,
            badges: { en: ['Tall Headroom', 'Flat Rear Floor'], de: ['Viel Kopffreiheit', 'Flacher Boden'], ru: ['Высокий потолок', 'Ровный пол'] }
          },
          interiorBootSpace: {
            score: 6.6,
            badges: { en: ['380L / 1,323L', 'Flip-Up Seats'], de: ['380L / 1.323L', 'Klapp-Sitze'], ru: ['380 л / 1 323 л', 'Сиденья вверх'] }
          },
          payloadTowing: {
            score: 5.7,
            badges: { en: ['430 kg Payload', '1,000 kg Braked'], de: ['430 kg Zuladung', '1.000 kg Zuglast'], ru: ['Нагрузка 430 кг', 'Прицеп 1 000 кг'] }
          },
          accelerationOvertaking: {
            score: 3.9,
            badges: { en: ['12.9s 0–100 km/h', '170 km/h Top'], de: ['12,9s 0–100 km/h', '170 km/h Spitze'], ru: ['12,9с до 100 км/ч', 'Макс. 170 км/ч'] }
          },
          midRangeTorquePassing: {
            score: 4.3,
            badges: { en: ['119 Nm @ 2,800', 'Low-Rev Friendly'], de: ['119 Nm @ 2.800', 'Elastisch im Ort'], ru: ['119 Н·м @ 2 800', 'Бодрее на низах'] }
          },
          handlingAgility: {
            score: 6.5,
            badges: { en: ['1,071 kg Nimble', 'Upright Roll'], de: ['1.071 kg wendig', 'Seitenneigung'], ru: ['Лёгкий 1 071 кг', 'Крены в виражах'] }
          },
          brakingPerformance: {
            score: 5.5,
            badges: { en: ['4× Discs', '~39.5m Stop'], de: ['4× Scheiben', '~39,5m Bremsweg'], ru: ['4× диски', '~39,5м торможение'] }
          },
          efficiencyFuel: {
            score: 7.7,
            badges: { en: ['5.5–6.3 L/100km', '42L (~710 km)'], de: ['5,5–6,3 L/100km', '42L (~710 km)'], ru: ['5,5–6,3 л/100 км', '42 л (~710 км)'] }
          },
          taxInsuranceNorm: {
            score: 8.7,
            badges: { en: ['Euro 4 Petrol', 'Tiny Road Tax'], de: ['Euro 4 Benziner', 'Mini-Steuer'], ru: ['Euro 4 Бензин', 'Минимальный налог'] }
          },
          maintenanceRepairCosts: {
            score: 8.7,
            badges: { en: ['Cheap 14–15" Tyres', 'Simple Chain DIY'], de: ['Günstige 14–15"', 'Simpler Service'], ru: ['Дешёвые шины R14', 'Простое ТО'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '40,000–80,000 km', de: '40.000–80.000 km', ru: '40–80 тыс. км' },
                  action: { en: '8× i-DSI spark plugs & mechanical valve-lash adjustment', de: '8× i-DSI-Zündkerzen & Ventilspiel einstellen', ru: 'Замена 8 свечей i-DSI и регулировка клапанов' },
                  cost: '€160–€240'
                },
                {
                  when: { en: '80,000–100,000 km', de: '80.000–100.000 km', ru: '80–100 тыс. км' },
                  action: { en: 'Honda MTF-3 gearbox oil & engine coolant flush', de: 'Honda MTF-3-Getriebeöl & Kühlmittel wechseln', ru: 'Замена масла МКПП Honda MTF-3 и антифриза' },
                  cost: '€140–€210'
                }
              ],
              critical: [
                {
                  when: { en: '120,000–160,000 km', de: '120.000–160.000 km', ru: '120–160 тыс. км' },
                  action: { en: 'Rear-bank ignition coils & EGR plate decarbonizing', de: 'Hintere Zündspulen & AGR-Platte reinigen', ru: 'Замена задних катушек и чистка плиты EGR' },
                  cost: '€240–€420',
                  risk: { en: 'Low-rev stumble and catalytic converter overheating', de: 'Ruckeln bei Teillast & Kat-Belastung', ru: 'Рывки под нагрузкой и перегрев катализатора' },
                  damage: '€750–€1,200'
                },
                {
                  when: { en: '130,000–180,000 km', de: '130.000–180.000 km', ru: '130–180 тыс. км' },
                  action: { en: '5-MT input-shaft bearing kit (if whining in neutral)', de: '5-Gang-Eingangslager erneuern (bei Surren)', ru: 'Замена подшипника первичного вала 5-МКПП' },
                  cost: '€380–€620',
                  risk: { en: 'Bearing seizure damaging gearbox casing', de: 'Lagerschaden mit Folgeschaden am Getriebe', ru: 'Разрушение подшипника и износ валов КПП' },
                  damage: '€1,100–€1,600'
                },
                {
                  when: { en: '12–18+ yrs', de: '12–18+ Jahre', ru: '12–18+ лет' },
                  action: { en: 'Rear wheel-arch rust repair & roof-rail seam resealing', de: 'Radlauf-Entrostung hinten & Dachnaht abdichten', ru: 'Ремонт задних арок и герметизация швов крыши' },
                  cost: '€300–€750',
                  risk: { en: 'Structural sill rot & standing water in boot well', de: 'Durchrostung & Wasser in der Reserveradmulde', ru: 'Сквозная коррозия и вода в багажнике' },
                  damage: '€1,200+'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.0,
            badges: { en: ['Fast Private Sale', 'Bottomed Value'], de: ['Sehr gefragt', 'Wertstabil'], ru: ['Быстрая продажа', 'Цена на дне'] }
          }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Sirius Blue Metallic', code: 'B-528M', hex: '#8cb4d2', glow: 'rgba(140, 180, 210, 0.22)', isDefault: true },
    { name: 'Ice Blue Metallic', code: 'B-506M', hex: '#b5cde0', glow: 'rgba(181, 205, 224, 0.2)' },
    { name: 'Vivid Blue Pearl', code: 'B-520P', hex: '#1b4d89', glow: 'rgba(27, 77, 137, 0.22)' },
    { name: 'Satin Silver Metallic', code: 'NH-623M', hex: '#b8bec4', glow: 'rgba(184, 190, 196, 0.18)' },
    { name: 'Storm Silver Metallic', code: 'NH-642M', hex: '#7a8088', glow: 'rgba(122, 128, 136, 0.18)' },
    { name: 'Nighthawk Black Pearl', code: 'B-92P', hex: '#161920', glow: 'rgba(65, 76, 92, 0.18)' },
    { name: 'Milano Red', code: 'R-81', hex: '#b81d24', glow: 'rgba(184, 29, 36, 0.2)' },
    { name: 'Taffeta White', code: 'NH-578', hex: '#f0f2f5', glow: 'rgba(240, 242, 245, 0.16)' }
  ],
  engineDates: {
    '1.2-idsi': '03/2002–10/2008',
    '1.4-idsi': '03/2002–10/2008'
  },
  inDepth: {
    defaultEngineId: '1.4-idsi',
    defaultGroupKey: 'idsi-petrol',
    verdict: {
      en: 'The first-generation Honda Jazz (GD) remains a **masterclass in subcompact packaging**, squeezing **380 L of boot space** and flip-up rear seats into a 3.85-meter city footprint. Its chain-driven **1.2 and 1.4 i-DSI petrol engines** prioritize frugal everyday reliability over speed, sipping around 5.5–6.3 L/100km with zero turbo or dual-mass flywheel headaches.\n\nAt motorway speeds, **wind noise** and modest overtaking punch show its urban focus, while a firm torsion-beam rear axle feels choppy on broken tarmac. Because the oldest examples are now 18–24 years old, **rear wheel-arch rust** and rainwater leaks into the spare-wheel well matter far more than mileage. Pick a **2005–2008 facelift 1.4 manual** with clean arches and documented oil/fluid history for unbeatable budget utility.',
      de: 'Der erste Honda Jazz (GD) ist bis heute ein **Meisterstück in Sachen Raumausnutzung** und packt **380 L Kofferraum** sowie hochklappbare Sitze in nur 3,85 Meter Außenlänge. Seine kettengetriebenen **1.2- und 1.4-i-DSI-Benziner** setzen auf sparsame Alltagszuverlässigkeit statt Tempo und begnügen sich ohne Turbo oder ZMS mit rund 5,5–6,3 L/100km.\n\nAuf der Autobahn erinnern **hörbare Windgeräusche** und moderater Durchzug an die Stadt-Auslegung, während die straffe Hinterachse Querfugen trocken durchreicht. Da die Fahrzeuge mittlerweile ein hohes Alter erreichen, entscheiden **Radlaufrost hinten** und Dichtheit der Reserveradmulde mehr als der Kilometerstand. Ein **2005–2008er Facelift 1.4 als Handschalter** mit sauberer Karosserie bietet unschlagbaren Nutzwert fürs Geld.',
      ru: 'Honda Jazz первого поколения (GD) остаётся **эталоном компоновки в B-классе**, умещая **багажник 380 л** и складные вверх сиденья в длину 3,85 метра. Цепные атмосферные моторы **1.2 и 1.4 i-DSI** созданы ради ресурса и экономии (5,5–6,3 л/100 км) без турбин и сложных коробок.\n\nНа трассе о городском характере напоминают **шум ветра** и скромная динамика обгона, а жёсткая задняя балка заметно отрабатывает неровности. Главный критерий при покупке сегодня — не пробег, а **коррозия задних арок** и сухость ниши запаски. **Рестайлинг 2005–2008 с мотором 1.4 на механике** и живым кузовом — один из самых практичных бюджетных вариантов.'
    },
    engineCosts: {
      '1.2-idsi': { group: 'idsi-petrol', avgFuelL100: 5.7, fuelPrice: 1.72, tax: 84, ins: 410, service: 210 },
      '1.4-idsi': { group: 'idsi-petrol', avgFuelL100: 5.9, fuelPrice: 1.72, tax: 94, ins: 430, service: 220 }
    },
    groups: {
      'idsi-petrol': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Top Subcompact', note: 'Very low mechanical defect rates; rust & exhaust brackets dominate older fails.' },
            { source: 'ADAC Pannenstatistik', value: 'Rare Breakdowns', note: 'Simple chain i-DSI engines rarely suffer roadside electrical or fuel failures.' },
            { source: 'WhatCar? Reliability', value: 'Class Benchmark', note: 'Repeatedly ranked #1 in European used-car reliability surveys for its era.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Klassenprimus', note: 'Sehr geringe Technikmängel; im Alter prüfen Prüfer primär Rost & Auspuffhalter.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr selten Pannen', note: 'Schlichte i-DSI-Kettenmotoren sorgen für minimale Liegenbleiber im Alltag.' },
            { source: 'WhatCar? Studie', value: 'Dauer-Testsieger', note: 'Jahrelang auf Platz 1 europäischer Zuverlässigkeits-Rankings seiner Ära.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Лидер класса B', note: 'Минимум механических поломок; с возрастом проверяют арки и крепления глушителя.' },
            { source: 'ADAC Pannenstatistik', value: 'Редкие отказы', note: 'Простые цепные моторы i-DSI почти не доставляют проблем в дороге.' },
            { source: 'Рейтинг WhatCar?', value: 'Эталон надёжности', note: 'Многократный лидер европейских рейтингов надёжности подержанных авто.' }
          ]
        },
        extendedChecks: {
          en: [
            'Lift the boot floor to verify the spare-wheel well is bone dry (roof-seam sealer shrinks with age).',
            'Listen for 5-MT input-shaft bearing whir in neutral and check smooth 1st/Reverse engagement.',
            'Inspect rear wheel-arch lips, outer sills, and rear brake pipes for winter corrosion.'
          ],
          de: [
            'Kofferraumboden anheben und Reserveradmulde auf Trockenheit prüfen (Dachnaht-Dichtmasse altert).',
            'Im Leerlauf auf Getriebeeingangslager-Surren horchen und weiches Schalten testen.',
            'Hintere Radlaufkanten, Schweller und hintere Bremsleitungen auf Rost kontrollieren.'
          ],
          ru: [
            'Поднимите пол багажника и убедитесь, что ниша запаски сухая (швы крыши со временем текут).',
            'Послушайте коробку на холостых на предмет шума подшипника первичного вала.',
            'Осмотрите задние арки, пороги и тормозные магистрали сзади на коррозию.'
          ]
        },
        savingsNote: {
          en: 'No timing belt, no turbocharger, no dual-mass flywheel, and inexpensive 14–15" tyres keep annual upkeep minimal.',
          de: 'Kein Zahnriemen, kein Turbolader, kein ZMS und günstige 14–15-Zoll-Reifen halten die Jahreskosten winzig.',
          ru: 'Отсутствие ремня ГРМ, турбины, ДММ и недорогие шины R14–R15 минимизируют ежегодные расходы.'
        },
        market: {
          supplyDemand: {
            en: 'High private demand from students, city commuters, and first-time buyers keeps clean examples selling fast.',
            de: 'Hohe Nachfrage von Pendlern, Fahranfängern und Stadtfahrern lässt gepflegte Exemplare schnell weggehen.',
            ru: 'Высокий спрос среди горожан и новичков обеспечивает быструю продажу ухоженных машин.'
          },
          sweetSpot: {
            en: '2005–2008 Facelift 1.4 LS or ES manual under 140,000 km with dry boot well and clean rear arches (€2,800–€3,900).',
            de: '2005–2008 Facelift 1.4 LS oder ES als Handschalter unter 140 Tkm ohne Radlaufrost (2.800–3.900 €).',
            ru: 'Рестайлинг 2005–2008 1.4 LS/ES на механике до 140 тыс. км с сухим багажником и чистыми арками (€2 800–3 900).'
          },
          outlook3to5yr: {
            en: 'Prices have already bottomed out; roadworthy examples with fresh TÜV hold €2,000–€3,000 steadily.',
            de: 'Wertverlust praktisch abgeschlossen; fahrbereite Exemplare mit frischer HU halten stabil 2.000–3.000 €.',
            ru: 'Цена уже достигла дна: живые экземпляры со свежим техосмотром стабильно держатся на уровне €2 000–3 000.'
          }
        },
        watchoutExtra: {
          en: [
            'On CVT-7 models, pull away gently from rest and reject any car with shuddering or missing HMMF service proof.',
            'Test air conditioning cooling and listen for noisy blower fan bearings on high-mileage commuters.'
          ],
          de: [
            'Bei CVT-7-Modellen sanft anrollen und Exemplare mit Anfahrruckeln oder fehlendem HMMF-Nachweis meiden.',
            'Klimaanlage auf Kühlleistung und Gebläselüfter auf Lagergeräusche testen.'
          ],
          ru: [
            'На версиях CVT-7 проверьте плавность трогания без вибраций и историю замены масла HMMF.',
            'Проверьте эффективность кондиционера и тишину работы вентилятора печки.'
          ]
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: {
        en: 'Used-market price gaps reflect comparable mileage and rust-free condition',
        de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & rostfreien Zustand',
        ru: 'Разница в цене указана при сопоставимом пробеге и состоянии кузова'
      },
      faceliftTitle: { en: '2004–2005 Facelift Upgrades', de: 'Facelift-Upgrades (2004–2005)', ru: 'Обновления рестайлинга (2004–2005)' },
      faceliftKicker: { en: 'Facelift', de: 'Facelift', ru: 'Рестайлинг' },
      trims: [
        {
          id: 's',
          tierClass: 'tier-2',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'S', de: 'S', ru: 'S' },
          delta: { en: '-€400 – €700', de: '-400 – 700 €', ru: '-€400 – €700' },
          isSweetSpot: false,
          summary: {
            en: '1.2 i-DSI only, 14" steel wheels, front electric windows, Magic Seats, often no AC.',
            de: 'Nur 1.2 i-DSI, 14"-Stahlfelgen, elektrische Fenster vorn, hochklappbare Sitze, oft ohne Klima.',
            ru: 'Только 1.2 i-DSI, стальные диски R14, передние ЭСП, складные сиденья, часто без кондиционера.'
          },
          highlights: {
            en: ['ABS & 4 Airbags', 'Flip-Up Rear Seats', 'Basic Audio'],
            de: ['ABS & 4 Airbags', 'hochklappbare Sitze', 'Basis-Radio'],
            ru: ['ABS и 4 подушки', 'Складные сиденья', 'Базовая аудио']
          }
        },
        {
          id: 'ls',
          tierClass: 'tier-4',
          tier: { en: 'Value', de: 'Vernunft', ru: 'Оптимум' },
          name: { en: 'LS / Cool', de: 'LS / Cool', ru: 'LS / Cool' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: false,
          summary: {
            en: 'Adds manual AC, body-colored heated mirrors, and remote central locking.',
            de: 'Ergänzt manuelle Klimaanlage, beheizte Außenspiegel und Funk-Zentralverriegelung.',
            ru: 'Добавляет кондиционер, подогрев зеркал и дистанционный центральный замок.'
          },
          highlights: {
            en: ['Manual AC', 'Heated Mirrors', 'Remote Locking'],
            de: ['Manuelle Klima', 'Beheizte Spiegel', 'Funk-ZV'],
            ru: ['Кондиционер', 'Обогрев зеркал', 'Пульт ЦЗ']
          }
        },
        {
          id: 'es',
          tierClass: 'tier-6',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'ES', de: 'ES', ru: 'ES' },
          delta: { en: '+€200 – €500', de: '+200 – 500 €', ru: '+€200 – €500' },
          isSweetSpot: true,
          summary: {
            en: 'Best all-rounder: automatic climate control, 15" alloys, 4× electric windows, steering audio controls.',
            de: 'Bester Allrounder: Klimaautomatik, 15"-Alufelgen, 4× eFH & Lenkradtasten.',
            ru: 'Лучший выбор: климат-контроль, литые диски 15", 4 ЭСП и кнопки аудио на руле.'
          },
          highlights: {
            en: ['Auto Climate Control', '15" Alloy Wheels', '4× Electric Windows'],
            de: ['Klimaautomatik', '15"-Alufelgen', '4× Elektr. Fenster'],
            ru: ['Климат-контроль', 'Литые диски 15"', '4 электростекла']
          }
        },
        {
          id: 'sport',
          tierClass: 'tier-8',
          tier: { en: 'Top Spec', de: 'Topmodell', ru: 'Топ-версия' },
          name: { en: 'ES Sport', de: 'ES Sport', ru: 'ES Sport' },
          delta: { en: '+€400 – €800', de: '+400 – 800 €', ru: '+€400 – €800' },
          isSweetSpot: false,
          summary: {
            en: 'Sport bumpers, side skirts, leather wheel, fog lights, and optional VSA stability control on late years.',
            de: 'Sport-Schürzen, Seitenschweller, Lederlenkrad, Nebelscheinwerfer & teils VSA.',
            ru: 'Спортивный обвес, кожаный руль, противотуманки и опция VSA на поздних авто.'
          },
          highlights: {
            en: ['Aero Body Kit', 'Front Fog Lights', 'Leather Steering Wheel'],
            de: ['Sport-Bodykit', 'Nebelscheinwerfer', 'Lederlenkrad'],
            ru: ['Спорт-обвес', 'Противотуманки', 'Кожаный руль']
          }
        }
      ],
      matrix: [
        { feature: { en: 'Air Conditioning (Manual / Auto)', de: 'Klimaanlage (Manuell / Automatik)', ru: 'Кондиционер / Климат-контроль' }, vals: ['opt', 'std', 'std', 'std'] },
        { feature: { en: 'Automatic Climate Control', de: 'Klimaautomatik', ru: 'Климат-контроль' }, vals: ['no', 'no', 'std', 'std'] },
        { feature: { en: '15" Alloy Wheels', de: '15"-Leichtmetallfelgen', ru: 'Литые диски 15"' }, vals: ['no', 'opt', 'std', 'std'] },
        { feature: { en: '4× Electric Windows', de: '4× Elektrische Fensterheber', ru: '4× Электростеклоподъёмника' }, vals: ['no', 'no', 'std', 'std'] },
        { feature: { en: 'Front Fog Lights & Sport Kit', de: 'Nebelscheinwerfer & Sport-Paket', ru: 'Противотуманки и спорт-обвес' }, vals: ['no', 'no', 'opt', 'std'] },
        { feature: { en: 'VSA Stability Control (Late Facelift)', de: 'VSA / ESP (spätes Facelift)', ru: 'Система стабилизации VSA' }, vals: ['no', 'opt', 'opt', 'opt'] }
      ],
      interiorNotes: {
        en: [
          'Three-pod analog gauge cluster with crisp white-lit dials and physical climate knobs.',
          'Dual glovebox (upper + lower) and deep door pockets maximize daily cabin storage.'
        ],
        de: [
          'Dreiteilige Rundinstrumente mit klarer Skala und griffigen Drehreglern für die Klima.',
          'Doppeltes Handschuhfach und tiefe Türtaschen bieten enorm viel Stauraum vorn.'
        ],
        ru: [
          'Трёхколодцевая приборка с чёткими шкалами и физическими крутилками климата.',
          'Двойной бардачок и глубокие карманы в дверях удобны для мелочей.'
        ]
      },
      cabinByPowertrain: {
        petrol: {
          en: 'Whisper-quiet idle and light clutch/shifter effort in city traffic; engine hum rises above 3,500 rpm on motorways.',
          de: 'Sehr ruhiger Leerlauf und leichte Bedienung im Stadtverkehr; ab 3.500 U/min auf der Autobahn deutlich hörbar.',
          ru: 'Тихий холостой ход и лёгкое управление в городе; на трассе выше 3 500 об/мин мотор становится слышнее.'
        }
      },
      faceliftUpgrades: {
        en: [
          'Clear-lens LED-look tail lights, body-colored headlamp bezels, and integrated wing-mirror turn signals.',
          'Revised front and rear bumpers, upgraded seat fabrics, steering-wheel audio buttons, and optional VSA stability control on late models.'
        ],
        de: [
          'Rückleuchten in Klarglas-LED-Optik, in Wagenfarbe lackierte Scheinwerferblenden und Blinker in den Außenspiegeln.',
          'Überarbeitete Stoßfänger, wertigere Sitzbezüge, Audiotasten am Lenkrad sowie optionales VSA (ESP) bei späten Baujahren.'
        ],
        ru: [
          'Задние фонари с прозрачными стёклами, окрашенные в цвет кузова маски фар и повторители поворотников в зеркалах.',
          'Обновлённые бамперы, улучшенная обивка салона, кнопки аудио на руле и опциональная система VSA на поздних авто.'
        ]
      }
    }
  }
});
