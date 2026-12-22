// AutoDuel Vehicle File — Fiat 500 (312) 2007–2024
registerAutoDuelVehicle({
  roster: {
    id: 'fiat-500-312',
    number: '55',
    carType: 'subcompact',
    gridOrder: 55,
    gridLabel: 'Fiat 500 (312)',
    yearMake: '2007-2024 FIAT',
    shortTitle: '500 (312)',
    fullName: '2007-2024 Fiat 500 (312)',
    rarityClass: 'rarity-dependable',
    rarityLabel: { en: 'CITY ICON', de: 'STADT-IKONE', ru: 'ГОРОДСКАЯ ИКОНА' },
    drivetrain: 'FWD',
    image: 'assets/fiat-500-312.webp',
    defaultEngineId: '1.2-8v-69',
    productionSite: {
      country: 'PL',
      en: 'Poland (Tychy)',
      de: 'Polen (Tychy)',
      ru: 'Польша (Тыхы)'
    },

    sharedSpecs: {
      rustProtection: '@rustGood',
      suspensionWear: '@suspTorsion',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: { en: 'Firm Short-Wheelbase City Ride', de: 'Straffe Stadt-Abstimmung', ru: 'Упругая городская подвеска' },
      highwayNoise: { en: '~72 dB · Audible Wind & Engine', de: '~72 dB · Hörbare Windgeräusche', ru: '~72 дБ · Заметный шум ветра' },
      cabinMaterials: { en: 'Painted Dash · Stylish Retro Trim', de: 'Lackierte Blende · Retro-Cockpit', ru: 'Крашеная панель · Ретро-дизайн' },
      controls: '@physButtons',
      turningCircle: '9.3 m',
      visibility: { en: 'Upright Front · Thick Rear Pillars', de: 'Gute Frontsicht · Breite C-Säule', ru: 'Хороший обзор вперёд · Широкие стойки' },
      euroNcap: '★★★★★ (2007) · ★★★ (2017)',
      safetyTech: { en: '✓ ESP · ✓ 7 Airbags · ✕ AEB', de: '✓ ESP · ✓ 7 Airbags · ✕ Notbrems', ru: '✓ ESP · ✓ 7 подушек · ✕ AEB' },
      rearRoom: { en: 'Tight Adult Legroom (2+2)', de: 'Knapper Fond (2+2-Sitzer)', ru: 'Тесный задний ряд (2+2)' },
      isofixEntry: { en: '✓ 2× ISOFIX · 3-Door Access', de: '✓ 2× ISOFIX · 3-Türer-Einstieg', ru: '✓ 2× ISOFIX · 3-дверный доступ' },
      bootVolume: '185 L / 550 L',
      seatUtility: { en: '50/50 Split-Fold Rear Bench', de: '50/50 umklappbare Rückbank', ru: 'Спинка складывается 50/50' },
      payloadRoof: '375 kg · 50 kg Roof',
      driveline: 'FWD · Open Diff',
      chassisFeel: { en: 'Nimble Urban Go-Kart Feel', de: 'Wendiges Stadt-Handling', ru: 'Юркий городской характер' },
      tractionDiff: { en: 'FWD · Electronic Traction', de: 'FWD · Traktionskontrolle', ru: 'FWD · Электронный антибукс' },
      braking1000: '~37.5 m',
      brakeSetup: { en: 'Front Discs + Rear Drums', de: 'Scheiben vorn + Trommeln hinten', ru: 'Диски спереди + барабаны сзади' },
      valueRetention: '@retHigh',
      resaleDemand: '@demFast'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'Fiat C514 5-Speed Synchronized Manual', de: 'Fiat C514 5-Gang-Schaltgetriebe', ru: '5-ст. МКПП Fiat C514' } },
            { k: 'gearsStages', v: { en: '5 Forward + Reverse', de: '5 Vorwärtsgänge + Rückwärtsgang', ru: '5 передач вперёд + задняя' } },
            { k: 'fluidService', v: { en: 'Tutela 75W-85 (~1.65 L · ~100,000 km)', de: 'Tutela 75W-85 (~1,65 L · ~100.000 km)', ru: 'Tutela 75W-85 (~1.65 л · ~100 000 км)' } }
          ],
          note: { en: 'Simple, light manual box ideal for city traffic; watch for input-shaft bearing whine on high-mileage cars.', de: 'Schlichtes, leichtgängiges Stadtgetriebe; bei hoher Laufleistung auf ruhige Eingangslager achten.', ru: 'Простая и лёгкая механика для города; на больших пробегах слушайте подшипник первичного вала.' }
        },
        clutchDmf: '@clutchSingle',
        driveline: '@driveFwd'
      },
      buildQualityRust: { rustProtection: '@rustGalvanized12y', suspensionWear: '@suspTorsionBeam' },
      electronicsReliability: { starterAlternator: '@starterStandard12v', electronicsRisk: '@elecSimpleEps' },
      rideNoiseComfort: {
        rideTuning: {
          specs: [{ k: 'damperSetup', v: { en: 'Short-Wheelbase MacPherson / Torsion Beam', de: 'Kurzer Radstand · McPherson / Verbundlenker', ru: 'Короткая база · McPherson / балка' } }],
          note: { en: 'Playful in town, but short wheelbase hops over harsh motorway expansion joints.', de: 'Handlich in der Stadt, auf kurzen Querfugen und Autobahnen aber spürbar straff.', ru: 'Юркая в городе, но на стыках и трассе короткая база заметно подпрыгивает.' }
        },
        highwayNoise: {
          specs: [{ k: 'cabinNoise130', v: { en: '~72 dB(A) at 130 km/h', de: '~72 dB(A) bei 130 km/h', ru: '~72 дБ(А) при 130 км/ч' } }],
          note: { en: 'Wind and tyre noise rise noticeably above 110 km/h — built primarily for city and B-road life.', de: 'Wind- und Abrollgeräusche nehmen über 110 km/h deutlich zu — klar für Stadt & Landstraße ausgelegt.', ru: 'Шум ветра и шин заметно растёт выше 110 км/ч — стихия машины это город и пригород.' }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [{ k: 'dashTrim', v: { en: 'Body-Coloured Painted Dash · Retro Switchgear', de: 'Lackiertes Retro-Cockpit · Solide Schalter', ru: 'Окрашенная передняя панель · Ретро-стиль' } }],
          note: { en: 'Charming design that ages well visually, though door plastics scratch easily.', de: 'Zeitloser Retro-Charme, auch wenn untere Türverkleidungen kratzempfindlich bleiben.', ru: 'Симпатичный интерьер, который не стареет визуально, но нижний пластик царапается.' }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: { specs: [{ k: 'turningDiam', v: '9.3 m' }, { k: 'bodyDimensions', v: '3,571 × 1,627 mm' }], note: { en: 'Ultra-compact footprint with City steering mode makes parallel parking effortless.', de: 'Winzige Abmessungen und City-Lenkmodus machen jede Parklücke zum Kinderspiel.', ru: 'Сверхкомпактные габариты и режим City позволяют парковаться почти в любой карман.' } },
        visibility: { specs: [{ k: 'sightlines', v: { en: 'Clear Upright Front · Thick C-Pillars', de: 'Gute Sicht vorn · Breite C-Säulen', ru: 'Хороший обзор вперёд · Широкие задние стойки' } }], note: { en: 'Rear parking sensors help cover the curved rear quarters.', de: 'Parksensoren hinten erleichtern das Rangieren trotz breiter C-Säule.', ru: 'Задние парктроники хорошо компенсируют широкие задние стойки.' } }
      },
      safetyProtection: {
        euroNcap: { specs: [{ k: 'ncapOverall', v: '★★★★★ (2007) · ★★★ (2017)' }, { k: 'airbagsCount', v: { en: '7 Airbags (incl. Driver Knee)', de: '7 Airbags (inkl. Knieairbag)', ru: '7 подушек (вкл. коленную)' } }], note: { en: 'Strong for its 2007 launch; 2017 re-test dropped stars mainly due to missing active AEB.', de: '2007 sehr stark; spätere Abwertung vor allem wegen fehlendem Notbremsassistenten.', ru: 'Отличный результат для 2007 года; позже звёзды снизились из-за отсутствия автоторможения.' } },
        safetyTech: { specs: [{ k: 'activeAssists', v: { en: '✓ ESP · ✓ 7 Airbags · ✕ AEB', de: '✓ ESP · ✓ 7 Airbags · ✕ Notbrems', ru: '✓ ESP · ✓ 7 подушек · ✕ AEB' } }], note: { en: 'Solid passive airbag count for a microcar, but lacks modern lane keep and AEB.', de: 'Gute passive Sicherheitsausstattung im Kleinstwagen, jedoch ohne moderne Assistenzsysteme.', ru: 'Хорошая пассивная защита для A-класса, но без современных активных ассистентов.' } }
      },
      passengerSpaceErgonomics: {
        rearRoom: { specs: [{ k: 'wheelbase', v: '2,300 mm' }], note: { en: 'Best treated as a 2+2: comfortable up front, occasional short trips only in the back.', de: 'Eher ein 2+2-Sitzer: vorn luftig, im Fond nur für Kinder oder Kurzstrecken.', ru: 'По сути 2+2: спереди просторно, сзади удобно только детям или в коротких поездках.' } },
        isofixEntry: { specs: [{ k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · 3-Door Tilt Entry', de: '✓ 2× ISOFIX · 3-Türer-Einstieg', ru: '✓ 2× ISOFIX · Откидные спинки' } }], note: { en: 'Front seats slide and fold, though daily child-seat buckling takes patience.', de: 'Klappsitze erleichtern den Zugang, tägliches Anschnallen hinten bleibt aber eng.', ru: 'Передние кресла откидываются, но каждый день сажать ребёнка сзади неудобно.' } }
      },
      interiorBootSpace: {
        bootVolume: { specs: [{ k: 'bootUpDown', v: '185 L / 550 L' }], note: { en: 'Sized for weekly groceries or two cabin suitcases, not strollers or holiday luggage.', de: 'Genug für den Wocheneinkauf oder zwei Handgepäckkoffer, nicht für große Urlaube.', ru: 'Хватает на пакеты из магазина или пару ручных чемоданов, но не на семейный отпуск.' } },
        seatUtility: { specs: [{ k: 'foldingMech', v: { en: '50/50 Split-Fold Rear Bench (Lounge+)', de: '50/50 umklappbare Rückbank (ab Lounge)', ru: 'Спинка 50/50 (с версии Lounge)' } }], note: { en: 'Higher trims split 50/50; base Pop cars often came with a single-piece backrest.', de: 'Höhere Linien bieten 50/50-Teilung; Basis-Pop oft nur mit einteiliger Lehne.', ru: 'В старших версиях спинка делится 50/50, в базовой Pop встречается цельная.' } }
      },
      payloadTowing: {
        payloadRoof: { specs: [{ k: 'maxPayload', v: '375 kg' }, { k: 'roofLoad', v: '50 kg' }], note: { en: 'Light city-car payload; check load rating before fitting a roof box on glass-roof Lounge cars.', de: 'Geringe Kleinstwagen-Zuladung; beim Glasdach auf die zulässige Dachlast achten.', ru: 'Небольшая грузоподъёмность; на версиях со стеклянной крышей следите за нагрузкой.' } },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: { specs: [{ k: 'kerbWeight', v: '940 kg' }], note: { en: 'Feathery weight makes urban lane changes effortless with playful front-end response.', de: 'Geringes Gewicht sorgt für spielerische Handlichkeit im Stadtverkehr.', ru: 'Малый вес дарит живую и лёгкую реакцию на руль в городе.' } },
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
        fiat500CityIcon: {
          en: 'You live and park in the city: 3.57 m length and a 9.3 m turning circle fit anywhere.',
          de: 'Du fährst und parkst vor allem in der Stadt: 3,57 m Länge und 9,3 m Wendekreis passen überall.',
          ru: 'Ты ездишь и паркуешься в городе: длина 3,57 м и разворот 9,3 м пролезут куда угодно.'
        },
        fiat500ResaleCharm: {
          en: 'You want timeless style and strong resale: Retro Italian design keeps demand consistently high.',
          de: 'Du willst zeitlosen Stil und starken Werterhalt: Das Retro-Design bleibt dauerhaft begehrt.',
          ru: 'Ты ценишь стиль и ликвидность: ретро-дизайн держит стабильно высокий спрос на вторичке.'
        },
        fiat500TinyBootRear: {
          en: 'You regularly carry adults or bulky luggage: The 185 L boot and tight 2+2 rear bench fill up fast.',
          de: 'Du nimmst oft Erwachsene oder viel Gepäck mit: 185 L Kofferraum und enger Fond stoßen rasch an Grenzen.',
          ru: 'Ты часто возишь взрослых или крупный багаж: багажник 185 л и тесный задний ряд быстро заканчиваются.'
        },
        fiat500ModestAutobahn: {
          en: 'You commute daily at 130+ km/h: Short wheelbase, wind noise, and modest power feel busy on motorways.',
          de: 'Du pendelst täglich schnell auf der Autobahn: Kurzer Radstand, Windgeräusche und wenig PS wirken unruhig.',
          ru: 'Ты каждый день ездишь 130+ км/ч по трассе: короткая база, шум и скромная мощность утомляют.'
        },
        fiat500TwinAirQuirk: {
          en: 'You prefer smooth, quiet four-cylinder refinement: The 2-cylinder TwinAir sounds lively and drinks more when pushed.',
          de: 'Du bevorzugst laufruhige Vierzylinder: Der 2-Zylinder TwinAir brummt markant und schluckt bei Last.',
          ru: 'Ты любишь тихую работу 4 цилиндров: 2-цилиндровый TwinAir шумит и заметно расходует при разгоне.'
        },
        fiat500DualogicSkip: {
          en: 'You want smooth automatic comfort: The robotized Dualogic nods between shifts and wears actuators.',
          de: 'Du willst eine sanfte Automatik: Die Dualogic-Halbautomatik nickt beim Schalten und ist anfällig.',
          ru: 'Ты хочешь плавный классический автомат: робот Dualogic клюёт при смене передач и требует внимания.'
        },
        fiat500LowTaxCheap: {
          en: 'You want minimal fixed costs: Cheap tyres, low tax, and affordable FIRE parts keep annual bills tiny.',
          de: 'Du willst minimale Fixkosten: Günstige Reifen, niedrige Steuer und bezahlbare Ersatzteile sparen jährlich.',
          ru: 'Ты ищешь минимальные расходы: недорогие шины, низкий налог и доступные запчасти экономят бюджет.'
        }
      }
    },
    buyerFitGroups: {
      'fire-petrol': {
        summary: {
          en: 'The simplest, cheapest, and most reliable way to own a Fiat 500 — built for city and local commuting.',
          de: 'Der einfachste, günstigste und zuverlässigste Weg zum Fiat 500 — ideal für Stadt und Umland.',
          ru: 'Самый простой, недорогой и надёжный Fiat 500 — идеален для города и коротких поездок.'
        },
        ideal: ['fiat500CityIcon', 'fiat500ResaleCharm', 'globalSimpleNoTurbo', 'fiat500LowTaxCheap'],
        skip: ['fiat500TinyBootRear', 'fiat500ModestAutobahn', 'globalHotHatchStiff']
      },
      'hybrid-gse': {
        summary: {
          en: 'Modern mild-hybrid city commuter with a slick 6-speed manual and ultra-low urban fuel bills.',
          de: 'Moderner Mild-Hybrid für die Stadt mit leichtem 6-Gang-Getriebe und sehr niedrigem Verbrauch.',
          ru: 'Современный мягкий гибрид для города с 6-ст. механикой и минимальным расходом.'
        },
        ideal: ['fiat500CityIcon', 'fiat500ResaleCharm', 'globalPetrolCityZones', 'fiat500LowTaxCheap'],
        skip: ['fiat500TinyBootRear', 'fiat500ModestAutobahn', 'globalHotHatchStiff']
      },
      'twinair-turbo': {
        summary: {
          en: 'Characterful turbocharged 2-cylinder with punchy mid-range urge, best kept with strict annual oil changes.',
          de: 'Charakterstarker Turbo-Zweizylinder mit spritzigem Durchzug — braucht aber strikte jährliche Ölwechsel.',
          ru: 'Характерный турбо-двухцилиндровый мотор с бодрой серединой, но требовательный к качеству масла.'
        },
        ideal: ['fiat500CityIcon', 'fiat500ResaleCharm', 'globalPetrolCityZones'],
        skip: ['fiat500TinyBootRear', 'fiat500TwinAirQuirk', 'fiat500ModestAutobahn']
      },
      'multijet-diesel': {
        summary: {
          en: 'Ultra-frugal micro-diesel for long-distance commuters who avoid short urban stop-start trips.',
          de: 'Extrem sparsamer Kleinstwagen-Diesel für Vielfahrer, die reine Kurzstrecken konsequent meiden.',
          ru: 'Сверхэкономичный дизельный малыш для тех, кто много ездит по трассе без коротких поездок.'
        },
        ideal: ['fiat500CityIcon', 'globalDieselLongRange', 'fiat500ResaleCharm'],
        skip: ['globalDieselShortTripRisk', 'fiat500TinyBootRear', 'fiat500ModestAutobahn']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Well-Protected Shell — Inspect Door Handles & Tailgate Wiring',
          strengths: ['Galvanized Tychy body panels resist major rust better than older Fiat city cars.'],
          watchouts: ['Outer chrome door handle hinges snap frequently, and tailgate boot-loom wires crack with age.', 'Rear shock lower bushes and front drop-links wear on rough city streets.'],
          beforeYouBuy: ['Open both doors firmly to check hinge play.', 'Test rear wiper, number-plate lights, and boot release.', 'Check rear spring perches and exhaust backbox for rust.']
        },
        de: {
          headline: 'Gut geschützte Karosserie — Türgriffe & Heckklappen-Kabelbaum prüfen',
          strengths: ['Verzinkte Karosserie aus Tychy zeigt deutlich besseren Rostschutz als ältere Fiat-Kleinwagen.'],
          watchouts: ['Scharniere der äußeren Türgriffe brechen häufig, zudem knicken die Kabel in der Heckklappen-Tülle.', 'Hintere Stoßdämpferlager und vordere Koppelstangen verschleißen auf schlechten Straßen.'],
          beforeYouBuy: ['Beide Türgriffe auf festes Spiel testen.', 'Heckwischer, Kennzeichenlicht und Kofferraumentriegelung prüfen.', 'Federteller hinten und Endschalldämpfer auf Rost ansehen.']
        },
        ru: {
          headline: 'Хороший антикор кузова — проверьте дверные ручки и жгут крышки багажника',
          strengths: ['Оцинкованный кузов польской сборки заметно лучше сопротивляется коррозии, чем старые модели.'],
          watchouts: ['Петли наружных ручек дверей часто ломаются, а провода в гофре крышки багажника переламываются.', 'Сайлентблоки задних амортизаторов и стойки стабилизатора изнашиваются на плохих дорогах.'],
          beforeYouBuy: ['Проверьте обе дверные ручки на люфт.', 'Убедитесь в работе заднего дворника, подсветки номера и замка багажника.', 'Осмотрите задние опоры пружин и глушитель на коррозию.']
        }
      },
      electronicsReliability: {
        en: {
          headline: 'Simple Electronics — Watch Tailgate Loom & Weak 12V Battery',
          strengths: ['Straightforward CAN architecture keeps repairs affordable at independent garages.'],
          watchouts: ['Cracked wires in the tailgate rubber boot cause random rear wiper, lock, and light faults.', 'Aging 12V batteries trigger phantom Dualogic, EPS, or Stop-Start warnings.'],
          beforeYouBuy: ['Turn City steering mode on/off and feel for smooth assist.', 'Check instrument cluster for any flashing mileage odometer.']
        },
        de: {
          headline: 'Überschaubare Elektrik — Kabelbaum & Batterie im Blick behalten',
          strengths: ['Einfache Bordnetz-Architektur sorgt für günstige Reparaturen in freien Werkstätten.'],
          watchouts: ['Gebrochene Leitungen in der Heckklappen-Durchführung verursachen Ausfälle an Wischer und Schloss.', 'Schwache 12V-Batterien lösen häufig falsche EPS-, Dualogic- oder Start-Stopp-Meldungen aus.'],
          beforeYouBuy: ['City-Lenkmodus testen und auf gleichmäßige Unterstützung achten.', 'Prüfen, ob die Kilometeranzeige im Tacho blinkt (Steuergeräte-Hinweis).']
        },
        ru: {
          headline: 'Простая электрика — следите за жгутом багажника и слабой АКБ',
          strengths: ['Несложная электроника легко и недорого чинится в обычных сервисах.'],
          watchouts: ['Перелом проводов в гофре багажника вызывает сбои дворника, замка и подсветки.', 'Подсевший аккумулятор 12В часто провоцирует ложные ошибки ЭУР, Dualogic и старт-стоп.'],
          beforeYouBuy: ['Проверьте работу кнопки City на руле.', 'Убедитесь, что пробег на приборной панели не мигает.']
        }
      }
    },
    dossierGroups: {
      'standard-chassis': ['buildQualityRust', 'electronicsReliability']
    },

    sharedGearboxes: {
      '5-mt': {
        category: 'manual',
        label: { en: '5-Speed Manual', de: '5-Gang-Schaltgetriebe', ru: '5-ст. Механика' },
        shortLabel: { en: '5-MT', de: '5-Gang', ru: '5-МКПП' },
        subLabel: { en: 'Fiat C514.5 · Dry Single-Clutch Manual', de: 'Fiat C514.5 · Schaltgetriebe', ru: 'Fiat C514.5 · Механика' },
        specOverrides: { gearbox: '@manual5', clutchDmf: '@singleClutch' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Fiat C514.5 5-Speed Synchronized Manual', de: 'Fiat C514.5 5-Gang-Schaltgetriebe', ru: '5-ст. МКПП Fiat C514.5' } },
                { k: 'gearsStages', v: { en: '5 Forward + Reverse', de: '5 Vorwärtsgänge + Rückwärtsgang', ru: '5 передач вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'Tutela 75W-85 (~1.65 L · ~100,000 km)', de: 'Tutela 75W-85 (~1,65 L · ~100.000 km)', ru: 'Tutela 75W-85 (~1.65 л · ~100 000 км)' } }
              ],
              note: { en: 'Light, simple 5-speed manual box; cheap to rebuild if the input bearing starts whining.', de: 'Leichtgängiges 5-Gang-Getriebe; günstig zu überholen, falls ein Lager summt.', ru: 'Лёгкая и простая механика, недорогая в ремонте при износе подшипника.' }
            }
          }
        }
      },
      '6-mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'Fiat C514.6 · Dry Single-Clutch Manual', de: 'Fiat C514.6 · Schaltgetriebe', ru: 'Fiat C514.6 · Механика' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@singleClutch' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Fiat C514.6 6-Speed Synchronized Manual', de: 'Fiat C514.6 6-Gang-Schaltgetriebe', ru: '6-ст. МКПП Fiat C514.6' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärtsgänge + Rückwärtsgang', ru: '6 передач вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'Tutela 75W-85 (~1.8 L · ~100,000 km)', de: 'Tutela 75W-85 (~1,8 L · ~100.000 km)', ru: 'Tutela 75W-85 (~1.8 л · ~100 000 км)' } }
              ],
              note: { en: 'Extra 6th gear noticeably calms motorway rpm and fuel consumption compared to the 5-speed.', de: 'Der sechste Gang senkt Autobahndrehzahl und Verbrauch spürbar gegenüber dem 5-Gang-Getriebe.', ru: 'Шестая передача заметно снижает обороты и расход на трассе.' }
            }
          }
        }
      },
      '5-mt-diesel': {
        category: 'manual',
        label: { en: '5-Speed Manual (HD)', de: '5-Gang-Schaltgetriebe (HD)', ru: '5-ст. Механика (HD)' },
        shortLabel: { en: '5-MT', de: '5-Gang', ru: '5-МКПП' },
        subLabel: { en: 'Fiat C510.5 · Heavy-Duty Manual', de: 'Fiat C510.5 · Verstärktes Schaltgetriebe', ru: 'Fiat C510.5 · Усиленная механика' },
        specOverrides: { gearbox: '@manual5', clutchDmf: '@clutchDmf' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Fiat C510.5 Reinforced 5-Speed Manual', de: 'Fiat C510.5 Verstärktes 5-Gang-Schaltgetriebe', ru: 'Усиленная 5-ст. МКПП Fiat C510.5' } },
                { k: 'gearsStages', v: { en: '5 Forward + Reverse', de: '5 Vorwärtsgänge + Rückwärtsgang', ru: '5 передач вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'Tutela 75W-85 (~2.0 L · ~100,000 km)', de: 'Tutela 75W-85 (~2,0 L · ~100.000 km)', ru: 'Tutela 75W-85 (~2.0 л · ~100 000 км)' } }
              ],
              note: { en: 'Stronger C510 casing built for diesel torque; noticeably tougher than the petrol C514.', de: 'Stärkeres C510-Getriebe für hohes Diesel-Drehmoment — deutlich robuster als das C514.', ru: 'Более крепкая коробка C510 под дизельный момент — выносливее бензиновой C514.' }
            },
            clutchDmf: '@clutchDmf'
          }
        }
      },
      '5-dualogic': {
        category: 'automatic',
        label: { en: 'Dualogic 5-Speed AMT', de: 'Dualogic 5-Gang-Automatik', ru: 'Робот Dualogic 5-ст.' },
        shortLabel: { en: 'Dualogic', de: 'Dualogic', ru: 'Dualogic' },
        subLabel: { en: 'C514 Dualogic · Automated Single-Clutch', de: 'C514 Dualogic · Automatisiertes Schaltgetriebe', ru: 'C514 Dualogic · Однодисковый робот' },
        specOverrides: {
          gearbox: { en: '5-Speed Dualogic AMT', de: '5-Gang Dualogic (Halbautomatik)', ru: '5-ст. робот Dualogic' },
          clutchDmf: '@singleClutch'
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Magneti Marelli Dualogic Robotized Single-Clutch', de: 'Magneti Marelli Dualogic (Automatisiertes Schaltgetriebe)', ru: 'Однодисковый робот Magneti Marelli Dualogic' } },
                { k: 'gearsStages', v: { en: '5 Forward + Reverse (Hydraulic Actuator)', de: '5 Vorwärtsgänge + Rückwärtsgang (Hydraulik-Aktuator)', ru: '5 передач + задняя (гидроактуатор)' } },
                { k: 'fluidService', v: { en: 'CS Speed Hydraulic Fluid (~60,000 km)', de: 'CS-Speed-Hydrauliköl (~60.000 km)', ru: 'Жидкость CS Speed (~60 000 км)' } }
              ],
              note: { en: 'Jerky automatic shifts and known hydraulic pump/accumulator failures past 80–120k km.', de: 'Ruckige Schaltvorgänge und bekannte Defekte an Hydraulikpumpe und Druckspeicher ab 80–120 Tkm.', ru: 'Рывки при переключении и известные отказы гидронасоса и груши после 80–120 тыс. км.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 4.8, badges: { en: ['Jerky Robotized AMT', 'Actuator Wear Risk'], de: ['Ruckige Halbautomatik', 'Aktuator-Risiko'], ru: ['Рывки робота', 'Риск актуатора'] } }
        },
        dossier: {
          en: {
            headline: 'Robotized Dualogic — Convenience With Costly Actuator Risk',
            strengths: ['Keeps fuel economy similar to the manual without torque-converter losses.'],
            watchouts: ['Hydraulic pump, pressure accumulator, and clutch wear cause neutral lockouts.', 'Distinct head-nod between 1st and 2nd gear in automatic mode.'],
            beforeYouBuy: ['Listen for the hydraulic pump priming when opening the driver door — it should stop within 6 seconds.', 'Test 1st-to-2nd shift smoothness and reverse engagement warm and cold.']
          },
          de: {
            headline: 'Dualogic-Halbautomatik — Komfort mit teurem Aktuator-Risiko',
            strengths: ['Ähnlich sparsam wie der Handschalter ohne Wandlerverluste.'],
            watchouts: ['Hydraulikpumpe, Druckspeicher und Kupplung können das Getriebe in den Leerlauf sperren.', 'Deutliches Schaltnicken zwischen dem 1. und 2. Gang im Automatikmodus.'],
            beforeYouBuy: ['Beim Öffnen der Fahrertür auf die Hydraulikpumpe hören — muss nach ca. 6 Sek. stoppen.', 'Wechsel 1.–2. Gang und Rückwärtsgang kalt und warm prüfen.']
          },
          ru: {
            headline: 'Робот Dualogic — удобство в городе с риском дорогого ремонта',
            strengths: ['Сохраняет расход топлива на уровне механики без потерь гидротрансформатора.'],
            watchouts: ['Износ гидронасоса, груши и сцепления способен заблокировать коробку в нейтрали.', 'Заметные кивки при смене 1-й и 2-й передач в автоматическом режиме.'],
            beforeYouBuy: ['При открытии двери послушайте насос — он должен замолкать через 5–6 секунд.', 'Проверьте плавность переключений 1–2 и включение задней передачи.']
          }
        },
        repairGuideExtra: {
          routine: [
            { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Dualogic hydraulic fluid check & clutch recalibration', de: 'Dualogic-Hydrauliköl prüfen & Kupplung anlernen', ru: 'Проверка жидкости Dualogic и адаптация сцепления' }, cost: '€150–€240' }
          ],
          critical: [
            { when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' }, action: { en: 'Dualogic pressure accumulator & hydraulic pump', de: 'Dualogic-Druckspeicher & Hydraulikpumpe', ru: 'Гидроаккумулятор и насос робота Dualogic' }, cost: '€650–€1,250', risk: { en: 'Gearbox drops to neutral and refuses to shift', de: 'Getriebe schaltet in Leerlauf und blockiert', ru: 'Коробка уходит в нейтраль и не включает передачи' }, damage: '€1,500–€2,400' }
          ]
        }
      }
    },

    engines: [
      {
        id: '1.2-8v-69',
        defaultGearboxId: '5-mt',
        gearboxes: [
          { id: '5-mt', isDefault: true },
          {
            id: '5-dualogic',
            estUsedPrice: '€8,200',
            specOverrides: { sprint0100: '12.9 s', topSpeed: '160 km/h', realWorldFuel: '5.5–6.3 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 4.1, badges: { en: ['12.9s 0–100 km/h', '160 km/h Top Speed'], de: ['12,9s 0–100 km/h', '160 km/h Vmax'], ru: ['12,9с до 100 км/ч', '160 км/ч макс.'] } },
              efficiencyFuel: { score: 7.7, badges: { en: ['5.5–6.3 L/100km', 'Dualogic AMT'], de: ['5,5–6,3 L/100km', 'Dualogic AMT'], ru: ['5,5–6,3 л/100 км', 'Робот Dualogic'] } }
            }
          }
        ],
        buyerFitGroup: 'fire-petrol',
        dossierGroup: 'standard-chassis',
        isDefault: true,
        fuelType: 'petrol',
        hp: 69,
        drivetrain: 'FWD',
        engineBadge: '1.2 8V FIRE • 69 HP',
        engineSubLabel: {
          en: '1.2L 4-Cylinder (07/2007–08/2020) • 5-MT • 102 Nm',
          de: '1.2L Reihenvierzylinder (07/2007–08/2020) • 5-Gang • 102 Nm',
          ru: '1.2L 4-цил. (07/2007–08/2020) • 5-МКПП • 102 Н·м'
        },
        originalMsrp: { en: '€14,500 New', de: '14.500 € Neu', ru: '€14 500 новый' },
        estUsedPrice: '€7,800',
        perkLabel: { en: 'Bulletproof FIRE • Lowest Upkeep', de: 'Robuster FIRE-Motor • Günstigster Unterhalt', ru: 'Неубиваемый FIRE • Минимальные траты' },
        remarkablePositives: {
          en: [
            'Bulletproof 1.2 FIRE 4-cylinder with cheap parts',
            'Iconic retro design with ultra-strong used resale',
            'Tiny 9.3 m turning circle and City steering mode',
            'Low tax, insurance, and frugal 5.4–6.2 L/100km',
            'Simple single-mass clutch and easy home servicing'
          ],
          de: [
            'Unverwüstlicher 1.2-FIRE-Vierzylinder mit günstigen Teilen',
            'Zeitloses Retro-Design mit extrem starkem Werterhalt',
            'Winziger 9,3-m-Wendekreis mit leichtem City-Modus',
            'Günstige Steuer & Versicherung sowie 5,4–6,2 L/100km',
            'Einfache Kupplung ohne ZMS und unkomplizierte Wartung'
          ],
          ru: [
            'Неубиваемый 4-цилиндровый мотор FIRE с дешёвыми деталями',
            'Культовый ретро-дизайн и отличная ликвидность',
            'Крошечный разворот 9,3 м и лёгкий режим руля City',
            'Минимальные налоги, страховка и 5,4–6,2 л/100 км',
            'Простое сцепление без двухмассового маховика'
          ]
        },
        notableNegatives: {
          en: [
            'Slow 12.9s sprint feels breathless on autobahn hills',
            'Tiny 185 L boot limits shopping and weekend luggage',
            'Tight rear bench suited only to children or short hops',
            'Short wheelbase hops over harsh motorway expansion joints',
            'Door handle hinges and tailgate wiring commonly fail'
          ],
          de: [
            'Träge 12,9 s auf 100 km/h wirken am Berg angestrengt',
            'Kleiner 185-L-Kofferraum schränkt Gepäck stark ein',
            'Enger Fond taugt nur für Kinder oder Kurzstrecken',
            'Kurzer Radstand hoppelt über harte Autobahn-Querfugen',
            'Türgriff-Scharniere und Heckklappen-Kabel brechen oft'
          ],
          ru: [
            'Медленный разгон 12,9 с с трудом даётся в горку на трассе',
            'Багажник 185 л ограничивает покупки и поездки',
            'Тесный задний ряд подходит лишь детям и на короткие пути',
            'Короткая база подпрыгивает на жёстких стыках дороги',
            'Часто ломаются петли дверных ручек и жгут багажника'
          ]
        },
        specOverrides: {
          engineName: { en: '1.2L 8V FIRE (169A4000)', de: '1.2L 8V FIRE Sauger (169A4000)', ru: '1.2L 8V FIRE (169A4000)' },
          forcedInduction: '@na',
          injection: '@port',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '800 kg',
          sprint0100: '12.9 s',
          topSpeed: '160 km/h',
          peakTorque: '102 Nm @ 3,000 rpm',
          passingPunch: { en: 'Calm · Built for City Pace', de: 'Gemächlich · Für Stadtverkehr', ru: 'Спокойный · Для города' },
          realWorldFuel: '5.4–6.2 L/100km',
          tankRange: '35 L (~600 km)',
          euroNorm: 'Euro 4 / 5 / 6',
          taxInsurance: '@tierVeryLow',
          timingDrive: '@belt',
          serviceWear: '@tierVeryLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.8,
            badges: { en: ['Proven FIRE Block', 'No Turbo / No DMF'], de: ['Robuster FIRE-Motor', 'Kein Turbo / ZMS'], ru: ['Надёжный блок FIRE', 'Без турбины и ДММ'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.2L 8V FIRE Inline-4', de: '1.2L 8V FIRE Reihenvierzylinder', ru: '1.2L 8V FIRE рядный 4-цил.' } },
                  { k: 'engineCode', v: '169A4000' },
                  { k: 'displacement', v: '1,242 cc' },
                  { k: 'output', v: { en: '51 kW (69 HP)', de: '51 kW (69 PS)', ru: '51 кВт (69 л.с.)' } }
                ],
                note: { en: 'Classic Fiat 8-valve port-injected workhorse known for 250,000+ km simplicity.', de: 'Legendärer 8-Ventil-Saugrohreinspritzer, bekannt für über 250.000 km ohne große Dramen.', ru: 'Простой 8-клапанный атмосферник, легко проходящий 250 000+ км.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Ultra-Reliable 1.2 FIRE — Just Keep Timing Belt & Thermostat Fresh',
                strengths: ['Simple 8-valve head, port injection, and zero turbocharger make it the safest 500 engine.', 'Low oil capacity and cheap OEM parts keep repairs remarkably affordable.'],
                watchouts: ['Change timing belt and water pump every 5 years / 120,000 km without delay.', 'Thermostat housing and oil sump rust are the two common age-related items.'],
                beforeYouBuy: [
                  'Verify the last timing belt & water pump invoice date (5-year limit).',
                  'Check engine temperature warms steadily to midpoint with working cabin heat.',
                  'Inspect oil sump pan underside for scaling rust.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil, filters & coolant level check', cost: '€130–€180', ifIgnored: 'Minor sludge buildup on short trips', damageCost: '€350+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Timing belt, water pump & spark plugs (5-yr mark)', cost: '€380–€540', ifIgnored: 'Belt snap (non-interference on older, risky on later VVT)', damageCost: '€900–€1,800' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Thermostat housing & gearbox oil refresh', cost: '€160–€260', ifIgnored: 'Overcooling or whining 5-speed bearing', damageCost: '€450–€950' },
                  { tier: 'orange', km: '130,000–175,000 km / 9–12 yrs', action: 'Clutch kit & front wishbone bushes', cost: '€480–€720', ifIgnored: 'Slipping clutch or clunking suspension', damageCost: '€850+' },
                  { tier: 'orange', km: '175,000–215,000 km / 12–15 yrs', action: 'Second timing belt kit & oil sump rust check', cost: '€420–€640', ifIgnored: 'Oil leak from rusted sump pan', damageCost: '€500–€1,100' },
                  { tier: 'red', km: '215,000–250,000+ km / 15+ yrs', action: 'Exhaust backbox, catalyst & rear dampers', cost: '€450–€820', ifIgnored: 'Failed emissions test or worn damping', damageCost: '€950+' }
                ]
              },
              de: {
                headline: 'Unverwüstlicher 1.2 FIRE — nur Zahnriemen & Ölwanne im Blick behalten',
                strengths: ['Einfacher 8-Ventiler mit Saugrohreinspritzung und ohne Turbo — die sicherste 500-Motorisierung.', 'Geringe Ölmenge und sehr günstige Ersatzteile halten die Werkstattkosten niedrig.'],
                watchouts: ['Zahnriemen inklusive Wasserpumpe strikt alle 5 Jahre / 120.000 km wechseln.', 'Rostige Ölwannen und schwächelnde Thermostate sind typische Alterserscheinungen.'],
                beforeYouBuy: [
                  'Rechnung zum letzten Zahnriemen- und Wasserpumpenwechsel prüfen (5-Jahres-Frist).',
                  'Auf gleichmäßiges Warmwerden bis zur Mittelstellung und funktionierende Heizung achten.',
                  'Unterseite der Ölwanne auf Rostschichten prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel & Filterservice', cost: '130–180 €', ifIgnored: 'Ölschlamm bei reinem Kurzstreckenbetrieb', damageCost: '350 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zahnriemen, Wasserpumpe & Zündkerzen (5 J.)', cost: '380–540 €', ifIgnored: 'Riemenriss (Risiko bei VVT-Versionen)', damageCost: '900–1.800 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Thermostat & Getriebeölwechsel', cost: '160–260 €', ifIgnored: 'Zu kalter Motorlauf oder Getriebelager', damageCost: '450–950 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 9–12 J.', action: 'Kupplungssatz & vordere Querlenker', cost: '480–720 €', ifIgnored: 'Durchrutschende Kupplung & HU-Mangel', damageCost: '850 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 12–15 J.', action: 'Zweiter Zahnriemen & Ölwannen-Check', cost: '420–640 €', ifIgnored: 'Ölverlust durch durchgerostete Ölwanne', damageCost: '500–1.100 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 15+ J.', action: 'Endschalldämpfer, Kat & Stoßdämpfer hinten', cost: '450–820 €', ifIgnored: 'AU-Ausfall oder schwammiges Fahrwerk', damageCost: '950 €+' }
                ]
              },
              ru: {
                headline: 'Сверхнадёжный 1.2 FIRE — главное вовремя менять ремень ГРМ',
                strengths: ['Простой 8-клапанный атмосферник без турбины — самый беспроблемный мотор в линейке.', 'Малый объём масла и копеечные запчасти делают содержание предельно дешёвым.'],
                watchouts: ['Меняйте ремень ГРМ и помпу каждые 5 лет / 120 000 км без задержек.', 'Типичные возрастные мелочи — коррозия поддона и пластиковый термостат.'],
                beforeYouBuy: [
                  'Проверьте дату последней замены ремня ГРМ и помпы (регламент 5 лет).',
                  'Убедитесь, что двигатель ровно прогревается и печка хорошо греет.',
                  'Осмотрите снизу масляный поддон на предмет ржавчины.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное ТО: масло и фильтры', cost: '€130–180', ifIgnored: 'Эмульсия при коротких поездках', damageCost: '€350+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Ремень ГРМ, помпа и свечи (раз в 5 лет)', cost: '€380–540', ifIgnored: 'Обрыв ремня и риск загиба клапанов', damageCost: '€900–1 800' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Термостат и замена масла в МКПП', cost: '€160–260', ifIgnored: 'Недогрев или гул подшипника коробки', damageCost: '€450–950' },
                  { tier: 'orange', km: '130–175 тыс. км / 9–12 лет', action: 'Комплект сцепления и передние рычаги', cost: '€480–720', ifIgnored: 'Пробуксовка сцепления и стуки', damageCost: '€850+' },
                  { tier: 'orange', km: '175–215 тыс. км / 12–15 лет', action: 'Вторая замена ГРМ и проверка поддона', cost: '€420–640', ifIgnored: 'Течь масла из проржавевшего поддона', damageCost: '€500–1 100' },
                  { tier: 'red', km: '215–250+ тыс. км / 15+ лет', action: 'Глушитель, катализатор и задние амортизаторы', cost: '€450–820', ifIgnored: 'Провал техосмотра и раскачка', damageCost: '€950+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.4, badges: { en: ['Simple C514 5-MT', 'Low Rebuild Cost'], de: ['Simple C514 5-Gang', 'Günstige Wartung'], ru: ['Простая C514 5-МКПП', 'Дешёвый ремонт'] } },
          buildQualityRust: { score: 6.5, badges: { en: ['Galvanized Shell', 'Door Handle Hinge'], de: ['Verzinkte Basis', 'Türgriff-Scharnier'], ru: ['Оцинковка кузова', 'Петли дверных ручек'] } },
          electronicsReliability: { score: 6.4, badges: { en: ['Simple CAN Bus', 'Tailgate Loom Risk'], de: ['Einfacher CAN-Bus', 'Heckklappen-Kabel'], ru: ['Простой CAN', 'Жгут багажника'] } },
          rideNoiseComfort: { score: 5.5, badges: { en: ['Short-Base Hop', '~72 dB Highway'], de: ['Straffe Stadt-Basis', '~72 dB Autobahn'], ru: ['Упругая база', '~72 дБ на трассе'] } },
          interiorQualityFeatures: { score: 6.6, badges: { en: ['Retro Painted Dash', 'Physical Controls'], de: ['Retro-Cockpit', 'Echte Tasten'], ru: ['Ретро-панель', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 8.6, badges: { en: ['9.3m Turning', 'City Steering Mode'], de: ['9,3m Wendekreis', 'City-Lenkmodus'], ru: ['Разворот 9,3м', 'Режим City'] } },
          safetyProtection: { score: 6.2, badges: { en: ['7 Airbags', 'No Modern AEB'], de: ['7 Airbags', 'Ohne Notbrems'], ru: ['7 подушек', 'Без автотормоза'] } },
          passengerSpaceErgonomics: { score: 4.5, badges: { en: ['Tight 2+2 Rear', '3-Door Entry'], de: ['Enger 2+2-Fond', '3-Türer-Einstieg'], ru: ['Тесный 2+2', '3-дверный вход'] } },
          interiorBootSpace: { score: 3.8, badges: { en: ['185L Tiny Boot', '50/50 Fold (Lounge+)'], de: ['185L Kofferraum', '50/50 ab Lounge'], ru: ['Багажник 185 л', 'Спинка 50/50'] } },
          payloadTowing: { score: 4.9, badges: { en: ['375 kg Payload', '800 kg Braked'], de: ['375 kg Zuladung', '800 kg Zuglast'], ru: ['375 кг нагрузка', 'Прицеп 800 кг'] } },
          accelerationOvertaking: { score: 3.8, badges: { en: ['12.9s 0–100 km/h', '160 km/h Top Speed'], de: ['12,9s 0–100 km/h', '160 km/h Vmax'], ru: ['12,9с до 100 км/ч', '160 км/ч макс.'] } },
          midRangeTorquePassing: { score: 4.0, badges: { en: ['102 Nm Torque', 'Built for City Pace'], de: ['102 Nm Moment', 'Für Stadtverkehr'], ru: ['102 Н·м момент', 'Для города'] } },
          handlingAgility: { score: 6.8, badges: { en: ['940 kg Featherweight', 'Agile Turn-In'], de: ['940 kg Leichtgewicht', 'Wendig in der Stadt'], ru: ['940 кг вес', 'Юркий в городе'] } },
          brakingPerformance: { score: 6.8, badges: { en: ['Front Disc / Rear Drum', '~37.5m Stop'], de: ['Scheibe / Trommel', '~37,5m Bremsweg'], ru: ['Диски / барабаны', '~37,5м путь'] } },
          efficiencyFuel: { score: 7.8, badges: { en: ['5.4–6.2 L/100km', '~600 km Range'], de: ['5,4–6,2 L/100km', '~600 km Reichweite'], ru: ['5,4–6,2 л/100 км', '~600 км запас'] } },
          taxInsuranceNorm: { score: 8.6, badges: { en: ['Euro 6 Petrol', 'Tiny Annual Tax'], de: ['Euro 6 Benziner', 'Sehr günstige Steuer'], ru: ['Euro 6 бензин', 'Минимальный налог'] } },
          maintenanceRepairCosts: {
            score: 8.8,
            badges: { en: ['Cheap FIRE Parts', 'Simple Servicing'], de: ['Günstige FIRE-Teile', 'Einfache Wartung'], ru: ['Дешёвые детали FIRE', 'Простое ТО'] },
            repairGuide: {
              routine: [
                { when: { en: '120,000 km / 5 yrs', de: '120.000 km / 5 Jahre', ru: '120 000 км / 5 лет' }, action: { en: 'Timing belt kit & water pump replacement', de: 'Zahnriemen-Satz inkl. Wasserpumpe erneuern', ru: 'Замена комплекта ремня ГРМ и помпы' }, cost: '€380–€540' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Coolant flush & thermostat inspection', de: 'Kühlmittel wechseln & Thermostat prüfen', ru: 'Замена антифриза и проверка термостата' }, cost: '€140–€220' }
              ],
              critical: [
                { when: { en: '60,000–120,000 km', de: '60.000–120.000 km', ru: '60–120 тыс. км' }, action: { en: 'Outer door handle hinge kit', de: 'Türgriff-Scharnier außen erneuern', ru: 'Замена петли наружной дверной ручки' }, cost: '€60–€140', risk: { en: 'Door handle snaps off in hand', de: 'Griff bricht beim Öffnen ab', ru: 'Ручка обламывается при открытии' }, damage: '€180–€320' },
                { when: { en: '70,000–140,000 km', de: '70.000–140.000 km', ru: '70–140 тыс. км' }, action: { en: 'Tailgate wiring loom repair kit', de: 'Heckklappen-Kabelbaum reparieren', ru: 'Ремонт жгута проводки крышки багажника' }, cost: '€120–€260', risk: { en: 'Loss of boot lock, wiper & rear lights', de: 'Ausfall von Schloss, Wischer & Licht', ru: 'Отказ замка, дворника и подсветки' }, damage: '€350–€550' }
              ]
            }
          },
          depreciationResale: { score: 9.1, badges: { en: ['Iconic Used Demand', 'High Value Floor'], de: ['Enorme Nachfrage', 'Hoher Werterhalt'], ru: ['Огромный спрос', 'Высокая цена'] } }
        }
      },
      {
        id: '1.0-hybrid-70',
        defaultGearboxId: '6-mt',
        gearboxes: [{ id: '6-mt', isDefault: true }],
        buyerFitGroup: 'hybrid-gse',
        dossierGroup: 'standard-chassis',
        fuelType: 'hybrid',
        hp: 70,
        drivetrain: 'FWD',
        engineBadge: '1.0 GSE Hybrid • 70 HP',
        engineSubLabel: {
          en: '1.0L 3-Cyl Mild-Hybrid (02/2020–07/2024) • 6-MT • 92 Nm',
          de: '1.0L Dreizylinder Mild-Hybrid (02/2020–07/2024) • 6-Gang • 92 Nm',
          ru: '1.0L 3-цил. мягкий гибрид (02/2020–07/2024) • 6-МКПП • 92 Н·м'
        },
        originalMsrp: { en: '€17,500 New', de: '17.500 € Neu', ru: '€17 500 новый' },
        estUsedPrice: '€12,200',
        perkLabel: { en: 'Chain 1.0 + 6-MT • Lowest Fuel Bills', de: 'Ketten-1.0 + 6-Gang • Sehr sparsam', ru: 'Цепной 1.0 + 6-МКПП • Минимальный расход' },
        remarkablePositives: {
          en: [
            'Ultra-frugal 4.8–5.6 L/100km with 12V mild-hybrid assist',
            'Timing chain 3-cylinder removes 5-year belt changes',
            'Smooth 6-speed manual calms motorway cruising rpm',
            'Euro 6d emissions keep city-zone access future-proof',
            'Tight 9.3 m turning circle and strong used resale'
          ],
          de: [
            'Sehr sparsame 4,8–5,6 L/100km dank 12V-Mild-Hybrid',
            'Steuerkette ersetzt den 5-Jahres-Zahnriemenwechsel',
            '6-Gang-Getriebe senkt die Drehzahl auf der Autobahn',
            'Euro 6d sichert dauerhaft freie Einfahrt in Umweltzonen',
            'Winziger 9,3-m-Wendekreis und stabiler Wiederverkauf'
          ],
          ru: [
            'Очень экономичные 4,8–5,6 л/100 км с мягким гибридом',
            'Цепной привод ГРМ избавляет от замены ремня раз в 5 лет',
            '6-ст. механика снижает обороты и шум на трассе',
            'Эко-стандарт Euro 6d для въезда в любые эко-зоны',
            'Крошечный разворот 9,3 м и отличная ликвидность'
          ]
        },
        notableNegatives: {
          en: [
            'Gentle 13.8s sprint is the slowest Fiat 500 sold',
            'Small 92 Nm torque needs early downshifts on inclines',
            'Tiny 185 L boot and cramped rear 2+2 seating',
            'Short wheelbase remains bouncy on rough tarmac',
            'Door handles and tailgate loom remain known quirks'
          ],
          de: [
            'Gemächliche 13,8 s auf 100 km/h — langsamster 500er',
            '92 Nm Drehmoment erfordern am Berg frühes Runterschalten',
            'Kleiner 185-L-Kofferraum und enger 2+2-Fond',
            'Kurzer Radstand bleibt auf schlechtem Asphalt unruhig',
            'Türgriffe und Heckklappen-Kabel bleiben bekanntes Thema'
          ],
          ru: [
            'Спокойные 13,8 с до 100 км/ч — самый медленный 500',
            'Момент 92 Н·м требует раннего переключения в горку',
            'Маленький багажник 185 л и тесный второй ряд',
            'Короткая база остаётся жёсткой на неровном асфальте',
            'Дверные ручки и жгут багажника остались слабым местом'
          ]
        },
        specOverrides: {
          engineName: { en: '1.0L FireFly GSE Mild-Hybrid', de: '1.0L FireFly GSE Mild-Hybrid', ru: '1.0L FireFly GSE Mild-Hybrid' },
          forcedInduction: '@hybridEMotor',
          injection: '@port',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '800 kg',
          sprint0100: '13.8 s',
          topSpeed: '167 km/h',
          peakTorque: '92 Nm @ 3,500 rpm',
          passingPunch: { en: 'Calm · Urban-Focused Pace', de: 'Ruhig · Für Stadttempo', ru: 'Спокойный · Городской ритм' },
          realWorldFuel: '4.8–5.6 L/100km',
          tankRange: '35 L (~670 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierVeryLow',
          timingDrive: '@chain',
          serviceWear: '@tierVeryLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.5,
            badges: { en: ['Chain FireFly 3-Cyl', '12V BSG Mild-Hybrid'], de: ['Ketten-FireFly 3-Zyl.', '12V Mild-Hybrid'], ru: ['Цепной FireFly 3-цил.', '12В мягкий гибрид'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.0L 3-Cyl FireFly GSE 12V Mild-Hybrid', de: '1.0L 3-Zyl. FireFly GSE 12V Mild-Hybrid', ru: '1.0L 3-цил. FireFly GSE 12В Mild-Hybrid' } },
                  { k: 'engineCode', v: '46341162' },
                  { k: 'displacement', v: '999 cc' },
                  { k: 'output', v: { en: '51 kW (70 HP)', de: '51 kW (70 PS)', ru: '51 кВт (70 л.с.)' } }
                ],
                note: { en: 'Aluminum chain-driven 3-cylinder paired with a 3.6 kW belt-starter-generator and tiny lithium battery.', de: 'Alu-Dreizylinder mit Steuerkette, 3,6-kW-Riemenstartergenerator und kleinem Lithium-Akku.', ru: 'Алюминиевый цепной 3-цилиндровый мотор со стартер-генератором 3,6 кВт и компактной батареей.' }
              },
              forcedInduction: {
                specs: [
                  { k: 'forcedInduction', v: { en: 'None (Naturally Aspirated)', de: 'Keine (Saugmotor)', ru: 'Нет (атмосферный)' } },
                  { k: 'electricMotors', v: { en: '12V Belt-Starter-Generator (3.6 kW BSG)', de: '12V-Riemenstartergenerator (3,6 kW BSG)', ru: 'Ремённый стартер-генератор 12В (3,6 кВт)' } },
                  { k: 'hybridBattery', v: { en: '0.13 kWh 12V Li-Ion (Under Driver Seat)', de: '0,13 kWh 12V Li-Ion (Unter Fahrersitz)', ru: '0,13 кВт·ч 12В Li-Ion (под сиденьем)' } }
                ],
                note: { en: 'Simple mild-hybrid assist that smooths coasting and Stop-Start without heavy EV repair costs.', de: 'Schlichtes Mild-Hybrid-System für sanftes Segeln und Start-Stopp ohne teure Hochvolt-Technik.', ru: 'Простая мягкая гибридизация без дорогой высоковольтной батареи.' }
              },
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Modern Chain-Driven FireFly — Frugal & Low-Maintenance City Power',
                strengths: ['Timing chain, port injection, and zero turbocharger keep upkeep predictable.', 'No high-voltage battery pack — only a tiny 12V lithium assist cell.'],
                watchouts: ['Keep annual oil changes fresh to protect the chain and hydraulic lifters.', 'BSG auxiliary belt should be inspected every 60,000 km.'],
                beforeYouBuy: [
                  'Verify the lithium assist charge bar displays properly on the dash.',
                  'Listen for quiet cold-start timing chain operation.',
                  'Confirm Euro 6d annual service stamps.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil, filters & software check', cost: '€150–€210', ifIgnored: 'Accelerated chain wear', damageCost: '€450+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs, brake fluid & BSG belt check', cost: '€190–€280', ifIgnored: 'Rough idle or belt slip', damageCost: '€400–€750' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Coolant flush & 12V EFB battery refresh', cost: '€220–€340', ifIgnored: 'Hybrid Start-Stop disabled', damageCost: '€450+' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Clutch kit & front suspension bushes', cost: '€520–€780', ifIgnored: 'Clutch slip or MOT failure', damageCost: '€900+' },
                  { tier: 'orange', km: '175,000–215,000 km / 10–13 yrs', action: 'BSG alternator unit & water pump inspection', cost: '€480–€820', ifIgnored: 'Charging fault warnings', damageCost: '€1,100+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13+ yrs', action: 'Timing chain tensioner & 12V Li-Ion check', cost: '€650–€1,150', ifIgnored: 'Chain rattle or reduced regen', damageCost: '€1,800–€2,600' }
                ]
              },
              de: {
                headline: 'Moderner Ketten-FireFly — sparsam und unkompliziert in der Stadt',
                strengths: ['Steuerkette, Saugrohreinspritzung und kein Turbo halten Wartungskosten niedrig.', 'Kein teurer Hochvolt-Akku — nur eine kleine 12V-Lithium-Hilfsbatterie.'],
                watchouts: ['Jährliche Ölwechsel schützen Steuerkette und Hydrostößel.', 'Riemen des BSG-Startergenerators alle 60.000 km prüfen.'],
                beforeYouBuy: [
                  'Im Tacho prüfen, ob die Mild-Hybrid-Ladeanzeige sauber arbeitet.',
                  'Beim Kaltstart auf ruhigen Lauf der Steuerkette achten.',
                  'Lückenlose Euro-6d-Wartungsnachweise kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel & Filterservice', cost: '150–210 €', ifIgnored: 'Erhöhter Kettenverschleiß', damageCost: '450 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen, Bremsflüssigkeit & BSG-Riemen', cost: '190–280 €', ifIgnored: 'Unrunder Lauf oder Riemenschlupf', damageCost: '400–750 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Kühlmittel & 12V-EFB-Batterie erneuern', cost: '220–340 €', ifIgnored: 'Start-Stopp fällt aus', damageCost: '450 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kupplungssatz & Querlenkerlager', cost: '520–780 €', ifIgnored: 'Rutschende Kupplung & HU-Mangel', damageCost: '900 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 10–13 J.', action: 'BSG-Einheit & Wasserpumpe prüfen', cost: '480–820 €', ifIgnored: 'Ladefehler im Cockpit', damageCost: '1.100 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13+ J.', action: 'Steuerkettenspanner & 12V-Li-Ion-Zelle', cost: '650–1.150 €', ifIgnored: 'Kettenrasseln oder schwache Rekuperation', damageCost: '1.800–2.600 €' }
                ]
              },
              ru: {
                headline: 'Современный цепной FireFly — экономичный и простой для города',
                strengths: ['Цепь ГРМ, распределённый впрыск и отсутствие турбины экономят на обслуживании.', 'Нет дорогой высоковольтной батареи — только компактная 12В Li-Ion ячейка.'],
                watchouts: ['Ежегодная замена масла бережёт цепь и гидрокомпенсаторы.', 'Проверяйте ремень стартер-генератора BSG каждые 60 000 км.'],
                beforeYouBuy: [
                  'Проверьте индикатор заряда мягкого гибрида на приборной панели.',
                  'Послушайте тишину цепи ГРМ при холодном запуске.',
                  'Сверьте отметки о ежегодном ТО.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное ТО: масло и фильтры', cost: '€150–210', ifIgnored: 'Ускоренный износ цепи', damageCost: '€450+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи, тормозная жидкость и ремень BSG', cost: '€190–280', ifIgnored: 'Неровный ход или проскальзывание', damageCost: '€400–750' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Антифриз и замена АКБ 12В EFB', cost: '€220–340', ifIgnored: 'Отключение старт-стоп', damageCost: '€450+' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Сцепление и сайлентблоки рычагов', cost: '€520–780', ifIgnored: 'Пробуксовка сцепления', damageCost: '€900+' },
                  { tier: 'orange', km: '175–215 тыс. км / 10–13 лет', action: 'Проверка генератора BSG и помпы', cost: '€480–820', ifIgnored: 'Ошибки зарядки', damageCost: '€1 100+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13+ лет', action: 'Натяжитель цепи ГРМ и 12В Li-Ion', cost: '€650–1 150', ifIgnored: 'Шум цепи или слабая рекуперация', damageCost: '€1 800–2 600' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.7, badges: { en: ['Slick C514 6-MT', 'Calmer Highway Rpm'], de: ['Leichte C514 6-Gang', 'Ruhige Drehzahl'], ru: ['Чёткая C514 6-МКПП', 'Ниже обороты'] } },
          buildQualityRust: { score: 6.7, badges: { en: ['Galvanized Shell', 'Door Handle Hinge'], de: ['Verzinkte Basis', 'Türgriff-Scharnier'], ru: ['Оцинковка кузова', 'Петли дверных ручек'] } },
          electronicsReliability: { score: 6.8, badges: { en: ['Euro 6d Uconnect', 'Tailgate Loom Risk'], de: ['Euro 6d Uconnect', 'Heckklappen-Kabel'], ru: ['Euro 6d Uconnect', 'Жгут багажника'] } },
          rideNoiseComfort: { score: 5.7, badges: { en: ['6th Gear Helps', 'Short-Base Hop'], de: ['6. Gang beruhigt', 'Straffe Basis'], ru: ['6-я передача тише', 'Упругая база'] } },
          interiorQualityFeatures: { score: 6.9, badges: { en: ['Updated Uconnect 7"', 'Physical Climate'], de: ['Uconnect 7"', 'Echte Klima-Tasten'], ru: ['Экран Uconnect 7"', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 8.6, badges: { en: ['9.3m Turning', 'City Steering Mode'], de: ['9,3m Wendekreis', 'City-Lenkmodus'], ru: ['Разворот 9,3м', 'Режим City'] } },
          safetyProtection: { score: 6.4, badges: { en: ['7 Airbags', 'No Modern AEB'], de: ['7 Airbags', 'Ohne Notbrems'], ru: ['7 подушек', 'Без автотормоза'] } },
          passengerSpaceErgonomics: { score: 4.5, badges: { en: ['Tight 2+2 Rear', '3-Door Entry'], de: ['Enger 2+2-Fond', '3-Türer-Einstieg'], ru: ['Тесный 2+2', '3-дверный вход'] } },
          interiorBootSpace: { score: 3.8, badges: { en: ['185L Tiny Boot', '50/50 Fold'], de: ['185L Kofferraum', '50/50 Rückbank'], ru: ['Багажник 185 л', 'Спинка 50/50'] } },
          payloadTowing: { score: 4.9, badges: { en: ['375 kg Payload', '800 kg Braked'], de: ['375 kg Zuladung', '800 kg Zuglast'], ru: ['375 кг нагрузка', 'Прицеп 800 кг'] } },
          accelerationOvertaking: { score: 3.3, badges: { en: ['13.8s 0–100 km/h', '167 km/h Top Speed'], de: ['13,8s 0–100 km/h', '167 km/h Vmax'], ru: ['13,8с до 100 км/ч', '167 км/ч макс.'] } },
          midRangeTorquePassing: { score: 4.4, badges: { en: ['92 Nm Torque', 'Urban Pace Only'], de: ['92 Nm Moment', 'Für Stadtverkehr'], ru: ['92 Н·м момент', 'Для города'] } },
          handlingAgility: { score: 6.8, badges: { en: ['Light & Nimble', 'City Friendly'], de: ['Leicht & Wendig', 'Stadt-Profi'], ru: ['Лёгкий и юркий', 'Для города'] } },
          brakingPerformance: { score: 6.8, badges: { en: ['Front Disc / Rear Drum', '~37.5m Stop'], de: ['Scheibe / Trommel', '~37,5m Bremsweg'], ru: ['Диски / барабаны', '~37,5м путь'] } },
          efficiencyFuel: { score: 8.4, badges: { en: ['4.8–5.6 L/100km', '~670 km Range'], de: ['4,8–5,6 L/100km', '~670 km Reichweite'], ru: ['4,8–5,6 л/100 км', '~670 км запас'] } },
          taxInsuranceNorm: { score: 8.8, badges: { en: ['Euro 6d Hybrid', 'Ultra-Low Tax'], de: ['Euro 6d Hybrid', 'Mini-Steuer'], ru: ['Euro 6d гибрид', 'Минимальный налог'] } },
          maintenanceRepairCosts: {
            score: 8.7,
            badges: { en: ['Chain Timing Drive', 'Low Service Bills'], de: ['Steuerkette', 'Günstige Wartung'], ru: ['Цепь ГРМ', 'Недорогое ТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'BSG auxiliary belt inspection & coolant check', de: 'BSG-Riemen prüfen & Kühlmittel checken', ru: 'Проверка ремня BSG и антифриза' }, cost: '€150–€240' }
              ],
              critical: [
                { when: { en: '60,000–120,000 km', de: '60.000–120.000 km', ru: '60–120 тыс. км' }, action: { en: 'Outer door handle hinge kit', de: 'Türgriff-Scharnier außen erneuern', ru: 'Замена петли наружной дверной ручки' }, cost: '€60–€140', risk: { en: 'Door handle snaps off in hand', de: 'Griff bricht beim Öffnen ab', ru: 'Ручка обламывается при открытии' }, damage: '€180–€320' },
                { when: { en: '70,000–140,000 km', de: '70.000–140.000 km', ru: '70–140 тыс. км' }, action: { en: 'Tailgate wiring loom repair kit', de: 'Heckklappen-Kabelbaum reparieren', ru: 'Ремонт жгута проводки крышки багажника' }, cost: '€120–€260', risk: { en: 'Loss of boot lock, wiper & rear lights', de: 'Ausfall von Schloss, Wischer & Licht', ru: 'Отказ замка, дворника и подсветки' }, damage: '€350–€550' }
              ]
            }
          },
          depreciationResale: { score: 9.2, badges: { en: ['Strong Modern Demand', 'High Resale Floor'], de: ['Hohe Nachfrage', 'Starker Werterhalt'], ru: ['Высокий спрос', 'Отличная ликвидность'] } }
        }
      },
      {
        id: '0.9-twinair-85',
        defaultGearboxId: '5-mt',
        gearboxes: [
          { id: '5-mt', isDefault: true },
          {
            id: '5-dualogic',
            estUsedPrice: '€8,900',
            specOverrides: { sprint0100: '11.0 s', topSpeed: '173 km/h', realWorldFuel: '5.7–6.5 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 5.2, badges: { en: ['11.0s 0–100 km/h', '173 km/h Top Speed'], de: ['11,0s 0–100 km/h', '173 km/h Vmax'], ru: ['11,0с до 100 км/ч', '173 км/ч макс.'] } },
              efficiencyFuel: { score: 7.5, badges: { en: ['5.7–6.5 L/100km', 'Dualogic AMT'], de: ['5,7–6,5 L/100km', 'Dualogic AMT'], ru: ['5,7–6,5 л/100 км', 'Робот Dualogic'] } }
            }
          }
        ],
        buyerFitGroup: 'twinair-turbo',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 85,
        drivetrain: 'FWD',
        engineBadge: '0.9 TwinAir • 85 HP',
        engineSubLabel: {
          en: '0.9L 2-Cyl Turbo (09/2010–08/2018) • 5-MT • 145 Nm',
          de: '0.9L 2-Zylinder Turbo (09/2010–08/2018) • 5-Gang • 145 Nm',
          ru: '0.9L 2-цил. турбо (09/2010–08/2018) • 5-МКПП • 145 Н·м'
        },
        originalMsrp: { en: '€16,800 New', de: '16.800 € Neu', ru: '€16 800 новый' },
        estUsedPrice: '€8,600',
        perkLabel: { en: 'Punchy 145 Nm • Unique 2-Cyl Character', de: 'Spritzige 145 Nm • Kerniger 2-Zyl.-Charakter', ru: 'Бодрые 145 Н·м • Характер 2 цилиндров' },
        remarkablePositives: {
          en: [
            'Lively 145 Nm turbo punch makes city gaps effortless',
            'Timing chain eliminates 5-year belt replacements',
            'Charming vintage-style 2-cylinder engine soundtrack',
            'Tiny 9.3 m turning circle and strong used resale',
            'Low road tax from tiny 875 cc displacement'
          ],
          de: [
            'Spritzige 145 Nm Turbo-Drehmoment für mühelose Überholmanöver',
            'Steuerkette spart den 5-Jahres-Zahnriemenwechsel',
            'Kerniger, charmanter 2-Zylinder-Klang mit Charakter',
            'Winziger 9,3-m-Wendekreis und stabiler Werterhalt',
            'Minimale Kfz-Steuer durch nur 875 cm³ Hubraum'
          ],
          ru: [
            'Бодрая тяга 145 Н·м отлично разгоняет лёгкий кузов',
            'Цепной ГРМ избавляет от замены ремня раз в 5 лет',
            'Запоминающийся винтажный звук 2 цилиндров',
            'Крошечный разворот 9,3 м и хороший спрос',
            'Минимальный налог благодаря объёму 875 см³'
          ]
        },
        notableNegatives: {
          en: [
            'UniAir actuator module dislikes skipped oil changes',
            'Real-world fuel jumps steeply when driven enthusiastically',
            'Distinct 2-cylinder vibration at low revs and idle',
            'Tiny 185 L boot and cramped rear 2+2 seating',
            'Short wheelbase hops over harsh motorway joints'
          ],
          de: [
            'UniAir-Modul reagiert empfindlich auf alte Ölwechsel',
            'Praxisverbrauch steigt bei flottem Tempo deutlich an',
            'Spürbare 2-Zylinder-Vibrationen im Leerlauf und untertourig',
            'Kleiner 185-L-Kofferraum und enger 2+2-Fond',
            'Kurzer Radstand hoppelt über harte Querfugen'
          ],
          ru: [
            'Модуль UniAir не прощает пропущенной замены масла',
            'Расход топлива резко растёт при активной езде',
            'Заметные вибрации 2-цилиндрового мотора на холостых',
            'Маленький багажник 185 л и тесный второй ряд',
            'Короткая база подпрыгивает на жёстких стыках'
          ]
        },
        specOverrides: {
          engineName: { en: '0.9L TwinAir Turbo (312A2000)', de: '0.9L TwinAir Turbo (312A2000)', ru: '0.9L TwinAir Turbo (312A2000)' },
          forcedInduction: '@turbo',
          injection: '@port',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '800 kg',
          sprint0100: '11.0 s',
          topSpeed: '173 km/h',
          peakTorque: '145 Nm @ 1,900 rpm',
          passingPunch: { en: 'Punchy · Playful Turbo Urge', de: 'Spritzig · Lebhafter Turbo-Druck', ru: 'Бодрый · Живой подхват' },
          realWorldFuel: '5.6–6.4 L/100km',
          tankRange: '35 L (~580 km)',
          euroNorm: 'Euro 5 / 6',
          taxInsurance: '@tierVeryLow',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 6.4,
            badges: { en: ['Chain + Turbo', 'UniAir Oil-Sensitive'], de: ['Kette + Turbo', 'UniAir öl-sensibel'], ru: ['Цепь + турбо', 'UniAir требует масла'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '0.9L TwinAir 2-Cyl Turbo', de: '0.9L TwinAir 2-Zylinder Turbo', ru: '0.9L TwinAir 2-цил. турбо' } },
                  { k: 'engineCode', v: '312A2000' },
                  { k: 'displacement', v: '875 cc' },
                  { k: 'output', v: { en: '63 kW (85 HP)', de: '63 kW (85 PS)', ru: '63 кВт (85 л.с.)' } }
                ],
                note: { en: 'Innovative 2-cylinder turbo with hydraulic UniAir intake-valve actuation — strict annual oil spec is critical.', de: 'Innovativer 2-Zylinder-Turbo mit hydraulischem UniAir-System — striktes jährliches Spezialöl ist Pflicht.', ru: 'Необычный 2-цилиндровый турбо с гидравликой UniAir — критично строгое соблюдение масла.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Characterful TwinAir — Oil Hygiene Dictates UniAir Longevity',
                strengths: ['Timing chain, port injection, and punchy 145 Nm low-end turbo response.', 'Very low displacement cuts annual road tax in most EU markets.'],
                watchouts: ['The hydraulic UniAir actuator module can misfire or fail if wrong/old oil clogs tiny passages.', 'Coils, dual-mass flywheel on some cars, and oil filter housing gaskets age with heat.'],
                beforeYouBuy: [
                  'Start dead cold and confirm immediate smooth idle on both cylinders.',
                  'Check invoices specifically prove the exact 0W-30 / 5W-40 Fiat-spec oil.',
                  'Listen closely for metallic turbo wastegate rattle or clutch shudder.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Strict 10–15k km Fiat-spec oil & spark plugs', cost: '€170–€240', ifIgnored: 'UniAir valve actuator fouling', damageCost: '€1,100+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'UniAir oil screen clean & ignition coils', cost: '€240–€380', ifIgnored: 'Misfires under boost', damageCost: '€900–€1,400' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Water pump, coolant & turbo oil-line check', cost: '€280–€460', ifIgnored: 'Coolant leak or turbo starves oil', damageCost: '€1,200+' },
                  { tier: 'orange', km: '130,000–175,000 km / 9–12 yrs', action: 'Clutch kit & engine mount refresh', cost: '€580–€880', ifIgnored: 'Heavy 2-cylinder cabin vibration', damageCost: '€1,000+' },
                  { tier: 'red', km: '175,000–215,000 km / 12–15 yrs', action: 'UniAir actuator module inspection/replacement', cost: '€950–€1,550', ifIgnored: 'Single-cylinder running / no start', damageCost: '€1,900+' },
                  { tier: 'red', km: '215,000–250,000+ km / 15+ yrs', action: 'Timing chain & turbocharger cartridge service', cost: '€850–€1,450', ifIgnored: 'Chain stretch or oil smoke', damageCost: '€2,200–€3,200' }
                ]
              },
              de: {
                headline: 'Spritziger TwinAir — Ölwechsel entscheiden über die UniAir-Lebensdauer',
                strengths: ['Steuerkette, Saugrohreinspritzung und kräftige 145 Nm schon bei niedrigen Drehzahlen.', 'Sehr geringer Hubraum hält die Kfz-Steuer extrem niedrig.'],
                watchouts: ['Das hydraulische UniAir-Modul reagiert empfindlich auf falsches oder überaltertes Öl.', 'Zündspulen, Motorlager und Turbo-Ölleitungen altern unter Hitzebelastung.'],
                beforeYouBuy: [
                  'Absolut kalt starten und auf sofortigen runden Lauf beider Zylinder achten.',
                  'Rechnungen auf das freigegebene 0W-30 / 5W-40 Spezialöl kontrollieren.',
                  'Auf metallisches Rasseln am Turbo-Wastegate hören.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Strikter 10–15tkm Ölwechsel (Spezialöl) & Kerzen', cost: '170–240 €', ifIgnored: 'Verklebte UniAir-Einheit', damageCost: '1.100 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'UniAir-Ölsieb reinigen & Zündspulen prüfen', cost: '240–380 €', ifIgnored: 'Zündaussetzer unter Ladedruck', damageCost: '900–1.400 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Wasserpumpe, Kühlmittel & Turbo-Ölleitung', cost: '280–460 €', ifIgnored: 'Kühlmittelverlust oder Turboschaden', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 9–12 J.', action: 'Kupplungssatz & Motorlager erneuern', cost: '580–880 €', ifIgnored: 'Starke Vibrationen im Innenraum', damageCost: '1.000 €+' },
                  { tier: 'red', km: '175.000–215.000 km / 12–15 J.', action: 'UniAir-Steuerungsmodul prüfen/tauschen', cost: '950–1.550 €', ifIgnored: 'Motor läuft nur auf 1 Zylinder', damageCost: '1.900 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 15+ J.', action: 'Steuerkette & Turbolader-Rumpfgruppe', cost: '850–1.450 €', ifIgnored: 'Kettenlängung oder Blaurauch', damageCost: '2.200–3.200 €' }
                ]
              },
              ru: {
                headline: 'Бодрый TwinAir — ресурс модуля UniAir зависит от чистоты масла',
                strengths: ['Цепь ГРМ, распределённый впрыск и отличные 145 Н·м с самых низов.', 'Минимальный объём 875 см³ даёт копеечный транспортный налог.'],
                watchouts: ['Гидравлический блок UniAir страдает от грязного или неподходящего масла.', 'Катушки, опоры двигателя и масляные трубки турбины стареют от температуры.'],
                beforeYouBuy: [
                  'Запустите холодный мотор — оба цилиндра должны работать ровно сразу.',
                  'Проверьте, что заливалось строго рекомендованное масло Fiat 0W-30 / 5W-40.',
                  'Прислушайтесь, нет ли металлического дребезга турбины.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло строго по допуску раз в 10–15 тыс. км', cost: '€170–240', ifIgnored: 'Загрязнение блока UniAir', damageCost: '€1 100+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Чистка сетки UniAir и проверка катушек', cost: '€240–380', ifIgnored: 'Пропуски под наддувом', damageCost: '€900–1 400' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Помпа, антифриз и трубки турбины', cost: '€280–460', ifIgnored: 'Утечка антифриза или масляное голодание', damageCost: '€1 200+' },
                  { tier: 'orange', km: '130–175 тыс. км / 9–12 лет', action: 'Сцепление и опоры двигателя', cost: '€580–880', ifIgnored: 'Сильная вибрация в салоне', damageCost: '€1 000+' },
                  { tier: 'red', km: '175–215 тыс. км / 12–15 лет', action: 'Замена или ревизия модуля UniAir', cost: '€950–1 550', ifIgnored: 'Работа на 1 цилиндре / не заводится', damageCost: '€1 900+' },
                  { tier: 'red', km: '215–250+ тыс. км / 15+ лет', action: 'Цепь ГРМ и картридж турбины', cost: '€850–1 450', ifIgnored: 'Растяжение цепи или дым', damageCost: '€2 200–3 200' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.4, badges: { en: ['Simple C514 5-MT', 'Low Rebuild Cost'], de: ['Simple C514 5-Gang', 'Günstige Wartung'], ru: ['Простая C514 5-МКПП', 'Дешёвый ремонт'] } },
          buildQualityRust: { score: 6.5, badges: { en: ['Galvanized Shell', 'Door Handle Hinge'], de: ['Verzinkte Basis', 'Türgriff-Scharnier'], ru: ['Оцинковка кузова', 'Петли дверных ручек'] } },
          electronicsReliability: { score: 6.2, badges: { en: ['Tailgate Loom Risk', 'Coil/Sensor Watch'], de: ['Heckklappen-Kabel', 'Spulen/Sensoren'], ru: ['Жгут багажника', 'Катушки и датчики'] } },
          rideNoiseComfort: { score: 5.2, badges: { en: ['2-Cyl Vibration', 'Audible Engine Note'], de: ['2-Zyl.-Vibration', 'Kerniger Klang'], ru: ['Вибрации 2-цил.', 'Громкий тембр'] } },
          interiorQualityFeatures: { score: 6.7, badges: { en: ['Retro Painted Dash', 'Physical Controls'], de: ['Retro-Cockpit', 'Echte Tasten'], ru: ['Ретро-панель', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 8.6, badges: { en: ['9.3m Turning', 'City Steering Mode'], de: ['9,3m Wendekreis', 'City-Lenkmodus'], ru: ['Разворот 9,3м', 'Режим City'] } },
          safetyProtection: { score: 6.2, badges: { en: ['7 Airbags', 'No Modern AEB'], de: ['7 Airbags', 'Ohne Notbrems'], ru: ['7 подушек', 'Без автотормоза'] } },
          passengerSpaceErgonomics: { score: 4.5, badges: { en: ['Tight 2+2 Rear', '3-Door Entry'], de: ['Enger 2+2-Fond', '3-Türer-Einstieg'], ru: ['Тесный 2+2', '3-дверный вход'] } },
          interiorBootSpace: { score: 3.8, badges: { en: ['185L Tiny Boot', '50/50 Fold'], de: ['185L Kofferraum', '50/50 Rückbank'], ru: ['Багажник 185 л', 'Спинка 50/50'] } },
          payloadTowing: { score: 4.9, badges: { en: ['375 kg Payload', '800 kg Braked'], de: ['375 kg Zuladung', '800 kg Zuglast'], ru: ['375 кг нагрузка', 'Прицеп 800 кг'] } },
          accelerationOvertaking: { score: 5.1, badges: { en: ['11.0s 0–100 km/h', '173 km/h Top Speed'], de: ['11,0s 0–100 km/h', '173 km/h Vmax'], ru: ['11,0с до 100 км/ч', '173 км/ч макс.'] } },
          midRangeTorquePassing: { score: 5.0, badges: { en: ['145 Nm @ 1,900', 'Punchy City Pull'], de: ['145 Nm @ 1.900', 'Lebhafter Durchzug'], ru: ['145 Н·м @ 1900', 'Живой подхват'] } },
          handlingAgility: { score: 7.0, badges: { en: ['Light Front End', 'Playful Agility'], de: ['Leichte Front', 'Sehr wendig'], ru: ['Лёгкий передок', 'Живая рулёжка'] } },
          brakingPerformance: { score: 6.8, badges: { en: ['Front Disc / Rear Drum', '~37.0m Stop'], de: ['Scheibe / Trommel', '~37,0m Bremsweg'], ru: ['Диски / барабаны', '~37,0м путь'] } },
          efficiencyFuel: { score: 7.6, badges: { en: ['5.6–6.4 L/100km', '~580 km Range'], de: ['5,6–6,4 L/100km', '~580 km Reichweite'], ru: ['5,6–6,4 л/100 км', '~580 км запас'] } },
          taxInsuranceNorm: { score: 8.7, badges: { en: ['Euro 5/6 Petrol', '875 cc Tiny Tax'], de: ['Euro 5/6 Benziner', '875 cm³ Mini-Steuer'], ru: ['Euro 5/6 бензин', '875 см³ налог'] } },
          maintenanceRepairCosts: {
            score: 6.7,
            badges: { en: ['Strict Oil Spec', 'UniAir Risk Cost'], de: ['Spezialöl-Pflicht', 'UniAir-Kostenrisiko'], ru: ['Строгий допуск масла', 'Риск UniAir'] },
            repairGuide: {
              routine: [
                { when: { en: '10,000–15,000 km / 1 yr', de: '10.000–15.000 km / 1 J.', ru: '10–15 тыс. км / 1 год' }, action: { en: 'Fiat-spec synthetic oil & UniAir strainer check', de: 'Spezialöl nach Fiat-Norm & UniAir-Sieb prüfen', ru: 'Масло по допуску Fiat и проверка сетки UniAir' }, cost: '€160–€240' }
              ],
              critical: [
                { when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' }, action: { en: 'UniAir hydraulic valve actuator module', de: 'UniAir-Steuerungsmodul erneuern', ru: 'Замена гидравлического модуля UniAir' }, cost: '€950–€1,550', risk: { en: 'Misfires and loss of cylinder compression', de: 'Zündaussetzer und Zylinder-Ausfall', ru: 'Пропуски зажигания и отказ цилиндра' }, damage: '€1,900+' },
                { when: { en: '60,000–120,000 km', de: '60.000–120.000 km', ru: '60–120 тыс. км' }, action: { en: 'Outer door handle hinge & tailgate loom', de: 'Türgriff-Scharnier & Heckklappen-Kabel', ru: 'Петля ручки двери и жгут багажника' }, cost: '€150–€340', risk: { en: 'Broken handle or failed rear electrics', de: 'Abgebrochener Griff oder Elektrikausfall', ru: 'Сломанная ручка или сбой электрики' }, damage: '€450+' }
              ]
            }
          },
          depreciationResale: { score: 9.0, badges: { en: ['Strong City Demand', 'Steady Resale'], de: ['Hohe Nachfrage', 'Stabiler Wert'], ru: ['Высокий спрос', 'Хорошая ликвидность'] } }
        }
      },
      {
        id: '0.9-twinair-105',
        defaultGearboxId: '6-mt',
        gearboxes: [{ id: '6-mt', isDefault: true }],
        buyerFitGroup: 'twinair-turbo',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 105,
        drivetrain: 'FWD',
        engineBadge: '0.9 TwinAir • 105 HP',
        engineSubLabel: {
          en: '0.9L 2-Cyl Turbo (10/2013–08/2018) • 6-MT • 145 Nm',
          de: '0.9L 2-Zylinder Turbo (10/2013–08/2018) • 6-Gang • 145 Nm',
          ru: '0.9L 2-цил. турбо (10/2013–08/2018) • 6-МКПП • 145 Н·м'
        },
        originalMsrp: { en: '€18,200 New', de: '18.200 € Neu', ru: '€18 200 новый' },
        estUsedPrice: '€9,600',
        perkLabel: { en: '105 HP + 6-MT • Peppiest Non-Abarth 500', de: '105 PS + 6-Gang • Flottester Serien-500', ru: '105 л.с. + 6-МКПП • Самый бодрый 500' },
        remarkablePositives: {
          en: [
            'Lively 10.0s sprint makes it the briskest non-Abarth 500',
            '6-speed manual calms motorway revs vs 85 HP version',
            'Rear disc brakes replace drums for sharper stopping',
            'Tiny 9.3 m turning circle and strong used resale',
            'Timing chain removes 5-year belt changes'
          ],
          de: [
            'Flotte 10,0 s auf 100 km/h — dynamischster Serien-500',
            '6-Gang-Getriebe senkt die Autobahndrehzahl spürbar',
            'Scheibenbremsen hinten statt Trommeln für bessere Verzögerung',
            'Winziger 9,3-m-Wendekreis und stabiler Werterhalt',
            'Steuerkette ersetzt den 5-Jahres-Zahnriemenwechsel'
          ],
          ru: [
            'Живой разгон 10,0 с — самый быстрый обычный 500',
            '6-ст. механика снижает обороты на трассе',
            'Задние дисковые тормоза вместо барабанов',
            'Крошечный разворот 9,3 м и хороший спрос',
            'Цепной ГРМ избавляет от замены ремня'
          ]
        },
        notableNegatives: {
          en: [
            'UniAir actuator demands strict Fiat-spec annual oil',
            'Real-world fuel jumps noticeably under hard boost',
            '2-cylinder hum and vibration remain at low speeds',
            'Tiny 185 L boot and cramped rear 2+2 seating',
            'Short wheelbase stays firm over sharp city bumps'
          ],
          de: [
            'UniAir-Modul verlangt striktes Spezialöl jedes Jahr',
            'Verbrauch steigt unter Volllast deutlich an',
            '2-Zylinder-Brummen und Vibrationen bei niedrigem Tempo',
            'Kleiner 185-L-Kofferraum und enger 2+2-Fond',
            'Kurzer Radstand bleibt über kurze Bodenwellen straff'
          ],
          ru: [
            'Модуль UniAir требует строгого ежегодного масла',
            'Расход топлива заметно растёт при быстрой езде',
            'Шум и вибрации 2 цилиндров на малых оборотах',
            'Маленький багажник 185 л и тесный второй ряд',
            'Короткая база жёстко отрабатывает мелкие стыки'
          ]
        },
        specOverrides: {
          engineName: { en: '0.9L TwinAir Turbo (199B6000)', de: '0.9L TwinAir Turbo (199B6000)', ru: '0.9L TwinAir Turbo (199B6000)' },
          forcedInduction: '@turbo',
          injection: '@port',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          brakeSetup: '@discs4',
          braking1000: '~35.8 m',
          towingBraked: '800 kg',
          sprint0100: '10.0 s',
          topSpeed: '188 km/h',
          peakTorque: '145 Nm @ 2,000 rpm',
          passingPunch: { en: 'Energetic · Best Non-Abarth', de: 'Lebhaft · Stärkster Serien-500', ru: 'Задорный · Лучший среди 500' },
          realWorldFuel: '5.8–6.6 L/100km',
          tankRange: '35 L (~560 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLow',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 6.3,
            badges: { en: ['Higher Boost TwinAir', 'UniAir Oil-Sensitive'], de: ['Stärkerer TwinAir', 'UniAir öl-sensibel'], ru: ['Форсир. TwinAir', 'UniAir требует масла'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '0.9L TwinAir High-Output 2-Cyl Turbo', de: '0.9L TwinAir 2-Zylinder Turbo (105 PS)', ru: '0.9L TwinAir 2-цил. турбо (105 л.с.)' } },
                  { k: 'engineCode', v: '199B6000' },
                  { k: 'displacement', v: '875 cc' },
                  { k: 'output', v: { en: '77 kW (105 HP)', de: '77 kW (105 PS)', ru: '77 кВт (105 л.с.)' } }
                ],
                note: { en: 'Higher-boost 105 HP TwinAir adds 6-speed manual and rear discs, keeping UniAir oil hygiene paramount.', de: 'Stärkste TwinAir-Stufe mit 6-Gang und Scheibenbremsen hinten — regelmäßige Ölwechsel sind entscheidend.', ru: 'Старший TwinAir с 6-МКПП и задними дисками — чистота масла критически важна.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Quickest Standard 500 — Rewarding Only With Impeccable Oil Records',
                strengths: ['Rear disc brakes, 6-speed manual, and 188 km/h capability make it surprisingly highway-able.', 'Timing chain and tiny displacement keep tax and belt bills down.'],
                watchouts: ['Higher boost increases heat stress on the UniAir hydraulic actuator and ignition coils.', 'Check for oil weeping around the turbo supply line.'],
                beforeYouBuy: [
                  'Confirm dead-cold start fires cleanly without single-cylinder misfire.',
                  'Verify annual invoices list the exact Fiat 0W-30 / 5W-40 spec oil.',
                  'Inspect rear brake discs for surface corrosion on light-use city cars.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Strict 10–15k km Fiat-spec oil & spark plugs', cost: '€170–€240', ifIgnored: 'UniAir valve actuator fouling', damageCost: '€1,100+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'UniAir oil screen clean & ignition coils', cost: '€240–€380', ifIgnored: 'Boost misfires', damageCost: '€900–€1,400' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Water pump, coolant & turbo oil-line check', cost: '€280–€460', ifIgnored: 'Turbo oil starvation', damageCost: '€1,200+' },
                  { tier: 'orange', km: '130,000–175,000 km / 9–12 yrs', action: 'Clutch kit & rear disc/caliper check', cost: '€580–€900', ifIgnored: 'Clutch slip or seized rear slide pins', damageCost: '€1,050+' },
                  { tier: 'red', km: '175,000–215,000 km / 12–15 yrs', action: 'UniAir actuator module replacement', cost: '€950–€1,550', ifIgnored: 'Engine misfire / no start', damageCost: '€1,900+' },
                  { tier: 'red', km: '215,000–250,000+ km / 15+ yrs', action: 'Timing chain & turbocharger cartridge service', cost: '€850–€1,450', ifIgnored: 'Chain stretch or oil smoke', damageCost: '€2,200–€3,200' }
                ]
              },
              de: {
                headline: 'Flottester Serien-500 — nur mit lückenloser Öl-Historie empfehlenswert',
                strengths: ['Scheibenbremsen hinten, 6-Gang und 188 km/h machen ihn überraschend autobahntauglich.', 'Steuerkette und winziger Hubraum halten Fixkosten niedrig.'],
                watchouts: ['Höherer Ladedruck belastet UniAir-Modul und Zündspulen stärker.', 'Ölzuleitung am Turbolader auf Schwitzöl prüfen.'],
                beforeYouBuy: [
                  'Kaltstart auf sauberen Lauf beider Zylinder prüfen.',
                  'Rechnungen auf freigegebenes 0W-30 / 5W-40 Spezialöl kontrollieren.',
                  'Hintere Bremsscheiben auf Rostansatz ansehen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Strikter 10–15tkm Ölwechsel (Spezialöl)', cost: '170–240 €', ifIgnored: 'Verklebte UniAir-Einheit', damageCost: '1.100 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'UniAir-Ölsieb reinigen & Zündspulen', cost: '240–380 €', ifIgnored: 'Aussetzer unter Last', damageCost: '900–1.400 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Wasserpumpe & Turbo-Ölleitung prüfen', cost: '280–460 €', ifIgnored: 'Turboschaden durch Ölmangel', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 9–12 J.', action: 'Kupplungssatz & Bremssättel hinten', cost: '580–900 €', ifIgnored: 'Feste Bremssättel oder Rutschen', damageCost: '1.050 €+' },
                  { tier: 'red', km: '175.000–215.000 km / 12–15 J.', action: 'UniAir-Steuerungsmodul ersetzen', cost: '950–1.550 €', ifIgnored: 'Ausfall eines Zylinders', damageCost: '1.900 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 15+ J.', action: 'Steuerkette & Turbolader-Rumpfgruppe', cost: '850–1.450 €', ifIgnored: 'Kettenlängung oder Rauch', damageCost: '2.200–3.200 €' }
                ]
              },
              ru: {
                headline: 'Самый быстрый обычный 500 — брать только с идеальной историей масла',
                strengths: ['Задние диски, 6-МКПП и 188 км/ч заметно повышают комфорт на трассе.', 'Цепь ГРМ и малый объём экономят на налогах.'],
                watchouts: ['Повышенный наддув сильнее нагружает модуль UniAir и катушки.', 'Проверяйте масляную подачу к турбине на течи.'],
                beforeYouBuy: [
                  'Убедитесь в ровном холодном пуске без пропусков.',
                  'Сверьте чеки на масло строго по допуску Fiat 0W-30 / 5W-40.',
                  'Осмотрите задние тормозные диски на ржавчину.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло строго по допуску раз в 10–15 тыс. км', cost: '€170–240', ifIgnored: 'Загрязнение UniAir', damageCost: '€1 100+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Чистка сетки UniAir и катушки', cost: '€240–380', ifIgnored: 'Пропуски под наддувом', damageCost: '€900–1 400' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Помпа и трубка подачи масла турбины', cost: '€280–460', ifIgnored: 'Голодание турбины', damageCost: '€1 200+' },
                  { tier: 'orange', km: '130–175 тыс. км / 9–12 лет', action: 'Сцепление и задние тормозные суппорты', cost: '€580–900', ifIgnored: 'Заклинивание суппортов', damageCost: '€1 050+' },
                  { tier: 'red', km: '175–215 тыс. км / 12–15 лет', action: 'Замена модуля UniAir', cost: '€950–1 550', ifIgnored: 'Отказ цилиндра', damageCost: '€1 900+' },
                  { tier: 'red', km: '215–250+ тыс. км / 15+ лет', action: 'Цепь ГРМ и картридж турбины', cost: '€850–1 450', ifIgnored: 'Растяжение цепи или дым', damageCost: '€2 200–3 200' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.7, badges: { en: ['Crisp C514 6-MT', 'Lower Highway Rpm'], de: ['Leichte C514 6-Gang', 'Ruhigere Drehzahl'], ru: ['Чёткая C514 6-МКПП', 'Ниже обороты'] } },
          buildQualityRust: { score: 6.5, badges: { en: ['Galvanized Shell', 'Door Handle Hinge'], de: ['Verzinkte Basis', 'Türgriff-Scharnier'], ru: ['Оцинковка кузова', 'Петли дверных ручек'] } },
          electronicsReliability: { score: 6.2, badges: { en: ['Tailgate Loom Risk', 'Coil/Sensor Watch'], de: ['Heckklappen-Kabel', 'Spulen/Sensoren'], ru: ['Жгут багажника', 'Катушки и датчики'] } },
          rideNoiseComfort: { score: 5.4, badges: { en: ['6th Gear Helps', '2-Cyl Engine Hum'], de: ['6. Gang beruhigt', '2-Zyl.-Brummen'], ru: ['6-я передача тише', 'Шум 2 цилиндров'] } },
          interiorQualityFeatures: { score: 6.8, badges: { en: ['Retro Painted Dash', 'Physical Controls'], de: ['Retro-Cockpit', 'Echte Tasten'], ru: ['Ретро-панель', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 8.6, badges: { en: ['9.3m Turning', 'City Steering Mode'], de: ['9,3m Wendekreis', 'City-Lenkmodus'], ru: ['Разворот 9,3м', 'Режим City'] } },
          safetyProtection: { score: 6.2, badges: { en: ['7 Airbags', 'No Modern AEB'], de: ['7 Airbags', 'Ohne Notbrems'], ru: ['7 подушек', 'Без автотормоза'] } },
          passengerSpaceErgonomics: { score: 4.5, badges: { en: ['Tight 2+2 Rear', '3-Door Entry'], de: ['Enger 2+2-Fond', '3-Türer-Einstieg'], ru: ['Тесный 2+2', '3-дверный вход'] } },
          interiorBootSpace: { score: 3.8, badges: { en: ['185L Tiny Boot', '50/50 Fold'], de: ['185L Kofferraum', '50/50 Rückbank'], ru: ['Багажник 185 л', 'Спинка 50/50'] } },
          payloadTowing: { score: 4.9, badges: { en: ['375 kg Payload', '800 kg Braked'], de: ['375 kg Zuladung', '800 kg Zuglast'], ru: ['375 кг нагрузка', 'Прицеп 800 кг'] } },
          accelerationOvertaking: { score: 6.0, badges: { en: ['10.0s 0–100 km/h', '188 km/h Top Speed'], de: ['10,0s 0–100 km/h', '188 km/h Vmax'], ru: ['10,0с до 100 км/ч', '188 км/ч макс.'] } },
          midRangeTorquePassing: { score: 5.0, badges: { en: ['145 Nm Turbo', 'Brisk Top-End'], de: ['145 Nm Turbo', 'Flotter Durchzug'], ru: ['145 Н·м турбо', 'Бодрые верхи'] } },
          handlingAgility: { score: 7.2, badges: { en: ['Light & Playful', 'Crisp Turn-In'], de: ['Leicht & Agil', 'Direktes Einlenken'], ru: ['Лёгкий и живой', 'Острый вход'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['4× Disc Brakes', '~35.8m Stop'], de: ['4× Scheibenbremse', '~35,8m Bremsweg'], ru: ['4× дисковые тормоза', '~35,8м путь'] } },
          efficiencyFuel: { score: 7.4, badges: { en: ['5.8–6.6 L/100km', '~560 km Range'], de: ['5,8–6,6 L/100km', '~560 km Reichweite'], ru: ['5,8–6,6 л/100 км', '~560 км запас'] } },
          taxInsuranceNorm: { score: 8.5, badges: { en: ['Euro 6 Petrol', '875 cc Tiny Tax'], de: ['Euro 6 Benziner', '875 cm³ Mini-Steuer'], ru: ['Euro 6 бензин', '875 см³ налог'] } },
          maintenanceRepairCosts: {
            score: 6.7,
            badges: { en: ['Strict Oil Spec', 'UniAir Risk Cost'], de: ['Spezialöl-Pflicht', 'UniAir-Kostenrisiko'], ru: ['Строгий допуск масла', 'Риск UniAir'] },
            repairGuide: {
              routine: [
                { when: { en: '10,000–15,000 km / 1 yr', de: '10.000–15.000 km / 1 J.', ru: '10–15 тыс. км / 1 год' }, action: { en: 'Fiat-spec synthetic oil & UniAir strainer check', de: 'Spezialöl nach Fiat-Norm & UniAir-Sieb prüfen', ru: 'Масло по допуску Fiat и проверка сетки UniAir' }, cost: '€160–€240' }
              ],
              critical: [
                { when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' }, action: { en: 'UniAir hydraulic valve actuator module', de: 'UniAir-Steuerungsmodul erneuern', ru: 'Замена гидравлического модуля UniAir' }, cost: '€950–€1,550', risk: { en: 'Misfires and loss of cylinder compression', de: 'Zündaussetzer und Zylinder-Ausfall', ru: 'Пропуски зажигания и отказ цилиндра' }, damage: '€1,900+' },
                { when: { en: '60,000–120,000 km', de: '60.000–120.000 km', ru: '60–120 тыс. км' }, action: { en: 'Outer door handle hinge & tailgate loom', de: 'Türgriff-Scharnier & Heckklappen-Kabel', ru: 'Петля ручки двери и жгут багажника' }, cost: '€150–€340', risk: { en: 'Broken handle or failed rear electrics', de: 'Abgebrochener Griff oder Elektrikausfall', ru: 'Сломанная ручка или сбой электрики' }, damage: '€450+' }
              ]
            }
          },
          depreciationResale: { score: 9.0, badges: { en: ['Rare 105 HP Spec', 'Enthusiast Appeal'], de: ['Seltene 105-PS-Version', 'Stabile Nachfrage'], ru: ['Редкая 105-сильная', 'Спрос среди фанатов'] } }
        }
      },
      {
        id: '1.4-16v-100',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '5-dualogic',
            estUsedPrice: '€7,600',
            specOverrides: { sprint0100: '10.5 s', topSpeed: '182 km/h', realWorldFuel: '6.8–7.6 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 5.7, badges: { en: ['10.5s 0–100 km/h', '182 km/h Top Speed'], de: ['10,5s 0–100 km/h', '182 km/h Vmax'], ru: ['10,5с до 100 км/ч', '182 км/ч макс.'] } },
              efficiencyFuel: { score: 6.4, badges: { en: ['6.8–7.6 L/100km', 'Dualogic AMT'], de: ['6,8–7,6 L/100km', 'Dualogic AMT'], ru: ['6,8–7,6 л/100 км', 'Робот Dualogic'] } }
            }
          }
        ],
        buyerFitGroup: 'fire-petrol',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 100,
        drivetrain: 'FWD',
        engineBadge: '1.4 16V FIRE • 100 HP',
        engineSubLabel: {
          en: '1.4L 4-Cylinder (07/2007–12/2014) • 6-MT • 131 Nm',
          de: '1.4L Reihenvierzylinder (07/2007–12/2014) • 6-Gang • 131 Nm',
          ru: '1.4L 4-цил. (07/2007–12/2014) • 6-МКПП • 131 Н·м'
        },
        originalMsrp: { en: '€17,500 New', de: '17.500 € Neu', ru: '€17 500 новый' },
        estUsedPrice: '€7,900',
        perkLabel: { en: 'Rev-Happy NA 4-Cyl • 4× Disc Brakes', de: 'Drehfreudiger Sauger • 4× Scheiben', ru: 'Крутильный атмосферник • 4× диски' },
        remarkablePositives: {
          en: [
            'Sweet, rev-happy 1.4 16V FIRE with zero turbo lag',
            '6-speed manual and rear disc brakes come standard',
            'Classic simple port injection keeps long-term bills low',
            'Iconic retro style and crisp 9.3 m urban turning circle',
            'Sport button sharpens steering weight and throttle map'
          ],
          de: [
            'Drehfreudiger 1.4-16V-FIRE-Sauger ohne Turboloch',
            '6-Gang-Getriebe und Scheibenbremsen hinten serienmäßig',
            'Einfache Saugrohreinspritzung hält Folgekosten niedrig',
            'Zeitloser Retro-Stil und winziger 9,3-m-Wendekreis',
            'Sport-Taste strafft Lenkung und Gasannahme spürbar'
          ],
          ru: [
            'Крутильный атмосферник 1.4 16V FIRE без турбоямы',
            '6-ст. механика и задние дисковые тормоза в базе',
            'Простой распределённый впрыск экономит на ремонтах',
            'Культовый ретро-стиль и разворот 9,3 м',
            'Кнопка Sport делает руль тяжелее и острее газ'
          ]
        },
        notableNegatives: {
          en: [
            'Thirstier 6.6–7.4 L/100km than modern 1.0 Hybrid or 1.2',
            'Needs revs above 4,000 rpm for lively overtaking',
            'Older Euro 4/5 cars carry higher city age wear',
            'Tiny 185 L boot and cramped rear 2+2 seating',
            'Timing belt requires replacement every 5 years'
          ],
          de: [
            'Durstiger (6,6–7,4 L/100km) als 1.0 Hybrid oder 1.2',
            'Braucht über 4.000 U/min für flottes Überholen',
            'Ältere Euro-4/5-Baujahre zeigen mehr Altersverschleiß',
            'Kleiner 185-L-Kofferraum und enger 2+2-Fond',
            'Zahnriemen muss alle 5 Jahre erneuert werden'
          ],
          ru: [
            'Прожорливее (6,6–7,4 л/100 км) новых 1.0 Hybrid и 1.2',
            'Любит обороты выше 4 000 для быстрого обгона',
            'Ранние авто Euro 4/5 чаще требуют возрастного ремонта',
            'Маленький багажник 185 л и тесный второй ряд',
            'Ремень ГРМ нужно менять каждые 5 лет'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L 16V FIRE (169A3000)', de: '1.4L 16V FIRE Sauger (169A3000)', ru: '1.4L 16V FIRE (169A3000)' },
          forcedInduction: '@na',
          injection: '@port',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          brakeSetup: '@discs4',
          braking1000: '~35.8 m',
          towingBraked: '800 kg',
          sprint0100: '10.5 s',
          topSpeed: '182 km/h',
          peakTorque: '131 Nm @ 4,250 rpm',
          passingPunch: { en: 'Linear · Loves High Revs', de: 'Linear · Drehfreudig', ru: 'Линейный · Любит обороты' },
          realWorldFuel: '6.6–7.4 L/100km',
          tankRange: '35 L (~500 km)',
          euroNorm: 'Euro 4 / 5',
          taxInsurance: '@tierLow',
          timingDrive: '@belt',
          serviceWear: '@tierLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.6,
            badges: { en: ['Proven 1.4 16V FIRE', 'No Turbo Complexity'], de: ['Robuster 1.4 16V', 'Ohne Turbo-Technik'], ru: ['Надёжный 1.4 16V', 'Без турбины'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.4L 16V Starjet/FIRE Inline-4', de: '1.4L 16V FIRE Reihenvierzylinder', ru: '1.4L 16V FIRE рядный 4-цил.' } },
                  { k: 'engineCode', v: '169A3000' },
                  { k: 'displacement', v: '1,368 cc' },
                  { k: 'output', v: { en: '73 kW (100 HP)', de: '73 kW (100 PS)', ru: '73 кВт (100 л.с.)' } }
                ],
                note: { en: 'Naturally aspirated sibling to the Abarth 1.4 T-Jet block — renowned for toughness when belt-serviced.', de: 'Saugmotor-Basis des Abarth 1.4 T-Jet — sehr langlebig bei pünktlichem Zahnriemenwechsel.', ru: 'Атмосферный собрат турбомотора Abarth 1.4 T-Jet — славится ресурсом.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Tough Pre-Turbo 1.4 FIRE — Enthusiast Sweet Spot Without Boost Bills',
                strengths: ['Shares its sturdy cast-iron block heritage with the Abarth T-Jet without turbo heat stress.', '6-speed manual and four-wheel disc brakes elevate driving feel over the 1.2.'],
                watchouts: ['Timing belt and water pump must be changed every 5 years (interference 16V head).', 'Modest oil consumption is normal on higher-mileage 16V FIRE units — check dipstick monthly.'],
                beforeYouBuy: [
                  'Verify documented timing belt & water pump replacement within 5 years.',
                  'Check oil level and exhaust tailpipe for soot indicating heavy oil burn.',
                  'Inspect rear brake discs and handbrake return cables.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil, filters & regular dipstick checks', cost: '€140–€190', ifIgnored: 'Low oil level wear on 16V cams', damageCost: '€500+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Timing belt kit, water pump & spark plugs (5 yrs)', cost: '€420–€590', ifIgnored: 'Belt snap destroys 16 valves', damageCost: '€1,800–€2,800' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Thermostat, coolant & gearbox oil', cost: '€170–€270', ifIgnored: 'Overcooling or notchier shifts', damageCost: '€450+' },
                  { tier: 'orange', km: '130,000–175,000 km / 9–12 yrs', action: 'Clutch kit, rear discs & dampers', cost: '€560–€880', ifIgnored: 'Slipping clutch & poor braking', damageCost: '€1,100+' },
                  { tier: 'red', km: '175,000–215,000 km / 12–15 yrs', action: 'Second timing belt kit & oil sump rust check', cost: '€450–€680', ifIgnored: 'Valve damage or oil leak', damageCost: '€1,800–€2,600' },
                  { tier: 'red', km: '215,000–250,000+ km / 15+ yrs', action: 'Catalyst, exhaust backbox & breather hoses', cost: '€480–€860', ifIgnored: 'Failed emissions or rough idle', damageCost: '€950+' }
                ]
              },
              de: {
                headline: 'Robuster 1.4 16V FIRE — Fahrspaß ohne Turbo-Risiko',
                strengths: ['Teilt den robusten Grauguss-Block mit dem Abarth T-Jet ohne Turbo-Hitze.', '6-Gang-Getriebe und 4× Scheibenbremsen steigern den Fahrspaß spürbar.'],
                watchouts: ['Zahnriemen und Wasserpumpe strikt alle 5 Jahre wechseln (16V-Freiläufer? Nein!).', 'Leichter Ölverbrauch bei hoher Laufleistung ist bekannt — regelmäßig peilen.'],
                beforeYouBuy: [
                  'Rechnung zum letzten Zahnriemenwechsel (max. 5 Jahre) prüfen.',
                  'Ölstand messen und Endrohr auf Ruß durch Ölverbrauch prüfen.',
                  'Hintere Bremsscheiben und Handbremsseile kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel & Ölstandskontrolle', cost: '140–190 €', ifIgnored: 'Verschleiß durch Ölmangel', damageCost: '500 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zahnriemen, Wasserpumpe & Kerzen (5 J.)', cost: '420–590 €', ifIgnored: 'Riemenriss mit Ventil-Schaden', damageCost: '1.800–2.800 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Thermostat, Kühlmittel & Getriebeöl', cost: '170–270 €', ifIgnored: 'Zu kalter Motorlauf', damageCost: '450 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 9–12 J.', action: 'Kupplung, Bremsen hinten & Dämpfer', cost: '560–880 €', ifIgnored: 'Rutschende Kupplung & HU-Mangel', damageCost: '1.100 €+' },
                  { tier: 'red', km: '175.000–215.000 km / 12–15 J.', action: 'Zweiter Zahnriemen & Ölwannen-Check', cost: '450–680 €', ifIgnored: 'Motorschaden oder Ölverlust', damageCost: '1.800–2.600 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 15+ J.', action: 'Kat, Endschalldämpfer & Schläuche', cost: '480–860 €', ifIgnored: 'AU-Ausfall', damageCost: '950 €+' }
                ]
              },
              ru: {
                headline: 'Крепкий 1.4 16V FIRE — удовольствие от вождения без турбины',
                strengths: ['Родственный чугунный блок с Abarth T-Jet, но без тепловой нагрузки турбины.', '6-ст. механика и дисковые тормоза по кругу заметно оживляют машину.'],
                watchouts: ['Ремень ГРМ и помпу нужно менять каждые 5 лет — при обрыве гнёт клапаны.', 'Умеренный расход масла на больших пробегах — следите за щупом.'],
                beforeYouBuy: [
                  'Проверьте замену ремня ГРМ не старше 5 лет.',
                  'Измерьте уровень масла и осмотрите выхлопную трубу на нагар.',
                  'Проверьте задние тормозные диски и тросы ручника.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное масло и контроль уровня', cost: '€140–190', ifIgnored: 'Износ распредвалов при сухом ходе', damageCost: '€500+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Ремень ГРМ, помпа и свечи (5 лет)', cost: '€420–590', ifIgnored: 'Обрыв ремня и загиб 16 клапанов', damageCost: '€1 800–2 800' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Термостат, антифриз и масло МКПП', cost: '€170–270', ifIgnored: 'Недогрев двигателя', damageCost: '€450+' },
                  { tier: 'orange', km: '130–175 тыс. км / 9–12 лет', action: 'Сцепление, задние диски и амортизаторы', cost: '€560–880', ifIgnored: 'Пробуксовка сцепления', damageCost: '€1 100+' },
                  { tier: 'red', km: '175–215 тыс. км / 12–15 лет', action: 'Вторая замена ГРМ и проверка поддона', cost: '€450–680', ifIgnored: 'Капремонт ГБЦ или течь масла', damageCost: '€1 800–2 600' },
                  { tier: 'red', km: '215–250+ тыс. км / 15+ лет', action: 'Катализатор, глушитель и патрубки', cost: '€480–860', ifIgnored: 'Провал техосмотра', damageCost: '€950+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.7, badges: { en: ['Crisp C514 6-MT', 'Short Ratios'], de: ['Knackige C514 6-Gang', 'Sportlich gestuft'], ru: ['Чёткая C514 6-МКПП', 'Короткие передачи'] } },
          buildQualityRust: { score: 6.3, badges: { en: ['Older 2007–14 Age', 'Door Handle Hinge'], de: ['Ältere Baujahre', 'Türgriff-Scharnier'], ru: ['Возраст 2007–14', 'Петли дверных ручек'] } },
          electronicsReliability: { score: 6.3, badges: { en: ['Simple CAN Bus', 'Tailgate Loom Risk'], de: ['Einfacher CAN-Bus', 'Heckklappen-Kabel'], ru: ['Простой CAN', 'Жгут багажника'] } },
          rideNoiseComfort: { score: 5.5, badges: { en: ['6th Gear Helps', 'Sport-Tuned Firm'], de: ['6. Gang beruhigt', 'Straff abgestimmt'], ru: ['6-я передача тише', 'Упругая подвеска'] } },
          interiorQualityFeatures: { score: 6.5, badges: { en: ['Retro Painted Dash', 'Physical Controls'], de: ['Retro-Cockpit', 'Echte Tasten'], ru: ['Ретро-панель', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 8.6, badges: { en: ['9.3m Turning', 'City Steering Mode'], de: ['9,3m Wendekreis', 'City-Lenkmodus'], ru: ['Разворот 9,3м', 'Режим City'] } },
          safetyProtection: { score: 6.0, badges: { en: ['7 Airbags', 'No Modern AEB'], de: ['7 Airbags', 'Ohne Notbrems'], ru: ['7 подушек', 'Без автотормоза'] } },
          passengerSpaceErgonomics: { score: 4.5, badges: { en: ['Tight 2+2 Rear', '3-Door Entry'], de: ['Enger 2+2-Fond', '3-Türer-Einstieg'], ru: ['Тесный 2+2', '3-дверный вход'] } },
          interiorBootSpace: { score: 3.8, badges: { en: ['185L Tiny Boot', '50/50 Fold'], de: ['185L Kofferraum', '50/50 Rückbank'], ru: ['Багажник 185 л', 'Спинка 50/50'] } },
          payloadTowing: { score: 4.9, badges: { en: ['375 kg Payload', '800 kg Braked'], de: ['375 kg Zuladung', '800 kg Zuglast'], ru: ['375 кг нагрузка', 'Прицеп 800 кг'] } },
          accelerationOvertaking: { score: 5.6, badges: { en: ['10.5s 0–100 km/h', '182 km/h Top Speed'], de: ['10,5s 0–100 km/h', '182 km/h Vmax'], ru: ['10,5с до 100 км/ч', '182 км/ч макс.'] } },
          midRangeTorquePassing: { score: 4.0, badges: { en: ['131 Nm NA', 'Needs High Revs'], de: ['131 Nm Sauger', 'Braucht Drehzahl'], ru: ['131 Н·м атмосфер.', 'Любит обороты'] } },
          handlingAgility: { score: 7.2, badges: { en: ['Sport Mode Button', 'Crisp NA Balance'], de: ['Sport-Taste', 'Direkte Balance'], ru: ['Кнопка Sport', 'Чёткий баланс'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['4× Disc Brakes', '~35.8m Stop'], de: ['4× Scheibenbremse', '~35,8m Bremsweg'], ru: ['4× дисковые тормоза', '~35,8м путь'] } },
          efficiencyFuel: { score: 6.6, badges: { en: ['6.6–7.4 L/100km', '~500 km Range'], de: ['6,6–7,4 L/100km', '~500 km Reichweite'], ru: ['6,6–7,4 л/100 км', '~500 км запас'] } },
          taxInsuranceNorm: { score: 7.8, badges: { en: ['Euro 4/5 Petrol', 'Low Annual Tax'], de: ['Euro 4/5 Benziner', 'Günstige Steuer'], ru: ['Euro 4/5 бензин', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 8.4,
            badges: { en: ['Cheap FIRE Parts', '5-Yr Belt Kit'], de: ['Günstige FIRE-Teile', '5-J. Zahnriemen'], ru: ['Дешёвые детали FIRE', 'Ремень раз в 5 лет'] },
            repairGuide: {
              routine: [
                { when: { en: '120,000 km / 5 yrs', de: '120.000 km / 5 Jahre', ru: '120 000 км / 5 лет' }, action: { en: 'Timing belt kit & water pump replacement', de: 'Zahnriemen-Satz inkl. Wasserpumpe erneuern', ru: 'Замена комплекта ремня ГРМ и помпы' }, cost: '€420–€590' }
              ],
              critical: [
                { when: { en: '60,000–120,000 km', de: '60.000–120.000 km', ru: '60–120 тыс. км' }, action: { en: 'Outer door handle hinge kit', de: 'Türgriff-Scharnier außen erneuern', ru: 'Замена петли наружной дверной ручки' }, cost: '€60–€140', risk: { en: 'Door handle snaps off in hand', de: 'Griff bricht beim Öffnen ab', ru: 'Ручка обламывается при открытии' }, damage: '€180–€320' },
                { when: { en: '70,000–140,000 km', de: '70.000–140.000 km', ru: '70–140 тыс. км' }, action: { en: 'Tailgate wiring loom repair kit', de: 'Heckklappen-Kabelbaum reparieren', ru: 'Ремонт жгута проводки крышки багажника' }, cost: '€120–€260', risk: { en: 'Loss of boot lock, wiper & rear lights', de: 'Ausfall von Schloss, Wischer & Licht', ru: 'Отказ замка, дворника и подсветки' }, damage: '€350–€550' }
              ]
            }
          },
          depreciationResale: { score: 8.7, badges: { en: ['Sought-After 100 HP', 'Collector Potential'], de: ['Gesuchte 100-PS-Spec', 'Wertstabil'], ru: ['Редкая 100-сильная', 'Держит цену'] } }
        }
      },
      {
        id: '1.3-multijet-75',
        defaultGearboxId: '5-mt-diesel',
        gearboxes: [{ id: '5-mt-diesel', isDefault: true }],
        buyerFitGroup: 'multijet-diesel',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 75,
        drivetrain: 'FWD',
        engineBadge: '1.3 MultiJet • 75 HP',
        engineSubLabel: {
          en: '1.3L Turbo-Diesel (07/2007–12/2009) • 5-MT • 145 Nm',
          de: '1.3L Turbodiesel (07/2007–12/2009) • 5-Gang • 145 Nm',
          ru: '1.3L турбодизель (07/2007–12/2009) • 5-МКПП • 145 Н·м'
        },
        originalMsrp: { en: '€16,900 New', de: '16.900 € Neu', ru: '€16 900 новый' },
        estUsedPrice: '€5,200',
        perkLabel: { en: 'Ultra-Frugal Diesel • Low Entry Price', de: 'Extrem sparsamer Diesel • Günstiger Einstieg', ru: 'Экономичный дизель • Доступная цена' },
        remarkablePositives: {
          en: [
            'Superb 4.1–4.9 L/100km stretches the 35 L tank far',
            'Reinforced C510 gearbox handles diesel torque calmly',
            'Proven MultiJet block excels on long highway commutes',
            'Low purchase price among used Fiat 500 models',
            'Tiny 9.3 m turning circle and easy parking'
          ],
          de: [
            'Sparsame 4,1–4,9 L/100km für maximale Reichweite',
            'Verstärktes C510-Getriebe verkraftet Diesel-Moment locker',
            'Bewährter MultiJet-Block überzeugt auf Langstrecken',
            'Günstiger Einstiegspreis unter gebrauchten Fiat 500',
            'Winziger 9,3-m-Wendekreis für leichtes Parken'
          ],
          ru: [
            'Минимальные 4,1–4,9 л/100 км на трассе',
            'Усиленная коробка C510 уверенно держит момент',
            'Проверенный блок MultiJet любит дальние поездки',
            'Доступная цена входа среди подержанных Fiat 500',
            'Крошечный разворот 9,3 м и лёгкая парковка'
          ]
        },
        notableNegatives: {
          en: [
            'Euro 4 diesel restricts access to modern city LEZ zones',
            'Early DPF clogs fast if driven only on short city hops',
            'Timing chain rattles past 150,000 km if oil is stretched',
            'Higher annual diesel tax and rougher cold-start clatter',
            'Oldest 2007–2009 cars need rust and injector checks'
          ],
          de: [
            'Euro-4-Diesel mit Einschränkungen in modernen Umweltzonen',
            'Früher DPF setzt sich bei reiner Kurzstrecke rasch zu',
            'Steuerkette rasselt ab 150.000 km bei überzogenem Ölwechsel',
            'Höhere Diesel-Steuer und rauer Kaltlauf-Klang',
            'Ältere 2007–2009er brauchen Rost- und Injektor-Check'
          ],
          ru: [
            'Дизель Euro 4 ограничен для въезда в ряд эко-зон',
            'Ранний DPF быстро забивается в коротких поездках',
            'Цепь ГРМ тянется после 150 тыс. км при старом масле',
            'Выше дизельный налог и грубый холодный звук',
            'Возраст 2007–2009 требует проверки форсунок и кузова'
          ]
        },
        specOverrides: {
          engineName: { en: '1.3L 16V MultiJet (169A1000)', de: '1.3L 16V MultiJet Diesel (169A1000)', ru: '1.3L 16V MultiJet (169A1000)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual5',
          clutchDmf: '@clutchDmf',
          towingBraked: '800 kg',
          sprint0100: '12.5 s',
          topSpeed: '165 km/h',
          peakTorque: '145 Nm @ 1,500 rpm',
          passingPunch: { en: 'Torquey · Long-Trip Cruiser', de: 'Durchzugsstark · Langstrecken-Typ', ru: 'Тяговитый · Для трассы' },
          realWorldFuel: '4.1–4.9 L/100km',
          tankRange: '35 L (~780 km)',
          euroNorm: 'Euro 4',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 6.7,
            badges: { en: ['Durable MultiJet', 'Chain & DPF Watch'], de: ['Solider MultiJet', 'Kette & DPF prüfen'], ru: ['Крепкий MultiJet', 'Следить за цепью/DPF'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.3L 16V MultiJet Turbo-Diesel', de: '1.3L 16V MultiJet Turbodiesel', ru: '1.3L 16V MultiJet турбодизель' } },
                  { k: 'engineCode', v: '169A1000' },
                  { k: 'displacement', v: '1,248 cc' },
                  { k: 'output', v: { en: '55 kW (75 HP)', de: '55 kW (75 PS)', ru: '55 кВт (75 л.с.)' } }
                ],
                note: { en: 'Compact common-rail diesel famed for high-mileage strength when given clean oil and highway runs.', de: 'Kompakter Common-Rail-Diesel mit hoher Langstrecken-Lebensdauer bei gutem Öl.', ru: 'Компактный дизель Common-Rail с отличным ресурсом на трассе.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Long-Legged Euro 4 Diesel — Watch Timing Chain & Short-Trip DPF',
                strengths: ['Sturdy iron-block diesel capable of 250,000+ km with clean highway use.', 'Reinforced C510 gearbox resists wear far better than the petrol 5-speed.'],
                watchouts: ['Early timing chains stretch and rattle past 120–160k km — never ignore cold rattle.', 'Short urban trips dilute oil during failed DPF regenerations.'],
                beforeYouBuy: [
                  'Listen dead cold for metallic timing chain rattle for 3–5 seconds.',
                  'Check engine oil dipstick isn’t overfilled (sign of diesel dilution).',
                  'Confirm EGR valve and injector seals show zero black tar buildup.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10–15k km oil changes & fuel filter', cost: '€170–€240', ifIgnored: 'Injector wear & oil dilution', damageCost: '€900+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'EGR cleaning & glow plug check', cost: '€190–€310', ifIgnored: 'Soot buildup & rough cold starts', damageCost: '€600+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'DPF differential pressure & injector seal check', cost: '€240–€420', ifIgnored: 'DPF clog & limp mode', damageCost: '€1,100+' },
                  { tier: 'red', km: '130,000–175,000 km / 9–12 yrs', action: 'Timing chain kit & water pump replacement', cost: '€720–€1,150', ifIgnored: 'Chain snap ruins cylinder head', damageCost: '€2,400–€3,500' },
                  { tier: 'orange', km: '175,000–215,000 km / 12–15 yrs', action: 'Clutch + flywheel & turbo hose refresh', cost: '€750–€1,150', ifIgnored: 'Boost leaks or clutch slip', damageCost: '€1,400+' },
                  { tier: 'red', km: '215,000–250,000+ km / 15+ yrs', action: 'High-pressure injectors & turbo overhaul', cost: '€950–€1,650', ifIgnored: 'Hard starting or oil smoke', damageCost: '€2,200+' }
                ]
              },
              de: {
                headline: 'Sparsamer Euro-4-Diesel — Steuerkette & DPF konsequent prüfen',
                strengths: ['Robuster Grauguss-Diesel für über 250.000 km bei echtem Langstreckenprofil.', 'Verstärktes C510-Getriebe deutlich haltbarer als die Benziner-Box.'],
                watchouts: ['Frühe Steuerketten längen sich ab 120–160 Tkm — Kaltstart-Rasseln nie ignorieren.', 'Kurzstrecken führen zu Ölverdünnung durch abgebrochene DPF-Regenerationen.'],
                beforeYouBuy: [
                  'Absolut kalt starten und 3–5 Sekunden auf Kettenrasseln achten.',
                  'Ölstand kontrollieren (Überfüllung deutet auf Diesel im Öl hin).',
                  'Injektorschächte und AGR auf Verkokung prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: '10–15tkm Ölwechsel & Kraftstofffilter', cost: '170–240 €', ifIgnored: 'Injektorverschleiß & Ölverdünnung', damageCost: '900 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'AGR reinigen & Glühkerzen prüfen', cost: '190–310 €', ifIgnored: 'Verkokung & schlechter Kaltstart', damageCost: '600 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'DPF-Druck & Injektordichtungen prüfen', cost: '240–420 €', ifIgnored: 'DPF verstopft / Notlauf', damageCost: '1.100 €+' },
                  { tier: 'red', km: '130.000–175.000 km / 9–12 J.', action: 'Steuerkettensatz & Wasserpumpe erneuern', cost: '720–1.150 €', ifIgnored: 'Kettenriss / Motorschaden', damageCost: '2.400–3.500 €' },
                  { tier: 'orange', km: '175.000–215.000 km / 12–15 J.', action: 'Kupplung, Schwungrad & Ladeluftschläuche', cost: '750–1.150 €', ifIgnored: 'Ladedruckverlust oder Rutschen', damageCost: '1.400 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 15+ J.', action: 'Injektoren & Turbolader überholen', cost: '950–1.650 €', ifIgnored: 'Startprobleme oder Blaurauch', damageCost: '2.200 €+' }
                ]
              },
              ru: {
                headline: 'Экономичный дизель Euro 4 — следите за цепью ГРМ и сажевым фильтром',
                strengths: ['Крепкий чугунный блок легко проходит 250 000+ км на трассе.', 'Усиленная МКПП C510 заметно выносливее бензиновой.'],
                watchouts: ['Ранние цепи растягиваются к 120–160 тыс. км — не игнорируйте стук при пуске.', 'Короткие поездки разжижают масло из-за неудачных регенераций DPF.'],
                beforeYouBuy: [
                  'Послушайте полностью холодный пуск — не гремит ли цепь.',
                  'Проверьте щуп на завышенный уровень масла (солярка в масле).',
                  'Осмотрите форсунки и клапан EGR на следы копоти.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло каждые 10–15 тыс. км и топливный фильтр', cost: '€170–240', ifIgnored: 'Износ форсунок и разжижение масла', damageCost: '€900+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Чистка EGR и свечи накала', cost: '€190–310', ifIgnored: 'Нагар и трудный пуск зимой', damageCost: '€600+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Диагностика DPF и шайб форсунок', cost: '€240–420', ifIgnored: 'Забитый DPF и аварийный режим', damageCost: '€1 100+' },
                  { tier: 'red', km: '130–175 тыс. км / 9–12 лет', action: 'Замена комплекта цепи ГРМ и помпы', cost: '€720–1 150', ifIgnored: 'Обрыв цепи и капремонт ГБЦ', damageCost: '€2 400–3 500' },
                  { tier: 'orange', km: '175–215 тыс. км / 12–15 лет', action: 'Сцепление, маховик и патрубки наддува', cost: '€750–1 150', ifIgnored: 'Утечка наддува или пробуксовка', damageCost: '€1 400+' },
                  { tier: 'red', km: '215–250+ тыс. км / 15+ лет', action: 'Ремонт форсунок и турбины', cost: '€950–1 650', ifIgnored: 'Плохой пуск или дым', damageCost: '€2 200+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.0, badges: { en: ['Strong C510 5-MT', 'Built for Torque'], de: ['Starke C510 5-Gang', 'Hohe Reserve'], ru: ['Крепкая C510 5-МКПП', 'Под момент'] } },
          buildQualityRust: { score: 6.0, badges: { en: ['Oldest 2007–09', 'Door Handle Hinge'], de: ['Älteste 2007–09', 'Türgriff-Scharnier'], ru: ['Ранние 2007–09', 'Петли дверных ручек'] } },
          electronicsReliability: { score: 6.1, badges: { en: ['Tailgate Loom Risk', 'Glow/EGR Sensors'], de: ['Heckklappen-Kabel', 'AGR/Glüh-Sensorik'], ru: ['Жгут багажника', 'Датчики EGR'] } },
          rideNoiseComfort: { score: 5.0, badges: { en: ['Diesel Cold Clatter', 'Short-Base Hop'], de: ['Rauer Diesel-Kaltlauf', 'Straffe Basis'], ru: ['Громкий дизель', 'Упругая база'] } },
          interiorQualityFeatures: { score: 6.3, badges: { en: ['Early Pre-FL Dash', 'Physical Controls'], de: ['Vor-Facelift Cockpit', 'Echte Tasten'], ru: ['Дорестайл салон', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 8.6, badges: { en: ['9.3m Turning', 'City Steering Mode'], de: ['9,3m Wendekreis', 'City-Lenkmodus'], ru: ['Разворот 9,3м', 'Режим City'] } },
          safetyProtection: { score: 5.9, badges: { en: ['7 Airbags', 'No Modern AEB'], de: ['7 Airbags', 'Ohne Notbrems'], ru: ['7 подушек', 'Без автотормоза'] } },
          passengerSpaceErgonomics: { score: 4.5, badges: { en: ['Tight 2+2 Rear', '3-Door Entry'], de: ['Enger 2+2-Fond', '3-Türer-Einstieg'], ru: ['Тесный 2+2', '3-дверный вход'] } },
          interiorBootSpace: { score: 3.8, badges: { en: ['185L Tiny Boot', '50/50 Fold'], de: ['185L Kofferraum', '50/50 Rückbank'], ru: ['Багажник 185 л', 'Спинка 50/50'] } },
          payloadTowing: { score: 4.9, badges: { en: ['375 kg Payload', '800 kg Braked'], de: ['375 kg Zuladung', '800 kg Zuglast'], ru: ['375 кг нагрузка', 'Прицеп 800 кг'] } },
          accelerationOvertaking: { score: 4.1, badges: { en: ['12.5s 0–100 km/h', '165 km/h Top Speed'], de: ['12,5s 0–100 km/h', '165 km/h Vmax'], ru: ['12,5с до 100 км/ч', '165 км/ч макс.'] } },
          midRangeTorquePassing: { score: 5.0, badges: { en: ['145 Nm @ 1,500', 'Easy Low-End Pull'], de: ['145 Nm @ 1.500', 'Kräftiger Keller'], ru: ['145 Н·м @ 1500', 'Тяга с низов'] } },
          handlingAgility: { score: 6.5, badges: { en: ['Heavier Diesel Nose', 'Nimble in Town'], de: ['Schwerere Front', 'Wendig im Alltag'], ru: ['Тяжелее передок', 'Юркий в городе'] } },
          brakingPerformance: { score: 6.8, badges: { en: ['Front Disc / Rear Drum', '~37.5m Stop'], de: ['Scheibe / Trommel', '~37,5m Bremsweg'], ru: ['Диски / барабаны', '~37,5м путь'] } },
          efficiencyFuel: { score: 9.1, badges: { en: ['4.1–4.9 L/100km', '~780 km Range'], de: ['4,1–4,9 L/100km', '~780 km Reichweite'], ru: ['4,1–4,9 л/100 км', '~780 км запас'] } },
          taxInsuranceNorm: { score: 6.4, badges: { en: ['Euro 4 Diesel', 'Higher Diesel Tax'], de: ['Euro 4 Diesel', 'Höhere Steuer'], ru: ['Euro 4 дизель', 'Выше налог'] } },
          maintenanceRepairCosts: {
            score: 6.9,
            badges: { en: ['DPF & Chain Watch', 'Cheap Filters'], de: ['DPF & Kette prüfen', 'Günstige Filter'], ru: ['Следить за DPF/цепью', 'Дешёвые фильтры'] },
            repairGuide: {
              routine: [
                { when: { en: '30,000 km / 2 yrs', de: '30.000 km / 2 Jahre', ru: '30 000 км / 2 года' }, action: { en: 'Fuel filter replacement & EGR inspection', de: 'Kraftstofffilter tauschen & AGR prüfen', ru: 'Замена топливного фильтра и проверка EGR' }, cost: '€140–€220' }
              ],
              critical: [
                { when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' }, action: { en: 'Timing chain kit & tensioner replacement', de: 'Steuerkettensatz inkl. Spanner erneuern', ru: 'Замена комплекта цепи ГРМ и натяжителя' }, cost: '€720–€1,150', risk: { en: 'Chain snap ruins valvetrain', de: 'Kettenriss mit Ventil-Schaden', ru: 'Обрыв цепи и ремонт ГБЦ' }, damage: '€2,400–€3,500' },
                { when: { en: '90,000–150,000 km', de: '90.000–150.000 km', ru: '90–150 тыс. км' }, action: { en: 'DPF cleaning / oil dilution check', de: 'DPF-Reinigung & Ölverdünnung prüfen', ru: 'Чистка DPF и контроль разжижения масла' }, cost: '€320–€650', risk: { en: 'Blocked exhaust & engine limp mode', de: 'Verstopfter Filter & Notlauf', ru: 'Забитый фильтр и аварийный режим' }, damage: '€1,100+' }
              ]
            }
          },
          depreciationResale: { score: 8.2, badges: { en: ['Euro 4 Discount', 'Niche Commuters'], de: ['Euro-4-Abschlag', 'Für Vielfahrer'], ru: ['Скидка за Euro 4', 'Узкий спрос'] } }
        }
      },
      {
        id: '1.3-multijet-95',
        defaultGearboxId: '5-mt-diesel',
        gearboxes: [{ id: '5-mt-diesel', isDefault: true }],
        buyerFitGroup: 'multijet-diesel',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 95,
        drivetrain: 'FWD',
        engineBadge: '1.3 MultiJet II • 95 HP',
        engineSubLabel: {
          en: '1.3L Turbo-Diesel (01/2010–08/2018) • 5-MT • 200 Nm',
          de: '1.3L Turbodiesel (01/2010–08/2018) • 5-Gang • 200 Nm',
          ru: '1.3L турбодизель (01/2010–08/2018) • 5-МКПП • 200 Н·м'
        },
        originalMsrp: { en: '€18,600 New', de: '18.600 € Neu', ru: '€18 600 новый' },
        estUsedPrice: '€7,900',
        perkLabel: { en: '200 Nm Torque • Best Highway Fiat 500', de: '200 Nm Drehmoment • Bester Autobahn-500', ru: '200 Н·м момента • Лучший 500 для трассы' },
        remarkablePositives: {
          en: [
            'Effortless 200 Nm mid-range torque crushes motorway hills',
            'Ultra-low 4.2–5.0 L/100km stretches tank near 760 km',
            'Strong C510 gearbox handles high torque reliably',
            'Revised MultiJet II injectors and Euro 5/6 compliance',
            'Tiny 9.3 m turning circle and effortless city parking'
          ],
          de: [
            'Souveräne 200 Nm Drehmoment ziehen locker jede Steigung hoch',
            'Sehr sparsame 4,2–5,0 L/100km für ~760 km Reichweite',
            'Starkes C510-Getriebe verkraftet das Drehmoment problemlos',
            'Verbesserte MultiJet-II-Injektoren mit Euro 5/6',
            'Winziger 9,3-m-Wendekreis für leichtes Parken'
          ],
          ru: [
            'Уверенные 200 Н·м тяги легко берут любые подъёмы',
            'Очень экономичные 4,2–5,0 л/100 км (~760 км запас)',
            'Крепкая коробка C510 отлично держит момент',
            'Обновлённые форсунки MultiJet II и нормы Euro 5/6',
            'Крошечный разворот 9,3 м и лёгкая парковка'
          ]
        },
        notableNegatives: {
          en: [
            'DPF and oil dilution punish short urban stop-start drives',
            'Timing chain still requires vigilant oil-change discipline',
            'Higher diesel road tax and rarer used-market supply',
            'Tiny 185 L boot and cramped rear 2+2 seating',
            'Short wheelbase stays noisy over motorway joints'
          ],
          de: [
            'DPF und Ölverdünnung bestrafen reine Kurzstrecken',
            'Steuerkette braucht weiterhin pünktliche Ölwechsel',
            'Höhere Diesel-Steuer und seltenes Gebrauchtwagen-Angebot',
            'Kleiner 185-L-Kofferraum und enger 2+2-Fond',
            'Kurzer Radstand bleibt auf Autobahn-Fugen hörbar'
          ],
          ru: [
            'DPF и разжижение масла не любят короткие городские поездки',
            'Цепь ГРМ по-прежнему требует частой замены масла',
            'Выше дизельный налог и редкое предложение на рынке',
            'Маленький багажник 185 л и тесный второй ряд',
            'Короткая база шумно проходит стыки на трассе'
          ]
        },
        specOverrides: {
          engineName: { en: '1.3L 16V MultiJet II (199B1000)', de: '1.3L 16V MultiJet II Diesel (199B1000)', ru: '1.3L 16V MultiJet II (199B1000)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual5',
          clutchDmf: '@clutchDmf',
          towingBraked: '800 kg',
          sprint0100: '10.7 s',
          topSpeed: '180 km/h',
          peakTorque: '200 Nm @ 1,500 rpm',
          passingPunch: { en: 'Strong · Best Autobahn Pull', de: 'Souverän · Bester Durchzug', ru: 'Мощный · Лучший на трассе' },
          realWorldFuel: '4.2–5.0 L/100km',
          tankRange: '35 L (~760 km)',
          euroNorm: 'Euro 5 / 6',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.0,
            badges: { en: ['MultiJet II Revised', 'Chain & DPF Watch'], de: ['MultiJet II update', 'Kette & DPF prüfen'], ru: ['Обновл. MultiJet II', 'Следить за цепью/DPF'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.3L 16V MultiJet II Turbo-Diesel', de: '1.3L 16V MultiJet II Turbodiesel', ru: '1.3L 16V MultiJet II турбодизель' } },
                  { k: 'engineCode', v: '199B1000' },
                  { k: 'displacement', v: '1,248 cc' },
                  { k: 'output', v: { en: '70 kW (95 HP)', de: '70 kW (95 PS)', ru: '70 кВт (95 л.с.)' } }
                ],
                note: { en: 'Upgraded MultiJet II fuel system with closer DPF mounting and stronger 200 Nm output.', de: 'Überarbeitete MultiJet-II-Einspritzung mit motornaher DPF-Position und starken 200 Nm.', ru: 'Модернизированный впрыск MultiJet II, ближний сажевый фильтр и уверенные 200 Н·м.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Punchiest Highway 500 — Built for Long Commutes, Not Short Errands',
                strengths: ['200 Nm torque transforms overtaking and keeps cruising revs relaxed.', 'Closer-mounted DPF regenerates cleaner than the earlier Euro 4 diesel.'],
                watchouts: ['Timing chain still stretches past 150,000 km if oil changes are stretched.', 'Short city journeys still trigger frequent DPF regen cycles.'],
                beforeYouBuy: [
                  'Listen dead cold for 3–5 seconds of metallic timing chain rattle.',
                  'Check oil level isn’t above MAX (diesel dilution warning).',
                  'Ask owner about typical weekly motorway mileage.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10–15k km oil changes & fuel filter', cost: '€170–€240', ifIgnored: 'Injector wear & oil dilution', damageCost: '€900+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'EGR cleaning & glow plug check', cost: '€190–€310', ifIgnored: 'Soot buildup & rough cold starts', damageCost: '€600+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'DPF differential pressure & injector seal check', cost: '€240–€420', ifIgnored: 'DPF clog & limp mode', damageCost: '€1,100+' },
                  { tier: 'red', km: '130,000–175,000 km / 9–12 yrs', action: 'Timing chain kit & water pump replacement', cost: '€720–€1,150', ifIgnored: 'Chain snap ruins cylinder head', damageCost: '€2,400–€3,500' },
                  { tier: 'orange', km: '175,000–215,000 km / 12–15 yrs', action: 'Clutch + flywheel & turbo hose refresh', cost: '€750–€1,150', ifIgnored: 'Boost leaks or clutch slip', damageCost: '€1,400+' },
                  { tier: 'red', km: '215,000–250,000+ km / 15+ yrs', action: 'High-pressure injectors & turbo overhaul', cost: '€950–€1,650', ifIgnored: 'Hard starting or oil smoke', damageCost: '€2,200+' }
                ]
              },
              de: {
                headline: 'Kräftigster Autobahn-500 — gemacht für Pendler, nicht für Kurzstrecke',
                strengths: ['200 Nm Drehmoment verändern Überholmanöver grundlegend.', 'Motornaher DPF regeneriert sauberer als beim frühen Euro-4-Diesel.'],
                watchouts: ['Steuerkette längt sich ab 150.000 km bei zu langen Ölintervallen.', 'Reine Stadtfahrten stören weiterhin die DPF-Regeneration.'],
                beforeYouBuy: [
                  'Absolut kalt starten und 3–5 Sekunden auf Kettenrasseln achten.',
                  'Ölstand kontrollieren (nicht über MAX — Dieselverdünnung).',
                  'Nach regelmäßigem Autobahn-Anteil fragen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: '10–15tkm Ölwechsel & Kraftstofffilter', cost: '170–240 €', ifIgnored: 'Injektorverschleiß & Ölverdünnung', damageCost: '900 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'AGR reinigen & Glühkerzen prüfen', cost: '190–310 €', ifIgnored: 'Verkokung & schlechter Kaltstart', damageCost: '600 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'DPF-Druck & Injektordichtungen prüfen', cost: '240–420 €', ifIgnored: 'DPF verstopft / Notlauf', damageCost: '1.100 €+' },
                  { tier: 'red', km: '130.000–175.000 km / 9–12 J.', action: 'Steuerkettensatz & Wasserpumpe erneuern', cost: '720–1.150 €', ifIgnored: 'Kettenriss / Motorschaden', damageCost: '2.400–3.500 €' },
                  { tier: 'orange', km: '175.000–215.000 km / 12–15 J.', action: 'Kupplung, Schwungrad & Ladeluftschläuche', cost: '750–1.150 €', ifIgnored: 'Ladedruckverlust oder Rutschen', damageCost: '1.400 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 15+ J.', action: 'Injektoren & Turbolader überholen', cost: '950–1.650 €', ifIgnored: 'Startprobleme oder Blaurauch', damageCost: '2.200 €+' }
                ]
              },
              ru: {
                headline: 'Самый тяговитый 500 для трассы — идеален для дальних поездок',
                strengths: ['Момент 200 Н·м преображает обгоны и экономит силы на подъёмах.', 'Ближний сажевый фильтр очищается эффективнее, чем у раннего Euro 4.'],
                watchouts: ['Цепь ГРМ всё равно тянется после 150 тыс. км без частой замены масла.', 'Короткие поездки вредят DPF и разжижают масло.'],
                beforeYouBuy: [
                  'Послушайте холодный пуск — не звенит ли цепь ГРМ.',
                  'Проверьте щуп: уровень масла не должен быть выше MAX.',
                  'Уточните, ездила ли машина регулярно по трассе.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло каждые 10–15 тыс. км и топливный фильтр', cost: '€170–240', ifIgnored: 'Износ форсунок и разжижение масла', damageCost: '€900+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Чистка EGR и свечи накала', cost: '€190–310', ifIgnored: 'Нагар и трудный пуск зимой', damageCost: '€600+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Диагностика DPF и шайб форсунок', cost: '€240–420', ifIgnored: 'Забитый DPF и аварийный режим', damageCost: '€1 100+' },
                  { tier: 'red', km: '130–175 тыс. км / 9–12 лет', action: 'Замена комплекта цепи ГРМ и помпы', cost: '€720–1 150', ifIgnored: 'Обрыв цепи и капремонт ГБЦ', damageCost: '€2 400–3 500' },
                  { tier: 'orange', km: '175–215 тыс. км / 12–15 лет', action: 'Сцепление, маховик и патрубки наддува', cost: '€750–1 150', ifIgnored: 'Утечка наддува или пробуксовка', damageCost: '€1 400+' },
                  { tier: 'red', km: '215–250+ тыс. км / 15+ лет', action: 'Ремонт форсунок и турбины', cost: '€950–1 650', ifIgnored: 'Плохой пуск или дым', damageCost: '€2 200+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.0, badges: { en: ['Strong C510 5-MT', 'Built for 200 Nm'], de: ['Starke C510 5-Gang', 'Für 200 Nm gebaut'], ru: ['Крепкая C510 5-МКПП', 'Под 200 Н·м'] } },
          buildQualityRust: { score: 6.5, badges: { en: ['Galvanized Shell', 'Door Handle Hinge'], de: ['Verzinkte Basis', 'Türgriff-Scharnier'], ru: ['Оцинковка кузова', 'Петли дверных ручек'] } },
          electronicsReliability: { score: 6.3, badges: { en: ['Tailgate Loom Risk', 'EGR/DPF Sensors'], de: ['Heckklappen-Kabel', 'EGR/DPF-Sensorik'], ru: ['Жгут багажника', 'Датчики EGR/DPF'] } },
          rideNoiseComfort: { score: 5.3, badges: { en: ['Refined MultiJet II', 'Short-Base Hop'], de: ['Ruhigerer MultiJet II', 'Straffe Basis'], ru: ['Тише MultiJet II', 'Упругая база'] } },
          interiorQualityFeatures: { score: 6.6, badges: { en: ['Retro Painted Dash', 'Physical Controls'], de: ['Retro-Cockpit', 'Echte Tasten'], ru: ['Ретро-панель', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 8.6, badges: { en: ['9.3m Turning', 'City Steering Mode'], de: ['9,3m Wendekreis', 'City-Lenkmodus'], ru: ['Разворот 9,3м', 'Режим City'] } },
          safetyProtection: { score: 6.2, badges: { en: ['7 Airbags', 'No Modern AEB'], de: ['7 Airbags', 'Ohne Notbrems'], ru: ['7 подушек', 'Без автотормоза'] } },
          passengerSpaceErgonomics: { score: 4.5, badges: { en: ['Tight 2+2 Rear', '3-Door Entry'], de: ['Enger 2+2-Fond', '3-Türer-Einstieg'], ru: ['Тесный 2+2', '3-дверный вход'] } },
          interiorBootSpace: { score: 3.8, badges: { en: ['185L Tiny Boot', '50/50 Fold'], de: ['185L Kofferraum', '50/50 Rückbank'], ru: ['Багажник 185 л', 'Спинка 50/50'] } },
          payloadTowing: { score: 4.9, badges: { en: ['375 kg Payload', '800 kg Braked'], de: ['375 kg Zuladung', '800 kg Zuglast'], ru: ['375 кг нагрузка', 'Прицеп 800 кг'] } },
          accelerationOvertaking: { score: 5.5, badges: { en: ['10.7s 0–100 km/h', '180 km/h Top Speed'], de: ['10,7s 0–100 km/h', '180 km/h Vmax'], ru: ['10,7с до 100 км/ч', '180 км/ч макс.'] } },
          midRangeTorquePassing: { score: 5.9, badges: { en: ['200 Nm @ 1,500', 'Effortless Overtaking'], de: ['200 Nm @ 1.500', 'Souveräner Durchzug'], ru: ['200 Н·м @ 1500', 'Уверенный обгон'] } },
          handlingAgility: { score: 6.6, badges: { en: ['Heavier Diesel Nose', 'Nimble in Town'], de: ['Schwerere Front', 'Wendig im Alltag'], ru: ['Тяжелее передок', 'Юркий в городе'] } },
          brakingPerformance: { score: 6.8, badges: { en: ['Front Disc / Rear Drum', '~37.0m Stop'], de: ['Scheibe / Trommel', '~37,0m Bremsweg'], ru: ['Диски / барабаны', '~37,0м путь'] } },
          efficiencyFuel: { score: 9.0, badges: { en: ['4.2–5.0 L/100km', '~760 km Range'], de: ['4,2–5,0 L/100km', '~760 km Reichweite'], ru: ['4,2–5,0 л/100 км', '~760 км запас'] } },
          taxInsuranceNorm: { score: 6.8, badges: { en: ['Euro 5/6 Diesel', 'Moderate Tax'], de: ['Euro 5/6 Diesel', 'Mittlere Steuer'], ru: ['Euro 5/6 дизель', 'Средний налог'] } },
          maintenanceRepairCosts: {
            score: 7.1,
            badges: { en: ['DPF & Chain Watch', 'Strong C510 Box'], de: ['DPF & Kette prüfen', 'Robuste C510'], ru: ['Следить за DPF/цепью', 'Крепкая C510'] },
            repairGuide: {
              routine: [
                { when: { en: '30,000 km / 2 yrs', de: '30.000 km / 2 Jahre', ru: '30 000 км / 2 года' }, action: { en: 'Fuel filter replacement & EGR inspection', de: 'Kraftstofffilter tauschen & AGR prüfen', ru: 'Замена топливного фильтра и проверка EGR' }, cost: '€140–€220' }
              ],
              critical: [
                { when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' }, action: { en: 'Timing chain kit & tensioner replacement', de: 'Steuerkettensatz inkl. Spanner erneuern', ru: 'Замена комплекта цепи ГРМ и натяжителя' }, cost: '€720–€1,150', risk: { en: 'Chain snap ruins valvetrain', de: 'Kettenriss mit Ventil-Schaden', ru: 'Обрыв цепи и ремонт ГБЦ' }, damage: '€2,400–€3,500' },
                { when: { en: '90,000–150,000 km', de: '90.000–150.000 km', ru: '90–150 тыс. км' }, action: { en: 'DPF cleaning / oil dilution check', de: 'DPF-Reinigung & Ölverdünnung prüfen', ru: 'Чистка DPF и контроль разжижения масла' }, cost: '€320–€650', risk: { en: 'Blocked exhaust & engine limp mode', de: 'Verstopfter Filter & Notlauf', ru: 'Забитый фильтр и аварийный режим' }, damage: '€1,100+' }
              ]
            }
          },
          depreciationResale: { score: 8.6, badges: { en: ['Rare High-Torque Spec', 'Steady Demand'], de: ['Selten & gefragt', 'Wertstabil'], ru: ['Редкий дизель', 'Стабильный спрос'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Bianco Gelato', code: '268/A', hex: '#f4f5f0', glow: 'rgba(244, 245, 240, 0.22)', isDefault: true },
    { name: 'Rosso Passione', code: '111/A', hex: '#b61e22', glow: 'rgba(182, 30, 34, 0.22)' },
    { name: 'Grigio Pompei', code: '695/A', hex: '#5f656d', glow: 'rgba(95, 101, 109, 0.2)' },
    { name: 'Grigio Carrara', code: '589/A', hex: '#c8ccd0', glow: 'rgba(200, 204, 208, 0.18)' },
    { name: 'Nero Vesuvio', code: '876/B', hex: '#191b20', glow: 'rgba(65, 76, 92, 0.2)' },
    { name: 'Verde Lattementa', code: '166/A', hex: '#b8d7cb', glow: 'rgba(184, 215, 203, 0.2)' },
    { name: 'Blu Dipinto di Blu', code: '599/A', hex: '#1e4c85', glow: 'rgba(30, 76, 133, 0.22)' },
    { name: 'Rosa Corallo', code: '124/A', hex: '#d75c55', glow: 'rgba(215, 92, 85, 0.2)' }
  ],
  engineDates: {
    '1.2-8v-69': '07/2007–08/2020',
    '1.0-hybrid-70': '02/2020–07/2024',
    '0.9-twinair-85': '09/2010–08/2018',
    '0.9-twinair-105': '10/2013–08/2018',
    '1.4-16v-100': '07/2007–12/2014',
    '1.3-multijet-75': '07/2007–12/2009',
    '1.3-multijet-95': '01/2010–08/2018'
  },
  inDepth: {
    defaultEngineId: '1.2-8v-69',
    defaultGroupKey: 'fire-petrol',
    verdict: {
      en: 'The Fiat 500 (312) is Europe’s **definitive retro city icon** — tiny enough to park anywhere, full of visual charm, and backed by **exceptionally strong resale value**. In **1.2 8V FIRE** or **1.0 GSE Hybrid** form, running costs, insurance, and routine parts stay among the lowest in the segment.\n\nPracticality is clearly limited by its **185 L boot** and **tight 2+2 rear bench**, and motorway cruising feels busy due to the short wheelbase and wind noise. Skip the jerky **Dualogic** robotized gearbox and check **door handle hinges** and **tailgate wiring**. Choose a clean **manual Lounge** for the smartest everyday Fiat 500.',
      de: 'Der Fiat 500 (312) ist Europas **zeitlose Retro-Stadtikone** — winzig genug für jede Parklücke, voller Charme und mit **außergewöhnlich starkem Werterhalt**. Als **1.2 8V FIRE** oder **1.0 GSE Hybrid** bleiben Verbrauch, Versicherung und Teilekosten auf absolutem Sparniveau.\n\nDie Alltagsnutzung wird klar durch **185 L Kofferraum** und **engen 2+2-Fond** begrenzt, und auf der Autobahn wirkt der kurze Radstand spürbar unruhig. Meide die ruckige **Dualogic-Halbautomatik** und prüfe **Türgriff-Scharniere** sowie **Heckklappen-Kabelbaum**. Ein gepflegter **Lounge mit Schaltgetriebe** ist der klügste Kauf.',
      ru: 'Fiat 500 (312) — **культовая ретро-икона города** в Европе: крошечные габариты, яркий стиль и **очень высокая ликвидность**. Версии **1.2 8V FIRE** и **1.0 GSE Hybrid** предлагают минимальные расходы на топливо, страховку и запчасти.\n\nПрактичность ограничена **багажником 185 л** и **тесным вторым рядом**, а на трассе сказываются короткая база и шум ветра. Избегайте дёрганого робота **Dualogic**, проверяйте **петли дверных ручек** и **жгут багажника**. Ухоженный **Lounge на механике** — самый разумный выбор.'
    },
    engineCosts: {
      '1.2-8v-69': { group: 'fire-petrol', avgFuelL100: 5.8, fuelPrice: 1.72, tax: 72, ins: 440, service: 210 },
      '1.0-hybrid-70': { group: 'hybrid-gse', avgFuelL100: 5.2, fuelPrice: 1.72, tax: 56, ins: 460, service: 220 },
      '0.9-twinair-85': { group: 'twinair-turbo', avgFuelL100: 6.0, fuelPrice: 1.72, tax: 44, ins: 460, service: 270 },
      '0.9-twinair-105': { group: 'twinair-turbo', avgFuelL100: 6.2, fuelPrice: 1.72, tax: 52, ins: 490, service: 280 },
      '1.4-16v-100': { group: 'fire-petrol', avgFuelL100: 7.0, fuelPrice: 1.72, tax: 98, ins: 510, service: 230 },
      '1.3-multijet-75': { group: 'multijet-diesel', avgFuelL100: 4.5, fuelPrice: 1.66, tax: 186, ins: 520, service: 280 },
      '1.3-multijet-95': { group: 'multijet-diesel', avgFuelL100: 4.6, fuelPrice: 1.66, tax: 162, ins: 540, service: 290 }
    },
    groups: {
      'fire-petrol': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Mid-Pack', note: 'Solid engines; suspension bushes and rear dampers wear early.' },
            { source: 'ADAC Pannenstatistik', value: 'Good', note: '1.2 FIRE is simple; weak 12V batteries top callout causes.' },
            { source: 'Owner Survey', value: '91% Satisfaction', note: 'Strong charm and low upkeep offset tight cabin space.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Mittelfeld', note: 'Robuste Motoren; Fahrwerksbuchsen und Dämpfer verschleißen eher.' },
            { source: 'ADAC Pannenstatistik', value: 'Gut', note: '1.2 FIRE sehr schlicht; meist nur schwache 12V-Batterien.' },
            { source: 'Käufer-Feedback', value: '91 % Zufriedenheit', note: 'Charme und geringe Kosten wiegen den kleinen Raum auf.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Середина класса', note: 'Моторы крепкие, но подвеска и амортизаторы требуют внимания.' },
            { source: 'ADAC Pannenstatistik', value: 'Хорошо', note: '1.2 FIRE очень прост; чаще всего подводит АКБ 12В.' },
            { source: 'Опрос владельцев', value: '91% довольны', note: 'Харизма и дешёвое содержание перекрывают тесноту.' }
          ]
        },
        extendedChecks: {
          en: ['Verify timing belt & water pump invoice is under 5 years old.', 'Test both outer door handles and rear hatch wiring loom functions.', 'Check panoramic glass roof sunblind operates cleanly on Lounge trims.'],
          de: ['Zahnriemen- und Wasserpumpenrechnung (max. 5 Jahre) prüfen.', 'Beide Türgriffe und Heckklappen-Funktionen komplett testen.', 'Beim Lounge prüfen, ob das Sonnenrollo des Glasdachs sauber läuft.'],
          ru: ['Проверьте счёт за замену ремня ГРМ и помпы (не старше 5 лет).', 'Протестируйте обе дверные ручки и электрику крышки багажника.', 'В Lounge проверьте плавность шторки панорамной крыши.']
        },
        savingsNote: {
          en: 'Simple port-injected FIRE petrol avoids turbocharger, DPF, and dual-mass flywheel replacement bills.',
          de: 'Schlichter FIRE-Saugmotor vermeidet teure Turbo-, DPF- und ZMS-Reparaturen.',
          ru: 'Простой мотор FIRE избавляет от дорогих ремонтов турбины, DPF и двухмассового маховика.'
        },
        market: {
          supplyDemand: {
            en: 'Huge EU supply with intense demand for clean Lounge manuals in white or pastel tones.',
            de: 'Riesiges Angebot mit sehr starker Nachfrage nach gepflegten Lounge-Handschaltern.',
            ru: 'Огромный выбор на рынке и высокий спрос на ухоженные Lounge на механике.'
          },
          sweetSpot: {
            en: '2016–2019 facelift 1.2 Lounge manual with <80,000 km (€7,900–€9,800).',
            de: 'Baujahr 2016–2019 Facelift 1.2 Lounge Handschalter unter 80 Tkm (7.900–9.800 €).',
            ru: 'Рестайлинг 2016–2019 1.2 Lounge на механике до 80 тыс. км (€7 900–9 800).'
          },
          outlook3to5yr: {
            en: 'Exceptionally flat value curve (~€6,200–€7,800 in 3–5 yrs) as an affordable city icon.',
            de: 'Extrem stabiler Restwert (ca. 6.200–7.800 € in 3–5 Jahren) dank Kultstatus.',
            ru: 'Очень плавное снижение цены (€6 200–7 800 через 3–5 лет) благодаря статусу иконы.'
          }
        },
        watchoutExtra: {
          en: ['Inspect oil sump pan underside for winter road-salt rust scaling.', 'Avoid Dualogic unless actuator service history is fully documented.'],
          de: ['Unterseite der Ölwanne auf Rostschichten prüfen.', 'Dualogic möglichst meiden oder auf belegte Aktuator-Wartung achten.'],
          ru: ['Осмотрите масляный поддон снизу на следы ржавчины.', 'Избегайте робота Dualogic без документов о его обслуживании.']
        }
      },
      'hybrid-gse': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Above Average', note: 'Newer age and simple chain 1.0 engine keep defect rates low.' },
            { source: 'ADAC Pannenstatistik', value: 'Strong', note: 'Minimal hybrid complexity keeps roadside reliability high.' },
            { source: 'Owner Survey', value: '93% Fuel Praise', note: 'Owners regularly log 5.0–5.4 L/100km in real urban use.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Überdurchschnittlich', note: 'Junge Baujahre und robuster Ketten-Motor sorgen für gute Quoten.' },
            { source: 'ADAC Pannenstatistik', value: 'Stark', note: 'Einfaches 12V-Hybrid-System bleibt sehr zuverlässig.' },
            { source: 'Käufer-Feedback', value: '93 % Lob für Verbrauch', note: 'Im Stadtverkehr sind real 5,0–5,4 L/100km problemlos erreichbar.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Выше среднего', note: 'Свежий возраст и цепной мотор дают низкий процент замечаний.' },
            { source: 'ADAC Pannenstatistik', value: 'Отлично', note: 'Простая 12В гибридная схема крайне редко подводит.' },
            { source: 'Опрос владельцев', value: '93% хвалят расход', note: 'В реальном городе владельцы видят 5,0–5,4 л/100 км.' }
          ]
        },
        extendedChecks: {
          en: ['Verify mild-hybrid charge display works during lift-off coasting.', 'Test Uconnect 7" touchscreen responsiveness and Apple CarPlay/Android Auto.', 'Check BSG belt condition and Euro 6d annual service stamps.'],
          de: ['Mild-Hybrid-Rekuperationsanzeige beim Ausrollen prüfen.', 'Uconnect 7" Touchscreen und Smartphone-Koppelung testen.', 'BSG-Riemen und jährliche Euro-6d-Serviceeinträge prüfen.'],
          ru: ['Проверьте работу рекуперации на экране при сбросе газа.', 'Протестируйте экран Uconnect 7" и CarPlay/Android Auto.', 'Осмотрите ремень BSG и сервисную историю.']
        },
        savingsNote: {
          en: 'Combines low petrol consumption, timing chain simplicity, and Euro 6d tax savings with no expensive HV battery.',
          de: 'Kombiniert sehr geringen Verbrauch, Steuerkette und Euro-6d-Steuer ohne teuren Hochvolt-Akku.',
          ru: 'Низкий расход, цепь ГРМ и минимальный налог без дорогой высоковольтной батареи.'
        },
        market: {
          supplyDemand: {
            en: 'Very high demand among urban buyers replacing older Euro 4/5 small cars.',
            de: 'Sehr hohe Nachfrage bei Stadtfahrern als moderner Nachfolger älterer Kleinwagen.',
            ru: 'Высокий спрос у городских покупателей на замену старым машинам.'
          },
          sweetSpot: {
            en: '2021–2023 Dolcevita or Lounge Hybrid under 50,000 km (€11,500–€13,500).',
            de: 'Baujahr 2021–2023 Dolcevita oder Lounge Hybrid unter 50 Tkm (11.500–13.500 €).',
            ru: '2021–2023 Dolcevita или Lounge Hybrid до 50 тыс. км (€11 500–13 500).'
          },
          outlook3to5yr: {
            en: 'Strong retention (~€9,200–€10,800 in 3–5 yrs) as the final ICE Fiat 500 generation.',
            de: 'Hoher Restwert (ca. 9.200–10.800 € in 3–5 Jahren) als letzter Verbrenner-500.',
            ru: 'Высокая остаточная стоимость (€9 200–10 800 через 3–5 лет).'
          }
        },
        watchoutExtra: {
          en: ['Make sure you are comfortable with the gentle 13.8s acceleration before committing.', 'Check 12V battery health if Start-Stop stays inactive.'],
          de: ['Vor dem Kauf prüfen, ob dir die gemütlichen 13,8 s auf 100 km/h ausreichen.', 'Bei inaktivem Start-Stopp den Zustand der 12V-Batterie prüfen.'],
          ru: ['Перед покупкой убедитесь, что спокойный разгон 13,8 с вам подходит.', 'Если не работает старт-стоп, проверьте заряд 12В АКБ.']
        }
      },
      'twinair-turbo': {
        stats: {
          en: [
            { source: 'Owner Survey', value: 'Polarizing', note: 'Loved for punchy charm; criticized for real-world thirst.' },
            { source: 'Reliability Data', value: 'Oil-Sensitive', note: 'UniAir hydraulic module needs strict annual oil changes.' },
            { source: 'ADAC Pannenstatistik', value: 'Average', note: 'Occasional coil pack and actuator issues raise callouts.' }
          ],
          de: [
            { source: 'Käufer-Feedback', value: 'Polarisierend', note: 'Geliebt für spritzigen Charakter, kritisiert für realen Verbrauch.' },
            { source: 'Zuverlässigkeit', value: 'Öl-sensibel', note: 'UniAir-Modul verlangt strikte jährliche Ölwechsel.' },
            { source: 'ADAC Pannenstatistik', value: 'Durchschnitt', note: 'Gelegentliche Zündspulen- und Aktuator-Probleme.' }
          ],
          ru: [
            { source: 'Опрос владельцев', value: 'Полярные отзывы', note: 'Хвалят за характер и тягу, критикуют за расход под нагрузкой.' },
            { source: 'Надёжность', value: 'Капризен к маслу', note: 'Модуль UniAir требует строгой ежегодной замены.' },
            { source: 'ADAC Pannenstatistik', value: 'Средне', note: 'Иногда подводят катушки зажигания и актуатор.' }
          ]
        },
        extendedChecks: {
          en: ['Inspect oil-change receipts for exact Fiat-approved 0W-30/5W-40 spec.', 'Listen to cold start carefully for uneven 2-cylinder misfires.', 'Test boost pull smoothly across 2,000–5,000 rpm in 3rd gear.'],
          de: ['Ölwechsel-Rechnungen auf freigegebenes Fiat-Spezialöl prüfen.', 'Kaltstart genau auf Aussetzer der beiden Zylinder hören.', 'Im 3. Gang sauber von 2.000 bis 5.000 U/min durchbeschleunigen.'],
          ru: ['Проверьте чеки за масло на соответствие допуску Fiat.', 'Слушайте холодный запуск на пропуски зажигания.', 'Проверьте ровный разгон на 3-й передаче с 2 000 до 5 000 об/мин.']
        },
        savingsNote: {
          en: 'Ultra-low road tax from 875 cc displacement, but aggressive driving quickly erases fuel savings.',
          de: 'Minimale Steuer dank 875 cm³, sportliche Fahrweise treibt den Verbrauch aber schnell hoch.',
          ru: 'Копеечный налог за 875 см³, но быстрая езда быстро съедает экономию топлива.'
        },
        market: {
          supplyDemand: {
            en: 'Smaller supply than 1.2 FIRE; 105 HP 6-speed cars attract enthusiast buyers.',
            de: 'Kleineres Angebot als beim 1.2 FIRE; 105-PS-6-Gang-Exemplare sind gesucht.',
            ru: 'Меньше предложений, чем 1.2 FIRE; версии 105 л.с. особенно ценятся.'
          },
          sweetSpot: {
            en: '2016–2018 TwinAir 105 HP manual with stamped Fiat-spec oil history (€8,900–€10,800).',
            de: 'Baujahr 2016–2018 TwinAir 105 PS Handschalter mit lückenlosem Öl-Nachweis (8.900–10.800 €).',
            ru: '2016–2018 TwinAir 105 л.с. на механике с историей масла (€8 900–10 800).'
          },
          outlook3to5yr: {
            en: 'Steady niche value (~€6,800–€8,200 in 3–5 yrs) as a quirky future classic.',
            de: 'Stabiles Nischenniveau (ca. 6.800–8.200 € in 3–5 Jahren) als skurriler Youngtimer.',
            ru: 'Стабильная цена (€6 800–8 200 через 3–5 лет) как необычная редкость.'
          }
        },
        watchoutExtra: {
          en: ['Budget proactively for annual oil changes regardless of low mileage.', 'Avoid TwinAir Dualogic combos unless recently serviced.'],
          de: ['Jährlichen Ölwechsel auch bei geringer Fahrleistung fest einplanen.', 'TwinAir mit Dualogic nur bei belegter Aktuator-Wartung kaufen.'],
          ru: ['Меняйте масло каждый год даже при малом пробеге.', 'Избегайте сочетания TwinAir с роботом Dualogic.']
        }
      },
      'multijet-diesel': {
        stats: {
          en: [
            { source: 'Fuel Data', value: '4.1–5.0 L/100km', note: 'One of the most frugal combustion city cars ever built.' },
            { source: 'Reliability Data', value: 'Chain Watch', note: 'Sturdy block; timing chain and DPF define long-term bills.' },
            { source: 'Market Demand', value: 'Niche', note: 'Low urban demand but valued by high-mileage commuters.' }
          ],
          de: [
            { source: 'Verbrauch', value: '4,1–5,0 L/100km', note: 'Einer der sparsamsten Verbrenner-Kleinstwagen überhaupt.' },
            { source: 'Zuverlässigkeit', value: 'Kette beachten', note: 'Robuster Block; Kette und DPF bestimmen die Folgekosten.' },
            { source: 'Nachfrage', value: 'Nische', note: 'In der Stadt selten gesucht, bei Pendlern aber geschätzt.' }
          ],
          ru: [
            { source: 'Расход', value: '4,1–5,0 л/100 км', note: 'Один из самых экономичных бензо/дизельных малышей.' },
            { source: 'Надёжность', value: 'Цепь ГРМ', note: 'Крепкий блок; главные траты — цепь и сажевый фильтр.' },
            { source: 'Спрос', value: 'Нишевый', note: 'В городе спрос слабый, но трассовые водители ценят.' }
          ]
        },
        extendedChecks: {
          en: ['Listen cold for metallic timing chain rattle on startup.', 'Check oil dipstick isn’t overfilled from diesel DPF dilution.', 'Confirm low-emission zone sticker matches your city rules (Euro 4 vs 5/6).'],
          de: ['Beim Kaltstart genau auf metallisches Steuerketten-Rasseln achten.', 'Ölstand auf Überfüllung durch Dieselverdünnung prüfen.', 'Prüfen, ob die Abgasnorm (Euro 4 vs. 5/6) zu deinen Umweltzonen passt.'],
          ru: ['Слушайте холодный пуск на звон цепи ГРМ.', 'Убедитесь, что уровень масла не выше максимума.', 'Учитывайте экологический класс (Euro 4 vs 5/6) для города.']
        },
        savingsNote: {
          en: 'Fuel bills stay ultra-low on highway commutes, offsetting higher annual diesel tax.',
          de: 'Sehr niedrige Spritkosten auf Langstrecken gleichen die höhere Diesel-Steuer aus.',
          ru: 'Низкий расход на трассе окупает повышенный дизельный налог.'
        },
        market: {
          supplyDemand: {
            en: 'Limited supply — Euro 5/6 95 HP cars sell much faster than older Euro 4 75 HP.',
            de: 'Kleines Angebot — Euro-5/6-95-PS-Wagen verkaufen sich deutlich besser als alte Euro 4.',
            ru: 'Небольшой выбор — версии 95 л.с. Euro 5/6 ликвиднее старых Euro 4.'
          },
          sweetSpot: {
            en: '2014–2017 MultiJet II 95 HP manual with highway history (€7,200–€9,000).',
            de: 'Baujahr 2014–2017 MultiJet II 95 PS Handschalter mit Langstrecken-Historie (7.200–9.000 €).',
            ru: '2014–2017 MultiJet II 95 л.с. с трассовой историей (€7 200–9 000).'
          },
          outlook3to5yr: {
            en: 'Modest drop (~€5,000–€6,500 in 3–5 yrs) depending on local diesel rules.',
            de: 'Moderater Rückgang (ca. 5.000–6.500 € in 3–5 Jahren), abhängig von Diesel-Regeln.',
            ru: 'Умеренное снижение цены (€5 000–6 500 через 3–5 лет).'
          }
        },
        watchoutExtra: {
          en: ['Never buy a 1.3 MultiJet strictly for 5 km daily grocery trips.', 'Keep 15,000 km oil changes to preserve timing chain life.'],
          de: ['Einen 1.3 MultiJet niemals für reine 5-km-Kurzstrecken kaufen.', '15.000-km-Ölwechsel schützen die Steuerkette wirksam.'],
          ru: ['Не берите дизельный 1.3 MultiJet для коротких поездок по 5 км.', 'Меняйте масло раз в 15 тыс. км для ресурса цепи.']
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: '2015 Mid-Cycle Facelift Upgrades', de: 'Facelift-Upgrades (ab 2015)', ru: 'Обновления рестайлинга 2015' },
      faceliftKicker: { en: 'Facelift 2015', de: 'Facelift 2015', ru: 'Рестайлинг 2015' },
      trims: [
        {
          id: 'pop',
          tierClass: 'tier-1',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Pop', de: 'Pop', ru: 'Pop' },
          delta: { en: '-€900 – €1,400', de: '-900 – 1.400 €', ru: '-€900 – €1 400' },
          isSweetSpot: false,
          summary: { en: 'Steel wheels, basic audio, and manual AC (optional early).', de: 'Stahlfelgen, einfaches Radio und oft nur manuelle Klima.', ru: 'Стальные диски, простое радио и базовый салон.' },
          highlights: { en: ['7 Airbags & ESP', 'City Steering'], de: ['7 Airbags & ESP', 'City-Lenkung'], ru: ['7 подушек и ESP', 'Режим City'] }
        },
        {
          id: 'lounge',
          tierClass: 'tier-4',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Lounge', de: 'Lounge', ru: 'Lounge' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: { en: 'The iconic sweet spot: fixed glass roof, 15" alloys, chrome trim & Uconnect.', de: 'Der Klassiker-Tipp: Glasdach, 15"-Alufelgen, Chrompaket & Uconnect.', ru: 'Лучший выбор: стеклянная крыша, диски 15", хром и Uconnect.' },
          highlights: { en: ['Panoramic Glass Roof', '15" Multi-Spoke Alloys', 'Chrome Package'], de: ['Panoramaglasdach', '15"-Alufelgen', 'Chrom-Paket'], ru: ['Панорамная крыша', 'Диски 15"', 'Хром-пакет'] }
        },
        {
          id: 'sport',
          tierClass: 'tier-5',
          tier: { en: 'Sporty', de: 'Sportlich', ru: 'Спорт-линия' },
          name: { en: 'Sport / S', de: 'Sport / S', ru: 'Sport / S' },
          delta: { en: '+€400 – €800', de: '+400 – 800 €', ru: '+€400 – €800' },
          isSweetSpot: false,
          summary: { en: 'Dark satin trim, contoured sport seats, rear spoiler & 15–16" alloys.', de: 'Dunkle Satin-Optik, Sportsitze, Heckspoiler & 15–16"-Alufelgen.', ru: 'Тёмный декор, спортивные кресла, спойлер и диски 15–16".' },
          highlights: { en: ['Sport Seats', 'Satin Exterior Trim', 'Rear Spoiler'], de: ['Sportsitze', 'Satin-Optik außen', 'Heckspoiler'], ru: ['Спорт-кресла', 'Тёмный декор', 'Спойлер'] }
        },
        {
          id: 'dolcevita',
          tierClass: 'tier-6',
          tier: { en: 'Late Trim', de: 'Späte Linie', ru: 'Поздняя серия' },
          name: { en: 'Dolcevita', de: 'Dolcevita', ru: 'Dolcevita' },
          delta: { en: '+€900 – €1,500', de: '+900 – 1.500 €', ru: '+€900 – €1 500' },
          isSweetSpot: false,
          summary: { en: 'Late Hybrid era trim with 7" Uconnect, glass roof & chrome accents.', de: 'Moderne Hybrid-Linie mit 7"-Uconnect, Glasdach & Chromdetails.', ru: 'Современная версия с 7" экраном, стеклянной крышей и хромом.' },
          highlights: { en: ['7" Uconnect CarPlay', 'Glass Roof', '15–16" Alloys'], de: ['7"-Uconnect CarPlay', 'Glasdach', '15–16"-Alufelgen'], ru: ['7" CarPlay', 'Стеклянная крыша', 'Диски 15–16"'] }
        },
        {
          id: 'rockstar',
          tierClass: 'tier-7',
          tier: { en: 'Design', de: 'Design-Linie', ru: 'Дизайн' },
          name: { en: 'Rockstar', de: 'Rockstar', ru: 'Rockstar' },
          delta: { en: '+€1,100 – €1,700', de: '+1.100 – 1.700 €', ru: '+€1 100 – €1 700' },
          isSweetSpot: false,
          summary: { en: 'Sportier body kit, pinstripe interior fabric & satin chrome accents.', de: 'Sportlicheres Bodykit, Nadelstreifen-Sitze & Satin-Chrom-Details.', ru: 'Спортивный обвес, ткань в полоску и сатиновый хром.' },
          highlights: { en: ['Sport Bumpers', '16" Dark Alloys', '7" Uconnect'], de: ['Sport-Stoßfänger', '16"-Alus dunkel', '7"-Uconnect'], ru: ['Спорт-бамперы', 'Диски 16"', '7" Uconnect'] }
        },
        {
          id: 'anniversario',
          tierClass: 'tier-8',
          tier: { en: 'Special Edition', de: 'Sondermodell', ru: 'Спецсерия' },
          name: { en: 'Riva / Anniversario', de: 'Riva / Anniversario', ru: 'Riva / Anniversario' },
          delta: { en: '+€1,800 – €3,200', de: '+1.800 – 3.200 €', ru: '+€1 800 – €3 200' },
          isSweetSpot: false,
          summary: { en: 'Collector special editions with mahogany dash (Riva) or vintage white/mint colors.', de: 'Sammler-Sondermodelle mit Mahagoni-Cockpit (Riva) oder Retro-Sonderlacken.', ru: 'Коллекционные спецверсии с деревом (Riva) и редкими цветами.' },
          highlights: { en: ['Collector Paint/Trim', 'Leather Upholstery', 'Vintage Badges'], de: ['Sonderlackierung', 'Leder-Ausstattung', 'Retro-Embleme'], ru: ['Особый цвет', 'Кожаный салон', 'Ретро-эмблемы'] }
        }
      ],
      matrix: [
        { feature: { en: 'Air Conditioning', de: 'Klimaanlage', ru: 'Кондиционер' }, vals: ['opt', 'std', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Fixed Glass Roof', de: 'Panoramaglasdach', ru: 'Стеклянная крыша' }, vals: ['no', 'std', 'opt', 'std', 'std', 'opt'] },
        { feature: { en: '15–16" Alloy Wheels', de: 'Alufelgen 15–16"', ru: 'Литые диски 15–16"' }, vals: ['no', 'std', 'std', 'std', 'std', 'std'] },
        { feature: { en: '50/50 Split Rear Bench', de: '50/50 Rückbank', ru: 'Спинка 50/50' }, vals: ['opt', 'std', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Uconnect 5–7" Screen', de: 'Uconnect 5–7" Display', ru: 'Экран Uconnect 5–7"' }, vals: ['no', 'std', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'Rear Parking Sensors', de: 'Parksensoren hinten', ru: 'Парктроники сзади' }, vals: ['no', 'opt', 'opt', 'opt', 'opt', 'std'] },
        { feature: { en: 'Automatic Climate', de: 'Klimaautomatik', ru: 'Климат-контроль' }, vals: ['no', 'opt', 'opt', 'opt', 'opt', 'std'] }
      ],
      interiorNotes: {
        en: ['Body-coloured painted dashboard panel defines the iconic 500 cabin.', 'Physical climate dials remain easy to use while driving; steering adjusts for height only.'],
        de: ['Das in Wagenfarbe lackierte Cockpit prägt den zeitlosen Retro-Charme.', 'Echte Drehregler für Klima sind blind bedienbar; das Lenkrad ist nur höhenverstellbar.'],
        ru: ['Окрашенная в цвет кузова панель создаёт фирменный ретро-образ.', 'Физические ручки климата удобны в дороге; руль регулируется только по высоте.']
      },
      cabinByPowertrain: {
        petrol: {
          en: 'Smooth, quiet idle on 4-cylinder FIRE engines; lively vintage thrum on 2-cylinder TwinAir.',
          de: 'Ruhiger Leerlauf bei den 4-Zylinder-FIRE-Motoren; kerniges Brummen beim 2-Zylinder TwinAir.',
          ru: 'Ровный тихий холостой ход на 4-цил. FIRE; выразительный рокот на 2-цил. TwinAir.'
        },
        hybrid: {
          en: 'Engine switches off smoothly while coasting under 30 km/h with neutral selected.',
          de: 'Schaltet beim Ausrollen unter 30 km/h im Leerlauf sanft den Motor ab.',
          ru: 'Плавно глушит двигатель при движении накатом ниже 30 км/ч.'
        },
        diesel: {
          en: 'Audible cold-start clatter that settles into a low-rev motorway hum.',
          de: 'Deutliches Kaltlauf-Nageln, das auf der Autobahn im ruhigen Brummen verschwindet.',
          ru: 'Заметное тарахтение на холодную, которое стихает на трассе.'
        }
      },
      faceliftUpgrades: {
        en: ['2015 refresh introduced LED ring taillights with body-coloured centers, revised headlights, Uconnect touchscreen, and improved sound insulation.', '2020 added the 1.0 GSE Mild-Hybrid replacing the long-running 1.2 8V FIRE.'],
        de: ['Das Facelift 2015 brachte LED-Rückleuchten mit lackierter Mitte, Uconnect-Touchscreen, überarbeitete Scheinwerfer und bessere Dämmung.', '2020 ersetzte der 1.0 GSE Mild-Hybrid den langjährigen 1.2 8V FIRE.'],
        ru: ['Рестайлинг 2015 принёс LED-фонари с цветной вставкой, мультимедиа Uconnect, обновлённые фары и улучшенную шумоизоляцию.', 'В 2020 году появился 1.0 GSE Mild-Hybrid вместо 1.2 8V FIRE.']
      }
    }
  }
});
