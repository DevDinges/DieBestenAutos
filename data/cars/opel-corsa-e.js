// AutoDuel Vehicle Data — opel-corsa-e (Slot #41)
registerAutoDuelVehicle({
  roster: {
    id: 'opel-corsa-e',
    number: '41',
    carType: 'subcompact',
    gridOrder: 41,
    gridLabel: 'Opel Corsa (E)',
    yearMake: '2014-2019 OPEL',
    shortTitle: 'CORSA (E)',
    fullName: '2014-2019 Opel Corsa E',
    rarityClass: 'rarity-common',
    rarityLabel: { en: 'CITY ALL-ROUNDER', de: 'STADT-ALLROUNDER', ru: 'ГОРОДСКОЙ УНИВЕРСАЛ' },
    drivetrain: 'FWD',
    image: 'assets/opel-corsa-e.webp',
    defaultEngineId: '1.4-ecotec-90',
    productionSite: {
      country: 'DE',
      en: 'Germany (Eisenach) / Spain (Zaragoza)',
      de: 'Deutschland (Eisenach) / Spanien (Saragossa)',
      ru: 'Германия (Айзенах) / Испания (Сарагоса)'
    },

    sharedSpecs: {
      rustProtection: '@rustGood',
      suspensionWear: '@suspTorsion',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: { en: 'Supple City-Tuned Chassis', de: 'Komfortables Stadt-Fahrwerk', ru: 'Комфортное городское шасси' },
      highwayNoise: { en: '~71 dB · Modest Insulation', de: '~71 dB · Solide Dämmung', ru: '~71 дБ · Средняя изоляция' },
      cabinMaterials: { en: 'Soft-Touch Dash · Cloth Seats', de: 'Weiches Cockpit · Stoffsitze', ru: 'Мягкая панель · Тканевый салон' },
      controls: '@physButtons',
      turningCircle: '10.6 m',
      visibility: { en: 'Easy Front View · Wide C-Pillars', de: 'Gute Frontsicht · Breite C-Säulen', ru: 'Хороший обзор вперёд · Широкие стойки' },
      euroNcap: '★★★★☆ (2014)',
      safetyTech: { en: '✓ ESP · ✓ 6 Airbags · Opt. Camera', de: '✓ ESP · ✓ 6 Airbags · Opt. Kamera', ru: '✓ ESP · ✓ 6 подушек · Опт. камера' },
      rearRoom: { en: 'Adequate for Two Adults', de: 'Ordentlich für zwei Erwachsene', ru: 'Достаточно для двоих взрослых' },
      isofixEntry: { en: '✓ 2× ISOFIX · 5-Door Access', de: '✓ 2× ISOFIX · 5-Türer-Einstieg', ru: '✓ 2× ISOFIX · Удобный 5-дв. вход' },
      bootVolume: '285 L / 1,120 L',
      seatUtility: { en: '60/40 Split-Fold Rear Bench', de: '60/40 umklappbare Rückbank', ru: 'Спинка складывается 60/40' },
      payloadRoof: '465 kg · 75 kg Roof',
      driveline: 'FWD · Open Diff',
      chassisFeel: { en: 'Agile & Predictable City Car', de: 'Handlich & sicher im Alltag', ru: 'Манёвренный и предсказуемый' },
      tractionDiff: { en: 'FWD · Electronic Traction', de: 'FWD · Traktionskontrolle', ru: 'FWD · Электронная антипробуксовка' },
      braking1000: '~37.0 m',
      brakeSetup: { en: 'Vent. Front Discs · Rear Drums', de: 'Belüftete Scheiben vorn · Trommel hinten', ru: 'Вент. диски спереди · Барабаны сзади' },
      valueRetention: '@retMod',
      resaleDemand: '@demFast'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'Opel 5-Speed Synchronized Manual (F17)', de: 'Opel 5-Gang-Schaltgetriebe (F17)', ru: '5-ст. МКПП Opel (F17)' } },
            { k: 'gearsStages', v: { en: '5 Forward + Reverse', de: '5 Vorwärts + Rückwärts', ru: '5 вперёд + задняя' } },
            { k: 'fluidService', v: { en: '75W-85 Gear Oil (~1.6 L · ~100,000 km)', de: '75W-85 Getriebeöl (~1,6 L · ~100.000 km)', ru: 'Масло 75W-85 (~1.6 л · ~100 тыс. км)' } }
          ],
          note: { en: 'Light, simple 5-speed manual; keep oil fresh and inspect selector linkage play on high-mileage cars.', de: 'Leichtes, simples 5-Gang-Getriebe; auf Spiel im Schaltgestänge und frisches Öl achten.', ru: 'Простая 5-ступенчатая механика; следите за маслом и люфтом кулисы.' }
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
          specs: [{ k: 'damperSetup', v: { en: 'City-Comfort McPherson / Torsion Beam', de: 'Komfort-Abstimmung McPherson / Verbundlenker', ru: 'Городская настройка McPherson / Балка' } }],
          note: { en: 'Corsa E significantly retuned dampers and subframe over Corsa D for noticeably calmer pothole composure.', de: 'Der Corsa E bekam ein deutlich überarbeitetes Fahrwerk mit spürbar besserem Abrollkomfort als der Corsa D.', ru: 'В поколении E серьёзно перенастроили подвеску и подрамник — ход стал заметно мягче Corsa D.' }
        },
        highwayNoise: {
          specs: [{ k: 'cabinNoise130', v: { en: '~71 dB(A) at 130 km/h', de: '~71 dB(A) bei 130 km/h', ru: '~71 дБ(А) при 130 км/ч' } }],
          note: { en: 'Quiet around town; base 5-speed petrols spin briskly above 120 km/h on the autobahn.', de: 'In der Stadt angenehm ruhig; 5-Gang-Basisbenziner drehen ab 120 km/h spürbar höher.', ru: 'Тихий в городе, но базовые 5-ст. моторы заметно жужжат выше 120 км/ч.' }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [{ k: 'dashTrim', v: { en: 'Soft-Touch Upper Dash · Piano-Black Center Trim', de: 'Weiches Armaturenbrett · Klavierlack-Mittelkonsole', ru: 'Мягкий верх панели · Глянцевая консоль' } }],
          note: { en: 'Huge step up over Corsa D; physical climate dials sit cleanly below the IntelliLink display.', de: 'Großer Sprung gegenüber dem Corsa D; echte Klima-Drehregler sitzen gut erreichbar unter dem Display.', ru: 'Большой шаг вперёд по сравнению с Corsa D; удобные физические крутилки климата.' }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [{ k: 'turningDiam', v: '10.6 m' }, { k: 'bodyDimensions', v: '4,021 × 1,746 mm' }],
          note: { en: 'Compact 4.02 m footprint with City steering mode makes tight parking effortless.', de: 'Kompakte 4,02 m Länge und City-Lenkmodus erleichtern enge Parklücken.', ru: 'Компактная длина 4,02 м и режим City упрощают парковку в тесных дворах.' }
        },
        visibility: {
          specs: [{ k: 'sightlines', v: { en: 'Clear Front View · Thick C-Pillars', de: 'Klare Sicht vorn · Breite C-Säulen', ru: 'Хороший обзор вперёд · Широкие задние стойки' } }],
          note: { en: 'Optional rear sensors and reversing camera help compensate for the thick rear pillars.', de: 'Parksensoren und optionale Rückfahrkamera gleichen die breiten C-Säulen gut aus.', ru: 'Парктроники и камера заднего вида хорошо компенсируют широкие задние стойки.' }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [{ k: 'ncapOverall', v: '★★★★☆ (2014)' }, { k: 'airbagsCount', v: { en: '6 Airbags', de: '6 Airbags', ru: '6 подушек' } }],
          note: { en: 'Four-star 2014 score reflects missing standard AEB in entry trims, though adult crash structure is solid.', de: 'Vier Sterne (2014) vor allem wegen fehlendem Serien-Notbremsassistent; solide Grundsicherheit.', ru: 'Четыре звезды (2014) из-за отсутствия AEB в базе, при этом кузовная безопасность достойная.' }
        },
        safetyTech: {
          specs: [{ k: 'activeAssists', v: { en: '✓ ESP · Opt. Opel Eye Camera & Blind-Spot', de: '✓ ESP · Opt. Opel Eye & Toter-Winkel-Warner', ru: '✓ ESP · Опт. камера Opel Eye и слепые зоны' } }],
          note: { en: 'Higher trims add traffic-sign recognition, lane departure warning, and bi-xenon headlamps.', de: 'Höhere Linien bieten Verkehrsschilderkennung, Spurwarner und Bi-Xenon-Licht.', ru: 'В старших версиях есть чтение знаков, контроль полосы и биксенон.' }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [{ k: 'wheelbase', v: '2,510 mm' }],
          note: { en: 'Reasonable knee and headroom for average-height adults on regional trips.', de: 'Ordentliche Bein- und Kopffreiheit für normal große Erwachsene auf Kurz- und Mittelstrecke.', ru: 'Достойный запас места для пассажиров среднего роста на городских и пригородных поездках.' }
        },
        isofixEntry: {
          specs: [{ k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · Wide 5-Door Rear Opening', de: '✓ 2× ISOFIX · Gute 5-Türer-Öffnung', ru: '✓ 2× ISOFIX · Удобный вход в 5-дв. кузове' } }],
          note: { en: 'Five-door body makes child-seat loading much easier than the 3-door hatch.', de: 'Der Fünftürer erleichtert das Anschnallen im Kindersitz deutlich gegenüber dem Dreitürer.', ru: 'Пятидверный кузов заметно удобнее для установки детских кресел.' }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [{ k: 'bootUpDown', v: '285 L / 1,120 L' }],
          note: { en: 'Class-typical subcompact luggage bay; optional double floor creates a flat load deck.', de: 'Klassentypischer Kleinwagen-Kofferraum; doppelter Ladeboden optional für ebene Fläche.', ru: 'Типичный для класса багажник; опциональный двойной пол делает площадку ровной.' }
        },
        seatUtility: {
          specs: [{ k: 'foldingMech', v: { en: '60/40 Split-Fold Rear Bench', de: '60/40 geteilt umklappbare Rückbank', ru: 'Складывание спинки 60/40' } }],
          note: { en: 'Simple split-fold backrest handles weekly groceries and flat-pack boxes easily.', de: 'Praktische Teilung für Wocheneinkauf und gelegentliche größere Transportaufgaben.', ru: 'Складная спинка удобно справляется с покупками и габаритными коробками.' }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [{ k: 'maxPayload', v: '465 kg' }, { k: 'roofLoad', v: '75 kg' }],
          note: { en: 'Solid roof-box allowance for a subcompact city car.', de: 'Gute Dachlast-Reserve für Dachbox oder Fahrradträger.', ru: 'Хороший запас по нагрузке на крышу для автобокса.' }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [{ k: 'kerbWeight', v: '1,163 kg' }],
          note: { en: 'Safe, predictable front-wheel-drive balance with light electric City steering.', de: 'Sicheres, neutrales Fahrverhalten mit leichtgängiger elektrischer Servolenkung.', ru: 'Надёжная управляемость с лёгким электроусилителем руля.' }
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
        corsaCityEase: {
          en: 'You want an easy city car: Compact 4.02 m length, City steering mode, and heated steering wheel/seats make daily errands effortless.',
          de: 'Du suchst ein unkompliziertes Stadtauto: 4,02 m Länge, City-Lenkmodus sowie optionale Sitz- und Lenkradheizung machen den Alltag angenehm.',
          ru: 'Тебе нужна удобная городская машина: Длина 4,02 м, режим руля City и подогрев сидений/руля упрощают ежедневные поездки.'
        },
        corsaLowUpkeep: {
          en: 'You value affordable parts: Huge German fleet supply keeps service bills, bulbs, and independent garage repairs very low.',
          de: 'Du willst günstige Teilekosten: Hohe Verbreitung in Deutschland sorgt für sehr niedrige Wartungs- und Reparaturpreise.',
          ru: 'Тебе важна дешевизна запчастей: Массовость модели гарантирует доступное обслуживание и широкий выбор аналогов.'
        },
        corsaBaseHighway: {
          en: 'You cruise on fast motorways daily: Short 5-speed gearing and modest power raise cabin revs and require frequent downshifts.',
          de: 'Du fährst täglich schnell auf der Autobahn: Kurze 5-Gang-Übersetzung und geringe Leistung sorgen für höhere Drehzahlen und häufiges Schalten.',
          ru: 'Ты часто ездишь по скоростной трассе: Короткая 5-ст. коробка и скромная мощность повышают обороты и требуют частых переключений.'
        },
        corsaSmallBoot: {
          en: 'You carry bulky family luggage: The 285 L boot fits daily shopping well, but strollers and holiday suitcases fill it quickly.',
          de: 'Du transportierst oft großes Familiengepäck: 285 L Kofferraum reichen für den Alltag, bei Kinderwagen und Urlaubsgepäck wird es eng.',
          ru: 'Ты часто возишь объёмный багаж: 285 л хватит для покупок, но коляска и большие чемоданы быстро заполняют отсек.'
        },
        corsaTurboPunch: {
          en: 'You want lively small-car pace: Strong low-end turbo torque makes highway merging and hilly commutes noticeably easier.',
          de: 'Du willst flotten Durchzug im Kleinwagen: Kräftiges Turbo-Drehmoment erleichtert Einfädeln und Überholen deutlich.',
          ru: 'Тебе нужна бодрая динамика: Тяговитый турбомотор заметно облегчает обгоны и подъёмы на трассе.'
        },
        corsaM32Watch: {
          en: 'You skip pre-purchase test drives: Listen carefully to the 6-speed M32 gearbox in 5th/6th gear for bearing whine before buying.',
          de: 'Du verzichtest auf eine Probefahrt: Vor dem Kauf unbedingt im 5. und 6. Gang auf Lagergeräusche des M32-Getriebes achten.',
          ru: 'Ты покупаешь без тщательного тест-драйва: Обязательно послушай коробку M32 на 5-й и 6-й передаче на предмет гула подшипников.'
        },
        corsaLpgSaver: {
          en: 'You drive high annual mileage cheaply: Factory LPG slashes fuel bills per kilometre while keeping a full petrol backup tank.',
          de: 'Du fährst viele Kilometer zum kleinen Preis: Werks-LPG senkt die Spritkosten spürbar bei voller Benzin-Reserve.',
          ru: 'Ты много ездишь и экономишь на топливе: Заводское ГБО снижает расходы на километр, сохраняя бензиновый бак.'
        },
        corsaLpgCheck: {
          en: 'You ignore gas-system servicing: LPG injectors, filters, and biennial tank inspections require dedicated upkeep.',
          de: 'Du vernachlässigst die Gasanlagen-Wartung: LPG-Filter, Injektoren und wiederkehrende Gasanlagen-Prüfungen kosten extra Aufmerksamkeit.',
          ru: 'Ты не хочешь обслуживать ГБО: Фильтры, газовые форсунки и регулярная поверка баллона требуют отдельного внимания.'
        }
      }
    },
    buyerFitGroups: {
      'petrol-na': {
        summary: {
          en: 'Honest, uncomplicated city hatch with simple indirect-injection durability and low running costs.',
          de: 'Ehrlicher, unkomplizierter Stadt-Kleinwagen mit robuster Saugrohrtechnik und niedrigen Kosten.',
          ru: 'Честный и простой городской хэтчбек с неприхотливым мотором и невысоким содержанием.'
        },
        ideal: ['corsaCityEase', 'corsaLowUpkeep', 'globalSimpleNoTurbo'],
        skip: ['corsaBaseHighway', 'corsaSmallBoot', 'globalPetrolCityZones']
      },
      'petrol-lpg': {
        summary: {
          en: 'Budget-champion commuter pairing simple port-injected mechanics with factory Landi Renzo LPG economy.',
          de: 'Sparmeister für Vielfahrer mit einfacher Saugrohreinspritzung und werkseitiger LPG-Anlage.',
          ru: 'Экономичный вариант для больших пробегов с простым мотором и заводской установкой ГБО.'
        },
        ideal: ['corsaLpgSaver', 'corsaLowUpkeep', 'corsaCityEase'],
        skip: ['corsaLpgCheck', 'corsaBaseHighway', 'corsaSmallBoot']
      },
      'petrol-turbo-3cyl': {
        summary: {
          en: 'Refined, punchy 1.0T 3-cylinder paired with a slick 6-speed gearbox — the Corsa E motorway sweet spot.',
          de: 'Kultivierter, spritziger 1.0T-Dreizylinder mit 6-Gang-Getriebe — der Alltags-Sweet-Spot im Corsa E.',
          ru: 'Тихий и тяговитый 3-цилиндровый 1.0T с 6-ст. МКПП — лучший баланс для города и трассы.'
        },
        ideal: ['corsaTurboPunch', 'corsaCityEase', 'corsaLowUpkeep'],
        skip: ['corsaSmallBoot', 'globalPetrolCityZones', 'corsaBaseHighway']
      },
      'petrol-turbo-4cyl': {
        summary: {
          en: 'Effortless four-cylinder turbo torque for fast commutes and B-road fun; inspect the M32 gearbox.',
          de: 'Souveräner Vierzylinder-Turbo für flotte Autobahnetappen; M32-Getriebelager vorab prüfen.',
          ru: 'Уверенный 4-цилиндровый турбо для активных поездок; проверьте состояние коробки M32.'
        },
        ideal: ['corsaTurboPunch', 'corsaCityEase', 'corsaLowUpkeep'],
        skip: ['corsaM32Watch', 'corsaSmallBoot', 'globalPetrolCityZones']
      },
      'diesel-cdti': {
        summary: {
          en: 'Frugal 1.3 CDTI mileage runner with very low fuel bills, best kept off short cold city trips.',
          de: 'Sehr sparsamer 1.3-CDTI-Dauerläufer für Pendler — Kurzstrecke im Stadtbetrieb besser meiden.',
          ru: 'Очень экономичный дизель 1.3 CDTI для трассовых пробегов — не лучший выбор для коротких поездок.'
        },
        ideal: ['globalDieselLongRange', 'corsaLowUpkeep', 'corsaCityEase'],
        skip: ['globalDieselShortTripRisk', 'corsaSmallBoot', 'corsaBaseHighway']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Solid Galvanized Shell — Inspect Lower Subframe & Springs',
          strengths: ['Galvanized steel body panels resist surface rust noticeably better than older Corsa generations.'],
          watchouts: ['Check rear coil springs, front subframe edges, and lower door drain seams for winter road-salt corrosion.'],
          beforeYouBuy: ['Inspect sills, rear springs, and lower front subframe underneath with a flashlight.']
        },
        de: {
          headline: 'Solide verzinkte Basis — Hilfsrahmen & Federn prüfen',
          strengths: ['Die verzinkte Karosserie zeigt im Alltag spürbar weniger Rostprobleme als ältere Corsa-Generationen.'],
          watchouts: ['Hintere Fahrwerksfedern, vorderer Hilfsrahmen und untere Türkanten auf Streusalz-Rost kontrollieren.'],
          beforeYouBuy: ['Schweller, Hinterachsfedern und vorderen Hilfsrahmen auf einer Bühne oder mit Taschenlampe prüfen.']
        },
        ru: {
          headline: 'Крепкий оцинкованный кузов — проверьте подрамник и пружины',
          strengths: ['Оцинкованные панели заметно лучше сопротивляются коррозии по сравнению с прошлыми поколениями Corsa.'],
          watchouts: ['Осмотрите задние пружины, кромки переднего подрамника и нижние кромки дверей на следы реагентов.'],
          beforeYouBuy: ['Проверьте пороги, задние пружины и передний подрамник снизу с фонариком.']
        }
      },
      electronicsReliability: {
        en: {
          headline: 'Simple Electrical Architecture — Check IntelliLink & Heated Features',
          strengths: ['Physical climate dials and proven GM sensors keep critical breakdown risks low.'],
          watchouts: ['Early IntelliLink R3.0 screens can freeze occasionally; test AC compressor clutch and heated steering wheel.'],
          beforeYouBuy: ['Pair a smartphone to IntelliLink, test all window switches, and verify AC blows cold quickly.']
        },
        de: {
          headline: 'Überschaubare Elektrik — IntelliLink & Komfortextras testen',
          strengths: ['Echte Klima-Drehregler und bewährte Sensorik halten Ausfallrisiken niedrig.'],
          watchouts: ['Frühe IntelliLink-R3.0-Radios frieren gelegentlich ein; Klimakompressor und Lenkradheizung testen.'],
          beforeYouBuy: ['Smartphone kurz koppeln, alle Fensterheber prüfen und zügige Kühlleistung der Klima testen.']
        },
        ru: {
          headline: 'Простая электрика — проверьте IntelliLink и обогревы',
          strengths: ['Физические органы управления и проверенные датчики редко доставляют критичные проблемы.'],
          watchouts: ['Ранние экраны IntelliLink R3.0 иногда зависают; проверьте кондиционер и обогрев руля.'],
          beforeYouBuy: ['Подключите телефон к мультимедиа, проверьте стеклоподъёмники и скорость охлаждения кондиционера.']
        }
      }
    },
    dossierGroups: {
      'standard-chassis': ['buildQualityRust', 'electronicsReliability']
    },

    sharedGearboxes: {
      '5-mt-f17': {
        category: 'manual',
        label: { en: '5-Speed Manual', de: '5-Gang-Schaltgetriebe', ru: '5-ст. Механика' },
        shortLabel: { en: '5-MT', de: '5-Gang', ru: '5-МКПП' },
        subLabel: { en: 'F17 · Single-Clutch Manual', de: 'F17 · Schaltgetriebe', ru: 'F17 · Механика' },
        specOverrides: { gearbox: '@manual5', clutchDmf: '@singleClutch' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Opel 5-Speed Synchronized Manual (F17)', de: 'Opel 5-Gang-Schaltgetriebe (F17)', ru: '5-ст. МКПП Opel (F17)' } },
                { k: 'gearsStages', v: { en: '5 Forward + Reverse', de: '5 Vorwärts + Rückwärts', ru: '5 вперёд + задняя' } },
                { k: 'fluidService', v: { en: '75W-85 Gear Oil (~1.6 L · ~100,000 km)', de: '75W-85 Getriebeöl (~1,6 L · ~100.000 km)', ru: 'Масло 75W-85 (~1.6 л · ~100 тыс. км)' } }
              ],
              note: { en: 'Proven, inexpensive manual box; short top gear raises engine revs on fast motorways.', de: 'Bewährtes, günstiges Schaltgetriebe; kurzer 5. Gang sorgt für höhere Autobahndrehzahl.', ru: 'Простая и недорогая механика; короткая 5-я передача повышает обороты на трассе.' }
            }
          }
        }
      },
      '6-mt-m1x': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'M1X · Compact 6-Speed Manual', de: 'M1X · Kompaktes 6-Gang-Getriebe', ru: 'M1X · Компактная 6-МКПП' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@singleClutch' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Opel 6-Speed Low-Friction Manual (M1X)', de: 'Opel 6-Gang-Leichtlaufgetriebe (M1X)', ru: '6-ст. МКПП Opel (M1X)' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' } },
                { k: 'fluidService', v: { en: '75W Gear Oil (~1.8 L · ~100,000 km)', de: '75W Getriebeöl (~1,8 L · ~100.000 km)', ru: 'Масло 75W (~1.8 л · ~100 тыс. км)' } }
              ],
              note: { en: 'Far quieter and crisper than the older F17 — drops highway cruising revs noticeably.', de: 'Spürbar ruhiger und knackiger als das F17 — senkt die Autobahndrehzahl deutlich.', ru: 'Заметно тише и чётче старой F17 — снижает обороты на трассе.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 7.7, badges: { en: ['Slick M1X 6-MT', 'Low Fault Rate'], de: ['Präzises M1X', 'Robust'], ru: ['Чёткая M1X', 'Надёжная'] } }
        }
      },
      '6-mt-m20': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'M20 · Reinforced 6-Speed Manual', de: 'M20 · 6-Gang-Schaltgetriebe', ru: 'M20 · Усиленная 6-МКПП' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Opel/FPT 6-Speed Manual (M20 Gen2)', de: 'Opel/FPT 6-Gang-Schaltgetriebe (M20 Gen2)', ru: '6-ст. МКПП Opel/FPT (M20 Gen2)' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' } },
                { k: 'fluidService', v: { en: '75W-80 Gear Oil (~2.4 L · ~80,000 km)', de: '75W-80 Getriebeöl (~2,4 L · ~80.000 km)', ru: 'Масло 75W-80 (~2.4 л · ~80 тыс. км)' } }
              ],
              note: { en: 'Shares the M32 housing family; listen for 5th/6th gear bearing whine and slightly overfill during service.', de: 'Verwandt mit dem M32; im 5./6. Gang auf Lagergeräusche achten und Ölwechsel einhalten.', ru: 'Родственна M32; слушайте гул подшипников на 5–6 передаче и меняйте масло вовремя.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 6.4, badges: { en: ['M20 6-MT', 'Check Bearings'], de: ['M20 6-Gang', 'Lager prüfen'], ru: ['M20 6-МКПП', 'Проверить шум'] } }
        }
      },
      '6-mt-m32': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'M32 Gen2 · High-Torque Manual', de: 'M32 Gen2 · 6-Gang-Schaltgetriebe', ru: 'M32 Gen2 · Усиленная 6-МКПП' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Opel/FPT 6-Speed Manual (M32 Gen2)', de: 'Opel/FPT 6-Gang-Schaltgetriebe (M32 Gen2)', ru: '6-ст. МКПП Opel/FPT (M32 Gen2)' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' } },
                { k: 'fluidService', v: { en: '75W-80 Gear Oil (~2.4 L · ~60,000 km)', de: '75W-80 Getriebeöl (~2,4 L · ~60.000 km)', ru: 'Масло 75W-80 (~2.4 л · ~60 тыс. км)' } }
              ],
              note: { en: 'Improved Gen2 bearings help longevity, yet M32 remains sensitive to low oil levels and hard low-rpm torque.', de: 'Verbesserte Gen2-Lager helfen, dennoch bleibt das M32 empfindlich gegen Ölmangel und untertourige Last.', ru: 'Доработанные подшипники Gen2 надёжнее, но M32 по-прежнему боится низкого уровня масла.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 6.1, badges: { en: ['M32 Gen2 6-MT', 'Check 5th/6th'], de: ['M32 Gen2', '5./6. Gang hören'], ru: ['M32 Gen2', 'Слушать 5–6 пер.'] } }
        },
        dossier: {
          en: {
            headline: 'M32 Gen2 6-Speed Manual — Listen for Whine & Refresh Oil Early',
            strengths: ['Updated Gen2 bearing design reduces failures compared with early Corsa D units.'],
            watchouts: ['Whining in 5th or 6th gear or stick movement on throttle indicates worn shaft bearings (€900–€1,400 rebuild).'],
            beforeYouBuy: ['Hold 80 km/h in 5th and 6th gear with radio off and check that the gear lever stays still on gas/lift.']
          },
          de: {
            headline: 'M32-Gen2-Getriebe — Auf Pfeifen achten & Öl früh wechseln',
            strengths: ['Überarbeitete Gen2-Lagerung ist haltbarer als in frühen Corsa-D-Baujahren.'],
            watchouts: ['Pfeifen im 5. oder 6. Gang oder ein nickender Schalthebel deuten auf Lagerschaden hin (900–1.400 €).'],
            beforeYouBuy: ['Bei 80 km/h im 5./6. Gang ohne Radio lauschen und Schalthebel bei Lastwechsel beobachten.']
          },
          ru: {
            headline: 'МКПП M32 Gen2 — слушайте гул и чаще меняйте масло',
            strengths: ['Усиленные подшипники Gen2 надёжнее ранних версий на Corsa D.'],
            watchouts: ['Гул на 5–6 передаче или ход рычага под газом говорят об износе подшипников (€900–1 400).'],
            beforeYouBuy: ['Прокатитесь на 80 км/ч на 5–6 передаче без музыки и следите за неподвижностью рычага.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
              action: { en: 'M32 gearbox oil change (2.4 L slight overfill)', de: 'M32-Getriebeölwechsel (ca. 2,4 L)', ru: 'Замена масла в МКПП M32 (~2,4 л)' },
              cost: '€120–€180'
            }
          ],
          critical: [
            {
              when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' },
              action: { en: 'M32 shaft bearing rebuild kit', de: 'M32-Getriebelager-Instandsetzung', ru: 'Переборка подшипников МКПП M32' },
              cost: '€900–€1,400',
              risk: { en: 'Bearing seizure damaging gears', de: 'Lagerschaden mit Zahnausfall', ru: 'Заклинивание и поломка шестерён' },
              damage: '€2,200–€3,200'
            }
          ]
        }
      },
      '6-at-6t30': {
        category: 'automatic',
        label: { en: '6-Speed Torque Auto', de: '6-Stufen-Wandlerautomatik', ru: '6-ст. Автомат' },
        shortLabel: { en: '6-AT', de: '6-AT', ru: '6-АКПП' },
        subLabel: { en: 'GM 6T30 · Hydraulic Torque Converter', de: 'GM 6T30 · Wandlerautomatik', ru: 'GM 6T30 · Гидроавтомат' },
        specOverrides: { gearbox: '@auto6', clutchDmf: '@torqueConv' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'GM 6-Speed Hydraulic Torque Auto (6T30)', de: 'GM 6-Stufen-Wandlerautomatik (6T30)', ru: '6-ст. гидроавтомат GM (6T30)' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'Dexron VI ATF (~60,000 km drain & fill)', de: 'Dexron VI ATF (~60.000 km Teilwechsel)', ru: 'Dexron VI ATF (раз в 60 тыс. км)' } }
              ],
              note: { en: 'True hydraulic automatic ideal for city stop-and-go; far smoother than the Easytronic automated manual.', de: 'Echte Wandlerautomatik für entspannten Stadtverkehr — deutlich angenehmer als die Easytronic.', ru: 'Настоящий гидроавтомат для пробок — намного плавнее робота Easytronic.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 7.4, badges: { en: ['Smooth 6T30 Auto', 'Refresh ATF 60k'], de: ['Sanfte 6-AT', 'ATF alle 60 Tkm'], ru: ['Плавный 6-АКПП', 'ATF раз в 60 тыс.'] } }
        },
        dossier: {
          en: {
            headline: 'Smooth 6T30 Torque Auto — Refresh Dexron VI Every 60,000 km',
            strengths: ['Zero dry-clutch judder in urban traffic; comfortable highway cruising.'],
            watchouts: ['Delayed 2–3 shifts or flare under throttle indicate aged fluid or worn pressure solenoids.'],
            beforeYouBuy: ['Test warm shifts between D, R, and gears 1–4 under light throttle.']
          },
          de: {
            headline: 'Sanfte 6T30-Wandlerautomatik — Dexron VI alle 60.000 km wechseln',
            strengths: ['Kein Kupplungsruckeln im Stau und entspanntes Gleiten auf der Autobahn.'],
            watchouts: ['Verzögerte 2–3-Schaltvorgänge deuten auf altes ATF oder verschlissene Magnetventile hin.'],
            beforeYouBuy: ['Warmgefahrenen Wechsel zwischen D und R sowie ruhige Hochschaltungen testen.']
          },
          ru: {
            headline: 'Плавный автомат 6T30 — меняйте Dexron VI каждые 60 000 км',
            strengths: ['Нет рывков сухого робота в пробках; комфортно на трассе.'],
            watchouts: ['Задержки между 2 и 3 передачами указывают на старое масло или соленоиды.'],
            beforeYouBuy: ['На прогретой коробке проверьте плавность переключений D–R и разгон.' ]
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
              action: { en: 'Automatic transmission fluid drain & fill (Dexron VI)', de: 'Automatikgetriebeöl-Teilwechsel (Dexron VI)', ru: 'Частичная замена ATF (Dexron VI)' },
              cost: '€220–€340'
            }
          ],
          critical: []
        }
      },
      '5-mta-easytronic': {
        category: 'automatic',
        label: { en: '5-Speed Easytronic', de: '5-Gang-Easytronic', ru: '5-ст. Easytronic' },
        shortLabel: { en: '5-MTA', de: '5-MTA', ru: '5-Робот' },
        subLabel: { en: 'MTA · Automated Single-Clutch Manual', de: 'MTA · Automatisiertes Schaltgetriebe', ru: 'MTA · Робот с одним сцеплением' },
        specOverrides: {
          gearbox: { en: '5-Speed Easytronic (MTA)', de: '5-Gang-Easytronic (MTA)', ru: '5-ст. Easytronic (робот)' },
          clutchDmf: '@singleClutch'
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'F17 Automated Single-Clutch Manual (Easytronic 3.0)', de: 'Automatisiertes F17-Schaltgetriebe (Easytronic 3.0)', ru: 'Роботизированная МКПП F17 (Easytronic 3.0)' } },
                { k: 'gearsStages', v: { en: '5 Forward + Reverse (Actuated)', de: '5 Vorwärts + Rückwärts (Aktuator)', ru: '5 вперёд + задняя (актуатор)' } },
                { k: 'fluidService', v: { en: 'Clutch Actuator Fluid (~40,000 km)', de: 'Aktuator-Hydraulikflüssigkeit (~40.000 km)', ru: 'Жидкость актуатора (~40 тыс. км)' } }
              ],
              note: { en: 'Saves fuel over a torque converter but produces noticeable head-nod between shifts and wears clutch actuators.', de: 'Sparsamer als eine Wandlerautomatik, schaltet aber spürbar gemächlicher und beansprucht Aktuator & Kupplung.', ru: 'Экономичнее гидроавтомата, но переключается с паузами и требует обслуживания актуатора.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 5.4, badges: { en: ['Easytronic 3.0', 'Check Actuator'], de: ['Easytronic 3.0', 'Aktuator prüfen'], ru: ['Easytronic 3.0', 'Проверить актуатор'] } }
        },
        dossier: {
          en: {
            headline: 'Easytronic 3.0 Automated Manual — Economical But Jerky',
            strengths: ['Delivers manual-level fuel economy without a clutch pedal.'],
            watchouts: ['Clutch actuator brushes, hydraulic fluid leaks, and jerky low-speed creep drive repair bills (€600–€1,100).'],
            beforeYouBuy: ['Test slow hill-creeping and 1–2 shifts when cold; verify smooth engagement without fault codes.']
          },
          de: {
            headline: 'Easytronic 3.0 — Sparsam, aber spürbare Schaltpausen',
            strengths: ['Verbrauch auf Schaltgetriebe-Niveau ohne Kupplungspedal.'],
            watchouts: ['Aktuator-Kohlebürsten, Undichtigkeiten und schnellerer Kupplungsverschleiß (600–1.100 €).'],
            beforeYouBuy: ['Langsames Anfahren am Berg und 1–2-Schaltvorgänge kalt testen; auf ruckfreies Einkuppeln achten.']
          },
          ru: {
            headline: 'Робот Easytronic 3.0 — экономичный, но с заметными паузами',
            strengths: ['Расход на уровне механики без педали сцепления.'],
            watchouts: ['Износ щёток актуатора, течи и ускоренный износ сцепления (€600–1 100).'],
            beforeYouBuy: ['Проверьте плавность трогания в горку и переключение 1–2 на холодную.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '40,000 km / 2 yrs', de: '40.000 km / 2 Jahre', ru: '40 000 км / 2 года' },
              action: { en: 'Easytronic hydraulic fluid bleed & bite-point calibration', de: 'Easytronic-Flüssigkeitswechsel & Schleifpunkt-Anlernen', ru: 'Замена жидкости и адаптация точки сцепления' },
              cost: '€90–€150'
            }
          ],
          critical: [
            {
              when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' },
              action: { en: 'Clutch actuator overhaul & clutch kit', de: 'Kupplungsaktuator-Überholung & Kupplung', ru: 'Ремонт актуатора и замена сцепления' },
              cost: '€650–€1,150',
              risk: { en: 'No-start gearbox lock-out', de: 'Getriebe-Störung / Kein Start', ru: 'Блокировка КПП и отказ запуска' },
              damage: '€1,200+'
            }
          ]
        }
      }
    },

    engines: [
      {
        id: '1.2-ecotec-70',
        defaultGearboxId: '5-mt-f17',
        gearboxes: [{ id: '5-mt-f17', isDefault: true }],
        buyerFitGroup: 'petrol-na',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 70,
        drivetrain: 'FWD',
        engineBadge: '1.2L ECOTEC • 70 HP',
        engineSubLabel: {
          en: 'B12XEL Naturally Aspirated (10/2014–08/2019) • 5-MT • 115 Nm',
          de: 'B12XEL Sauger (10/2014–08/2019) • 5-Gang • 115 Nm',
          ru: 'B12XEL Атмосферник (10/2014–08/2019) • 5-МКПП • 115 Н·м'
        },
        originalMsrp: { en: '€12,790 New', de: '12.790 € Neu', ru: '€12 790 новый' },
        estUsedPrice: '€6,900',
        perkLabel: { en: 'Lowest Entry Price • Simple City Motor', de: 'Günstigster Einstieg • Schlichter Stadtmotor', ru: 'Минимальная цена • Простой городской мотор' },
        remarkablePositives: {
          en: [
            'Very durable port-injected engine with no turbo',
            'Light steering and compact 10.6 m turning circle',
            'Physical climate dials and solid dash ergonomics',
            'Lowest road tax and beginner-friendly insurance tier',
            'Strong used liquidity across German city markets'
          ],
          de: [
            'Sehr robuster Saugrohreinspritzer ohne Turbolader',
            'Leichtgängige Lenkung und handlicher 10,6-m-Wendekreis',
            'Echte Klima-Drehregler und aufgeräumtes Cockpit',
            'Sehr günstige Steuer & Versicherung für Einsteiger',
            'Hohe Nachfrage und schneller Wiederverkauf im Stadtmarkt'
          ],
          ru: [
            'Очень надёжный атмосферный мотор без турбины',
            'Лёгкий руль и разворот всего 10,6 м',
            'Физические крутилки климата и понятная эргономика',
            'Минимальный налог и доступная страховка',
            'Высокий спрос и быстрая продажа на вторичке'
          ]
        },
        notableNegatives: {
          en: [
            'Timing chain tensioner rattles on neglected cold starts',
            'Slow 16.0 s sprint limits motorway overtaking',
            'Modest 285 L boot tightens on holiday trips',
            'High engine revs and hum above 120 km/h',
            'Rear drum brakes on base trims feel basic'
          ],
          de: [
            'Steuerkette rasselt bei vernachlässigten Ölwechseln kalt',
            'Zähe 16,0 s auf 100 km/h kosten Überhol-Reserven',
            '285 L Kofferraum werden im Familienurlaub schnell eng',
            'Hohe Drehzahl und Brummen ab 120 km/h auf Autobahn',
            'Trommelbremsen hinten wirken bei Basismodellen schlicht'
          ],
          ru: [
            'Цепь ГРМ шумит на холодную при редкой замене масла',
            'Медленный разгон 16,0 с ограничивает обгоны на трассе',
            'Багажник 285 л тесноват для семейных поездок',
            'Высокие обороты и шум двигателя выше 120 км/ч',
            'Задние барабанные тормоза в базовой комплектации'
          ]
        },
        specOverrides: {
          engineName: { en: '1.2L I4 Naturally Aspirated (B12XEL)', de: '1.2L Reihenvierzylinder Sauger (B12XEL)', ru: '1.2L R4 Атмосферный (B12XEL)' },
          forcedInduction: '@na',
          injection: '@port',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '800 kg',
          sprint0100: '16.0 s',
          topSpeed: '162 km/h',
          peakTorque: '115 Nm @ 4,000 rpm',
          passingPunch: { en: 'City Pace Only · Slow', de: 'Stadt-Tempo · Gemütlich', ru: 'Только для города · Спокойная' },
          realWorldFuel: '5.5–6.3 L/100km',
          tankRange: '45 L (~760 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierVeryLow',
          timingDrive: '@chain',
          serviceWear: '@tierVeryLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['Simple 1.2L NA', 'No Turbo / DMF'], de: ['Simpler 1.2L Sauger', 'Ohne Turbo/ZMS'], ru: ['Простой 1.2L', 'Без турбины'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.2L ECOTEC I4 Naturally Aspirated', de: '1.2L ECOTEC Reihenvierzylinder Sauger', ru: '1.2L ECOTEC R4 Атмосферный' } },
                  { k: 'engineCode', v: 'B12XEL' },
                  { k: 'displacement', v: '1,229 cc · I4 NA' },
                  { k: 'output', v: { en: '51 kW (70 HP)', de: '51 kW (70 PS)', ru: '51 кВт (70 л.с.)' } }
                ],
                note: { en: 'Iron-block Family 0 four-cylinder built for simple, low-cost city mileage.', de: 'Robuster Grauguss-Vierzylinder der Family-0-Reihe für günstigen Stadtbetrieb.', ru: 'Чугунный блок Family 0, рассчитанный на простую городскую эксплуатацию.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Iron-Block City Workhorse — Simple Mechanics, Gentle Pace',
                strengths: ['No turbocharger, direct-injection carbon buildup, or dual-mass flywheel.'],
                watchouts: ['Timing chain tensioner can rattle on cold starts past 120,000 km; thermostat housing and water pump seep occasionally.'],
                beforeYouBuy: [
                  'Listen to a completely cold start for 3 seconds to rule out metallic timing-chain rattle.',
                  'Check coolant tank and water-pump area for dried pink residue.',
                  'Verify annual oil changes rather than stretched 30,000 km intervals.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change (15,000 km max) & air filter', cost: '€130–€190', ifIgnored: 'Chain tensioner varnish', damageCost: '€450+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs, ignition coil pack check & brake fluid', cost: '€150–€240', ifIgnored: 'Misfires & rough idle', damageCost: '€400–€700' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Water pump, thermostat housing & coolant flush', cost: '€240–€390', ifIgnored: 'Coolant loss & overheat', damageCost: '€1,100–€1,900' },
                  { tier: 'orange', km: '130,000–175,000 km / 9–12 yrs', action: 'Timing chain kit if cold rattle appears', cost: '€650–€980', ifIgnored: 'Stretched chain jump', damageCost: '€1,800–€2,800' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Clutch kit & rear coil springs/dampers', cost: '€520–€820', ifIgnored: 'Slipping clutch / MOT fail', damageCost: '€950+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Catalytic converter & exhaust flex pipe check', cost: '€450–€850', ifIgnored: 'Failed emissions test', damageCost: '€1,200+' }
                ]
              },
              de: {
                headline: 'Robuster Grauguss-Stadtmotor — Schlichte Technik, gemütliches Tempo',
                strengths: ['Kein Turbolader, keine Verkokung durch Direkteinspritzung und kein Zweimassenschwungrad.'],
                watchouts: ['Steuerkette kann ab 120.000 km kalt rasseln; Wasserpumpe und Thermostatgehäuse schwitzen gelegentlich.'],
                beforeYouBuy: [
                  'Absolut kalten Motor starten und 3 Sekunden auf metallisches Kettenrasseln achten.',
                  'Ausgleichsbehälter und Wasserpumpe auf rosa Kühlmittelreste prüfen.',
                  'Kurze jährliche Ölwechsel statt ausgereizter 30.000-km-Intervalle bevorzugen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel (max. 15 Tkm) & Luftfilter', cost: '130–190 €', ifIgnored: 'Ablagerungen am Kettenspanner', damageCost: '450 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen, Zündleiste prüfen & Bremsflüssigkeit', cost: '150–240 €', ifIgnored: 'Zündaussetzer & unrunder Lauf', damageCost: '400–700 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Wasserpumpe, Thermostat & Kühlmittel', cost: '240–390 €', ifIgnored: 'Kühlmittelverlust & Überhitzung', damageCost: '1.100–1.900 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 9–12 J.', action: 'Steuerketten-Satz bei Kaltstart-Rasseln', cost: '650–980 €', ifIgnored: 'Übersprungene Steuerkette', damageCost: '1.800–2.800 €' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Kupplungssatz & hintere Federn/Dämpfer', cost: '520–820 €', ifIgnored: 'Rutschende Kupplung / HU-Mangel', damageCost: '950 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Katalysator & Auspuff-Flexrohr prüfen', cost: '450–850 €', ifIgnored: 'Keine AU-Plakette', damageCost: '1.200 €+' }
                ]
              },
              ru: {
                headline: 'Простой чугунный мотор — надёжная техника для спокойного города',
                strengths: ['Нет турбины, нагара от прямого впрыска и двухмассового маховика.'],
                watchouts: ['После 120 тыс. км возможен шум цепи на холодную; помпа и термостат иногда подтекают.'],
                beforeYouBuy: [
                  'Запустите полностью холодный мотор и послушайте, нет ли звона цепи первые 3 секунды.',
                  'Осмотрите бачок антифриза и корпус помпы на розовые подтёки.',
                  'Убедитесь в ежегодной замене масла раз в 10–15 тыс. км.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное ТО: масло и воздушный фильтр', cost: '€130–190', ifIgnored: 'Нагар в натяжителе цепи', damageCost: '€450+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи, проверка модуля зажигания и тормозной жидкости', cost: '€150–240', ifIgnored: 'Пропуски зажигания', damageCost: '€400–700' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Помпа, термостат и замена антифриза', cost: '€240–390', ifIgnored: 'Перегрев и утечка антифриза', damageCost: '€1 100–1 900' },
                  { tier: 'orange', km: '130–175 тыс. км / 9–12 лет', action: 'Комплект цепи ГРМ при появлении звона', cost: '€650–980', ifIgnored: 'Перескок цепи ГРМ', damageCost: '€1 800–2 800' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Сцепление и задние пружины/амортизаторы', cost: '€520–820', ifIgnored: 'Буксует сцепление / провал ТО', damageCost: '€950+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Проверка катализатора и гофры выхлопа', cost: '€450–850', ifIgnored: 'Провал проверки выхлопа', damageCost: '€1 200+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.4, badges: { en: ['Simple F17 5-MT', 'Low Cost'], de: ['Simples F17', 'Günstig'], ru: ['Простая F17', 'Недорогая'] } },
          buildQualityRust: { score: 7.1, badges: { en: ['Galvanized Shell', 'Check Springs'], de: ['Verzinkter Aufbau', 'Federn prüfen'], ru: ['Оцинкован', 'Проверить пружины'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Simple Bus', 'Check R3.0'], de: ['Einfache Elektrik', 'R3.0 testen'], ru: ['Простая сеть', 'Тест R3.0'] } },
          rideNoiseComfort: { score: 6.4, badges: { en: ['Soft City Ride', 'High Revs'], de: ['Sanfte Stadt', 'Hohe Drehzahl'], ru: ['Мягкий город', 'Высокие обороты'] } },
          interiorQualityFeatures: { score: 6.7, badges: { en: ['Soft-Touch Dash', 'Real Dials'], de: ['Weiches Cockpit', 'Echte Regler'], ru: ['Мягкая панель', 'Физ. крутилки'] } },
          visibilityManeuverability: { score: 7.7, badges: { en: ['10.6m Turning', 'City Mode'], de: ['10,6m Wendekreis', 'City-Modus'], ru: ['10,6м разворот', 'Режим City'] } },
          safetyProtection: { score: 6.6, badges: { en: ['4★ Euro NCAP', '6 Airbags'], de: ['4★ Euro NCAP', '6 Airbags'], ru: ['4★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['5-Door Entry', 'Tight Back'], de: ['5-Türer', 'Knapper Fond'], ru: ['5 дверей', 'Скромный ряд'] } },
          interiorBootSpace: { score: 5.5, badges: { en: ['285L City Boot', '60/40 Split'], de: ['285L Kofferraum', '60/40 Bank'], ru: ['Багажник 285л', 'Спинка 60/40'] } },
          payloadTowing: { score: 5.7, badges: { en: ['800 kg Braked', '75 kg Roof'], de: ['800 kg Zuglast', '75 kg Dach'], ru: ['Прицеп 800 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 2.5, badges: { en: ['16.0s 0–100 km/h', '162 km/h'], de: ['16,0s 0–100 km/h', '162 km/h'], ru: ['16,0с до 100', '162 км/ч'] } },
          midRangeTorquePassing: { score: 3.9, badges: { en: ['115 Nm @ 4,000', 'Downshift Often'], de: ['115 Nm @ 4.000', 'Oft schalten'], ru: ['115 Н·м @ 4 000', 'Часто вниз'] } },
          handlingAgility: { score: 6.6, badges: { en: ['Light & Safe', 'City Agile'], de: ['Handlich', 'Sicher'], ru: ['Лёгкий', 'Понятный'] } },
          brakingPerformance: { score: 7.1, badges: { en: ['Rear Drums', '~37.0 m'], de: ['Trommel hinten', '~37,0 m'], ru: ['Барабаны сзади', '~37,0 м'] } },
          efficiencyFuel: { score: 7.7, badges: { en: ['5.5–6.3 L/100km', '45 L Tank'], de: ['5,5–6,3 L/100km', '45 L Tank'], ru: ['5,5–6,3 л/100 км', 'Бак 45 л'] } },
          taxInsuranceNorm: { score: 8.6, badges: { en: ['Euro 6', 'Very Low Tax'], de: ['Euro 6', 'Sehr günstig'], ru: ['Euro 6', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 8.5,
            badges: { en: ['Very Cheap Parts', 'No Turbo'], de: ['Sehr günstig', 'Ohne Turbo'], ru: ['Дешёвые части', 'Без турбины'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & gearbox oil check', de: 'Zündkerzen & Getriebeöl prüfen', ru: 'Свечи зажигания и проверка масла КПП' }, cost: '€120–€190' },
                { when: { en: '90,000 km / 6 yrs', de: '90.000 km / 6 Jahre', ru: '90 000 км / 6 лет' }, action: { en: 'Coolant flush & accessory belt', de: 'Kühlmittel & Keilrippenriemen', ru: 'Замена антифриза и приводного ремня' }, cost: '€150–€240' }
              ],
              critical: [
                { when: { en: '90,000–130,000 km', de: '90.000–130.000 km', ru: '90–130 тыс. км' }, action: { en: 'Water pump & thermostat housing', de: 'Wasserpumpe & Thermostatgehäuse', ru: 'Помпа и корпус термостата' }, cost: '€240–€390', risk: { en: 'Coolant leak & overheat', de: 'Kühlmittelverlust & Überhitzung', ru: 'Утечка антифриза и перегрев' }, damage: '€1,100–€1,900' },
                { when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' }, action: { en: 'Ignition coil rail & timing chain check', de: 'Zündleiste & Steuerkette prüfen', ru: 'Модуль зажигания и проверка цепи ГРМ' }, cost: '€180–€850', risk: { en: 'Misfires or chain jump', de: 'Aussetzer oder Kettenschaden', ru: 'Пропуски или перескок цепи' }, damage: '€1,800+' }
              ]
            }
          },
          depreciationResale: { score: 7.9, badges: { en: ['High City Demand', 'Steady Value'], de: ['Stark gefragt', 'Stabil'], ru: ['Высокий спрос', 'Стабильно'] } }
        }
      },
      {
        id: '1.4-ecotec-90',
        isDefault: true,
        defaultGearboxId: '5-mt-f17',
        gearboxes: [
          { id: '5-mt-f17', isDefault: true },
          {
            id: '6-at-6t30',
            estUsedPrice: '€9,300',
            specOverrides: {
              sprint0100: '13.9 s',
              topSpeed: '170 km/h',
              realWorldFuel: '6.6–7.4 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 3.9, badges: { en: ['13.9s 0–100 km/h', '170 km/h'], de: ['13,9s 0–100 km/h', '170 km/h'], ru: ['13,9с до 100', '170 км/ч'] } },
              efficiencyFuel: { score: 6.6, badges: { en: ['6.6–7.4 L/100km', '45 L Tank'], de: ['6,6–7,4 L/100km', '45 L Tank'], ru: ['6,6–7,4 л/100 км', 'Бак 45 л'] } }
            }
          },
          {
            id: '5-mta-easytronic',
            estUsedPrice: '€8,200',
            specOverrides: {
              sprint0100: '13.9 s',
              topSpeed: '175 km/h',
              realWorldFuel: '5.4–6.2 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 4.0, badges: { en: ['13.9s 0–100 km/h', '175 km/h'], de: ['13,9s 0–100 km/h', '175 km/h'], ru: ['13,9с до 100', '175 км/ч'] } },
              efficiencyFuel: { score: 7.8, badges: { en: ['5.4–6.2 L/100km', '45 L Tank'], de: ['5,4–6,2 L/100km', '45 L Tank'], ru: ['5,4–6,2 л/100 км', 'Бак 45 л'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-na',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 90,
        drivetrain: 'FWD',
        engineBadge: '1.4L ECOTEC • 90 HP',
        engineSubLabel: {
          en: 'B14XEL Naturally Aspirated (10/2014–08/2019) • 5-MT • 130 Nm',
          de: 'B14XEL Sauger (10/2014–08/2019) • 5-Gang • 130 Nm',
          ru: 'B14XEL Атмосферник (10/2014–08/2019) • 5-МКПП • 130 Н·м'
        },
        originalMsrp: { en: '€13,940 New', de: '13.940 € Neu', ru: '€13 940 новый' },
        estUsedPrice: '€7,900',
        perkLabel: { en: 'Proven Iron Block • Optional 6-AT Torque Auto', de: 'Robuster Grauguss • Optional 6-Stufen-Automatik', ru: 'Надёжный блок • Доступен 6-АКПП' },
        remarkablePositives: {
          en: [
            'Most reliable and popular Corsa E petrol engine',
            'True 6-speed torque auto offered alongside manual',
            'Physical climate controls and clean dash layout',
            'Low tax, insurance, and affordable German parts',
            'Noticeably stronger than the base 1.2L 70 HP'
          ],
          de: [
            'Zuverlässigster und beliebtester Corsa-E-Benziner',
            'Echte 6-Stufen-Wandlerautomatik optional erhältlich',
            'Echte Klima-Drehregler und aufgeräumtes Cockpit',
            'Günstige Steuer & Versicherung sowie billige Teile',
            'Spürbar souveräner als der kleine 1.2L mit 70 PS'
          ],
          ru: [
            'Самый надёжный и массовый бензиновый мотор Corsa E',
            'Доступен классический 6-ступенчатый гидроавтомат',
            'Удобные физические крутилки климата',
            'Низкие налог, страховка и цены на запчасти',
            'Заметно бодрее базового 1.2 л (70 л.с.)'
          ]
        },
        notableNegatives: {
          en: [
            'Water pump and ignition coil rail age normally',
            'Modest 13.2 s sprint needs downshifts on hills',
            '285 L boot limits bulky family holiday loads',
            'No 6th gear on manual raises motorway noise',
            'Rear drums on lower trims feel entry-level'
          ],
          de: [
            'Wasserpumpe und Zündleiste altern typisch ab 100 Tkm',
            '13,2 s auf 100 km/h verlangen Schalten am Berg',
            '285 L Kofferraum sind für Urlaubsgepäck knapp',
            'Fehlender 6. Gang beim Handschalter hebt Lärmpegel',
            'Trommelbremsen hinten bei einfachen Ausstattungen'
          ],
          ru: [
            'Помпа и модуль зажигания изнашиваются к 100 тыс. км',
            'Разгон 13,2 с требует понижать передачи в горку',
            'Багажник 285 л тесноват для дальних поездок',
            'Без 6-й передачи на трассе повышенный шум',
            'Задние барабанные тормоза в младших версиях'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L I4 Naturally Aspirated (B14XEL)', de: '1.4L Reihenvierzylinder Sauger (B14XEL)', ru: '1.4L R4 Атмосферный (B14XEL)' },
          forcedInduction: '@na',
          injection: '@port',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '1,200 kg',
          sprint0100: '13.2 s',
          topSpeed: '175 km/h',
          peakTorque: '130 Nm @ 4,000 rpm',
          passingPunch: { en: 'Smooth · Needs Downshifts', de: 'Gleichmäßig · Braucht Drehzahl', ru: 'Ровная · Нужны обороты' },
          realWorldFuel: '5.8–6.6 L/100km',
          tankRange: '45 L (~730 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLow',
          timingDrive: '@chain',
          serviceWear: '@tierLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.3,
            badges: { en: ['B14XEL Workhorse', 'No Turbo / DMF'], de: ['B14XEL Dauerläufer', 'Ohne Turbo/ZMS'], ru: ['Ресурсный B14XEL', 'Без турбины'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.4L ECOTEC I4 Naturally Aspirated', de: '1.4L ECOTEC Reihenvierzylinder Sauger', ru: '1.4L ECOTEC R4 Атмосферный' } },
                  { k: 'engineCode', v: 'B14XEL / D14XEL' },
                  { k: 'displacement', v: '1,398 cc · I4 NA' },
                  { k: 'output', v: { en: '66 kW (90 HP)', de: '66 kW (90 PS)', ru: '66 кВт (90 л.с.)' } }
                ],
                note: { en: 'Proven Family 0 port-injected 1.4L — avoids turbo, HPFP, and carbon buildup headaches.', de: 'Bewährter Family-0-Saugrohreinspritzer — frei von Turbo-, Hochdruckpumpen- und Verkokungsrisiken.', ru: 'Проверенный мотор Family 0 без турбины, ТНВД и нагара на впускных клапанах.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Benchmark Simple Corsa E Engine — Long-Lived & Affordable',
                strengths: ['Simple port injection, iron block, and zero turbo complexity routinely pass 250,000 km.'],
                watchouts: ['Ignition coil pack rail, plastic thermostat/water-pump housing, and occasional cold timing-chain rattle past 130k km.'],
                beforeYouBuy: [
                  'Listen at cold start for quiet timing-chain operation.',
                  'Check coolant reservoir and water-pump seam for dried pink residue.',
                  'Confirm smooth acceleration without hesitation or misfires (coil rail test).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change (15,000 km max) & cabin filter', cost: '€140–€200', ifIgnored: 'Accelerated chain wear', damageCost: '€450+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs, coil rail check & brake fluid', cost: '€160–€260', ifIgnored: 'Misfires under load', damageCost: '€450–€750' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Water pump, thermostat housing & coolant flush', cost: '€260–€420', ifIgnored: 'Coolant loss & overheat', damageCost: '€1,200–€2,000' },
                  { tier: 'orange', km: '130,000–175,000 km / 9–12 yrs', action: 'Timing chain kit if cold rattle begins', cost: '€680–€980', ifIgnored: 'Chain skip / valve damage', damageCost: '€2,000–€3,000' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Clutch kit & rear coil springs/dampers', cost: '€540–€850', ifIgnored: 'Slipping clutch / MOT fail', damageCost: '€1,000+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Exhaust flex pipe & catalytic converter check', cost: '€450–€850', ifIgnored: 'Failed emissions test', damageCost: '€1,200+' }
                ]
              },
              de: {
                headline: 'Der unkomplizierteste Corsa-E-Motor — Langlebig & günstig',
                strengths: ['Saugrohreinspritzung, Graugussblock und fehlender Turbo schaffen problemlos 250.000 km+.'],
                watchouts: ['Zündleiste, Wasserpumpe/Thermostatgehäuse und gelegentliches Kettenrasseln ab 130 Tkm.'],
                beforeYouBuy: [
                  'Kaltstart ohne metallisches Steuerketten-Rasseln prüfen.',
                  'Kühlmittelbehälter und Wasserpumpe auf rosa Spuren kontrollieren.',
                  'Unter Last auf ruckfreie Gasannahme achten (Zündleiste).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel (max. 15 Tkm) & Innenraumfilter', cost: '140–200 €', ifIgnored: 'Erhöhter Kettenverschleiß', damageCost: '450 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen, Zündleiste & Bremsflüssigkeit', cost: '160–260 €', ifIgnored: 'Zündaussetzer unter Last', damageCost: '450–750 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Wasserpumpe, Thermostat & Kühlmittel', cost: '260–420 €', ifIgnored: 'Kühlmittelverlust & Überhitzung', damageCost: '1.200–2.000 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 9–12 J.', action: 'Steuerketten-Satz bei Kaltstart-Rasseln', cost: '680–980 €', ifIgnored: 'Kettensprung / Motorschaden', damageCost: '2.000–3.000 €' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Kupplungssatz & hintere Federn/Dämpfer', cost: '540–850 €', ifIgnored: 'Rutschende Kupplung / HU-Mangel', damageCost: '1.000 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Flexrohr & Katalysator prüfen', cost: '450–850 €', ifIgnored: 'AU-Mangel', damageCost: '1.200 €+' }
                ]
              },
              ru: {
                headline: 'Самый беспроблемный мотор Corsa E — ресурсный и доступный',
                strengths: ['Распределённый впрыск, чугунный блок и отсутствие турбины легко ходят 250 000+ км.'],
                watchouts: ['Модуль зажигания, помпа/термостат и возможный шум цепи после 130 тыс. км.'],
                beforeYouBuy: [
                  'Проверьте холодный старт на отсутствие звона цепи ГРМ.',
                  'Осмотрите бачок антифриза и помпу на следы подтёков.',
                  'Разгонитесь внатяг, чтобы исключить пропуски модуля зажигания.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодный сервис: масло и фильтр салона', cost: '€140–200', ifIgnored: 'Ускоренный износ цепи', damageCost: '€450+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи, модуль зажигания и тормозная жидкость', cost: '€160–260', ifIgnored: 'Пропуски зажигания', damageCost: '€450–750' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Помпа, термостат и антифриз', cost: '€260–420', ifIgnored: 'Перегрев и утечка', damageCost: '€1 200–2 000' },
                  { tier: 'orange', km: '130–175 тыс. км / 9–12 лет', action: 'Комплект цепи ГРМ при появлении звона', cost: '€680–980', ifIgnored: 'Перескок цепи', damageCost: '€2 000–3 000' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Сцепление и задние пружины/амортизаторы', cost: '€540–850', ifIgnored: 'Пробуксовка / провал ТО', damageCost: '€1 000+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Гофра выхлопа и проверка катализатора', cost: '€450–850', ifIgnored: 'Провал техосмотра', damageCost: '€1 200+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.4, badges: { en: ['Simple F17 5-MT', 'Low Cost'], de: ['Simples F17', 'Günstig'], ru: ['Простая F17', 'Недорогая'] } },
          buildQualityRust: { score: 7.1, badges: { en: ['Galvanized Shell', 'Check Springs'], de: ['Verzinkter Aufbau', 'Federn prüfen'], ru: ['Оцинкован', 'Проверить пружины'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Simple Bus', 'Check R3.0'], de: ['Einfache Elektrik', 'R3.0 testen'], ru: ['Простая сеть', 'Тест R3.0'] } },
          rideNoiseComfort: { score: 6.5, badges: { en: ['Supple City Ride', 'Calm Idle'], de: ['Komfortable Stadt', 'Ruhiger Lauf'], ru: ['Мягкий город', 'Тихий мотор'] } },
          interiorQualityFeatures: { score: 6.7, badges: { en: ['Soft-Touch Dash', 'Real Dials'], de: ['Weiches Cockpit', 'Echte Regler'], ru: ['Мягкая панель', 'Физ. крутилки'] } },
          visibilityManeuverability: { score: 7.7, badges: { en: ['10.6m Turning', 'City Mode'], de: ['10,6m Wendekreis', 'City-Modus'], ru: ['10,6м разворот', 'Режим City'] } },
          safetyProtection: { score: 6.6, badges: { en: ['4★ Euro NCAP', '6 Airbags'], de: ['4★ Euro NCAP', '6 Airbags'], ru: ['4★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['5-Door Entry', 'Tight Back'], de: ['5-Türer', 'Knapper Fond'], ru: ['5 дверей', 'Скромный ряд'] } },
          interiorBootSpace: { score: 5.5, badges: { en: ['285L City Boot', '60/40 Split'], de: ['285L Kofferraum', '60/40 Bank'], ru: ['Багажник 285л', 'Спинка 60/40'] } },
          payloadTowing: { score: 6.6, badges: { en: ['1,200 kg Braked', '75 kg Roof'], de: ['1.200 kg Zuglast', '75 kg Dach'], ru: ['Прицеп 1 200 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 3.8, badges: { en: ['13.2s 0–100 km/h', '175 km/h'], de: ['13,2s 0–100 km/h', '175 km/h'], ru: ['13,2с до 100', '175 км/ч'] } },
          midRangeTorquePassing: { score: 4.2, badges: { en: ['130 Nm @ 4,000', 'Downshift Needed'], de: ['130 Nm @ 4.000', 'Drehzahl nötig'], ru: ['130 Н·м @ 4 000', 'Нужны обороты'] } },
          handlingAgility: { score: 6.7, badges: { en: ['Predictable', 'City Agile'], de: ['Berechenbar', 'Handlich'], ru: ['Понятный', 'Манёвренный'] } },
          brakingPerformance: { score: 7.1, badges: { en: ['Rear Drums', '~37.0 m'], de: ['Trommel hinten', '~37,0 m'], ru: ['Барабаны сзади', '~37,0 м'] } },
          efficiencyFuel: { score: 7.4, badges: { en: ['5.8–6.6 L/100km', '45 L Tank'], de: ['5,8–6,6 L/100km', '45 L Tank'], ru: ['5,8–6,6 л/100 км', 'Бак 45 л'] } },
          taxInsuranceNorm: { score: 8.3, badges: { en: ['Euro 6', 'Low Tax'], de: ['Euro 6', 'Günstige Klasse'], ru: ['Euro 6', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 8.2,
            badges: { en: ['Cheap Parts', 'Simple Service'], de: ['Günstige Teile', 'Einfaches ТО'], ru: ['Дешёвые части', 'Простое ТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & gearbox oil check', de: 'Zündkerzen & Getriebeöl prüfen', ru: 'Свечи зажигания и проверка масла КПП' }, cost: '€130–€200' },
                { when: { en: '90,000 km / 6 yrs', de: '90.000 km / 6 Jahre', ru: '90 000 км / 6 лет' }, action: { en: 'Coolant flush & accessory belt', de: 'Kühlmittel & Keilrippenriemen', ru: 'Замена антифриза и приводного ремня' }, cost: '€160–€250' }
              ],
              critical: [
                { when: { en: '90,000–130,000 km', de: '90.000–130.000 km', ru: '90–130 тыс. км' }, action: { en: 'Water pump & thermostat housing', de: 'Wasserpumpe & Thermostatgehäuse', ru: 'Помпа и корпус термостата' }, cost: '€260–€420', risk: { en: 'Coolant leak & overheat', de: 'Kühlmittelverlust & Überhitzung', ru: 'Утечка антифриза и перегрев' }, damage: '€1,200–€2,000' },
                { when: { en: '100,000–150,000 km', de: '100.000–150.000 km', ru: '100–150 тыс. км' }, action: { en: 'Ignition coil rail replacement', de: 'Zündleiste erneuern', ru: 'Замена модуля зажигания' }, cost: '€180–€320', risk: { en: 'Misfires & catalyst heat', de: 'Aussetzer & Kat-Schaden', ru: 'Пропуски и вред катализатору' }, damage: '€900+' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['Best-Seller', 'Fast Resale'], de: ['Bestseller', 'Schnell verkauft'], ru: ['Хит продаж', 'Ликвидный'] } }
        }
      },
      {
        id: '1.4-lpg-90',
        defaultGearboxId: '5-mt-f17',
        gearboxes: [{ id: '5-mt-f17', isDefault: true }],
        buyerFitGroup: 'petrol-lpg',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 90,
        drivetrain: 'FWD',
        engineBadge: '1.4L LPG • 90 HP',
        engineSubLabel: {
          en: 'B14XEL Factory LPG (03/2015–08/2018) • 5-MT • 130 Nm',
          de: 'B14XEL Werks-LPG (03/2015–08/2018) • 5-Gang • 130 Nm',
          ru: 'B14XEL Заводское ГБО (03/2015–08/2018) • 5-МКПП • 130 Н·м'
        },
        originalMsrp: { en: '€16,340 New', de: '16.340 € Neu', ru: '€16 340 новый' },
        estUsedPrice: '€8,200',
        perkLabel: { en: 'Factory Hardened Valves • Ultra-Low Fuel Bill', de: 'Gehärtete Ventile • Extrem günstige Spritkosten', ru: 'Усиленные сёдла · Очень дешёвое топливо' },
        remarkablePositives: {
          en: [
            'Factory Landi Renzo LPG with hardened valve seats',
            'Dramatically lower fuel cost per 100 km on LPG',
            'Dual tanks deliver over 1,000 km combined range',
            'Low road tax and affordable Opel spare parts',
            'Clean Euro 6 status for all urban emission zones'
          ],
          de: [
            'Werks-Landi-Renzo-LPG mit gehärteten Ventilsitzen',
            'Deutlich niedrigere Kraftstoffkosten pro 100 km',
            'Doppeltank ermöglicht über 1.000 km Gesamtreichweite',
            'Günstige Steuer & Versicherung sowie billige Ersatzteile',
            'Euro-6-Benziner mit freier Fahrt in Umweltzonen'
          ],
          ru: [
            'Заводское ГБО Landi Renzo с усиленными сёдлами клапанов',
            'Заметная экономия на топливе на каждом километре',
            'Два бака дают более 1 000 км суммарного запаса хода',
            'Низкий налог и доступные запчасти Opel',
            'Чистый класс Euro 6 для всех эко-зон'
          ]
        },
        notableNegatives: {
          en: [
            'LPG injectors clog over time on dirty autogas',
            'Extra LPG filter and biennial gas-system inspection',
            'Modest 13.9 s sprint needs downshifts on hills',
            'Spare-wheel well occupied by toroidal LPG tank',
            'Higher motor-way revs without a 6th gear'
          ],
          de: [
            'LPG-Injektoren verschleißen bei schlechtem Gas schneller',
            'Zusätzliche LPG-Filter und regelmäßige Gasprüfung nötig',
            'Gemütliche 13,9 s auf 100 km/h erfordern Schalten',
            'Reserveradmulde durch Ringtank belegt',
            'Höhere Drehzahl auf der Autobahn ohne 6. Gang'
          ],
          ru: [
            'Газовые форсунки чувствительны к качеству топлива',
            'Требуются отдельные фильтры и поверка баллона ГБО',
            'Разгон 13,9 с требует понижения передач в горку',
            'Ниша запаски занята тороидальным баллоном',
            'Повышенные обороты на трассе без 6-й передачи'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L I4 ecoFLEX LPG (B14XEL)', de: '1.4L Reihenvierzylinder ecoFLEX LPG (B14XEL)', ru: '1.4L R4 ecoFLEX LPG (B14XEL)' },
          forcedInduction: '@na',
          injection: '@port',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '1,000 kg',
          sprint0100: '13.9 s',
          topSpeed: '175 km/h',
          peakTorque: '130 Nm @ 4,000 rpm',
          passingPunch: { en: 'Modest · Dual-Fuel Cruise', de: 'Gemütlich · Spar-Auslegung', ru: 'Спокойная · Для экономии' },
          realWorldFuel: '6.9–7.8 L/100km',
          tankRange: '45 L + 34 L LPG (~1,050 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLow',
          timingDrive: '@chain',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.0,
            badges: { en: ['Hardened Valves', 'Check LPG Rail'], de: ['Gehärtete Ventile', 'LPG-Rail prüfen'], ru: ['Усил. клапаны', 'Проверить рампу'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.4L ecoFLEX LPG I4 (Landi Renzo)', de: '1.4L ecoFLEX LPG Reihenvierzylinder', ru: '1.4L ecoFLEX LPG R4 (Landi Renzo)' } },
                  { k: 'engineCode', v: 'B14XEL (LPG)' },
                  { k: 'displacement', v: '1,398 cc · I4 LPG/Petrol' },
                  { k: 'output', v: { en: '66 kW (90 HP)', de: '66 kW (90 PS)', ru: '66 кВт (90 л.с.)' } }
                ],
                note: { en: 'Factory-engineered cylinder head with hardened valve seats resists LPG heat better than aftermarket kits.', de: 'Werkseitig gehärtete Ventilsitze und Ventile sind deutlich langlebiger als einfache Nachrüstungen.', ru: 'Заводская ГБЦ с усиленными сёдлами клапанов намного надёжнее кустарной установки ГБО.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Factory Dual-Fuel Commuter — Verify Gas Service History',
                strengths: ['Factory hardened cylinder head and simple port-injected base engine keep long-term fuel bills minimal.'],
                watchouts: ['Landi Renzo LPG injectors foul around 60–90k km on contaminated gas; vaporizer diaphragm ages past 100k km.'],
                beforeYouBuy: [
                  'Switch manually between petrol and LPG once fully warm and verify zero stutter.',
                  'Check valid biennial gas-system inspection stamp and rust-free underside of the LPG tank.',
                  'Verify cold-start chain quietness and coolant housing dryness.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil + LPG gas-phase filter service', cost: '€170–€240', ifIgnored: 'Clogged LPG injectors', damageCost: '€450+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs (LPG gap) & LPG rail clean/replace', cost: '€240–€420', ifIgnored: 'Gas misfires / lean run', damageCost: '€750–€1,200' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Water pump, thermostat & LPG vaporizer check', cost: '€320–€520', ifIgnored: 'Coolant or gas leak', damageCost: '€1,300+' },
                  { tier: 'orange', km: '130,000–175,000 km / 9–12 yrs', action: 'Timing chain check & LPG tank corrosion inspection', cost: '€650–€1,050', ifIgnored: 'Chain skip / MOT fail', damageCost: '€2,000+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Clutch kit & rear coil springs/dampers', cost: '€540–€850', ifIgnored: 'Slipping clutch', damageCost: '€1,000+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Gas-tank requalification or replacement & catalyst', cost: '€550–€1,100', ifIgnored: 'Failed gas safety test', damageCost: '€1,300+' }
                ]
              },
              de: {
                headline: 'Werks-Autogas-Sparmeister — Gas-Wartungshistorie prüfen',
                strengths: ['Werkseitig gehärteter Zylinderkopf und robuster Saugmotor senken die Kilometerkosten drastisch.'],
                watchouts: ['Landi-Renzo-Gasinjektoren verkoken nach 60–90 Tkm bei schlechtem Gas; Verdampfer-Membran altert ab 100 Tkm.'],
                beforeYouBuy: [
                  'Warmgefahren manuell zwischen Benzin und LPG umschalten — darf nicht ruckeln.',
                  'Gültige Gasprüfung (GAP/GSP) und Rostzustand des Unterflur-/Ringtanks prüfen.',
                  'Kaltstart-Kette und Wasserpumpe wie beim normalen 1.4er kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel + LPG-Gasfilter', cost: '170–240 €', ifIgnored: 'Verklebte Gasinjektoren', damageCost: '450 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen & LPG-Injektorleiste prüfen/tauschen', cost: '240–420 €', ifIgnored: 'Aussetzer im Gasbetrieb', damageCost: '750–1.200 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Wasserpumpe, Thermostat & LPG-Verdampfer', cost: '320–520 €', ifIgnored: 'Kühlmittel- oder Gasleck', damageCost: '1.300 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 9–12 J.', action: 'Steuerkette & LPG-Tank-Korrosion prüfen', cost: '650–1.050 €', ifIgnored: 'Kettensprung / HU-Mangel', damageCost: '2.000 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Kupplungssatz & hintere Federn/Dämpfer', cost: '540–850 €', ifIgnored: 'Rutschende Kupplung', damageCost: '1.000 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Tankprüfung/-tausch & Katalysator', cost: '550–1.100 €', ifIgnored: 'Keine HU/Gas-Plakette', damageCost: '1.300 €+' }
                ]
              },
              ru: {
                headline: 'Заводское ГБО для экономии — проверьте историю газового ТО',
                strengths: ['Усиленная заводская ГБЦ и простой атмосферник резко снижают стоимость километра.'],
                watchouts: ['Газовые форсунки Landi Renzo засоряются к 60–90 тыс. км; мембрана редуктора стареет после 100 тыс. км.'],
                beforeYouBuy: [
                  'На прогретом авто переключитесь между бензином и газом — рывков быть не должно.',
                  'Проверьте отметки о поверке ГБО и отсутствие коррозии на баллоне.',
                  'Оцените тишину цепи ГРМ на холодную и сухость помпы.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное ТО: масло и газовые фильтры LPG', cost: '€170–240', ifIgnored: 'Засорение газовых форсунок', damageCost: '€450+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи и чистка/замена рампы форсунок LPG', cost: '€240–420', ifIgnored: 'Пропуски на газе', damageCost: '€750–1 200' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Помпа, термостат и проверка редуктора ГБО', cost: '€320–520', ifIgnored: 'Утечка антифриза или газа', damageCost: '€1 300+' },
                  { tier: 'orange', km: '130–175 тыс. км / 9–12 лет', action: 'Проверка цепи ГРМ и коррозии баллона', cost: '€650–1 050', ifIgnored: 'Перескок цепи / провал ТО', damageCost: '€2 000+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Сцепление и задние пружины/амортизаторы', cost: '€540–850', ifIgnored: 'Пробуксовка сцепления', damageCost: '€1 000+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Освидетельствование/замена баллона и катализатор', cost: '€550–1 100', ifIgnored: 'Отказ допуска ГБО', damageCost: '€1 300+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.4, badges: { en: ['Simple F17 5-MT', 'Low Cost'], de: ['Simples F17', 'Günstig'], ru: ['Простая F17', 'Недорогая'] } },
          buildQualityRust: { score: 7.1, badges: { en: ['Galvanized Shell', 'Check Tank'], de: ['Verzinkter Aufbau', 'Tank prüfen'], ru: ['Оцинкован', 'Осмотр баллона'] } },
          electronicsReliability: { score: 7.1, badges: { en: ['Simple Bus', 'LPG Sensors'], de: ['Einfache Elektrik', 'LPG-Sensorik'], ru: ['Простая сеть', 'Датчики ГБО'] } },
          rideNoiseComfort: { score: 6.4, badges: { en: ['Supple City Ride', 'Heavier Rear'], de: ['Komfortable Stadt', 'Mehr Gewicht'], ru: ['Мягкий город', 'Тяжелее корма'] } },
          interiorQualityFeatures: { score: 6.7, badges: { en: ['Soft-Touch Dash', 'Real Dials'], de: ['Weiches Cockpit', 'Echte Regler'], ru: ['Мягкая панель', 'Физ. крутилки'] } },
          visibilityManeuverability: { score: 7.7, badges: { en: ['10.6m Turning', 'City Mode'], de: ['10,6m Wendekreis', 'City-Modus'], ru: ['10,6м разворот', 'Режим City'] } },
          safetyProtection: { score: 6.6, badges: { en: ['4★ Euro NCAP', '6 Airbags'], de: ['4★ Euro NCAP', '6 Airbags'], ru: ['4★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['5-Door Entry', 'Tight Back'], de: ['5-Türer', 'Knapper Fond'], ru: ['5 дверей', 'Скромный ряд'] } },
          interiorBootSpace: { score: 5.5, badges: { en: ['285L Boot', 'No Spare Well'], de: ['285L Kofferraum', 'Ringtank'], ru: ['Багажник 285л', 'Баллон в нише'] } },
          payloadTowing: { score: 6.2, badges: { en: ['1,000 kg Braked', '75 kg Roof'], de: ['1.000 kg Zuglast', '75 kg Dach'], ru: ['Прицеп 1 000 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 3.4, badges: { en: ['13.9s 0–100 km/h', '175 km/h'], de: ['13,9s 0–100 km/h', '175 km/h'], ru: ['13,9с до 100', '175 км/ч'] } },
          midRangeTorquePassing: { score: 4.2, badges: { en: ['130 Nm @ 4,000', 'Dual-Fuel'], de: ['130 Nm @ 4.000', 'Bi-Fuel'], ru: ['130 Н·м @ 4 000', 'Двухтопливный'] } },
          handlingAgility: { score: 6.6, badges: { en: ['Predictable', 'City Agile'], de: ['Berechenbar', 'Handlich'], ru: ['Понятный', 'Манёвренный'] } },
          brakingPerformance: { score: 7.1, badges: { en: ['Rear Drums', '~37.0 m'], de: ['Trommel hinten', '~37,0 m'], ru: ['Барабаны сзади', '~37,0 м'] } },
          efficiencyFuel: { score: 6.2, badges: { en: ['6.9–7.8 L/100km', 'Dual Tank'], de: ['6,9–7,8 L/100km', 'Doppeltank'], ru: ['6,9–7,8 л/100 км', 'Два бака'] } },
          taxInsuranceNorm: { score: 8.3, badges: { en: ['Euro 6', 'Low Tax'], de: ['Euro 6', 'Günstige Steuer'], ru: ['Euro 6', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 7.7,
            badges: { en: ['Cheap Base', 'LPG Filters'], de: ['Günstig', 'LPG-Service'], ru: ['Доступно', 'Сервис ГБО'] },
            repairGuide: {
              routine: [
                { when: { en: '30,000 km / 2 yrs', de: '30.000 km / 2 Jahre', ru: '30 000 км / 2 года' }, action: { en: 'LPG gas-phase & liquid-phase filter change', de: 'LPG-Gasphasen- & Flüssigphasenfilter', ru: 'Замена фильтров ГБО (жидкой и паровой фазы)' }, cost: '€70–€120' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & biennial gas safety test', de: 'Zündkerzen & Gasprüfung', ru: 'Свечи зажигания и поверка ГБО' }, cost: '€150–€240' }
              ],
              critical: [
                { when: { en: '70,000–110,000 km', de: '70.000–110.000 km', ru: '70–110 тыс. км' }, action: { en: 'Landi Renzo LPG injector rail', de: 'Landi-Renzo-LPG-Injektorleiste', ru: 'Рампа газовых форсунок Landi Renzo' }, cost: '€280–€480', risk: { en: 'Misfires & lean combustion', de: 'Aussetzer & Magerlauf', ru: 'Пропуски и бедная смесь' }, damage: '€1,100+' },
                { when: { en: '90,000–130,000 km', de: '90.000–130.000 km', ru: '90–130 тыс. км' }, action: { en: 'Water pump & thermostat housing', de: 'Wasserpumpe & Thermostatgehäuse', ru: 'Помпа и корпус термостата' }, cost: '€260–€420', risk: { en: 'Coolant leak & overheat', de: 'Kühlmittelverlust & Überhitzung', ru: 'Утечка антифриза и перегрев' }, damage: '€1,200+' }
              ]
            }
          },
          depreciationResale: { score: 7.7, badges: { en: ['Niche Saver', 'Steady Value'], de: ['Sparer-Tipp', 'Wertstabil'], ru: ['Для экономных', 'Стабильно'] } }
        }
      },
      {
        id: '1.0-turbo-90',
        defaultGearboxId: '6-mt-m1x',
        gearboxes: [{ id: '6-mt-m1x', isDefault: true }],
        buyerFitGroup: 'petrol-turbo-3cyl',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 90,
        drivetrain: 'FWD',
        engineBadge: '1.0L Turbo • 90 HP',
        engineSubLabel: {
          en: 'B10XFL 3-Cyl Direct Turbo (10/2014–08/2018) • 6-MT • 170 Nm',
          de: 'B10XFL 3-Zyl. Turbo (10/2014–08/2018) • 6-Gang • 170 Nm',
          ru: 'B10XFL 3-цил. Турбо (10/2014–08/2018) • 6-МКПП • 170 Н·м'
        },
        originalMsrp: { en: '€15,490 New', de: '15.490 € Neu', ru: '€15 490 новый' },
        estUsedPrice: '€8,900',
        perkLabel: { en: 'Balance Shaft Smoothness • 6-Speed M1X', de: 'Ausgleichswelle • Ruhiger 6-Gang-Antrieb', ru: 'Балансирный вал · Тихая 6-МКПП' },
        remarkablePositives: {
          en: [
            'Strong 170 Nm turbo pull beats the 1.4L NA easily',
            'Counter-rotating balance shaft keeps 3-cyl very quiet',
            'Slick 6-speed M1X gearbox drops motorway revs',
            'Very frugal 5.0–5.8 L/100km mixed consumption',
            'Low tax, insurance, and crisp city maneuverability'
          ],
          de: [
            'Kräftige 170 Nm schlagen den 1.4L-Sauger deutlich',
            'Ausgleichswelle hält den Dreizylinder sehr ruhig',
            'Knackiges 6-Gang-M1X senkt Autobahndrehzahlen',
            'Sehr sparsame 5,0–5,8 L/100km im Alltags-Mix',
            'Günstige Steuer & Versicherung und handliches Format'
          ],
          ru: [
            'Уверенные 170 Н·м заметно превосходят атмосферный 1.4',
            'Балансирный вал делает 3 цилиндра очень тихими',
            'Чёткая 6-ст. МКПП M1X снижает обороты на трассе',
            'Экономичные 5,0–5,8 л/100 км в смешанном цикле',
            'Низкий налог и отличная городская манёвренность'
          ]
        },
        notableNegatives: {
          en: [
            'Direct injection needs dexos1 Gen2 oil against LSPI',
            'Intake valves collect carbon on short urban hops',
            'Higher turbo and HPFP repair risk past 150k km',
            '285 L boot feels compact for family holidays',
            'Rear drums on early non-turbo-spec trims'
          ],
          de: [
            'Direkteinspritzer braucht dexos1-Gen2-Öl gegen LSPI',
            'Einlassventile verkoken bei reinem Kurzstreckenprofil',
            'Höheres Turbo- und Injektor-Risiko ab 150 Tkm',
            '285 L Kofferraum sind für Familienurlaub knapp',
            'Seltener auf dem Gebrauchtmarkt als der 1.4L-Sauger'
          ],
          ru: [
            'Прямой впрыск требует масла dexos1 Gen2 от LSPI',
            'Нагар на впускных клапанах от коротких поездок',
            'Выше риск ремонта турбины и ТНВД после 150 тыс. км',
            'Багажник 285 л тесноват для семейных путешествий',
            'Реже встречается на вторичке, чем атмосферный 1.4'
          ]
        },
        specOverrides: {
          engineName: { en: '1.0L I3 Turbo DI (B10XFL)', de: '1.0L 3-Zyl. Turbo Direkteinspr. (B10XFL)', ru: '1.0L R3 Турбо DI (B10XFL)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,200 kg',
          sprint0100: '11.9 s',
          topSpeed: '180 km/h',
          peakTorque: '170 Nm @ 1,800 rpm',
          passingPunch: { en: 'Crisp Low-End Turbo Pull', de: 'Elastischer Turbo-Durchzug', ru: 'Бодрая тяга с низов' },
          realWorldFuel: '5.0–5.8 L/100km',
          tankRange: '45 L (~830 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierVeryLow',
          timingDrive: '@chain',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.7,
            badges: { en: ['B10XFL 3-Cyl', 'Use dexos1 Gen2'], de: ['B10XFL 3-Zyl.', 'dexos1 Gen2'], ru: ['B10XFL 3-цил.', 'Масло dexos1 Gen2'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.0L SIDI EcoTEC I3 Turbo', de: '1.0L SIDI EcoTEC 3-Zyl. Turbo', ru: '1.0L SIDI EcoTEC R3 Турбо' } },
                  { k: 'engineCode', v: 'B10XFL' },
                  { k: 'displacement', v: '999 cc · I3 Turbo DI' },
                  { k: 'output', v: { en: '66 kW (90 HP)', de: '66 kW (90 PS)', ru: '66 кВт (90 л.с.)' } }
                ],
                note: { en: 'Modern aluminum SGE 3-cylinder with balance shaft; avoid pre-2017 dexos2 oil to prevent LSPI.', de: 'Moderner Alu-Dreizylinder mit Ausgleichswelle; zwingend dexos1-Gen2-Öl gegen LSPI nutzen.', ru: 'Современный алюминиевый мотор с балансирным валом; строго используйте масло dexos1 Gen2 от LSPI.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Modern 3-Cylinder Turbo — Strictly Needs dexos1 Gen2 Oil',
                strengths: ['Smooth balance-shaft refinement, low cruising consumption, and solid timing-chain durability on short oil intervals.'],
                watchouts: ['Direct injection LSPI risk on outdated oil spec; occasional ignition coil and wastegate actuator faults.'],
                beforeYouBuy: [
                  'Verify oil-change invoices list dexos1 Gen2 / Gen3 specification.',
                  'Accelerate firmly from 2,000 rpm in 4th gear to check for jerky hesitation or knock.',
                  'Check cold start for smooth idle and quiet timing chain.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual dexos1 Gen2/Gen3 oil (12–15k km max)', cost: '€160–€230', ifIgnored: 'LSPI ring stress & chain wear', damageCost: '€1,500+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Iridium spark plugs & brake fluid flush', cost: '€190–€290', ifIgnored: 'Misfires under boost', damageCost: '€500–€850' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Intake valve carbon check & coolant flush', cost: '€320–€520', ifIgnored: 'Rough idle & power drop', damageCost: '€900+' },
                  { tier: 'orange', km: '130,000–175,000 km / 9–12 yrs', action: 'Clutch kit & rear springs/dampers', cost: '€560–€880', ifIgnored: 'Slipping clutch / MOT fail', damageCost: '€1,000+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Water pump, coils & timing chain check', cost: '€580–€980', ifIgnored: 'Coolant loss or chain rattle', damageCost: '€2,000+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Turbocharger / wastegate & catalytic check', cost: '€650–€1,250', ifIgnored: 'Boost loss / failed emissions', damageCost: '€2,000+' }
                ]
              },
              de: {
                headline: 'Moderner 3-Zylinder-Turbo — Zwingend dexos1-Gen2-Öl nutzen',
                strengths: ['Sehr kultivierter Lauf mit Ausgleichswelle, niedriger Verbrauch und gute Kettenhaltbarkeit bei kurzem Intervall.'],
                watchouts: ['LSPI-Risiko bei falschem Öl; gelegentlich Zündspulen oder Wastegate-Aktuator.'],
                beforeYouBuy: [
                  'Ölwechsel-Rechnungen auf korrekte dexos1-Gen2/Gen3-Freigabe prüfen.',
                  'Im 4. Gang ab 2.000 U/min kräftig beschleunigen — muss ohne Ruckeln ziehen.',
                  'Kaltstart auf ruhigen Leerlauf und leise Steuerkette kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher dexos1-Ölwechsel (max. 15 Tkm)', cost: '160–230 €', ifIgnored: 'LSPI-Stress & Kettenverschleiß', damageCost: '1.500 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Iridium-Zündkerzen & Bremsflüssigkeit', cost: '190–290 €', ifIgnored: 'Aussetzer unter Ladedruck', damageCost: '500–850 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Einlassventil-Check & Kühlmittelwechsel', cost: '320–520 €', ifIgnored: 'Unrunder Lauf & Leistungsverlust', damageCost: '900 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 9–12 J.', action: 'Kupplungssatz & hintere Federn/Dämpfer', cost: '560–880 €', ifIgnored: 'Rutschende Kupplung / HU-Mangel', damageCost: '1.000 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Wasserpumpe, Zündspulen & Kettenprüfung', cost: '580–980 €', ifIgnored: 'Kühlmittelverlust oder Rasseln', damageCost: '2.000 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Turbolader / Wastegate & Kat prüfen', cost: '650–1.250 €', ifIgnored: 'Ladedruckverlust / AU-Mangel', damageCost: '2.000 €+' }
                ]
              },
              ru: {
                headline: 'Современный 3-цил. турбо — строго масло dexos1 Gen2',
                strengths: ['Плавная работа с балансирным валом, низкий расход и крепкая цепь при частой замене масла.'],
                watchouts: ['Риск LSPI на неподходящем масле; иногда выходят из строя катушки и актуатор турбины.'],
                beforeYouBuy: [
                  'Проверьте в сервисных бумагах допуск масла dexos1 Gen2 / Gen3.',
                  'Разгонитесь в пол с 2 000 об/мин на 4-й передаче — рывков быть не должно.',
                  'Послушайте холодный пуск на ровность работы и тишину цепи.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное масло dexos1 Gen2/Gen3 (до 15 тыс. км)', cost: '€160–230', ifIgnored: 'Риск LSPI и износ цепи', damageCost: '€1 500+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Иридиевые свечи и тормозная жидкость', cost: '€190–290', ifIgnored: 'Пропуски под наддувом', damageCost: '€500–850' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Осмотр нагара на клапанах и антифриз', cost: '€320–520', ifIgnored: 'Неровный холостой ход', damageCost: '€900+' },
                  { tier: 'orange', km: '130–175 тыс. км / 9–12 лет', action: 'Сцепление и задние пружины/амортизаторы', cost: '€560–880', ifIgnored: 'Пробуксовка / провал ТО', damageCost: '€1 000+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Помпа, катушки и проверка цепи ГРМ', cost: '€580–980', ifIgnored: 'Утечка антифриза / шум цепи', damageCost: '€2 000+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Ревизия турбины, актуатора и катализатора', cost: '€650–1 250', ifIgnored: 'Потеря тяги / провал ТО', damageCost: '€2 000+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.7, badges: { en: ['Slick M1X 6-MT', 'Low Fault Rate'], de: ['Präzises M1X', 'Robust'], ru: ['Чёткая M1X', 'Надёжная'] } },
          buildQualityRust: { score: 7.1, badges: { en: ['Galvanized Shell', 'Check Springs'], de: ['Verzinkter Aufbau', 'Federn prüfen'], ru: ['Оцинкован', 'Проверить пружины'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Simple Bus', 'Check R3.0'], de: ['Einfache Elektrik', 'R3.0 testen'], ru: ['Простая сеть', 'Тест R3.0'] } },
          rideNoiseComfort: { score: 7.0, badges: { en: ['Quiet 6th Gear', 'Smooth 3-Cyl'], de: ['Leiser 6. Gang', 'Ruhiger 3-Zyl.'], ru: ['Тихая 6-я пер.', 'Плавный R3'] } },
          interiorQualityFeatures: { score: 6.7, badges: { en: ['Soft-Touch Dash', 'Real Dials'], de: ['Weiches Cockpit', 'Echte Regler'], ru: ['Мягкая панель', 'Физ. крутилки'] } },
          visibilityManeuverability: { score: 7.7, badges: { en: ['10.6m Turning', 'City Mode'], de: ['10,6m Wendekreis', 'City-Modus'], ru: ['10,6м разворот', 'Режим City'] } },
          safetyProtection: { score: 6.6, badges: { en: ['4★ Euro NCAP', '6 Airbags'], de: ['4★ Euro NCAP', '6 Airbags'], ru: ['4★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['5-Door Entry', 'Tight Back'], de: ['5-Türer', 'Knapper Fond'], ru: ['5 дверей', 'Скромный ряд'] } },
          interiorBootSpace: { score: 5.5, badges: { en: ['285L City Boot', '60/40 Split'], de: ['285L Kofferraum', '60/40 Bank'], ru: ['Багажник 285л', 'Спинка 60/40'] } },
          payloadTowing: { score: 6.6, badges: { en: ['1,200 kg Braked', '75 kg Roof'], de: ['1.200 kg Zuglast', '75 kg Dach'], ru: ['Прицеп 1 200 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 4.7, badges: { en: ['11.9s 0–100 km/h', '180 km/h'], de: ['11,9s 0–100 km/h', '180 km/h'], ru: ['11,9с до 100', '180 км/ч'] } },
          midRangeTorquePassing: { score: 5.4, badges: { en: ['170 Nm @ 1,800', 'Strong Low-End'], de: ['170 Nm @ 1.800', 'Guter Durchzug'], ru: ['170 Н·м @ 1 800', 'Бодрые низы'] } },
          handlingAgility: { score: 6.8, badges: { en: ['Light Nose', 'Agile City'], de: ['Leichte Front', 'Handlich'], ru: ['Лёгкий передок', 'Манёвренный'] } },
          brakingPerformance: { score: 7.1, badges: { en: ['Vent. Discs Front', '~36.8 m'], de: ['Scheiben vorn', '~36,8 m'], ru: ['Диски спереди', '~36,8 м'] } },
          efficiencyFuel: { score: 8.2, badges: { en: ['5.0–5.8 L/100km', '45 L Tank'], de: ['5,0–5,8 L/100km', '45 L Tank'], ru: ['5,0–5,8 л/100 км', 'Бак 45 л'] } },
          taxInsuranceNorm: { score: 8.6, badges: { en: ['Euro 6', 'Very Low Tax'], de: ['Euro 6', 'Sehr günstig'], ru: ['Euro 6', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['dexos1 Oil', '6-MT Durable'], de: ['dexos1-Öl', 'Robustes M1X'], ru: ['Масло dexos1', 'Крепкая M1X'] },
            repairGuide: {
              routine: [
                { when: { en: '15,000 km / 1 yr', de: '15.000 km / 1 Jahr', ru: '15 000 км / 1 год' }, action: { en: 'dexos1 Gen2/Gen3 oil service (LSPI protection)', de: 'dexos1-Gen2/Gen3-Ölwechsel (LSPI-Schutz)', ru: 'Замена масла dexos1 Gen2/Gen3 (защита от LSPI)' }, cost: '€160–€230' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Iridium spark plugs & gearbox oil check', de: 'Iridium-Kerzen & Getriebeöl prüfen', ru: 'Иридиевые свечи и проверка масла КПП' }, cost: '€180–€270' }
              ],
              critical: [
                { when: { en: '90,000–130,000 km', de: '90.000–130.000 km', ru: '90–130 тыс. км' }, action: { en: 'Intake valve carbon clean (direct injection)', de: 'Einlassventil-Reinigung (Direkteinspritzung)', ru: 'Чистка впускных клапанов от нагара' }, cost: '€320–€520', risk: { en: 'Rough idle & misfires', de: 'Unrunder Lauf & Aussetzer', ru: 'Неровная работа и пропуски' }, damage: '€900+' },
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'Turbo wastegate actuator / ignition coils', de: 'Wastegate-Aktuator / Zündspulen', ru: 'Актуатор турбины / катушки зажигания' }, cost: '€240–€580', risk: { en: 'Limp mode & boost drop', de: 'Notlauf & Ladedruckverlust', ru: 'Потеря тяги и аварийный режим' }, damage: '€1,400+' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['Modern Choice', 'Good Demand'], de: ['Modern & gesucht', 'Stabil'], ru: ['Современный', 'Хороший спрос'] } }
        }
      },
      {
        id: '1.0-turbo-115',
        defaultGearboxId: '6-mt-m1x',
        gearboxes: [{ id: '6-mt-m1x', isDefault: true }],
        buyerFitGroup: 'petrol-turbo-3cyl',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 115,
        drivetrain: 'FWD',
        engineBadge: '1.0L Turbo • 115 HP',
        engineSubLabel: {
          en: 'B10XFT 3-Cyl Direct Turbo (10/2014–08/2018) • 6-MT • 170 Nm',
          de: 'B10XFT 3-Zyl. Turbo (10/2014–08/2018) • 6-Gang • 170 Nm',
          ru: 'B10XFT 3-цил. Турбо (10/2014–08/2018) • 6-МКПП • 170 Н·м'
        },
        originalMsrp: { en: '€16,390 New', de: '16.390 € Neu', ru: '€16 390 новый' },
        estUsedPrice: '€9,500',
        perkLabel: { en: 'Sweet-Spot Daily • 10.3 s Sprint & 6-MT', de: 'Alltags-Sweet-Spot • 10,3 s & 6-Gang', ru: 'Оптимум · 10,3 с и 6-МКПП' },
        remarkablePositives: {
          en: [
            'Lively 10.3 s sprint with smooth balance-shaft 3-cyl',
            'Crisp 6-speed M1X gearbox avoids M32 bearing risks',
            'Frugal 5.2–6.0 L/100km mixed fuel consumption',
            'Very low Euro 6 road tax and moderate insurance',
            'Agile city turning with confident autobahn pace'
          ],
          de: [
            'Spritzige 10,3 s mit laufruhigem 3-Zyl. Turbo',
            'Knackiges M1X-6-Gang ohne M32-Lagerschwäche',
            'Sparsame 5,2–6,0 L/100km im Praxis-Mix',
            'Sehr günstige Euro-6-Steuer und moderate Klasse',
            'Handlich in der Stadt und flott auf der Autobahn'
          ],
          ru: [
            'Бодрый разгон 10,3 с с тихим 3-цил. турбомотором',
            'Чёткая 6-ст. МКПП M1X без слабых мест M32',
            'Экономичные 5,2–6,0 л/100 км в реальном цикле',
            'Низкий налог Euro 6 и умеренная страховка',
            'Лёгкая в городе и уверенная на трассе'
          ]
        },
        notableNegatives: {
          en: [
            'Strictly requires dexos1 Gen2 oil against LSPI',
            'Direct injection collects intake carbon on short trips',
            'More complex turbo/HPFP upkeep than 1.4L NA',
            'Compact 285 L boot for larger family trips',
            'Slightly firmer ride with larger optional alloys'
          ],
          de: [
            'Braucht zwingend dexos1-Gen2-Öl gegen LSPI',
            'Einlassventile verkoken bei vielen Kurzstrecken',
            'Höhere Komplexität als beim einfachen 1.4L-Sauger',
            '285 L Kofferraum bleiben klassentypisch kompakt',
            'Mit großen Alufelgen etwas straffere Abstimmung'
          ],
          ru: [
            'Требует строго масло dexos1 Gen2 от LSPI',
            'Нагар на клапанах при коротких городских поездках',
            'Сложнее в ремонте простого атмосферника 1.4',
            'Скромный багажник 285 л для дальних поездок',
            'С крупными дисками подвеска становится жёстче'
          ]
        },
        specOverrides: {
          engineName: { en: '1.0L I3 Turbo DI (B10XFT)', de: '1.0L 3-Zyl. Turbo Direkteinspr. (B10XFT)', ru: '1.0L R3 Турбо DI (B10XFT)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,200 kg',
          sprint0100: '10.3 s',
          topSpeed: '195 km/h',
          peakTorque: '170 Nm @ 1,800 rpm',
          passingPunch: { en: 'Punchy · Best Daily Balance', de: 'Spritzig · Beste Balance', ru: 'Бодрая · Лучший баланс' },
          realWorldFuel: '5.2–6.0 L/100km',
          tankRange: '45 L (~800 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLow',
          timingDrive: '@chain',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.5,
            badges: { en: ['B10XFT 115 HP', 'Use dexos1 Gen2'], de: ['B10XFT 115 PS', 'dexos1 Gen2'], ru: ['B10XFT 115 л.с.', 'Масло dexos1'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.0L SIDI EcoTEC I3 Turbo (115 HP)', de: '1.0L SIDI EcoTEC 3-Zyl. Turbo (115 PS)', ru: '1.0L SIDI EcoTEC R3 Турбо (115 л.с.)' } },
                  { k: 'engineCode', v: 'B10XFT' },
                  { k: 'displacement', v: '999 cc · I3 Turbo DI' },
                  { k: 'output', v: { en: '85 kW (115 HP)', de: '85 kW (115 PS)', ru: '85 кВт (115 л.с.)' } }
                ],
                note: { en: 'Higher-output tune of the smooth SGE 3-cylinder; stick strictly to dexos1 Gen2/Gen3 oil.', de: 'Stärkere Ausbaustufe des laufruhigen SGE-Dreizylinders; zwingend dexos1 Gen2/Gen3 nutzen.', ru: 'Старшая версия 3-цилиндрового мотора SGE; обязательно масло dexos1 Gen2/Gen3.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Corsa E All-Round Sweet Spot — Feed It dexos1 Gen2 Oil',
                strengths: ['115 HP with 6-speed M1X turns the Corsa E into a brisk, economical motorway cruiser.'],
                watchouts: ['Direct injection LSPI risk on outdated oil; ignition coils and turbo wastegate wear on higher-mileage units.'],
                beforeYouBuy: [
                  'Confirm service stamps specify dexos1 Gen2/Gen3 oil.',
                  'Pull firmly from 2,000 rpm in 4th gear to rule out knocking or hesitation.',
                  'Inspect coolant level and listen to cold-start chain quietness.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual dexos1 Gen2/Gen3 oil (12–15k km max)', cost: '€160–€230', ifIgnored: 'LSPI ring stress & chain wear', damageCost: '€1,500+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Iridium spark plugs & brake fluid flush', cost: '€190–€290', ifIgnored: 'Misfires under boost', damageCost: '€500–€850' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Intake valve carbon clean & coolant flush', cost: '€320–€520', ifIgnored: 'Rough idle & power drop', damageCost: '€900+' },
                  { tier: 'orange', km: '130,000–175,000 km / 9–12 yrs', action: 'Clutch kit & rear springs/dampers', cost: '€560–€880', ifIgnored: 'Slipping clutch / MOT fail', damageCost: '€1,000+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Water pump, coils & timing chain check', cost: '€580–€980', ifIgnored: 'Coolant loss or chain rattle', damageCost: '€2,000+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Turbocharger / wastegate & catalytic check', cost: '€650–€1,250', ifIgnored: 'Boost loss / failed emissions', damageCost: '€2,000+' }
                ]
              },
              de: {
                headline: 'Der beste Alltags-Corsa-E — Zwingend dexos1-Gen2-Öl beachten',
                strengths: ['115 PS mit dem M1X-6-Gang machen den Corsa E lebendig, ruhig und sparsam auf der Autobahn.'],
                watchouts: ['LSPI-Risiko bei falschem Öl; Zündspulen und Wastegate altern bei hohen Laufleistungen.'],
                beforeYouBuy: [
                  'Im Serviceheft oder auf Rechnungen auf dexos1-Gen2/Gen3-Öl achten.',
                  'Im 4. Gang ab 2.000 U/min kräftig durchbeschleunigen — kein Ruckeln zulassen.',
                  'Kaltstart-Kette und Kühlmittelstand kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher dexos1-Ölwechsel (max. 15 Tkm)', cost: '160–230 €', ifIgnored: 'LSPI-Stress & Kettenverschleiß', damageCost: '1.500 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Iridium-Zündkerzen & Bremsflüssigkeit', cost: '190–290 €', ifIgnored: 'Aussetzer unter Ladedruck', damageCost: '500–850 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Einlassventil-Check & Kühlmittelwechsel', cost: '320–520 €', ifIgnored: 'Unrunder Lauf & Leistungsverlust', damageCost: '900 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 9–12 J.', action: 'Kupplungssatz & hintere Federn/Dämpfer', cost: '560–880 €', ifIgnored: 'Rutschende Kupplung / HU-Mangel', damageCost: '1.000 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Wasserpumpe, Zündspulen & Kettenprüfung', cost: '580–980 €', ifIgnored: 'Kühlmittelverlust oder Rasseln', damageCost: '2.000 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Turbolader / Wastegate & Kat prüfen', cost: '650–1.250 €', ifIgnored: 'Ladedruckverlust / AU-Mangel', damageCost: '2.000 €+' }
                ]
              },
              ru: {
                headline: 'Оптимальный Corsa E на каждый день — масло dexos1 Gen2 обязательно',
                strengths: ['115 л.с. и 6-ст. МКПП M1X превращают Corsa E в бодрый и экономичный автомобиль для трассы.'],
                watchouts: ['Риск LSPI на старом допуске масла; со временем изнашиваются катушки и актуатор турбины.'],
                beforeYouBuy: [
                  'Убедитесь в использовании масла dexos1 Gen2 / Gen3.',
                  'Проверьте разгон в пол с 2 000 об/мин на 4-й передаче без рывков.',
                  'Послушайте цепь на холодную и проверьте уровень антифриза.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное масло dexos1 Gen2/Gen3 (до 15 тыс. км)', cost: '€160–230', ifIgnored: 'Риск LSPI и износ цепи', damageCost: '€1 500+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Иридиевые свечи и тормозная жидкость', cost: '€190–290', ifIgnored: 'Пропуски под наддувом', damageCost: '€500–850' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Чистка нагара на клапанах и антифриз', cost: '€320–520', ifIgnored: 'Неровный холостой ход', damageCost: '€900+' },
                  { tier: 'orange', km: '130–175 тыс. км / 9–12 лет', action: 'Сцепление и задние пружины/амортизаторы', cost: '€560–880', ifIgnored: 'Пробуксовка / провал ТО', damageCost: '€1 000+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Помпа, катушки и проверка цепи ГРМ', cost: '€580–980', ifIgnored: 'Утечка антифриза / шум цепи', damageCost: '€2 000+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Ревизия турбины, актуатора и катализатора', cost: '€650–1 250', ifIgnored: 'Потеря тяги / провал ТО', damageCost: '€2 000+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.7, badges: { en: ['Slick M1X 6-MT', 'Low Fault Rate'], de: ['Präzises M1X', 'Robust'], ru: ['Чёткая M1X', 'Надёжная'] } },
          buildQualityRust: { score: 7.1, badges: { en: ['Galvanized Shell', 'Check Springs'], de: ['Verzinkter Aufbau', 'Federn prüfen'], ru: ['Оцинкован', 'Проверить пружины'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Simple Bus', 'Check R3.0'], de: ['Einfache Elektrik', 'R3.0 testen'], ru: ['Простая сеть', 'Тест R3.0'] } },
          rideNoiseComfort: { score: 7.0, badges: { en: ['Quiet 6th Gear', 'Smooth 3-Cyl'], de: ['Leiser 6. Gang', 'Ruhiger 3-Zyl.'], ru: ['Тихая 6-я пер.', 'Плавный R3'] } },
          interiorQualityFeatures: { score: 6.7, badges: { en: ['Soft-Touch Dash', 'Real Dials'], de: ['Weiches Cockpit', 'Echte Regler'], ru: ['Мягкая панель', 'Физ. крутилки'] } },
          visibilityManeuverability: { score: 7.7, badges: { en: ['10.6m Turning', 'City Mode'], de: ['10,6m Wendekreis', 'City-Modus'], ru: ['10,6м разворот', 'Режим City'] } },
          safetyProtection: { score: 6.6, badges: { en: ['4★ Euro NCAP', '6 Airbags'], de: ['4★ Euro NCAP', '6 Airbags'], ru: ['4★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['5-Door Entry', 'Tight Back'], de: ['5-Türer', 'Knapper Fond'], ru: ['5 дверей', 'Скромный ряд'] } },
          interiorBootSpace: { score: 5.5, badges: { en: ['285L City Boot', '60/40 Split'], de: ['285L Kofferraum', '60/40 Bank'], ru: ['Багажник 285л', 'Спинка 60/40'] } },
          payloadTowing: { score: 6.6, badges: { en: ['1,200 kg Braked', '75 kg Roof'], de: ['1.200 kg Zuglast', '75 kg Dach'], ru: ['Прицеп 1 200 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 5.9, badges: { en: ['10.3s 0–100 km/h', '195 km/h'], de: ['10,3s 0–100 km/h', '195 km/h'], ru: ['10,3с до 100', '195 км/ч'] } },
          midRangeTorquePassing: { score: 5.4, badges: { en: ['170 Nm @ 1,800', 'Brisk Passing'], de: ['170 Nm @ 1.800', 'Flotter Durchzug'], ru: ['170 Н·м @ 1 800', 'Уверенный обгон'] } },
          handlingAgility: { score: 6.9, badges: { en: ['Light Nose', 'Agile B-Roads'], de: ['Leichte Front', 'Handlich'], ru: ['Лёгкий передок', 'Живой'] } },
          brakingPerformance: { score: 7.1, badges: { en: ['Vent. Discs Front', '~36.5 m'], de: ['Scheiben vorn', '~36,5 m'], ru: ['Диски спереди', '~36,5 м'] } },
          efficiencyFuel: { score: 8.0, badges: { en: ['5.2–6.0 L/100km', '45 L Tank'], de: ['5,2–6,0 L/100km', '45 L Tank'], ru: ['5,2–6,0 л/100 км', 'Бак 45 л'] } },
          taxInsuranceNorm: { score: 8.3, badges: { en: ['Euro 6', 'Low Tax'], de: ['Euro 6', 'Günstige Steuer'], ru: ['Euro 6', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 7.5,
            badges: { en: ['dexos1 Oil', '6-MT Durable'], de: ['dexos1-Öl', 'Robustes M1X'], ru: ['Масло dexos1', 'Крепкая M1X'] },
            repairGuide: {
              routine: [
                { when: { en: '15,000 km / 1 yr', de: '15.000 km / 1 Jahr', ru: '15 000 км / 1 год' }, action: { en: 'dexos1 Gen2/Gen3 oil service (LSPI protection)', de: 'dexos1-Gen2/Gen3-Ölwechsel (LSPI-Schutz)', ru: 'Замена масла dexos1 Gen2/Gen3 (защита от LSPI)' }, cost: '€160–€230' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Iridium spark plugs & gearbox oil check', de: 'Iridium-Kerzen & Getriebeöl prüfen', ru: 'Иридиевые свечи и проверка масла КПП' }, cost: '€180–€270' }
              ],
              critical: [
                { when: { en: '90,000–130,000 km', de: '90.000–130.000 km', ru: '90–130 тыс. км' }, action: { en: 'Intake valve carbon clean (direct injection)', de: 'Einlassventil-Reinigung (Direkteinspritzung)', ru: 'Чистка впускных клапанов от нагара' }, cost: '€320–€520', risk: { en: 'Rough idle & misfires', de: 'Unrunder Lauf & Aussetzer', ru: 'Неровная работа и пропуски' }, damage: '€900+' },
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'Turbo wastegate actuator / ignition coils', de: 'Wastegate-Aktuator / Zündspulen', ru: 'Актуатор турбины / катушки зажигания' }, cost: '€240–€580', risk: { en: 'Limp mode & boost drop', de: 'Notlauf & Ladedruckverlust', ru: 'Потеря тяги и аварийный режим' }, damage: '€1,400+' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['Sweet-Spot Trim', 'Fast Resale'], de: ['Sehr gefragt', 'Schnell verkauft'], ru: ['Оптимум', 'Ликвидный'] } }
        }
      },
      {
        id: '1.4-turbo-100',
        defaultGearboxId: '6-mt-m32',
        gearboxes: [{ id: '6-mt-m32', isDefault: true }],
        buyerFitGroup: 'petrol-turbo-4cyl',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 100,
        drivetrain: 'FWD',
        engineBadge: '1.4L Turbo • 100 HP',
        engineSubLabel: {
          en: 'B14NEJ Port-Inj. Turbo (10/2014–08/2019) • 6-MT • 200 Nm',
          de: 'B14NEJ Saugrohr-Turbo (10/2014–08/2019) • 6-Gang • 200 Nm',
          ru: 'B14NEJ Турбо (распред.) (10/2014–08/2019) • 6-МКПП • 200 Н·м'
        },
        originalMsrp: { en: '€15,890 New', de: '15.890 € Neu', ru: '€15 890 новый' },
        estUsedPrice: '€9,100',
        perkLabel: { en: '200 Nm Effortless Pull • Port Injection', de: '200 Nm Durchzug • Saugrohreinspritzung', ru: 'Тяга 200 Н·м · Без нагара' },
        remarkablePositives: {
          en: [
            'Port-injected turbo avoids intake-valve carbon buildup',
            'Strong 200 Nm torque makes highway overtaking easy',
            'Smooth four-cylinder refinement over 3-cyl rivals',
            '6-speed gearbox lowers motorway cruising rpm',
            'Low-stress detuned iron block with tuning headroom'
          ],
          de: [
            'Saugrohr-Turbo ohne Verkokungsrisiko an Einlassventilen',
            'Kräftige 200 Nm sorgen für entspanntes Überholen',
            'Ruhiger Vierzylinder-Lauf im Vergleich zu 3-Zylindern',
            '6-Gang-Getriebe senkt Autobahndrehzahlen spürbar',
            'Entspannt abgestimmter Graugussblock mit Reserven'
          ],
          ru: [
            'Распределённый впрыск защищает клапаны от нагара',
            'Тяговитые 200 Н·м упрощают обгоны на трассе',
            'Более ровный ход 4 цилиндров против 3-цилиндровых',
            '6-ст. МКПП снижает обороты на магистрали',
            'Дефорсированный чугунный блок с большим запасом'
          ]
        },
        notableNegatives: {
          en: [
            'M32 Gen2 gearbox bearings still need a test-drive listen',
            'Water pump, PCV valve cover, and coolant pipes age',
            'Heavier 4-cyl fuel burn than the 1.0L Turbo',
            'Higher insurance class than 1.2L/1.4L NA trims',
            'Modest 285 L boot for family luggage'
          ],
          de: [
            'M32-Gen2-Getriebelager vor Kauf im 5./6. Gang prüfen',
            'Wasserpumpe, Ventildeckel-PCV und Kühlleitungen altern',
            'Höherer Verbrauch als beim kleinen 1.0L Turbo',
            'Höhere Versicherungseinstufung als die Sauger',
            '285 L Kofferraum bleiben klassentypisch kompakt'
          ],
          ru: [
            'Подшипники МКПП M32 Gen2 нужно слушать перед покупкой',
            'Со временем текут помпа, клапан ВКГ и трубки охлаждения',
            'Расход выше, чем у 3-цилиндрового 1.0 Turbo',
            'Страховка дороже атмосферных версий',
            'Компактный багажник 285 л'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L I4 Turbo Port-Inj. (B14NEJ)', de: '1.4L Reihenvierzylinder Turbo (B14NEJ)', ru: '1.4L R4 Турбо (B14NEJ)' },
          forcedInduction: '@turbo',
          injection: '@port',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,200 kg',
          sprint0100: '11.0 s',
          topSpeed: '185 km/h',
          peakTorque: '200 Nm @ 1,850 rpm',
          passingPunch: { en: 'Effortless Mid-Range Pull', de: 'Souveräner Durchzug', ru: 'Уверенная тяга в середине' },
          realWorldFuel: '5.8–6.6 L/100km',
          tankRange: '45 L (~730 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: { en: ['Port-Inj. Turbo', 'Check PCV/Pump'], de: ['Saugrohr-Turbo', 'PCV/Pumpe prüfen'], ru: ['Без нагара', 'Проверить ВКГ'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.4L Turbo I4 Port-Injected', de: '1.4L Turbo Reihenvierzylinder (Saugrohr)', ru: '1.4L Турбо R4 (распред. впрыск)' } },
                  { k: 'engineCode', v: 'B14NEJ' },
                  { k: 'displacement', v: '1,364 cc · I4 Turbo Port' },
                  { k: 'output', v: { en: '74 kW (100 HP)', de: '74 kW (100 PS)', ru: '74 кВт (100 л.с.)' } }
                ],
                note: { en: 'Detuned Family 0 turbo with clean port injection; watch water pump, thermostat, and valve-cover PCV membrane.', de: 'Entspannt abgestimmter Family-0-Turbo; Wasserpumpe, Thermostat und Ventildeckel-PCV im Blick behalten.', ru: 'Дефорсированный турбо Family 0; следите за помпой, термостатом и мембраной ВКГ.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Relaxed Port-Injected 1.4T — Watch Coolant Seals & M32 Box',
                strengths: ['Detuned iron block with 200 Nm and zero direct-injection valve carbon buildup.'],
                watchouts: ['Valve-cover PCV diaphragm failure, water pump/oil-cooler leaks, and turbo manifold hairline cracks.'],
                beforeYouBuy: [
                  'Check around the plastic coolant flange and water pump for pink crust.',
                  'Open oil filler cap while idling to check for whistling PCV vacuum leak.',
                  'Test-drive 5th and 6th gear at 80 km/h with radio off to listen for M32 bearing whine.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change (12–15k km max) & air filter', cost: '€160–€220', ifIgnored: 'Turbo bearing & chain wear', damageCost: '€900+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs, coil rail check & brake fluid', cost: '€180–€290', ifIgnored: 'Misfires under boost', damageCost: '€450–€750' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Water pump, coolant flanges & PCV valve cover', cost: '€420–€720', ifIgnored: 'Coolant loss & oil leaks', damageCost: '€1,400–€2,200' },
                  { tier: 'orange', km: '130,000–175,000 km / 9–12 yrs', action: 'Clutch/DMF & M32 gearbox bearing check', cost: '€850–€1,450', ifIgnored: 'Gearbox bearing failure', damageCost: '€2,200+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Oil-cooler seals & timing chain tensioner', cost: '€580–€980', ifIgnored: 'Oil-coolant mixing', damageCost: '€1,800+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Turbocharger housing crack & exhaust check', cost: '€750–€1,350', ifIgnored: 'Boost loss / failed emissions', damageCost: '€2,200+' }
                ]
              },
              de: {
                headline: 'Entspannter 1.4T-Saugrohr-Turbo — Kühlmittel & M32 prüfen',
                strengths: ['Robuster Graugussblock mit 200 Nm ohne Direkteinspritzer-Verkokung.'],
                watchouts: ['Ventildeckel-PCV-Membran, Wasserpumpe/Kühlmittelflansche und Ölkühler-Dichtungen.'],
                beforeYouBuy: [
                  'Kunststoff-Kühlmittelflansch und Wasserpumpe auf rosa Krusten absuchen.',
                  'Bei laufendem Motor auf Pfeifen am Ventildeckel (PCV) achten.',
                  'Im 5. und 6. Gang bei 80 km/h ohne Radio auf M32-Lagergeräusche lauschen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel (max. 15 Tkm)', cost: '160–220 €', ifIgnored: 'Turbo- & Kettenverschleiß', damageCost: '900 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen, Zündleiste & Bremsflüssigkeit', cost: '180–290 €', ifIgnored: 'Aussetzer unter Ladedruck', damageCost: '450–750 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Wasserpumpe, Flansche & Ventildeckel-PCV', cost: '420–720 €', ifIgnored: 'Kühlmittel- oder Ölverlust', damageCost: '1.400–2.200 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 9–12 J.', action: 'Kupplung/ZMS & M32-Lager prüfen', cost: '850–1.450 €', ifIgnored: 'Getriebelagerschaden', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Ölkühler-Dichtungen & Steuerkettenspanner', cost: '580–980 €', ifIgnored: 'Öl im Kühlwasser', damageCost: '1.800 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Turbolader-Krümmer & Abgasanlage prüfen', cost: '750–1.350 €', ifIgnored: 'Ladedruckverlust / AU-Mangel', damageCost: '2.200 €+' }
                ]
              },
              ru: {
                headline: 'Спокойный турбо 1.4T без нагара — проверьте помпу и M32',
                strengths: ['Дефорсированный чугунный блок с тягой 200 Н·м и чистыми впускными клапанами.'],
                watchouts: ['Мембрана ВКГ в клапанной крышке, течи помпы/фланцев и прокладки теплообменника.'],
                beforeYouBuy: [
                  'Осмотрите пластиковые фланцы охлаждения и помпу на следы антифриза.',
                  'Проверьте отсутствие свиста мембраны ВКГ на холостых оборотах.',
                  'На 5-й и 6-й передаче послушайте коробку M32 на отсутствие гула.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла (до 15 тыс. км)', cost: '€160–220', ifIgnored: 'Износ турбины и цепи', damageCost: '€900+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи, модуль зажигания и тормозная жидкость', cost: '€180–290', ifIgnored: 'Пропуски под наддувом', damageCost: '€450–750' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Помпа, фланцы и клапанная крышка (ВКГ)', cost: '€420–720', ifIgnored: 'Утечка антифриза и масла', damageCost: '€1 400–2 200' },
                  { tier: 'orange', km: '130–175 тыс. км / 9–12 лет', action: 'Сцепление/ДММ и проверка подшипников M32', cost: '€850–1 450', ifIgnored: 'Поломка МКПП M32', damageCost: '€2 200+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Прокладки маслоохладителя и натяжитель цепи', cost: '€580–980', ifIgnored: 'Масло в антифризе', damageCost: '€1 800+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Трещины коллектора турбины и выхлоп', cost: '€750–1 350', ifIgnored: 'Потеря тяги / провал ТО', damageCost: '€2 200+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 6.1, badges: { en: ['M32 Gen2 6-MT', 'Check 5th/6th'], de: ['M32 Gen2', '5./6. Gang hören'], ru: ['M32 Gen2', 'Слушать 5–6 пер.'] } },
          buildQualityRust: { score: 7.1, badges: { en: ['Galvanized Shell', 'Check Springs'], de: ['Verzinkter Aufbau', 'Federn prüfen'], ru: ['Оцинкован', 'Проверить пружины'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Simple Bus', 'Check R3.0'], de: ['Einfache Elektrik', 'R3.0 testen'], ru: ['Простая сеть', 'Тест R3.0'] } },
          rideNoiseComfort: { score: 6.9, badges: { en: ['Smooth 4-Cyl', '6th Gear Cruise'], de: ['Ruhiger 4-Zyl.', '6. Gang'], ru: ['Тихий R4', '6-я передача'] } },
          interiorQualityFeatures: { score: 6.7, badges: { en: ['Soft-Touch Dash', 'Real Dials'], de: ['Weiches Cockpit', 'Echte Regler'], ru: ['Мягкая панель', 'Физ. крутилки'] } },
          visibilityManeuverability: { score: 7.7, badges: { en: ['10.6m Turning', 'City Mode'], de: ['10,6m Wendekreis', 'City-Modus'], ru: ['10,6м разворот', 'Режим City'] } },
          safetyProtection: { score: 6.6, badges: { en: ['4★ Euro NCAP', '6 Airbags'], de: ['4★ Euro NCAP', '6 Airbags'], ru: ['4★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['5-Door Entry', 'Tight Back'], de: ['5-Türer', 'Knapper Fond'], ru: ['5 дверей', 'Скромный ряд'] } },
          interiorBootSpace: { score: 5.5, badges: { en: ['285L City Boot', '60/40 Split'], de: ['285L Kofferraum', '60/40 Bank'], ru: ['Багажник 285л', 'Спинка 60/40'] } },
          payloadTowing: { score: 6.6, badges: { en: ['1,200 kg Braked', '75 kg Roof'], de: ['1.200 kg Zuglast', '75 kg Dach'], ru: ['Прицеп 1 200 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 5.3, badges: { en: ['11.0s 0–100 km/h', '185 km/h'], de: ['11,0s 0–100 km/h', '185 km/h'], ru: ['11,0с до 100', '185 км/ч'] } },
          midRangeTorquePassing: { score: 5.9, badges: { en: ['200 Nm @ 1,850', 'Effortless Pull'], de: ['200 Nm @ 1.850', 'Starker Durchzug'], ru: ['200 Н·м @ 1 850', 'Мощные низы'] } },
          handlingAgility: { score: 6.8, badges: { en: ['Predictable', 'Highway Steady'], de: ['Berechenbar', 'Spurtreu'], ru: ['Понятный', 'Устойчивый'] } },
          brakingPerformance: { score: 7.1, badges: { en: ['4× Discs', '~36.0 m'], de: ['4× Scheiben', '~36,0 m'], ru: ['4× диски', '~36,0 м'] } },
          efficiencyFuel: { score: 7.4, badges: { en: ['5.8–6.6 L/100km', '45 L Tank'], de: ['5,8–6,6 L/100km', '45 L Tank'], ru: ['5,8–6,6 л/100 км', 'Бак 45 л'] } },
          taxInsuranceNorm: { score: 7.8, badges: { en: ['Euro 6', 'Low–Mod Tax'], de: ['Euro 6', 'Günstige Klasse'], ru: ['Euro 6', 'Умеренный'] } },
          maintenanceRepairCosts: {
            score: 6.9,
            badges: { en: ['Check Coolant', 'M32 Risk'], de: ['Kühlung prüfen', 'M32-Risiko'], ru: ['Контроль помпы', 'Риск M32'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'M32 gearbox oil change & spark plugs', de: 'M32-Getriebeöl & Zündkerzen', ru: 'Замена масла МКПП M32 и свечей' }, cost: '€220–€320' },
                { when: { en: '90,000 km / 6 yrs', de: '90.000 km / 6 Jahre', ru: '90 000 км / 6 лет' }, action: { en: 'Coolant flush & accessory belt', de: 'Kühlmittel & Keilrippenriemen', ru: 'Замена антифриза и приводного ремня' }, cost: '€180–€270' }
              ],
              critical: [
                { when: { en: '90,000–130,000 km', de: '90.000–130.000 km', ru: '90–130 тыс. км' }, action: { en: 'Water pump, coolant flanges & PCV cover', de: 'Wasserpumpe, Flansche & Ventildeckel-PCV', ru: 'Помпа, фланцы и крышка ВКГ' }, cost: '€420–€720', risk: { en: 'Coolant loss & oil leaks', de: 'Kühlmittel- & Ölverlust', ru: 'Утечка антифриза и масла' }, damage: '€1,400+' },
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'M32 shaft bearing rebuild kit', de: 'M32-Getriebelager-Instandsetzung', ru: 'Переборка подшипников МКПП M32' }, cost: '€900–€1,400', risk: { en: 'Gearbox bearing seizure', de: 'Getriebelagerschaden', ru: 'Заклинивание коробки' }, damage: '€2,200+' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['Steady Demand', 'Torque Appeal'], de: ['Stabile Nachfrage', 'Beliebt'], ru: ['Стабильный', 'Ценится тяга'] } }
        }
      },
      {
        id: '1.4-turbo-150',
        defaultGearboxId: '6-mt-m32',
        gearboxes: [{ id: '6-mt-m32', isDefault: true }],
        buyerFitGroup: 'petrol-turbo-4cyl',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 150,
        drivetrain: 'FWD',
        engineBadge: '1.4L Turbo • 150 HP',
        engineSubLabel: {
          en: 'B14NEH Turbo S / GSi (03/2015–08/2019) • 6-MT • 220 Nm',
          de: 'B14NEH Turbo S / GSi (03/2015–08/2019) • 6-Gang • 220 Nm',
          ru: 'B14NEH Турбо S / GSi (03/2015–08/2019) • 6-МКПП • 220 Н·м'
        },
        originalMsrp: { en: '€18,890 New', de: '18.890 € Neu', ru: '€18 890 новый' },
        estUsedPrice: '€11,400',
        perkLabel: { en: '8.9 s Warm Hatch • Cheaper Than OPC', de: '8,9 s Warm Hatch • Günstiger als OPC', ru: '8,9 с до 100 · Доступнее OPC' },
        remarkablePositives: {
          en: [
            'Quick 8.9 s sprint and 207 km/h motorway pace',
            'Port-injected 1.4T avoids intake carbon buildup',
            'Sportier S / GSi trim adds supportive front seats',
            'Cheaper insurance and servicing than Corsa E OPC',
            'Strong 220 Nm torque feels effortless in daily use'
          ],
          de: [
            'Flotte 8,9 s auf 100 km/h und 207 km/h Spitze',
            'Saugrohr-Turbo ohne Einlassventil-Verkokung',
            'Sportliche S-/GSi-Optik mit besseren Sportsitzen',
            'Deutlich günstiger im Unterhalt als der Corsa E OPC',
            'Kräftige 220 Nm sorgen für souveränen Durchzug'
          ],
          ru: [
            'Бодрый разгон 8,9 с и максималка 207 км/ч',
            'Распределённый впрыск без нагара на клапанах',
            'Версии S / GSi предлагают отличные спорт-сиденья',
            'Заметно дешевле в содержании, чем Corsa E OPC',
            'Уверенные 220 Н·м отлично тянут в повседневной езде'
          ]
        },
        notableNegatives: {
          en: [
            'M32 Gen2 bearings wear faster under 150 HP torque',
            'Water pump, PCV valve cover, and oil cooler leak',
            'Firmer S/GSi suspension shakes over broken roads',
            'Higher fuel consumption when driven briskly',
            'Many used cars have prior aftermarket remaps'
          ],
          de: [
            'M32-Gen2-Lager verschleißen unter 150 PS schneller',
            'Wasserpumpe, PCV-Ventildeckel und Ölkühler anfällig',
            'Strafferes S-/GSi-Fahrwerk spürt schlechte Straßen',
            'Höherer Verbrauch bei zügiger Fahrweise',
            'Viele Gebrauchtwagen wurden nachträglich getunt'
          ],
          ru: [
            'Подшипники M32 Gen2 сильнее нагружены на 150 л.с.',
            'Со временем текут помпа, ВКГ и маслоохладитель',
            'Жёсткая подвеска S/GSi чувствует разбитый асфальт',
            'Выше расход топлива при активной езде',
            'Много экземпляров после стороннего чип-тюнинга'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L I4 Turbo S / GSi (B14NEH)', de: '1.4L Reihenvierzylinder Turbo S/GSi (B14NEH)', ru: '1.4L R4 Турбо S / GSi (B14NEH)' },
          forcedInduction: '@turbo',
          injection: '@port',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,200 kg',
          sprint0100: '8.9 s',
          topSpeed: '207 km/h',
          peakTorque: '220 Nm @ 2,750 rpm',
          passingPunch: { en: 'Strong Warm-Hatch Punch', de: 'Kräftiger Warm-Hatch-Schub', ru: 'Бодрый подхват' },
          realWorldFuel: '6.3–7.3 L/100km',
          tankRange: '45 L (~660 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.2,
            badges: { en: ['B14NEH 150 HP', 'Check Remaps'], de: ['B14NEH 150 PS', 'Serie prüfen'], ru: ['B14NEH 150 л.с.', 'Искать сток'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.4L Turbo S / GSi I4 (Port-Injected)', de: '1.4L Turbo S / GSi Reihenvierzylinder', ru: '1.4L Турбо S / GSi R4' } },
                  { k: 'engineCode', v: 'B14NEH' },
                  { k: 'displacement', v: '1,364 cc · I4 Turbo Port' },
                  { k: 'output', v: { en: '110 kW (150 HP)', de: '110 kW (150 PS)', ru: '110 кВт (150 л.с.)' } }
                ],
                note: { en: 'High-output port-injected Family 0 turbo; durable when stock and kept on clean oil & coolant seals.', de: 'Stärkste Ausbaustufe des Family-0-Saugrohrturbos; im Serienzustand solide bei guter Pflege.', ru: 'Старшая версия турбо Family 0; надёжна в стоке при регулярной замене масла и слежении за охлаждением.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Warm-Hatch Value King — Favor Unmodified Examples',
                strengths: ['Lively 150 HP pace with clean port injection and lower running costs than the OPC.'],
                watchouts: ['Higher thermal load accelerates water-pump, PCV, oil-cooler seal, and turbo manifold cracking; avoid chipped cars.'],
                beforeYouBuy: [
                  'Verify stock ECU map and inspect engine bay for aftermarket dump valves or intakes.',
                  'Check coolant flanges, water pump, and oil-cooler seams for pink crust or oily film.',
                  'Listen carefully to M32 5th/6th gear bearings at 80 km/h with radio off.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change (10–12k km max) & air filter', cost: '€170–€240', ifIgnored: 'Accelerated turbo & chain wear', damageCost: '€1,100+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs, coil rail check & brake fluid', cost: '€200–€310', ifIgnored: 'Boost misfires', damageCost: '€500–€800' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Water pump, coolant flanges & PCV valve cover', cost: '€450–€750', ifIgnored: 'Coolant loss & oil leaks', damageCost: '€1,500–€2,400' },
                  { tier: 'orange', km: '130,000–175,000 km / 9–12 yrs', action: 'Clutch/DMF & M32 bearing inspection/rebuild', cost: '€900–€1,550', ifIgnored: 'Gearbox bearing failure', damageCost: '€2,400+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Oil-cooler seals & timing chain check', cost: '€620–€1,050', ifIgnored: 'Oil-coolant mixing', damageCost: '€2,000+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Turbo manifold & catalytic converter check', cost: '€800–€1,450', ifIgnored: 'Boost loss / failed emissions', damageCost: '€2,400+' }
                ]
              },
              de: {
                headline: 'Preis-Leistungs-Warm-Hatch — Unverbastelte Serie bevorzugen',
                strengths: ['Spritzige 150 PS ohne Direkteinspritzer-Verkokung und deutlich günstiger als der OPC.'],
                watchouts: ['Höhere Thermik belastet Wasserpumpe, PCV, Ölkühler und Turbokrümmer; Chiptuning erhöht das Risiko deutlich.'],
                beforeYouBuy: [
                  'Auf Serienzustand ohne nachträgliche Software oder Zubehör-Ansaugung achten.',
                  'Kühlmittelflansche, Wasserpumpe und Ölkühler auf Undichtigkeiten prüfen.',
                  'M32-Getriebe bei 80 km/h im 5. und 6. Gang ohne Radio auf Pfeifen testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel (max. 10–12 Tkm)', cost: '170–240 €', ifIgnored: 'Erhöhter Turbo-/Kettenverschleiß', damageCost: '1.100 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen, Zündleiste & Bremsflüssigkeit', cost: '200–310 €', ifIgnored: 'Aussetzer unter Ladedruck', damageCost: '500–800 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Wasserpumpe, Flansche & Ventildeckel-PCV', cost: '450–750 €', ifIgnored: 'Kühlmittel- & Ölverlust', damageCost: '1.500–2.400 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 9–12 J.', action: 'Kupplung/ZMS & M32-Lager prüfen/revidieren', cost: '900–1.550 €', ifIgnored: 'Getriebelagerschaden', damageCost: '2.400 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Ölkühler-Dichtungen & Steuerkette prüfen', cost: '620–1.050 €', ifIgnored: 'Öl im Kühlwasser', damageCost: '2.000 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Turbokrümmer & Kat prüfen', cost: '800–1.450 €', ifIgnored: 'Ladedruckverlust / AU-Mangel', damageCost: '2.400 €+' }
                ]
              },
              ru: {
                headline: 'Выгодный тёплый хэтч — выбирайте сток без тюнинга',
                strengths: ['Живые 150 л.с. без нагара на клапанах и заметно дешевле OPC в содержании.'],
                watchouts: ['Повышенная теплонагрузка ускоряет износ помпы, ВКГ, теплообменника и трещины коллектора.'],
                beforeYouBuy: [
                  'Проверьте отсутствие чип-тюнинга и нештатных впускных систем.',
                  'Осмотрите помпу, фланцы и теплообменник на следы масла и антифриза.',
                  'Послушайте коробку M32 на 5-й и 6-й передаче без музыки.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла (10–12 тыс. км)', cost: '€170–240', ifIgnored: 'Износ турбины и цепи', damageCost: '€1 100+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи, модуль зажигания и тормозная жидкость', cost: '€200–310', ifIgnored: 'Пропуски под наддувом', damageCost: '€500–800' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Помпа, фланцы и клапанная крышка (ВКГ)', cost: '€450–750', ifIgnored: 'Утечка антифриза и масла', damageCost: '€1 500–2 400' },
                  { tier: 'orange', km: '130–175 тыс. км / 9–12 лет', action: 'Сцепление/ДММ и ревизия подшипников M32', cost: '€900–1 550', ifIgnored: 'Поломка МКПП M32', damageCost: '€2 400+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Прокладки маслоохладителя и проверка цепи', cost: '€620–1 050', ifIgnored: 'Масло в антифризе', damageCost: '€2 000+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Коллектор турбины и катализатор', cost: '€800–1 450', ifIgnored: 'Потеря тяги / провал ТО', damageCost: '€2 400+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 6.1, badges: { en: ['M32 Gen2 6-MT', 'Check 5th/6th'], de: ['M32 Gen2', '5./6. Gang hören'], ru: ['M32 Gen2', 'Слушать 5–6 пер.'] } },
          buildQualityRust: { score: 7.1, badges: { en: ['Galvanized Shell', 'Check Springs'], de: ['Verzinkter Aufbau', 'Federn prüfen'], ru: ['Оцинкован', 'Проверить пружины'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Simple Bus', 'Check R3.0'], de: ['Einfache Elektrik', 'R3.0 testen'], ru: ['Простая сеть', 'Тест R3.0'] } },
          rideNoiseComfort: { score: 6.5, badges: { en: ['Firm Sport Tune', '6th Gear Cruise'], de: ['Straffes Setup', '6. Gang'], ru: ['Упругая подвеска', '6-я передача'] } },
          interiorQualityFeatures: { score: 6.9, badges: { en: ['Sport Seats', 'Real Dials'], de: ['Sportsitze', 'Echte Regler'], ru: ['Спорт-кресла', 'Физ. крутилки'] } },
          visibilityManeuverability: { score: 7.7, badges: { en: ['10.6m Turning', 'City Mode'], de: ['10,6m Wendekreis', 'City-Modus'], ru: ['10,6м разворот', 'Режим City'] } },
          safetyProtection: { score: 6.6, badges: { en: ['4★ Euro NCAP', '6 Airbags'], de: ['4★ Euro NCAP', '6 Airbags'], ru: ['4★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['5-Door Entry', 'Tight Back'], de: ['5-Türer', 'Knapper Fond'], ru: ['5 дверей', 'Скромный ряд'] } },
          interiorBootSpace: { score: 5.5, badges: { en: ['285L City Boot', '60/40 Split'], de: ['285L Kofferraum', '60/40 Bank'], ru: ['Багажник 285л', 'Спинка 60/40'] } },
          payloadTowing: { score: 6.6, badges: { en: ['1,200 kg Braked', '75 kg Roof'], de: ['1.200 kg Zuglast', '75 kg Dach'], ru: ['Прицеп 1 200 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 7.0, badges: { en: ['8.9s 0–100 km/h', '207 km/h'], de: ['8,9s 0–100 km/h', '207 km/h'], ru: ['8,9с до 100', '207 км/ч'] } },
          midRangeTorquePassing: { score: 6.0, badges: { en: ['220 Nm @ 2,750', 'Warm-Hatch Pull'], de: ['220 Nm @ 2.750', 'Kräftiger Schub'], ru: ['220 Н·м @ 2 750', 'Бодрый обгон'] } },
          handlingAgility: { score: 7.3, badges: { en: ['Sport Chassis', 'Playful Nose'], de: ['Sportlich', 'Agil'], ru: ['Собранный', 'Живой'] } },
          brakingPerformance: { score: 7.1, badges: { en: ['4× Discs', '~35.5 m'], de: ['4× Scheiben', '~35,5 m'], ru: ['4× диски', '~35,5 м'] } },
          efficiencyFuel: { score: 6.8, badges: { en: ['6.3–7.3 L/100km', '45 L Tank'], de: ['6,3–7,3 L/100km', '45 L Tank'], ru: ['6,3–7,3 л/100 км', 'Бак 45 л'] } },
          taxInsuranceNorm: { score: 7.1, badges: { en: ['Euro 6', 'Moderate Class'], de: ['Euro 6', 'Mittlere Klasse'], ru: ['Euro 6', 'Средний'] } },
          maintenanceRepairCosts: {
            score: 6.8,
            badges: { en: ['Warm-Hatch Care', 'M32 Risk'], de: ['Wartung prüfen', 'M32-Risiko'], ru: ['Уход за турбо', 'Риск M32'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'M32 gearbox oil change & spark plugs', de: 'M32-Getriebeöl & Zündkerzen', ru: 'Замена масла МКПП M32 и свечей' }, cost: '€220–€320' },
                { when: { en: '90,000 km / 6 yrs', de: '90.000 km / 6 Jahre', ru: '90 000 км / 6 лет' }, action: { en: 'Coolant flush & accessory belt', de: 'Kühlmittel & Keilrippenriemen', ru: 'Замена антифриза и приводного ремня' }, cost: '€180–€270' }
              ],
              critical: [
                { when: { en: '90,000–130,000 km', de: '90.000–130.000 km', ru: '90–130 тыс. км' }, action: { en: 'Water pump, coolant flanges & PCV cover', de: 'Wasserpumpe, Flansche & Ventildeckel-PCV', ru: 'Помпа, фланцы и крышка ВКГ' }, cost: '€450–€750', risk: { en: 'Coolant loss & oil leaks', de: 'Kühlmittel- & Ölverlust', ru: 'Утечка антифриза и масла' }, damage: '€1,500+' },
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'M32 shaft bearing rebuild kit', de: 'M32-Getriebelager-Instandsetzung', ru: 'Переборка подшипников МКПП M32' }, cost: '€900–€1,400', risk: { en: 'Gearbox bearing seizure', de: 'Getriebelagerschaden', ru: 'Заклинивание коробки' }, damage: '€2,200+' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['S / GSi Appeal', 'Niche Demand'], de: ['S-/GSi-Reiz', 'Gute Nachfrage'], ru: ['Харизма S/GSi', 'Стабильный'] } }
        }
      },
      {
        id: '1.3-cdti-95',
        defaultGearboxId: '5-mt-f17',
        gearboxes: [
          { id: '5-mt-f17', isDefault: true },
          {
            id: '6-mt-m20',
            estUsedPrice: '€8,300',
            specOverrides: {
              sprint0100: '11.9 s',
              peakTorque: '210 Nm @ 1,750 rpm',
              topSpeed: '182 km/h',
              realWorldFuel: '4.1–4.9 L/100km'
            },
            subStatDeltas: {
              midRangeTorquePassing: { score: 6.1, badges: { en: ['210 Nm @ 1,750', 'Diesel Pull'], de: ['210 Nm @ 1.750', 'Guter Durchzug'], ru: ['210 Н·м @ 1 750', 'Тяга дизеля'] } },
              efficiencyFuel: { score: 9.1, badges: { en: ['4.1–4.9 L/100km', '45 L Tank'], de: ['4,1–4,9 L/100km', '45 L Tank'], ru: ['4,1–4,9 л/100 км', 'Бак 45 л'] } }
            }
          },
          {
            id: '5-mta-easytronic',
            estUsedPrice: '€8,000',
            specOverrides: {
              sprint0100: '12.3 s',
              topSpeed: '182 km/h',
              realWorldFuel: '3.9–4.7 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 4.8, badges: { en: ['12.3s 0–100 km/h', '182 km/h'], de: ['12,3s 0–100 km/h', '182 km/h'], ru: ['12,3с до 100', '182 км/ч'] } },
              efficiencyFuel: { score: 9.3, badges: { en: ['3.9–4.7 L/100km', '45 L Tank'], de: ['3,9–4,7 L/100km', '45 L Tank'], ru: ['3,9–4,7 л/100 км', 'Бак 45 л'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-cdti',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 95,
        drivetrain: 'FWD',
        engineBadge: '1.3L CDTI • 95 HP',
        engineSubLabel: {
          en: 'B13DTE/DTR Common-Rail Diesel (10/2014–05/2018) • 5-MT • 190 Nm',
          de: 'B13DTE/DTR Common-Rail-Diesel (10/2014–05/2018) • 5-Gang • 190 Nm',
          ru: 'B13DTE/DTR Дизель Common-Rail (10/2014–05/2018) • 5-МКПП • 190 Н·м'
        },
        originalMsrp: { en: '€16,890 New', de: '16.890 € Neu', ru: '€16 890 новый' },
        estUsedPrice: '€7,600',
        perkLabel: { en: '4.1–4.9 L/100km • ~1,000 km Tank Range', de: '4,1–4,9 L/100km • ~1.000 km Reichweite', ru: '4,1–4,9 л/100 км · ~1 000 км на баке' },
        remarkablePositives: {
          en: [
            'Outstanding 4.1–4.9 L/100km diesel economy',
            'Nearly 1,000 km practical range from the 45 L tank',
            'Strong 190–210 Nm low-rev commuter torque',
            'Euro 6 diesel access for standard German zones',
            'Proven Fiat-derived MultiJet block architecture'
          ],
          de: [
            'Herausragende 4,1–4,9 L/100km im Alltags-Mix',
            'Fast 1.000 km Praxisreichweite aus dem 45-L-Tank',
            'Kräftige 190–210 Nm für entspanntes Pendeln',
            'Euro-6-Einstufung für normale deutsche Umweltzonen',
            'Bewährte Fiat-MultiJet-Basis mit guter Teilelage'
          ],
          ru: [
            'Отличная экономичность 4,1–4,9 л/100 км в реальности',
            'Почти 1 000 км запаса хода с бака 45 л',
            'Хорошие 190–210 Н·м тяги на низких оборотах',
            'Класс Euro 6 с доступом в обычные эко-зоны',
            'Проверенный блок семейства Fiat MultiJet'
          ]
        },
        notableNegatives: {
          en: [
            'DPF and EGR clog badly on short city commutes',
            'Timing chain tensioner wears if oil is neglected',
            'Higher diesel road tax than 1.0L/1.4L petrols',
            'Audible diesel clatter at cold idle',
            'Slower resale demand as urban diesel shrinks'
          ],
          de: [
            'DPF und AGR verkoken stark bei reiner Kurzstrecke',
            'Steuerkette verschleißt bei langen Ölintervallen',
            'Höhere Kfz-Steuer als bei den kleinen Benzinern',
            'Deutliches Dieselnageln im kalten Leerlauf',
            'Geringere Gebraucht-Nachfrage im reinen Stadtmarkt'
          ],
          ru: [
            'DPF и EGR быстро забиваются на коротких поездках',
            'Цепь ГРМ чувствительна к затянутым интервалам масла',
            'Налог выше, чем у бензиновых 1.0/1.4',
            'Заметный дизельный рокот на холодную',
            'Сниженный спрос на городские дизели на вторичке'
          ]
        },
        specOverrides: {
          engineName: { en: '1.3L I4 CDTI Diesel (B13DTE)', de: '1.3L Reihenvierzylinder CDTI Diesel (B13DTE)', ru: '1.3L R4 CDTI Дизель (B13DTE)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual5',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,200 kg',
          sprint0100: '11.9 s',
          topSpeed: '182 km/h',
          peakTorque: '190 Nm @ 1,750 rpm',
          passingPunch: { en: 'Strong Low-Rev Diesel Pull', de: 'Kräftiger Diesel-Durchzug', ru: 'Уверенная дизельная тяга' },
          realWorldFuel: '4.1–4.9 L/100km',
          tankRange: '45 L (~1,000 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: { en: ['MultiJet Block', 'Watch DPF/Chain'], de: ['MultiJet-Basis', 'DPF/Kette prüfen'], ru: ['Блок MultiJet', 'Следить за DPF'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.3L CDTI I4 Common-Rail Diesel', de: '1.3L CDTI Reihenvierzylinder Diesel', ru: '1.3L CDTI R4 Дизель Common-Rail' } },
                  { k: 'engineCode', v: 'B13DTE / B13DTR' },
                  { k: 'displacement', v: '1,248 cc · I4 VGT Diesel' },
                  { k: 'output', v: { en: '70 kW (95 HP)', de: '70 kW (95 PS)', ru: '70 кВт (95 л.с.)' } }
                ],
                note: { en: 'Proven small-displacement diesel built for motorway commuters; change oil every 12–15k km to protect the chain.', de: 'Sparsamer Langstrecken-Diesel; kurze 12–15-Tkm-Ölwechsel schützen die Steuerkette.', ru: 'Экономичный трассовый дизель; замена масла раз в 12–15 тыс. км продлевает жизнь цепи ГРМ.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Ultra-Frugal Commuter Diesel — Protect Chain & DPF',
                strengths: ['Minimal fuel bills and proven basic bottom end when driven regularly at motorway temperature.'],
                watchouts: ['Timing chain stretch past 140k km, DPF soot loading on short city runs, and EGR valve carbon buildup.'],
                beforeYouBuy: [
                  'Listen at dead-cold start for metallic timing-chain rattle.',
                  'Check oil level isn’t overfilled (sign of aborted DPF regenerations diluting oil with diesel).',
                  'Confirm the seller used the car for regular highway commutes rather than short hops.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change (12–15k km max) & fuel filter', cost: '€170–€240', ifIgnored: 'Chain wear & injector fouling', damageCost: '€1,100+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Glow plugs, brake fluid & EGR check', cost: '€200–€320', ifIgnored: 'Hard cold start & soot buildup', damageCost: '€600–€950' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'EGR clean & DPF pressure-sensor check', cost: '€320–€580', ifIgnored: 'Blocked DPF limp mode', damageCost: '€1,200–€1,800' },
                  { tier: 'orange', km: '130,000–175,000 km / 9–12 yrs', action: 'Timing chain kit & water pump', cost: '€750–€1,150', ifIgnored: 'Chain snap / valve contact', damageCost: '€2,400–€3,600' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Clutch/DMF & injector copper-washer check', cost: '€850–€1,350', ifIgnored: 'Driveline shudder / leaks', damageCost: '€1,600+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'DPF cleaning/replacement & turbo check', cost: '€700–€1,400', ifIgnored: 'Failed emissions / no power', damageCost: '€2,200+' }
                ]
              },
              de: {
                headline: 'Extrem sparsamer Pendler-Diesel — Kette & DPF pflegen',
                strengths: ['Winziger Spritverbrauch und robuster Rumpfmotor bei regelmäßiger Langstrecke.'],
                watchouts: ['Steuerkettenlängung ab 140 Tkm, DPF-Beladung auf Kurzstrecken und AGR-Verkokung.'],
                beforeYouBuy: [
                  'Absolut kalten Motor starten und auf Steuerketten-Rasseln achten.',
                  'Ölstand kontrollieren — über Maximum deutet auf abgebrochene DPF-Regenerationen hin.',
                  'Nachfragen, ob regelmäßig Autobahn statt reiner Kurzstrecke gefahren wurde.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel (max. 15 Tkm) & Dieselfilter', cost: '170–240 €', ifIgnored: 'Ketten- & Injektorverschleiß', damageCost: '1.100 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Glühkerzen, Bremsflüssigkeit & AGR-Prüfung', cost: '200–320 €', ifIgnored: 'Schlechter Kaltstart & Ruß', damageCost: '600–950 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'AGR reinigen & DPF-Differenzdruck prüfen', cost: '320–580 €', ifIgnored: 'DPF-Notlauf', damageCost: '1.200–1.800 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 9–12 J.', action: 'Steuerketten-Satz & Wasserpumpe', cost: '750–1.150 €', ifIgnored: 'Kettenriss / Motorschaden', damageCost: '2.400–3.600 €' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Kupplung/ZMS & Injektor-Dichtungen', cost: '850–1.350 €', ifIgnored: 'Rupfen / Dieselgeruch', damageCost: '1.600 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'DPF reinigen/ersetzen & Turbo prüfen', cost: '700–1.400 €', ifIgnored: 'AU-Mangel / Leistungsverlust', damageCost: '2.200 €+' }
                ]
              },
              ru: {
                headline: 'Сверхэкономичный дизель — берегите цепь ГРМ и сажевый фильтр',
                strengths: ['Минимальный расход топлива и крепкая основа при регулярной езде по трассе.'],
                watchouts: ['Растяжение цепи после 140 тыс. км, забивание DPF в городе и нагар в EGR.'],
                beforeYouBuy: [
                  'Запустите полностью холодный мотор и послушайте отсутствие треска цепи.',
                  'Проверьте уровень масла — выше максимума говорит о попадании солярки при регенерациях DPF.',
                  'Уточните, что машина регулярно ездила по трассе, а не только по дворам.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное масло (до 15 тыс. км) и топливный фильтр', cost: '€170–240', ifIgnored: 'Износ цепи и форсунок', damageCost: '€1 100+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи накала, тормозная жидкость и осмотр EGR', cost: '€200–320', ifIgnored: 'Трудный пуск и сажа', damageCost: '€600–950' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Чистка EGR и проверка датчика DPF', cost: '€320–580', ifIgnored: 'Аварийный режим DPF', damageCost: '€1 200–1 800' },
                  { tier: 'orange', km: '130–175 тыс. км / 9–12 лет', action: 'Комплект цепи ГРМ и помпа', cost: '€750–1 150', ifIgnored: 'Обрыв цепи / встреча клапанов', damageCost: '€2 400–3 600' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Сцепление/ДММ и шайбы форсунок', cost: '€850–1 350', ifIgnored: 'Вибрации и течь топлива', damageCost: '€1 600+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Мойка/замена DPF и ревизия турбины', cost: '€700–1 400', ifIgnored: 'Провал ТО / потеря тяги', damageCost: '€2 200+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.4, badges: { en: ['Simple F17 5-MT', 'Low Cost'], de: ['Simples F17', 'Günstig'], ru: ['Простая F17', 'Недорогая'] } },
          buildQualityRust: { score: 7.1, badges: { en: ['Galvanized Shell', 'Check Springs'], de: ['Verzinkter Aufbau', 'Federn prüfen'], ru: ['Оцинкован', 'Проверить пружины'] } },
          electronicsReliability: { score: 7.2, badges: { en: ['Simple Bus', 'Glow Sensors'], de: ['Einfache Elektrik', 'Glühkerzen'], ru: ['Простая сеть', 'Свечи накала'] } },
          rideNoiseComfort: { score: 6.3, badges: { en: ['Diesel Hum', 'Soft Chassis'], de: ['Diesel-Brummen', 'Komfortabel'], ru: ['Шум дизеля', 'Мягкий ход'] } },
          interiorQualityFeatures: { score: 6.7, badges: { en: ['Soft-Touch Dash', 'Real Dials'], de: ['Weiches Cockpit', 'Echte Regler'], ru: ['Мягкая панель', 'Физ. крутилки'] } },
          visibilityManeuverability: { score: 7.7, badges: { en: ['10.6m Turning', 'City Mode'], de: ['10,6m Wendekreis', 'City-Modus'], ru: ['10,6м разворот', 'Режим City'] } },
          safetyProtection: { score: 6.6, badges: { en: ['4★ Euro NCAP', '6 Airbags'], de: ['4★ Euro NCAP', '6 Airbags'], ru: ['4★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['5-Door Entry', 'Tight Back'], de: ['5-Türer', 'Knapper Fond'], ru: ['5 дверей', 'Скромный ряд'] } },
          interiorBootSpace: { score: 5.5, badges: { en: ['285L City Boot', '60/40 Split'], de: ['285L Kofferraum', '60/40 Bank'], ru: ['Багажник 285л', 'Спинка 60/40'] } },
          payloadTowing: { score: 6.6, badges: { en: ['1,200 kg Braked', '75 kg Roof'], de: ['1.200 kg Zuglast', '75 kg Dach'], ru: ['Прицеп 1 200 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 4.7, badges: { en: ['11.9s 0–100 km/h', '182 km/h'], de: ['11,9s 0–100 km/h', '182 km/h'], ru: ['11,9с до 100', '182 км/ч'] } },
          midRangeTorquePassing: { score: 5.8, badges: { en: ['190 Nm @ 1,750', 'Low-Rev Pull'], de: ['190 Nm @ 1.750', 'Guter Durchzug'], ru: ['190 Н·м @ 1 750', 'Хорошие низы'] } },
          handlingAgility: { score: 6.5, badges: { en: ['Heavy Nose', 'Safe & Calm'], de: ['Schwerere Front', 'Sicher'], ru: ['Тяжелее нос', 'Устойчивый'] } },
          brakingPerformance: { score: 7.1, badges: { en: ['Rear Drums', '~37.0 m'], de: ['Trommel hinten', '~37,0 m'], ru: ['Барабаны сзади', '~37,0 м'] } },
          efficiencyFuel: { score: 9.1, badges: { en: ['4.1–4.9 L/100km', '~1,000 km'], de: ['4,1–4,9 L/100km', '~1.000 km'], ru: ['4,1–4,9 л/100 км', '~1 000 км'] } },
          taxInsuranceNorm: { score: 7.4, badges: { en: ['Euro 6 Diesel', 'Higher Tax'], de: ['Euro 6 Diesel', 'Höhere Steuer'], ru: ['Euro 6 дизель', 'Выше налог'] } },
          maintenanceRepairCosts: {
            score: 7.1,
            badges: { en: ['DPF / Chain', 'Low Fuel'], de: ['DPF / Kette', 'Wenig Sprit'], ru: ['DPF / цепь', 'Мало топлива'] },
            repairGuide: {
              routine: [
                { when: { en: '30,000 km / 2 yrs', de: '30.000 km / 2 Jahre', ru: '30 000 км / 2 года' }, action: { en: 'Fuel filter replacement (protects injectors)', de: 'Dieselfilter-Wechsel (Injektorschutz)', ru: 'Замена топливного фильтра (защита форсунок)' }, cost: '€90–€140' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Glow plugs & gearbox oil check', de: 'Glühkerzen & Getriebeöl prüfen', ru: 'Свечи накала и проверка масла КПП' }, cost: '€170–€260' }
              ],
              critical: [
                { when: { en: '100,000–150,000 km', de: '100.000–150.000 km', ru: '100–150 тыс. км' }, action: { en: 'EGR valve cleaning & DPF sensor', de: 'AGR-Ventil reinigen & DPF-Sensor', ru: 'Чистка EGR и датчик давления DPF' }, cost: '€320–€580', risk: { en: 'Blocked DPF limp mode', de: 'DPF-Verstopfung / Notlauf', ru: 'Забитый DPF и потеря тяги' }, damage: '€1,200–€1,800' },
                { when: { en: '130,000–180,000 km', de: '130.000–180.000 km', ru: '130–180 тыс. км' }, action: { en: 'Timing chain kit & water pump', de: 'Steuerketten-Satz & Wasserpumpe', ru: 'Комплект цепи ГРМ и помпа' }, cost: '€750–€1,150', risk: { en: 'Chain snap / valve damage', de: 'Kettenriss / Motorschaden', ru: 'Обрыв цепи и ремонт ГБЦ' }, damage: '€2,400+' }
              ]
            }
          },
          depreciationResale: { score: 7.5, badges: { en: ['Commuter Niche', 'Modest Resale'], de: ['Pendler-Nische', 'Ruhiger Markt'], ru: ['Для трассы', 'Умеренный'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Argon Silber Metallic', code: 'GAN / Z176', hex: '#bcc3ca', glow: 'rgba(188, 195, 202, 0.2)', isDefault: true },
    { name: 'Schneeweiß / Arktis Weiß', code: 'GAZ', hex: '#f2f4f7', glow: 'rgba(242, 244, 247, 0.16)' },
    { name: 'Onyx Schwarz Metallic', code: 'GB9', hex: '#181b20', glow: 'rgba(65, 76, 92, 0.18)' },
    { name: 'Lava Rot', code: 'GG2', hex: '#c41e2a', glow: 'rgba(196, 30, 42, 0.22)' },
    { name: 'Royal Blau', code: 'GEU', hex: '#1e3f73', glow: 'rgba(30, 63, 115, 0.2)' },
    { name: 'Mandarina Orange', code: 'G7R', hex: '#e0671f', glow: 'rgba(224, 103, 31, 0.22)' },
    { name: 'Apfelgrün', code: 'G7Q', hex: '#7bb530', glow: 'rgba(123, 181, 48, 0.2)' },
    { name: 'Platin Anthrazit', code: 'GWH', hex: '#555b62', glow: 'rgba(85, 91, 98, 0.18)' }
  ],
  engineDates: {
    '1.2-ecotec-70': '10/2014–08/2019',
    '1.4-ecotec-90': '10/2014–08/2019',
    '1.4-lpg-90': '03/2015–08/2018',
    '1.0-turbo-90': '10/2014–08/2018',
    '1.0-turbo-115': '10/2014–08/2018',
    '1.4-turbo-100': '10/2014–08/2019',
    '1.4-turbo-150': '03/2015–08/2019',
    '1.3-cdti-95': '10/2014–05/2018'
  },
  inDepth: {
    defaultEngineId: '1.4-ecotec-90',
    defaultGroupKey: 'petrol-na',
    verdict: {
      en: 'The Opel Corsa E (2014–2019) took the proven Corsa D platform and thoroughly elevated **cabin quality, suspension refinement, and everyday ergonomics**. Physical climate controls, a soft-touch upper dash, and options like heated steering wheel and Apple CarPlay (MY2016+ IntelliLink R4.0) make it one of the most **honest, easy-to-live-with German subcompacts** under €10,000.\n\nChoose the **1.4 ECOTEC (90 HP)** for maximum mechanical simplicity and optional true torque-converter auto, or the **1.0 Turbo (115 HP)** with the slick 6-speed M1X gearbox as the motorway sweet spot. Skip neglected 1.4T cars with whining **M32 gearbox bearings** and always verify clean annual oil changes.',
      de: 'Der Opel Corsa E (2014–2019) nahm die bewährte Corsa-D-Plattform und wertete **Cockpit-Qualität, Fahrwerkskomfort und Alltagsergonomie** spürbar auf. Echte Klima-Drehregler, ein weiches Armaturenbrett sowie Lenkradheizung und CarPlay (ab MJ 2016 mit IntelliLink R4.0) machen ihn zu einem der **ehrlichsten deutschen Kleinwagen** unter 10.000 €.\n\nDer **1.4 ECOTEC (90 PS)** punktet mit robuster Einfachheit und optionaler echter Wandlerautomatik, während der **1.0 Turbo (115 PS)** mit dem ruhigen M1X-6-Gang-Getriebe der Autobahn-Sweet-Spot ist. Bei 1.4-Turbo-Exemplaren stets auf **Lagergeräusche des M32-Getriebes** und saubere Ölwechsel achten.',
      ru: 'Opel Corsa E (2014–2019) сохранил проверенную базу Corsa D, но радикально улучшил **качество салона, настройку подвески и эргономику**. Физические крутилки климата, мягкий пластик панели, подогрев руля и CarPlay (с 2016 года в IntelliLink R4.0) делают его одним из самых **честных городских хэтчбеков** до €10 000.\n\nВыбирайте **1.4 ECOTEC (90 л.с.)** ради максимальной простоты и доступного классического автомата либо **1.0 Turbo (115 л.с.)** с тихой 6-ст. МКПП M1X как лучший баланс для трассы. У версий 1.4 Turbo обязательно проверяйте **шум подшипников коробки M32**.'
    },
    engineCosts: {
      '1.2-ecotec-70': { group: 'petrol-na', avgFuelL100: 5.9, fuelPrice: 1.72, tax: 72, ins: 470, service: 230 },
      '1.4-ecotec-90': { group: 'petrol-na', avgFuelL100: 6.2, fuelPrice: 1.72, tax: 92, ins: 510, service: 240 },
      '1.4-lpg-90': { group: 'petrol-lpg', avgFuelL100: 7.4, fuelPrice: 1.05, tax: 92, ins: 520, service: 290 },
      '1.0-turbo-90': { group: 'petrol-turbo-3cyl', avgFuelL100: 5.4, fuelPrice: 1.72, tax: 54, ins: 510, service: 270 },
      '1.0-turbo-115': { group: 'petrol-turbo-3cyl', avgFuelL100: 5.6, fuelPrice: 1.72, tax: 62, ins: 540, service: 270 },
      '1.4-turbo-100': { group: 'petrol-turbo-4cyl', avgFuelL100: 6.2, fuelPrice: 1.72, tax: 88, ins: 560, service: 290 },
      '1.4-turbo-150': { group: 'petrol-turbo-4cyl', avgFuelL100: 6.8, fuelPrice: 1.72, tax: 112, ins: 680, service: 320 },
      '1.3-cdti-95': { group: 'diesel-cdti', avgFuelL100: 4.5, fuelPrice: 1.62, tax: 148, ins: 610, service: 310 }
    },
    groups: {
      'petrol-na': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Mid-Pack Solid', note: 'Clean engine; watch rear springs, oil weeping & brakes.' },
            { source: 'ADAC Pannenstatistik', value: 'Low Callouts', note: 'Simple NA electrics and port injection rarely strand drivers.' },
            { source: 'Owner Survey', value: '88% Satisfaction', note: 'Praised for heated steering wheel, ease of parking & cheap parts.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solides Mittelfeld', note: 'Robuster Motor; hintere Federn, Ölfeuchte & Bremsen prüfen.' },
            { source: 'ADAC Pannenstatistik', value: 'Selten Pannen', note: 'Schlichte Sauger-Technik führt kaum zu Liegenbleibern.' },
            { source: 'Käufer-Feedback', value: '88 % Zufriedenheit', note: 'Gelobt für Lenkradheizung, Wendigkeit und günstige Teile.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкий середняк', note: 'Надёжный мотор; следите за пружинами, запотеваниями и тормозами.' },
            { source: 'ADAC Pannenstatistik', value: 'Редкие отказы', note: 'Простой атмосферник крайне редко подводит в дороге.' },
            { source: 'Опрос владельцев', value: '88% довольны', note: 'Хвалят подогрев руля, манёвренность и дешёвые запчасти.' }
          ]
        },
        extendedChecks: {
          en: ['Listen to cold start for quiet timing chain.', 'Check rear coil springs for snapped lower coils.', 'Verify AC compressor cools fast and test IntelliLink screen.'],
          de: ['Kaltstart auf ruhige Steuerkette prüfen.', 'Hintere Federn auf gebrochene Endwindungen kontrollieren.', 'Klimaanlage und IntelliLink-Touchscreen testen.'],
          ru: ['Послушайте цепь ГРМ на холодном старте.', 'Осмотрите задние пружины на обломанные витки.', 'Проверьте холод кондиционера и экран IntelliLink.']
        },
        savingsNote: {
          en: 'Port-injected 1.2L/1.4L units avoid turbo, DPF, and DMF repair bills and keep servicing among the cheapest in class.',
          de: 'Saugrohreinspritzer sparen teure Turbo-, DPF- und ZMS-Reparaturen — Wartung auf Kleinwagen-Bestniveau.',
          ru: 'Простые атмосферные моторы избавляют от дорогих ремонтов турбины, DPF и двухмассового маховика.'
        },
        market: {
          supplyDemand: { en: 'Massive German supply with fast resale for clean 5-door Edition cars.', de: 'Sehr großes Angebot in Deutschland; gepflegte 5-Türer Edition verkaufen sich schnell.', ru: 'Огромный выбор в Германии; ухоженные 5-дверки Edition быстро уходят.' },
          sweetSpot: { en: '2016–2019 1.4 ECOTEC 90 HP Edition with IntelliLink R4.0 (<90k km, €7,500–€9,500).', de: '2016–2019 1.4 ECOTEC 90 PS Edition mit IntelliLink R4.0 (<90 Tkm, 7.500–9.500 €).', ru: '2016–2019 1.4 ECOTEC 90 л.с. Edition с IntelliLink R4.0 (<90 тыс. км, €7 500–9 500).' },
          outlook3to5yr: { en: 'Flat depreciation floor (€5,800–€7,200) backed by learner/city-car demand.', de: 'Flacher Wertverlust (5.800–7.200 €) dank hoher Nachfrage von Fahranfängern und Pendlern.', ru: 'Очень плавное снижение цены (€5 800–7 200) благодаря спросу на первые машины.' }
        },
        watchoutExtra: {
          en: ['Inspect front subframe edges for winter salt rust and test heated seats/steering wheel.'],
          de: ['Vorderen Hilfsrahmen auf Streusalz-Rost prüfen und Sitz-/Lenkradheizung testen.'],
          ru: ['Проверьте передний подрамник на зимнюю коррозию и работу обогревов.']
        }
      },
      'petrol-lpg': {
        stats: {
          en: [
            { source: 'Running Cost', value: 'Ultra-Low / km', note: 'LPG cuts fuel spend dramatically on high-mileage commutes.' },
            { source: 'TÜV Report', value: 'Extra Gas Check', note: 'Inspect tank rust and valid biennial gas-system certificate.' },
            { source: 'Owner Survey', value: '86% Satisfaction', note: 'Loved for low fuel bills; keep up with gas filter changes.' }
          ],
          de: [
            { source: 'Spritkosten', value: 'Extrem niedrig', note: 'LPG senkt die Kosten pro km bei Vielfahrern deutlich.' },
            { source: 'TÜV-Report', value: 'Gasprüfung nötig', note: 'Tankzustand und gültige GAP/GSP-Bescheinigung prüfen.' },
            { source: 'Käufer-Feedback', value: '86 % Zufriedenheit', note: 'Geschätzt für günstige Tankstopps bei sauberer Gas-Wartung.' }
          ],
          ru: [
            { source: 'Топливо', value: 'Очень дёшево', note: 'ГБО заметно экономит бюджет при больших пробегах.' },
            { source: 'Отчёт TÜV', value: 'Поверка ГБО', note: 'Обязательна проверка баллона и действующего сертификата.' },
            { source: 'Опрос владельцев', value: '86% довольны', note: 'Хвалят экономию при регулярной замене фильтров ГБО.' }
          ]
        },
        extendedChecks: {
          en: ['Switch between petrol and LPG warm to confirm smooth transition.', 'Check tank surface underneath for salt corrosion.', 'Verify Landi Renzo injector service history.'],
          de: ['Warm manuell zwischen Benzin und LPG umschalten.', 'Unterseite des Ringtanks auf Rost prüfen.', 'Wartungshistorie der Landi-Renzo-Injektoren prüfen.'],
          ru: ['Переключите бензин/газ на прогретом авто без рывков.', 'Осмотрите дно газового баллона на коррозию.', 'Уточните историю обслуживания форсунок Landi Renzo.']
        },
        savingsNote: {
          en: 'Lower per-litre LPG price outweighs slightly higher consumption and periodic gas-filter maintenance.',
          de: 'Der günstigere Autogas-Preis gleicht den Mehrverbrauch und Gasfilter-Service locker aus.',
          ru: 'Низкая цена газа с запасом перекрывает чуть больший расход и обслуживание фильтров ГБО.'
        },
        market: {
          supplyDemand: { en: 'Scarcer than pure petrol; strong budget-commuter demand.', de: 'Seltener als reine Benziner; beliebt bei kostenbewussten Pendlern.', ru: 'Реже обычных бензиновых версий; востребована среди экономных водителей.' },
          sweetSpot: { en: '2016–2018 1.4 LPG Edition with fresh gas test (€7,800–€9,800).', de: '2016–2018 1.4 LPG Edition mit frischer Gasprüfung (7.800–9.800 €).', ru: '2016–2018 1.4 LPG Edition со свежей поверкой (€7 800–9 800).' },
          outlook3to5yr: { en: 'Steady floor as long as tank certification stays current (€6,000–€7,400).', de: 'Wertstabil bei gültiger Tank-/Gasprüfung (6.000–7.400 €).', ru: 'Устойчивая цена при действующих документах ГБО (€6 000–7 400).' }
        },
        watchoutExtra: {
          en: ['Verify gas-tank expiry/requalification date before buying.'],
          de: ['Prüffrist bzw. Zustand des LPG-Tanks unbedingt vorab prüfen.'],
          ru: ['Проверьте срок следующего освидетельствования газового баллона.']
        }
      },
      'petrol-turbo-3cyl': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Strong Drivetrain', note: 'SGE 1.0T + M1X 6-MT prove noticeably cleaner than M32 cars.' },
            { source: 'ADAC Pannenstatistik', value: 'Low Callouts', note: 'Reliable when fed proper dexos1 Gen2/Gen3 engine oil.' },
            { source: 'Owner Survey', value: '90% Satisfaction', note: 'Praised as the quietest and most refined Corsa E engine.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Starker Antrieb', note: 'SGE 1.0T + M1X-6-Gang zeigen sich robuster als M32-Versionen.' },
            { source: 'ADAC Pannenstatistik', value: 'Selten Pannen', note: 'Zuverlässig bei korrekter dexos1-Gen2/Gen3-Ölfreigabe.' },
            { source: 'Käufer-Feedback', value: '90 % Zufriedenheit', note: 'Gilt als laufruhigster und harmonischster Corsa-E-Motor.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Удачная связка', note: '1.0T + МКПП M1X заметно надёжнее версий с коробкой M32.' },
            { source: 'ADAC Pannenstatistik', value: 'Редкие отказы', note: 'Надёжен при соблюдении допуска масла dexos1 Gen2/Gen3.' },
            { source: 'Опрос владельцев', value: '90% довольны', note: 'Считается самым тихим и сбалансированным мотором Corsa E.' }
          ]
        },
        extendedChecks: {
          en: ['Confirm oil invoices show dexos1 Gen2/Gen3 spec.', 'Accelerate firmly in 4th from 2,000 rpm to rule out LSPI stutter.', 'Check IntelliLink R4.0 CarPlay/Android Auto pairing.'],
          de: ['Ölrechnungen auf dexos1-Gen2/Gen3-Spezifikation prüfen.', 'Im 4. Gang ab 2.000 U/min durchbeschleunigen (LSPI-Check).', 'IntelliLink R4.0 mit Smartphone testen.'],
          ru: ['Проверьте допуск dexos1 Gen2/Gen3 в чеках ТО.', 'Разгонитесь в пол на 4-й с 2 000 об/мин (проверка LSPI).', 'Проверьте работу CarPlay/Android Auto на IntelliLink R4.0.']
        },
        savingsNote: {
          en: 'Combines low 1.0L tax with ~5.5 L/100km economy and avoids M32 gearbox rebuild bills.',
          de: 'Kombiniert niedrige 1.0L-Steuer mit ~5,5 L/100km Verbrauch und umgeht das M32-Risiko.',
          ru: 'Сочетает низкий налог 1.0 л, расход ~5,5 л/100 км и избавляет от рисков коробки M32.'
        },
        market: {
          supplyDemand: { en: 'Sought-after by commuters; clean 115 HP R4.0 cars sell quickly.', de: 'Bei Pendlern sehr gesucht; gepflegte 115-PS-Wagen gehen rasch weg.', ru: 'Пользуется высоким спросом у тех, кто ездит и по городу, и по трассе.' },
          sweetSpot: { en: '2016–2018 1.0 Turbo 115 HP Edition/Innovation (<95k km, €8,800–€10,800).', de: '2016–2018 1.0 Turbo 115 PS Edition/Innovation (<95 Tkm, 8.800–10.800 €).', ru: '2016–2018 1.0 Turbo 115 л.с. Edition/Innovation (<95 тыс. км, €8 800–10 800).' },
          outlook3to5yr: { en: 'Best value retention in the regular Corsa E lineup (€6,900–€8,400).', de: 'Bester Werterhalt aller normalen Corsa-E-Motorisierungen (6.900–8.400 €).', ru: 'Лучшая сохранность цены среди обычных Corsa E (€6 900–8 400).' }
        },
        watchoutExtra: {
          en: ['Never defer oil changes past 15,000 km on the direct-injection 1.0T.'],
          de: ['Ölwechsel beim 1.0T niemals über 15.000 km hinausziehen.'],
          ru: ['Не затягивайте замену масла дольше 15 000 км на турбомоторе 1.0T.']
        }
      },
      'petrol-turbo-4cyl': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Watch Gearbox', note: 'Port-injected block is solid; M32 bearings need inspection.' },
            { source: 'ADAC Pannenstatistik', value: 'Average', note: 'Coolant hoses, water pump & PCV account for most callouts.' },
            { source: 'Owner Survey', value: '87% Satisfaction', note: 'Praised for punchy highway torque and affordable S/GSi vibe.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Getriebe prüfen', note: 'Saugrohr-Block solide; M32-Lager gezielt kontrollieren.' },
            { source: 'ADAC Pannenstatistik', value: 'Durchschnitt', note: 'Kühlmittelschläuche, Wasserpumpe & PCV häufigste Punkte.' },
            { source: 'Käufer-Feedback', value: '87 % Zufriedenheit', note: 'Geschätzt für kräftigen Durchzug und günstiges S/GSi-Gefühl.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Смотреть КПП', note: 'Блок крепкий, но подшипники M32 требуют внимания.' },
            { source: 'ADAC Pannenstatistik', value: 'Средний уровень', note: 'Основные обращения — помпа, патрубки и клапан ВКГ.' },
            { source: 'Опрос владельцев', value: '87% довольны', note: 'Хвалят уверенную тягу и доступный характер S/GSi.' }
          ]
        },
        extendedChecks: {
          en: ['Listen carefully in 5th & 6th gear for M32 whine.', 'Check water pump and plastic coolant flanges for leaks.', 'Inspect for aftermarket remaps or intake mods.'],
          de: ['Im 5. & 6. Gang genau auf M32-Pfeifen lauschen.', 'Wasserpumpe und Kunststoffflansche auf Lecks prüfen.', 'Auf nachträgliches Chiptuning oder Umbauten achten.'],
          ru: ['Прислушайтесь к гулу M32 на 5-й и 6-й передаче.', 'Проверьте помпу и пластиковые фланцы на подтёки.', 'Убедитесь в отсутствии стороннего чип-тюнинга.']
        },
        savingsNote: {
          en: 'Strong 150 HP pace at a fraction of OPC insurance, brake, and tyre running costs.',
          de: 'Flotte 150 PS zu einem Bruchteil der OPC-Kosten bei Versicherung, Bremse und Reifen.',
          ru: 'Отличная динамика 150 л.с. при заметно более дешёвом содержании, чем у OPC.'
        },
        market: {
          supplyDemand: { en: 'Strong niche demand for clean, unmodified 1.4T 150 HP S/GSi cars.', de: 'Gute Nischen-Nachfrage nach unverbastelten 1.4T mit 150 PS.', ru: 'Хороший спрос на ухоженные стоковые версии 1.4T 150 л.с.' },
          sweetSpot: { en: '2016–2019 1.4 Turbo 150 HP S / Color Edition (<100k km, €9,800–€12,200).', de: '2016–2019 1.4 Turbo 150 PS S / Color Edition (<100 Tkm, 9.800–12.200 €).', ru: '2016–2019 1.4 Turbo 150 л.с. S / Color Edition (<100 тыс. км, €9 800–12 200).' },
          outlook3to5yr: { en: 'Solid floor for unmodified cars with clean gearbox history (€7,600–€9,400).', de: 'Stabiler Restwert für unverbastelte Autos mit sauberem Getriebe (7.600–9.400 €).', ru: 'Хороший остаток стоимости у машин со здоровой коробкой (€7 600–9 400).' }
        },
        watchoutExtra: {
          en: ['Budget proactively for a preventative M32 gearbox oil change on purchase.'],
          de: ['Beim Kauf vorsorglich einen M32-Getriebeölwechsel einplanen.'],
          ru: ['Сразу после покупки сделайте профилактическую замену масла в МКПП M32.']
        }
      },
      'diesel-cdti': {
        stats: {
          en: [
            { source: 'Fuel Economy', value: 'Class Leader', note: '4.1–4.9 L/100km delivers ~1,000 km range from a 45 L tank.' },
            { source: 'TÜV Report', value: 'Watch DPF/Chain', note: 'Long-haul cars age well; city-only diesels fail emissions.' },
            { source: 'Owner Survey', value: '84% Satisfaction', note: 'Loved by commuters; expensive if DPF/chain are neglected.' }
          ],
          de: [
            { source: 'Verbrauch', value: 'Klassenbester', note: '4,1–4,9 L/100km ermöglichen ~1.000 km pro Tankfüllung.' },
            { source: 'TÜV-Report', value: 'DPF/Kette prüfen', note: 'Langstrecken-Autos halten gut; Kurzstrecke schadet DPF & AU.' },
            { source: 'Käufer-Feedback', value: '84 % Zufriedenheit', note: 'Ideal für Pendler; vernachlässigt drohen teure Ketten-/DPF-Kosten.' }
          ],
          ru: [
            { source: 'Экономичность', value: 'Лидер класса', note: '4,1–4,9 л/100 км дают почти 1 000 км на одном баке.' },
            { source: 'Отчёт TÜV', value: 'DPF и цепь', note: 'Трассовые экземпляры надёжны; город губит сажевый фильтр.' },
            { source: 'Опрос владельцев', value: '84% довольны', note: 'Отличный вариант для трассы при своевременной замене масла.' }
          ]
        },
        extendedChecks: {
          en: ['Check oil dipstick isn’t overfilled (diesel dilution from DPF).', 'Listen to dead-cold start for timing-chain rattle.', 'Confirm regular motorway use.'],
          de: ['Ölmessstab auf Überfüllung prüfen (Diesel-Eintrag durch DPF).', 'Kaltstart auf Steuerketten-Rasseln testen.', 'Regelmäßige Autobahnfahrten bestätigen lassen.'],
          ru: ['Проверьте уровень масла на щупе (попадание топлива при регенерации).', 'Послушайте цепь ГРМ на холодном старте.', 'Уточните наличие регулярных поездок по трассе.']
        },
        savingsNote: {
          en: 'Only beats the 1.0T petrol financially if you cover >18,000 km/year on highways.',
          de: 'Lohnt sich gegenüber dem 1.0T-Benziner erst ab ca. 18.000 km/Jahr auf Langstrecke.',
          ru: 'Выгоднее бензинового 1.0T только при пробегах свыше 18 000 км/год по трассе.'
        },
        market: {
          supplyDemand: { en: 'Modest urban demand; bargain prices for rural/highway commuters.', de: 'Ruhigere Nachfrage in Städten; gute Preise für Langstrecken-Pendler.', ru: 'Спокойный спрос в городах; выгодные цены для загородных поездок.' },
          sweetSpot: { en: '2016–2018 1.3 CDTI 95 HP Edition with motorway history (€6,800–€8,600).', de: '2016–2018 1.3 CDTI 95 PS Edition mit Langstrecken-Historie (6.800–8.600 €).', ru: '2016–2018 1.3 CDTI 95 л.с. Edition с трассовым пробегом (€6 800–8 600).' },
          outlook3to5yr: { en: 'Gradual decline as small diesels phase out (€4,800–€6,200).', de: 'Allmähliches Absinken durch sinkende Klein-Diesel-Nachfrage (4.800–6.200 €).', ru: 'Плавное снижение цены из-за ухода малых дизелей (€4 800–6 200).' }
        },
        watchoutExtra: {
          en: ['Budget for timing chain inspection past 130,000 km.'],
          de: ['Ab 130.000 km eine Steuerketten-Prüfung fest einplanen.'],
          ru: ['После 130 тыс. км заложите диагностику цепи ГРМ.']
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: 'Model-Year Updates (MY2016 & MY2018)', de: 'Modelljahr-Updates (MJ 2016 & MJ 2018)', ru: 'Обновления по годам (2016 и 2018)' },
      faceliftKicker: { en: 'MY Updates', de: 'MJ-Updates', ru: 'Обновления' },
      trims: [
        {
          id: 'selection',
          tierClass: 'tier-1',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Selection', de: 'Selection', ru: 'Selection' },
          delta: { en: '-€800 – €1,200', de: '-800 – 1.200 €', ru: '-€800 – €1 200' },
          isSweetSpot: false,
          summary: { en: 'Bare essentials: steel wheels, manual windows rear, AC often optional.', de: 'Schlichte Basis: Stahlfelgen, einfache Ausstattung, Klima teils optional.', ru: 'Строгая база: стальные диски, минимум опций, кондиционер бывает опцией.' },
          highlights: { en: ['6 Airbags & ESP', 'City Steering Mode'], de: ['6 Airbags & ESP', 'City-Lenkmodus'], ru: ['6 подушек и ESP', 'Режим руля City'] }
        },
        {
          id: 'edition',
          tierClass: 'tier-3',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Edition', de: 'Edition', ru: 'Edition' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: { en: 'German sweet spot: AC, power mirrors/windows, cruise control, often IntelliLink.', de: 'Deutscher Preis-Leistungs-Sieger: Klima, E-Spiegel, Tempomat, oft IntelliLink.', ru: 'Оптимальный выбор: кондиционер, круиз, электропакет, часто IntelliLink.' },
          highlights: { en: ['Manual AC & Cruise', 'Often Heated Seats/Wheel', 'Easy Resale'], de: ['Klima & Tempomat', 'Oft Sitz-/Lenkradheizung', 'Leichter Verkauf'], ru: ['Кондиционер и круиз', 'Часто подогрев руля', 'Ликвидная'] }
        },
        {
          id: 'color-edition',
          tierClass: 'tier-5',
          tier: { en: 'Sport Look', de: 'Sport-Optik', ru: 'Спорт-стиль' },
          name: { en: 'Color Edition', de: 'Color Edition', ru: 'Color Edition' },
          delta: { en: '+€500 – €900', de: '+500 – 900 €', ru: '+€500 – €900' },
          isSweetSpot: false,
          summary: { en: 'Contrast black roof, 16" alloys, sport pedals & dark rear glass.', de: 'Schwarzes Kontrastdach, 16"-Alus, Sportpedale & abgedunkelte Scheiben.', ru: 'Чёрная крыша, диски 16", спорт-педали и тонировка сзади.' },
          highlights: { en: ['Black Contrast Roof', '16" Alloy Wheels', 'Tinted Rear Glass'], de: ['Schwarzes Dach', '16"-Alufelgen', 'Solar-Protect'], ru: ['Чёрная крыша', 'Литые диски 16"', 'Тонировка'] }
        },
        {
          id: '120-jahre',
          tierClass: 'tier-6',
          tier: { en: 'Value Pack', de: 'Sondermodell', ru: 'Спецсерия' },
          name: { en: 'Active / 120 Jahre', de: 'Active / 120 Jahre', ru: 'Active / 120 Jahre' },
          delta: { en: '+€700 – €1,100', de: '+700 – 1.100 €', ru: '+€700 – €1 100' },
          isSweetSpot: false,
          summary: { en: 'Special editions bundling heated steering wheel, IntelliLink R4.0 & parking sensors.', de: 'Sondermodelle mit Lenkradheizung, IntelliLink R4.0 & Parksensoren im Paket.', ru: 'Спецсерии с пакетом обогревов, IntelliLink R4.0 и парктрониками.' },
          highlights: { en: ['IntelliLink R4.0', 'Heated Steering Wheel', 'Parking Sensors'], de: ['IntelliLink R4.0', 'Lenkradheizung', 'Parksensoren'], ru: ['IntelliLink R4.0', 'Подогрев руля', 'Парктроники'] }
        },
        {
          id: 'innovation',
          tierClass: 'tier-7',
          tier: { en: 'Comfort Top', de: 'Komfort-Top', ru: 'Комфорт-топ' },
          name: { en: 'Innovation', de: 'Innovation', ru: 'Innovation' },
          delta: { en: '+€1,100 – €1,700', de: '+1.100 – 1.700 €', ru: '+€1 100 – €1 700' },
          isSweetSpot: false,
          summary: { en: 'Bi-xenon headlamps, climate control, ambient lighting & chrome window trim.', de: 'Bi-Xenon-Scheinwerfer, Klimaautomatik, Ambientelicht & Chromleisten.', ru: 'Биксенон, климат-контроль, подсветка салона и хром-отделка.' },
          highlights: { en: ['Bi-Xenon Headlights', 'Auto Climate', 'Chrome Trim'], de: ['Bi-Xenon-Licht', 'Klimaautomatik', 'Chrom-Optik'], ru: ['Биксенон', 'Климат-контроль', 'Хром-пакет'] }
        },
        {
          id: 's-gsi',
          tierClass: 'tier-8',
          tier: { en: 'Sport Trim', de: 'Sportlinie', ru: 'Спорт-версия' },
          name: { en: 'S / GSi', de: 'S / GSi', ru: 'S / GSi' },
          delta: { en: '+€1,800 – €2,800', de: '+1.800 – 2.800 €', ru: '+€1 800 – €2 800' },
          isSweetSpot: false,
          summary: { en: 'Sport body kit, 150 HP turbo pairing, firmer chassis & Recaro seats optional.', de: 'Sport-Bodykit, 150-PS-Turbo, strafferes Fahrwerk & opt. Recaro-Sitze.', ru: 'Спорт-обвес, турбо 150 л.с., плотная подвеска и опц. кресла Recaro.' },
          highlights: { en: ['Sport Body Kit', '17" Alloys & Discs', 'Opt. Recaro Seats'], de: ['Sport-Bodykit', '17"-Alus & Scheiben', 'Opt. Recaro'], ru: ['Спорт-обвес', 'Диски 17" и диски', 'Опц. Recaro'] }
        }
      ],
      matrix: [
        { feature: { en: 'Manual AC / Climate', de: 'Klima / Klimaautomatik', ru: 'Кондиционер / Климат' }, vals: ['opt', 'std', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Cruise Control', de: 'Tempomat', ru: 'Круиз-контроль' }, vals: ['opt', 'std', 'std', 'std', 'std', 'std'] },
        { feature: { en: '16–17" Alloy Wheels', de: 'Alufelgen 16–17"', ru: 'Литые диски 16–17"' }, vals: ['no', 'opt', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'IntelliLink R4.0 (CarPlay)', de: 'IntelliLink R4.0 (CarPlay)', ru: 'IntelliLink R4.0 (CarPlay)' }, vals: ['no', 'opt', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'Heated Seats & Steering Wheel', de: 'Sitz- & Lenkradheizung', ru: 'Подогрев сидений и руля' }, vals: ['no', 'opt', 'opt', 'std', 'opt', 'opt'] },
        { feature: { en: 'Rear Parking Sensors', de: 'Parksensoren hinten', ru: 'Парктроники сзади' }, vals: ['no', 'opt', 'opt', 'std', 'std', 'opt'] },
        { feature: { en: 'Bi-Xenon Headlights', de: 'Bi-Xenon-Scheinwerfer', ru: 'Биксеноновые фары' }, vals: ['no', 'no', 'opt', 'opt', 'std', 'opt'] },
        { feature: { en: 'Sport Chassis & Body Kit', de: 'Sportfahrwerk & Bodykit', ru: 'Спортподвеска и обвес' }, vals: ['no', 'no', 'no', 'no', 'no', 'std'] }
      ],
      interiorNotes: {
        en: ['Big quality leap over Corsa D with soft-touch upper dash, crisp physical climate dials, and popular heated steering wheel.'],
        de: ['Großer Qualitätssprung gegenüber dem Corsa D mit weichem Armaturenbrett, echten Drehreglern und begehrter Lenkradheizung.'],
        ru: ['Большой шаг вперёд после Corsa D: мягкий верх панели, удобные крутилки климата и популярный подогрев руля.']
      },
      cabinByPowertrain: {
        petrol: {
          en: '1.0T 3-cylinder is remarkably hushed at idle thanks to its balance shaft; 6-speed M1X drops highway rpm well below 5-speed 1.2L/1.4L cars.',
          de: 'Der 1.0T-Dreizylinder läuft dank Ausgleichswelle extrem ruhig; das 6-Gang-M1X senkt das Autobahntempo deutlich gegenüber den 5-Gang-Saugern.',
          ru: '3-цилиндровый 1.0T очень тихий благодаря балансирному валу; 6-ст. МКПП M1X заметно снижает обороты на трассе.'
        },
        diesel: {
          en: 'Noticeable cold diesel clatter in town, smoothing into a relaxed, ultra-frugal highway cruiser above 80 km/h.',
          de: 'Im kalten Stadtbetrieb hörbares Dieselnageln, ab 80 km/h ruhig und extrem sparsam auf der Langstrecke.',
          ru: 'Заметный дизельный звук на холодную в городе, на трассе выше 80 км/ч успокаивается и радует расходом.'
        }
      },
      faceliftUpgrades: {
        en: [
          'Corsa E had no exterior mid-cycle facelift, keeping its 2014 sheet metal throughout production.',
          'MY2016 replaced IntelliLink R3.0 with the far faster R4.0 unit supporting Apple CarPlay & Android Auto.',
          'MY2018 added Euro 6d-TEMP updates, retired the 1.3 CDTI, and launched the 150 HP Corsa GSi.'
        ],
        de: [
          'Der Corsa E erhielt kein klassisches Außen-Facelift und behielt sein Design von 2014 bis 2019.',
          'Ab Modelljahr 2016 ersetzte das deutlich schnellere IntelliLink R4.0 (CarPlay / Android Auto) das alte R3.0.',
          'Ab 2018 folgten Euro-6d-TEMP-Updates, das Ende des 1.3 CDTI sowie der sportliche Corsa GSi (150 PS).'
        ],
        ru: [
          'Corsa E не получал внешнего рестайлинга и сохранял дизайн 2014 года до конца выпуска.',
          'С 2016 модельного года устаревшую систему R3.0 заменил быстрый экран IntelliLink R4.0 с CarPlay и Android Auto.',
          'В 2018 году обновили эко-нормы до Euro 6d-TEMP, сняли дизель 1.3 CDTI и выпустили версию GSi (150 л.с.).'
        ]
      }
    }
  }
});
