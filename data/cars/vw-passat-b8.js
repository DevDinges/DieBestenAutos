// AutoDuel Vehicle Data — VW Passat B8 (2014–2023)
// Variant-focused European lineup (14 engines, pre-FL + FL). Transverse MQB platform.
registerAutoDuelVehicle({
  roster: {
    id: 'vw-passat-b8',
    number: '36',
    carType: 'sedan',
    gridOrder: 36,
    gridLabel: 'VW Passat B8',
    yearMake: '2014–2023 VW',
    shortTitle: 'PASSAT B8',
    fullName: '2014–2023 VW Passat B8 Variant',
    rarityClass: 'rarity-epic',
    rarityLabel: { en: 'BUSINESS BENCHMARK', de: 'BUSINESS-REFERENZ', ru: 'БИЗНЕС-ЭТАЛОН' },
    drivetrain: 'FWD',
    image: 'assets/vw-passat-b8.webp',
    defaultEngineId: '2.0-tdi-evo-150',
    productionSite: {
      country: 'DE',
      en: 'Germany (Emden)',
      de: 'Deutschland (Emden)',
      ru: 'Германия (Эмден)'
    },

    sharedSpecs: {
      rustProtection: '@rustVeryGood',
      suspensionWear: '@suspMultiLink',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecMod',
      rideTuning: {
        en: 'Composed MQB Comfort (DCC Adaptive Opt.)',
        de: 'Souveräner MQB-Komfort (DCC optional)',
        ru: 'Собранный комфорт MQB (опц. DCC)'
      },
      highwayNoise: {
        en: '~66 dB · Quiet Autobahn Cruiser',
        de: '~66 dB · Ruhiger Autobahngleiter',
        ru: '~66 дБ · Тихий автобанный крейсер'
      },
      cabinMaterials: {
        en: 'Soft-Touch Dash · Durable Business Trim',
        de: 'Soft-Touch-Cockpit · Robuste Business-Oberflächen',
        ru: 'Мягкий пластик · Износостойкая отделка Business'
      },
      controls: {
        en: 'Physical Climate Knobs (pre-FL) / Touch (2020+)',
        de: 'Klima-Drehregler (VFL) / Touch-Leisten (ab 2020)',
        ru: 'Крутилки климата (дорест.) / Сенсор (с 2020)'
      },
      turningCircle: '11.7 m',
      visibility: {
        en: 'Clear Front · Long 4.77m Estate Body',
        de: 'Gute Frontsicht · Langer 4,77-m-Kombi',
        ru: 'Хороший обзор вперёд · Длинный кузов 4,77 м'
      },
      euroNcap: '★★★★★ (2014)',
      safetyTech: {
        en: '✓ ESP · ✓ 7 Airbags · ✓ Front Assist AEB',
        de: '✓ ESP · ✓ 7 Airbags · ✓ Front Assist Notbrems',
        ru: '✓ ESP · ✓ 7 подушек · ✓ Front Assist (AEB)'
      },
      rearRoom: {
        en: 'Very Generous Adult Legroom',
        de: 'Sehr großzügige Beinfreiheit im Fond',
        ru: 'Очень просторный запас для ног сзади'
      },
      isofixEntry: {
        en: '✓ 2× ISOFIX · Wide Rear Door Opening',
        de: '✓ 2× ISOFIX · Große hintere Türöffnung',
        ru: '✓ 2× ISOFIX · Широкий задний проём'
      },
      bootVolume: '650 L / 1,780 L',
      seatUtility: {
        en: '40/20/40 Split + Boot Release Levers',
        de: '40/20/40 + Fernentriegelung im Kofferraum',
        ru: '40/20/40 + рычаги складывания в багажнике'
      },
      payloadRoof: '600 kg · 100 kg Roof',
      driveline: 'FWD · Open Diff',
      chassisFeel: {
        en: 'Plant-Stable & Predictable Autobahn Balance',
        de: 'Souverän, ruhig & spurtreu auf der Autobahn',
        ru: 'Уверенный, стабильный и понятный на трассе'
      },
      tractionDiff: {
        en: 'FWD · XDS+ Electronic Diff',
        de: 'FWD · XDS+ Quersperre',
        ru: 'FWD · Электронная имитация XDS+'
      },
      braking1000: '~35.0 m',
      brakeSetup: '@discs4',
      valueRetention: '@retHigh',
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
          note: { en: 'Crisp, durable manual gearbox with low upkeep costs and no mechatronics risk.', de: 'Präzises, langlebiges Schaltgetriebe mit niedrigen Kosten und ohne Mechatronik-Risiko.', ru: 'Чёткая и надёжная механика с дешёвым обслуживанием и без риска мехатроника.' }
        },
        clutchDmf: '@clutchDmf',
        driveline: '@driveFwd'
      },
      buildQualityRust: { rustProtection: '@rustGalvanized12y', suspensionWear: '@suspMultiLink' },
      electronicsReliability: { starterAlternator: '@starterStandard12v', electronicsRisk: '@elecSimpleEps' },
      rideNoiseComfort: {
        rideTuning: {
          specs: [{ k: 'damperSetup', v: { en: 'McPherson Front / Multi-Link Rear (DCC Opt.)', de: 'McPherson vorn / Mehrlenker-HA (DCC optional)', ru: 'McPherson спереди / Многорычажка сзади (опц. DCC)' } }],
          note: { en: 'Composed motorway stability; optional adaptive DCC dampers noticeably soften rough town roads.', de: 'Ruhige Autobahnlage; optionale DCC-Dämpfer filtern schlechte Stadtstraßen spürbar weicher.', ru: 'Уверенная трассовая стабильность; опциональные амортизаторы DCC заметно мягче в городе.' }
        },
        highwayNoise: {
          specs: [{ k: 'cabinNoise130', v: { en: '~66 dB(A) at 130 km/h', de: '~66 dB(A) bei 130 km/h', ru: '~66 дБ(А) при 130 км/ч' } }],
          note: { en: 'Acoustic laminated glass options make the Passat B8 one of the quietest mid-size estates.', de: 'Mit optionaler Akustikverglasung einer der leisesten Mittelklasse-Kombis.', ru: 'С опциональным акустическим остеклением один из самых тихих универсалов класса.' }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [{ k: 'dashTrim', v: { en: 'Soft-Touch Upper Dash · Brushed Aluminum / Wood Trim', de: 'Soft-Touch-Cockpit · Dekor in Alu oder Holz', ru: 'Мягкая панель · Декор алюминий или дерево' } }],
          note: { en: 'Solid assembly resists rattles well past 200,000 km on fleet-maintained examples.', de: 'Solide Verarbeitung bleibt auch über 200.000 km angenehm klapperfrei.', ru: 'Качественная сборка хорошо держится без скрипов даже после 200 000 км.' }
        },
        controls: {
          specs: [{ k: 'climateUi', v: { en: 'Physical Dials (2014–2019) / Touch Sliders (2020+)', de: 'Echte Drehregler (2014–2019) / Touch-Leisten (ab 2020)', ru: 'Физические крутилки (2014–2019) / Сенсор (с 2020)' } }],
          note: { en: 'Early facelifts retained rotary climate knobs; later MIB3 updates shifted to unlit touch sliders.', de: 'Frühe Modelle bieten echte Drehregler; späte MIB3-Facelifts nutzen unbeleuchtete Touch-Sliders.', ru: 'Ранние машины удобнее благодаря физическим крутилкам; поздний MIB3 получил сенсорные ползунки.' }
        }
      },
      visibilityManeuverability: {
        turningCircle: { specs: [{ k: 'turningDiam', v: '11.7 m' }, { k: 'bodyDimensions', v: '4,773 × 1,832 mm' }], note: { en: 'Long wheelbase gives highway poise but needs room in tight multi-storey garages.', de: 'Der lange Radstand sorgt für Ruhe auf der Autobahn, verlangt aber Raum in engen Parkhäusern.', ru: 'Длинная база даёт комфорт на трассе, но требует места на тесных парковках.' } },
        visibility: { specs: [{ k: 'sightlines', v: { en: 'Clear Front View · Long Variant Rear Overhang', de: 'Klare Frontsicht · Langer Variant-Überhang hinten', ru: 'Хороший обзор вперёд · Длинный задний свес' } }], note: { en: 'Park Assist sensors or rear camera are very helpful on the 4.77 m estate.', de: 'Parksensoren oder Rückfahrkamera sind beim 4,77 m langen Variant sehr empfehlenswert.', ru: 'Парктроники и камера заднего вида крайне полезны для 4,77-метрового универсала.' } }
      },
      safetyProtection: {
        euroNcap: { specs: [{ k: 'ncapOverall', v: '★★★★★ (2014)' }, { k: 'airbagsCount', v: { en: '7 Airbags (incl. Driver Knee)', de: '7 Airbags (inkl. Knie-Airbag)', ru: '7 подушек (вкл. коленную)' } }], note: { en: 'High passive safety standard; strong crash structure with full curtain airbag coverage.', de: 'Sehr hohes passives Sicherheitsniveau mit durchgängigen Kopfairbags.', ru: 'Высокий уровень пассивной безопасности с полным набором шторок.' } },
        safetyTech: { specs: [{ k: 'activeAssists', v: { en: '✓ ESP · ✓ Front Assist AEB · Travel Assist (FL)', de: '✓ ESP · ✓ Front Assist · Travel Assist (FL)', ru: '✓ ESP · ✓ Front Assist · Travel Assist (рест.)' } }], note: { en: 'Verify radar and windshield camera calibration after glass replacement or bumper repair.', de: 'Nach Scheibentausch oder Stoßfänger-Reparatur Frontkamera und Radar auf Kalibrierung prüfen.', ru: 'После замены стекла или ремонта бампера проверяйте калибровку камеры и радара.' } }
      },
      passengerSpaceErgonomics: {
        rearRoom: { specs: [{ k: 'wheelbase', v: '2,786 mm' }], note: { en: 'Class-leading rear legroom easily accommodates 1.90 m adults behind tall front occupants.', de: 'Klassenbeste Beinfreiheit im Fond — selbst 1,90-m-Erwachsene sitzen hinten bequem.', ru: 'Лидерский запас места для ног сзади даже для взрослых ростом 1,90 м.' } },
        isofixEntry: { specs: [{ k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · Wide Rear Doors', de: '✓ 2× ISOFIX · Große hintere Türöffnung', ru: '✓ 2× ISOFIX · Широкий проём дверей' } }], note: { en: 'Rear-facing child seats fit without crowding the front passenger.', de: 'Reboarder passen problemlos, ohne den Beifahrersitz stark vorzuschieben.', ru: 'Крупные детские кресла встают без стеснения переднего пассажира.' } }
      },
      interiorBootSpace: {
        bootVolume: { specs: [{ k: 'bootUpDown', v: '650 L / 1,780 L' }], note: { en: 'Cavernous square luggage bay with low sill and underfloor divider options.', de: 'Riesiger, quaderförmiger Kofferraum mit niedriger Ladekante und variablem Boden.', ru: 'Огромный правильный багажник с низким порогом и двойным полом.' } },
        seatUtility: { specs: [{ k: 'foldingMech', v: { en: '40/20/40 Split + Remote Boot Levers', de: '40/20/40 + Fernentriegelung im Kofferraum', ru: '40/20/40 + рычаги складывания из багажника' } }], note: { en: 'Long loads slide through the center ski hatch while keeping two rear seats free.', de: 'Durchladeklappe nimmt Ski oder lange Kartons bei zwei besetzten Fondsitzen auf.', ru: 'Длинномеры удобно возить через центральную секцию, сохраняя два задних места.' } }
      },
      payloadTowing: {
        payloadRoof: { specs: [{ k: 'maxPayload', v: '600 kg' }, { k: 'roofLoad', v: '100 kg' }], note: { en: 'Generous payload and full 100 kg roof-box allowance for family holidays.', de: 'Großzügige Zuladung und volle 100 kg Dachlast für Urlaubs- und Freizeitgepäck.', ru: 'Высокая грузоподъёмность и честные 100 кг на крышу для автобокса.' } },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: { specs: [{ k: 'kerbWeight', v: '1,510 kg' }], note: { en: 'Composure-first MQB balance; light steering in town that firms cleanly at speed.', de: 'Komfortbetonte MQB-Abstimmung; handlich in der Stadt, ruhig bei hohem Tempo.', ru: 'Собранный баланс MQB; лёгкий руль в городе и уверенная фиксация на трассе.' } },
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
        passatSpaceKing: {
          en: 'You haul family luggage or work gear: The 650 L / 1,780 L Variant boot and huge rear legroom set the mid-size benchmark.',
          de: 'Du brauchst maximalen Platz für Familie oder Beruf: 650–1.780 L Kofferraum und riesige Beinfreiheit setzen den Maßstab.',
          ru: 'Нужен максимум пространства для семьи и работы: багажник 650–1 780 л и просторный задний ряд задают эталон класса.'
        },
        passatAutobahnCalm: {
          en: 'You cover long motorway miles: Quiet acoustics, composed suspension, and 1,000+ km diesel range keep fatigue low.',
          de: 'Du fährst viele Autobahn-Kilometer: Leise Akustik, ruhiges Fahrwerk und 1.000+ km Reichweite schonen auf Langstrecken.',
          ru: 'Ты много ездишь по трассе: тихий салон, собранная подвеска и запас хода свыше 1 000 км снижают усталость.'
        },
        passatTowingReady: {
          en: 'You tow caravans or bike racks: 1,500–2,200 kg braked tow rating and 100 kg roof load handle heavy trips effortlessly.',
          de: 'Du ziehst Anhänger oder nutzt Dachboxen: 1.500–2.200 kg Anhängelast und 100 kg Dachlast bieten echte Reserven.',
          ru: 'Ты возишь прицеп или автобокс: буксировка 1 500–2 200 кг и 100 кг на крыше дают отличный запас.'
        },
        passatCitySize: {
          en: 'You squeeze into narrow city garages daily: The 4.77 m length and 11.7 m turning circle demand patient parking.',
          de: 'Du parkst täglich in engen Innenstadt-Garagen: 4,77 m Länge und 11,7 m Wendekreis erfordern Rangier-Platz.',
          ru: 'Ты часто паркуешься в тесных дворах: длина 4,77 м и разворот 11,7 м требуют свободного места.'
        },
        passatDsgWatch: {
          en: 'You dislike dual-clutch upkeep: Dry DQ200 boxes dislike stop-start traffic, and wet DSG units need fluid changes.',
          de: 'Du willst keinerlei Getriebe-Aufwand: Trockene DQ200 mögen keinen Stau, nasse DSG brauchen regelmäßige Ölwechsel.',
          ru: 'Тебе не нужны заботы о роботе: сухой DQ200 не любит пробки, а мокрый DSG требует замены масла.'
        },
        passatDieselShort: {
          en: 'You only drive short 5–10 km urban hops: Modern TDI engines clog DPF/EGR and twin-dosing SCR hardware quickly.',
          de: 'Du fährst meist kurze Strecken (5–10 km): Moderne TDI-Motoren setzen DPF, AGR und AdBlue-Systeme rasch zu.',
          ru: 'Ты ездишь короткими поездками по 5–10 км: современные дизели быстро забивают DPF, EGR и систему AdBlue.'
        },
        passatFleetHistory: {
          en: 'You skip service-record checks: Former company cars rack up high mileage fast — prioritize documented maintenance over age.',
          de: 'Du prüfst keine Wartungshistorie: Viele Ex-Dienstwagen tragen hohe Laufleistungen — Belege zählen mehr als das Baujahr.',
          ru: 'Не любишь проверять историю ТО: многие корпоративные машины имеют большой пробег — важны подтверждённые сервисы.'
        },
        passatGteBoot: {
          en: 'You need the full 650 L Variant floor: The GTE battery trims boot volume to 483 L and raises the load deck.',
          de: 'Du brauchst den vollen 650-L-Laderaum: Beim GTE reduziert der Akku das Volumen auf 483 L mit erhöhtem Boden.',
          ru: 'Нужен полный объём багажника 650 л: батарея GTE уменьшает его до 483 л и приподнимает пол.'
        },
        passatHighTaxFast: {
          en: 'You prioritize rock-bottom running costs: 240–280 HP flagship models carry higher insurance, tyre, brake, and fuel bills.',
          de: 'Du suchst minimale Fixkosten: Topmodelle mit 240–280 PS kosten spürbar mehr bei Versicherung, Bremsen und Verbrauch.',
          ru: 'Ты ищешь минимальные расходы: версии на 240–280 л.с. заметно дороже по страховке, шинам, тормозам и топливу.'
        }
      }
    },

    buyerFitGroups: {
      'petrol-tsi': {
        summary: {
          en: 'Quiet, flexible everyday estate for mixed city and regional driving without diesel emissions-system complexity.',
          de: 'Ruhiger, flexibler Alltags-Kombi für Stadt und Umland ohne komplexe Diesel-Abgasnachbehandlung.',
          ru: 'Тихий и универсальный автомобиль для города и трассы без сложной дизельной экологии.'
        },
        ideal: ['passatSpaceKing', 'globalPetrolCityZones', 'passatAutobahnCalm'],
        skip: ['passatCitySize', 'passatDsgWatch', 'passatFleetHistory']
      },
      'diesel-tdi': {
        summary: {
          en: 'Germany’s benchmark long-distance estate: immense cruising range, effortless torque, and strong fleet-backed parts supply.',
          de: 'Deutschlands Referenz-Langstreckenkombi: riesige Reichweite, souveränes Drehmoment und optimale Teileversorgung.',
          ru: 'Эталонный универсал для дальних поездок: огромный запас хода, уверенная тяга и доступные запчасти.'
        },
        ideal: ['passatSpaceKing', 'passatAutobahnCalm', 'passatTowingReady'],
        skip: ['passatDieselShort', 'passatCitySize', 'passatDsgWatch']
      },
      'phev-gte': {
        summary: {
          en: 'Smart company-car and commuter estate when you can charge daily at home or work for silent 35–50 km electric runs.',
          de: 'Cleverer Pendler- und Dienstwagen-Kombi, wenn du täglich laden kannst — 35–50 km lautlos elektrisch im Alltag.',
          ru: 'Выгодный вариант для города и пригорода при наличии домашней зарядки: 35–50 км тихо на электротяге.'
        },
        ideal: ['passatSpaceKing', 'globalPetrolCityZones', 'passatAutobahnCalm'],
        skip: ['passatGteBoot', 'passatCitySize', 'passatDsgWatch']
      },
      'awd-flagship': {
        summary: {
          en: 'All-weather Autobahn express with strong overtaking reserves and Haldex 4Motion traction for winter or heavy trailers.',
          de: 'Allwetter-Autobahnexpress mit starken Reserven und Haldex-Allrad für Winterbetrieb oder schwere Anhänger.',
          ru: 'Всепогодный экспресс с высоким запасом мощности и полным приводом 4Motion для зимы и тяжёлых прицепов.'
        },
        ideal: ['passatSpaceKing', 'passatAutobahnCalm', 'passatTowingReady'],
        skip: ['passatHighTaxFast', 'passatCitySize', 'passatFleetHistory']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Galvanized MQB Body — Watch Rear Subframe Surface Rust & Suspension Bushes',
          strengths: ['Strong zinc galvanization resists outer panel corrosion across harsh European winters.'],
          watchouts: ['High-mileage fleet cars often show worn front wishbone rear bushes, leaking dampers, and rear brake disc rust edges.'],
          beforeYouBuy: ['Inspect rear subframe edges, brake dust shields, and front control-arm bushes on a lift.']
        },
        de: {
          headline: 'Verzinkte MQB-Karosserie — Hinterachsträger & Querlenker prüfen',
          strengths: ['Sehr guter Korrosionsschutz an den Außenblechen selbst nach vielen Wintern.'],
          watchouts: ['Vielfahrer-Exemplare zeigen häufig verschlissene Querlenkerlager, undichte Dämpfer und rostige Bremsscheiben hinten.'],
          beforeYouBuy: ['Hinterachsträger, Bremsankerbleche und vordere Querlenkerlager auf der Bühne kontrollieren.']
        },
        ru: {
          headline: 'Оцинкованный кузов MQB — проверьте подрамник и сайлентблоки',
          strengths: ['Качественная оцинковка наружных панелей отлично переносит зимние реагенты.'],
          watchouts: ['На машинах с большим пробегом часто устают задние сайлентблоки рычагов, амортизаторы и кромки задних тормозных дисков.'],
          beforeYouBuy: ['Осмотрите задний подрамник, щитки тормозов и передние рычаги на подъёмнике.']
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
              note: { en: 'Fast shifts and low fuel loss, but stop-and-go city heat accelerates clutch pack and mechatronics wear.', de: 'Schnelle Wechsel und wenig Reibungsverlust, aber Stop-and-Go-Stau belastet Kupplung und Mechatronik.', ru: 'Быстрый и экономичный, но пробки ускоряют износ сцеплений и блока мехатроника.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 6.4, badges: { en: ['Fast DQ200 DSG', 'Watch Urban Wear'], de: ['Schnelles DQ200 DSG', 'Stau-Verschleiß prüfen'], ru: ['Быстрый DQ200 DSG', 'Износ в пробках'] } }
        },
        dossier: {
          en: {
            headline: 'DQ200 7-Speed Dry DSG — Quick Shifts, Sensitive to Heavy Traffic',
            strengths: ['Crisp upshifts and minimal drag keep fuel consumption close to the manual.'],
            watchouts: ['Dry clutch judder in 1st/2nd gear and hydraulic accumulator leaks in the mechatronics unit.'],
            beforeYouBuy: ['Creep slowly uphill in 2nd gear and feel for shudder, hesitation, or gear-indicator warnings.']
          },
          de: {
            headline: 'DQ200 7-Gang Trocken-DSG — Schnell, aber empfindlich im Stau',
            strengths: ['Flinke Gangwechsel und kaum Mehrverbrauch gegenüber dem Handschalter.'],
            watchouts: ['Rupfende Trockenkupplung beim Anfahren und Druckspeicher-Probleme in der Mechatronik.'],
            beforeYouBuy: ['Warmgefahren langsam bergauf im 2. Gang anfahren und auf Ruckeln oder Warnmeldungen achten.']
          },
          ru: {
            headline: 'DQ200 7-ст. сухой DSG — быстрый, но чувствителен к пробкам',
            strengths: ['Шустрые переключения и минимальный рост расхода топлива.'],
            watchouts: ['Вибрации сухого сцепления на 1–2 передаче и течи/ошибки гидроаккумулятора мехатроника.'],
            beforeYouBuy: ['На прогретой машине плавно ускорьтесь на 2-й передаче в горку — не должно быть дрожи и рывков.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '80,000–120,000 km', de: '80.000–120.000 km', ru: '80–120 тыс. км' },
              action: { en: 'Preventive DQ200 gearbox oil & mechatronics inspection', de: 'Vorbeugender DQ200-Getriebeöl- & Mechatronik-Check', ru: 'Профилактика масла и осмотр мехатроника DQ200' },
              cost: '€180–€290'
            }
          ],
          critical: [
            {
              when: { en: '110,000–170,000 km', de: '110.000–170.000 km', ru: '110–170 тыс. км' },
              action: { en: 'Dry dual-clutch pack or mechatronics repair', de: 'Trockenkupplungssatz oder Mechatronik-Instandsetzung', ru: 'Замена сцепления или ремонт мехатроника' },
              cost: '€1,100–€1,900',
              risk: { en: 'Loss of odd/even gears or limp mode', de: 'Ausfall einzelner Gänge oder Notlauf', ru: 'Пропадание передач или аварийный режим' },
              damage: '€1,800–€2,600'
            }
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
                { k: 'gearsStages', v: { en: '6 Forward + Reverse (380 Nm Rated)', de: '6 Vorwärts + Rückwärts (bis 380 Nm)', ru: '6 вперёд + задняя (до 380 Н·м)' } },
                { k: 'fluidService', v: { en: 'DSG Fluid + Filter (60,000 km Strict)', de: 'DSG-Öl + Filter (streng alle 60.000 km)', ru: 'Масло DSG + фильтр (строго 60 000 км)' } }
              ],
              note: { en: 'Robust oil-bathed dual-clutch gearbox; timely 60k km fluid changes keep it lasting past 250k km.', de: 'Robuste ölbad-gekühlte Doppelkupplung; pünktliche 60-Tkm-Ölwechsel sichern hohe Laufleistungen.', ru: 'Выносливый мокрый робот; замена масла каждые 60 тыс. км продлевает ресурс за 250 тыс. км.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Proven DQ250 Wet DSG', '60k km Oil Interval'], de: ['Robustes DQ250 Nass-DSG', '60-Tkm-Ölwechsel'], ru: ['Надёжный DQ250 DSG', 'Масло раз в 60 ткм'] } }
        },
        dossier: {
          en: {
            headline: 'DQ250 6-Speed Wet DSG — Proven High-Torque Workhorse',
            strengths: ['Oil-cooled clutches handle city traffic and high diesel torque far better than dry DQ200.'],
            watchouts: ['Dual-mass flywheel rattle at cold idle and harsh shifts if 60,000 km fluid changes were skipped.'],
            beforeYouBuy: ['Verify stamped 60,000 km DSG oil changes and listen for metallic idle clatter from the flywheel.']
          },
          de: {
            headline: 'DQ250 6-Gang Nass-DSG — Bewährter Langstrecken-Dauerläufer',
            strengths: ['Ölbad-Kupplungen verkraften Stau und hohes Diesel-Drehmoment deutlich besser als das trockene DQ200.'],
            watchouts: ['Rasselndes Zweimassenschwungrad im Kaltlauf und harte Schaltstöße bei überzogenem Ölwechsel.'],
            beforeYouBuy: ['60.000-km-DSG-Ölwechsel im Serviceheft prüfen und im Leerlauf auf ZMS-Klappern achten.']
          },
          ru: {
            headline: 'DQ250 6-ст. мокрый DSG — проверенный рабочий агрегат',
            strengths: ['Мокрые сцепления спокойно переваривают пробки и высокий крутящий момент дизелей.'],
            watchouts: ['Стук двухмассового маховика на холодную и толчки при пропуске замены масла на 60 000 км.'],
            beforeYouBuy: ['Проверьте отметки о замене масла DSG каждые 60 000 км и послушайте маховик на холостом ходу.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
              action: { en: 'DQ250 wet DSG fluid & filter change', de: 'DQ250-DSG-Öl- & Filterwechsel', ru: 'Замена масла и фильтра DQ250 DSG' },
              cost: '€290–€420'
            }
          ],
          critical: [
            {
              when: { en: '150,000–210,000 km', de: '150.000–210.000 km', ru: '150–210 тыс. км' },
              action: { en: 'Dual-mass flywheel (DMF) replacement', de: 'Zweimassenschwungrad (ZMS) ersetzen', ru: 'Замена двухмассового маховика (ДММ)' },
              cost: '€850–€1,250',
              risk: { en: 'Vibration and gearbox input bearing stress', de: 'Vibrationen und Belastung der Getriebelager', ru: 'Вибрации и износ подшипников коробки' },
              damage: '€1,500–€2,400'
            }
          ]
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
                { k: 'fluidService', v: { en: 'DSG Fluid (Factory 120k / Advised 60–80k km)', de: 'DSG-Öl (Werk 120 Tkm / empf. 60–80 Tkm)', ru: 'Масло DSG (рек. 60–80 тыс. км)' } }
              ],
              note: { en: 'Tall 7th gear cuts Autobahn rpm and noise; preventive fluid changes protect the mechatronics sensors.', de: 'Langer 7. Gang senkt Drehzahl und Lärm; frühere Ölwechsel schützen die Mechatronik-Sensoren.', ru: 'Длинная 7-я передача снижает обороты на трассе; ранняя замена масла бережёт датчики мехатроника.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.3, badges: { en: ['Smooth DQ381 7-DSG', 'Low Autobahn RPM'], de: ['Feines DQ381 7-DSG', 'Niedrige Drehzahl'], ru: ['Плавный DQ381 7-DSG', 'Тихая трасса'] } }
        },
        dossier: {
          en: {
            headline: 'DQ381 7-Speed Wet DSG — Quiet, Efficient & Strong',
            strengths: ['Lower internal friction and an overdrive 7th gear improve motorway economy and serenity.'],
            watchouts: ['Pressure-sensor faults inside the mechatronics can trigger limp mode on some 2018–2021 builds.'],
            beforeYouBuy: ['Confirm smooth 1–2–3 shifts and check for any intermittent transmission-emergency history.']
          },
          de: {
            headline: 'DQ381 7-Gang Nass-DSG — Effizient, ruhig & stark',
            strengths: ['Geringere Reibung und der lange 7. Gang senken Verbrauch und Geräuschpegel spürbar.'],
            watchouts: ['Drucksensoren in der Mechatronik verursachen bei einzelnen Baujahren 2018–2021 Notlauf-Meldungen.'],
            beforeYouBuy: ['Sanfte 1–2–3-Gangwechsel testen und nach dokumentierten Getriebe-Software-Updates fragen.']
          },
          ru: {
            headline: 'DQ381 7-ст. мокрый DSG — экономичный и крепкий',
            strengths: ['Сниженные потери на трение и длинная 7-я передача делают трассу тише и экономичнее.'],
            watchouts: ['На машинах 2018–2021 гг. иногда выходят из строя датчики давления в мехатронике.'],
            beforeYouBuy: ['Проверьте мягкость переключений 1–2–3 и спросите про обновления ПО или ремонт датчиков.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' },
              action: { en: 'Preventive DQ381 DSG fluid & filter change', de: 'Vorbeugender DQ381-DSG-Öl- & Filterwechsel', ru: 'Профилактическая замена масла DQ381 DSG' },
              cost: '€310–€450'
            }
          ],
          critical: [
            {
              when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
              action: { en: 'DQ381 mechatronics pressure sensor replacement', de: 'DQ381-Mechatronik-Drucksensor instandsetzen', ru: 'Замена датчиков давления мехатроника DQ381' },
              cost: '€650–€1,200',
              risk: { en: 'Temporary loss of odd or even gears', de: 'Ausfall gerader oder ungerader Gänge', ru: 'Аварийный режим и потеря ряда передач' },
              damage: '€1,500–€2,200'
            }
          ]
        }
      },
      '7-dsg-wet-hd': {
        category: 'automatic',
        label: { en: '7-Speed HD Wet DSG', de: '7-Gang HD Nass-DSG', ru: '7-ст. Усиленный DSG' },
        shortLabel: { en: 'DQ500', de: 'DQ500', ru: 'DQ500' },
        subLabel: { en: 'DQ500 · Heavy-Duty Wet Dual-Clutch', de: 'DQ500 · Schwerlast-Nass-DSG', ru: 'DQ500 · Усиленный мокрый робот' },
        specOverrides: { gearbox: '@dsg7Wet', clutchDmf: '@dualClutchWet' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW DQ500 7-Speed Heavy-Duty Wet DSG', de: 'VW DQ500 7-Gang Schwerlast-Nass-DSG', ru: 'VW DQ500 7-ст. усиленный мокрый DSG' } },
                { k: 'gearsStages', v: { en: '7 Forward + Reverse (600 Nm Rated)', de: '7 Vorwärts + Rückwärts (bis 600 Nm)', ru: '7 вперёд + задняя (до 600 Н·м)' } },
                { k: 'fluidService', v: { en: 'DSG + Haldex Fluid (60,000 km Strict)', de: 'DSG- & Haldex-Öl (alle 60.000 km)', ru: 'Масло DSG и Haldex (60 000 км)' } }
              ],
              note: { en: 'Overbuilt 600 Nm transmission designed to handle BiTurbo torque and 2,200 kg towing.', de: 'Sehr robustes 600-Nm-Getriebe für BiTurbo-Drehmoment und 2.200 kg Anhängelast.', ru: 'Очень прочная коробка до 600 Н·м под момент BiTurbo и буксировку 2 200 кг.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.6, badges: { en: ['Overbuilt DQ500 HD', '600 Nm Capacity'], de: ['Robustes DQ500 HD', '600 Nm ausgelegt'], ru: ['Крепкий DQ500 HD', 'Запас до 600 Н·м'] } }
        },
        dossier: {
          en: {
            headline: 'DQ500 Heavy-Duty Wet DSG — The Toughest Transverse VW Gearbox',
            strengths: ['Huge 600 Nm torque ceiling shrugs off twin-turbo diesel torque and heavy towing.'],
            watchouts: ['Requires both DSG and Haldex 4Motion oil services; dual-mass flywheel is pricey when worn.'],
            beforeYouBuy: ['Check stamped 60,000 km DSG and 3-year Haldex fluid records.']
          },
          de: {
            headline: 'DQ500 Schwerlast-Nass-DSG — Das stärkste VW-Quereinbau-Getriebe',
            strengths: ['600 Nm Drehmoment-Reserve verarbeiten BiTurbo-Kraft und schwere Anhänger mühelos.'],
            watchouts: ['DSG- und Haldex-Ölwechsel müssen lückenlos erfolgen; ZMS-Tausch kostet mehr als bei Standard-DSG.'],
            beforeYouBuy: ['Belege für 60.000-km-DSG-Ölwechsel und regelmäßigen Haldex-Service prüfen.']
          },
          ru: {
            headline: 'DQ500 усиленный мокрый DSG — самый прочный поперечный робот VW',
            strengths: ['Запас до 600 Н·м спокойно переваривает битурбо-дизель и тяжёлый прицеп.'],
            watchouts: ['Обязательны замены масла в DSG и муфте Haldex; замена маховика дороже обычных версий.'],
            beforeYouBuy: ['Проверьте чеки замен масла DSG каждые 60 000 км и обслуживание муфты Haldex.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' },
              action: { en: 'DQ500 DSG + Haldex 4Motion fluid service', de: 'DQ500-DSG- & Haldex-Ölwechsel', ru: 'Замена масла в DQ500 DSG и муфте Haldex' },
              cost: '€420–€590'
            }
          ],
          critical: []
        }
      },
      '6-dsg-phev': {
        category: 'automatic',
        label: { en: '6-Speed Hybrid DSG', de: '6-Gang Hybrid-DSG', ru: '6-ст. Гибридный DSG' },
        shortLabel: { en: 'DQ400e', de: 'DQ400e', ru: 'DQ400e' },
        subLabel: { en: 'DQ400e · Hybrid Wet Dual-Clutch', de: 'DQ400e · Hybrid-Nass-DSG', ru: 'DQ400e · Гибридный мокрый робот' },
        specOverrides: { gearbox: '@dsg6Wet', clutchDmf: '@dualClutchWet' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW DQ400e 6-Speed Hybrid Wet DSG', de: 'VW DQ400e 6-Gang Hybrid-Nass-DSG', ru: 'VW DQ400e 6-ст. гибридный DSG' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse + K0 Decoupler', de: '6 Vorwärts + Rückwärts + K0-Trennkupplung', ru: '6 вперёд + задняя + муфта K0' } },
                { k: 'fluidService', v: { en: 'DSG Fluid (~60,000 km Strict)', de: 'DSG-Öl (streng alle 60.000 km)', ru: 'Масло DSG (строго 60 000 км)' } }
              ],
              note: { en: 'Integrates the 85 kW electric drive motor inside a compact wet-clutch housing.', de: 'Integriert den 85-kW-Elektromotor direkt im kompakten Nasskupplungsgehäuse.', ru: 'Встроенный электромотор 85 кВт в компактном корпусе мокрого робота.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 7.7, badges: { en: ['Integrated E-Motor DSG', 'Check K0 Engagement'], de: ['Integriertes E-Motor-DSG', 'K0-Kupplung prüfen'], ru: ['Гибридный робот DQ400e', 'Проверить муфту K0'] } }
        },
        dossier: {
          en: {
            headline: 'DQ400e Hybrid Wet DSG — Smooth in EV Mode, Check Petrol Handover',
            strengths: ['Seamless silent urban driving with instant electric pull from standstill.'],
            watchouts: ['K0 decoupling clutch wear and coolant-seal leaks require specialist hybrid workshops.'],
            beforeYouBuy: ['Force EV-to-GTE handover at 60–80 km/h and verify smooth petrol engine engagement without clunks.']
          },
          de: {
            headline: 'DQ400e Hybrid-DSG — Lautlos in der Stadt, Übergang prüfen',
            strengths: ['Seidenweiches Anfahren und direkter E-Schub im Stadtverkehr.'],
            watchouts: ['Verschleiß der K0-Trennkupplung und teure Reparaturen abseits von Hochvolt-Fachbetrieben.'],
            beforeYouBuy: ['Bei 60–80 km/h von E-Mode auf GTE umschalten und auf ruckfreien Motorstart achten.']
          },
          ru: {
            headline: 'DQ400e гибридный DSG — плавный на электротяге, проверьте стыковку ДВС',
            strengths: ['Бесшумный старт и мгновенный электроотклик в городе.'],
            watchouts: ['Износ разделительной муфты K0 и дорогой ремонт вне профильных гибридных сервисов.'],
            beforeYouBuy: ['На скорости 60–80 км/ч переключитесь из EV в GTE и проверьте плавность подключения бензинового мотора.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
              action: { en: 'DQ400e wet DSG fluid & filter service', de: 'DQ400e-DSG-Öl- & Filterwechsel', ru: 'Замена масла и фильтра DQ400e DSG' },
              cost: '€320–€460'
            }
          ],
          critical: []
        }
      }
    },

    engines: [
      {
        id: '1.4-tsi-125',
        engineRef: 'vag-1.4-tsi-125',
        defaultGearboxId: '6-mt',
        gearboxes: [{ id: '6-mt', isDefault: true }],
        buyerFitGroup: 'petrol-tsi',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 125,
        drivetrain: 'FWD',
        shortTitle: 'PASSAT B8 1.4 TSI (125)',
        fullName: '2014–2018 VW Passat B8 Variant 1.4 TSI (125)',
        engineBadge: '1.4L TSI • 125 HP',
        engineSubLabel: {
          en: '1.4 TSI CZCA (11/2014–08/2018) • FWD',
          de: '1.4 TSI CZCA (11/2014–08/2018) • FWD',
          ru: '1.4 TSI CZCA (11/2014–08/2018) • FWD'
        },
        originalMsrp: { en: '€26,950 New', de: '26.950 € Neu', ru: '€26 950 новый' },
        estUsedPrice: '€13,900',
        perkLabel: { en: 'Entry Belt-Driven TSI • Lowest Purchase Price', de: 'Günstiger Einstiegs-TSI mit Zahnriemen', ru: 'Доступный ременной TSI' },
        remarkablePositives: {
          en: [
            'Reliable belt-driven EA211 avoids chain stretch',
            'Crisp 6-speed manual with zero DSG risk',
            'Huge 650 L / 1,780 L Variant boot & rear space',
            'Quiet ~66 dB cabin and 5★ Euro NCAP safety',
            'Lowest tax, insurance, and used entry price'
          ],
          de: [
            'Zuverlässiger EA211 mit Zahnriemen statt Kette',
            'Robustes 6-Gang-Getriebe ohne DSG-Risiko',
            'Riesiger 650–1.780 L Kofferraum & viel Fondplatz',
            'Leiser ~66-dB-Innenraum & 5★ Euro NCAP Schutz',
            'Niedrigste Steuer & Versicherung sowie Einstiegspreis'
          ],
          ru: [
            'Надёжный ременной EA211 без растяжения цепи',
            'Проверенная 6-МКПП без риска ремонта робота',
            'Огромный багажник 650–1 780 л и просторный салон',
            'Тихий салон ~66 дБ и безопасность 5★ Euro NCAP',
            'Минимальные налоги, страховка и входная цена'
          ]
        },
        notableNegatives: {
          en: [
            'Plastic water-pump housing prone to seepage',
            'Modest 9.7s sprint feels busy when loaded',
            'Long 4.77 m estate needs space in tight garages',
            'Basic Trendline trims often lack LED & sensors',
            'Weaker resale demand than 150 HP TDI models'
          ],
          de: [
            'Kunststoff-Wasserpumpe neigt zu leichtem Leck',
            '9,7 s wirken voll beladen auf der Autobahn knapp',
            'Langer 4,77-m-Kombi unhandlich in engen Garagen',
            'Basis-Trendline oft ohne LED und Parksensoren',
            'Geringere Nachfrage als die 150-PS-TDI-Modelle'
          ],
          ru: [
            'Пластиковый корпус помпы склонен к подтеканиям',
            'Разгон 9,7 с скромный с полной загрузкой',
            'Длина 4,77 м требует места в тесных паркингах',
            'Базовый Trendline часто без LED и парктроников',
            'Меньший спрос на вторичке, чем на 2.0 TDI 150'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L TSI (125 HP)', de: '1.4L TSI (125 PS)', ru: '1.4L TSI (125 л.с.)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '9.7 s',
          topSpeed: '206 km/h',
          realWorldFuel: '6.2–7.0 L/100km',
          tankRange: '59 L (~890 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLow',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Robust 6-MT', 'Zero DSG Risk'], de: ['Robuste 6-Gang', 'Ohne DSG-Risiko'], ru: ['Надёжная 6-МКПП', 'Без риска DSG'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized MQB', 'Check Rear Bushes'], de: ['Verzinkter MQB', 'Lager prüfen'], ru: ['Оцинкованный MQB', 'Проверить рычаги'] } },
          electronicsReliability: { score: 7.5, badges: { en: ['Simple Pre-FL Bus', 'Solid MIB2'], de: ['Solides VFL-Bordnetz', 'Zuverlässiges MIB2'], ru: ['Надёжная сеть', 'Стабильный MIB2'] } },
          rideNoiseComfort: { score: 8.1, badges: { en: ['Quiet ~66 dB', 'Supple Suspension'], de: ['Leise ~66 dB', 'Komfortables Fahrwerk'], ru: ['Тихие ~66 дБ', 'Мягкая подвеска'] } },
          interiorQualityFeatures: { score: 7.7, badges: { en: ['Physical Dials', 'Sturdy Trim'], de: ['Echte Drehregler', 'Robuste Materialien'], ru: ['Физические крутилки', 'Крепкая отделка'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['4.77m Length', '11.7m Turning'], de: ['4,77 m Länge', '11,7 m Wendekreis'], ru: ['Длина 4,77 м', 'Разворот 11,7 м'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] } },
          passengerSpaceErgonomics: { score: 8.8, badges: { en: ['Huge Rear Legroom', '2,786mm Base'], de: ['Riesige Beinfreiheit', '2.786 mm Radstand'], ru: ['Огромный второй ряд', 'База 2 786 мм'] } },
          interiorBootSpace: { score: 9.6, badges: { en: ['650L / 1,780L Boot', '40/20/40 Split'], de: ['650–1.780 L Kofferraum', '40/20/40-Bank'], ru: ['Багажник 650–1 780 л', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 8.4, badges: { en: ['1,500 kg Braked', '100 kg Roof'], de: ['1.500 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 1 500 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 6.4, badges: { en: ['9.7s 0–100 km/h', '206 km/h Vmax'], de: ['9,7 s 0–100 km/h', '206 km/h Spitze'], ru: ['9,7 с до 100 км/ч', '206 км/ч'] } },
          handlingAgility: { score: 7.1, badges: { en: ['Light Nose', 'Neutral MQB'], de: ['Leichte Front', 'Neutraler MQB'], ru: ['Лёгкий передок', 'Понятный MQB'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['~35.0 m Stop', '4× Disc Brakes'], de: ['~35,0 m Bremsweg', '4× Scheiben'], ru: ['~35,0 м торможение', '4× диски'] } },
          efficiencyFuel: { score: 7.0, badges: { en: ['6.2–7.0 L/100km', '~890 km Range'], de: ['6,2–7,0 L/100km', '~890 km Reichweite'], ru: ['6,2–7,0 л/100 км', '~890 км запас'] } },
          taxInsuranceNorm: { score: 8.2, badges: { en: ['Euro 6 Petrol', 'Low Tax Class'], de: ['Euro 6 Benziner', 'Günstige Steuer'], ru: ['Euro 6 бензин', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 7.9,
            badges: { en: ['Belt Drive EA211', 'Cheap Service'], de: ['EA211 Zahnriemen', 'Günstiges ТО'], ru: ['Ремень EA211', 'Доступное ТО'] },
            repairGuide: {
              routine: [
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 Jahre', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Timing belt kit & inspection', de: 'Zahnriemensatz prüfen/wechseln', ru: 'Замена комплекта ремня ГРМ' }, cost: '€580–€820' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & brake fluid flush', de: 'Zündkerzen & Bremsflüssigkeit', ru: 'Свечи зажигания и тормозная жидкость' }, cost: '€210–€310' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'Thermostat / water-pump module leak', de: 'Thermostat- / Wasserpumpenmodul undicht', ru: 'Течь модуля термостата и помпы' }, cost: '€520–€780', risk: { en: 'Coolant loss & overheating', de: 'Kühlmittelverlust & Überhitzung', ru: 'Потеря антифриза и перегрев' }, damage: '€1,400–€2,600' },
                { when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' }, action: { en: 'Front wishbone rear bushes', de: 'Hintere Querlenkerlager vorn', ru: 'Задние сайлентблоки передних рычагов' }, cost: '€280–€420', risk: { en: 'Uneven tyre wear & knocking', de: 'Einseitiger Reifenabrieb & Poltern', ru: 'Износ шин и стуки' }, damage: '€650+' }
              ]
            }
          },
          depreciationResale: { score: 9.0, badges: { en: ['Low Entry Price', 'Steady Demand'], de: ['Günstiger Einstieg', 'Stabile Nachfrage'], ru: ['Низкий порог входа', 'Стабильный спрос'] } }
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
            estUsedPrice: '€16,200',
            specOverrides: { sprint0100: '8.6 s', topSpeed: '218 km/h', realWorldFuel: '6.0–6.9 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.9, badges: { en: ['8.6s 0–100 km/h'], de: ['8,6 s 0–100 km/h'], ru: ['8,6 с до 100 км/ч'] } },
              efficiencyFuel: { score: 7.2, badges: { en: ['6.0–6.9 L/100km'], de: ['6,0–6,9 L/100km'], ru: ['6,0–6,9 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-tsi',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 150,
        drivetrain: 'FWD',
        shortTitle: 'PASSAT B8 1.4 TSI ACT (150)',
        fullName: '2014–2018 VW Passat B8 Variant 1.4 TSI ACT (150)',
        engineBadge: '1.4L TSI ACT • 150 HP',
        engineSubLabel: {
          en: '1.4 TSI CZEA (11/2014–08/2018) • FWD',
          de: '1.4 TSI CZEA (11/2014–08/2018) • FWD',
          ru: '1.4 TSI CZEA (11/2014–08/2018) • FWD'
        },
        originalMsrp: { en: '€29,400 New', de: '29.400 € Neu', ru: '€29 400 новый' },
        estUsedPrice: '€15,400',
        perkLabel: { en: 'Sweet-Spot Pre-FL Petrol • ACT Cylinder Cut', de: 'Bester VFL-Benziner mit Zylinderabschaltung', ru: 'Оптимальный бензин до рестайлинга' },
        remarkablePositives: {
          en: [
            'Strong EA211 belt drive with ACT economy',
            'Lively 8.6s sprint & 250 Nm mid-range punch',
            '650 L / 1,780 L Variant boot & massive rear room',
            'Quiet cabin with intuitive physical climate knobs',
            'Low petrol tax and solid private resale demand'
          ],
          de: [
            'Starker EA211-Zahnriemen mit ACT-Sparsystem',
            'Flotte 8,6 s auf 100 & 250 Nm Durchzug',
            '650–1.780 L Kofferraum & riesiger Fondplatz',
            'Leiser Innenraum mit echten Klima-Drehreglern',
            'Günstige Benziner-Steuer & gute Privatnachfrage'
          ],
          ru: [
            'Надёжный ременной EA211 с отключением цилиндров',
            'Бодрые 8,6 с до 100 и тяга 250 Н·м',
            'Багажник 650–1 780 л и просторный задний ряд',
            'Тихий салон с удобными крутилками климата',
            'Низкий налог и высокий спрос у частников'
          ]
        },
        notableNegatives: {
          en: [
            'Optional dry DQ200 DSG wears faster in traffic',
            'ACT 2-cylinder switch can buzz faintly on hills',
            '4.77 m estate requires space in city parking',
            'Plastic water-pump housing risks slow leaks',
            'Limited 1,600 kg tow rating vs 2.0 TDI'
          ],
          de: [
            'Optionales trockenes DQ200 verschleißt im Stau',
            'ACT-Zweizylindermodus brummt leicht an Steigungen',
            '4,77 m Länge erschwert enge Innenstadt-Parkplätze',
            'Kunststoff-Wasserpumpe neigt zu leichtem Schwitzen',
            'Nur 1.600 kg Anhängelast gegenüber 2.0 TDI'
          ],
          ru: [
            'Опциональный сухой DQ200 быстрее изнашивается в пробках',
            'Режим 2 цилиндров слегка ощутим на подъёмах',
            'Длина 4,77 м осложняет парковку в центре',
            'Пластиковая помпа склонна к утечкам антифриза',
            'Прицеп лишь 1 600 кг против 2 000 кг у TDI'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L TSI ACT (150 HP)', de: '1.4L TSI ACT (150 PS)', ru: '1.4L TSI ACT (150 л.с.)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,600 kg',
          sprint0100: '8.6 s',
          topSpeed: '218 km/h',
          realWorldFuel: '6.1–6.9 L/100km',
          tankRange: '59 L (~910 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLow',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Robust 6-MT', 'DQ200 Opt.'], de: ['Robuste 6-Gang', 'DQ200 optional'], ru: ['Надёжная 6-МКПП', 'DQ200 опц.'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized MQB', 'Check Rear Bushes'], de: ['Verzinkter MQB', 'Lager prüfen'], ru: ['Оцинкованный MQB', 'Проверить рычаги'] } },
          electronicsReliability: { score: 7.5, badges: { en: ['Solid Pre-FL Bus', 'MIB2 Ready'], de: ['Solides Bordnetz', 'MIB2-Technik'], ru: ['Надёжная сеть', 'Система MIB2'] } },
          rideNoiseComfort: { score: 8.1, badges: { en: ['Quiet ~66 dB', 'Supple Ride'], de: ['Leise ~66 dB', 'Ruhiges Fahrwerk'], ru: ['Тихие ~66 дБ', 'Мягкий ход'] } },
          interiorQualityFeatures: { score: 7.8, badges: { en: ['Physical Dials', 'Ergonomic Cabin'], de: ['Echte Drehregler', 'Top Ergonomie'], ru: ['Физические крутилки', 'Удобный салон'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['4.77m Length', '11.7m Turning'], de: ['4,77 m Länge', '11,7 m Wendekreis'], ru: ['Длина 4,77 м', 'Разворот 11,7 м'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] } },
          passengerSpaceErgonomics: { score: 8.8, badges: { en: ['Huge Rear Legroom', '2,786mm Base'], de: ['Riesige Beinfreiheit', '2.786 mm Radstand'], ru: ['Огромный второй ряд', 'База 2 786 мм'] } },
          interiorBootSpace: { score: 9.6, badges: { en: ['650L / 1,780L Boot', '40/20/40 Split'], de: ['650–1.780 L Kofferraum', '40/20/40-Bank'], ru: ['Багажник 650–1 780 л', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 8.6, badges: { en: ['1,600 kg Braked', '100 kg Roof'], de: ['1.600 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 1 600 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 7.2, badges: { en: ['8.6s 0–100 km/h', '218 km/h Vmax'], de: ['8,6 s 0–100 km/h', '218 km/h Spitze'], ru: ['8,6 с до 100 км/ч', '218 км/ч'] } },
          handlingAgility: { score: 7.2, badges: { en: ['Light Front End', 'Neutral MQB'], de: ['Leichte Front', 'Neutraler MQB'], ru: ['Лёгкий передок', 'Понятный MQB'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['~35.0 m Stop', '4× Disc Brakes'], de: ['~35,0 m Bremsweg', '4× Scheiben'], ru: ['~35,0 м торможение', '4× диски'] } },
          efficiencyFuel: { score: 7.1, badges: { en: ['6.1–6.9 L/100km', 'ACT Coasting'], de: ['6,1–6,9 L/100km', 'ACT-Abschaltung'], ru: ['6,1–6,9 л/100 км', 'Режим ACT'] } },
          taxInsuranceNorm: { score: 8.1, badges: { en: ['Euro 6 Petrol', 'Low Tax Tier'], de: ['Euro 6 Benziner', 'Günstige Steuer'], ru: ['Euro 6 бензин', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 7.9,
            badges: { en: ['Belt Drive EA211', 'Moderate Parts'], de: ['EA211 Zahnriemen', 'Faire Teile'], ru: ['Ремень EA211', 'Умеренное ТО'] },
            repairGuide: {
              routine: [
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 Jahre', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Timing belt kit & inspection', de: 'Zahnriemensatz prüfen/wechseln', ru: 'Замена комплекта ремня ГРМ' }, cost: '€580–€820' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & brake fluid flush', de: 'Zündkerzen & Bremsflüssigkeit', ru: 'Свечи зажигания и тормозная жидкость' }, cost: '€210–€310' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'Thermostat / water-pump module leak', de: 'Thermostat- / Wasserpumpenmodul undicht', ru: 'Течь модуля термостата и помпы' }, cost: '€520–€780', risk: { en: 'Coolant loss & overheating', de: 'Kühlmittelverlust & Überhitzung', ru: 'Потеря антифриза и перегрев' }, damage: '€1,400–€2,600' },
                { when: { en: '130,000–180,000 km', de: '130.000–180.000 km', ru: '130–180 тыс. км' }, action: { en: 'Turbo wastegate actuator rattle', de: 'Rasselndes Turbolader-Wastegate', ru: 'Люфт актуатора вестгейта турбины' }, cost: '€350–€650', risk: { en: 'Boost fault & power cut', de: 'Ladedruckfehler & Leistungsverlust', ru: 'Ошибка наддува и потеря тяги' }, damage: '€1,200+' }
              ]
            }
          },
          depreciationResale: { score: 9.0, badges: { en: ['Top Private Petrol', 'Fast Seller'], de: ['Beliebter Benziner', 'Schnell verkauft'], ru: ['Лучший бензин', 'Ликвидный'] } }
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
            estUsedPrice: '€21,400',
            specOverrides: { sprint0100: '8.9 s', topSpeed: '214 km/h', realWorldFuel: '6.0–6.8 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.7, badges: { en: ['8.9s 0–100 km/h'], de: ['8,9 s 0–100 km/h'], ru: ['8,9 с до 100 км/ч'] } },
              efficiencyFuel: { score: 7.2, badges: { en: ['6.0–6.8 L/100km'], de: ['6,0–6,8 L/100km'], ru: ['6,0–6,8 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-tsi',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 150,
        drivetrain: 'FWD',
        shortTitle: 'PASSAT B8 1.5 TSI (150)',
        fullName: '2018–2023 VW Passat B8 Variant 1.5 TSI EVO (150)',
        engineBadge: '1.5L TSI EVO • 150 HP',
        engineSubLabel: {
          en: '1.5 TSI DADA / DPCA (09/2018–11/2023) • FWD',
          de: '1.5 TSI DADA / DPCA (09/2018–11/2023) • FWD',
          ru: '1.5 TSI DADA / DPCA (09/2018–11/2023) • FWD'
        },
        originalMsrp: { en: '€35,900 New', de: '35.900 € Neu', ru: '€35 900 новый' },
        estUsedPrice: '€20,200',
        perkLabel: { en: 'Facelift Sweet-Spot Petrol • Euro 6d', de: 'Beliebter Facelift-Benziner • Euro 6d', ru: 'Лучший бензин рестайлинга • Euro 6d' },
        remarkablePositives: {
          en: [
            'Clean Euro 6d EA211 EVO with timing belt',
            'Smooth ACT cruise economy near 6.0 L/100km',
            'Cavernous 650 L / 1,780 L Variant cargo bay',
            'Facelift Travel Assist & IQ.Light LED options',
            'Very strong private-buyer demand across Germany'
          ],
          de: [
            'Sauberer Euro-6d-EA211-EVO mit Zahnriemen',
            'Sparsamer ACT-Betrieb um 6,0–6,8 L/100km',
            'Riesiger 650–1.780 L Variant-Kofferraum',
            'Facelift bietet Travel Assist & IQ.Light LED',
            'Sehr hohe Privatnachfrage auf dem Gebrauchtwagenmarkt'
          ],
          ru: [
            'Чистый Euro 6d EA211 EVO с ремнём ГРМ',
            'Экономичный режим ACT около 6,0–6,8 л/100 км',
            'Огромный багажник Variant 650–1 780 л',
            'В рестайлинге доступны Travel Assist и IQ.Light',
            'Очень высокий спрос среди частных покупателей'
          ]
        },
        notableNegatives: {
          en: [
            'Early 2018–2019 cars needed cold-start software fix',
            'Optional dry DQ200 DSG dislikes heavy city jams',
            '2020+ MIB3 climate touch sliders lack night light',
            'Slightly softer 8.9s sprint than earlier 1.4 TSI',
            'Higher used prices than comparable pre-FL cars'
          ],
          de: [
            'Frühe 2018–2019er brauchten Ruckel-Softwareupdate',
            'Optionales trockenes DQ200 mag keinen Dauerstau',
            'Ab 2020 unbeleuchtete Touch-Sliders im MIB3',
            'Mit 8,9 s minimal träger als alter 1.4 TSI',
            'Spürbar teurer als vergleichbare Vor-Facelift-Modelle'
          ],
          ru: [
            'Ранние 2018–2019 требовали обновления ПО от рывков',
            'Опциональный сухой DQ200 не любит пробки',
            'С 2020 сенсорные ползунки климата без подсветки',
            'Разгон 8,9 с чуть спокойнее прежнего 1.4 TSI',
            'Заметно дороже дорестайлинговых версий'
          ]
        },
        specOverrides: {
          engineName: { en: '1.5L TSI EVO (150 HP)', de: '1.5L TSI EVO (150 PS)', ru: '1.5L TSI EVO (150 л.с.)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,600 kg',
          sprint0100: '8.9 s',
          topSpeed: '214 km/h',
          realWorldFuel: '6.0–6.8 L/100km',
          tankRange: '66 L (~1,030 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierLow',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Robust 6-MT', 'DQ200 Opt.'], de: ['Robuste 6-Gang', 'DQ200 optional'], ru: ['Надёжная 6-МКПП', 'DQ200 опц.'] } },
          buildQualityRust: { score: 7.9, badges: { en: ['Galvanized MQB', 'Younger Fleet'], de: ['Verzinkter MQB', 'Jüngere Baujahre'], ru: ['Оцинкованный MQB', 'Свежие годы'] } },
          electronicsReliability: { score: 7.1, badges: { en: ['MIB3 Updates', 'Check Infotainment'], de: ['MIB3-Updates', 'Infotainment testen'], ru: ['Обновления MIB3', 'Проверить экран'] } },
          rideNoiseComfort: { score: 8.2, badges: { en: ['Quiet ~66 dB', 'FL Acoustics'], de: ['Leise ~66 dB', 'FL-Dämmung'], ru: ['Тихие ~66 дБ', 'Шумоизоляция'] } },
          interiorQualityFeatures: { score: 7.6, badges: { en: ['Modern Cockpit', 'Touch Sliders 20+'], de: ['Modernes Cockpit', 'Touch-Leisten ab 20'], ru: ['Современный салон', 'Сенсор с 2020'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['4.77m Length', '11.7m Turning'], de: ['4,77 m Länge', '11,7 m Wendekreis'], ru: ['Длина 4,77 м', 'Разворот 11,7 м'] } },
          safetyProtection: { score: 8.5, badges: { en: ['5★ Euro NCAP', 'Travel Assist Opt.'], de: ['5★ Euro NCAP', 'Travel Assist opt.'], ru: ['5★ Euro NCAP', 'Опц. Travel Assist'] } },
          passengerSpaceErgonomics: { score: 8.8, badges: { en: ['Huge Rear Legroom', '2,786mm Base'], de: ['Riesige Beinfreiheit', '2.786 mm Radstand'], ru: ['Огромный второй ряд', 'База 2 786 мм'] } },
          interiorBootSpace: { score: 9.6, badges: { en: ['650L / 1,780L Boot', '40/20/40 Split'], de: ['650–1.780 L Kofferraum', '40/20/40-Bank'], ru: ['Багажник 650–1 780 л', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 8.6, badges: { en: ['1,600 kg Braked', '100 kg Roof'], de: ['1.600 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 1 600 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 7.0, badges: { en: ['8.9s 0–100 km/h', '214 km/h Vmax'], de: ['8,9 s 0–100 km/h', '214 km/h Spitze'], ru: ['8,9 с до 100 км/ч', '214 км/ч'] } },
          handlingAgility: { score: 7.2, badges: { en: ['Light Nose', 'Neutral MQB'], de: ['Leichte Front', 'Neutraler MQB'], ru: ['Лёгкий передок', 'Понятный MQB'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['~35.0 m Stop', '4× Disc Brakes'], de: ['~35,0 m Bremsweg', '4× Scheiben'], ru: ['~35,0 м торможение', '4× диски'] } },
          efficiencyFuel: { score: 7.2, badges: { en: ['6.0–6.8 L/100km', '66L Tank'], de: ['6,0–6,8 L/100km', '66-L-Tank'], ru: ['6,0–6,8 л/100 км', 'Бак 66 л'] } },
          taxInsuranceNorm: { score: 8.2, badges: { en: ['Euro 6d Petrol', 'Low Tax Class'], de: ['Euro 6d Benziner', 'Günstige Steuer'], ru: ['Euro 6d бензин', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 7.8,
            badges: { en: ['Belt Drive EVO', 'No 48V BSG'], de: ['EVO Zahnriemen', 'Ohne 48V-BSG'], ru: ['Ремень EVO', 'Без 48V-BSG'] },
            repairGuide: {
              routine: [
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 Jahre', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Timing belt kit & inspection', de: 'Zahnriemensatz prüfen/wechseln', ru: 'Замена комплекта ремня ГРМ' }, cost: '€580–€820' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & brake fluid flush', de: 'Zündkerzen & Bremsflüssigkeit', ru: 'Свечи зажигания и тормозная жидкость' }, cost: '€210–€310' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'Thermostat / water-pump housing leak', de: 'Thermostat- / Wasserpumpengehäuse undicht', ru: 'Течь корпуса термостата и помпы' }, cost: '€520–€780', risk: { en: 'Coolant loss & overheating', de: 'Kühlmittelverlust & Überhitzung', ru: 'Потеря антифриза и перегрев' }, damage: '€1,400–€2,600' },
                { when: { en: '40,000–100,000 km', de: '40.000–100.000 km', ru: '40–100 тыс. км' }, action: { en: 'ECU update & MIB3 SOS module glitch', de: 'Motor-Software & MIB3-SOS-Steuergerät', ru: 'Обновление ПО и блок SOS (MIB3)' }, cost: '€150–€420', risk: { en: 'Cold hesitation or SOS warning', de: 'Kaltlaufruckeln oder Notruf-Warnung', ru: 'Рывки на холодную или ошибка SOS' }, damage: '€550+' }
              ]
            }
          },
          depreciationResale: { score: 9.2, badges: { en: ['High Retention', 'Fast Seller'], de: ['Hoher Werterhalt', 'Sehr gefragt'], ru: ['Высокая ликвидность', 'Быстрая продажа'] } }
        }
      },
      {
        id: '1.8-tsi-180',
        engineRef: 'vag-1.8-tsi-180',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '7-dsg-dry',
            estUsedPrice: '€16,800',
            specOverrides: { sprint0100: '8.1 s', topSpeed: '230 km/h', realWorldFuel: '6.9–7.8 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.4, badges: { en: ['8.1s 0–100 km/h'], de: ['8,1 s 0–100 km/h'], ru: ['8,1 с до 100 км/ч'] } },
              efficiencyFuel: { score: 6.3, badges: { en: ['6.9–7.8 L/100km'], de: ['6,9–7,8 L/100km'], ru: ['6,9–7,8 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-tsi',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 180,
        drivetrain: 'FWD',
        shortTitle: 'PASSAT B8 1.8 TSI (180)',
        fullName: '2015–2018 VW Passat B8 Variant 1.8 TSI (180)',
        engineBadge: '1.8L TSI • 180 HP',
        engineSubLabel: {
          en: '1.8 TSI CJSA (02/2015–08/2018) • FWD',
          de: '1.8 TSI CJSA (02/2015–08/2018) • FWD',
          ru: '1.8 TSI CJSA (02/2015–08/2018) • FWD'
        },
        originalMsrp: { en: '€32,100 New', de: '32.100 € Neu', ru: '€32 100 новый' },
        estUsedPrice: '€15,900',
        perkLabel: { en: 'EA888 Gen3 Dual-Injection • Effortless 180 HP', de: 'EA888 Gen3 Dual-Einspritzung • Souveräne 180 PS', ru: 'EA888 Gen3 двойной впрыск • 180 л.с.' },
        remarkablePositives: {
          en: [
            'Dual-injection EA888 Gen3 resists valve carbon',
            'Brisk 8.1s sprint and quiet motorway cruising',
            'Huge 650 L / 1,780 L boot & 1,800 kg tow rating',
            'Refined cabin with physical climate knobs',
            'Often better value used than rarer 2.0 TSI'
          ],
          de: [
            'Dual-Einspritzung (EA888 Gen3) mindert Verkokung',
            'Flotte 8,1 s auf 100 & ruhige Autobahnlage',
            '650–1.780 L Kofferraum & 1.800 kg Anhängelast',
            'Hochwertiges Cockpit mit echten Drehreglern',
            'Oft besseres Preis-Leistungs-Verhältnis als 2.0 TSI'
          ],
          ru: [
            'Двойной впрыск EA888 Gen3 снижает нагар',
            'Бодрые 8,1 с до 100 и тихий ход на трассе',
            'Багажник 650–1 780 л и прицеп 1 800 кг',
            'Качественный салон с физическими крутилками',
            'Часто выгоднее на вторичке, чем редкий 2.0 TSI'
          ]
        },
        notableNegatives: {
          en: [
            'Plastic thermostat/water-pump assembly leaks',
            'Dry DQ200 DSG caps torque at 250 Nm',
            '7.0–7.9 L/100km thirstier than 1.4/1.5 TSI',
            'Long 4.77 m estate awkward in narrow streets',
            'Rarer on the German market than 2.0 TDI'
          ],
          de: [
            'Kunststoff-Thermostatgehäuse neigt zu Undichtigkeit',
            'Trockenes DQ200 begrenzt Drehmoment auf 250 Nm',
            'Mit 7,0–7,9 L/100km durstiger als 1.4/1.5 TSI',
            'Langer 4,77-m-Kombi unhandlich in engen Gassen',
            'Seltener im Angebot als die großen 2.0 TDI'
          ],
          ru: [
            'Пластиковый корпус термостата склонен к течам',
            'Сухой DQ200 ограничивает момент на уровне 250 Н·м',
            'Расход 7,0–7,9 л/100 км выше, чем у 1.4/1.5 TSI',
            'Длинный кузов 4,77 м неудобен в тесных дворах',
            'Реже встречается в продаже, чем 2.0 TDI'
          ]
        },
        specOverrides: {
          engineName: { en: '1.8L TSI (180 HP)', de: '1.8L TSI (180 PS)', ru: '1.8L TSI (180 л.с.)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,800 kg',
          sprint0100: '8.1 s',
          topSpeed: '230 km/h',
          realWorldFuel: '7.0–7.9 L/100km',
          tankRange: '66 L (~890 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Robust 6-MT', 'DQ200 Opt.'], de: ['Robuste 6-Gang', 'DQ200 optional'], ru: ['Надёжная 6-МКПП', 'DQ200 опц.'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized MQB', 'Check Rear Bushes'], de: ['Verzinkter MQB', 'Lager prüfen'], ru: ['Оцинкованный MQB', 'Проверить рычаги'] } },
          electronicsReliability: { score: 7.5, badges: { en: ['Solid Pre-FL Bus', 'MIB2 Ready'], de: ['Solides Bordnetz', 'MIB2-Technik'], ru: ['Надёжная сеть', 'Система MIB2'] } },
          rideNoiseComfort: { score: 8.2, badges: { en: ['Quiet ~66 dB', 'Smooth I4'], de: ['Leise ~66 dB', 'Laufruhiger R4'], ru: ['Тихие ~66 дБ', 'Тихий R4'] } },
          interiorQualityFeatures: { score: 7.9, badges: { en: ['Physical Dials', 'Well-Equipped'], de: ['Echte Drehregler', 'Gut ausgestattet'], ru: ['Физические крутилки', 'Богатая база'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['4.77m Length', '11.7m Turning'], de: ['4,77 m Länge', '11,7 m Wendekreis'], ru: ['Длина 4,77 м', 'Разворот 11,7 м'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] } },
          passengerSpaceErgonomics: { score: 8.8, badges: { en: ['Huge Rear Legroom', '2,786mm Base'], de: ['Riesige Beinfreiheit', '2.786 mm Radstand'], ru: ['Огромный второй ряд', 'База 2 786 мм'] } },
          interiorBootSpace: { score: 9.6, badges: { en: ['650L / 1,780L Boot', '40/20/40 Split'], de: ['650–1.780 L Kofferraum', '40/20/40-Bank'], ru: ['Багажник 650–1 780 л', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 9.0, badges: { en: ['1,800 kg Braked', '100 kg Roof'], de: ['1.800 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 1 800 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 7.7, badges: { en: ['8.1s 0–100 km/h', '230 km/h Vmax'], de: ['8,1 s 0–100 km/h', '230 km/h Spitze'], ru: ['8,1 с до 100 км/ч', '230 км/ч'] } },
          handlingAgility: { score: 7.2, badges: { en: ['Neutral Balance', 'Calm Autobahn'], de: ['Neutrale Balance', 'Ruhige Autobahn'], ru: ['Понятный баланс', 'Спокойная трасса'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['~35.0 m Stop', 'Larger Discs'], de: ['~35,0 m Bremsweg', 'Größere Scheiben'], ru: ['~35,0 м торможение', 'Крупные диски'] } },
          efficiencyFuel: { score: 6.1, badges: { en: ['7.0–7.9 L/100km', '66L Tank'], de: ['7,0–7,9 L/100km', '66-L-Tank'], ru: ['7,0–7,9 л/100 км', 'Бак 66 л'] } },
          taxInsuranceNorm: { score: 7.3, badges: { en: ['Euro 6 Petrol', 'Moderate Tax'], de: ['Euro 6 Benziner', 'Mittlere Klasse'], ru: ['Euro 6 бензин', 'Средний налог'] } },
          maintenanceRepairCosts: {
            score: 7.4,
            badges: { en: ['EA888 Gen3 Chain', 'Watch Water Pump'], de: ['EA888 Gen3 Kette', 'Wasserpumpe prüfen'], ru: ['Цепь EA888 Gen3', 'Помпа — риск'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & brake fluid service', de: 'Zündkerzen & Bremsflüssigkeit wechseln', ru: 'Замена свечей и тормозной жидкости' }, cost: '€240–€340' },
                { when: { en: '120,000–160,000 km', de: '120.000–160.000 km', ru: '120–160 тыс. км' }, action: { en: 'Timing chain stretch diagnostic check', de: 'Steuerketten-Längung per Diagnose prüfen', ru: 'Диагностика растяжения цепи ГРМ' }, cost: '€90–€150' }
              ],
              critical: [
                { when: { en: '85,000–130,000 km', de: '85.000–130.000 km', ru: '85–130 тыс. км' }, action: { en: 'Thermostat / water-pump housing leak', de: 'Thermostat- / Wasserpumpengehäuse undicht', ru: 'Течь корпуса термостата и помпы' }, cost: '€580–€880', risk: { en: 'Coolant loss & overheating', de: 'Kühlmittelverlust & Überhitzung', ru: 'Потеря антифриза и перегрев' }, damage: '€1,500–€2,800' },
                { when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' }, action: { en: 'Camshaft adjuster magnet & PCV valve', de: 'Nockenwellen-Magnet & Ölabscheider', ru: 'Магнит фазорегулятора и клапан PCV' }, cost: '€260–€480', risk: { en: 'Rough idle & oil mist leaks', de: 'Unrunder Leerlauf & Ölverlust', ru: 'Неровный холостой ход и подтёки масла' }, damage: '€900+' }
              ]
            }
          },
          depreciationResale: { score: 8.9, badges: { en: ['Strong Value', 'Niche Enthusiast'], de: ['Starkes Preis-Leistung', 'Gesuchte Kombi'], ru: ['Хорошая цена', 'Ценится знатоками'] } }
        }
      },
      {
        id: '2.0-tsi-190',
        engineRef: 'vag-2.0-tsi-190-gen3b',
        defaultGearboxId: '7-dsg-wet',
        gearboxes: [{ id: '7-dsg-wet', isDefault: true }],
        buyerFitGroup: 'petrol-tsi',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 190,
        drivetrain: 'FWD',
        shortTitle: 'PASSAT B8 2.0 TSI (190)',
        fullName: '2018–2023 VW Passat B8 Variant 2.0 TSI (190)',
        engineBadge: '2.0L TSI • 190 HP',
        engineSubLabel: {
          en: '2.0 TSI DKZA / DNNA (09/2018–11/2023) • FWD',
          de: '2.0 TSI DKZA / DNNA (09/2018–11/2023) • FWD',
          ru: '2.0 TSI DKZA / DNNA (09/2018–11/2023) • FWD'
        },
        originalMsrp: { en: '€41,500 New', de: '41.500 € Neu', ru: '€41 500 новый' },
        estUsedPrice: '€25,900',
        perkLabel: { en: 'Best Modern Petrol • Budack Cycle + Wet 7-DSG', de: 'Bester Facelift-Benziner • Budack + Nass-7-DSG', ru: 'Лучший современный бензин • Мокрый 7-DSG' },
        remarkablePositives: {
          en: [
            'Strong EA888 Gen3B with wet DQ381 7-DSG',
            'Effortless 7.7s sprint & 320 Nm passing punch',
            '650 L / 1,780 L Variant boot & 2,000 kg tow',
            'Quiet ~66 dB cabin with modern Travel Assist',
            'Clean Euro 6d petrol with strong used demand'
          ],
          de: [
            'Starker EA888 Gen3B mit nassem DQ381 7-DSG',
            'Souveräne 7,7 s auf 100 & 320 Nm Durchzug',
            '650–1.780 L Kofferraum & 2.000 kg Anhängelast',
            'Leiser ~66-dB-Innenraum mit Travel Assist',
            'Sauberer Euro-6d-Benziner mit starker Nachfrage'
          ],
          ru: [
            'Надёжный EA888 Gen3B с мокрым 7-DSG DQ381',
            'Уверенные 7,7 с до 100 и тяга 320 Н·м',
            'Багажник 650–1 780 л и прицеп 2 000 кг',
            'Тихий салон ~66 дБ с Travel Assist',
            'Чистый Euro 6d и отличная ликвидность'
          ]
        },
        notableNegatives: {
          en: [
            'Plastic thermostat housing remains a watchpoint',
            'DQ381 mechatronics sensors fail on some builds',
            '2020+ MIB3 climate touch sliders lack lighting',
            'Higher purchase price than comparable 2.0 TDI',
            'Moderate 6.8–7.6 L/100km petrol fuel bills'
          ],
          de: [
            'Kunststoff-Thermostatgehäuse bleibt Schwachstelle',
            'DQ381-Drucksensoren fallen teils sporadisch aus',
            'Ab 2020 unbeleuchtete Touch-Leisten im MIB3',
            'Teurer im Einkauf als vergleichbare 2.0 TDI',
            '6,8–7,6 L/100km höher als Diesel-Langstrecker'
          ],
          ru: [
            'Пластиковый корпус термостата остаётся слабым местом',
            'Встречаются сбои датчиков давления DQ381',
            'С 2020 сенсорные ползунки климата без подсветки',
            'Дороже при покупке, чем аналогичный 2.0 TDI',
            'Расход 6,8–7,6 л/100 км выше дизельного'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L TSI (190 HP)', de: '2.0L TSI (190 PS)', ru: '2.0L TSI (190 л.с.)' },
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          towingBraked: '2,000 kg',
          sprint0100: '7.7 s',
          topSpeed: '234 km/h',
          realWorldFuel: '6.8–7.6 L/100km',
          tankRange: '66 L (~915 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.3, badges: { en: ['Smooth DQ381 7-DSG', 'Wet Clutch'], de: ['Feines DQ381 7-DSG', 'Nasskupplung'], ru: ['Плавный DQ381 7-DSG', 'Мокрое сцепление'] } },
          buildQualityRust: { score: 7.9, badges: { en: ['Galvanized MQB', 'Younger Fleet'], de: ['Verzinkter MQB', 'Jüngere Baujahre'], ru: ['Оцинкованный MQB', 'Свежие годы'] } },
          electronicsReliability: { score: 7.1, badges: { en: ['MIB3 Updates', 'Check Infotainment'], de: ['MIB3-Updates', 'Infotainment testen'], ru: ['Обновления MIB3', 'Проверить экран'] } },
          rideNoiseComfort: { score: 8.3, badges: { en: ['Quiet ~66 dB', 'Calm Cruiser'], de: ['Leise ~66 dB', 'Souveräner Gleiter'], ru: ['Тихие ~66 дБ', 'Тихий крейсер'] } },
          interiorQualityFeatures: { score: 7.8, badges: { en: ['Business+ Spec', 'Touch Sliders 20+'], de: ['Gute Ausstattung', 'Touch-Leisten ab 20'], ru: ['Хорошая отделка', 'Сенсор с 2020'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['4.77m Length', '11.7m Turning'], de: ['4,77 m Länge', '11,7 m Wendekreis'], ru: ['Длина 4,77 м', 'Разворот 11,7 м'] } },
          safetyProtection: { score: 8.5, badges: { en: ['5★ Euro NCAP', 'Travel Assist Opt.'], de: ['5★ Euro NCAP', 'Travel Assist opt.'], ru: ['5★ Euro NCAP', 'Опц. Travel Assist'] } },
          passengerSpaceErgonomics: { score: 8.8, badges: { en: ['Huge Rear Legroom', '2,786mm Base'], de: ['Riesige Beinfreiheit', '2.786 mm Radstand'], ru: ['Огромный второй ряд', 'База 2 786 мм'] } },
          interiorBootSpace: { score: 9.6, badges: { en: ['650L / 1,780L Boot', '40/20/40 Split'], de: ['650–1.780 L Kofferraum', '40/20/40-Bank'], ru: ['Багажник 650–1 780 л', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 9.5, badges: { en: ['2,000 kg Braked', '100 kg Roof'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 8.0, badges: { en: ['7.7s 0–100 km/h', '234 km/h Vmax'], de: ['7,7 s 0–100 km/h', '234 km/h Spitze'], ru: ['7,7 с до 100 км/ч', '234 км/ч'] } },
          handlingAgility: { score: 7.3, badges: { en: ['Composed MQB', 'Strong Grip'], de: ['Souveräner MQB', 'Gute Traktion'], ru: ['Собранный MQB', 'Хороший зацеп'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['~34.8 m Stop', '312mm Front Discs'], de: ['~34,8 m Bremsweg', '312-mm-Scheiben'], ru: ['~34,8 м торможение', 'Диски 312 мм'] } },
          efficiencyFuel: { score: 6.4, badges: { en: ['6.8–7.6 L/100km', '66L Tank'], de: ['6,8–7,6 L/100km', '66-L-Tank'], ru: ['6,8–7,6 л/100 км', 'Бак 66 л'] } },
          taxInsuranceNorm: { score: 7.1, badges: { en: ['Euro 6d Petrol', 'Moderate Tax'], de: ['Euro 6d Benziner', 'Mittlere Klasse'], ru: ['Euro 6d бензин', 'Средний налог'] } },
          maintenanceRepairCosts: {
            score: 7.5,
            badges: { en: ['EA888 Gen3B', 'DSG Fluid Budget'], de: ['EA888 Gen3B', 'DSG-Öl einplanen'], ru: ['EA888 Gen3B', 'Бюджет на DSG'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' }, action: { en: 'Preventive DQ381 wet DSG oil & filter', de: 'Vorbeugender DQ381-DSG-Ölwechsel', ru: 'Профилактика масла DQ381 DSG' }, cost: '€310–€450' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & brake fluid service', de: 'Zündkerzen & Bremsflüssigkeit', ru: 'Свечи зажигания и тормозная жидкость' }, cost: '€240–€350' }
              ],
              critical: [
                { when: { en: '85,000–130,000 km', de: '85.000–130.000 km', ru: '85–130 тыс. км' }, action: { en: 'Thermostat / water-pump housing leak', de: 'Thermostat- / Wasserpumpengehäuse undicht', ru: 'Течь корпуса термостата и помпы' }, cost: '€580–€880', risk: { en: 'Coolant loss & overheating', de: 'Kühlmittelverlust & Überhitzung', ru: 'Потеря антифриза и перегрев' }, damage: '€1,500–€2,800' },
                { when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' }, action: { en: 'DQ381 mechatronics pressure sensors', de: 'DQ381-Mechatronik-Drucksensoren', ru: 'Датчики давления мехатроника DQ381' }, cost: '€650–€1,200', risk: { en: 'Limp mode & lost gears', de: 'Notlauf & Gangausfall', ru: 'Аварийный режим коробки' }, damage: '€1,500–€2,200' }
              ]
            }
          },
          depreciationResale: { score: 9.2, badges: { en: ['Top Petrol Choice', 'High Resale'], de: ['Top-Benziner', 'Hoher Restwert'], ru: ['Лучший бензин', 'Высокий спрос'] } }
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
            estUsedPrice: '€16,800',
            specOverrides: { sprint0100: '8.9 s', topSpeed: '216 km/h', realWorldFuel: '5.2–6.0 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.7, badges: { en: ['8.9s 0–100 km/h'], de: ['8,9 s 0–100 km/h'], ru: ['8,9 с до 100 км/ч'] } },
              efficiencyFuel: { score: 8.0, badges: { en: ['5.2–6.0 L/100km'], de: ['5,2–6,0 L/100km'], ru: ['5,2–6,0 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-tdi',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 150,
        drivetrain: 'FWD',
        shortTitle: 'PASSAT B8 2.0 TDI (150)',
        fullName: '2014–2019 VW Passat B8 Variant 2.0 TDI (150)',
        engineBadge: '2.0L TDI • 150 HP',
        engineSubLabel: {
          en: '2.0 TDI CRLB / DFGA (11/2014–06/2019) • FWD',
          de: '2.0 TDI CRLB / DFGA (11/2014–06/2019) • FWD',
          ru: '2.0 TDI CRLB / DFGA (11/2014–06/2019) • FWD'
        },
        originalMsrp: { en: '€33,400 New', de: '33.400 € Neu', ru: '€33 400 новый' },
        estUsedPrice: '€15,800',
        perkLabel: { en: 'Germany’s #1 Used B8 • 1,100+ km Tank Range', de: 'Deutschlands Bestseller • 1.100+ km Reichweite', ru: 'Бестселлер рынка • Запас хода 1 100+ км' },
        remarkablePositives: {
          en: [
            'Proven EA288 diesel excels past 250,000 km',
            'Frugal 5.1–5.9 L/100km & ~1,200 km tank range',
            '650 L / 1,780 L Variant boot & 2,000 kg tow',
            'Quiet Autobahn cruiser with physical climate dials',
            'Massive used selection and easy parts supply'
          ],
          de: [
            'Bewährter EA288-Diesel läuft locker 250.000+ km',
            'Sparsame 5,1–5,9 L/100km & ~1.200 km Reichweite',
            '650–1.780 L Kofferraum & 2.000 kg Anhängelast',
            'Leiser Autobahngleiter mit echten Drehreglern',
            'Riesige Auswahl & günstige Ersatzteilversorgung'
          ],
          ru: [
            'Выносливый EA288 легко ходит 250 000+ км',
            'Расход 5,1–5,9 л/100 км и запас хода ~1 200 км',
            'Багажник 650–1 780 л и прицеп 2 000 кг',
            'Тихий крейсер с физическими крутилками климата',
            'Огромный выбор машин и недорогие запчасти'
          ]
        },
        notableNegatives: {
          en: [
            'Water-pump sleeve seizure & EGR valve soot buildup',
            'Dual-mass flywheel wears past 160,000 km',
            'Short city trips rapidly clog DPF & SCR AdBlue',
            'Former fleet cars often carry high mileage',
            'Higher annual diesel tax than 1.5 TSI petrol'
          ],
          de: [
            'Wasserpumpen-Schieber & AGR-Verkokung bekannt',
            'Zweimassenschwungrad verschleißt ab 160.000 km',
            'Kurzstrecken setzen DPF & AdBlue rasch zu',
            'Viele Ex-Dienstwagen tragen hohe Laufleistungen',
            'Höhere Kfz-Steuer als beim 1.5 TSI Benziner'
          ],
          ru: [
            'Известны клин шторки помпы и нагар на EGR',
            'Двухмассовый маховик устаёт после 160 тыс. км',
            'Короткие поездки быстро забивают DPF и AdBlue',
            'Много бывших корпоративных авто с большим пробегом',
            'Дизельный налог выше бензинового 1.5 TSI'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L TDI (150 HP)', de: '2.0L TDI (150 PS)', ru: '2.0L TDI (150 л.с.)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '2,000 kg',
          sprint0100: '8.9 s',
          topSpeed: '216 km/h',
          realWorldFuel: '5.1–5.9 L/100km',
          tankRange: '66 L (~1,200 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Robust 6-MT', 'DQ250 Wet Opt.'], de: ['Robuste 6-Gang', 'DQ250 Nass opt.'], ru: ['Надёжная 6-МКПП', 'DQ250 мокрый опц.'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized MQB', 'Check Fleet Wear'], de: ['Verzinkter MQB', 'Zustand prüfen'], ru: ['Оцинкованный MQB', 'Проверить износ'] } },
          electronicsReliability: { score: 7.5, badges: { en: ['Solid Pre-FL Bus', 'MIB2 Ready'], de: ['Solides Bordnetz', 'MIB2-Technik'], ru: ['Надёжная сеть', 'Система MIB2'] } },
          rideNoiseComfort: { score: 8.0, badges: { en: ['Quiet ~66.5 dB', 'Diesel Hum Cold'], de: ['Leise ~66,5 dB', 'Kalt etwas brummig'], ru: ['Тихие ~66,5 дБ', 'Рокот на холодную'] } },
          interiorQualityFeatures: { score: 7.8, badges: { en: ['Physical Dials', 'Sturdy Seats'], de: ['Echte Drehregler', 'Robuste Sitze'], ru: ['Физические крутилки', 'Крепкие сиденья'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['4.77m Length', '11.7m Turning'], de: ['4,77 m Länge', '11,7 m Wendekreis'], ru: ['Длина 4,77 м', 'Разворот 11,7 м'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] } },
          passengerSpaceErgonomics: { score: 8.8, badges: { en: ['Huge Rear Legroom', '2,786mm Base'], de: ['Riesige Beinfreiheit', '2.786 mm Radstand'], ru: ['Огромный второй ряд', 'База 2 786 мм'] } },
          interiorBootSpace: { score: 9.6, badges: { en: ['650L / 1,780L Boot', '40/20/40 Split'], de: ['650–1.780 L Kofferraum', '40/20/40-Bank'], ru: ['Багажник 650–1 780 л', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 9.5, badges: { en: ['2,000 kg Braked', '100 kg Roof'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 7.1, badges: { en: ['8.9s 0–100 km/h', '216 km/h Vmax'], de: ['8,9 s 0–100 km/h', '216 km/h Spitze'], ru: ['8,9 с до 100 км/ч', '216 км/ч'] } },
          handlingAgility: { score: 7.2, badges: { en: ['Neutral MQB', 'Autobahn Poise'], de: ['Neutraler MQB', 'Spurtreue'], ru: ['Понятный MQB', 'Стабильный курс'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['~35.0 m Stop', '4× Disc Brakes'], de: ['~35,0 m Bremsweg', '4× Scheiben'], ru: ['~35,0 м торможение', '4× диски'] } },
          efficiencyFuel: { score: 8.1, badges: { en: ['5.1–5.9 L/100km', '~1,200 km Range'], de: ['5,1–5,9 L/100km', '~1.200 km Reichweite'], ru: ['5,1–5,9 л/100 км', '~1 200 км запас'] } },
          taxInsuranceNorm: { score: 6.9, badges: { en: ['Euro 6 Diesel', 'Moderate Tax'], de: ['Euro 6 Diesel', 'Höhere Steuer'], ru: ['Euro 6 дизель', 'Средний налог'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['Belt @ 210k km', 'EGR & Water Pump'], de: ['Riemen 210 Tkm', 'AGR & Pumpe'], ru: ['Ремень 210 ткм', 'EGR и помпа'] },
            repairGuide: {
              routine: [
                { when: { en: '180,000–210,000 km / 8–10 yrs', de: '180.000–210.000 km / 8–10 Jahre', ru: '180–210 тыс. км / 8–10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz + Wasserpumpe wechseln', ru: 'Замена ремня ГРМ и помпы' }, cost: '€650–€950' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Fuel filter & brake fluid flush', de: 'Kraftstofffilter & Bremsflüssigkeit', ru: 'Топливный фильтр и тормозная жидкость' }, cost: '€180–€260' }
              ],
              critical: [
                { when: { en: '120,000–180,000 km', de: '120.000–180.000 km', ru: '120–180 тыс. км' }, action: { en: 'EGR cooler / valve soot clogging', de: 'AGR-Kühler / Ventil verkokt', ru: 'Закоксовывание охладителя и клапана EGR' }, cost: '€650–€1,100', risk: { en: 'Limp mode & DPF stress', de: 'Notlauf & DPF-Belastung', ru: 'Аварийный режим и перегрузка DPF' }, damage: '€1,600+' },
                { when: { en: '150,000–210,000 km', de: '150.000–210.000 km', ru: '150–210 тыс. км' }, action: { en: 'Dual-mass flywheel (DMF) wear', de: 'Zweimassenschwungrad (ZMS) verschlissen', ru: 'Износ двухмассового маховика (ДММ)' }, cost: '€850–€1,250', risk: { en: 'Vibration & gearbox stress', de: 'Vibrationen & Getriebebelastung', ru: 'Вибрации и нагрузка на КПП' }, damage: '€1,600–€2,400' }
              ]
            }
          },
          depreciationResale: { score: 8.8, badges: { en: ['#1 Market Liquidity', 'Fast Seller'], de: ['Top-Liquidität', 'Sehr gefragt'], ru: ['Макс. ликвидность', 'Быстрая продажа'] } }
        }
      },
      {
        id: '2.0-tdi-evo-150',
        engineRef: 'vag-2.0-tdi-evo-150',
        isDefault: true,
        defaultGearboxId: '7-dsg-wet',
        gearboxes: [
          { id: '7-dsg-wet', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€23,900',
            specOverrides: { sprint0100: '8.9 s', topSpeed: '218 km/h', realWorldFuel: '4.9–5.7 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.1, badges: { en: ['Robust 6-MT', 'Zero DSG Risk'], de: ['Robuste 6-Gang', 'Ohne DSG-Risiko'], ru: ['Надёжная 6-МКПП', 'Без риска DSG'] } },
              accelerationOvertaking: { score: 6.7, badges: { en: ['8.9s 0–100 km/h'], de: ['8,9 s 0–100 km/h'], ru: ['8,9 с до 100 км/ч'] } },
              efficiencyFuel: { score: 8.3, badges: { en: ['4.9–5.7 L/100km'], de: ['4,9–5,7 L/100km'], ru: ['4,9–5,7 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-tdi',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 150,
        drivetrain: 'FWD',
        shortTitle: 'PASSAT B8 2.0 TDI EVO (150)',
        fullName: '2019–2023 VW Passat B8 Variant 2.0 TDI Evo (150)',
        engineBadge: '2.0L TDI Evo • 150 HP',
        engineSubLabel: {
          en: '2.0 TDI Evo DSRB / DTSB (07/2019–11/2023) • FWD',
          de: '2.0 TDI Evo DSRB / DTSB (07/2019–11/2023) • FWD',
          ru: '2.0 TDI Evo DSRB / DTSB (07/2019–11/2023) • FWD'
        },
        originalMsrp: { en: '€39,500 New', de: '39.500 € Neu', ru: '€39 500 новый' },
        estUsedPrice: '€25,400',
        perkLabel: { en: 'Hero Facelift Business • Twin-Dosing Euro 6d', de: 'Facelift Business-Referenz • Euro 6d Twin-Dosing', ru: 'Эталонный рестайлинг • Twin-Dosing Euro 6d' },
        remarkablePositives: {
          en: [
            'Cleanest EA288 Evo twin-dosing Euro 6d diesel',
            'Real 5.0–5.8 L/100km & 1,220 km motorway range',
            '650 L / 1,780 L Variant boot & 2,000 kg tow',
            'Quiet ~66 dB cabin, Travel Assist & LED lights',
            'Strongest all-round Business Variant resale'
          ],
          de: [
            'Sauberster EA288-Evo-Diesel (Euro 6d Twin-Dosing)',
            'Echte 5,0–5,8 L/100km & ~1.220 km Reichweite',
            '650–1.780 L Kofferraum & 2.000 kg Anhängelast',
            'Leiser ~66-dB-Innenraum, Travel Assist & LED',
            'Bester Werterhalt aller Business-Variant-Modelle'
          ],
          ru: [
            'Самый чистый EA288 Evo с двойным впрыском AdBlue',
            'Реальные 5,0–5,8 л/100 км и ~1 220 км запаса',
            'Багажник 650–1 780 л и прицеп 2 000 кг',
            'Тихий салон ~66 дБ, Travel Assist и LED-оптика',
            'Лучшая остаточная стоимость в линейке Business'
          ]
        },
        notableNegatives: {
          en: [
            'Twin-dosing SCR NOx sensors & pumps cost extra',
            '2020+ MIB3 touch climate sliders lack lighting',
            'DQ381 pressure sensors can trigger limp mode',
            'Short urban trips clog DPF & AdBlue injectors',
            'Premium used price vs pre-FL 2.0 TDI 150'
          ],
          de: [
            'Twin-Dosing-SCR-Sensoren & Pumpen teurer im Ernstfall',
            'Ab 2020 unbeleuchtete Klima-Touch-Leisten (MIB3)',
            'DQ381-Drucksensoren fallen teils sporadisch aus',
            'Kurzstrecken setzen DPF & AdBlue-Düsen zu',
            'Hoher Einkaufspreis gegenüber Vor-Facelift 150 PS'
          ],
          ru: [
            'Датчики и форсунки Twin-Dosing AdBlue дороже в ремонте',
            'С 2020 сенсорные ползунки климата без подсветки',
            'Встречаются сбои датчиков давления DQ381',
            'Короткие поездки вредят DPF и системе AdBlue',
            'Высокая цена относительно дорестайлинга'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L TDI Evo (150 HP)', de: '2.0L TDI Evo (150 PS)', ru: '2.0L TDI Evo (150 л.с.)' },
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          towingBraked: '2,000 kg',
          sprint0100: '8.9 s',
          topSpeed: '218 km/h',
          realWorldFuel: '5.0–5.8 L/100km',
          tankRange: '66 L (~1,220 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.3, badges: { en: ['Smooth DQ381 7-DSG', 'Wet Clutch'], de: ['Feines DQ381 7-DSG', 'Nasskupplung'], ru: ['Плавный DQ381 7-DSG', 'Мокрое сцепление'] } },
          buildQualityRust: { score: 7.9, badges: { en: ['Galvanized MQB', 'Younger Fleet'], de: ['Verzinkter MQB', 'Jüngere Baujahre'], ru: ['Оцинкованный MQB', 'Свежие годы'] } },
          electronicsReliability: { score: 7.1, badges: { en: ['MIB3 Updates', 'Check SCR Sensors'], de: ['MIB3-Updates', 'SCR-Sensoren prüfen'], ru: ['Обновления MIB3', 'Проверить SCR'] } },
          rideNoiseComfort: { score: 8.3, badges: { en: ['Quiet ~66 dB', 'FL Acoustics'], de: ['Leise ~66 dB', 'FL-Dämmung'], ru: ['Тихие ~66 дБ', 'Шумоизоляция'] } },
          interiorQualityFeatures: { score: 7.7, badges: { en: ['Business Spec', 'Touch Sliders 20+'], de: ['Business-Cockpit', 'Touch-Leisten ab 20'], ru: ['Салон Business', 'Сенсор с 2020'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['4.77m Length', '11.7m Turning'], de: ['4,77 m Länge', '11,7 m Wendekreis'], ru: ['Длина 4,77 м', 'Разворот 11,7 м'] } },
          safetyProtection: { score: 8.5, badges: { en: ['5★ Euro NCAP', 'Travel Assist Opt.'], de: ['5★ Euro NCAP', 'Travel Assist opt.'], ru: ['5★ Euro NCAP', 'Опц. Travel Assist'] } },
          passengerSpaceErgonomics: { score: 8.8, badges: { en: ['Huge Rear Legroom', '2,786mm Base'], de: ['Riesige Beinfreiheit', '2.786 mm Radstand'], ru: ['Огромный второй ряд', 'База 2 786 мм'] } },
          interiorBootSpace: { score: 9.6, badges: { en: ['650L / 1,780L Boot', '40/20/40 Split'], de: ['650–1.780 L Kofferraum', '40/20/40-Bank'], ru: ['Багажник 650–1 780 л', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 9.5, badges: { en: ['2,000 kg Braked', '100 kg Roof'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 7.1, badges: { en: ['8.9s 0–100 km/h', '218 km/h Vmax'], de: ['8,9 s 0–100 km/h', '218 km/h Spitze'], ru: ['8,9 с до 100 км/ч', '218 км/ч'] } },
          handlingAgility: { score: 7.2, badges: { en: ['Composed MQB', 'Autobahn Poise'], de: ['Souveräner MQB', 'Spurtreue'], ru: ['Собранный MQB', 'Стабильный курс'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['~35.0 m Stop', '4× Disc Brakes'], de: ['~35,0 m Bremsweg', '4× Scheiben'], ru: ['~35,0 м торможение', '4× диски'] } },
          efficiencyFuel: { score: 8.2, badges: { en: ['5.0–5.8 L/100km', '~1,220 km Range'], de: ['5,0–5,8 L/100km', '~1.220 km Reichweite'], ru: ['5,0–5,8 л/100 км', '~1 220 км запас'] } },
          taxInsuranceNorm: { score: 7.1, badges: { en: ['Euro 6d Diesel', 'Twin-Dosing SCR'], de: ['Euro 6d Diesel', 'Twin-Dosing SCR'], ru: ['Euro 6d дизель', 'Twin-Dosing SCR'] } },
          maintenanceRepairCosts: {
            score: 7.7,
            badges: { en: ['Belt @ 210k km', 'DSG + SCR Care'], de: ['Riemen 210 Tkm', 'DSG & SCR pflegen'], ru: ['Ремень 210 ткм', 'DSG и SCR'] },
            repairGuide: {
              routine: [
                { when: { en: '180,000–210,000 km / 8–10 yrs', de: '180.000–210.000 km / 8–10 Jahre', ru: '180–210 тыс. км / 8–10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz + Wasserpumpe wechseln', ru: 'Замена ремня ГРМ и помпы' }, cost: '€690–€990' },
                { when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' }, action: { en: 'Preventive DQ381 wet DSG oil & filter', de: 'Vorbeugender DQ381-DSG-Ölwechsel', ru: 'Профилактика масла DQ381 DSG' }, cost: '€310–€450' }
              ],
              critical: [
                { when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' }, action: { en: 'Twin-dosing SCR NOx sensor / AdBlue heater', de: 'Twin-Dosing NOx-Sensor / AdBlue-Pumpe', ru: 'Датчик NOx / насос AdBlue Twin-Dosing' }, cost: '€550–€1,050', risk: { en: 'AdBlue countdown no-start lock', de: 'AdBlue-Restreichweite / Startblockade', ru: 'Блокировка запуска по AdBlue' }, damage: '€1,400+' },
                { when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' }, action: { en: 'DQ381 mechatronics pressure sensor', de: 'DQ381-Mechatronik-Drucksensor', ru: 'Датчик давления мехатроника DQ381' }, cost: '€650–€1,200', risk: { en: 'Limp mode & lost gears', de: 'Notlauf & Gangausfall', ru: 'Аварийный режим коробки' }, damage: '€1,500–€2,200' }
              ]
            }
          },
          depreciationResale: { score: 9.2, badges: { en: ['Benchmark Resale', 'Top Business Spec'], de: ['Referenz-Werterhalt', 'Gefragtes Modell'], ru: ['Эталон ликвидности', 'Хит вторички'] } }
        }
      },
      {
        id: '2.0-tsi-220',
        defaultGearboxId: '6-dsg-wet',
        gearboxes: [{ id: '6-dsg-wet', isDefault: true }],
        buyerFitGroup: 'petrol-tsi',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 220,
        drivetrain: 'FWD',
        shortTitle: 'PASSAT B8 2.0 TSI (220)',
        fullName: '2015–2018 VW Passat B8 Variant 2.0 TSI (220)',
        engineBadge: '2.0L TSI • 220 HP',
        engineSubLabel: {
          en: '2.0 TSI CXDA (05/2015–08/2018) • FWD',
          de: '2.0 TSI CXDA (05/2015–08/2018) • FWD',
          ru: '2.0 TSI CXDA (05/2015–08/2018) • FWD'
        },
        originalMsrp: { en: '€38,950 New', de: '38.950 € Neu', ru: '€38 950 новый' },
        estUsedPrice: '€18,900',
        perkLabel: { en: 'Sleeper 220 HP EA888 • Wet 6-DSG', de: 'Souveräner 220-PS-Sleeper mit Nass-DSG', ru: 'Скрытый темперамент 220 л.с. и мокрый DSG' },
        remarkablePositives: {
          en: [
            'Dual-injection EA888 Gen3 cuts valve carbon',
            'Brisk 6.9s sprint & 350 Nm passing punch',
            '650 L / 1,780 L Variant boot & 2,000 kg tow',
            'Quiet Autobahn cruiser with physical dials',
            'Strong sleeper value vs rarer 280 HP 4Motion'
          ],
          de: [
            'Dual-Einspritzung (EA888 Gen3) mindert Verkokung',
            'Flotte 6,9 s auf 100 & 350 Nm Durchzug',
            '650–1.780 L Kofferraum & 2.000 kg Anhängelast',
            'Leiser Autobahngleiter mit echten Drehreglern',
            'Attraktiver als teurere 280-PS-4Motion-Modelle'
          ],
          ru: [
            'Двойной впрыск EA888 Gen3 снижает нагар',
            'Разгон 6,9 с до 100 и тяга 350 Н·м',
            'Багажник 650–1 780 л и прицеп 2 000 кг',
            'Тихий крейсер с физическими крутилками',
            'Выгоднее редкого полноприводного 280 л.с.'
          ]
        },
        notableNegatives: {
          en: [
            'Plastic thermostat housing prone to seepage',
            'Front tyres spin easily in wet 1st/2nd gear',
            '7.6–8.6 L/100km thirstier than 2.0 TSI 190',
            '60,000 km wet DSG fluid changes required',
            'Check carefully for software-tuned ex-owners'
          ],
          de: [
            'Kunststoff-Thermostatgehäuse neigt zu Lecks',
            'Vorderräder drehen bei Nässe zügig durch',
            '7,6–8,6 L/100km durstiger als der 190-PS-TSI',
            'DSG-Ölwechsel alle 60.000 km Pflicht',
            'Auf unverbastelten Serienzustand achten'
          ],
          ru: [
            'Пластиковый термостат склонен к подтеканиям',
            'Передняя ось легко буксует на мокром асфальте',
            'Расход 7,6–8,6 л/100 км выше версии на 190 л.с.',
            'Замена масла в мокром DSG каждые 60 000 км',
            'Проверяйте машины на следы чип-тюнинга'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L TSI (220 HP)', de: '2.0L TSI (220 PS)', ru: '2.0L TSI (220 л.с.)' },
          forcedInduction: '@turbo',
          injection: '@dualInj',
          timingDrive: '@chain',
          gearbox: '@dsg6Wet',
          clutchDmf: '@dualClutchWet',
          towingBraked: '2,000 kg',
          sprint0100: '6.9 s',
          topSpeed: '244 km/h',
          peakTorque: '350 Nm @ 1,500 rpm',
          passingPunch: { en: 'Effortless · Broad 350 Nm Pull', de: 'Souverän · Breites 350-Nm-Band', ru: 'Уверенный · Широкие 350 Н·м' },
          realWorldFuel: '7.6–8.6 L/100km',
          tankRange: '66 L (~815 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierModHigh',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['EA888 Gen3 Dual-Inj', 'Watch Water Pump'], de: ['EA888 Gen3 Dual', 'Wasserpumpe prüfen'], ru: ['EA888 Gen3 Dual', 'Контроль помпы'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TSI EA888 Gen3 (220 HP)', de: '2.0 TSI EA888 Gen3 (220 PS)', ru: '2.0 TSI EA888 Gen3 (220 л.с.)' } },
                  { k: 'engineCode', v: 'CXDA · 1,984 cc' },
                  { k: 'output', v: { en: '162 kW (220 HP)', de: '162 kW (220 PS)', ru: '162 кВт (220 л.с.)' } }
                ],
                note: { en: 'Mature Gen3 internals paired with dual port+direct injection keep carbon buildup modest.', de: 'Ausgereifte Gen3-Mechanik mit Dual-Einspritzung hält Ablagerungen deutlich geringer.', ru: 'Доработанный Gen3 с двойным впрыском намного меньше страдает от нагара.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@dualInj'
            },
            dossier: {
              en: {
                headline: 'Mature EA888 Gen3 2.0 TSI — Strong Internals, Plastic Water Pump',
                strengths: ['Dual injection drastically slows intake carbon buildup, and timing chain revisions outlast earlier generations.'],
                watchouts: ['Plastic thermostat/water-pump housing leakage and potential aftermarket ECU tuning stress.'],
                beforeYouBuy: [
                  'Inspect coolant reservoir and front lower engine block for dried pink coolant crust.',
                  'Verify stock software, intact exhaust, and documented 10–15k km oil changes.',
                  'Check stamped 60,000 km wet DSG fluid history and smooth cold idle.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Full-synthetic 5W-30/40 oil every 10–15k km', cost: '€210–€290', ifIgnored: 'Accelerated chain & turbo bearing wear', damageCost: '€1,400+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs, coil check & DQ250 DSG oil service', cost: '€490–€680', ifIgnored: 'Boost misfires & harsh DSG shifts', damageCost: '€1,200–€2,000' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Thermostat / water-pump housing replacement', cost: '€580–€880', ifIgnored: 'Sudden coolant loss & overheating', damageCost: '€1,800–€3,200' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'PCV oil separator, camshaft magnet & brake discs', cost: '€520–€850', ifIgnored: 'Oil leaks & rough idle faults', damageCost: '€1,100+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Dual-mass flywheel & front suspension bushes', cost: '€1,150–€1,650', ifIgnored: 'Chassis vibration & uneven tyres', damageCost: '€2,100+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain tensioner kit & turbo oil-line check', cost: '€1,250–€1,850', ifIgnored: 'Chain jump causing valve contact', damageCost: '€3,800–€5,500' }
                ]
              },
              de: {
                headline: 'Ausgereifter EA888 Gen3 — Starke Basis, Kunststoff-Wasserpumpe prüfen',
                strengths: ['Dual-Einspritzung bremst Verkokung stark ein; überarbeitete Steuerkette hält deutlich länger als früher.'],
                watchouts: ['Undichtes Kunststoff-Thermostatgehäuse sowie mögliche Chiptuning-Vorgeschichte.'],
                beforeYouBuy: [
                  'Kühlmittelbehälter und vorderen Block auf rosa Verkrustungen durch Lecks absuchen.',
                  'Serienzustand, Abgasanlage und Ölwechsel alle 10–15 Tkm anhand von Rechnungen prüfen.',
                  '60.000-km-DSG-Ölwechsel und ruhigen Kaltstart ohne Klappern verifizieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Vollsynthetisches Öl alle 10–15 Tkm', cost: '210–290 €', ifIgnored: 'Schnellerer Ketten- und Turboverschleiß', damageCost: '1.400 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen & DQ250-DSG-Ölwechsel', cost: '490–680 €', ifIgnored: 'Zündaussetzer & harte Schaltstöße', damageCost: '1.200–2.000 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Thermostat- / Wasserpumpenmodul erneuern', cost: '580–880 €', ifIgnored: 'Kühlmittelverlust & Überhitzung', damageCost: '1.800–3.200 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Ölabscheider, Nockenwellen-Magnet & Bremsen', cost: '520–850 €', ifIgnored: 'Ölverlust & unrunder Leerlauf', damageCost: '1.100 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Zweimassenschwungrad & Querlenkerlager', cost: '1.150–1.650 €', ifIgnored: 'Vibrationen & Reifenabrieb', damageCost: '2.100 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkettensatz & Turbo-Ölleitungen prüfen', cost: '1.250–1.850 €', ifIgnored: 'Kettenübersprung & Motorschaden', damageCost: '3.800–5.500 €' }
                ]
              },
              ru: {
                headline: 'Зрелый EA888 Gen3 — крепкое железо, внимание к помпе',
                strengths: ['Двойной впрыск заметно снижает нагар на клапанах, а доработанная цепь служит гораздо дольше ранних версий.'],
                watchouts: ['Течь пластикового корпуса термостата с помпой и риск машин после чип-тюнинга.'],
                beforeYouBuy: [
                  'Осмотрите бачок антифриза и переднюю часть блока на розовые следы протечек.',
                  'Убедитесь в стоковой прошивке и частых заменах масла каждые 10–15 тыс. км.',
                  'Проверьте отметки замены масла DSG раз в 60 000 км и тихий холодный запуск.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Синтетическое масло каждые 10–15 тыс. км', cost: '€210–290', ifIgnored: 'Ускоренный износ цепи и турбины', damageCost: '€1 400+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи зажигания и масло DQ250 DSG', cost: '€490–680', ifIgnored: 'Пропуски зажигания и рывки коробки', damageCost: '€1 200–2 000' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Замена модуля термостата и помпы', cost: '€580–880', ifIgnored: 'Потеря антифриза и перегрев', damageCost: '€1 800–3 200' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Маслоотделитель PCV, магнит фазорегулятора и тормоза', cost: '€520–850', ifIgnored: 'Подтёки масла и неровный ХХ', damageCost: '€1 100+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Двухмассовый маховик и сайлентблоки рычагов', cost: '€1 150–1 650', ifIgnored: 'Вибрации и износ шин', damageCost: '€2 100+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Замена комплекта цепи ГРМ и ревизия трубок турбины', cost: '€1 250–1 850', ifIgnored: 'Перескок цепи и ремонт ГБЦ', damageCost: '€3 800–5 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['Proven DQ250 6-DSG', '60k Oil Service'], de: ['Robustes DQ250 DSG', '60-Tkm-Ölwechsel'], ru: ['Надёжный DQ250 DSG', 'Масло 60 ткм'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized MQB', 'Check Rear Bushes'], de: ['Verzinkter MQB', 'Lager prüfen'], ru: ['Оцинкованный MQB', 'Проверить рычаги'] } },
          electronicsReliability: { score: 7.5, badges: { en: ['Solid Pre-FL Bus', 'MIB2 Ready'], de: ['Solides Bordnetz', 'MIB2-Technik'], ru: ['Надёжная сеть', 'Система MIB2'] } },
          rideNoiseComfort: { score: 8.2, badges: { en: ['Quiet ~66 dB', 'DCC Often Fitted'], de: ['Leise ~66 dB', 'Oft mit DCC'], ru: ['Тихие ~66 дБ', 'Часто с DCC'] } },
          interiorQualityFeatures: { score: 8.0, badges: { en: ['Highline Spec', 'Physical Dials'], de: ['Highline-Niveau', 'Echte Drehregler'], ru: ['Отделка Highline', 'Физ. крутилки'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['4.77m Length', '11.7m Turning'], de: ['4,77 m Länge', '11,7 m Wendekreis'], ru: ['Длина 4,77 м', 'Разворот 11,7 м'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] } },
          passengerSpaceErgonomics: { score: 8.8, badges: { en: ['Huge Rear Legroom', '2,786mm Base'], de: ['Riesige Beinfreiheit', '2.786 mm Radstand'], ru: ['Огромный второй ряд', 'База 2 786 мм'] } },
          interiorBootSpace: { score: 9.6, badges: { en: ['650L / 1,780L Boot', '40/20/40 Split'], de: ['650–1.780 L Kofferraum', '40/20/40-Bank'], ru: ['Багажник 650–1 780 л', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 9.5, badges: { en: ['2,000 kg Braked', '100 kg Roof'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 8.6, badges: { en: ['6.9s 0–100 km/h', '244 km/h Vmax'], de: ['6,9 s 0–100 km/h', '244 km/h Spitze'], ru: ['6,9 с до 100 км/ч', '244 км/ч'] } },
          midRangeTorquePassing: { score: 8.4, badges: { en: ['350 Nm @ 1,500', 'Strong Roll-On'], de: ['350 Nm ab 1.500', 'Satter Durchzug'], ru: ['350 Н·м с 1 500', 'Мощный обгон'] } },
          handlingAgility: { score: 7.4, badges: { en: ['Quick FWD', 'Wet Spin Possible'], de: ['Flotter FWD', 'Schlupf bei Nässe'], ru: ['Быстрый FWD', 'Букс в дождь'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['~34.5 m Stop', '340mm Front Discs'], de: ['~34,5 m Bremsweg', '340-mm-Scheiben'], ru: ['~34,5 м торможение', 'Диски 340 мм'] } },
          efficiencyFuel: { score: 5.5, badges: { en: ['7.6–8.6 L/100km', '66L Tank'], de: ['7,6–8,6 L/100km', '66-L-Tank'], ru: ['7,6–8,6 л/100 км', 'Бак 66 л'] } },
          taxInsuranceNorm: { score: 6.5, badges: { en: ['Euro 6 Petrol', 'Higher Class'], de: ['Euro 6 Benziner', 'Höhere Klasse'], ru: ['Euro 6 бензин', 'Высокий класс'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['EA888 + DSG Care', 'Water Pump Risk'], de: ['EA888 & DSG', 'Wasserpumpe'], ru: ['EA888 и DSG', 'Риск помпы'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'DQ250 wet DSG fluid & filter change', de: 'DQ250-DSG-Öl- & Filterwechsel', ru: 'Замена масла и фильтра DQ250' }, cost: '€290–€420' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & brake fluid service', de: 'Zündkerzen & Bremsflüssigkeit', ru: 'Свечи зажигания и тормозная жидкость' }, cost: '€250–€360' }
              ],
              critical: [
                { when: { en: '90,000–130,000 km', de: '90.000–130.000 km', ru: '90–130 тыс. км' }, action: { en: 'Thermostat / water-pump housing leak', de: 'Thermostat- / Wasserpumpengehäuse undicht', ru: 'Течь корпуса термостата и помпы' }, cost: '€580–€880', risk: { en: 'Coolant loss & overheating', de: 'Kühlmittelverlust & Überhitzung', ru: 'Потеря антифриза и перегрев' }, damage: '€1,800–€3,200' },
                { when: { en: '150,000–210,000 km', de: '150.000–210.000 km', ru: '150–210 тыс. км' }, action: { en: 'Dual-mass flywheel (DMF) wear', de: 'Zweimassenschwungrad (ZMS) verschlissen', ru: 'Износ двухмассового маховика (ДММ)' }, cost: '€850–€1,250', risk: { en: 'Vibration & gearbox bearing stress', de: 'Vibrationen & Getriebeschaden', ru: 'Вибрации и нагрузка на КПП' }, damage: '€1,600–€2,400' }
              ]
            }
          },
          depreciationResale: { score: 8.9, badges: { en: ['Sleeper Demand', 'Good Retention'], de: ['Beliebter Sleeper', 'Guter Restwert'], ru: ['Любим энтузиастами', 'Держит цену'] } }
        }
      },
      {
        id: '2.0-tsi-280-4m',
        defaultGearboxId: '7-dsg-wet',
        gearboxes: [{ id: '7-dsg-wet', isDefault: true }],
        buyerFitGroup: 'awd-flagship',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 280,
        drivetrain: 'AWD',
        shortTitle: 'PASSAT B8 2.0 TSI 4M (280)',
        fullName: '2015–2023 VW Passat B8 Variant 2.0 TSI 4Motion (280)',
        engineBadge: '2.0L TSI 4M • 280 HP',
        engineSubLabel: {
          en: '2.0 TSI CJXA / DNUA / DNFE (05/2015–11/2023) • AWD',
          de: '2.0 TSI CJXA / DNUA / DNFE (05/2015–11/2023) • AWD',
          ru: '2.0 TSI CJXA / DNUA / DNFE (05/2015–11/2023) • AWD'
        },
        originalMsrp: { en: '€48,900 New', de: '48.900 € Neu', ru: '€48 900 новый' },
        estUsedPrice: '€26,900',
        perkLabel: { en: 'Flagship Sleeper • 5.5s Sprint & Haldex 4Motion', de: 'Top-Sleeper • 5,5 s auf 100 & 4Motion Allrad', ru: 'Флагман-слипер • 5,5 с и полный привод 4Motion' },
        remarkablePositives: {
          en: [
            'Blistering 5.5s sprint in a subtle family estate',
            'Surefooted Haldex 4Motion traction in all weather',
            '650 L / 1,780 L Variant boot & 2,200 kg tow',
            '340mm brakes and composed DCC-ready chassis',
            'Strong collector/enthusiast resale demand'
          ],
          de: [
            'Beeindruckende 5,5 s auf 100 im dezenten Kombi',
            'Souveräne Haldex-4Motion-Traktion bei jedem Wetter',
            '650–1.780 L Kofferraum & 2.200 kg Anhängelast',
            '340-mm-Bremse & souveränes DCC-Fahrwerk',
            'Starke Nachfrage bei Kennern & sehr wertstabil'
          ],
          ru: [
            'Разгон 5,5 с до 100 в скромном семейном кузове',
            'Уверенный полный привод Haldex 4Motion',
            'Багажник 650–1 780 л и прицеп 2 200 кг',
            'Тормоза 340 мм и собранное шасси DCC',
            'Высокий спрос у знатоков и отличная ликвидность'
          ]
        },
        notableNegatives: {
          en: [
            'Thirsty 8.6–9.8 L/100km everyday petrol bills',
            'Highest insurance, brake, and 18/19" tyre costs',
            'Plastic water pump & Haldex pump maintenance',
            'Many used cars carry aftermarket tuning history',
            'Firm ride on optional 19" R-Line alloy wheels'
          ],
          de: [
            '8,6–9,8 L/100km Praxisverbrauch spürbar höher',
            'Höchste Steuer & Versicherung sowie Bremsenkosten',
            'Wasserpumpe & Haldex-Ölwechsel müssen sitzen',
            'Viele Gebrauchtwagen mit Tuning-Vorgeschichte',
            'Mit 19-Zoll-R-Line-Felgen spürbar straffer'
          ],
          ru: [
            'Реальный расход 8,6–9,8 л/100 км ощутимо выше',
            'Самые дорогие страховка, тормоза и шины 18–19"',
            'Требует внимания к помпе и муфте Haldex',
            'Многие машины на рынке подвергались тюнингу',
            'На 19-дюймовых дисках R-Line ход жёстче'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L TSI 4Motion (280 HP)', de: '2.0L TSI 4Motion (280 PS)', ru: '2.0L TSI 4Motion (280 л.с.)' },
          forcedInduction: '@turbo',
          injection: '@dualInj',
          timingDrive: '@chain',
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          driveline: '@awdHaldex',
          tractionDiff: { en: 'AWD · Haldex Gen5 4Motion', de: 'Allrad · Haldex 5 4Motion', ru: 'AWD · Haldex 5 4Motion' },
          towingBraked: '2,200 kg',
          sprint0100: '5.5 s',
          topSpeed: '250 km/h',
          peakTorque: '350 Nm @ 1,700 rpm',
          passingPunch: { en: 'Explosive · High-Boost 280 HP', de: 'Druckvoll · Starke 280 PS Reserve', ru: 'Мощный · Уверенные 280 л.с.' },
          realWorldFuel: '8.6–9.8 L/100km',
          tankRange: '66 L (~715 km)',
          euroNorm: 'Euro 6 / 6d',
          taxInsurance: '@tierHigh',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.9,
            badges: { en: ['Forged-Grade EA888', 'Check Stock Tune'], de: ['Starker EA888', 'Tuning prüfen'], ru: ['Крепкий EA888', 'Проверить сток'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TSI EA888 Gen3/Evo4 (272–280 HP)', de: '2.0 TSI EA888 Gen3/Evo4 (272–280 PS)', ru: '2.0 TSI EA888 Gen3/Evo4 (272–280 л.с.)' } },
                  { k: 'engineCode', v: 'CJXA / DNUA / DNFE · 1,984 cc' },
                  { k: 'output', v: { en: '200–206 kW (272–280 HP)', de: '200–206 kW (272–280 PS)', ru: '200–206 кВт (272–280 л.с.)' } }
                ],
                note: { en: 'Performance-spec EA888 with reinforced pistons and larger turbo; durable when kept stock and serviced early.', de: 'Verstärkte Performance-Basis mit größerem Lader; im Serienzustand sehr belastbar bei häufigem Ölwechsel.', ru: 'Усиленная версия EA888 с крупной турбиной; надёжна в стоке при частой замене масла.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@dualInj'
            },
            dossier: {
              en: {
                headline: 'Flagship EA888 2.0 TSI 4Motion — Built Strong, Buy Unmodified',
                strengths: ['Reinforced internals and large wet-clutch DSG handle everyday high-speed cruising effortlessly.'],
                watchouts: ['Plastic water-pump seepage, Haldex pump screen clogging, and hidden Stage 1/2 remap wear.'],
                beforeYouBuy: [
                  'Verify stock ECU status, clean coolant level, and zero pink crust around the thermostat housing.',
                  'Check stamped DSG and 3-year Haldex 4Motion oil-change invoices.',
                  'Test full-lock slow turns in a car park to confirm silent Haldex engagement.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Full-synthetic oil every 10k km & brake checks', cost: '€240–€340', ifIgnored: 'Thermal varnish & turbo wear', damageCost: '€1,800+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs, DSG + Haldex fluid & screen clean', cost: '€640–€890', ifIgnored: 'FWD-only Haldex failure & harsh shifts', damageCost: '€1,500–€2,600' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Thermostat / water-pump housing replacement', cost: '€620–€920', ifIgnored: 'Sudden coolant loss & overheating', damageCost: '€2,200–€3,800' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: '340mm brake discs, pads & DCC damper check', cost: '€850–€1,450', ifIgnored: 'Longer stopping distances & floaty ride', damageCost: '€2,100+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Dual-mass flywheel & propshaft flex-disc wear', cost: '€1,250–€1,800', ifIgnored: 'Driveline vibration under boost', damageCost: '€2,400+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain kit & turbo bearing inspection', cost: '€1,400–€2,100', ifIgnored: 'Chain jump & severe engine damage', damageCost: '€4,500–€6,500' }
                ]
              },
              de: {
                headline: 'Topmodell EA888 2.0 TSI 4Motion — Sehr stark, unverbastelt kaufen',
                strengths: ['Verstärktes Innenleben und nasses DSG verkraften hohes Reisetempo souverän.'],
                watchouts: ['Undichte Kunststoff-Wasserpumpe, zugesetztes Haldex-Sieb und verstecktes Chiptuning.'],
                beforeYouBuy: [
                  'Seriensoftware bestätigen und Kühlmittelbereich auf rosa Verkrustungen absuchen.',
                  'Rechnungen für DSG- und 3-jährige Haldex-Allrad-Ölwechsel kontrollieren.',
                  'Bei vollem Lenkeinschlag langsam anfahren und auf ruhige Haldex-Sperre achten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel alle 10 Tkm & Bremsenprüfung', cost: '240–340 €', ifIgnored: 'Ölkohle & Turboverschleiß', damageCost: '1.800 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen, DSG- & Haldex-Ölwechsel inkl. Sieb', cost: '640–890 €', ifIgnored: 'Ausfall Allrad & Schaltstöße', damageCost: '1.500–2.600 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Thermostat- / Wasserpumpenmodul erneuern', cost: '620–920 €', ifIgnored: 'Kühlmittelverlust & Überhitzung', damageCost: '2.200–3.800 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: '340-mm-Bremsen & DCC-Dämpfer prüfen', cost: '850–1.450 €', ifIgnored: 'Längerer Bremsweg & Poltern', damageCost: '2.100 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'ZMS & Kardanwellen-Hardyscheibe prüfen', cost: '1.250–1.800 €', ifIgnored: 'Vibrationen unter Volllast', damageCost: '2.400 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkettensatz & Turbolader prüfen', cost: '1.400–2.100 €', ifIgnored: 'Kettenübersprung & Motorschaden', damageCost: '4.500–6.500 €' }
                ]
              },
              ru: {
                headline: 'Флагманский EA888 2.0 TSI 4Motion — крепкий, ищите сток',
                strengths: ['Усиленное железо и мокрый DSG спокойно выдерживают высокие скорости на трассе.'],
                watchouts: ['Течи пластиковой помпы, загрязнение сетки насоса Haldex и следы чип-тюнинга.'],
                beforeYouBuy: [
                  'Проверьте отсутствие чипа и сухую область вокруг корпуса термостата.',
                  'Сверьте отметки замены масла в DSG и муфте Haldex раз в 3 года.',
                  'Развернитесь с вывернутым рулём — привод должен работать тихо, без рывков.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло каждые 10 тыс. км и контроль тормозов', cost: '€240–340', ifIgnored: 'Нагар и износ турбины', damageCost: '€1 800+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи, масло DSG и Haldex с чисткой сетки', cost: '€640–890', ifIgnored: 'Отказ полного привода и рывки', damageCost: '€1 500–2 600' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Замена модуля термостата и помпы', cost: '€620–920', ifIgnored: 'Потеря антифриза и перегрев', damageCost: '€2 200–3 800' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Тормоза 340 мм и проверка стоек DCC', cost: '€850–1 450', ifIgnored: 'Рост тормозного пути и стуки', damageCost: '€2 100+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Маховик ДММ и эластичная муфта кардана', cost: '€1 250–1 800', ifIgnored: 'Вибрации под нагрузкой', damageCost: '€2 400+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Комплект цепи ГРМ и ревизия турбины', cost: '€1 400–2 100', ifIgnored: 'Перескок цепи и капиталка', damageCost: '€4 500–6 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['Wet DSG + Haldex', 'Service Both'], de: ['Nass-DSG + Allrad', 'Beides warten'], ru: ['Мокрый DSG + AWD', 'Обслуживать оба'] } },
          buildQualityRust: { score: 7.9, badges: { en: ['Galvanized MQB', 'Check Rear Bushes'], de: ['Verzinkter MQB', 'Lager prüfen'], ru: ['Оцинкованный MQB', 'Проверить рычаги'] } },
          electronicsReliability: { score: 7.2, badges: { en: ['Complex Flagship', 'DCC Sensors'], de: ['Viele Helfer', 'DCC-Sensoren'], ru: ['Сложная база', 'Датчики DCC'] } },
          rideNoiseComfort: { score: 8.0, badges: { en: ['Quiet ~66 dB', 'Firm on 19"'], de: ['Leise ~66 dB', 'Straff auf 19"'], ru: ['Тихие ~66 дБ', 'Жёстче на 19"'] } },
          interiorQualityFeatures: { score: 8.2, badges: { en: ['Top-Spec Cabin', 'Sport Options'], de: ['Top-Ausstattung', 'Oft R-Line'], ru: ['Богатый салон', 'Часто R-Line'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['4.77m Length', '11.7m Turning'], de: ['4,77 m Länge', '11,7 m Wendekreis'], ru: ['Длина 4,77 м', 'Разворот 11,7 м'] } },
          safetyProtection: { score: 8.5, badges: { en: ['5★ Euro NCAP', 'AWD Stability'], de: ['5★ Euro NCAP', 'Allrad-Stabilität'], ru: ['5★ Euro NCAP', 'Полный привод'] } },
          passengerSpaceErgonomics: { score: 8.8, badges: { en: ['Huge Rear Legroom', '2,786mm Base'], de: ['Riesige Beinfreiheit', '2.786 mm Radstand'], ru: ['Огромный второй ряд', 'База 2 786 мм'] } },
          interiorBootSpace: { score: 9.6, badges: { en: ['650L / 1,780L Boot', '40/20/40 Split'], de: ['650–1.780 L Kofferraum', '40/20/40-Bank'], ru: ['Багажник 650–1 780 л', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 9.5, badges: { en: ['2,200 kg Braked', '100 kg Roof'], de: ['2.200 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 200 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 9.6, badges: { en: ['5.5s 0–100 km/h', '250 km/h Vmax'], de: ['5,5 s 0–100 km/h', '250 km/h Spitze'], ru: ['5,5 с до 100 км/ч', '250 км/ч'] } },
          midRangeTorquePassing: { score: 8.4, badges: { en: ['350 Nm High-Boost', 'Zero-Lag Pass'], de: ['350 Nm + 280 PS', 'Müheloser Sprint'], ru: ['350 Н·м + 280 л.с.', 'Мгновенный обгон'] } },
          handlingAgility: { score: 7.9, badges: { en: ['Haldex 4Motion', 'All-Weather Grip'], de: ['Haldex 4Motion', 'Top-Traktion'], ru: ['Haldex 4Motion', 'Любая погода'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['~34.2 m Stop', '340mm Front Discs'], de: ['~34,2 m Bremsweg', '340-mm-Scheiben'], ru: ['~34,2 м торможение', 'Диски 340 мм'] } },
          efficiencyFuel: { score: 4.4, badges: { en: ['8.6–9.8 L/100km', '~715 km Range'], de: ['8,6–9,8 L/100km', '~715 km Reichweite'], ru: ['8,6–9,8 л/100 км', '~715 км запас'] } },
          taxInsuranceNorm: { score: 5.7, badges: { en: ['Euro 6/6d', 'Top Insurance'], de: ['Euro 6/6d', 'Hohe Klasse'], ru: ['Euro 6/6d', 'Дорогая страховка'] } },
          maintenanceRepairCosts: {
            score: 7.1,
            badges: { en: ['DSG + Haldex Care', 'Pricey Brakes'], de: ['DSG & Haldex', 'Teure Bremsen'], ru: ['DSG и Haldex', 'Дорогие тормоза'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' }, action: { en: 'Wet DSG + Haldex 4Motion fluid service', de: 'Nass-DSG- & Haldex-Ölwechsel inkl. Sieb', ru: 'Замена масла DSG и Haldex с сеткой' }, cost: '€420–€590' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & brake fluid flush', de: 'Zündkerzen & Bremsflüssigkeit', ru: 'Свечи зажигания и тормозная жидкость' }, cost: '€270–€380' }
              ],
              critical: [
                { when: { en: '90,000–130,000 km', de: '90.000–130.000 km', ru: '90–130 тыс. км' }, action: { en: 'Thermostat / water-pump housing leak', de: 'Thermostat- / Wasserpumpenmodul undicht', ru: 'Течь модуля термостата и помпы' }, cost: '€620–€920', risk: { en: 'Coolant loss & overheating', de: 'Kühlmittelverlust & Überhitzung', ru: 'Потеря антифриза и перегрев' }, damage: '€2,200–€3,800' },
                { when: { en: '90,000–150,000 km', de: '90.000–150.000 km', ru: '90–150 тыс. км' }, action: { en: 'Haldex AWD pump failure (FWD only)', de: 'Haldex-Ladepumpe defekt (nur FWD)', ru: 'Отказ насоса Haldex (только передний привод)' }, cost: '€480–€760', risk: { en: 'Lost AWD traction & clutch burn', de: 'Kein Allrad & Kupplungsschaden', ru: 'Потеря полного привода и износ муфты' }, damage: '€1,600+' }
              ]
            }
          },
          depreciationResale: { score: 9.1, badges: { en: ['Enthusiast Icon', 'Strong Retention'], de: ['Kenner-Liebling', 'Sehr wertstabil'], ru: ['Редкий слипер', 'Отлично держит цену'] } }
        }
      },
      {
        id: '1.6-tdi-120',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '7-dsg-dry',
            estUsedPrice: '€14,200',
            specOverrides: { sprint0100: '11.0 s', topSpeed: '204 km/h', realWorldFuel: '4.6–5.4 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 5.7, badges: { en: ['11.0s 0–100 km/h'], de: ['11,0 s 0–100 km/h'], ru: ['11,0 с до 100 км/ч'] } },
              efficiencyFuel: { score: 8.6, badges: { en: ['4.6–5.4 L/100km'], de: ['4,6–5,4 L/100km'], ru: ['4,6–5,4 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-tdi',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 120,
        drivetrain: 'FWD',
        shortTitle: 'PASSAT B8 1.6 TDI (120)',
        fullName: '2014–2019 VW Passat B8 Variant 1.6 TDI (120)',
        engineBadge: '1.6L TDI • 120 HP',
        engineSubLabel: {
          en: '1.6 TDI DCXA / DCZA (11/2014–06/2019) • FWD',
          de: '1.6 TDI DCXA / DCZA (11/2014–06/2019) • FWD',
          ru: '1.6 TDI DCXA / DCZA (11/2014–06/2019) • FWD'
        },
        originalMsrp: { en: '€30,450 New', de: '30.450 € Neu', ru: '€30 450 новый' },
        estUsedPrice: '€13,500',
        perkLabel: { en: 'Budget Fleet Commuter • 1,300 km Range', de: 'Sparsamster B8-Diesel • 1.300 km Reichweite', ru: 'Самый экономный дизель • 1 300 км на баке' },
        remarkablePositives: {
          en: [
            'Lowest fuel burn: real 4.5–5.3 L/100km',
            'Over 1,300 km practical range on 66 L tank',
            'Huge 650 L / 1,780 L Variant boot & legroom',
            'Low purchase entry price & cheaper tax than 2.0',
            'Proven 6-MT avoids DQ200 dry-clutch worries'
          ],
          de: [
            'Niedrigster Verbrauch: echte 4,5–5,3 L/100km',
            'Über 1.300 km Praxisreichweite mit 66-L-Tank',
            'Riesiger 650–1.780 L Kofferraum & viel Fondplatz',
            'Günstiger Einstieg & niedrigere Steuer als 2.0 TDI',
            'Robuste 6-Gang umgeht DQ200-Risiken komplett'
          ],
          ru: [
            'Минимальный расход: реальные 4,5–5,3 л/100 км',
            'Более 1 300 км запаса хода на баке 66 л',
            'Огромный багажник 650–1 780 л и просторный салон',
            'Низкая цена входа и налог ниже 2.0 TDI',
            'Механика 6-МКПП избавляет от рисков DQ200'
          ]
        },
        notableNegatives: {
          en: [
            'Leisurely 11.0s sprint when fully loaded',
            'Optional dry DQ200 DSG dislikes stop-go traffic',
            'EGR cooler, DPF & injector checks essential',
            'Often paired with sparse Trendline fleet trims',
            'Most buyers prefer the stronger 2.0 TDI 150'
          ],
          de: [
            'Gemächliche 11,0 s wirken voll beladen zäh',
            'Optionales trockenes DQ200 mag keinen Dauerstau',
            'AGR-Kühler, DPF & Injektoren genau prüfen',
            'Oft in schlichter Trendline-Flottenausstattung',
            'Weniger gesucht als der souveränere 2.0 TDI 150'
          ],
          ru: [
            'Разгон 11,0 с кажется вялым с полной загрузкой',
            'Опциональный сухой DQ200 не любит пробки',
            'Требует проверки EGR, DPF и форсунок',
            'Часто встречается в бедных комплектациях',
            'Менее востребован, чем мощный 2.0 TDI 150'
          ]
        },
        specOverrides: {
          engineName: { en: '1.6L TDI (120 HP)', de: '1.6L TDI (120 PS)', ru: '1.6L TDI (120 л.с.)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '11.0 s',
          topSpeed: '204 km/h',
          peakTorque: '250 Nm @ 1,500 rpm',
          passingPunch: { en: 'Modest · Relaxed Cruiser', de: 'Moderat · Ruhiger Gleiter', ru: 'Спокойная · Для трассы' },
          realWorldFuel: '4.5–5.3 L/100km',
          tankRange: '66 L (~1,345 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: { en: ['EA288 Belt Drive', 'Check EGR & Injectors'], de: ['EA288 Zahnriemen', 'AGR & Injektoren prüfen'], ru: ['EA288 ремень ГРМ', 'Проверить EGR'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.6 TDI EA288 (120 HP)', de: '1.6 TDI EA288 (120 PS)', ru: '1.6 TDI EA288 (120 л.с.)' } },
                  { k: 'engineCode', v: 'DCXA / DCZA · 1,598 cc' },
                  { k: 'output', v: { en: '88 kW (120 HP)', de: '88 kW (120 PS)', ru: '88 кВт (120 л.с.)' } }
                ],
                note: { en: 'Very frugal belt-driven EA288 four-cylinder built for flat-rate motorway commuting.', de: 'Sehr sparsamer EA288-Zahnriemendiesel für ruhige Pendler- und Langstrecken.', ru: 'Очень экономичный ременной дизель EA288 для спокойных поездок по трассе.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Frugal 1.6 TDI EA288 — Great Economy, Modest Load Reserves',
                strengths: ['Delivers 1,300+ km tank range with simple belt drive and lower road tax than 2.0 TDI.'],
                watchouts: ['EGR valve/cooler clogging, switchable water-pump sleeve faults, and Bosch injector knock on high-mileage cars.'],
                beforeYouBuy: [
                  'Listen at cold idle for uneven diesel clatter or misfiring suggesting worn injectors.',
                  'Check stamped timing-belt service if older than 8–10 years or near 180–210k km.',
                  'Verify clean coolant expansion tank and regular highway DPF regeneration.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Clean 5W-30 oil & annual diesel filter check', cost: '€190–€260', ifIgnored: 'Injector wear & soot buildup', damageCost: '€900+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Fuel filter, brake fluid & EGR soot check', cost: '€200–€290', ifIgnored: 'Blocked DPF & fuel-pump stress', damageCost: '€1,100–€1,800' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'EGR cooler / valve cleaning or replacement', cost: '€650–€1,050', ifIgnored: 'Limp mode & failed emissions test', damageCost: '€1,500+' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Clutch kit + DMF refresh on high-mileage cars', cost: '€820–€1,200', ifIgnored: 'Heavy pedal & gearbox vibration', damageCost: '€1,600+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Timing belt kit + switchable water pump', cost: '€620–€890', ifIgnored: 'Belt snap or overheating damage', damageCost: '€2,800–€4,200' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'DPF cleaning/replacement & injector overhaul', cost: '€1,100–€1,950', ifIgnored: 'Turbo back-pressure & no-start', damageCost: '€2,800+' }
                ]
              },
              de: {
                headline: 'Sparsamer 1.6 TDI EA288 — Geringer Durst, ruhiges Tempo',
                strengths: ['Über 1.300 km Reichweite, Zahnriemen-Technik und günstigere Steuer als der 2.0 TDI.'],
                watchouts: ['AGR-Ventil/Kühler verkokt, schaltbare Wasserpumpe klemmt teils und Injektoren altern bei Kurzstrecke.'],
                beforeYouBuy: [
                  'Im Kaltlauf auf gleichmäßigen Dieselklang ohne Nageln oder Aussetzer achten.',
                  'Zahnriemen-Wechsel bei über 8–10 Jahren oder nahe 180–210 Tkm belegen lassen.',
                  'Kühlmittelbehälter auf Sauberkeit und regelmäßige Autobahn-Nutzung prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: '5W-30-Ölwechsel & Kraftstofffilter prüfen', cost: '190–260 €', ifIgnored: 'Injektor-Verschleiß & Ruß', damageCost: '900 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Kraftstofffilter, Bremsflüssigkeit & AGR-Check', cost: '200–290 €', ifIgnored: 'DPF-Überlastung & Pumpenschaden', damageCost: '1.100–1.800 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'AGR-Kühler / Ventil reinigen oder tauschen', cost: '650–1.050 €', ifIgnored: 'Notlauf & AU-Probleme', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kupplungssatz & ZMS erneuern', cost: '820–1.200 €', ifIgnored: 'Vibrationen & Getriebeschaden', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Zahnriemensatz + schaltbare Wasserpumpe', cost: '620–890 €', ifIgnored: 'Riemenriss oder Überhitzung', damageCost: '2.800–4.200 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'DPF-Reinigung & Injektor-Überholung', cost: '1.100–1.950 €', ifIgnored: 'Turbolader-Gegendruck & Ausfall', damageCost: '2.800 €+' }
                ]
              },
              ru: {
                headline: 'Экономичный 1.6 TDI EA288 — рекордный запас хода, спокойный нрав',
                strengths: ['Свыше 1 300 км на баке, надёжный ремень ГРМ и налог ниже, чем у 2.0 TDI.'],
                watchouts: ['Загрязнение EGR, клин шторки помпы и износ форсунок на больших пробегах.'],
                beforeYouBuy: [
                  'На холодном ходу послушайте ровность работы без цоканья форсунок.',
                  'Проверьте замену ремня ГРМ, если машине 8–10 лет или пробег близок к 180–210 тыс. км.',
                  'Убедитесь в чистоте расширительного бачка и наличии трассовой эксплуатации.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло 5W-30 и проверка топливного фильтра', cost: '€190–260', ifIgnored: 'Износ форсунок и нагар', damageCost: '€900+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Топливный фильтр, тормозная жидкость и EGR', cost: '€200–290', ifIgnored: 'Забитый DPF и износ ТНВД', damageCost: '€1 100–1 800' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Чистка или замена охладителя и клапана EGR', cost: '€650–1 050', ifIgnored: 'Аварийный режим и ошибки', damageCost: '€1 500+' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Замена сцепления и маховика ДММ', cost: '€820–1 200', ifIgnored: 'Вибрации и нагрузка на КПП', damageCost: '€1 600+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Комплект ремня ГРМ и водяной насос', cost: '€620–890', ifIgnored: 'Обрыв ремня или перегрев', damageCost: '€2 800–4 200' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Чистка/замена DPF и ревизия форсунок', cost: '€1 100–1 950', ifIgnored: 'Противодавление на турбину', damageCost: '€2 800+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['Robust 6-MT', 'DQ200 Opt.'], de: ['Robuste 6-Gang', 'DQ200 optional'], ru: ['Надёжная 6-МКПП', 'DQ200 опц.'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized MQB', 'Check Fleet Wear'], de: ['Verzinkter MQB', 'Zustand prüfen'], ru: ['Оцинкованный MQB', 'Проверить износ'] } },
          electronicsReliability: { score: 7.5, badges: { en: ['Solid Pre-FL Bus', 'MIB2 Ready'], de: ['Solides Bordnetz', 'MIB2-Technik'], ru: ['Надёжная сеть', 'Система MIB2'] } },
          rideNoiseComfort: { score: 7.9, badges: { en: ['Quiet ~66.5 dB', 'Light Diesel Hum'], de: ['Leise ~66,5 dB', 'Leichtes Brummen'], ru: ['Тихие ~66,5 дБ', 'Лёгкий рокот'] } },
          interiorQualityFeatures: { score: 7.6, badges: { en: ['Physical Dials', 'Basic Fleet Trim'], de: ['Echte Drehregler', 'Oft Basis-Trim'], ru: ['Физ. крутилки', 'Часто база'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['4.77m Length', '11.7m Turning'], de: ['4,77 m Länge', '11,7 m Wendekreis'], ru: ['Длина 4,77 м', 'Разворот 11,7 м'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] } },
          passengerSpaceErgonomics: { score: 8.8, badges: { en: ['Huge Rear Legroom', '2,786mm Base'], de: ['Riesige Beinfreiheit', '2.786 mm Radstand'], ru: ['Огромный второй ряд', 'База 2 786 мм'] } },
          interiorBootSpace: { score: 9.6, badges: { en: ['650L / 1,780L Boot', '40/20/40 Split'], de: ['650–1.780 L Kofferraum', '40/20/40-Bank'], ru: ['Багажник 650–1 780 л', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 8.4, badges: { en: ['1,500 kg Braked', '100 kg Roof'], de: ['1.500 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 1 500 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 5.5, badges: { en: ['11.0s 0–100 km/h', '204 km/h Vmax'], de: ['11,0 s 0–100 km/h', '204 km/h Spitze'], ru: ['11,0 с до 100 км/ч', '204 км/ч'] } },
          midRangeTorquePassing: { score: 6.7, badges: { en: ['250 Nm @ 1,500', 'Modest Top End'], de: ['250 Nm ab 1.500', 'Wenig Reserve'], ru: ['250 Н·м с 1 500', 'Скромный верх'] } },
          handlingAgility: { score: 7.1, badges: { en: ['Light Nose', 'Neutral MQB'], de: ['Leichte Front', 'Neutraler MQB'], ru: ['Лёгкий передок', 'Понятный MQB'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['~35.0 m Stop', '4× Disc Brakes'], de: ['~35,0 m Bremsweg', '4× Scheiben'], ru: ['~35,0 м торможение', '4× диски'] } },
          efficiencyFuel: { score: 8.7, badges: { en: ['4.5–5.3 L/100km', '~1,345 km Range'], de: ['4,5–5,3 L/100km', '~1.345 km Reichweite'], ru: ['4,5–5,3 л/100 км', '~1 345 км запас'] } },
          taxInsuranceNorm: { score: 7.5, badges: { en: ['Euro 6 Diesel', 'Low 1.6L Tax'], de: ['Euro 6 Diesel', 'Günstige 1.6-Steuer'], ru: ['Euro 6 дизель', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['Belt @ 210k km', 'EGR Watchout'], de: ['Riemen 210 Tkm', 'AGR beachten'], ru: ['Ремень 210 ткм', 'Контроль EGR'] },
            repairGuide: {
              routine: [
                { when: { en: '180,000–210,000 km / 8–10 yrs', de: '180.000–210.000 km / 8–10 Jahre', ru: '180–210 тыс. км / 8–10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz + Wasserpumpe wechseln', ru: 'Замена ремня ГРМ и помпы' }, cost: '€620–€890' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Fuel filter & brake fluid flush', de: 'Kraftstofffilter & Bremsflüssigkeit', ru: 'Топливный фильтр и тормозная жидкость' }, cost: '€170–€250' }
              ],
              critical: [
                { when: { en: '90,000–130,000 km', de: '90.000–130.000 km', ru: '90–130 тыс. км' }, action: { en: 'EGR cooler / valve soot clogging', de: 'AGR-Kühler / Ventil verkokt', ru: 'Закоксовывание охладителя и клапана EGR' }, cost: '€650–€1,050', risk: { en: 'Limp mode & DPF stress', de: 'Notlauf & DPF-Belastung', ru: 'Аварийный режим и перегрузка DPF' }, damage: '€1,500+' },
                { when: { en: '140,000–200,000 km', de: '140.000–200.000 km', ru: '140–200 тыс. км' }, action: { en: 'Dual-mass flywheel (DMF) wear', de: 'Zweimassenschwungrad (ZMS) verschlissen', ru: 'Износ двухмассового маховика (ДММ)' }, cost: '€820–€1,200', risk: { en: 'Vibration & gearbox bearing stress', de: 'Vibrationen & Getriebeschaden', ru: 'Вибрации и нагрузка на КПП' }, damage: '€1,600+' }
              ]
            }
          },
          depreciationResale: { score: 8.7, badges: { en: ['Budget Entry', 'Steady Demand'], de: ['Günstiger Einstieg', 'Solide Nachfrage'], ru: ['Доступный вход', 'Ровный спрос'] } }
        }
      },
      {
        id: '2.0-tdi-190',
        defaultGearboxId: '7-dsg-wet',
        gearboxes: [
          { id: '7-dsg-wet', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€17,400',
            specOverrides: { sprint0100: '7.9 s', topSpeed: '235 km/h', realWorldFuel: '5.3–6.1 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.1, badges: { en: ['Robust 6-MT', 'Zero DSG Risk'], de: ['Robuste 6-Gang', 'Ohne DSG-Risiko'], ru: ['Надёжная 6-МКПП', 'Без риска DSG'] } },
              accelerationOvertaking: { score: 7.6, badges: { en: ['7.9s 0–100 km/h'], de: ['7,9 s 0–100 km/h'], ru: ['7,9 с до 100 км/ч'] } },
              efficiencyFuel: { score: 7.9, badges: { en: ['5.3–6.1 L/100km'], de: ['5,3–6,1 L/100km'], ru: ['5,3–6,1 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-tdi',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 190,
        drivetrain: 'FWD',
        shortTitle: 'PASSAT B8 2.0 TDI (190)',
        fullName: '2014–2020 VW Passat B8 Variant 2.0 TDI (190)',
        engineBadge: '2.0L TDI • 190 HP',
        engineSubLabel: {
          en: '2.0 TDI DDAA / DFCA / DFHA (11/2014–08/2020) • FWD',
          de: '2.0 TDI DDAA / DFCA / DFHA (11/2014–08/2020) • FWD',
          ru: '2.0 TDI DDAA / DFCA / DFHA (11/2014–08/2020) • FWD'
        },
        originalMsrp: { en: '€37,450 New', de: '37.450 € Neu', ru: '€37 450 новый' },
        estUsedPrice: '€18,800',
        perkLabel: { en: 'Autobahn Sweet Spot • 400 Nm & 1,100+ km', de: 'Autobahn-Liebling • 400 Nm & 1.100+ km', ru: 'Оптимум для трассы • 400 Н·м и 1 100+ км' },
        remarkablePositives: {
          en: [
            'Effortless 400 Nm torque & 7.9s sprint',
            'Real 5.4–6.2 L/100km & ~1,135 km range',
            'Huge 650 L / 1,780 L Variant boot & 2,000 kg tow',
            'Quiet Autobahn cruiser with Highline options',
            'Top long-distance resale demand in Germany'
          ],
          de: [
            'Souveräne 400 Nm & flotte 7,9 s auf 100 km/h',
            'Echte 5,4–6,2 L/100km & ~1.135 km Reichweite',
            '650–1.780 L Kofferraum & 2.000 kg Anhängelast',
            'Leiser Autobahngleiter, oft gut ausgestattet',
            'Sehr beliebter Langstrecken-Gebrauchtwagen'
          ],
          ru: [
            'Мощные 400 Н·м и бодрые 7,9 с до 100 км/ч',
            'Реальные 5,4–6,2 л/100 км и запас ~1 135 км',
            'Багажник 650–1 780 л и прицеп 2 000 кг',
            'Тихий крейсер, часто в богатых комплектациях',
            'Очень высокий спрос на вторичном рынке'
          ]
        },
        notableNegatives: {
          en: [
            'AdBlue SCR sensors & EGR cooler soot watchouts',
            'Dual-mass flywheel wears past 160,000 km',
            'Wet DSG oil service required every 60–80k km',
            'Switchable water-pump sleeve can stick',
            'Short city commutes shorten DPF lifespan'
          ],
          de: [
            'AdBlue-SCR-Sensoren & AGR-Kühler beachten',
            'Zweimassenschwungrad verschleißt ab 160 Tkm',
            'Nass-DSG-Ölwechsel alle 60–80 Tkm einplanen',
            'Schaltbare Wasserpumpe neigt zum Klemmen',
            'Kurzstrecken verkürzen die DPF-Lebensdauer'
          ],
          ru: [
            'Датчики AdBlue SCR и охладитель EGR — зоны риска',
            'Двухмассовый маховик устаёт после 160 тыс. км',
            'Замена масла в мокром DSG каждые 60–80 тыс. км',
            'Известны случаи клина шторки водяной помпы',
            'Короткие поездки сокращают ресурс DPF'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L TDI (190 HP)', de: '2.0L TDI (190 PS)', ru: '2.0L TDI (190 л.с.)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          towingBraked: '2,000 kg',
          sprint0100: '7.9 s',
          topSpeed: '235 km/h',
          peakTorque: '400 Nm @ 1,900 rpm',
          passingPunch: { en: 'Effortless · Strong 400 Nm Pull', de: 'Souverän · Satte 400 Nm', ru: 'Уверенный · Мощные 400 Н·м' },
          realWorldFuel: '5.4–6.2 L/100km',
          tankRange: '66 L (~1,135 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.7,
            badges: { en: ['Proven 190 EA288', 'Watch SCR & EGR'], de: ['Starker 190 EA288', 'SCR & AGR prüfen'], ru: ['Крепкий 190 EA288', 'SCR и EGR'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TDI EA288 (190 HP)', de: '2.0 TDI EA288 (190 PS)', ru: '2.0 TDI EA288 (190 л.с.)' } },
                  { k: 'engineCode', v: 'DDAA / DFCA / DFHA · 1,968 cc' },
                  { k: 'output', v: { en: '140 kW (190 HP)', de: '140 kW (190 PS)', ru: '140 кВт (190 л.с.)' } }
                ],
                note: { en: 'Upgraded 190 HP EA288 diesel combines 400 Nm overtaking pull with proven belt-driven durability.', de: 'Der 190-PS-EA288 kombiniert 400 Nm Überholkraft mit langlebiger Zahnriemen-Technik.', ru: 'Версия EA288 на 190 л.с. сочетает тягу 400 Н·м и надёжный ременной привод ГРМ.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'High-Output 2.0 TDI 190 — Germany’s Autobahn Benchmark Diesel',
                strengths: ['400 Nm of torque and a robust cast-iron block deliver effortless 250,000+ km motorway longevity.'],
                watchouts: ['AdBlue NOx sensors, EGR cooler soot buildup, and switchable water-pump sleeve faults.'],
                beforeYouBuy: [
                  'Verify clean coolant level and check whether the timing belt + water pump were replaced near 180–210k km.',
                  'Confirm no AdBlue warning countdowns or stored SCR heater/sensor faults.',
                  'Listen at cold idle for dual-mass flywheel clatter and test smooth DSG shifts.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '5W-30 oil every 15k km & annual fuel filter check', cost: '€210–€290', ifIgnored: 'Diluted oil & turbo wear', damageCost: '€1,200+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Wet DSG oil & filter + fuel filter service', cost: '€450–€620', ifIgnored: 'Harsh shifts & injector stress', damageCost: '€1,400–€2,200' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'AdBlue NOx sensor / heater or EGR cleaning', cost: '€580–€1,050', ifIgnored: 'AdBlue no-start countdown or limp mode', damageCost: '€1,600+' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Dual-mass flywheel (DMF) & front bushes', cost: '€1,150–€1,650', ifIgnored: 'Driveline vibration & tyre wear', damageCost: '€2,200+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Timing belt kit + switchable water pump', cost: '€690–€990', ifIgnored: 'Belt snap or overheating', damageCost: '€3,200–€4,800' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'DPF cleaning/replacement & turbo inspection', cost: '€1,150–€1,950', ifIgnored: 'High back-pressure & turbo failure', damageCost: '€2,900+' }
                ]
              },
              de: {
                headline: 'Starker 2.0 TDI 190 — Deutschlands Autobahn-Referenzdiesel',
                strengths: ['400 Nm und ein robuster Graugussblock sorgen für souveräne 250.000+ km auf Langstrecken.'],
                watchouts: ['AdBlue-NOx-Sensoren, verkokter AGR-Kühler und klemmende schaltbare Wasserpumpe.'],
                beforeYouBuy: [
                  'Kühlmittel prüfen und Zahnriemen- samt Wasserpumpenwechsel nahe 180–210 Tkm belegen lassen.',
                  'Sicherstellen, dass keine AdBlue-Restreichweiten- oder SCR-Fehlermeldungen vorliegen.',
                  'Im Kaltlauf auf ZMS-Klappern achten und geschmeidige DSG-Gangwechsel testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: '5W-30-Ölwechsel alle 15 Tkm & Filtercheck', cost: '210–290 €', ifIgnored: 'Ölverdünnung & Turboverschleiß', damageCost: '1.200 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Nass-DSG-Ölservice & Kraftstofffilter', cost: '450–620 €', ifIgnored: 'Schaltstöße & Injektor-Last', damageCost: '1.400–2.200 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'AdBlue-NOx-Sensor oder AGR-Kühler reinigen', cost: '580–1.050 €', ifIgnored: 'Startblockade oder Notlauf', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Zweimassenschwungrad (ZMS) & Querlenker', cost: '1.150–1.650 €', ifIgnored: 'Vibrationen & Reifenabrieb', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Zahnriemensatz + schaltbare Wasserpumpe', cost: '690–990 €', ifIgnored: 'Riemenriss oder Überhitzung', damageCost: '3.200–4.800 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'DPF-Reinigung & Turbolader-Prüfung', cost: '1.150–1.950 €', ifIgnored: 'Gegendruck & Turboschaden', damageCost: '2.900 €+' }
                ]
              },
              ru: {
                headline: 'Мощный 2.0 TDI 190 — эталонный дизель для трассы',
                strengths: ['Тяга 400 Н·м и чугунный блок обеспечивают лёгкий пробег за 250 000 км на трассе.'],
                watchouts: ['Датчики NOx системы AdBlue, закоксовывание EGR и клин шторки помпы.'],
                beforeYouBuy: [
                  'Проверьте чистоту антифриза и чеки замены ремня ГРМ с помпой к 180–210 тыс. км.',
                  'Убедитесь в отсутствии ошибок AdBlue и предупреждений о блокировке запуска.',
                  'Послушайте двухмассовый маховик на холодную и проверьте мягкость DSG.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло 5W-30 каждые 15 тыс. км и фильтр', cost: '€210–290', ifIgnored: 'Разжижение масла и износ турбины', damageCost: '€1 200+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло мокрого DSG и топливный фильтр', cost: '€450–620', ifIgnored: 'Толчки и нагрузка на форсунки', damageCost: '€1 400–2 200' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Датчик NOx AdBlue или чистка EGR', cost: '€580–1 050', ifIgnored: 'Блокировка запуска или аварийный режим', damageCost: '€1 600+' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Маховик ДММ и передние рычаги', cost: '€1 150–1 650', ifIgnored: 'Вибрации и износ шин', damageCost: '€2 200+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Комплект ремня ГРМ и водяной насос', cost: '€690–990', ifIgnored: 'Обрыв ремня или перегрев', damageCost: '€3 200–4 800' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Чистка DPF и ревизия турбокомпрессора', cost: '€1 150–1 950', ifIgnored: 'Противодавление и износ турбины', damageCost: '€2 900+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['Smooth DQ381 7-DSG', 'Wet Clutch'], de: ['Feines DQ381 7-DSG', 'Nasskupplung'], ru: ['Плавный DQ381 7-DSG', 'Мокрое сцепление'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized MQB', 'Check Fleet Wear'], de: ['Verzinkter MQB', 'Zustand prüfen'], ru: ['Оцинкованный MQB', 'Проверить износ'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Check SCR Sensors', 'MIB2/MIB3'], de: ['SCR-Sensoren prüfen', 'MIB2/MIB3'], ru: ['Проверить SCR', 'MIB2/MIB3'] } },
          rideNoiseComfort: { score: 8.2, badges: { en: ['Quiet ~66 dB', 'Autobahn Poise'], de: ['Leise ~66 dB', 'Spurtreuer Gleiter'], ru: ['Тихие ~66 дБ', 'Тихий крейсер'] } },
          interiorQualityFeatures: { score: 8.0, badges: { en: ['Well-Equipped', 'Physical Dials VFL'], de: ['Gute Ausstattung', 'Drehregler VFL'], ru: ['Богатая база', 'Крутилки дорест.'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['4.77m Length', '11.7m Turning'], de: ['4,77 m Länge', '11,7 m Wendekreis'], ru: ['Длина 4,77 м', 'Разворот 11,7 м'] } },
          safetyProtection: { score: 8.3, badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] } },
          passengerSpaceErgonomics: { score: 8.8, badges: { en: ['Huge Rear Legroom', '2,786mm Base'], de: ['Riesige Beinfreiheit', '2.786 mm Radstand'], ru: ['Огромный второй ряд', 'База 2 786 мм'] } },
          interiorBootSpace: { score: 9.6, badges: { en: ['650L / 1,780L Boot', '40/20/40 Split'], de: ['650–1.780 L Kofferraum', '40/20/40-Bank'], ru: ['Багажник 650–1 780 л', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 9.5, badges: { en: ['2,000 kg Braked', '100 kg Roof'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 7.9, badges: { en: ['7.9s 0–100 km/h', '235 km/h Vmax'], de: ['7,9 s 0–100 km/h', '235 km/h Spitze'], ru: ['7,9 с до 100 км/ч', '235 км/ч'] } },
          midRangeTorquePassing: { score: 9.2, badges: { en: ['400 Nm @ 1,900', 'Strong Pass'], de: ['400 Nm ab 1.900', 'Starker Durchzug'], ru: ['400 Н·м с 1 900', 'Уверенный обгон'] } },
          handlingAgility: { score: 7.3, badges: { en: ['Composed MQB', 'Strong Grip'], de: ['Souveräner MQB', 'Gute Traktion'], ru: ['Собранный MQB', 'Хороший зацеп'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['~34.8 m Stop', '312mm Front Discs'], de: ['~34,8 m Bremsweg', '312-mm-Scheiben'], ru: ['~34,8 м торможение', 'Диски 312 мм'] } },
          efficiencyFuel: { score: 7.8, badges: { en: ['5.4–6.2 L/100km', '~1,135 km Range'], de: ['5,4–6,2 L/100km', '~1.135 km Reichweite'], ru: ['5,4–6,2 л/100 км', '~1 135 км запас'] } },
          taxInsuranceNorm: { score: 6.8, badges: { en: ['Euro 6 Diesel', 'Moderate Tax'], de: ['Euro 6 Diesel', 'Mittlere Steuer'], ru: ['Euro 6 дизель', 'Средний налог'] } },
          maintenanceRepairCosts: {
            score: 7.4,
            badges: { en: ['Belt @ 210k km', 'SCR & DSG Care'], de: ['Riemen 210 Tkm', 'SCR & DSG pflegen'], ru: ['Ремень 210 ткм', 'SCR и DSG'] },
            repairGuide: {
              routine: [
                { when: { en: '180,000–210,000 km / 8–10 yrs', de: '180.000–210.000 km / 8–10 Jahre', ru: '180–210 тыс. км / 8–10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz + Wasserpumpe wechseln', ru: 'Замена ремня ГРМ и помпы' }, cost: '€690–€990' },
                { when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' }, action: { en: 'Wet DSG fluid & filter service', de: 'Nass-DSG-Öl- & Filterwechsel', ru: 'Замена масла и фильтра мокрого DSG' }, cost: '€310–€450' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'AdBlue NOx sensor / SCR heater fault', de: 'AdBlue-NOx-Sensor / SCR-Heizung defekt', ru: 'Датчик NOx / подогреватель AdBlue' }, cost: '€580–€1,050', risk: { en: 'No-start countdown lock', de: 'AdBlue-Startblockade', ru: 'Блокировка запуска' }, damage: '€1,600+' },
                { when: { en: '150,000–210,000 km', de: '150.000–210.000 km', ru: '150–210 тыс. км' }, action: { en: 'Dual-mass flywheel (DMF) wear', de: 'Zweimassenschwungrad (ZMS) verschlissen', ru: 'Износ двухмассового маховика (ДММ)' }, cost: '€850–€1,250', risk: { en: 'Vibration & gearbox bearing stress', de: 'Vibrationen & Getriebeschaden', ru: 'Вибрации и нагрузка на КПП' }, damage: '€1,600–€2,400' }
              ]
            }
          },
          depreciationResale: { score: 8.9, badges: { en: ['High Liquidity', 'Fast Seller'], de: ['Sehr gefragt', 'Schnell verkauft'], ru: ['Высокий спрос', 'Быстрая продажа'] } }
        }
      },
      {
        id: '2.0-tdi-evo-200',
        defaultGearboxId: '7-dsg-wet',
        gearboxes: [{ id: '7-dsg-wet', isDefault: true }],
        buyerFitGroup: 'diesel-tdi',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 200,
        drivetrain: 'FWD',
        shortTitle: 'PASSAT B8 2.0 TDI EVO (200)',
        fullName: '2020–2023 VW Passat B8 Variant 2.0 TDI Evo (200)',
        engineBadge: '2.0L TDI Evo • 200 HP',
        engineSubLabel: {
          en: '2.0 TDI Evo 147 kW (09/2020–11/2023) • FWD',
          de: '2.0 TDI Evo 147 kW (09/2020–11/2023) • FWD',
          ru: '2.0 TDI Evo 147 kW (09/2020–11/2023) • FWD'
        },
        originalMsrp: { en: '€44,900 New', de: '44.900 € Neu', ru: '€44 900 новый' },
        estUsedPrice: '€28,900',
        perkLabel: { en: 'Late-Facelift Apex Diesel • 400 Nm + Euro 6d', de: 'Top-Facelift-Diesel • 400 Nm & Euro 6d', ru: 'Топ-дизель рестайлинга • 400 Н·м и Euro 6d' },
        remarkablePositives: {
          en: [
            'Cleanest high-output Euro 6d twin-dosing TDI',
            'Brisk 7.6s sprint & 400 Nm passing torque',
            'Real 5.3–6.1 L/100km & ~1,160 km tank range',
            'Late-FL Travel Assist & IQ.Light Matrix LED',
            'Peak desirability among late-model B8 buyers'
          ],
          de: [
            'Stärkster Euro-6d-Twin-Dosing-Diesel der Reihe',
            'Flotte 7,6 s auf 100 & souveräne 400 Nm',
            'Echte 5,3–6,1 L/100km & ~1.160 km Reichweite',
            'Moderne Travel-Assist- & IQ.Light-Technik',
            'Höchste Begehrlichkeit bei späten B8-Käufern'
          ],
          ru: [
            'Самый мощный Euro 6d Twin-Dosing в серии',
            'Быстрые 7,6 с до 100 и тяга 400 Н·м',
            'Реальные 5,3–6,1 л/100 км и ~1 160 км запаса',
            'Доступны Travel Assist и фары IQ.Light Matrix',
            'Максимум спроса среди поздних Passat B8'
          ]
        },
        notableNegatives: {
          en: [
            'Twin-dosing SCR hardware expensive if faulty',
            '2020+ MIB3 touch climate sliders lack lighting',
            'Highest used price among FWD diesel models',
            'Oil-consumption & coolant checks advised early',
            'DQ381 mechatronics pressure sensors to watch'
          ],
          de: [
            'Twin-Dosing-SCR-Technik teuer im Schadensfall',
            'Unbeleuchtete MIB3-Klima-Touch-Leisten',
            'Teuerster Frontantriebs-Diesel im Einkauf',
            'Ölstand & Kühlmittel bei Gebrauchtkauf prüfen',
            'DQ381-Drucksensoren können sporadisch ausfallen'
          ],
          ru: [
            'Дорогая система Twin-Dosing SCR при ремонте',
            'Сенсорные ползунки климата MIB3 без подсветки',
            'Самый дорогой переднеприводный дизель',
            'Проверяйте расход масла и уровень антифриза',
            'Возможны сбои датчиков давления DQ381'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L TDI Evo (200 HP)', de: '2.0L TDI Evo (200 PS)', ru: '2.0L TDI Evo (200 л.с.)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          towingBraked: '2,000 kg',
          sprint0100: '7.6 s',
          topSpeed: '238 km/h',
          peakTorque: '400 Nm @ 1,750 rpm',
          passingPunch: { en: 'Strong · Rapid 400 Nm Surge', de: 'Kräftig · Direkte 400 Nm', ru: 'Мощный · Быстрые 400 Н·м' },
          realWorldFuel: '5.3–6.1 L/100km',
          tankRange: '66 L (~1,160 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.5,
            badges: { en: ['EA288 Evo 200 HP', 'Check Oil & SCR'], de: ['EA288 Evo 200 PS', 'Öl & SCR prüfen'], ru: ['EA288 Evo 200 л.с.', 'Масло и SCR'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TDI EA288 Evo (200 HP)', de: '2.0 TDI EA288 Evo (200 PS)', ru: '2.0 TDI EA288 Evo (200 л.с.)' } },
                  { k: 'engineCode', v: 'EA288 evo (147 kW) · 1,968 cc' },
                  { k: 'output', v: { en: '147 kW (200 HP)', de: '147 kW (200 PS)', ru: '147 кВт (200 л.с.)' } }
                ],
                note: { en: 'Aluminum-block EA288 Evo with dual AdBlue SCR catalysts replaces the older 190 HP unit.', de: 'Alu-Block EA288 Evo mit doppeltem SCR-Kat ersetzt den älteren 190-PS-Diesel.', ru: 'Алюминиевый блок EA288 Evo с двойным SCR-катализатором сменил версию 190 л.с.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Late-Facelift 2.0 TDI Evo 200 — Fast, Clean & Complex',
                strengths: ['Delivers 238 km/h Autobahn pace with ultra-low twin-dosing NOx emissions and ~5.7 L/100km economy.'],
                watchouts: ['Early 2020–2021 builds warrant oil-level checks; twin-dosing AdBlue sensors and DQ381 pressure sensors can cost €600–€1,200.'],
                beforeYouBuy: [
                  'Ask the seller about oil top-ups between services and inspect exhaust tailpipe soot cleanliness.',
                  'Check for clean MIB3 software operation, SOS module status, and zero AdBlue warnings.',
                  'Verify DQ381 smooth 1–2–3 shifting with no transmission emergency history.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '0W-20/5W-30 oil every 15k km & monitor oil level', cost: '€220–€310', ifIgnored: 'Low oil stress & turbo bearing wear', damageCost: '€1,400+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Preventive DQ381 DSG oil & fuel filter service', cost: '€460–€640', ifIgnored: 'Sensor stress & harsh shifts', damageCost: '€1,400–€2,200' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Twin-dosing SCR NOx sensor / AdBlue injector', cost: '€580–€1,100', ifIgnored: 'AdBlue countdown no-start lock', damageCost: '€1,700+' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'DQ381 mechatronics sensor & front suspension bushes', cost: '€850–€1,450', ifIgnored: 'Limp mode & uneven tyre wear', damageCost: '€2,100+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Timing belt kit + water pump replacement', cost: '€720–€1,020', ifIgnored: 'Belt snap or overheating', damageCost: '€3,500–€5,200' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'DPF cleaning & high-mileage turbo inspection', cost: '€1,200–€2,000', ifIgnored: 'Back-pressure & turbo failure', damageCost: '€3,100+' }
                ]
              },
              de: {
                headline: 'Später 2.0 TDI Evo 200 — Schnell, sauber & technikreich',
                strengths: ['238 km/h Reisetempo mit Twin-Dosing-Abgasreinigung und rund 5,7 L/100km Praxisverbrauch.'],
                watchouts: ['Frühe 2020–2021er auf Ölverbrauch prüfen; Twin-Dosing-Sensoren und DQ381-Drucksensoren sind kostspielig.'],
                beforeYouBuy: [
                  'Nach Öl-Nachfüllungen zwischen Intervallen fragen und Endrohre auf Ruß prüfen.',
                  'MIB3-Infotainment, SOS-Notrufmodul und AdBlue-Status auf Fehlerfreiheit testen.',
                  'Geschmeidige 1–2–3-Schaltwechsel des DQ381 ohne Notlauf-Historie prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel alle 15 Tkm & Ölstand beobachten', cost: '220–310 €', ifIgnored: 'Ölmangel & Turboverschleiß', damageCost: '1.400 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Vorbeugender DQ381-Ölwechsel & Kraftstofffilter', cost: '460–640 €', ifIgnored: 'Sensorstress & harte Wechsel', damageCost: '1.400–2.200 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Twin-Dosing NOx-Sensor / AdBlue-Düse', cost: '580–1.100 €', ifIgnored: 'Startblockade durch AdBlue', damageCost: '1.700 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'DQ381-Drucksensoren & Querlenkerlager', cost: '850–1.450 €', ifIgnored: 'Notlauf & Reifenabrieb', damageCost: '2.100 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Zahnriemensatz + Wasserpumpe erneuern', cost: '720–1.020 €', ifIgnored: 'Riemenriss oder Überhitzung', damageCost: '3.500–5.200 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'DPF-Reinigung & Turbolader-Check', cost: '1.200–2.000 €', ifIgnored: 'Gegendruck & Turboschaden', damageCost: '3.100 €+' }
                ]
              },
              ru: {
                headline: 'Поздний 2.0 TDI Evo 200 — быстрый, чистый и технологичный',
                strengths: ['Скорость 238 км/ч с двойной очисткой Twin-Dosing и расходом около 5,7 л/100 км.'],
                watchouts: ['Ранние машины 2020–2021 гг. требуют контроля уровня масла; дороги датчики SCR и DQ381.'],
                beforeYouBuy: [
                  'Уточните расход масла между ТО и проверьте чистоту выхлопных патрубков.',
                  'Проверьте стабильность MIB3, модуля SOS и отсутствие ошибок AdBlue.',
                  'Убедитесь в мягкой работе DQ381 на 1–2–3 передачах без аварийного режима.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло каждые 15 тыс. км и контроль уровня', cost: '€220–310', ifIgnored: 'Масляное голодание турбины', damageCost: '€1 400+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Профилактика масла DQ381 и топливный фильтр', cost: '€460–640', ifIgnored: 'Рывки и износ датчиков', damageCost: '€1 400–2 200' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Датчик NOx / форсунка AdBlue Twin-Dosing', cost: '€580–1 100', ifIgnored: 'Блокировка запуска по AdBlue', damageCost: '€1 700+' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Датчики DQ381 и сайлентблоки рычагов', cost: '€850–1 450', ifIgnored: 'Аварийный режим и износ шин', damageCost: '€2 100+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Комплект ремня ГРМ и водяной насос', cost: '€720–1 020', ifIgnored: 'Обрыв ремня или перегрев', damageCost: '€3 500–5 200' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Чистка DPF и ревизия турбокомпрессора', cost: '€1 200–2 000', ifIgnored: 'Противодавление и износ турбины', damageCost: '€3 100+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['Smooth DQ381 7-DSG', 'Wet Clutch'], de: ['Feines DQ381 7-DSG', 'Nasskupplung'], ru: ['Плавный DQ381 7-DSG', 'Мокрое сцепление'] } },
          buildQualityRust: { score: 7.9, badges: { en: ['Galvanized MQB', 'Youngest Fleet'], de: ['Verzinkter MQB', 'Jüngste Baujahre'], ru: ['Оцинкованный MQB', 'Самые свежие'] } },
          electronicsReliability: { score: 7.0, badges: { en: ['MIB3 + Twin-Dosing', 'Check Software'], de: ['MIB3 & SCR prüfen', 'Software wichtig'], ru: ['MIB3 и SCR', 'Важно ПО'] } },
          rideNoiseComfort: { score: 8.3, badges: { en: ['Quiet ~66 dB', 'FL Acoustics'], de: ['Leise ~66 dB', 'FL-Dämmung'], ru: ['Тихие ~66 дБ', 'Шумоизоляция'] } },
          interiorQualityFeatures: { score: 7.8, badges: { en: ['High-Spec Cabin', 'Touch Sliders 20+'], de: ['Top-Ausstattung', 'Touch-Leisten ab 20'], ru: ['Богатый салон', 'Сенсор с 2020'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['4.77m Length', '11.7m Turning'], de: ['4,77 m Länge', '11,7 m Wendekreis'], ru: ['Длина 4,77 м', 'Разворот 11,7 м'] } },
          safetyProtection: { score: 8.5, badges: { en: ['5★ Euro NCAP', 'Travel Assist Opt.'], de: ['5★ Euro NCAP', 'Travel Assist opt.'], ru: ['5★ Euro NCAP', 'Опц. Travel Assist'] } },
          passengerSpaceErgonomics: { score: 8.8, badges: { en: ['Huge Rear Legroom', '2,786mm Base'], de: ['Riesige Beinfreiheit', '2.786 mm Radstand'], ru: ['Огромный второй ряд', 'База 2 786 мм'] } },
          interiorBootSpace: { score: 9.6, badges: { en: ['650L / 1,780L Boot', '40/20/40 Split'], de: ['650–1.780 L Kofferraum', '40/20/40-Bank'], ru: ['Багажник 650–1 780 л', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 9.5, badges: { en: ['2,000 kg Braked', '100 kg Roof'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 8.1, badges: { en: ['7.6s 0–100 km/h', '238 km/h Vmax'], de: ['7,6 s 0–100 km/h', '238 km/h Spitze'], ru: ['7,6 с до 100 км/ч', '238 км/ч'] } },
          midRangeTorquePassing: { score: 9.2, badges: { en: ['400 Nm @ 1,750', 'Effortless Surge'], de: ['400 Nm ab 1.750', 'Direkter Druck'], ru: ['400 Н·м с 1 750', 'Мгновенная тяга'] } },
          handlingAgility: { score: 7.3, badges: { en: ['Composed MQB', 'Strong Grip'], de: ['Souveräner MQB', 'Gute Traktion'], ru: ['Собранный MQB', 'Хороший зацеп'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['~34.8 m Stop', '312mm Front Discs'], de: ['~34,8 m Bremsweg', '312-mm-Scheiben'], ru: ['~34,8 м торможение', 'Диски 312 мм'] } },
          efficiencyFuel: { score: 7.9, badges: { en: ['5.3–6.1 L/100km', '~1,160 km Range'], de: ['5,3–6,1 L/100km', '~1.160 km Reichweite'], ru: ['5,3–6,1 л/100 км', '~1 160 км запас'] } },
          taxInsuranceNorm: { score: 7.0, badges: { en: ['Euro 6d Diesel', 'Twin-Dosing SCR'], de: ['Euro 6d Diesel', 'Twin-Dosing SCR'], ru: ['Euro 6d дизель', 'Twin-Dosing SCR'] } },
          maintenanceRepairCosts: {
            score: 7.3,
            badges: { en: ['Belt @ 210k km', 'Pricey SCR/DSG'], de: ['Riemen 210 Tkm', 'SCR & DSG teuer'], ru: ['Ремень 210 ткм', 'Дорогие SCR/DSG'] },
            repairGuide: {
              routine: [
                { when: { en: '180,000–210,000 km / 8–10 yrs', de: '180.000–210.000 km / 8–10 Jahre', ru: '180–210 тыс. км / 8–10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz + Wasserpumpe wechseln', ru: 'Замена ремня ГРМ и помпы' }, cost: '€720–€1,020' },
                { when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' }, action: { en: 'Preventive DQ381 wet DSG oil & filter', de: 'Vorbeugender DQ381-DSG-Ölwechsel', ru: 'Профилактика масла DQ381 DSG' }, cost: '€310–€450' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'Twin-dosing SCR NOx sensor / AdBlue pump', de: 'Twin-Dosing NOx-Sensor / AdBlue-Pumpe', ru: 'Датчик NOx / насос AdBlue Twin-Dosing' }, cost: '€580–€1,100', risk: { en: 'AdBlue countdown no-start lock', de: 'AdBlue-Startblockade', ru: 'Блокировка запуска' }, damage: '€1,700+' },
                { when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' }, action: { en: 'DQ381 mechatronics pressure sensor', de: 'DQ381-Mechatronik-Drucksensor', ru: 'Датчик давления мехатроника DQ381' }, cost: '€650–€1,200', risk: { en: 'Limp mode & lost gears', de: 'Notlauf & Gangausfall', ru: 'Аварийный режим коробки' }, damage: '€1,500–€2,200' }
              ]
            }
          },
          depreciationResale: { score: 9.2, badges: { en: ['Apex FL Diesel', 'Top Retention'], de: ['Top-Facelift-Diesel', 'Sehr wertstabil'], ru: ['Топ рестайлинга', 'Отлично держит цену'] } }
        }
      },
      {
        id: '2.0-tdi-biturbo-240',
        defaultGearboxId: '7-dsg-wet-hd',
        gearboxes: [{ id: '7-dsg-wet-hd', isDefault: true }],
        buyerFitGroup: 'awd-flagship',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 240,
        drivetrain: 'AWD',
        shortTitle: 'PASSAT B8 BiTDI (240)',
        fullName: '2014–2020 VW Passat B8 Variant 2.0 BiTDI 4Motion (240)',
        engineBadge: '2.0L BiTDI 4M • 240 HP',
        engineSubLabel: {
          en: '2.0 BiTDI CUAA (11/2014–08/2020) • AWD',
          de: '2.0 BiTDI CUAA (11/2014–08/2020) • AWD',
          ru: '2.0 BiTDI CUAA (11/2014–08/2020) • AWD'
        },
        originalMsrp: { en: '€46,950 New', de: '46.950 € Neu', ru: '€46 950 новый' },
        estUsedPrice: '€23,900',
        perkLabel: { en: '500 Nm Autobahn Legend • DQ500 + 4Motion', de: '500-Nm-Legende • DQ500 & 4Motion Allrad', ru: 'Легенда 500 Н·м • DQ500 и полный привод' },
        remarkablePositives: {
          en: [
            'Monster 500 Nm twin-turbo torque & 6.3s sprint',
            'Overbuilt DQ500 7-DSG & Haldex 4Motion grip',
            '650 L / 1,780 L Variant boot & 2,200 kg tow',
            'Remarkable 6.1–7.0 L/100km for 240 HP AWD',
            'Cult-status resale demand — discontinued after 2020'
          ],
          de: [
            'Brachiale 500 Nm Biturbo & 6,3 s auf 100 km/h',
            'Robustes DQ500-Getriebe & 4Motion-Traktion',
            '650–1.780 L Kofferraum & 2.200 kg Anhängelast',
            'Faire 6,1–7,0 L/100km trotz 240 PS & Allrad',
            'Kult-Status auf dem Markt (seit 2020 eingestellt)'
          ],
          ru: [
            'Безумные 500 Н·м битурбо и разгон 6,3 с',
            'Неубиваемый DQ500 и полный привод 4Motion',
            'Багажник 650–1 780 л и прицеп 2 200 кг',
            'Умеренные 6,1–7,0 л/100 км для 240 л.с. AWD',
            'Культовый статус после снятия с производства'
          ]
        },
        notableNegatives: {
          en: [
            'Complex bi-turbo boost plumbing & EGR repairs',
            'Expensive DSG, Haldex, brake & tyre servicing',
            'Heavy nose under sharp braking & tight bends',
            'AdBlue NOx sensor faults common on early builds',
            'High tax/insurance and rare clean low-km cars'
          ],
          de: [
            'Komplexe Biturbo-Peripherie & teurer AGR-Tausch',
            'Teurer Service (DQ500, Haldex, 340-mm-Bremse)',
            'Schwerere Front bei schnellen Kurvenwechseln',
            'AdBlue-NOx-Sensoren bei frühen Jahrgängen anfällig',
            'Hohe Fixkosten & selten gepflegt unter 120 Tkm'
          ],
          ru: [
            'Сложный битурбо-наддув и дорогой ремонт EGR',
            'Дорогое ТО (DQ500, Haldex, тормоза 340 мм)',
            'Тяжёлый передок в резких поворотах',
            'На ранних выпусках страдают датчики NOx AdBlue',
            'Высокий налог и мало машин с малым пробегом'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L BiTDI 4Motion (240 HP)', de: '2.0L BiTDI 4Motion (240 PS)', ru: '2.0L BiTDI 4Motion (240 л.с.)' },
          forcedInduction: '@twinTurbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          driveline: '@awdHaldex',
          tractionDiff: { en: 'AWD · Haldex Gen5 4Motion', de: 'Allrad · Haldex 5 4Motion', ru: 'AWD · Haldex 5 4Motion' },
          towingBraked: '2,200 kg',
          sprint0100: '6.3 s',
          topSpeed: '238 km/h',
          peakTorque: '500 Nm @ 1,750 rpm',
          passingPunch: { en: 'Immense · 500 Nm Twin-Turbo Surge', de: 'Brachial · 500 Nm Biturbo-Schub', ru: 'Колоссальная · 500 Н·м битурбо' },
          realWorldFuel: '6.1–7.0 L/100km',
          tankRange: '66 L (~1,005 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierHigh',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.1,
            badges: { en: ['500 Nm BiTDI CUAA', 'Complex Boost'], de: ['500 Nm BiTDI CUAA', 'Komplexer Lader'], ru: ['500 Н·м BiTDI CUAA', 'Сложный битурбо'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 BiTDI EA288 (240 HP Twin-Turbo)', de: '2.0 BiTDI EA288 (240 PS Biturbo)', ru: '2.0 BiTDI EA288 (240 л.с. битурбо)' } },
                  { k: 'engineCode', v: 'CUAA · 1,968 cc' },
                  { k: 'output', v: { en: '176 kW (240 HP)', de: '176 kW (240 PS)', ru: '176 кВт (240 л.с.)' } }
                ],
                note: { en: 'Two-stage sequential twin-turbo diesel delivering 500 Nm; mechanically sturdy core, pricey peripheral repairs.', de: 'Zweistufiger Register-Biturbo mit 500 Nm; robuster Kernblock, teure Anbauteile bei Defekt.', ru: 'Двухступенчатый битурбо на 500 Н·м; крепкий блок, но дорогая навесная обвязка.' }
              },
              forcedInduction: {
                specs: [
                  { k: 'forcedInduction', v: { en: 'Two-Stage Sequential Bi-Turbo (VGT + High-Press)', de: 'Zweistufiger Register-Biturbo', ru: 'Двухступенчатый битурбокомпрессор' } },
                  { k: 'boostCooling', v: { en: 'Water-to-Air Intercooler', de: 'Wasser-Ladeluftkühler', ru: 'Водяной интеркулер' } }
                ],
                note: { en: 'Zero lag across the rev range, but twin turbos and extra valves demand strict oil and cool-down care.', de: 'Kein Turboloch, aber zwei Lader und Klappen verlangen konsequente Öl- und Kaltfahr-Pflege.', ru: 'Нет турбоямы, но два нагнетателя требуют частой замены масла и остывания.' }
              },
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'CUAA 2.0 BiTDI — Cult 500 Nm Cruiser With High Peripheral Bills',
                strengths: ['Reinforced core block and overbuilt DQ500 DSG deliver relentless towing and Autobahn overtaking.'],
                watchouts: ['Sequential bi-turbo actuators, EGR cooler leaks, AdBlue sensors, and pricey high-pressure coolant repairs.'],
                beforeYouBuy: [
                  'Demand stamped 60k km DQ500 DSG, Haldex 4Motion, and 15k km engine oil service invoices.',
                  'Check for uniform boost acceleration from 1,500–4,000 rpm with zero limp-mode history or exhaust soot.',
                  'Verify timing belt & water pump replacement if older than 8–10 yrs or approaching 180–210k km.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '5W-30 oil every 10–15k km & gentle warm-up', cost: '€240–€330', ifIgnored: 'Accelerated twin-turbo bearing wear', damageCost: '€2,400+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'DQ500 DSG + Haldex 4Motion fluid & filter service', cost: '€420–€590', ifIgnored: 'AWD loss & harsh DSG shifts', damageCost: '€1,800–€2,900' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'EGR cooler / AdBlue NOx sensor replacement', cost: '€750–€1,350', ifIgnored: 'No-start lock or coolant leak into EGR', damageCost: '€2,200+' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Dual-mass flywheel, 340mm brakes & DCC dampers', cost: '€1,450–€2,250', ifIgnored: 'Heavy vibration & long braking', damageCost: '€2,900+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Timing belt kit + water pump replacement', cost: '€820–€1,180', ifIgnored: 'Belt snap destroying engine head', damageCost: '€4,500–€6,500' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Bi-turbo assembly, boost valves & DPF overhaul', cost: '€2,200–€3,600', ifIgnored: 'Boost collapse & severe oil smoke', damageCost: '€4,800+' }
                ]
              },
              de: {
                headline: 'CUAA 2.0 BiTDI — Kultiger 500-Nm-Gleiter mit hohen Teilekosten',
                strengths: ['Verstärkter Rumpfmotor und robustes DQ500-DSG glänzen bei Zuglast und Autobahntempo.'],
                watchouts: ['Biturbo-Klappen/Lader, AGR-Kühler, AdBlue-Sensoren und enger Motorraum treiben Werkstattrechnungen.'],
                beforeYouBuy: [
                  'Lückenlose Nachweise für DQ500-DSG-, Haldex-Allrad- und 15-Tkm-Ölwechsel verlangen.',
                  'Durchgehend satten Druckaufbau von 1.500–4.000/min ohne Rußwolken oder Notlauf testen.',
                  'Zahnriemen- und Wasserpumpenwechsel nahe 180–210 Tkm oder 8–10 Jahren belegen lassen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel alle 10–15 Tkm & warm/kaltfahren', cost: '240–330 €', ifIgnored: 'Schneller Biturbo-Verschleiß', damageCost: '2.400 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'DQ500-DSG- & Haldex-Ölwechsel inkl. Sieb', cost: '420–590 €', ifIgnored: 'Allrad-Ausfall & harte Wechsel', damageCost: '1.800–2.900 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'AGR-Kühler / AdBlue-NOx-Sensoren erneuern', cost: '750–1.350 €', ifIgnored: 'Startblockade oder Wasserverlust', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'ZMS, 340-mm-Bremse & DCC-Dämpfer', cost: '1.450–2.250 €', ifIgnored: 'Vibrationen & längerer Bremsweg', damageCost: '2.900 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Zahnriemensatz + Wasserpumpe wechseln', cost: '820–1.180 €', ifIgnored: 'Riemenriss & Motorschaden', damageCost: '4.500–6.500 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Biturbo-Einheit, Ventile & DPF überholen', cost: '2.200–3.600 €', ifIgnored: 'Ladedruckverlust & Rauch', damageCost: '4.800 €+' }
                ]
              },
              ru: {
                headline: 'CUAA 2.0 BiTDI — культовый 500 Н·м, но дорогое обслуживание',
                strengths: ['Усиленный блок и крепчайший робот DQ500 созданы для прицепов и автобанов.'],
                watchouts: ['Сложные актуаторы битурбо, охладитель EGR, датчики AdBlue и тесная компоновка.'],
                beforeYouBuy: [
                  'Требуйте чеки замен масла в DQ500, муфте Haldex и двигателе каждые 15 тыс. км.',
                  'Проверьте ровную мощную тягу с 1 500 до 4 000 об/мин без дыма и аварийного режима.',
                  'Подтвердите замену ремня ГРМ и помпы к 180–210 тыс. км или 8–10 годам.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло 5W-30 каждые 10–15 тыс. км и прогрев', cost: '€240–330', ifIgnored: 'Износ подшипников битурбо', damageCost: '€2 400+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло DQ500 DSG и Haldex с чисткой сетки', cost: '€420–590', ifIgnored: 'Отказ AWD и рывки DSG', damageCost: '€1 800–2 900' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Охладитель EGR / датчики NOx AdBlue', cost: '€750–1 350', ifIgnored: 'Блокировка запуска или утечка', damageCost: '€2 200+' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Маховик ДММ, тормоза 340 мм и стойки DCC', cost: '€1 450–2 250', ifIgnored: 'Вибрации и длинный тормозной путь', damageCost: '€2 900+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Комплект ремня ГРМ и водяной насос', cost: '€820–1 180', ifIgnored: 'Обрыв ремня и капиталка ГБЦ', damageCost: '€4 500–6 500' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Ревизия битурбо, клапанов и DPF', cost: '€2 200–3 600', ifIgnored: 'Потеря наддува и дымность', damageCost: '€4 800+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.6, badges: { en: ['Overbuilt DQ500', 'Haldex 4Motion'], de: ['Robustes DQ500', 'Haldex 4Motion'], ru: ['Крепкий DQ500', 'Haldex 4Motion'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized MQB', 'Check Rear Bushes'], de: ['Verzinkter MQB', 'Lager prüfen'], ru: ['Оцинкованный MQB', 'Проверить рычаги'] } },
          electronicsReliability: { score: 7.1, badges: { en: ['Many Actuators', 'Check SCR & DCC'], de: ['Viele Stellmotoren', 'SCR & DCC prüfen'], ru: ['Много датчиков', 'SCR и DCC'] } },
          rideNoiseComfort: { score: 8.1, badges: { en: ['Quiet ~66 dB', 'DCC Standard EU'], de: ['Leise ~66 dB', 'Oft mit DCC'], ru: ['Тихие ~66 дБ', 'Часто с DCC'] } },
          interiorQualityFeatures: { score: 8.1, badges: { en: ['Highline / R-Line', 'Top Spec'], de: ['Highline / R-Line', 'Top-Niveau'], ru: ['Highline / R-Line', 'Богатая база'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['4.77m Length', '11.7m Turning'], de: ['4,77 m Länge', '11,7 m Wendekreis'], ru: ['Длина 4,77 м', 'Разворот 11,7 м'] } },
          safetyProtection: { score: 8.4, badges: { en: ['5★ Euro NCAP', 'AWD Stability'], de: ['5★ Euro NCAP', 'Allrad-Stabilität'], ru: ['5★ Euro NCAP', 'Полный привод'] } },
          passengerSpaceErgonomics: { score: 8.8, badges: { en: ['Huge Rear Legroom', '2,786mm Base'], de: ['Riesige Beinfreiheit', '2.786 mm Radstand'], ru: ['Огромный второй ряд', 'База 2 786 мм'] } },
          interiorBootSpace: { score: 9.6, badges: { en: ['650L / 1,780L Boot', '40/20/40 Split'], de: ['650–1.780 L Kofferraum', '40/20/40-Bank'], ru: ['Багажник 650–1 780 л', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 9.5, badges: { en: ['2,200 kg Braked', '100 kg Roof'], de: ['2.200 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 200 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 9.0, badges: { en: ['6.3s 0–100 km/h', '238 km/h Vmax'], de: ['6,3 s 0–100 km/h', '238 km/h Spitze'], ru: ['6,3 с до 100 км/ч', '238 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['500 Nm @ 1,750', 'Diesel King'], de: ['500 Nm ab 1.750', 'Diesel-König'], ru: ['500 Н·м с 1 750', 'Король дизелей'] } },
          handlingAgility: { score: 7.5, badges: { en: ['Haldex 4Motion', 'Heavy Nose'], de: ['Haldex 4Motion', 'Schwere Front'], ru: ['Haldex 4Motion', 'Тяжёлый передок'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['~34.4 m Stop', '340mm Front Discs'], de: ['~34,4 m Bremsweg', '340-mm-Scheiben'], ru: ['~34,4 м торможение', 'Диски 340 мм'] } },
          efficiencyFuel: { score: 7.0, badges: { en: ['6.1–7.0 L/100km', '~1,005 km Range'], de: ['6,1–7,0 L/100km', '~1.005 km Reichweite'], ru: ['6,1–7,0 л/100 км', '~1 005 км запас'] } },
          taxInsuranceNorm: { score: 5.8, badges: { en: ['Euro 6 Diesel', 'Top Insurance'], de: ['Euro 6 Diesel', 'Hohe Steuer/Vers.'], ru: ['Euro 6 дизель', 'Высокий налог'] } },
          maintenanceRepairCosts: {
            score: 6.4,
            badges: { en: ['Bi-Turbo + DQ500', 'High Parts Bill'], de: ['Biturbo & DQ500', 'Teure Wartung'], ru: ['Битурбо и DQ500', 'Дорогое ТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' }, action: { en: 'DQ500 DSG + Haldex 4Motion fluid service', de: 'DQ500-DSG- & Haldex-Ölwechsel inkl. Sieb', ru: 'Замена масла DQ500 и Haldex с сеткой' }, cost: '€420–€590' },
                { when: { en: '180,000–210,000 km / 8–10 yrs', de: '180.000–210.000 km / 8–10 Jahre', ru: '180–210 тыс. км / 8–10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz + Wasserpumpe wechseln', ru: 'Замена ремня ГРМ и помпы' }, cost: '€820–€1,180' }
              ],
              critical: [
                { when: { en: '90,000–130,000 km', de: '90.000–130.000 km', ru: '90–130 тыс. км' }, action: { en: 'EGR cooler / AdBlue NOx sensor failure', de: 'AGR-Kühler / AdBlue-NOx-Sensoren', ru: 'Охладитель EGR / датчики NOx AdBlue' }, cost: '€750–€1,350', risk: { en: 'Coolant loss or start lock', de: 'Wasserverlust oder Startblockade', ru: 'Потеря антифриза или блокировка' }, damage: '€2,200+' },
                { when: { en: '160,000–230,000 km', de: '160.000–230.000 km', ru: '160–230 тыс. км' }, action: { en: 'Bi-turbo actuator / turbocharger overhaul', de: 'Biturbo-Stellglied / Turbolader-Revision', ru: 'Ремонт актуаторов и картриджей битурбо' }, cost: '€2,200–€3,600', risk: { en: 'Sudden boost loss & oil smoke', de: 'Ladedruckausfall & Ölrauch', ru: 'Потеря наддува и дым' }, damage: '€4,800+' }
              ]
            }
          },
          depreciationResale: { score: 9.0, badges: { en: ['Cult Discontinued', 'Strong Resale'], de: ['Kult-Status', 'Sehr wertstabil'], ru: ['Культовый статус', 'Держит цену'] } }
        }
      },
      {
        id: '1.4-tsi-gte-218',
        defaultGearboxId: '6-dsg-phev',
        gearboxes: [{ id: '6-dsg-phev', isDefault: true }],
        buyerFitGroup: 'phev-gte',
        dossierGroup: 'standard-chassis',
        fuelType: 'hybrid',
        hp: 218,
        drivetrain: 'FWD',
        shortTitle: 'PASSAT B8 GTE (218)',
        fullName: '2015–2023 VW Passat B8 Variant GTE (218)',
        engineBadge: '1.4L GTE PHEV • 218 HP',
        engineSubLabel: {
          en: '1.4 TSI CUKC / DGEB + 85 kW (09/2015–11/2023) • FWD',
          de: '1.4 TSI CUKC / DGEB + 85 kW (09/2015–11/2023) • FWD',
          ru: '1.4 TSI CUKC / DGEB + 85 kW (09/2015–11/2023) • FWD'
        },
        originalMsrp: { en: '€44,250 New', de: '44.250 € Neu', ru: '€44 250 новый' },
        estUsedPrice: '€22,400',
        perkLabel: { en: 'Plug-In Hybrid • 35–50 km Silent EV Daily', de: 'Plug-in-Hybrid • 35–50 km lautlos elektrisch', ru: 'Подзаряжаемый гибрид • 35–50 км на электротяге' },
        remarkablePositives: {
          en: [
            'Silent 35–50 km EV commute (13 kWh post-2019)',
            'Punchy 7.6s sprint & 400 Nm combined torque',
            'Very low €30–€50 annual road tax in Germany',
            'Generous rear legroom & quiet refined cabin',
            'Strong value used after corporate lease returns'
          ],
          de: [
            'Lautlose 35–50 km E-Reichweite (13 kWh ab 2019)',
            'Flotte 7,6 s auf 100 & 400 Nm Systemdrehmoment',
            'Sehr niedrige Kfz-Steuer & günstige Stadtbetriebskosten',
            'Großzügiger Fond & leiser Fahrkomfort',
            'Attraktive Gebrauchtwagenpreise nach Dienstwagen-Leasing'
          ],
          ru: [
            'Тихие 35–50 км на электротяге (13 кВт·ч с 2019)',
            'Разгон 7,6 с до 100 и 400 Н·м в сумме',
            'Очень низкий налог и экономия в городе',
            'Просторный второй ряд и тихий салон',
            'Выгодные цены на рынке после корпоративного лизинга'
          ]
        },
        notableNegatives: {
          en: [
            'HV battery cuts boot from 650 L down to 483 L',
            'Uncharged motorway use burns ~6.5–7.5 L/100km',
            'Heavy 1,735 kg kerb weight dulls corner agility',
            'DQ400e hybrid DSG & HV repairs need specialists',
            'Check 8-yr / 160k km HV battery warranty status'
          ],
          de: [
            'Hochvolt-Akku reduziert Kofferraum auf 483 L',
            'Mit leerem Akku auf Autobahn ~6,5–7,5 L/100km',
            'Hohes Gewicht (1.735 kg) nimmt etwas Agilität',
            'DQ400e & HV-Technik brauchen Fachwerkstätten',
            '8-Jahre/160-Tkm-Akkugarantie & Ladeleistung prüfen'
          ],
          ru: [
            'Батарея уменьшает багажник с 650 до 483 л',
            'С пустой батареей на трассе расход ~6,5–7,5 л',
            'Высокая масса 1 735 кг снижает азарт в поворотах',
            'DQ400e и высоковольтная часть требуют спецсервиса',
            'Проверяйте остаток гарантии на батарею (8 лет / 160 ткм)'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L TSI GTE PHEV (218 HP)', de: '1.4L TSI GTE PHEV (218 PS)', ru: '1.4L TSI GTE PHEV (218 л.с.)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@belt',
          gearbox: '@dsg6Wet',
          clutchDmf: '@dualClutchWet',
          bootVolume: '483 L / 1,613 L',
          payloadRoof: '545 kg · 100 kg Roof',
          towingBraked: '1,600 kg',
          sprint0100: '7.6 s',
          topSpeed: '225 km/h',
          peakTorque: '400 Nm Combined',
          passingPunch: { en: 'Instant · E-Motor Fill + Turbo', de: 'Direkt · E-Schub + Turbo', ru: 'Мгновенная · Электротяга + турбо' },
          realWorldFuel: '4.4–6.8 L/100km',
          tankRange: '50 L (~850 km + EV)',
          euroNorm: 'Euro 6 / 6d',
          taxInsurance: '@tierVeryLow',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.5,
            badges: { en: ['EA211 + 85kW EV', 'Check HV Battery'], de: ['EA211 + 85kW E-Motor', 'HV-Akku prüfen'], ru: ['EA211 + 85 кВт', 'Проверить ВВБ'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.4 TSI EA211 + 85 kW PHEV (218 HP)', de: '1.4 TSI EA211 + 85 kW PHEV (218 PS)', ru: '1.4 TSI EA211 + 85 кВт PHEV (218 л.с.)' } },
                  { k: 'engineCode', v: 'CUKC / DGEB · 1,395 cc + E-Motor' },
                  { k: 'output', v: { en: '160 kW (218 HP Combined)', de: '160 kW (218 PS Systemleistung)', ru: '160 кВт (218 л.с. суммарно)' } }
                ],
                note: { en: 'Pre-FL packs 9.9 kWh (~30–35 km real EV); post-2019 Facelift upgrades to 13.0 kWh (~45–50 km real EV).', de: 'VFL mit 9,9 kWh (~30–35 km real); Facelift ab 2019 mit 13,0 kWh (~45–50 km real).', ru: 'Дорестайл — 9,9 кВт·ч (~30–35 км); рестайлинг с 2019 — 13,0 кВт·ч (~45–50 км).' }
              },
              forcedInduction: {
                specs: [
                  { k: 'forcedInduction', v: { en: 'Single-Scroll Turbo + 85 kW E-Motor', de: 'Abgasturbolader + 85-kW-E-Motor', ru: 'Турбокомпрессор + электромотор 85 кВт' } },
                  { k: 'hybridBattery', v: { en: '9.9 kWh (pre-FL) / 13.0 kWh (FL) Li-Ion', de: '9,9 kWh (VFL) / 13,0 kWh (FL) Li-Ion', ru: '9,9 кВт·ч (дорест.) / 13,0 кВт·ч (рест.)' } }
                ],
                note: { en: 'Check real electric range on a full charge and confirm the water-cooled HV battery passes dealer diagnostics.', de: 'Echte E-Reichweite voll geladen testen und Hochvolt-Batterie per Diagnose prüfen lassen.', ru: 'Проверьте реальный пробег на полном заряде и диагностику состояния высоковольтной батареи.' }
              },
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Passat B8 GTE Plug-In Hybrid — Best Value With Home Charging',
                strengths: ['Proven belt-driven 1.4 TSI paired with an 85 kW electric motor yields silent city runs and brisk 400 Nm punch.'],
                watchouts: ['Pre-FL 9.9 kWh pack degradation, DQ400e K0-clutch wear, and charging-port actuator failures.'],
                beforeYouBuy: [
                  'Request a full charge and verify realistic displayed EV range (~30–35 km pre-FL / ~45–50 km FL).',
                  'Switch from E-Mode to GTE at 60–80 km/h to verify smooth, clunk-free petrol engine engagement.',
                  'Check stamped annual oil changes and 60,000 km DQ400e hybrid DSG fluid service.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change (even low ICE km) & brake check', cost: '€210–€290', ifIgnored: 'Fuel dilution & rusty rear brake discs', damageCost: '€750+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'DQ400e hybrid DSG fluid & spark plugs', cost: '€480–€650', ifIgnored: 'Harsh EV-to-ICE handover & misfires', damageCost: '€1,600–€2,400' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Charging port lock / coolant pump & rear discs', cost: '€580–€950', ifIgnored: 'Unable to charge or seized brakes', damageCost: '€1,500+' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Timing belt kit inspection & HV coolant service', cost: '€680–€990', ifIgnored: 'Belt wear or HV thermal derating', damageCost: '€2,600+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'K0 decoupling clutch & front suspension bushes', cost: '€1,250–€1,850', ifIgnored: 'Driveline shudder during hybrid transition', damageCost: '€2,800+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'HV battery capacity module diagnostic / rebuild', cost: '€2,500–€5,500', ifIgnored: 'Drastically reduced EV range', damageCost: '€6,000+' }
                ]
              },
              de: {
                headline: 'Passat B8 GTE Plug-in-Hybrid — Top mit eigener Wallbox',
                strengths: ['Robuster 1.4 TSI Zahnriemen plus 85-kW-E-Motor liefern leisen Stadtverkehr und kräftige 400 Nm.'],
                watchouts: ['Degradation beim frühen 9,9-kWh-Akku, K0-Kupplung im DQ400e und defekte Ladeklappen-Verriegelung.'],
                beforeYouBuy: [
                  'Voll geladen testen und reale E-Reichweite prüfen (~30–35 km VFL / ~45–50 km FL).',
                  'Bei 60–80 km/h von E-Mode auf GTE umschalten — der Motorstart muss völlig ruckfrei erfolgen.',
                  'Jährliche Ölwechsel (trotz E-Anteil) und 60-Tkm-DQ400e-Getriebeölservice kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel & Rostkontrolle Heckbremse', cost: '210–290 €', ifIgnored: 'Kraftstoffeintrag & Bremsenrost', damageCost: '750 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'DQ400e-DSG-Ölservice & Zündkerzen', cost: '480–650 €', ifIgnored: 'Ruckeliger Motorübergang', damageCost: '1.600–2.400 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Ladebuchsen-Verriegelung, Pumpe & Bremsscheiben', cost: '580–950 €', ifIgnored: 'Laden blockiert oder Bremse fest', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Zahnriemensatz prüfen & HV-Kühlmittel', cost: '680–990 €', ifIgnored: 'Riemenverschleiß oder E-Derating', damageCost: '2.600 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'K0-Trennkupplung & Querlenkerlager', cost: '1.250–1.850 €', ifIgnored: 'Ruckeln beim Hybrid-Übergang', damageCost: '2.800 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'HV-Akku-Zellencheck / Modul-Instandsetzung', cost: '2.500–5.500 €', ifIgnored: 'Stark sinkende E-Reichweite', damageCost: '6.000 €+' }
                ]
              },
              ru: {
                headline: 'Passat B8 GTE — выгоден при наличии домашней зарядки',
                strengths: ['Надёжный ременной 1.4 TSI и электромотор 85 кВт дают тихий город и 400 Н·м в сумме.'],
                watchouts: ['Износ ранней батареи 9,9 кВт·ч, муфта K0 в DQ400e и актуатор зарядного лючка.'],
                beforeYouBuy: [
                  'Проверьте реальный запас на полном заряде (~30–35 км дорест. / ~45–50 км рест.).',
                  'Переключитесь из E-Mode в GTE на 60–80 км/ч — бензиновый мотор должен включиться плавно.',
                  'Проверьте ежегодную замену масла и сервис масла DQ400e каждые 60 000 км.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное масло и контроль задних дисков', cost: '€210–290', ifIgnored: 'Разжижение масла и коррозия тормозов', damageCost: '€750+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло DQ400e DSG и свечи зажигания', cost: '€480–650', ifIgnored: 'Рывки при подключении ДВС', damageCost: '€1 600–2 400' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Замок порта зарядки, помпа и задние диски', cost: '€580–950', ifIgnored: 'Сбой зарядки или закисание тормозов', damageCost: '€1 500+' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Ремень ГРМ и антифриз контура ВВБ', cost: '€680–990', ifIgnored: 'Износ ремня или перегрев ВВБ', damageCost: '€2 600+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Муфта K0 и сайлентблоки рычагов', cost: '€1 250–1 850', ifIgnored: 'Толчки при переходе в гибрид', damageCost: '€2 800+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Диагностика ячеек / ремонт модулей ВВБ', cost: '€2 500–5 500', ifIgnored: 'Падение запаса хода на электротяге', damageCost: '€6 000+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.7, badges: { en: ['DQ400e Hybrid DSG', 'Check K0 Clutch'], de: ['DQ400e Hybrid-DSG', 'K0 prüfen'], ru: ['DQ400e гибрид', 'Проверить K0'] } },
          buildQualityRust: { score: 7.9, badges: { en: ['Galvanized MQB', 'Check Rear Discs'], de: ['Verzinkter MQB', 'Heckbremse prüfen'], ru: ['Оцинкованный MQB', 'Задние диски'] } },
          electronicsReliability: { score: 6.9, badges: { en: ['HV System Complex', 'Specialist Service'], de: ['HV-Technik komplex', 'Fachbetrieb nötig'], ru: ['Сложная ВВБ', 'Нужен спецсервис'] } },
          rideNoiseComfort: { score: 8.5, badges: { en: ['Silent EV Mode', 'Very Calm Cabin'], de: ['Lautloser E-Modus', 'Sehr leiser Innenraum'], ru: ['Бесшумный EV', 'Очень тихий салон'] } },
          interiorQualityFeatures: { score: 8.0, badges: { en: ['Blue GTE Accents', 'Well-Equipped'], de: ['Blaue GTE-Details', 'Gute Ausstattung'], ru: ['Акценты GTE', 'Богатая база'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['4.77m Length', '11.7m Turning'], de: ['4,77 m Länge', '11,7 m Wendekreis'], ru: ['Длина 4,77 м', 'Разворот 11,7 м'] } },
          safetyProtection: { score: 8.4, badges: { en: ['5★ Euro NCAP', 'HV Crash Cutoff'], de: ['5★ Euro NCAP', 'HV-Abschaltung'], ru: ['5★ Euro NCAP', 'Защита ВВБ'] } },
          passengerSpaceErgonomics: { score: 8.8, badges: { en: ['Huge Rear Legroom', '2,786mm Base'], de: ['Riesige Beinfreiheit', '2.786 mm Radstand'], ru: ['Огромный второй ряд', 'База 2 786 мм'] } },
          interiorBootSpace: { score: 8.1, badges: { en: ['483L / 1,613L Boot', 'HV Battery Floor'], de: ['483–1.613 L Kofferraum', 'Höherer Boden'], ru: ['Багажник 483–1 613 л', 'Пол выше'] } },
          payloadTowing: { score: 8.2, badges: { en: ['1,600 kg Braked', '545 kg Payload'], de: ['1.600 kg Zuglast', '545 kg Zuladung'], ru: ['Прицеп 1 600 кг', 'Загрузка 545 кг'] } },
          accelerationOvertaking: { score: 8.0, badges: { en: ['7.6s 0–100 km/h', '225 km/h Vmax'], de: ['7,6 s 0–100 km/h', '225 km/h Spitze'], ru: ['7,6 с до 100 км/ч', '225 км/ч'] } },
          midRangeTorquePassing: { score: 9.5, badges: { en: ['400 Nm Combined', 'Instant E-Fill'], de: ['400 Nm System', 'Direkter E-Schub'], ru: ['400 Н·м в сумме', 'Мгновенный подхват'] } },
          handlingAgility: { score: 6.9, badges: { en: ['Heavy 1,735 kg', 'Neutral Balance'], de: ['Schwere 1.735 kg', 'Neutrales Fahrwerk'], ru: ['Тяжёлые 1 735 кг', 'Понятный баланс'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['Regen + 4× Discs', '~35.2 m Stop'], de: ['Rekup. + 4× Scheiben', '~35,2 m Bremsweg'], ru: ['Рекуп. + 4× диски', '~35,2 м торможение'] } },
          efficiencyFuel: { score: 8.0, badges: { en: ['4.4–6.8 L/100km', '35–50 km EV'], de: ['4,4–6,8 L/100km', '35–50 km E-Modus'], ru: ['4,4–6,8 л/100 км', '35–50 км EV'] } },
          taxInsuranceNorm: { score: 8.8, badges: { en: ['PHEV Tax Relief', 'Euro 6/6d'], de: ['PHEV-Steuervorteil', 'Euro 6/6d'], ru: ['Льгота PHEV', 'Euro 6/6d'] } },
          maintenanceRepairCosts: {
            score: 7.2,
            badges: { en: ['Belt + DQ400e', 'HV Specialist'], de: ['Riemen & DQ400e', 'HV-Fachbetrieb'], ru: ['Ремень и DQ400e', 'Спецсервис ВВБ'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'DQ400e hybrid DSG fluid & filter change', de: 'DQ400e-Hybrid-DSG-Ölwechsel', ru: 'Замена масла и фильтра DQ400e DSG' }, cost: '€320–€460' },
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 Jahre', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Timing belt kit & HV coolant inspection', de: 'Zahnriemensatz & HV-Kühlmittel prüfen', ru: 'Ремень ГРМ и антифриз контура ВВБ' }, cost: '€680–€990' }
              ],
              critical: [
                { when: { en: '80,000–140,000 km', de: '80.000–140.000 km', ru: '80–140 тыс. км' }, action: { en: 'Charging port lock actuator / corroded rear discs', de: 'Ladebuchsen-Stellmotor / rostige Heckbremsen', ru: 'Замок порта зарядки / коррозия задних дисков' }, cost: '€480–€850', risk: { en: 'Charging blocked or MOT fail', de: 'Kein Laden oder HU-Mangel', ru: 'Не заряжается или не проходит ТО' }, damage: '€1,400+' },
                { when: { en: '140,000–210,000 km', de: '140.000–210.000 km', ru: '140–210 тыс. км' }, action: { en: 'K0 decoupling clutch / HV module aging', de: 'K0-Trennkupplung / HV-Zellalterung', ru: 'Муфта K0 / деградация ячеек ВВБ' }, cost: '€1,250–€4,500', risk: { en: 'Hybrid faults or short EV range', de: 'Hybrid-Störung oder kaum E-Reichweite', ru: 'Ошибки гибрида или малый запас EV' }, damage: '€5,500+' }
              ]
            }
          },
          depreciationResale: { score: 8.9, badges: { en: ['Fleet Value Buy', 'EV-Buyer Appeal'], de: ['Attraktiver Preis', 'Pendler-Tipp'], ru: ['Выгодный после лизинга', 'Для города'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Mangangrau Metallic', code: '5V', hex: '#5A5E61', glow: 'rgba(90, 94, 97, 0.22)', isDefault: true },
    { name: 'Deep Black Perleffekt', code: '2T', hex: '#141517', glow: 'rgba(42, 46, 52, 0.24)' },
    { name: 'Pure White', code: '0Q', hex: '#F0F2F4', glow: 'rgba(240, 242, 244, 0.16)' },
    { name: 'Pyrit Silber Metallic', code: 'K2', hex: '#B5BBC0', glow: 'rgba(181, 187, 192, 0.18)' },
    { name: 'Aquamarinblau Metallic', code: '0H', hex: '#3C6B82', glow: 'rgba(60, 107, 130, 0.22)' },
    { name: 'Atlantic Blue Metallic', code: 'H7', hex: '#27415C', glow: 'rgba(39, 65, 92, 0.24)' },
    { name: 'Crimson Red Metallic', code: '5P', hex: '#7A1F28', glow: 'rgba(122, 31, 40, 0.24)' },
    { name: 'Oryxweiß Perlmutteffekt', code: '0R', hex: '#EAE9E4', glow: 'rgba(234, 233, 228, 0.18)' }
  ],
  engineDates: {
    '1.4-tsi-125': '11/2014–08/2018',
    '1.4-tsi-150': '11/2014–08/2018',
    '1.5-tsi-150': '09/2018–11/2023',
    '1.8-tsi-180': '02/2015–08/2018',
    '2.0-tsi-190': '09/2018–11/2023',
    '2.0-tsi-220': '05/2015–08/2018',
    '2.0-tsi-280-4m': '05/2015–11/2023',
    '1.6-tdi-120': '11/2014–06/2019',
    '2.0-tdi-150': '11/2014–06/2019',
    '2.0-tdi-evo-150': '07/2019–11/2023',
    '2.0-tdi-190': '11/2014–08/2020',
    '2.0-tdi-evo-200': '09/2020–11/2023',
    '2.0-tdi-biturbo-240': '11/2014–08/2020',
    '1.4-tsi-gte-218': '09/2015–11/2023'
  },
  inDepth: {
    defaultEngineId: '2.0-tdi-evo-150',
    defaultGroupKey: 'diesel-tdi',
    verdict: {
      en: 'The **VW Passat B8 Variant** is Germany’s undisputed mid-size estate benchmark: **650–1,780 L of luggage space**, executive-grade rear legroom, and whisper-quiet Autobahn composure. Moving to the MQB platform shaved weight while boosting safety and cabin technology far ahead of the older B7.\n\nIts **2.0 TDI 150/190/200 engines** deliver 1,100–1,220 km range and unmatched fleet-backed parts supply, while the **1.5 TSI** and **2.0 TSI 190** suit lower-mileage urban drivers cleanly. Check **DSG oil service records**, **thermostat/water-pump leaks**, **twin-dosing SCR sensors** on Facelift diesels, and avoid ex-company cars lacking documentation. Pick a **2019–2023 Facelift Business** with **Travel Assist** and **LED lights** for the sharpest long-term balance.',
      de: 'Der **VW Passat B8 Variant** ist Deutschlands unangefochtener Referenz-Kombi der Mittelklasse: **650–1.780 L Kofferraum**, Oberklasse-Beinfreiheit im Fond und ruhiges Autobahntempo bei ~66 dB. Die MQB-Plattform senkte das Gewicht spürbar und hob Sicherheit sowie Assistenzsysteme auf ein neues Niveau.\n\nDie **2.0 TDI mit 150, 190 oder 200 PS** schaffen 1.100–1.220 km Reichweite bei perfekter Teileversorgung, während **1.5 TSI** und **2.0 TSI 190** Ideal für Wenigfahrer sind. Prüfe vor dem Kauf **DSG-Ölwechsel**, **Wasserpumpe/Thermostat**, **Twin-Dosing-SCR-Sensoren** beim Facelift-Diesel sowie die **Wartungshistorie** bei Ex-Dienstwagen. Ein gepflegter **Facelift Variant Business** mit **Travel Assist** und **LED-Scheinwerfern** bleibt der beste Allrounder.',
      ru: '**VW Passat B8 Variant** — безусловный эталон европейского универсала среднего класса: **багажник 650–1 780 л**, просторный задний ряд и тихий автобанный комфорт около ~66 дБ. Платформа MQB заметно снизила массу и вывела оснащение и безопасность на новый уровень.\n\nДизели **2.0 TDI (150/190/200 л.с.)** дают запас хода 1 100–1 220 км и дешёвые запчасти, а бензиновые **1.5 TSI** и **2.0 TSI 190** отлично подходят для города и небольших пробегов. Обязательно проверяйте **замену масла в DSG**, **помпу/термостат**, **датчики Twin-Dosing SCR** на рестайлинге и историю корпоративных машин. Оптимальный выбор — **рестайлинг Variant Business** с **Travel Assist** и **LED-оптикой**.'
    },
    engineCosts: {
      '1.4-tsi-125': { group: 'petrol-tsi', avgFuelL100: 6.6, fuelPrice: 1.72, tax: 108, ins: 560, service: 310 },
      '1.4-tsi-150': { group: 'petrol-tsi', avgFuelL100: 6.5, fuelPrice: 1.72, tax: 108, ins: 590, service: 320 },
      '1.5-tsi-150': { group: 'petrol-tsi', avgFuelL100: 6.4, fuelPrice: 1.72, tax: 112, ins: 610, service: 320 },
      '1.8-tsi-180': { group: 'petrol-tsi', avgFuelL100: 7.4, fuelPrice: 1.72, tax: 168, ins: 660, service: 360 },
      '2.0-tsi-190': { group: 'petrol-tsi', avgFuelL100: 7.2, fuelPrice: 1.72, tax: 196, ins: 690, service: 380 },
      '2.0-tsi-220': { group: 'petrol-tsi', avgFuelL100: 8.1, fuelPrice: 1.72, tax: 214, ins: 750, service: 410 },
      '2.0-tsi-280-4m': { group: 'awd-flagship', avgFuelL100: 9.2, fuelPrice: 1.72, tax: 268, ins: 890, service: 490 },
      '1.6-tdi-120': { group: 'diesel-tdi', avgFuelL100: 4.9, fuelPrice: 1.62, tax: 178, ins: 610, service: 340 },
      '2.0-tdi-150': { group: 'diesel-tdi', avgFuelL100: 5.5, fuelPrice: 1.62, tax: 240, ins: 660, service: 360 },
      '2.0-tdi-evo-150': { group: 'diesel-tdi', avgFuelL100: 5.4, fuelPrice: 1.62, tax: 246, ins: 680, service: 380 },
      '2.0-tdi-190': { group: 'diesel-tdi', avgFuelL100: 5.8, fuelPrice: 1.62, tax: 266, ins: 720, service: 410 },
      '2.0-tdi-evo-200': { group: 'diesel-tdi', avgFuelL100: 5.7, fuelPrice: 1.62, tax: 274, ins: 740, service: 430 },
      '2.0-tdi-biturbo-240': { group: 'awd-flagship', avgFuelL100: 6.5, fuelPrice: 1.62, tax: 318, ins: 880, service: 520 },
      '1.4-tsi-gte-218': { group: 'phev-gte', avgFuelL100: 5.4, fuelPrice: 1.72, tax: 44, ins: 690, service: 410 }
    },
    groups: {
      'petrol-tsi': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Average–Good', note: 'Clean outer body; check suspension bushes & rear brake discs on high-km cars.' },
            { source: 'ADAC Pannenstatistik', value: 'Strong Reliability', note: 'Belt-driven EA211 1.4/1.5 TSI rarely suffers catastrophic faults.' },
            { source: 'Owner Survey', value: '91.4% Satisfaction', note: 'Praised for quiet cabin, massive boot, and low petrol tax.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solides Mittelfeld', note: 'Starker Rostschutz; Querlenkerlager & Bremsscheiben hinten bei Vielkilometern prüfen.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr zuverlässig', note: 'EA211-Zahnriemen-TSI gelten als robust und frei von Kettenproblemen.' },
            { source: 'Käufer-Feedback', value: '91,4 % Zufriedenheit', note: 'Gelobt für Ruhe, Platzangebot und günstige Benziner-Fixkosten.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Уверенный средний', note: 'Отличный кузов; на больших пробегах проверяйте сайлентблоки и задние диски.' },
            { source: 'ADAC Pannenstatistik', value: 'Высокая надёжность', note: 'Ременные EA211 1.4/1.5 TSI крайне редко преподносят серьёзные поломки.' },
            { source: 'Опрос владельцев', value: '91,4% довольны', note: 'Хвалят за тишину, огромный багажник и низкий налог.' }
          ]
        },
        extendedChecks: {
          en: [
            'Check dried pink coolant traces around the plastic thermostat/water-pump housing.',
            'Test dry DQ200 DSG slow uphill creep for shudder or clunks.',
            'Verify clean 2020+ MIB3 infotainment updates and SOS call-module status.'
          ],
          de: [
            'Kunststoff-Thermostat-/Wasserpumpengehäuse auf rosa Kühlmittelspuren prüfen.',
            'Beim DQ200-DSG langsames Bergauf-Anfahren auf Rupfen oder Ruckeln testen.',
            'Ab 2020 MIB3-Softwarestand und fehlerfreies SOS-Notrufmodul kontrollieren.'
          ],
          ru: [
            'Осмотрите корпус термостата и помпы на розовые следы антифриза.',
            'Проверьте сухой DQ200 в горку на отсутствие вибраций при старте.',
            'На машинах с 2020 года проверьте обновления MIB3 и модуль SOS.'
          ]
        },
        savingsNote: {
          en: 'Avoids DPF, EGR cooler, and AdBlue SCR repairs — ideal under 15,000 km/year.',
          de: 'Spart teure DPF-, AGR- und AdBlue-Reparaturen — ideal unter 15.000 km pro Jahr.',
          ru: 'Избавляет от затрат на DPF, EGR и AdBlue — оптимально при пробеге до 15 000 км в год.'
        },
        market: {
          supplyDemand: {
            en: 'Smaller supply than TDI, keeping clean 1.5 TSI & 2.0 TSI 190 prices firm.',
            de: 'Kleineres Angebot als TDI — gepflegte 1.5 TSI & 2.0 TSI 190 sind sehr wertstabil.',
            ru: 'Предложение меньше, чем у дизелей, поэтому свежие 1.5/2.0 TSI отлично держат цену.'
          },
          sweetSpot: {
            en: '2019–2022 Business Variant 1.5 TSI (6-MT) or 2.0 TSI 190 (DQ381) under 90k km (€19k–€27k).',
            de: '2019–2022 Business Variant 1.5 TSI (6-Gang) oder 2.0 TSI 190 (DQ381) unter 90 Tkm (19–27 T€).',
            ru: '2019–2022 Business Variant 1.5 TSI (6-МКПП) или 2.0 TSI 190 (DQ381) до 90 ткм (€19–27 тыс.).'
          },
          outlook3to5yr: {
            en: 'Strong private resale demand as urban drivers transition away from diesel.',
            de: 'Stabile Privatnachfrage durch den Trend weg vom Diesel im Kurzstreckenbetrieb.',
            ru: 'Высокий спрос со стороны частников, уходящих от дизеля в городе.'
          }
        },
        watchoutExtra: {
          en: [
            'Early 2018–2019 1.5 TSI units needed ECU updates to cure cold-start hesitation.',
            'Skip unmodified-looking 2.0 TSI 220 cars lacking oil-change documentation.'
          ],
          de: [
            'Frühe 1.5 TSI (2018–2019) benötigten ein Software-Update gegen Kaltlaufruckeln.',
            'Bei 2.0 TSI 220 konsequent auf lückenlose Ölwechsel und Serienzustand achten.'
          ],
          ru: [
            'Ранним 1.5 TSI (2018–2019) требовалось обновление ПО от рывков на холодную.',
            'У 2.0 TSI 220 особенно важны подтверждённые частые замены масла и сток.'
          ]
        }
      },
      'diesel-tdi': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Strong High-Mileage', note: 'Handles 200,000+ km fleet duty well when regularly serviced.' },
            { source: 'ADAC Pannenstatistik', value: 'Top Mid-Size Class', note: 'One of Germany’s most dependable long-distance commuters.' },
            { source: 'Fleet Data', value: '#1 Corporate Estate', note: 'Immense parts availability keeps repair turnaround fast.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Sehr langstreckenfest', note: 'Verkraftet 200.000+ km im Flottenbetrieb bei guter Wartung souverän.' },
            { source: 'ADAC Pannenstatistik', value: 'Spitze in der Klasse', note: 'Einer der zuverlässigsten Autobahn-Dauerläufer Deutschlands.' },
            { source: 'Flotten-Bilanz', value: '#1 Firmenwagen-Kombi', note: 'Riesige Teileversorgung sichert schnelle und faire Reparaturen.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Отличный ресурс', note: 'Спокойно проходит 200 000+ км при регулярном обслуживании.' },
            { source: 'ADAC Pannenstatistik', value: 'Лидер класса', note: 'Один из самых надёжных универсалов для дальних поездок в Германии.' },
            { source: 'Опыт парков', value: '#1 Корпоративный', note: 'Огромный выбор запчастей и мастеров по всей Европе.' }
          ]
        },
        extendedChecks: {
          en: [
            'Verify timing belt & water-pump replacement near 180–210k km or 8–10 years.',
            'Confirm zero AdBlue SCR countdown warnings or stored NOx sensor faults.',
            'Listen at cold idle for dual-mass flywheel rattle and check wet DSG oil receipts.'
          ],
          de: [
            'Zahnriemen- und Wasserpumpenwechsel nahe 180–210 Tkm oder 8–10 Jahren belegen lassen.',
            'Keine AdBlue-Startblockaden oder gespeicherten NOx-Sensor-Fehler.',
            'Im Kaltlauf auf ZMS-Klappern achten und DSG-Ölwechsel-Rechnungen prüfen.'
          ],
          ru: [
            'Подтвердите замену ремня ГРМ и помпы к 180–210 тыс. км или 8–10 годам.',
            'Убедитесь в отсутствии ошибок NOx и предупреждений AdBlue.',
            'Послушайте маховик на холодную и проверьте чеки замены масла DSG.'
          ]
        },
        savingsNote: {
          en: 'Pays off rapidly above 18,000–20,000 km/year with ~1,150–1,300 km per fill-up.',
          de: 'Lohnt sich ab rund 18.000–20.000 km/Jahr durch 1.150–1.300 km Reichweite pro Tank.',
          ru: 'Окупается при пробегах от 18–20 тыс. км в год благодаря запасу 1 150–1 300 км.'
        },
        market: {
          supplyDemand: {
            en: 'Massive German ex-lease supply lets buyers be picky on trim, colour, and history.',
            de: 'Riesiges Leasing-Angebot erlaubt gezielte Auswahl nach Zustand, Ausstattung & Farbe.',
            ru: 'Огромный выбор машин из лизинга позволяет придирчиво выбирать состояние и комплектацию.'
          },
          sweetSpot: {
            en: '2019–2022 Business Variant 2.0 TDI Evo 150 DSG with <110k km (€22,500–€27,500).',
            de: '2019–2022 Business Variant 2.0 TDI Evo 150 DSG unter 110 Tkm (22.500–27.500 €).',
            ru: '2019–2022 Business Variant 2.0 TDI Evo 150 DSG до 110 ткм (€22 500–27 500).'
          },
          outlook3to5yr: {
            en: 'Euro 6d Facelift diesels retain value far better than older non-AdBlue Euro 5/6 rivals.',
            de: 'Euro-6d-Facelift-Diesel bleiben deutlich wertstabiler als ältere Euro-5/6-Konkurrenten.',
            ru: 'Дизели Euro 6d после рестайлинга теряют цену гораздо медленнее старых версий.'
          }
        },
        watchoutExtra: {
          en: [
            'Short-trip urban TDIs accumulate soot in DPF/EGR quickly — check motorway history.',
            'Late 2020+ DQ381 units occasionally need mechatronics pressure-sensor replacement.'
          ],
          de: [
            'Kurzstrecken-TDI verkoken DPF & AGR spürbar schneller — Langstrecken-Historie bevorzugen.',
            'Bei späten DQ381-Getrieben fallen vereinzelt Mechatronik-Drucksensoren aus.'
          ],
          ru: [
            'Городская эксплуатация быстро забивает DPF и EGR — ищите машины с трассовым пробегом.',
            'На поздних DQ381 встречаются отказы датчиков давления в мехатронике.'
          ]
        }
      },
      'phev-gte': {
        stats: {
          en: [
            { source: 'EV Battery Warranty', value: '8 yrs / 160,000 km', note: 'Covers capacity drop below 70% on factory packs.' },
            { source: 'Owner Survey', value: 'Top Commuter Value', note: 'Best fuel savings with home or workplace wallbox.' },
            { source: 'Tax Class DE', value: 'Very Low Annual Tax', note: 'Low WLTP CO₂ keeps fixed road tax minimal.' }
          ],
          de: [
            { source: 'Akku-Garantie', value: '8 J. / 160.000 km', note: 'Deckt Kapazitätsverlust unter 70 % ab Werk ab.' },
            { source: 'Praxis-Fazit', value: 'Bester Pendler-Sparfuchs', note: 'Optimal mit eigener Wallbox oder Firmen-Ladesäule.' },
            { source: 'Kfz-Steuer DE', value: 'Sehr niedrig', note: 'Geringer CO₂-Wert hält die jährliche Steuer minimal.' }
          ],
          ru: [
            { source: 'Гарантия ВВБ', value: '8 лет / 160 000 км', note: 'Покрывает падение ёмкости ниже 70%.' },
            { source: 'Отзывы', value: 'Выгодно с розеткой', note: 'Максимальная экономия при ежедневной зарядке.' },
            { source: 'Налог DE', value: 'Минимальный', note: 'Низкий выброс CO₂ снижает ежегодный сбор.' }
          ]
        },
        extendedChecks: {
          en: [
            'Test a full charge to verify realistic 30–35 km (pre-FL) or 45–50 km (FL) EV range.',
            'Switch from E-Mode to GTE at speed to confirm smooth petrol engine handover.',
            'Inspect rear brake discs for light-use rust due to regenerative braking.'
          ],
          de: [
            'Vollgeladen testen: 30–35 km (VFL) bzw. 45–50 km (FL) reale E-Reichweite prüfen.',
            'Bei Tempo von E-Mode auf GTE umschalten und ruckfreien Motorstart testen.',
            'Hintere Bremsscheiben auf Rost durch Rekuperation kontrollieren.'
          ],
          ru: [
            'Проверьте запас хода на полном заряде: 30–35 км (дорест.) / 45–50 км (рест.).',
            'Переключитесь из E-Mode в GTE на скорости — переход должен быть мягким.',
            'Осмотрите задние диски на коррозию из-за редкого использования тормозов.'
          ]
        },
        savingsNote: {
          en: 'Huge savings under 40 km daily with wallbox; heavier and thirstier without charging.',
          de: 'Enorme Ersparnis unter 40 km/Tag mit Wallbox; ohne Laden schwerer als ein 1.5 TSI.',
          ru: 'Отличная экономия до 40 км в день с зарядкой; без розетки тяжелее обычного 1.5 TSI.'
        },
        market: {
          supplyDemand: {
            en: 'Post-lease German company-car wave makes used GTE prices surprisingly attractive.',
            de: 'Viele Leasing-Rückläufer machen den GTE gebraucht überraschend günstig.',
            ru: 'Поток корпоративных машин после лизинга делает цену GTE очень привлекательной.'
          },
          sweetSpot: {
            en: '2020–2022 Facelift GTE (13 kWh battery) under 85k km with clean battery report (€21k–€25.5k).',
            de: '2020–2022 Facelift GTE (13-kWh-Akku) unter 85 Tkm mit Akkutest (21.000–25.500 €).',
            ru: '2020–2022 рестайлинг GTE (13 кВт·ч) до 85 ткм с тестом ВВБ (€21 000–25 500).'
          },
          outlook3to5yr: {
            en: 'Values track battery health — always prioritize documented charging and service history.',
            de: 'Der Restwert hängt stark vom Akku-Zustand ab — Prüfprotokoll sichert die Investition.',
            ru: 'Ликвидность напрямую зависит от остатка ресурса батареи.'
          }
        },
        watchoutExtra: {
          en: [
            'Check charging port locking actuator and include both Mode 2/3 cables in the sale.',
            'Do not ignore annual engine oil changes just because electric km are high.'
          ],
          de: [
            'Ladebuchsen-Verriegelung testen und beide Ladekabel (Schuko + Typ 2) mitprüfen.',
            'Jährlichen Ölwechsel auch bei hohem Elektro-Anteil niemals auslassen.'
          ],
          ru: [
            'Проверьте фиксацию зарядного кабеля и наличие обоих проводов в комплекте.',
            'Меняйте масло в ДВС раз в год даже при преимущественно электрическом пробеге.'
          ]
        }
      },
      'awd-flagship': {
        stats: {
          en: [
            { source: 'Powertrain Core', value: 'Reinforced Spec', note: 'DQ500/DQ381 + Haldex 4Motion built for high torque.' },
            { source: 'Towing Rating', value: '2,200 kg Braked', note: 'Strongest pulling capacity across the Passat B8 range.' },
            { source: 'Market Status', value: 'Enthusiast Favorite', note: '2.0 BiTDI discontinued in 2020 — rare clean supply.' }
          ],
          de: [
            { source: 'Technik-Basis', value: 'Verstärkt', note: 'DQ500/DQ381 & Haldex-4Motion für hohe Drehmomente ausgelegt.' },
            { source: 'Anhängelast', value: '2.200 kg gebremst', note: 'Stärkste Zugmaschine der gesamten Passat-B8-Reihe.' },
            { source: 'Marktstatus', value: 'Kenner-Favorit', note: 'BiTDI seit 2020 eingestellt — gepflegte Exemplare rar.' }
          ],
          ru: [
            { source: 'База', value: 'Усиленная', note: 'DQ500/DQ381 и Haldex 4Motion рассчитаны на большой момент.' },
            { source: 'Буксировка', value: '2 200 кг', note: 'Максимум тяги среди всех Passat B8.' },
            { source: 'Статус', value: 'Редкий хит', note: 'BiTDI снят с производства в 2020 — ухоженные экземпляры ценятся.' }
          ]
        },
        extendedChecks: {
          en: [
            'Verify Haldex 4Motion oil service every 3 years / 60,000 km with pump screen cleaning.',
            'Test slow full-lock turns in a car park to confirm silent AWD operation.',
            'Check unmodified ECU status and inspect 340mm front brake discs for lip wear.'
          ],
          de: [
            'Haldex-4Motion-Ölwechsel alle 3 Jahre / 60 Tkm inkl. Siebreinigung prüfen.',
            'Bei vollem Lenkeinschlag langsam fahren und auf lautlose Haldex-Funktion achten.',
            'Seriensoftware bestätigen und 340-mm-Bremsscheiben auf Verschleiß prüfen.'
          ],
          ru: [
            'Проверьте замену масла Haldex каждые 3 года / 60 тыс. км с чисткой сетки.',
            'Сделайте медленный разворот с вывернутым рулём — привод не должен шуметь.',
            'Убедитесь в отсутствии чип-тюнинга и проверьте износ дисков 340 мм.'
          ]
        },
        savingsNote: {
          en: 'Costs notably more to insure, fuel, and maintain — buy for genuine speed or AWD towing.',
          de: 'Spürbar teurer bei Versicherung, Kraftstoff & Service — nur bei echtem Bedarf wählen.',
          ru: 'Заметно дороже в содержании — выбирайте, если действительно нужны динамика или 4Motion.'
        },
        market: {
          supplyDemand: {
            en: 'Limited clean stock pushes well-documented 280 HP & BiTDI prices steadily upward.',
            de: 'Knappes Angebot sorgt bei unverbastelten 280-PS- und BiTDI-Modellen für hohe Preise.',
            ru: 'Дефицит ухоженных машин держит цены на 280 TSI и BiTDI на высоком уровне.'
          },
          sweetSpot: {
            en: '2018–2021 unmodified Highline/Elegance with full VW DSG+Haldex history (€23k–€29k).',
            de: '2018–2021 unverbastelter Highline/Elegance mit voller DSG- & Haldex-Historie (23–29 T€).',
            ru: '2018–2021 стоковый Highline/Elegance с полной историей DSG и Haldex (€23–29 тыс.).'
          },
          outlook3to5yr: {
            en: 'Likely future modern classic status keeps depreciation far flatter than base trims.',
            de: 'Hohes Liebhaber-Potenzial sorgt für deutlich flacheren Wertverlust als bei Basis-Modellen.',
            ru: 'Высокая ценность для энтузиастов удерживает остаточную стоимость.'
          }
        },
        watchoutExtra: {
          en: [
            'Walk away from any 2.0 TSI 280 or BiTDI with missing Haldex service invoices.',
            'Inspect optional DCC adaptive dampers for oil misting — OEM units are pricey.'
          ],
          de: [
            'Ohne belegten Haldex-Service droht schnell ein teurer Allrad-Ausfall.',
            'Optionale DCC-Stoßdämpfer auf Ölnebel prüfen — Originalteile sind kostspielig.'
          ],
          ru: [
            'Без доказанного обслуживания Haldex высок риск отказа полного привода.',
            'Осмотрите опциональные стойки DCC на запотевания — оригинал стоит дорого.'
          ]
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: '2019 Facelift (GP) Upgrades', de: 'Facelift-Upgrades (ab 07/2019)', ru: 'Обновления рестайлинга (с 07/2019)' },
      faceliftKicker: { en: 'Facelift 2019–2023', de: 'Facelift 2019–2023', ru: 'Рестайлинг 2019–2023' },
      trims: [
        {
          id: 'trendline',
          tierClass: 'tier-1',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Trendline / Passat', de: 'Trendline / Passat', ru: 'Trendline / Passat' },
          delta: { en: '-€1,800 – €2,600', de: '-1.800 – 2.600 €', ru: '-€1 800 – €2 600' },
          isSweetSpot: false,
          summary: { en: 'Sparse base spec: manual AC, steel/16" wheels, basic seats.', de: 'Schlichte Basis: manuelle Klima, 16-Zoll-Räder, einfache Sitze.', ru: 'Скромная база: кондиционер, колёса 16", базовые сиденья.' },
          highlights: { en: ['Front Assist AEB', 'Keyless Go Start'], de: ['Front Assist Notbrems', 'Keyless Start'], ru: ['Автоторможение AEB', 'Запуск с кнопки'] }
        },
        {
          id: 'comfortline',
          tierClass: 'tier-3',
          tier: { en: 'Pre-FL Core', de: 'VFL Standard', ru: 'Дорест. база' },
          name: { en: 'Comfortline', de: 'Comfortline', ru: 'Comfortline' },
          delta: { en: '-€700 – €1,200', de: '-700 – 1.200 €', ru: '-€700 – €1 200' },
          isSweetSpot: false,
          summary: { en: 'Solid pre-facelift baseline with ergoComfort seat & parking sensors.', de: 'Solide VFL-Mitte mit ergoComfort-Sitz & Parksensoren.', ru: 'Крепкий дорестайл с креслом ergoComfort и парктрониками.' },
          highlights: { en: ['ergoComfort Driver Seat', 'Front/Rear Sensors'], de: ['ergoComfort-Sitz', 'Parksensoren v./h.'], ru: ['Сиденье ergoComfort', 'Парктроники'] }
        },
        {
          id: 'business',
          tierClass: 'tier-5',
          tier: { en: 'Sweet Spot', de: 'Preis-Tipp', ru: 'Оптимум' },
          name: { en: 'Business', de: 'Business', ru: 'Business' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: { en: 'Best all-round Facelift choice: 3-zone climate, LED lights, 17" alloys, silver rails & ergoComfort.', de: 'Bester Facelift-Allrounder: 3-Zonen-Klima, LED, 17-Zoll-Alus, silberne Reling & ergoComfort.', ru: 'Лучший баланс рестайлинга: 3-зонный климат, LED, диски 17", серебр. рейлинги и ergoComfort.' },
          highlights: { en: ['17" London/Soho Alloys', 'LED Headlights', '3-Zone Climate'], de: ['17" London/Soho Alus', 'LED-Scheinwerfer', '3-Zonen-Klima'], ru: ['Диски 17" London/Soho', 'LED-фары', '3-зонный климат'] }
        },
        {
          id: 'highline',
          tierClass: 'tier-6',
          tier: { en: 'Pre-FL Upper', de: 'VFL Komfort', ru: 'Дорест. топ' },
          name: { en: 'Highline', de: 'Highline', ru: 'Highline' },
          delta: { en: '+€900 – €1,500', de: '+900 – 1.500 €', ru: '+€900 – €1 500' },
          isSweetSpot: false,
          summary: { en: 'Alcantara/leather seats, 3-zone climate, heated seats & LED lamps.', de: 'Alcantara/Leder, 3-Zonen-Klima, Sitzheizung & LED-Scheinwerfer.', ru: 'Алькантара/кожа, 3-зонный климат, подогрев и LED.' },
          highlights: { en: ['Alcantara / Leather', 'LED Headlights', '3-Zone Climate'], de: ['Alcantara / Leder', 'LED-Scheinwerfer', '3-Zonen-Klima'], ru: ['Алькантара / кожа', 'LED-фары', '3-зонный климат'] }
        },
        {
          id: 'elegance',
          tierClass: 'tier-8',
          tier: { en: 'Executive FL', de: 'FL Oberklasse', ru: 'Рест. премиум' },
          name: { en: 'Elegance', de: 'Elegance', ru: 'Elegance' },
          delta: { en: '+€1,600 – €2,400', de: '+1.600 – 2.400 €', ru: '+€1 600 – €2 400' },
          isSweetSpot: false,
          summary: { en: 'Facelift luxury flagship with chrome exterior, Alcantara/leather & LED.', de: 'Edles Facelift-Modell mit Chrom-Paket, Alcantara/Leder & Top-LED.', ru: 'Топовый рестайлинг с хром-пакетом, алькантарой/кожей и LED.' },
          highlights: { en: ['IQ.Light Ready', 'Alcantara / Leather', 'Ambient Lighting'], de: ['IQ.Light optional', 'Alcantara / Leder', 'Ambientelicht'], ru: ['Опция IQ.Light', 'Алькантара / кожа', 'Подсветка'] }
        },
        {
          id: 'r-line',
          tierClass: 'tier-9',
          tier: { en: 'Sport Design', de: 'Sport-Optik', ru: 'Спорт-дизайн' },
          name: { en: 'R-Line', de: 'R-Line', ru: 'R-Line' },
          delta: { en: '+€2,000 – €3,200', de: '+2.000 – 3.200 €', ru: '+€2 000 – €3 200' },
          isSweetSpot: false,
          summary: { en: 'Sport bumpers, 18–19" wheels, sport seats & firm lowered ride.', de: 'Sport-Stoßfänger, 18–19-Zoll-Räder, Sportsitze & straffes Fahrwerk.', ru: 'Спорт-обвес, диски 18–19", спорт-сиденья и жёсткая подвеска.' },
          highlights: { en: ['R-Line Bodykit', '18–19" Alloys', 'Sport Steering Wheel'], de: ['R-Line-Exterieur', '18–19" Alufelgen', 'Sportlenkrad'], ru: ['Обвес R-Line', 'Диски 18–19"', 'Спорт-руль'] }
        }
      ],
      matrix: [
        { feature: { en: '3-Zone Climate Control', de: '3-Zonen-Klimaautomatik', ru: '3-зонный климат' }, vals: ['no', 'opt', 'std', 'std', 'std', 'opt'] },
        { feature: { en: '17" Alloy Wheels', de: '17-Zoll-Alufelgen', ru: 'Литые диски 17"' }, vals: ['no', 'opt', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'LED Headlights', de: 'LED-Scheinwerfer', ru: 'LED-фары' }, vals: ['no', 'opt', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'ergoComfort Driver Seat', de: 'ergoComfort-Fahrersitz', ru: 'Кресло ergoComfort' }, vals: ['no', 'std', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Silver Roof Rails & Chrome', de: 'Silberne Reling & Chrom', ru: 'Серебр. рейлинги и хром' }, vals: ['no', 'opt', 'std', 'std', 'std', 'opt'] },
        { feature: { en: 'Alcantara / Leather Trim', de: 'Alcantara / Leder', ru: 'Алькантара / кожа' }, vals: ['no', 'no', 'opt', 'std', 'std', 'opt'] },
        { feature: { en: 'Adaptive Cruise / Travel Assist', de: 'ACC / Travel Assist', ru: 'ACC / Travel Assist' }, vals: ['no', 'opt', 'opt', 'opt', 'std', 'opt'] }
      ],
      interiorNotes: {
        en: [
          'Pre-FL and 2019 early-FL models keep crisp physical climate dials; late-2020 MIB3 adds unlit touch sliders.',
          'ergoComfort seats with thigh-support extension transform long motorway journeys.'
        ],
        de: [
          'VFL und frühe 2019er-Facelifts nutzen echte Klima-Drehregler; späte MIB3-Modelle ab 2020 unbeleuchtete Touch-Leisten.',
          'Die ergoComfort-Sitze mit ausziehbarer Schenkelauflage sind ideal für Vielfahrer.'
        ],
        ru: [
          'Дорестайл и ранний рестайлинг 2019 сохраняют физические крутилки; с 2020 в MIB3 — сенсорные ползунки.',
          'Кресла ergoComfort с выдвижной поддержкой бедра идеальны для дальних поездок.'
        ]
      },
      cabinByPowertrain: {
        diesel: {
          en: 'Low ~1,900 rpm cruise at 130 km/h with DQ381 7-DSG keeps diesel hum well muted.',
          de: 'Niedrige ~1.900/min bei 130 km/h im 7. Gang halten den Diesel akustisch angenehm zurück.',
          ru: 'Низкие ~1 900 об/мин при 130 км/ч на 7-й передаче хорошо гасят звук дизеля.'
        },
        petrol: {
          en: 'Noticeably quieter at urban idle and light throttle than the 2.0 TDI.',
          de: 'Im Stadtverkehr und Leerlauf spürbar ruhiger und vibrationsärmer als die Diesel.',
          ru: 'В городе и на холостых заметно тише и мягче дизельных версий.'
        },
        hybrid: {
          en: 'Whisper-silent electric city running; slightly raised boot deck trims volume to 483 L.',
          de: 'Flüsterleise in der Stadt; der erhöhte Ladeboden reduziert den Kofferraum auf 483 L.',
          ru: 'Бесшумный ход в городе; приподнятый пол багажника снижает объём до 483 л.'
        }
      },
      faceliftUpgrades: {
        en: [
          'Mid-cycle refresh (07/2019) added spaced chrome PASSAT tailgate lettering, new LED lights, and optional IQ.Light Matrix LED.',
          'Introduced Travel Assist semi-automated cruising up to 210 km/h, Digital Cockpit Pro, and MIB3 infotainment.',
          'Upgraded diesels to EA288 Evo twin-dosing SCR (Euro 6d) and boosted the GTE battery from 9.9 to 13.0 kWh.'
        ],
        de: [
          'Das Facelift (07/2019) brachte mittigen PASSAT-Schriftzug, neue LED-Optik sowie optionales IQ.Light-Matrix-LED.',
          'Neu an Bord: Travel Assist bis 210 km/h, Digital Cockpit Pro und MIB3-Infotainment.',
          'Diesel wechselten auf EA288 Evo Twin-Dosing (Euro 6d); der GTE-Akku wuchs von 9,9 auf 13,0 kWh.'
        ],
        ru: [
          'Рестайлинг (07/2019) принёс надпись PASSAT по центру багажника, новую LED-оптику и опцию IQ.Light Matrix.',
          'Появились Travel Assist до 210 км/ч, Digital Cockpit Pro и мультимедиа MIB3.',
          'Дизели перешли на EA288 Evo Twin-Dosing (Euro 6d), а батарея GTE выросла с 9,9 до 13,0 кВт·ч.'
        ]
      }
    }
  }
});
