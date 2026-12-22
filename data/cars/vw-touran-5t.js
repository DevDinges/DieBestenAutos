// AutoDuel Vehicle Data — VW Touran II (5T, 2015–2026)
// Transverse MQB compact MPV lineup (10 engines, pre-2021 + 2021+ Modellpflege).
registerAutoDuelVehicle({
  roster: {
    id: 'vw-touran-5t',
    number: '47',
    carType: 'mpv',
    gridOrder: 47,
    gridLabel: 'VW Touran (5T)',
    yearMake: '2015-2026 VOLKSWAGEN',
    shortTitle: 'TOURAN (5T)',
    fullName: '2015-2026 VW Touran II (5T)',
    rarityClass: 'rarity-dependable',
    rarityLabel: { en: 'FAMILY BENCHMARK', de: 'FAMILIEN-BENCHMARK', ru: 'СЕМЕЙНЫЙ ЭТАЛОН' },
    drivetrain: 'FWD',
    image: 'assets/vw-touran-5t.webp',
    defaultEngineId: '2.0-tdi-evo-150',
    mirroredAngles: null,
    productionSite: {
      country: 'DE',
      en: 'Germany (Wolfsburg)',
      de: 'Deutschland (Wolfsburg)',
      ru: 'Германия (Вольфсбург)'
    },

    sharedSpecs: {
      rustProtection: '@rustVeryGood',
      suspensionWear: '@suspMultiLink',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecMod',
      rideTuning: {
        en: 'Comfort-Tuned MQB Family Setup (DCC Opt.)',
        de: 'Komfortables MQB-Familienfahrwerk (DCC opt.)',
        ru: 'Комфортная семейная подвеска MQB (опц. DCC)'
      },
      highwayNoise: {
        en: '~68 dB · Upright MPV Wind Noise',
        de: '~68 dB · Leichtes Van-Windgeräusch',
        ru: '~68 дБ · Умеренный шум высокого кузова'
      },
      cabinMaterials: {
        en: 'Soft-Touch Dash · Family-Durable Fabrics',
        de: 'Soft-Touch-Cockpit · Robuste Familienstoffe',
        ru: 'Мягкий пластик · Практичная семейная обивка'
      },
      controls: {
        en: 'Physical Climate Knobs & Clear Menus',
        de: 'Echte Klima-Drehregler & klare Menüs',
        ru: 'Физические крутилки климата и понятное меню'
      },
      turningCircle: '11.5 m',
      visibility: {
        en: 'High Seating · Large Upright Glasshouse',
        de: 'Hohe Sitzposition · Große Fensterflächen',
        ru: 'Высокая посадка · Большие окна и обзорность'
      },
      euroNcap: '★★★★★ (2015 / 2022)',
      safetyTech: {
        en: '✓ ESP · ✓ 7 Airbags · ✓ Front Assist AEB',
        de: '✓ ESP · ✓ 7 Airbags · ✓ Front Assist Notbrems',
        ru: '✓ ESP · ✓ 7 подушек · ✓ Front Assist (AEB)'
      },
      rearRoom: {
        en: '3 Individual Sliding Seats (Opt. 7-Seater)',
        de: '3 Einzelsitze verschiebbar (opt. 7-Sitzer)',
        ru: '3 раздельных кресла (опц. 7 мест)'
      },
      isofixEntry: {
        en: '✓ 3× ISOFIX (2nd Row) · Wide Upright Doors',
        de: '✓ 3× ISOFIX (2. Reihe) · Große Türausschnitte',
        ru: '✓ 3× ISOFIX (2-й ряд) · Широкие проёмы'
      },
      bootVolume: '743 L / 1,980 L',
      seatUtility: {
        en: '3 Individual Folding Seats + Flat Front Seat (Opt. 7-Seat: 633–1,857 L)',
        de: '3 Einzelsitze + klappb. Beifahrersitz (opt. 7-Sitzer: 633–1.857 L)',
        ru: '3 раздельных кресла + складное переднее (опц. 7 мест: 633–1 857 л)'
      },
      payloadRoof: '580 kg · 75 kg Roof',
      driveline: 'FWD · Open Diff',
      chassisFeel: {
        en: 'Car-Like MQB Stability & Safe Balance',
        de: 'Pkw-artiges, sicheres MQB-Fahrverhalten',
        ru: 'Легковая управляемость и устойчивость MQB'
      },
      tractionDiff: {
        en: 'FWD · XDS+ Electronic Diff',
        de: 'FWD · XDS+ Quersperre',
        ru: 'FWD · Электронная имитация XDS+'
      },
      braking1000: '~35.4 m',
      brakeSetup: '@discs4',
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demFast'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'VW MQ250 / MQ350 6-Speed Synchronized Manual', de: 'VW MQ250 / MQ350 6-Gang-Schaltgetriebe', ru: 'VW MQ250 / MQ350 6-ст. МКПП' } },
            { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärtsgänge + Rückwärtsgang', ru: '6 вперёд + задняя' } },
            { k: 'fluidService', v: { en: '75W Gear Oil (~2.0–2.3 L · ~120,000 km)', de: '75W Getriebeöl (~2,0–2,3 L · ~120.000 km)', ru: 'Масло 75W (~2,0–2,3 л · ~120 000 км)' } }
          ],
          note: { en: 'Crisp, durable manual gearbox with low upkeep costs and zero mechatronics risk.', de: 'Präzises, langlebiges Schaltgetriebe mit niedrigen Kosten und ohne Mechatronik-Risiko.', ru: 'Чёткая и надёжная механика с недорогим обслуживанием и без риска мехатроника.' }
        },
        clutchDmf: '@clutchDmf',
        driveline: '@driveFwd'
      },
      buildQualityRust: { rustProtection: '@rustGalvanized12y', suspensionWear: '@suspMultiLink' },
      electronicsReliability: { starterAlternator: '@starterStandard12v', electronicsRisk: '@elecSimpleEps' },
      rideNoiseComfort: {
        rideTuning: {
          specs: [{ k: 'damperSetup', v: { en: 'McPherson Front / Multi-Link Rear (DCC Opt.)', de: 'McPherson vorn / Mehrlenker-HA (DCC opt.)', ru: 'McPherson спереди / Многорычажка сзади (опц. DCC)' } }],
          note: { en: 'Well-damped for family loads; optional DCC adaptive dampers improve comfort on broken city streets.', de: 'Gut abgestimmt für Zuladung; optionale DCC-Dämpfer erhöhen den Komfort auf schlechten Straßen.', ru: 'Хорошо сбалансирована под загрузку; опция DCC улучшает комфорт на неровностях.' }
        },
        highwayNoise: {
          specs: [{ k: 'cabinNoise130', v: { en: '~68 dB(A) at 130 km/h', de: '~68 dB(A) bei 130 km/h', ru: '~68 дБ(А) при 130 км/ч' } }],
          note: { en: 'Quiet for a tall MPV, though upright side glass creates slightly more wind hum than a Golf or Passat.', de: 'Ruhig für einen Van; die aufrechten Fensterflächen erzeugen etwas mehr Windgeräusch als im Passat.', ru: 'Тихий для компактвэна, хотя высокий кузов даёт чуть больше шума ветра, чем у Passat.' }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [{ k: 'dashTrim', v: { en: 'Soft-Touch Upper Dash · Hard Lower Storage Bins', de: 'Soft-Touch-Oberseite · Robuste Ablagen', ru: 'Мягкий верх панели · Практичные ниши' } }],
          note: { en: 'Built for daily family abuse with up to 47 clever storage cubbies and durable door trims.', de: 'Ausgelegt auf harten Familienalltag mit bis zu 47 cleveren Ablagen und robusten Bezügen.', ru: 'Рассчитан на семейную эксплуатацию: до 47 ниш и износостойкая отделка.' }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [{ k: 'turningDiam', v: '11.5 m' }, { k: 'bodyDimensions', v: '4,527 × 1,829 mm' }],
          note: { en: 'Compact 4.53 m footprint fits easily into standard urban garages despite massive interior volume.', de: 'Kompakte 4,53 m Außenlänge passen leicht in normale Parkhäuser trotz riesigem Raumangebot.', ru: 'Компактная длина 4,53 м удобна для парковки при огромном объёме салона.' }
        },
        visibility: {
          specs: [{ k: 'sightlines', v: { en: 'Commanding View · Large Rear Quarter Windows', de: 'Erhöhte Übersicht · Große Seitenfenster', ru: 'Командная посадка · Крупные стёкла' } }],
          note: { en: 'Among the best all-round sightlines in any modern family car thanks to tall upright glass.', de: 'Eine der besten Rundumsichten unter modernen Familienautos dank steiler Glasflächen.', ru: 'Одна из лучших обзорностей среди современных семейных машин.' }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [{ k: 'ncapOverall', v: '★★★★★ (2015 / 2022)' }, { k: 'airbagsCount', v: { en: '7 Airbags (Opt. 9 incl. Rear Side)', de: '7 Airbags (opt. 9 inkl. Fond-Seiten)', ru: '7 подушек (опц. 9 с задними боковыми)' } }],
          note: { en: 'Earned five stars in 2015 and was re-tested under stricter 2022 protocols, retaining its 5-star rating.', de: '2015 mit 5 Sternen getestet und 2022 nach strengeren Regeln erneut mit 5 Sternen bestätigt.', ru: 'Получил 5 звёзд в 2015 году и подтвердил 5 звёзд при повторном тесте 2022 года.' }
        },
        safetyTech: {
          specs: [{ k: 'activeAssists', v: { en: '✓ ESP · ✓ Front Assist · ✓ Multi-Collision Brake', de: '✓ ESP · ✓ Front Assist · ✓ Multikollisionsbremse', ru: '✓ ESP · ✓ Front Assist · ✓ Торможение после удара' } }],
          note: { en: '2021+ updates added IQ.Drive Travel Assist, Lane Assist, and updated radar sensors.', de: 'Ab 2021 kamen IQ.Drive Travel Assist, Spurhalteassistent und neuere Radarsensoren hinzu.', ru: 'С 2021 года добавлены IQ.Drive Travel Assist, удержание в полосе и обновлённый радар.' }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [{ k: 'wheelbase', v: '2,791 mm' }],
          note: { en: 'Three full-width individual second-row seats slide 200 mm fore/aft and recline independently.', de: 'Drei vollwertige Einzelsitze in Reihe 2 lassen sich um 200 mm verschieben und neigen.', ru: 'Три полноценных отдельных кресла второго ряда сдвигаются на 200 мм и регулируются по наклону.' }
        },
        isofixEntry: {
          specs: [{ k: 'isofixAccess', v: { en: '✓ 3× ISOFIX (Row 2) · Opt. 2× (Row 3)', de: '✓ 3× ISOFIX (Reihe 2) · opt. 2× (Reihe 3)', ru: '✓ 3× ISOFIX (2-й ряд) · опц. 2× (3-й ряд)' } }],
          note: { en: 'True three-abreast child-seat capability with optional factory integrated booster seats.', de: 'Echte Drei-Kindersitz-Tauglichkeit nebeneinander; ab Werk optional mit integrierten Kindersitzen.', ru: 'Три полноценных крепления ISOFIX рядом — редкость даже среди более крупных SUV.' }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [{ k: 'bootUpDown', v: '743 L / 1,980 L (5-Seat)' }],
          note: { en: '5-seater baseline holds 743–1,980 L; optional 7-seater folds flat to 633–1,857 L (137 L with 7 seats up).', de: '5-Sitzer: 743–1.980 L Kofferraum; optionaler 7-Sitzer: 633–1.857 L (137 L bei 7 Sitzen).', ru: '5-местная база: 743–1 980 л; опция 7 мест: 633–1 857 л (137 л при всех поднятых).' }
        },
        seatUtility: {
          specs: [{ k: 'foldingMech', v: { en: 'Fold-Flat 2nd Row + Folding Front Passenger', de: 'Ebener Ladeboden + klappb. Beifahrersitz', ru: 'Ровный пол + складное переднее кресло' } }],
          note: { en: 'Low 62 cm loading sill and boxy roofline fit strollers, bikes, or tall appliances upright.', de: 'Niedrige Ladekante und kastenförmige Öffnung schlucken Kinderwagen oder Fahrräder problemlos.', ru: 'Низкий порог погрузки и вертикальная дверь позволяют перевозить коляски и крупные вещи стоя.' }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [{ k: 'maxPayload', v: '580 kg' }, { k: 'roofLoad', v: '75 kg' }],
          note: { en: 'Generous payload accommodates five adults, holiday luggage, and a roof box.', de: 'Gute Zuladung für fünf Erwachsene, Urlaubsgepäck und eine Dachbox.', ru: 'Солидный запас грузоподъёмности для семьи, багажа и бокса на крыше.' }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [{ k: 'kerbWeight', v: '1,480 kg' }],
          note: { en: 'Drives far more like a compact hatchback than a tall van thanks to MQB geometry.', de: 'Fährt sich dank MQB-Plattform deutlich Pkw-artiger und handlicher als klassische Vans.', ru: 'Управляется заметно ближе к легковому хэтчбеку, чем к традиционному минивэну.' }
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
        touranThreeIsofix: {
          en: 'You need three child seats side by side: Three separate sliding second-row seats with 3× ISOFIX beat nearly every mid-size SUV.',
          de: 'Du brauchst drei Kindersitze nebeneinander: Drei verschiebbare Einzelsitze mit 3× ISOFIX schlagen fast jedes SUV.',
          ru: 'Нужны три детских кресла рядом: Три отдельных кресла с 3× ISOFIX выигрывают у большинства кроссоверов.'
        },
        touranHugeBoot: {
          en: 'You haul strollers, bikes, and holiday gear: Up to 743–1,980 L of boxy cargo space (633–1,857 L on 7-seaters) loads effortlessly.',
          de: 'Du transportierst oft Kinderwagen oder Sperrgut: 743–1.980 L Kofferraum (7-Sitzer: 633–1.857 L) sind kaum zu schlagen.',
          ru: 'Нужен максимум багажника: До 743–1 980 л ровного объёма (633–1 857 л у 7-местного) без лишней длины.'
        },
        touranCompactLength: {
          en: 'You want maximum room in compact dimensions: Only 4.53 m long with huge glasshouse visibility for easy city parking.',
          de: 'Du willst viel Raum auf kompakter Fläche: Nur 4,53 m Länge mit Top-Rundumsicht erleichtern enge Parkhäuser.',
          ru: 'Важна компактность в городе: Всего 4,53 м длины и отличная обзорность упрощают парковку.'
        },
        touranDieselAutobahn: {
          en: 'You regularly drive fully loaded long distances: Strong 2.0 TDI torque and a 58 L tank keep fuel stops rare on family holidays.',
          de: 'Du fährst oft voll beladen Langstrecke: Kräftiger 2.0 TDI und 58-L-Tank sorgen für entspannte Urlaubsetappen.',
          ru: 'Частые дальние поездки полной семьёй: Тяга 2.0 TDI и бак 58 л дают большой запас хода.'
        },
        touranPetrolShortTrips: {
          en: 'You mainly do school runs and city errands: Belt-driven TSI engines avoid DPF/AdBlue headaches on cold short trips.',
          de: 'Du fährst meist Kita-Runden und Kurzstrecke: Die Zahnriemen-TSI vermeiden DPF- und AdBlue-Probleme.',
          ru: 'В основном короткие городские поездки: Бензиновые TSI избавят от проблем с DPF и AdBlue.'
        },
        touranModestBasePull: {
          en: 'You travel fully loaded with 7 people or a caravan: Entry 1.0/1.2 TSI engines need frequent downshifts on steep hills.',
          de: 'Du fährst oft mit 7 Personen oder Wohnwagen: Die Basis-TSI (1.0/1.2) brauchen bergauf spürbar Drehzahl.',
          ru: 'Часто ездите вшестером или с прицепом: Базовые 1.0/1.2 TSI требуют частых переключений в гору.'
        },
        touranNoAwd: {
          en: 'You want all-wheel drive or rugged SUV ground clearance: The Touran 5T is strictly FWD with standard road height.',
          de: 'Du suchst Allradantrieb oder viel Bodenfreiheit: Den Touran 5T gibt es ausschließlich mit Frontantrieb.',
          ru: 'Нужен полный привод или высокий клиренс: Touran 5T бывает только переднеприводным.'
        },
        touranVanillaStyle: {
          en: 'You value sporty styling over utility: Functional upright box proportions prioritize interior space ahead of emotional design.',
          de: 'Dir ist emotionales Design wichtiger als Raum: Die sachliche Van-Form stellt Nutzen klar vor Sportlichkeit.',
          ru: 'Внешний эффект важнее практичности: Строгая форма минивэна создана ради простора, а не эмоций.'
        },
        touranShortDieselRisk: {
          en: 'You drive under 10,000 km a year in town: Modern SCR/AdBlue diesels dislike repeated cold commutes.',
          de: 'Du fährst unter 10.000 km pro Jahr in der Stadt: Moderne AdBlue-Diesel mögen ständige Kurzstrecken nicht.',
          ru: 'Пробег менее 10 тыс. км в год по городу: Современные дизели с AdBlue не любят холодные короткие поездки.'
        },
        touranDryDsgWatch: {
          en: 'You sit in daily stop-and-go traffic with automatic: The optional DQ200 dry 7-DSG wears faster in urban jams.',
          de: 'Du stehst täglich mit Automatik im Stau: Das optionale trockene DQ200 7-DSG verschleißt im Stop-and-Go schneller.',
          ru: 'Вы часто стоите в пробках на автомате: Опциональный сухой DQ200 7-DSG быстрее изнашивается в заторе.'
        }
      }
    },
    buyerFitGroups: {
      'petrol-base': {
        summary: {
          en: 'Sensible, low-fuss urban family van — great for school runs, tight parking, and light loads.',
          de: 'Vernünftiger Familien-Van für den Alltag — ideal für Stadt, Kita-Runden und normale Zuladung.',
          ru: 'Рациональный семейный минивэн для города, поездок с детьми и умеренной нагрузки.'
        },
        ideal: ['touranThreeIsofix', 'touranHugeBoot', 'touranPetrolShortTrips'],
        skip: ['touranModestBasePull', 'touranNoAwd', 'touranVanillaStyle']
      },
      'petrol-mid': {
        summary: {
          en: 'Well-rounded family all-rounder balancing smooth turbo pull, easy short-trip tolerance, and huge space.',
          de: 'Ausgewogener Familien-Allrounder mit kräftigem Durchzug, Kurzstrecken-Tauglichkeit und riesigem Platz.',
          ru: 'Сбалансированный семейный вариант: уверенная тяга, спокойное отношение к городу и огромный салон.'
        },
        ideal: ['touranThreeIsofix', 'touranHugeBoot', 'touranPetrolShortTrips'],
        skip: ['touranNoAwd', 'touranVanillaStyle', 'touranDryDsgWatch']
      },
      'diesel-tdi': {
        summary: {
          en: 'Germany’s quintessential long-distance family hauler with effortless torque, towing reserve, and low fuel bills.',
          de: 'Deutschlands Klassiker für Familien-Langstrecken — souveräner Durchzug, Zuglast und niedriger Verbrauch.',
          ru: 'Классический семейный дальнобойщик: мощная тяга, отличный запас хода и низкий расход топлива.'
        },
        ideal: ['touranThreeIsofix', 'touranHugeBoot', 'touranDieselAutobahn'],
        skip: ['touranShortDieselRisk', 'touranNoAwd', 'touranVanillaStyle']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Galvanized MQB Body — Check Panoramic Roof Drains & Rear Brakes',
          strengths: ['Strong zinc galvanization protects outer panels well; solid door fit and interior assembly quality.'],
          watchouts: ['Optional panoramic sunroof drains can clog and damp footwells; rear brake discs rust on light-use family cars.'],
          beforeYouBuy: ['Lift floor carpets if equipped with a panoramic roof and check rear brake disc contact faces and front wishbone bushes.']
        },
        de: {
          headline: 'Verzinkte MQB-Basis — Panoramadach-Abläufe & Bremsen hinten prüfen',
          strengths: ['Sehr guter Rostschutz an den Außenblechen sowie solide Spaltmaße und robuste Verarbeitung.'],
          watchouts: ['Optionale Panoramadach-Abläufe können verstopfen; hintere Bremsscheiben neigen bei wenig Last zu Rost.'],
          beforeYouBuy: ['Bei Panoramadach die Fußräume auf Feuchtigkeit prüfen sowie hintere Bremsscheiben und Querlenkerlager ansehen.']
        },
        ru: {
          headline: 'Оцинкованный кузов MQB — проверьте дренаж панорамы и задние тормоза',
          strengths: ['Отличная оцинковка кузова и качественная сборка салона без ранних сверчков.'],
          watchouts: ['Дренажи опциональной панорамной крыши могут забиваться; задние диски ржавеют при спокойной езде.'],
          beforeYouBuy: ['Проверьте сухость ковров при наличии панорамы, состояние задних дисков и сайлентблоков рычагов.']
        }
      }
    },
    dossierGroups: {
      'standard-chassis': ['buildQualityRust']
    },

    sharedGearboxes: {
      '6-mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'MQ250 / MQ350 · 6-Speed Manual', de: 'MQ250 / MQ350 · 6-Gang-Schaltgetriebe', ru: 'MQ250 / MQ350 · Механика' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' }
      },
      '7-dsg-dry': {
        category: 'automatic',
        label: { en: '7-Speed Dry DSG', de: '7-Gang Trocken-DSG', ru: '7-ст. Сухой DSG' },
        shortLabel: { en: '7-DSG', de: '7-DSG', ru: '7-DSG' },
        subLabel: { en: 'DQ200 · Dry Dual-Clutch Automatic', de: 'DQ200 · Trockenes Doppelkupplungsgetriebe', ru: 'DQ200 · Сухой робот' },
        specOverrides: { gearbox: '@dsg7Dry', clutchDmf: '@dualClutchDry' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW DQ200 7-Speed Dry Dual-Clutch', de: 'VW DQ200 7-Gang Trocken-DSG', ru: 'VW DQ200 7-ст. сухой робот DSG' } },
                { k: 'gearsStages', v: { en: '7 Forward + Reverse (250 Nm Rated)', de: '7 Vorwärts + Rückwärts (bis 250 Nm)', ru: '7 вперёд + задняя (до 250 Н·м)' } },
                { k: 'fluidService', v: { en: 'Mechatronics & Gear Oil (~1.9 L · Check ~80k km)', de: 'Mechatronik & Getriebeöl (~1,9 L · ab 80 Tkm)', ru: 'Масло мехатроника и коробки (~1,9 л)' } }
              ],
              note: { en: 'Quick shifts and low drag, but heavy family loads and stop-and-go city traffic accelerate clutch wear.', de: 'Schnelle Wechsel und wenig Verlust, aber volle Zuladung und Stau belasten Kupplung und Mechatronik.', ru: 'Быстрые переключения и малый расход, но пробки и полная загрузка ускоряют износ сцеплений.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 6.4, badges: { en: ['Fast DQ200 DSG', 'Watch Urban Wear'], de: ['Schnelles DQ200 DSG', 'Stau-Verschleiß prüfen'], ru: ['Быстрый DQ200 DSG', 'Износ в пробках'] } }
        },
        dossier: {
          en: {
            headline: 'DQ200 7-Speed Dry DSG — Quick Shifts, Sensitive to Heavy Loads',
            strengths: ['Crisp upshifts and low drag keep fuel use close to the manual gearbox.'],
            watchouts: ['Dry clutch judder in 1st/2nd gear and hydraulic accumulator leaks in the mechatronics unit.'],
            beforeYouBuy: ['Creep slowly uphill in 2nd gear and feel for shudder, hesitation, or gear-indicator warnings.']
          },
          de: {
            headline: 'DQ200 7-Gang Trocken-DSG — Schnell, aber empfindlich im Stau',
            strengths: ['Flinke Gangwechsel und kaum Mehrverbrauch gegenüber dem Handschalter.'],
            watchouts: ['Rupfende Trockenkupplung beim Anfahren und Druckspeicher-Fehler in der Mechatronik.'],
            beforeYouBuy: ['Warmgefahren langsam bergauf im 2. Gang anfahren und auf Ruckeln oder Warnmeldungen achten.']
          },
          ru: {
            headline: 'DQ200 7-ст. сухой DSG — быстрый, но чувствителен к пробкам',
            strengths: ['Шустрые переключения и минимальный рост расхода топлива.'],
            watchouts: ['Дрожь сухого сцепления на 1–2 передаче и ошибки гидроаккумулятора мехатроника.'],
            beforeYouBuy: ['На прогретой машине плавно ускорьтесь на 2-й передаче в горку — без дрожи и рывков.']
          }
        },
        repairGuideExtra: {
          routine: [
            { when: { en: '80,000–100,000 km', de: '80.000–100.000 km', ru: '80–100 тыс. км' }, action: { en: 'Check DQ200 mechatronics oil & software update', de: 'DQ200-Mechatronik-Öl & Softwarestand prüfen', ru: 'Проверка масла мехатроника и прошивки DQ200' }, cost: '€180–€320' }
          ],
          critical: [
            { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'Dry dual-clutch pack / mechatronics accumulator', de: 'Trockenkupplung / Mechatronik-Druckspeicher', ru: 'Сухое сцепление / аккумулятор мехатроника' }, cost: '€1,150–€1,850', risk: { en: 'Gearbox fault & no-drive condition', de: 'Getriebestörung / Ausfall', ru: 'Аварийный режим КПП' }, damage: '€2,400+' }
          ]
        }
      },
      '6-dsg-wet': {
        category: 'automatic',
        label: { en: '6-Speed Wet DSG', de: '6-Gang Nass-DSG', ru: '6-ст. Мокрый DSG' },
        shortLabel: { en: '6-DSG', de: '6-DSG', ru: '6-DSG' },
        subLabel: { en: 'DQ250 · Wet Dual-Clutch Automatic', de: 'DQ250 · Nasses Doppelkupplungsgetriebe', ru: 'DQ250 · Мокрый робот' },
        specOverrides: { gearbox: '@dsg6Wet', clutchDmf: '@dualClutchWet' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW DQ250 6-Speed Wet Dual-Clutch', de: 'VW DQ250 6-Gang Nass-DSG', ru: 'VW DQ250 6-ст. мокрый робот DSG' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse (380–400 Nm Rated)', de: '6 Vorwärts + Rückwärts (380–400 Nm)', ru: '6 вперёд + задняя (380–400 Н·м)' } },
                { k: 'fluidService', v: { en: 'Wet DSG Fluid & Filter (~5.2 L · @ 60,000 km)', de: 'Nass-DSG-Öl & Filter (~5,2 L · alle 60 Tkm)', ru: 'Масло и фильтр DSG (~5,2 л · 60 тыс. км)' } }
              ],
              note: { en: 'Proven wet-clutch DSG well suited to towing and heavy family loads when serviced every 60,000 km.', de: 'Bewährtes Nasskupplungs-DSG für Zugbetrieb und Familienlast bei Ölwechsel alle 60.000 km.', ru: 'Надёжный мокрый DSG для трассы и прицепа при замене масла каждые 60 тыс. км.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 7.9, badges: { en: ['Robust DQ250 DSG', '60k km Oil Service'], de: ['Starkes DQ250 DSG', '60 Tkm Ölwechsel'], ru: ['Крепкий DQ250 DSG', 'Масло раз в 60 ткм'] } }
        }
      },
      '7-dsg-wet': {
        category: 'automatic',
        label: { en: '7-Speed Wet DSG', de: '7-Gang Nass-DSG', ru: '7-ст. Мокрый DSG' },
        shortLabel: { en: '7-DSG', de: '7-DSG', ru: '7-DSG' },
        subLabel: { en: 'DQ381 · Wet Dual-Clutch Automatic', de: 'DQ381 · Nasses Doppelkupplungsgetriebe', ru: 'DQ381 · Мокрый робот' },
        specOverrides: { gearbox: '@dsg7Wet', clutchDmf: '@dualClutchWet' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW DQ381 7-Speed Wet Dual-Clutch', de: 'VW DQ381 7-Gang Nass-DSG', ru: 'VW DQ381 7-ст. мокрый робот DSG' } },
                { k: 'gearsStages', v: { en: '7 Forward + Reverse (420 Nm Rated)', de: '7 Vorwärts + Rückwärts (bis 420 Nm)', ru: '7 вперёд + задняя (до 420 Н·м)' } },
                { k: 'fluidService', v: { en: 'Wet DSG Fluid & Filter (~6.0 L · 60–120k km)', de: 'Nass-DSG-Öl & Filter (~6,0 L · 60–120 Tkm)', ru: 'Масло и фильтр DSG (~6,0 л · 60–120 тыс. км)' } }
              ],
              note: { en: 'VW’s benchmark modern wet dual-clutch: low cruising RPM, strong towing durability, and smooth shifts.', de: 'VWs bestes Alltags-DSG: niedrige Autobahndrehzahl, hohe Zuglast-Reserve und geschmeidige Wechsel.', ru: 'Лучший современный мокрый робот VW: низкие обороты на трассе и высокая надёжность.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.3, badges: { en: ['Smooth DQ381 7-DSG', 'Wet Clutch'], de: ['Feines DQ381 7-DSG', 'Nasskupplung'], ru: ['Плавный DQ381 7-DSG', 'Мокрое сцепление'] } }
        }
      }
    },

    engines: [
      {
        id: '1.0-tsi-115',
        engineRef: 'vag-1.0-tsi-115',
        defaultGearboxId: '6-mt',
        gearboxes: [{ id: '6-mt', isDefault: true }],
        buyerFitGroup: 'petrol-base',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 115,
        drivetrain: 'FWD',
        shortTitle: 'TOURAN 1.0 TSI (115)',
        fullName: '2018-2020 VW Touran (5T) 1.0 TSI (115)',
        engineBadge: '1.0L TSI • 115 HP',
        engineSubLabel: {
          en: '1.0 TSI DKRF (09/2018–07/2020) • FWD',
          de: '1.0 TSI DKRF (09/2018–07/2020) • FWD',
          ru: '1.0 TSI DKRF (09/2018–07/2020) • FWD'
        },
        originalMsrp: { en: '€26,450 New', de: '26.450 € Neu', ru: '€26 450 новый' },
        estUsedPrice: '€17,200',
        perkLabel: { en: 'Low Tax • Urban School-Run Pick', de: 'Niedrige Steuer • Stadt-Tipp', ru: 'Низкий налог • Для города' },
        remarkablePositives: {
          en: [
            'Belt-driven 1.0 TSI with low running costs',
            'Honest 5.8–6.6 L/100km & ~935 km range',
            'Massive 743 L / 1,980 L boot & 3× ISOFIX',
            'Compact 4.53 m body & commanding sightlines',
            'Low road tax & affordable insurance tier'
          ],
          de: [
            'Robuster 1.0-TSI-Zahnriemen mit wenig Risiko',
            'Echte 5,8–6,6 L/100km & ~935 km Reichweite',
            'Riesige 743–1.980 L Kofferraum & 3× ISOFIX',
            'Kompakte 4,53 m Länge & sehr gute Rundumsicht',
            'Sehr günstige Steuer & Versicherung'
          ],
          ru: [
            'Надёжный ременной 1.0 TSI с малыми расходами',
            'Реальные 5,8–6,6 л/100 км и запас ~935 км',
            'Багажник 743–1 980 л и 3× ISOFIX сзади',
            'Длина 4,53 м и отличная обзорность в городе',
            'Низкий налог и доступная страховка'
          ]
        },
        notableNegatives: {
          en: [
            'Modest 11.3s sprint feels stretched fully loaded',
            'Noticeable 3-cylinder thrum on steep inclines',
            '1,300 kg tow limit restricts large caravans',
            'Manual gearbox only on European 1.0 TSI',
            'Higher wind noise than lower estates at 130'
          ],
          de: [
            'Zähe 11,3 s bei voller Urlaubsbeladung',
            'Kerniger Dreizylinder-Klang an Steigungen',
            '1.300 kg Anhängelast für schwere Anhänger knapp',
            'Nur mit 6-Gang-Schaltgetriebe erhältlich',
            'Etwas lauterer Wind bei 130 km/h als Kombis'
          ],
          ru: [
            'Скромные 11,3 с разгона при полной загрузке',
            'Характерный звук 3 цилиндров на подъёмах',
            'Прицеп лишь 1 300 кг для тяжёлых караванов',
            'Доступен только с 6-ст. механикой',
            'На 130 км/ч шумнее ветра, чем низкие универсалы'
          ]
        },
        specOverrides: {
          engineName: { en: '1.0L TSI (115 HP)', de: '1.0L TSI (115 PS)', ru: '1.0L TSI (115 л.с.)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,300 kg',
          sprint0100: '11.3 s',
          topSpeed: '190 km/h',
          realWorldFuel: '5.8–6.6 L/100km',
          tankRange: '58 L (~935 km)',
          euroNorm: 'Euro 6d-TEMP',
          taxInsurance: '@tierLow',
          serviceWear: '@tierLow'
        },
        subStats: {
          transmissionDriveline: { score: 8.2, badges: { en: ['Robust MQ250 6-MT', 'Zero DSG Risk'], de: ['Robuste 6-Gang', 'Ohne DSG-Risiko'], ru: ['Надёжная 6-МКПП', 'Без риска DSG'] } },
          buildQualityRust: { score: 8.0, badges: { en: ['Galvanized MQB', 'Check Roof Drains'], de: ['Verzinkter MQB', 'Dachablauf prüfen'], ru: ['Оцинкованный MQB', 'Проверить дренаж'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['Mature MIB2', 'Low Sensor Risk'], de: ['Ausgereiftes MIB2', 'Solide Elektronik'], ru: ['Зрелый MIB2', 'Минимум сбоев'] } },
          rideNoiseComfort: { score: 7.5, badges: { en: ['Supple Family Ride', '3-Cyl Note'], de: ['Komfortabel', '3-Zyl.-Klang'], ru: ['Мягкая подвеска', 'Звук 3 цилиндров'] } },
          interiorQualityFeatures: { score: 7.8, badges: { en: ['47 Storage Cubbies', 'Physical Knobs'], de: ['47 Ablagen', 'Echte Drehregler'], ru: ['47 ниш в салоне', 'Физ. крутилки'] } },
          visibilityManeuverability: { score: 8.5, badges: { en: ['Huge Glasshouse', '4.53m Length'], de: ['Top-Rundumsicht', '4,53 m Länge'], ru: ['Отличный обзор', 'Длина 4,53 м'] } },
          safetyProtection: { score: 8.6, badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] } },
          passengerSpaceErgonomics: { score: 9.4, badges: { en: ['3× ISOFIX Row 2', 'Opt. 7-Seater'], de: ['3× ISOFIX Reihe 2', 'opt. 7-Sitzer'], ru: ['3× ISOFIX ряд 2', 'Опц. 7 мест'] } },
          interiorBootSpace: { score: 9.8, badges: { en: ['743L / 1,980L Boot', 'Boxy Opening'], de: ['743–1.980 L Kofferraum', 'Hohe Öffnung'], ru: ['Багажник 743–1 980 л', 'Удобный проём'] } },
          payloadTowing: { score: 7.6, badges: { en: ['580 kg Payload', '1,300 kg Tow'], de: ['580 kg Zuladung', '1.300 kg Zuglast'], ru: ['580 кг нагрузка', 'Прицеп 1 300 кг'] } },
          accelerationOvertaking: { score: 5.2, badges: { en: ['11.3s 0–100 km/h', '190 km/h Vmax'], de: ['11,3 s 0–100 km/h', '190 km/h Spitze'], ru: ['11,3 с до 100 км/ч', '190 км/ч'] } },
          handlingAgility: { score: 6.9, badges: { en: ['Safe MQB Balance', 'Car-Like Feel'], de: ['Sichere Balance', 'Pkw-artig'], ru: ['Понятный MQB', 'Легковой характер'] } },
          brakingPerformance: { score: 8.1, badges: { en: ['~35.4 m Stop', '4× Disc Brakes'], de: ['~35,4 m Bremsweg', '4× Scheiben'], ru: ['~35,4 м торможение', '4× диски'] } },
          efficiencyFuel: { score: 7.4, badges: { en: ['5.8–6.6 L/100km', '~935 km Range'], de: ['5,8–6,6 L/100km', '~935 km Reichweite'], ru: ['5,8–6,6 л/100 км', '~935 км запас'] } },
          taxInsuranceNorm: { score: 8.1, badges: { en: ['Euro 6d-TEMP', 'Low Tax'], de: ['Euro 6d-TEMP', 'Niedrige Steuer'], ru: ['Euro 6d-TEMP', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 8.2,
            badges: { en: ['Simple 1.0 TSI', 'No DSG Costs'], de: ['Simpler 1.0 TSI', 'Ohne DSG-Kosten'], ru: ['Простой 1.0 TSI', 'Без затрат на DSG'] },
            repairGuide: {
              routine: [
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 Jahre', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz + Wasserpumpe wechseln', ru: 'Замена ремня ГРМ и помпы' }, cost: '€580–€880' },
                { when: { en: 'Every 60,000 km / 4 yrs', de: 'Alle 60.000 km / 4 Jahre', ru: 'Каждые 60 тыс. км / 4 года' }, action: { en: 'Spark plugs & air filter service', de: 'Zündkerzen & Luftfilter erneuern', ru: 'Замена свечей и воздушного фильтра' }, cost: '€180–€260' }
              ],
              critical: [
                { when: { en: '90,000–130,000 km', de: '90.000–130.000 km', ru: '90–130 тыс. км' }, action: { en: 'Thermostat / water-pump housing seepage', de: 'Thermostat- / Wasserpumpengehäuse undicht', ru: 'Течь корпуса термостата / помпы' }, cost: '€480–€780', risk: { en: 'Coolant loss & overheating', de: 'Kühlmittelverlust / Überhitzung', ru: 'Утечка антифриза и перегрев' }, damage: '€1,800+' },
                { when: { en: '5–8 yrs (Panoramic roof)', de: '5–8 Jahre (Panoramadach)', ru: '5–8 лет (панорамная крыша)' }, action: { en: 'Clogged sunroof drains & wet footwells', de: 'Verstopfte Panoramadach-Abläufe', ru: 'Засор дренажа панорамной крыши' }, cost: '€180–€450', risk: { en: 'Cabin mould & floor electronics corrosion', de: 'Feuchtigkeit & Kabelkorrosion', ru: 'Сырость и коррозия проводки' }, damage: '€1,200+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Strong Family Demand', 'Low Supply Loss'], de: ['Hohe Nachfrage', 'Sehr wertstabil'], ru: ['Высокий спрос', 'Отличная ликвидность'] } }
        }
      },
      {
        id: '1.2-tsi-110',
        engineRef: 'vag-1.2-tsi-110',
        defaultGearboxId: '6-mt',
        gearboxes: [{ id: '6-mt', isDefault: true }],
        buyerFitGroup: 'petrol-base',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 110,
        drivetrain: 'FWD',
        shortTitle: 'TOURAN 1.2 TSI (110)',
        fullName: '2015-2018 VW Touran (5T) 1.2 TSI (110)',
        engineBadge: '1.2L TSI • 110 HP',
        engineSubLabel: {
          en: '1.2 TSI CYVB (05/2015–07/2018) • FWD',
          de: '1.2 TSI CYVB (05/2015–07/2018) • FWD',
          ru: '1.2 TSI CYVB (05/2015–07/2018) • FWD'
        },
        originalMsrp: { en: '€23,675 New', de: '23.675 € Neu', ru: '€23 675 новый' },
        estUsedPrice: '€13,900',
        perkLabel: { en: 'Value Entry • 4-Cyl Smoothness', de: 'Günstiger Einstieg • 4-Zylinder', ru: 'Доступный вход • 4 цилиндра' },
        remarkablePositives: {
          en: [
            'Smooth belt-driven 4-cylinder EA211 unit',
            'Affordable used entry into Touran 5T',
            'Massive 743 L / 1,980 L boot & 3× ISOFIX',
            'Easy urban driving with tall glasshouse',
            'Low annual tax & simple 6-speed manual'
          ],
          de: [
            'Laufruhiger EA211-Reihenvierzylinder mit Riemen',
            'Günstigster Einstieg in den Touran 5T',
            'Riesige 743–1.980 L Kofferraum & 3× ISOFIX',
            'Sehr übersichtlich in engen Städten',
            'Niedrige Steuer & robuste 6-Gang-Schaltung'
          ],
          ru: [
            'Тихий ременной 4-цилиндровый EA211',
            'Самый доступный вход в Touran 5T',
            'Багажник 743–1 980 л и 3× ISOFIX',
            'Отличная обзорность для узких улиц',
            'Низкий налог и надёжная 6-МКПП'
          ]
        },
        notableNegatives: {
          en: [
            '11.3s sprint feels busy with full luggage',
            'Manual gearbox only across Europe',
            '1,300 kg towing cap limits heavier trailers',
            'Early cars use smaller MIB2 base screens',
            'Slightly higher consumption than 1.0 TSI'
          ],
          de: [
            '11,3 s auf 100 km/h bei Zuladung gemächlich',
            'Nur als 6-Gang-Handschalter angeboten',
            '1.300 kg Anhängelast für große Hänger knapp',
            'Frühe Baujahre oft mit kleinem MIB2-Radio',
            'Etwas höherer Verbrauch als der 1.0 TSI'
          ],
          ru: [
            '11,3 с до 100 км/ч скромно под нагрузкой',
            'В Европе доступен только с механикой',
            'Прицеп 1 300 кг маловат для больших домов',
            'Ранние машины часто с базовым экраном MIB2',
            'Чуть выше расход, чем у 1.0 TSI'
          ]
        },
        specOverrides: {
          engineName: { en: '1.2L TSI (110 HP)', de: '1.2L TSI (110 PS)', ru: '1.2L TSI (110 л.с.)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,300 kg',
          sprint0100: '11.3 s',
          topSpeed: '189 km/h',
          realWorldFuel: '6.0–6.8 L/100km',
          tankRange: '58 L (~905 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLow',
          serviceWear: '@tierLow'
        },
        subStats: {
          transmissionDriveline: { score: 8.2, badges: { en: ['Robust MQ250 6-MT', 'Zero DSG Risk'], de: ['Robuste 6-Gang', 'Ohne DSG-Risiko'], ru: ['Надёжная 6-МКПП', 'Без риска DSG'] } },
          buildQualityRust: { score: 8.0, badges: { en: ['Galvanized MQB', 'Check Roof Drains'], de: ['Verzinkter MQB', 'Dachablauf prüfen'], ru: ['Оцинкованный MQB', 'Проверить дренаж'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['Simple MIB2', 'Low Fault Risk'], de: ['Solides MIB2', 'Wenig Fehler'], ru: ['Простой MIB2', 'Минимум сбоев'] } },
          rideNoiseComfort: { score: 7.6, badges: { en: ['Smooth 4-Cyl Idle', 'Comfort Ride'], de: ['Ruhiger 4-Zyl.', 'Komfortabel'], ru: ['Тихий 4-цил.', 'Мягкий ход'] } },
          interiorQualityFeatures: { score: 7.6, badges: { en: ['47 Storage Cubbies', 'Physical Knobs'], de: ['47 Ablagen', 'Echte Drehregler'], ru: ['47 ниш в салоне', 'Физ. крутилки'] } },
          visibilityManeuverability: { score: 8.5, badges: { en: ['Huge Glasshouse', '4.53m Length'], de: ['Top-Rundumsicht', '4,53 m Länge'], ru: ['Отличный обзор', 'Длина 4,53 м'] } },
          safetyProtection: { score: 8.5, badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] } },
          passengerSpaceErgonomics: { score: 9.4, badges: { en: ['3× ISOFIX Row 2', 'Opt. 7-Seater'], de: ['3× ISOFIX Reihe 2', 'opt. 7-Sitzer'], ru: ['3× ISOFIX ряд 2', 'Опц. 7 мест'] } },
          interiorBootSpace: { score: 9.8, badges: { en: ['743L / 1,980L Boot', 'Boxy Opening'], de: ['743–1.980 L Kofferraum', 'Hohe Öffnung'], ru: ['Багажник 743–1 980 л', 'Удобный проём'] } },
          payloadTowing: { score: 7.6, badges: { en: ['580 kg Payload', '1,300 kg Tow'], de: ['580 kg Zuladung', '1.300 kg Zuglast'], ru: ['580 кг нагрузка', 'Прицеп 1 300 кг'] } },
          accelerationOvertaking: { score: 5.2, badges: { en: ['11.3s 0–100 km/h', '189 km/h Vmax'], de: ['11,3 s 0–100 km/h', '189 km/h Spitze'], ru: ['11,3 с до 100 км/ч', '189 км/ч'] } },
          handlingAgility: { score: 6.9, badges: { en: ['Safe MQB Balance', 'Car-Like Feel'], de: ['Sichere Balance', 'Pkw-artig'], ru: ['Понятный MQB', 'Легковой характер'] } },
          brakingPerformance: { score: 8.1, badges: { en: ['~35.4 m Stop', '4× Disc Brakes'], de: ['~35,4 m Bremsweg', '4× Scheiben'], ru: ['~35,4 м торможение', '4× диски'] } },
          efficiencyFuel: { score: 7.2, badges: { en: ['6.0–6.8 L/100km', '~905 km Range'], de: ['6,0–6,8 L/100km', '~905 km Reichweite'], ru: ['6,0–6,8 л/100 км', '~905 км запас'] } },
          taxInsuranceNorm: { score: 7.9, badges: { en: ['Euro 6 Petrol', 'Low Tax'], de: ['Euro 6 Benziner', 'Niedrige Steuer'], ru: ['Euro 6 бензин', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 8.2,
            badges: { en: ['Simple 1.2 EA211', 'Low Upkeep'], de: ['Einfacher EA211', 'Günstige Wartung'], ru: ['Простой EA211', 'Дёшево в ремонте'] },
            repairGuide: {
              routine: [
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 Jahre', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz + Wasserpumpe wechseln', ru: 'Замена ремня ГРМ и помпы' }, cost: '€580–€860' },
                { when: { en: 'Every 60,000 km / 4 yrs', de: 'Alle 60.000 km / 4 Jahre', ru: 'Каждые 60 тыс. км / 4 года' }, action: { en: 'Spark plugs & intake air filter', de: 'Zündkerzen & Luftfilter erneuern', ru: 'Свечи и воздушный фильтр' }, cost: '€170–€250' }
              ],
              critical: [
                { when: { en: '90,000–130,000 km', de: '90.000–130.000 km', ru: '90–130 тыс. км' }, action: { en: 'Water-pump / thermostat housing leak', de: 'Wasserpumpen- / Thermostatgehäuse undicht', ru: 'Течь корпуса помпы / термостата' }, cost: '€480–€780', risk: { en: 'Coolant loss & overheating', de: 'Kühlmittelverlust / Überhitzung', ru: 'Утечка и перегрев' }, damage: '€1,800+' },
                { when: { en: '5–8 yrs (Panoramic roof)', de: '5–8 Jahre (Panoramadach)', ru: '5–8 лет (панорамная крыша)' }, action: { en: 'Clogged sunroof drains & wet footwells', de: 'Verstopfte Panoramadach-Abläufe', ru: 'Засор дренажа панорамы' }, cost: '€180–€450', risk: { en: 'Cabin mould & wiring corrosion', de: 'Feuchtigkeit & Kabelkorrosion', ru: 'Сырость и коррозия' }, damage: '€1,200+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Strong Demand', 'Easy Resale'], de: ['Gefragter Van', 'Leicht verkäuflich'], ru: ['Высокий спрос', 'Быстрая продажа'] } }
        }
      },
      {
        id: '1.4-tsi-150',
        engineRef: 'vag-1.4-tsi-150-cod',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '7-dsg-dry',
            estUsedPrice: '€17,400',
            specOverrides: { sprint0100: '8.9 s', topSpeed: '209 km/h', realWorldFuel: '6.1–6.9 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.2, badges: { en: ['8.9s 0–100 km/h'], de: ['8,9 s 0–100 km/h'], ru: ['8,9 с до 100 км/ч'] } },
              efficiencyFuel: { score: 7.1, badges: { en: ['6.1–6.9 L/100km'], de: ['6,1–6,9 L/100km'], ru: ['6,1–6,9 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-mid',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 150,
        drivetrain: 'FWD',
        shortTitle: 'TOURAN 1.4 TSI (150)',
        fullName: '2015-2018 VW Touran (5T) 1.4 TSI (150)',
        engineBadge: '1.4L TSI • 150 HP',
        engineSubLabel: {
          en: '1.4 TSI CZDA (05/2015–07/2018) • FWD',
          de: '1.4 TSI CZDA (05/2015–07/2018) • FWD',
          ru: '1.4 TSI CZDA (05/2015–07/2018) • FWD'
        },
        originalMsrp: { en: '€27,700 New', de: '27.700 € Neu', ru: '€27 700 новый' },
        estUsedPrice: '€16,200',
        perkLabel: { en: 'Petrol Sweet Spot • 8.9s & Smooth', de: 'Benzin-Tipp • Flotte 8,9 s', ru: 'Оптимальный бензин • 8,9 с' },
        remarkablePositives: {
          en: [
            'Proven belt-driven 1.4 TSI EA211 unit',
            'Brisk 8.9s sprint handles full family loads',
            'Massive 743 L / 1,980 L boot & 3× ISOFIX',
            'No DPF or AdBlue issues on short trips',
            'Strong resale value across Germany'
          ],
          de: [
            'Bewährter 1.4 TSI EA211 mit Zahnriemen',
            'Flotte 8,9 s selbst mit vollem Gepäck',
            'Riesige 743–1.980 L Kofferraum & 3× ISOFIX',
            'Kein DPF- oder AdBlue-Ärger im Kurzbetrieb',
            'Sehr hohe Wertstabilität auf dem Markt'
          ],
          ru: [
            'Проверенный ременной 1.4 TSI EA211',
            'Бодрые 8,9 с даже с полной загрузкой',
            'Багажник 743–1 980 л и 3× ISOFIX',
            'Без хлопот с DPF и AdBlue в городе',
            'Высокая остаточная стоимость'
          ]
        },
        notableNegatives: {
          en: [
            'Optional DQ200 dry DSG wears in city traffic',
            'Plastic water-pump housing can seep coolant',
            '6.2–7.0 L/100km trails diesels on long trips',
            'Higher wind noise at fast Autobahn speeds',
            'No AWD option in any Touran 5T spec'
          ],
          de: [
            'Optionales DQ200-Trocken-DSG mag keinen Stau',
            'Wasserpumpengehäuse schwitzt gelegentlich',
            '6,2–7,0 L/100km auf Langstrecke über Diesel',
            'Mehr Windgeräusch bei höherem Autobahntempo',
            'Kein Allradantrieb verfügbar'
          ],
          ru: [
            'Опциональный сухой DQ200 чувствителен к пробкам',
            'Пластиковый корпус помпы может подтекать',
            'На трассе расход выше, чем у 2.0 TDI',
            'На высокой скорости заметнее шум ветра',
            'Полный привод недоступен'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L TSI (150 HP)', de: '1.4L TSI (150 PS)', ru: '1.4L TSI (150 л.с.)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '8.9 s',
          topSpeed: '209 km/h',
          realWorldFuel: '6.2–7.0 L/100km',
          tankRange: '58 L (~880 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.2, badges: { en: ['Robust MQ250 6-MT', 'Zero DSG Risk'], de: ['Robuste 6-Gang', 'Ohne DSG-Risiko'], ru: ['Надёжная 6-МКПП', 'Без риска DSG'] } },
          buildQualityRust: { score: 8.0, badges: { en: ['Galvanized MQB', 'Check Roof Drains'], de: ['Verzinkter MQB', 'Dachablauf prüfen'], ru: ['Оцинкованный MQB', 'Проверить дренаж'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['Mature MIB2', 'Solid Bus'], de: ['Solides MIB2', 'Wenig Fehler'], ru: ['Зрелый MIB2', 'Надёжная сеть'] } },
          rideNoiseComfort: { score: 7.7, badges: { en: ['Quiet Petrol Idle', 'Family Comfort'], de: ['Ruhiger Benziner', 'Guter Komfort'], ru: ['Тихий бензин', 'Комфортный ход'] } },
          interiorQualityFeatures: { score: 7.8, badges: { en: ['47 Storage Cubbies', 'Physical Knobs'], de: ['47 Ablagen', 'Echte Drehregler'], ru: ['47 ниш в салоне', 'Физ. крутилки'] } },
          visibilityManeuverability: { score: 8.5, badges: { en: ['Huge Glasshouse', '4.53m Length'], de: ['Top-Rundumsicht', '4,53 m Länge'], ru: ['Отличный обзор', 'Длина 4,53 м'] } },
          safetyProtection: { score: 8.5, badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] } },
          passengerSpaceErgonomics: { score: 9.4, badges: { en: ['3× ISOFIX Row 2', 'Opt. 7-Seater'], de: ['3× ISOFIX Reihe 2', 'opt. 7-Sitzer'], ru: ['3× ISOFIX ряд 2', 'Опц. 7 мест'] } },
          interiorBootSpace: { score: 9.8, badges: { en: ['743L / 1,980L Boot', 'Boxy Opening'], de: ['743–1.980 L Kofferraum', 'Hohe Öffnung'], ru: ['Багажник 743–1 980 л', 'Удобный проём'] } },
          payloadTowing: { score: 8.1, badges: { en: ['580 kg Payload', '1,500 kg Tow'], de: ['580 kg Zuladung', '1.500 kg Zuglast'], ru: ['580 кг нагрузка', 'Прицеп 1 500 кг'] } },
          accelerationOvertaking: { score: 7.0, badges: { en: ['8.9s 0–100 km/h', '209 km/h Vmax'], de: ['8,9 s 0–100 km/h', '209 km/h Spitze'], ru: ['8,9 с до 100 км/ч', '209 км/ч'] } },
          handlingAgility: { score: 7.0, badges: { en: ['Safe MQB Balance', 'Car-Like Feel'], de: ['Sichere Balance', 'Pkw-artig'], ru: ['Понятный MQB', 'Легковой характер'] } },
          brakingPerformance: { score: 8.1, badges: { en: ['~35.4 m Stop', '4× Disc Brakes'], de: ['~35,4 m Bremsweg', '4× Scheiben'], ru: ['~35,4 м торможение', '4× диски'] } },
          efficiencyFuel: { score: 7.0, badges: { en: ['6.2–7.0 L/100km', '~880 km Range'], de: ['6,2–7,0 L/100km', '~880 km Reichweite'], ru: ['6,2–7,0 л/100 км', '~880 км запас'] } },
          taxInsuranceNorm: { score: 7.8, badges: { en: ['Euro 6 Petrol', 'Low-Mod Tax'], de: ['Euro 6 Benziner', 'Günstige Steuer'], ru: ['Euro 6 бензин', 'Умеренный налог'] } },
          maintenanceRepairCosts: {
            score: 7.9,
            badges: { en: ['Proven EA211', 'Low Upkeep'], de: ['Solider EA211', 'Planbare Kosten'], ru: ['Надёжный EA211', 'Умеренный сервис'] },
            repairGuide: {
              routine: [
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 Jahre', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz + Wasserpumpe wechseln', ru: 'Замена ремня ГРМ и помпы' }, cost: '€620–€950' },
                { when: { en: 'Every 60,000 km / 4 yrs', de: 'Alle 60.000 km / 4 Jahre', ru: 'Каждые 60 тыс. км / 4 года' }, action: { en: 'Spark plugs & brake fluid service', de: 'Zündkerzen & Bremsflüssigkeit', ru: 'Свечи и тормозная жидкость' }, cost: '€210–€320' }
              ],
              critical: [
                { when: { en: '90,000–135,000 km', de: '90.000–135.000 km', ru: '90–135 тыс. км' }, action: { en: 'Water pump / thermostat housing leak', de: 'Wasserpumpen- / Thermostatgehäuse undicht', ru: 'Течь корпуса помпы / термостата' }, cost: '€480–€780', risk: { en: 'Coolant loss & overheating', de: 'Kühlmittelverlust / Überhitzung', ru: 'Утечка и перегрев' }, damage: '€1,800–€3,000' },
                { when: { en: '5–8 yrs (Panoramic roof)', de: '5–8 Jahre (Panoramadach)', ru: '5–8 лет (панорамная крыша)' }, action: { en: 'Clogged sunroof drains & wet footwells', de: 'Verstopfte Panoramadach-Abläufe', ru: 'Засор дренажа панорамы' }, cost: '€180–€450', risk: { en: 'Cabin mould & wiring corrosion', de: 'Feuchtigkeit & Kabelkorrosion', ru: 'Сырость и коррозия' }, damage: '€1,200+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['High Family Demand', 'Fast Seller'], de: ['Stark gefragt', 'Sehr wertstabil'], ru: ['Высокий спрос', 'Быстрая продажа'] } }
        }
      },
      {
        id: '1.5-tsi-150',
        engineRef: 'vag-1.5-tsi-150-cod',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '7-dsg-dry',
            estUsedPrice: '€24,200',
            specOverrides: { sprint0100: '8.9 s', topSpeed: '209 km/h', realWorldFuel: '6.0–6.8 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.2, badges: { en: ['8.9s 0–100 km/h'], de: ['8,9 s 0–100 km/h'], ru: ['8,9 с до 100 км/ч'] } },
              efficiencyFuel: { score: 7.2, badges: { en: ['6.0–6.8 L/100km'], de: ['6,0–6,8 L/100km'], ru: ['6,0–6,8 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-mid',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 150,
        drivetrain: 'FWD',
        shortTitle: 'TOURAN 1.5 TSI (150)',
        fullName: '2018-2026 VW Touran (5T) 1.5 TSI (150)',
        engineBadge: '1.5L TSI • 150 HP',
        engineSubLabel: {
          en: '1.5 TSI DADA / DPCA (10/2018–Present) • FWD',
          de: '1.5 TSI DADA / DPCA (10/2018–heute) • FWD',
          ru: '1.5 TSI DADA / DPCA (10/2018–н.в.) • FWD'
        },
        originalMsrp: { en: '€31,800 New', de: '31.800 € Neu', ru: '€31 800 новый' },
        estUsedPrice: '€22,800',
        perkLabel: { en: 'Modern Petrol Pick • Euro 6d & ACT', de: 'Moderner Benziner • Euro 6d & ACT', ru: 'Лучший бензин • Euro 6d и ACT' },
        remarkablePositives: {
          en: [
            'Modern Euro 6d 1.5 TSI with belt drive',
            'Brisk 8.9s sprint & cylinder deactivation',
            'Updated 2021+ cars add MIB3 & IQ.Drive',
            'Massive 743 L / 1,980 L boot & 3× ISOFIX',
            'Top petrol resale demand across Germany'
          ],
          de: [
            'Moderner Euro-6d-1.5-TSI mit Zahnriemen',
            'Flotte 8,9 s & sparsame ACT-Abschaltung',
            'Ab 2021 mit MIB3 & IQ.Drive-Assistenten',
            'Riesige 743–1.980 L Kofferraum & 3× ISOFIX',
            'Gefragtester Touran-Benziner am Markt'
          ],
          ru: [
            'Современный Euro 6d 1.5 TSI с ремнём ГРМ',
            'Бодрые 8,9 с и отключение цилиндров ACT',
            'С 2021 года доступны MIB3 и IQ.Drive',
            'Багажник 743–1 980 л и 3× ISOFIX',
            'Самый ликвидный бензиновый Touran'
          ]
        },
        notableNegatives: {
          en: [
            'Early 2019 cars needed cold-start ECU update',
            'Optional DQ200 dry DSG dislikes urban jams',
            'Noticeably pricier used than 1.4 TSI (150)',
            'Higher cruising fuel use than 2.0 TDI evo',
            'Strictly FWD across the entire lineup'
          ],
          de: [
            'Frühe 2019er brauchten Kaltlauf-Update',
            'Optionales DQ200-DSG empfindlich im Stau',
            'Gebraucht klar teurer als der 1.4 TSI',
            'Auf Langstrecke durstiger als 2.0 TDI evo',
            'Ausschließlich mit Frontantrieb erhältlich'
          ],
          ru: [
            'Ранние машины 2019 г. требовали прошивку',
            'Опциональный DQ200 не любит глухие пробки',
            'Заметно дороже на вторичке, чем 1.4 TSI',
            'На трассе прожорливее 2.0 TDI evo',
            'Полного привода нет ни в одной версии'
          ]
        },
        specOverrides: {
          engineName: { en: '1.5L TSI (150 HP)', de: '1.5L TSI (150 PS)', ru: '1.5L TSI (150 л.с.)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '8.9 s',
          topSpeed: '209 km/h',
          realWorldFuel: '6.1–6.9 L/100km',
          tankRange: '58 L (~890 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.2, badges: { en: ['Robust MQ250 6-MT', 'Zero DSG Risk'], de: ['Robuste 6-Gang', 'Ohne DSG-Risiko'], ru: ['Надёжная 6-МКПП', 'Без риска DSG'] } },
          buildQualityRust: { score: 8.1, badges: { en: ['Galvanized MQB', 'Solid 2021+ Trim'], de: ['Verzinkter MQB', 'Solide Pflege'], ru: ['Оцинкованный MQB', 'Крепкая сборка'] } },
          electronicsReliability: { score: 7.5, badges: { en: ['MIB2 / MIB3', 'IQ.Drive Ready'], de: ['MIB2 / MIB3', 'IQ.Drive-fähig'], ru: ['MIB2 / MIB3', 'Поддержка IQ.Drive'] } },
          rideNoiseComfort: { score: 7.8, badges: { en: ['Quiet Petrol Cruise', 'Comfort Setup'], de: ['Ruhiger Benziner', 'Komfortabel'], ru: ['Тихий бензин', 'Комфортный ход'] } },
          interiorQualityFeatures: { score: 8.0, badges: { en: ['47 Storage Cubbies', 'Physical Knobs'], de: ['47 Ablagen', 'Echte Drehregler'], ru: ['47 ниш в салоне', 'Физ. крутилки'] } },
          visibilityManeuverability: { score: 8.5, badges: { en: ['Huge Glasshouse', '4.53m Length'], de: ['Top-Rundumsicht', '4,53 m Länge'], ru: ['Отличный обзор', 'Длина 4,53 м'] } },
          safetyProtection: { score: 8.7, badges: { en: ['5★ Euro NCAP 2022', 'IQ.Drive Opt.'], de: ['5★ Euro NCAP 2022', 'IQ.Drive opt.'], ru: ['5★ Euro NCAP 2022', 'Опц. IQ.Drive'] } },
          passengerSpaceErgonomics: { score: 9.4, badges: { en: ['3× ISOFIX Row 2', 'Opt. 7-Seater'], de: ['3× ISOFIX Reihe 2', 'opt. 7-Sitzer'], ru: ['3× ISOFIX ряд 2', 'Опц. 7 мест'] } },
          interiorBootSpace: { score: 9.8, badges: { en: ['743L / 1,980L Boot', 'Boxy Opening'], de: ['743–1.980 L Kofferraum', 'Hohe Öffnung'], ru: ['Багажник 743–1 980 л', 'Удобный проём'] } },
          payloadTowing: { score: 8.1, badges: { en: ['580 kg Payload', '1,500 kg Tow'], de: ['580 kg Zuladung', '1.500 kg Zuglast'], ru: ['580 кг нагрузка', 'Прицеп 1 500 кг'] } },
          accelerationOvertaking: { score: 7.0, badges: { en: ['8.9s 0–100 km/h', '209 km/h Vmax'], de: ['8,9 s 0–100 km/h', '209 km/h Spitze'], ru: ['8,9 с до 100 км/ч', '209 км/ч'] } },
          handlingAgility: { score: 7.0, badges: { en: ['Safe MQB Balance', 'Car-Like Feel'], de: ['Sichere Balance', 'Pkw-artig'], ru: ['Понятный MQB', 'Легковой характер'] } },
          brakingPerformance: { score: 8.1, badges: { en: ['~35.4 m Stop', '4× Disc Brakes'], de: ['~35,4 m Bremsweg', '4× Scheiben'], ru: ['~35,4 м торможение', '4× диски'] } },
          efficiencyFuel: { score: 7.1, badges: { en: ['6.1–6.9 L/100km', '~890 km Range'], de: ['6,1–6,9 L/100km', '~890 km Reichweite'], ru: ['6,1–6,9 л/100 км', '~890 км запас'] } },
          taxInsuranceNorm: { score: 7.8, badges: { en: ['Euro 6d Petrol', 'Low-Mod Tax'], de: ['Euro 6d Benziner', 'Günstige Steuer'], ru: ['Euro 6d бензин', 'Умеренный налог'] } },
          maintenanceRepairCosts: {
            score: 7.9,
            badges: { en: ['Belt @ 210k km', 'Low Upkeep'], de: ['Riemen 210 Tkm', 'Planbare Kosten'], ru: ['Ремень 210 ткм', 'Умеренный сервис'] },
            repairGuide: {
              routine: [
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 Jahre', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz + Wasserpumpe wechseln', ru: 'Замена ремня ГРМ и помпы' }, cost: '€640–€960' },
                { when: { en: 'Every 60,000 km / 4 yrs', de: 'Alle 60.000 km / 4 Jahre', ru: 'Каждые 60 тыс. км / 4 года' }, action: { en: 'Spark plugs & brake fluid service', de: 'Zündkerzen & Bremsflüssigkeit', ru: 'Свечи и тормозная жидкость' }, cost: '€220–€340' }
              ],
              critical: [
                { when: { en: '90,000–135,000 km', de: '90.000–135.000 km', ru: '90–135 тыс. км' }, action: { en: 'Water pump / thermostat housing leak', de: 'Wasserpumpen- / Thermostatgehäuse undicht', ru: 'Течь корпуса помпы / термостата' }, cost: '€480–€780', risk: { en: 'Coolant loss & overheating', de: 'Kühlmittelverlust / Überhitzung', ru: 'Утечка и перегрев' }, damage: '€1,800–€3,000' },
                { when: { en: '5–8 yrs (Panoramic roof)', de: '5–8 Jahre (Panoramadach)', ru: '5–8 лет (панорамная крыша)' }, action: { en: 'Clogged sunroof drains & wet footwells', de: 'Verstopfte Panoramadach-Abläufe', ru: 'Засор дренажа панорамы' }, cost: '€180–€450', risk: { en: 'Cabin mould & wiring corrosion', de: 'Feuchtigkeit & Kabelkorrosion', ru: 'Сырость и коррозия' }, damage: '€1,200+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Benchmark Retention', 'Fast Seller'], de: ['Sehr wertstabil', 'Top-Nachfrage'], ru: ['Эталон ликвидности', 'Быстрая продажа'] } }
        }
      },
      {
        id: '1.8-tsi-180',
        engineRef: 'vag-1.8-tsi-180',
        defaultGearboxId: '7-dsg-dry',
        gearboxes: [{ id: '7-dsg-dry', isDefault: true }],
        buyerFitGroup: 'petrol-mid',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 180,
        drivetrain: 'FWD',
        shortTitle: 'TOURAN 1.8 TSI (180)',
        fullName: '2015-2018 VW Touran (5T) 1.8 TSI (180)',
        engineBadge: '1.8L TSI • 180 HP',
        engineSubLabel: {
          en: '1.8 TSI CJSA (11/2015–07/2018) • FWD',
          de: '1.8 TSI CJSA (11/2015–07/2018) • FWD',
          ru: '1.8 TSI CJSA (11/2015–07/2018) • FWD'
        },
        originalMsrp: { en: '€34,550 New', de: '34.550 € Neu', ru: '€34 550 новый' },
        estUsedPrice: '€18,600',
        perkLabel: { en: 'Sleeper Family Van • 8.3s & 180 HP', de: 'Flotter Familien-Van • 8,3 s & 180 PS', ru: 'Быстрый минивэн • 8,3 с и 180 л.с.' },
        remarkablePositives: {
          en: [
            'Strong 180 HP petrol & 8.3s sprint',
            'Usually fitted with Highline or R-Line kit',
            'Massive 743 L / 1,980 L boot & 3× ISOFIX',
            'Smooth dual-injection EA888 Gen3 pull',
            'Rare, brisk non-diesel alternative'
          ],
          de: [
            'Kräftiger 180-PS-Benziner (8,3 s auf 100)',
            'Meist gut ausgestattet (Highline / R-Line)',
            'Riesige 743–1.980 L Kofferraum & 3× ISOFIX',
            'Geschmeidiger EA888-Gen3-Durchzug',
            'Seltene, flotte Benziner-Alternative'
          ],
          ru: [
            'Бодрый бензин 180 л.с. и 8,3 с до 100',
            'Часто в богатых версиях Highline / R-Line',
            'Багажник 743–1 980 л и 3× ISOFIX',
            'Эластичный мотор EA888 Gen3',
            'Редкая быстрая альтернатива дизелю'
          ]
        },
        notableNegatives: {
          en: [
            'Torque-limited DQ200 dry 7-DSG mandatory',
            'Higher 7.3–8.3 L/100km mixed fuel use',
            'Water-pump/thermostat module is a known weak spot',
            'Higher insurance & tax tier than 1.4/1.5 TSI',
            'Scarce on the German used car market'
          ],
          de: [
            'Trockenes DQ200-DSG (250 Nm Limit) Serie',
            'Höherer Verbrauch von 7,3–8,3 L/100km',
            'Wasserpumpen-/Thermostatmodul bekanntes Risiko',
            'Etwas teurer bei Steuer & Versicherung',
            'Seltenes Angebot auf dem Gebrauchtmarkt'
          ],
          ru: [
            'Безальтернативный сухой DQ200 (лимит 250 Н·м)',
            'Повышенный расход 7,3–8,3 л/100 км',
            'Слабое место — модуль помпы/термостата',
            'Выше налог и страховка, чем у 1.4/1.5 TSI',
            'Редко встречается в продаже'
          ]
        },
        specOverrides: {
          engineName: { en: '1.8L TSI (180 HP)', de: '1.8L TSI (180 PS)', ru: '1.8L TSI (180 л.с.)' },
          gearbox: '@dsg7Dry',
          clutchDmf: '@dualClutchDry',
          towingBraked: '1,500 kg',
          sprint0100: '8.3 s',
          topSpeed: '218 km/h',
          realWorldFuel: '7.3–8.3 L/100km',
          tankRange: '58 L (~745 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 6.4, badges: { en: ['Fast DQ200 DSG', 'Watch Urban Wear'], de: ['Schnelles DQ200 DSG', 'Stau-Verschleiß prüfen'], ru: ['Быстрый DQ200 DSG', 'Износ в пробках'] } },
          buildQualityRust: { score: 8.0, badges: { en: ['Galvanized MQB', 'Check Roof Drains'], de: ['Verzinkter MQB', 'Dachablauf prüfen'], ru: ['Оцинкованный MQB', 'Проверить дренаж'] } },
          electronicsReliability: { score: 7.6, badges: { en: ['Mature MIB2', 'Solid Bus'], de: ['Solides MIB2', 'Wenig Fehler'], ru: ['Зрелый MIB2', 'Надёжная сеть'] } },
          rideNoiseComfort: { score: 7.8, badges: { en: ['Refined 1.8T', 'Comfort Setup'], de: ['Kultivierter 1.8T', 'Komfortabel'], ru: ['Тихий 1.8T', 'Комфортный ход'] } },
          interiorQualityFeatures: { score: 8.1, badges: { en: ['Highline Common', 'Physical Knobs'], de: ['Oft Highline', 'Echte Drehregler'], ru: ['Часто Highline', 'Физ. крутилки'] } },
          visibilityManeuverability: { score: 8.5, badges: { en: ['Huge Glasshouse', '4.53m Length'], de: ['Top-Rundumsicht', '4,53 m Länge'], ru: ['Отличный обзор', 'Длина 4,53 м'] } },
          safetyProtection: { score: 8.5, badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] } },
          passengerSpaceErgonomics: { score: 9.4, badges: { en: ['3× ISOFIX Row 2', 'Opt. 7-Seater'], de: ['3× ISOFIX Reihe 2', 'opt. 7-Sitzer'], ru: ['3× ISOFIX ряд 2', 'Опц. 7 мест'] } },
          interiorBootSpace: { score: 9.8, badges: { en: ['743L / 1,980L Boot', 'Boxy Opening'], de: ['743–1.980 L Kofferraum', 'Hohe Öffnung'], ru: ['Багажник 743–1 980 л', 'Удобный проём'] } },
          payloadTowing: { score: 8.1, badges: { en: ['580 kg Payload', '1,500 kg Tow'], de: ['580 kg Zuladung', '1.500 kg Zuglast'], ru: ['580 кг нагрузка', 'Прицеп 1 500 кг'] } },
          accelerationOvertaking: { score: 7.5, badges: { en: ['8.3s 0–100 km/h', '218 km/h Vmax'], de: ['8,3 s 0–100 km/h', '218 km/h Spitze'], ru: ['8,3 с до 100 км/ч', '218 км/ч'] } },
          handlingAgility: { score: 7.1, badges: { en: ['Lively Family Van', 'Safe MQB'], de: ['Flinker Familien-Van', 'Sicherer MQB'], ru: ['Бодрый минивэн', 'Понятный MQB'] } },
          brakingPerformance: { score: 8.1, badges: { en: ['~35.1 m Stop', 'Larger Discs'], de: ['~35,1 m Bremsweg', 'Größere Scheiben'], ru: ['~35,1 м торможение', 'Крупные диски'] } },
          efficiencyFuel: { score: 5.8, badges: { en: ['7.3–8.3 L/100km', '~745 km Range'], de: ['7,3–8,3 L/100km', '~745 km Reichweite'], ru: ['7,3–8,3 л/100 км', '~745 км запас'] } },
          taxInsuranceNorm: { score: 7.0, badges: { en: ['Euro 6 Petrol', 'Moderate Tax'], de: ['Euro 6 Benziner', 'Mittlere Steuer'], ru: ['Euro 6 бензин', 'Средний налог'] } },
          maintenanceRepairCosts: {
            score: 7.1,
            badges: { en: ['EA888 Chain Care', 'DQ200 Watch'], de: ['EA888-Kette pflegen', 'DQ200 prüfen'], ru: ['Цепь EA888', 'Контроль DQ200'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 60,000 km / 4 yrs', de: 'Alle 60.000 km / 4 Jahre', ru: 'Каждые 60 тыс. км / 4 года' }, action: { en: 'Spark plugs & oil separator inspection', de: 'Zündkerzen & Ölabscheider prüfen', ru: 'Свечи и осмотр маслоотделителя' }, cost: '€240–€360' },
                { when: { en: '80,000–100,000 km', de: '80.000–100.000 km', ru: '80–100 тыс. км' }, action: { en: 'DQ200 mechatronics check & software update', de: 'DQ200-Mechatronik & Software prüfen', ru: 'Проверка мехатроника и прошивки DQ200' }, cost: '€180–€320' }
              ],
              critical: [
                { when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' }, action: { en: 'Water pump & thermostat module leak', de: 'Wasserpumpen- & Thermostatmodul undicht', ru: 'Течь модуля помпы / термостата' }, cost: '€650–€980', risk: { en: 'Coolant loss & overheating', de: 'Kühlmittelverlust / Überhitzung', ru: 'Утечка и перегрев' }, damage: '€2,000+' },
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'DQ200 dry clutch pack wear', de: 'Trockenkupplung / Mechatronik (DQ200)', ru: 'Износ сухого сцепления DQ200' }, cost: '€1,150–€1,850', risk: { en: 'Judder or no-drive fault', de: 'Anfahrruckeln / Ausfall', ru: 'Рывки или авария КПП' }, damage: '€2,400+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Niche Enthusiast Van', 'Well-Equipped'], de: ['Seltene Top-Version', 'Wertstabil'], ru: ['Редкая версия', 'Хороший спрос'] } }
        }
      },
      {
        id: '1.6-tdi-115',
        engineRef: 'vag-1.6-tdi-115',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '7-dsg-dry',
            estUsedPrice: '€17,500',
            specOverrides: { sprint0100: '11.4 s', topSpeed: '190 km/h', realWorldFuel: '4.9–5.7 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 5.4, badges: { en: ['11.4s 0–100 km/h'], de: ['11,4 s 0–100 km/h'], ru: ['11,4 с до 100 км/ч'] } },
              efficiencyFuel: { score: 8.3, badges: { en: ['4.9–5.7 L/100km'], de: ['4,9–5,7 L/100km'], ru: ['4,9–5,7 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-tdi',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 115,
        drivetrain: 'FWD',
        shortTitle: 'TOURAN 1.6 TDI (115)',
        fullName: '2016-2020 VW Touran (5T) 1.6 TDI (115)',
        engineBadge: '1.6L TDI • 115 HP',
        engineSubLabel: {
          en: '1.6 TDI DGDA (05/2016–07/2020) • FWD',
          de: '1.6 TDI DGDA (05/2016–07/2020) • FWD',
          ru: '1.6 TDI DGDA (05/2016–07/2020) • FWD'
        },
        originalMsrp: { en: '€27,925 New', de: '27.925 € Neu', ru: '€27 925 новый' },
        estUsedPrice: '€16,300',
        perkLabel: { en: 'Frugal Cruiser • 1,115 km Tank', de: 'Sparmeister • ~1.115 km Reichweite', ru: 'Экономичный • ~1 115 км запас' },
        remarkablePositives: {
          en: [
            'Very frugal 4.8–5.6 L/100km & ~1,115 km range',
            'Belt-driven EA288 block handles high miles',
            'Massive 743 L / 1,980 L boot & 3× ISOFIX',
            'Low tax tier compared with 2.0 TDI',
            'Strong family demand for frugal diesels'
          ],
          de: [
            'Sparsame 4,8–5,6 L/100km & ~1.115 km Reichweite',
            'Langlebiger EA288-Zahnriemen-Block',
            'Riesige 743–1.980 L Kofferraum & 3× ISOFIX',
            'Günstigere Steuer als die 2.0-TDI-Modelle',
            'Hohe Nachfrage nach sparsamen Dieseln'
          ],
          ru: [
            'Очень экономичные 4,8–5,6 л/100 км (~1 115 км)',
            'Ресурсный ременной блок EA288',
            'Багажник 743–1 980 л и 3× ISOFIX',
            'Ниже налог, чем у 2.0 TDI',
            'Высокий спрос у экономных семей'
          ]
        },
        notableNegatives: {
          en: [
            'Modest 11.4s sprint with 5–7 people aboard',
            'Optional DQ200 dry DSG dislikes traffic',
            'DPF & EGR dislike cold short urban runs',
            '1,500 kg tow cap trails 2.0 TDI (1,800 kg)',
            'Busier at fast Autobahn speeds than 2.0 TDI'
          ],
          de: [
            'Gemächliche 11,4 s bei voller Beladung',
            'Optionales DQ200-Trocken-DSG im Stau sensibel',
            'DPF & AGR vertragen keine reinen Kurzstrecken',
            '1.500 kg Zuglast unter 2.0 TDI (1.800 kg)',
            'Auf der Autobahn angestrengter als 2.0 TDI'
          ],
          ru: [
            'Медленные 11,4 с при полной загрузке',
            'Опциональный DQ200 чувствителен к пробкам',
            'DPF и EGR не любят короткие поездки',
            'Прицеп 1 500 кг против 1 800 кг у 2.0 TDI',
            'На автобане шумнее и слабее 2.0 TDI'
          ]
        },
        specOverrides: {
          engineName: { en: '1.6L TDI (115 HP)', de: '1.6L TDI (115 PS)', ru: '1.6L TDI (115 л.с.)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '11.4 s',
          topSpeed: '190 km/h',
          realWorldFuel: '4.8–5.6 L/100km',
          tankRange: '58 L (~1,115 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.2, badges: { en: ['Robust MQ250 6-MT', 'Zero DSG Risk'], de: ['Robuste 6-Gang', 'Ohne DSG-Risiko'], ru: ['Надёжная 6-МКПП', 'Без риска DSG'] } },
          buildQualityRust: { score: 8.0, badges: { en: ['Galvanized MQB', 'Check Roof Drains'], de: ['Verzinkter MQB', 'Dachablauf prüfen'], ru: ['Оцинкованный MQB', 'Проверить дренаж'] } },
          electronicsReliability: { score: 7.5, badges: { en: ['Mature MIB2', 'Check EGR/DPF'], de: ['Solides MIB2', 'AGR/DPF prüfen'], ru: ['Зрелый MIB2', 'Проверить EGR/DPF'] } },
          rideNoiseComfort: { score: 7.4, badges: { en: ['Diesel Hum Cold', 'Calm Cruiser'], de: ['Kalt kernig', 'Ruhig bei Tempo'], ru: ['Дизель на холодную', 'Спокоен на трассе'] } },
          interiorQualityFeatures: { score: 7.8, badges: { en: ['47 Storage Cubbies', 'Physical Knobs'], de: ['47 Ablagen', 'Echte Drehregler'], ru: ['47 ниш в салоне', 'Физ. крутилки'] } },
          visibilityManeuverability: { score: 8.5, badges: { en: ['Huge Glasshouse', '4.53m Length'], de: ['Top-Rundumsicht', '4,53 m Länge'], ru: ['Отличный обзор', 'Длина 4,53 м'] } },
          safetyProtection: { score: 8.5, badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] } },
          passengerSpaceErgonomics: { score: 9.4, badges: { en: ['3× ISOFIX Row 2', 'Opt. 7-Seater'], de: ['3× ISOFIX Reihe 2', 'opt. 7-Sitzer'], ru: ['3× ISOFIX ряд 2', 'Опц. 7 мест'] } },
          interiorBootSpace: { score: 9.8, badges: { en: ['743L / 1,980L Boot', 'Boxy Opening'], de: ['743–1.980 L Kofferraum', 'Hohe Öffnung'], ru: ['Багажник 743–1 980 л', 'Удобный проём'] } },
          payloadTowing: { score: 8.1, badges: { en: ['580 kg Payload', '1,500 kg Tow'], de: ['580 kg Zuladung', '1.500 kg Zuglast'], ru: ['580 кг нагрузка', 'Прицеп 1 500 кг'] } },
          accelerationOvertaking: { score: 5.1, badges: { en: ['11.4s 0–100 km/h', '190 km/h Vmax'], de: ['11,4 s 0–100 km/h', '190 km/h Spitze'], ru: ['11,4 с до 100 км/ч', '190 км/ч'] } },
          handlingAgility: { score: 6.9, badges: { en: ['Safe MQB Balance', 'Car-Like Feel'], de: ['Sichere Balance', 'Pkw-artig'], ru: ['Понятный MQB', 'Легковой характер'] } },
          brakingPerformance: { score: 8.1, badges: { en: ['~35.4 m Stop', '4× Disc Brakes'], de: ['~35,4 m Bremsweg', '4× Scheiben'], ru: ['~35,4 м торможение', '4× диски'] } },
          efficiencyFuel: { score: 8.4, badges: { en: ['4.8–5.6 L/100km', '~1,115 km Range'], de: ['4,8–5,6 L/100km', '~1.115 km Reichweite'], ru: ['4,8–5,6 л/100 км', '~1 115 км запас'] } },
          taxInsuranceNorm: { score: 7.4, badges: { en: ['Euro 6 Diesel', 'Low-Mod Tax'], de: ['Euro 6 Diesel', 'Mittlere Steuer'], ru: ['Euro 6 дизель', 'Средний налог'] } },
          maintenanceRepairCosts: {
            score: 7.5,
            badges: { en: ['Belt @ 210k km', 'DPF/EGR Care'], de: ['Riemen 210 Tkm', 'DPF/AGR pflegen'], ru: ['Ремень 210 ткм', 'DPF и EGR'] },
            repairGuide: {
              routine: [
                { when: { en: '180,000–210,000 km / 8–10 yrs', de: '180.000–210.000 km / 8–10 Jahre', ru: '180–210 тыс. км / 8–10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz + Wasserpumpe wechseln', ru: 'Замена ремня ГРМ и помпы' }, cost: '€650–€960' },
                { when: { en: 'Every 60,000 km', de: 'Alle 60.000 km', ru: 'Каждые 60 тыс. км' }, action: { en: 'Diesel fuel filter replacement', de: 'Kraftstofffilter wechseln', ru: 'Замена топливного фильтра' }, cost: '€120–€190' }
              ],
              critical: [
                { when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' }, action: { en: 'EGR valve / cooler soot buildup', de: 'AGR-Ventil / -Kühler verkokt', ru: 'Закоксовывание EGR / охладителя' }, cost: '€480–€850', risk: { en: 'Limp mode & failed emissions', de: 'Notlauf & AU-Mangel', ru: 'Аварийный режим' }, damage: '€1,400+' },
                { when: { en: '150,000–210,000 km', de: '150.000–210.000 km', ru: '150–210 тыс. км' }, action: { en: 'DPF ash loading / regeneration issues', de: 'DPF-Aschebeladung / Regeneration', ru: 'Забивание сажевого фильтра DPF' }, cost: '€950–€1,650', risk: { en: 'Back-pressure & turbo wear', de: 'Gegendruck & Turboschaden', ru: 'Перегрузка турбины' }, damage: '€2,400+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Strong Demand', 'Frugal Favourite'], de: ['Sehr gefragt', 'Spar-Klassiker'], ru: ['Высокий спрос', 'Эконом-фаворит'] } }
        }
      },
      {
        id: '2.0-tdi-122',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '7-dsg-wet',
            estUsedPrice: '€25,400',
            specOverrides: { sprint0100: '10.6 s', topSpeed: '198 km/h', realWorldFuel: '4.9–5.7 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.0, badges: { en: ['10.6s 0–100 km/h'], de: ['10,6 s 0–100 km/h'], ru: ['10,6 с до 100 км/ч'] } },
              efficiencyFuel: { score: 8.3, badges: { en: ['4.9–5.7 L/100km'], de: ['4,9–5,7 L/100km'], ru: ['4,9–5,7 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-tdi',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 122,
        drivetrain: 'FWD',
        shortTitle: 'TOURAN 2.0 TDI (122)',
        fullName: '2020-2026 VW Touran (5T) 2.0 TDI (122)',
        engineBadge: '2.0L TDI Evo • 122 HP',
        engineSubLabel: {
          en: '2.0 TDI DTRC (08/2020–Present) • FWD',
          de: '2.0 TDI DTRC (08/2020–heute) • FWD',
          ru: '2.0 TDI DTRC (08/2020–н.в.) • FWD'
        },
        originalMsrp: { en: '€35,600 New', de: '35.600 € Neu', ru: '€35 600 новый' },
        estUsedPrice: '€23,900',
        perkLabel: { en: 'Euro 6d Twin-Dosing • 1,800 kg Tow', de: 'Euro 6d Twin-Dosing • 1.800 kg', ru: 'Euro 6d Twin-Dosing • 1 800 кг' },
        remarkablePositives: {
          en: [
            'Clean Euro 6d EA288 evo twin-dosing diesel',
            'Very frugal 4.8–5.6 L/100km & ~1,115 km range',
            'Full 1,800 kg braked towing capacity',
            'Massive 743 L / 1,980 L boot & 3× ISOFIX',
            'Uses robust wet DQ381 DSG when automatic'
          ],
          de: [
            'Sauberer Euro-6d-EA288-evo-Diesel',
            'Sparsame 4,8–5,6 L/100km & ~1.115 km Reichweite',
            'Volle 1.800 kg gebremste Anhängelast',
            'Riesige 743–1.980 L Kofferraum & 3× ISOFIX',
            'Als Automatik mit robustem Nass-DQ381'
          ],
          ru: [
            'Чистый Euro 6d дизель EA288 evo Twin-Dosing',
            'Расход 4,8–5,6 л/100 км и запас ~1 115 км',
            'Полные 1 800 кг допустимой массы прицепа',
            'Багажник 743–1 980 л и 3× ISOFIX',
            'С автоматом ставится крепкий мокрый DQ381'
          ]
        },
        notableNegatives: {
          en: [
            'Twin-dosing SCR system adds AdBlue sensors',
            'Moderate 10.6s sprint trails 150 HP version',
            'High 2021+ used prices vs. older 2.0 TDI',
            'Dislikes short cold urban commutes',
            'Higher annual diesel road tax than petrol'
          ],
          de: [
            'Twin-Dosing-SCR bringt zusätzliche Sensoren',
            'Gemütlichere 10,6 s als der 150-PS-Diesel',
            'Hohes Preisniveau bei späten Baujahren',
            'Nicht ideal für reine Stadt-Kurzstrecken',
            'Höhere Kfz-Steuer als Benzin-Varianten'
          ],
          ru: [
            'Двойной SCR увеличивает число датчиков AdBlue',
            '10,6 с скромнее, чем у версии 150 л.с.',
            'Высокие цены на машины от 2021 года',
            'Не подходит для коротких городских поездок',
            'Налог выше, чем у бензиновых версий'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L TDI Evo (122 HP)', de: '2.0L TDI Evo (122 PS)', ru: '2.0L TDI Evo (122 л.с.)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,800 kg',
          sprint0100: '10.6 s',
          topSpeed: '198 km/h',
          peakTorque: '320 Nm @ 1,600 rpm',
          passingPunch: { en: 'Solid · Calm Torque Delivery', de: 'Solide · Ruhiger Durchzug', ru: 'Спокойная тяга с низов' },
          realWorldFuel: '4.8–5.6 L/100km',
          tankRange: '58 L (~1,115 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.0,
            badges: { en: ['Detuned EA288 evo', 'Twin-Dosing SCR'], de: ['Solider EA288 evo', 'Twin-Dosing SCR'], ru: ['Ресурсный EA288 evo', 'Twin-Dosing SCR'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TDI EA288 evo (122 HP)', de: '2.0 TDI EA288 evo (122 PS)', ru: '2.0 TDI EA288 evo (122 л.с.)' } },
                  { k: 'engineCode', v: 'DTRC · 1,968 cc' },
                  { k: 'output', v: { en: '90 kW (122 HP)', de: '90 kW (122 PS)', ru: '90 кВт (122 л.с.)' } }
                ],
                note: { en: 'Low-stress 2.0-liter diesel tuned for clean Euro 6d emissions and strong low-rpm torque.', de: 'Standfester, gedrosselter 2,0-Liter-Diesel mit viel Drehmoment bei niedrigen Drehzahlen.', ru: 'Дефорсированный 2-литровый дизель с запасом прочности и ровной тягой с низов.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Low-Stress 2.0 TDI Evo (122) — Clean & Frugal Family Diesel',
                strengths: ['Detuned 2.0L architecture runs cool and frugal with a proven toothed timing belt and 320 Nm.'],
                watchouts: ['Twin-dosing AdBlue injectors/NOx sensors and switchable water-pump sleeves at higher mileage.'],
                beforeYouBuy: [
                  'Verify there are no AdBlue countdowns, NOx sensor faults, or check-engine warnings.',
                  'Check coolant level around the expansion tank for slow leaks or pink crust.',
                  'Confirm regular highway usage and 15,000–20,000 km oil-change intervals.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '0W-20 oil service & AdBlue level check', cost: '€220–€310', ifIgnored: 'Diluted oil & injector stress', damageCost: '€1,100+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Fuel filter & wet DSG oil (if fitted)', cost: '€380–€580', ifIgnored: 'Rough shifts or injector wear', damageCost: '€1,400+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Twin-dosing NOx sensor / AdBlue injector clean', cost: '€480–€920', ifIgnored: 'AdBlue no-start countdown', damageCost: '€1,500+' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: 'Dual-mass flywheel & front wishbone bushes', cost: '€1,050–€1,550', ifIgnored: 'Vibration & uneven tyre wear', damageCost: '€2,100+' },
                  { tier: 'orange', km: '180,000–210,000 km / 10–14 yrs', action: 'Timing belt kit + water pump replacement', cost: '€690–€990', ifIgnored: 'Belt failure / overheating', damageCost: '€3,400–€4,800' },
                  { tier: 'red', km: '210,000–250,000+ km / 13–16 yrs', action: 'DPF cleaning & EGR cooler inspection', cost: '€1,050–€1,850', ifIgnored: 'High back-pressure & turbo fault', damageCost: '€2,800+' }
                ]
              },
              de: {
                headline: 'Entspannter 2.0 TDI Evo (122) — Sauberer Dauerläufer mit 320 Nm',
                strengths: ['Gedrosselter 2,0-Liter-Motor mit Zahnriemen läuft thermisch gesund und extrem sparsam.'],
                watchouts: ['Twin-Dosing-NOx-Sensoren, AdBlue-Einspritzdüse und schaltbare Wasserpumpe beobachten.'],
                beforeYouBuy: [
                  'Auf fehlende AdBlue-Restreichweiten- oder NOx-Sensor-Meldungen achten.',
                  'Kühlmittelstand und Ausgleichsbehälter auf leichte Undichtigkeiten prüfen.',
                  'Regelmäßige Langstrecken und saubere Ölwechsel-Historie (15–20 Tkm) bevorzugen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: '0W-20-Ölwechsel & AdBlue-Prüfung', cost: '220–310 €', ifIgnored: 'Ölverdünnung & Verschleiß', damageCost: '1.100 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Kraftstofffilter & Nass-DSG-Service (opt.)', cost: '380–580 €', ifIgnored: 'Schaltstöße / Injektor-Last', damageCost: '1.400 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Twin-Dosing-NOx-Sensor / AdBlue-Düse', cost: '480–920 €', ifIgnored: 'Startblockade / Notlauf', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'Zweimassenschwungrad & Querlenkerlager', cost: '1.050–1.550 €', ifIgnored: 'Vibrationen & Reifenabrieb', damageCost: '2.100 €+' },
                  { tier: 'orange', km: '180.000–210.000 km / 10–14 J.', action: 'Zahnriemensatz + Wasserpumpe', cost: '690–990 €', ifIgnored: 'Riemenriss / Überhitzung', damageCost: '3.400–4.800 €' },
                  { tier: 'red', km: '210.000–250.000+ km / 13–16 J.', action: 'DPF-Reinigung & AGR-Kühler prüfen', cost: '1.050–1.850 €', ifIgnored: 'Gegendruck & Turboschaden', damageCost: '2.800 €+' }
                ]
              },
              ru: {
                headline: 'Спокойный 2.0 TDI Evo (122) — чистый и ресурсный семейный дизель',
                strengths: ['Дефорсированный 2-литровый мотор с ремнём ГРМ работает с запасом и очень экономичен.'],
                watchouts: ['Датчики NOx системы Twin-Dosing AdBlue и управляемая водяная помпа на пробегах.'],
                beforeYouBuy: [
                  'Проверьте отсутствие ошибок AdBlue, NOx-датчиков и чеков двигателя.',
                  'Осмотрите бачок антифриза на следы медленной утечки или розового налёта.',
                  'Выбирайте экземпляры с трассовым пробегом и заменой масла раз в 15–20 тыс. км.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло 0W-20 и проверка уровня AdBlue', cost: '€220–310', ifIgnored: 'Разжижение масла', damageCost: '€1 100+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Топливный фильтр и масло DSG (если есть)', cost: '€380–580', ifIgnored: 'Рывки КПП / износ форсунок', damageCost: '€1 400+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Датчик NOx Twin-Dosing / форсунка AdBlue', cost: '€480–920', ifIgnored: 'Блокировка запуска AdBlue', damageCost: '€1 500+' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Двухмассовый маховик и сайлентблоки', cost: '€1 050–1 550', ifIgnored: 'Вибрации и износ шин', damageCost: '€2 100+' },
                  { tier: 'orange', km: '180–210 тыс. км / 10–14 лет', action: 'Комплект ремня ГРМ и водяная помпа', cost: '€690–990', ifIgnored: 'Обрыв ремня / перегрев', damageCost: '€3 400–4 800' },
                  { tier: 'red', km: '210–250+ тыс. км / 13–16 лет', action: 'Чистка DPF и проверка охладителя EGR', cost: '€1 050–1 850', ifIgnored: 'Противодавление и износ турбины', damageCost: '€2 800+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.2, badges: { en: ['Robust MQ350 6-MT', 'Zero DSG Risk'], de: ['Robuste 6-Gang', 'Ohne DSG-Risiko'], ru: ['Надёжная 6-МКПП', 'Без риска DSG'] } },
          buildQualityRust: { score: 8.1, badges: { en: ['Galvanized MQB', 'Solid 2021+ Trim'], de: ['Verzinkter MQB', 'Solide Pflege'], ru: ['Оцинкованный MQB', 'Крепкая сборка'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['MIB3 + IQ.Drive', 'Twin-Dosing SCR'], de: ['MIB3 + IQ.Drive', 'Twin-Dosing SCR'], ru: ['MIB3 + IQ.Drive', 'Twin-Dosing SCR'] } },
          rideNoiseComfort: { score: 7.7, badges: { en: ['Refined EA288 evo', 'Calm Cruiser'], de: ['Leiser EA288 evo', 'Ruhiger Gleiter'], ru: ['Тихий EA288 evo', 'Спокоен на трассе'] } },
          interiorQualityFeatures: { score: 8.0, badges: { en: ['47 Storage Cubbies', 'Physical Knobs'], de: ['47 Ablagen', 'Echte Drehregler'], ru: ['47 ниш в салоне', 'Физ. крутилки'] } },
          visibilityManeuverability: { score: 8.5, badges: { en: ['Huge Glasshouse', '4.53m Length'], de: ['Top-Rundumsicht', '4,53 m Länge'], ru: ['Отличный обзор', 'Длина 4,53 м'] } },
          safetyProtection: { score: 8.7, badges: { en: ['5★ Euro NCAP 2022', 'IQ.Drive Opt.'], de: ['5★ Euro NCAP 2022', 'IQ.Drive opt.'], ru: ['5★ Euro NCAP 2022', 'Опц. IQ.Drive'] } },
          passengerSpaceErgonomics: { score: 9.4, badges: { en: ['3× ISOFIX Row 2', 'Opt. 7-Seater'], de: ['3× ISOFIX Reihe 2', 'opt. 7-Sitzer'], ru: ['3× ISOFIX ряд 2', 'Опц. 7 мест'] } },
          interiorBootSpace: { score: 9.8, badges: { en: ['743L / 1,980L Boot', 'Boxy Opening'], de: ['743–1.980 L Kofferraum', 'Hohe Öffnung'], ru: ['Багажник 743–1 980 л', 'Удобный проём'] } },
          payloadTowing: { score: 8.7, badges: { en: ['580 kg Payload', '1,800 kg Tow'], de: ['580 kg Zuladung', '1.800 kg Zuglast'], ru: ['580 кг нагрузка', 'Прицеп 1 800 кг'] } },
          accelerationOvertaking: { score: 5.8, badges: { en: ['10.6s 0–100 km/h', '198 km/h Vmax'], de: ['10,6 s 0–100 km/h', '198 km/h Spitze'], ru: ['10,6 с до 100 км/ч', '198 км/ч'] } },
          midRangeTorquePassing: { score: 7.9, badges: { en: ['320 Nm @ 1,600', 'Calm Pull'], de: ['320 Nm ab 1.600', 'Ruhiger Schub'], ru: ['320 Н·м с 1 600', 'Ровная тяга'] } },
          handlingAgility: { score: 7.0, badges: { en: ['Safe MQB Balance', 'Car-Like Feel'], de: ['Sichere Balance', 'Pkw-artig'], ru: ['Понятный MQB', 'Легковой характер'] } },
          brakingPerformance: { score: 8.1, badges: { en: ['~35.4 m Stop', '4× Disc Brakes'], de: ['~35,4 m Bremsweg', '4× Scheiben'], ru: ['~35,4 м торможение', '4× диски'] } },
          efficiencyFuel: { score: 8.4, badges: { en: ['4.8–5.6 L/100km', '~1,115 km Range'], de: ['4,8–5,6 L/100km', '~1.115 km Reichweite'], ru: ['4,8–5,6 л/100 км', '~1 115 км запас'] } },
          taxInsuranceNorm: { score: 7.1, badges: { en: ['Euro 6d Diesel', 'Moderate Tax'], de: ['Euro 6d Diesel', 'Mittlere Steuer'], ru: ['Euro 6d дизель', 'Средний налог'] } },
          maintenanceRepairCosts: {
            score: 7.5,
            badges: { en: ['Belt @ 210k km', 'SCR Care'], de: ['Riemen 210 Tkm', 'SCR pflegen'], ru: ['Ремень 210 ткм', 'Уход за SCR'] },
            repairGuide: {
              routine: [
                { when: { en: '180,000–210,000 km / 8–10 yrs', de: '180.000–210.000 km / 8–10 Jahre', ru: '180–210 тыс. км / 8–10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz + Wasserpumpe wechseln', ru: 'Замена ремня ГРМ и помпы' }, cost: '€690–€990' },
                { when: { en: 'Every 60,000 km', de: 'Alle 60.000 km', ru: 'Каждые 60 тыс. км' }, action: { en: 'Diesel fuel filter service', de: 'Kraftstofffilter erneuern', ru: 'Замена топливного фильтра' }, cost: '€130–€195' }
              ],
              critical: [
                { when: { en: '90,000–135,000 km', de: '90.000–135.000 km', ru: '90–135 тыс. км' }, action: { en: 'Twin-dosing NOx sensor / AdBlue fault', de: 'Twin-Dosing-NOx-Sensor / AdBlue-Fehler', ru: 'Датчик NOx / ошибка AdBlue' }, cost: '€480–€920', risk: { en: 'AdBlue no-start countdown', de: 'Startblockade', ru: 'Блокировка запуска' }, damage: '€1,500+' },
                { when: { en: '5–8 yrs (Panoramic roof)', de: '5–8 Jahre (Panoramadach)', ru: '5–8 лет (панорамная крыша)' }, action: { en: 'Clogged sunroof drains & wet footwells', de: 'Verstopfte Panoramadach-Abläufe', ru: 'Засор дренажа панорамы' }, cost: '€180–€450', risk: { en: 'Cabin mould & wiring corrosion', de: 'Feuchtigkeit & Kabelkorrosion', ru: 'Сырость и коррозия' }, damage: '€1,200+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['High Demand', 'Euro 6d Safe'], de: ['Sehr gefragt', 'Euro-6d-sicher'], ru: ['Высокий спрос', 'Запас Euro 6d'] } }
        }
      },
      {
        id: '2.0-tdi-150',
        engineRef: 'vag-2.0-tdi-150',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-dsg-wet',
            estUsedPrice: '€19,900',
            specOverrides: { sprint0100: '9.3 s', topSpeed: '206 km/h', realWorldFuel: '5.2–6.0 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.9, badges: { en: ['9.3s 0–100 km/h'], de: ['9,3 s 0–100 km/h'], ru: ['9,3 с до 100 км/ч'] } },
              efficiencyFuel: { score: 8.0, badges: { en: ['5.2–6.0 L/100km'], de: ['5,2–6,0 L/100km'], ru: ['5,2–6,0 л/100 км'] } }
            }
          },
          {
            id: '7-dsg-wet',
            estUsedPrice: '€21,400',
            specOverrides: { sprint0100: '9.3 s', topSpeed: '208 km/h', realWorldFuel: '5.1–5.9 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.9, badges: { en: ['9.3s 0–100 km/h'], de: ['9,3 s 0–100 km/h'], ru: ['9,3 с до 100 км/ч'] } },
              efficiencyFuel: { score: 8.1, badges: { en: ['5.1–5.9 L/100km'], de: ['5,1–5,9 L/100km'], ru: ['5,1–5,9 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-tdi',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 150,
        drivetrain: 'FWD',
        shortTitle: 'TOURAN 2.0 TDI (150)',
        fullName: '2015-2020 VW Touran (5T) 2.0 TDI (150)',
        engineBadge: '2.0L TDI • 150 HP',
        engineSubLabel: {
          en: '2.0 TDI DFEA / DFGA (05/2015–07/2020) • FWD',
          de: '2.0 TDI DFEA / DFGA (05/2015–07/2020) • FWD',
          ru: '2.0 TDI DFEA / DFGA (05/2015–07/2020) • FWD'
        },
        originalMsrp: { en: '€31,100 New', de: '31.100 € Neu', ru: '€31 100 новый' },
        estUsedPrice: '€18,400',
        perkLabel: { en: 'Classic Touran Sweet Spot • 1,800 kg', de: 'Klassiker-Tipp • 340 Nm & 1.800 kg', ru: 'Классика Touran • 340 Н·м и 1 800 кг' },
        remarkablePositives: {
          en: [
            'Proven 2.0 TDI 150 with effortless 340 Nm',
            'Frugal 5.1–5.9 L/100km & ~1,055 km range',
            'Strong 1,800 kg braked towing capacity',
            'Massive 743 L / 1,980 L boot & 3× ISOFIX',
            'Huge German used selection across trims'
          ],
          de: [
            'Bewährter 2.0 TDI 150 mit satten 340 Nm',
            'Sparsame 5,1–5,9 L/100km & ~1.055 km Reichweite',
            'Starke 1.800 kg gebremste Anhängelast',
            'Riesige 743–1.980 L Kofferraum & 3× ISOFIX',
            'Riesige Auswahl auf dem Gebrauchtmarkt'
          ],
          ru: [
            'Проверенный 2.0 TDI 150 с тягой 340 Н·м',
            'Расход 5,1–5,9 л/100 км и запас ~1 055 км',
            'Прицеп до 1 800 кг без напряга',
            'Багажник 743–1 980 л и 3× ISOFIX',
            'Огромный выбор машин на вторичке'
          ]
        },
        notableNegatives: {
          en: [
            'Early Euro 6 models lack latest Euro 6d norm',
            'AdBlue/SCR sensors & EGR cooler watchouts',
            'Dual-mass flywheel wears past 160,000 km',
            'Wet DSG requires timely fluid services',
            'Not suited to pure short urban commutes'
          ],
          de: [
            'Frühe Euro-6-Modelle ohne Euro-6d-Einstufung',
            'AdBlue/SCR-Sensoren & AGR-Kühler beachten',
            'Zweimassenschwungrad ab 160 Tkm einplanen',
            'Nass-DSG braucht pünktlichen Ölwechsel',
            'Nicht optimal für reine Stadt-Kurzstrecken'
          ],
          ru: [
            'Ранние версии Euro 6 без нового стандарта 6d',
            'Следите за датчиками AdBlue и охладителем EGR',
            'Маховик ДММ изнашивается после 160 тыс. км',
            'Мокрому DSG нужна своевременная замена масла',
            'Не подходит для частых коротких поездок'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L TDI (150 HP)', de: '2.0L TDI (150 PS)', ru: '2.0L TDI (150 л.с.)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,800 kg',
          sprint0100: '9.3 s',
          topSpeed: '208 km/h',
          realWorldFuel: '5.1–5.9 L/100km',
          tankRange: '58 L (~1,055 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.2, badges: { en: ['Robust MQ350 6-MT', 'Zero DSG Risk'], de: ['Robuste 6-Gang', 'Ohne DSG-Risiko'], ru: ['Надёжная 6-МКПП', 'Без риска DSG'] } },
          buildQualityRust: { score: 8.0, badges: { en: ['Galvanized MQB', 'Check Roof Drains'], de: ['Verzinkter MQB', 'Dachablauf prüfen'], ru: ['Оцинкованный MQB', 'Проверить дренаж'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Mature MIB2', 'Check SCR Sensors'], de: ['Solides MIB2', 'SCR-Sensoren prüfen'], ru: ['Зрелый MIB2', 'Проверить SCR'] } },
          rideNoiseComfort: { score: 7.7, badges: { en: ['Calm Autobahn Tourer', 'Well-Damped'], de: ['Ruhiger Langstreckler', 'Guter Komfort'], ru: ['Тихий на трассе', 'Хороший комфорт'] } },
          interiorQualityFeatures: { score: 7.9, badges: { en: ['47 Storage Cubbies', 'Physical Knobs'], de: ['47 Ablagen', 'Echte Drehregler'], ru: ['47 ниш в салоне', 'Физ. крутилки'] } },
          visibilityManeuverability: { score: 8.5, badges: { en: ['Huge Glasshouse', '4.53m Length'], de: ['Top-Rundumsicht', '4,53 m Länge'], ru: ['Отличный обзор', 'Длина 4,53 м'] } },
          safetyProtection: { score: 8.5, badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] } },
          passengerSpaceErgonomics: { score: 9.4, badges: { en: ['3× ISOFIX Row 2', 'Opt. 7-Seater'], de: ['3× ISOFIX Reihe 2', 'opt. 7-Sitzer'], ru: ['3× ISOFIX ряд 2', 'Опц. 7 мест'] } },
          interiorBootSpace: { score: 9.8, badges: { en: ['743L / 1,980L Boot', 'Boxy Opening'], de: ['743–1.980 L Kofferraum', 'Hohe Öffnung'], ru: ['Багажник 743–1 980 л', 'Удобный проём'] } },
          payloadTowing: { score: 8.7, badges: { en: ['580 kg Payload', '1,800 kg Tow'], de: ['580 kg Zuladung', '1.800 kg Zuglast'], ru: ['580 кг нагрузка', 'Прицеп 1 800 кг'] } },
          accelerationOvertaking: { score: 6.6, badges: { en: ['9.3s 0–100 km/h', '208 km/h Vmax'], de: ['9,3 s 0–100 km/h', '208 km/h Spitze'], ru: ['9,3 с до 100 км/ч', '208 км/ч'] } },
          handlingAgility: { score: 7.0, badges: { en: ['Safe MQB Balance', 'Car-Like Feel'], de: ['Sichere Balance', 'Pkw-artig'], ru: ['Понятный MQB', 'Легковой характер'] } },
          brakingPerformance: { score: 8.1, badges: { en: ['~35.4 m Stop', '4× Disc Brakes'], de: ['~35,4 m Bremsweg', '4× Scheiben'], ru: ['~35,4 м торможение', '4× диски'] } },
          efficiencyFuel: { score: 8.1, badges: { en: ['5.1–5.9 L/100km', '~1,055 km Range'], de: ['5,1–5,9 L/100km', '~1.055 km Reichweite'], ru: ['5,1–5,9 л/100 км', '~1 055 км запас'] } },
          taxInsuranceNorm: { score: 7.1, badges: { en: ['Euro 6 Diesel', 'Moderate Tax'], de: ['Euro 6 Diesel', 'Mittlere Steuer'], ru: ['Euro 6 дизель', 'Средний налог'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['Belt @ 210k km', 'SCR & DMF Care'], de: ['Riemen 210 Tkm', 'SCR & ZMS prüfen'], ru: ['Ремень 210 ткм', 'SCR и ДММ'] },
            repairGuide: {
              routine: [
                { when: { en: '180,000–210,000 km / 8–10 yrs', de: '180.000–210.000 km / 8–10 Jahre', ru: '180–210 тыс. км / 8–10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz + Wasserpumpe wechseln', ru: 'Замена ремня ГРМ и помпы' }, cost: '€690–€990' },
                { when: { en: 'Every 60,000 km', de: 'Alle 60.000 km', ru: 'Каждые 60 тыс. км' }, action: { en: 'Fuel filter service (plus wet DSG fluid if fitted)', de: 'Kraftstofffilter (ggf. Nass-DSG-Öl)', ru: 'Топливный фильтр (и масло DSG)' }, cost: '€130–€490' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'AdBlue NOx sensor / SCR heater fault', de: 'AdBlue-NOx-Sensor / SCR-Heizung defekt', ru: 'Датчик NOx / подогрев AdBlue' }, cost: '€580–€1,050', risk: { en: 'No-start countdown lock', de: 'Startblockade', ru: 'Блокировка запуска' }, damage: '€1,600+' },
                { when: { en: '150,000–210,000 km', de: '150.000–210.000 km', ru: '150–210 тыс. км' }, action: { en: 'Dual-mass flywheel (DMF) wear', de: 'Zweimassenschwungrad (ZMS) verschlissen', ru: 'Износ двухмассового маховика' }, cost: '€850–€1,250', risk: { en: 'Driveline vibration & stress', de: 'Vibrationen & Getriebeschaden', ru: 'Вибрации КПП' }, damage: '€1,800+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Top Family Demand', 'Fast Seller'], de: ['Sehr gefragt', 'Schnell verkauft'], ru: ['Высокий спрос', 'Быстрая продажа'] } }
        }
      },
      {
        id: '2.0-tdi-evo-150',
        engineRef: 'vag-2.0-tdi-evo-150',
        defaultGearboxId: '7-dsg-wet',
        gearboxes: [
          { id: '7-dsg-wet', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€26,400',
            specOverrides: { sprint0100: '9.3 s', topSpeed: '208 km/h', realWorldFuel: '4.9–5.7 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.2, badges: { en: ['Robust MQ350 6-MT', 'Zero DSG Risk'], de: ['Robuste 6-Gang', 'Ohne DSG-Risiko'], ru: ['Надёжная 6-МКПП', 'Без риска DSG'] } },
              accelerationOvertaking: { score: 6.9, badges: { en: ['9.3s 0–100 km/h'], de: ['9,3 s 0–100 km/h'], ru: ['9,3 с до 100 км/ч'] } },
              efficiencyFuel: { score: 8.3, badges: { en: ['4.9–5.7 L/100km'], de: ['4,9–5,7 L/100km'], ru: ['4,9–5,7 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-tdi',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 150,
        drivetrain: 'FWD',
        shortTitle: 'TOURAN 2.0 TDI EVO (150)',
        fullName: '2020-2026 VW Touran (5T) 2.0 TDI Evo (150)',
        engineBadge: '2.0L TDI Evo • 150 HP',
        engineSubLabel: {
          en: '2.0 TDI DTSA / DTSB (08/2020–Present) • FWD',
          de: '2.0 TDI DTSA / DTSB (08/2020–heute) • FWD',
          ru: '2.0 TDI DTSA / DTSB (08/2020–н.в.) • FWD'
        },
        originalMsrp: { en: '€38,950 New', de: '38.950 € Neu', ru: '€38 950 новый' },
        estUsedPrice: '€27,900',
        perkLabel: { en: 'Best All-Round Touran • 360 Nm & 7-DSG', de: 'Bester Allround-Touran • 360 Nm & 7-DSG', ru: 'Лучший Touran • 360 Н·м и 7-DSG' },
        remarkablePositives: {
          en: [
            'Clean Euro 6d EA288 evo with strong 360 Nm',
            'Smooth wet DQ381 7-DSG & low cruise RPM',
            'Frugal 5.0–5.8 L/100km & ~1,075 km range',
            '1,800 kg tow rating + 743–1,980 L boot',
            '2021+ updates bring MIB3 & IQ.Drive tech'
          ],
          de: [
            'Sauberer Euro-6d-EA288-evo mit 360 Nm',
            'Feines Nass-DQ381 7-DSG für Langstrecken',
            'Sparsame 5,0–5,8 L/100km & ~1.075 km Reichweite',
            '1.800 kg Zuglast & 743–1.980 L Kofferraum',
            'Ab 2021 mit MIB3 & IQ.Drive-Assistenten'
          ],
          ru: [
            'Чистый Euro 6d EA288 evo с тягой 360 Н·м',
            'Плавный мокрый DQ381 7-DSG для трассы',
            'Расход 5,0–5,8 л/100 км и запас ~1 075 км',
            'Прицеп 1 800 кг и багажник 743–1 980 л',
            'С 2021 года доступны MIB3 и IQ.Drive'
          ]
        },
        notableNegatives: {
          en: [
            'Steep used prices for clean late-model cars',
            'Twin-dosing SCR adds AdBlue sensor complexity',
            'Wet DSG fluid & filter service required',
            'Not ideal for short city-only commutes',
            'No AWD option in any Touran 5T spec'
          ],
          de: [
            'Hohes Preisniveau bei jungen Gebrauchtwagen',
            'Twin-Dosing-SCR erhöht Sensor-Komplexität',
            'Nass-DSG-Ölservice regelmäßig einplanen',
            'Kurzstrecken schaden DPF & SCR-System',
            'Kein Allradantrieb verfügbar'
          ],
          ru: [
            'Высокие цены на свежие экземпляры',
            'Twin-Dosing SCR добавляет датчики AdBlue',
            'Требуется замена масла в мокром DSG',
            'Не подходит для коротких поездок по городу',
            'Нет полного привода ни в одной версии'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L TDI Evo (150 HP)', de: '2.0L TDI Evo (150 PS)', ru: '2.0L TDI Evo (150 л.с.)' },
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          towingBraked: '1,800 kg',
          sprint0100: '9.3 s',
          topSpeed: '208 km/h',
          realWorldFuel: '5.0–5.8 L/100km',
          tankRange: '58 L (~1,075 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.3, badges: { en: ['Smooth DQ381 7-DSG', 'Wet Clutch'], de: ['Feines DQ381 7-DSG', 'Nasskupplung'], ru: ['Плавный DQ381 7-DSG', 'Мокрое сцепление'] } },
          buildQualityRust: { score: 8.1, badges: { en: ['Galvanized MQB', 'Solid 2021+ Trim'], de: ['Verzinkter MQB', 'Solide Pflege'], ru: ['Оцинкованный MQB', 'Крепкая сборка'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['MIB3 + IQ.Drive', 'Twin-Dosing SCR'], de: ['MIB3 + IQ.Drive', 'Twin-Dosing SCR'], ru: ['MIB3 + IQ.Drive', 'Twin-Dosing SCR'] } },
          rideNoiseComfort: { score: 7.9, badges: { en: ['Low-RPM 7-DSG', 'Quiet Cruiser'], de: ['Leiser 7-Gang-Diesel', 'Komfortabel'], ru: ['Тихий 7-DSG дизель', 'Комфортный ход'] } },
          interiorQualityFeatures: { score: 8.1, badges: { en: ['47 Storage Cubbies', 'Physical Knobs'], de: ['47 Ablagen', 'Echte Drehregler'], ru: ['47 ниш в салоне', 'Физ. крутилки'] } },
          visibilityManeuverability: { score: 8.5, badges: { en: ['Huge Glasshouse', '4.53m Length'], de: ['Top-Rundumsicht', '4,53 m Länge'], ru: ['Отличный обзор', 'Длина 4,53 м'] } },
          safetyProtection: { score: 8.7, badges: { en: ['5★ Euro NCAP 2022', 'IQ.Drive Opt.'], de: ['5★ Euro NCAP 2022', 'IQ.Drive opt.'], ru: ['5★ Euro NCAP 2022', 'Опц. IQ.Drive'] } },
          passengerSpaceErgonomics: { score: 9.4, badges: { en: ['3× ISOFIX Row 2', 'Opt. 7-Seater'], de: ['3× ISOFIX Reihe 2', 'opt. 7-Sitzer'], ru: ['3× ISOFIX ряд 2', 'Опц. 7 мест'] } },
          interiorBootSpace: { score: 9.8, badges: { en: ['743L / 1,980L Boot', 'Boxy Opening'], de: ['743–1.980 L Kofferraum', 'Hohe Öffnung'], ru: ['Багажник 743–1 980 л', 'Удобный проём'] } },
          payloadTowing: { score: 8.7, badges: { en: ['580 kg Payload', '1,800 kg Tow'], de: ['580 kg Zuladung', '1.800 kg Zuglast'], ru: ['580 кг нагрузка', 'Прицеп 1 800 кг'] } },
          accelerationOvertaking: { score: 6.6, badges: { en: ['9.3s 0–100 km/h', '208 km/h Vmax'], de: ['9,3 s 0–100 km/h', '208 km/h Spitze'], ru: ['9,3 с до 100 км/ч', '208 км/ч'] } },
          handlingAgility: { score: 7.0, badges: { en: ['Safe MQB Balance', 'Car-Like Feel'], de: ['Sichere Balance', 'Pkw-artig'], ru: ['Понятный MQB', 'Легковой характер'] } },
          brakingPerformance: { score: 8.1, badges: { en: ['~35.4 m Stop', '4× Disc Brakes'], de: ['~35,4 m Bremsweg', '4× Scheiben'], ru: ['~35,4 м торможение', '4× диски'] } },
          efficiencyFuel: { score: 8.2, badges: { en: ['5.0–5.8 L/100km', '~1,075 km Range'], de: ['5,0–5,8 L/100km', '~1.075 km Reichweite'], ru: ['5,0–5,8 л/100 км', '~1 075 км запас'] } },
          taxInsuranceNorm: { score: 7.1, badges: { en: ['Euro 6d Diesel', 'Moderate Tax'], de: ['Euro 6d Diesel', 'Mittlere Steuer'], ru: ['Euro 6d дизель', 'Средний налог'] } },
          maintenanceRepairCosts: {
            score: 7.7,
            badges: { en: ['Belt @ 210k km', 'DSG & SCR Care'], de: ['Riemen 210 Tkm', 'DSG & SCR pflegen'], ru: ['Ремень 210 ткм', 'DSG и SCR'] },
            repairGuide: {
              routine: [
                { when: { en: '180,000–210,000 km / 8–10 yrs', de: '180.000–210.000 km / 8–10 Jahre', ru: '180–210 тыс. км / 8–10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz + Wasserpumpe wechseln', ru: 'Замена ремня ГРМ и помпы' }, cost: '€690–€990' },
                { when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' }, action: { en: 'Wet DQ381 DSG oil & filter service', de: 'Nass-DSG-Öl- & Filterwechsel', ru: 'Замена масла и фильтра DQ381 DSG' }, cost: '€320–€460' }
              ],
              critical: [
                { when: { en: '90,000–135,000 km', de: '90.000–135.000 km', ru: '90–135 тыс. км' }, action: { en: 'Twin-dosing NOx sensor / AdBlue fault', de: 'Twin-Dosing-NOx-Sensor / AdBlue-Fehler', ru: 'Датчик NOx / ошибка AdBlue' }, cost: '€480–€920', risk: { en: 'AdBlue no-start countdown', de: 'Startblockade', ru: 'Блокировка запуска' }, damage: '€1,500+' },
                { when: { en: '150,000–210,000 km', de: '150.000–210.000 km', ru: '150–210 тыс. км' }, action: { en: 'Dual-mass flywheel (DMF) wear', de: 'Zweimassenschwungrad (ZMS) verschlissen', ru: 'Износ двухмассового маховика' }, cost: '€850–€1,250', risk: { en: 'Driveline vibration & stress', de: 'Vibrationen & Getriebeschaden', ru: 'Вибрации КПП' }, damage: '€1,800+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Benchmark Retention', 'Fastest Seller'], de: ['Top-Werterhalt', 'Gefragtester Touran'], ru: ['Макс. ликвидность', 'Лучший спрос'] } }
        }
      },
      {
        id: '2.0-tdi-190',
        engineRef: 'vag-2.0-tdi-190',
        defaultGearboxId: '7-dsg-wet',
        gearboxes: [
          { id: '7-dsg-wet', isDefault: true },
          {
            id: '6-dsg-wet',
            estUsedPrice: '€19,800',
            specOverrides: { sprint0100: '8.2 s', topSpeed: '220 km/h', realWorldFuel: '5.5–6.3 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.7, badges: { en: ['8.2s 0–100 km/h'], de: ['8,2 s 0–100 km/h'], ru: ['8,2 с до 100 км/ч'] } },
              efficiencyFuel: { score: 7.7, badges: { en: ['5.5–6.3 L/100km'], de: ['5,5–6,3 L/100km'], ru: ['5,5–6,3 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-tdi',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 190,
        drivetrain: 'FWD',
        shortTitle: 'TOURAN 2.0 TDI (190)',
        fullName: '2015-2020 VW Touran (5T) 2.0 TDI (190)',
        engineBadge: '2.0L TDI • 190 HP',
        engineSubLabel: {
          en: '2.0 TDI DFHA (11/2015–07/2020) • FWD',
          de: '2.0 TDI DFHA (11/2015–07/2020) • FWD',
          ru: '2.0 TDI DFHA (11/2015–07/2020) • FWD'
        },
        originalMsrp: { en: '€37,350 New', de: '37.350 € Neu', ru: '€37 350 новый' },
        estUsedPrice: '€21,200',
        perkLabel: { en: 'Autobahn Powerhouse • 400 Nm & 8.2s', de: 'Autobahn-Kraftpaket • 400 Nm & 8,2 s', ru: 'Мощный дизель • 400 Н·м и 8,2 с' },
        remarkablePositives: {
          en: [
            'Effortless 400 Nm torque & 8.2s family sprint',
            'Usually ordered in loaded Highline / R-Line',
            'Strong 1,800 kg braked towing capacity',
            'Solid 5.4–6.2 L/100km mixed economy',
            'Robust wet DSG automatic fitted as standard'
          ],
          de: [
            'Souveräne 400 Nm & flotte 8,2 s auf 100 km/h',
            'Meist top ausgestattet (Highline / R-Line)',
            'Starke 1.800 kg gebremste Anhängelast',
            'Sparsame 5,4–6,2 L/100km trotz Leistung',
            'Robustes Nass-DSG serienmäßig an Bord'
          ],
          ru: [
            'Мощные 400 Н·м и быстрые 8,2 с до 100 км/ч',
            'Обычно в богатых версиях Highline / R-Line',
            'Уверенно тянет прицеп до 1 800 кг',
            'Умеренный расход 5,4–6,2 л/100 км',
            'Крепкий мокрый DSG уже в базе'
          ]
        },
        notableNegatives: {
          en: [
            'Front-wheel drive can chirp tyres in wet launches',
            'AdBlue NOx sensors & EGR cooler watchouts',
            'Wet DSG fluid & dual-mass flywheel upkeep',
            'Highest diesel tax & insurance in Touran range',
            'Relatively scarce compared with 150 HP TDI'
          ],
          de: [
            'Frontantrieb hat bei Nässe Traktionsgrenzen',
            'AdBlue-NOx-Sensoren & AGR-Kühler beachten',
            'Nass-DSG-Service & ZMS-Kosten einplanen',
            'Teuerster Touran bei Steuer & Versicherung',
            'Seltener am Markt als die 150-PS-Variante'
          ],
          ru: [
            'На мокром асфальте 400 Н·м нагружают передок',
            'Следите за датчиками NOx AdBlue и EGR',
            'Нужен уход за мокрым DSG и маховиком ДММ',
            'Самый высокий налог среди дизелей Touran',
            'Встречается реже версии на 150 л.с.'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L TDI (190 HP)', de: '2.0L TDI (190 PS)', ru: '2.0L TDI (190 л.с.)' },
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          towingBraked: '1,800 kg',
          sprint0100: '8.2 s',
          topSpeed: '220 km/h',
          realWorldFuel: '5.4–6.2 L/100km',
          tankRange: '58 L (~1,000 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierModHigh',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.3, badges: { en: ['Smooth DQ381 7-DSG', 'Wet Clutch'], de: ['Feines DQ381 7-DSG', 'Nasskupplung'], ru: ['Плавный DQ381 7-DSG', 'Мокрое сцепление'] } },
          buildQualityRust: { score: 8.0, badges: { en: ['Galvanized MQB', 'Check Roof Drains'], de: ['Verzinkter MQB', 'Dachablauf prüfen'], ru: ['Оцинкованный MQB', 'Проверить дренаж'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Mature MIB2', 'Check SCR Sensors'], de: ['Solides MIB2', 'SCR-Sensoren prüfen'], ru: ['Зрелый MIB2', 'Проверить SCR'] } },
          rideNoiseComfort: { score: 7.9, badges: { en: ['Low-RPM Cruiser', 'Highline Spec'], de: ['Souveräner Gleiter', 'Oft Highline'], ru: ['Тихий крейсер', 'Часто Highline'] } },
          interiorQualityFeatures: { score: 8.2, badges: { en: ['Well-Equipped', 'Physical Knobs'], de: ['Top-Ausstattung', 'Echte Drehregler'], ru: ['Богатая база', 'Физ. крутилки'] } },
          visibilityManeuverability: { score: 8.5, badges: { en: ['Huge Glasshouse', '4.53m Length'], de: ['Top-Rundumsicht', '4,53 m Länge'], ru: ['Отличный обзор', 'Длина 4,53 м'] } },
          safetyProtection: { score: 8.5, badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] } },
          passengerSpaceErgonomics: { score: 9.4, badges: { en: ['3× ISOFIX Row 2', 'Opt. 7-Seater'], de: ['3× ISOFIX Reihe 2', 'opt. 7-Sitzer'], ru: ['3× ISOFIX ряд 2', 'Опц. 7 мест'] } },
          interiorBootSpace: { score: 9.8, badges: { en: ['743L / 1,980L Boot', 'Boxy Opening'], de: ['743–1.980 L Kofferraum', 'Hohe Öffnung'], ru: ['Багажник 743–1 980 л', 'Удобный проём'] } },
          payloadTowing: { score: 8.7, badges: { en: ['580 kg Payload', '1,800 kg Tow'], de: ['580 kg Zuladung', '1.800 kg Zuglast'], ru: ['580 кг нагрузка', 'Прицеп 1 800 кг'] } },
          accelerationOvertaking: { score: 7.5, badges: { en: ['8.2s 0–100 km/h', '220 km/h Vmax'], de: ['8,2 s 0–100 km/h', '220 km/h Spitze'], ru: ['8,2 с до 100 км/ч', '220 км/ч'] } },
          handlingAgility: { score: 7.1, badges: { en: ['Quick Family Van', 'Safe MQB'], de: ['Flotter Van', 'Sicherer MQB'], ru: ['Быстрый минивэн', 'Понятный MQB'] } },
          brakingPerformance: { score: 8.1, badges: { en: ['~35.1 m Stop', 'Larger Discs'], de: ['~35,1 m Bremsweg', 'Größere Scheiben'], ru: ['~35,1 м торможение', 'Крупные диски'] } },
          efficiencyFuel: { score: 7.8, badges: { en: ['5.4–6.2 L/100km', '~1,000 km Range'], de: ['5,4–6,2 L/100km', '~1.000 km Reichweite'], ru: ['5,4–6,2 л/100 км', '~1 000 км запас'] } },
          taxInsuranceNorm: { score: 6.7, badges: { en: ['Euro 6 Diesel', 'Mod-High Tax'], de: ['Euro 6 Diesel', 'Höhere Steuer'], ru: ['Euro 6 дизель', 'Повыш. налог'] } },
          maintenanceRepairCosts: {
            score: 7.4,
            badges: { en: ['Belt @ 210k km', 'SCR & DSG Care'], de: ['Riemen 210 Tkm', 'SCR & DSG pflegen'], ru: ['Ремень 210 ткм', 'SCR и DSG'] },
            repairGuide: {
              routine: [
                { when: { en: '180,000–210,000 km / 8–10 yrs', de: '180.000–210.000 km / 8–10 Jahre', ru: '180–210 тыс. км / 8–10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz + Wasserpumpe wechseln', ru: 'Замена ремня ГРМ и помпы' }, cost: '€690–€990' },
                { when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' }, action: { en: 'Wet DSG oil & filter service', de: 'Nass-DSG-Öl- & Filterwechsel', ru: 'Замена масла и фильтра мокрого DSG' }, cost: '€310–€450' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'AdBlue NOx sensor / SCR heater fault', de: 'AdBlue-NOx-Sensor / SCR-Heizung defekt', ru: 'Датчик NOx / подогрев AdBlue' }, cost: '€580–€1,050', risk: { en: 'No-start countdown lock', de: 'Startblockade', ru: 'Блокировка запуска' }, damage: '€1,600+' },
                { when: { en: '150,000–210,000 km', de: '150.000–210.000 km', ru: '150–210 тыс. км' }, action: { en: 'Dual-mass flywheel (DMF) wear', de: 'Zweimassenschwungrad (ZMS) verschlissen', ru: 'Износ двухмассового маховика' }, cost: '€850–€1,250', risk: { en: 'Driveline vibration & stress', de: 'Vibrationen & Getriebeschaden', ru: 'Вибрации КПП' }, damage: '€1,800+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Top Family Spec', 'Strong Resale'], de: ['Gesuchte Topversion', 'Sehr wertstabil'], ru: ['Топ-версия', 'Отличная ликвидность'] } }
        }
      }
    ]
  },

  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,

  paints: [
    { name: 'Karibikblau Metallic', code: 'LA5U', hex: '#007B9E', glow: 'rgba(0, 123, 158, 0.24)', isDefault: true },
    { name: 'Pure White', code: 'LC9A', hex: '#ECEEEB', glow: 'rgba(236, 238, 235, 0.16)' },
    { name: 'Deep Black Perleffekt', code: 'LC9X', hex: '#191C20', glow: 'rgba(42, 46, 52, 0.24)' },
    { name: 'Reflexsilber Metallic', code: 'LA7W', hex: '#B4B9BE', glow: 'rgba(180, 185, 190, 0.18)' },
    { name: 'Indiumgrau Metallic', code: 'LR7H', hex: '#595E63', glow: 'rgba(89, 94, 99, 0.22)' },
    { name: 'Atlantikblau Metallic', code: 'LC5B', hex: '#254463', glow: 'rgba(37, 68, 99, 0.24)' },
    { name: 'Oryxweiß Perlmutteffekt', code: 'L0K1', hex: '#E4E2DC', glow: 'rgba(228, 226, 220, 0.18)' },
    { name: 'Delfingrau Metallic', code: 'LA7E', hex: '#6C7073', glow: 'rgba(108, 112, 115, 0.22)' },
    { name: 'Urano Grau', code: 'LI7F', hex: '#464A4D', glow: 'rgba(70, 74, 77, 0.22)' }
  ],

  engineDates: {
    '1.0-tsi-115': '09/2018–07/2020',
    '1.2-tsi-110': '05/2015–07/2018',
    '1.4-tsi-150': '05/2015–07/2018',
    '1.5-tsi-150': '10/2018–Present',
    '1.8-tsi-180': '11/2015–07/2018',
    '1.6-tdi-115': '05/2016–07/2020',
    '2.0-tdi-122': '08/2020–Present',
    '2.0-tdi-150': '05/2015–07/2020',
    '2.0-tdi-evo-150': '08/2020–Present',
    '2.0-tdi-190': '11/2015–07/2020'
  },

  inDepth: {
    defaultEngineId: '2.0-tdi-evo-150',
    defaultGroupKey: 'diesel-tdi',
    verdict: {
      en: 'The MQB-based **VW Touran II (5T)** remains Germany’s benchmark compact family MPV even a decade into production. While buyers flock to larger SUVs, few rivals can match **three separate sliding second-row seats with 3× ISOFIX**, a boxy **743–1,980 L boot** (633–1,857 L on 7-seaters), and effortless parking inside a **4.53-meter footprint**.\n\nBelt-driven **1.4/1.5 TSI engines** are the cleanest choice for short school runs, whereas the **2.0 TDI Evo (150 HP)** paired with the wet **DQ381 7-DSG** delivers unmatched Autobahn and holiday-towing efficiency. Used prices stay stubbornly firm — inspect **panoramic roof drains**, **rear brake discs**, and **DQ200 clutches or AdBlue sensors** depending on your engine. Pick a clean **Comfortline** with **LED headlights** and **3-zone climate** for the sharpest used balance.',
      de: 'Der auf dem MQB basierende **VW Touran II (5T)** bleibt auch nach über zehn Baujahren der Maßstab unter den kompakten Familien-Vans. Während viele Käufer zu größeren SUV greifen, schlägt kaum ein Konkurrent die **drei vollwertigen, verschiebbaren Einzelsitze mit 3× ISOFIX**, den riesigen **743–1.980-Liter-Kofferraum** (7-Sitzer: 633–1.857 L) und die kompakten **4,53 m Außenlänge**.\n\nFür Kurzstrecken und Kita-Runden sind die Zahnriemen-Benziner (**1.4/1.5 TSI**) erste Wahl; auf Langstrecken und mit Anhänger bleibt der **2.0 TDI Evo (150 PS)** samt nassem **DQ381 7-DSG** unschlagbar. Weil gute Gebrauchte sehr wertstabil sind, vor dem Kauf **Panoramadach-Abläufe**, **Bremsscheiben hinten** sowie je nach Antrieb **DQ200-Kupplung oder AdBlue-Sensoren** prüfen. Ein gepflegter **Comfortline** mit **LED-Scheinwerfern** und **3-Zonen-Klima** bietet das beste Preis-Leistungs-Verhältnis.',
      ru: '**VW Touran II (5T)** на платформе MQB остаётся эталонным компактным семейным минивэном в Германии даже спустя десять лет выпуска. Немногие кроссоверы способны конкурировать с **тремя раздельными сдвижными креслами второго ряда с 3× ISOFIX**, квадратным **багажником 743–1 980 л** (633–1 857 л у 7-местных) и удобной парковкой при **длине 4,53 м**.\n\nДля коротких городских поездок лучше всего подходят ременные **1.4/1.5 TSI**, а для трассы и прицепа эталоном остаётся **2.0 TDI Evo (150 л.с.)** с мокрым **DQ381 7-DSG**. Цены на вторичном рынке держатся высоко — перед покупкой проверьте **дренаж панорамной крыши**, **задние тормоза** и (в зависимости от версии) **сцепление DQ200 или датчики AdBlue**. Оптимальный выбор — **Comfortline** с **LED-фарами** и **3-зонным климатом**.'
    },

    engineCosts: {
      '1.0-tsi-115': { group: 'petrol-base', avgFuelL100: 6.2, fuelPrice: 1.78, tax: 78, ins: 560, service: 310, segKey: 'mpv' },
      '1.2-tsi-110': { group: 'petrol-base', avgFuelL100: 6.4, fuelPrice: 1.78, tax: 86, ins: 560, service: 310, segKey: 'mpv' },
      '1.4-tsi-150': { group: 'petrol-mid', avgFuelL100: 6.6, fuelPrice: 1.78, tax: 108, ins: 610, service: 340, segKey: 'mpv' },
      '1.5-tsi-150': { group: 'petrol-mid', avgFuelL100: 6.5, fuelPrice: 1.78, tax: 118, ins: 620, service: 350, segKey: 'mpv' },
      '1.8-tsi-180': { group: 'petrol-mid', avgFuelL100: 7.8, fuelPrice: 1.78, tax: 162, ins: 710, service: 410, segKey: 'mpv' },
      '1.6-tdi-115': { group: 'diesel-tdi', avgFuelL100: 5.2, fuelPrice: 1.65, tax: 178, ins: 640, service: 380, segKey: 'mpv' },
      '2.0-tdi-122': { group: 'diesel-tdi', avgFuelL100: 5.2, fuelPrice: 1.65, tax: 238, ins: 660, service: 400, segKey: 'mpv' },
      '2.0-tdi-150': { group: 'diesel-tdi', avgFuelL100: 5.5, fuelPrice: 1.65, tax: 248, ins: 690, service: 420, segKey: 'mpv' },
      '2.0-tdi-evo-150': { group: 'diesel-tdi', avgFuelL100: 5.4, fuelPrice: 1.65, tax: 258, ins: 700, service: 430, segKey: 'mpv' },
      '2.0-tdi-190': { group: 'diesel-tdi', avgFuelL100: 5.8, fuelPrice: 1.65, tax: 288, ins: 770, service: 460, segKey: 'mpv' }
    },

    groups: {
      'petrol-base': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Solid Mid-Pack', note: 'Rear brake corrosion and wishbone bushes are the main inspection items.' },
            { source: 'ADAC Pannenstatistik', value: 'Very Reliable', note: 'Few roadside faults beyond 12V batteries on short-trip cars.' },
            { source: 'WhatCar? Reliability', value: 'Mid-Pack MPV', note: 'Owners praise practicality; watch infotainment glitches and 12V battery age.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solides Mittelfeld', note: 'Korrosion an hinteren Bremsen und Querlenkerlager sind die Hauptprüfpunkte.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr zuverlässig', note: 'Kaum Pannen außer schwachen 12V-Batterien im Kurzstreckenbetrieb.' },
            { source: 'WhatCar? Zuverlässigkeit', value: 'Solides Mittelfeld', note: 'Lob für Raumgefühl; gelegentliche Infotainment-Hänger und 12V-Batterie beachten.' }
          ],
          ru: [
            { source: 'TÜV Report', value: 'Крепкий середняк', note: 'Основные замечания: ржавые задние диски и сайлентблоки рычагов.' },
            { source: 'ADAC Pannenstatistik', value: 'Очень надёжный', note: 'Минимум поломок кроме разряда 12В батареи в городе.' },
            { source: 'WhatCar? Надёжность', value: 'Средний уровень', note: 'Высокие оценки за практичность; следите за сбоями мультимедиа и 12В АКБ.' }
          ]
        },
        extendedChecks: {
          en: [
            'Check panoramic roof drains (if fitted) by feeling front and rear footwell carpets.',
            'Inspect rear brake discs for rust ridges caused by light family-city braking.',
            'Verify smooth idle and clean boost without turbo wastegate rattle on cold start.'
          ],
          de: [
            'Bei Panoramadach die Fußräume vorn und hinten auf Feuchtigkeit abtasten.',
            'Hintere Bremsscheiben auf Rostränder durch überwiegend sanften Stadtbetrieb prüfen.',
            'Beim Kaltstart auf ruhigen Leerlauf ohne Rasseln am Turbolader-Gestänge achten.'
          ],
          ru: [
            'При наличии панорамной крыши проверьте сухость ковров впереди и сзади.',
            'Осмотрите задние тормозные диски на коррозию от спокойной городской езды.',
            'На холодном запуске оцените ровный холостой ход без дребезга актуатора турбины.'
          ]
        },
        savingsNote: {
          en: 'Lower tax, insurance, and zero diesel emissions upkeep save €300–€500 per year for urban drivers.',
          de: 'Niedrigere Steuer, Versicherung und kein Diesel-Abgasaufwand sparen im Stadtbetrieb 300–500 €/Jahr.',
          ru: 'Низкий налог, страховка и отсутствие дизельной экологии экономят €300–500 в год.'
        },
        market: {
          supplyDemand: { en: 'Steady supply of ex-private family cars; clean low-mileage examples sell quickly.', de: 'Solides Angebot aus Privathand; gepflegte Exemplare sind schnell vergriffen.', ru: 'Хороший выбор частных машин; ухоженные экземпляры уходят быстро.' },
          sweetSpot: { en: 'Comfortline with 3-zone climate, parking sensors, and heated seats.', de: 'Comfortline mit 3-Zonen-Klima, Parksensoren und Sitzheizung.', ru: 'Comfortline с 3-зонным климатом, парктрониками и подогревом сидений.' },
          outlook3to5yr: { en: 'Strong floor values thanks to scarce modern compact MPV rivals.', de: 'Sehr stabiles Preisniveau mangels echter moderner Van-Konkurrenz.', ru: 'Устойчивые цены из-за отсутствия современных конкурентов среди компактвэнов.' }
        },
        watchoutExtra: {
          en: ['Test all three second-row seat slide/fold levers and rear tray tables.', 'Check for coolant residue around the thermostat housing.'],
          de: ['Alle drei Einzelsitz-Hebel und Klapptische in Reihe 2 auf Funktion prüfen.', 'Thermostatgehäuse auf rosa Kühlmittelrückstände kontrollieren.'],
          ru: ['Проверьте механизмы сдвига и складывания всех трёх задних кресел.', 'Осмотрите корпус термостата на следы розового антифриза.']
        }
      },
      'petrol-mid': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Above Average', note: 'Belt-driven 1.4/1.5 TSI engines score cleanly with routine maintenance.' },
            { source: 'ADAC Pannenstatistik', value: 'Very Reliable', note: 'Strong overall dependability; keep an eye on 12V battery age and DQ200 shifts.' },
            { source: 'WhatCar? Reliability', value: 'Solid Family MPV', note: 'Manual 1.4/1.5 TSI cars outperform dry-clutch automatics in owner surveys.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Über Durchschnitt', note: 'Die Zahnriemen-TSI (1.4/1.5) schneiden bei regelmäßiger Pflege sehr ordentlich ab.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr zuverlässig', note: 'Hohe Zuverlässigkeit; auf 12V-Batteriealter und DQ200-Schaltkomfort achten.' },
            { source: 'WhatCar? Zuverlässigkeit', value: 'Solider Familien-Van', note: 'Handschalter mit 1.4/1.5 TSI schneiden besser ab als trockene DQ200-DSG.' }
          ],
          ru: [
            { source: 'TÜV Report', value: 'Выше среднего', note: 'Ременные моторы 1.4/1.5 TSI стабильно проходят техосмотр.' },
            { source: 'ADAC Pannenstatistik', value: 'Очень надёжный', note: 'Высокая надёжность; проверяйте аккумулятор 12В и работу DQ200.' },
            { source: 'WhatCar? Надёжность', value: 'Крепкий минивэн', note: 'Версии 1.4/1.5 TSI на механике надёжнее в опросах, чем сухой DQ200.' }
          ]
        },
        extendedChecks: {
          en: [
            'If fitted with DQ200 7-DSG, test slow uphill creep in 2nd gear for clutch shudder.',
            'Check early 1.5 TSI cold-start driveability for smooth throttle without hesitation.',
            'Inspect rear brake discs, front wishbone bushes, and panoramic roof drains.'
          ],
          de: [
            'Bei DQ200 7-DSG warmgefahren langsam bergauf anfahren und auf Kupplungsrupfen achten.',
            'Frühe 1.5 TSI kalt auf ruckfreie Gasannahme ohne Anfahrzögern testen.',
            'Bremsscheiben hinten, Querlenkerlager und ggf. Panoramadach-Abläufe prüfen.'
          ],
          ru: [
            'На DQ200 7-DSG проверьте плавность хода в горку на 2-й передаче без вибраций.',
            'Ранние 1.5 TSI проверьте на холодную на отсутствие провалов газа.',
            'Осмотрите задние тормозные диски, рычаги и дренаж панорамной крыши.'
          ]
        },
        savingsNote: {
          en: 'Avoids DPF and AdBlue costs while staying within ~€250/yr of diesels below 12,000 km/year.',
          de: 'Vermeidet DPF- und AdBlue-Risiken und bleibt unter 12.000 km/Jahr sehr kosteneffizient.',
          ru: 'Без затрат на DPF и AdBlue; при пробеге до 12 тыс. км/год выгоднее дизеля.'
        },
        market: {
          supplyDemand: { en: 'High demand for clean 1.4/1.5 TSI cars, especially 7-seaters with LED headlights.', de: 'Sehr hohe Nachfrage nach 1.4/1.5 TSI, besonders als 7-Sitzer mit LED.', ru: 'Высокий спрос на 1.4/1.5 TSI, особенно на 7-местные версии с LED.' },
          sweetSpot: { en: 'Comfortline 1.5 TSI (manual or well-serviced DSG) with LED & ACC.', de: 'Comfortline 1.5 TSI (Schalter oder gepflegtes DSG) mit LED & ACC.', ru: 'Comfortline 1.5 TSI с LED-фарами и адаптивным круизом.' },
          outlook3to5yr: { en: 'Very resilient depreciation — petrol MPVs remain rare in Germany.', de: 'Äußerst wertstabil, da Familien-Benziner ohne SUV-Format rar sind.', ru: 'Минимальное падение цены из-за дефицита бензиновых минивэнов.' }
        },
        watchoutExtra: {
          en: ['Confirm optional 7-seat 3rd row latches smoothly and lies completely flat.', 'Verify 15,000 km oil-change stamps instead of stretched LongLife intervals.'],
          de: ['Bei 7-Sitzer die dritte Sitzreihe auf leichtes Einrasten und ebenen Boden prüfen.', 'Kurze 15.000-km-Ölwechsel gegenüber langen LongLife-Intervallen bevorzugen.'],
          ru: ['На 7-местной версии проверьте лёгкость фиксации третьего ряда в ровный пол.', 'Предпочитайте историю замены масла каждые 15 тыс. км вместо LongLife.']
        }
      },
      'diesel-tdi': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Above Average', note: 'High-mileage highway Tourans hold up remarkably well mechanically.' },
            { source: 'ADAC Pannenstatistik', value: 'Very Reliable', note: 'Main roadside risks on older diesels are AdBlue/SCR sensors and 12V batteries.' },
            { source: 'WhatCar? Reliability', value: 'Strong Diesel MPV', note: 'Well-serviced 2.0 TDI models score well; occasional EGR/AdBlue repairs reported.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Über Durchschnitt', note: 'Langstrecken-Touran zeigen sich mechanisch selbst mit hoher Laufleistung sehr zäh.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr zuverlässig', note: 'Typische Pannenursachen im Alter: AdBlue/SCR-Sensoren und 12V-Batterie.' },
            { source: 'WhatCar? Zuverlässigkeit', value: 'Starker Diesel-Van', note: 'Gepflegte 2.0 TDI punkten; vereinzelt Meldungen zu AGR-Ventil und AdBlue-Sensoren.' }
          ],
          ru: [
            { source: 'TÜV Report', value: 'Выше среднего', note: 'Трассовые дизельные Touran отлично держатся на больших пробегах.' },
            { source: 'ADAC Pannenstatistik', value: 'Очень надёжный', note: 'Основные причины обращений: датчики AdBlue/SCR и аккумулятор 12В.' },
            { source: 'WhatCar? Надёжность', value: 'Крепкий дизель-вэн', note: 'Ухоженные 2.0 TDI показывают хороший результат; встречаются вопросы по EGR и AdBlue.' }
          ]
        },
        extendedChecks: {
          en: [
            'Check for any AdBlue warning countdowns or stored NOx/SCR sensor faults.',
            'Verify documented wet DSG oil service (every 60–80k km) and timing belt near 180–210k km.',
            'Listen at cold idle for dual-mass flywheel chatter and inspect coolant level.'
          ],
          de: [
            'Auf fehlende AdBlue-Restreichweiten- oder NOx/SCR-Fehlermeldungen prüfen.',
            'Nass-DSG-Ölwechsel (alle 60–80 Tkm) und Zahnriemen (180–210 Tkm) belegen lassen.',
            'Im Kaltlauf auf ZMS-Klappern achten und den Kühlmittelstand kontrollieren.'
          ],
          ru: [
            'Убедитесь в отсутствии предупреждений AdBlue и ошибок датчиков NOx/SCR.',
            'Проверьте чеки замены масла в мокром DSG (60–80 тыс. км) и ремня ГРМ (180–210 тыс. км).',
            'Послушайте двухмассовый маховик на холодную и проверьте уровень антифриза.'
          ]
        },
        savingsNote: {
          en: 'Lower fuel bills save €450–€700/yr at 20,000+ km/yr compared with petrol versions.',
          de: 'Ab 20.000 km/Jahr spart der niedrigere Dieselverbrauch rund 450–700 € pro Jahr.',
          ru: 'При пробеге от 20 тыс. км/год дизель экономит €450–700 ежегодно на топливе.'
        },
        market: {
          supplyDemand: { en: 'Largest selection on the market — many well-maintained company lease returns.', de: 'Größtes Angebot am Markt — viele gepflegte Leasing-Rückläufer.', ru: 'Самый широкий выбор — много ухоженных корпоративных машин.' },
          sweetSpot: { en: 'Comfortline 2.0 TDI (150) with LED, 3-zone climate, and towing hitch.', de: 'Comfortline 2.0 TDI (150) mit LED, 3-Zonen-Klima und Anhängerkupplung.', ru: 'Comfortline 2.0 TDI (150) с LED, 3-зонным климатом и фаркопом.' },
          outlook3to5yr: { en: 'Euro 6d EA288 evo models command strong long-term resale premiums.', de: 'Euro-6d-EA288-evo-Modelle sichern langfristig besonders hohe Restwerte.', ru: 'Версии Euro 6d EA288 evo сохраняют лучшую ликвидность на годы вперёд.' }
        },
        watchoutExtra: {
          en: ['Inspect removable or swiveling factory tow hitch for play and clean 13-pin socket.', 'Check panoramic roof drains and rear brake disc edges on lightly loaded examples.'],
          de: ['Bei schwenkbarer Anhängerkupplung Mechanik und 13-polige Steckdose testen.', 'Panoramadach-Abläufe und hintere Bremsscheiben auf Rostspuren prüfen.'],
          ru: ['Проверьте люфт и розетку 13-pin на выдвижном фаркопе (если установлен).', 'Осмотрите дренаж панорамной крыши и кромки задних тормозных дисков.']
        }
      }
    },

    trimsData: {
      trims: [
        {
          id: 'trendline',
          tierClass: 'tier-1',
          tier: { en: 'Entry', de: 'Basis', ru: 'База' },
          name: 'Trendline',
          delta: { en: 'Base MSRP', de: 'Basispreis', ru: 'База' },
          isSweetSpot: false,
          summary: {
            en: 'Practical base model with all 3 individual ISOFIX rear seats and Front Assist, but sparse visual and comfort kit.',
            de: 'Praktische Basis mit 3 Einzelsitzen samt ISOFIX und Front Assist, aber spartanischem Komfort.',
            ru: 'Практичная база с 3 раздельными креслами и ISOFIX, но скромным оснащением.'
          },
          highlights: {
            en: ['Steel wheels & halogen lights', 'Manual A/C & basic audio', '3× ISOFIX & Front Assist'],
            de: ['Stahlfelgen & Halogenlicht', 'Manuelle Klima & Basisradio', '3× ISOFIX & Front Assist'],
            ru: ['Штампованные диски и галоген', 'Кондиционер и базовое радио', '3× ISOFIX и Front Assist']
          }
        },
        {
          id: 'comfortline',
          tierClass: 'tier-2',
          tier: { en: 'Sweet Spot', de: 'Empfehlung', ru: 'Оптимум' },
          name: 'Comfortline',
          delta: { en: '+€2,450', de: '+2.450 €', ru: '+€2 450' },
          isSweetSpot: true,
          summary: {
            en: 'Best used-market value: adds comfort seats, roof rails, folding tray tables, rear tints, and smarter storage.',
            de: 'Bester Gebraucht-Tipp: Komfortsitze, Dachreling, Klapptische und bessere Ablagen zum fairen Aufpreis.',
            ru: 'Лучший выбор на вторичке: удобные кресла, рейлинги, столики и продуманные ниши.'
          },
          highlights: {
            en: ['16" alloys & black roof rails', 'Comfort seats & tray tables', 'Best used price/spec balance'],
            de: ['16"-Alus & Dachreling', 'Komfortsitze & Klapptische', 'Top Preis-Leistungs-Verhältnis'],
            ru: ['Диски 16" и рейлинги', 'Комфортные кресла и столики', 'Лучший баланс цены и опций']
          }
        },
        {
          id: 'highline',
          tierClass: 'tier-3',
          tier: { en: 'Upper Spec', de: 'Top-Linie', ru: 'Верхняя линия' },
          name: 'Highline',
          delta: { en: '+€5,100', de: '+5.100 €', ru: '+€5 100' },
          isSweetSpot: false,
          summary: {
            en: 'Upscale family spec with chrome window trim, silver roof rails, 3-zone climate, ambient lighting, and ArtVelours seats.',
            de: 'Edle Familien-Linie mit Chrompaketen, silberner Reling, 3-Zonen-Klima, Ambiente und ArtVelours-Sitzen.',
            ru: 'Богатая комплектация с хромом, серебристыми рейлингами, 3-зонным климатом и ArtVelours.'
          },
          highlights: {
            en: ['17" alloys & silver roof rails', '3-zone climate & ambient light', 'ArtVelours / Alcantara trim'],
            de: ['17"-Alus & silberne Reling', '3-Zonen-Klima & Ambiente', 'ArtVelours / Alcantara'],
            ru: ['Диски 17" и серебристые рейлинги', '3-зонный климат и подсветка', 'Обивка ArtVelours / Alcantara']
          }
        },
        {
          id: 'r-line',
          tierClass: 'tier-4',
          tier: { en: 'Sport Trim', de: 'Sport-Linie', ru: 'Спорт-линия' },
          name: 'R-Line',
          delta: { en: '+€6,800', de: '+6.800 €', ru: '+€6 800' },
          isSweetSpot: false,
          summary: {
            en: 'Adds aggressive bumpers, 17–18" alloys, black headliner, and firmer sport suspension at a higher used price.',
            de: 'Sportliche Stoßfänger, 17–18"-Felgen, schwarzer Himmel und strafferes Fahrwerk zum spürbaren Aufpreis.',
            ru: 'Агрессивные бамперы, диски 17–18", чёрный потолок и более жёсткая подвеска.'
          },
          highlights: {
            en: ['R-Line body kit & badges', 'Firmer sport suspension', '17–18" alloys & black liner'],
            de: ['R-Line-Optikpaket', 'Strafferes Sportfahrwerk', '17–18"-Alus & schwarzer Himmel'],
            ru: ['Обвес R-Line', 'Более жёсткая подвеска', 'Диски 17–18" и чёрный потолок']
          }
        }
      ],
      matrix: [
        { feature: { en: '3 Individual 2nd-Row Seats (ISOFIX)', de: '3 Einzelsitze Reihe 2 (ISOFIX)', ru: '3 раздельных кресла (ISOFIX)' }, vals: ['std', 'std', 'std', 'std'] },
        { feature: { en: 'Optional 7-Seat 3rd Row', de: 'Optionale 3. Sitzreihe (7-Sitzer)', ru: 'Опциональный 3-й ряд (7 мест)' }, vals: ['opt', 'opt', 'opt', 'opt'] },
        { feature: { en: '3-Zone Climatronic A/C', de: '3-Zonen-Climatronic', ru: '3-зонный климат-контроль' }, vals: ['opt', 'opt', 'std', 'std'] },
        { feature: { en: 'Full LED Headlights', de: 'Voll-LED-Scheinwerfer', ru: 'Полностью LED-фары' }, vals: ['no', 'opt', 'std', 'std'] },
        { feature: { en: 'Silver Roof Rails & Chrome Trim', de: 'Silberne Dachreling & Chrom', ru: 'Серебристые рейлинги и хром' }, vals: ['no', 'no', 'std', 'opt'] },
        { feature: { en: 'ACC Adaptive Cruise Control', de: 'ACC Abstandstempomat', ru: 'Адаптивный круиз ACC' }, vals: ['opt', 'opt', 'std', 'std'] },
        { feature: { en: 'Rear Folding Tray Tables', de: 'Klapptische an Vordersitzen', ru: 'Откидные столики сзади' }, vals: ['no', 'std', 'std', 'std'] },
        { feature: { en: 'Electric Tailgate (Easy Open)', de: 'Elektrische Heckklappe', ru: 'Электропривод крышки багажника' }, vals: ['no', 'opt', 'opt', 'opt'] },
        { feature: { en: 'R-Line Styling & Sport Chassis', de: 'R-Line-Optik & Sportfahrwerk', ru: 'Обвес R-Line и спортподвеска' }, vals: ['no', 'no', 'no', 'std'] }
      ],
      interiorNotes: {
        en: [
          'The Touran 5T keeps real rotary climate knobs even on late 2021–2026 models, making it much easier to use while driving than the Golf VIII.',
          'Look for the optional ergoActive driver seat with extendable thigh support and massage for long family drives.'
        ],
        de: [
          'Selbst späte Modelljahre (2021–2026) behalten echte Klima-Drehregler — im Alltag deutlich angenehmer als reine Touch-Leisten.',
          'Der optionale ergoActive-Fahrersitz mit ausziehbarer Schenkelauflage ist für lange Familienetappen sehr empfehlenswert.'
        ],
        ru: [
          'Даже свежие машины (2021–2026) сохраняют физические крутилки климата — гораздо удобнее сенсорных панелей.',
          'Опциональное кресло ergoActive с выдвижной подушкой очень удобно в дальних поездках.'
        ]
      },
      cabinByPowertrain: {
        diesel: {
          en: 'Low cruising RPM with wet 7-DSG keeps the 2.0 TDI calm on the Autobahn; slightly more clatter when cold.',
          de: 'Niedrige Drehzahlen mit 7-DSG halten den 2.0 TDI auf der Autobahn ruhig; im Kaltlauf etwas kerniger.',
          ru: 'Низкие обороты с 7-DSG делают 2.0 TDI тихим на трассе; на холодную дизель чуть громче.'
        },
        petrol: {
          en: 'Noticeably quieter at urban idle and school-run speeds than the TDI versions.',
          de: 'Im Stadtverkehr und Leerlauf spürbar ruhiger und vibrationsärmer als die Diesel.',
          ru: 'В городе и на холостых заметно тише и мягче дизельных модификаций.'
        }
      },
      faceliftUpgrades: {
        en: [
          'No sheet-metal facelift, but 2018–2019 introduced WLTP engines (1.0 TSI 115, 1.5 TSI 150) and cleaner Euro 6d emissions.',
          '2020–2021 Modellpflege brought the flat VW emblem, EA288 evo twin-dosing diesels (122/150 HP), and updated MIB3 infotainment.',
          '2022–2026 updates added IQ.Drive Travel Assist, improved Digital Cockpit options, and a re-tested 5-star Euro NCAP score.'
        ],
        de: [
          'Kein klassisches Blech-Facelift, aber 2018–2019 brachten WLTP-Motoren (1.0 TSI 115, 1.5 TSI 150) mit besserer Abgasnorm.',
          'Die Modellpflege 2020–2021 brachte das flache VW-Logo, EA288-evo-Diesel (122/150 PS) und MIB3-Infotainment.',
          'Ab 2022 folgten IQ.Drive Travel Assist, digitale Cockpit-Optionen und die erneut bestätigten 5 Euro-NCAP-Sterne.'
        ],
        ru: [
          'Внешнего рестайлинга кузова не было, но в 2018–2019 появились моторы WLTP (1.0 TSI 115, 1.5 TSI 150).',
          'Обновление 2020–2021 принесло плоскую эмблему VW, дизели EA288 evo (122/150 л.с.) и мультимедиа MIB3.',
          'С 2022 года добавились IQ.Drive Travel Assist, обновлённая цифровая приборка и повторный рейтинг 5 звёзд Euro NCAP.'
        ]
      }
    }
  }
});
