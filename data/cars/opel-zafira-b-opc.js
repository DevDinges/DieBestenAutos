// AutoDuel Vehicle Data — Opel Zafira B OPC (2005–2010)
// Flagship 240 HP 7-seat performance MPV on GM Delta platform (Z20LEH turbo, IDSPlus2, Recaro).
registerAutoDuelVehicle({
  roster: {
    id: 'opel-zafira-b-opc',
    number: '54',
    carType: 'mpv',
    gridOrder: 54,
    gridLabel: 'Opel Zafira OPC (B)',
    yearMake: '2005-2010 OPEL',
    shortTitle: 'ZAFIRA OPC (B)',
    fullName: '2005-2010 Opel Zafira B OPC',
    rarityClass: 'rarity-epic',
    rarityLabel: { en: 'PERFORMANCE MPV', de: 'POWER-VAN', ru: 'СПОРТ-МИНИВЭН' },
    drivetrain: 'FWD',
    image: 'assets/opel-zafira-b-opc.webp',
    defaultEngineId: '2.0-turbo-opc-240',
    mirroredAngles: null,
    productionSite: {
      country: 'DE',
      en: 'Germany (Bochum / Rüsselsheim OPC)',
      de: 'Deutschland (Bochum / Rüsselsheim OPC)',
      ru: 'Германия (Бохум / Рюссельсхайм OPC)'
    },

    sharedSpecs: {
      rustProtection: '@rustGood',
      suspensionWear: '@suspSport',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: {
        en: 'IDSPlus2 Adaptive Sport Dampers (-15 mm)',
        de: 'IDSPlus2 Adaptive Sportdämpfer (-15 mm)',
        ru: 'Адаптивная спортподвеска IDSPlus2 (-15 мм)'
      },
      highwayNoise: {
        en: '~72 dB · Sport Exhaust & Tall-Body Wind',
        de: '~72 dB · Sportauspuff & Van-Windgeräusch',
        ru: '~72 дБ · Спорт-выхлоп и шум высокого кузова'
      },
      cabinMaterials: {
        en: 'Recaro Sport Seats · Flat-Bottom OPC Wheel',
        de: 'Recaro-Sportsitze · OPC-Sportlenkrad',
        ru: 'Спорткресла Recaro · Руль OPC'
      },
      controls: '@physButtons',
      turningCircle: '11.4 m',
      visibility: {
        en: 'High Seating · Wide A-Pillar Split Glass',
        de: 'Hohe Sitzposition · Geteilte A-Säule',
        ru: 'Высокая посадка · Двойные передние стойки'
      },
      euroNcap: '★★★★★ (2005)',
      safetyTech: {
        en: '✓ ESP Plus (Sport) · ✓ 6 Airbags · Opt. Bi-Xenon AFL',
        de: '✓ ESP Plus (Sport) · ✓ 6 Airbags · Opt. Bi-Xenon AFL',
        ru: '✓ ESP Plus (Sport) · ✓ 6 подушек · Опц. би-ксенон AFL'
      },
      rearRoom: {
        en: 'Sliding 2nd-Row Bench · Standard 7 Seats (Flex7)',
        de: 'Verschiebbare 2. Reihe · 7 Sitze Serie (Flex7)',
        ru: 'Сдвижной 2-й ряд · 7 мест в базе (Flex7)'
      },
      isofixEntry: {
        en: '✓ 2× ISOFIX (2nd Row) · Wide Upright Doors',
        de: '✓ 2× ISOFIX (2. Reihe) · Große Türöffnungen',
        ru: '✓ 2× ISOFIX (2-й ряд) · Широкие проёмы'
      },
      bootVolume: '645 L / 1,820 L',
      seatUtility: {
        en: 'Flex7 Fold-Flat 7-Seat System (140 L 7-Seat / 645 L 5-Seat / 1,820 L Max)',
        de: 'Flex7-Sitzsystem (140 L 7-Sitzer / 645 L 5-Sitzer / 1.820 L max.)',
        ru: 'Система Flex7 (140 л с 7 местами / 645 л / 1 820 л макс.)'
      },
      payloadRoof: '515 kg · 75 kg Roof',
      driveline: 'FWD · Open Diff',
      chassisFeel: {
        en: 'Remarkably Composed for a 7-Seat MPV',
        de: 'Erstaunlich straff & agil für einen 7-Sitzer',
        ru: 'Удивительно собранный для 7-местного вэна'
      },
      tractionDiff: {
        en: 'FWD · Open Diff (Torque Steer on Wet)',
        de: 'FWD · Offenes Diff (Antriebseinflüsse bei Nässe)',
        ru: 'FWD · Свободный дифф. (снос и рывки на мокром)'
      },
      braking1000: '~35.8 m',
      brakeSetup: '@discsPerf',
      valueRetention: '@retHigh',
      resaleDemand: '@demNiche'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'GM/Fiat M32 6-Speed Manual (3-Shaft)', de: 'GM/Fiat M32 6-Gang-Schaltgetriebe (3-Wellen)', ru: 'МКПП GM/Fiat M32 (6 ступеней, 3 вала)' } },
            { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärtsgänge + Rückwärtsgang', ru: '6 передач вперёд + задняя' } },
            { k: 'fluidService', v: { en: '2.4–2.6 L Overfill Spec (75W-85 · every 50k km)', de: '2,4–2,6 L Überfüllung (75W-85 · alle 50 Tkm)', ru: '2,4–2,6 л масла 75W-85 (раз в 50 тыс. км)' } }
          ],
          note: {
            en: 'M32 shaft bearings wear fast under 320 Nm OPC torque — listen for 5th/6th whine and check lever movement.',
            de: 'M32-Lager verschleißen unter 320 Nm OPC-Drehmoment rasch — auf Heulen im 5./6. Gang und Hebelspiel achten.',
            ru: 'Подшипники M32 быстро изнашиваются под тягой 320 Н·м — слушайте 5-ю и 6-ю передачи и следите за рычагом.'
          }
        },
        clutchDmf: '@clutchDmf',
        driveline: '@driveFwd'
      },
      buildQualityRust: {
        rustProtection: '@rustGalvanized12y',
        suspensionWear: {
          specs: [
            { k: 'frontAxle', v: { en: 'MacPherson Strut · IDSPlus2 Electronic Damper', de: 'MacPherson-Federbein · IDSPlus2-Dämpfer', ru: 'Стойки McPherson · Адапт. амортизаторы IDSPlus2' } },
            { k: 'rearAxle', v: { en: 'Reinforced Torsion-Beam (-15 mm Lowered)', de: 'Verstärkte Verbundlenker-HA (-15 mm tiefer)', ru: 'Усиленная балка сзади (-15 мм занижение)' } },
            { k: 'wearComplexity', v: { en: 'High (Costly Electronic IDSPlus2 Dampers)', de: 'Hoch (Teure elektronische IDSPlus2-Dämpfer)', ru: 'Высокая (дорогие датчики и стойки IDSPlus2)' } }
          ],
          note: {
            en: 'Standard IDSPlus2 adaptive dampers sharpen handling nicely, but original replacements run €320–€500 per corner.',
            de: 'IDSPlus2-Dämpfer sorgen für starkes Kurvenverhalten, kosten als Ersatz aber 320–500 € pro Stück.',
            ru: 'Адаптивные амортизаторы IDSPlus2 отлично держат дорогу, но стоят €320–500 за штуку.'
          }
        }
      },
      electronicsReliability: {
        starterAlternator: '@starterStandard12v',
        electronicsRisk: {
          specs: [
            { k: 'elecArch', v: { en: 'GM CAN-Bus · CIM Module + IDSPlus2 CDC ECU', de: 'GM CAN-Bus · CIM-Modul + IDSPlus2-Steuergerät', ru: 'Шина GM CAN · Модуль CIM + блок IDSPlus2' } },
            { k: 'powerSteering', v: { en: 'Electro-Hydraulic Power Steering (EHPS)', de: 'Elektrohydraulische Servolenkung (EHPS)', ru: 'Электрогидроусилитель руля (EHPS)' } },
            { k: 'highRiskModules', v: { en: 'CIM Module, IDSPlus2 Wiring, Rear Door Loom', de: 'CIM-Modul, IDSPlus2-Kabel, Fondtür-Kabelbaum', ru: 'Модуль CIM, проводка IDSPlus2 и задних дверей' } }
          ],
          note: {
            en: 'Verify Sport button activation, IDS+ warning light self-test, horn operation with headlights on, and rear windows.',
            de: 'Sport-Taste, IDS+-Kontrollleuchte, Hupe bei Licht und beide hinteren Fensterheber testen.',
            ru: 'Проверьте кнопку Sport, лампу IDS+, сигнал при включённых фарах и задние стеклоподъёмники.'
          }
        }
      },
      rideNoiseComfort: {
        rideTuning: {
          specs: [{ k: 'damperSetup', v: { en: 'IDSPlus2 Adaptive Sport (-15 mm · Sport Mode)', de: 'IDSPlus2 Adaptiv-Sport (-15 mm · Sport-Modus)', ru: 'IDSPlus2 адаптивная спорт (-15 мм · режим Sport)' } }],
          note: {
            en: 'Firm but liveable on 18" wheels; optional 19" Y-spoke alloys transmit sharp urban bumps firmly.',
            de: 'Straff, aber mit 18"-Rädern alltagstauglich; optionale 19"-Felgen geben Querfugen deutlich spürbar weiter.',
            ru: 'Жёстко, но терпимо на 18" дисках; опциональные 19" заметно передают стыки в салон.'
          }
        },
        highwayNoise: {
          specs: [{ k: 'cabinNoise130', v: { en: '~72 dB(A) at 130 km/h', de: '~72 dB(A) bei 130 km/h', ru: '~72 дБ(А) при 130 км/ч' } }],
          note: {
            en: 'Deep twin-exhaust burble and upright MPV wind noise keep high-speed trips engaging rather than whisper-quiet.',
            de: 'Satter Doppelauspuff-Klang und hohe Van-Karosserie sind bei Reisetempo gut hörbar.',
            ru: 'Басистый двойной выхлоп и высокий кузов заметны на скоростях выше 120 км/ч.'
          }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [{ k: 'dashTrim', v: { en: 'Recaro Sport Front Seats · OPC Blue/Silver Accents', de: 'Recaro-Sportsitze vorn · OPC-Blau-/Silber-Dekor', ru: 'Спорткресла Recaro · Вставки OPC' } }],
          note: {
            en: 'Supportive Recaro side bolsters wear on entry edges over 120k km; check heated seat pads and bolster foam.',
            de: 'Recaro-Sitzwangen nutzen sich ab ca. 120 Tkm am Einstieg ab; Sitzheizung und Polster prüfen.',
            ru: 'Боковые валики Recaro протираются со стороны посадки к 120 тыс. км; проверьте подогрев.'
          }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [
            { k: 'turningDiam', v: '11.4 m' },
            { k: 'bodyDimensions', v: '4,467 × 1,801 mm' }
          ],
          note: {
            en: 'Wide 18"/19" tyres increase turning circle slightly versus standard Zafira B.',
            de: 'Breitere 18"/19"-Bereifung vergrößert den Wendekreis leicht gegenüber dem Basis-Zafira.',
            ru: 'Широкие шины 18"/19" немного увеличивают радиус разворота по сравнению с обычной Zafira.'
          }
        },
        visibility: {
          specs: [{ k: 'sightlines', v: { en: 'Elevated View · Split Front A-Pillars', de: 'Erhöhte Sitzposition · Geteilte A-Säulen', ru: 'Высокая посадка · Двойные стойки спереди' } }],
          note: {
            en: 'Commanding forward view; deep OPC bumpers need care over tall curbs and ramps.',
            de: 'Gute Übersicht nach vorn; die tiefe OPC-Frontschürze erfordert Vorsicht an Bordsteinen.',
            ru: 'Отличный обзор вперёд, но низкий бампер OPC требует осторожности у бордюров.'
          }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            { k: 'ncapOverall', v: '★★★★★ (2005)' },
            { k: 'airbagsCount', v: { en: '6 Airbags (Front / Side / Curtain)', de: '6 Airbags (Front / Seite / Kopf)', ru: '6 подушек (фронт. / бок. / шторки)' } }
          ],
          note: {
            en: 'Strong 2005 structural safety enhanced by large 321 mm front OPC brakes and ESP Plus.',
            de: 'Starkes 2005er-Crashtest-Ergebnis, ergänzt durch große 321-mm-Bremsen und ESP Plus.',
            ru: 'Высокий рейтинг краш-теста 2005 года, усиленный крупными 321 мм тормозами и ESP Plus.'
          }
        },
        safetyTech: {
          specs: [{ k: 'activeAssists', v: { en: '✓ ESP Plus (Deactivatable) · Opt. AFL Bi-Xenon', de: '✓ ESP Plus (abschaltbar) · Opt. Bi-Xenon AFL', ru: '✓ ESP Plus (отключаемая) · Опц. AFL' } }],
          note: {
            en: 'No modern radar lane-keep or AEB assists; cornering Bi-Xenon AFL headlamps are a prized option.',
            de: 'Keine modernen Radar-Assistenten; mitlenkendes Bi-Xenon AFL ist ein beliebtes Extra.',
            ru: 'Современных радарных ассистентов нет; поворотный би-ксенон AFL — ценная опция.'
          }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [{ k: 'wheelbase', v: '2,703 mm' }],
          note: {
            en: 'Uncompromised 7-seat family accommodation behind the front Recaro sport seats.',
            de: 'Unverändert vollwertiger 7-Sitzer-Raum hinter den vorderen Recaro-Sportsitzen.',
            ru: 'Полноценные 7 мест сохранены без потерь даже с передними креслами Recaro.'
          }
        },
        isofixEntry: {
          specs: [{ k: 'isofixAccess', v: { en: '✓ 2× ISOFIX (Outer 2nd Row) · High Door Entry', de: '✓ 2× ISOFIX (2. Reihe außen) · Hoher Einstieg', ru: '✓ 2× ISOFIX (2-й ряд) · Высокая удобная посадка' } }],
          note: {
            en: 'Rare 240 HP enthusiast machine that genuinely handles two ISOFIX child seats and a stroller.',
            de: 'Seltener 240-PS-Sportler, der zwei Kindersitze und einen Kinderwagen mühelos schluckt.',
            ru: 'Редкий 240-сильный спорткар для семьи с двумя детскими креслами и коляской.'
          }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [{ k: 'bootUpDown', v: '645 L / 1,820 L (140 L w/ 7 Seats)' }],
          note: {
            en: 'Exact same cavernous square load bay as the standard Zafira B.',
            de: 'Identisch großer, ebener Kofferraum wie beim Serien-Zafira B.',
            ru: 'Полностью идентичный огромный багажник, как у стандартной Zafira B.'
          }
        },
        seatUtility: {
          specs: [{ k: 'foldingMech', v: { en: 'Flex7 System (Fold-Flat 3rd Row + Sliding 2nd Row)', de: 'Flex7-System (versenkbare 3. Reihe + verschiebbare 2. Reihe)', ru: 'Flex7 (складной 3-й ряд в пол + сдвижной 2-й ряд)' } }],
          note: {
            en: 'Third row folds completely flat under the floor in seconds.',
            de: 'Die dritte Sitzreihe verschwindet sekundenschnell komplett im Fahrzeugboden.',
            ru: 'Третий ряд полностью убирается в ровный пол за считанные секунды.'
          }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [
            { k: 'maxPayload', v: '515 kg' },
            { k: 'roofLoad', v: '75 kg' }
          ],
          note: {
            en: 'Good passenger payload and roof-box rating, though no trailer towing is factory-approved.',
            de: 'Gute Zuladung und Dachlast, jedoch keine werkseitige Anhängelast-Freigabe.',
            ru: 'Хорошая грузоподъёмность и нагрузка на крышу, но буксировка прицепа не допускается.'
          }
        },
        towingBraked: {
          specs: [{ k: 'towingCap', v: '0 kg' }],
          note: {
            en: 'OPC rear bumper diffuser and twin-exit exhaust packaging leave zero approved towing capacity.',
            de: 'OPC-Heckschürze und Doppelauspuff lassen ab Werk null kg Anhängelast zu.',
            ru: 'Компоновка заднего бампера и двойного выхлопа OPC исключает буксировку прицепа.'
          }
        }
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [{ k: 'kerbWeight', v: '1,665 kg' }],
          note: {
            en: 'Impressive cornering stability for a tall 7-seater thanks to IDSPlus2 dampers and lowered springs.',
            de: 'Beeindruckend stabil in schnellen Kurven für einen hohen 7-Sitzer dank IDSPlus2.',
            ru: 'Отличная устойчивость для высокого минивэна благодаря IDSPlus2 и заниженной подвеске.'
          }
        },
        tractionDiff: '@tractionFwdOpen'
      },
      brakingPerformance: { braking1000: '@brakingDistDynamic', brakeSetup: { specs: [{ k: 'discHardware', v: { en: '321 mm Ventilated Front / 278 mm Rear (Blue OPC)', de: '321 mm innenbelüftet vorn / 278 mm hinten (OPC-Blau)', ru: '321 мм вент. спереди / 278 мм сзади (синие OPC)' } }], note: { en: 'Strong initial bite and good heat reserve; blue OPC calipers are an iconic signature.', de: 'Starker Biss und gute Standfestigkeit; die blauen OPC-Sättel sind Markenzeichen.', ru: 'Уверенное замедление; фирменные синие суппорты OPC — визитная карточка.' } } },
      efficiencyFuel: { realWorldFuel: '@fuelDynamic', tankRange: '@tankDynamic' },
      taxInsuranceNorm: { euroNorm: '@euroDynamic', taxInsurance: '@taxInsDynamic' },
      maintenanceRepairCosts: { timingDrive: '@timingDynamic', serviceWear: '@serviceDynamic' },
      depreciationResale: { valueRetention: '@retentionDynamic', resaleDemand: '@demandDynamic' }
    },

    sharedBuyerFit: {
      cards: {
        opcCultSevenSeat: {
          en: 'You want a cult-classic 240 HP 7-seater: Unmistakable Ardenblau styling, Recaro seats, and full Flex7 practicality.',
          de: 'Du willst einen Kult-7-Sitzer mit 240 PS: Ikonische Ardenblau-Optik, Recaros und volle Flex7-Variabilität.',
          ru: 'Тебе нужен культовый 7-местный спорт-вэн: Знаменитый Ardenblau, кресла Recaro и практичность Flex7.'
        },
        opcForgedHeadroom: {
          en: 'You value strong engine internals: Z20LEH ships with forged Mahle pistons, oil cooling jets, and a K04 turbo.',
          de: 'Du schätzt robuste Motor-Innereien: Der Z20LEH bringt geschmiedete Mahle-Kolben und K04-Turbo ab Werk.',
          ru: 'Ты ценишь крепкое железо: Мотор Z20LEH с завода оснащён коваными поршнями Mahle и турбиной K04.'
        },
        opcCollectorFloor: {
          en: 'You appreciate strong enthusiast resale: Clean, unmodified Ardenblau cars hold steady modern-classic value.',
          de: 'Du suchst stabilen Liebhaber-Werterhalt: Originale Ardenblau-Exemplare entwickeln sich zum gesuchten Klassiker.',
          ru: 'Тебе важна ликвидность: Оригинальные машины в Ardenblau уверенно держат цену как редкая классика.'
        },
        opcRunningCosts: {
          en: 'You need low running costs: 10.2–11.8 L/100km of 98 RON fuel, 18"/19" tyres, and pricier IDSPlus2 dampers add up.',
          de: 'Du willst günstige Unterhaltskosten: 10,2–11,8 L/100km Super Plus, 18"/19"-Reifen und IDS+-Dämpfer sind teuer.',
          ru: 'Тебе нужен бюджетный расход: 10,2–11,8 л/100 км АИ-98, шины 18"/19" и стойки IDSPlus2 стоят дорого.'
        },
        opcM32AndNoTow: {
          en: 'You need trailer towing or effortless low-risk shifting: Zero approved towing (0 kg) and M32 bearings need monitoring.',
          de: 'Du musst Anhänger ziehen: Null kg Anhängelast ab Werk und das M32-Getriebe verlangt aufmerksame Pflege.',
          ru: 'Тебе нужен прицеп: Заводской допуск 0 кг, а подшипники КПП M32 требуют внимания.'
        },
        opcTorqueSteerFirm: {
          en: 'You expect a soft family cruiser: Firm IDSPlus2 damping and 240 HP torque steer on wet roads feel lively.',
          de: 'Du suchst einen weichen Gleiter: Straffes IDS+-Fahrwerk und spürbare Antriebseinflüsse bei Nässe sind gewöhnungsbedürftig.',
          ru: 'Тебе нужен мягкий круизер: Жёсткая подвеска IDSPlus2 и рывки руля на мокром асфальте дают о себе знать.'
        }
      }
    },

    buyerFitGroups: {
      opc: {
        summary: {
          en: 'Iconic 240 HP 7-seat performance MPV built for enthusiast families who want rare Ardenblau pace with real cargo space.',
          de: 'Ikonischer 240-PS-Sportvan für autoaffine Familien, die seltenen Ardenblau-Charakter mit vollem Nutzwert verbinden.',
          ru: 'Культовый 240-сильный семейный спорт-вэн для ценителей, которым нужен характер OPC и настоящий простор.'
        },
        ideal: ['opcCultSevenSeat', 'opcForgedHeadroom', 'opcCollectorFloor'],
        skip: ['opcRunningCosts', 'opcM32AndNoTow', 'opcTorqueSteerFirm']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Galvanized Body — Check Lower Doors, Tailgate Bar & IDSPlus2 Dampers',
          strengths: [
            'Main outer shell resists corrosion well; OPC aero trim fits cleanly when accident-free.',
            'Lowered chassis stays remarkably tight when dampers and wishbone bushes are fresh.'
          ],
          watchouts: [
            'Lower door edges, rear wheel arches, and the chrome tailgate strip are prime rust-bubble spots.',
            'Original electronic IDSPlus2 dampers are expensive (€320–€500 each) and leak past 120,000–160,000 km.'
          ],
          beforeYouBuy: [
            'Inspect lower door seams, rear wheel arches, and under the tailgate trim bar for rust bubbles.',
            'Check front and rear IDSPlus2 shock bodies for oil mist and verify the IDS+ dash lamp turns off.',
            'Look at front subframe edges and rear coil springs for winter road-salt corrosion.'
          ]
        },
        de: {
          headline: 'Verzinkter Aufbau — Türkanten, Heckklappenleiste & IDS+-Dämpfer prüfen',
          strengths: [
            'Große Außenbleche sind gut geschützt; unfallfreie OPC-Anbauteile sitzen sauber.',
            'Das tiefergelegte Fahrwerk liegt mit frischen Dämpfern erstaunlich satt auf der Straße.'
          ],
          watchouts: [
            'Untere Türkanten, Radläufe und der Bereich unter der Chrom-Heckklappenleiste neigen zu Rostblasen.',
            'Originale elektronische IDSPlus2-Dämpfer sind teuer (320–500 € pro Stück) und werden im Alter undicht.'
          ],
          beforeYouBuy: [
            'Türkanten, Radläufe und Heckklappenleiste sorgfältig auf Rostblasen prüfen.',
            'IDSPlus2-Dämpfer auf Ölfilm kontrollieren und prüfen, ob die IDS+-Warnleuchte erlischt.',
            'Vorderachsträger und hintere Federn auf Streusalz-Rost und Federbruch prüfen.'
          ]
        },
        ru: {
          headline: 'Оцинкованный кузов — проверьте кромки дверей, арки и стойки IDSPlus2',
          strengths: [
            'Основные кузовные панели хорошо держатся против коррозии.',
            'Заниженное шасси отлично стоит на дороге при свежих амортизаторах.'
          ],
          watchouts: [
            'Вздутия краски часто появляются по низу дверей, на задних арках и под планкой багажника.',
            'Родные электронные стойки IDSPlus2 дороги (€320–500 шт.) и нередко текут к 120–160 тыс. км.'
          ],
          beforeYouBuy: [
            'Осмотрите нижние кромки дверей, арки и место под хромированной планкой багажника.',
            'Проверьте амортизаторы IDSPlus2 на запотевание и убедитесь, что лампа IDS+ гаснет.',
            'Осмотрите передний подрамник и задние пружины на следы коррозии.'
          ]
        }
      },
      electronicsReliability: {
        en: {
          headline: 'Simple Core Bus — Watch CIM Steering Module, IDS+ Loom & Rear Doors',
          strengths: [
            'Physical dashboard controls avoid fragile modern touchscreens.',
            'Community diagnostics and Opel specialist knowledge remain widely accessible.'
          ],
          watchouts: [
            'Early CIM steering column modules can cause horn failure with headlights on.',
            'Rear door wiring harnesses crack inside rubber bellows; IDS+ damper connector wires corrode.'
          ],
          beforeYouBuy: [
            'Test the horn while turning the steering wheel with headlights switched on.',
            'Verify Sport button response and check both rear power windows and central locking.',
            'Inspect under-wheel-arch IDS+ wiring connectors for green corrosion.'
          ]
        },
        de: {
          headline: 'Überschaubare Elektrik — CIM-Modul, IDS+-Stecker & Fondtüren prüfen',
          strengths: [
            'Echte physische Bedienelemente ohne anfällige Touch-Bildschirme.',
            'Große OPC-Community erleichtert Fehlersuche und Teilebeschaffung.'
          ],
          watchouts: [
            'Frühe CIM-Module verursachen gelegentlich Hupen-Ausfall bei eingeschaltetem Licht.',
            'Kabelbrüche in Fondtür-Gummitüllen sowie korrodierte IDS+-Dämpferstecker sind häufig.'
          ],
          beforeYouBuy: [
            'Bei eingeschaltetem Licht lenken und kurz hupen (CIM-Test).',
            'Sport-Taste testen sowie beide hinteren Fensterheber und Schlösser prüfen.',
            'Steckverbindungen der IDS+-Dämpfer in den Radhäusern auf Korrosion prüfen.'
          ]
        },
        ru: {
          headline: 'Простая электрика — проверьте CIM, разъёмы IDS+ и задние двери',
          strengths: [
            'Физические кнопки избавляют от дорогих поломок современных экранов.',
            'Широкая база знаний сообщества OPC упрощает диагностику.'
          ],
          watchouts: [
            'Модуль CIM на ранних машинах может отключать сигнал при включённых фарах.',
            'Ломаются провода в гофрах задних дверей и окисляются разъёмы датчиков IDS+.'
          ],
          beforeYouBuy: [
            'Проверьте сигнал при включённых фарах и повороте руля.',
            'Протестируйте кнопку Sport, задние стеклоподъёмники и центральный замок.',
            'Осмотрите проводку к амортизаторам IDS+ в колёсных арках.'
          ]
        }
      }
    },

    dossierGroups: {
      'opc-chassis': ['buildQualityRust', 'electronicsReliability']
    },

    sharedGearboxes: {
      'm32-6mt': {
        category: 'manual',
        label: { en: '6-Speed Manual (M32)', de: '6-Gang-Schaltgetriebe (M32)', ru: '6-ст. Механика (M32)' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'M32 · 6-Speed Manual', de: 'M32 · 6-Gang-Schaltgetriebe', ru: 'M32 · 6-ст. механика' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' }
      }
    },

    engines: [
      {
        id: '2.0-turbo-opc-240',
        isDefault: true,
        defaultGearboxId: 'm32-6mt',
        gearboxes: [{ id: 'm32-6mt', isDefault: true }],
        buyerFitGroup: 'opc',
        dossierGroup: 'opc-chassis',
        fuelType: 'petrol',
        hp: 240,
        drivetrain: 'FWD',
        engineBadge: '2.0L TURBO OPC • 240 HP',
        engineSubLabel: {
          en: '2.0L Turbo OPC (10/2005–06/2010) • 6-MT • 320 Nm',
          de: '2.0L Turbo OPC (10/2005–06/2010) • 6-Gang • 320 Nm',
          ru: '2.0L Турбо OPC (10/2005–06/2010) • 6-МКПП • 320 Н·м'
        },
        originalMsrp: { en: '€32,950 New', de: '32.950 € Neu', ru: '€32 950 новый' },
        estUsedPrice: '€8,900',
        perkLabel: {
          en: 'Forged-Piston Z20LEH • Recaro & IDSPlus2',
          de: 'Z20LEH Schmiedekolben • Recaro & IDSPlus2',
          ru: 'Кованый Z20LEH • Recaro и IDSPlus2'
        },
        remarkablePositives: {
          en: [
            'Forged-piston Z20LEH turbo with strong 320 Nm punch',
            'Brisk 7.8s sprint and 231 km/h autobahn pace',
            'Uncompromised Flex7 7-seat folding and 645 L boot',
            'Standard Recaro seats, IDSPlus2 dampers & 321 mm brakes',
            'Iconic Ardenblau collector appeal and steady resale',
            'Port injection keeps intake valves clean over mileage'
          ],
          de: [
            'Z20LEH-Turbo mit Schmiedekolben und starken 320 Nm',
            'Flotte 7,8 s auf 100 km/h und 231 km/h Spitze',
            'Volle Flex7-7-Sitzer-Variabilität und 645-L-Kofferraum',
            'Recaro-Sitze, IDSPlus2-Fahrwerk & 321-mm-Bremsen Serie',
            'Kultstatus in Ardenblau mit starkem Werterhalt',
            'Saugrohreinspritzung verhindert Ventil-Verkokung'
          ],
          ru: [
            'Турбомотор Z20LEH с коваными поршнями и 320 Н·м тяги',
            'Бодрый разгон 7,8 с до 100 км/ч и 231 км/ч макс.',
            'Полноценные 7 мест Flex7 и багажник 645 л',
            'Кресла Recaro, IDSPlus2 и тормоза 321 мм в базе',
            'Культовый статус в Ardenblau и хороший остаток цены',
            'Распределённый впрыск не забивает впускные клапаны'
          ]
        },
        notableNegatives: {
          en: [
            'M32 6-speed gearbox bearings wear under 320 Nm load',
            'Valve stem seals and cracked turbo manifolds are common',
            'Heavy 10.2–11.8 L/100km appetite for 98 RON petrol',
            'Original electronic IDSPlus2 dampers cost €320–€500 each',
            'Zero approved towing capacity (0 kg) due to rear exhaust',
            'Noticeable torque steer on wet roads without an LSD'
          ],
          de: [
            'M32-6-Gang-Lager verschleißen unter 320 Nm vorzeitig',
            'Ventilschaftdichtungen & gerissene Turbokrümmer häufig',
            'Hoher Verbrauch: 10,2–11,8 L/100km Super Plus (98 ROZ)',
            'Originale IDSPlus2-Dämpfer kosten 320–500 € pro Stück',
            'Null kg Anhängelast ab Werk wegen Doppelauspuff-Heck',
            'Spürbare Antriebseinflüsse bei Nässe ohne Sperre'
          ],
          ru: [
            'Подшипники МКПП M32 устают под тягой 320 Н·м',
            'Часто текут маслосъёмные колпачки и трескается коллектор',
            'Высокий расход 10,2–11,8 л/100 км бензина АИ-98',
            'Родные стойки IDSPlus2 стоят €320–500 за штуку',
            'Нулевая допустимая буксировка прицепа (0 кг)',
            'Заметные рывки руля на мокрой дороге без блокировки'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo OPC (Z20LEH)', de: '2.0L Reihenvierzylinder Turbo OPC (Z20LEH)', ru: '2.0L R4 Turbo OPC (Z20LEH)' },
          forcedInduction: '@turbo',
          injection: '@port',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '0 kg',
          sprint0100: '7.8 s',
          topSpeed: '231 km/h',
          peakTorque: '320 Nm @ 2,400–5,000 rpm',
          passingPunch: { en: 'Explosive · Broad Turbo Band', de: 'Sehr stark · Breites Band', ru: 'Мощная · Широкая полка' },
          realWorldFuel: '10.2–11.8 L/100km',
          tankRange: '58 L (~525 km)',
          euroNorm: 'Euro 4',
          taxInsurance: '@tierHigh',
          timingDrive: '@belt',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 6.7,
            badges: { en: ['Forged Z20LEH', 'Watch Seals/Turbo'], de: ['Z20LEH Schmiede', 'Schaftd./Turbo'], ru: ['Кованый Z20LEH', 'Колпачки/турбо'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L I4 16V Turbo OPC (Z20LEH)', de: '2.0L Reihenvierzylinder 16V Turbo OPC (Z20LEH)', ru: '2.0L R4 16V Turbo OPC (Z20LEH)' } },
                  { k: 'displacement', v: '1,998 cc' },
                  { k: 'output', v: { en: '177 kW (240 HP)', de: '177 kW (240 PS)', ru: '177 кВт (240 л.с.)' } }
                ],
                note: { en: 'Upgraded OPC block with forged Mahle pistons, oil cooling jets, larger injectors, and K04-049 turbo.', de: 'Verstärkter OPC-Block mit geschmiedeten Mahle-Kolben, Spritzölkühlung und K04-049-Turbolader.', ru: 'Усиленный блок OPC с коваными поршнями Mahle, маслофорсунками и турбиной K04-049.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Forged-Piston Z20LEH Heart — Check Blue Smoke, Manifold & M32 Gearbox',
                strengths: [
                  'Factory forged Mahle pistons and oil cooling jets give far stronger headroom than standard Z20LER.',
                  'Port fuel injection keeps intake valves naturally clean and tuning simple.'
                ],
                watchouts: [
                  'Hardened valve stem seals cause blue oil smoke after idling warm (€450–€750).',
                  'Exhaust manifold / integrated K04 turbo housing cracks around the wastegate seat over time.'
                ],
                beforeYouBuy: [
                  'Idle warm for 3 minutes, then blip the throttle to check for blue oil smoke from valve seals.',
                  'Verify documented timing belt kit replacement within 6–8 years or 90–120k km.',
                  'Accelerate under load in 5th and 6th gear to test M32 bearings for whine or lever jump.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10,000 km synthetic oil (5W-50/10W-60) & plugs', cost: '€200–€280', ifIgnored: 'Turbo bearing wear', damageCost: '€1,200+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Timing belt kit + water pump replacement', cost: '€520–€740', ifIgnored: 'Valve-piston collision', damageCost: '€2,800–€3,800' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Valve stem seals & crankcase breather refresh', cost: '€480–€780', ifIgnored: 'Blue smoke & cat damage', damageCost: '€1,500+' },
                  { tier: 'red', km: '130,000–175,000 km / 8–12 yrs', action: 'M32 bearing rebuild + DMF & clutch kit', cost: '€1,300–€2,100', ifIgnored: 'Gearbox casing failure', damageCost: '€2,800+' },
                  { tier: 'red', km: '175,000–215,000 km / 11–14 yrs', action: 'K04 turbo / cracked manifold replacement', cost: '€1,200–€1,950', ifIgnored: 'Boost loss / oil leaks', damageCost: '€2,600+' },
                  { tier: 'orange', km: '215,000–250,000+ km / 13–16 yrs', action: 'IDSPlus2 damper overhaul & brake discs', cost: '€1,100–€1,900', ifIgnored: 'Harsh ride / MOT failure', damageCost: '€2,200+' }
                ]
              },
              de: {
                headline: 'Z20LEH mit Schmiedekolben — Blaurauch, Krümmer & M32 prüfen',
                strengths: [
                  'Geschmiedete Mahle-Kolben und Spritzölkühlung machen den Block deutlich standfester als den Z20LER.',
                  'Saugrohreinspritzung verhindert Ventil-Verkokung und vereinfacht die Wartung.'
                ],
                watchouts: [
                  'Ausgehärtete Ventilschaftdichtungen führen zu Blaurauch nach warmem Leerlauf (480–780 €).',
                  'Wastegate-Sitz im K04-Turboladerkrümmer reißt bei hoher Laufleistung gern ein.'
                ],
                beforeYouBuy: [
                  'Warmen Motor 3 Minuten im Leerlauf lassen und beim Gasstoß auf Blaurauch achten.',
                  'Zahnriemen-Wechsel (alle 6–8 Jahre / 90–120 Tkm) per Rechnung prüfen.',
                  'M32-Getriebe im 5./6. Gang intensiv auf Heulen und Hebelbewegung testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: '10-Tkm-Ölwechsel & Zündkerzen', cost: '200–280 €', ifIgnored: 'Turbo-Lagerverschleiß', damageCost: '1.200 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zahnriemen-Set inkl. Wasserpumpe', cost: '520–740 €', ifIgnored: 'Motorschaden bei Riss', damageCost: '2.800–3.800 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Ventilschaftdichtungen & Entlüftung', cost: '480–780 €', ifIgnored: 'Blaurauch / Kat-Schaden', damageCost: '1.500 €+' },
                  { tier: 'red', km: '130.000–175.000 km / 8–12 J.', action: 'M32-Lagerüberholung & ZMS/Kupplung', cost: '1.300–2.100 €', ifIgnored: 'Getriebe-Totalschaden', damageCost: '2.800 €+' },
                  { tier: 'red', km: '175.000–215.000 km / 11–14 J.', action: 'K04-Turbolader / Krümmer ersetzen', cost: '1.200–1.950 €', ifIgnored: 'Ladedruckverlust', damageCost: '2.600 €+' },
                  { tier: 'orange', km: '215.000–250.000+ km / 13–16 J.', action: 'IDSPlus2-Dämpfer & OPC-Bremsanlage', cost: '1.100–1.900 €', ifIgnored: 'HU-Mangel / schlechte Lage', damageCost: '2.200 €+' }
                ]
              },
              ru: {
                headline: 'Кованый Z20LEH — проверьте дымность, коллектор и КПП M32',
                strengths: [
                  'Заводские кованые поршни Mahle и маслофорсунки намного крепче обычного Z20LER.',
                  'Распределённый впрыск защищает впускные клапаны от нагара.'
                ],
                watchouts: [
                  'Маслосъёмные колпачки дубеют и дают сизый дым после стоянки на холостых (€480–780).',
                  'Корпус турбины/коллектора K04 со временем трескается в районе калитки.'
                ],
                beforeYouBuy: [
                  'Подержите прогретый мотор 3 минуты на холостых и газаните — проверьте сизый дым.',
                  'Проверьте чеки на замену ремня ГРМ (раз в 6–8 лет / 90–120 тыс. км).',
                  'Проверьте 5-ю и 6-ю передачи M32 на вой подшипников и ход рычага.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло раз в 10 тыс. км и свечи', cost: '€200–280', ifIgnored: 'Износ турбины', damageCost: '€1 200+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Комплект ремня ГРМ и помпа', cost: '€520–740', ifIgnored: 'Капремонт при обрыве', damageCost: '€2 800–3 800' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Маслосъёмные колпачки и ВКГ', cost: '€480–780', ifIgnored: 'Дым и гибель катализатора', damageCost: '€1 500+' },
                  { tier: 'red', km: '130–175 тыс. км / 8–12 лет', action: 'Переборка M32 и сцепление/ДММ', cost: '€1 300–2 100', ifIgnored: 'Разрушение корпуса КПП', damageCost: '€2 800+' },
                  { tier: 'red', km: '175–215 тыс. км / 11–14 лет', action: 'Замена турбины K04 / коллектора', cost: '€1 200–1 950', ifIgnored: 'Потеря наддува / течи', damageCost: '€2 600+' },
                  { tier: 'orange', km: '215–250+ тыс. км / 13–16 лет', action: 'Стойки IDSPlus2 и тормозные диски', cost: '€1 100–1 900', ifIgnored: 'Провал техосмотра', damageCost: '€2 200+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 5.2, badges: { en: ['M32 Bearing Risk', '320 Nm Stress'], de: ['M32-Lagerrisiko', '320 Nm Last'], ru: ['Риск M32', 'Нагрузка 320 Н·м'] } },
          buildQualityRust: { score: 6.4, badges: { en: ['Galvanized Shell', 'Costly IDS+ Shocks'], de: ['Verzinkter Aufbau', 'IDS+ teuer'], ru: ['Оцинковка', 'Дорогие IDS+'] } },
          electronicsReliability: { score: 6.2, badges: { en: ['IDS+ Sensors', 'Watch CIM Module'], de: ['IDS+-Sensoren', 'CIM prüfen'], ru: ['Датчики IDS+', 'Проверить CIM'] } },
          rideNoiseComfort: { score: 6.2, badges: { en: ['Firm IDSPlus2', 'Sport Exhaust Hum'], de: ['Straffes IDS+', 'Sport-Sound'], ru: ['Жёсткий IDS+', 'Звук выхлопа'] } },
          interiorQualityFeatures: { score: 7.4, badges: { en: ['Recaro Buckets', 'OPC Cockpit Trim'], de: ['Recaro-Sitze', 'OPC-Optik'], ru: ['Ковши Recaro', 'Декор OPC'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['High Seating', '11.4m Turning'], de: ['Hohe Sitzposition', '11,4m Wendekreis'], ru: ['Высокая посадка', 'Разворот 11,4м'] } },
          safetyProtection: { score: 6.8, badges: { en: ['5★ NCAP (2005)', '321 mm OPC Brakes'], de: ['5★ NCAP (2005)', '321 mm Bremsen'], ru: ['5★ NCAP (2005)', 'Тормоза 321 мм'] } },
          passengerSpaceErgonomics: { score: 8.5, badges: { en: ['Standard 7 Seats', 'Recaro + Flex7'], de: ['7 Sitze Serie', 'Recaro + Flex7'], ru: ['7 мест в базе', 'Recaro + Flex7'] } },
          interiorBootSpace: { score: 9.7, badges: { en: ['645L / 1,820L', 'Flex7 Flat Floor'], de: ['645L / 1.820L', 'Flex7 eben'], ru: ['645 / 1 820 л', 'Ровный пол'] } },
          payloadTowing: { score: 3.8, badges: { en: ['515 kg Payload', '0 kg Towing'], de: ['515 kg Zuladung', '0 kg Zuglast'], ru: ['515 кг нагрузка', 'Прицеп 0 кг'] } },
          accelerationOvertaking: { score: 7.9, badges: { en: ['7.8s 0–100 km/h', '231 km/h Top'], de: ['7,8s 0–100 km/h', '231 km/h Vmax'], ru: ['7,8с до 100', '231 км/ч макс.'] } },
          midRangeTorquePassing: { score: 7.6, badges: { en: ['320 Nm Broad Band', 'Strong Passing'], de: ['320 Nm breit', 'Starker Durchzug'], ru: ['320 Н·м широко', 'Мощный обгон'] } },
          handlingAgility: { score: 7.4, badges: { en: ['IDSPlus2 Control', 'No Front LSD'], de: ['IDSPlus2 straff', 'Ohne Sperre'], ru: ['Хваткий IDS+', 'Без блокировки'] } },
          brakingPerformance: { score: 8.3, badges: { en: ['321 mm OPC Discs', '~35.8m Stop'], de: ['321 mm OPC-Bremsen', '~35,8m'], ru: ['Диски 321 мм OPC', '~35,8м'] } },
          efficiencyFuel: { score: 2.6, badges: { en: ['10.2–11.8 L/100km', '58L · ~525 km'], de: ['10,2–11,8 L/100km', '58L · ~525 km'], ru: ['10,2–11,8 л/100 км', '58л · ~525 км'] } },
          taxInsuranceNorm: { score: 5.2, badges: { en: ['Euro 4 · 240 HP', 'High Insurance'], de: ['Euro 4 · 240 PS', 'Hohe Vers.'], ru: ['Euro 4 · 240 л.с.', 'Дорогая страх.'] } },
          maintenanceRepairCosts: {
            score: 5.5,
            badges: { en: ['OPC Parts & M32', '98 RON Fuel'], de: ['OPC-Teile & M32', 'Super Plus'], ru: ['Детали OPC и M32', 'Бензин АИ-98'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '90,000–120,000 km / 6–8 yrs', de: '90.000–120.000 km / 6–8 Jahre', ru: '90–120 тыс. км / 6–8 лет' },
                  action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemen-Set inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и помпы' },
                  cost: '€520–€740'
                },
                {
                  when: { en: '50,000 km / 3 yrs', de: '50.000 km / 3 Jahre', ru: '50 000 км / 3 года' },
                  action: { en: 'Preventive M32 oil refresh (2.4–2.6 L overfill)', de: 'Vorbeugender M32-Getriebeölwechsel (2,4–2,6 L)', ru: 'Профилактическая замена масла МКПП M32 (2,4–2,6 л)' },
                  cost: '€150–€220'
                }
              ],
              critical: [
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: { en: 'Valve stem seals & K04 turbo manifold check', de: 'Ventilschaftdichtungen & K04-Krümmer prüfen', ru: 'Маслосъёмные колпачки и проверка коллектора K04' },
                  cost: '€480–€1,200',
                  risk: { en: 'Blue smoke, boost loss & cat failure', de: 'Blaurauch, Druckverlust & Kat-Schaden', ru: 'Сизый дым, потеря наддува и кат' },
                  damage: '€1,900–€2,600'
                },
                {
                  when: { en: '110,000–175,000 km', de: '110.000–175.000 km', ru: '110–175 тыс. км' },
                  action: { en: 'M32 shaft bearing overhaul (reinforced bearings)', de: 'M32-Lagerschaden überholen (verstärkte Lager)', ru: 'Переборка подшипников КПП M32' },
                  cost: '€1,000–€1,600',
                  risk: { en: 'Cracked gearbox casing / failure', de: 'Gehäuseriss oder Getriebeschaden', ru: 'Разрушение корпуса КПП' },
                  damage: '€2,400–€3,000'
                }
              ]
            }
          },
          depreciationResale: { score: 7.3, badges: { en: ['Cult Classic', 'Ardenblau Premium'], de: ['Kult-Status', 'Ardenblau gesucht'], ru: ['Культовый статус', 'Спрос Ardenblau'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Ardenblau Mineraleffekt', code: '291 / 12U', hex: '#0d7ec2', glow: 'rgba(13, 126, 194, 0.24)', isDefault: true },
    { name: 'Saphirschwarz Metallic', code: '20R / GBG', hex: '#181a1f', glow: 'rgba(55, 65, 81, 0.18)' },
    { name: 'Starsilber III Metallic', code: '157 / GAN', hex: '#c8ced4', glow: 'rgba(200, 206, 212, 0.16)' },
    { name: 'Magmarot (Powerrot)', code: '547 / G0C', hex: '#b8252c', glow: 'rgba(184, 37, 44, 0.2)' },
    { name: 'Schneeweiß (Casablanca)', code: '474 / GAZ', hex: '#f2f4f7', glow: 'rgba(242, 244, 247, 0.16)' },
    { name: 'Argonsilber Metallic', code: '176 / GAN', hex: '#b8c0c8', glow: 'rgba(184, 192, 200, 0.16)' }
  ],
  engineDates: {
    '2.0-turbo-opc-240': '10/2005–06/2010'
  },
  inDepth: {
    defaultEngineId: '2.0-turbo-opc-240',
    defaultGroupKey: 'opc',
    verdict: {
      en: 'The **Opel Zafira B OPC** is one of Europe’s most charismatic **sleeper family MPVs** — packing a **240 HP forged-piston Z20LEH turbo**, Recaro sport seats, IDSPlus2 adaptive dampers, and massive 321 mm brakes inside a genuine **Flex7 7-seat body**. Finished in iconic **Ardenblau**, it remains instantly recognizable and commands a loyal cult following.\n\nOwnership demands an **enthusiast budget**: expect **10.2–11.8 L/100km of 98 RON fuel**, zero approved towing capacity (`0 kg`), and classic watch-outs including **M32 gearbox bearing wear**, hardened **valve stem seals**, cracked **K04 turbo manifolds**, and costly **IDSPlus2 dampers**. Buy an unmodified example with documented timing-belt, M32, and turbo care for an unmatched blend of practicality and grin-factor.',
      de: 'Der **Opel Zafira B OPC** zählt zu den charismatischsten **Sport-Familienvans Europas**: Ein **240-PS-Z20LEH-Turbo mit Schmiedekolben**, Recaro-Sportsitze, adaptives IDSPlus2-Fahrwerk und große 321-mm-Bremsen stecken in einem echten **Flex7-7-Sitzer**. In ikonischem **Ardenblau** ist er sofort erkennbar und genießt längst Kultstatus.\n\nIm Unterhalt verlangt er ein **Enthusiasten-Budget**: **10,2–11,8 L/100km Super Plus**, **0 kg Anhängelast** sowie die bekannten Prüfpunkte **M32-Getriebelager**, **Ventilschaftdichtungen**, **K04-Krümmer** und teure **IDSPlus2-Dämpfer**. Ein unverbasteltes Exemplar mit belegter Zahnriemen-, M32- und Turbo-Pflege bietet unerreichten Spaß mit sieben Sitzen.',
      ru: '**Opel Zafira B OPC** — один из самых харизматичных **семейных спорт-вэнов Европы**. Под капотом здесь **240-сильный турбомотор Z20LEH с коваными поршнями**, в салоне — ковши Recaro и полноценный **7-местный Flex7**, а на шасси — адаптивные стойки IDSPlus2 и тормоза 321 мм. В фирменном **Ardenblau** он мгновенно узнаётся на дороге.\n\nСодержание требует **бюджета энтузиаста**: расход **10,2–11,8 л/100 км АИ-98**, отсутствие буксировки (**0 кг**) и типичные болячки — **подшипники КПП M32**, **маслосъёмные колпачки**, **коллектор K04** и дорогие **стойки IDSPlus2**. Ухоженный стоковый экземпляр подарит редкое сочетание простора и драйва.'
    },
    engineCosts: {
      '2.0-turbo-opc-240': { group: 'opc', avgFuelL100: 11.0, fuelPrice: 1.92, tax: 185, ins: 860, service: 520 }
    },
    groups: {
      opc: {
        stats: {
          en: [
            { source: 'Engine Core', value: 'Forged Z20LEH', note: 'Mahle forged pistons & oil cooling jets outlast standard Z20LER internals.' },
            { source: 'Main Cost Risk', value: 'M32 & IDSPlus2', note: 'Gearbox bearings and adaptive dampers dominate aged-car overhaul bills.' },
            { source: 'Market Trend', value: 'Rising Classic', note: 'Original unmodified Ardenblau examples hold a strong collector floor.' }
          ],
          de: [
            { source: 'Motor-Basis', value: 'Z20LEH Schmiede', note: 'Mahle-Schmiedekolben & Spritzölkühlung sind robuster als beim Z20LER.' },
            { source: 'Hauptrisiko', value: 'M32 & IDSPlus2', note: 'Getriebelager und Adaptivdämpfer bestimmen größere Reparaturrechnungen.' },
            { source: 'Markttrend', value: 'Gesuchter Klassiker', note: 'Originale, unverbastelte Ardenblau-Modelle halten ihr Preisniveau stabil.' }
          ],
          ru: [
            { source: 'Основа мотора', value: 'Кованый Z20LEH', note: 'Поршни Mahle и маслофорсунки заметно крепче базового Z20LER.' },
            { source: 'Главный риск', value: 'M32 и IDSPlus2', note: 'Подшипники КПП и адаптивные стойки — главные крупные расходы.' },
            { source: 'Тренд рынка', value: 'Растущая классика', note: 'Небитые стоковые машины в Ardenblau уверенно держат цену.' }
          ]
        },
        extendedChecks: {
          en: [
            'Idle warm for 3 minutes and blip the throttle to detect blue smoke from valve stem seals.',
            'Inspect M32 5th/6th gear under load for bearing whine or visible gear-lever kickback.',
            'Check IDSPlus2 shock bodies for leaking oil and confirm no IDS+ warning light stays lit.'
          ],
          de: [
            'Warmen Motor 3 Minuten im Leerlauf lassen und beim Gasstoß auf Blaurauch achten.',
            'M32-Getriebe im 5./6. Gang unter Last auf Heulen und Hebelbewegung testen.',
            'IDSPlus2-Dämpfer auf Ölverlust prüfen und auf erloschene IDS+-Leuchte achten.'
          ],
          ru: [
            'После 3 минут на холостых газаните и убедитесь, что нет сизого дыма.',
            'Проверьте 5-ю и 6-ю передачи M32 под нагрузкой на гул и рывки рычага.',
            'Осмотрите стойки IDSPlus2 на течи и проверьте отсутствие ошибки IDS+.'
          ]
        },
        savingsNote: {
          en: 'Avoid poorly modified cars: paying slightly more for a documented stock Ardenblau OPC saves €2,000–€4,000 in sorted repairs.',
          de: 'Finger weg von Tuning-Bastelbuden: Ein teurerer, dokumentierter Serien-OPC spart schnell 2.000–4.000 € Folgekosten.',
          ru: 'Избегайте сомнительного тюнинга: переплата за живой стоковый OPC экономит €2 000–4 000 на восстановлении.'
        },
        market: {
          supplyDemand: {
            en: 'Very scarce across Europe; clean unmodified Ardenblau examples attract instant enthusiast demand.',
            de: 'Sehr knappes Angebot; gepflegte originale Ardenblau-Modelle sind sofort vergriffen.',
            ru: 'Очень редкий на рынке; ухоженные стоковые машины в Ardenblau разбирают мгновенно.'
          },
          sweetSpot: {
            en: '2008–2010 facelift Ardenblau with 19" Y-spoke alloys, full leather Recaros & M32 receipts (€8,500–€12,500).',
            de: 'Facelift 2008–2010 in Ardenblau mit 19"-Y-Speiche, Vollleder-Recaros & M32-Beleg (8.500–12.500 €).',
            ru: 'Рестайлинг 2008–2010 в Ardenblau на 19" Y-дисках, коже Recaro и с историей M32 (€8 500–12 500).'
          },
          outlook3to5yr: {
            en: 'Strong modern-classic trajectory; original cars with service files stay at €8,000–€13,000+.',
            de: 'Starker Youngtimer-Kurs; originale Exemplare mit Historie halten 8.000–13.000 €+.',
            ru: 'Уверенный статус молодой классики: живые оригиналы удержатся в зоне €8 000–13 000+.'
          }
        },
        watchoutExtra: {
          en: [
            'Check 19" OPC Y-spoke alloy wheels for curb cracks and straightness.',
            'Verify consistent 98 RON fuel use and 10,000 km synthetic oil history.'
          ],
          de: [
            '19"-OPC-Y-Speichen-Felgen auf Bordsteinschäden und Höhenschlag prüfen.',
            'Auf konsequente Super-Plus-Pflege und 10-Tkm-Ölwechsel achten.'
          ],
          ru: [
            'Проверьте диски 19" OPC на трещины и геометрию.',
            'Убедитесь, что машину кормили АИ-98 и меняли масло каждые 10 тыс. км.'
          ]
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE OPC Specifications', de: 'EU / DE OPC-Ausstattungen', ru: 'Европейские версии OPC' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: '2008 Facelift Updates', de: 'Facelift-Upgrades ab 2008', ru: 'Обновления рестайлинга 2008' },
      faceliftKicker: { en: 'Facelift', de: 'Facelift', ru: 'Рестайлинг' },
      trims: [
        {
          id: 'opc-std',
          tierClass: 'tier-6',
          tier: { en: 'Base OPC', de: 'OPC Serie', ru: 'Базовый OPC' },
          name: { en: 'OPC Standard', de: 'OPC Standard', ru: 'OPC Standard' },
          delta: { en: '-€700 – €1,400', de: '-700 – 1.400 €', ru: '-€700 – €1 400' },
          isSweetSpot: false,
          summary: {
            en: 'Full Z20LEH 240 HP powertrain, IDSPlus2, 18" 6-spoke alloys, Recaro half-leather seats & dual exhaust.',
            de: 'Voller Z20LEH (240 PS), IDSPlus2, 18"-6-Speichen-Alus, Recaro-Teilleder & Doppelauspuff.',
            ru: 'Мотор Z20LEH 240 л.с., IDSPlus2, диски 18", полукожаные Recaro и двойной выхлоп.'
          },
          highlights: {
            en: ['Recaro Half-Leather', '18" OPC Alloys', 'IDSPlus2 Standard'],
            de: ['Recaro Teilleder', '18"-OPC-Felgen', 'IDSPlus2 Serie'],
            ru: ['Полукожа Recaro', 'Диски 18" OPC', 'IDSPlus2 в базе']
          }
        },
        {
          id: 'opc-full',
          tierClass: 'tier-9',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'OPC Full-Spec / 19" Pack', de: 'OPC Vollausstattung / 19"', ru: 'OPC Топ / Пакет 19"' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: {
            en: 'Most desirable collector spec: 19" Y-spoke Snowflake alloys, full leather Recaros, Bi-Xenon AFL & panorama roof.',
            de: 'Gesuchteste Sammler-Spec: 19"-Y-Speiche, Vollleder-Recaros, Bi-Xenon AFL & Panoramadach.',
            ru: 'Самая желанная версия: диски 19" Y-spoke, полная кожа Recaro, AFL и панорамная крыша.'
          },
          highlights: {
            en: ['19" Y-Spoke Alloys', 'Full Leather Recaros', 'Bi-Xenon AFL Headlamps'],
            de: ['19"-Y-Speichen-Alus', 'Vollleder-Recaros', 'Bi-Xenon AFL'],
            ru: ['Диски 19" Y-spoke', 'Кожаные Recaro', 'Би-ксенон AFL']
          }
        }
      ],
      matrix: [
        { feature: { en: '2.0L Z20LEH Turbo (240 HP)', de: '2.0L Z20LEH Turbo (240 PS)', ru: '2.0L Z20LEH (240 л.с.)' }, vals: ['std', 'std'] },
        { feature: { en: 'IDSPlus2 Adaptive Dampers', de: 'IDSPlus2 Adaptivfahrwerk', ru: 'Подвеска IDSPlus2' }, vals: ['std', 'std'] },
        { feature: { en: 'Flex7 7-Seat System', de: 'Flex7-7-Sitzsystem', ru: 'Система 7 мест Flex7' }, vals: ['std', 'std'] },
        { feature: { en: '19" Y-Spoke OPC Alloys', de: '19"-Y-Speichen-OPC-Felgen', ru: 'Диски 19" Y-spoke OPC' }, vals: ['opt', 'std'] },
        { feature: { en: 'Full Leather Recaro Seats', de: 'Vollleder-Recaro-Sitze', ru: 'Полная кожа Recaro' }, vals: ['opt', 'std'] },
        { feature: { en: 'Bi-Xenon AFL Headlights', de: 'Bi-Xenon-AFL-Scheinwerfer', ru: 'Би-ксенон AFL' }, vals: ['opt', 'std'] },
        { feature: { en: 'Panorama Glass Roof', de: 'Panorama-Glasdach', ru: 'Панорамная крыша' }, vals: ['opt', 'opt'] }
      ],
      interiorNotes: {
        en: [
          'Deeply bolstered Recaro seats hold tight in corners while retaining physical climate and audio controls.',
          'Instrument needles sweep on ignition startup — classic OPC cockpit signature.'
        ],
        de: [
          'Seitenstarke Recaro-Sitze geben festen Halt bei gewohnter, intuitiver Tastenbedienung.',
          'Zeigerausschlag beim Zündungsstart als klassisches OPC-Cockpit-Detail.'
        ],
        ru: [
          'Цепкие кресла Recaro отлично держат в поворотах при удобных физических кнопках.',
          'Фирменный тест стрелок приборной панели при включении зажигания.'
        ]
      },
      cabinByPowertrain: {
        petrol: {
          en: 'Deep twin-exhaust burble on startup and firm sporty feedback through the flat-bottom steering wheel.',
          de: 'Sonorer Doppelauspuff-Klang beim Start und straffe Rückmeldung über das OPC-Lenkrad.',
          ru: 'Басистый двойной выхлоп при запуске и плотная обратная связь на руле OPC.'
        }
      },
      faceliftUpgrades: {
        en: [
          '2008 facelift introduced clear-lens silver-ring taillights, chrome grille trim, and revised piano-black/silver cabin accents.'
        ],
        de: [
          'Das Facelift 2008 brachte Klarglas-Rückleuchten mit Silberringen, Chrom-Grillspange und aufgewertetes Innenraumdekor.'
        ],
        ru: [
          'Рестайлинг 2008 года добавил прозрачные задние фонари с кольцами, хром-решётку и обновлённый декор салона.'
        ]
      }
    }
  }
});
