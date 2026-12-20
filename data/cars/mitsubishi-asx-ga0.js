// AutoDuel Vehicle Definition — 2010-2021 Mitsubishi ASX (GA0)
// European lineup: 1.6 MIVEC 117, 2.0 MIVEC 150, 1.6 DI-D 114, 1.8 DI-D 4WD 150, 2.2 DI-D 4WD 150
registerAutoDuelVehicle({
  roster: {
    id: 'mitsubishi-asx-ga0',
    number: '31',
    carType: 'suv',
    gridOrder: 31,
    gridLabel: 'Mitsubishi ASX (GA0)',
    yearMake: '2010-2021 MITSUBISHI',
    shortTitle: 'ASX (GA0)',
    fullName: '2010-2021 Mitsubishi ASX (GA0)',
    rarityClass: 'rarity-dependable',
    rarityLabel: {
      en: 'SIMPLE SUV',
      de: 'ROBUSTER SUV',
      ru: 'ПРОСТОЙ КРОССОВЕР'
    },
    drivetrain: 'FWD',
    image: 'assets/mitsubishi-asx-ga0.webp',
    defaultEngineId: '1.6-mivec-117',
    productionSite: {
      country: 'JP',
      en: 'Japan (Okazaki)',
      de: 'Japan (Okazaki)',
      ru: 'Япония (Окадзаки)'
    },

    sharedSpecs: {
      rustProtection: '@rustWatch',
      suspensionWear: '@suspMultiLink',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLow',
      rideTuning: {
        en: 'Firm-Edge Everyday Crossover',
        de: 'Straffes Alltags-Fahrwerk',
        ru: 'Упругий городской кроссовер'
      },
      highwayNoise: {
        en: '~71 dB · Audible Wind & Tyre Noise',
        de: '~71 dB · Hörbare Wind-/Abrollgeräusche',
        ru: '~71 дБ · Слышны ветер и шины'
      },
      cabinMaterials: {
        en: 'Hard Lower Plastics · Durable Trim',
        de: 'Viel Hartplastik · Sehr robust',
        ru: 'Жёсткий пластик · Выносливый салон'
      },
      controls: '@physButtons',
      turningCircle: '10.6 m',
      visibility: {
        en: 'High Seating · Thick Rear Pillars',
        de: 'Hohe Sitzposition · Breite C-Säule',
        ru: 'Высокая посадка · Широкие стойки'
      },
      euroNcap: '★★★★★ (2011)',
      safetyTech: {
        en: '✓ ESP · ✓ 7 Airbags · ✓ Knee Airbag',
        de: '✓ ESP · ✓ 7 Airbags · ✓ Knie-Airbag',
        ru: '✓ ESP · ✓ 7 подушек · ✓ Коленная'
      },
      rearRoom: {
        en: 'Good Adult Legroom · Narrow Width',
        de: 'Gute Beinfreiheit · Schmale Breite',
        ru: 'Хороший запас в ногах · Узковат'
      },
      isofixEntry: {
        en: '✓ 2× ISOFIX · Upright Access',
        de: '✓ 2× ISOFIX · Bequemer Einstieg',
        ru: '✓ 2× ISOFIX · Удобная посадка'
      },
      bootVolume: '406 L / 1,206 L',
      seatUtility: {
        en: '60/40 Split-Fold · Flat Load Floor',
        de: '60/40 umklappbar · Ebener Ladeboden',
        ru: 'Спинка 60/40 · Ровный пол'
      },
      payloadRoof: '510 kg · 80 kg Roof',
      driveline: 'FWD · Open Diff',
      chassisFeel: {
        en: 'Predictable & Safe · Modest Grip',
        de: 'Berechenbar & Sicher · Moderate Agilität',
        ru: 'Понятное и безопасное · Без азарта'
      },
      tractionDiff: {
        en: 'FWD · Electronic Traction',
        de: 'FWD · Traktionskontrolle',
        ru: 'FWD · Электронная антипробуксовка'
      },
      braking1000: '~37.0 m',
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
                en: 'Mitsubishi F5M41 5-Speed Manual',
                de: 'Mitsubishi F5M41 5-Gang-Schaltgetriebe',
                ru: 'Mitsubishi F5M41 5-ст. МКПП'
              }
            },
            {
              k: 'gearsStages',
              v: { en: '5 Forward + Reverse', de: '5 Vorwärts + Rückwärts', ru: '5 вперёд + задняя' }
            },
            {
              k: 'fluidService',
              v: {
                en: '75W-80 GL-4 (~90,000–120,000 km)',
                de: '75W-80 GL-4 (~90.000–120.000 km)',
                ru: '75W-80 GL-4 (~90–120 тыс. км)'
              }
            }
          ],
          note: {
            en: 'Simple, rugged 5-speed manual with low upkeep costs; highway cruising spins higher without a 6th gear.',
            de: 'Einfaches, robustes 5-Gang-Schaltgetriebe; auf der Autobahn fehlt ein 6. Gang zur Drehzahlsenkung.',
            ru: 'Простая и выносливая 5-ст. механика; на трассе не хватает 6-й передачи.'
          }
        },
        clutchDmf: '@clutchSingle',
        driveline: '@driveFwd'
      },
      buildQualityRust: {
        rustProtection: {
          specs: [
            {
              k: 'bodyProtection',
              v: {
                en: 'Light Factory Underbody Coating',
                de: 'Dünner Werks-Unterbodenschutz',
                ru: 'Тонкий заводской антикор'
              }
            },
            {
              k: 'watchAreas',
              v: {
                en: 'Rear Subframe · Exhaust · Tailgate Seam',
                de: 'Hinterachsträger · Auspuff · Heckklappe',
                ru: 'Задний подрамник · Выхлоп · Дверь багажника'
              }
            }
          ],
          note: {
            en: 'Mechanicals outlast the paint and underbody sealing in salty regions — inspect subframe, sills, and tailgate edges carefully.',
            de: 'Die Technik hält länger als der Korrosionsschutz — Hinterachsträger, Schweller und Heckklappe im Streusalzgebiet genau prüfen.',
            ru: 'Механика живёт дольше антикора: внимательно осматривайте подрамник, пороги и кромку багажника.'
          }
        },
        suspensionWear: '@suspMultiLink'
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
                en: 'McPherson Front / Multi-Link Rear',
                de: 'McPherson vorn / Mehrlenker hinten',
                ru: 'McPherson спереди / многорычажка сзади'
              }
            },
            {
              k: 'seatSupport',
              v: {
                en: 'Upright SUV Seating · Easy Entry',
                de: 'Erhöhte SUV-Sitzposition · Bequemer Einstieg',
                ru: 'Высокая посадка SUV · Удобный вход'
              }
            }
          ],
          note: {
            en: 'Upright driving position and solid ground clearance suit rough roads, though sharp potholes feel slightly busy.',
            de: 'Die hohe Sitzposition gefällt im Alltag, kurze Schlaglöcher dringen aber spürbar in den Innenraum.',
            ru: 'Высокая посадка и клиренс удобны вне города, но короткие ямы чувствуются жёстко.'
          }
        },
        highwayNoise: {
          specs: [
            {
              k: 'cabinNoise130',
              v: {
                en: '~71 dB(A) at 130 km/h',
                de: '~71 dB(A) bei 130 km/h',
                ru: '~71 дБ(А) при 130 км/ч'
              }
            },
            {
              k: 'acousticGlass',
              v: {
                en: 'Basic Insulation · Audible Wind at Speed',
                de: 'Einfache Dämmung · Hörbare Windgeräusche',
                ru: 'Базовая шумоизоляция · Слышен ветер'
              }
            }
          ],
          note: {
            en: 'Comfortable in town and on country roads; above 120 km/h wind and engine noise become noticeably louder than newer rivals.',
            de: 'In Stadt und Land ruhig; oberhalb von 120 km/h sind Wind- und Motorgeräusche deutlicher als bei jüngeren Gegnern.',
            ru: 'В городе комфортно, но выше 120 км/ч шум ветра и двигателя ощутимо выше современных конкурентов.'
          }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            {
              k: 'dashTrim',
              v: {
                en: 'Soft Upper Cap · Hard Scratch-Prone Lower Plastics',
                de: 'Weiche Oberseite · Viel hartes Plastik unten',
                ru: 'Мягкий верх · Жёсткий пластик снизу'
              }
            },
            {
              k: 'buildFit',
              v: {
                en: 'Dated 2010 Layout · Very Hard-Wearing',
                de: 'Schlichtes 2010er-Cockpit · Sehr langlebig',
                ru: 'Архитектура 2010 г. · Очень износостойкий'
              }
            }
          ],
          note: {
            en: 'Zero-frills cabin built for longevity rather than showroom glamour; physical rotary climate dials work cleanly with gloves.',
            de: 'Schlichtes Interieur für lange Haltbarkeit statt Schickimicki; große Drehregler funktionieren blind.',
            ru: 'Интерьер без глянца, рассчитанный на долгую службу; крупные крутилки климата удобны на ощупь.'
          }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [
            { k: 'turningDiam', v: '10.6 m' },
            { k: 'bodyDimensions', v: '4,355 × 1,810 mm' }
          ],
          note: {
            en: 'Compact 4.36 m footprint and tight 10.6 m turning circle make the ASX very easy to park in European towns.',
            de: 'Mit kompakten 4,36 m Länge und kleinem 10,6-m-Wendekreis sehr handlich in der Stadt.',
            ru: 'Компактная длина 4,36 м и разворот 10,6 м делают ASX очень удобным в городе.'
          }
        },
        visibility: {
          specs: [
            {
              k: 'sightlines',
              v: {
                en: 'High Bonnet View · Wide C-Pillars',
                de: 'Gute Übersicht vorn · Breite C-Säule',
                ru: 'Хороший обзор вперёд · Широкие стойки'
              }
            },
            {
              k: 'parkingAids',
              v: {
                en: 'Rear Camera on Plus/Diamant/TOP Trims',
                de: 'Rückfahrkamera ab Plus/Diamant/TOP',
                ru: 'Камера заднего вида в старших версиях'
              }
            }
          ],
          note: {
            en: 'Square upright nose helps judge front corners easily; wide rear pillars make parking sensors or camera worthwhile.',
            de: 'Die hohe Haube erleichtert das Abschätzen vorn; breite C-Säulen machen Kamera oder Sensoren sinnvoll.',
            ru: 'Высокий капот помогает чувствовать габариты спереди; сзади выручают камера или парктроники.'
          }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            { k: 'ncapOverall', v: '★★★★★ (2011)' },
            {
              k: 'ncapBreakdown',
              v: { en: '86% Adult / 78% Child', de: '86 % Erw. / 78 % Kinder', ru: '86% взр. / 78% дети' }
            },
            {
              k: 'airbagsCount',
              v: { en: '7 Airbags (incl. Driver Knee)', de: '7 Airbags (inkl. Knie-Airbag)', ru: '7 подушек (вкл. коленную)' }
            }
          ],
          note: {
            en: 'Strong 2011 five-star crash rating including standard knee airbag, though active assists lag post-2018 rivals.',
            de: 'Solide 5 Sterne von 2011 inklusive Knie-Airbag; moderne Assistenzsysteme fehlen bei frühen Baujahren.',
            ru: 'Достойные 5 звёзд 2011 года с коленной подушкой; электронных ассистентов меньше, чем у новых авто.'
          }
        },
        safetyTech: {
          specs: [
            {
              k: 'activeAssists',
              v: {
                en: '✓ ESP · ✓ 7 Airbags · Late Facelift Blind-Spot',
                de: '✓ ESP · ✓ 7 Airbags · Spätes FL Totwinkel',
                ru: '✓ ESP · ✓ 7 подушек · Контроль слепых зон (поздний)'
              }
            }
          ],
          note: {
            en: 'Basic active-safety suite on early GA0 models; late Dynamic Shield and 2020 trims added blind-spot and rear cross-traffic alerts.',
            de: 'Frühe GA0 bieten solide Grundsicherheit; späte Facelifts ergänzten Totwinkel- und Ausparkassistent.',
            ru: 'Базовая активная безопасность на ранних версиях; поздние рестайлинги получили контроль слепых зон.'
          }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [
            { k: 'wheelbase', v: '2,670 mm' },
            {
              k: 'rearLegHead',
              v: {
                en: 'Good Legroom for 2 Adults · Modest Width',
                de: 'Gute Beinfreiheit für 2 · Schmale Breite',
                ru: 'Неплохо в ногах для двоих · Узкий диван'
              }
            }
          ],
          note: {
            en: 'Long 2,670 mm wheelbase shared with the Outlander provides surprisingly generous knee room for four adults.',
            de: 'Der vom Outlander übernommene 2,67-m-Radstand sorgt für überraschend gute Kniefreiheit im Fond.',
            ru: 'База 2 670 мм от Outlander даёт хороший запас для коленей четырёх взрослых.'
          }
        },
        isofixEntry: {
          specs: [
            {
              k: 'isofixAccess',
              v: {
                en: '✓ 2× ISOFIX · High Back-Friendly Entry',
                de: '✓ 2× ISOFIX · Rückenschonender Einstieg',
                ru: '✓ 2× ISOFIX · Удобная высокая посадка'
              }
            }
          ],
          note: {
            en: 'Raised SUV seat height makes buckling child seats in effortless without bending down.',
            de: 'Durch die hohe SUV-Karosserie lassen sich Kindersitze angenehm und rückenschonend sichern.',
            ru: 'Высокий кузов облегчает установку и пристёгивание детских кресел.'
          }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [{ k: 'bootUpDown', v: '406 L / 1,206 L' }],
          note: {
            en: 'Practical square bay with a modest lip; compact against a RAV4 or CR-V, well sized for daily family use.',
            de: 'Quadratischer, gut nutzbarer Kofferraum; kompakter als RAV4 oder CR-V, aber alltagstauglich.',
            ru: 'Удобный квадратный багажник: меньше RAV4 или CR-V, но хватает на каждый день.'
          }
        },
        seatUtility: {
          specs: [
            {
              k: 'foldingMech',
              v: {
                en: '60/40 Split-Fold · Near-Flat Floor',
                de: '60/40 umklappbar · Nahezu ebener Boden',
                ru: 'Спинка 60/40 · Почти ровный пол'
              }
            }
          ],
          note: {
            en: 'Simple 60/40 rear bench folds easily with deep underfloor storage compartments.',
            de: 'Einfache 60/40-Rückbank mit praktischen Staufächern unter dem Ladeboden.',
            ru: 'Простая спинка 60/40 и удобные отсеки под полом багажника.'
          }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [
            { k: 'maxPayload', v: '510 kg' },
            { k: 'roofLoad', v: '80 kg' }
          ],
          note: {
            en: 'Honest 510 kg payload and 80 kg roof rating handle holiday roof boxes and bikes comfortably.',
            de: 'Ordentliche 510 kg Zuladung und 80 kg Dachlast reichen gut für Dachbox und Urlaubsgepäck.',
            ru: 'Хорошая грузоподъёмность 510 кг и 80 кг на крыше подходят для автобокса.'
          }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [{ k: 'kerbWeight', v: '1,340 kg' }],
          note: {
            en: 'Safe, predictable SUV handling prioritizing stability over sharp cornering feedback.',
            de: 'Sicheres, gutmütiges SUV-Fahrverhalten mit Fokus auf Stabilität statt Sportlichkeit.',
            ru: 'Безопасная, предсказуемая управляемость с акцентом на стабильность.'
          }
        },
        tractionDiff: '@tractionFwdOpen'
      },
      brakingPerformance: {
        braking1000: '@brakingDistDynamic',
        brakeSetup: '@brakeSetupDiscs4'
      },
      efficiencyFuel: { realWorldFuel: '@fuelDynamic', tankRange: '@tankDynamic' },
      taxInsuranceNorm: { euroNorm: '@euroDynamic', taxInsurance: '@taxInsDynamic' },
      maintenanceRepairCosts: { timingDrive: '@timingDynamic', serviceWear: '@serviceDynamic' },
      depreciationResale: { valueRetention: '@retentionDynamic', resaleDemand: '@demandDynamic' }
    },

    sharedBuyerFit: {
      cards: {
        asxSimpleReliable: {
          en: 'You want bulletproof everyday simplicity: Naturally aspirated petrol MIVEC avoids turbo, DPF, and dual-mass flywheel bills.',
          de: 'Du willst maximale Alltagszuverlässigkeit: Die MIVEC-Sauger verzichten komplett auf Turbo, DPF und Zweimassenschwungrad.',
          ru: 'Ты ищешь максимально простую и надёжную машину: Атмосферные MIVEC избавлены от турбины, DPF и двухмассового маховика.'
        },
        asxHighEntry: {
          en: 'You value easy upright entry & compact length: High seating and 4.36 m footprint make city errands effortless.',
          de: 'Du schätzt bequemen hohen Einstieg und kompakte Maße: 4,36 m Länge und guter Überblick erleichtern den Alltag.',
          ru: 'Тебе важна высокая посадка и компактность: Длина 4,36 м и высокий кузов очень удобны в городе.'
        },
        asxRustCheck: {
          en: 'You drive on heavily salted winter roads without wax treatment: Older GA0 subframes and exhausts need regular underbody protection.',
          de: 'Du fährst im Winter ohne Unterbodenschutz: Ältere GA0-Hinterachsen und Auspuffanlagen rosten bei Streusalz spürbar.',
          ru: 'Ты ездишь по солёным зимам без антикора: Задний подрамник и выхлоп старых GA0 требуют защиты.'
        },
        asxHighwayNoise: {
          en: 'You cruise fast on the Autobahn every day: Noticeable wind noise and short 5-speed gearing tire passengers above 120 km/h.',
          de: 'Du fährst täglich schnell Autobahn: Windgeräusche und kurzes 5-Gang-Getriebe wirken ab 120 km/h unruhig.',
          ru: 'Ты часто ездишь быстро по трассе: Выше 120 км/ч слышны шум ветра и высокие обороты 5-МКПП.'
        },
        asxDatedCabin: {
          en: 'You expect a modern plush interior: Scratch-prone hard plastics and a 2010-era dash feel plain next to newer rivals.',
          de: 'Du erwartest modernes Premium-Flair: Hartplastik und das 2010er-Cockpit wirken neben neuen Konkurrenten schlicht.',
          ru: 'Ты ждёшь современный мягкий салон: Жёсткий пластик и архитектура 2010 года выглядят простовато.'
        },
        asxPsaBelt: {
          en: 'You prefer zero belt-change worries: The PSA-built 1.6 DI-D uses a timing belt and typical diesel EGR/DPF hardware.',
          de: 'Du willst keinen Zahnriemenwechsel: Der PSA-1.6-DI-D hat einen Zahnriemen sowie DPF- und AGR-Technik.',
          ru: 'Ты не хочешь менять ремень ГРМ: Дизель 1.6 DI-D (PSA) оснащён ремнём, DPF и ЕГР.'
        },
        asxAwdSnow: {
          en: 'You need selectable 4WD for snow or forest tracks: The 1.8 and 2.2 DI-D add switchable 2WD/4WD/Lock capability.',
          de: 'Du brauchst zuschaltbaren Allrad für Schnee oder Waldwege: 1.8 und 2.2 DI-D bieten 2WD/4WD/Lock.',
          ru: 'Тебе нужен полный привод для зимы и грунтовки: Версии 1.8 и 2.2 DI-D имеют режим 2WD/4WD/Lock.'
        },
        asxCvtSkip: {
          en: 'You dislike CVT engine drone under hard acceleration: Stick to the 5-speed manual instead of the optional INVECS-III CVT.',
          de: 'Du magst kein aufheulendes CVT-Getriebe: Greif beim 2.0 MIVEC lieber zum soliden 5-Gang-Handschalter.',
          ru: 'Тебя раздражает гул вариатора при разгоне: На 2.0 MIVEC лучше выбрать надёжную 5-МКПП.'
        },
        asxTorqueAuto: {
          en: 'You want an automatic diesel with 4WD: Only the 2.2 DI-D pairs 360 Nm with a durable 6-speed torque converter.',
          de: 'Du suchst einen Automatik-Diesel mit Allrad: Nur der 2.2 DI-D kombiniert 360 Nm mit einer robusten 6-AT.',
          ru: 'Тебе нужен дизель 4×4 на классическом автомате: Только 2.2 DI-D сочетает 360 Н·м и 6-АКПП.'
        },
        asxShortTripNo: {
          en: 'You only drive short urban hops under 10 km: Avoid all three DI-D diesels due to DPF soot and dilution risk.',
          de: 'Du fährst fast nur Kurzstrecke unter 10 km: Alle drei DI-D-Diesel neigen dann zu DPF-Problemen.',
          ru: 'У тебя короткие городские поездки до 10 км: Любой из трёх дизелей DI-D быстро забьёт сажевый фильтр.'
        }
      }
    },
    buyerFitGroups: {
      'petrol-16': {
        summary: {
          en: 'The gold-standard ASX: ultra-simple, chain-driven 1.6 MIVEC petrol with strong German resale and minimal repair surprises.',
          de: 'Der Klassiker im ASX: extrem simpler Ketten-Sauger mit starkem Werterhalt und minimalen Reparaturrisiken.',
          ru: 'Эталонный ASX: максимально простой цепной 1.6 MIVEC с отличной ликвидностью и дешёвым ремонтом.'
        },
        ideal: ['asxSimpleReliable', 'asxHighEntry', 'globalPetrolCityZones'],
        skip: ['asxHighwayNoise', 'asxRustCheck', 'asxDatedCabin']
      },
      'petrol-20': {
        summary: {
          en: 'Late-model Euro 6d-TEMP naturally aspirated 2.0L with noticeably better punch than the 1.6 — best bought as a 5-speed manual.',
          de: 'Später Euro-6d-TEMP-Sauger mit deutlich mehr Kraft als der 1.6 — am besten als 5-Gang-Handschalter.',
          ru: 'Поздний атмосферный 2.0 Euro 6d-TEMP с заметно лучшей тягой — оптимально брать с 5-МКПП.'
        },
        ideal: ['asxSimpleReliable', 'asxHighEntry', 'globalPetrolCityZones'],
        skip: ['asxCvtSkip', 'asxHighwayNoise', 'asxDatedCabin']
      },
      'diesel-16': {
        summary: {
          en: 'Thriftiest ASX for longer commutes using the proven PSA DV6C 1.6 diesel — budget scheduled timing belt and DPF care.',
          de: 'Sparsamster ASX für Pendler mit bewährtem PSA-1.6-Diesel — Zahnriemen und DPF fest einplanen.',
          ru: 'Самый экономичный ASX для трассы с мотором PSA 1.6 — учитывайте ремень ГРМ и сажевый фильтр.'
        },
        ideal: ['asxHighEntry', 'globalDieselLongRange', 'asxSimpleReliable'],
        skip: ['asxShortTripNo', 'asxPsaBelt', 'asxRustCheck']
      },
      'diesel-18': {
        summary: {
          en: 'Early-model 4WD diesel with strong 300 Nm pull and low used prices — check DPF oil-dilution history and underbody rust.',
          de: 'Früher Allrad-Diesel mit kräftigen 300 Nm und kleinem Preis — DPF-Ölverdünnung und Unterboden genau prüfen.',
          ru: 'Ранний дизель 4×4 с тягой 300 Н·м за небольшие деньги — внимательно проверьте DPF и антикор.'
        },
        ideal: ['asxAwdSnow', 'asxHighEntry', 'globalDieselLongRange'],
        skip: ['asxShortTripNo', 'asxRustCheck', 'asxDatedCabin']
      },
      'diesel-22': {
        summary: {
          en: 'Flagship 2.2 DI-D 4WD pairing effortless 360 Nm torque with a durable 6-speed torque-converter automatic.',
          de: 'Topmodell mit 2.2 DI-D, Allrad, kräftigen 360 Nm und robuster 6-Stufen-Wandlerautomatik.',
          ru: 'Флагман 2.2 DI-D 4WD с мощными 360 Н·м и надёжным классическим 6-АКПП.'
        },
        ideal: ['asxTorqueAuto', 'asxAwdSnow', 'globalDieselLongRange'],
        skip: ['asxShortTripNo', 'asxRustCheck', 'asxDatedCabin']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Tough Japanese Mechanicals — Inspect Underbody Rust Closely',
          strengths: [
            'Extremely durable suspension links, wheel bearings, and interior switchgear resist aging well.',
            'Simple mechanical architecture keeps TÜV defect rates low outside corrosion.'
          ],
          watchouts: [
            'Rear subframe, trailing arms, exhaust pipes, and tailgate edges rust quickly in salted winter climates.',
            'Front lower wishbone bushes and rear brake calipers can seize past 120,000 km.'
          ],
          beforeYouBuy: [
            'Always inspect the rear subframe, sills, and suspension mounts on a lift with a flashlight.',
            'Check the tailgate edge around the license-plate garnish for paint bubbling.',
            'Verify whether aftermarket underbody wax / cavity protection was ever applied.'
          ]
        },
        de: {
          headline: 'Robuste Japan-Technik — Unterboden & Rost genau prüfen',
          strengths: [
            'Fahrwerkslager, Radlager und Bedienelemente im Innenraum halten extrem lange.',
            'Einfache Technik sorgt beim TÜV abseits von Korrosion für sehr geringe Mängelquoten.'
          ],
          watchouts: [
            'Hinterachsträger, Querlenker, Auspuff und Heckklappenkante rosten im Streusalzbetrieb schnell.',
            'Feste hintere Bremssättel und poröse Querlenkerbuchsen ab ca. 120.000 km einplanen.'
          ],
          beforeYouBuy: [
            'Hinterachsträger, Schweller und Achsaufnahmen unbedingt auf einer Bühne prüfen.',
            'Heckklappe rund um die Kennzeichenleiste auf Lackbläschen kontrollieren.',
            'Prüfen, ob bereits eine zusätzliche Unterboden- oder Hohlraumkonservierung gemacht wurde.'
          ]
        },
        ru: {
          headline: 'Выносливая механика — внимательно осмотрите днище на коррозию',
          strengths: [
            'Крепкие элементы подвески, ступичные подшипники и долговечная электрика.',
            'Простая конструкция обеспечивает низкий процент поломок на техосмотрах.'
          ],
          watchouts: [
            'Задний подрамник, рычаги, выхлоп и кромка крышки багажника быстро ржавеют от реагентов.',
            'После 120 тыс. км встречаются закисшие задние суппорты и уставшие сайлентблоки.'
          ],
          beforeYouBuy: [
            'Обязательно осмотрите задний подрамник, пороги и крепления подвески на подъёмнике.',
            'Проверьте крышку багажника вокруг подсветки номера на вздутия краски.',
            'Уточните, делалась ли дополнительная антикоррозийная обработка.'
          ]
        }
      }
    },
    dossierGroups: {
      'standard-chassis': ['buildQualityRust']
    },

    sharedGearboxes: {
      '5-mt-sc': {
        category: 'manual',
        label: { en: '5-Speed Manual', de: '5-Gang-Schaltgetriebe', ru: '5-ст. Механика' },
        shortLabel: { en: '5-MT', de: '5-Gang', ru: '5-МКПП' },
        subLabel: {
          en: 'F5M41 · 5-Speed Manual',
          de: 'F5M41 · 5-Gang-Schaltgetriebe',
          ru: 'F5M41 · 5-ст. Механика'
        },
        specOverrides: { gearbox: '@manual5', clutchDmf: '@singleClutch' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: {
                    en: 'Mitsubishi F5M41 5-Speed Manual',
                    de: 'Mitsubishi F5M41 5-Gang-Schaltgetriebe',
                    ru: 'Mitsubishi F5M41 5-ст. МКПП'
                  }
                },
                {
                  k: 'gearsStages',
                  v: { en: '5 Forward + Reverse', de: '5 Vorwärts + Rückwärts', ru: '5 вперёд + задняя' }
                },
                {
                  k: 'fluidService',
                  v: {
                    en: '75W-80 GL-4 (~90,000–120,000 km)',
                    de: '75W-80 GL-4 (~90.000–120.000 km)',
                    ru: '75W-80 GL-4 (~90–120 тыс. км)'
                  }
                }
              ],
              note: {
                en: 'Simple, bulletproof single-clutch manual with zero dual-mass flywheel replacement expense.',
                de: 'Einfaches, langlebiges Schaltgetriebe ohne Zweimassenschwungrad-Kosten.',
                ru: 'Простая надёжная механика без дорогого двухмассового маховика.'
              }
            }
          }
        }
      },
      '6-mt-dmf': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: {
          en: 'W6MBA · 6-Speed Manual + DMF',
          de: 'W6MBA · 6-Gang-Schaltgetriebe + ZMS',
          ru: 'W6MBA · 6-ст. МКПП + ДММ'
        },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: {
                    en: '6-Speed Diesel Manual (DMF)',
                    de: '6-Gang-Diesel-Schaltgetriebe (ZMS)',
                    ru: '6-ст. дизельная МКПП (ДММ)'
                  }
                },
                {
                  k: 'gearsStages',
                  v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' }
                },
                {
                  k: 'fluidService',
                  v: {
                    en: '75W-80 GL-4 (~100,000 km)',
                    de: '75W-80 GL-4 (~100.000 km)',
                    ru: '75W-80 GL-4 (~100 тыс. км)'
                  }
                }
              ],
              note: {
                en: 'Long 6th gear relaxes highway revs and fuel burn; budget dual-mass flywheel wear past 150,000 km.',
                de: 'Langer 6. Gang senkt Drehzahl und Verbrauch auf der Autobahn; ZMS ab 150.000 km einplanen.',
                ru: 'Длинная 6-я передача снижает обороты на трассе; маховик служит около 150+ тыс. км.'
              }
            }
          }
        }
      },
      'cvt-invecs': {
        category: 'automatic',
        label: {
          en: 'INVECS-III CVT',
          de: 'INVECS-III CVT-Automatik',
          ru: 'Вариатор INVECS-III CVT'
        },
        shortLabel: { en: 'CVT', de: 'CVT', ru: 'CVT' },
        subLabel: {
          en: 'Jatco JF016E · Belt CVT',
          de: 'Jatco JF016E · CVT-Automatik',
          ru: 'Jatco JF016E · Клиноременной вариатор'
        },
        specOverrides: { gearbox: '@cvt', clutchDmf: '@torqueConv' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: {
                    en: 'Jatco JF016E INVECS-III CVT',
                    de: 'Jatco JF016E INVECS-III CVT',
                    ru: 'Jatco JF016E INVECS-III CVT'
                  }
                },
                {
                  k: 'gearsStages',
                  v: {
                    en: 'Stepless (6 Simulated Steps)',
                    de: 'Stufenlos (6 simulierte Stufen)',
                    ru: 'Бесступенчатый (6 виртуал. передач)'
                  }
                },
                {
                  k: 'fluidService',
                  v: {
                    en: 'NS-3 / J4 CVT Fluid (~60,000 km)',
                    de: 'NS-3 / J4 CVT-Öl (~60.000 km)',
                    ru: 'Жидкость NS-3 / J4 (~60 тыс. км)'
                  }
                }
              ],
              note: {
                en: 'Smooth around town when serviced every 60,000 km, but flares revs under hard acceleration and dislikes heavy towing.',
                de: 'Im Stadtverkehr sanft bei regelmäßigem Ölwechsel alle 60.000 km; unter Vollgas aber deutliches Aufheulen.',
                ru: 'Плавен в городе при замене масла каждые 60 тыс. км, но гудит на разгоне и не любит перегруз.'
              }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 6.4,
            badges: {
              en: ['Smooth City CVT', '60k Fluid Must'],
              de: ['Sanftes CVT', '60k Ölwechsel'],
              ru: ['Плавный CVT', 'ТО раз в 60к']
            }
          }
        },
        dossier: {
          en: {
            headline: 'Jatco JF016E CVT — Strict 60,000 km Fluid Changes Essential',
            strengths: ['Smooth, step-free urban driving with relaxed cruising rpm.'],
            watchouts: [
              'Whining, shuddering, or slipping under load points to neglected CVT fluid or belt wear.',
              'Rebuilds typically cost €2,200–€3,500.'
            ],
            beforeYouBuy: [
              'Accelerate steadily on a highway ramp and listen for high-pitched metallic whine.',
              'Confirm documented CVT fluid (J4/NS-3) changes every 60,000 km.'
            ]
          },
          de: {
            headline: 'Jatco JF016E CVT — Ölwechsel alle 60.000 km zwingend',
            strengths: ['Sehr ruhiges, stufenfreies Fahren im Stadtverkehr.'],
            watchouts: [
              'Jaulen, Ruckeln oder Durchrutschen unter Last deuten auf altes CVT-Öl oder Riemenverschleiß hin.',
              'Eine Überholung kostet typischerweise 2.200–3.500 €.'
            ],
            beforeYouBuy: [
              'Auf einer Auffahrt kräftig beschleunigen und auf helles metallisches Jaulen achten.',
              'Belege für CVT-Ölwechsel (J4/NS-3) alle 60.000 km prüfen.'
            ]
          },
          ru: {
            headline: 'Вариатор Jatco JF016E — обязательная замена жидкости каждые 60 тыс. км',
            strengths: ['Очень плавная езда в городе без рывков переключений.'],
            watchouts: [
              'Вой, вибрации или пробуксовка под нагрузкой говорят об износе ремня или старом масле.',
              'Капремонт вариатора обходится в €2 200–3 500.'
            ],
            beforeYouBuy: [
              'Плавно и резко разгонитесь на трассе, прислушайтесь к возможному гулу.',
              'Требуйте подтверждение замены жидкости CVT (J4/NS-3) каждые 60 тыс. км.'
            ]
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
              action: { en: 'J4 / NS-3 CVT fluid drain & filter refresh', de: 'J4 / NS-3 CVT-Getriebeöl- & Filterwechsel', ru: 'Замена жидкости CVT J4 / NS-3 и фильтра' },
              cost: '€260–€420'
            }
          ],
          critical: [
            {
              when: { en: '140,000–200,000 km', de: '140.000–200.000 km', ru: '140–200 тыс. км' },
              action: { en: 'CVT steel push-belt & pulley bearing overhaul', de: 'CVT-Schubgliederband & Lager überholen', ru: 'Ремонт ремня и подшипников конусов CVT' },
              cost: '€2,200–€3,500',
              risk: { en: 'Severe shudder or sudden loss of drive', de: 'Starkes Ruckeln oder Ausfall des Vortriebs', ru: 'Рывки или внезапная потеря тяги' },
              damage: '€3,500+'
            }
          ]
        }
      },
      '6-at-awd': {
        category: 'automatic',
        label: { en: '6-Speed Torque Auto', de: '6-Stufen-Wandlerautomatik', ru: '6-ст. Автомат' },
        shortLabel: { en: '6-AT', de: '6-AT', ru: '6-АКПП' },
        subLabel: {
          en: 'Jatco JF613E · Hydraulic Torque Auto',
          de: 'Jatco JF613E · Wandlerautomatik',
          ru: 'Jatco JF613E · Классический гидроавтомат'
        },
        specOverrides: { gearbox: '@auto6', clutchDmf: '@torqueConv' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: {
                    en: 'Jatco JF613E 6-Speed Torque Converter',
                    de: 'Jatco JF613E 6-Stufen-Wandlerautomatik',
                    ru: 'Jatco JF613E 6-ст. гидроавтомат'
                  }
                },
                {
                  k: 'gearsStages',
                  v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' }
                },
                {
                  k: 'fluidService',
                  v: {
                    en: 'ATF-J3 (~60,000–80,000 km)',
                    de: 'ATF-J3 (~60.000–80.000 km)',
                    ru: 'ATF-J3 (~60–80 тыс. км)'
                  }
                }
              ],
              note: {
                en: 'Conventional heavy-duty 6-speed torque converter handling the 2.2 DI-D’s 360 Nm cleanly.',
                de: 'Kräftige klassische 6-Stufen-Wandlerautomatik, die die 360 Nm des 2.2 DI-D souverän verdaut.',
                ru: 'Прочный классический 6-ст. автомат, спокойно переваривающий 360 Н·м.'
              }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 8.1,
            badges: {
              en: ['Robust 6-AT', '360 Nm Rated'],
              de: ['Robuste 6-AT', '360 Nm fest'],
              ru: ['Надёжный 6-АКПП', 'Держит 360 Н·м']
            }
          }
        }
      }
    },

    engines: [
      {
        id: '1.6-mivec-117',
        defaultGearboxId: '5-mt-sc',
        gearboxes: [{ id: '5-mt-sc', isDefault: true }],
        buyerFitGroup: 'petrol-16',
        dossierGroup: 'standard-chassis',
        isDefault: true,
        fuelType: 'petrol',
        hp: 117,
        drivetrain: 'FWD',
        engineBadge: '1.6L MIVEC • 117 HP',
        engineSubLabel: {
          en: '1.6L 4A92 Naturally Aspirated (06/2010–08/2019) • 5-MT • 154 Nm',
          de: '1.6L 4A92 Sauger (06/2010–08/2019) • 5-Gang • 154 Nm',
          ru: '1.6L 4A92 Атмосферник (06/2010–08/2019) • 5-МКПП • 154 Н·м'
        },
        originalMsrp: { en: '€19,990 New', de: '19.990 € Neu', ru: '€19 990 новый' },
        estUsedPrice: '€11,800',
        perkLabel: {
          en: 'Bulletproof Chain NA • Top Resale',
          de: 'Robuster Ketten-Sauger • Top Werterhalt',
          ru: 'Надёжный цепной мотор • Высокая ликвидность'
        },
        remarkablePositives: {
          en: [
            'Bulletproof naturally aspirated 4A92 chain engine',
            'Simple 5-MT with zero dual-mass flywheel',
            'Easy high entry and compact 4.36 m length',
            'Strong German resale value and steady demand',
            'Low real-world 6.3–7.1 L/100km petrol bills'
          ],
          de: [
            'Extrem robuster 4A92-Sauger mit Steuerkette',
            'Einfache 5-Gang-Schaltung ohne ZMS-Risiko',
            'Bequemer Einstieg und handliche 4,36 m Länge',
            'Starker Werterhalt und schnelle Wiederverkäuflichkeit',
            'Sparsamer Praxisverbrauch von 6,3–7,1 L/100km'
          ],
          ru: [
            'Очень надёжный цепной атмосферник 4A92',
            'Простая 5-МКПП без двухмассового маховика',
            'Высокая посадка и компактные 4,36 м',
            'Отличная ликвидность на вторичном рынке',
            'Умеренный расход 6,3–7,1 л/100 км'
          ]
        },
        notableNegatives: {
          en: [
            'Modest 154 Nm requires downshifts on hills',
            'Audible wind and engine noise past 120 km/h',
            'Thin factory underbody sealing invites winter rust',
            'Hard lower plastics look dated next to rivals',
            'No 6th gear raises motorway cruising revs'
          ],
          de: [
            'Schmale 154 Nm erfordern Schalten am Berg',
            'Hörbare Wind- und Motorgeräusche ab 120 km/h',
            'Dünner Werks-Unterbodenschutz fördert Winterrost',
            'Viel Hartplastik wirkt neben Gegnern schlicht',
            'Fehlender 6. Gang sorgt für höhere Autobahndrehzahl'
          ],
          ru: [
            'Скромные 154 Н·м требуют пониженных передач',
            'Слышны шум ветра и мотора выше 120 км/ч',
            'Слабый заводской антикор боится соли',
            'Жёсткий пластик салона выглядит простовато',
            'Нет 6-й передачи для тихой трассы'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.6L I4 MIVEC (Chain)',
            de: '1.6L Reihenvierzylinder MIVEC (Kette)',
            ru: '1.6L R4 MIVEC (Цепь)'
          },
          forcedInduction: '@na',
          injection: '@port',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '1,200 kg',
          sprint0100: '11.5 s',
          topSpeed: '183 km/h',
          peakTorque: '154 Nm @ 4,000 rpm',
          passingPunch: {
            en: 'Calm · Needs Downshifts',
            de: 'Ruhig · Braucht Drehzahl',
            ru: 'Спокойная · Нужны обороты'
          },
          realWorldFuel: '6.3–7.1 L/100km',
          tankRange: '63 L (~940 km)',
          euroNorm: 'Euro 5 / Euro 6',
          taxInsurance: '@tierLow',
          timingDrive: '@chain',
          serviceWear: '@tierVeryLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.8,
            badges: {
              en: ['Chain 4A92 NA', 'No Turbo / DPF'],
              de: ['Ketten-4A92-Sauger', 'Ohne Turbo/DPF'],
              ru: ['Цепной 4A92', 'Без турбины и DPF']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.6L Inline-4 MIVEC Naturally Aspirated (4A92)',
                      de: '1.6L Reihenvierzylinder MIVEC Sauger (4A92)',
                      ru: '1.6L рядный 4-цил. MIVEC атмосферный (4A92)'
                    }
                  },
                  { k: 'displacement', v: '1,590 cc' },
                  {
                    k: 'output',
                    v: { en: '86 kW (117 HP)', de: '86 kW (117 PS)', ru: '86 кВт (117 л.с.)' }
                  },
                  {
                    k: 'fuelTiming',
                    v: {
                      en: 'Petrol · Timing Chain',
                      de: 'Benzin · Steuerkette',
                      ru: 'Бензин · Цепь ГРМ'
                    }
                  }
                ],
                note: {
                  en: 'One of the most dependable compact-SUV petrol engines of its decade — simple port injection and robust timing chain.',
                  de: 'Einer der zuverlässigsten Kompakt-SUV-Benziner seiner Zeit — einfache Saugrohreinspritzung und solide Kette.',
                  ru: 'Один из самых надёжных бензиновых моторов среди компактных кроссоверов своего поколения.'
                }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Ultra-Reliable 4A92 Chain Petrol Built for Easy Ownership',
                strengths: [
                  'No turbocharger, dual-mass flywheel, or particulate filter failures.',
                  'Routinely exceeds 250,000 km with simple annual oil changes.'
                ],
                watchouts: [
                  'Higher mileage examples can show minor valve-cover weeping or exhaust flex-pipe rust.',
                  'Modest 154 Nm torque requires working the 5-speed gearbox when fully loaded.'
                ],
                beforeYouBuy: [
                  'Start completely cold and listen briefly for timing chain rattle.',
                  'Inspect oil filler cap and dipstick for clean level (rare oil burning on abused engines).',
                  'Check stamped annual service history and inspect the underbody for rust.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual synthetic oil & filter service', cost: '€150–€210', ifIgnored: 'Varnish & ring sticking', damageCost: '€450+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Iridium spark plugs & brake fluid flush', cost: '€170–€240', ifIgnored: 'Misfires & ABS wear', damageCost: '€500–€850' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Coolant flush, belt & underbody wax check', cost: '€240–€390', ifIgnored: 'Subframe rust & belt wear', damageCost: '€900–€1,700' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Clutch kit & rear brake caliper overhaul', cost: '€520–€790', ifIgnored: 'Clutch slip / seized brakes', damageCost: '€1,000+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Exhaust flex section & multi-link bushes', cost: '€420–€720', ifIgnored: 'MOT emissions/rust fail', damageCost: '€950+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain tensioner & valve clearance check', cost: '€580–€980', ifIgnored: 'Noisy valvetrain / chain slack', damageCost: '€1,900–€3,000' }
                ]
              },
              de: {
                headline: 'Extrem zuverlässiger 4A92-Ketten-Sauger für Sorgenfrei-Alltag',
                strengths: [
                  'Kein Turbolader, kein Zweimassenschwungrad und kein Partikelfilter-Risiko.',
                  'Erreicht bei jährlichem Ölwechsel mühelos 250.000+ km.'
                ],
                watchouts: [
                  'Im Alter schwitzt gelegentlich die Ventildeckeldichtung; Auspuffrohre rosten gern durch.',
                  'Knappe 154 Nm erfordern auf Landstraße und Autobahn häufigeres Herunterschalten.'
                ],
                beforeYouBuy: [
                  'Kaltstart abwarten und kurz auf mögliches Kettenrasseln achten.',
                  'Ölstand prüfen und jährliche Ölwechsel-Einträge im Serviceheft abgleichen.',
                  'Unbedingt den Unterboden und die Hinterachse auf Rost kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Öl- & Filterservice', cost: '150–210 €', ifIgnored: 'Ölkohleablagerungen', damageCost: '450 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen & Bremsflüssigkeit', cost: '170–240 €', ifIgnored: 'Zündaussetzer & ABS-Verschleiß', damageCost: '500–850 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Kühlmittel, Riemen & Unterbodenschutz erneuern', cost: '240–390 €', ifIgnored: 'Rost am Hinterachsträger', damageCost: '900–1.700 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kupplungssatz & hintere Bremssättel prüfen', cost: '520–790 €', ifIgnored: 'Rutschen / feste Bremse', damageCost: '1.000 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Auspuff-Flexrohr & Hinterachsbuchsen', cost: '420–720 €', ifIgnored: 'HU-Mangel durch Rost/Lärm', damageCost: '950 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Kettenspanner & Ventilspiel prüfen', cost: '580–980 €', ifIgnored: 'Ventiltickern / Kettenspiel', damageCost: '1.900–3.000 €' }
                ]
              },
              ru: {
                headline: 'Сверхнадёжный цепной 4A92 — эталон простой эксплуатации',
                strengths: [
                  'Нет турбины, двухмассового маховика и сажевого фильтра.',
                  'Спокойно проходит 250 000+ км при обычной ежегодной замене масла.'
                ],
                watchouts: [
                  'На больших пробегах встречается запотевание клапанной крышки и коррозия выхлопа.',
                  'Скромные 154 Н·м требуют активной работы 5-МКПП на обгонах.'
                ],
                beforeYouBuy: [
                  'Запустите полностью холодный мотор и послушайте цепь ГРМ.',
                  'Проверьте уровень масла и историю ежегодных замен.',
                  'Обязательно осмотрите подрамник и пороги на ржавчину.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное ТО: масло и фильтры', cost: '€150–210', ifIgnored: 'Отложения и износ колец', damageCost: '€450+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи и тормозная жидкость', cost: '€170–240', ifIgnored: 'Пропуски и коррозия ABS', damageCost: '€500–850' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Антифриз, ремень и антикор днища', cost: '€240–390', ifIgnored: 'Коррозия подрамника', damageCost: '€900–1 700' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Сцепление и профилактика задних суппортов', cost: '€520–790', ifIgnored: 'Пробуксовка / клин тормозов', damageCost: '€1 000+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Гофра выхлопа и задние сайлентблоки', cost: '€420–720', ifIgnored: 'Отказ техосмотра', damageCost: '€950+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Натяжитель цепи и проверка зазоров клапанов', cost: '€580–980', ifIgnored: 'Стук клапанов / растяжение цепи', damageCost: '€1 900–3 000' }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 8.3,
            badges: { en: ['Simple 5-MT', 'No DMF Cost'], de: ['Einfache 5-Gang', 'Ohne ZMS'], ru: ['Простая 5-МКПП', 'Без ДММ'] }
          },
          buildQualityRust: {
            score: 6.2,
            badges: { en: ['Check Subframe', 'Tough Links'], de: ['Rost prüfen', 'Robuste Lager'], ru: ['Проверить антикор', 'Крепкая подвеска'] }
          },
          electronicsReliability: {
            score: 8.4,
            badges: { en: ['Minimal Faults', 'Simple Wiring'], de: ['Sehr wenig Fehler', 'Klare Elektrik'], ru: ['Минимум сбоев', 'Простая сеть'] }
          },
          rideNoiseComfort: {
            score: 6.4,
            badges: { en: ['~71 dB Highway', 'High Seating'], de: ['~71 dB Autobahn', 'Hoher Sitz'], ru: ['~71 дБ трасса', 'Высокий сидя'] }
          },
          interiorQualityFeatures: {
            score: 5.9,
            badges: { en: ['Hard Plastics', 'Physical Dials'], de: ['Viel Hartplastik', 'Echte Regler'], ru: ['Жёсткий пластик', 'Физ. крутилки'] }
          },
          visibilityManeuverability: {
            score: 7.4,
            badges: { en: ['4.36m Compact', '10.6m Turning'], de: ['4,36m kompakt', '10,6m Wendekreis'], ru: ['Компакт 4,36 м', 'Разворот 10,6 м'] }
          },
          safetyProtection: {
            score: 7.4,
            badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] }
          },
          passengerSpaceErgonomics: {
            score: 7.3,
            badges: { en: ['2.67m Wheelbase', 'Good Rear Knees'], de: ['2,67m Radstand', 'Guter Fondplatz'], ru: ['База 2,67 м', 'Просторно сзади'] }
          },
          interiorBootSpace: {
            score: 6.6,
            badges: { en: ['406L / 1,206L', '60/40 Fold'], de: ['406L / 1.206L', '60/40 klappbar'], ru: ['406 / 1 206 л', 'Спинка 60/40'] }
          },
          payloadTowing: {
            score: 7.0,
            badges: { en: ['1,200 kg Braked', '80 kg Roof'], de: ['1.200 kg Zuglast', '80 kg Dach'], ru: ['Прицеп 1 200 кг', 'Крыша 80 кг'] }
          },
          accelerationOvertaking: {
            score: 4.9,
            badges: { en: ['11.5s 0–100 km/h', '183 km/h Vmax'], de: ['11,5s 0–100 km/h', '183 km/h Vmax'], ru: ['11,5с до 100 км/ч', '183 км/ч макс.'] }
          },
          midRangeTorquePassing: {
            score: 4.6,
            badges: { en: ['154 Nm @ 4,000 rpm', 'Needs Revs'], de: ['154 Nm bei 4.000/min', 'Braucht Drehzahl'], ru: ['154 Н·м / 4 000 об.', 'Любит обороты'] }
          },
          handlingAgility: {
            score: 6.3,
            badges: { en: ['Safe & Upright', 'Modest Grip'], de: ['Sicher & Gutmütig', 'Moderate Kurve'], ru: ['Безопасно', 'Без азарта'] }
          },
          brakingPerformance: {
            score: 7.1,
            badges: { en: ['~37.0m 100–0', '4× Disc Brakes'], de: ['~37,0m 100–0', '4× Scheiben'], ru: ['~37,0 м 100–0', '4× диски'] }
          },
          efficiencyFuel: {
            score: 6.9,
            badges: { en: ['6.3–7.1 L/100km', '940 km Range'], de: ['6,3–7,1 L/100km', '940 km Reichw.'], ru: ['6,3–7,1 л/100 км', 'Запас 940 км'] }
          },
          taxInsuranceNorm: {
            score: 7.8,
            badges: { en: ['Low 1.6 Tax', 'Cheap Insurance'], de: ['Günstige Steuer', 'Faire Klasse'], ru: ['Низкий налог', 'Дешёвая страх.'] }
          },
          maintenanceRepairCosts: {
            score: 8.9,
            badges: { en: ['Very Low Bills', 'No Turbo / DMF'], de: ['Sehr günstig', 'Ohne Turbo/ZMS'], ru: ['Очень дёшево', 'Без турбины'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'Iridium spark plugs & coolant inspection', de: 'Zündkerzen wechseln & Kühlmittel prüfen', ru: 'Замена свечей и проверка антифриза' },
                  cost: '€160–€230'
                },
                {
                  when: { en: 'Every 3–4 yrs', de: 'Alle 3–4 Jahre', ru: 'Каждые 3–4 года' },
                  action: { en: 'Underbody wax & rear subframe rust protection', de: 'Unterbodenschutz & Hinterachs-Konservierung', ru: 'Антикоррозийная обработка днища и подрамника' },
                  cost: '€180–€320'
                }
              ],
              critical: [
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: { en: 'Exhaust manifold/pipe flanges & flex section rust', de: 'Auspuffflansche & Flexrohr durch Rost erneuern', ru: 'Коррозия фланцев и гофры выхлопной системы' },
                  cost: '€240–€420',
                  risk: { en: 'Loud exhaust leak & failed emissions test', de: 'Lauter Auspuff & HU-/AU-Mangel', ru: 'Шум выхлопа и провал техосмотра' },
                  damage: '€650–€1,100'
                },
                {
                  when: { en: '120,000–180,000 km', de: '120.000–180.000 km', ru: '120–180 тыс. км' },
                  action: { en: 'Seized rear brake calipers & corroded discs', de: 'Feste hintere Bremssättel & rostige Scheiben', ru: 'Закисание задних суппортов и дисков' },
                  cost: '€380–€620',
                  risk: { en: 'Dragging brake heat & uneven stopping', de: 'Schleifende Bremse & einseitiges Ziehen', ru: 'Перегрев и увод при торможении' },
                  damage: '€850+'
                }
              ]
            }
          },
          depreciationResale: {
            score: 9.2,
            badges: { en: ['Top Resale Value', 'Fast Seller'], de: ['Top Werterhalt', 'Sehr gefragt'], ru: ['Топ-ликвидность', 'Быстро уходит'] }
          }
        }
      },
      {
        id: '2.0-mivec-150',
        defaultGearboxId: '5-mt-sc',
        gearboxes: [
          { id: '5-mt-sc', isDefault: true },
          {
            id: 'cvt-invecs',
            estUsedPrice: '€17,400',
            specOverrides: {
              sprint0100: '11.7 s',
              topSpeed: '190 km/h',
              realWorldFuel: '7.8–8.6 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 4.9,
                badges: { en: ['11.7s 0–100 km/h', '190 km/h Vmax'], de: ['11,7s 0–100 km/h', '190 km/h Vmax'], ru: ['11,7с до 100 км/ч', '190 км/ч макс.'] }
              },
              efficiencyFuel: {
                score: 5.4,
                badges: { en: ['7.8–8.6 L/100km', 'INVECS-III CVT'], de: ['7,8–8,6 L/100km', 'INVECS-III CVT'], ru: ['7,8–8,6 л/100 км', 'Вариатор CVT'] }
              }
            }
          }
        ],
        buyerFitGroup: 'petrol-20',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 150,
        drivetrain: 'FWD',
        engineBadge: '2.0L MIVEC • 150 HP',
        engineSubLabel: {
          en: '2.0L 4J11 Naturally Aspirated (09/2019–05/2021) • 5-MT • 195 Nm',
          de: '2.0L 4J11 Sauger (09/2019–05/2021) • 5-Gang • 195 Nm',
          ru: '2.0L 4J11 Атмосферник (09/2019–05/2021) • 5-МКПП • 195 Н·м'
        },
        originalMsrp: { en: '€21,990 New', de: '21.990 € Neu', ru: '€21 990 новый' },
        estUsedPrice: '€16,400',
        perkLabel: {
          en: 'Final Facelift 2.0 • Euro 6d-TEMP',
          de: 'Letztes Facelift 2.0 • Euro 6d-TEMP',
          ru: 'Финальный 2.0 • Euro 6d-TEMP'
        },
        remarkablePositives: {
          en: [
            'Simple chain-driven 2.0L without turbo or GPF',
            'Noticeably stronger 195 Nm than older 1.6',
            'Latest Euro 6d-TEMP emissions for city zones',
            'Very strong used-market demand and resale',
            'Updated 2019 infotainment and LED lights'
          ],
          de: [
            'Robuster 2.0-Sauger mit Kette ohne Turbo/OPF',
            'Spürbar kräftigere 195 Nm als im 1.6 MIVEC',
            'Moderne Euro-6d-TEMP-Norm für Umweltzonen',
            'Sehr hoher Werterhalt und stabile Nachfrage',
            'Aktuelleres Infotainment und Voll-LED-Licht'
          ],
          ru: [
            'Простой цепной 2.0 без турбины и GPF',
            'Заметно бодрее 195 Н·м против 1.6 MIVEC',
            'Современный стандарт Euro 6d-TEMP',
            'Очень высокая ликвидность на рынке',
            'Обновлённая мультимедиа и LED-оптика'
          ]
        },
        notableNegatives: {
          en: [
            'Thirsty 7.4–8.2 L/100km real petrol consumption',
            'Optional CVT drones loudly under hard throttle',
            'Still lacks a 6th gear on manual cars',
            'Older platform cabin feels dated inside',
            'High used prices close to newer turbo rivals'
          ],
          de: [
            'Durstiger Praxisverbrauch von 7,4–8,2 L/100km',
            'Optionales CVT heult unter Vollgas spürbar auf',
            'Weiterhin nur 5 Gänge im Handschalter',
            'Älteres Grundkonzept im Innenraum spürbar',
            'Hohes Gebrauchtpreisniveau nah an Turbo-Rivalen'
          ],
          ru: [
            'Повышенный расход 7,4–8,2 л/100 км',
            'Опциональный вариатор гудит при разгоне',
            'У механики по-прежнему нет 6-й передачи',
            'Устаревшая архитектура салона',
            'Высокая цена на вторичке'
          ]
        },
        specOverrides: {
          engineName: {
            en: '2.0L I4 MIVEC (Chain)',
            de: '2.0L Reihenvierzylinder MIVEC (Kette)',
            ru: '2.0L R4 MIVEC (Цепь)'
          },
          forcedInduction: '@na',
          injection: '@port',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '1,300 kg',
          sprint0100: '10.2 s',
          topSpeed: '190 km/h',
          peakTorque: '195 Nm @ 4,200 rpm',
          passingPunch: {
            en: 'Smooth · Stronger Mid-Range',
            de: 'Linear · Kräftiger als 1.6',
            ru: 'Ровная · Бодрее 1.6'
          },
          realWorldFuel: '7.4–8.2 L/100km',
          tankRange: '63 L (~805 km)',
          euroNorm: 'Euro 6d-TEMP',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierVeryLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.7,
            badges: { en: ['Chain 4J11 NA', 'Old-School Tough'], de: ['Ketten-4J11-Sauger', 'Extrem robust'], ru: ['Цепной 4J11', 'Очень живучий'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 MIVEC Naturally Aspirated (4J11)', de: '2.0L Reihenvierzylinder MIVEC Sauger (4J11)', ru: '2.0L рядный 4-цил. MIVEC атмосферный (4J11)' } },
                  { k: 'displacement', v: '1,998 cc' },
                  { k: 'output', v: { en: '110 kW (150 HP)', de: '110 kW (150 PS)', ru: '110 кВт (150 л.с.)' } },
                  { k: 'fuelTiming', v: { en: 'Petrol · Timing Chain', de: 'Benzin · Steuerkette', ru: 'Бензин · Цепь ГРМ' } }
                ],
                note: {
                  en: 'Rare late-model 2.0L port-injected engine with no turbocharger or direct-injection carbon risks.',
                  de: 'Seltener später 2.0-Saugrohreinspritzer ohne Turbolader oder Verkokungsrisiko.',
                  ru: 'Редкий современный 2.0-атмосферник с распределённым впрыском без турбины.'
                }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Old-School 2.0L Simplicity With Modern Euro 6d-TEMP Compliance',
                strengths: [
                  'Zero turbocharger, dual-mass flywheel, or particulate filter headaches.',
                  'Strong 150 HP breathing fixes the 1.6’s sluggish highway overtakes.'
                ],
                watchouts: [
                  'Higher fuel consumption than modern small-displacement turbo crossovers.',
                  'Optional Jatco CVT demands strict 60,000 km fluid changes.'
                ],
                beforeYouBuy: [
                  'Prefer the 5-speed manual unless you have proof of CVT fluid servicing.',
                  'Start dead cold to confirm quiet chain and hydraulic lifter operation.',
                  'Inspect rear subframe and exhaust for early surface rust.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil & filter service', cost: '€160–€220', ifIgnored: 'Accelerated ring varnish', damageCost: '€500+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs & CVT fluid (if equipped)', cost: '€220–€420', ifIgnored: 'Misfires / CVT wear', damageCost: '€2,200+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Coolant flush & underbody wax refresh', cost: '€240–€390', ifIgnored: 'Subframe corrosion', damageCost: '€900–€1,700' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Manual clutch kit or CVT inspection', cost: '€520–€820', ifIgnored: 'Clutch slip / drive loss', damageCost: '€1,500+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Multi-link rear bushes & exhaust section', cost: '€440–€740', ifIgnored: 'Tyre wear & MOT fail', damageCost: '€1,000+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain tensioner & cat check', cost: '€640–€1,080', ifIgnored: 'Emissions fail / chain slack', damageCost: '€2,200–€3,400' }
                ]
              },
              de: {
                headline: 'Bewährte 2.0-Sauger-Technik mit moderner Euro-6d-TEMP-Norm',
                strengths: [
                  'Weder Turbolader noch Zweimassenschwungrad oder OPF verbaut.',
                  '150 PS und 195 Nm beheben die Durchzugsschwäche des 1.6 MIVEC.'
                ],
                watchouts: [
                  'Deutlich durstiger als moderne Downsizing-Turbos.',
                  'Optionales Jatco-CVT verlangt strikte Ölwechsel alle 60.000 km.'
                ],
                beforeYouBuy: [
                  'Im Zweifel den 5-Gang-Handschalter wählen oder CVT-Ölwechsel belegen lassen.',
                  'Kaltstart auf ruhigen Kettenlauf prüfen.',
                  'Unterboden und Auspuffanlage auf frühen Rostansatz kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Öl- & Filterservice', cost: '160–220 €', ifIgnored: 'Ölkohleablagerungen', damageCost: '500 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen & ggf. CVT-Ölwechsel', cost: '220–420 €', ifIgnored: 'Zündaussetzer / CVT-Schaden', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Kühlmittel & Unterbodenschutz auffrischen', cost: '240–390 €', ifIgnored: 'Korrosion am Träger', damageCost: '900–1.700 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kupplungssatz oder CVT-Check', cost: '520–820 €', ifIgnored: 'Rutschen / Vortriebsverlust', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Hinterachsbuchsen & Auspuffteil', cost: '440–740 €', ifIgnored: 'Reifenverschleiß & HU-Mangel', damageCost: '1.000 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Kettenspanner & Katalysator prüfen', cost: '640–1.080 €', ifIgnored: 'AU-Ausfall / Kettenspiel', damageCost: '2.200–3.400 €' }
                ]
              },
              ru: {
                headline: 'Простая классическая конструкция 2.0 с нормой Euro 6d-TEMP',
                strengths: [
                  'Нет турбины, двухмассового маховика и фильтра частиц.',
                  'Заметно веселее едет по трассе, чем базовый 1.6.'
                ],
                watchouts: [
                  'Выше расход топлива, чем у современных турбомоторов.',
                  'Опциональный вариатор Jatco требует масла каждые 60 тыс. км.'
                ],
                beforeYouBuy: [
                  'Выбирайте 5-МКПП либо проверяйте историю обслуживания CVT.',
                  'Убедитесь в тихом холодном запуске цепи.',
                  'Осмотрите днище и выхлоп на раннюю коррозию.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла и фильтров', cost: '€160–220', ifIgnored: 'Отложения в моторе', damageCost: '€500+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи и жидкость CVT (при наличии)', cost: '€220–420', ifIgnored: 'Пропуски / износ CVT', damageCost: '€2 200+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Антифриз и обновление антикора', cost: '€240–390', ifIgnored: 'Ржавчина подрамника', damageCost: '€900–1 700' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Сцепление или диагностика CVT', cost: '€520–820', ifIgnored: 'Пробуксовка / ремонт КПП', damageCost: '€1 500+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Задние сайлентблоки и выхлоп', cost: '€440–740', ifIgnored: 'Износ шин / отказ ТО', damageCost: '€1 000+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Натяжитель цепи и катализатор', cost: '€640–1 080', ifIgnored: 'Ошибки выхлопа / шум цепи', damageCost: '€2 200–3 400' }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 8.3,
            badges: { en: ['Simple 5-MT', 'Optional CVT'], de: ['Einfache 5-Gang', 'Optional CVT'], ru: ['Простая 5-МКПП', 'Опц. CVT'] }
          },
          buildQualityRust: {
            score: 6.6,
            badges: { en: ['Newer 2019+ Body', 'Wax Advised'], de: ['Jüngeres Baujahr', 'Schutz ratsam'], ru: ['Свежий кузов', 'Нужен антикор'] }
          },
          electronicsReliability: {
            score: 8.3,
            badges: { en: ['Low Fault Rate', 'Updated Audio'], de: ['Wenig Störungen', 'Neues Audio'], ru: ['Мало сбоев', 'Новое аудио'] }
          },
          rideNoiseComfort: {
            score: 6.6,
            badges: { en: ['~71 dB Highway', 'High Seating'], de: ['~71 dB Autobahn', 'Hoher Sitz'], ru: ['~71 дБ трасса', 'Высокий сидя'] }
          },
          interiorQualityFeatures: {
            score: 6.2,
            badges: { en: ['8" Display', 'Hard Plastics'], de: ['8"-Display', 'Hartplastik'], ru: ['Экран 8"', 'Жёсткий пластик'] }
          },
          visibilityManeuverability: {
            score: 7.4,
            badges: { en: ['4.36m Compact', '10.6m Turning'], de: ['4,36m kompakt', '10,6m Wendekreis'], ru: ['Компакт 4,36 м', 'Разворот 10,6 м'] }
          },
          safetyProtection: {
            score: 7.6,
            badges: { en: ['5★ Euro NCAP', 'Blind-Spot Opt.'], de: ['5★ Euro NCAP', 'Totwinkel opt.'], ru: ['5★ Euro NCAP', 'Слепые зоны'] }
          },
          passengerSpaceErgonomics: {
            score: 7.3,
            badges: { en: ['2.67m Wheelbase', 'Good Rear Knees'], de: ['2,67m Radstand', 'Guter Fondplatz'], ru: ['База 2,67 м', 'Просторно сзади'] }
          },
          interiorBootSpace: {
            score: 6.6,
            badges: { en: ['406L / 1,206L', '60/40 Fold'], de: ['406L / 1.206L', '60/40 klappbar'], ru: ['406 / 1 206 л', 'Спинка 60/40'] }
          },
          payloadTowing: {
            score: 6.9,
            badges: { en: ['1,300 kg Braked', '80 kg Roof'], de: ['1.300 kg Zuglast', '80 kg Dach'], ru: ['Прицеп 1 300 кг', 'Крыша 80 кг'] }
          },
          accelerationOvertaking: {
            score: 5.8,
            badges: { en: ['10.2s 0–100 km/h', '190 km/h Vmax'], de: ['10,2s 0–100 km/h', '190 km/h Vmax'], ru: ['10,2с до 100 км/ч', '190 км/ч макс.'] }
          },
          midRangeTorquePassing: {
            score: 5.0,
            badges: { en: ['195 Nm @ 4,200 rpm', 'Steady Pull'], de: ['195 Nm bei 4.200/min', 'Linearer Zug'], ru: ['195 Н·м / 4 200 об.', 'Ровная тяга'] }
          },
          handlingAgility: {
            score: 6.4,
            badges: { en: ['Safe & Upright', 'Modest Grip'], de: ['Sicher & Gutmütig', 'Moderate Kurve'], ru: ['Безопасно', 'Без азарта'] }
          },
          brakingPerformance: {
            score: 7.1,
            badges: { en: ['~37.0m 100–0', '4× Disc Brakes'], de: ['~37,0m 100–0', '4× Scheiben'], ru: ['~37,0 м 100–0', '4× диски'] }
          },
          efficiencyFuel: {
            score: 5.8,
            badges: { en: ['7.4–8.2 L/100km', '805 km Range'], de: ['7,4–8,2 L/100km', '805 km Reichw.'], ru: ['7,4–8,2 л/100 км', 'Запас 805 км'] }
          },
          taxInsuranceNorm: {
            score: 7.1,
            badges: { en: ['Euro 6d-TEMP', 'Moderate Tax'], de: ['Euro 6d-TEMP', 'Faire Steuer'], ru: ['Euro 6d-TEMP', 'Средний налог'] }
          },
          maintenanceRepairCosts: {
            score: 8.9,
            badges: { en: ['Very Low Bills', 'No Turbo / DMF'], de: ['Sehr günstig', 'Ohne Turbo/ZMS'], ru: ['Очень дёшево', 'Без турбины'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'Iridium spark plugs & coolant check', de: 'Zündkerzen wechseln & Kühlmittel prüfen', ru: 'Замена свечей и проверка антифриза' },
                  cost: '€170–€240'
                },
                {
                  when: { en: 'Every 3–4 yrs', de: 'Alle 3–4 Jahre', ru: 'Каждые 3–4 года' },
                  action: { en: 'Underbody wax & cavity rust protection', de: 'Unterboden- & Hohlraumkonservierung', ru: 'Антикоррозийная обработка днища' },
                  cost: '€180–€320'
                }
              ],
              critical: [
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: { en: 'Rear subframe & exhaust flange corrosion care', de: 'Rostbehandlung Hinterachse & Auspuffflansch', ru: 'Коррозия подрамника и фланцев выхлопа' },
                  cost: '€240–€480',
                  risk: { en: 'Structural rust or exhaust leak at MOT', de: 'Durchrostung oder Auspuff-Mangel bei HU', ru: 'Коррозия или отказ техосмотра' },
                  damage: '€900–€1,600'
                },
                {
                  when: { en: '120,000–180,000 km', de: '120.000–180.000 km', ru: '120–180 тыс. км' },
                  action: { en: 'Rear brake caliper sliders & corroded discs', de: 'Hintere Bremssättel & Bremsscheiben', ru: 'Закисание задних суппортов и дисков' },
                  cost: '€380–€620',
                  risk: { en: 'Brake drag & uneven wear', de: 'Schleifende Bremse & ungleicher Verschleiß', ru: 'Подклинивание и износ тормозов' },
                  damage: '€850+'
                }
              ]
            }
          },
          depreciationResale: {
            score: 9.2,
            badges: { en: ['High Retention', 'Scarce 2.0 NA'], de: ['Starker Wert', 'Seltener 2.0'], ru: ['Высокий спрос', 'Редкий 2.0'] }
          }
        }
      },
      {
        id: '1.6-did-114',
        defaultGearboxId: '6-mt-dmf',
        gearboxes: [{ id: '6-mt-dmf', isDefault: true }],
        buyerFitGroup: 'diesel-16',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 114,
        drivetrain: 'FWD',
        engineBadge: '1.6L DI-D • 114 HP',
        engineSubLabel: {
          en: '1.6L PSA DV6C Diesel (07/2015–08/2018) • 6-MT • 270 Nm',
          de: '1.6L PSA DV6C-Diesel (07/2015–08/2018) • 6-Gang • 270 Nm',
          ru: '1.6L PSA DV6C Дизель (07/2015–08/2018) • 6-МКПП • 270 Н·м'
        },
        originalMsrp: { en: '€23,990 New', de: '23.990 € Neu', ru: '€23 990 новый' },
        estUsedPrice: '€11,200',
        perkLabel: {
          en: 'Frugal PSA Diesel • 1,160 km Range',
          de: 'Sparsamer PSA-Diesel • 1.160 km Reichweite',
          ru: 'Экономичный дизель • Запас 1 160 км'
        },
        remarkablePositives: {
          en: [
            'Lowest fuel use in ASX at 5.0–5.8 L/100km',
            'Strong 270 Nm low-end pull with 6-speed manual',
            'Long 1,160 km highway range on 63 L tank',
            'Easy upright entry and compact 4.36 m size',
            'Strong 1,400 kg braked towing capacity'
          ],
          de: [
            'Sparsamster ASX mit 5,0–5,8 L/100km Praxisverbrauch',
            'Kräftige 270 Nm ab Leerlauf mit 6-Gang-Schalter',
            'Über 1.150 km Reichweite dank 63-L-Tank',
            'Bequemer Einstieg und kompakte 4,36 m Länge',
            'Ordentliche 1.400 kg Anhängelast (gebremst)'
          ],
          ru: [
            'Самый экономичный ASX: 5,0–5,8 л/100 км',
            'Уверенная тяга 270 Н·м с 6-МКПП',
            'Большой запас хода 1 160 км на баке 63 л',
            'Удобная высокая посадка и компактность',
            'Допустимый прицеп 1 400 кг с тормозами'
          ]
        },
        notableNegatives: {
          en: [
            'Scheduled timing belt kit replacement required',
            'Short city trips risk DPF and EGR clogging',
            'Noticeable wind noise above 120 km/h',
            'Hard lower plastics feel dated inside',
            'Underbody rust needs regular winter checks'
          ],
          de: [
            'Planmäßiger Zahnriemenwechsel fest einzuplanen',
            'Kurzstrecken setzen DPF und AGR-Ventil zu',
            'Hörbare Windgeräusche oberhalb von 120 km/h',
            'Viel Hartplastik im schlichten Cockpit',
            'Unterbodenrost bei Winterbetrieb beobachten'
          ],
          ru: [
            'Требует плановой замены ремня ГРМ',
            'Короткие поездки забивают сажевый фильтр и ЕГР',
            'Слышен шум ветра на скорости выше 120 км/ч',
            'Жёсткий пластик салона выглядит просто',
            'Важно следить за антикором днища'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.6L I4 DI-D DV6C (Belt)',
            de: '1.6L Reihenvierzylinder DI-D (Riemen)',
            ru: '1.6L R4 DI-D DV6C (Ремень)'
          },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,400 kg',
          sprint0100: '11.2 s',
          topSpeed: '182 km/h',
          peakTorque: '270 Nm @ 1,750 rpm',
          passingPunch: {
            en: 'Strong · Low-Rev Pull',
            de: 'Kräftig · Guter Durchzug',
            ru: 'Хорошая · Тяга с низов'
          },
          realWorldFuel: '5.0–5.8 L/100km',
          tankRange: '63 L (~1,160 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          timingDrive: '@belt',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.7,
            badges: { en: ['PSA DV6C 8V', 'Belt-Driven'], de: ['PSA-DV6C 8V', 'Zahnriemen'], ru: ['PSA DV6C 8V', 'Ремень ГРМ'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.6L Inline-4 PSA DV6C Turbo Diesel (9HD)', de: '1.6L Reihenvierzylinder PSA DV6C Turbodiesel (9HD)', ru: '1.6L рядный 4-цил. PSA DV6C турбодизель (9HD)' } },
                  { k: 'displacement', v: '1,560 cc' },
                  { k: 'output', v: { en: '84 kW (114 HP)', de: '84 kW (114 PS)', ru: '84 кВт (114 л.с.)' } },
                  { k: 'fuelTiming', v: { en: 'Diesel · Timing Belt', de: 'Diesel · Zahnriemen', ru: 'Дизель · Ремень ГРМ' } }
                ],
                note: {
                  en: 'Proven 8-valve PSA 1.6 HDi unit adopted by Mitsubishi — very frugal and robust once timing belt and injector seals stay maintained.',
                  de: 'Bewährter 8-Ventil-PSA-Diesel — sehr sparsam und langlebig bei pünktlichem Zahnriemenwechsel.',
                  ru: 'Проверенный 8-клапанный дизель PSA — очень экономичный при своевременной замене ремня ГРМ.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Frugal 8-Valve PSA 1.6 Diesel — Watch Belt & Injector Seals',
                strengths: [
                  'Updated 8-valve DV6C resolved early 16-valve chain issues.',
                  'Exceptional 5.0–5.8 L/100km economy in a compact SUV.'
                ],
                watchouts: [
                  'Timing belt and water pump must be changed around 120,000–140,000 km or 8–10 years.',
                  'Black tar around injectors signals leaking copper sealing washers.'
                ],
                beforeYouBuy: [
                  'Remove the engine cover and check around all 4 injectors for black soot deposits.',
                  'Ask for timing belt and water pump invoice on cars over 7 years old.',
                  'Check underbody rust and test clutch bite for dual-mass flywheel vibration.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual low-SAPS oil & filter service', cost: '€190–€260', ifIgnored: 'DPF ash & turbo feed wear', damageCost: '€650+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Fuel filter & injector seal inspection', cost: '€190–€280', ifIgnored: 'Leaking copper washers', damageCost: '€700–€1,200' },
                  { tier: 'orange', km: '90,000–140,000 km / 8–10 yrs', action: 'Timing belt kit + water pump replacement', cost: '€540–€790', ifIgnored: 'Belt snap destroys engine', damageCost: '€2,600–€4,200' },
                  { tier: 'orange', km: '140,000–175,000 km / 9–12 yrs', action: 'Clutch + dual-mass flywheel & Eolys fluid check', cost: '€920–€1,450', ifIgnored: 'DPF regen failure / judder', damageCost: '€1,600+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'DPF cleaning & underbody rust protection', cost: '€480–€820', ifIgnored: 'MOT failure & blocked DPF', damageCost: '€1,500–€2,200' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Turbo oil feed & injectors overhaul', cost: '€950–€1,550', ifIgnored: 'Turbo bearing wear / smoke', damageCost: '€2,400–€3,600' }
                ]
              },
              de: {
                headline: 'Sparsamer PSA-1.6-Diesel (8V) — Zahnriemen & Injektor-Dichtringe prüfen',
                strengths: [
                  'Überarbeiteter 8-Ventiler ohne die alten 16V-Kettenprobleme.',
                  'Sehr sparsame 5,0–5,8 L/100km für ein Kompakt-SUV.'
                ],
                watchouts: [
                  'Zahnriemen inklusive Wasserpumpe spätestens alle 120–140 Tkm oder 8–10 Jahre wechseln.',
                  'Schwarze Verkokung an den Injektoren deutet auf undichte Kupferdichtringe hin.'
                ],
                beforeYouBuy: [
                  'Motorabdeckung abnehmen und alle 4 Injektoren auf schwarzen Teer prüfen.',
                  'Bei über 7 Jahre alten Autos nach der Zahnriemen-Rechnung fragen.',
                  'Unterboden auf Rost und Kupplung auf ZMS-Vibrationen testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Öl- & Filterservice', cost: '190–260 €', ifIgnored: 'DPF-Beladung & Ölkohle', damageCost: '650 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Dieselfilter & Injektordichtungen prüfen', cost: '190–280 €', ifIgnored: 'Undichte Kupferringe', damageCost: '700–1.200 €' },
                  { tier: 'orange', km: '90.000–140.000 km / 8–10 J.', action: 'Zahnriemen-Kit inkl. Wasserpumpe wechseln', cost: '540–790 €', ifIgnored: 'Riemenriss / Motorschaden', damageCost: '2.600–4.200 €' },
                  { tier: 'orange', km: '140.000–175.000 km / 9–12 J.', action: 'Kupplung + ZMS & Additivstand prüfen', cost: '920–1.450 €', ifIgnored: 'DPF-Störung / Ruckeln', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'DPF-Reinigung & Unterbodenschutz', cost: '480–820 €', ifIgnored: 'HU-Mangel / verstopfter DPF', damageCost: '1.500–2.200 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Turbo-Ölleitung & Injektoren überholen', cost: '950–1.550 €', ifIgnored: 'Turboschaden / Rauch', damageCost: '2.400–3.600 €' }
                ]
              },
              ru: {
                headline: 'Экономичный дизель PSA 1.6 (8V) — следите за ремнём и форсунками',
                strengths: [
                  'Обновлённая 8-клапанная версия избавлена от проблем раннего 16V.',
                  'Отличный расход 5,0–5,8 л/100 км для кроссовера.'
                ],
                watchouts: [
                  'Ремень ГРМ с помпой нужно менять раз в 120–140 тыс. км или 8–10 лет.',
                  'Чёрный нагар вокруг форсунок говорит о пробое медных шайб.'
                ],
                beforeYouBuy: [
                  'Снимите крышку и осмотрите посадочные места всех 4 форсунок.',
                  'На машинах старше 7 лет требуйте чек о замене ремня ГРМ.',
                  'Осмотрите днище на коррозию и проверьте маховик на вибрации.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное ТО: малозольное масло и фильтры', cost: '€190–260', ifIgnored: 'Зола в DPF', damageCost: '€650+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Топливный фильтр и проверка шайб форсунок', cost: '€190–280', ifIgnored: 'Прогар шайб и нагар', damageCost: '€700–1 200' },
                  { tier: 'orange', km: '90–140 тыс. км / 8–10 лет', action: 'Замена комплекта ремня ГРМ с помпой', cost: '€540–790', ifIgnored: 'Обрыв ремня', damageCost: '€2 600–4 200' },
                  { tier: 'orange', km: '140–175 тыс. км / 9–12 лет', action: 'Сцепление + ДММ и проверка присадки DPF', cost: '€920–1 450', ifIgnored: 'Сбой регенерации / дрожь', damageCost: '€1 600+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Мойка DPF и антикор днища', cost: '€480–820', ifIgnored: 'Забитый DPF и провал ТО', damageCost: '€1 500–2 200' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Трубка маслоподачи турбины и форсунки', cost: '€950–1 550', ifIgnored: 'Износ турбины / дым', damageCost: '€2 400–3 600' }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 7.7,
            badges: { en: ['6-MT Long Ratio', 'Budget DMF'], de: ['6-Gang lang', 'ZMS beachten'], ru: ['Длинная 6-МКПП', 'Бюджет на ДММ'] }
          },
          buildQualityRust: {
            score: 6.3,
            badges: { en: ['Check Subframe', 'Tough Links'], de: ['Rost prüfen', 'Robuste Lager'], ru: ['Проверить антикор', 'Крепкая подвеска'] }
          },
          electronicsReliability: {
            score: 7.9,
            badges: { en: ['Simple Bus', 'Few Issues'], de: ['Einfache Elektrik', 'Wenig Fehler'], ru: ['Простая сеть', 'Мало сбоев'] }
          },
          rideNoiseComfort: {
            score: 6.6,
            badges: { en: ['Lower 6th Revs', '~70 dB Cruise'], de: ['Ruhiger 6. Gang', '~70 dB Reise'], ru: ['Тихая 6-я', '~70 дБ трасса'] }
          },
          interiorQualityFeatures: {
            score: 6.0,
            badges: { en: ['Hard Plastics', 'Physical Dials'], de: ['Viel Hartplastik', 'Echte Regler'], ru: ['Жёсткий пластик', 'Физ. крутилки'] }
          },
          visibilityManeuverability: {
            score: 7.4,
            badges: { en: ['4.36m Compact', '10.6m Turning'], de: ['4,36m kompakt', '10,6m Wendekreis'], ru: ['Компакт 4,36 м', 'Разворот 10,6 м'] }
          },
          safetyProtection: {
            score: 7.4,
            badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] }
          },
          passengerSpaceErgonomics: {
            score: 7.3,
            badges: { en: ['2.67m Wheelbase', 'Good Rear Knees'], de: ['2,67m Radstand', 'Guter Fondplatz'], ru: ['База 2,67 м', 'Просторно сзади'] }
          },
          interiorBootSpace: {
            score: 6.6,
            badges: { en: ['406L / 1,206L', '60/40 Fold'], de: ['406L / 1.206L', '60/40 klappbar'], ru: ['406 / 1 206 л', 'Спинка 60/40'] }
          },
          payloadTowing: {
            score: 7.3,
            badges: { en: ['1,400 kg Braked', '80 kg Roof'], de: ['1.400 kg Zuglast', '80 kg Dach'], ru: ['Прицеп 1 400 кг', 'Крыша 80 кг'] }
          },
          accelerationOvertaking: {
            score: 5.2,
            badges: { en: ['11.2s 0–100 km/h', '182 km/h Vmax'], de: ['11,2s 0–100 km/h', '182 km/h Vmax'], ru: ['11,2с до 100 км/ч', '182 км/ч макс.'] }
          },
          midRangeTorquePassing: {
            score: 7.1,
            badges: { en: ['270 Nm @ 1,750 rpm', 'Strong Pull'], de: ['270 Nm ab 1.750/min', 'Guter Zug'], ru: ['270 Н·м с 1 750 об.', 'Хорошая тяга'] }
          },
          handlingAgility: {
            score: 6.3,
            badges: { en: ['Safe & Upright', 'Modest Grip'], de: ['Sicher & Gutmütig', 'Moderate Kurve'], ru: ['Безопасно', 'Без азарта'] }
          },
          brakingPerformance: {
            score: 7.1,
            badges: { en: ['~37.0m 100–0', '4× Disc Brakes'], de: ['~37,0m 100–0', '4× Scheiben'], ru: ['~37,0 м 100–0', '4× диски'] }
          },
          efficiencyFuel: {
            score: 8.2,
            badges: { en: ['5.0–5.8 L/100km', '1,160 km Range'], de: ['5,0–5,8 L/100km', '1.160 km Reichw.'], ru: ['5,0–5,8 л/100 км', 'Запас 1 160 км'] }
          },
          taxInsuranceNorm: {
            score: 6.7,
            badges: { en: ['Euro 6 Diesel', 'Moderate Tax'], de: ['Euro 6 Diesel', 'Mittlere Steuer'], ru: ['Euro 6 дизель', 'Средний налог'] }
          },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['Timing Belt Kit', 'Cheap PSA Parts'], de: ['Zahnriemen-Kit', 'Günstige Teile'], ru: ['Ремень ГРМ', 'Доступные запчасти'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '120,000–140,000 km / 8 yrs', de: '120.000–140.000 km / 8 Jahre', ru: '120–140 тыс. км / 8 лет' },
                  action: { en: 'Timing belt kit, tensioner & water pump replacement', de: 'Zahnriemen-Kit inkl. Spannrolle & Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ, роликов и помпы' },
                  cost: '€540–€790'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'Diesel fuel filter & injector seal inspection', de: 'Dieselfilter & Injektordichtungen prüfen', ru: 'Топливный фильтр и проверка шайб форсунок' },
                  cost: '€170–€250'
                }
              ],
              critical: [
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: { en: 'Injector copper seal washers & carbon clean', de: 'Kupferdichtringe der Injektoren & Reinigung', ru: 'Медные шайбы форсунок и чистка колодцев' },
                  cost: '€280–€480',
                  risk: { en: 'Black tar clogging oil pick-up & turbo starvation', de: 'Verkokung verstopft Ölsieb & Turboschaden', ru: 'Нагар забивает маслоприёмник и турбину' },
                  damage: '€1,600–€2,600'
                },
                {
                  when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' },
                  action: { en: 'Dual-mass flywheel & clutch kit replacement', de: 'Zweimassenschwungrad & Kupplung erneuern', ru: 'Замена двухмассового маховика и сцепления' },
                  cost: '€920–€1,420',
                  risk: { en: 'Heavy idle rattle and gearbox strain', de: 'Starkes Klappern & Getriebelast', ru: 'Стук на холостых и износ КПП' },
                  damage: '€1,700+'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.8,
            badges: { en: ['Strong Demand', 'Frugal Cruiser'], de: ['Hohe Nachfrage', 'Sparsamer SUV'], ru: ['Хороший спрос', 'Экономичный'] }
          }
        }
      },
      {
        id: '1.8-did-150',
        defaultGearboxId: '6-mt-dmf',
        gearboxes: [{ id: '6-mt-dmf', isDefault: true }],
        buyerFitGroup: 'diesel-18',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 150,
        drivetrain: 'AWD',
        engineBadge: '1.8L DI-D 4WD • 150 HP',
        engineSubLabel: {
          en: '1.8L 4N13 MIVEC Diesel (06/2010–06/2015) • 6-MT • 300 Nm',
          de: '1.8L 4N13 MIVEC-Diesel (06/2010–06/2015) • 6-Gang • 300 Nm',
          ru: '1.8L 4N13 MIVEC Дизель (06/2010–06/2015) • 6-МКПП • 300 Н·м'
        },
        originalMsrp: { en: '€27,490 New', de: '27.490 € Neu', ru: '€27 490 новый' },
        estUsedPrice: '€8,900',
        perkLabel: {
          en: 'Selectable 4WD • Strong 300 Nm Pull',
          de: 'Zuschaltbarer Allrad • Kräftige 300 Nm',
          ru: 'Полный привод 4WD • Тяга 300 Н·м'
        },
        remarkablePositives: {
          en: [
            'Strong 300 Nm pull and 10.0s sprint pace',
            'Selectable 2WD/4WD/Lock traction for winter',
            'Chain-driven Japanese aluminum 4N13 diesel',
            'Lowest entry price in the ASX lineup',
            'Good 5.7–6.5 L/100km highway fuel use'
          ],
          de: [
            'Kräftige 300 Nm Durchzug und 10,0 s Sprint',
            'Zuschaltbarer 2WD/4WD/Lock-Allrad für den Winter',
            'Japanischer Alu-Diesel 4N13 mit Steuerkette',
            'Günstigster Einstiegspreis der ASX-Reihe',
            'Guter Praxisverbrauch von 5,7–6,5 L/100km'
          ],
          ru: [
            'Бодрая тяга 300 Н·м и 10,0 с до сотни',
            'Выбираемый привод 2WD/4WD/Lock для зимы',
            'Японский алюминиевый дизель 4N13 с цепью',
            'Самая доступная цена в линейке ASX',
            'Хороший расход 5,7–6,5 л/100 км'
          ]
        },
        notableNegatives: {
          en: [
            'Early Euro 5 DPF causes oil-level rise on short trips',
            'Oldest models carry highest underbody rust risk',
            'High tax and insurance versus petrol 1.6',
            'Noticeable diesel clatter and wind noise',
            'Hard plastics and dated 2010 interior trim'
          ],
          de: [
            'Früher Euro-5-DPF sorgt kurzstreckenbedingt für Ölverdünnung',
            'Älteste Baujahre tragen höchstes Unterbodenrost-Risiko',
            'Höhere Steuer & Versicherung als beim 1.6 MIVEC',
            'Spürbares Dieselgeräusch und Windrauschen',
            'Viel Hartplastik im frühen 2010er-Cockpit'
          ],
          ru: [
            'Ранний DPF Euro 5 повышает уровень масла в городе',
            'Старые кузова требуют тщательной проверки на ржавчину',
            'Высокий налог и страховка против 1.6 MIVEC',
            'Заметный шум дизеля и ветра на скорости',
            'Простой пластиковый салон 2010 года'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.8L I4 DI-D 4N13 (Chain)',
            de: '1.8L Reihenvierzylinder DI-D (Kette)',
            ru: '1.8L R4 DI-D 4N13 (Цепь)'
          },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          driveline: '@awdOnDemand',
          towingBraked: '1,400 kg',
          sprint0100: '10.0 s',
          topSpeed: '198 km/h',
          peakTorque: '300 Nm @ 2,000–3,000 rpm',
          passingPunch: {
            en: 'Strong · Quickest GA0 Sprint',
            de: 'Kräftig · Flottester ASX',
            ru: 'Мощная · Самый быстрый ASX'
          },
          realWorldFuel: '5.7–6.5 L/100km',
          tankRange: '60 L (~980 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.2,
            badges: { en: ['Chain 4N13', 'Check Oil Level'], de: ['Ketten-4N13', 'Ölstand prüfen'], ru: ['Цепной 4N13', 'Следить за маслом'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.8L Inline-4 MIVEC DI-D (4N13)', de: '1.8L Reihenvierzylinder MIVEC DI-D (4N13)', ru: '1.8L рядный 4-цил. MIVEC DI-D (4N13)' } },
                  { k: 'displacement', v: '1,798 cc' },
                  { k: 'output', v: { en: '110 kW (150 HP)', de: '110 kW (150 PS)', ru: '110 кВт (150 л.с.)' } },
                  { k: 'fuelTiming', v: { en: 'Diesel · Timing Chain', de: 'Diesel · Steuerkette', ru: 'Дизель · Цепь ГРМ' } }
                ],
                note: {
                  en: 'World’s first passenger-car diesel with variable valve timing (MIVEC); very punchy, but early software was notorious for DPF oil dilution.',
                  de: 'Erster Pkw-Diesel mit variabler Ventilsteuerung (MIVEC); sehr kräftig, aber frühe Software neigte zu Ölverdünnung.',
                  ru: 'Тяговитый дизель с системой MIVEC; ранние прошивки известны ростом уровня масла из-за регенерации DPF.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Punchy 1.8 DI-D 4WD — Check Oil Dilution & Subframe Rust',
                strengths: [
                  'Fastest GA0 ASX with 300 Nm and selectable 2WD/4WD/Lock capability.',
                  'Strong chain-driven bottom end when oil stays fresh.'
                ],
                watchouts: [
                  'Aborted DPF regenerations dump diesel into the sump — check oil level above the MAX/X mark.',
                  'Ageing Euro 5 models commonly need underbody rust attention and turbo/EGR cleaning.'
                ],
                beforeYouBuy: [
                  'Pull the dipstick immediately: oil well above MAX or smelling strongly of diesel is a red flag.',
                  'Confirm all Mitsubishi factory ECU updates for DPF regeneration were installed.',
                  'Inspect rear subframe and 4WD rear differential mounts for winter corrosion.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Frequent 10,000 km oil changes', cost: '€200–€270', ifIgnored: 'Fuel-diluted oil wear', damageCost: '€900+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Fuel filter & transfer-case/diff fluid check', cost: '€240–€360', ifIgnored: '4WD bearing wear', damageCost: '€1,100+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'EGR cleaning & underbody rust treatment', cost: '€380–€620', ifIgnored: 'Limp mode / subframe rust', damageCost: '€1,400–€2,200' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Dual-mass flywheel & clutch kit', cost: '€980–€1,550', ifIgnored: 'Heavy rattle & gearbox wear', damageCost: '€1,900+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'DPF ash cleaning & rear suspension bushes', cost: '€520–€920', ifIgnored: 'DPF blockage / MOT fail', damageCost: '€1,700–€2,500' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Injectors, turbocharger & timing chain check', cost: '€1,200–€2,100', ifIgnored: 'Runaway risk or chain skip', damageCost: '€3,000–€4,800' }
                ]
              },
              de: {
                headline: 'Kräftiger 1.8 DI-D 4WD — Ölverdünnung & Rost genau prüfen',
                strengths: [
                  'Flottester GA0-ASX mit 300 Nm und zuschaltbarem Allrad (2WD/4WD/Lock).',
                  'Robuste Steuerketten-Basis bei frischem Öl und Langstrecke.'
                ],
                watchouts: [
                  'Abgebrochene DPF-Regenerationen mischen Diesel ins Öl — Pegel über MAX/X-Markierung beachten.',
                  'Alte Euro-5-Modelle benötigen häufiger Unterboden-, Auspuff- und AGR-Pflege.'
                ],
                beforeYouBuy: [
                  'Ölpeilstab prüfen: Stand deutlich über MAX oder starker Dieselgeruch ist ein Warnsignal.',
                  'Erfragen, ob alle Mitsubishi-Software-Updates für den DPF eingespielt wurden.',
                  'Hinterachsträger und Allrad-Differenzialaufnahmen auf Rost untersuchen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel alle 10.000 km empfohlen', cost: '200–270 €', ifIgnored: 'Ölverdünnung & Verschleiß', damageCost: '900 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Dieselfilter & Verteilergetriebe-/Diff-Öl', cost: '240–360 €', ifIgnored: 'Allrad-Lagerverschleiß', damageCost: '1.100 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'AGR-Reinigung & Unterbodenschutz', cost: '380–620 €', ifIgnored: 'Notlauf / Rost am Träger', damageCost: '1.400–2.200 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'ZMS & Kupplungssatz erneuern', cost: '980–1.550 €', ifIgnored: 'Starkes Klappern / Getriebelast', damageCost: '1.900 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'DPF-Reinigung & Hinterachsbuchsen', cost: '520–920 €', ifIgnored: 'DPF-Stau / HU-Mangel', damageCost: '1.700–2.500 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Injektoren, Turbolader & Steuerkette', cost: '1.200–2.100 €', ifIgnored: 'Motorschaden / Kettenriss', damageCost: '3.000–4.800 €' }
                ]
              },
              ru: {
                headline: 'Бодрый 1.8 DI-D 4WD — проверьте уровень масла и подрамник',
                strengths: [
                  'Самый быстрый ASX поколения GA0 с 300 Н·м и честным режимом 4WD Lock.',
                  'Крепкая цепная база при частой замене масла и трассовом пробеге.'
                ],
                watchouts: [
                  'Прерванные регенерации DPF сливают солярку в картер — следите за отметкой MAX/X.',
                  'Возрастные машины требуют внимания к антикору и клапану ЕГР.'
                ],
                beforeYouBuy: [
                  'Проверьте щуп: уровень выше MAX или резкий запах дизеля — серьёзный повод отказаться.',
                  'Убедитесь, что установлены заводские обновления ПО по регенерации DPF.',
                  'Осмотрите задний подрамник и крепления редуктора 4WD.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла каждые 10 тыс. км', cost: '€200–270', ifIgnored: 'Разжижение масла', damageCost: '€900+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Топливный фильтр и масло редуктора 4WD', cost: '€240–360', ifIgnored: 'Износ подшипников', damageCost: '€1 100+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Чистка ЕГР и антикоррозийная обработка', cost: '€380–620', ifIgnored: 'Аварийный режим / ржавчина', damageCost: '€1 400–2 200' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Двухмассовый маховик и сцепление', cost: '€980–1 550', ifIgnored: 'Грохот и износ КПП', damageCost: '€1 900+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Мойка DPF и задние сайлентблоки', cost: '€520–920', ifIgnored: 'Забитый DPF / отказ ТО', damageCost: '€1 700–2 500' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Форсунки, турбина и цепь ГРМ', cost: '€1 200–2 100', ifIgnored: 'Разнос / перескок цепи', damageCost: '€3 000–4 800' }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 7.6,
            badges: { en: ['Selectable 4WD', '6-MT + DMF'], de: ['Wahl-Allrad', '6-Gang + ZMS'], ru: ['Режим 4WD Lock', '6-МКПП + ДММ'] }
          },
          buildQualityRust: {
            score: 5.8,
            badges: { en: ['Inspect Rust!', 'Older GA0 Age'], de: ['Rost prüfen!', 'Ältere Jahrgänge'], ru: ['Риск ржавчины', 'Возраст кузова'] }
          },
          electronicsReliability: {
            score: 7.6,
            badges: { en: ['Simple Bus', 'Low Fault Rate'], de: ['Einfache Elektrik', 'Wenig Fehler'], ru: ['Простая сеть', 'Мало сбоев'] }
          },
          rideNoiseComfort: {
            score: 6.2,
            badges: { en: ['Audible Diesel', '~71 dB Highway'], de: ['Hörbarer Diesel', '~71 dB Autobahn'], ru: ['Шумный дизель', '~71 дБ трасса'] }
          },
          interiorQualityFeatures: {
            score: 5.6,
            badges: { en: ['Early 2010 Trim', 'Hard Plastics'], de: ['Frühes Cockpit', 'Hartplastik'], ru: ['Салон 2010 г.', 'Жёсткий пластик'] }
          },
          visibilityManeuverability: {
            score: 7.4,
            badges: { en: ['4.36m Compact', '10.6m Turning'], de: ['4,36m kompakt', '10,6m Wendekreis'], ru: ['Компакт 4,36 м', 'Разворот 10,6 м'] }
          },
          safetyProtection: {
            score: 7.4,
            badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] }
          },
          passengerSpaceErgonomics: {
            score: 7.3,
            badges: { en: ['2.67m Wheelbase', 'Good Rear Knees'], de: ['2,67m Radstand', 'Guter Fondplatz'], ru: ['База 2,67 м', 'Просторно сзади'] }
          },
          interiorBootSpace: {
            score: 6.6,
            badges: { en: ['406L / 1,206L', '60/40 Fold'], de: ['406L / 1.206L', '60/40 klappbar'], ru: ['406 / 1 206 л', 'Спинка 60/40'] }
          },
          payloadTowing: {
            score: 7.3,
            badges: { en: ['1,400 kg Braked', '80 kg Roof'], de: ['1.400 kg Zuglast', '80 kg Dach'], ru: ['Прицеп 1 400 кг', 'Крыша 80 кг'] }
          },
          accelerationOvertaking: {
            score: 6.1,
            badges: { en: ['10.0s 0–100 km/h', '198 km/h Vmax'], de: ['10,0s 0–100 km/h', '198 km/h Vmax'], ru: ['10,0с до 100 км/ч', '198 км/ч макс.'] }
          },
          midRangeTorquePassing: {
            score: 7.6,
            badges: { en: ['300 Nm @ 2,000 rpm', 'Brisk Pull'], de: ['300 Nm ab 2.000/min', 'Starker Zug'], ru: ['300 Н·м с 2 000 об.', 'Бодрая тяга'] }
          },
          handlingAgility: {
            score: 6.6,
            badges: { en: ['4WD Traction', 'Safe & Upright'], de: ['4WD-Traktion', 'Sicher & Gutmütig'], ru: ['Зацеп 4WD', 'Безопасно'] }
          },
          brakingPerformance: {
            score: 7.1,
            badges: { en: ['~37.0m 100–0', '4× Disc Brakes'], de: ['~37,0m 100–0', '4× Scheiben'], ru: ['~37,0 м 100–0', '4× диски'] }
          },
          efficiencyFuel: {
            score: 7.5,
            badges: { en: ['5.7–6.5 L/100km', '980 km Range'], de: ['5,7–6,5 L/100km', '980 km Reichw.'], ru: ['5,7–6,5 л/100 км', 'Запас 980 км'] }
          },
          taxInsuranceNorm: {
            score: 5.9,
            badges: { en: ['Euro 5 Diesel', 'Higher Tax'], de: ['Euro 5 Diesel', 'Höhere Steuer'], ru: ['Euro 5 дизель', 'Выше налог'] }
          },
          maintenanceRepairCosts: {
            score: 7.1,
            badges: { en: ['DPF Oil Check', '4WD Fluid Care'], de: ['DPF-Öl beachten', 'Allrad-Öle'], ru: ['Контроль DPF', 'Масла 4WD'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: '4WD transfer-case & rear differential oil refresh', de: 'Verteilergetriebe- & Hinterachs-Diff-Öl wechseln', ru: 'Замена масла раздатки и заднего редуктора' },
                  cost: '€180–€290'
                },
                {
                  when: { en: 'Every 3–4 yrs', de: 'Alle 3–4 Jahre', ru: 'Каждые 3–4 года' },
                  action: { en: 'Underbody wax & rear subframe rust treatment', de: 'Unterboden- & Hinterachs-Konservierung', ru: 'Антикор днища и заднего подрамника' },
                  cost: '€190–€340'
                }
              ],
              critical: [
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: { en: 'DPF ash cleaning & EGR valve carbon service', de: 'DPF-Asche-Reinigung & AGR-Ventil reinigen', ru: 'Чистка сажевого фильтра и клапана ЕГР' },
                  cost: '€480–€820',
                  risk: { en: 'Rising oil level from aborted diesel regens', de: 'Ölverdünnung durch abgebrochene Regenerationen', ru: 'Разжижение масла из-за регенераций' },
                  damage: '€1,800–€2,900'
                },
                {
                  when: { en: '130,000–190,000 km', de: '130.000–190.000 km', ru: '130–190 тыс. км' },
                  action: { en: 'Dual-mass flywheel & clutch kit replacement', de: 'Zweimassenschwungrad & Kupplung erneuern', ru: 'Замена двухмассового маховика и сцепления' },
                  cost: '€980–€1,550',
                  risk: { en: 'Severe rattle & input shaft bearing wear', de: 'Starkes Klappern & Getriebebelastung', ru: 'Сильный стук и нагрузка на КПП' },
                  damage: '€1,900+'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.2,
            badges: { en: ['Affordable 4WD', 'Euro 5 Discount'], de: ['Günstiger 4WD', 'Euro-5-Abschlag'], ru: ['Доступный 4WD', 'Дисконт Euro 5'] }
          }
        }
      },
      {
        id: '2.2-did-150-awd',
        defaultGearboxId: '6-at-awd',
        gearboxes: [{ id: '6-at-awd', isDefault: true }],
        buyerFitGroup: 'diesel-22',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 150,
        drivetrain: 'AWD',
        engineBadge: '2.2L DI-D 4WD • 150 HP',
        engineSubLabel: {
          en: '2.2L 4N14 MIVEC Diesel (05/2013–08/2018) • 6-AT • 360 Nm',
          de: '2.2L 4N14 MIVEC-Diesel (05/2013–08/2018) • 6-AT • 360 Nm',
          ru: '2.2L 4N14 MIVEC Дизель (05/2013–08/2018) • 6-АКПП • 360 Н·м'
        },
        originalMsrp: { en: '€31,990 New', de: '31.990 € Neu', ru: '€31 990 новый' },
        estUsedPrice: '€13,400',
        perkLabel: {
          en: 'Torque Auto + 4WD • Effortless 360 Nm',
          de: 'Wandler + Allrad • Souveräne 360 Nm',
          ru: 'Гидроавтомат + 4WD • Тяга 360 Н·м'
        },
        remarkablePositives: {
          en: [
            'Effortless 360 Nm torque from just 1,500 rpm',
            'Durable 6-speed torque converter (no CVT/DCT)',
            'Selectable 2WD/4WD/Lock traction for winter',
            'Chain-driven 2.2L diesel built for high loads',
            'High equipment levels on TOP flagship trims'
          ],
          de: [
            'Souveräne 360 Nm Drehmoment schon ab 1.500/min',
            'Robuste 6-Stufen-Wandlerautomatik (kein CVT/DCT)',
            'Zuschaltbarer 2WD/4WD/Lock-Allrad für Schnee',
            'Großer 2.2-Ketten-Diesel für Anhängerbetrieb',
            'Meist üppige TOP-Ausstattung ab Werk'
          ],
          ru: [
            'Мощная тяга 360 Н·м уже с 1 500 об/мин',
            'Надёжный классический 6-АКПП (не CVT)',
            'Полный привод 2WD/4WD/Lock для зимы',
            'Цепной дизель 2.2 для тяжёлых нагрузок',
            'Богатое оснащение в топовых версиях'
          ]
        },
        notableNegatives: {
          en: [
            'Highest diesel tax and insurance in lineup',
            'Heavier 6.3–7.1 L/100km real fuel consumption',
            'Short trips still trigger DPF oil dilution',
            'Noticeable wind noise and dated cabin trim',
            'Underbody rust requires regular winter care'
          ],
          de: [
            'Höchste Kfz-Steuer und Versicherung im ASX',
            'Durstigerer Verbrauch von 6,3–7,1 L/100km',
            'Kurzstrecke bleibt für DPF und Öl ein Risiko',
            'Hörbare Windgeräusche und schlichtes Cockpit',
            'Unterbodenrost im Winter im Blick behalten'
          ],
          ru: [
            'Самый высокий налог и страховка в линейке',
            'Повышенный расход 6,3–7,1 л/100 км',
            'Короткие поездки вредят сажевому фильтру',
            'Слышен ветер и простой пластиковый салон',
            'Необходим регулярный антикор днища'
          ]
        },
        specOverrides: {
          engineName: {
            en: '2.2L I4 DI-D 4N14 (Chain)',
            de: '2.2L Reihenvierzylinder DI-D (Kette)',
            ru: '2.2L R4 DI-D 4N14 (Цепь)'
          },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@auto6',
          clutchDmf: '@torqueConv',
          driveline: '@awdOnDemand',
          towingBraked: '1,400 kg',
          sprint0100: '10.8 s',
          topSpeed: '190 km/h',
          peakTorque: '360 Nm @ 1,500–2,750 rpm',
          passingPunch: {
            en: 'Effortless · 360 Nm Torque Auto',
            de: 'Souverän · 360 Nm Automatik',
            ru: 'Уверенная · 360 Н·м и АКПП'
          },
          realWorldFuel: '6.3–7.1 L/100km',
          tankRange: '60 L (~895 km)',
          euroNorm: 'Euro 5 / Euro 6',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.7,
            badges: { en: ['Chain 4N14', 'Detuned 2.2L'], de: ['Ketten-4N14', 'Gedrosselter 2.2'], ru: ['Цепной 4N14', 'Спокойный 2.2'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.2L Inline-4 MIVEC DI-D (4N14)', de: '2.2L Reihenvierzylinder MIVEC DI-D (4N14)', ru: '2.2L рядный 4-цил. MIVEC DI-D (4N14)' } },
                  { k: 'displacement', v: '2,268 cc' },
                  { k: 'output', v: { en: '110 kW (150 HP)', de: '110 kW (150 PS)', ru: '110 кВт (150 л.с.)' } },
                  { k: 'fuelTiming', v: { en: 'Diesel · Timing Chain', de: 'Diesel · Steuerkette', ru: 'Дизель · Цепь ГРМ' } }
                ],
                note: {
                  en: 'Large Outlander-sourced 2.2L diesel gently tuned to 150 HP and paired with a tough hydraulic 6-speed auto.',
                  de: 'Großer Outlander-2.2-Diesel, schonend auf 150 PS abgestimmt und kombiniert mit robuster 6-AT.',
                  ru: 'Крупный дизель 2.2 от Outlander, дефорсированный до 150 л.с. в паре с прочным 6-АКПП.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Under-Stressed 2.2L Torque Auto — Ideal Tow & Winter SUV',
                strengths: [
                  'Outlander-derived 2.2L diesel runs effortlessly under low stress.',
                  'Hydraulic Jatco 6-AT avoids dry dual-clutch and CVT compromises.'
                ],
                watchouts: [
                  'Higher German displacement tax and fuel use than smaller diesels.',
                  'Refresh ATF-J3 fluid every 60,000–80,000 km and monitor DPF oil level.'
                ],
                beforeYouBuy: [
                  'Test warm Drive-to-Reverse engagement for smooth, decisive lock-up.',
                  'Check dipstick for diesel dilution above MAX mark.',
                  'Inspect rear subframe and exhaust for road-salt corrosion.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil service (check DPF dilution)', cost: '€210–€290', ifIgnored: 'Diluted oil wear', damageCost: '€900+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'ATF-J3 fluid & 4WD diff/transfer oil', cost: '€320–€480', ifIgnored: 'Harsh shifts / diff wear', damageCost: '€1,400+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'EGR cleaning & underbody rust protection', cost: '€390–€650', ifIgnored: 'Limp mode / subframe rust', damageCost: '€1,500–€2,300' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Rear brake calipers & multi-link bushes', cost: '€540–€880', ifIgnored: 'Seized caliper / MOT fail', damageCost: '€1,200+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'DPF ash cleaning & intercooler hose check', cost: '€520–€920', ifIgnored: 'DPF blockage / boost leak', damageCost: '€1,700–€2,500' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Injectors, turbo & timing chain tensioner', cost: '€1,250–€2,200', ifIgnored: 'Hard starts / chain rattle', damageCost: '€3,000–€4,800' }
                ]
              },
              de: {
                headline: 'Unangestrengter 2.2-Diesel mit 6-AT — ideal für Winter & Anhänger',
                strengths: [
                  'Standfester 2.2L-Motor aus dem Outlander läuft sehr entspannt.',
                  'Klassische 6-Stufen-Wandlerautomatik ohne CVT- oder DCT-Schwächen.'
                ],
                watchouts: [
                  'Höhere Hubraum-Steuer und spürbar mehr Verbrauch als beim 1.6 DI-D.',
                  'ATF-J3-Öl alle 60–80 Tkm wechseln und Ölstand regelmäßig prüfen.'
                ],
                beforeYouBuy: [
                  'Warmgefahrenen Wechsel zwischen D und R auf sanfte Schaltung testen.',
                  'Ölpeilstab auf Diesel-Ölverdünnung über MAX prüfen.',
                  'Hinterachsträger und Auspuff sorgfältig auf Rost untersuchen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölservice & DPF-Check', cost: '210–290 €', ifIgnored: 'Ölverdünnung', damageCost: '900 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'ATF-J3 & 4WD-Verteiler-/Diff-Öl wechseln', cost: '320–480 €', ifIgnored: 'Ruppige Schaltung / Diff', damageCost: '1.400 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'AGR-Reinigung & Unterbodenschutz', cost: '390–650 €', ifIgnored: 'Notlauf / Trägerrost', damageCost: '1.500–2.300 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Hintere Bremssättel & Querlenkerbuchsen', cost: '540–880 €', ifIgnored: 'Feste Bremse / HU-Mangel', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'DPF-Reinigung & Ladeluftschläuche', cost: '520–920 €', ifIgnored: 'DPF-Stau / Druckverlust', damageCost: '1.700–2.500 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Injektoren, Turbo & Kettenspanner', cost: '1.250–2.200 €', ifIgnored: 'Startschwäche / Kettenrasseln', damageCost: '3.000–4.800 €' }
                ]
              },
              ru: {
                headline: 'Ресурсный 2.2 дизель с 6-АКПП — лучший ASX для зимы и прицепа',
                strengths: [
                  'Большой двигатель от Outlander работает в щадящем режиме.',
                  'Классический 6-АКПП без компромиссов вариатора и сухого робота.'
                ],
                watchouts: [
                  'Выше налог и расход топлива по сравнению с 1.6 DI-D.',
                  'Меняйте жидкость ATF-J3 раз в 60–80 тыс. км и следите за уровнем масла.'
                ],
                beforeYouBuy: [
                  'Проверьте плавность переключений D/R на прогретой коробке.',
                  'Осмотрите щуп на отсутствие разжижения масла дизелем.',
                  'Тщательно проверьте подрамник и выхлоп на коррозию.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное ТО и контроль DPF', cost: '€210–290', ifIgnored: 'Разжижение масла', damageCost: '€900+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Замена ATF-J3 и масел 4WD', cost: '€320–480', ifIgnored: 'Толчки АКПП / износ диф.', damageCost: '€1 400+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Чистка ЕГР и антикор днища', cost: '€390–650', ifIgnored: 'Аварийный режим / ржавчина', damageCost: '€1 500–2 300' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Задние суппорты и сайлентблоки', cost: '€540–880', ifIgnored: 'Клин тормозов / отказ ТО', damageCost: '€1 200+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Мойка DPF и патрубки наддува', cost: '€520–920', ifIgnored: 'Забитый DPF / потеря тяги', damageCost: '€1 700–2 500' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Форсунки, турбина и натяжитель цепи', cost: '€1 250–2 200', ifIgnored: 'Плохой пуск / треск цепи', damageCost: '€3 000–4 800' }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 8.1,
            badges: { en: ['Robust 6-AT', 'Selectable 4WD'], de: ['Robuste 6-AT', 'Wahl-Allrad'], ru: ['Надёжный 6-АКПП', 'Режим 4WD Lock'] }
          },
          buildQualityRust: {
            score: 6.2,
            badges: { en: ['Check Subframe', 'Wax Advised'], de: ['Rost prüfen', 'Schutz ratsam'], ru: ['Проверить антикор', 'Нужна защита'] }
          },
          electronicsReliability: {
            score: 7.7,
            badges: { en: ['Simple Bus', 'Reliable 4WD'], de: ['Einfache Elektrik', 'Solider Allrad'], ru: ['Простая сеть', 'Надёжный 4WD'] }
          },
          rideNoiseComfort: {
            score: 6.6,
            badges: { en: ['Smooth 6-AT', 'Low Cruise RPM'], de: ['Sanfte 6-AT', 'Ruhiges Reisen'], ru: ['Плавный 6-АКПП', 'Низкие обороты'] }
          },
          interiorQualityFeatures: {
            score: 6.2,
            badges: { en: ['TOP Leather Opt.', 'Hard Plastics'], de: ['Oft Leder-TOP', 'Hartplastik'], ru: ['Часто кожа TOP', 'Жёсткий пластик'] }
          },
          visibilityManeuverability: {
            score: 7.4,
            badges: { en: ['4.36m Compact', '10.6m Turning'], de: ['4,36m kompakt', '10,6m Wendekreis'], ru: ['Компакт 4,36 м', 'Разворот 10,6 м'] }
          },
          safetyProtection: {
            score: 7.5,
            badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] }
          },
          passengerSpaceErgonomics: {
            score: 7.3,
            badges: { en: ['2.67m Wheelbase', 'Good Rear Knees'], de: ['2,67m Radstand', 'Guter Fondplatz'], ru: ['База 2,67 м', 'Просторно сзади'] }
          },
          interiorBootSpace: {
            score: 6.6,
            badges: { en: ['406L / 1,206L', '60/40 Fold'], de: ['406L / 1.206L', '60/40 klappbar'], ru: ['406 / 1 206 л', 'Спинка 60/40'] }
          },
          payloadTowing: {
            score: 7.3,
            badges: { en: ['1,400 kg Braked', '80 kg Roof'], de: ['1.400 kg Zuglast', '80 kg Dach'], ru: ['Прицеп 1 400 кг', 'Крыша 80 кг'] }
          },
          accelerationOvertaking: {
            score: 5.5,
            badges: { en: ['10.8s 0–100 km/h', '190 km/h Vmax'], de: ['10,8s 0–100 km/h', '190 km/h Vmax'], ru: ['10,8с до 100 км/ч', '190 км/ч макс.'] }
          },
          midRangeTorquePassing: {
            score: 8.6,
            badges: { en: ['360 Nm @ 1,500 rpm', 'Effortless Pull'], de: ['360 Nm ab 1.500/min', 'Souveräner Zug'], ru: ['360 Н·м с 1 500 об.', 'Мощная тяга'] }
          },
          handlingAgility: {
            score: 6.4,
            badges: { en: ['4WD Traction', 'Heavier Nose'], de: ['4WD-Traktion', 'Schwere Front'], ru: ['Зацеп 4WD', 'Тяжелее нос'] }
          },
          brakingPerformance: {
            score: 7.1,
            badges: { en: ['~37.0m 100–0', '4× Disc Brakes'], de: ['~37,0m 100–0', '4× Scheiben'], ru: ['~37,0 м 100–0', '4× диски'] }
          },
          efficiencyFuel: {
            score: 6.9,
            badges: { en: ['6.3–7.1 L/100km', '895 km Range'], de: ['6,3–7,1 L/100km', '895 km Reichw.'], ru: ['6,3–7,1 л/100 км', 'Запас 895 км'] }
          },
          taxInsuranceNorm: {
            score: 5.3,
            badges: { en: ['2.3L Diesel Tax', 'Higher Class'], de: ['2,3L-Steuer', 'Höhere Klasse'], ru: ['Налог за 2.3 л', 'Выше страх.'] }
          },
          maintenanceRepairCosts: {
            score: 7.4,
            badges: { en: ['Durable Chain', 'ATF & 4WD Oils'], de: ['Starke Kette', 'ATF & 4WD-Öl'], ru: ['Крепкая цепь', 'ATF и 4WD'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000–80,000 km / 4 yrs', de: '60.000–80.000 km / 4 Jahre', ru: '60–80 тыс. км / 4 года' },
                  action: { en: 'ATF-J3 gearbox & 4WD differential oil refresh', de: 'ATF-J3-Getriebe- & 4WD-Diff-Öl wechseln', ru: 'Замена ATF-J3 и масел 4WD' },
                  cost: '€280–€420'
                },
                {
                  when: { en: 'Every 3–4 yrs', de: 'Alle 3–4 Jahre', ru: 'Каждые 3–4 года' },
                  action: { en: 'Underbody wax & rear subframe rust treatment', de: 'Unterboden- & Hinterachs-Konservierung', ru: 'Антикор днища и подрамника' },
                  cost: '€190–€340'
                }
              ],
              critical: [
                {
                  when: { en: '110,000–170,000 km', de: '110.000–170.000 km', ru: '110–170 тыс. км' },
                  action: { en: 'DPF cleaning & EGR valve carbon service', de: 'DPF-Reinigung & AGR-Ventil reinigen', ru: 'Чистка DPF и клапана ЕГР' },
                  cost: '€480–€820',
                  risk: { en: 'Oil dilution & limp mode on short commutes', de: 'Ölverdünnung & Notlauf bei Kurzstrecke', ru: 'Разжижение масла в городе' },
                  damage: '€1,800–€2,900'
                },
                {
                  when: { en: '130,000–190,000 km', de: '130.000–190.000 km', ru: '130–190 тыс. км' },
                  action: { en: 'Rear brake calipers & multi-link suspension bushes', de: 'Hintere Bremssättel & Mehrlenker-Buchsen', ru: 'Задние суппорты и сайлентблоки подвески' },
                  cost: '€540–€880',
                  risk: { en: 'Seized caliper or uneven tyre wear', de: 'Fester Sattel oder Sägezahn-Reifen', ru: 'Клин суппорта и износ шин' },
                  damage: '€1,200+'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.6,
            badges: { en: ['Scarce 4WD Auto', 'High Demand'], de: ['Seltener 4WD-AT', 'Stark gefragt'], ru: ['Редкий 4WD АКПП', 'Хороший спрос'] }
          }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Polar-Weiß', code: 'W37', hex: '#f4f5f2', glow: 'rgba(244, 245, 242, 0.22)', isDefault: true },
    { name: 'Perlmutt-Weiß Metallic', code: 'W13', hex: '#eceee9', glow: 'rgba(236, 238, 233, 0.18)' },
    { name: 'Panther-Schwarz Metallic', code: 'X42', hex: '#181a1f', glow: 'rgba(55, 65, 81, 0.22)' },
    { name: 'Titan-Grau Metallic', code: 'U17', hex: '#595e63', glow: 'rgba(89, 94, 99, 0.20)' },
    { name: 'Cool-Silber Metallic', code: 'A31', hex: '#bcc2c7', glow: 'rgba(188, 194, 199, 0.18)' },
    { name: 'Orient-Rot Metallic', code: 'P26', hex: '#8f1e26', glow: 'rgba(143, 30, 38, 0.22)' },
    { name: 'Lightning-Blau Metallic', code: 'D06', hex: '#1d4d82', glow: 'rgba(29, 77, 130, 0.22)' }
  ],
  engineDates: {
    '1.6-mivec-117': '06/2010–08/2019',
    '2.0-mivec-150': '09/2019–05/2021',
    '1.6-did-114': '07/2015–08/2018',
    '1.8-did-150': '06/2010–06/2015',
    '2.2-did-150-awd': '05/2013–08/2018'
  },
  inDepth: {
    defaultEngineId: '1.6-mivec-117',
    defaultGroupKey: 'petrol-16',
    verdict: {
      en: 'The Mitsubishi ASX (GA0) is Germany’s **no-nonsense compact SUV veteran** — simple, durable, and remarkably resilient on the used market. Built in Japan across an 11-year run with multiple facelifts, it trades flashy screens and soft-touch luxury for **bulletproof naturally aspirated petrol engines** and upright, easy-entry practicality.\n\nThe **1.6 MIVEC (117 PS) manual** is the undisputed sweet spot: chain-driven, no turbo or dual-mass flywheel, and modest fuel bills. For rural winter drivers, the **2.2 DI-D 4WD** pairs effortless 360 Nm with a proper 6-speed torque converter, while the final **2.0 MIVEC (150 PS)** delivers Euro 6d-TEMP peace of mind.\n\nIts main weaknesses are **thin factory underbody rust protection**, noticeable **highway wind noise**, and dated hard plastics. Buy the cleanest, rust-free shell you can find — the mechanicals will easily outlast the body.',
      de: 'Der Mitsubishi ASX (GA0) ist der **ehrlichste Dauerläufer** unter den Kompakt-SUV — simpel, haltbar und extrem wertstabil. Über elf Baujahre hinweg in Japan gefertigt und mehrfach überarbeitet, verzichtet er auf empfindliche Hightech-Spielereien zugunsten **extrem robuster Saugbenziner** und hoher, bequemer Alltagstauglichkeit.\n\nDer **1.6 MIVEC (117 PS) Handschalter** ist der klare Preis-Leistungs-Sieger: Steuerkette, kein Turbo, kein Zweimassenschwungrad und überschaubarer Verbrauch. Wer Allrad und Drehmoment braucht, greift zum **2.2 DI-D 4WD** mit robuster 6-Stufen-Wandlerautomatik, während der späte **2.0 MIVEC (150 PS)** Euro 6d-TEMP liefert.\n\nGrößte Schwachpunkte sind der **dünne Werks-Unterbodenschutz**, spürbare **Windgeräusche auf der Autobahn** und viel Hartplastik. Wer ein rostfreies, gepflegtes Exemplar kauft, fährt jahrelang nahezu sorgenfrei.',
      ru: 'Mitsubishi ASX (GA0) — один из **самых честных и живучих** компактных кроссоверов на вторичке. Выпускавшийся в Японии 11 лет, он делает ставку не на глянец и сенсоры, а на **простейшие ресурсные атмосферники**, высокую посадку и компактные габариты.\n\nАбсолютный бестселлер и лучший выбор — **1.6 MIVEC (117 л.с.) на механике**: цепь ГРМ, нет турбины и двухмассового маховика. Для зимы и прицепа выделяется **2.2 DI-D 4WD** с надёжным 6-АКПП, а поздний **2.0 MIVEC (150 л.с.)** добавляет динамики и норму Euro 6d-TEMP.\n\nГлавные минусы — **слабый заводской антикор**, шум ветра на трассе и жёсткий пластик. При покупке ищите прежде всего живой кузов без ржавчины — техника переживёт его с запасом.'
    },
    engineCosts: {
      '1.6-mivec-117': { group: 'petrol-16', avgFuelL100: 6.7, fuelPrice: 1.72, tax: 92, ins: 520, service: 230 },
      '2.0-mivec-150': { group: 'petrol-20', avgFuelL100: 7.8, fuelPrice: 1.72, tax: 138, ins: 540, service: 240 },
      '1.6-did-114': { group: 'diesel-16', avgFuelL100: 5.4, fuelPrice: 1.64, tax: 196, ins: 590, service: 290 },
      '1.8-did-150': { group: 'diesel-18', avgFuelL100: 6.1, fuelPrice: 1.64, tax: 248, ins: 630, service: 320 },
      '2.2-did-150-awd': { group: 'diesel-22', avgFuelL100: 6.7, fuelPrice: 1.64, tax: 318, ins: 680, service: 350 }
    },
    groups: {
      'petrol-16': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Low Mechanical Faults', note: 'Very reliable engine & electrics; watch rear brake discs & rust.' },
            { source: 'ADAC Pannenstatistik', value: 'Top Reliability', note: 'Simple 4A92 petrol rarely requires roadside recovery.' },
            { source: 'Resale Market', value: 'High Retention', note: 'One of the most sought-after used compact SUVs in Germany.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Wenig Technikmängel', note: 'Motor & Elektrik sehr zuverlässig; auf Rost & hintere Bremsen achten.' },
            { source: 'ADAC Pannenstatistik', value: 'Top Zuverlässigkeit', note: 'Der simple 4A92-Benziner bleibt kaum jemals liegen.' },
            { source: 'Gebrauchtmarkt', value: 'Extrem wertstabil', note: 'Eines der gefragtesten gebrauchten Kompakt-SUV in Deutschland.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Минимум поломок', note: 'Надёжные мотор и электрика; следить за тормозами и антикором.' },
            { source: 'ADAC Pannenstatistik', value: 'Топ надёжности', note: 'Простой 4A92 крайне редко подводит в дороге.' },
            { source: 'Вторичный рынок', value: 'Топ ликвидность', note: 'Один из самых востребованных компактных SUV.' }
          ]
        },
        extendedChecks: {
          en: [
            'Inspect rear subframe, sills, and exhaust flanges thoroughly on a lift.',
            'Check rear brake discs for rust lipping and caliper seizure.',
            'Verify stamped annual oil changes and test cold-start chain quietness.'
          ],
          de: [
            'Hinterachsträger, Schweller und Auspuffflansche auf der Bühne prüfen.',
            'Hintere Bremsscheiben auf Rostrand und feste Sättel kontrollieren.',
            'Jährliche Ölwechsel im Scheckheft und ruhigen Kaltstart abgleichen.'
          ],
          ru: [
            'Осмотрите задний подрамник, пороги и фланцы выхлопа на подъёмнике.',
            'Проверьте задние тормозные диски и суппорты на коррозию.',
            'Сверьте ежегодные замены масла и тихий холодный запуск.'
          ]
        },
        savingsNote: {
          en: 'No turbo, dual-mass flywheel, timing belt, or DPF keeps annual ownership costs exceptionally predictable.',
          de: 'Ohne Turbo, Zweimassenschwungrad, Zahnriemen oder DPF bleiben die laufenden Kosten extrem planbar.',
          ru: 'Отсутствие турбины, ДММ, ремня ГРМ и DPF делает содержание максимально дешёвым.'
        },
        market: {
          supplyDemand: {
            en: 'Broad supply across Germany, yet clean rust-free Diamant Edition+ and TOP cars sell fast.',
            de: 'Großes Angebot in Deutschland; gepflegte, rostfreie Exemplare sind schnell vergriffen.',
            ru: 'Большой выбор, но ухоженные машины без ржавчины уходят очень быстро.'
          },
          sweetSpot: {
            en: '2017–2019 Dynamic Shield Diamant Edition+ with <90,000 km (€11,500–€14,500).',
            de: 'Baujahr 2017–2019 als Dynamic-Shield-Facelift unter 90 Tkm (11.500–14.500 €).',
            ru: '2017–2019 г.в. рестайлинг Dynamic Shield до 90 тыс. км (€11 500–14 500).'
          },
          outlook3to5yr: {
            en: 'Exceptionally slow depreciation (~€8,900–€11,200 in 3–5 yrs).',
            de: 'Sehr geringer Wertverlust (ca. 8.900–11.200 € in 3–5 Jahren).',
            ru: 'Очень медленное падение цены (€8 900–11 200 через 3–5 лет).'
          }
        },
        watchoutExtra: {
          en: [
            'Check tailgate seam under the license-plate trim for bubbling paint.',
            'Test air-conditioning cooling performance during warm weather.'
          ],
          de: [
            'Heckklappe unter der Griffleiste auf Lackbläschen prüfen.',
            'Kühlleistung der Klimaanlage im Probefahrt-Check testen.'
          ],
          ru: [
            'Проверьте крышку багажника под накладкой на вздутие краски.',
            'Убедитесь в исправной работе кондиционера.'
          ]
        }
      },
      'petrol-20': {
        stats: {
          en: [
            { source: 'Emissions', value: 'Euro 6d-TEMP', note: 'Final-facelift petrol with port injection and no turbo/GPF.' },
            { source: 'Performance', value: '150 PS / 195 Nm', note: 'Stronger highway reserve than the 1.6 MIVEC.' },
            { source: 'Gearbox Choice', value: '5-MT Preferred', note: 'Manual avoids CVT drone and fluid overhaul costs.' }
          ],
          de: [
            { source: 'Abgasnorm', value: 'Euro 6d-TEMP', note: 'Später Saugrohreinspritzer ohne Turbo oder OPF.' },
            { source: 'Leistung', value: '150 PS / 195 Nm', note: 'Spürbar mehr Überhol-Reserve als im 1.6 MIVEC.' },
            { source: 'Getriebe', value: '5-Gang empfohlen', note: 'Handschalter vermeidet CVT-Aufheulen und Ölwechselkosten.' }
          ],
          ru: [
            { source: 'Эко-стандарт', value: 'Euro 6d-TEMP', note: 'Редкий поздний атмосферник без турбины и GPF.' },
            { source: 'Мощность', value: '150 л.с. / 195 Н·м', note: 'Заметно увереннее на трассе, чем 1.6.' },
            { source: 'КПП', value: 'Лучше 5-МКПП', note: 'Механика надёжнее и тише вариатора.' }
          ]
        },
        extendedChecks: {
          en: [
            'Verify CVT fluid change history every 60,000 km on automatic examples.',
            'Inspect underbody wax coating and exhaust pipes for early salt corrosion.',
            'Test Apple CarPlay / Android Auto 8-inch unit responsiveness.'
          ],
          de: [
            'Bei Automatik (CVT) Belege für Ölwechsel alle 60.000 km prüfen.',
            'Unterbodenwachs und Auspuff auf frühen Flugrost untersuchen.',
            '8-Zoll-Infotainment (CarPlay / Android Auto) kurz testen.'
          ],
          ru: [
            'На версиях с CVT проверьте замену жидкости каждые 60 тыс. км.',
            'Осмотрите антикор днища и выхлопную систему.',
            'Проверьте работу 8-дюймовой мультимедиа.'
          ]
        },
        savingsNote: {
          en: 'Simple 2.0L port-injected architecture offers long-term reliability rivaling the 1.6 MIVEC with modern safety extras.',
          de: 'Schlichte 2.0-Sauger-Technik bietet Langzeit-Zuverlässigkeit auf 1.6-Niveau mit modernerer Ausstattung.',
          ru: 'Простой 2.0 атмосферник сохраняет надёжность 1.6 при более свежей комплектации.'
        },
        market: {
          supplyDemand: {
            en: 'Limited 2-year EU run makes manual 2.0 MIVEC examples highly coveted.',
            de: 'Nur zwei Jahre verkauft — besonders 5-Gang-Handschalter sind gebraucht sehr begehrt.',
            ru: 'Небольшой выпуск делает версии на механике очень востребованными.'
          },
          sweetSpot: {
            en: '2020 Plus / Spirit 5-MT with <60,000 km (€15,500–€18,500).',
            de: 'Baujahr 2020 als Plus / Spirit Handschalter unter 60 Tkm (15.500–18.500 €).',
            ru: '2020 г.в. на механике до 60 тыс. км (€15 500–18 500).'
          },
          outlook3to5yr: {
            en: 'Very resilient value (~€12,200–€14,500 in 3–5 yrs).',
            de: 'Sehr stabiler Restwert (ca. 12.200–14.500 € in 3–5 Jahren).',
            ru: 'Высокое удержание стоимости (€12 200–14 500 через 3–5 лет).'
          }
        },
        watchoutExtra: {
          en: [
            'Avoid high-mileage CVTs lacking documented J4/NS-3 fluid changes.',
            'Check rear wheel-arch liners for trapped road grit.'
          ],
          de: [
            'CVT-Fahrzeuge ohne dokumentierten J4/NS-3-Ölwechsel meiden.',
            'Hintere Radläufe auf Schmutznester und Rostansatz prüfen.'
          ],
          ru: [
            'Избегайте вариаторов без истории замены масла J4/NS-3.',
            'Осмотрите задние арки на скопление грязи.'
          ]
        }
      },
      'diesel-16': {
        stats: {
          en: [
            { source: 'Fuel Economy', value: '5.0–5.8 L/100km', note: 'Thriftiest ASX engine with 1,160 km real tank range.' },
            { source: 'Engine Origin', value: 'PSA DV6C 8V', note: 'Mature 8-valve diesel paired with 6-speed manual.' },
            { source: 'Key Service', value: 'Timing Belt Kit', note: 'Replace every 120–140k km or 8–10 years.' }
          ],
          de: [
            { source: 'Verbrauch', value: '5,0–5,8 L/100km', note: 'Sparsamster ASX mit bis zu 1.160 km Reichweite.' },
            { source: 'Motorbasis', value: 'PSA DV6C 8V', note: 'Ausgereifter 8-Ventiler mit 6-Gang-Schaltgetriebe.' },
            { source: 'Pflichtservice', value: 'Zahnriemen-Kit', note: 'Wechsel alle 120–140 Tkm oder 8–10 Jahre.' }
          ],
          ru: [
            { source: 'Расход', value: '5,0–5,8 л/100 км', note: 'Самый экономичный мотор с запасом хода 1 160 км.' },
            { source: 'Двигатель', value: 'PSA DV6C 8V', note: 'Проверенный 8-клапанный дизель с 6-МКПП.' },
            { source: 'Важное ТО', value: 'Ремень ГРМ', note: 'Замена каждые 120–140 тыс. км или 8–10 лет.' }
          ]
        },
        extendedChecks: {
          en: [
            'Remove engine cover to inspect all 4 injectors for black carbon leaks.',
            'Verify timing belt & water pump replacement invoice past 7–8 years.',
            'Inspect rear subframe and exhaust for road-salt corrosion.'
          ],
          de: [
            'Alle 4 Injektoren unter der Abdeckung auf schwarzen Teer prüfen.',
            'Bei 7–8+ Jahren Alter den Zahnriemenwechsel nachweisen lassen.',
            'Hinterachsträger und Auspuff auf Rost kontrollieren.'
          ],
          ru: [
            'Проверьте посадочные места всех 4 форсунок на следы прогара.',
            'Требуйте документ о замене ремня ГРМ старше 7–8 лет.',
            'Осмотрите задний подрамник и выхлоп.'
          ]
        },
        savingsNote: {
          en: 'Saves over €1.50/100 km vs petrol engines on long motorway commutes.',
          de: 'Spart auf Langstrecken spürbar Kraftstoffkosten gegenüber den Benzinern.',
          ru: 'Заметная экономия на топливе при частых поездках по трассе.'
        },
        market: {
          supplyDemand: {
            en: 'Solid European choice of Euro 6 commuter SUVs with 6-speed manual.',
            de: 'Gute Auswahl an sparsamen Euro-6-Pendler-SUV mit 6-Gang.',
            ru: 'Неплохой выбор экономичных дизельных кроссоверов Euro 6.'
          },
          sweetSpot: {
            en: '2016–2018 Dynamic Shield manual with <120,000 km (€9,800–€12,600).',
            de: 'Baujahr 2016–2018 unter 120 Tkm mit Scheckheft (9.800–12.600 €).',
            ru: '2016–2018 г.в. до 120 тыс. км (€9 800–12 600).'
          },
          outlook3to5yr: {
            en: 'Steady depreciation (~€7,500–€9,600 in 3–5 yrs).',
            de: 'Ruhiger Wertverlust (ca. 7.500–9.600 € in 3–5 Jahren).',
            ru: 'Плавное снижение цены (€7 500–9 600 через 3–5 лет).'
          }
        },
        watchoutExtra: {
          en: [
            'Check clutch pedal vibration for early dual-mass flywheel wear.',
            'Confirm Eolys DPF additive tank status if nearing 140,000 km.'
          ],
          de: [
            'Kupplungspedal auf Vibrationen durch beginnenden ZMS-Verschleiß prüfen.',
            'Bei rund 140.000 km den DPF-Additivstand kontrollieren lassen.'
          ],
          ru: [
            'Проверьте педаль сцепления на вибрации маховика.',
            'Уточните остаток присадки DPF около 140 тыс. км.'
          ]
        }
      },
      'diesel-18': {
        stats: {
          en: [
            { source: 'Drivetrain', value: 'Selectable 4WD', note: 'Switchable 2WD/4WD/Lock knob handles snow confidently.' },
            { source: 'Watchout', value: 'DPF Oil Dilution', note: 'Early Euro 5 models need dipstick checks on short trips.' },
            { source: 'Value', value: 'Budget 4WD Entry', note: 'Lowest purchase price for a diesel all-wheel-drive ASX.' }
          ],
          de: [
            { source: 'Antrieb', value: 'Wahl-Allrad 4WD', note: 'Drehschalter für 2WD/4WD/Lock ideal für Winter & Wald.' },
            { source: 'Prüfpunkt', value: 'Ölverdünnung', note: 'Frühe Euro-5-Versionen bei Kurzstrecke am Peilstab prüfen.' },
            { source: 'Preis', value: 'Günstiger Allrad', note: 'Niedrigster Einstieg in einen Diesel-ASX mit 4WD.' }
          ],
          ru: [
            { source: 'Привод', value: 'Выбираемый 4WD', note: 'Шайба 2WD/4WD/Lock уверенно работает зимой.' },
            { source: 'Риск', value: 'Уровень масла', note: 'На раннем Euro 5 следить за разжижением от DPF.' },
            { source: 'Цена', value: 'Бюджетный 4WD', note: 'Самый доступный дизельный ASX с полным приводом.' }
          ]
        },
        extendedChecks: {
          en: [
            'Check dipstick immediately for oil rising above MAX/X mark.',
            'Inspect rear subframe and 4WD rear differential mounts for rust.',
            'Test all 4WD Lock selector modes on loose ground.'
          ],
          de: [
            'Ölpeilstab sofort auf Füllstand über MAX/X kontrollieren.',
            'Hinterachsträger und Diff-Aufnahmen auf Rost prüfen.',
            'Alle 4WD-Modi (2WD/4WD/Lock) kurz auf losem Untergrund testen.'
          ],
          ru: [
            'Сразу проверьте уровень масла на щупе относительно MAX/X.',
            'Осмотрите задний подрамник и крепления редуктора.',
            'Проверьте переключение режимов 2WD/4WD/Lock.'
          ]
        },
        savingsNote: {
          en: 'Strong used-price discount reflects Euro 5 age, rewarding long-distance rural drivers who inspect carefully.',
          de: 'Der günstige Preis durch Euro 5 belohnt Vielfahrer auf dem Land bei sauberer Vorauswahl.',
          ru: 'Низкая цена Euro 5 выгодна для трассы и пригорода при тщательном отборе.'
        },
        market: {
          supplyDemand: {
            en: 'Older high-mileage examples dominate; prioritize clean underbodies.',
            de: 'Meist höhere Laufleistungen — rostfreie Unterböden sind entscheidend.',
            ru: 'Преобладают большие пробеги; главное — живой кузов.'
          },
          sweetSpot: {
            en: '2013–2015 Instyle/TOP with <150,000 km and DPF updates (€7,800–€10,200).',
            de: 'Baujahr 2013–2015 mit DPF-Updates unter 150 Tkm (7.800–10.200 €).',
            ru: '2013–2015 г.в. до 150 тыс. км с обновлениями ПО (€7 800–10 200).'
          },
          outlook3to5yr: {
            en: 'Gradual floor around €5,500–€7,400 in 3–5 yrs.',
            de: 'Flacher Preisverlauf um ca. 5.500–7.400 € in 3–5 Jahren.',
            ru: 'Плавный спад до €5 500–7 400.'
          }
        },
        watchoutExtra: {
          en: [
            'Verify EGR valve and intake soot cleaning history past 120,000 km.',
            'Listen for rear differential whine at 60–90 km/h.'
          ],
          de: [
            'Reinigung von AGR-Ventil und Ansaugtrakt ab 120.000 km erfragen.',
            'Bei 60–90 km/h auf Heulen vom Hinterachsdifferenzial achten.'
          ],
          ru: [
            'Уточните историю чистки ЕГР и впуска после 120 тыс. км.',
            'Послушайте задний редуктор на скорости 60–90 км/ч.'
          ]
        }
      },
      'diesel-22': {
        stats: {
          en: [
            { source: 'Powertrain', value: '360 Nm + 6-AT', note: 'Only GA0 pairing a heavy-duty hydraulic auto with 4WD.' },
            { source: 'Reliability', value: 'Detuned 2.2L', note: 'Outlander-derived 4N14 runs cleanly under low stress.' },
            { source: 'Role', value: 'Winter & Tow Pick', note: 'Confident traction in snow and effortless highway pull.' }
          ],
          de: [
            { source: 'Antrieb', value: '360 Nm + 6-AT', note: 'Einziger GA0 mit robuster Wandlerautomatik und Allrad.' },
            { source: 'Zuverlässigkeit', value: 'Robuster 2.2L', note: 'Outlander-Motor 4N14 läuft gedrosselt sehr entspannt.' },
            { source: 'Einsatz', value: 'Winter- & Zugfahrzeug', note: 'Starker Grip im Schnee und souveräner Autobahndurchzug.' }
          ],
          ru: [
            { source: 'Агрегат', value: '360 Н·м + 6-АКПП', note: 'Единственный ASX с классическим автоматом и 4WD.' },
            { source: 'Надёжность', value: 'Дефорсир. 2.2L', note: 'Мотор 4N14 от Outlander работает с большим запасом.' },
            { source: 'Назначение', value: 'Зима и прицеп', note: 'Уверенный ход по снегу и лёгкие обгоны.' }
          ]
        },
        extendedChecks: {
          en: [
            'Test warm Drive-to-Reverse smoothness on the 6-speed torque auto.',
            'Check dipstick for diesel oil dilution above MAX.',
            'Inspect rear subframe and 4WD diff mounts for salt rust.'
          ],
          de: [
            'Warmgefahrenen Wechsel zwischen D und R bei der 6-AT prüfen.',
            'Ölstand auf Dieselverdünnung über MAX kontrollieren.',
            'Hinterachsträger und Diff-Lager auf Streusalzrost prüfen.'
          ],
          ru: [
            'Проверьте плавность включения D/R на прогретом 6-АКПП.',
            'Осмотрите щуп на отсутствие роста уровня масла.',
            'Проверьте задний подрамник и крепления редуктора.'
          ]
        },
        savingsNote: {
          en: 'Avoids CVT/DCT repair anxiety while offering Outlander-grade toughness in a smaller urban footprint.',
          de: 'Vermeidet CVT-/DCT-Sorgen und bietet Outlander-Technik in kompakterem Format.',
          ru: 'Избавляет от рисков вариатора и даёт запас прочности Outlander в компактном кузове.'
        },
        market: {
          supplyDemand: {
            en: 'Scarce automatic 4WD diesel; well-kept TOP examples hold firm prices.',
            de: 'Seltenes Automatik-4WD-Modell; gepflegte TOP-Versionen sind sehr preisstabil.',
            ru: 'Редкое сочетание 4WD и классического автомата — цены держатся крепко.'
          },
          sweetSpot: {
            en: '2016–2018 TOP 4WD 6-AT with <120,000 km (€12,500–€15,800).',
            de: 'Baujahr 2016–2018 als TOP 4WD 6-AT unter 120 Tkm (12.500–15.800 €).',
            ru: '2016–2018 г.в. TOP 4WD 6-АКПП до 120 тыс. км (€12 500–15 800).'
          },
          outlook3to5yr: {
            en: 'Strong residual floor (~€9,500–€12,000 in 3–5 yrs).',
            de: 'Hoher Restwert (ca. 9.500–12.000 € in 3–5 Jahren).',
            ru: 'Крепкая остаточная цена (€9 500–12 000 через 3–5 лет).'
          }
        },
        watchoutExtra: {
          en: [
            'Ask for ATF-J3 transmission oil change receipts past 80,000 km.',
            'Check panoramic glass roof shade motor on TOP trims.'
          ],
          de: [
            'Ab 80.000 km nach Belegen für einen ATF-J3-Ölwechsel fragen.',
            'Bei TOP-Modellen das Sonnenrollo des Panoramadachs testen.'
          ],
          ru: [
            'На пробегах выше 80 тыс. км уточните замену ATF-J3.',
            'Проверьте шторку панорамной крыши в версии TOP.'
          ]
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: 'Dynamic Shield Facelift (2016–2019)', de: 'Dynamic-Shield-Facelift (2016–2019)', ru: 'Рестайлинг Dynamic Shield (2016–2019)' },
      faceliftKicker: { en: 'Facelift', de: 'Facelift', ru: 'Рестайлинг' },
      trims: [
        {
          id: 'basis',
          tierClass: 'tier-1',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Basis', de: 'Basis', ru: 'Basis' },
          delta: { en: '-€1,600 – €2,200', de: '-1.600 – 2.200 €', ru: '-€1 600 – €2 200' },
          isSweetSpot: false,
          summary: { en: 'Manual AC, steel wheels, 7 airbags & essential switchgear.', de: 'Manuelle Klima, Stahlfelgen, 7 Airbags & schlichte Ausstattung.', ru: 'Кондиционер, стальные диски, 7 подушек безопасности.' },
          highlights: { en: ['7 Airbags & ESP', 'Manual AC'], de: ['7 Airbags & ESP', 'Manuelle Klima'], ru: ['7 подушек и ESP', 'Кондиционер'] }
        },
        {
          id: 'plus',
          tierClass: 'tier-3',
          tier: { en: 'Mid', de: 'Mitte', ru: 'Средняя' },
          name: { en: 'Plus', de: 'Plus', ru: 'Plus' },
          delta: { en: '-€600 – €900', de: '-600 – 900 €', ru: '-€600 – €900' },
          isSweetSpot: false,
          summary: { en: 'Adds automatic climate, 16" alloys, cruise control & rear sensors.', de: 'Ergänzt Klimaautomatik, 16"-Alus, Tempomat & Parksensoren.', ru: 'Добавляет климат-контроль, диски 16", круиз и парктроники.' },
          highlights: { en: ['Auto Climate', 'Cruise Control'], de: ['Klimaautomatik', 'Tempomat'], ru: ['Климат-контроль', 'Круиз-контроль'] }
        },
        {
          id: 'diamant-plus',
          tierClass: 'tier-5',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Diamant Edition+', de: 'Diamant Edition+', ru: 'Diamant Edition+' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: { en: 'Sweet spot: 18" two-tone alloys, rear camera, heated seats, privacy glass & MGN audio.', de: 'Preis-Leistungs-Sieger: 18"-Alus, Rückfahrkamera, Sitzheizung, Privacy-Glas & Touch-Audio.', ru: 'Лучший выбор: диски 18", камера, подогрев сидений, тонировка и мультимедиа.' },
          highlights: { en: ['18" Two-Tone Alloys', 'Rear Camera', 'Heated Seats'], de: ['18"-Bi-Color-Alus', 'Rückfahrkamera', 'Sitzheizung'], ru: ['Диски 18"', 'Камера заднего вида', 'Подогрев сидений'] }
        },
        {
          id: 'spirit',
          tierClass: 'tier-7',
          tier: { en: 'Comfort', de: 'Komfort', ru: 'Комфорт' },
          name: { en: 'Spirit / Intro', de: 'Spirit / Intro', ru: 'Spirit / Intro' },
          delta: { en: '+€600 – €1,000', de: '+600 – 1.000 €', ru: '+€600 – €1 000' },
          isSweetSpot: false,
          summary: { en: 'Keyless entry, navigation, HID xenon headlights & upgraded trim.', de: 'Keyless, Navigation, Xenon-Scheinwerfer & feinere Details.', ru: 'Бесключевой доступ, навигация, ксеноновые фары.' },
          highlights: { en: ['Xenon Headlights', 'Keyless Entry'], de: ['Xenon-Licht', 'Keyless'], ru: ['Ксенон', 'Бесключевой доступ'] }
        },
        {
          id: 'top',
          tierClass: 'tier-9',
          tier: { en: 'Flagship', de: 'Topmodell', ru: 'Флагман' },
          name: { en: 'TOP', de: 'TOP', ru: 'TOP' },
          delta: { en: '+€1,200 – €1,900', de: '+1.200 – 1.900 €', ru: '+€1 200 – €1 900' },
          isSweetSpot: false,
          summary: { en: 'Leather seats, panoramic glass roof with LED ambient strip & Rockford Fosgate audio.', de: 'Leder, Panoramadach mit LED-Lichtleiste & Rockford-Fosgate-Audio.', ru: 'Кожа, панорамная крыша с LED-подсветкой и аудио Rockford Fosgate.' },
          highlights: { en: ['Leather & Panorama', 'Rockford Fosgate Audio'], de: ['Leder & Panorama', 'Rockford Fosgate'], ru: ['Кожа и панорама', 'Аудио Rockford'] }
        }
      ],
      matrix: [
        { feature: { en: 'Auto Climate Control', de: 'Klimaautomatik', ru: 'Климат-контроль' }, vals: ['no', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Cruise Control', de: 'Tempomat', ru: 'Круиз-контроль' }, vals: ['opt', 'std', 'std', 'std', 'std'] },
        { feature: { en: '18" Two-Tone Alloys', de: '18"-Bi-Color-Alufelgen', ru: 'Литые диски 18"' }, vals: ['no', 'no', 'std', 'std', 'std'] },
        { feature: { en: 'Rear View Camera', de: 'Rückfahrkamera', ru: 'Камера заднего вида' }, vals: ['no', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'Heated Front Seats', de: 'Sitzheizung vorn', ru: 'Подогрев сидений' }, vals: ['no', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'Keyless Entry & Start', de: 'Keyless-System', ru: 'Бесключевой доступ' }, vals: ['no', 'no', 'opt', 'std', 'std'] },
        { feature: { en: 'Leather & Panoramic Roof', de: 'Leder & Panoramadach', ru: 'Кожа и панорамная крыша' }, vals: ['no', 'no', 'no', 'opt', 'std'] }
      ],
      interiorNotes: {
        en: [
          'Simple, glove-friendly rotary climate dials and deep door pockets.',
          'Rockford Fosgate audio on TOP trims sacrifices a small slice of boot depth for the subwoofer.'
        ],
        de: [
          'Große, blind bedienbare Klimadrehregler und robuste Sitzbezüge.',
          'Das Rockford-Fosgate-Audio im TOP belegt mit dem Subwoofer etwas Kofferraumtiefe.'
        ],
        ru: [
          'Крупные крутилки климата и износостойкие материалы сидений.',
          'Сабвуфер системы Rockford Fosgate в TOP забирает немного места в багажнике.'
        ]
      },
      cabinByPowertrain: {
        petrol: {
          en: 'Quiet idle in town; engine buzz becomes noticeable above 4,000 rpm on the motorway.',
          de: 'Ruhiger Leerlauf in der Stadt; über 4.000/min auf der Autobahn deutlich hörbar.',
          ru: 'Тихий холостой ход; выше 4 000 об/мин на трассе мотор заметно слышно.'
        },
        diesel: {
          en: 'Classic diesel clatter when cold, settling into relaxed torque cruising once warm.',
          de: 'Kalt klar als Diesel hörbar, warm angenehm entspannt im Drehzahlkeller.',
          ru: 'На холодную слышен дизельный рокот, на ходу приятно тянет с низов.'
        }
      },
      faceliftUpgrades: {
        en: [
          '2016–2019 refresh introduced Mitsubishi’s Dynamic Shield chrome X-grille, new 18" two-tone alloys, shark-fin antenna, and refreshed upholstery.',
          'Final 2019–2021 update replaced the 1.6 MIVEC with the 2.0 MIVEC (Euro 6d-TEMP) and added LED headlights.'
        ],
        de: [
          'Das Facelift 2016–2019 brachte die Dynamic-Shield-Chromfront, neue 18"-Bi-Color-Felgen, Haifischflossen-Antenne und neue Sitzstoffe.',
          'Das letzte Update 2019–2021 ersetzte den 1.6 durch den 2.0 MIVEC (Euro 6d-TEMP) samt LED-Scheinwerfern.'
        ],
        ru: [
          'Рестайлинг 2016–2019 принёс фирменный передок Dynamic Shield, новые диски 18", антенну-плавник и свежую обивку.',
          'Финальное обновление 2019–2021 заменило 1.6 на 2.0 MIVEC (Euro 6d-TEMP) и добавило LED-фары.'
        ]
      }
    }
  }
});
