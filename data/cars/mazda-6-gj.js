// AutoDuel Vehicle Data — mazda-6-gj
registerAutoDuelVehicle({
  roster: {
    id: 'mazda-6-gj',
    number: '22',
    carType: 'sedan',
    gridOrder: 22,
    gridLabel: 'Mazda 6 (GJ/GL)',
    yearMake: '2013-2023 MAZDA',
    shortTitle: 'MAZDA 6 WAGON (GJ/GL)',
    fullName: '2013-2023 Mazda 6 Wagon (GJ/GL)',
    rarityClass: 'rarity-dependable',
    rarityLabel: { en: 'SLEEK WAGON', de: 'DESIGN-KOMBI', ru: 'СТИЛЬНЫЙ УНИВЕРСАЛ' },
    drivetrain: 'FWD',
    image: 'assets/mazda-6-gj.webp',
    defaultEngineId: '2.0-skyactiv-g-165',
    productionSite: {
      country: 'JP',
      en: 'Japan (Hofu)',
      de: 'Japan (Hofu)',
      ru: 'Япония (Хофу)'
    },

    sharedSpecs: {
      rustProtection: '@rustGood',
      suspensionWear: '@suspMultiLink',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: { en: 'Composed Grand-Tourer Chassis', de: 'Souveränes Langstrecken-Fahrwerk', ru: 'Собранное шасси гранд-турера' },
      highwayNoise: { en: '~67.8 dB · Quiet Facelift Cabin', de: '~67,8 dB · Ruhig ab Facelift 2015', ru: '~67,8 дБ · Тихий салон (рест.)' },
      cabinMaterials: { en: 'Soft-Touch Dash · Rotary HMI', de: 'Soft-Touch-Cockpit · Dreh-Drück-Steller', ru: 'Мягкая панель · Шайба HMI' },
      controls: '@physButtons',
      turningCircle: '11.2 m',
      visibility: { en: 'Long Bonnet · Sleek D-Pillars', de: 'Lange Haube · Flache D-Säulen', ru: 'Длинный капот · Покатые стойки' },
      euroNcap: '★★★★★ (2013 / 2018)',
      safetyTech: { en: '✓ ESP · ✓ 6 Airbags · ✓ City AEB', de: '✓ ESP · ✓ 6 Airbags · ✓ City-Notbrems', ru: '✓ ESP · ✓ 6 подушек · ✓ City AEB' },
      rearRoom: { en: 'Generous Adult Legroom', de: 'Großzügige Beinfreiheit hinten', ru: 'Просторный задний ряд' },
      isofixEntry: { en: '✓ 2× ISOFIX · Wide Wagon Doors', de: '✓ 2× ISOFIX · Weiter Kombi-Einstieg', ru: '✓ 2× ISOFIX · Широкие двери' },
      bootVolume: '522 L / 1,664 L',
      seatUtility: { en: 'One-Touch 60/40 Fold', de: 'Einhand-Klappung 60/40', ru: 'Складывание 60/40 одним касанием' },
      payloadRoof: '550 kg · 75 kg Roof',
      driveline: 'FWD · Open Diff',
      chassisFeel: { en: 'Sharp Steering · Neutral Balance', de: 'Präzise Lenkung · Neutrale Balance', ru: 'Точный руль · Нейтральный баланс' },
      tractionDiff: { en: 'FWD · G-Vectoring / ESP', de: 'FWD · G-Vectoring / ESP', ru: 'FWD · G-Vectoring / ESP' },
      braking1000: '~35.8 m',
      brakeSetup: '@discs4',
      valueRetention: '@retHigh',
      resaleDemand: '@demSteady'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'Mazda SKYACTIV-MT 6-Speed Manual', de: 'Mazda SKYACTIV-MT 6-Gang-Schaltgetriebe', ru: '6-ст. МКПП Mazda SKYACTIV-MT' } },
            { k: 'gearsStages', v: { en: '6 Forward + Reverse (Short-Throw)', de: '6 Vorwärtsgänge + Rückwärtsgang (Kurz)', ru: '6 вперёд + задняя (короткий ход)' } },
            { k: 'fluidService', v: { en: '75W-80 GL-4 Gear Oil (~100,000–120,000 km)', de: '75W-80 GL-4 Getriebeöl (~100.000–120.000 km)', ru: 'Масло 75W-80 GL-4 (~100–120 тыс. км)' } }
          ],
          note: {
            en: 'Crisp, mechanical short-throw shift action modeled on the MX-5; very low synchro wear when fluid is refreshed on time.',
            de: 'Knackig-mechanische Schaltwege nach MX-5-Vorbild; sehr geringer Synchronring-Verschleiß bei rechtzeitigem Ölwechsel.',
            ru: 'Чёткий короткоходный механизм по мотивам MX-5; высокий ресурс синхронизаторов при своевременной замене масла.'
          }
        },
        clutchDmf: '@clutchSingle',
        driveline: '@driveFwd'
      },
      buildQualityRust: {
        rustProtection: '@rustGalvanized12y',
        suspensionWear: '@suspMultiLink'
      },
      electronicsReliability: {
        starterAlternator: '@starterStandard12v',
        electronicsRisk: '@elecSimpleEps'
      },
      rideNoiseComfort: {
        rideTuning: {
          specs: [
            { k: 'damperSetup', v: { en: 'MacPherson Front / Multi-Link Rear (Revised 2015+)', de: 'MacPherson vorn / Mehrlenker hinten (ab 2015 verfeinert)', ru: 'McPherson спереди / многорычажка сзади (рест. 2015+)' } },
            { k: 'seatSupport', v: { en: 'Supportive Ergonomic Front Seats (Optional Heated/Ventilated)', de: 'Langstreckentaugliche Ergonomie-Sitze (opt. belüftet)', ru: 'Удобные эргономичные кресла (опц. с вентиляцией)' } }
          ],
          note: {
            en: 'The 2015 first facelift notably softened sharp damper impacts and upgraded seat cushioning compared to 2013–2014 GJ models.',
            de: 'Das erste Facelift 2015 spürbar verfeinerte Dämpferabstimmung und Sitzpolster gegenüber den frühen 2013–2014er Modellen.',
            ru: 'Рестайлинг 2015 года заметно смягчил отработку стыков и улучшил профиль сидений по сравнению с ранними машинами 2013–2014 гг.'
          }
        },
        highwayNoise: {
          specs: [
            { k: 'cabinNoise130', v: { en: '~67.8 dB(A) at 130 km/h (2015+ Facelift)', de: '~67,8 dB(A) bei 130 km/h (ab Facelift 2015)', ru: '~67,8 дБ(А) при 130 км/ч (рест. 2015+)' } },
            { k: 'acousticGlass', v: { en: 'Thicker Door Seals & Acoustic Windscreen (2015+)', de: 'Verstärkte Türdichtungen & Akustik-Frontscheibe (ab 2015)', ru: 'Усиленные уплотнители и акустическое стекло (2015+)' } }
          ],
          note: {
            en: '2015+ facelift added extra floor insulation and thicker glass, cutting motorway wind and tyre roar significantly.',
            de: 'Ab Facelift 2015 deutlich ruhiger durch zusätzliche Bodendämmung und dickere Scheiben.',
            ru: 'С 2015 года добавили шумоизоляцию пола и более толстые стёкла, заметно снизив гул на трассе.'
          }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            { k: 'dashTrim', v: { en: '2015+ Stitched Soft-Touch Dash · Brushed Alloy Accents', de: 'Ab 2015: Gestepptes Soft-Touch-Cockpit · Alu-Akzente', ru: 'С 2015+: мягкая панель с прострочкой · вставки под алюминий' } },
            { k: 'buildFit', v: { en: 'Tight Panel Gaps · Solid Switchgear', de: 'Saubere Spaltmaße · Solide Haptik', ru: 'Ровные зазоры · качественные материалы' } }
          ],
          note: {
            en: '2015 facelift replaced the dated double-DIN dash with a clean floating 7-inch MZD Connect display and premium console layout.',
            de: 'Das 2015er Facelift ersetzte das alte Cockpit durch ein modernes 7-Zoll-MZD-Connect-Display und hochwertigere Mittelkonsole.',
            ru: 'Рестайлинг 2015 года принёс современный салон с экраном 7" MZD Connect, электроручником и улучшенной отделкой.'
          }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [
            { k: 'turningDiam', v: '11.2 m' },
            { k: 'bodyDimensions', v: '4,805 × 1,840 mm' }
          ],
          note: {
            en: 'Full D-segment wagon footprint requires wider parking bays; 11.2 m turning circle is normal for its 4.80 m length.',
            de: 'Stattliche 4,80 m Kombi-Länge erfordern ausreichend Parklücken; 11,2 m Wendekreis sind klassentypisch.',
            ru: 'Длина 4,80 м требует просторных парковочных мест; радиус разворота типичен для D-класса.'
          }
        },
        visibility: {
          specs: [
            { k: 'sightlines', v: { en: 'Clear Forward View · Thick Sloped D-Pillars', de: 'Gute Frontsicht · Breite, schräge D-Säulen', ru: 'Хороший обзор вперёд · широкие задние стойки' } },
            { k: 'parkingAids', v: { en: 'Front/Rear Sensors & Rear Camera (Mid+ Trims)', de: 'Parkpiepser vorn/hinten & Rückfahrkamera (ab Center-Line)', ru: 'Парктроники и камера (со средних версий)' } }
          ],
          note: {
            en: 'Long sculpted bonnet and KODO D-pillars look sleek; choose Center-Line or higher for front/rear sensors and camera.',
            de: 'Lange Haube und schräge D-Säulen wirken sportlich, verlangen aber nach Parksensoren oder Rückfahrkamera.',
            ru: 'Длинный капот и покатые стойки красивы, но в городе очень помогают парктроники и камера.'
          }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            { k: 'ncapOverall', v: '★★★★★ (2013 / 2018)' },
            { k: 'airbagsCount', v: { en: '6 Airbags (Front, Side, Curtain)', de: '6 Airbags (Front, Seite, Vorhang)', ru: '6 подушек безопасности' } }
          ],
          note: {
            en: 'High-strength SKYACTIV-Body shell earned 5 stars in both 2013 and stricter 2018 Euro NCAP protocols.',
            de: 'Hochfeste SKYACTIV-Karosserie erreichte 5 Sterne sowohl 2013 als auch im strengeren Euro-NCAP-Test 2018.',
            ru: 'Кузов SKYACTIV-Body получил 5 звёзд как в тесте 2013 года, так и по более строгим правилам 2018 года.'
          }
        },
        safetyTech: {
          specs: [
            { k: 'activeAssists', v: { en: '✓ ESP · ✓ Smart City Brake Support · Blind-Spot', de: '✓ ESP · ✓ City-Notbremsassistent · Totwinkelwarner', ru: '✓ ESP · ✓ Автоторможение SCBS · Контроль слепых зон' } }
          ],
          note: {
            en: '2015+ models added adaptive LED headlights (ALH), lane-keep assist, and rear cross-traffic alert on higher trims.',
            de: 'Ab 2015 kamen Matrix-LED-Scheinwerfer (ALH), Spurhalteassistent und Ausparkhilfe hinzu.',
            ru: 'С 2015 года появились адаптивные LED-фары (ALH), удержание в полосе и контроль выезда задом.'
          }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [
            { k: 'wheelbase', v: '2,750 mm' },
            { k: 'rearLegHead', v: { en: 'Generous Knee Room · Tall Wagon Roofline', de: 'Viel Kniefreiheit · Hohe Kombi-Kopffreiheit', ru: 'Много места для коленей · высокий потолок' } }
          ],
          note: {
            en: 'Wagon keeps a flatter roofline than the sedan, giving taller rear passengers extra headroom on long journeys.',
            de: 'Als Kombi bietet der Mazda 6 hinten deutlich mehr Kopffreiheit als die flacher abfallende Limousine.',
            ru: 'В отличие от седана, универсал сохраняет высокий потолок над головами задних пассажиров.'
          }
        },
        isofixEntry: {
          specs: [
            { k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · Wide Rear Door Opening', de: '✓ 2× ISOFIX · Großer Türöffnungswinkel', ru: '✓ 2× ISOFIX · Широкий проём задних дверей' } }
          ],
          note: {
            en: 'Easy child-seat mounting with good front-seat clearance even for rear-facing infant carriers.',
            de: 'Kindersitze und Reboarder lassen sich bequem montieren, ohne die Vordersitze weit vorzuschieben.',
            ru: 'Удобная установка детских кресел, включая крупные кресла против хода движения.'
          }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [
            { k: 'bootUpDown', v: '522 L / 1,664 L' },
            { k: 'loadSill', v: { en: 'Low Flush Sill + Rising Tonneau Cover', de: 'Niedrige Ladekante + mitlaufendes Rollo', ru: 'Низкий порог + автоматическая шторка' } }
          ],
          note: {
            en: 'Slightly smaller VDA liters than a Passat/Superb due to sloped tailgate styling, but wide and square in practice.',
            de: 'Durch das schräge Heck minimal weniger Liter als im Passat/Superb, im Alltag aber breit und perfekt nutzbar.',
            ru: 'Чуть меньше литров по VDA, чем у Passat/Superb из-за дизайна кормы, но проём широкий и удобный.'
          }
        },
        seatUtility: {
          specs: [
            { k: 'foldingMech', v: { en: 'Boot-Wall Levers (60/40 Flat Floor)', de: 'Hebel im Kofferraum (60/40 ebener Boden)', ru: 'Рычаги в багажнике (ровный пол 60/40)' } }
          ],
          note: {
            en: 'Pulling the boot-side handles drops the rear backrests flat in one motion while the tonneau cover lifts with the tailgate.',
            de: 'Ziehen an den Kofferraumhebeln legt die Lehnen sofort flach; das Rollo schwenkt beim Öffnen automatisch hoch.',
            ru: 'Рычаги в багажнике мгновенно складывают спинки в ровный пол, а шторка поднимается вместе с дверью.'
          }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [
            { k: 'maxPayload', v: '550 kg' },
            { k: 'roofLoad', v: '75 kg' }
          ],
          note: {
            en: 'Standard silver/black roof rails support 75 kg roof boxes or bike racks cleanly.',
            de: 'Serienmäßige Dachreling trägt 75 kg für Dachboxen oder Fahrradträger problemlos.',
            ru: 'Штатные рейлинги рассчитаны на 75 кг — удобно для автобокса или велокреплений.'
          }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [
            { k: 'kerbWeight', v: '1,405–1,535 kg' },
            { k: 'handlingChar', v: { en: 'Benchmark Front-Drive Steering Precision', de: 'Klassenbeste Lenkpräzision im Fronttriebler', ru: 'Эталонная точность руля среди переднеприводных' } }
          ],
          note: {
            en: 'Lightweight SKYACTIV chassis feels noticeably more agile and communicative than rival D-segment estates.',
            de: 'Leichtbau-SKYACTIV-Plattform fährt spürbar agiler und rückmeldungsstärker als klassische Mittelklasse-Kombis.',
            ru: 'Лёгкое шасси SKYACTIV дарит лучшую в классе управляемость и живую обратную связь.'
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
        m6gjSharpWagon: {
          en: 'You want an estate that drives well: Crisp steering, balanced chassis, and sleek KODO styling stand out from boxy rivals.',
          de: 'Du willst einen Kombi mit Fahrspaß: Präzise Lenkung, agiles Fahrwerk und schickes KODO-Design heben ihn ab.',
          ru: 'Тебе нужен драйверский универсал: Точный руль, собранное шасси и яркий дизайн KODO выделяются среди конкурентов.'
        },
        m6gjPetrolPeace: {
          en: 'You want stress-free petrol reliability: Naturally aspirated SKYACTIV-G engines have no turbo, DPF, or wet-belt headaches.',
          de: 'Du suchst maximale Benziner-Ruhe: Die SKYACTIV-G-Sauger verzichten komplett auf Turbo, Partikelfilter-Stress und Zahnriemen.',
          ru: 'Ты ищешь беспроблемный бензиновый мотор: Атмосферники SKYACTIV-G лишены турбины, сажевого фильтра и ремня ГРМ.'
        },
        m6gjFaceliftCabin: {
          en: 'You value physical buttons & 2015+ cabin quality: Real climate dials, rotary HMI, and one-touch folding seats make daily use effortless.',
          de: 'Du schätzt echte Tasten ab Facelift 2015: Drehregler, MZD-Bedienung und Einhand-Klappsitze überzeugen im Alltag.',
          ru: 'Ты ценишь физические кнопки и рестайлинг 2015+: Удобные крутилки климата, шайба HMI и удобное складывание сидений.'
        },
        m6gjDieselTorque: {
          en: 'You crave effortless low-rev diesel pull: Twin-turbo 2.2D delivers 380–420 Nm for relaxed motorway cruising.',
          de: 'Du willst souveränen Diesel-Schub: Der Biturbo-2.2D liefert 380–420 Nm für entspanntes Autobahntempo.',
          ru: 'Тебе нужна мощная дизельная тяга: Битурбо-дизель 2.2D выдаёт 380–420 Н·м для лёгких обгонов.'
        },
        m6gjNaRevs: {
          en: 'You expect effortless low-rpm turbo punch: Naturally aspirated petrols need a downshift when loaded on steep motorway climbs.',
          de: 'Du erwartest Turbo-Druck ab 1.500/min: Die Saugbenziner brauchen voll beladen am Berg einen Gang tiefer.',
          ru: 'Ты привык к турботяге с низов: Атмосферным бензиновым версиям на подъёмах и обгонах нужны обороты.'
        },
        m6gjBootSize: {
          en: 'You need maximum boxy cargo volume: Sloped tailgate sacrifices ~80–130 L compared to a VW Passat or Škoda Superb estate.',
          de: 'Du brauchst maximales Ladevolumen: Das schräge Heck kostet rund 80–130 L gegenüber Passat Variant oder Superb Combi.',
          ru: 'Тебе нужен максимально квадратный багажник: Покатая корма уступает ~80–130 л лидерам вроде Passat или Superb.'
        },
        m6gjDieselRisk: {
          en: 'You want low-risk used diesel ownership: Pre-2018 2.2 SKYACTIV-D units suffer camshaft wear, injector washer leaks, and oil dilution.',
          de: 'Du willst ein risikoarmes Diesel-Auto: Der 2.2 SKYACTIV-D (bis 2018) neigt zu Nockenwellen-Verschleiß, Injektor-Undichtigkeiten und Ölverdünnung.',
          ru: 'Ты хочешь надёжный б/у дизель: У 2.2 SKYACTIV-D до 2018 г. часты износ распредвала, прогар шайб форсунок и разжижение масла.'
        },
        m6gjLongLength: {
          en: 'You park in tight city garages daily: At 4.80 m long with thick D-pillars, tight urban bays feel noticeably snug.',
          de: 'Du parkst täglich in engen Innenstadt-Lücken: 4,80 m Länge und schräge D-Säulen kosten etwas Übersicht.',
          ru: 'Ты часто паркуешься в тесных дворах: Длина 4,80 м и широкие стойки требуют привычки и камеры.'
        }
      }
    },
    buyerFitGroups: {
      'skyactiv-g': {
        summary: {
          en: 'One of the sharpest-handling and most dependable petrol estates on the European used market — especially in 2015+ first-facelift trim.',
          de: 'Einer der agilsten und zuverlässigsten Benziner-Kombis auf dem Gebrauchtwagenmarkt — besonders empfehlenswert ab dem ersten Facelift 2015.',
          ru: 'Один из самых надёжных и драйверских бензиновых универсалов на вторичке — особенно в версии после рестайлинга 2015 года.'
        },
        ideal: ['m6gjSharpWagon', 'm6gjPetrolPeace', 'm6gjFaceliftCabin', 'globalPetrolCityZones'],
        skip: ['m6gjNaRevs', 'm6gjBootSize', 'm6gjLongLength']
      },
      'skyactiv-d': {
        summary: {
          en: 'Strong motorway torque and refined ride, but pre-2018 2.2 SKYACTIV-D powertrains carry severe mechanical risks without documented fixes.',
          de: 'Kräftiger Reisekombi mit tollem Fahrwerk, doch der 2.2 SKYACTIV-D bis 2018 birgt ohne belegte Nachbesserung teure Motorschaden-Risiken.',
          ru: 'Тяговитый и комфортный трассовый универсал, но дизель 2.2 SKYACTIV-D до 2018 года несёт серьёзные риски дорогого ремонта.'
        },
        ideal: ['m6gjSharpWagon', 'm6gjDieselTorque', 'globalDieselLongRange'],
        skip: ['m6gjDieselRisk', 'globalDieselShortTripRisk', 'm6gjBootSize']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Solid Bodywork — Check Underbody Seams & Folding Mirrors',
          strengths: [
            'Far better outer-panel corrosion resistance than the older GH generation.',
            'Multi-link rear suspension handles high mileage well without premature spring breakage.'
          ],
          watchouts: [
            'Untreated winter-salt cars can develop surface rust on the rear subframe and exhaust hangers.',
            'Power-folding wing mirror gears often stick or strip after wet/freezing winters.'
          ],
          beforeYouBuy: [
            'Inspect rear subframe welds and brake-line clips underneath on a lift.',
            'Cycle both power-folding door mirrors several times to verify smooth operation.'
          ]
        },
        de: {
          headline: 'Deutlich besserer Rostschutz als beim GH — Achsträger & Spiegel prüfen',
          strengths: [
            'Außenbleche und Radläufe sind wesentlich besser gegen Rost geschützt als beim Vorgänger.',
            'Solide Mehrlenker-Hinterachse ohne häufige Federbrüche.'
          ],
          watchouts: [
            'Bei Winterfahrzeugen ohne Zusatzkonservierung setzt der Hinterachsträger Oberflächenrost an.',
            'Die Stellmotoren der elektrisch anklappbaren Außenspiegel neigen bei Nässe/Frost zum Klemmen.'
          ],
          beforeYouBuy: [
            'Hinterachsträger und Auspuffhalter auf der Hebebühne prüfen.',
            'Elektrisches Anklappen beider Außenspiegel mehrfach testen.'
          ]
        },
        ru: {
          headline: 'Кузов заметно крепче прежнего — проверьте подрамник и зеркала',
          strengths: [
            'Внешние панели и задние арки намного устойчивее к коррозии, чем у поколения GH.',
            'Многорычажная задняя подвеска долго держит геометрию.'
          ],
          watchouts: [
            'На машинах из зимних регионов возможен поверхностный налёт ржавчины на заднем подрамнике.',
            'Механизмы электроскладывания зеркал часто закисают после влажной зимы.'
          ],
          beforeYouBuy: [
            'Осмотрите задний подрамник и крепления глушителя на подъёмнике.',
            'Несколько раз сложите и разложите оба наружных зеркала кнопкой.'
          ]
        }
      },
      electronicsReliability: {
        en: {
          headline: 'Reliable Core Electrics — Watch i-ELOOP Battery & Early MZD Glitches',
          strengths: [
            'Core engine management, electric power steering, and LED modules rarely suffer random failures.',
            '2015+ electronic parking brake caliper motors are largely trouble-free.'
          ],
          watchouts: [
            'i-ELOOP capacitor / Q-85 EFB battery weakens after 4–6 years and triggers warning chimes.',
            'Early 2015 MZD Connect screens can suffer phantom touch ("ghost touch") in hot weather.'
          ],
          beforeYouBuy: [
            'Check that i-stop activates normally after warm-up (confirms healthy 12V EFB battery).',
            'Tap through MZD Connect menus to verify no erratic screen jumping.'
          ]
        },
        de: {
          headline: 'Solide Bordelektrik — EFB-Batterie (i-ELOOP) & Touch-Screen testen',
          strengths: [
            'Motorsteuerung, elektrische Servolenkung und LED-Lichtmodule arbeiten sehr zuverlässig.',
            'Elektrische Parkbremse ab Facelift 2015 gilt als unauffällig.'
          ],
          watchouts: [
            'Spezielle Q-85-EFB-Batterie (i-stop / i-ELOOP) altert nach 4–6 Jahren und löst Fehlermeldungen aus.',
            'Frühe 2015er MZD-Connect-Displays zeigen bei Hitze gelegentlich Geister-Eingaben.'
          ],
          beforeYouBuy: [
            'Prüfen, ob i-stop bei warmem Motor bereit ist (Indiz für fitte EFB-Batterie).',
            'MZD-Connect-Touchscreen auf selbstständige Eingaben ("Ghost Touch") testen.'
          ]
        },
        ru: {
          headline: 'Надёжная электрика — проверьте АКБ i-ELOOP и экран MZD Connect',
          strengths: [
            'ЭБУ двигателя, электроусилитель руля и LED-фары редко беспокоят внезапными отказами.',
            'Электроручник на рестайлинге 2015+ работает стабильно.'
          ],
          watchouts: [
            'Специальная батарея EFB (Q-85) для i-stop / i-ELOOP служит 4–6 лет, затем выдаёт ошибки.',
            'На ранних экранах MZD Connect (2015) в жару возможны ложные нажатия («фантомный тач»).'
          ],
          beforeYouBuy: [
            'Убедитесь, что система i-stop активна после прогрева (проверка живой АКБ EFB).',
            'Проверьте работу экрана MZD Connect в движении и на месте без ложных срабатываний.'
          ]
        }
      }
    },
    dossierGroups: {
      'gj-chassis': ['buildQualityRust', 'electronicsReliability']
    },

    sharedGearboxes: {
      '6-mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'SKYACTIV-MT · 6-Speed Manual', de: 'SKYACTIV-MT · 6-Gang-Schaltgetriebe', ru: 'SKYACTIV-MT · 6-ст. МКПП' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@singleClutch' }
      },
      '6-at': {
        category: 'automatic',
        label: { en: '6-Speed SKYACTIV-Drive Auto', de: '6-Stufen-SKYACTIV-Drive-Automatik', ru: '6-ст. Автомат SKYACTIV-Drive' },
        shortLabel: { en: '6-AT', de: '6-AT', ru: '6-АКПП' },
        subLabel: { en: 'SKYACTIV-Drive · 6-Speed Torque Auto', de: 'SKYACTIV-Drive · 6-Stufen-Wandler', ru: 'SKYACTIV-Drive · 6-ст. Гидроавтомат' },
        specOverrides: { gearbox: '@auto6', clutchDmf: '@torqueConv' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Mazda SKYACTIV-Drive 6-Speed Torque Converter (FW6A-EL)', de: 'Mazda SKYACTIV-Drive 6-Stufen-Wandlerautomatik (FW6A-EL)', ru: '6-ст. гидроавтомат Mazda SKYACTIV-Drive (FW6A-EL)' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse (Wide Lock-Up Clutch)', de: '6 Vorwärtsgänge + Rückwärts (Frühe Wandlerbrücke)', ru: '6 вперёд + задняя (ранняя блокировка)' } },
                { k: 'fluidService', v: { en: 'Mazda ATF-FZ (~7.8 L · Advised @ 60–80,000 km)', de: 'Mazda ATF-FZ (~7,8 L · Empfohlen alle 60–80.000 km)', ru: 'Mazda ATF-FZ (~7.8 л · рек. раз в 60–80 тыс. км)' } }
              ],
              note: {
                en: 'In-house Mazda torque-converter automatic that locks up early for crisp response and avoids dry dual-clutch wear.',
                de: 'Hausinterne Mazda-Wandlerautomatik mit direktem Ansprechen ohne trockenen Doppelkupplungs-Verschleiß.',
                ru: 'Собственный гидроавтомат Mazda с быстрой блокировкой гидротрансформатора и без проблем сухих роботов.'
              }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 8.2,
            badges: {
              en: ['Smooth Torque Auto', 'Early Lock-Up'],
              de: ['Sanfter Wandler', 'Direkte Überbrückung'],
              ru: ['Плавный автомат', 'Быстрая блокировка']
            }
          }
        },
        dossier: {
          en: {
            headline: 'Durable 6-Speed SKYACTIV-Drive Auto — Refresh ATF-FZ Every 60–80,000 km',
            strengths: [
              'Full-range lock-up clutch gives crisp shifts without dual-clutch shudder in city traffic.',
              'Proven mechanical durability well past 250,000 km with regular fluid changes.'
            ],
            watchouts: [
              'Mazda markets ATF-FZ as "lifetime", but dark/aged fluid causes subtle 2–3 shift flares.',
              'Slightly blunts 0–100 km/h sprint times and adds ~0.5–0.7 L/100km compared to the manual.'
            ],
            beforeYouBuy: [
              'Test cold and warm shifts between P, R, and D for instant, thump-free engagement.',
              'Check for light-throttle 2nd-to-3rd gear flare or whine on a test drive.'
            ]
          },
          de: {
            headline: 'Robuste 6-Stufen-Wandlerautomatik — ATF-FZ alle 60–80.000 km wechseln',
            strengths: [
              'Frühe Wandlerüberbrückung sorgt für direktes Fahrgefühl ohne DKG-Ruckeln im Stau.',
              'Mechanisch sehr haltbar über 250.000 km bei regelmäßigem Getriebeölwechsel.'
            ],
            watchouts: [
              'Mazda nennt die Füllung "Lifetime", doch gealtertes ATF-FZ führt zu leicht verzögertem Schalten.',
              'Kostet rund 0,7–1,0 s beim Sprint und ca. 0,5–0,7 L/100km gegenüber dem Schalter.'
            ],
            beforeYouBuy: [
              'Gangwechsel zwischen P, R und D kalt wie warm auf weiches Einlegen testen.',
              'Bei Teillast auf sauberen Schaltvorgang vom 2. in den 3. Gang achten.'
            ]
          },
          ru: {
            headline: 'Надёжный 6-ст. гидроавтомат — меняйте масло ATF-FZ каждые 60–80 тыс. км',
            strengths: [
              'Ранняя блокировка гидротрансформатора даёт быстрый отклик без рывков сухого робота.',
              'Высокий механический ресурс свыше 250 тыс. км при регулярном обновлении масла.'
            ],
            watchouts: [
              'Несмотря на заводской статус «на весь срок», старое масло вызывает толчки со 2-й на 3-ю.',
              'Снижает динамику разгона на ~0,7–1,0 с и добавляет ~0,5–0,7 л/100 км расхода.'
            ],
            beforeYouBuy: [
              'Проверьте плавность включения R и D без ударов на холодную и на прогретой коробке.',
              'На малом газу проследите за мягкостью переключения со 2-й на 3-ю передачу.'
            ]
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' },
              action: { en: 'SKYACTIV-Drive ATF-FZ fluid drain & fill', de: 'Automatikgetriebeöl-Wechsel (ATF-FZ)', ru: 'Замена масла АКПП (Mazda ATF-FZ)' },
              cost: '€260–€390'
            }
          ],
          critical: []
        }
      }
    },

    engines: [
      {
        id: '2.0-skyactiv-g-145',
        defaultGearboxId: '6-mt',
        gearboxes: [{ id: '6-mt', isDefault: true }],
        buyerFitGroup: 'skyactiv-g',
        dossierGroup: 'gj-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 145,
        drivetrain: 'FWD',
        engineBadge: '2.0L SKYACTIV-G • 145 HP',
        engineSubLabel: {
          en: '2.0L Naturally Aspirated (01/2013–12/2023) • 6-MT • 210 Nm',
          de: '2.0L Sauger (01/2013–12/2023) • 6-Gang • 210 Nm',
          ru: '2.0L Атмосферник (01/2013–12/2023) • 6-МКПП • 210 Н·м'
        },
        originalMsrp: { en: '€26,490 New', de: '26.490 € Neu', ru: '€26 490 новый' },
        estUsedPrice: '€13,500',
        perkLabel: { en: 'Bulletproof Chain NA • Best Fuel Economy', de: 'Unverwüstlicher Sauger • Sparsamster Benziner', ru: 'Надёжный цепной атмосферник • Экономичный' },
        remarkablePositives: {
          en: [
            'Bulletproof chain-driven 2.0L engine with zero turbo risk',
            'Crisp 6-speed manual and class-leading steering precision',
            '522 L wagon boot with one-touch folding seats',
            'Quiet, refined 2015+ facelift cabin with physical dials',
            'Frugal 6.2–7.0 L/100km petrol usage and modest tax'
          ],
          de: [
            'Robuster 2.0L-Ketten-Sauger ohne Turbo- oder DPF-Risiko',
            'Knackige 6-Gang-Schaltung und präzise Lenkung',
            '522-L-Kofferraum mit praktischer Einhand-Klappung',
            'Ruhiges Facelift-Cockpit (2015+) mit echten Drehreglern',
            'Sparsame 6,2–7,0 L/100km Praxisverbrauch und faire Steuer'
          ],
          ru: [
            'Надёжный цепной мотор 2.0L без турбины и сложных рисков',
            'Чёткая 6-ст. механика и точный, информативный руль',
            'Удобный багажник 522 л с удобным складыванием сидений',
            'Тихий салон рестайлинга 2015+ с физическими кнопками',
            'Скромный расход 6,2–7,0 л/100 км и умеренный налог'
          ]
        },
        notableNegatives: {
          en: [
            '210 Nm peak torque demands downshifts on steep hills',
            'Direct injection can build light intake valve carbon past 150k km',
            'Sloped tailgate holds less boxy cargo than a Passat',
            '4.80 m length and thick D-pillars challenge tight parking',
            'Base 145 HP trim often lacks adaptive LED and camera'
          ],
          de: [
            '210 Nm Drehmoment verlangen am Berg nach Herunterschalten',
            'Direkteinspritzung kann ab 150 Tkm Einlass-Ablagerungen bilden',
            'Schräges Heck fasst weniger sperrige Kisten als ein Passat',
            '4,80 m Länge und breite D-Säulen erschweren enges Parken',
            '145-PS-Basis oft ohne Matrix-LED und Rückfahrkamera'
          ],
          ru: [
            'Момент 210 Н·м требует пониженной передачи на затяжных подъёмах',
            'Прямой впрыск к 150 тыс. км может копить нагар на клапанах',
            'Покатая крышка багажника уступает по объёму Passat/Superb',
            'Длина 4,80 м и широкие стойки требуют привычки при парковке',
            'Базовая версия 145 л.с. часто беднее по опциям и камере'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L SKYACTIV-G (PE-VPS)', de: '2.0L SKYACTIV-G Reihenvierzylinder', ru: '2.0L SKYACTIV-G R4 Атмосферный' },
          forcedInduction: '@na',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,500 kg',
          sprint0100: '9.6 s',
          topSpeed: '206 km/h',
          peakTorque: '210 Nm @ 4,000 rpm',
          passingPunch: { en: 'Linear · Revs Cleanly', de: 'Linear · Drehfreudig', ru: 'Линейная · Любит обороты' },
          realWorldFuel: '6.2–7.0 L/100km',
          tankRange: '62 L (~940 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.6,
            badges: { en: ['Bulletproof Chain NA', 'Zero Turbo Risk'], de: ['Robuster Ketten-Sauger', 'Ohne Turbo-Risiko'], ru: ['Надёжный цепной ДВС', 'Без турбины'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L SKYACTIV-G Inline-4 (PE-VPS)', de: '2.0L SKYACTIV-G Reihenvierzylinder (PE-VPS)', ru: '2.0L рядный 4-цил. SKYACTIV-G (PE-VPS)' } },
                  { k: 'displacement', v: '1,998 cc' },
                  { k: 'output', v: { en: '107 kW (145 HP)', de: '107 kW (145 PS)', ru: '107 кВт (145 л.с.)' } }
                ],
                note: {
                  en: 'High-compression 14:1 Miller-cycle naturally aspirated petrol engine — renowned across Europe for extreme longevity.',
                  de: 'Hochverdichteter 14:1-Saugmotor mit bekannt hoher Langzeit-Haltbarkeit ohne Turbolader.',
                  ru: 'Высококомпрессионный (14:1) атмосферный мотор без турбины, славящийся огромным ресурсом.'
                }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'One of Europe’s Most Reliable Petrol Engines — Just Keep Oil Fresh',
                strengths: [
                  'No turbocharger, no intercooler, no dual-mass flywheel, and no wet timing belt.',
                  'Timing chain and piston rings routinely pass 300,000+ km with 10,000–12,000 km oil changes.'
                ],
                watchouts: [
                  'Direct injection allows gradual carbon buildup on intake valves past 150,000 km.',
                  'Drive belt hydraulic tensioner can seep oil slightly past 100,000 km.'
                ],
                beforeYouBuy: [
                  'Listen for a quiet cold start with no prolonged chain rattle past 2 seconds.',
                  'Inspect the belt tensioner area on the left side of the engine for oil dampness.',
                  'Verify annual 0W-20 or 5W-30 oil-change stamps in the service history.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual 0W-20/5W-30 oil & filter service', cost: '€170–€240', ifIgnored: 'Accelerated ring & chain wear', damageCost: '€500+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Iridium spark plugs & brake fluid flush', cost: '€210–€310', ifIgnored: 'Rough idle & coil pack strain', damageCost: '€450–€800' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Serpentine belt, hydraulic tensioner & coolant refresh', cost: '€260–€420', ifIgnored: 'Belt slip or overheating', damageCost: '€900–€1,700' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: 'Intake valve carbon clean & manual clutch inspection', cost: '€350–€850', ifIgnored: 'Cold misfires or clutch slip', damageCost: '€950+' },
                  { tier: 'orange', km: '180,000–220,000 km / 11–14 yrs', action: 'Front wishbone bushes, rear links & dampers', cost: '€520–€880', ifIgnored: 'Tyre feathering & inspection fail', damageCost: '€1,100+' },
                  { tier: 'red', km: '220,000–250,000+ km / 14–16 yrs', action: 'Water pump, exhaust flex & chain tensioner check', cost: '€480–€850', ifIgnored: 'Coolant leak or chain noise', damageCost: '€1,800–€2,800' }
                ]
              },
              de: {
                headline: 'Einer der haltbarsten Benziner Europas — regelmäßiger Ölwechsel genügt',
                strengths: [
                  'Kein Turbolader, kein Ladeluftkühler, kein ZMS und kein Zahnriemen.',
                  'Steuerkette und Rumpfmotor erreichen bei 10–15 Tkm Ölwechsel problemlos 300.000+ km.'
                ],
                watchouts: [
                  'Direkteinspritzung begünstigt ab 150.000 km leichte Verkokung an den Einlassventilen.',
                  'Hydraulischer Keilrippenspanner schwitzt ab ca. 100.000 km gelegentlich leicht.'
                ],
                beforeYouBuy: [
                  'Motor absolut kalt starten und auf ruhigen Kettenlauf nach max. 2 Sekunden achten.',
                  'Keilrippenspanner seitlich am Motor auf Ölnebel kontrollieren.',
                  'Regelmäßige Ölwechsel (0W-20 / 5W-30) im Serviceheft prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel (0W-20/5W-30) & Filter', cost: '170–240 €', ifIgnored: 'Erhöhter Ketten- und Ringverschleiß', damageCost: '500 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Iridium-Zündkerzen & Bremsflüssigkeit', cost: '210–310 €', ifIgnored: 'Unrunder Leerlauf & Spulenbelastung', damageCost: '450–800 €' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Keilrippenriemen, Spanner & Kühlmittel', cost: '260–420 €', ifIgnored: 'Riemenriss oder Kühlverlust', damageCost: '900–1.700 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'Einlassventile reinigen & Kupplung prüfen', cost: '350–850 €', ifIgnored: 'Kaltlauf-Aussetzer oder Kupplungsrutschen', damageCost: '950 €+' },
                  { tier: 'orange', km: '180.000–220.000 km / 11–14 J.', action: 'Querlenkerlager, Koppelstangen & Dämpfer', cost: '520–880 €', ifIgnored: 'Reifenverschleiß & HU-Mangel', damageCost: '1.100 €+' },
                  { tier: 'red', km: '220.000–250.000+ km / 14–16 J.', action: 'Wasserpumpe, Flexrohr & Kettenspanner prüfen', cost: '480–850 €', ifIgnored: 'Kühlmittelverlust oder Kettenrasseln', damageCost: '1.800–2.800 €' }
                ]
              },
              ru: {
                headline: 'Один из самых надёжных бензиновых моторов — важна лишь свежая замена масла',
                strengths: [
                  'Нет турбины, интеркулера, двухмассового маховика и ремня ГРМ.',
                  'Цепь и поршневая спокойно ходят 300 000+ км при замене масла раз в 10–12 тыс. км.'
                ],
                watchouts: [
                  'Прямой впрыск после 150 000 км постепенно образует нагар на впускных клапанах.',
                  'Гидронатяжитель приводного ремня к 100 000 км может слегка подтекать.'
                ],
                beforeYouBuy: [
                  'Запустите холодный мотор — цепь должна стихать за 1–2 секунды.',
                  'Осмотрите натяжитель приводного ремня на отсутствие масляного запотевания.',
                  'Проверьте регулярность ежегодной замены масла 0W-20 или 5W-30.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла 0W-20/5W-30 и фильтров', cost: '€170–240', ifIgnored: 'Ускоренный износ колец и цепи', damageCost: '€500+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Иридиевые свечи и замена тормозной жидкости', cost: '€210–310', ifIgnored: 'Троение и нагрузка на катушки', damageCost: '€450–800' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Приводной ремень, натяжитель и антифриз', cost: '€260–420', ifIgnored: 'Обрыв ремня или перегрев', damageCost: '€900–1 700' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Чистка впускных клапанов и ревизия сцепления', cost: '€350–850', ifIgnored: 'Пропуски на холодную или пробуксовка', damageCost: '€950+' },
                  { tier: 'orange', km: '180–220 тыс. км / 11–14 лет', action: 'Сайлентблоки рычагов, тяги и амортизаторы', cost: '€520–880', ifIgnored: 'Износ шин и стуки подвески', damageCost: '€1 100+' },
                  { tier: 'red', km: '220–250+ тыс. км / 14–16 лет', action: 'Помпа, гофра выхлопа и проверка натяжителя цепи', cost: '€480–850', ifIgnored: 'Течь антифриза или шум цепи', damageCost: '€1 800–2 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.5, badges: { en: ['Crisp 6-MT', 'Solid Flywheel'], de: ['Präzise 6-Gang', 'Ohne ZMS'], ru: ['Чёткая 6-МКПП', 'Без ДММ'] } },
          buildQualityRust: { score: 7.4, badges: { en: ['Clean Body Panels', 'Watch Subframe'], de: ['Gute Außenbleche', 'Achsträger prüfen'], ru: ['Стойкий кузов', 'Смотреть подрамник'] } },
          electronicsReliability: { score: 7.6, badges: { en: ['Reliable Core ECU', 'Watch EFB Battery'], de: ['Solide Steuergeräte', 'EFB-Akku prüfen'], ru: ['Надёжная сеть', 'Следить за АКБ'] } },
          rideNoiseComfort: { score: 7.6, badges: { en: ['Refined 2015+ Ride', 'Quiet @ 130 km/h'], de: ['Ruhig ab 2015', 'Guter Abrollkomfort'], ru: ['Тихий рестайлинг', 'Комфортная трасса'] } },
          interiorQualityFeatures: { score: 7.7, badges: { en: ['Rotary HMI + Dials', '2015+ Soft Dash'], de: ['Drehregler + Tasten', 'Edler ab 2015'], ru: ['Шайба + кнопки', 'Качественный салон'] } },
          visibilityManeuverability: { score: 6.3, badges: { en: ['4.80 m Length', '11.2 m Turning'], de: ['4,80 m Länge', '11,2 m Wendekreis'], ru: ['Длина 4,80 м', 'Разворот 11,2 м'] } },
          safetyProtection: { score: 7.8, badges: { en: ['5★ Euro NCAP', 'City AEB'], de: ['5★ Euro NCAP', 'City-Notbrems'], ru: ['5★ Euro NCAP', 'Автоторможение'] } },
          passengerSpaceErgonomics: { score: 8.1, badges: { en: ['2,750 mm Wheelbase', 'Tall Wagon Roof'], de: ['2.750 mm Radstand', 'Viel Kopffreiheit'], ru: ['База 2 750 мм', 'Высокий потолок'] } },
          interiorBootSpace: { score: 8.5, badges: { en: ['522–1,664 L Boot', 'One-Touch Fold'], de: ['522–1.664 L Raum', 'Einhand-Klappung'], ru: ['522–1 664 л', 'Рычаги сложения'] } },
          payloadTowing: { score: 7.9, badges: { en: ['1,500 kg Braked', '75 kg Roof Rails'], de: ['1.500 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 500 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 6.5, badges: { en: ['9.6s 0–100 km/h', '206 km/h Top'], de: ['9,6s 0–100 km/h', '206 km/h Spitze'], ru: ['9,6с до 100 км/ч', '206 км/ч макс.'] } },
          midRangeTorquePassing: { score: 5.5, badges: { en: ['210 Nm @ 4,000', 'Needs Downshifts'], de: ['210 Nm @ 4.000', 'Braucht Drehzahl'], ru: ['210 Н·м @ 4 000', 'Любит обороты'] } },
          handlingAgility: { score: 8.0, badges: { en: ['Benchmark Steering', 'Agile Multi-Link'], de: ['Präzise Lenkung', 'Agiles Fahrwerk'], ru: ['Эталонный руль', 'Азартное шасси'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['~35.8 m 100–0', '4× Discs'], de: ['~35,8 m 100–0', '4× Scheiben'], ru: ['~35,8 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 7.0, badges: { en: ['6.2–7.0 L/100km', '62 L Tank'], de: ['6,2–7,0 L/100km', '62-L-Tank'], ru: ['6,2–7,0 л/100 км', 'Бак 62 л'] } },
          taxInsuranceNorm: { score: 7.4, badges: { en: ['Euro 6 Petrol', 'Moderate Class'], de: ['Euro 6 Benziner', 'Faire Einstufung'], ru: ['Euro 6 бензин', 'Умеренный налог'] } },
          maintenanceRepairCosts: {
            score: 8.5,
            badges: { en: ['Zero Turbo Bills', 'Chain Timing'], de: ['Keine Turbo-Kosten', 'Steuerkette'], ru: ['Без трат на турбину', 'Цепной ГРМ'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000–90,000 km', de: '60.000–90.000 km', ru: '60–90 тыс. км' },
                  action: { en: 'Iridium spark plugs & 75W-80 manual gearbox oil refresh', de: 'Iridium-Zündkerzen & 75W-80 Schaltgetriebeöl', ru: 'Иридиевые свечи и масло МКПП 75W-80' },
                  cost: '€240–€350'
                },
                {
                  when: { en: '100,000–120,000 km', de: '100.000–120.000 km', ru: '100–120 тыс. км' },
                  action: { en: 'Serpentine belt, hydraulic tensioner & FL22 coolant', de: 'Keilrippenriemen, Spanner & FL22-Kühlmittel', ru: 'Приводной ремень, гидронатяжитель и антифриз FL22' },
                  cost: '€260–€410'
                }
              ],
              critical: [
                {
                  when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' },
                  action: { en: 'Hydraulic belt tensioner oil seep replacement', de: 'Hydraulischen Riemenspanner bei Ölverlust tauschen', ru: 'Замена подтекающего гидронатяжителя ремня' },
                  cost: '€180–€290',
                  risk: { en: 'Drive belt slip or water-pump stoppage', de: 'Riemenrutschen oder Ausfall der Wasserpumpe', ru: 'Проскальзывание или обрыв приводного ремня' },
                  damage: '€750–€1,400'
                },
                {
                  when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' },
                  action: { en: 'Power-folding mirror gears & front wishbone bushes', de: 'Spiegel-Stellmotoren & vordere Querlenkerlager', ru: 'Механизм складывания зеркал и сайлентблоки рычагов' },
                  cost: '€320–€580',
                  risk: { en: 'Stuck mirrors or uneven front tyre wear', de: 'Blockierte Spiegel oder ungleichmäßiger Reifenverschleiß', ru: 'Заклинивание зеркал или увод колёс' },
                  damage: '€650–€1,000'
                }
              ]
            }
          },
          depreciationResale: { score: 8.6, badges: { en: ['High Petrol Demand', 'Strong Retention'], de: ['Gefragter Benziner', 'Guter Werterhalt'], ru: ['Спрос на бензин', 'Хорошая ликвидность'] } }
        }
      },

      {
        id: '2.0-skyactiv-g-165',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-at',
            estUsedPrice: '€16,300',
            specOverrides: {
              sprint0100: '10.1 s',
              topSpeed: '207 km/h',
              realWorldFuel: '6.9–7.7 L/100km',
              tankRange: '62 L (~850 km)'
            },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 6.3,
                badges: { en: ['10.1s 0–100 km/h', '207 km/h Top'], de: ['10,1s 0–100 km/h', '207 km/h Spitze'], ru: ['10,1с до 100 км/ч', '207 км/ч макс.'] }
              },
              efficiencyFuel: {
                score: 6.3,
                badges: { en: ['6.9–7.7 L/100km', '62 L Tank'], de: ['6,9–7,7 L/100km', '62-L-Tank'], ru: ['6,9–7,7 л/100 км', 'Бак 62 л'] }
              }
            }
          }
        ],
        buyerFitGroup: 'skyactiv-g',
        dossierGroup: 'gj-chassis',
        isDefault: true,
        fuelType: 'petrol',
        hp: 165,
        drivetrain: 'FWD',
        engineBadge: '2.0L SKYACTIV-G • 165 HP',
        engineSubLabel: {
          en: '2.0L Naturally Aspirated (01/2013–12/2023) • 6-MT / 6-AT • 210 Nm',
          de: '2.0L Sauger (01/2013–12/2023) • 6-Gang / 6-AT • 210 Nm',
          ru: '2.0L Атмосферник (01/2013–12/2023) • 6-МКПП / 6-АКПП • 210 Н·м'
        },
        originalMsrp: { en: '€29,990 New', de: '29.990 € Neu', ru: '€29 990 новый' },
        estUsedPrice: '€15,200',
        perkLabel: { en: 'Lineup Sweet Spot • Chain NA + Crisp 6-MT', de: 'Preis-Leistungs-Tipp • Robuster Sauger', ru: 'Оптимальный выбор • Надёжный атмосферник' },
        remarkablePositives: {
          en: [
            'Sweet-spot 165 HP chain-driven 2.0L with zero turbo risk',
            'Short-ratio 6-MT or durable 6-speed torque-converter auto',
            '522 L wagon boot with one-touch folding seats',
            'Quiet 2015+ facelift cabin with physical climate dials',
            'Strong used resale demand and modest petrol running costs'
          ],
          de: [
            'Ausgewogener 165-PS-Ketten-Sauger ohne Turbo- oder DPF-Risiko',
            'Knackige 6-Gang-Schaltung oder robuste 6-Stufen-Wandlerautomatik',
            '522-L-Kofferraum mit praktischer Einhand-Klappung',
            'Ruhiger Innenraum ab 2015 mit echten Klima-Drehreglern',
            'Hohe Gebrauchtwagen-Nachfrage und faire Unterhaltskosten'
          ],
          ru: [
            'Оптимальный цепной мотор 165 л.с. без турбины и сложных узлов',
            'Чёткая 6-МКПП или выносливый 6-ст. классический гидроавтомат',
            'Багажник 522 л с удобным складыванием сидений',
            'Тихий салон рестайлинга 2015+ с физическими крутилками',
            'Высокая ликвидность на вторичке и умеренные расходы на ТО'
          ]
        },
        notableNegatives: {
          en: [
            '210 Nm torque still requires revs for brisk motorway passes',
            '6-speed auto adds ~1.0s to sprint and ~0.5 L/100km fuel',
            'Sloped tailgate sacrifices ~80–130 L vs Passat or Superb',
            'Long 4.80 m body and thick D-pillars challenge tight parking',
            'i-ELOOP EFB battery replacement costs more than standard 12V'
          ],
          de: [
            '210 Nm Drehmoment brauchen beim Überholen weiterhin Drehzahl',
            '6-Stufen-Automatik kostet ca. 1,0 s Sprint und 0,5 L/100km',
            'Schräges Heck kostet rund 80–130 L gegenüber Passat/Superb',
            '4,80 m Länge und breite D-Säulen erschweren enge Parklücken',
            'Spezielle Q-85-EFB-Batterie (i-stop) teurer als Standard-12V'
          ],
          ru: [
            'Момент 210 Н·м по-прежнему требует высоких оборотов при обгонах',
            'Автомат добавляет ~1,0 с к разгону и ~0,5 л/100 км расхода',
            'Покатая корма уступает ~80–130 л лидерам класса',
            'Длина 4,80 м и широкие стойки требуют привычки в тесных дворах',
            'Специальная батарея EFB (i-stop) дороже обычного аккумулятора'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L SKYACTIV-G (PE-VPS 165)', de: '2.0L SKYACTIV-G Reihenvierzylinder (165 PS)', ru: '2.0L SKYACTIV-G R4 (165 л.с.)' },
          forcedInduction: '@na',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,500 kg',
          sprint0100: '9.1 s',
          topSpeed: '214 km/h',
          peakTorque: '210 Nm @ 4,000 rpm',
          passingPunch: { en: 'Crisp Above 3,500 rpm', de: 'Spritzig ab 3.500/min', ru: 'Бодрый после 3 500 об/мин' },
          realWorldFuel: '6.4–7.2 L/100km',
          tankRange: '62 L (~910 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.6,
            badges: { en: ['Sweet-Spot Chain NA', 'Zero Turbo Risk'], de: ['Top-Ketten-Sauger', 'Ohne Turbo-Risiko'], ru: ['Надёжный цепной ДВС', 'Без турбины'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L SKYACTIV-G Inline-4 (PE-VPS High-Output)', de: '2.0L SKYACTIV-G Reihenvierzylinder (PE-VPS 165 PS)', ru: '2.0L рядный 4-цил. SKYACTIV-G (165 л.с.)' } },
                  { k: 'displacement', v: '1,998 cc' },
                  { k: 'output', v: { en: '121 kW (165 HP)', de: '121 kW (165 PS)', ru: '121 кВт (165 л.с.)' } }
                ],
                note: {
                  en: 'Identical mechanical block to the 145 HP version with freer top-end breathing and shorter final drive on manual cars.',
                  de: 'Mechanisch identisch zum 145-PS-Motor, aber drehfreudiger obenraus und kürzer übersetzt beim Handschalter.',
                  ru: 'Конструктивно идентичен версии на 145 л.с., но свободнее дышит на верхах и короче настроен на МКПП.'
                }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'The Sweet-Spot Mazda 6 Engine — Proven 300,000+ km Petrol Longevity',
                strengths: [
                  'Combines 165 HP responsiveness with zero turbo, DPF, or dual-mass flywheel failure points.',
                  'Available with both crisp 6-MT and durable 6-AT torque-converter automatic.'
                ],
                watchouts: [
                  'Keep 10,000–12,000 km oil intervals to prevent ring sticking and chain tensioner wear.',
                  'Intake valves can accumulate light direct-injection deposits past 150,000 km.'
                ],
                beforeYouBuy: [
                  'Start the engine dead cold and listen for quiet chain operation within 2 seconds.',
                  'Check the hydraulic belt tensioner for oil seepage and inspect underbody subframe seams.',
                  'If choosing 6-AT, verify smooth warm D-to-R engagement and clean 2–3 shifts.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual 0W-20/5W-30 oil & filter service', cost: '€170–€240', ifIgnored: 'Accelerated ring & chain wear', damageCost: '€500+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Iridium spark plugs & brake fluid flush (plus ATF-FZ on 6-AT)', cost: '€210–€490', ifIgnored: 'Rough idle or delayed auto shifts', damageCost: '€500–€950' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Serpentine belt, hydraulic tensioner & FL22 coolant', cost: '€260–€420', ifIgnored: 'Belt snap or overheating', damageCost: '€900–€1,700' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: 'Intake valve carbon clean & clutch/ATF service', cost: '€350–€850', ifIgnored: 'Cold misfires or clutch slip', damageCost: '€950+' },
                  { tier: 'orange', km: '180,000–220,000 km / 11–14 yrs', action: 'Front wishbone bushes, rear links & dampers', cost: '€520–€880', ifIgnored: 'Tyre feathering & inspection fail', damageCost: '€1,100+' },
                  { tier: 'red', km: '220,000–250,000+ km / 14–16 yrs', action: 'Water pump, exhaust flex & chain tensioner check', cost: '€480–€850', ifIgnored: 'Coolant leak or chain rattle', damageCost: '€1,800–€2,800' }
                ]
              },
              de: {
                headline: 'Der beste Allround-Motor im Mazda 6 — langlebig, drehfreudig, stressfrei',
                strengths: [
                  'Verbindet 165 PS Fahrfreude mit null Risiko bei Turbo, DPF oder Zweimassenschwungrad.',
                  'Sowohl mit knackiger 6-Gang-Schaltung als auch robuster 6-Stufen-Wandlerautomatik erhältlich.'
                ],
                watchouts: [
                  'Ölwechsel alle 10–15 Tkm halten Kolbenringe und Steuerkettenspanner dauerhaft fit.',
                  'Ab 150.000 km können leichte Verkokungen an den Einlassventilen entstehen.'
                ],
                beforeYouBuy: [
                  'Kaltstart abhören: Steuerkette muss nach spätestens 2 Sekunden ruhig laufen.',
                  'Hydraulischen Riemenspanner auf Ölverlust und Hinterachsträger auf Rost prüfen.',
                  'Bei Automatik: weiches Einlegen von D/R und sauberes Schalten 2–3 testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel (0W-20/5W-30) & Filter', cost: '170–240 €', ifIgnored: 'Erhöhter Ketten- und Ringverschleiß', damageCost: '500 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Iridium-Kerzen, Bremsflüssigkeit (zzgl. ATF-FZ bei 6-AT)', cost: '210–490 €', ifIgnored: 'Aussetzer oder zähes Automatikschalten', damageCost: '500–950 €' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Keilrippenriemen, Spanner & FL22-Kühlmittel', cost: '260–420 €', ifIgnored: 'Riemenriss oder Überhitzung', damageCost: '900–1.700 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'Einlassventile reinigen & Kupplung / ATF prüfen', cost: '350–850 €', ifIgnored: 'Kaltlauf-Aussetzer oder Kupplungsrutschen', damageCost: '950 €+' },
                  { tier: 'orange', km: '180.000–220.000 km / 11–14 J.', action: 'Querlenkerlager, Koppelstangen & Dämpfer', cost: '520–880 €', ifIgnored: 'Reifenverschleiß & HU-Mangel', damageCost: '1.100 €+' },
                  { tier: 'red', km: '220.000–250.000+ km / 14–16 J.', action: 'Wasserpumpe, Flexrohr & Kettenspanner prüfen', cost: '480–850 €', ifIgnored: 'Kühlverlust oder Kettenrasseln', damageCost: '1.800–2.800 €' }
                ]
              },
              ru: {
                headline: 'Оптимальный мотор Mazda 6 — ресурс 300 000+ км без дорогих сюрпризов',
                strengths: [
                  'Сочетает бодрые 165 л.с. с полным отсутствием турбины, DPF и двухмассового маховика.',
                  'Доступен как с чёткой 6-МКПП, так и с надёжным 6-ст. гидроавтоматом.'
                ],
                watchouts: [
                  'Замена масла каждые 10–12 тыс. км бережёт кольца и натяжитель цепи.',
                  'После 150 тыс. км возможен умеренный нагар на впускных клапанах от прямого впрыска.'
                ],
                beforeYouBuy: [
                  'На холодном запуске цепь должна работать тихо уже через 1–2 секунды.',
                  'Осмотрите гидронатяжитель ремня на подтёки масла и задний подрамник на коррозию.',
                  'На версии 6-АКПП проверьте мягкое включение D/R и переключение 2–3.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла 0W-20/5W-30 и фильтров', cost: '€170–240', ifIgnored: 'Ускоренный износ колец и цепи', damageCost: '€500+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Иридиевые свечи, тормозная жидкость (+ ATF-FZ на 6-АКПП)', cost: '€210–490', ifIgnored: 'Пропуски зажигания или толчки АКПП', damageCost: '€500–950' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Приводной ремень, натяжитель и антифриз FL22', cost: '€260–420', ifIgnored: 'Обрыв ремня или перегрев', damageCost: '€900–1 700' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Чистка впускных клапанов и ревизия сцепления/АКПП', cost: '€350–850', ifIgnored: 'Пропуски на холодную или пробуксовка', damageCost: '€950+' },
                  { tier: 'orange', km: '180–220 тыс. км / 11–14 лет', action: 'Сайлентблоки рычагов, тяги и амортизаторы', cost: '€520–880', ifIgnored: 'Износ шин и стуки подвески', damageCost: '€1 100+' },
                  { tier: 'red', km: '220–250+ тыс. км / 14–16 лет', action: 'Помпа, гофра выхлопа и проверка натяжителя цепи', cost: '€480–850', ifIgnored: 'Течь антифриза или шум цепи', damageCost: '€1 800–2 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.5, badges: { en: ['Crisp 6-MT', 'Solid Flywheel'], de: ['Präzise 6-Gang', 'Ohne ZMS'], ru: ['Чёткая 6-МКПП', 'Без ДММ'] } },
          buildQualityRust: { score: 7.4, badges: { en: ['Clean Body Panels', 'Watch Subframe'], de: ['Gute Außenbleche', 'Achsträger prüfen'], ru: ['Стойкий кузов', 'Смотреть подрамник'] } },
          electronicsReliability: { score: 7.6, badges: { en: ['Reliable Core ECU', 'Watch EFB Battery'], de: ['Solide Steuergeräte', 'EFB-Akku prüfen'], ru: ['Надёжная сеть', 'Следить за АКБ'] } },
          rideNoiseComfort: { score: 7.6, badges: { en: ['Refined 2015+ Ride', 'Quiet @ 130 km/h'], de: ['Ruhig ab 2015', 'Guter Abrollkomfort'], ru: ['Тихий рестайлинг', 'Комфортная трасса'] } },
          interiorQualityFeatures: { score: 7.9, badges: { en: ['Rotary HMI + Dials', '2015+ Soft Dash'], de: ['Drehregler + Tasten', 'Edler ab 2015'], ru: ['Шайба + кнопки', 'Качественный салон'] } },
          visibilityManeuverability: { score: 6.3, badges: { en: ['4.80 m Length', '11.2 m Turning'], de: ['4,80 m Länge', '11,2 m Wendekreis'], ru: ['Длина 4,80 м', 'Разворот 11,2 м'] } },
          safetyProtection: { score: 7.8, badges: { en: ['5★ Euro NCAP', 'City AEB'], de: ['5★ Euro NCAP', 'City-Notbrems'], ru: ['5★ Euro NCAP', 'Автоторможение'] } },
          passengerSpaceErgonomics: { score: 8.1, badges: { en: ['2,750 mm Wheelbase', 'Tall Wagon Roof'], de: ['2.750 mm Radstand', 'Viel Kopffreiheit'], ru: ['База 2 750 мм', 'Высокий потолок'] } },
          interiorBootSpace: { score: 8.5, badges: { en: ['522–1,664 L Boot', 'One-Touch Fold'], de: ['522–1.664 L Raum', 'Einhand-Klappung'], ru: ['522–1 664 л', 'Рычаги сложения'] } },
          payloadTowing: { score: 7.9, badges: { en: ['1,500 kg Braked', '75 kg Roof Rails'], de: ['1.500 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 500 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 6.9, badges: { en: ['9.1s 0–100 km/h', '214 km/h Top'], de: ['9,1s 0–100 km/h', '214 km/h Spitze'], ru: ['9,1с до 100 км/ч', '214 км/ч макс.'] } },
          midRangeTorquePassing: { score: 5.5, badges: { en: ['210 Nm @ 4,000', 'Shorter Final Drive'], de: ['210 Nm @ 4.000', 'Kürzer übersetzt'], ru: ['210 Н·м @ 4 000', 'Короткие передачи'] } },
          handlingAgility: { score: 8.0, badges: { en: ['Benchmark Steering', 'Agile Multi-Link'], de: ['Präzise Lenkung', 'Agiles Fahrwerk'], ru: ['Эталонный руль', 'Азартное шасси'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['~35.8 m 100–0', '4× Discs'], de: ['~35,8 m 100–0', '4× Scheiben'], ru: ['~35,8 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 6.8, badges: { en: ['6.4–7.2 L/100km', '62 L Tank'], de: ['6,4–7,2 L/100km', '62-L-Tank'], ru: ['6,4–7,2 л/100 км', 'Бак 62 л'] } },
          taxInsuranceNorm: { score: 7.4, badges: { en: ['Euro 6 Petrol', 'Moderate Class'], de: ['Euro 6 Benziner', 'Faire Einstufung'], ru: ['Euro 6 бензин', 'Умеренный налог'] } },
          maintenanceRepairCosts: {
            score: 8.5,
            badges: { en: ['Zero Turbo Bills', 'Chain Timing'], de: ['Keine Turbo-Kosten', 'Steuerkette'], ru: ['Без трат на турбину', 'Цепной ГРМ'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000–90,000 km', de: '60.000–90.000 km', ru: '60–90 тыс. км' },
                  action: { en: 'Iridium spark plugs & 75W-80 manual gearbox oil refresh', de: 'Iridium-Zündkerzen & 75W-80 Schaltgetriebeöl', ru: 'Иридиевые свечи и масло МКПП 75W-80' },
                  cost: '€240–€350'
                },
                {
                  when: { en: '100,000–120,000 km', de: '100.000–120.000 km', ru: '100–120 тыс. км' },
                  action: { en: 'Serpentine belt, hydraulic tensioner & FL22 coolant', de: 'Keilrippenriemen, Spanner & FL22-Kühlmittel', ru: 'Приводной ремень, гидронатяжитель и антифриз FL22' },
                  cost: '€260–€410'
                }
              ],
              critical: [
                {
                  when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' },
                  action: { en: 'Hydraulic belt tensioner oil seep replacement', de: 'Hydraulischen Riemenspanner bei Ölverlust tauschen', ru: 'Замена подтекающего гидронатяжителя ремня' },
                  cost: '€180–€290',
                  risk: { en: 'Drive belt slip or water-pump stoppage', de: 'Riemenrutschen oder Ausfall der Wasserpumpe', ru: 'Проскальзывание или обрыв приводного ремня' },
                  damage: '€750–€1,400'
                },
                {
                  when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' },
                  action: { en: 'Power-folding mirror gears & front wishbone bushes', de: 'Spiegel-Stellmotoren & vordere Querlenkerlager', ru: 'Механизм складывания зеркал и сайлентблоки рычагов' },
                  cost: '€320–€580',
                  risk: { en: 'Stuck mirrors or uneven front tyre wear', de: 'Blockierte Spiegel oder ungleichmäßiger Reifenverschleiß', ru: 'Заклинивание зеркал или увод колёс' },
                  damage: '€650–€1,000'
                }
              ]
            }
          },
          depreciationResale: { score: 8.5, badges: { en: ['Top Used Demand', 'High Retention'], de: ['Sehr gefragt', 'Starker Werterhalt'], ru: ['Высокий спрос', 'Отличная ликвидность'] } }
        }
      },

      {
        id: '2.5-skyactiv-g-192',
        defaultGearboxId: '6-at',
        gearboxes: [{ id: '6-at', isDefault: true }],
        buyerFitGroup: 'skyactiv-g',
        dossierGroup: 'gj-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 192,
        drivetrain: 'FWD',
        engineBadge: '2.5L SKYACTIV-G • 192 HP',
        engineSubLabel: {
          en: '2.5L Naturally Aspirated (01/2013–12/2023) • 6-AT • 256 Nm',
          de: '2.5L Sauger (01/2013–12/2023) • 6-AT • 256 Nm',
          ru: '2.5L Атмосферник (01/2013–12/2023) • 6-АКПП • 256 Н·м'
        },
        originalMsrp: { en: '€36,490 New', de: '36.490 € Neu', ru: '€36 490 новый' },
        estUsedPrice: '€17,900',
        perkLabel: { en: 'Flagship Chain NA • Smooth 6-AT Cruiser', de: 'Souveräner 2.5L-Sauger • Top-Ausstattung', ru: 'Флагманский 2.5L • Комфортный 6-АКПП' },
        remarkablePositives: {
          en: [
            'Smooth 2.5L chain-driven NA with zero turbo complexity',
            '7.9s 0–100 km/h and relaxed 256 Nm highway cruising',
            'Almost always paired with top Sports-Line equipment',
            'Durable 6-speed SKYACTIV-Drive torque-converter auto',
            'Strong collector/private demand for rare big-NA wagons'
          ],
          de: [
            'Kultivierter 2.5L-Ketten-Sauger ohne Turbo-Anfälligkeit',
            '7,9 s auf 100 km/h und souveräne 256 Nm auf der Autobahn',
            'Meist in voller Sports-Line-Ausstattung (LED, BOSE, HUD)',
            'Robuste 6-Stufen-Wandlerautomatik ohne DKG-Risiken',
            'Hohe Nachfrage nach dem seltenen Groß-Sauger-Kombi'
          ],
          ru: [
            'Мощный цепной атмосферник 2.5L без турбины и ДММ',
            'Разгон 7,9 с и уверенные 256 Н·м для спокойных обгонов',
            'Почти всегда в богатой версии (LED, BOSE, проекция)',
            'Надёжный 6-ст. гидроавтомат без проблем сухих роботов',
            'Высокий спрос на редкий крупнообъёмный универсал'
          ]
        },
        notableNegatives: {
          en: [
            '7.5–8.5 L/100km mixed consumption in everyday driving',
            'Higher annual road tax and insurance than 2.0L models',
            'Front-only traction can spin 19" tyres in wet launches',
            'No manual gearbox option for purist drivers',
            'Higher purchase price on the European used market'
          ],
          de: [
            '7,5–8,5 L/100km Praxisverbrauch bei flottem Tempo',
            'Höhere Kfz-Steuer und Versicherung als beim 2.0L',
            'Frontantrieb mit 19-Zöllern bei Nässe beim Anfahren gefordert',
            'In Europa ausschließlich mit 6-Stufen-Automatik erhältlich',
            'Deutlich höheres Gebrauchtwagen-Preisniveau'
          ],
          ru: [
            'Реальный расход 7,5–8,5 л/100 км в смешанном цикле',
            'Выше транспортный налог и страховка по сравнению с 2.0L',
            'Передний привод может пробуксовывать на мокром асфальте',
            'Предлагается только с 6-ступенчатым автоматом',
            'Заметно более высокая цена на вторичном рынке'
          ]
        },
        specOverrides: {
          engineName: { en: '2.5L SKYACTIV-G (PY-VPS)', de: '2.5L SKYACTIV-G Reihenvierzylinder', ru: '2.5L SKYACTIV-G R4 Атмосферный' },
          forcedInduction: '@na',
          injection: '@direct',
          gearbox: '@auto6',
          clutchDmf: '@torqueConv',
          towingBraked: '1,500 kg',
          sprint0100: '7.9 s',
          topSpeed: '220 km/h',
          peakTorque: '256 Nm @ 3,250 rpm',
          passingPunch: { en: 'Strong Linear Surge', de: 'Kräftiger, linearer Schub', ru: 'Уверенный линейный подхват' },
          realWorldFuel: '7.5–8.5 L/100km',
          tankRange: '62 L (~775 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.5,
            badges: { en: ['Flagship Chain NA', 'Zero Turbo Risk'], de: ['Großer Ketten-Sauger', 'Ohne Turbo-Risiko'], ru: ['Флагманский 2.5L', 'Без турбины'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.5L SKYACTIV-G Inline-4 (PY-VPS)', de: '2.5L SKYACTIV-G Reihenvierzylinder (PY-VPS)', ru: '2.5L рядный 4-цил. SKYACTIV-G (PY-VPS)' } },
                  { k: 'displacement', v: '2,488 cc' },
                  { k: 'output', v: { en: '141 kW (192 HP)', de: '141 kW (192 PS)', ru: '141 кВт (192 л.с.)' } }
                ],
                note: {
                  en: 'Larger-displacement sister to the 2.0L with balance shaft for silky refinement; later 2018+ GL units added cylinder deactivation.',
                  de: 'Größerer Bruder des 2.0L mit Ausgleichswellen für ruhigen Lauf; ab 2018 (GL) mit Zylinderabschaltung.',
                  ru: 'Старший брат 2.0L с балансирными валами для плавности; с 2018 г. (GL) получил отключение цилиндров.'
                }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Effortless 2.5L Naturally Aspirated Cruiser — Refresh ATF-FZ & Belt Tensioner',
                strengths: [
                  'Effortless 256 Nm mid-range torque without turbo lag or boost-pipe leaks.',
                  'Paired exclusively with the sturdy 6-speed SKYACTIV-Drive torque converter.'
                ],
                watchouts: [
                  'Hydraulic drive-belt tensioner oil weeping and timing-cover misting past 110,000 km.',
                  'Cylinder deactivation (only on 2018+ GL 194 HP updates) had early rocker-arm recalls.'
                ],
                beforeYouBuy: [
                  'Inspect the belt tensioner and front timing cover seam for oil dampness.',
                  'Verify smooth 6-AT shifts from cold and ask for any ATF-FZ fluid-change invoices.',
                  'Check 19-inch alloy wheels and tyres for kerb rash or inner-edge wear.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual 0W-20/5W-30 oil & filter service', cost: '€180–€250', ifIgnored: 'Accelerated chain & ring wear', damageCost: '€550+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Iridium spark plugs & SKYACTIV-Drive ATF-FZ drain/fill', cost: '€420–€580', ifIgnored: 'Harsh 2–3 shifts & coil strain', damageCost: '€900+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Serpentine belt, hydraulic tensioner & FL22 coolant', cost: '€280–€440', ifIgnored: 'Belt snap or overheating', damageCost: '€1,000–€1,800' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: 'Intake valve carbon clean & 2nd ATF-FZ refresh', cost: '€520–€740', ifIgnored: 'Rough cold idle & transmission wear', damageCost: '€1,400+' },
                  { tier: 'orange', km: '180,000–220,000 km / 11–14 yrs', action: 'Front wishbone bushes, rear links & dampers', cost: '€550–€920', ifIgnored: 'Uneven 19" tyre wear', damageCost: '€1,200+' },
                  { tier: 'red', km: '220,000–250,000+ km / 14–16 yrs', action: 'Water pump, engine mounts & chain tensioner inspection', cost: '€550–€950', ifIgnored: 'Vibration or coolant leak', damageCost: '€2,000–€3,000' }
                ]
              },
              de: {
                headline: 'Souveräner 2.5L-Sauger — ATF-FZ und Riemenspanner im Blick behalten',
                strengths: [
                  'Satter 256-Nm-Durchzug ohne Turboloch oder anfällige Ladeluftschläuche.',
                  'Immer mit der haltbaren 6-Stufen-SKYACTIV-Drive-Wandlerautomatik kombiniert.'
                ],
                watchouts: [
                  'Hydraulischer Keilrippenspanner und Stirndeckel neigen ab 110.000 km zum leichten Schwitzen.',
                  'Erst ab 2018er GL-Facelift (194 PS) gab es Zylinderabschaltung mit Rückruf-Historie.'
                ],
                beforeYouBuy: [
                  'Riemenspanner und Stirndeckel auf Ölnebel prüfen.',
                  'Automatik kalt und warm auf ruckfreie Schaltvorgänge testen.',
                  '19-Zoll-Felgen und Reifen auf Bordsteinschäden und Sägezahn prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel (0W-20/5W-30) & Filter', cost: '180–250 €', ifIgnored: 'Erhöhter Ketten- und Ringverschleiß', damageCost: '550 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Iridium-Kerzen & ATF-FZ Automatiköl-Wechsel', cost: '420–580 €', ifIgnored: 'Ruckeliges Schalten & Zündaussetzer', damageCost: '900 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Keilrippenriemen, Spanner & FL22-Kühlmittel', cost: '280–440 €', ifIgnored: 'Riemenriss oder Überhitzung', damageCost: '1.000–1.800 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'Einlassventile reinigen & 2. ATF-FZ-Wechsel', cost: '520–740 €', ifIgnored: 'Unrunder Kaltlauf & Getriebeverschleiß', damageCost: '1.400 €+' },
                  { tier: 'orange', km: '180.000–220.000 km / 11–14 J.', action: 'Querlenkerlager, Koppelstangen & Dämpfer', cost: '550–920 €', ifIgnored: 'Hoher 19"-Reifenverschleiß', damageCost: '1.200 €+' },
                  { tier: 'red', km: '220.000–250.000+ km / 14–16 J.', action: 'Wasserpumpe, Motorlager & Kettenspanner prüfen', cost: '550–950 €', ifIgnored: 'Vibrationen oder Kühlverlust', damageCost: '2.000–3.000 €' }
                ]
              },
              ru: {
                headline: 'Сбалансированный флагман 2.5L — следите за ATF-FZ и натяжителем ремня',
                strengths: [
                  'Уверенные 256 Н·м тяги без турбоямы и патрубков наддува.',
                  'Сочетается только с выносливым 6-ст. гидроавтоматом SKYACTIV-Drive.'
                ],
                watchouts: [
                  'После 110 тыс. км возможно подтекание гидронатяжителя ремня и передней крышки.',
                  'Система отключения цилиндров появилась позже (на 194 л.с. с 2018 г.).'
                ],
                beforeYouBuy: [
                  'Осмотрите гидронатяжитель ремня и переднюю крышку на запотевание масла.',
                  'Проверьте плавность работы 6-АКПП на холодную и после прогрева.',
                  'Осмотрите 19-дюймовые диски и шины на равномерность износа.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла 0W-20/5W-30 и фильтров', cost: '€180–250', ifIgnored: 'Ускоренный износ колец и цепи', damageCost: '€550+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Иридиевые свечи и замена масла АКПП ATF-FZ', cost: '€420–580', ifIgnored: 'Толчки АКПП и пропуски зажигания', damageCost: '€900+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Приводной ремень, натяжитель и антифриз FL22', cost: '€280–440', ifIgnored: 'Обрыв ремня или перегрев', damageCost: '€1 000–1 800' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Чистка впускных клапанов и повторная замена ATF-FZ', cost: '€520–740', ifIgnored: 'Неровный холостой ход и износ АКПП', damageCost: '€1 400+' },
                  { tier: 'orange', km: '180–220 тыс. км / 11–14 лет', action: 'Сайлентблоки рычагов, тяги и амортизаторы', cost: '€550–920', ifIgnored: 'Износ дорогих 19" шин', damageCost: '€1 200+' },
                  { tier: 'red', km: '220–250+ тыс. км / 14–16 лет', action: 'Помпа, опоры двигателя и ревизия натяжителя цепи', cost: '€550–950', ifIgnored: 'Вибрации или течь антифриза', damageCost: '€2 000–3 000' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.2, badges: { en: ['Smooth 6-AT', 'Early Lock-Up'], de: ['Sanfte 6-AT', 'Frühe Sperre'], ru: ['Плавная 6-АКПП', 'Ранняя блокировка'] } },
          buildQualityRust: { score: 7.4, badges: { en: ['Clean Body Panels', 'Watch Subframe'], de: ['Gute Außenbleche', 'Achsträger prüfen'], ru: ['Стойкий кузов', 'Смотреть подрамник'] } },
          electronicsReliability: { score: 7.5, badges: { en: ['Reliable Core ECU', 'Top-Trim Tech'], de: ['Solide Steuergeräte', 'Viel Ausstattung'], ru: ['Надёжная сеть', 'Богатое оснащение'] } },
          rideNoiseComfort: { score: 7.5, badges: { en: ['Quiet 2015+ Cabin', 'Firm on 19" Alloys'], de: ['Ruhig ab 2015', '19"-Räder straffer'], ru: ['Тихий салон', 'Упруго на 19"'] } },
          interiorQualityFeatures: { score: 8.2, badges: { en: ['Sports-Line Trim', 'HUD + BOSE Audio'], de: ['Meist Sports-Line', 'HUD + BOSE-Sound'], ru: ['Топ-оснащение', 'Проекция + BOSE'] } },
          visibilityManeuverability: { score: 6.3, badges: { en: ['4.80 m Length', 'Standard Camera'], de: ['4,80 m Länge', 'Meist mit Kamera'], ru: ['Длина 4,80 м', 'Камера в базе'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP', 'ALH Matrix LED'], de: ['5★ Euro NCAP', 'ALH Matrix-LED'], ru: ['5★ Euro NCAP', 'Адаптивный LED'] } },
          passengerSpaceErgonomics: { score: 8.1, badges: { en: ['2,750 mm Wheelbase', 'Tall Wagon Roof'], de: ['2.750 mm Radstand', 'Viel Kopffreiheit'], ru: ['База 2 750 мм', 'Высокий потолок'] } },
          interiorBootSpace: { score: 8.5, badges: { en: ['522–1,664 L Boot', 'One-Touch Fold'], de: ['522–1.664 L Raum', 'Einhand-Klappung'], ru: ['522–1 664 л', 'Рычаги сложения'] } },
          payloadTowing: { score: 7.9, badges: { en: ['1,500 kg Braked', '75 kg Roof Rails'], de: ['1.500 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 500 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 7.7, badges: { en: ['7.9s 0–100 km/h', '220 km/h Top'], de: ['7,9s 0–100 km/h', '220 km/h Spitze'], ru: ['7,9с до 100 км/ч', '220 км/ч макс.'] } },
          midRangeTorquePassing: { score: 6.2, badges: { en: ['256 Nm @ 3,250', 'Crisp Kickdown'], de: ['256 Nm @ 3.250', 'Souveräner Kickdown'], ru: ['256 Н·м @ 3 250', 'Уверенный кикдаун'] } },
          handlingAgility: { score: 7.9, badges: { en: ['Benchmark Steering', '19" Grip'], de: ['Präzise Lenkung', '19"-Grip'], ru: ['Эталонный руль', 'Зацеп на 19"'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['~35.8 m 100–0', '4× Discs'], de: ['~35,8 m 100–0', '4× Scheiben'], ru: ['~35,8 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 5.6, badges: { en: ['7.5–8.5 L/100km', '62 L Tank'], de: ['7,5–8,5 L/100km', '62-L-Tank'], ru: ['7,5–8,5 л/100 км', 'Бак 62 л'] } },
          taxInsuranceNorm: { score: 6.7, badges: { en: ['Euro 6 Petrol', '2.5L Tax Tier'], de: ['Euro 6 Benziner', '2.5L-Steuerklasse'], ru: ['Euro 6 бензин', 'Налог за 2.5L'] } },
          maintenanceRepairCosts: {
            score: 8.1,
            badges: { en: ['Chain Timing', '19" Tyre Costs'], de: ['Steuerkette', '19"-Reifen teurer'], ru: ['Цепной ГРМ', 'Дороже 19" шины'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' },
                  action: { en: 'SKYACTIV-Drive ATF-FZ fluid & Iridium spark plugs', de: 'ATF-FZ Automatiköl & Iridium-Zündkerzen', ru: 'Масло АКПП ATF-FZ и иридиевые свечи' },
                  cost: '€420–€580'
                },
                {
                  when: { en: '100,000–120,000 km', de: '100.000–120.000 km', ru: '100–120 тыс. км' },
                  action: { en: 'Serpentine belt, hydraulic tensioner & FL22 coolant', de: 'Keilrippenriemen, Spanner & FL22-Kühlmittel', ru: 'Приводной ремень, гидронатяжитель и антифриз FL22' },
                  cost: '€280–€440'
                }
              ],
              critical: [
                {
                  when: { en: '100,000–150,000 km', de: '100.000–150.000 km', ru: '100–150 тыс. км' },
                  action: { en: 'Hydraulic belt tensioner & timing cover oil seep fix', de: 'Hydraulischen Riemenspanner & Stirndeckel abdichten', ru: 'Замена гидронатяжителя ремня и герметизация крышки' },
                  cost: '€240–€450',
                  risk: { en: 'Belt slip or oil drip onto alternator', de: 'Riemenrutschen oder Ölverlust auf Lichtmaschine', ru: 'Попадание масла на ремень или генератор' },
                  damage: '€850–€1,500'
                },
                {
                  when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' },
                  action: { en: 'Front wishbone bushes & power-folding mirror gears', de: 'Vordere Querlenkerlager & Spiegel-Stellmotoren', ru: 'Сайлентблоки рычагов и механизмы зеркал' },
                  cost: '€340–€620',
                  risk: { en: 'Premature 19" tyre wear or stuck mirrors', de: 'Hoher 19"-Reifenverschleiß oder defekte Spiegel', ru: 'Быстрый износ 19" шин или отказ зеркал' },
                  damage: '€750–€1,150'
                }
              ]
            }
          },
          depreciationResale: { score: 8.5, badges: { en: ['Rare Enthusiast Spec', 'Strong Retention'], de: ['Selten & begehrt', 'Hoher Werterhalt'], ru: ['Редкая версия', 'Высокая ликвидность'] } }
        }
      },

      {
        id: '2.2-skyactiv-d-150',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-at',
            estUsedPrice: '€12,200',
            specOverrides: {
              sprint0100: '9.9 s',
              topSpeed: '202 km/h',
              realWorldFuel: '6.0–6.8 L/100km',
              tankRange: '62 L (~970 km)'
            },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 6.4,
                badges: { en: ['9.9s 0–100 km/h', '202 km/h Top'], de: ['9,9s 0–100 km/h', '202 km/h Spitze'], ru: ['9,9с до 100 км/ч', '202 км/ч макс.'] }
              },
              efficiencyFuel: {
                score: 7.2,
                badges: { en: ['6.0–6.8 L/100km', '62 L Tank'], de: ['6,0–6,8 L/100km', '62-L-Tank'], ru: ['6,0–6,8 л/100 км', 'Бак 62 л'] }
              }
            }
          }
        ],
        buyerFitGroup: 'skyactiv-d',
        dossierGroup: 'gj-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 150,
        drivetrain: 'FWD',
        engineBadge: '2.2L SKYACTIV-D • 150 HP',
        engineSubLabel: {
          en: '2.2L Twin-Turbo Diesel (01/2013–05/2018) • 6-MT / 6-AT • 380 Nm',
          de: '2.2L Biturbo-Diesel (01/2013–05/2018) • 6-Gang / 6-AT • 380 Nm',
          ru: '2.2L Битурбо-дизель (01/2013–05/2018) • 6-МКПП / 6-АКПП • 380 Н·м'
        },
        originalMsrp: { en: '€31,290 New', de: '31.290 € Neu', ru: '€31 290 новый' },
        estUsedPrice: '€11,400',
        perkLabel: { en: '380 Nm Highway Torque • High-Risk Used Diesel', de: '380 Nm Durchzug • Kritisches Gebraucht-Risiko', ru: 'Тяга 380 Н·м • Высокий риск на вторичке' },
        remarkablePositives: {
          en: [
            'Strong 380 Nm twin-turbo torque from 1,800 rpm',
            'Frugal 5.4–6.2 L/100km cruising consumption and 1,070 km range',
            '1,600 kg braked towing capacity for caravans or trailers',
            'Refined, quiet cabin and practical 522 L wagon boot',
            'Low used entry price due to diesel reputation'
          ],
          de: [
            'Kräftige 380 Nm Biturbo-Drehmoment schon ab 1.800/min',
            'Sparsame 5,4–6,2 L/100km auf Langstrecke (ca. 1.070 km)',
            '1.600 kg gebremste Anhängelast für Wohnwagen',
            'Ruhiges 2015+-Cockpit und praktischer 522-L-Kofferraum',
            'Niedriger Gebrauchtwagenpreis durch Diesel-Risiko'
          ],
          ru: [
            'Мощная тяга 380 Н·м уже с 1 800 об/мин',
            'Экономичный расход 5,4–6,2 л/100 км и запас до 1 070 км',
            'Разрешённая масса прицепа 1 600 кг (с тормозами)',
            'Комфортный салон и практичный багажник 522 л',
            'Низкая цена на вторичке из-за репутации мотора'
          ]
        },
        notableNegatives: {
          en: [
            'Exhaust camshaft lobe wear & metal debris risk (€3k–€5k repair)',
            'Leaking copper injector washers clog oil pickup strainer',
            'Severe DPF diesel oil dilution on short commutes',
            'Heavy intake carbon buildup clogs EGR and boost sensors',
            'Weaker resale liquidity than SKYACTIV-G petrol models'
          ],
          de: [
            'Auslassnockenwellen-Einlaufen mit Späne-Risiko (3.000–5.000 €)',
            'Undichte Kupfer-Injektordichtungen verstopfen das Ölsieb',
            'Starke DPF-Ölverdünnung auf Kurzstrecken',
            'Massive Ansaugtrakt-Verkokung setzt AGR & Sensoren zu',
            'Deutlich schwächere Nachfrage als beim SKYACTIV-G-Benziner'
          ],
          ru: [
            'Износ кулачков выпускного распредвала и стружка (€3–5 тыс.)',
            'Прогар медных шайб форсунок забивает маслоприёмник',
            'Сильное разжижение масла соляркой при частых регенерациях DPF',
            'Быстрое закоксовывание впуска, клапана EGR и датчиков наддува',
            'Гораздо слабее спрос на вторичке по сравнению с бензином'
          ]
        },
        specOverrides: {
          engineName: { en: '2.2L SKYACTIV-D (SH-VPTR 150)', de: '2.2L SKYACTIV-D Biturbo-Diesel', ru: '2.2L SKYACTIV-D Битурбо-дизель' },
          forcedInduction: '@twinTurbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,600 kg',
          sprint0100: '9.2 s',
          topSpeed: '209 km/h',
          peakTorque: '380 Nm @ 1,800–2,600 rpm',
          passingPunch: { en: 'Effortless Twin-Turbo Pull', de: 'Souveräner Biturbo-Durchzug', ru: 'Мощная тяга битурбо' },
          realWorldFuel: '5.4–6.2 L/100km',
          tankRange: '62 L (~1,070 km)',
          euroNorm: 'Euro 6 (Pre-AdBlue)',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierHigh',
          valueRetention: '@retModLow',
          resaleDemand: '@demNiche'
        },
        subStats: {
          powertrainDurability: {
            score: 4.3,
            badges: { en: ['Camshaft & Strainer Risk', 'DPF Oil Dilution'], de: ['Nockenwellen-Risiko', 'DPF-Ölverdünnung'], ru: ['Риск распредвала', 'Разжижение масла'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.2L SKYACTIV-D Twin-Turbo Inline-4 (SH-VPTR)', de: '2.2L SKYACTIV-D Biturbo-Diesel (SH-VPTR)', ru: '2.2L рядный 4-цил. битурбо-дизель (SH-VPTR)' } },
                  { k: 'displacement', v: '2,191 cc' },
                  { k: 'output', v: { en: '110 kW (150 HP)', de: '110 kW (150 PS)', ru: '110 кВт (150 л.с.)' } }
                ],
                note: {
                  en: 'Low-compression 14:1 two-stage diesel with strong torque, but notorious for camshaft wear, injector-seal oil coking, and vacuum-pump failure.',
                  de: 'Niedrig verdichteter 14:1-Biturbo-Diesel mit viel Drehmoment, aber bekannt für Nockenwellenschäden, Injektor-Ölkohle und Unterdruckpumpen.',
                  ru: 'Низкокомпрессионный (14:1) битурбо-дизель с отличной тягой, но славится износом распредвала, закоксовкой масла и поломкой вакуумного насоса.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'High Mechanical Risk — Buy Only With Documented Camshaft, Injector-Seal & Intake Clean',
                strengths: [
                  'Refined, quiet diesel idle with 380 Nm twin-turbo pull from low rpm.'
                ],
                watchouts: [
                  '2013–2017 exhaust camshafts wear prematurely, sending metal shavings into turbochargers and vacuum pump.',
                  'Copper injector washers leak combustion soot into engine oil, clogging the sump oil-pickup strainer and starving bearings.',
                  'Frequent DPF regenerations dilute engine oil with diesel; heavy intake manifold soot chokes airflow.'
                ],
                beforeYouBuy: [
                  'Demand invoices proving updated exhaust camshaft, replaced copper injector seals, and cleaned oil pickup.',
                  'Check the dipstick: oil must never sit near or above the "X" dilution mark.',
                  'Listen for vacuum-pump chatter, turbo whine, or poor braking assist on cold start.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Strict 10,000 km Low-SAPS C3 oil changes', cost: '€210–€290', ifIgnored: 'Diesel oil dilution & bearing wear', damageCost: '€1,500+' },
                  { tier: 'orange', km: '45,000–90,000 km / 3–6 yrs', action: 'Preventive copper injector seals & oil-strainer check', cost: '€380–€650', ifIgnored: 'Clogged pickup & oil starvation', damageCost: '€3,500–€5,500' },
                  { tier: 'red', km: '90,000–135,000 km / 6–9 yrs', action: 'Exhaust camshaft/rocker inspection & intake walnut blast', cost: '€750–€2,400', ifIgnored: 'Cam metal debris kills twin turbos', damageCost: '€4,000–€6,000' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: 'DPF professional clean, EGR & clutch/DMF service', cost: '€950–€1,850', ifIgnored: 'Limp mode & DPF crack', damageCost: '€2,200+' },
                  { tier: 'orange', km: '180,000–220,000 km / 11–14 yrs', action: 'Twin-turbo cartridge check, vacuum pump & suspension', cost: '€850–€1,600', ifIgnored: 'Loss of brake assist or boost', damageCost: '€2,500+' },
                  { tier: 'red', km: '220,000–250,000+ km / 14–16 yrs', action: 'Oil pump chain, injectors & timing chain inspection', cost: '€1,100–€2,200', ifIgnored: 'Catastrophic bottom-end failure', damageCost: '€4,500+' }
                ]
              },
              de: {
                headline: 'Hohes Kostenrisiko — nur mit belegter Nockenwellen-, Injektor- und Ansaug-Kur kaufen',
                strengths: [
                  'Sehr ruhiger Diesel-Lauf und souveräne 380 Nm schon ab niedrigen Drehzahlen.'
                ],
                watchouts: [
                  'Auslassnockenwellen (2013–2017) laufen ein und zerstören mit Metallspänen Turbolader und Unterdruckpumpe.',
                  'Undichte Kupfer-Injektordichtungen drücken Ruß ins Öl und verstopfen das Ölsieb bis zum Lagerschaden.',
                  'Häufige DPF-Regenerationen verdünnen das Motoröl; Ansaugbrücke und AGR verkoken stark.'
                ],
                beforeYouBuy: [
                  'Rechnungen über getauschte Nockenwelle, neue Injektor-Kupferdichtungen und gereinigtes Ölsieb verlangen.',
                  'Ölmessstab prüfen: Ölstand darf keinesfalls an der "X"-Markierung stehen (Ölverdünnung).',
                  'Auf Heulen der Biturbo-Lader und harte Bremspedale (Unterdruckpumpe) achten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Strikte 10.000-km-Ölwechsel (ACEA C3)', cost: '210–290 €', ifIgnored: 'Ölverdünnung & Lagerschaden', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '45.000–90.000 km / 3–6 J.', action: 'Injektor-Kupferdichtungen & Ölsieb vorsorglich prüfen', cost: '380–650 €', ifIgnored: 'Ölmangel durch verstopftes Sieb', damageCost: '3.500–5.500 €' },
                  { tier: 'red', km: '90.000–135.000 km / 6–9 J.', action: 'Auslassnockenwelle prüfen & Ansaugbrücke reinigen', cost: '750–2.400 €', ifIgnored: 'Späne zerstören Biturbo & Pumpe', damageCost: '4.000–6.000 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'DPF-Reinigung, AGR & Kupplung/ZMS', cost: '950–1.850 €', ifIgnored: 'Notlauf & DPF-Schaden', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '180.000–220.000 km / 11–14 J.', action: 'Turbolader-Prüfung, Unterdruckpumpe & Fahrwerk', cost: '850–1.600 €', ifIgnored: 'Ausfall Bremskraftverstärker / Ladedruck', damageCost: '2.500 €+' },
                  { tier: 'red', km: '220.000–250.000+ km / 14–16 J.', action: 'Ölpumpenkette, Injektoren & Steuerkette', cost: '1.100–2.200 €', ifIgnored: 'Kapitaler Motorschaden', damageCost: '4.500 €+' }
                ]
              },
              ru: {
                headline: 'Высокий риск — покупать только с историей замены шайб, вала и чистки впуска',
                strengths: [
                  'Тихий ход для дизеля и мощный подхват 380 Н·м с самых низких оборотов.'
                ],
                watchouts: [
                  'Выпускной распредвал (2013–2017) крошится и отправляет стружку в турбины и вакуумный насос.',
                  'Прогар медных шайб форсунок закоксовывает масло и забивает сетку маслоприёмника.',
                  'Частые регенерации DPF разжижают масло соляркой; впускной коллектор сильно зарастает сажей.'
                ],
                beforeYouBuy: [
                  'Требуйте заказ-наряды на замену распредвала, медных шайб форсунок и чистку маслоприёмника.',
                  'Проверьте щуп: уровень масла не должен приближаться к метке «X».',
                  'Проверьте отсутствие воя турбин и тугой педали тормоза (вакуумный насос).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Строгая замена масла ACEA C3 каждые 10 тыс. км', cost: '€210–290', ifIgnored: 'Разжижение масла и износ вкладышей', damageCost: '€1 500+' },
                  { tier: 'orange', km: '45–90 тыс. км / 3–6 лет', action: 'Профилактика медных шайб форсунок и маслоприёмника', cost: '€380–650', ifIgnored: 'Масляное голодание мотора', damageCost: '€3 500–5 500' },
                  { tier: 'red', km: '90–135 тыс. км / 6–9 лет', action: 'Ревизия выпускного распредвала и чистка впуска', cost: '€750–2 400', ifIgnored: 'Стружка убивает обе турбины', damageCost: '€4 000–6 000' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Промывка DPF, EGR и замена сцепления/ДММ', cost: '€950–1 850', ifIgnored: 'Аварийный режим и пробуксовка', damageCost: '€2 200+' },
                  { tier: 'orange', km: '180–220 тыс. км / 11–14 лет', action: 'Проверка картриджей турбин, вакуумного насоса и подвески', cost: '€850–1 600', ifIgnored: 'Потеря наддува или вакуума тормозов', damageCost: '€2 500+' },
                  { tier: 'red', km: '220–250+ тыс. км / 14–16 лет', action: 'Цепь маслонасоса, форсунки и цепь ГРМ', cost: '€1 100–2 200', ifIgnored: 'Капитальный ремонт двигателя', damageCost: '€4 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.7, badges: { en: ['6-MT + DMF', '380 Nm Clutch Load'], de: ['6-Gang + ZMS', '380 Nm Belastung'], ru: ['6-МКПП + ДММ', 'Нагрузка 380 Н·м'] } },
          buildQualityRust: { score: 7.4, badges: { en: ['Clean Body Panels', 'Watch Subframe'], de: ['Gute Außenbleche', 'Achsträger prüfen'], ru: ['Стойкий кузов', 'Смотреть подрамник'] } },
          electronicsReliability: { score: 7.1, badges: { en: ['Exhaust Sensors', 'Watch EFB Battery'], de: ['Abgassensorik', 'EFB-Akku prüfen'], ru: ['Датчики выхлопа', 'Следить за АКБ'] } },
          rideNoiseComfort: { score: 7.5, badges: { en: ['Refined Highway', 'Quiet @ 130 km/h'], de: ['Ruhiger Gleiter', 'Leise bei 130 km/h'], ru: ['Тихая трасса', 'Мягкий ход'] } },
          interiorQualityFeatures: { score: 7.8, badges: { en: ['Rotary HMI + Dials', '2015+ Soft Dash'], de: ['Drehregler + Tasten', 'Edler ab 2015'], ru: ['Шайба + кнопки', 'Качественный салон'] } },
          visibilityManeuverability: { score: 6.3, badges: { en: ['4.80 m Length', '11.2 m Turning'], de: ['4,80 m Länge', '11,2 m Wendekreis'], ru: ['Длина 4,80 м', 'Разворот 11,2 м'] } },
          safetyProtection: { score: 7.8, badges: { en: ['5★ Euro NCAP', 'City AEB'], de: ['5★ Euro NCAP', 'City-Notbrems'], ru: ['5★ Euro NCAP', 'Автоторможение'] } },
          passengerSpaceErgonomics: { score: 8.1, badges: { en: ['2,750 mm Wheelbase', 'Tall Wagon Roof'], de: ['2.750 mm Radstand', 'Viel Kopffreiheit'], ru: ['База 2 750 мм', 'Высокий потолок'] } },
          interiorBootSpace: { score: 8.5, badges: { en: ['522–1,664 L Boot', 'One-Touch Fold'], de: ['522–1.664 L Raum', 'Einhand-Klappung'], ru: ['522–1 664 л', 'Рычаги сложения'] } },
          payloadTowing: { score: 8.1, badges: { en: ['1,600 kg Braked', '75 kg Roof Rails'], de: ['1.600 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 600 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 6.7, badges: { en: ['9.2s 0–100 km/h', '209 km/h Top'], de: ['9,2s 0–100 km/h', '209 km/h Spitze'], ru: ['9,2с до 100 км/ч', '209 км/ч макс.'] } },
          midRangeTorquePassing: { score: 8.9, badges: { en: ['380 Nm @ 1,800', 'Strong Highway Pull'], de: ['380 Nm @ 1.800', 'Starker Durchzug'], ru: ['380 Н·м @ 1 800', 'Мощный подхват'] } },
          handlingAgility: { score: 7.8, badges: { en: ['Benchmark Steering', 'Heavier Nose'], de: ['Präzise Lenkung', 'Schwerere Front'], ru: ['Точный руль', 'Тяжелее передок'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['~35.8 m 100–0', '4× Discs'], de: ['~35,8 m 100–0', '4× Scheiben'], ru: ['~35,8 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 7.8, badges: { en: ['5.4–6.2 L/100km', '1,070 km Range'], de: ['5,4–6,2 L/100km', '1.070 km Reichw.'], ru: ['5,4–6,2 л/100 км', 'Запас 1 070 км'] } },
          taxInsuranceNorm: { score: 6.1, badges: { en: ['Euro 6 (No AdBlue)', 'Higher Diesel Tax'], de: ['Euro 6 (ohne AdBlue)', 'Höhere Diesel-Steuer'], ru: ['Euro 6 без AdBlue', 'Дизельный налог'] } },
          maintenanceRepairCosts: {
            score: 4.9,
            badges: { en: ['Cam/Injector Risk', 'Expensive DPF/Turbo'], de: ['Nocken-/Injektor-Risiko', 'Teure Reparaturen'], ru: ['Риск вала и шайб', 'Дорогой ремонт'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '10,000 km / 1 yr', de: '10.000 km / 1 Jahr', ru: '10 000 км / 1 год' },
                  action: { en: 'Strict ACEA C3 0W-30/5W-30 oil change to fight DPF dilution', de: 'Strikter ACEA-C3-Ölwechsel wegen DPF-Ölverdünnung', ru: 'Строгая замена масла ACEA C3 из-за разжижения DPF' },
                  cost: '€210–€290'
                },
                {
                  when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' },
                  action: { en: 'Preventive copper injector seals & intake carbon clean', de: 'Injektor-Kupferdichtungen & Ansaugtrakt reinigen', ru: 'Замена медных шайб форсунок и чистка впуска' },
                  cost: '€480–€820'
                }
              ],
              critical: [
                {
                  when: { en: '80,000–140,000 km', de: '80.000–140.000 km', ru: '80–140 тыс. км' },
                  action: { en: 'Exhaust camshaft & rocker-arm replacement (pre-2018)', de: 'Auslassnockenwelle & Kipphebel ersetzen (vor 2018)', ru: 'Замена выпускного распредвала и рокеров (до 2018)' },
                  cost: '€1,400–€2,400',
                  risk: { en: 'Metal shavings destroy twin-turbo & vacuum pump', de: 'Metallspäne zerstören Biturbo & Unterdruckpumpe', ru: 'Стружка выводит из строя битурбо и вакуумный насос' },
                  damage: '€4,000–€6,000'
                },
                {
                  when: { en: '70,000–130,000 km', de: '70.000–130.000 km', ru: '70–130 тыс. км' },
                  action: { en: 'Clogged oil-pickup strainer & sump clean', de: 'Verstopftes Ölsieb in der Ölwanne reinigen', ru: 'Чистка забитого маслоприёмника в поддоне' },
                  cost: '€320–€520',
                  risk: { en: 'Low oil pressure and seized crankshaft bearings', de: 'Öldruckverlust und Kurbelwellen-Lagerschaden', ru: 'Масляное голодание и проворот вкладышей' },
                  damage: '€3,500–€5,500'
                }
              ]
            }
          },
          depreciationResale: { score: 5.1, badges: { en: ['Cautious Buyers', 'Steep Depreciation'], de: ['Skeptische Käufer', 'Stärkerer Wertverlust'], ru: ['Осторожный спрос', 'Быстрое падение цены'] } }
        }
      },

      {
        id: '2.2-skyactiv-d-175',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-at',
            estUsedPrice: '€13,600',
            specOverrides: {
              sprint0100: '8.6 s',
              topSpeed: '215 km/h',
              realWorldFuel: '6.3–7.1 L/100km',
              tankRange: '62 L (~925 km)'
            },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 7.2,
                badges: { en: ['8.6s 0–100 km/h', '215 km/h Top'], de: ['8,6s 0–100 km/h', '215 km/h Spitze'], ru: ['8,6с до 100 км/ч', '215 км/ч макс.'] }
              },
              efficiencyFuel: {
                score: 6.9,
                badges: { en: ['6.3–7.1 L/100km', '62 L Tank'], de: ['6,3–7,1 L/100km', '62-L-Tank'], ru: ['6,3–7,1 л/100 км', 'Бак 62 л'] }
              }
            }
          }
        ],
        buyerFitGroup: 'skyactiv-d',
        dossierGroup: 'gj-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 175,
        drivetrain: 'FWD',
        engineBadge: '2.2L SKYACTIV-D • 175 HP',
        engineSubLabel: {
          en: '2.2L Twin-Turbo Diesel (01/2013–05/2018) • 6-MT / 6-AT • 420 Nm',
          de: '2.2L Biturbo-Diesel (01/2013–05/2018) • 6-Gang / 6-AT • 420 Nm',
          ru: '2.2L Битурбо-дизель (01/2013–05/2018) • 6-МКПП / 6-АКПП • 420 Н·м'
        },
        originalMsrp: { en: '€35,890 New', de: '35.890 € Neu', ru: '€35 890 новый' },
        estUsedPrice: '€12,800',
        perkLabel: { en: '420 Nm Autobahn Pull • Severe Cam/DPF Risk', de: '420 Nm Schub • Hohes Motor-Risiko', ru: 'Тяга 420 Н·м • Высокий риск ремонта' },
        remarkablePositives: {
          en: [
            'Mighty 420 Nm torque and brisk 8.0s 0–100 km/h sprint',
            'Top Sports-Line trim common with HUD, BOSE, and LED',
            '1,600 kg braked towing capacity and long-trip comfort',
            '522 L wagon boot with one-touch folding seats',
            'Heavily discounted used prices vs 2.5L petrol rivals'
          ],
          de: [
            'Mächtige 420 Nm Drehmoment und flotte 8,0 s auf 100 km/h',
            'Häufig als volle Sports-Line mit HUD, BOSE & LED-Licht',
            '1.600 kg Anhängelast und entspannter Autobahn-Komfort',
            '522-L-Kofferraum mit praktischer Einhand-Klappung',
            'Günstig gebraucht zu haben im Vergleich zum 2.5L-Benziner'
          ],
          ru: [
            'Впечатляющие 420 Н·м и уверенный разгон 8,0 с до 100 км/ч',
            'Часто в топ-комплектации с проекцией, BOSE и LED-фарами',
            'Буксировка до 1 600 кг и высокая плавность на трассе',
            'Багажник 522 л со складыванием одним касанием',
            'Заметно дешевле на вторичке, чем бензиновый 2.5L'
          ]
        },
        notableNegatives: {
          en: [
            'Same severe camshaft, injector-seal, and strainer failure risks',
            'Higher thermal load accelerates intake carbon and head-gasket stress',
            '420 Nm stresses manual DMF/clutch and front tyres',
            '5.7–6.5 L/100km mixed consumption sits closer to petrol than expected',
            'Difficult resale without expensive documented engine rebuilds'
          ],
          de: [
            'Gleiche teure Risiken bei Nockenwelle, Injektor-Sitzen & Ölsieb',
            'Höhere Thermik belastet Ansaugtrakt und Zylinderkopfdichtung',
            '420 Nm fordern Kupplung/ZMS und Vorderreifen stark',
            '5,7–6,5 L/100km Praxisverbrauch höher als bei 150-PS-Modellen',
            'Schwieriger Weiterverkauf ohne belegte Motor-Überholung'
          ],
          ru: [
            'Те же серьёзные риски по распредвалу, шайбам и маслоприёмнику',
            'Высокая теплонагруженность ускоряет нагар и риск прокладки ГБЦ',
            'Момент 420 Н·м быстрее изнашивает маховик и передние шины',
            'Реальный расход 5,7–6,5 л/100 км выше, чем у версии 150 л.с.',
            'Сложная перепродажа без чеков о проведённой профилактике'
          ]
        },
        specOverrides: {
          engineName: { en: '2.2L SKYACTIV-D (SH-VPTR 175)', de: '2.2L SKYACTIV-D Biturbo-Diesel (175 PS)', ru: '2.2L SKYACTIV-D Битурбо (175 л.с.)' },
          forcedInduction: '@twinTurbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,600 kg',
          sprint0100: '8.0 s',
          topSpeed: '221 km/h',
          peakTorque: '420 Nm @ 2,000 rpm',
          passingPunch: { en: 'Effortless Autobahn Surge', de: 'Brachialer Autobahn-Durchzug', ru: 'Ураганная тяга на трассе' },
          realWorldFuel: '5.7–6.5 L/100km',
          tankRange: '62 L (~1,015 km)',
          euroNorm: 'Euro 6 (Pre-AdBlue)',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierHigh',
          valueRetention: '@retModLow',
          resaleDemand: '@demNiche'
        },
        subStats: {
          powertrainDurability: {
            score: 4.1,
            badges: { en: ['Camshaft & Strainer Risk', 'High Thermal Load'], de: ['Nockenwellen-Risiko', 'Hohe Thermik'], ru: ['Риск распредвала', 'Высокая нагрузка'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.2L SKYACTIV-D High-Output Twin-Turbo (SH-VPTR)', de: '2.2L SKYACTIV-D Biturbo-Diesel (SH-VPTR 175 PS)', ru: '2.2L рядный 4-цил. битурбо-дизель (175 л.с.)' } },
                  { k: 'displacement', v: '2,191 cc' },
                  { k: 'output', v: { en: '129 kW (175 HP)', de: '129 kW (175 PS)', ru: '129 кВт (175 л.с.)' } }
                ],
                note: {
                  en: 'Higher-boost 175 HP tune shares the 150 HP block’s camshaft, injector-seal, and oil-dilution vulnerabilities with added thermal load.',
                  de: 'Leistungsstärkere 175-PS-Version mit denselben Nockenwellen-, Injektor- und Ölverdünnungs-Risiken bei höherer Thermik.',
                  ru: 'Форсированная версия на 175 л.с. сохраняет все риски по распредвалу, шайбам и разжижению масла при более высокой температуре.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Fastest Diesel, Highest Risk — Mandatory Cam, Seal & Coolant-Pressure Check',
                strengths: [
                  'Effortless 420 Nm overtaking punch and 221 km/h autobahn cruising pace.'
                ],
                watchouts: [
                  'Identical 2013–2017 exhaust camshaft wear and leaking copper injector-seal oil-strainer clogging.',
                  'Higher 175 HP boost temperatures also increase head-gasket and coolant-overflow risk at high mileage.'
                ],
                beforeYouBuy: [
                  'Require receipts for updated camshaft, copper injector washers, and cleaned oil pickup.',
                  'Check coolant expansion tank for pressurized bubbles or soot residue under load.',
                  'Verify oil level on dipstick is well below the "X" diesel-dilution mark.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Strict 10,000 km Low-SAPS C3 oil changes', cost: '€210–€290', ifIgnored: 'Diesel oil dilution & bearing wear', damageCost: '€1,500+' },
                  { tier: 'orange', km: '45,000–90,000 km / 3–6 yrs', action: 'Preventive copper injector seals & oil-strainer check', cost: '€380–€650', ifIgnored: 'Clogged pickup & oil starvation', damageCost: '€3,500–€5,500' },
                  { tier: 'red', km: '90,000–135,000 km / 6–9 yrs', action: 'Exhaust camshaft inspection & intake carbon clean', cost: '€750–€2,400', ifIgnored: 'Metal debris kills twin turbos', damageCost: '€4,000–€6,000' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: 'DPF clean, EGR & heavy-duty clutch/DMF refresh', cost: '€1,100–€2,000', ifIgnored: 'Limp mode or DMF rattle', damageCost: '€2,400+' },
                  { tier: 'red', km: '180,000–220,000 km / 11–14 yrs', action: 'Coolant/head-gasket pressure test, turbos & vacuum pump', cost: '€1,200–€2,400', ifIgnored: 'Overheating or brake-assist loss', damageCost: '€3,500+' },
                  { tier: 'red', km: '220,000–250,000+ km / 14–16 yrs', action: 'Full timing, oil-pump chain & injector overhaul', cost: '€1,300–€2,500', ifIgnored: 'Catastrophic engine failure', damageCost: '€4,800+' }
                ]
              },
              de: {
                headline: 'Starker Durchzug, höchstes Risiko — Nockenwelle, Injektoren & Kühlsystem prüfen',
                strengths: [
                  'Souveräne 420 Nm Schubkraft und entspannte 221 km/h Spitze.'
                ],
                watchouts: [
                  'Identische Schwachstellen bei Nockenwelle, Kupfer-Injektordichtungen und verstopftem Ölsieb.',
                  'Höhere thermische Last belastet zusätzlich Zylinderkopfdichtung und Kühlsystem.'
                ],
                beforeYouBuy: [
                  'Belege für Nockenwellen-Tausch, neue Injektordichtungen und Ölsieb-Reinigung einfordern.',
                  'Kühlmittelausgleichsbehälter auf Überdruck-Spuren oder Abgasgeruch prüfen.',
                  'Ölstand am Messstab kontrollieren (darf nicht an der "X"-Markierung stehen).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Strikte 10.000-km-Ölwechsel (ACEA C3)', cost: '210–290 €', ifIgnored: 'Ölverdünnung & Lagerschaden', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '45.000–90.000 km / 3–6 J.', action: 'Injektor-Kupferdichtungen & Ölsieb vorsorglich prüfen', cost: '380–650 €', ifIgnored: 'Ölmangel durch verstopftes Sieb', damageCost: '3.500–5.500 €' },
                  { tier: 'red', km: '90.000–135.000 km / 6–9 J.', action: 'Auslassnockenwelle prüfen & Ansaugbrücke reinigen', cost: '750–2.400 €', ifIgnored: 'Späne zerstören Biturbo & Pumpe', damageCost: '4.000–6.000 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'DPF-Reinigung, AGR & Kupplung/ZMS', cost: '1.100–2.000 €', ifIgnored: 'Notlauf oder ZMS-Schaden', damageCost: '2.400 €+' },
                  { tier: 'red', km: '180.000–220.000 km / 11–14 J.', action: 'Kühlsystem-/ZKD-Prüfung, Lader & Unterdruckpumpe', cost: '1.200–2.400 €', ifIgnored: 'Überhitzung oder Bremskraftverlust', damageCost: '3.500 €+' },
                  { tier: 'red', km: '220.000–250.000+ km / 14–16 J.', action: 'Steuerkette, Ölpumpenkette & Injektoren', cost: '1.300–2.500 €', ifIgnored: 'Kapitaler Motorschaden', damageCost: '4.800 €+' }
                ]
              },
              ru: {
                headline: 'Быстрый, но самый рискованный дизель — проверяйте вал, шайбы и ГБЦ',
                strengths: [
                  'Мощный крутящий момент 420 Н·м и уверенный ход до 221 км/ч.'
                ],
                watchouts: [
                  'Те же проблемы с распредвалом, медными шайбами форсунок и маслоприёмником.',
                  'Высокая нагрузка 175 л.с. повышает риск пробоя прокладки ГБЦ на пробеге.'
                ],
                beforeYouBuy: [
                  'Проверьте документы о замене распредвала, медных шайб и чистке маслоприёмника.',
                  'Осмотрите расширительный бачок антифриза на следы выброса газов.',
                  'Убедитесь, что уровень масла ниже отметки «X» на щупе.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Строгая замена масла ACEA C3 каждые 10 тыс. км', cost: '€210–290', ifIgnored: 'Разжижение масла и износ вкладышей', damageCost: '€1 500+' },
                  { tier: 'orange', km: '45–90 тыс. км / 3–6 лет', action: 'Профилактика медных шайб форсунок и маслоприёмника', cost: '€380–650', ifIgnored: 'Масляное голодание мотора', damageCost: '€3 500–5 500' },
                  { tier: 'red', km: '90–135 тыс. км / 6–9 лет', action: 'Ревизия выпускного распредвала и чистка впуска', cost: '€750–2 400', ifIgnored: 'Стружка убивает обе турбины', damageCost: '€4 000–6 000' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Промывка DPF, EGR и замена сцепления/ДММ', cost: '€1 100–2 000', ifIgnored: 'Аварийный режим или стук ДММ', damageCost: '€2 400+' },
                  { tier: 'red', km: '180–220 тыс. км / 11–14 лет', action: 'Проверка ГБЦ, картриджей турбин и вакуумного насоса', cost: '€1 200–2 400', ifIgnored: 'Перегрев или отказ вакуума тормозов', damageCost: '€3 500+' },
                  { tier: 'red', km: '220–250+ тыс. км / 14–16 лет', action: 'Цепи ГРМ/маслонасоса и ревизия форсунок', cost: '€1 300–2 500', ifIgnored: 'Капитальный ремонт двигателя', damageCost: '€4 800+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.6, badges: { en: ['6-MT + DMF', '420 Nm Clutch Load'], de: ['6-Gang + ZMS', '420 Nm Belastung'], ru: ['6-МКПП + ДММ', 'Нагрузка 420 Н·м'] } },
          buildQualityRust: { score: 7.4, badges: { en: ['Clean Body Panels', 'Watch Subframe'], de: ['Gute Außenbleche', 'Achsträger prüfen'], ru: ['Стойкий кузов', 'Смотреть подрамник'] } },
          electronicsReliability: { score: 7.1, badges: { en: ['Exhaust Sensors', 'Watch EFB Battery'], de: ['Abgassensorik', 'EFB-Akku prüfen'], ru: ['Датчики выхлопа', 'Следить за АКБ'] } },
          rideNoiseComfort: { score: 7.4, badges: { en: ['Refined Highway', 'Firm on 19" Alloys'], de: ['Ruhiger Gleiter', '19"-Räder straffer'], ru: ['Тихая трасса', 'Упруго на 19"'] } },
          interiorQualityFeatures: { score: 8.1, badges: { en: ['Sports-Line Trim', 'HUD + BOSE Audio'], de: ['Meist Sports-Line', 'HUD + BOSE-Sound'], ru: ['Топ-оснащение', 'Проекция + BOSE'] } },
          visibilityManeuverability: { score: 6.3, badges: { en: ['4.80 m Length', 'Standard Camera'], de: ['4,80 m Länge', 'Meist mit Kamera'], ru: ['Длина 4,80 м', 'Камера в базе'] } },
          safetyProtection: { score: 7.9, badges: { en: ['5★ Euro NCAP', 'ALH Matrix LED'], de: ['5★ Euro NCAP', 'ALH Matrix-LED'], ru: ['5★ Euro NCAP', 'Адаптивный LED'] } },
          passengerSpaceErgonomics: { score: 8.1, badges: { en: ['2,750 mm Wheelbase', 'Tall Wagon Roof'], de: ['2.750 mm Radstand', 'Viel Kopffreiheit'], ru: ['База 2 750 мм', 'Высокий потолок'] } },
          interiorBootSpace: { score: 8.5, badges: { en: ['522–1,664 L Boot', 'One-Touch Fold'], de: ['522–1.664 L Raum', 'Einhand-Klappung'], ru: ['522–1 664 л', 'Рычаги сложения'] } },
          payloadTowing: { score: 8.1, badges: { en: ['1,600 kg Braked', '75 kg Roof Rails'], de: ['1.600 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 600 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 7.7, badges: { en: ['8.0s 0–100 km/h', '221 km/h Top'], de: ['8,0s 0–100 km/h', '221 km/h Spitze'], ru: ['8,0с до 100 км/ч', '221 км/ч макс.'] } },
          midRangeTorquePassing: { score: 9.5, badges: { en: ['420 Nm @ 2,000', 'Effortless Surge'], de: ['420 Nm @ 2.000', 'Souveräner Schub'], ru: ['420 Н·м @ 2 000', 'Мощнейшая тяга'] } },
          handlingAgility: { score: 7.8, badges: { en: ['Benchmark Steering', 'Heavier Nose'], de: ['Präzise Lenkung', 'Schwerere Front'], ru: ['Точный руль', 'Тяжелее передок'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['~35.8 m 100–0', '4× Discs'], de: ['~35,8 m 100–0', '4× Scheiben'], ru: ['~35,8 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 7.5, badges: { en: ['5.7–6.5 L/100km', '1,015 km Range'], de: ['5,7–6,5 L/100km', '1.015 km Reichw.'], ru: ['5,7–6,5 л/100 км', 'Запас 1 015 км'] } },
          taxInsuranceNorm: { score: 6.0, badges: { en: ['Euro 6 (No AdBlue)', 'Higher Diesel Tax'], de: ['Euro 6 (ohne AdBlue)', 'Höhere Diesel-Steuer'], ru: ['Euro 6 без AdBlue', 'Дизельный налог'] } },
          maintenanceRepairCosts: {
            score: 4.7,
            badges: { en: ['Cam/Injector Risk', 'High DPF/Gasket Cost'], de: ['Nocken-/Injektor-Risiko', 'Hohe Reparaturkosten'], ru: ['Риск вала и ГБЦ', 'Дорогой ремонт'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '10,000 km / 1 yr', de: '10.000 km / 1 Jahr', ru: '10 000 км / 1 год' },
                  action: { en: 'Strict ACEA C3 0W-30/5W-30 oil change to fight DPF dilution', de: 'Strikter ACEA-C3-Ölwechsel wegen DPF-Ölverdünnung', ru: 'Строгая замена масла ACEA C3 из-за разжижения DPF' },
                  cost: '€210–€290'
                },
                {
                  when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' },
                  action: { en: 'Preventive copper injector seals & intake carbon clean', de: 'Injektor-Kupferdichtungen & Ansaugtrakt reinigen', ru: 'Замена медных шайб форсунок и чистка впуска' },
                  cost: '€480–€820'
                }
              ],
              critical: [
                {
                  when: { en: '80,000–140,000 km', de: '80.000–140.000 km', ru: '80–140 тыс. км' },
                  action: { en: 'Exhaust camshaft & rocker-arm replacement (pre-2018)', de: 'Auslassnockenwelle & Kipphebel ersetzen (vor 2018)', ru: 'Замена выпускного распредвала и рокеров (до 2018)' },
                  cost: '€1,400–€2,400',
                  risk: { en: 'Metal shavings destroy twin-turbo & vacuum pump', de: 'Metallspäne zerstören Biturbo & Unterdruckpumpe', ru: 'Стружка выводит из строя битурбо и вакуумный насос' },
                  damage: '€4,000–€6,000'
                },
                {
                  when: { en: '140,000–200,000 km', de: '140.000–200.000 km', ru: '140–200 тыс. км' },
                  action: { en: 'Head-gasket / coolant-pressure & oil-strainer overhaul', de: 'Zylinderkopfdichtung, Kühlsystem & Ölsieb prüfen', ru: 'Ревизия прокладки ГБЦ и чистка маслоприёмника' },
                  cost: '€1,100–€1,900',
                  risk: { en: 'Coolant loss or seized crankshaft bearings', de: 'Kühlmittelverlust oder Lagerschaden', ru: 'Выброс антифриза или проворот вкладышей' },
                  damage: '€3,800–€5,800'
                }
              ]
            }
          },
          depreciationResale: { score: 5.0, badges: { en: ['Cautious Buyers', 'Steep Depreciation'], de: ['Skeptische Käufer', 'Stärkerer Wertverlust'], ru: ['Осторожный спрос', 'Быстрое падение цены'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Soul Red Metallic', code: '41V', hex: '#a31724', glow: 'rgba(163, 23, 36, 0.24)', isDefault: true },
    { name: 'Snowflake White Pearl', code: '25D', hex: '#eff2f5', glow: 'rgba(239, 242, 245, 0.16)' },
    { name: 'Sonic Silver Metallic', code: '45P', hex: '#c2c8cf', glow: 'rgba(194, 200, 207, 0.16)' },
    { name: 'Titanium Flash Mica', code: '42S', hex: '#635d58', glow: 'rgba(99, 93, 88, 0.18)' },
    { name: 'Meteor Grey Mica', code: '42A', hex: '#52575e', glow: 'rgba(82, 87, 94, 0.18)' },
    { name: 'Deep Crystal Blue Mica', code: '42M', hex: '#1c2f4f', glow: 'rgba(28, 47, 79, 0.22)' },
    { name: 'Blue Reflex Mica', code: '42B', hex: '#526f8a', glow: 'rgba(82, 111, 138, 0.18)' },
    { name: 'Jet Black Mica', code: '41W', hex: '#14171c', glow: 'rgba(65, 76, 92, 0.18)' }
  ],
  engineDates: {
    '2.0-skyactiv-g-145': '01/2013–12/2023',
    '2.0-skyactiv-g-165': '01/2013–12/2023',
    '2.5-skyactiv-g-192': '01/2013–12/2023',
    '2.2-skyactiv-d-150': '01/2013–05/2018',
    '2.2-skyactiv-d-175': '01/2013–05/2018'
  },
  inDepth: {
    defaultEngineId: '2.0-skyactiv-g-165',
    defaultGroupKey: 'skyactiv-g',
    verdict: {
      en: 'A standout **driver’s estate** that pairs KODO design with **benchmark steering feel** and proven naturally aspirated petrol reliability. The **2015 first facelift** transformed the cabin with a stitched soft-touch dash, MZD Connect rotary dial, electronic parking brake, and notably quieter motorway insulation.\n\nWhile its sleek tailgate trades roughly **80–130 liters** of boxy boot space against a Passat or Superb, one-touch folding seats make daily loading effortless. Skip the trouble-prone pre-2018 **2.2 SKYACTIV-D** diesels and buy a **2.0 SKYACTIV-G (165 HP)** or **2.5 SKYACTIV-G** for long-term peace of mind.',
      de: 'Ein herausragender **Fahrer-Kombi**, der schickes KODO-Design mit **klassenbester Lenkpräzision** und extrem langlebigen Saugbenzinern verbindet. Besonders das **erste Facelift ab 2015** wertet das Cockpit mit Soft-Touch-Armaturenbrett, MZD-Connect-Drehsteller, elektrischer Parkbremse und besserer Geräuschdämmung spürbar auf.\n\nZwar kostet das schräge Heck rund **80–130 Liter** gegen einen Passat Variant oder Superb, doch die Einhand-Klappung überzeugt im Alltag. Meide den anfälligen **2.2 SKYACTIV-D** (vor 2018) und greife zum **2.0 SKYACTIV-G (165 PS)** oder **2.5 SKYACTIV-G** für sorgenfreie Kilometer.',
      ru: 'Яркий **драйверский универсал**, сочетающий дизайн KODO с **эталонной управляемостью** и надёжными атмосферными бензиновыми моторами. **Первый рестайлинг 2015 года** серьёзно преобразил салон: мягкая панель, экран MZD Connect с шайбой, электроручник и улучшенная шумоизоляция.\n\nПокатая корма уступает **~80–130 литров** квадратным лидерам вроде Passat и Superb, но рычаги быстрого складывания делают погрузку очень удобной. Избегайте проблемных дизелей **2.2 SKYACTIV-D** до 2018 года и выбирайте **2.0 SKYACTIV-G (165 л.с.)** или **2.5 SKYACTIV-G**.'
    },
    engineCosts: {
      '2.0-skyactiv-g-145': { group: 'skyactiv-g', avgFuelL100: 6.6, fuelPrice: 1.72, tax: 130, ins: 610, service: 270 },
      '2.0-skyactiv-g-165': { group: 'skyactiv-g', avgFuelL100: 6.8, fuelPrice: 1.72, tax: 140, ins: 630, service: 275 },
      '2.5-skyactiv-g-192': { group: 'skyactiv-g', avgFuelL100: 8.0, fuelPrice: 1.72, tax: 185, ins: 720, service: 310 },
      '2.2-skyactiv-d-150': { group: 'skyactiv-d', avgFuelL100: 5.8, fuelPrice: 1.66, tax: 275, ins: 690, service: 440 },
      '2.2-skyactiv-d-175': { group: 'skyactiv-d', avgFuelL100: 6.1, fuelPrice: 1.66, tax: 295, ins: 730, service: 460 }
    },
    groups: {
      'skyactiv-g': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Solid Mid-Upper Tier', note: 'Strong engine/driveline reliability; check rear bushes & discs at 7+ yrs.' },
            { source: 'ADAC Pannenstatistik', value: 'Low Breakdowns', note: 'Chain-driven NA petrols rarely suffer roadside mechanical failures.' },
            { source: 'Owner Survey', value: '95.2% Petrol Score', note: 'Very high satisfaction on 2.0L and 2.5L SKYACTIV-G models.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solides Mittelfeld+', note: 'Starke Antriebswerte; bei älteren Wagen Buchsen & Bremsscheiben prüfen.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr wenige Pannen', note: 'Saugbenziner mit Steuerkette bleiben extrem selten liegen.' },
            { source: 'Käufer-Feedback', value: '95,2 % Benziner-Quote', note: 'Sehr hohe Zufriedenheit bei 2.0L und 2.5L SKYACTIV-G.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Выше среднего', note: 'Надёжные моторы; к 7+ годам проверяйте сайлентблоки и задние диски.' },
            { source: 'ADAC Pannenstatistik', value: 'Редкие отказы', note: 'Цепные атмосферники крайне редко ломаются в дороге.' },
            { source: 'Опрос владельцев', value: '95,2% (бензин)', note: 'Высочайшая оценка надёжности у владельцев 2.0L и 2.5L.' }
          ]
        },
        extendedChecks: {
          en: [
            'Verify 2015+ first-facelift interior (floating 7" MZD Connect screen & electric parking brake).',
            'Inspect rear subframe and brake-line clips for winter road-salt corrosion.',
            'Test both power-folding door mirrors and check MZD screen for ghost touch.'
          ],
          de: [
            'Auf das 2015er Facelift-Cockpit achten (freistehendes 7"-Display & elektrische Parkbremse).',
            'Hinterachsträger und Bremsleitungen auf Streusalz-Rost prüfen.',
            'Beide anklappbaren Außenspiegel sowie MZD-Touchscreen auf Fehler testen.'
          ],
          ru: [
            'Убедитесь, что перед вами рестайлинг 2015+ (экран MZD Connect 7" и электроручник).',
            'Осмотрите задний подрамник и тормозные трубки на коррозию от реагентов.',
            'Проверьте электроскладывание зеркал и отсутствие фантомных нажатий экрана.'
          ]
        },
        savingsNote: {
          en: 'No turbocharger, no DPF, and no dual-mass flywheel keep long-term ownership bills dramatically lower than European turbo rivals.',
          de: 'Ohne Turbolader, DPF und ZMS bleiben die Langzeitkosten deutlich niedriger als bei vielen Turbo-Konkurrenten.',
          ru: 'Отсутствие турбины, DPF и двухмассового маховика заметно снижает расходы на фоне европейских турбо-конкурентов.'
        },
        market: {
          supplyDemand: {
            en: 'Petrol 2.0L/2.5L wagons are much rarer than diesels and sell fast when clean.',
            de: 'Benziner-Kombis (2.0L/2.5L) sind seltener als Diesel und gepflegt schnell vergriffen.',
            ru: 'Бензиновые универсалы 2.0L и 2.5L встречаются реже дизелей и уходят быстро.'
          },
          sweetSpot: {
            en: '2015–2017 Exclusive-Line or Sports-Line 2.0 SKYACTIV-G 165 HP with <110,000 km (€14,200–€17,500).',
            de: '2015–2017 Exclusive-Line oder Sports-Line 2.0 SKYACTIV-G 165 PS unter 110 Tkm (14.200–17.500 €).',
            ru: '2015–2017 Exclusive-Line / Sports-Line 2.0 SKYACTIV-G 165 л.с. до 110 тыс. км (€14 200–17 500).'
          },
          outlook3to5yr: {
            en: 'Strong value retention (~€10,500–€12,800 in 3–5 yrs) as buyers seek simple NA petrol estates.',
            de: 'Starker Werterhalt (ca. 10.500–12.800 € in 3–5 Jahren) dank Nachfrage nach robusten Saugern.',
            ru: 'Высокая сохранность цены (€10 500–12 800 через 3–5 лет) благодаря спросу на простые атмосферники.'
          }
        },
        watchoutExtra: {
          en: [
            'Check the hydraulic belt tensioner for oil dampness on 100,000+ km cars.',
            'Listen for front wishbone bush knocks over sharp speed bumps.'
          ],
          de: [
            'Hydraulischen Keilrippenspanner ab 100 Tkm auf Ölnebel kontrollieren.',
            'Auf Poltern der vorderen Querlenkerlager über Querfugen achten.'
          ],
          ru: [
            'Проверьте гидронатяжитель ремня на подтёки масла при пробеге свыше 100 тыс. км.',
            'Прислушайтесь к передним рычагам на лежачих полицейских.'
          ]
        }
      },
      'skyactiv-d': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Mixed / Soot Issues', note: 'Emissions and oil-leak advisories rise sharply past 100,000 km.' },
            { source: 'ADAC Pannenstatistik', value: 'Below Average', note: 'Camshaft, injector-seal, and turbo faults drag reliability down.' },
            { source: 'Owner Survey', value: 'Mixed Diesel Score', note: 'Owners praise torque/comfort but warn of steep €3k–€5k repairs.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Durchwachsen', note: 'Abgas- und Ölverlust-Mängel nehmen ab 100.000 km deutlich zu.' },
            { source: 'ADAC Pannenstatistik', value: 'Unterdurchschnittlich', note: 'Nockenwellen-, Injektor- und Turboschäden drücken die Bilanz.' },
            { source: 'Käufer-Feedback', value: 'Zwiespältig', note: 'Fahrkomfort wird gelobt, doch teure Motorschäden trüben das Bild.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Нестабильно', note: 'После 100 тыс. км растут замечания по экологии и подтёкам масла.' },
            { source: 'ADAC Pannenstatistik', value: 'Ниже среднего', note: 'Проблемы распредвала, шайб и турбин снижают рейтинг.' },
            { source: 'Опрос владельцев', value: 'Спорная оценка', note: 'Хвалят тягу и комфорт, но отмечают дорогой ремонт мотора.' }
          ]
        },
        extendedChecks: {
          en: [
            'Verify invoices for updated exhaust camshaft, copper injector seals, and cleaned oil pickup.',
            'Check dipstick oil level against the "X" diesel-dilution mark.',
            'Inspect intake manifold MAP sensor and EGR passage for heavy soot buildup.'
          ],
          de: [
            'Rechnungen für Nockenwellen-Tausch, Injektor-Kupferdichtungen und Ölsieb-Reinigung verlangen.',
            'Ölstand am Peilstab gegen die "X"-Verdünnungsmarke prüfen.',
            'Ladedrucksensor und Ansaugtrakt auf starke Rußablagerungen kontrollieren.'
          ],
          ru: [
            'Требуйте документы о замене распредвала, медных шайб и чистке маслоприёмника.',
            'Проверьте уровень масла на щупе относительно метки «X».',
            'Оцените состояние датчика наддува и впуска на предмет плотной сажи.'
          ]
        },
        savingsNote: {
          en: 'Lower fuel bills on long motorway commutes are easily wiped out by a single €1,500–€5,000 camshaft, oil-strainer, or twin-turbo repair.',
          de: 'Niedrigere Spritkosten auf Langstrecken werden durch einen einzigen 1.500–5.000 € Nockenwellen- oder Turboschaden sofort aufgezehrt.',
          ru: 'Экономия на топливе на трассе мгновенно перекрывается одним ремонтом распредвала, вкладышей или турбин за €1 500–5 000.'
        },
        market: {
          supplyDemand: {
            en: 'Large supply of ex-fleet 2.2D wagons sits on the market at tempting low prices.',
            de: 'Großes Angebot ehemaliger Flotten-Diesel zu verlockend niedrigen Preisen.',
            ru: 'На рынке много бывших корпоративных дизелей по заманчиво низким ценам.'
          },
          sweetSpot: {
            en: 'Only buy 2016–2018 150 HP examples with full 10k km oil history and documented injector-seal / cam work (€10,500–€13,000).',
            de: 'Nur 2016–2018er 150-PS-Wagen mit 10-Tkm-Ölwechseln und belegter Injektor-/Nockenwellen-Historie (10.500–13.000 €).',
            ru: 'Брать только 2016–2018 (150 л.с.) с заменой масла раз в 10 тыс. км и чеками по валу/шайбам (€10 500–13 000).'
          },
          outlook3to5yr: {
            en: 'Faster depreciation (~€6,800–€8,800 in 3–5 yrs) as buyers avoid pre-2018 SKYACTIV-D risk.',
            de: 'Stärkerer Wertverlust (ca. 6.800–8.800 € in 3–5 Jahren) wegen bekannter Diesel-Risiken.',
            ru: 'Быстрая потеря цены (€6 800–8 800 через 3–5 лет) из-за осторожности покупателей.'
          }
        },
        watchoutExtra: {
          en: [
            'Test brake-pedal firmness after cold start (weak assist points to vacuum-pump wear).',
            'Listen for high-pitched turbocharger siren whine under light acceleration.'
          ],
          de: [
            'Bremspedal nach Kaltstart prüfen (hartes Pedal deutet auf defekte Unterdruckpumpe).',
            'Auf pfeifendes Heulen der Biturbo-Lader bei leichter Beschleunigung achten.'
          ],
          ru: [
            'Проверьте мягкость педали тормоза после холодного запуска (проверка вакуумного насоса).',
            'Прислушайтесь к вою турбин при плавном разгоне.'
          ]
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: '2015 GJ First Facelift & 2016/2018 Updates', de: '2015 GJ Erstes Facelift & 2016/2018 Updates', ru: 'Рестайлинг 2015 (GJ) и обновления 2016/2018' },
      faceliftKicker: { en: 'Facelift', de: 'Facelift', ru: 'Рестайлинг' },
      trims: [
        {
          id: 'prime-line',
          tierClass: 'tier-1',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Prime-Line', de: 'Prime-Line', ru: 'Prime-Line' },
          delta: { en: '-€1,600 – €2,400', de: '-1.600 – 2.400 €', ru: '-€1 600 – €2 400' },
          isSweetSpot: false,
          summary: {
            en: 'Rare fleet spec with manual AC, halogen headlights, and basic audio.',
            de: 'Seltene Basis mit manueller Klima, Halogenscheinwerfern und schlichtem Radio.',
            ru: 'Редкая базовая версия с кондиционером, галогеном и простой аудиосистемой.'
          },
          highlights: {
            en: ['Manual AC', 'City AEB', '17" Steel/Alloys'],
            de: ['Manuelle Klima', 'City-Notbrems', '17"-Räder'],
            ru: ['Кондиционер', 'City AEB', 'Диски 17"']
          }
        },
        {
          id: 'center-line',
          tierClass: 'tier-3',
          tier: { en: 'Mid', de: 'Mitte', ru: 'Средняя' },
          name: { en: 'Center-Line', de: 'Center-Line', ru: 'Center-Line' },
          delta: { en: '-€700 – €1,200', de: '-700 – 1.200 €', ru: '-€700 – €1 200' },
          isSweetSpot: false,
          summary: {
            en: 'Solid everyday spec with dual-zone climate, 7" MZD Connect, cruise, and 17" alloys.',
            de: 'Solide Mitte mit Klimaautomatik, 7"-MZD-Connect, Tempomat und 17"-Alufelgen.',
            ru: 'Хорошая база: 2-зонный климат, экран 7" MZD Connect, круиз и литые диски 17".'
          },
          highlights: {
            en: ['Dual-Zone Climate', '7" MZD Connect', '17" Alloys'],
            de: ['Klimaautomatik', '7" MZD Connect', '17"-Alufelgen'],
            ru: ['Климат-контроль', '7" MZD Connect', 'Диски 17"']
          }
        },
        {
          id: 'exclusive-line',
          tierClass: 'tier-5',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Exclusive-Line', de: 'Exclusive-Line', ru: 'Exclusive-Line' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: {
            en: 'Best value: LED headlights, heated seats, front/rear parking sensors & blind-spot monitor.',
            de: 'Preis-Leistungs-Tipp: LED-Scheinwerfer, Sitzheizung, Parksensoren vorn/hinten & Totwinkelwarner.',
            ru: 'Лучший выбор: LED-фары, подогрев сидений, парктроники по кругу и контроль слепых зон.'
          },
          highlights: {
            en: ['LED Headlights', 'Heated Front Seats', 'Front/Rear Sensors'],
            de: ['LED-Scheinwerfer', 'Sitzheizung vorn', 'Parksensoren v/h'],
            ru: ['LED-фары', 'Подогрев сидений', 'Парктроники']
          }
        },
        {
          id: 'sports-line',
          tierClass: 'tier-8',
          tier: { en: 'Flagship', de: 'Topmodell', ru: 'Флагман' },
          name: { en: 'Sports-Line', de: 'Sports-Line', ru: 'Sports-Line' },
          delta: { en: '+€1,400 – €2,300', de: '+1.400 – 2.300 €', ru: '+€1 400 – €2 300' },
          isSweetSpot: false,
          summary: {
            en: '19" gunmetal alloys, adaptive LED (ALH), BOSE 11-speaker audio, HUD, leather & camera.',
            de: '19"-Alufelgen, Matrix-LED (ALH), BOSE-Sound, Head-up-Display, Leder & Kamera.',
            ru: 'Диски 19", адаптивные LED (ALH), музыка BOSE, проекция HUD, кожа и камера.'
          },
          highlights: {
            en: ['19" Gunmetal Alloys', 'BOSE + Head-Up Display', 'Rear Camera + Leather'],
            de: ['19"-Alufelgen', 'BOSE + Head-up-Display', 'Kamera + Leder'],
            ru: ['Диски 19"', 'BOSE + проекция HUD', 'Камера + кожа']
          }
        }
      ],
      matrix: [
        { feature: { en: 'Dual-Zone Climate', de: '2-Zonen-Klimaautomatik', ru: '2-зонный климат' }, vals: ['no', 'std', 'std', 'std'] },
        { feature: { en: '7" MZD Connect + Rotary HMI', de: '7" MZD Connect + Drehsteller', ru: '7" MZD Connect + шайба' }, vals: ['no', 'std', 'std', 'std'] },
        { feature: { en: 'LED Headlights', de: 'LED-Scheinwerfer', ru: 'LED-фары' }, vals: ['no', 'no', 'std', 'std'] },
        { feature: { en: 'Heated Front Seats', de: 'Sitzheizung vorn', ru: 'Подогрев сидений' }, vals: ['no', 'opt', 'std', 'std'] },
        { feature: { en: 'Front & Rear Parking Sensors', de: 'Parksensoren vorn & hinten', ru: 'Парктроники перед/зад' }, vals: ['no', 'opt', 'std', 'std'] },
        { feature: { en: 'Blind-Spot Monitoring', de: 'Totwinkelwarner (BSM)', ru: 'Контроль слепых зон' }, vals: ['no', 'opt', 'std', 'std'] },
        { feature: { en: '19" Alloys & Rear Camera', de: '19"-Alufelgen & Rückfahrkamera', ru: 'Диски 19" и камера' }, vals: ['no', 'no', 'opt', 'std'] },
        { feature: { en: 'BOSE Audio & Head-Up Display', de: 'BOSE-Sound & Head-up-Display', ru: 'BOSE и проекция HUD' }, vals: ['no', 'no', 'no', 'std'] }
      ],
      interiorNotes: {
        en: [
          '2015+ first-facelift models upgraded dashboard stitching, center console storage, and rotary HMI ergonomics.',
          'Apple CarPlay / Android Auto can be cleanly retrofitted via official Mazda USB-hub + firmware kit on 2015+ MZD Connect.'
        ],
        de: [
          'Ab dem ersten Facelift 2015 deutlich edlere Armaturenbrett-Optik, bessere Mittelkonsole und Dreh-Drück-Steller.',
          'Apple CarPlay / Android Auto lässt sich bei 2015+-Modellen sauber per Original-Mazda-Nachrüstsatz aktivieren.'
        ],
        ru: [
          'С рестайлинга 2015 года панель получила мягкую отделку с прострочкой и удобную консоль с шайбой HMI.',
          'На машины 2015+ с MZD Connect легко доустанавливается оригинальный блок Apple CarPlay / Android Auto.'
        ]
      },
      cabinByPowertrain: {
        petrol: {
          en: 'Smooth, vibration-free idle and refined high-rev note; 2.5L adds balance shafts for extra hush.',
          de: 'Vibrationsfreier Leerlauf und kultivierter Lauf; der 2.5L läuft dank Ausgleichswellen besonders seidig.',
          ru: 'Ровная работа без вибраций на холостых; версия 2.5L с балансирными валами ещё тише.'
        },
        diesel: {
          en: 'Well-muffled twin-turbo diesel clatter at cruise, though cold starts reveal audible diesel knock.',
          de: 'Auf der Autobahn gut gedämmt, im Kaltlauf aber hörbar als Diesel zu erkennen.',
          ru: 'На трассе дизель хорошо изолирован, но на холодную слышен характерный рокот.'
        }
      },
      faceliftUpgrades: {
        en: [
          '2015 First Facelift (GJ): Redesigned dashboard with 7" floating MZD Connect, electronic parking brake, adaptive LED lights, and thicker sound insulation.',
          '2016 GL Update: Added G-Vectoring Control, heated steering wheel option, color Head-Up Display, and quieter front side glass.',
          '2018 Second Facelift: Switched to mesh grille, ventilated seats, and cylinder deactivation on 2.5L (outside this 2015–2017 visual spec).'
        ],
        de: [
          '2015 Erstes Facelift (GJ): Neues Cockpit mit 7"-MZD-Connect, elektrischer Parkbremse, LED-Licht und deutlich besserer Dämmung.',
          '2016 GL-Update: G-Vectoring Control, Lenkradheizung, farbiges Head-up-Display und leisere Seitenscheiben.',
          '2018 Zweites Facelift: Neuer Wabengrill, Sitzbelüftung und Zylinderabschaltung beim 2.5L.'
        ],
        ru: [
          '2015 Первый рестайлинг (GJ): Новая панель с экраном 7" MZD Connect, электроручник, LED-фары и улучшенная шумоизоляция.',
          '2016 Обновление GL: Система G-Vectoring Control, подогрев руля, цветная проекция HUD и более тихие стёкла.',
          '2018 Второй рестайлинг: Сетчатая решётка радиатора, вентиляция сидений и отключение цилиндров на 2.5L.'
        ]
      }
    }
  }
});
