// AutoDuel Vehicle Data — opel-corsa-e-opc (Slot #42)
registerAutoDuelVehicle({
  roster: {
    id: 'opel-corsa-e-opc',
    number: '42',
    carType: 'hot-hatch',
    gridOrder: 42,
    gridLabel: 'Opel Corsa OPC (E)',
    yearMake: '2015-2018 OPEL',
    shortTitle: 'CORSA OPC (E)',
    fullName: '2015-2018 Opel Corsa E OPC',
    rarityClass: 'rarity-epic',
    rarityLabel: { en: 'HOT HATCH', de: 'HOT HATCH', ru: 'ХОТ-ХЭТЧ' },
    drivetrain: 'FWD',
    image: 'assets/opel-corsa-e-opc.webp',
    defaultEngineId: '1.6-turbo-opc-207',
    productionSite: {
      country: 'ES',
      en: 'Spain (Zaragoza) / Germany (Rüsselsheim OPC)',
      de: 'Spanien (Saragossa) / Deutschland (Rüsselsheim OPC)',
      ru: 'Испания (Сарагоса) / Германия (Рюссельсхайм OPC)'
    },

    sharedSpecs: {
      rustProtection: '@rustGood',
      suspensionWear: '@suspSport',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: { en: 'Koni FSD Sport Dampers (Firm)', de: 'Koni-FSD-Sportfahrwerk (Straff)', ru: 'Спортподвеска Koni FSD (жёсткая)' },
      highwayNoise: { en: '~73 dB · Remus Sport Drone', de: '~73 dB · Sportlicher Remus-Klang', ru: '~73 дБ · Спортивный выхлоп Remus' },
      cabinMaterials: { en: 'Recaro Buckets · Flat-Bottom Wheel', de: 'Recaro-Schalensitze · Sportlenkrad', ru: 'Ковши Recaro · Спортивный руль' },
      controls: '@physButtons',
      turningCircle: '11.2 m',
      visibility: { en: '3-Door Coupé · Wide C-Pillars', de: '3-Türer · Breite C-Säulen', ru: '3-дверный кузов · Широкие стойки' },
      euroNcap: '★★★★☆ (2014)',
      safetyTech: { en: '✓ ESP (Competition Mode) · 6 Airbags', de: '✓ ESP (Competition) · 6 Airbags', ru: '✓ ESP (Competition) · 6 подушек' },
      rearRoom: { en: 'Tight 3-Door Rear Bench', de: 'Knapper Fond (3-Türer)', ru: 'Тесный задний ряд (3 двери)' },
      isofixEntry: { en: '✓ 2× ISOFIX · Fold-Forward Buckets', de: '✓ 2× ISOFIX · Klappbare Schalensitze', ru: '✓ 2× ISOFIX · Откидные ковши' },
      bootVolume: '285 L / 1,090 L',
      seatUtility: { en: '60/40 Split-Fold Rear Bench', de: '60/40 umklappbare Rückbank', ru: 'Спинка складывается 60/40' },
      payloadRoof: '395 kg · 0 kg Roof',
      driveline: 'FWD · M32 Close-Ratio',
      chassisFeel: { en: 'Sharp B-Road Pocket Rocket', de: 'Giftig & präzise auf Landstraßen', ru: 'Острая городская зажигалка' },
      towingBraked: '0 kg',
      valueRetention: '@retHigh',
      resaleDemand: '@demNiche'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'Opel/FPT 6-Speed Manual (M32 Gen2 OPC)', de: 'Opel/FPT 6-Gang-Schaltgetriebe (M32 Gen2 OPC)', ru: '6-ст. МКПП Opel/FPT (M32 Gen2 OPC)' } },
            { k: 'gearsStages', v: { en: '6 Forward + Reverse (Short-Throw)', de: '6 Vorwärts + Rückwärts (Kurz)', ru: '6 вперёд + задняя (короткий ход)' } },
            { k: 'fluidService', v: { en: '75W-80 Gear Oil (~2.4 L · ~50,000 km)', de: '75W-80 Getriebeöl (~2,4 L · ~50.000 km)', ru: 'Масло 75W-80 (~2.4 л · ~50 тыс. км)' } }
          ],
          note: { en: 'Gen2 M32 uses updated bearings, yet 280 Nm overboost and hard launches still punish shaft bearings and 1st–2nd synchros.', de: 'Gen2-M32 hat stärkere Lager, doch 280 Nm Overboost und harte Starts fordern Lager und 1./2. Synchronring.', ru: 'Усиленная M32 Gen2 надёжнее старой, но 280 Н·м и резкие старты всё равно нагружают подшипники и синхронизаторы.' }
        },
        clutchDmf: '@clutchDmf',
        driveline: '@driveFwd'
      },
      buildQualityRust: {
        rustProtection: '@rustGalvanized12y',
        suspensionWear: '@suspSportHotHatch'
      },
      electronicsReliability: {
        starterAlternator: '@starterStandard12v',
        electronicsRisk: '@elecSimpleEps'
      },
      rideNoiseComfort: {
        rideTuning: {
          specs: [{ k: 'damperSetup', v: { en: 'Koni Frequency Selective Damping (FSD)', de: 'Koni FSD Sportfahrwerk (-10 mm)', ru: 'Спортподвеска Koni FSD (-10 мм)' } }],
          note: { en: 'Clever Koni FSD valves soften high-frequency bumps slightly, yet the OPC remains noticeably firm on broken city tarmac.', de: 'Koni-FSD-Ventile schlucken kurze Stöße besser als der Corsa D OPC, insgesamt bleibt die Abstimmung aber straff.', ru: 'Клапаны Koni FSD мягче Corsa D OPC на мелких стыках, но на разбитом асфальте машина жёсткая.' }
        },
        highwayNoise: {
          specs: [{ k: 'cabinNoise130', v: { en: '~73 dB(A) at 130 km/h', de: '~73 dB(A) bei 130 km/h', ru: '~73 дБ(А) при 130 км/ч' } }],
          note: { en: 'Twin-exit Remus exhaust drones audibly above 120 km/h; tyre roar increases on wide 18" wheels.', de: 'Die zweiflutige Remus-Anlage ist ab 120 km/h deutlich präsent; breite 18-Zöller erhöhen Abrollgeräusche.', ru: 'Двухствольный выхлоп Remus ощутимо звучит после 120 км/ч; шины 18" добавляют гул.' }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [{ k: 'dashTrim', v: { en: 'Recaro Sport Buckets · Leather/Alcantara Trim', de: 'Recaro-Schalensitze · Leder/Stoff-Mix', ru: 'Ковши Recaro · Кожа / ткань' } }],
          note: { en: 'Deep Recaro side bolsters hold brilliantly in fast corners; check driver-side outer bolster wear.', de: 'Tief geschnittene Recaro-Sitze bieten top Seitenhalt; linke Seitenwange auf Abnutzung prüfen.', ru: 'Глубокие ковши Recaro отлично держат в поворотах; проверяйте износ левой боковины.' }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [{ k: 'turningDiam', v: '11.2 m' }, { k: 'bodyDimensions', v: '4,021 × 1,736 mm' }],
          note: { en: 'Wider turning circle than standard Corsa E due to wider tyres and sport steering stops.', de: 'Größerer Wendekreis als beim Serien-Corsa wegen breiterer Bereifung und Lenkeinschlagbegrenzung.', ru: 'Радиус разворота больше обычной Corsa из-за широких колёс и ограничителей.' }
        },
        visibility: {
          specs: [{ k: 'sightlines', v: { en: 'Clear Front · Narrow 3-Door Rear Quarter', de: 'Gute Frontsicht · Enge 3-Türer-Rückfenster', ru: 'Хороший обзор вперёд · Узкие задние окна' } }],
          note: { en: 'Rear parking sensors and optional camera are very useful on the 3-door hot hatch.', de: 'Parksensoren hinten erleichtern das Rangieren im Dreitürer deutlich.', ru: 'Задние парктроники заметно упрощают парковку 3-дверного кузова.' }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [{ k: 'ncapOverall', v: '★★★★☆ (2014)' }, { k: 'airbagsCount', v: { en: '6 Airbags', de: '6 Airbags', ru: '6 подушек' } }],
          note: { en: 'Strong crash cell paired with selectable 2-stage Competition ESP mode.', de: 'Solide Sicherheitszelle kombiniert mit zweistufig schaltbarem Competition-ESP.', ru: 'Крепкий кузов и двухступенчатая система ESP с режимом Competition.' }
        },
        safetyTech: {
          specs: [{ k: 'activeAssists', v: { en: '✓ Competition ESP (Full Off) · Bi-Xenon', de: '✓ Competition-ESP (komplett aus) · Bi-Xenon', ru: '✓ ESP Competition (откл.) · Биксенон' } }],
          note: { en: 'Bi-xenon headlights are standard on OPC and significantly improve night visibility.', de: 'Bi-Xenon-Scheinwerfer sind Serie und leuchten Landstraßen sehr sauber aus.', ru: 'Биксеноновые фары входят в базу и отлично освещают дорогу ночью.' }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [{ k: 'wheelbase', v: '2,510 mm' }],
          note: { en: 'Adequate for short hops; bulky Recaro seatbacks reduce rear knee clearance.', de: 'Für Kurzstrecken nutzbar; die voluminösen Recaro-Lehnen kosten hinten Kniefreiheit.', ru: 'Подходит для коротких поездок; толстые спинки Recaro съедают место сзади.' }
        },
        isofixEntry: {
          specs: [{ k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · 3-Door Flip Access', de: '✓ 2× ISOFIX · 3-Türer-Einstieg', ru: '✓ 2× ISOFIX · Откидной вход' } }],
          note: { en: 'Rear child seats fit via ISOFIX, though climbing behind the Recaro buckets takes patience.', de: 'ISOFIX ist vorhanden, das Anschnallen im Dreitürer erfordert aber etwas Geduld.', ru: 'Крепления ISOFIX есть, но посадка назад через 3 двери требует сноровки.' }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [{ k: 'bootUpDown', v: '285 L / 1,090 L' }],
          note: { en: 'Matches standard Corsa E practicality; rear exhaust packaging removes spare-wheel space.', de: 'Praktisch wie der normale Corsa E; die Remus-Anlage verdrängt jedoch das Reserverad.', ru: 'Почти как у обычной Corsa E, но выхлоп Remus занимает место запаски.' }
        },
        seatUtility: {
          specs: [{ k: 'foldingMech', v: { en: '60/40 Split-Fold Rear Bench', de: '60/40 umklappbare Rückbank', ru: 'Складывание спинки 60/40' } }],
          note: { en: 'Rear bench folds cleanly for track-day wheels or weekend bags.', de: 'Umklappbare Bank bietet genug Platz für Wochenendgepäck oder einen Satz Räder.', ru: 'Спинка складывается для выходного багажа или комплекта колёс.' }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [{ k: 'maxPayload', v: '395 kg' }, { k: 'roofLoad', v: '0 kg (OPC Aero)' }],
          note: { en: 'Factory OPC aero roof spoiler and rear diffuser leave zero approved roof-rack or towing capacity.', de: 'Werkseitiger OPC-Dachspoiler und Diffusor lassen null kg Dach- und Anhängelast zu.', ru: 'Заводской аэродинамический обвес OPC исключает нагрузку на крышу и прицеп.' }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [{ k: 'kerbWeight', v: '1,293 kg' }],
          note: { en: 'Eager turn-in and playful rear axle engineered by OPC on the Nürburgring.', de: 'Giftiges Einlenken und lebendiges Heck, von OPC auf der Nordschleife abgestimmt.', ru: 'Острый вход в поворот и живая корма с настройкой OPC на Нюрбургринге.' }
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
        opcPocketRocket: {
          en: 'You love raw B-road thrills: Playful Nürburgring chassis, sharp Recaro buckets, and punchy 207 HP Remus soundtrack.',
          de: 'Du liebst echte Landstraßen-Action: Verspieltes OPC-Fahrwerk, Recaro-Schalensitze und kerniger Remus-Sound.',
          ru: 'Ты любишь живые эмоции на серпантине: Настройка шасси OPC, ковши Recaro и сочный звук Remus.'
        },
        opcCollectorValue: {
          en: 'You want a future modern classic: Final petrol Corsa OPC with low German supply holds resale value well.',
          de: 'Du suchst einen künftigen Klassiker: Der letzte Benzin-Corsa-OPC ist selten und bleibt preisstabil.',
          ru: 'Ты хочешь будущую классику: Последний бензиновый Corsa OPC редок и отлично держит цену.'
        },
        opcPerformanceEdge: {
          en: 'You drive hard out of tight corners: The Drexler mechanical LSD and 330 mm Brembo 4-pots transform the car.',
          de: 'Du liebst Traktion am Kurvenausgang: Die mechanische Drexler-Sperre und 330-mm-Brembos verändern das Auto spürbar.',
          ru: 'Ты ценишь зацеп на выходе из поворотов: Самоблок Drexler и 330-мм тормоза Brembo кардинально меняют характер.'
        },
        opcPistonRisk: {
          en: 'You run cheap 95 RON fuel or aggressive remaps: Piston #4 is notoriously sensitive to detonation on poor fuel.',
          de: 'Du tankst günstiges 95er Benzin oder fährst aggressives Tuning: Kolben Nr. 4 reagiert extrem sensibel auf Klopfen.',
          ru: 'Ты льёшь 95-й бензин или агрессивные прошивки: 4-й поршень чувствителен к детонации на плохом топливе.'
        }
      }
    },
    buyerFitGroups: {
      'opc-base': {
        summary: {
          en: 'Raw, playful 207 HP German pocket rocket — iconic Recaro seats, Remus exhaust, and classic hot-hatch attitude.',
          de: 'Roher, verspielter 207-PS-Kompaktsportler — Kult-Recaros, Remus-Anlage und klassisches Hot-Hatch-Gefühl.',
          ru: 'Живой и дерзкий 207-сильный хот-хэтч — культовые кресла Recaro, выхлоп Remus и честный драйв.'
        },
        ideal: ['opcPocketRocket', 'opcCollectorValue', 'globalPetrolCityZones'],
        skip: ['globalHotHatchStiff', 'globalHotHatchRunningCosts', 'globalNoTowingHotHatch']
      },
      'opc-pp': {
        summary: {
          en: 'The definitive Corsa E OPC: Drexler mechanical LSD, 330 mm Brembo 4-pots, firmer Koni FSD, and 18" wheels.',
          de: 'Der ultimative Corsa E OPC: Drexler-Sperre, 330-mm-Brembo-4-Kolben, strafferes Koni-FSD und 18-Zoll-Räder.',
          ru: 'Эталонный Corsa E OPC: самоблок Drexler, 4-поршневые Brembo 330 мм, жёстче Koni FSD и диски 18".'
        },
        ideal: ['opcPerformanceEdge', 'opcPocketRocket', 'opcCollectorValue'],
        skip: ['globalHotHatchStiff', 'globalHotHatchRunningCosts', 'opcPistonRisk']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Galvanized 3-Door Shell — Check Sill Extensions & Wheel Arches',
          strengths: ['Galvanized steel body resists structural rust; aggressive OPC widebody stays crisp.'],
          watchouts: ['Inspect OPC side-skirt edges, rear wheel arches, and front subframe for stone-chip salt corrosion.'],
          beforeYouBuy: ['Inspect sills, underside, and front bumper splitter for scraping or poorly repaired accident marks.']
        },
        de: {
          headline: 'Verzinkter 3-Türer — Schwellerverkleidung & Radläufe prüfen',
          strengths: ['Verzinkte Basis schützt gut vor Durchrostung; die breite OPC-Optik altert stark.'],
          watchouts: ['Übergänge der OPC-Seitenschweller, hintere Radläufe und Front-Splitter auf Steinschläge und Rost prüfen.'],
          beforeYouBuy: ['Schweller, Unterboden und Frontlippe auf Aufsetzer oder unsachgemäße Unfallreparaturen absuchen.']
        },
        ru: {
          headline: 'Оцинкованный 3-дверный кузов — проверьте пороги и арки',
          strengths: ['Оцинкованный кузов хорошо защищён от сквозной коррозии.'],
          watchouts: ['Осмотрите кромки обвеса OPC, задние арки и передний сплиттер на следы сколов и реагентов.'],
          beforeYouBuy: ['Проверьте пороги, днище и бампер на следы касаний и некачественного ремонта.']
        }
      },
      electronicsReliability: {
        en: {
          headline: 'Focused Hot-Hatch Electrics — Verify Bi-Xenon & Boost Sensors',
          strengths: ['Physical switches, straightforward chassis modules, and reliable IntelliLink R4.0 on MY2016+ cars.'],
          watchouts: ['Boost pressure control solenoid, MAF sensor, and bi-xenon leveling sensors can trigger fault lamps.'],
          beforeYouBuy: ['Confirm full boost without limp mode, test bi-xenon auto-leveling, and pair phone to IntelliLink.']
        },
        de: {
          headline: 'Überschaubare Sport-Elektrik — Bi-Xenon & Ladedrucksensor prüfen',
          strengths: ['Echte Tasten, übersichtliche Bordnetz-Technik und stabiles IntelliLink R4.0 ab MJ 2016.'],
          watchouts: ['Ladedruckregelventil, Luftmassenmesser und Bi-Xenon-Höhenstandssensoren können Fehler setzen.'],
          beforeYouBuy: ['Vollen Ladedruck ohne Notlauf testen, Bi-Xenon-Regulierung und IntelliLink prüfen.']
        },
        ru: {
          headline: 'Простая электрика хот-хэтча — проверьте биксенон и датчики наддува',
          strengths: ['Физические кнопки, понятная сеть и стабильный IntelliLink R4.0 с 2016 года.'],
          watchouts: ['Клапан управления наддувом, ДМРВ и датчики уровня биксенона иногда выдают ошибки.'],
          beforeYouBuy: ['Проверьте ровный наддув без аварийного режима, корректор фар и мультимедиа.']
        }
      }
    },
    dossierGroups: {
      'opc-chassis': ['buildQualityRust', 'electronicsReliability']
    },

    sharedGearboxes: {
      '6-mt-m32-opc': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'M32 Gen2 OPC · Close-Ratio Manual', de: 'M32 Gen2 OPC · Sport-Schaltgetriebe', ru: 'M32 Gen2 OPC · Короткоходная МКПП' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Opel/FPT 6-Speed Manual (M32 Gen2 OPC)', de: 'Opel/FPT 6-Gang-Schaltgetriebe (M32 Gen2 OPC)', ru: '6-ст. МКПП Opel/FPT (M32 Gen2 OPC)' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse (Close-Ratio)', de: '6 Vorwärts + Rückwärts (Kurz)', ru: '6 сближенных передач + задняя' } },
                { k: 'fluidService', v: { en: '75W-80 Gear Oil (~2.4 L · ~50,000 km)', de: '75W-80 Getriebeöl (~2,4 L · ~50.000 km)', ru: 'Масло 75W-80 (~2.4 л · ~50 тыс. км)' } }
              ],
              note: { en: 'Upgraded Gen2 bearings improve durability, yet hard launches and tunes still wear shaft bearings and 1st–2nd synchros.', de: 'Verbesserte Gen2-Lager sind haltbarer, aber harte Starts und Tuning belasten Lager und Synchronringe.', ru: 'Усиленные подшипники Gen2 лучше, но жёсткие старты и чип быстро изнашивают подшипники и синхронизаторы.' }
            }
          }
        }
      }
    },

    engines: [
      {
        id: '1.6-turbo-opc-207',
        isDefault: true,
        defaultGearboxId: '6-mt-m32-opc',
        gearboxes: [{ id: '6-mt-m32-opc', isDefault: true }],
        buyerFitGroup: 'opc-base',
        dossierGroup: 'opc-chassis',
        fuelType: 'petrol',
        hp: 207,
        drivetrain: 'FWD',
        engineBadge: '1.6L Turbo OPC • 207 HP',
        engineSubLabel: {
          en: 'B16LER Remus • Koni FSD (04/2015–05/2018) • 6-MT • 280 Nm',
          de: 'B16LER Remus • Koni FSD (04/2015–05/2018) • 6-Gang • 280 Nm',
          ru: 'B16LER Remus • Koni FSD (04/2015–05/2018) • 6-МКПП • 280 Н·м'
        },
        originalMsrp: { en: '€24,395 New', de: '24.395 € Neu', ru: '€24 395 новый' },
        estUsedPrice: '€13,500',
        perkLabel: { en: '6.8 s Sprint • Recaro Buckets • Remus Exhaust', de: '6,8 s Sprint • Recaro-Schalen • Remus-Anlage', ru: '6,8 с до 100 · Recaro · Remus' },
        remarkablePositives: {
          en: [
            'Punchy 6.8 s sprint with 280 Nm overboost surge',
            'Supportive factory Recaro sport bucket seats',
            'Standard twin-exit Remus sport exhaust soundtrack',
            'Playful Koni FSD chassis with full Competition ESP off',
            'Strong collector value as final petrol Corsa OPC'
          ],
          de: [
            'Spritzige 6,8 s auf 100 km/h und 280 Nm Overboost',
            'Haltstarke Recaro-Schalensitze serienmäßig',
            'Kernige zweiflutige Remus-Sportabgasanlage ab Werk',
            'Verspieltes Koni-FSD-Fahrwerk mit Competition-ESP',
            'Hoher Werterhalt als letzter Benzin-Corsa-OPC'
          ],
          ru: [
            'Резвый разгон 6,8 с и 280 Н·м в режиме Overboost',
            'Глубокие спортивные ковши Recaro в базе',
            'Заводской двухствольный выхлоп Remus с ярким звуком',
            'Живое шасси Koni FSD с отключаемой ESP',
            'Хороший остаток цены как последний бензиновый OPC'
          ]
        },
        notableNegatives: {
          en: [
            'Piston #4 sensitive to 95 RON fuel or aggressive tunes',
            'M32 Gen2 gearbox bearings whine if abused',
            'Open diff struggles slightly on wet hairpin exits',
            'Firm ride and 73 dB exhaust drone on highways',
            'Zero towing or roof load plus high insurance tier'
          ],
          de: [
            'Kolben Nr. 4 reagiert sensibel auf 95er Sprit/Tuning',
            'M32-Gen2-Getriebelager anfällig bei harter Belastung',
            'Offenes Differenzial verliert nass schneller Traktion',
            'Straffes Fahrwerk und 73 dB Brummen auf Autobahn',
            'Null Anhängelast/Dachlast und hohe Versicherungsklasse'
          ],
          ru: [
            '4-й поршень чувствителен к 95-му бензину и чипу',
            'Подшипники МКПП M32 Gen2 страдают от жёсткой езды',
            'Открытый дифференциал буксует на мокром асфальте',
            'Жёсткая подвеска и гул Remus 73 дБ на трассе',
            'Запрещены прицеп и багажник на крышу, дорогая страховка'
          ]
        },
        specOverrides: {
          engineName: { en: '1.6L I4 Turbo OPC (B16LER)', de: '1.6L Reihenvierzylinder Turbo OPC (B16LER)', ru: '1.6L R4 Турбо OPC (B16LER)' },
          forcedInduction: '@turbo',
          injection: '@port',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '0 kg',
          tractionDiff: { en: 'FWD · Open Diff + Competition ESP', de: 'FWD · Offenes Diff + Competition-ESP', ru: 'FWD · Открытый дифф. + ESP' },
          brakeSetup: { en: '308 mm Vent. Front Discs · Rear Discs', de: '308-mm-Scheiben vorn · Scheiben hinten', ru: '308 мм вент. диски спереди · Диски сзади' },
          braking1000: '~35.2 m',
          sprint0100: '6.8 s',
          topSpeed: '230 km/h',
          peakTorque: '280 Nm (Overboost)',
          passingPunch: { en: 'Explosive · Eager Mid-Range', de: 'Giftig · Kräftiger Durchzug', ru: 'Взрывная · Резкий подхват' },
          realWorldFuel: '8.2–9.4 L/100km',
          tankRange: '45 L (~510 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierHigh',
          timingDrive: '@belt',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 6.4,
            badges: { en: ['B16LER Belt Drive', 'Use 98+ RON'], de: ['B16LER Zahnriemen', '98+ Oktan Pflicht'], ru: ['B16LER ремень', 'Строго АИ-98'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.6L ECOTEC Turbo OPC (Port-Inj.)', de: '1.6L ECOTEC Turbo OPC (Saugrohr)', ru: '1.6L ECOTEC Турбо OPC' } },
                  { k: 'engineCode', v: 'B16LER' },
                  { k: 'displacement', v: '1,598 cc · I4 Turbo' },
                  { k: 'output', v: { en: '152 kW (207 HP)', de: '152 kW (207 PS)', ru: '152 кВт (207 л.с.)' } }
                ],
                note: { en: 'Port-injected cast-iron block avoids valve carbon; piston #4 demands strict 98+ RON fuel and healthy cooling.', de: 'Graugussblock ohne Direkteinspritzer-Verkokung; Kolben Nr. 4 verlangt zwingend 98+ Oktan.', ru: 'Чугунный блок без нагара; 4-й поршень критичен к октану АИ-98+ и чистоте охлаждения.' }
              },
              forcedInduction: '@turboHotHatch',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Punchy B16LER Turbo — Feed 98+ RON & Respect Timing Belt',
                strengths: ['Clean port injection avoids carbon buildup; iron block takes spirited driving well when completely stock.'],
                watchouts: ['Piston #4 ringland failure if run on poor fuel or aggressive tunes; ignition coil rail and boost solenoid wear.'],
                beforeYouBuy: [
                  'Verify stock software and receipts for 98+ RON fuel and annual 10,000 km oil changes.',
                  'Perform a cold-start compression/idle check and listen closely for M32 5th/6th gear bearing whine.',
                  'Check documented timing belt & water pump kit replacement (every 6 yrs / 120,000 km).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–35,000 km / 1–3 yrs', action: 'Annual synthetic oil (8–10k km max) & 98+ RON', cost: '€180–€250', ifIgnored: 'Thermal stress & oil shear', damageCost: '€1,500+' },
                  { tier: 'yellow', km: '35,000–70,000 km / 3–5 yrs', action: 'Spark plugs, coil rail check & M32 gearbox oil', cost: '€240–€360', ifIgnored: 'Misfires / bearing wear', damageCost: '€1,200+' },
                  { tier: 'orange', km: '70,000–110,000 km / 5–7 yrs', action: 'Timing belt kit, tensioner & water pump', cost: '€520–€780', ifIgnored: 'Timing belt snap / bent valves', damageCost: '€3,500–€5,000' },
                  { tier: 'orange', km: '110,000–150,000 km / 7–10 yrs', action: 'Clutch/DMF & M32 bearing inspection/rebuild', cost: '€950–€1,600', ifIgnored: 'Gearbox bearing failure', damageCost: '€2,600+' },
                  { tier: 'orange', km: '150,000–195,000 km / 10–13 yrs', action: 'Koni FSD dampers, wishbones & boost hoses', cost: '€750–€1,250', ifIgnored: 'Floaty handling & boost leaks', damageCost: '€1,600+' },
                  { tier: 'red', km: '195,000–250,000+ km / 13–16 yrs', action: 'Compression test, turbo core & radiator/intercooler', cost: '€950–€1,800', ifIgnored: 'Piston #4 / turbo failure', damageCost: '€3,800–€5,500' }
                ]
              },
              de: {
                headline: 'Giftiger B16LER-Turbo — 98+ Oktan & Zahnriemen einhalten',
                strengths: ['Saugrohreinspritzung verhindert Verkokung; solider Graugussblock bei konsequenter Serien-Pflege.'],
                watchouts: ['Kolbenstegbruch an Zylinder 4 bei 95er Sprit oder scharfem Chiptuning; Zündleiste und Ladedruckventil altern.'],
                beforeYouBuy: [
                  'Auf Serienzustand, 98+ Oktan und kurze 10.000-km-Ölwechsel achten.',
                  'Sauberen Kaltstart prüfen und im 5./6. Gang auf M32-Lagergeräusche lauschen.',
                  'Belegten Zahnriemen- samt Wasserpumpenwechsel (alle 6 Jahre / 120.000 km) kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–35.000 km / 1–3 J.', action: 'Jährliches Vollsynthetik-Öl (max. 10 Tkm)', cost: '180–250 €', ifIgnored: 'Hitzestress & Ölalterung', damageCost: '1.500 €+' },
                  { tier: 'yellow', km: '35.000–70.000 km / 3–5 J.', action: 'Zündkerzen, Zündleiste & M32-Getriebeöl', cost: '240–360 €', ifIgnored: 'Aussetzer / Lagerverschleiß', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '70.000–110.000 km / 5–7 J.', action: 'Zahnriemen-Satz inkl. Spannrolle & Wasserpumpe', cost: '520–780 €', ifIgnored: 'Zahnriemenriss / Motorschaden', damageCost: '3.500–5.000 €' },
                  { tier: 'orange', km: '110.000–150.000 km / 7–10 J.', action: 'Kupplung/ZMS & M32-Lager prüfen/revidieren', cost: '950–1.600 €', ifIgnored: 'Getriebelagerschaden', damageCost: '2.600 €+' },
                  { tier: 'orange', km: '150.000–195.000 km / 10–13 J.', action: 'Koni-FSD-Dämpfer, Querlenker & Schläuche', cost: '750–1.250 €', ifIgnored: 'Schwammiges Heck & Ladedruckverlust', damageCost: '1.600 €+' },
                  { tier: 'red', km: '195.000–250.000+ km / 13–16 J.', action: 'Kompression, Turbolader & Kühler prüfen', cost: '950–1.800 €', ifIgnored: 'Schaden Kolben 4 / Turbo', damageCost: '3.800–5.500 €' }
                ]
              },
              ru: {
                headline: 'Боевой турбо B16LER — строго АИ-98+ и замена ремня ГРМ',
                strengths: ['Распределённый впрыск без нагара на клапанах; крепкий чугунный блок в стоке.'],
                watchouts: ['Риск прогара/разрушения перегородок 4-го поршня от 95-го бензина или чипа; капризный модуль зажигания.'],
                beforeYouBuy: [
                  'Ищите стоковый софт, чеки на АИ-98+ и замену масла каждые 8–10 тыс. км.',
                  'Проверьте ровный холодный старт и послушайте гул подшипников M32 на 5–6 передачах.',
                  'Убедитесь в замене ремня ГРМ и помпы (раз в 6 лет / 120 000 км).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–35 тыс. км / 1–3 г.', action: 'Ежегодная синтетика (макс. 10 тыс. км) и АИ-98+', cost: '€180–250', ifIgnored: 'Перегрев и старение масла', damageCost: '€1 500+' },
                  { tier: 'yellow', km: '35–70 тыс. км / 3–5 лет', action: 'Свечи, модуль зажигания и масло МКПП M32', cost: '€240–360', ifIgnored: 'Пропуски / износ подшипников', damageCost: '€1 200+' },
                  { tier: 'orange', km: '70–110 тыс. км / 5–7 лет', action: 'Комплект ремня ГРМ с роликами и помпой', cost: '€520–780', ifIgnored: 'Обрыв ремня и загиб клапанов', damageCost: '€3 500–5 000' },
                  { tier: 'orange', km: '110–150 тыс. км / 7–10 лет', action: 'Сцепление/ДММ и переборка подшипников M32', cost: '€950–1 600', ifIgnored: 'Заклинивание коробки', damageCost: '€2 600+' },
                  { tier: 'orange', km: '150–195 тыс. км / 10–13 лет', action: 'Амортизаторы Koni FSD, рычаги и патрубки', cost: '€750–1 250', ifIgnored: 'Ухудшение рулёжки и утечки наддува', damageCost: '€1 600+' },
                  { tier: 'red', km: '195–250+ тыс. км / 13–16 лет', action: 'Замер компрессии, ревизия турбины и радиатора', cost: '€950–1 800', ifIgnored: 'Поломка 4-го поршня / турбины', damageCost: '€3 800–5 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 6.0, badges: { en: ['M32 Gen2 6-MT', 'Check 5th/6th'], de: ['M32 Gen2', '5./6. Gang hören'], ru: ['M32 Gen2', 'Слушать 5–6 пер.'] } },
          buildQualityRust: { score: 7.0, badges: { en: ['Galvanized Shell', 'Check Aero'], de: ['Verzinkter Aufbau', 'Schweller prüfen'], ru: ['Оцинкован', 'Осмотр обвеса'] } },
          electronicsReliability: { score: 7.2, badges: { en: ['Simple Bus', 'Bi-Xenon Check'], de: ['Einfache Elektrik', 'Xenon testen'], ru: ['Простая сеть', 'Тест ксенона'] } },
          rideNoiseComfort: { score: 5.5, badges: { en: ['Firm Koni FSD', '73 dB Remus'], de: ['Straffes FSD', '73 dB Remus'], ru: ['Жёсткий FSD', '73 дБ Remus'] } },
          interiorQualityFeatures: { score: 7.2, badges: { en: ['Recaro Buckets', 'Sport Cockpit'], de: ['Recaro-Schalen', 'Sport-Cockpit'], ru: ['Ковши Recaro', 'Спорт-салон'] } },
          visibilityManeuverability: { score: 6.9, badges: { en: ['11.2m Turning', '3-Door C-Pillar'], de: ['11,2m Wendekreis', '3-Türer'], ru: ['11,2м разворот', '3 двери'] } },
          safetyProtection: { score: 6.8, badges: { en: ['4★ Euro NCAP', 'Bi-Xenon Std.'], de: ['4★ Euro NCAP', 'Bi-Xenon Serie'], ru: ['4★ Euro NCAP', 'Биксенон база'] } },
          passengerSpaceErgonomics: { score: 5.4, badges: { en: ['3-Door Access', 'Thick Recaros'], de: ['3-Türer', 'Dicke Schalen'], ru: ['3 двери', 'Толстые ковши'] } },
          interiorBootSpace: { score: 5.4, badges: { en: ['285L Boot', 'No Spare Well'], de: ['285L Kofferraum', 'Ohne Reserverad'], ru: ['Багажник 285л', 'Без запаски'] } },
          payloadTowing: { score: 2.2, badges: { en: ['0 kg Towing', '0 kg Roof'], de: ['0 kg Anhängelast', '0 kg Dach'], ru: ['Прицеп 0 кг', 'Крыша 0 кг'] } },
          accelerationOvertaking: { score: 8.5, badges: { en: ['6.8s 0–100 km/h', '230 km/h'], de: ['6,8s 0–100 km/h', '230 km/h'], ru: ['6,8с до 100', '230 км/ч'] } },
          midRangeTorquePassing: { score: 6.6, badges: { en: ['280 Nm Overboost', 'Eager Punch'], de: ['280 Nm Overboost', 'Giftig'], ru: ['280 Н·м Overboost', 'Резвый'] } },
          handlingAgility: { score: 8.3, badges: { en: ['Koni FSD', 'Open Diff'], de: ['Koni FSD', 'Offenes Diff'], ru: ['Koni FSD', 'Открытый дифф.'] } },
          brakingPerformance: { score: 8.2, badges: { en: ['308 mm Discs', '~35.2 m'], de: ['308-mm-Scheiben', '~35,2 m'], ru: ['Диски 308 мм', '~35,2 м'] } },
          efficiencyFuel: { score: 4.8, badges: { en: ['8.2–9.4 L/100km', '98+ RON'], de: ['8,2–9,4 L/100km', '98+ Oktan'], ru: ['8,2–9,4 л/100 км', 'АИ-98+'] } },
          taxInsuranceNorm: { score: 5.0, badges: { en: ['Euro 6', 'High Insurance'], de: ['Euro 6', 'Teure Vers.'], ru: ['Euro 6', 'Дорогая страх.'] } },
          maintenanceRepairCosts: {
            score: 6.0,
            badges: { en: ['Belt Kit + M32', '98+ RON Fuel'], de: ['Zahnriemen + M32', '98+ Oktan'], ru: ['Ремень + M32', 'АИ-98+'] },
            repairGuide: {
              routine: [
                { when: { en: '10,000 km / 1 yr', de: '10.000 km / 1 Jahr', ru: '10 000 км / 1 год' }, action: { en: 'Full-synthetic oil & M32 oil every 50k km', de: 'Vollsynthetik-Öl & M32-Öl alle 50 Tkm', ru: 'Синтетика раз в 10 тыс. и масло M32 раз в 50 тыс.' }, cost: '€180–€250' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 000 км / 6 лет' }, action: { en: 'Timing belt kit, tensioner & water pump', de: 'Zahnriemen-Satz, Spannrolle & Wasserpumpe', ru: 'Комплект ремня ГРМ, ролики и помпа' }, cost: '€520–€780' }
              ],
              critical: [
                { when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' }, action: { en: 'M32 shaft bearing rebuild kit', de: 'M32-Getriebelager-Instandsetzung', ru: 'Переборка подшипников МКПП M32' }, cost: '€950–€1,500', risk: { en: 'Bearing seizure damaging gears', de: 'Lagerschaden mit Zahnausfall', ru: 'Заклинивание коробки' }, damage: '€2,600+' },
                { when: { en: '70,000–120,000 km', de: '70.000–120.000 km', ru: '70–120 тыс. км' }, action: { en: 'Ignition coil rail & piston #4 check', de: 'Zündleiste & Kompression Zyl. 4 prüfen', ru: 'Модуль зажигания и компрессия 4-го цил.' }, cost: '€240–€420', risk: { en: 'Detonation / ringland failure', de: 'Klopfschaden Kolben Nr. 4', ru: 'Разрушение 4-го поршня' }, damage: '€3,800+' }
              ]
            }
          },
          depreciationResale: { score: 8.4, badges: { en: ['Collector Floor', 'Last OPC'], de: ['Liebhaber-Preis', 'Letzter OPC'], ru: ['Редкий спрос', 'Последний OPC'] } }
        }
      },
      {
        id: '1.6-turbo-opc-pp-207',
        defaultGearboxId: '6-mt-m32-opc',
        gearboxes: [{ id: '6-mt-m32-opc', isDefault: true }],
        buyerFitGroup: 'opc-pp',
        dossierGroup: 'opc-chassis',
        fuelType: 'petrol',
        hp: 207,
        drivetrain: 'FWD',
        engineBadge: '1.6L Turbo OPC PP • 207 HP',
        engineSubLabel: {
          en: 'B16LER Drexler LSD • 330 mm Brembo (04/2015–05/2018) • 6-MT • 280 Nm',
          de: 'B16LER Drexler-Sperre • 330-mm-Brembo (04/2015–05/2018) • 6-Gang • 280 Nm',
          ru: 'B16LER Drexler LSD • 330 мм Brembo (04/2015–05/2018) • 6-МКПП • 280 Н·м'
        },
        originalMsrp: { en: '€27,495 New', de: '27.495 € Neu', ru: '€27 495 новый' },
        estUsedPrice: '€16,500',
        perkLabel: { en: 'Drexler LSD • 330 mm Brembo 4-Pot • 18" Wheels', de: 'Drexler-Sperre • 330-mm-Brembo • 18"-Räder', ru: 'Drexler LSD · Brembo 330 мм · Диски 18"' },
        remarkablePositives: {
          en: [
            'Mechanical Drexler LSD transforms corner-exit traction',
            '330 mm Brembo 4-piston brakes stop in ~34.0 m',
            'Firmer Koni FSD tune with 18" wheels & PSS tyres',
            'Strongest collector demand in Corsa E OPC lineup',
            'Factory Recaro buckets & Remus dual-exit exhaust'
          ],
          de: [
            'Mechanische Drexler-Sperre sorgt für top Traktion',
            '330-mm-Brembo-4-Kolben stoppt in ca. 34,0 m',
            'Strafferes Koni-FSD-Setup mit 18"-Rädern ab Werk',
            'Höchste Sammler-Nachfrage aller Corsa-E-OPC-Modelle',
            'Recaro-Schalensitze und Remus-Abgasanlage Serie'
          ],
          ru: [
            'Механический самоблок Drexler меняет выход из поворота',
            '4-поршневые Brembo 330 мм тормозят за ~34,0 м',
            'Более жёсткая настройка Koni FSD и диски 18"',
            'Максимальный спрос коллекционеров среди Corsa E OPC',
            'Ковши Recaro и выхлоп Remus в базе'
          ]
        },
        notableNegatives: {
          en: [
            'Piston #4 sensitive to 95 RON fuel or aggressive tunes',
            'Drexler LSD requires regular oil changes every 40k km',
            '330 mm Brembo discs and 18" UHP tyres cost more',
            'Noticeably firmer ride over rough urban streets',
            'Zero towing or roof load plus steep insurance tier'
          ],
          de: [
            'Kolben Nr. 4 reagiert sensibel auf 95er Sprit/Tuning',
            'Drexler-Sperre braucht frisches Öl alle 40.000 km',
            '330-mm-Brembo-Scheiben und 18"-Reifen teurer im Ersatz',
            'Merklich strafferer Alltagskomfort auf schlechtem Asphalt',
            'Null Anhängelast/Dachlast und hohe Versicherungsklasse'
          ],
          ru: [
            '4-й поршень чувствителен к 95-му бензину и чипу',
            'Самоблок Drexler требует замены масла каждые 40 тыс. км',
            'Диски Brembo 330 мм и шины 18" заметно дороже',
            'Заметно более жёсткий ход по разбитому городу',
            'Запрещены прицеп и багажник на крышу, дорогая страховка'
          ]
        },
        specOverrides: {
          engineName: { en: '1.6L I4 Turbo OPC Performance (B16LER)', de: '1.6L Reihenvierzylinder Turbo OPC PP (B16LER)', ru: '1.6L R4 Турбо OPC PP (B16LER)' },
          forcedInduction: '@turbo',
          injection: '@port',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '0 kg',
          tractionDiff: { en: 'FWD · Drexler Mechanical LSD', de: 'FWD · Drexler-Sperrdifferenzial', ru: 'FWD · Механический самоблок Drexler' },
          brakeSetup: '@discsPerf',
          braking1000: '~34.0 m',
          sprint0100: '6.8 s',
          topSpeed: '230 km/h',
          peakTorque: '280 Nm (Overboost)',
          passingPunch: { en: 'Explosive · LSD Corner Exit', de: 'Giftig · Traktion mit Sperre', ru: 'Взрывная · Зацеп с LSD' },
          realWorldFuel: '8.4–9.6 L/100km',
          tankRange: '45 L (~500 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierHigh',
          timingDrive: '@belt',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 6.4,
            badges: { en: ['B16LER Belt Drive', 'Use 98+ RON'], de: ['B16LER Zahnriemen', '98+ Oktan Pflicht'], ru: ['B16LER ремень', 'Строго АИ-98'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.6L ECOTEC Turbo OPC Performance', de: '1.6L ECOTEC Turbo OPC Performance', ru: '1.6L ECOTEC Турбо OPC Performance' } },
                  { k: 'engineCode', v: 'B16LER' },
                  { k: 'displacement', v: '1,598 cc · I4 Turbo' },
                  { k: 'output', v: { en: '152 kW (207 HP)', de: '152 kW (207 PS)', ru: '152 кВт (207 л.с.)' } }
                ],
                note: { en: 'Identical B16LER iron-block engine; paired here with Drexler mechanical LSD, firmer Koni FSD, and 330 mm Brembo 4-pots.', de: 'Identischer B16LER-Motor; hier ergänzt um Drexler-Sperre, strafferes Koni-FSD und 330-mm-Brembo-4-Kolben.', ru: 'Тот же мотор B16LER, но с самоблоком Drexler, жёстче Koni FSD и тормозами Brembo 330 мм.' }
              },
              forcedInduction: '@turboHotHatch',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Performance-Paket Flagship — Care for B16LER, M32 & Drexler LSD',
                strengths: ['Mechanical Drexler LSD and 330 mm Brembo 4-pots make it the sharpest Corsa ever built.'],
                watchouts: ['Same piston #4 98+ RON rule and M32 bearing care; Drexler clutch-pack LSD needs fresh LS-rated gear oil every 40k km.'],
                beforeYouBuy: [
                  'Listen for quiet Drexler LSD lock-up in tight full-lock parking turns (mild chatter is normal, loud clunking is worn plates).',
                  'Inspect 330 mm Brembo front rotors for thickness/lip and verify 98+ RON & stock ECU history.',
                  'Check documented timing belt & water pump kit replacement (every 6 yrs / 120,000 km).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–35,000 km / 1–3 yrs', action: 'Annual oil (8–10k km max) & 98+ RON fuel', cost: '€180–€250', ifIgnored: 'Thermal stress & oil shear', damageCost: '€1,500+' },
                  { tier: 'yellow', km: '35,000–70,000 km / 3–5 yrs', action: 'Spark plugs, coil check & M32/Drexler LS oil', cost: '€260–€390', ifIgnored: 'LSD chatter / bearing wear', damageCost: '€1,600+' },
                  { tier: 'orange', km: '70,000–110,000 km / 5–7 yrs', action: 'Timing belt kit, water pump & 330 mm Brembo pads/discs', cost: '€1,150–€1,750', ifIgnored: 'Belt snap / poor braking', damageCost: '€3,500–€5,000' },
                  { tier: 'orange', km: '110,000–150,000 km / 7–10 yrs', action: 'Clutch/DMF, M32 bearings & LSD plate check', cost: '€1,200–€2,100', ifIgnored: 'Gearbox / LSD failure', damageCost: '€3,000+' },
                  { tier: 'orange', km: '150,000–195,000 km / 10–13 yrs', action: 'Koni FSD dampers, wishbones & boost hoses', cost: '€800–€1,350', ifIgnored: 'Floaty handling & boost leaks', damageCost: '€1,800+' },
                  { tier: 'red', km: '195,000–250,000+ km / 13–16 yrs', action: 'Compression test, turbo core & radiator/intercooler', cost: '€950–€1,800', ifIgnored: 'Piston #4 / turbo failure', damageCost: '€3,800–€5,500' }
                ]
              },
              de: {
                headline: 'Performance-Paket-Topmodell — B16LER, M32 & Drexler pflegen',
                strengths: ['Mechanische Drexler-Sperre und 330-mm-Brembos machen ihn zum schärfsten Serien-Corsa aller Zeiten.'],
                watchouts: ['Gleiche 98+-Oktan-Pflicht (Kolben 4) und M32-Pflege; Drexler-Lamellensperre verlangt alle 40 Tkm LS-Getriebeöl.'],
                beforeYouBuy: [
                  'Bei engem Wendemanöver auf die Drexler-Sperre hören (leichtes Rubbeln normal, lautes Knacken = Verschleiß).',
                  '330-mm-Brembo-Scheiben prüfen und lückenlose 98+-Oktan- sowie Serien-Historie verlangen.',
                  'Belegten Zahnriemen- samt Wasserpumpenwechsel (alle 6 Jahre / 120.000 km) kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–35.000 km / 1–3 J.', action: 'Jährliches Vollsynthetik-Öl (max. 10 Tkm)', cost: '180–250 €', ifIgnored: 'Hitzestress & Ölalterung', damageCost: '1.500 €+' },
                  { tier: 'yellow', km: '35.000–70.000 km / 3–5 J.', action: 'Zündkerzen, Zündleiste & M32-/Drexler-Öl', cost: '260–390 €', ifIgnored: 'Sperren-Rubbeln / Lagerverschleiß', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '70.000–110.000 km / 5–7 J.', action: 'Zahnriemen-Satz, Pumpe & 330-mm-Brembo-Satz', cost: '1.150–1.750 €', ifIgnored: 'Riemenriss / Bremsfading', damageCost: '3.500–5.000 €' },
                  { tier: 'orange', km: '110.000–150.000 km / 7–10 J.', action: 'Kupplung/ZMS, M32-Lager & Drexler-Check', cost: '1.200–2.100 €', ifIgnored: 'Getriebe-/Sperrenschaden', damageCost: '3.000 €+' },
                  { tier: 'orange', km: '150.000–195.000 km / 10–13 J.', action: 'Koni-FSD-Dämpfer, Querlenker & Schläuche', cost: '800–1.350 €', ifIgnored: 'Schwammiges Heck & Ladedruckverlust', damageCost: '1.800 €+' },
                  { tier: 'red', km: '195.000–250.000+ km / 13–16 J.', action: 'Kompression, Turbolader & Kühler prüfen', cost: '950–1.800 €', ifIgnored: 'Schaden Kolben 4 / Turbo', damageCost: '3.800–5.500 €' }
                ]
              },
              ru: {
                headline: 'Топовый Performance-Paket — берегите B16LER, M32 и Drexler',
                strengths: ['Механический самоблок Drexler и 330-мм Brembo делают его самой острой Corsa в истории.'],
                watchouts: ['Строго АИ-98+ для 4-го поршня и контроль M32; фрикционный Drexler требует LS-масла каждые 40 тыс. км.'],
                beforeYouBuy: [
                  'На тесном развороте проверьте работу Drexler (лёгкие щелчки норма, громкие удары — износ дисков).',
                  'Осмотрите толщину дисков Brembo 330 мм и подтвердите стоковый софт и АИ-98+.',
                  'Убедитесь в замене ремня ГРМ и помпы (раз в 6 лет / 120 000 км).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–35 тыс. км / 1–3 г.', action: 'Ежегодная синтетика (макс. 10 тыс. км) и АИ-98+', cost: '€180–250', ifIgnored: 'Перегрев и старение масла', damageCost: '€1 500+' },
                  { tier: 'yellow', km: '35–70 тыс. км / 3–5 лет', action: 'Свечи, модуль зажигания и LS-масло M32/Drexler', cost: '€260–390', ifIgnored: 'Износ самоблока и подшипников', damageCost: '€1 600+' },
                  { tier: 'orange', km: '70–110 тыс. км / 5–7 лет', action: 'Комплект ремня ГРМ, помпа и диски Brembo 330 мм', cost: '€1 150–1 750', ifIgnored: 'Обрыв ремня / слабые тормоза', damageCost: '€3 500–5 000' },
                  { tier: 'orange', km: '110–150 тыс. км / 7–10 лет', action: 'Сцепление/ДММ, M32 и ревизия фрикционов Drexler', cost: '€1 200–2 100', ifIgnored: 'Поломка КПП / блокировки', damageCost: '€3 000+' },
                  { tier: 'orange', km: '150–195 тыс. км / 10–13 лет', action: 'Амортизаторы Koni FSD, рычаги и патрубки', cost: '€800–1 350', ifIgnored: 'Ухудшение рулёжки и утечки', damageCost: '€1 800+' },
                  { tier: 'red', km: '195–250+ тыс. км / 13–16 лет', action: 'Замер компрессии, турбина и радиатор', cost: '€950–1 800', ifIgnored: 'Поломка 4-го поршня / турбины', damageCost: '€3 800–5 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 6.2, badges: { en: ['M32 + Drexler LSD', 'LS Oil Every 40k'], de: ['M32 + Drexler', 'LS-Öl 40 Tkm'], ru: ['M32 + Drexler', 'Масло LS 40 тыс.'] } },
          buildQualityRust: { score: 7.0, badges: { en: ['Galvanized Shell', 'Check Aero'], de: ['Verzinkter Aufbau', 'Schweller prüfen'], ru: ['Оцинкован', 'Осмотр обвеса'] } },
          electronicsReliability: { score: 7.2, badges: { en: ['Simple Bus', 'Bi-Xenon Check'], de: ['Einfache Elektrik', 'Xenon testen'], ru: ['Простая сеть', 'Тест ксенона'] } },
          rideNoiseComfort: { score: 4.9, badges: { en: ['Firmer FSD 18"', 'Raw & Firm'], de: ['Strafferes FSD', '18"-Räder'], ru: ['Жёсткий FSD', 'Диски 18"'] } },
          interiorQualityFeatures: { score: 7.2, badges: { en: ['Recaro Buckets', 'Sport Cockpit'], de: ['Recaro-Schalen', 'Sport-Cockpit'], ru: ['Ковши Recaro', 'Спорт-салон'] } },
          visibilityManeuverability: { score: 6.8, badges: { en: ['11.2m Turning', '3-Door C-Pillar'], de: ['11,2m Wendekreis', '3-Türer'], ru: ['11,2м разворот', '3 двери'] } },
          safetyProtection: { score: 6.9, badges: { en: ['4★ Euro NCAP', 'Brembo 330 mm'], de: ['4★ Euro NCAP', 'Brembo 330 mm'], ru: ['4★ Euro NCAP', 'Brembo 330 мм'] } },
          passengerSpaceErgonomics: { score: 5.4, badges: { en: ['3-Door Access', 'Thick Recaros'], de: ['3-Türer', 'Dicke Schalen'], ru: ['3 двери', 'Толстые ковши'] } },
          interiorBootSpace: { score: 5.4, badges: { en: ['285L Boot', 'No Spare Well'], de: ['285L Kofferraum', 'Ohne Reserverad'], ru: ['Багажник 285л', 'Без запаски'] } },
          payloadTowing: { score: 2.2, badges: { en: ['0 kg Towing', '0 kg Roof'], de: ['0 kg Anhängelast', '0 kg Dach'], ru: ['Прицеп 0 кг', 'Крыша 0 кг'] } },
          accelerationOvertaking: { score: 8.5, badges: { en: ['6.8s 0–100 km/h', '230 km/h'], de: ['6,8s 0–100 km/h', '230 km/h'], ru: ['6,8с до 100', '230 км/ч'] } },
          midRangeTorquePassing: { score: 6.6, badges: { en: ['280 Nm Overboost', 'LSD Traction'], de: ['280 Nm Overboost', 'Top Traktion'], ru: ['280 Н·м Overboost', 'Зацеп LSD'] } },
          handlingAgility: { score: 9.0, badges: { en: ['Drexler LSD', 'Sharpest Corsa'], de: ['Drexler-Sperre', 'Schärfster Corsa'], ru: ['Drexler LSD', 'Лучшая Corsa'] } },
          brakingPerformance: { score: 9.4, badges: { en: ['330 mm Brembo', '~34.0 m'], de: ['330-mm-Brembo', '~34,0 m'], ru: ['Brembo 330 мм', '~34,0 м'] } },
          efficiencyFuel: { score: 4.6, badges: { en: ['8.4–9.6 L/100km', '98+ RON'], de: ['8,4–9,6 L/100km', '98+ Oktan'], ru: ['8,4–9,6 л/100 км', 'АИ-98+'] } },
          taxInsuranceNorm: { score: 4.9, badges: { en: ['Euro 6', 'High Insurance'], de: ['Euro 6', 'Teure Vers.'], ru: ['Euro 6', 'Дорогая страх.'] } },
          maintenanceRepairCosts: {
            score: 5.6,
            badges: { en: ['Brembo + LSD Oil', 'Belt Kit + M32'], de: ['Brembo + Sperre', 'Riemen + M32'], ru: ['Brembo + LSD', 'Ремень + M32'] },
            repairGuide: {
              routine: [
                { when: { en: '40,000 km / 2 yrs', de: '40.000 km / 2 Jahre', ru: '40 000 км / 2 года' }, action: { en: 'Drexler LSD & M32 LS-rated gear oil change', de: 'Drexler-Sperre & M32 LS-Getriebeöl wechseln', ru: 'Замена LS-масла в МКПП M32 и самоблоке Drexler' }, cost: '€160–€240' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 000 км / 6 лет' }, action: { en: 'Timing belt kit, tensioner & water pump', de: 'Zahnriemen-Satz, Spannrolle & Wasserpumpe', ru: 'Комплект ремня ГРМ, ролики и помпа' }, cost: '€520–€780' }
              ],
              critical: [
                { when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' }, action: { en: 'M32 shaft bearings & Drexler clutch pack', de: 'M32-Getriebelager & Drexler-Lamellen', ru: 'Подшипники M32 и фрикционы Drexler' }, cost: '€1,200–€2,100', risk: { en: 'Bearing / LSD lock failure', de: 'Getriebe-/Sperrenschaden', ru: 'Поломка КПП / блокировки' }, damage: '€3,000+' },
                { when: { en: '50,000–80,000 km', de: '50.000–80.000 km', ru: '50–80 тыс. км' }, action: { en: '330 mm Brembo front rotors + pads', de: '330-mm-Brembo-Scheiben & Sportbeläge', ru: 'Передние диски и колодки Brembo 330 мм' }, cost: '€680–€980', risk: { en: 'Heavy fade under fast stops', de: 'Nachlassende Bremsleistung', ru: 'Перегрев и снижение торможения' }, damage: '€1,200+' }
              ]
            }
          },
          depreciationResale: { score: 8.5, badges: { en: ['Top Collector', 'Drexler Demand'], de: ['Top-Wertanlage', 'Sperre gesucht'], ru: ['Топ-спрос', 'Спрос на Drexler'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Opal Blau Perleffekt', code: 'H02 / G0Y', hex: '#0095d9', glow: 'rgba(0, 149, 217, 0.24)', isDefault: true },
    { name: 'Schneeweiß / Arktis Weiß', code: 'GAZ', hex: '#f2f4f7', glow: 'rgba(242, 244, 247, 0.16)' },
    { name: 'Onyx Schwarz Metallic', code: 'GB9', hex: '#181b20', glow: 'rgba(65, 76, 92, 0.18)' },
    { name: 'Lava Rot / Magma Rot', code: 'GG2', hex: '#c41e2a', glow: 'rgba(196, 30, 42, 0.22)' },
    { name: 'Mandarina Orange', code: 'G7R', hex: '#e0671f', glow: 'rgba(224, 103, 31, 0.22)' },
    { name: 'Apfelgrün', code: 'G7Q', hex: '#7bb530', glow: 'rgba(123, 181, 48, 0.2)' },
    { name: 'Platin Anthrazit', code: 'GWH', hex: '#555b62', glow: 'rgba(85, 91, 98, 0.18)' }
  ],
  engineDates: {
    '1.6-turbo-opc-207': '04/2015–05/2018',
    '1.6-turbo-opc-pp-207': '04/2015–05/2018'
  },
  inDepth: {
    defaultEngineId: '1.6-turbo-opc-207',
    defaultGroupKey: 'opc-base',
    verdict: {
      en: 'The Opel Corsa E OPC (2015–2018) is one of the last true **analogue German pocket rockets**: a playful Nürburgring-tuned chassis, hugging **Recaro buckets**, and a loud twin-exit **Remus exhaust**. Tick the **Performance-Paket** box and you gain a **mechanical Drexler LSD**, **330 mm Brembo 4-piston brakes**, and firmer Koni FSD dampers that completely transform corner exits.\n\nIts 1.6L B16LER turbo delivers eager 207 HP pace, but **piston #4 strictly demands 98+ RON fuel**, clean 10,000 km oil changes, and on-time timing belt service. Listen carefully for **M32 Gen2 gearbox bearing whine** and favor unmodified, collector-kept examples.',
      de: 'Der Opel Corsa E OPC (2015–2018) ist einer der letzten echten **analogen Kompaktsportler**: Nordschleifen-abgestimmtes Fahrwerk, tiefe **Recaro-Schalensitze** und eine kernige **Remus-Anlage**. Mit dem **Performance-Paket** kommen **mechanische Drexler-Sperre**, **330-mm-Brembo-4-Kolben** und straffere Koni-FSD-Dämpfer hinzu — ein riesiger Sprung am Kurvenausgang.\n\nDer 1.6L-B16LER-Turbo liefert giftige 207 PS, verlangt aber **zwingend 98+ Oktan** (Kolben Nr. 4), kurze 10.000-km-Ölwechsel und pünktlichen Zahnriemenservice. Vor dem Kauf **M32-Gen2-Getriebelager** genau abhören und unverbastelte Exemplare bevorzugen.',
      ru: 'Opel Corsa E OPC (2015–2018) — один из последних честных **аналоговых хот-хэтчей**: настройка на Нюрбургринге, глубокие **ковши Recaro** и сочный выхлоп **Remus**. Опциональный **Performance-Paket** добавляет **механический самоблок Drexler**, тормоза **Brembo 330 мм** и жёстче настроенные Koni FSD.\n\nМотор 1.6 B16LER дарит азартные 207 л.с., но **4-й поршень требует строго АИ-98+**, замены масла каждые 10 тыс. км и своевременной замены ремня ГРМ. Перед покупкой слушайте **подшипники МКПП M32** и ищите стоковый экземпляр.'
    },
    engineCosts: {
      '1.6-turbo-opc-207': { group: 'opc-base', avgFuelL100: 8.8, fuelPrice: 1.88, tax: 178, ins: 940, service: 470 },
      '1.6-turbo-opc-pp-207': { group: 'opc-pp', avgFuelL100: 9.0, fuelPrice: 1.88, tax: 178, ins: 980, service: 560 }
    },
    groups: {
      'opc-base': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Check Brakes/M32', note: 'Solid galvanized body; inspect gearbox & front brakes.' },
            { source: 'Collector Market', value: 'Rising Interest', note: 'Final petrol Corsa OPC keeps demand strong across Germany.' },
            { source: 'Owner Survey', value: '89% Passion Score', note: 'Loved for Recaros, Remus exhaust & nimble B-road fun.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Bremse/M32 prüfen', note: 'Solide Karosserie; Getriebelager & Bremsen gezielt checken.' },
            { source: 'Sammlermarkt', value: 'Steigendes Interesse', note: 'Letzter Benzin-Corsa-OPC bleibt deutschlandweit sehr gefragt.' },
            { source: 'Käufer-Feedback', value: '89 % Fahrspaß-Wert', note: 'Gefiert für Recaro-Sitze, Remus-Klang und Agilität.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Тормоза и M32', note: 'Крепкий кузов; внимательно проверяйте КПП и тормоза.' },
            { source: 'Рынок коллекций', value: 'Растёт интерес', note: 'Последний бензиновый Corsa OPC уверенно держит цену.' },
            { source: 'Опрос владельцев', value: '89% эмоций', note: 'Обожают за Recaro, выхлоп Remus и задорный характер.' }
          ]
        },
        extendedChecks: {
          en: ['Verify stock ECU map & 98+ RON usage.', 'Listen carefully in 5th & 6th gear for M32 whine.', 'Confirm timing belt kit & water pump invoice (<6 yrs).'],
          de: ['Serien-Software & 98+-Oktan-Historie prüfen.', 'Im 5. & 6. Gang genau auf M32-Pfeifen achten.', 'Rechnung für Zahnriemen & Wasserpumpe (<6 J.) verlangen.'],
          ru: ['Проверьте стоковый софт и заправку АИ-98+.', 'Послушайте гул M32 на 5-й и 6-й передаче.', 'Проверьте документы о замене ремня ГРМ и помпы (<6 лет).']
        },
        savingsNote: {
          en: 'Standard OPC saves on Brembo rotor replacements and 18" tyres compared to the Performance-Paket.',
          de: 'Der Basis-OPC spart bei Brembo-Scheiben und 18-Zoll-Reifen spürbar gegenüber dem Performance-Paket.',
          ru: 'Базовый OPC дешевле в обслуживании тормозов и шин, чем версия с Performance-Paket.'
        },
        market: {
          supplyDemand: { en: 'Small German supply; unmodified examples sell fast.', de: 'Kleines Angebot; unverbastelte Autos sind schnell vergriffen.', ru: 'Небольшой выбор; стоковые экземпляры быстро находят покупателя.' },
          sweetSpot: { en: '2016–2018 OPC with IntelliLink R4.0 (<90k km, €12,500–€15,200).', de: '2016–2018 OPC mit IntelliLink R4.0 (<90 Tkm, 12.500–15.200 €).', ru: '2016–2018 OPC с IntelliLink R4.0 (<90 тыс. км, €12 500–15 200).' },
          outlook3to5yr: { en: 'Strong floor (€11,500–€14,000) as last combustion OPC.', de: 'Stabiler Restwert (11.500–14.000 €) als letzter Verbrenner-OPC.', ru: 'Сильная остаточная цена (€11 500–14 000) как последний бензиновый OPC.' }
        },
        watchoutExtra: {
          en: ['Inspect driver Recaro outer bolster wear and front bumper splitter scrapes.'],
          de: ['Linke Recaro-Seitenwange und Frontsplitter auf Verschleiß/Aufsetzer prüfen.'],
          ru: ['Осмотрите левую боковину кресла Recaro и переднюю губу бампера.']
        }
      },
      'opc-pp': {
        stats: {
          en: [
            { source: 'Driving Dynamics', value: 'Segment Benchmark', note: 'Drexler LSD + 330 mm Brembo deliver huge B-road grip.' },
            { source: 'Collector Market', value: 'High Demand', note: 'Performance-Paket commands a €2.5k–€3.5k premium.' },
            { source: 'Owner Survey', value: '93% Passion Score', note: 'Considered the definitive version of the Corsa E OPC.' }
          ],
          de: [
            { source: 'Fahrdynamik', value: 'Klassenmaßstab', note: 'Drexler-Sperre + 330-mm-Brembo bieten enorme Kurventraktion.' },
            { source: 'Sammlermarkt', value: 'Hohe Nachfrage', note: 'Performance-Paket bringt ca. 2.500–3.500 € Aufpreis.' },
            { source: 'Käufer-Feedback', value: '93 % Fahrspaß-Wert', note: 'Gilt als die beste jemals gebaute Corsa-OPC-Version.' }
          ],
          ru: [
            { source: 'Динамика', value: 'Эталон класса', note: 'Drexler + 330-мм Brembo дают феноменальный зацеп.' },
            { source: 'Рынок коллекций', value: 'Высокий спрос', note: 'Performance-Paket ценится на €2 500–3 500 дороже базы.' },
            { source: 'Опрос владельцев', value: '93% эмоций', note: 'Считается лучшей заводской версией Corsa OPC.' }
          ]
        },
        extendedChecks: {
          en: ['Test tight parking turns for healthy Drexler LSD behavior.', 'Measure 330 mm Brembo rotor thickness & check caliper pistons.', 'Verify LS-rated gearbox oil change history.'],
          de: ['Engen Wendekreis auf gesundes Drexler-Sperrverhalten testen.', '330-mm-Brembo-Scheibendicke und Sättel prüfen.', 'Nachweis über LS-Getriebeölwechsel prüfen.'],
          ru: ['Проверьте работу Drexler на тесном развороте.', 'Замерьте толщину дисков Brembo 330 мм.', 'Уточните историю замены LS-масла в КПП.']
        },
        savingsNote: {
          en: 'Higher consumable bills for Brembo discs and 18" UHP tyres are offset by much stronger future resale value.',
          de: 'Höhere Kosten für Brembo-Scheiben und 18"-Reifen werden durch den stärkeren Werterhalt aufgefangen.',
          ru: 'Более дорогие тормоза Brembo и шины 18" компенсируются высокой остаточной ценой.'
        },
        market: {
          supplyDemand: { en: 'Very scarce clean stock cars; Opal Blue H02 is the collector grail.', de: 'Sehr selten im Originalzustand; Opal Blau (H02) ist der Favorit.', ru: 'Очень редкие в стоке; цвет Opal Blau H02 ценится выше всего.' },
          sweetSpot: { en: '2016–2018 OPC Performance-Paket in Opal Blue (<85k km, €15,500–€18,800).', de: '2016–2018 OPC Performance-Paket in Opal Blau (<85 Tkm, 15.500–18.800 €).', ru: '2016–2018 OPC Performance-Paket в Opal Blau (<85 тыс. км, €15 500–18 800).' },
          outlook3to5yr: { en: 'Appreciation potential for low-mileage unmodified PP cars (€15,000–€19,000).', de: 'Wertsteigerungspotenzial für unverbastelte PP-Wagen (15.000–19.000 €).', ru: 'Потенциал роста цены для стоковых экземпляров с малым пробегом (€15 000–19 000).' }
        },
        watchoutExtra: {
          en: ['Never mix regular GL-4 oil into a Drexler-equipped M32 gearbox.'],
          de: ['In ein M32 mit Drexler-Sperre niemals normales Öl ohne LS-Zusatz einfüllen.'],
          ru: ['В коробку M32 с самоблоком Drexler заливается только специальное LS-масло.']
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE OPC Lineup', de: 'EU / DE OPC-Varianten', ru: 'Версии Opel Corsa E OPC' },
      sectionHint: { en: 'Performance-Paket transforms traction, braking, and collector demand', de: 'Das Performance-Paket verändert Traktion, Bremse und Werterhalt deutlich', ru: 'Performance-Paket кардинально меняет зацеп, тормоза и ликвидность' },
      faceliftTitle: { en: 'Model-Year Updates (MY2016 IntelliLink R4.0)', de: 'Modelljahr-Updates (MJ 2016 IntelliLink R4.0)', ru: 'Обновления (2016 IntelliLink R4.0)' },
      faceliftKicker: { en: 'MY Updates', de: 'MJ-Updates', ru: 'Обновления' },
      trims: [
        {
          id: 'opc-standard',
          tierClass: 'tier-5',
          tier: { en: 'Base OPC', de: 'OPC Serie', ru: 'База OPC' },
          name: { en: 'OPC Standard', de: 'OPC Serie', ru: 'OPC Serie' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: false,
          summary: { en: '207 HP, Recaro buckets, Remus exhaust, Koni FSD, 308 mm brakes & 17" wheels.', de: '207 PS, Recaro-Sitze, Remus-Anlage, Koni FSD, 308-mm-Bremse & 17"-Räder.', ru: '207 л.с., Recaro, выхлоп Remus, Koni FSD, тормоза 308 мм и диски 17".' },
          highlights: { en: ['Recaro Buckets Std.', 'Remus Dual Exhaust', 'Koni FSD Dampers'], de: ['Recaro-Sitze Serie', 'Remus-Duplex', 'Koni-FSD-Fahrwerk'], ru: ['Ковши Recaro', 'Выхлоп Remus', 'Подвеска Koni FSD'] }
        },
        {
          id: 'opc-performance-paket',
          tierClass: 'tier-8',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'OPC Performance-Paket', de: 'OPC Performance-Paket', ru: 'OPC Performance-Paket' },
          delta: { en: '+€2,500 – €3,500', de: '+2.500 – 3.500 €', ru: '+€2 500 – €3 500' },
          isSweetSpot: true,
          summary: { en: 'Drexler mechanical LSD, 330 mm Brembo 4-pots, firmer Koni FSD & 18" forged-look alloys.', de: 'Drexler-Sperre, 330-mm-Brembo-4-Kolben, strafferes Koni-FSD & 18"-Bi-Color-Alus.', ru: 'Самоблок Drexler, Brembo 330 мм, жёстче Koni FSD и диски 18".' },
          highlights: { en: ['Drexler Mechanical LSD', '330 mm Brembo 4-Pot', '18" Bi-Color Alloys'], de: ['Drexler-Sperre', '330-mm-Brembo-4-Kolben', '18"-Bi-Color-Räder'], ru: ['Самоблок Drexler', 'Brembo 330 мм', 'Диски 18"'] }
        },
        {
          id: 'opc-leather-tech',
          tierClass: 'tier-9',
          tier: { en: 'Loaded Spec', de: 'Vollausstattung', ru: 'Максимум' },
          name: { en: 'OPC PP + Leder-Recaro & R4.0', de: 'OPC PP + Leder-Recaro & R4.0', ru: 'OPC PP + Кожа Recaro & R4.0' },
          delta: { en: '+€3,200 – €4,400', de: '+3.200 – 4.400 €', ru: '+€3 200 – €4 400' },
          isSweetSpot: false,
          summary: { en: 'Adds full leather Recaro seats, heated steering wheel, IntelliLink R4.0 & camera.', de: 'Ergänzt Vollleder-Recaros, Lenkradheizung, IntelliLink R4.0 & Rückfahrkamera.', ru: 'Кожаные Recaro, подогрев руля, IntelliLink R4.0 и камера.' },
          highlights: { en: ['Full Leather Recaro', 'IntelliLink R4.0', 'Reversing Camera'], de: ['Vollleder-Recaro', 'IntelliLink R4.0', 'Rückfahrkamera'], ru: ['Кожаные Recaro', 'IntelliLink R4.0', 'Камера'] }
        }
      ],
      matrix: [
        { feature: { en: 'Recaro Sport Buckets', de: 'Recaro-Schalensitze', ru: 'Ковши Recaro' }, vals: ['std', 'std', 'std'] },
        { feature: { en: 'Remus Dual-Exit Exhaust', de: 'Remus-Duplex-Anlage', ru: 'Выхлоп Remus' }, vals: ['std', 'std', 'std'] },
        { feature: { en: 'Bi-Xenon Headlights', de: 'Bi-Xenon-Scheinwerfer', ru: 'Биксеноновые фары' }, vals: ['std', 'std', 'std'] },
        { feature: { en: 'Drexler Mechanical LSD', de: 'Drexler-Sperrdifferenzial', ru: 'Самоблок Drexler' }, vals: ['no', 'std', 'std'] },
        { feature: { en: '330 mm Brembo 4-Pot Brakes', de: '330-mm-Brembo-4-Kolben', ru: 'Тормоза Brembo 330 мм' }, vals: ['no', 'std', 'std'] },
        { feature: { en: '18" Bi-Color Alloy Wheels', de: '18"-Bi-Color-Alufelgen', ru: 'Диски 18" Bi-Color' }, vals: ['opt', 'std', 'std'] },
        { feature: { en: 'IntelliLink R4.0 (CarPlay)', de: 'IntelliLink R4.0 (CarPlay)', ru: 'IntelliLink R4.0 (CarPlay)' }, vals: ['opt', 'opt', 'std'] },
        { feature: { en: 'Full Leather Recaro Seats', de: 'Vollleder-Recaro-Sitze', ru: 'Кожаные Recaro' }, vals: ['opt', 'opt', 'std'] }
      ],
      interiorNotes: {
        en: ['Flat-bottom OPC steering wheel, OPC-branded gearknob, alloy pedals, and hugging Recaro buckets set the cockpit apart instantly.'],
        de: ['Abgeflachtes OPC-Lenkrad, OPC-Schaltknauf, Alupedale und tiefe Recaro-Schalen sorgen für echtes Sportwagen-Flair.'],
        ru: ['Скошенный руль OPC, алюминиевые педали и глубокие ковши Recaro сразу задают спортивное настроение.']
      },
      cabinByPowertrain: {
        petrol: {
          en: 'Warm twin-exit Remus exhaust bark fills the cabin under throttle, with crisp short-throw 6-speed shifts.',
          de: 'Kerniger Remus-Sound begleitet jede Gasannahme, kombiniert mit kurzen Schaltwegen der 6-Gang-Box.',
          ru: 'Сочный бас выхлопа Remus сопровождает разгон в паре с коротким ходом 6-ст. механики.'
        }
      },
      faceliftUpgrades: {
        en: ['MY2016 upgraded the touchscreen to IntelliLink R4.0 adding Apple CarPlay & Android Auto with far smoother response.'],
        de: ['Ab Modelljahr 2016 brachte das IntelliLink R4.0 Apple CarPlay, Android Auto und deutlich flottere Bedienung.'],
        ru: ['В 2016 модельном году появился экран IntelliLink R4.0 с CarPlay, Android Auto и быстрым откликом.']
      }
    }
  }
});
