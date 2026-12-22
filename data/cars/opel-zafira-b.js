// AutoDuel Vehicle Data — Opel Zafira B (2005–2014)
// Compact 7-seat MPV built on GM Delta platform (9 core engines, pre-facelift + 2008+ facelift).
registerAutoDuelVehicle({
  roster: {
    id: 'opel-zafira-b',
    number: '53',
    carType: 'mpv',
    gridOrder: 53,
    gridLabel: 'Opel Zafira (B)',
    yearMake: '2005-2014 OPEL',
    shortTitle: 'ZAFIRA (B)',
    fullName: '2005-2014 Opel Zafira B',
    rarityClass: 'rarity-dependable',
    rarityLabel: { en: '7-SEAT PRACTICAL', de: '7-SITZER-KLASSIKER', ru: 'СЕМЕЙНЫЙ 7-МЕСТНЫЙ' },
    drivetrain: 'FWD',
    image: 'assets/opel-zafira-b.webp',
    defaultEngineId: '1.8-140',
    mirroredAngles: null,
    productionSite: {
      country: 'DE',
      en: 'Germany (Bochum) / Poland (Gliwice)',
      de: 'Deutschland (Bochum) / Polen (Gliwice)',
      ru: 'Германия (Бохум) / Польша (Гливице)'
    },

    sharedSpecs: {
      rustProtection: '@rustGood',
      suspensionWear: '@suspTorsion',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: {
        en: 'Comfort-Balanced Delta MPV Chassis (IDS+ Opt.)',
        de: 'Ausgewogenes Delta-Van-Fahrwerk (IDS+ opt.)',
        ru: 'Сбалансированная подвеска Delta (опц. IDS+)'
      },
      highwayNoise: {
        en: '~71 dB · Moderate Tall-Body Wind Noise',
        de: '~71 dB · Deutliches Van-Windgeräusch',
        ru: '~71 дБ · Умеренный шум высокого кузова'
      },
      cabinMaterials: {
        en: 'Soft Upper Dash · Durable Family Upholstery',
        de: 'Weiches Cockpit-Oberteil · Robuste Stoffe',
        ru: 'Мягкий верх панели · Износостойкая обивка'
      },
      controls: '@physButtons',
      turningCircle: '11.1 m',
      visibility: {
        en: 'High Seating · Wide A-Pillar Split Glass',
        de: 'Hohe Sitzposition · Geteilte A-Säule',
        ru: 'Высокая посадка · Двойные передние стойки'
      },
      euroNcap: '★★★★★ (2005)',
      safetyTech: {
        en: '✓ ESP · ✓ 6 Airbags · Opt. Bi-Xenon AFL',
        de: '✓ ESP · ✓ 6 Airbags · Opt. Bi-Xenon AFL',
        ru: '✓ ESP · ✓ 6 подушек · Опц. би-ксенон AFL'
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
      payloadRoof: '550 kg · 75 kg Roof',
      driveline: 'FWD · Open Diff',
      chassisFeel: {
        en: 'Steady, Predictable Compact MPV Handling',
        de: 'Sicheres, berechenbares Van-Fahrverhalten',
        ru: 'Устойчивое и понятное поведение минивэна'
      },
      tractionDiff: {
        en: 'FWD · Electronic Traction Control (TC)',
        de: 'FWD · Traktionskontrolle (TC)',
        ru: 'FWD · Антипробуксовка (TC)'
      },
      braking1000: '~37.5 m',
      brakeSetup: '@discs4',
      valueRetention: '@retMod',
      resaleDemand: '@demSteady'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'Opel F17 5-Speed Manual (cable-shifted)', de: 'Opel F17 5-Gang-Schaltgetriebe (Seilzug)', ru: 'МКПП Opel F17 (5 ступеней, тросовый привод)' } },
            { k: 'gearsStages', v: { en: '5 Forward + Reverse', de: '5 Vorwärtsgänge + Rückwärtsgang', ru: '5 передач вперёд + задняя' } },
            { k: 'fluidService', v: { en: 'GM 1940182 Gear Oil (~1.6 L · ~100,000 km)', de: 'GM-Getriebeöl (~1,6 L · ~100.000 km)', ru: 'Масло GM (~1,6 л · ~100 тыс. км)' } }
          ],
          note: {
            en: 'Robust everyday 5-speed manual paired to the 1.6L and 1.8L petrol engines; refresh oil around 100k km.',
            de: 'Solides 5-Gang-Schaltgetriebe für 1.6L- und 1.8L-Benziner; Getriebeöl um 100.000 km erneuern.',
            ru: 'Крепкая 5-ступенчатая механика для бензиновых 1.6 и 1.8; масло желательно обновлять раз в 100 тыс. км.'
          }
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
        electronicsRisk: {
          specs: [
            { k: 'elecArch', v: { en: 'GM CAN-Bus · CIM Steering Column Module', de: 'GM CAN-Bus · CIM-Lenksäulenmodul', ru: 'Шина GM CAN · Модуль рулевой колонки CIM' } },
            { k: 'powerSteering', v: { en: 'Electro-Hydraulic Power Steering (EHPS)', de: 'Elektrohydraulische Servolenkung (EHPS)', ru: 'Электрогидроусилитель руля (EHPS)' } },
            { k: 'highRiskModules', v: { en: 'CIM Module, Rear Door Wiring Loom, Alternator', de: 'CIM-Modul, Türkabelbaum hinten, Lichtmaschine', ru: 'Модуль CIM, жгуты задних дверей, генератор' } }
          ],
          note: {
            en: 'Check horn/steering-wheel buttons for early CIM faults and inspect rear door rubber bellows for cracked wires.',
            de: 'Hupe und Lenkradtasten auf CIM-Fehler prüfen sowie Gummitüllen der Fondtüren auf Kabelbruch kontrollieren.',
            ru: 'Проверьте работу сигнала и кнопок руля (CIM) и осмотрите гофры задних дверей на перелом проводов.'
          }
        }
      },
      rideNoiseComfort: {
        rideTuning: {
          specs: [{ k: 'damperSetup', v: { en: 'MacPherson Front / Torsion-Beam Rear (IDS+ Opt.)', de: 'MacPherson vorn / Verbundlenker hinten (IDS+ opt.)', ru: 'McPherson спереди / Балка сзади (опц. IDS+)' } }],
          note: {
            en: 'Supple over long motorway joints; rare IDS+ adaptive dampers are costly to replace when worn.',
            de: 'Ruhig auf langen Autobahnetappen; seltene IDS+-Adaptivdämpfer sind beim Austausch teuer.',
            ru: 'Комфортна на трассе; редкие адаптивные амортизаторы IDS+ дороги при замене.'
          }
        },
        highwayNoise: {
          specs: [{ k: 'cabinNoise130', v: { en: '~71 dB(A) at 130 km/h', de: '~71 dB(A) bei 130 km/h', ru: '~71 дБ(А) при 130 км/ч' } }],
          note: {
            en: 'Audible wind noise around large mirrors and short 5th-gear revs on base petrol models above 120 km/h.',
            de: 'Spürbare Windgeräusche an den Spiegeln und hohes Drehzahlniveau bei 5-Gang-Benzinern ab 120 km/h.',
            ru: 'Заметный шум ветра от зеркал и повышенные обороты на 5-й передаче у базовых бензиновых версий.'
          }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [{ k: 'dashTrim', v: { en: 'Soft-Touch Dash · Silver/Piano Console Trim', de: 'Soft-Touch-Armaturenbrett · Silber-/Klavierlack-Blenden', ru: 'Мягкая панель · Серебристые/глянцевые вставки' } }],
          note: {
            en: 'Hard-wearing family plastics age well; watch peeling lacquer on steering wheel spokes and armrest switches.',
            de: 'Strapazierfähige Familien-Materialien; bei hohen Laufleistungen nutzt sich der Softlack an Tasten etwas ab.',
            ru: 'Практичный салон хорошо держится с годами; со временем может стираться покрытие кнопок.'
          }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [
            { k: 'turningDiam', v: '11.1 m' },
            { k: 'bodyDimensions', v: '4,467 × 1,801 mm' }
          ],
          note: {
            en: 'Shorter than most modern SUVs yet seats seven, making urban parking straightforward.',
            de: 'Kürzer als viele moderne SUVs und dennoch siebensitzig — gut für enge Innenstadt-Parklücken.',
            ru: 'Короче большинства современных кроссоверов, но вмещает семерых — удобно парковать в городе.'
          }
        },
        visibility: {
          specs: [{ k: 'sightlines', v: { en: 'Elevated View · Split Front A-Pillars', de: 'Erhöhte Sitzposition · Geteilte A-Säulen', ru: 'Высокая посадка · Двойные стойки спереди' } }],
          note: {
            en: 'Tall glasshouse gives great light; split A-pillars create a slight blind spot in tight city corners.',
            de: 'Große Fenster sorgen für viel Licht; die breite geteilte A-Säule fordert beim Abbiegen Aufmerksamkeit.',
            ru: 'Большие окна дают хороший обзор, но широкие передние стойки могут перекрывать обзор в поворотах.'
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
            en: 'Top-rated in its 2005 era with sturdy passenger cell; modern active radar assists were not yet available.',
            de: 'Sehr starkes 2005er-Crashtest-Ergebnis; moderne Radar-Assistenten gab es damals noch nicht.',
            ru: 'Отличный рейтинг краш-теста 2005 года, однако современных радарных ассистентов ещё не было.'
          }
        },
        safetyTech: {
          specs: [{ k: 'activeAssists', v: { en: '✓ ESP Plus · ✓ Brake Assist · Opt. AFL Bi-Xenon', de: '✓ ESP Plus · ✓ Bremsassistent · Opt. Bi-Xenon AFL', ru: '✓ ESP Plus · ✓ Помощь при торможении · Опц. AFL' } }],
          note: {
            en: 'ESP Plus with trailer stability logic was standard across most German-market models.',
            de: 'ESP Plus inklusive Anhängerstabilisierung gehörte auf dem deutschen Markt meist zur Serie.',
            ru: 'Система ESP Plus со стабилизацией прицепа шла в базе на большинстве европейских версий.'
          }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [{ k: 'wheelbase', v: '2,703 mm' }],
          note: {
            en: 'Generous 2nd-row headroom and sliding bench; 3rd-row fold-flat seats are best suited for children or short trips.',
            de: 'Viel Kopffreiheit und verschiebbare 2. Reihe; die 3. Sitzreihe eignet sich vor allem für Kinder oder Kurzstrecken.',
            ru: 'Много места над головой и сдвижной 2-й ряд; третий ряд подходит преимущественно детям или для коротких поездок.'
          }
        },
        isofixEntry: {
          specs: [{ k: 'isofixAccess', v: { en: '✓ 2× ISOFIX (Outer 2nd Row) · High Door Entry', de: '✓ 2× ISOFIX (2. Reihe außen) · Hoher Einstieg', ru: '✓ 2× ISOFIX (2-й ряд) · Высокая удобная посадка' } }],
          note: {
            en: 'Elevated seat height makes buckling child seats easy without bending low.',
            de: 'Die erhöhte Sitzposition erleichtert das Anschnallen von Kindern spürbar.',
            ru: 'Высокая посадка заметно облегчает установку детских кресел.'
          }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [{ k: 'bootUpDown', v: '645 L / 1,820 L (140 L w/ 7 Seats)' }],
          note: {
            en: 'Square, flat load floor and low bumper lip make loading strollers and bulky cargo effortless.',
            de: 'Rechteckiger, ebener Laderaum mit niedriger Ladekante — ideal für Kinderwagen und Urlaubsgepäck.',
            ru: 'Ровный прямоугольный пол и низкий порог упрощают погрузку колясок и крупного багажа.'
          }
        },
        seatUtility: {
          specs: [{ k: 'foldingMech', v: { en: 'Flex7 System (Fold-Flat 3rd Row + Sliding 2nd Row)', de: 'Flex7-System (versenkbare 3. Reihe + verschiebbare 2. Reihe)', ru: 'Flex7 (складной 3-й ряд в пол + сдвижной 2-й ряд)' } }],
          note: {
            en: 'Rearmost two seats disappear completely under the floor without removing heavy benches.',
            de: 'Die hintersten zwei Sitze verschwinden komplett im Boden — kein schweres Sitze-Ausbauen nötig.',
            ru: 'Два задних кресла полностью убираются в пол без необходимости снимать и хранить их в гараже.'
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
            en: 'Solid family payload reserve plus 75 kg roof load for holiday boxes and bikes.',
            de: 'Ordentliche Familien-Zuladung plus 75 kg Dachlast für Dachbox oder Fahrräder.',
            ru: 'Хороший запас грузоподъёмности и 75 кг на крышу для бокса или велосипедов.'
          }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [{ k: 'kerbWeight', v: '1,480 kg' }],
          note: {
            en: 'Tighter body control than softer French MPV rivals; safe, predictable front-drive balance.',
            de: 'Straffere Seitenneigung als weichere Van-Rivalen; sicheres, berechenbares Frontantriebs-Verhalten.',
            ru: 'Меньше кренов, чем у более мягких конкурентов-минивэнов; надёжная переднеприводная управляемость.'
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
        zafiraFlex7Space: {
          en: 'You need affordable 7-seat flexibility: The Flex7 third row folds flat into the floor in seconds with a huge 645 L 5-seat boot.',
          de: 'Du brauchst günstige 7-Sitzer-Variabilität: Die Flex7-Rückbank verschwindet sekundenschnell im Boden und bietet 645 L Kofferraum.',
          ru: 'Тебе нужен доступный 7-местный салон: Третий ряд Flex7 складывается в ровный пол за секунды, оставляя 645 л багажника.'
        },
        zafiraLowBudgetParts: {
          en: 'You want inexpensive DIY-friendly upkeep: Independent workshops know Opel parts inside out and spares stay very affordable.',
          de: 'Du willst günstige Wartung und Teile: Freie Werkstätten kennen den Zafira B in- und auswendig, Ersatzteile sind preiswert.',
          ru: 'Ты ценишь недорогой ремонт и запчасти: Сервисы хорошо знают конструкцию Opel, а детали стоят очень доступно.'
        },
        zafiraM32Warning: {
          en: 'You ignore early gearbox whine: 6-speed M32 manuals suffer bearing wear that causes costly €1,000–€1,600 rebuilds if neglected.',
          de: 'Du übersiehst Getriebe-Heulen: Das 6-Gang-M32 leidet häufig an Lagerschäden, die unbehandelt 1.000–1.600 € kosten.',
          ru: 'Ты не хочешь следить за шумом КПП: У 6-ст. механики M32 изнашиваются подшипники (ремонт €1 000–1 600).'
        },
        zafiraModernTech: {
          en: 'You expect modern driver assists: No lane-keep, adaptive cruise, emergency braking, or native Apple CarPlay existed in this era.',
          de: 'Du erwartest moderne Assistenzsysteme: Spurhalter, Abstandstempomat, Notbremsassistent oder CarPlay gab es damals nicht.',
          ru: 'Тебе нужны современные ассистенты: Удержания полосы, адаптивного круиза, автоторможения и CarPlay здесь нет.'
        },
        zafiraDirectPumpRisk: {
          en: 'You want low-risk petrol ownership: The 2.2 Direct needs E5 fuel, timing chain attention, and faces costly high-pressure pump failures.',
          de: 'Du willst sorgenfreie Benziner-Technik: Der 2.2 Direct verträgt kein E10 und leidet oft an Hochdruckpumpen- und Kettenschäden.',
          ru: 'Тебе нужен беспроблемный бензиновый мотор: 2.2 Direct боится топлива E10 и страдает от поломок ТНВД и цепей.'
        },
        zafiraTurboFun: {
          en: 'You want brisk sleeper family pace: The 2.0 Turbo pulls strongly on the autobahn while keeping full 7-seat practicality.',
          de: 'Du willst flottes Familien-Tempo: Der 2.0 Turbo schiebt auf der Autobahn souverän an und bleibt voll 7-sitzig.',
          ru: 'Ты хочешь быстрый семейный минивэн: 2.0 Turbo уверенно едет по трассе, сохраняя все 7 мест.'
        },
        zafiraTurboCosts: {
          en: 'You drive on a strict fuel budget: The 2.0 Turbo drinks 9.5–10.9 L/100km and asks for premium petrol under load.',
          de: 'Du achtest streng auf den Spritverbrauch: Der 2.0 Turbo schluckt 9,5–10,9 L/100km und liebt teureres Super Plus.',
          ru: 'Тебе важен скромный расход: 2.0 Turbo потребляет 9,5–10,9 л/100 км и любит качественный бензин.'
        },
        zafiraEuro5Diesel: {
          en: 'You want later facelift Euro 5 efficiency: The 1.7 CDTI drinks around 5.8–6.7 L/100km with broad 2008–2014 market choice.',
          de: 'Du suchst einen sparsamen Euro-5-Diesel: Der 1.7 CDTI begnügt sich mit 5,8–6,7 L/100km und bietet viele späte Baujahre.',
          ru: 'Ты ищешь экономичный дизель Euro 5: 1.7 CDTI расходует 5,8–6,7 л/100 км и широко представлен в рестайлинге.'
        },
        zafiraTorqueTow: {
          en: 'You pull heavier caravans or trailers: 1.9 CDTI torque and up to 1,500 kg braked towing outclass the smaller petrol units.',
          de: 'Du ziehst schwere Anhänger oder Wohnwagen: Das 1.9-CDTI-Drehmoment und bis zu 1.500 kg Anhängelast bieten Reserven.',
          ru: 'Ты возишь прицеп или караван: Тяга 1.9 CDTI и буксировка до 1 500 кг значительно увереннее базовых бензинов.'
        },
        zafiraModestPetrol: {
          en: 'You drive fully loaded in the mountains: Smaller naturally aspirated petrols need frequent downshifts when climbing with 7 people.',
          de: 'Du fährst oft voll beladen über Berge: Die kleineren Sauger brauchen mit 7 Personen viel Drehzahl und Schaltarbeit.',
          ru: 'Ты часто ездишь в горы с полной загрузкой: Атмосферным бензинам вшестером-всемером не хватает тяги на низах.'
        },
        zafiraEuro4Ban: {
          en: 'You commute into strict urban diesel zones: Euro 4 1.9 CDTI models face city-center bans in several German municipalities.',
          de: 'Du pendelst in strenge Umweltzonen: Euro-4-Diesel (1.9 CDTI) sind in manchen deutschen Innenstädten von Fahrverboten betroffen.',
          ru: 'Ты ездишь в строгие экологические зоны: Дизель 1.9 CDTI Euro 4 может попасть под городские ограничения в Германии.'
        }
      }
    },

    buyerFitGroups: {
      'petrol-na': {
        summary: {
          en: 'Honest, budget-friendly 7-seat family MPV with simple port-injected engines and predictable servicing.',
          de: 'Ehrlicher, günstiger 7-Sitzer mit simplen Saugmotoren und überschaubaren Werkstattkosten.',
          ru: 'Честный и доступный 7-местный минивэн с простыми атмосферниками и понятным обслуживанием.'
        },
        ideal: ['zafiraFlex7Space', 'globalSimpleNoTurbo', 'zafiraLowBudgetParts'],
        skip: ['zafiraModestPetrol', 'zafiraModernTech', 'globalHotHatchRunningCosts']
      },
      'petrol-direct': {
        summary: {
          en: 'Smooth 2.2L highway cruiser held back by high-pressure fuel pump, timing chain, and E10 sensitivity.',
          de: 'Kräftiger 2.2L-Reisebenziner, jedoch empfindlich bei Hochdruckpumpe, Steuerkette und E10-Kraftstoff.',
          ru: 'Тяговитый бензиновый 2.2, но с серьёзными рисками по ТНВД, цепям ГРМ и непереносимости E10.'
        },
        ideal: ['zafiraFlex7Space', 'globalPetrolCityZones', 'zafiraLowBudgetParts'],
        skip: ['zafiraDirectPumpRisk', 'zafiraM32Warning', 'zafiraModernTech']
      },
      'petrol-turbo': {
        summary: {
          en: 'Quick 200 HP family MPV blending sleeper motorway pace with full 7-seat practicality and higher fuel bills.',
          de: 'Flotter 200-PS-Familienvan mit souveränem Autobahn-Durchzug, vollen 7 Sitzen und höherem Verbrauch.',
          ru: 'Бодрый 200-сильный семейный минивэн с отличной динамикой и повышенным расходом топлива.'
        },
        ideal: ['zafiraTurboFun', 'zafiraFlex7Space', 'globalPetrolCityZones'],
        skip: ['zafiraTurboCosts', 'zafiraM32Warning', 'zafiraModernTech']
      },
      'diesel-17': {
        summary: {
          en: 'Economical facelift Euro 5 family diesel ideal for longer commutes if M32 bearings and DPF are healthy.',
          de: 'Sparsamer Euro-5-Familien-Diesel für längere Strecken — sofern M32-Getriebe und DPF intakt sind.',
          ru: 'Экономичный рестайлинговый дизель Euro 5 для дальних поездок при исправной КПП M32 и DPF.'
        },
        ideal: ['zafiraEuro5Diesel', 'globalDieselLongRange', 'zafiraFlex7Space'],
        skip: ['globalDieselShortTripRisk', 'zafiraM32Warning', 'zafiraModernTech']
      },
      'diesel-19': {
        summary: {
          en: 'Strong-pulling towing workhorse built for high mileage; pairing with the Aisin AF40 auto avoids M32 risks.',
          de: 'Zugstarker Langstrecken-Van für Anhängerbetrieb; die Aisin-AF40-Automatik umgeht das M32-Risiko.',
          ru: 'Тяговитый дизель для трассы и прицепа; автомат Aisin AF40 избавляет от слабых подшипников M32.'
        },
        ideal: ['zafiraTorqueTow', 'globalDieselLongRange', 'zafiraFlex7Space'],
        skip: ['zafiraEuro4Ban', 'globalDieselShortTripRisk', 'zafiraM32Warning']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Galvanized Shell — Check Lower Doors, Tailgate Bar & Subframe',
          strengths: [
            'Main outer body panels resist perforation well compared with early-2000s Opel generations.',
            'Simple torsion-beam rear axle has very few joints and stays inexpensive to refresh.'
          ],
          watchouts: [
            'Bubbling rust frequently starts under the chrome tailgate strip, rear wheel arches, and bottom door edges.',
            'Winter road salt accelerates surface corrosion on the front subframe, rear brake lines, and rear coil springs.'
          ],
          beforeYouBuy: [
            'Run a finger along the bottom seam of all four doors and under the chrome tailgate trim for paint bubbles.',
            'Check rear coil springs for snapped bottom coils and inspect rigid rear brake lines for rust flaking.',
            'Look at the front subframe edges underneath for heavy flaky corrosion.'
          ]
        },
        de: {
          headline: 'Verzinkte Basis — Türkanten, Heckklappenleiste & Achsträger prüfen',
          strengths: [
            'Große Außenbleche sind deutlich besser geschützt als bei älteren Opel-Generationen.',
            'Die schlichte Verbundlenker-Hinterachse ist robust, wartungsarm und günstig instand zu setzen.'
          ],
          watchouts: [
            'Rostblasen entstehen typischerweise unter der Chrom-Heckklappenleiste, an Radläufen und unteren Türkanten.',
            'Streusalz greift oft Vorderachsträger, hintere Bremsleitungen und die hinteren Fahrwerksfedern an.'
          ],
          beforeYouBuy: [
            'Alle unteren Türkanten sowie den Rand der Chrom-Heckklappenleiste auf Rostblasen abtasten.',
            'Hintere Schraubenfedern auf Federbruch prüfen und Bremsleitungen auf blättrigen Rost kontrollieren.',
            'Vorderachsträger von unten mit Taschenlampe auf Durchrostung oder starke Korrosion prüfen.'
          ]
        },
        ru: {
          headline: 'Оцинкованный кузов — проверьте кромки дверей, крышку багажника и подрамник',
          strengths: [
            'Основные кузовные панели намного лучше защищены от сквозной коррозии, чем у прошлых Opel.',
            'Простая задняя балка имеет минимум шарниров и очень недорого обслуживается.'
          ],
          watchouts: [
            'Вздутия краски часто появляются под хромированной планкой двери багажника, на арках и низе дверей.',
            'Зимние реагенты вызывают коррозию переднего подрамника, задних тормозных трубок и поломку задних пружин.'
          ],
          beforeYouBuy: [
            'Осмотрите нижние кромки всех дверей и место под хромированной накладкой багажника.',
            'Проверьте задние пружины на обломанные витки и тормозные трубки на следы ржавчины.',
            'Осмотрите снизу передний подрамник с фонариком на предмет слоистой коррозии.'
          ]
        }
      },
      electronicsReliability: {
        en: {
          headline: 'Generally Simple Bus — Watch CIM Module & Rear Door Looms',
          strengths: [
            'Physical dashboard controls avoid fragile capacitive panels or complex modern infotainment modules.',
            'Diagnostic parts and used GM control modules are widely available and inexpensive.'
          ],
          watchouts: [
            'Early 2005–2008 CIM steering column modules can cause horn failure with headlights on or intermittent wheel buttons.',
            'Rear door wiring harnesses crack inside the rubber door bellows, disabling power windows or central locking.'
          ],
          beforeYouBuy: [
            'Switch headlights on and press the horn while turning the steering wheel to test the CIM module.',
            'Test both rear power windows, speakers, and central locking while gently flexing the rubber door boot.',
            'Measure charging voltage with rear defroster and headlights active (alternators fail frequently on diesels).'
          ]
        },
        de: {
          headline: 'Überschaubare Elektrik — CIM-Modul & Türkabelbäume prüfen',
          strengths: [
            'Echte physische Schalter ohne anfällige Touch-Flächen oder teure Infotainment-Displays.',
            'Ersatz-Steuergeräte und Diagnose-Hilfe sind breit verfügbar und vergleichsweise günstig.'
          ],
          watchouts: [
            'Frühe CIM-Lenksäulenmodule (2005–2008) verursachen gelegentlich Hupen-Ausfall bei Licht oder tote Lenkradtasten.',
            'Kabelbrüche in den Gummitüllen der Fondtüren legen Fensterheber, Lautsprecher oder Zentralverriegelung lahm.'
          ],
          beforeYouBuy: [
            'Licht einschalten und beim Lenken kurz hupen, um das CIM-Modul auf Kontaktfehler zu testen.',
            'Beide hinteren Fensterheber, Lautsprecher und die Zentralverriegelung komplett durchtesten.',
            'Ladespannung bei eingeschalteter Heckscheibenheizung messen (Lichtmaschinen fallen bei Dieseln öfter aus).'
          ]
        },
        ru: {
          headline: 'Простая электрика — проверьте модуль CIM и проводку задних дверей',
          strengths: [
            'Физические кнопки и простой дисплей избавляют от дорогих поломок современных экранов.',
            'Диагностика и б/у блоки GM широко доступны и стоят недорого.'
          ],
          watchouts: [
            'Модуль рулевой колонки CIM на ранних машинах может вызывать отказ сигнала при включённых фарах.',
            'В резиновых гофрах задних дверей часто ломаются провода стеклоподъёмников и центрального замка.'
          ],
          beforeYouBuy: [
            'Включите фары и проверьте сигнал при повороте руля, а также все кнопки на рулевом колесе.',
            'Проверьте работу обоих задних стеклоподъёмников, динамиков и замков дверей.',
            'Проверьте напряжение зарядки под нагрузкой — генераторы на дизелях выходят из строя чаще среднего.'
          ]
        }
      }
    },

    dossierGroups: {
      'standard-chassis': ['buildQualityRust', 'electronicsReliability']
    },

    sharedGearboxes: {
      'f17-5mt': {
        category: 'manual',
        label: { en: '5-Speed Manual (F17)', de: '5-Gang-Schaltgetriebe (F17)', ru: '5-ст. Механика (F17)' },
        shortLabel: { en: '5-MT', de: '5-Gang', ru: '5-МКПП' },
        subLabel: { en: 'F17 · 5-Speed Manual', de: 'F17 · 5-Gang-Schaltgetriebe', ru: 'F17 · 5-ст. механика' },
        specOverrides: { gearbox: '@manual5', clutchDmf: '@singleClutch' },
        subStatDeltas: {
          transmissionDriveline: {
            score: 7.4,
            badges: {
              en: ['Reliable F17 5-MT', 'Solid Flywheel'],
              de: ['Solides F17-Getriebe', 'Ohne ZMS'],
              ru: ['Надёжная 5-МКПП F17', 'Без ДММ']
            }
          }
        }
      },
      'mta-5': {
        category: 'automatic',
        label: { en: '5-Speed Easytronic (MTA)', de: '5-Gang Easytronic (MTA)', ru: '5-ст. Робот Easytronic' },
        shortLabel: { en: 'MTA-5', de: 'Easytr.', ru: 'Робот' },
        subLabel: { en: 'Easytronic MTA-5 · Automated Manual', de: 'Easytronic MTA-5 · Automatisiertes Getriebe', ru: 'Easytronic MTA-5 · Робот' },
        specOverrides: {
          gearbox: { en: '5-Speed Easytronic (MTA)', de: '5-Gang Easytronic (MTA)', ru: '5-ст. Easytronic (робот)' },
          clutchDmf: '@singleClutch'
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 5.2,
            badges: {
              en: ['Jerky Shifts', 'Actuator Wear Risk'],
              de: ['Ruckige Schaltvorgänge', 'Aktuator-Risiko'],
              ru: ['Рывки при смене', 'Риск актуатора']
            }
          }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Opel Easytronic MTA-5 (Single-Clutch Automated)', de: 'Opel Easytronic MTA-5 (Automatisiertes Schaltgetriebe)', ru: 'Opel Easytronic MTA-5 (робот с 1 сцеплением)' } },
                { k: 'gearsStages', v: { en: '5 Forward + Reverse', de: '5 Vorwärtsgänge + Rückwärtsgang', ru: '5 передач вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'Actuator DOT4 Bleed every 2 yrs + Clutch Adapt.', de: 'Aktuator-Hydrauliköl alle 2 J. + Anlernen', ru: 'Жидкость актуатора раз в 2 года + адаптация' } }
              ],
              note: {
                en: 'Avoids torque-converter drag but shifts slowly; worn actuator brushes cause "F" dash faults.',
                de: 'Sparsamer als Wandlerautomatik, schaltet aber langsam; verschlissene Aktuator-Kohlen lösen F-Fehler aus.',
                ru: 'Экономичнее автомата, но переключает медленно; износ щёток актуатора вызывает ошибку «F».'
              }
            }
          }
        },
        dossier: {
          en: {
            headline: 'Budget Automated Manual — Watch "F" Actuator Faults & Clutch Creep',
            strengths: ['Keeps fuel economy close to the manual while removing the clutch pedal in city traffic.'],
            watchouts: ['Hydraulic clutch actuator brushes and shift motors wear between 100,000–160,000 km (€450–€850 repair).'],
            beforeYouBuy: ['Check for smooth stop-and-go creep without shuddering or warning letter "F" on the dash.']
          },
          de: {
            headline: 'Einfaches automatisiertes Getriebe — auf F-Fehler & Ruckeln achten',
            strengths: ['Sparsam wie ein Handschalter, nimmt im Stadtverkehr aber das Kuppeln ab.'],
            watchouts: ['Aktuator-Kohlebürsten und Stellmotoren verschleißen oft zwischen 100.000–160.000 km (450–850 €).'],
            beforeYouBuy: ['Anfahren im Stau ohne Rupfen und Display ohne blinkendes „F“ prüfen.']
          },
          ru: {
            headline: 'Бюджетный робот — следите за ошибкой «F» и рывками при старте',
            strengths: ['Расход близок к механике, но в пробках не нужно выжимать сцепление.'],
            watchouts: ['Щётки актуатора и моторчики сцепления часто изнашиваются к 100–160 тыс. км (€450–850).'],
            beforeYouBuy: ['Проверьте плавность трогания с места без вибраций и отсутствие символа «F» на панели.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '30,000 km / 2 yrs', de: '30.000 km / 2 Jahre', ru: '30 000 км / 2 года' },
              action: { en: 'Easytronic actuator fluid flush & clutch bite-point adaptation', de: 'Easytronic-Hydraulikflüssigkeit wechseln & Kupplung anlernen', ru: 'Замена жидкости актуатора и адаптация точки схватывания' },
              cost: '€110–€170'
            }
          ],
          critical: [
            {
              when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
              action: { en: 'Clutch actuator brush/motor rebuild', de: 'Easytronic-Aktuator-Instandsetzung', ru: 'Ремонт или замена щёток актуатора Easytronic' },
              cost: '€450–€850',
              risk: { en: 'No-start with "F" gear indicator', de: 'Startverweigerung mit „F“-Anzeige', ru: 'Отказ запуска с ошибкой «F»' },
              damage: '€850–€1,200'
            }
          ]
        }
      },
      'm32-6mt': {
        category: 'manual',
        label: { en: '6-Speed Manual (M32)', de: '6-Gang-Schaltgetriebe (M32)', ru: '6-ст. Механика (M32)' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'M32 · 6-Speed Manual', de: 'M32 · 6-Gang-Schaltgetriebe', ru: 'M32 · 6-ст. механика' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' },
        subStatDeltas: {
          transmissionDriveline: {
            score: 5.6,
            badges: {
              en: ['M32 Bearing Risk', '6th-Gear Whine Check'],
              de: ['M32-Lagerrisiko', 'Schalthebel prüfen'],
              ru: ['Риск подшипников M32', 'Слушать 5–6 передачу']
            }
          }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'GM/Fiat M32 6-Speed Manual (3-Shaft)', de: 'GM/Fiat M32 6-Gang-Schaltgetriebe (3-Wellen)', ru: 'МКПП GM/Fiat M32 (6 ступеней, 3 вала)' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärtsgänge + Rückwärtsgang', ru: '6 передач вперёд + задняя' } },
                { k: 'fluidService', v: { en: '2.4–2.6 L Overfill Spec (75W-85 · every 60k km)', de: '2,4–2,6 L Überfüllung (75W-85 · alle 60 Tkm)', ru: '2,4–2,6 л масла 75W-85 (раз в 60 тыс. км)' } }
              ],
              note: {
                en: 'Famous weak spot on Zafira B: undersized Timken bearings in early units wear fast under low oil fill.',
                de: 'Bekannteste Zafira-B-Schwachstelle: zu knappe Kegelrollenlager verschleißen bei geringer Ölfüllung rasch.',
                ru: 'Главное слабое место Zafira B: подшипники валов рано изнашиваются при малом уровне заводского масла.'
              }
            }
          }
        },
        dossier: {
          en: {
            headline: 'Known M32 Bearing Wear — Listen for Whine & Watch Shifter Movement',
            strengths: ['Crisp gearing ratios lower motorway engine speed on diesels and the 2.0 Turbo.'],
            watchouts: ['End-shaft bearings wear prematurely causing howling noise in 5th/6th gear (€1,000–€1,600 rebuild).'],
            beforeYouBuy: ['Accelerate and lift off in 1st, 5th, and 6th gear watching if the gear lever visibly jumps forward/back.']
          },
          de: {
            headline: 'Bekanntes M32-Lagerproblem — auf Heulen & wackelnden Hebel achten',
            strengths: ['Angenehm lange Autobahn-Übersetzung senkt Drehzahl und Verbrauch bei Diesel und 2.0 Turbo.'],
            watchouts: ['Kegelrollenlager im Endgehäuse verschleißen oft vorzeitig und heulen im 5./6. Gang (1.000–1.600 €).'],
            beforeYouBuy: ['Im 1., 5. und 6. Gang Lastwechsel fahren und beobachten, ob der Schalthebel deutlich vor- oder zurückspringt.']
          },
          ru: {
            headline: 'Известный износ подшипников M32 — проверяйте вой и ход рычага',
            strengths: ['Длинные передачи снижают обороты и расход на трассе у дизелей и 2.0 Turbo.'],
            watchouts: ['Подшипники валов часто гудят на 5-й и 6-й передаче; переборка обходится в €1 000–1 600.'],
            beforeYouBuy: ['На 1-й, 5-й и 6-й передаче посмотрите, не дёргается ли рычаг КПП при сбросе и нажатии газа.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
              action: { en: 'Preventive M32 oil refresh (slight overfill ~2.4–2.6 L)', de: 'Vorbeugender M32-Getriebeölwechsel (~2,4–2,6 L)', ru: 'Профилактическая замена масла M32 (~2,4–2,6 л)' },
              cost: '€140–€210'
            }
          ],
          critical: [
            {
              when: { en: '100,000–180,000 km', de: '100.000–180.000 km', ru: '100–180 тыс. км' },
              action: { en: 'M32 shaft bearing overhaul (updated bearings)', de: 'M32-Lagerschaden überholen (verstärkte Lager)', ru: 'Переборка и замена подшипников КПП M32' },
              cost: '€1,000–€1,600',
              risk: { en: 'Seized gearbox or cracked casing', de: 'Getriebeschaden oder Gehäuseriss', ru: 'Разрушение корпуса или заклинивание КПП' },
              damage: '€2,000–€2,800'
            }
          ]
        }
      },
      'af22-4at': {
        category: 'automatic',
        label: { en: '4-Speed Auto (Aisin AF22)', de: '4-Stufen-Automatik (Aisin AF22)', ru: '4-ст. Автомат (Aisin AF22)' },
        shortLabel: { en: '4-AT', de: '4-AT', ru: '4-АКПП' },
        subLabel: { en: 'Aisin AF22 · 4-Speed Torque Converter', de: 'Aisin AF22 · 4-Stufen-Wandlerautomatik', ru: 'Aisin AF22 · 4-ст. гидроавтомат' },
        specOverrides: {
          gearbox: { en: '4-Speed Torque Auto (AF22)', de: '4-Stufen-Wandlerautomatik (AF22)', ru: '4-ст. Автомат (AF22)' },
          clutchDmf: '@torqueConv'
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 7.0,
            badges: {
              en: ['Durable Aisin 4-AT', 'Avoids M32 Manual'],
              de: ['Robuste Aisin 4-AT', 'Umgeht M32-Risiko'],
              ru: ['Крепкий автомат AF22', 'Без риска M32']
            }
          }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Aisin AF22 4-Speed Hydraulic Torque Auto', de: 'Aisin AF22 4-Stufen-Wandlerautomatik', ru: 'Гидроавтомат Aisin AF22 (4 ступени)' } },
                { k: 'gearsStages', v: { en: '4 Forward + Reverse', de: '4 Vorwärtsgänge + Rückwärtsgang', ru: '4 передачи вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'ATF JWS 3309 (~60,000 km recommended)', de: 'ATF JWS 3309 (alle 60.000 km empfohlen)', ru: 'ATF JWS 3309 (рек. раз в 60 тыс. км)' } }
              ],
              note: {
                en: 'Older 4-speed design raises fuel use slightly, yet proves far sturdier than the M32 manual gearbox.',
                de: 'Ältere 4-Stufen-Technik erhöht den Verbrauch leicht, hält aber deutlich besser als das M32-Schaltgetriebe.',
                ru: 'Старая 4-ст. коробка чуть прожорливее, но заметно надёжнее механики M32.'
              }
            }
          }
        },
        dossier: {
          en: {
            headline: 'Old-School Aisin 4-Speed Auto — Tougher Than M32, Refresh ATF Regularly',
            strengths: ['Smooth torque-converter takeoff and complete immunity from M32 manual bearing failures.'],
            watchouts: ['Only four gears mean higher revs on the motorway and ~0.6 L/100km extra fuel burn.'],
            beforeYouBuy: ['Check transmission fluid color on dipstick (should be cherry red, not burnt brown).']
          },
          de: {
            headline: 'Solide 4-Stufen-Aisin-Automatik — robuster als M32, ATF wechseln',
            strengths: ['Sanftes Anfahren per Wandler und völlig frei von M32-Lagerschäden.'],
            watchouts: ['Nur vier Stufen sorgen für höhere Drehzahl auf der Autobahn und ca. 0,6 L/100km Mehrverbrauch.'],
            beforeYouBuy: ['ATF-Zustand prüfen und sanfte Schaltwechsel zwischen 1–4 warm testen.']
          },
          ru: {
            headline: 'Проверенный 4-ст. автомат Aisin — надёжнее M32, меняйте ATF вовремя',
            strengths: ['Плавный старт и полное отсутствие слабых подшипников механики M32.'],
            watchouts: ['Четыре передачи дают повышенные обороты на трассе и +0,6 л/100 км расхода.'],
            beforeYouBuy: ['Проверьте отсутствие рывков при переключениях на прогретой коробке.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
              action: { en: 'Aisin AF22 ATF drain & fill', de: 'Aisin-AF22-Automatiköl wechseln', ru: 'Замена масла ATF в АКПП Aisin AF22' },
              cost: '€240–€340'
            }
          ],
          critical: []
        }
      },
      'af40-6at': {
        category: 'automatic',
        label: { en: '6-Speed Auto (Aisin AF40)', de: '6-Stufen-Automatik (Aisin AF40)', ru: '6-ст. Автомат (Aisin AF40)' },
        shortLabel: { en: '6-AT', de: '6-AT', ru: '6-АКПП' },
        subLabel: { en: 'Aisin AF40 · 6-Speed Torque Converter', de: 'Aisin AF40 · 6-Stufen-Wandlerautomatik', ru: 'Aisin AF40 · 6-ст. гидроавтомат' },
        specOverrides: { gearbox: '@auto6', clutchDmf: '@torqueConv' },
        subStatDeltas: {
          transmissionDriveline: {
            score: 7.6,
            badges: {
              en: ['Strong Aisin AF40', 'Avoids M32 Manual'],
              de: ['Robuste Aisin AF40', 'Umgeht M32-Risiko'],
              ru: ['Крепкий Aisin AF40', 'Без риска M32']
            }
          }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Aisin TF-80SC (AF40) 6-Speed Torque Converter', de: 'Aisin TF-80SC (AF40) 6-Stufen-Wandlerautomatik', ru: 'Гидроавтомат Aisin TF-80SC (AF40, 6 ступеней)' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärtsgänge + Rückwärtsgang', ru: '6 передач вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'ATF JWS 3309 (~60,000 km recommended)', de: 'ATF JWS 3309 (alle 60.000 km empfohlen)', ru: 'ATF JWS 3309 (рек. раз в 60 тыс. км)' } }
              ],
              note: {
                en: 'Best gearbox choice on 1.9 CDTI models — completely bypasses M32 bearing and dual-mass flywheel bills.',
                de: 'Beste Getriebewahl beim 1.9 CDTI — umgeht sowohl M32-Lagerschäden als auch teure ZMS-Wechsel.',
                ru: 'Лучший выбор трансмиссии для 1.9 CDTI — нет ни подшипников M32, ни двухмассового маховика.'
              }
            }
          }
        },
        dossier: {
          en: {
            headline: 'Recommended Aisin AF40 6-Speed Auto — Keep Fluid Fresh Every 60k km',
            strengths: ['Smooth shifts, high torque rating, and avoids both M32 bearing wear and DMF replacement bills.'],
            watchouts: ['Neglected "lifetime" ATF can eventually wear the valve body causing 2–3 shift flares (€600–€1,200).'],
            beforeYouBuy: ['Warm the gearbox fully on a 15-minute test drive and check smooth D-to-R and 2–3 shifts.']
          },
          de: {
            headline: 'Empfohlene Aisin AF40 Automatik — Ölwechsel alle 60.000 km',
            strengths: ['Weiche Schaltwechsel, hohe Drehmomentreserve und kein M32- oder ZMS-Risiko.'],
            watchouts: ['Nie gewechseltes „Lifetime“-ATF kann auf Dauer den Schieberkasten verschleißen (600–1.200 €).'],
            beforeYouBuy: ['Getriebe auf 15-minütiger Probefahrt warmfahren und weiche D/R- sowie 2–3-Schaltungen prüfen.']
          },
          ru: {
            headline: 'Рекомендуемый автомат Aisin AF40 — меняйте масло каждые 60 000 км',
            strengths: ['Плавная работа, большой запас по моменту и отсутствие проблем с M32 и маховиком.'],
            watchouts: ['При отсутствии замены масла со временем страдает гидроблок с толчками 2–3 (€600–1 200).'],
            beforeYouBuy: ['На прогретой машине проверьте плавность переключений между D/R и с 2-й на 3-ю передачу.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
              action: { en: 'Aisin AF40 ATF drain & fill (Toyota T-IV / JWS 3309)', de: 'Aisin-AF40-Automatiköl-Wechsel (JWS 3309)', ru: 'Замена масла ATF JWS 3309 в АКПП Aisin AF40' },
              cost: '€280–€390'
            }
          ],
          critical: []
        }
      }
    },

    engines: [
      {
        id: '1.6-105',
        defaultGearboxId: 'f17-5mt',
        gearboxes: [{ id: 'f17-5mt', isDefault: true }],
        buyerFitGroup: 'petrol-na',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 105,
        drivetrain: 'FWD',
        engineBadge: '1.6L TWINPORT • 105 HP',
        engineSubLabel: {
          en: '1.6L Naturally Aspirated (07/2005–12/2007) • 5-MT • 150 Nm',
          de: '1.6L Sauger (07/2005–12/2007) • 5-Gang • 150 Nm',
          ru: '1.6L Атмосферник (07/2005–12/2007) • 5-МКПП • 150 Н·м'
        },
        originalMsrp: { en: '€19,995 New', de: '19.995 € Neu', ru: '€19 995 новый' },
        estUsedPrice: '€3,200',
        perkLabel: {
          en: 'Simple Budget 7-Seater • No Turbo or M32 Risk',
          de: 'Günstiger 7-Sitzer • Kein Turbo, kein M32',
          ru: 'Доступный 7-местный • Без турбины и M32'
        },
        remarkablePositives: {
          en: [
            'Simple naturally aspirated block with sturdy F17 manual',
            'Affordable entry price for full Flex7 7-seat practicality',
            'Wide 645 L boot with flat-folding third-row seats',
            'Predictable, composed chassis for city and school runs',
            'Low parts prices and very low annual road tax'
          ],
          de: [
            'Schlichter Sauger mit robustem F17-5-Gang-Getriebe',
            'Günstiger Einstieg in echte Flex7-7-Sitzer-Variabilität',
            'Großer 645-L-Kofferraum mit versenkbarer dritter Reihe',
            'Sicheres, berechenbares Fahrwerk für Stadt und Alltag',
            'Sehr günstige Ersatzteile und niedrige Kfz-Steuer'
          ],
          ru: [
            'Простой атмосферник в паре с надёжной МКПП F17',
            'Минимальная цена входа за полноценный 7-местный Flex7',
            'Крупный багажник 645 л и складной в пол 3-й ряд',
            'Предсказуемое шасси для города и семейных поездок',
            'Дешёвые запчасти и невысокий ежегодный налог'
          ]
        },
        notableNegatives: {
          en: [
            'Very slow 14.3s sprint strains when fully loaded',
            'High engine revs and wind noise above 120 km/h',
            'Heavy 7.6–8.6 L/100km petrol use for modest power',
            'Twinport intake flap wear and oil consumption risk',
            'No modern active safety assists or Euro 5 rating'
          ],
          de: [
            'Sehr zähe 14,3 s auf 100 km/h bei voller Beladung',
            'Hohes Drehzahlniveau und Windgeräusche ab 120 km/h',
            'Hoher Praxisverbrauch von 7,6–8,6 L/100km trotz wenig PS',
            'Twinport-Klappen-Verschleiß und möglicher Ölverbrauch',
            'Ohne moderne Fahrassistenten, nur Euro-4-Abgasnorm'
          ],
          ru: [
            'Очень медленный разгон 14,3 с при полной загрузке',
            'Высокие обороты и шум ветра выше 120 км/ч',
            'Высокий расход 7,6–8,6 л/100 км при скромной мощности',
            'Износ заслонок Twinport и возможный расход масла',
            'Нет современных ассистентов и только норма Euro 4'
          ]
        },
        specOverrides: {
          engineName: { en: '1.6L I4 Twinport (Z16XEP)', de: '1.6L Reihenvierzylinder Twinport (Z16XEP)', ru: '1.6L R4 Twinport (Z16XEP)' },
          forcedInduction: '@na',
          injection: '@port',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '1,000 kg',
          sprint0100: '14.3 s',
          topSpeed: '176 km/h',
          peakTorque: '150 Nm @ 3,900 rpm',
          passingPunch: { en: 'Slow · Needs High Revs', de: 'Träge · Braucht Drehzahl', ru: 'Слабая · Нужны обороты' },
          realWorldFuel: '7.6–8.6 L/100km',
          tankRange: '58 L (~715 km)',
          euroNorm: 'Euro 4',
          taxInsurance: '@tierLow',
          timingDrive: '@belt',
          serviceWear: '@tierLow'
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: { en: ['Simple NA Block', 'Check Twinport Flaps'], de: ['Schlichter Sauger', 'Twinport prüfen'], ru: ['Простой атмосферник', 'Проверить Twinport'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.6L I4 16V Twinport (Z16XEP)', de: '1.6L Reihenvierzylinder 16V Twinport (Z16XEP)', ru: '1.6L R4 16V Twinport (Z16XEP)' } },
                  { k: 'displacement', v: '1,598 cc' },
                  { k: 'output', v: { en: '77 kW (105 HP)', de: '77 kW (105 PS)', ru: '77 кВт (105 л.с.)' } }
                ],
                note: { en: 'Early Zafira B entry petrol; avoids turbo, DMF, and M32 issues.', de: 'Früher Basis-Benziner ohne Turbo, ZMS oder M32-Risiko.', ru: 'Базовый бензиновый мотор без турбины, ДММ и коробки M32.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Simple Entry Petrol — Watch Valve Cover PCV & Twinport Intake',
                strengths: [
                  'No turbocharger, dual-mass flywheel, or diesel particulate filter complexity.',
                  'Paired strictly to the dependable F17 5-speed manual gearbox.'
                ],
                watchouts: [
                  'Intake manifold Twinport flaps can rattle or stick over 130,000 km.',
                  'Ignition coil packs and thermostat housings are common inexpensive replacements.'
                ],
                beforeYouBuy: [
                  'Listen at idle for any ticking sound from the plastic intake manifold.',
                  'Verify documented timing belt replacement within the last 10 years or 150,000 km.',
                  'Check engine oil level and blue smoke on cold start for worn piston rings.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil, filter & spark plug care', cost: '€150–€210', ifIgnored: 'Rough idle & coil pack strain', damageCost: '€300+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Brake fluid flush & coolant thermostat check', cost: '€180–€260', ifIgnored: 'Slow warm-up or overheating', damageCost: '€500–€900' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Timing belt kit + water pump replacement', cost: '€380–€540', ifIgnored: 'Valve-piston collision', damageCost: '€1,800–€2,600' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Ignition coil cassette & valve cover membrane', cost: '€240–€380', ifIgnored: 'Misfires & oil burning', damageCost: '€700+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Twinport manifold cleaning/repair & clutch kit', cost: '€550–€850', ifIgnored: 'Check-engine light & slip', damageCost: '€1,100+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Oil consumption check & catalytic converter aging', cost: '€600–€1,100', ifIgnored: 'Failed emissions test', damageCost: '€1,500–€2,200' }
                ]
              },
              de: {
                headline: 'Schlichter Basis-Benziner — Kurbelgehäuseentlüftung & Twinport beachten',
                strengths: [
                  'Kein Turbolader, kein Zweimassenschwungrad und kein Partikelfilter.',
                  'Ausschließlich mit dem robusten F17-5-Gang-Getriebe kombiniert.'
                ],
                watchouts: [
                  'Twinport-Saugrohrklappen klappern oder klemmen ab ca. 130.000 km.',
                  'Zündmodul und Thermostatgehäuse zählen zu günstigen Standard-Defekten.'
                ],
                beforeYouBuy: [
                  'Im Leerlauf auf Klappergeräusche am Ansaugkrümmer achten.',
                  'Zahnriemenwechsel innerhalb der letzten 10 Jahre oder 150.000 km per Rechnung prüfen.',
                  'Ölstand und Abgas beim Kaltstart auf erhöhten Ölverbrauch kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel & Zündkerzen', cost: '150–210 €', ifIgnored: 'Unrunder Leerlauf', damageCost: '300 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Bremsflüssigkeit & Thermostat prüfen', cost: '180–260 €', ifIgnored: 'Überhitzung / schlechte Heizung', damageCost: '500–900 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Zahnriemen-Set inkl. Wasserpumpe wechseln', cost: '380–540 €', ifIgnored: 'Motorschaden bei Riss', damageCost: '1.800–2.600 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Zündmodul & Ventildeckel-Membran', cost: '240–380 €', ifIgnored: 'Zündaussetzer & Ölverlust', damageCost: '700 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Twinport-Ansaugbrücke & Kupplungssatz', cost: '550–850 €', ifIgnored: 'Motorkontrollleuchte & Schlupf', damageCost: '1.100 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Ölverbrauch prüfen & Katalysator', cost: '600–1.100 €', ifIgnored: 'AU nicht bestanden', damageCost: '1.500–2.200 €' }
                ]
              },
              ru: {
                headline: 'Простой базовый бензин — следите за Twinport и вентиляцией картера',
                strengths: [
                  'Нет турбины, двухмассового маховика и сажевого фильтра.',
                  'Сочетается исключительно с крепкой 5-ступенчатой МКПП F17.'
                ],
                watchouts: [
                  'Заслонки впуска Twinport нередко начинают стучать или клинить после 130 тыс. км.',
                  'Модуль зажигания и корпус термостата являются типичными недорогими заменами.'
                ],
                beforeYouBuy: [
                  'Послушайте на холостых, нет ли стрекота от впускного коллектора.',
                  'Убедитесь в замене ремня ГРМ за последние 10 лет или 150 тыс. км.',
                  'Проверьте уровень масла и отсутствие сизого дыма при холодном запуске.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное масло и свечи зажигания', cost: '€150–210', ifIgnored: 'Неровный холостой ход', damageCost: '€300+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Тормозная жидкость и термостат', cost: '€180–260', ifIgnored: 'Недогрев или перегрев', damageCost: '€500–900' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Замена ремня ГРМ и водяной помпы', cost: '€380–540', ifIgnored: 'Встреча клапанов при обрыве', damageCost: '€1 800–2 600' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Модуль зажигания и мембрана клапанной крышки', cost: '€240–380', ifIgnored: 'Пропуски и жор масла', damageCost: '€700+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Ремонт коллектора Twinport и сцепление', cost: '€550–850', ifIgnored: 'Ошибки и пробуксовка', damageCost: '€1 100+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Контроль расхода масла и катализатора', cost: '€600–1 100', ifIgnored: 'Провал замера выхлопа', damageCost: '€1 500–2 200' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.4, badges: { en: ['Reliable F17 5-MT', 'Solid Flywheel'], de: ['Solides F17-Getriebe', 'Ohne ZMS'], ru: ['Надёжная 5-МКПП F17', 'Без ДММ'] } },
          buildQualityRust: { score: 6.2, badges: { en: ['Galvanized Shell', 'Check Lower Doors'], de: ['Verzinkter Aufbau', 'Türkanten prüfen'], ru: ['Оцинковка кузова', 'Проверить двери'] } },
          electronicsReliability: { score: 6.5, badges: { en: ['Simple Controls', 'Watch CIM Module'], de: ['Einfache Bedienung', 'CIM prüfen'], ru: ['Простые кнопки', 'Проверить CIM'] } },
          rideNoiseComfort: { score: 6.3, badges: { en: ['Supple Ride', 'High Revs at 130'], de: ['Ruhige Federung', 'Hohe Drehzahl'], ru: ['Мягкая подвеска', 'Шум на трассе'] } },
          interiorQualityFeatures: { score: 6.6, badges: { en: ['Physical Dials', 'Dated Graphics'], de: ['Echte Drehregler', 'Älteres Display'], ru: ['Физ. крутилки', 'Простой экран'] } },
          visibilityManeuverability: { score: 7.3, badges: { en: ['High Seating', '11.1m Turning'], de: ['Hohe Sitzposition', '11,1m Wendekreis'], ru: ['Высокая посадка', 'Разворот 11,1м'] } },
          safetyProtection: { score: 6.4, badges: { en: ['5★ NCAP (2005)', 'No Modern AEB'], de: ['5★ NCAP (2005)', 'Kein Notbrems'], ru: ['5★ NCAP (2005)', 'Без автоторм.'] } },
          passengerSpaceErgonomics: { score: 8.6, badges: { en: ['Standard 7 Seats', 'Sliding 2nd Row'], de: ['7 Sitze Serie', 'Verschiebbar'], ru: ['7 мест в базе', 'Сдвижной ряд'] } },
          interiorBootSpace: { score: 9.7, badges: { en: ['645L / 1,820L', 'Flex7 Flat Floor'], de: ['645L / 1.820L', 'Flex7 eben'], ru: ['645 / 1 820 л', 'Ровный пол'] } },
          payloadTowing: { score: 6.8, badges: { en: ['550 kg Payload', '1,000 kg Braked'], de: ['550 kg Zuladung', '1.000 kg Zuglast'], ru: ['550 кг нагрузка', 'Прицеп 1 000 кг'] } },
          accelerationOvertaking: { score: 3.1, badges: { en: ['14.3s 0–100 km/h', '176 km/h Top'], de: ['14,3s 0–100 km/h', '176 km/h Vmax'], ru: ['14,3с до 100', '176 км/ч макс.'] } },
          midRangeTorquePassing: { score: 4.5, badges: { en: ['150 Nm Peak', 'Needs Downshifts'], de: ['150 Nm Max.', 'Drehzahl nötig'], ru: ['150 Н·м пик', 'Нужна пониж.'] } },
          handlingAgility: { score: 6.2, badges: { en: ['Steady MPV Feel', 'Safe Understeer'], de: ['Sicheres Van-Gefühl', 'Gutmütig'], ru: ['Устойчивый ван', 'Безопасная'] } },
          brakingPerformance: { score: 6.8, badges: { en: ['4× Discs · ~37.5m'], de: ['4× Scheiben · ~37,5m'], ru: ['4× диски · ~37,5м'] } },
          efficiencyFuel: { score: 5.5, badges: { en: ['7.6–8.6 L/100km', '58L · ~715 km'], de: ['7,6–8,6 L/100km', '58L · ~715 km'], ru: ['7,6–8,6 л/100 км', '58л · ~715 км'] } },
          taxInsuranceNorm: { score: 7.4, badges: { en: ['Euro 4 Petrol', 'Low Tax Tier'], de: ['Euro 4 Benziner', 'Günstige Steuer'], ru: ['Euro 4 бензин', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 7.8,
            badges: { en: ['Cheap OEM Parts', 'Belt Interval'], de: ['Günstige Teile', 'Zahnriemen'], ru: ['Дешёвые детали', 'Ремень ГРМ'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '120,000–150,000 km / 10 yrs', de: '120.000–150.000 km / 10 Jahre', ru: '120–150 тыс. км / 10 лет' },
                  action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemen-Set inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и водяной помпы' },
                  cost: '€380–€540'
                },
                {
                  when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 000 км / 6 лет' },
                  action: { en: 'F17 gearbox oil & coolant refresh', de: 'F17-Getriebeöl & Kühlmittel erneuern', ru: 'Замена масла МКПП F17 и антифриза' },
                  cost: '€150–€220'
                }
              ],
              critical: [
                {
                  when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' },
                  action: { en: 'Ignition coil cassette & thermostat housing', de: 'Zündmodul & Thermostatgehäuse', ru: 'Модуль зажигания и корпус термостата' },
                  cost: '€240–€380',
                  risk: { en: 'Misfires or coolant loss', de: 'Zündaussetzer oder Kühlmittelverlust', ru: 'Пропуски зажигания или утечка антифриза' },
                  damage: '€800–€1,400'
                },
                {
                  when: { en: '130,000–180,000 km', de: '130.000–180.000 km', ru: '130–180 тыс. км' },
                  action: { en: 'Twinport intake flap repair', de: 'Twinport-Ansaugbrücken-Reparatur', ru: 'Ремонт заслонок коллектора Twinport' },
                  cost: '€280–€520',
                  risk: { en: 'Check-engine light & lean running', de: 'MKL & unrunder Motorlauf', ru: 'Ошибка и неровная работа' },
                  damage: '€650–€950'
                }
              ]
            }
          },
          depreciationResale: { score: 6.4, badges: { en: ['Budget Floor', 'Steady 7-Seat Demand'], de: ['Preisboden erreicht', '7-Sitzer gesucht'], ru: ['Низкая цена', 'Спрос на 7 мест'] } }
        }
      },
      {
        id: '1.6-115',
        defaultGearboxId: 'f17-5mt',
        gearboxes: [{ id: 'f17-5mt', isDefault: true }],
        buyerFitGroup: 'petrol-na',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 115,
        drivetrain: 'FWD',
        engineBadge: '1.6L ECOTEC • 115 HP',
        engineSubLabel: {
          en: '1.6L Naturally Aspirated (01/2008–12/2014) • 5-MT • 155 Nm',
          de: '1.6L Sauger (01/2008–12/2014) • 5-Gang • 155 Nm',
          ru: '1.6L Атмосферник (01/2008–12/2014) • 5-МКПП • 155 Н·м'
        },
        originalMsrp: { en: '€21,490 New', de: '21.490 € Neu', ru: '€21 490 новый' },
        estUsedPrice: '€4,600',
        perkLabel: {
          en: 'Facelift Euro 5 • Simple F17 Gearbox',
          de: 'Facelift Euro 5 • Solides F17-Getriebe',
          ru: 'Рестайлинг Euro 5 • Простая МКПП F17'
        },
        remarkablePositives: {
          en: [
            'Facelift Euro 5 petrol with no Twinport flap issues',
            'Paired to the dependable F17 5-speed manual',
            'Full Flex7 7-seat folding versatility and 645 L boot',
            'Affordable upkeep and broad independent-garage know-how',
            'Clean city-zone access with low annual road tax'
          ],
          de: [
            'Facelift-Euro-5-Benziner ohne Twinport-Problematik',
            'Kombiniert mit dem haltbaren F17-5-Gang-Getriebe',
            'Volle Flex7-7-Sitzer-Variabilität und 645-L-Kofferraum',
            'Günstige Ersatzteile und einfache Wartung',
            'Problemlose Umweltzone und niedrige Kfz-Steuer'
          ],
          ru: [
            'Рестайлинговый бензин Euro 5 без проблемных заслонок Twinport',
            'В паре с крепкой 5-ступенчатой МКПП F17',
            'Полноценные 7 мест Flex7 и багажник 645 л',
            'Недорогие запчасти и простое обслуживание',
            'Чистый доступ в города и низкий налог'
          ]
        },
        notableNegatives: {
          en: [
            'Still sluggish 13.4s sprint with family on board',
            'Oil-cooler gaskets can leak oil into coolant circuit',
            'Short 5th gear keeps highway revs and noise high',
            'Thirsty 7.5–8.5 L/100km for modest everyday output',
            'No modern radar safety or driver-assistance tech'
          ],
          de: [
            'Weiterhin gemütliche 13,4 s auf 100 km/h voll beladen',
            'Ölkühler-Dichtungen mischen im Alter Öl ins Kühlwasser',
            'Kurzer 5. Gang sorgt für höhere Drehzahl ab 120 km/h',
            'Verbrauch von 7,5–8,5 L/100km für überschaubare Leistung',
            'Ohne moderne Notbrems- oder Abstandsassistenten'
          ],
          ru: [
            'Неспешный разгон 13,4 с с семьёй в салоне',
            'Прокладки маслоохладителя могут пустить масло в антифриз',
            'Короткая 5-я передача повышает шум на трассе',
            'Расход 7,5–8,5 л/100 км при скромной динамике',
            'Нет современных радарных ассистентов'
          ]
        },
        specOverrides: {
          engineName: { en: '1.6L I4 ECOTEC (Z16XER / A16XER)', de: '1.6L Reihenvierzylinder ECOTEC (Z16XER / A16XER)', ru: '1.6L R4 ECOTEC (Z16XER / A16XER)' },
          forcedInduction: '@na',
          injection: '@port',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '1,000 kg',
          sprint0100: '13.4 s',
          topSpeed: '185 km/h',
          peakTorque: '155 Nm @ 4,000 rpm',
          passingPunch: { en: 'Modest · Needs Downshifts', de: 'Mäßig · Braucht Drehzahl', ru: 'Умеренная · Нужны обороты' },
          realWorldFuel: '7.5–8.5 L/100km',
          tankRange: '58 L (~725 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierLow',
          timingDrive: '@belt',
          serviceWear: '@tierLow'
        },
        subStats: {
          powertrainDurability: {
            score: 7.7,
            badges: { en: ['No Twinport Flaps', 'Watch Oil Cooler'], de: ['Ohne Twinport', 'Ölkühler prüfen'], ru: ['Без Twinport', 'Маслоохладитель'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.6L I4 16V Variable Cam (A16XER)', de: '1.6L Reihenvierzylinder 16V (A16XER)', ru: '1.6L R4 16V (A16XER)' } },
                  { k: 'displacement', v: '1,598 cc' },
                  { k: 'output', v: { en: '85 kW (115 HP)', de: '85 kW (115 PS)', ru: '85 кВт (115 л.с.)' } }
                ],
                note: { en: 'Updated facelift petrol with dual cam phasers; reliable if oil is kept clean.', de: 'Überarbeiteter Facelift-Benziner mit Nockenwellenverstellern; solide bei frischem Öl.', ru: 'Обновлённый бензиновый мотор с фазовращателями; надёжен при свежем масле.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Improved Facelift Entry Petrol — Check Oil Cooler & Cam Phasers',
                strengths: [
                  'Replaces fragile Twinport flaps with a cleaner intake manifold and Euro 5 status.',
                  'Durable F17 5-speed manual keeps clutch and gearbox repair bills modest.'
                ],
                watchouts: [
                  'Heat-exchanger (oil cooler) gaskets harden around 100,000–140,000 km causing oil sludge in the expansion tank.',
                  'Variable cam phaser gears can rattle briefly on cold start if oil changes are stretched.'
                ],
                beforeYouBuy: [
                  'Open the coolant expansion tank (cold) and check for oily mayonnaise film or dark droplets.',
                  'Start the engine dead cold and listen 2–3 seconds for metallic rattle from the cam gears.',
                  'Confirm timing belt kit replacement within 10 years / 150,000 km.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual 5W-30 dexos2 oil & filter changes', cost: '€150–€210', ifIgnored: 'Cam phaser solenoid sludge', damageCost: '€450+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs & brake fluid service', cost: '€180–€250', ifIgnored: 'Coil pack stress & misfires', damageCost: '€350+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Oil-cooler gasket set & coolant flush', cost: '€340–€520', ifIgnored: 'Oil in cooling hoses', damageCost: '€850–€1,200' },
                  { tier: 'orange', km: '130,000–160,000 km / 8–10 yrs', action: 'Timing belt kit + water pump (+ check cam gears)', cost: '€420–€650', ifIgnored: 'Severe engine damage if belt snaps', damageCost: '€2,000–€2,800' },
                  { tier: 'orange', km: '160,000–210,000 km / 10–14 yrs', action: 'Ignition coil cassette, thermostat & clutch kit', cost: '€580–€860', ifIgnored: 'Misfires or slip', damageCost: '€1,100+' },
                  { tier: 'red', km: '210,000–250,000+ km / 13–16 yrs', action: 'Cam phaser gears & catalytic converter inspection', cost: '€650–€1,150', ifIgnored: 'Loud rattle or failed emissions', damageCost: '€1,600–€2,200' }
                ]
              },
              de: {
                headline: 'Verbesserter Facelift-Benziner — Ölkühler & Nockenwellenräder prüfen',
                strengths: [
                  'Keine empfindlichen Twinport-Klappen mehr und sauberer Euro-5-Status.',
                  'Das robuste F17-5-Gang-Getriebe hält Kupplungs- und Getriebekosten niedrig.'
                ],
                watchouts: [
                  'Ölkühler-Dichtungen verhärten meist nach 100.000–140.000 km (Öl im Ausgleichsbehälter).',
                  'Nockenwellenversteller klackern beim Kaltstart bei überzogenen Ölwechseln.'
                ],
                beforeYouBuy: [
                  'Kalten Kühlmittelbehälter öffnen und auf öligen Film oder braunen Schleim prüfen.',
                  'Kaltstart 3 Sekunden auf kurzes metallisches Klackern der Nockenwellenräder achten.',
                  'Zahnriemen-Rechnung (max. 10 Jahre / 150.000 km) zeigen lassen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel (5W-30 dexos2)', cost: '150–210 €', ifIgnored: 'Verstopfte Nockenwellen-Siebe', damageCost: '450 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen & Bremsflüssigkeit', cost: '180–250 €', ifIgnored: 'Zündmodul-Belastung', damageCost: '350 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Ölkühler-Dichtsatz & Kühlmittel spülen', cost: '340–520 €', ifIgnored: 'Aufgequollene Kühlerschläuche', damageCost: '850–1.200 €' },
                  { tier: 'orange', km: '130.000–160.000 km / 8–10 J.', action: 'Zahnriemen-Set inkl. Wasserpumpe', cost: '420–650 €', ifIgnored: 'Motorschaden bei Riss', damageCost: '2.000–2.800 €' },
                  { tier: 'orange', km: '160.000–210.000 km / 10–14 J.', action: 'Zündmodul, Thermostat & Kupplungssatz', cost: '580–860 €', ifIgnored: 'Aussetzer / Schlupf', damageCost: '1.100 €+' },
                  { tier: 'red', km: '210.000–250.000+ km / 13–16 J.', action: 'Nockenwellenversteller & Katalysator', cost: '650–1.150 €', ifIgnored: 'Rasseln / AU-Ausfall', damageCost: '1.600–2.200 €' }
                ]
              },
              ru: {
                headline: 'Улучшенный бензин рестайлинга — проверьте теплообменник и фазовращатели',
                strengths: [
                  'Убраны проблемные заслонки Twinport, добавлен класс Euro 5.',
                  'Крепкая 5-ст. механика F17 удерживает расходы на ремонт низкими.'
                ],
                watchouts: [
                  'Прокладки теплообменника дубеют к 100–140 тыс. км, пуская масло в антифриз.',
                  'Шестерни фазовращателей могут постукивать при холодном запуске на старом масле.'
                ],
                beforeYouBuy: [
                  'Откройте холодный расширительный бачок и проверьте отсутствие масляной плёнки.',
                  'При холодном пуске послушайте первые 3 секунды на наличие металлического стука.',
                  'Проверьте документ о замене ремня ГРМ (раз в 10 лет / 150 тыс. км).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла 5W-30 dexos2', cost: '€150–210', ifIgnored: 'Загрязнение клапанов фаз', damageCost: '€450+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи и тормозная жидкость', cost: '€180–250', ifIgnored: 'Нагрузка на модуль зажигания', damageCost: '€350+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Прокладки маслоохладителя и промывка ОЖ', cost: '€340–520', ifIgnored: 'Разбухание патрубков', damageCost: '€850–1 200' },
                  { tier: 'orange', km: '130–160 тыс. км / 8–10 лет', action: 'Комплект ремня ГРМ и водяная помпа', cost: '€420–650', ifIgnored: 'Капремонт при обрыве', damageCost: '€2 000–2 800' },
                  { tier: 'orange', km: '160–210 тыс. км / 10–14 лет', action: 'Модуль зажигания, термостат и сцепление', cost: '€580–860', ifIgnored: 'Пропуски / пробуксовка', damageCost: '€1 100+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Шестерни фазовращателей и катализатор', cost: '€650–1 150', ifIgnored: 'Стук и провал выхлопа', damageCost: '€1 600–2 200' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.4, badges: { en: ['Reliable F17 5-MT', 'Solid Flywheel'], de: ['Solides F17-Getriebe', 'Ohne ZMS'], ru: ['Надёжная 5-МКПП F17', 'Без ДММ'] } },
          buildQualityRust: { score: 6.5, badges: { en: ['Facelift Seals', 'Check Lower Doors'], de: ['Facelift-Schutz', 'Türkanten prüfen'], ru: ['Защита рестайла', 'Проверить двери'] } },
          electronicsReliability: { score: 6.8, badges: { en: ['Updated CIM Unit', 'Simple Controls'], de: ['Verbessertes CIM', 'Echte Tasten'], ru: ['Обновл. CIM', 'Физ. кнопки'] } },
          rideNoiseComfort: { score: 6.4, badges: { en: ['Supple Ride', 'High Revs at 130'], de: ['Ruhige Federung', 'Hohe Drehzahl'], ru: ['Мягкая подвеска', 'Шум на трассе'] } },
          interiorQualityFeatures: { score: 6.7, badges: { en: ['Physical Dials', 'Facelift Trim'], de: ['Echte Drehregler', 'Facelift-Dekor'], ru: ['Физ. крутилки', 'Декор рестайла'] } },
          visibilityManeuverability: { score: 7.3, badges: { en: ['High Seating', '11.1m Turning'], de: ['Hohe Sitzposition', '11,1m Wendekreis'], ru: ['Высокая посадка', 'Разворот 11,1м'] } },
          safetyProtection: { score: 6.5, badges: { en: ['5★ NCAP (2005)', 'No Modern AEB'], de: ['5★ NCAP (2005)', 'Kein Notbrems'], ru: ['5★ NCAP (2005)', 'Без автоторм.'] } },
          passengerSpaceErgonomics: { score: 8.6, badges: { en: ['Standard 7 Seats', 'Sliding 2nd Row'], de: ['7 Sitze Serie', 'Verschiebbar'], ru: ['7 мест в базе', 'Сдвижной ряд'] } },
          interiorBootSpace: { score: 9.7, badges: { en: ['645L / 1,820L', 'Flex7 Flat Floor'], de: ['645L / 1.820L', 'Flex7 eben'], ru: ['645 / 1 820 л', 'Ровный пол'] } },
          payloadTowing: { score: 6.8, badges: { en: ['550 kg Payload', '1,000 kg Braked'], de: ['550 kg Zuladung', '1.000 kg Zuglast'], ru: ['550 кг нагрузка', 'Прицеп 1 000 кг'] } },
          accelerationOvertaking: { score: 3.8, badges: { en: ['13.4s 0–100 km/h', '185 km/h Top'], de: ['13,4s 0–100 km/h', '185 km/h Vmax'], ru: ['13,4с до 100', '185 км/ч макс.'] } },
          midRangeTorquePassing: { score: 4.6, badges: { en: ['155 Nm Peak', 'Needs Downshifts'], de: ['155 Nm Max.', 'Drehzahl nötig'], ru: ['155 Н·м пик', 'Нужна пониж.'] } },
          handlingAgility: { score: 6.2, badges: { en: ['Steady MPV Feel', 'Safe Understeer'], de: ['Sicheres Van-Gefühl', 'Gutmütig'], ru: ['Устойчивый ван', 'Безопасная'] } },
          brakingPerformance: { score: 6.8, badges: { en: ['4× Discs · ~37.5m'], de: ['4× Scheiben · ~37,5m'], ru: ['4× диски · ~37,5м'] } },
          efficiencyFuel: { score: 5.6, badges: { en: ['7.5–8.5 L/100km', '58L · ~725 km'], de: ['7,5–8,5 L/100km', '58L · ~725 km'], ru: ['7,5–8,5 л/100 км', '58л · ~725 км'] } },
          taxInsuranceNorm: { score: 7.7, badges: { en: ['Euro 5 Petrol', 'Low Tax Tier'], de: ['Euro 5 Benziner', 'Günstige Steuer'], ru: ['Euro 5 бензин', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 7.9,
            badges: { en: ['Cheap OEM Parts', 'Belt Interval'], de: ['Günstige Teile', 'Zahnriemen'], ru: ['Дешёвые детали', 'Ремень ГРМ'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '120,000–150,000 km / 10 yrs', de: '120.000–150.000 km / 10 Jahre', ru: '120–150 тыс. км / 10 лет' },
                  action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemen-Set inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и водяной помпы' },
                  cost: '€420–€600'
                },
                {
                  when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 000 км / 6 лет' },
                  action: { en: 'F17 gearbox oil & coolant refresh', de: 'F17-Getriebeöl & Kühlmittel erneuern', ru: 'Замена масла МКПП F17 и антифриза' },
                  cost: '€150–€220'
                }
              ],
              critical: [
                {
                  when: { en: '100,000–140,000 km', de: '100.000–140.000 km', ru: '100–140 тыс. км' },
                  action: { en: 'Oil-cooler heat-exchanger gasket kit', de: 'Ölkühler-Dichtsatz erneuern', ru: 'Замена прокладок маслоохладителя' },
                  cost: '€340–€520',
                  risk: { en: 'Oil contaminating cooling hoses', de: 'Öl im Kühlkreislauf / Schläuche', ru: 'Масло в системе охлаждения' },
                  damage: '€850–€1,200'
                },
                {
                  when: { en: '140,000–200,000 km', de: '140.000–200.000 km', ru: '140–200 тыс. км' },
                  action: { en: 'Cam phaser gears & ignition coil cassette', de: 'Nockenwellenversteller & Zündmodul', ru: 'Шестерни фазовращателей и модуль зажигания' },
                  cost: '€480–€780',
                  risk: { en: 'Rough cold starts & misfires', de: 'Kaltstart-Rasseln & Aussetzer', ru: 'Стук на холодную и пропуски' },
                  damage: '€950–€1,300'
                }
              ]
            }
          },
          depreciationResale: { score: 6.4, badges: { en: ['Facelift Demand', 'Solid Value'], de: ['Facelift gefragt', 'Preisstabil'], ru: ['Спрос на рестайл', 'Ликвидность'] } }
        }
      },
      {
        id: '1.8-140',
        isDefault: true,
        defaultGearboxId: 'f17-5mt',
        gearboxes: [
          { id: 'f17-5mt', isDefault: true },
          {
            id: 'mta-5',
            estUsedPrice: '€5,000',
            specOverrides: {
              sprint0100: '12.5 s',
              topSpeed: '197 km/h',
              realWorldFuel: '7.6–8.6 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 4.8,
                badges: { en: ['12.5s 0–100 km/h', 'Slow MTA Shifts'], de: ['12,5s 0–100 km/h', 'Langsame MTA'], ru: ['12,5с до 100', 'Медленный робот'] }
              },
              efficiencyFuel: {
                score: 5.5,
                badges: { en: ['7.6–8.6 L/100km', '58L · ~715 km'], de: ['7,6–8,6 L/100km', '58L · ~715 km'], ru: ['7,6–8,6 л/100 км', '58л · ~715 км'] }
              }
            }
          }
        ],
        buyerFitGroup: 'petrol-na',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 140,
        drivetrain: 'FWD',
        engineBadge: '1.8L ECOTEC • 140 HP',
        engineSubLabel: {
          en: '1.8L Naturally Aspirated (07/2005–12/2014) • 5-MT / MTA • 175 Nm',
          de: '1.8L Sauger (07/2005–12/2014) • 5-Gang / MTA • 175 Nm',
          ru: '1.8L Атмосферник (07/2005–12/2014) • 5-МКПП / Робот • 175 Н·м'
        },
        originalMsrp: { en: '€22,990 New', de: '22.990 € Neu', ru: '€22 990 новый' },
        estUsedPrice: '€5,200',
        perkLabel: {
          en: 'Sweet-Spot Family Engine • F17 Manual & Flex7',
          de: 'Preis-Leistungs-Sieger • Robustes F17 & Flex7',
          ru: 'Оптимальный выбор • Крепкая МКПП F17 и Flex7'
        },
        remarkablePositives: {
          en: [
            'Best-all-round Zafira B petrol balancing pace and simplicity',
            'Sturdy F17 5-speed manual completely avoids M32 bearing risk',
            'Flex7 7-seat folding versatility with huge 645 L 5-seat boot',
            'Clean Euro 5 petrol status on later facelift models',
            'Affordable DIY-friendly parts and strong resale demand'
          ],
          de: [
            'Bester Allround-Benziner aus ausreichend Kraft und Schlichtheit',
            'Das robuste F17-5-Gang-Getriebe umgeht das M32-Lagerproblem',
            'Flexible Flex7-7-Sitzer-Technik mit großem 645-L-Kofferraum',
            'Sauberer Euro-5-Status bei späteren Facelift-Baujahren',
            'Günstige Ersatzteile und gute Nachfrage auf dem Gebrauchtmarkt'
          ],
          ru: [
            'Лучший универсальный бензин по балансу динамики и надёжности',
            'Крепкая 5-ст. механика F17 полностью лишена проблем M32',
            'Удобный 7-местный салон Flex7 и багажник 645 л',
            'Чистый класс Euro 5 на рестайлинговых машинах',
            'Доступные запчасти и стабильный спрос на вторичке'
          ]
        },
        notableNegatives: {
          en: [
            'Oil-cooler gaskets and cam phasers age past 100,000 km',
            'Short 5th gear keeps highway cruising loud above 120 km/h',
            'Real-world 7.9–8.9 L/100km petrol consumption is noticeable',
            'Avoid jerky Easytronic MTA-5 in favor of the F17 manual',
            'Lacks modern emergency braking or adaptive cruise assists'
          ],
          de: [
            'Ölkühler-Dichtungen und Nockenwellenräder altern ab 100 Tkm',
            'Kurzer 5. Gang hält Autobahndrehzahl und Geräusch höher',
            'Praxisverbrauch von 7,9–8,9 L/100km ist deutlich spürbar',
            'Ruckige Easytronic-MTA meiden und zum F17-Handschalter greifen',
            'Keine modernen Notbrems- oder Abstandsassistenten'
          ],
          ru: [
            'Прокладки маслоохладителя и фазовращатели устают после 100 тыс. км',
            'Короткая 5-я передача повышает шум и обороты на трассе',
            'Реальный расход 7,9–8,9 л/100 км ощутим на дальних поездках',
            'Робот Easytronic лучше избегать в пользу механики F17',
            'Нет современных ассистентов безопасности'
          ]
        },
        specOverrides: {
          engineName: { en: '1.8L I4 ECOTEC (Z18XER / A18XER)', de: '1.8L Reihenvierzylinder ECOTEC (Z18XER / A18XER)', ru: '1.8L R4 ECOTEC (Z18XER / A18XER)' },
          forcedInduction: '@na',
          injection: '@port',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '1,200 kg',
          sprint0100: '11.5 s',
          topSpeed: '197 km/h',
          peakTorque: '175 Nm @ 3,800 rpm',
          passingPunch: { en: 'Adequate · Smooth Mid-Range', de: 'Ordentlich · Gleichmäßig', ru: 'Достаточная · Ровная' },
          realWorldFuel: '7.9–8.9 L/100km',
          tankRange: '58 L (~690 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierLowMod',
          timingDrive: '@belt',
          serviceWear: '@tierLow'
        },
        subStats: {
          powertrainDurability: {
            score: 7.9,
            badges: { en: ['Sweet-Spot Z18/A18', 'Watch Oil Cooler'], de: ['Bester Sauger', 'Ölkühler prüfen'], ru: ['Лучший бензин', 'Маслоохладитель'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.8L I4 16V Variable Cam (Z18XER / A18XER)', de: '1.8L Reihenvierzylinder 16V (Z18XER / A18XER)', ru: '1.8L R4 16V (Z18XER / A18XER)' } },
                  { k: 'displacement', v: '1,796 cc' },
                  { k: 'output', v: { en: '103 kW (140 HP)', de: '103 kW (140 PS)', ru: '103 кВт (140 л.с.)' } }
                ],
                note: { en: 'Proven Opel family petrol — stronger than 1.6L while keeping the dependable F17 manual.', de: 'Bewährter Opel-Familienbenziner — spürbar kräftiger als der 1.6er mit haltbarem F17-Getriebe.', ru: 'Проверенный семейный мотор — заметно бодрее 1.6 с надёжной МКПП F17.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Zafira B Sweet Spot — Durable Port-Injected 1.8L When Serviced On Time',
                strengths: [
                  'Enough real-world power for seven passengers without turbo, DPF, or high-pressure injector risks.',
                  'Paired to the tough F17 5-speed manual (skip the optional Easytronic MTA).'
                ],
                watchouts: [
                  'Oil-cooler gaskets harden with age and leak oil directly into the cooling reservoir.',
                  'Variable cam phaser gears rattle briefly on cold starts if oil intervals were stretched past 15,000 km.'
                ],
                beforeYouBuy: [
                  'Inspect inside the cold coolant expansion tank for oily slick or brown sludge.',
                  'Listen to a dead-cold start for 2–3 seconds for metallic cam-phaser clatter.',
                  'Verify timing belt kit invoice (every 10 yrs / 150,000 km) and prefer F17 manual over Easytronic.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual 5W-30 dexos2 oil & filter service', cost: '€160–€220', ifIgnored: 'Cam solenoid varnish', damageCost: '€450+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs & brake fluid flush', cost: '€190–€260', ifIgnored: 'Ignition coil overload', damageCost: '€350+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Oil-cooler gasket kit & coolant flush', cost: '€340–€520', ifIgnored: 'Swollen coolant hoses', damageCost: '€850–€1,200' },
                  { tier: 'orange', km: '130,000–160,000 km / 8–10 yrs', action: 'Timing belt kit + water pump (+ inspect cam gears)', cost: '€420–€650', ifIgnored: 'Belt snap engine failure', damageCost: '€2,000–€2,800' },
                  { tier: 'orange', km: '160,000–210,000 km / 10–14 yrs', action: 'Thermostat housing, ignition coil & clutch kit', cost: '€580–€860', ifIgnored: 'Misfires or slip', damageCost: '€1,100+' },
                  { tier: 'red', km: '210,000–250,000+ km / 13–16 yrs', action: 'Cam phaser gears & valve-cover PCV membrane', cost: '€580–€980', ifIgnored: 'Loud rattle & oil leaks', damageCost: '€1,500–€2,200' }
                ]
              },
              de: {
                headline: 'Zafira-B-Empfehlung — solider 1.8L-Sauger bei pünktlichem Ölwechsel',
                strengths: [
                  'Ausreichend Kraft für sieben Personen ohne Turbo-, DPF- oder Injektor-Risiken.',
                  'Mit dem haltbaren F17-5-Gang-Getriebe kombiniert (Easytronic-MTA besser meiden).'
                ],
                watchouts: [
                  'Ölkühler-Dichtungen härten aus und drücken Öl direkt ins Kühlmittel.',
                  'Nockenwellenversteller klackern beim Kaltstart bei überzogenen Ölwechseln.'
                ],
                beforeYouBuy: [
                  'Kalten Kühlmittelbehälter auf Ölfilm oder braunen Schleim prüfen.',
                  'Motor absolut kalt starten und 3 Sekunden auf kurzes metallisches Klackern achten.',
                  'Zahnriemen-Nachweis (alle 10 J. / 150.000 km) prüfen und Handschalter bevorzugen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel (5W-30 dexos2)', cost: '160–220 €', ifIgnored: 'Ölschlamm an Steuersieben', damageCost: '450 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen & Bremsflüssigkeit', cost: '190–260 €', ifIgnored: 'Zündmodul-Ausfall', damageCost: '350 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Ölkühler-Dichtsatz & Kühlmittel spülen', cost: '340–520 €', ifIgnored: 'Defekte Kühlerschläuche', damageCost: '850–1.200 €' },
                  { tier: 'orange', km: '130.000–160.000 km / 8–10 J.', action: 'Zahnriemen-Set inkl. Wasserpumpe', cost: '420–650 €', ifIgnored: 'Motorschaden bei Riss', damageCost: '2.000–2.800 €' },
                  { tier: 'orange', km: '160.000–210.000 km / 10–14 J.', action: 'Thermostat, Zündmodul & Kupplungssatz', cost: '580–860 €', ifIgnored: 'Aussetzer / Schlupf', damageCost: '1.100 €+' },
                  { tier: 'red', km: '210.000–250.000+ km / 13–16 J.', action: 'Nockenwellenversteller & Ventildeckel-Membran', cost: '580–980 €', ifIgnored: 'Rasseln / Ölverlust', damageCost: '1.500–2.200 €' }
                ]
              },
              ru: {
                headline: 'Оптимальный Zafira B — надёжный 1.8 при своевременной замене масла',
                strengths: [
                  'Хватает мощности для 7 пассажиров без турбины, DPF и дорогих форсунок.',
                  'Идёт с надёжной 5-ст. механикой F17 (робот Easytronic лучше пропустить).'
                ],
                watchouts: [
                  'Прокладки теплообменника со временем пускают масло в бачок антифриза.',
                  'Шестерни фазовращателей стучат на холодную при редкой замене масла.'
                ],
                beforeYouBuy: [
                  'Проверьте холодный бачок антифриза на следы масла и эмульсии.',
                  'Запустите холодный мотор и послушайте первые 3 секунды на стук фазовращателей.',
                  'Проверьте замену ремня ГРМ (10 лет / 150 тыс. км) и выбирайте МКПП F17.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное масло 5W-30 dexos2', cost: '€160–220', ifIgnored: 'Засорение сеточек клапанов', damageCost: '€450+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи и тормозная жидкость', cost: '€190–260', ifIgnored: 'Отказ модуля зажигания', damageCost: '€350+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Прокладки маслоохладителя и промывка ОЖ', cost: '€340–520', ifIgnored: 'Порча патрубков ОЖ', damageCost: '€850–1 200' },
                  { tier: 'orange', km: '130–160 тыс. км / 8–10 лет', action: 'Комплект ремня ГРМ и помпа', cost: '€420–650', ifIgnored: 'Капремонт при обрыве', damageCost: '€2 000–2 800' },
                  { tier: 'orange', km: '160–210 тыс. км / 10–14 лет', action: 'Термостат, модуль зажигания и сцепление', cost: '€580–860', ifIgnored: 'Пропуски / пробуксовка', damageCost: '€1 100+' },
                  { tier: 'red', km: '210–250+ тыс. км / 13–16 лет', action: 'Фазовращатели и мембрана клапанной крышки', cost: '€580–980', ifIgnored: 'Стук и течи масла', damageCost: '€1 500–2 200' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.4, badges: { en: ['Reliable F17 5-MT', 'Solid Flywheel'], de: ['Solides F17-Getriebe', 'Ohne ZMS'], ru: ['Надёжная 5-МКПП F17', 'Без ДММ'] } },
          buildQualityRust: { score: 6.5, badges: { en: ['Galvanized Shell', 'Check Lower Doors'], de: ['Verzinkter Aufbau', 'Türkanten prüfen'], ru: ['Оцинковка кузова', 'Проверить двери'] } },
          electronicsReliability: { score: 6.8, badges: { en: ['Simple Controls', 'Watch CIM Module'], de: ['Einfache Bedienung', 'CIM prüfen'], ru: ['Простые кнопки', 'Проверить CIM'] } },
          rideNoiseComfort: { score: 6.5, badges: { en: ['Supple Ride', 'Short 5th Gear'], de: ['Ruhige Federung', 'Kurzer 5. Gang'], ru: ['Мягкая подвеска', 'Короткая 5-я'] } },
          interiorQualityFeatures: { score: 6.7, badges: { en: ['Physical Dials', 'Durable Cabin'], de: ['Echte Drehregler', 'Robustes Cockpit'], ru: ['Физ. крутилки', 'Практичный салон'] } },
          visibilityManeuverability: { score: 7.3, badges: { en: ['High Seating', '11.1m Turning'], de: ['Hohe Sitzposition', '11,1m Wendekreis'], ru: ['Высокая посадка', 'Разворот 11,1м'] } },
          safetyProtection: { score: 6.5, badges: { en: ['5★ NCAP (2005)', 'No Modern AEB'], de: ['5★ NCAP (2005)', 'Kein Notbrems'], ru: ['5★ NCAP (2005)', 'Без автоторм.'] } },
          passengerSpaceErgonomics: { score: 8.6, badges: { en: ['Standard 7 Seats', 'Sliding 2nd Row'], de: ['7 Sitze Serie', 'Verschiebbar'], ru: ['7 мест в базе', 'Сдвижной ряд'] } },
          interiorBootSpace: { score: 9.7, badges: { en: ['645L / 1,820L', 'Flex7 Flat Floor'], de: ['645L / 1.820L', 'Flex7 eben'], ru: ['645 / 1 820 л', 'Ровный пол'] } },
          payloadTowing: { score: 7.3, badges: { en: ['550 kg Payload', '1,200 kg Braked'], de: ['550 kg Zuladung', '1.200 kg Zuglast'], ru: ['550 кг нагрузка', 'Прицеп 1 200 кг'] } },
          accelerationOvertaking: { score: 5.1, badges: { en: ['11.5s 0–100 km/h', '197 km/h Top'], de: ['11,5s 0–100 km/h', '197 km/h Vmax'], ru: ['11,5с до 100', '197 км/ч макс.'] } },
          midRangeTorquePassing: { score: 4.9, badges: { en: ['175 Nm Peak', 'Smooth Mid-Range'], de: ['175 Nm Max.', 'Solide Mitte'], ru: ['175 Н·м пик', 'Ровная тяга'] } },
          handlingAgility: { score: 6.3, badges: { en: ['Steady MPV Feel', 'Safe Understeer'], de: ['Sicheres Van-Gefühl', 'Gutmütig'], ru: ['Устойчивый ван', 'Безопасная'] } },
          brakingPerformance: { score: 6.8, badges: { en: ['4× Discs · ~37.5m'], de: ['4× Scheiben · ~37,5m'], ru: ['4× диски · ~37,5м'] } },
          efficiencyFuel: { score: 5.2, badges: { en: ['7.9–8.9 L/100km', '58L · ~690 km'], de: ['7,9–8,9 L/100km', '58L · ~690 km'], ru: ['7,9–8,9 л/100 км', '58л · ~690 км'] } },
          taxInsuranceNorm: { score: 7.3, badges: { en: ['Euro 5 Petrol', 'Low-Mod Tax'], de: ['Euro 5 Benziner', 'Niedrige Steuer'], ru: ['Euro 5 бензин', 'Умеренный налог'] } },
          maintenanceRepairCosts: {
            score: 8.0,
            badges: { en: ['Cheap OEM Parts', 'Belt Interval'], de: ['Günstige Teile', 'Zahnriemen'], ru: ['Дешёвые детали', 'Ремень ГРМ'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '120,000–150,000 km / 10 yrs', de: '120.000–150.000 km / 10 Jahre', ru: '120–150 тыс. км / 10 лет' },
                  action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemen-Set inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и водяной помпы' },
                  cost: '€420–€600'
                },
                {
                  when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 000 км / 6 лет' },
                  action: { en: 'F17 gearbox oil & coolant refresh', de: 'F17-Getriebeöl & Kühlmittel erneuern', ru: 'Замена масла МКПП F17 и антифриза' },
                  cost: '€150–€220'
                }
              ],
              critical: [
                {
                  when: { en: '100,000–140,000 km', de: '100.000–140.000 km', ru: '100–140 тыс. км' },
                  action: { en: 'Oil-cooler heat-exchanger gasket kit', de: 'Ölkühler-Dichtsatz erneuern', ru: 'Замена прокладок маслоохладителя' },
                  cost: '€340–€520',
                  risk: { en: 'Oil contaminating cooling hoses', de: 'Öl im Kühlkreislauf / Schläuche', ru: 'Масло в системе охлаждения' },
                  damage: '€850–€1,200'
                },
                {
                  when: { en: '140,000–200,000 km', de: '140.000–200.000 km', ru: '140–200 тыс. км' },
                  action: { en: 'Cam phaser gears & ignition coil cassette', de: 'Nockenwellenversteller & Zündmodul', ru: 'Шестерни фазовращателей и модуль зажигания' },
                  cost: '€480–€780',
                  risk: { en: 'Rough cold starts & misfires', de: 'Kaltstart-Rasseln & Aussetzer', ru: 'Стук на холодную и пропуски' },
                  damage: '€950–€1,300'
                }
              ]
            }
          },
          depreciationResale: { score: 6.4, badges: { en: ['Best Resale', 'Top Buyer Pick'], de: ['Sehr gefragt', 'Beste Wahl'], ru: ['Лучший спрос', 'Выбор рынка'] } }
        }
      },
      {
        id: '2.2-direct-150',
        defaultGearboxId: 'm32-6mt',
        gearboxes: [
          { id: 'm32-6mt', isDefault: true, specOverrides: { clutchDmf: '@singleClutch' } },
          {
            id: 'af22-4at',
            estUsedPrice: '€4,100',
            specOverrides: {
              sprint0100: '11.5 s',
              topSpeed: '190 km/h',
              realWorldFuel: '9.2–10.4 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 5.2,
                badges: { en: ['11.5s 0–100 km/h', '190 km/h Top'], de: ['11,5s 0–100 km/h', '190 km/h Vmax'], ru: ['11,5с до 100', '190 км/ч макс.'] }
              },
              efficiencyFuel: {
                score: 3.8,
                badges: { en: ['9.2–10.4 L/100km', '58L · ~590 km'], de: ['9,2–10,4 L/100km', '58L · ~590 km'], ru: ['9,2–10,4 л/100 км', '58л · ~590 км'] }
              }
            }
          }
        ],
        buyerFitGroup: 'petrol-direct',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 150,
        drivetrain: 'FWD',
        engineBadge: '2.2L DIRECT • 150 HP',
        engineSubLabel: {
          en: '2.2L Direct Injection (07/2005–06/2010) • 6-MT / 4-AT • 215 Nm',
          de: '2.2L Direkteinspritzer (07/2005–06/2010) • 6-Gang / 4-AT • 215 Nm',
          ru: '2.2L Прямой впрыск (07/2005–06/2010) • 6-МКПП / 4-АКПП • 215 Н·м'
        },
        originalMsrp: { en: '€25,100 New', de: '25.100 € Neu', ru: '€25 100 новый' },
        estUsedPrice: '€3,800',
        perkLabel: {
          en: 'Smooth 2.2L Torque • High Repair Risk',
          de: 'Souveräner 2.2L • Hohes Reparaturrisiko',
          ru: 'Тяговитый 2.2L • Высокий риск ремонта'
        },
        remarkablePositives: {
          en: [
            'Strong 215 Nm naturally aspirated torque for easy cruising',
            'Smooth 10.6s sprint and 1,400 kg braked towing rating',
            'Full Flex7 7-seat folding versatility and 645 L boot',
            'Optional Aisin AF22 automatic avoids M32 manual risk',
            'Low purchase prices on the European used market'
          ],
          de: [
            'Kräftige 215 Nm Sauger-Drehmoment für entspanntes Reisen',
            'Flotte 10,6 s auf 100 km/h und 1.400 kg Anhängelast',
            'Volle Flex7-7-Sitzer-Variabilität und 645-L-Kofferraum',
            'Optionale Aisin-AF22-Automatik umgeht das M32-Risiko',
            'Sehr günstige Einstiegspreise auf dem Gebrauchtmarkt'
          ],
          ru: [
            'Уверенные 215 Н·м тяги атмосферного мотора 2.2',
            'Бодрый разгон 10,6 с и буксировка до 1 400 кг',
            'Полноценные 7 мест Flex7 и багажник 645 л',
            'Опциональный автомат AF22 избавляет от механики M32',
            'Невысокая цена покупки на вторичном рынке'
          ]
        },
        notableNegatives: {
          en: [
            'High-pressure fuel pump fails frequently and is costly',
            'Timing and balance-shaft chains stretch prematurely',
            'Not compatible with E10 petrol fuel in Germany/EU',
            'Paired with bearing-prone M32 6-speed manual gearbox',
            'Thirsty 8.6–9.8 L/100km mixed petrol consumption'
          ],
          de: [
            'Hochdruckpumpe fällt häufig aus und ist teuer im Ersatz',
            'Steuer- und Ausgleichswellenkette längen sich vorzeitig',
            'Keine E10-Kraftstofffreigabe (nur Super E5 / Super Plus)',
            'Kombiniert mit dem lageranfälligen M32-6-Gang-Getriebe',
            'Hoher Praxisverbrauch von 8,6–9,8 L/100km'
          ],
          ru: [
            'ТНВД часто выходит из строя и дорого стоит в замене',
            'Цепи ГРМ и балансирных валов растягиваются досрочно',
            'Не переносит топливо E10 (только качественный E5)',
            'Идёт с проблемной 6-ст. механикой M32',
            'Высокий реальный расход 8,6–9,8 л/100 км'
          ]
        },
        specOverrides: {
          engineName: { en: '2.2L I4 Direct (Z22YH)', de: '2.2L Reihenvierzylinder Direct (Z22YH)', ru: '2.2L R4 Direct (Z22YH)' },
          forcedInduction: '@na',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,400 kg',
          sprint0100: '10.6 s',
          topSpeed: '200 km/h',
          peakTorque: '215 Nm @ 4,000 rpm',
          passingPunch: { en: 'Smooth · Strong Low-End', de: 'Souverän · Kräftig untenrum', ru: 'Уверенная · Тяга с низов' },
          realWorldFuel: '8.6–9.8 L/100km',
          tankRange: '58 L (~630 km)',
          euroNorm: 'Euro 4',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 3.8,
            badges: { en: ['HPFP & Chain Risk', 'No E10 Fuel'], de: ['Pumpen-/Kettenrisiko', 'Kein E10'], ru: ['Риск ТНВД и цепей', 'Без E10'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.2L I4 16V Direct Injection (Z22YH)', de: '2.2L Reihenvierzylinder 16V Direct (Z22YH)', ru: '2.2L R4 16V Direct (Z22YH)' } },
                  { k: 'displacement', v: '2,198 cc' },
                  { k: 'output', v: { en: '110 kW (150 HP)', de: '110 kW (150 PS)', ru: '110 кВт (150 л.с.)' } }
                ],
                note: { en: 'Early Opel direct-injection engine: avoid unless HPFP, pressure regulator, and chains are freshly replaced.', de: 'Früher Opel-Direkteinspritzer: nur kaufen, wenn Hochdruckpumpe und Ketten nachweislich erneuert wurden.', ru: 'Ранний прямой впрыск Opel: стоит рассматривать только после недавней замены ТНВД и цепей.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'High-Risk 2.2 Direct — High-Pressure Pump, Chains & No E10 Compatibility',
                strengths: [
                  'Refined 2.2L displacement delivers pleasant effortless mid-range torque without a turbo.',
                  'Optional Aisin AF22 automatic avoids the M32 manual bearing issue.'
                ],
                watchouts: [
                  'Continental high-pressure fuel pump diaphragms rupture causing sudden limp mode (€600–€1,100).',
                  'Both timing and balance-shaft chains stretch with age (€1,200–€1,800 kit). Never run E10 fuel.'
                ],
                beforeYouBuy: [
                  'Insist on written receipts proving both timing chain kit and high-pressure fuel pump replacement.',
                  'Test hard full-throttle pull past 4,000 rpm — hesitation or warning light signals failing HPFP.',
                  'Listen dead cold for metallic rattling from the left side of the engine block.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Strict E5 petrol & short 10k km oil changes', cost: '€170–€230', ifIgnored: 'Pump diaphragm erosion', damageCost: '€900+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Fuel pressure regulator & spark plug service', cost: '€240–€360', ifIgnored: 'Limp mode & stalling', damageCost: '€650–€950' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'High-pressure fuel pump (HPFP) overhaul', cost: '€600–€1,100', ifIgnored: 'No-start condition', damageCost: '€1,200+' },
                  { tier: 'red', km: '130,000–175,000 km / 8–12 yrs', action: 'Timing + balance-shaft chain kit replacement', cost: '€1,200–€1,800', ifIgnored: 'Jumped chain & bent valves', damageCost: '€2,800–€4,000' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'M32 gearbox bearing check & clutch kit', cost: '€950–€1,550', ifIgnored: 'Transmission failure', damageCost: '€2,200+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Piston rings oil burn & intake carbon clean', cost: '€800–€1,600', ifIgnored: 'Severe oil use / emissions fail', damageCost: '€2,500+' }
                ]
              },
              de: {
                headline: 'Risiko-Motor 2.2 Direct — Hochdruckpumpe, Steuerketten & E10-Verbot',
                strengths: [
                  'Kräftiger 2,2-Liter-Hubraum fährt angenehm souverän ohne Turbolader.',
                  'Optionale Aisin-AF22-Automatik umgeht das M32-Handschalter-Problem.'
                ],
                watchouts: [
                  'Hochdruckpumpen-Membranen reißen häufig und erzwingen teuren Notlauf (600–1.100 €).',
                  'Steuer- und Ausgleichswellenkette längen sich vorzeitig (1.200–1.800 €); niemals E10 tanken.'
                ],
                beforeYouBuy: [
                  'Schriftliche Belege für erneuerte Steuerketten UND Hochdruckpumpe verlangen.',
                  'Vollgas über 4.000 U/min testen — Ruckeln oder Notlauf deuten auf eine defekte Pumpe hin.',
                  'Kaltstart genau auf metallisches Kettenrasseln von der Stirnseite prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Nur Super E5 tanken & 10-Tkm-Ölwechsel', cost: '170–230 €', ifIgnored: 'Membranschaden an Pumpe', damageCost: '900 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Kraftstoffdruckregler & Zündkerzen', cost: '240–360 €', ifIgnored: 'Notlauf / Absterben', damageCost: '650–950 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Hochdruckpumpe (HDP) erneuern/überholen', cost: '600–1.100 €', ifIgnored: 'Liegenbleiber', damageCost: '1.200 €+' },
                  { tier: 'red', km: '130.000–175.000 km / 8–12 J.', action: 'Steuer- + Ausgleichswellenkette ersetzen', cost: '1.200–1.800 €', ifIgnored: 'Motorschaden bei Übersprung', damageCost: '2.800–4.000 €' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'M32-Lagerprüfung & Kupplung', cost: '950–1.550 €', ifIgnored: 'Getriebetotalschaden', damageCost: '2.200 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Ölverbrauch & Einlass-Verkokung prüfen', cost: '800–1.600 €', ifIgnored: 'AU-Ausfall / Motorschaden', damageCost: '2.500 €+' }
                ]
              },
              ru: {
                headline: 'Рискованный 2.2 Direct — ТНВД, цепи ГРМ и запрет топлива E10',
                strengths: [
                  'Приятная тяга атмосферного объёма 2,2 л без турбоямы.',
                  'С автоматом Aisin AF22 исключаются проблемы механики M32.'
                ],
                watchouts: [
                  'Мембраны ТНВД часто рвутся, вызывая аварийный режим (€600–1 100).',
                  'Цепи ГРМ и балансирных валов растягиваются (€1 200–1 800); топливо E10 запрещено.'
                ],
                beforeYouBuy: [
                  'Требуйте чеки о недавней замене цепей ГРМ и ТНВД.',
                  'Разгонитесь в пол выше 4 000 об/мин — рывки говорят о скорой смерти ТНВД.',
                  'При холодном пуске внимательно послушайте шум цепей со стороны крышки.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Только бензин E5 и масло раз в 10 тыс. км', cost: '€170–230', ifIgnored: 'Разрушение мембран ТНВД', damageCost: '€900+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Регулятор давления топлива и свечи', cost: '€240–360', ifIgnored: 'Аварийный режим', damageCost: '€650–950' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Ремонт или замена ТНВД', cost: '€600–1 100', ifIgnored: 'Отказ запуска', damageCost: '€1 200+' },
                  { tier: 'red', km: '130–175 тыс. км / 8–12 лет', action: 'Замена цепей ГРМ и балансирных валов', cost: '€1 200–1 800', ifIgnored: 'Встреча клапанов', damageCost: '€2 800–4 000' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Проверка подшипников M32 и сцепление', cost: '€950–1 550', ifIgnored: 'Разрушение КПП', damageCost: '€2 200+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Очистка впуска и контроль расхода масла', cost: '€800–1 600', ifIgnored: 'Провал выхлопа / ремонт', damageCost: '€2 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 5.6, badges: { en: ['M32 Bearing Risk', '6th-Gear Whine Check'], de: ['M32-Lagerrisiko', 'Schalthebel prüfen'], ru: ['Риск подшипников M32', 'Слушать 5–6 передачу'] } },
          buildQualityRust: { score: 6.2, badges: { en: ['Galvanized Shell', 'Check Lower Doors'], de: ['Verzinkter Aufbau', 'Türkanten prüfen'], ru: ['Оцинковка кузова', 'Проверить двери'] } },
          electronicsReliability: { score: 6.2, badges: { en: ['Fuel Sensor Alerts', 'Watch CIM Module'], de: ['Drucksensor-Risiko', 'CIM prüfen'], ru: ['Ошибки датчиков', 'Проверить CIM'] } },
          rideNoiseComfort: { score: 6.8, badges: { en: ['6th-Gear Cruiser', 'Quiet Highway'], de: ['6. Gang auf Bahn', 'Ruhiger Lauf'], ru: ['6-я на трассе', 'Тише 1.6/1.8'] } },
          interiorQualityFeatures: { score: 6.7, badges: { en: ['Physical Dials', 'Durable Cabin'], de: ['Echte Drehregler', 'Robustes Cockpit'], ru: ['Физ. крутилки', 'Практичный салон'] } },
          visibilityManeuverability: { score: 7.3, badges: { en: ['High Seating', '11.1m Turning'], de: ['Hohe Sitzposition', '11,1m Wendekreis'], ru: ['Высокая посадка', 'Разворот 11,1м'] } },
          safetyProtection: { score: 6.4, badges: { en: ['5★ NCAP (2005)', 'No Modern AEB'], de: ['5★ NCAP (2005)', 'Kein Notbrems'], ru: ['5★ NCAP (2005)', 'Без автоторм.'] } },
          passengerSpaceErgonomics: { score: 8.6, badges: { en: ['Standard 7 Seats', 'Sliding 2nd Row'], de: ['7 Sitze Serie', 'Verschiebbar'], ru: ['7 мест в базе', 'Сдвижной ряд'] } },
          interiorBootSpace: { score: 9.7, badges: { en: ['645L / 1,820L', 'Flex7 Flat Floor'], de: ['645L / 1.820L', 'Flex7 eben'], ru: ['645 / 1 820 л', 'Ровный пол'] } },
          payloadTowing: { score: 7.6, badges: { en: ['550 kg Payload', '1,400 kg Braked'], de: ['550 kg Zuladung', '1.400 kg Zuglast'], ru: ['550 кг нагрузка', 'Прицеп 1 400 кг'] } },
          accelerationOvertaking: { score: 5.8, badges: { en: ['10.6s 0–100 km/h', '200 km/h Top'], de: ['10,6s 0–100 km/h', '200 km/h Vmax'], ru: ['10,6с до 100', '200 км/ч макс.'] } },
          midRangeTorquePassing: { score: 5.6, badges: { en: ['215 Nm Peak', 'Strong Low-End'], de: ['215 Nm Max.', 'Kräftig unten'], ru: ['215 Н·м пик', 'Тяга с низов'] } },
          handlingAgility: { score: 6.4, badges: { en: ['Steady MPV Feel', 'Safe Understeer'], de: ['Sicheres Van-Gefühl', 'Gutmütig'], ru: ['Устойчивый ван', 'Безопасная'] } },
          brakingPerformance: { score: 6.8, badges: { en: ['4× Discs · ~37.5m'], de: ['4× Scheiben · ~37,5m'], ru: ['4× диски · ~37,5м'] } },
          efficiencyFuel: { score: 4.4, badges: { en: ['8.6–9.8 L/100km', '58L · ~630 km'], de: ['8,6–9,8 L/100km', '58L · ~630 km'], ru: ['8,6–9,8 л/100 км', '58л · ~630 км'] } },
          taxInsuranceNorm: { score: 6.6, badges: { en: ['Euro 4 · 2.2L', 'No E10 Fuel'], de: ['Euro 4 · 2,2L', 'Kein E10'], ru: ['Euro 4 · 2,2л', 'Без E10'] } },
          maintenanceRepairCosts: {
            score: 4.4,
            badges: { en: ['Costly HPFP/Chains', 'M32 Risk'], de: ['Teure Pumpe/Kette', 'M32-Risiko'], ru: ['Дорогие ТНВД/цепи', 'Риск M32'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '10,000–15,000 km', de: '10.000–15.000 km', ru: '10–15 тыс. км' },
                  action: { en: 'Strict short oil intervals to protect chain tensioners', de: 'Kurze Ölintervalle für Kettenspanner einhalten', ru: 'Сокращённый интервал масла для натяжителей цепей' },
                  cost: '€150–€220'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'Preventive M32 oil refresh & spark plugs', de: 'Vorbeugender M32-Ölwechsel & Zündkerzen', ru: 'Замена масла МКПП M32 и свечей' },
                  cost: '€210–€310'
                }
              ],
              critical: [
                {
                  when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' },
                  action: { en: 'High-pressure fuel pump & regulator replacement', de: 'Hochdruckpumpe & Druckregler erneuern', ru: 'Замена ТНВД и регулятора давления' },
                  cost: '€600–€1,100',
                  risk: { en: 'Limp mode or sudden no-start', de: 'Notlauf oder Startausfall', ru: 'Аварийный режим или отказ пуска' },
                  damage: '€1,100–€1,500'
                },
                {
                  when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' },
                  action: { en: 'Timing chain + balance-shaft chain kit', de: 'Steuerkette + Ausgleichswellenkette', ru: 'Комплект цепей ГРМ и балансирных валов' },
                  cost: '€1,200–€1,800',
                  risk: { en: 'Skipped chain & bent valves', de: 'Kettensprung & Motorschaden', ru: 'Перескок цепи и загиб клапанов' },
                  damage: '€2,800–€4,000'
                }
              ]
            }
          },
          depreciationResale: { score: 6.4, badges: { en: ['Harder Resale', 'Buyer Caution'], de: ['Schwerer Verkauf', 'Käufer-Skepsis'], ru: ['Сложная продажа', 'Осторожность рынка'] } }
        }
      },
      {
        id: '2.0-turbo-200',
        defaultGearboxId: 'm32-6mt',
        gearboxes: [{ id: 'm32-6mt', isDefault: true }],
        buyerFitGroup: 'petrol-turbo',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 200,
        drivetrain: 'FWD',
        engineBadge: '2.0L TURBO • 200 HP',
        engineSubLabel: {
          en: '2.0L Turbo Petrol (07/2005–06/2010) • 6-MT • 262 Nm',
          de: '2.0L Turbobenziner (07/2005–06/2010) • 6-Gang • 262 Nm',
          ru: '2.0L Турбобензин (07/2005–06/2010) • 6-МКПП • 262 Н·м'
        },
        originalMsrp: { en: '€27,990 New', de: '27.990 € Neu', ru: '€27 990 новый' },
        estUsedPrice: '€5,900',
        perkLabel: {
          en: 'Fast Sleeper 7-Seater • 225 km/h Autobahn Pace',
          de: 'Flotter 7-Sitzer • 225 km/h Autobahn-Reserve',
          ru: 'Быстрый 7-местный • 225 км/ч на трассе'
        },
        remarkablePositives: {
          en: [
            'Punchy 200 HP turbo pulls hard even fully loaded',
            'Fastest non-OPC Zafira B (9.0s, 225 km/h top speed)',
            'Full Flex7 7-seat folding versatility and 645 L boot',
            'Max 1,500 kg braked towing with generous torque reserve',
            'Simple port injection avoids carbon buildup on valves'
          ],
          de: [
            'Kräftige 200 PS schieben auch voll beladen mühelos an',
            'Schnellster Serien-Zafira unterhalb des OPC (9,0 s, 225 km/h)',
            'Volle Flex7-7-Sitzer-Variabilität und 645-L-Kofferraum',
            'Max. 1.500 kg Anhängelast mit souveräner Reserve',
            'Saugrohreinspritzung verhindert Ventil-Verkokung'
          ],
          ru: [
            'Мощные 200 л.с. уверенно тянут даже при полной загрузке',
            'Самый быстрый Zafira B ниже OPC (9,0 с, 225 км/ч)',
            'Полноценные 7 мест Flex7 и багажник 645 л',
            'Максимум 1 500 кг прицепа с хорошим запасом тяги',
            'Распределённый впрыск не страдает нагаром на клапанах'
          ]
        },
        notableNegatives: {
          en: [
            'Heavy 9.5–10.9 L/100km petrol appetite under boost',
            'M32 6-speed gearbox bearings suffer under turbo torque',
            'Cracked exhaust manifold / turbo housing & valve stem seals',
            'Higher insurance, brake, and tyre upkeep costs',
            'Pre-facelift age and Euro 4 status limit city appeal'
          ],
          de: [
            'Hoher Praxisverbrauch von 9,5–10,9 L/100km bei flotter Fahrt',
            'M32-6-Gang-Lager leiden stark unter dem Turbo-Drehmoment',
            'Hitzerisse am Krümmer/Turbolader & Ventilschaftdichtungen',
            'Höhere Kosten für Versicherung, Bremsen und Reifen',
            'Nur als Euro 4 und meist frühe Baujahre verfügbar'
          ],
          ru: [
            'Высокий расход 9,5–10,9 л/100 км в активном режиме',
            'Подшипники МКПП M32 сильно нагружены моментом турбины',
            'Трещины выпускного коллектора/турбины и маслосъёмные колпачки',
            'Дороже по страховке, тормозам и шинам',
            'Только ранние годы выпуска и норма Euro 4'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo (Z20LER)', de: '2.0L Reihenvierzylinder Turbo (Z20LER)', ru: '2.0L R4 Turbo (Z20LER)' },
          forcedInduction: '@turbo',
          injection: '@port',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '9.0 s',
          topSpeed: '225 km/h',
          peakTorque: '262 Nm @ 4,200 rpm',
          passingPunch: { en: 'Strong · Effortless Autobahn', de: 'Kräftig · Souverän', ru: 'Мощная · Легко на трассе' },
          realWorldFuel: '9.5–10.9 L/100km',
          tankRange: '58 L (~570 km)',
          euroNorm: 'Euro 4',
          taxInsurance: '@tierModHigh',
          timingDrive: '@belt',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 6.5,
            badges: { en: ['Strong Iron Block', 'Watch Turbo & Seals'], de: ['Robuster Block', 'Turbo/Schaftd.'], ru: ['Крепкий блок', 'Турбо и колпачки'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L I4 16V Turbo (Z20LER)', de: '2.0L Reihenvierzylinder 16V Turbo (Z20LER)', ru: '2.0L R4 16V Turbo (Z20LER)' } },
                  { k: 'displacement', v: '1,998 cc' },
                  { k: 'output', v: { en: '147 kW (200 HP)', de: '147 kW (200 PS)', ru: '147 кВт (200 л.с.)' } }
                ],
                note: { en: 'Detuned Astra H/Zafira OPC family block — tough internals, aging turbo manifold & valve seals.', de: 'Abgeschwächter OPC-Familienmotor — standfester Block, aber alternde Turbokrümmer & Schaftdichtungen.', ru: 'Дефорсированный родственник мотора OPC — крепкий блок, но стареют коллектор и колпачки.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Fast Port-Injected 2.0 Turbo — Watch Valve Stem Seals & M32 Gearbox',
                strengths: [
                  'Cast-iron block handles heat and mileage solidly; port injection keeps intake valves clean.',
                  'Effortless 200 HP passing reserves with rare sleeper appeal.'
                ],
                watchouts: [
                  'Valve stem seals harden causing puffs of blue smoke after idling warm.',
                  'Exhaust manifold / integrated turbo housing cracks around the wastegate port over time.'
                ],
                beforeYouBuy: [
                  'Let the warm engine idle 3 minutes, then blip the throttle to watch for blue oil smoke.',
                  'Inspect turbo boost hoses for oil pooling and check cold-to-warm boost build smoothness.',
                  'Test M32 5th/6th gear carefully under load for bearing whine or lever kickback.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10,000 km quality synthetic oil & spark plugs', cost: '€180–€250', ifIgnored: 'Accelerated turbo bearing wear', damageCost: '€1,100+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Timing belt kit + water pump (strict 6–8 yr rule)', cost: '€480–€680', ifIgnored: 'Catastrophic valve contact', damageCost: '€2,400–€3,400' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Valve stem seals & crankcase breather hoses', cost: '€450–€750', ifIgnored: 'Heavy oil burning & cat damage', damageCost: '€1,300+' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'M32 gearbox bearing overhaul & DMF/clutch', cost: '€1,200–€1,950', ifIgnored: 'Gearbox casing failure', damageCost: '€2,600+' },
                  { tier: 'red', km: '175,000–215,000 km / 11–14 yrs', action: 'Turbocharger / cracked exhaust manifold assembly', cost: '€1,100–€1,750', ifIgnored: 'Boost loss & oil leaks', damageCost: '€2,200+' },
                  { tier: 'orange', km: '215,000–250,000+ km / 13–16 yrs', action: 'Fuel injectors, ignition rail & intercooler seals', cost: '€550–€950', ifIgnored: 'Lean knock under boost', damageCost: '€2,500+' }
                ]
              },
              de: {
                headline: 'Schneller 2.0-Turbo — Ventilschaftdichtungen, Krümmer & M32 prüfen',
                strengths: [
                  'Standfester Grauguss-Block; Saugrohreinspritzung verhindert Ventil-Verkokung.',
                  'Souveräne 200 PS für entspanntes Überholen mit seltenem Sleeper-Faktor.'
                ],
                watchouts: [
                  'Aushärtende Ventilschaftdichtungen sorgen für blauen Rauch nach warmem Leerlauf.',
                  'Wastegate-Sitz im Krümmer/Turbolader reißt bei hoher Laufleistung gern ein.'
                ],
                beforeYouBuy: [
                  'Warmen Motor 3 Minuten im Leerlauf lassen und beim Gasstoß auf Blaurauch achten.',
                  'Ladeluftschläuche auf Ölfilm und gleichmäßigen Ladedruckaufbau prüfen.',
                  'M32-Getriebe im 5./6. Gang intensiv auf Heulen und Hebelbewegung testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: '10-Tkm-Ölwechsel & Zündkerzen', cost: '180–250 €', ifIgnored: 'Turbo-Lagerverschleiß', damageCost: '1.100 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zahnriemen-Set + Wasserpumpe', cost: '480–680 €', ifIgnored: 'Motorschaden bei Riss', damageCost: '2.400–3.400 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Ventilschaftdichtungen & Entlüftungsschläuche', cost: '450–750 €', ifIgnored: 'Hoher Ölverbrauch / Kat-Tod', damageCost: '1.300 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'M32-Lagerüberholung & Kupplung/ZMS', cost: '1.200–1.950 €', ifIgnored: 'Getriebe-Totalschaden', damageCost: '2.600 €+' },
                  { tier: 'red', km: '175.000–215.000 km / 11–14 J.', action: 'Turbolader / Krümmer-Einheit ersetzen', cost: '1.100–1.750 €', ifIgnored: 'Ladedruckverlust', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '215.000–250.000+ km / 13–16 J.', action: 'Zündleiste, Düsen & Ladeluft-Dichtungen', cost: '550–950 €', ifIgnored: 'Magerlauf unter Volllast', damageCost: '2.500 €+' }
                ]
              },
              ru: {
                headline: 'Быстрый 2.0 Turbo — следите за колпачками, турбиной и МКПП M32',
                strengths: [
                  'Крепкий чугунный блок; распределённый впрыск защищает клапаны от нагара.',
                  'Отличная динамика 200 л.с. в скромном кузове семейного минивэна.'
                ],
                watchouts: [
                  'Маслосъёмные колпачки дубеют и дают сизый дым после стоянки на холостых.',
                  'Со временем трескается корпус горячей части турбины/коллектора у калитки.'
                ],
                beforeYouBuy: [
                  'На прогретом моторе постойте 3 минуты на холостых и газаните — нет ли сизого дыма.',
                  'Осмотрите патрубки наддува на подтёки масла и плавность разгона под нагрузкой.',
                  'Внимательно проверьте 5-ю и 6-ю передачи M32 на гул и рывки рычага.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Синтетика раз в 10 тыс. км и свечи', cost: '€180–250', ifIgnored: 'Износ турбокомпрессора', damageCost: '€1 100+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Ремень ГРМ + водяная помпа', cost: '€480–680', ifIgnored: 'Капремонт при обрыве', damageCost: '€2 400–3 400' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Маслосъёмные колпачки и трубки ВКГ', cost: '€450–750', ifIgnored: 'Жор масла и гибель ката', damageCost: '€1 300+' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Переборка M32 и комплект сцепления/ДММ', cost: '€1 200–1 950', ifIgnored: 'Разрушение коробки', damageCost: '€2 600+' },
                  { tier: 'red', km: '175–215 тыс. км / 11–14 лет', action: 'Замена турбины в сборе с коллектором', cost: '€1 100–1 750', ifIgnored: 'Потеря наддува', damageCost: '€2 200+' },
                  { tier: 'orange', km: '215–250+ тыс. км / 13–16 лет', action: 'Катушка, форсунки и уплотнения впуска', cost: '€550–950', ifIgnored: 'Детонация под наддувом', damageCost: '€2 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 5.4, badges: { en: ['M32 Bearing Risk', 'High Torque Load'], de: ['M32-Lagerrisiko', 'Hohes Drehmoment'], ru: ['Риск M32', 'Высокая нагрузка'] } },
          buildQualityRust: { score: 6.3, badges: { en: ['Galvanized Shell', 'Check Lower Doors'], de: ['Verzinkter Aufbau', 'Türkanten prüfen'], ru: ['Оцинковка кузова', 'Проверить двери'] } },
          electronicsReliability: { score: 6.4, badges: { en: ['Boost Sensors', 'Watch CIM Module'], de: ['Ladedruck-Sensoren', 'CIM prüfen'], ru: ['Датчики наддува', 'Проверить CIM'] } },
          rideNoiseComfort: { score: 6.8, badges: { en: ['6th-Gear Cruiser', 'Firmer Setup'], de: ['6. Gang auf Bahn', 'Straffer'], ru: ['6-я на трассе', 'Жёстче база'] } },
          interiorQualityFeatures: { score: 6.8, badges: { en: ['Physical Dials', 'Sport Seats Opt.'], de: ['Echte Drehregler', 'Sportsitze opt.'], ru: ['Физ. крутилки', 'Спорткресла опц.'] } },
          visibilityManeuverability: { score: 7.3, badges: { en: ['High Seating', '11.1m Turning'], de: ['Hohe Sitzposition', '11,1m Wendekreis'], ru: ['Высокая посадка', 'Разворот 11,1м'] } },
          safetyProtection: { score: 6.5, badges: { en: ['5★ NCAP (2005)', 'Larger Brakes'], de: ['5★ NCAP (2005)', 'Große Bremsen'], ru: ['5★ NCAP (2005)', 'Крупные тормоза'] } },
          passengerSpaceErgonomics: { score: 8.6, badges: { en: ['Standard 7 Seats', 'Sliding 2nd Row'], de: ['7 Sitze Serie', 'Verschiebbar'], ru: ['7 мест в базе', 'Сдвижной ряд'] } },
          interiorBootSpace: { score: 9.7, badges: { en: ['645L / 1,820L', 'Flex7 Flat Floor'], de: ['645L / 1.820L', 'Flex7 eben'], ru: ['645 / 1 820 л', 'Ровный пол'] } },
          payloadTowing: { score: 7.9, badges: { en: ['550 kg Payload', '1,500 kg Braked'], de: ['550 kg Zuladung', '1.500 kg Zuglast'], ru: ['550 кг нагрузка', 'Прицеп 1 500 кг'] } },
          accelerationOvertaking: { score: 7.1, badges: { en: ['9.0s 0–100 km/h', '225 km/h Top'], de: ['9,0s 0–100 km/h', '225 km/h Vmax'], ru: ['9,0с до 100', '225 км/ч макс.'] } },
          midRangeTorquePassing: { score: 6.1, badges: { en: ['262 Nm Peak', 'Strong Pull'], de: ['262 Nm Max.', 'Starker Zug'], ru: ['262 Н·м пик', 'Бодрая тяга'] } },
          handlingAgility: { score: 6.7, badges: { en: ['Firmer Stance', 'Predictable Grip'], de: ['Straffere Lage', 'Guter Grip'], ru: ['Собраннее шасси', 'Хороший зацеп'] } },
          brakingPerformance: { score: 6.8, badges: { en: ['Larger 4× Discs'], de: ['Größere Bremsen'], ru: ['Усиленные диски'] } },
          efficiencyFuel: { score: 3.4, badges: { en: ['9.5–10.9 L/100km', '58L · ~570 km'], de: ['9,5–10,9 L/100km', '58L · ~570 km'], ru: ['9,5–10,9 л/100 км', '58л · ~570 км'] } },
          taxInsuranceNorm: { score: 6.1, badges: { en: ['Euro 4 · 200 HP', 'Higher Class'], de: ['Euro 4 · 200 PS', 'Höhere Klasse'], ru: ['Euro 4 · 200 л.с.', 'Выше страховка'] } },
          maintenanceRepairCosts: {
            score: 5.9,
            badges: { en: ['Turbo & M32 Care', 'Belt Interval'], de: ['Turbo-/M32-Pflege', 'Zahnriemen'], ru: ['Турбо и M32', 'Ремень ГРМ'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '90,000–120,000 km / 6–8 yrs', de: '90.000–120.000 km / 6–8 Jahre', ru: '90–120 тыс. км / 6–8 лет' },
                  action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemen-Set inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и помпы' },
                  cost: '€480–€680'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'M32 gearbox oil refresh (2.4–2.6 L)', de: 'M32-Getriebeölwechsel (2,4–2,6 L)', ru: 'Замена масла МКПП M32 (2,4–2,6 л)' },
                  cost: '€140–€210'
                }
              ],
              critical: [
                {
                  when: { en: '100,000–170,000 km', de: '100.000–170.000 km', ru: '100–170 тыс. км' },
                  action: { en: 'Valve stem seals & crankcase breather refresh', de: 'Ventilschaftdichtungen & Entlüftung', ru: 'Маслосъёмные колпачки и вентиляция картера' },
                  cost: '€450–€750',
                  risk: { en: 'Blue smoke & catalytic converter fouling', de: 'Blaurauch & Kat-Verschleiß', ru: 'Сизый дым и порча катализатора' },
                  damage: '€1,300–€1,800'
                },
                {
                  when: { en: '130,000–200,000 km', de: '130.000–200.000 km', ru: '130–200 тыс. км' },
                  action: { en: 'Turbocharger / cracked manifold assembly', de: 'Turbolader / Krümmer ersetzen', ru: 'Замена турбокомпрессора / коллектора' },
                  cost: '€1,100–€1,750',
                  risk: { en: 'Loss of boost or oil fire hazard', de: 'Ladedruckverlust / Ölaustritt', ru: 'Потеря наддува или течь масла' },
                  damage: '€2,200+'
                }
              ]
            }
          },
          depreciationResale: { score: 6.4, badges: { en: ['Rare Sleeper', 'Enthusiast Demand'], de: ['Seltenes Modell', 'Liebhaber gesucht'], ru: ['Редкая версия', 'Спрос фанатов'] } }
        }
      },
      {
        id: '1.7-cdti-110',
        defaultGearboxId: 'm32-6mt',
        gearboxes: [{ id: 'm32-6mt', isDefault: true }],
        buyerFitGroup: 'diesel-17',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 110,
        drivetrain: 'FWD',
        engineBadge: '1.7L CDTI • 110 HP',
        engineSubLabel: {
          en: '1.7L Turbo Diesel (01/2008–12/2014) • 6-MT • 260 Nm',
          de: '1.7L Turbodiesel (01/2008–12/2014) • 6-Gang • 260 Nm',
          ru: '1.7L Турбодизель (01/2008–12/2014) • 6-МКПП • 260 Н·м'
        },
        originalMsrp: { en: '€25,650 New', de: '25.650 € Neu', ru: '€25 650 новый' },
        estUsedPrice: '€4,800',
        perkLabel: {
          en: 'Lowest Fuel Use • Facelift Euro 5 Diesel',
          de: 'Sparsamster Zafira • Facelift Euro 5',
          ru: 'Минимальный расход • Рестайл Euro 5'
        },
        remarkablePositives: {
          en: [
            'Most economical Zafira B at 5.8–6.6 L/100km mixed',
            'Clean Euro 5 diesel status on facelift 2008–2014 models',
            '6th gear lowers motorway noise and revs comfortably',
            'Full Flex7 7-seat versatility and 645 L boot space',
            'Sturdy Isuzu-origin 1.7L block built for high mileage'
          ],
          de: [
            'Sparsamster Zafira B mit realen 5,8–6,6 L/100km',
            'Sauberer Euro-5-Dieselstatus bei Facelift-Modellen',
            '6. Gang senkt Autobahndrehzahl und Verbrauch spürbar',
            'Volle Flex7-7-Sitzer-Variabilität und 645-L-Kofferraum',
            'Robuster 1.7L-Isuzu-Grundblock für hohe Laufleistungen'
          ],
          ru: [
            'Самый экономичный Zafira B с расходом 5,8–6,6 л/100 км',
            'Рестайлинговый дизель класса Euro 5 (2008–2014)',
            '6-я передача снижает обороты и шум на трассе',
            'Полноценные 7 мест Flex7 и багажник 645 л',
            'Выносливый блок Isuzu 1.7 с большим ресурсом'
          ]
        },
        notableNegatives: {
          en: [
            'Lazy off-boost response and slow 13.4s 0–100 sprint',
            'Bearing-prone M32 6-speed manual gearbox on all units',
            'Short city trips quickly clog DPF and EGR valve',
            'Fuel pressure regulator (SCV) causes surging idle',
            'Noticeably louder diesel clatter when cold'
          ],
          de: [
            'Träges Turboloch untenrum und gemächliche 13,4 s auf 100',
            'Durchgehend mit dem lageranfälligen M32-6-Gang-Getriebe',
            'Viel Kurzstrecke setzt DPF und AGR-Ventil rasch zu',
            'Zumesseinheit (SCV) verursacht oft sägenden Leerlauf',
            'Kalt deutlich hörbares Diesel-Nageln im Innenraum'
          ],
          ru: [
            'Вялый старт до наддува и медленные 13,4 с до 100 км/ч',
            'Все версии оснащаются проблемной 6-ст. МКПП M32',
            'Короткие поездки быстро забивают DPF и клапан EGR',
            'Клапан давления топлива (SCV) вызывает плавающие обороты',
            'Заметно шумная работа дизеля на холодную'
          ]
        },
        specOverrides: {
          engineName: { en: '1.7L I4 CDTI (Z17DTJ / A17DTJ)', de: '1.7L Reihenvierzylinder CDTI (Z17DTJ / A17DTJ)', ru: '1.7L R4 CDTI (Z17DTJ / A17DTJ)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,300 kg',
          sprint0100: '13.4 s',
          topSpeed: '180 km/h',
          peakTorque: '260 Nm @ 2,300 rpm',
          passingPunch: { en: 'Steady · Narrow Band', de: 'Ordentlich · Schmalbandig', ru: 'Ровная · Узкий диапазон' },
          realWorldFuel: '5.8–6.6 L/100km',
          tankRange: '58 L (~935 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierLowMod',
          timingDrive: '@belt',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.3,
            badges: { en: ['Durable 1.7L Block', 'Watch DPF & SCV'], de: ['Robuster 1.7-Block', 'DPF/SCV prüfen'], ru: ['Крепкий блок 1.7', 'DPF и SCV'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.7L I4 16V CDTI (A17DTJ)', de: '1.7L Reihenvierzylinder 16V CDTI (A17DTJ)', ru: '1.7L R4 16V CDTI (A17DTJ)' } },
                  { k: 'displacement', v: '1,686 cc' },
                  { k: 'output', v: { en: '81 kW (110 HP)', de: '81 kW (110 PS)', ru: '81 кВт (110 л.с.)' } }
                ],
                note: { en: 'Long-life Isuzu-derived iron block; DPF, EGR, and SCV valve govern running reliability.', de: 'Langlebiger Isuzu-Grundmotor; DPF, AGR und Zumesseinheit bestimmen die Zuverlässigkeit.', ru: 'Ресурсный блок разработки Isuzu; внимание требуют DPF, EGR и клапан SCV.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Frugal Isuzu-Origin 1.7 CDTI — Built for Motorways, Watch SCV & DPF',
                strengths: [
                  'Core engine block regularly passes 300,000+ km with timely oil and belt care.',
                  'Low fuel consumption delivers nearly 935 km practical range per tank.'
                ],
                watchouts: [
                  'Suction control valve (SCV) wear causes rhythmic idle hunting (€150–€280).',
                  'Short urban drives clog DPF and EGR valve rapidly; check oil dilution from aborted regens.'
                ],
                beforeYouBuy: [
                  'Listen at idle for rhythmic rev hunting — classic sign of a worn fuel metering valve.',
                  'Confirm the engine oil level is not overfilled with diesel on the dipstick.',
                  'Test 5th and 6th gears on the highway for M32 gearbox bearing whine.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '15k km synthetic oil & fuel filter service', cost: '€190–€260', ifIgnored: 'Injector & pump wear', damageCost: '€1,100+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'EGR valve cleaning & SCV idle check', cost: '€200–€340', ifIgnored: 'Rough idle & limp mode', damageCost: '€550+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Timing belt kit + water pump replacement', cost: '€480–€680', ifIgnored: 'Catastrophic engine damage', damageCost: '€2,400–€3,200' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'M32 gearbox bearing inspection & DMF/clutch', cost: '€1,100–€1,850', ifIgnored: 'Gearbox failure', damageCost: '€2,500+' },
                  { tier: 'red', km: '175,000–215,000 km / 11–14 yrs', action: 'DPF professional clean & boost hose seals', cost: '€480–€880', ifIgnored: 'Backpressure turbo damage', damageCost: '€1,600–€2,400' },
                  { tier: 'orange', km: '215,000–250,000+ km / 13–16 yrs', action: 'Alternator & Denso injector seal refresh', cost: '€480–€820', ifIgnored: 'Dead battery / hard starts', damageCost: '€1,100+' }
                ]
              },
              de: {
                headline: 'Sparsamer 1.7 CDTI — ideal für Langstrecke, SCV & DPF beachten',
                strengths: [
                  'Kernmotor auf Isuzu-Basis schafft bei Pflege oft über 300.000 km.',
                  'Sehr niedriger Verbrauch ermöglicht ca. 935 km Reichweite pro Tankfüllung.'
                ],
                watchouts: [
                  'Verschleißende Zumesseinheit (SCV) verursacht sägenden Leerlauf (150–280 €).',
                  'Kurzstrecke verstopft DPF und AGR rasch — Ölverdünnung durch abgebrochene Regenerationen.'
                ],
                beforeYouBuy: [
                  'Im warmen Leerlauf auf rhythmisches Sägen der Drehzahl achten (SCV-Ventil).',
                  'Ölpeilstab auf zu hohen Stand durch Diesel-Eintrag kontrollieren.',
                  'M32-Getriebe im 5./6. Gang intensiv auf Heulen und Hebelspiel prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Öl- & Kraftstofffilter-Service alle 15 Tkm', cost: '190–260 €', ifIgnored: 'Düsen-/Pumpenverschleiß', damageCost: '1.100 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'AGR-Ventil reinigen & SCV prüfen', cost: '200–340 €', ifIgnored: 'Sägender Leerlauf / Notlauf', damageCost: '550 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Zahnriemen-Set + Wasserpumpe', cost: '480–680 €', ifIgnored: 'Motorschaden bei Riss', damageCost: '2.400–3.200 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'M32-Lager prüfen & ZMS/Kupplung', cost: '1.100–1.850 €', ifIgnored: 'Getriebeschaden', damageCost: '2.500 €+' },
                  { tier: 'red', km: '175.000–215.000 km / 11–14 J.', action: 'DPF-Reinigung & Ladeluft-Dichtungen', cost: '480–880 €', ifIgnored: 'Turbo-Staudruckschaden', damageCost: '1.600–2.400 €' },
                  { tier: 'orange', km: '215.000–250.000+ km / 13–16 J.', action: 'Lichtmaschine & Injektor-Dichtungen', cost: '480–820 €', ifIgnored: 'Ladeausfall / Startprobleme', damageCost: '1.100 €+' }
                ]
              },
              ru: {
                headline: 'Экономичный 1.7 CDTI — идеален для трассы, следите за SCV и DPF',
                strengths: [
                  'Железный блок на базе Isuzu при хорошем уходе ходит свыше 300 000 км.',
                  'Минимальный расход даёт около 935 км запаса хода на одном баке.'
                ],
                watchouts: [
                  'Износ клапана SCV вызывает плавающие обороты холостого хода (€150–280).',
                  'Короткие городские поездки быстро забивают DPF и клапан EGR.'
                ],
                beforeYouBuy: [
                  'Послушайте прогретый мотор на холостых — плавающие обороты указывают на SCV.',
                  'Убедитесь, что уровень масла на щупе не вырос из-за попадания солярки.',
                  'На трассе послушайте 5-ю и 6-ю передачи M32 на отсутствие воя подшипников.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло и топливный фильтр каждые 15 тыс. км', cost: '€190–260', ifIgnored: 'Износ форсунок и ТНВД', damageCost: '€1 100+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Чистка EGR и проверка клапана SCV', cost: '€200–340', ifIgnored: 'Неровный ход / авария', damageCost: '€550+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Комплект ремня ГРМ и помпа', cost: '€480–680', ifIgnored: 'Капремонт при обрыве', damageCost: '€2 400–3 200' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Ревизия M32 и сцепление/ДММ', cost: '€1 100–1 850', ifIgnored: 'Разрушение КПП', damageCost: '€2 500+' },
                  { tier: 'red', km: '175–215 тыс. км / 11–14 лет', action: 'Мойка DPF и уплотнения наддува', cost: '€480–880', ifIgnored: 'Перегрев турбины', damageCost: '€1 600–2 400' },
                  { tier: 'orange', km: '215–250+ тыс. км / 13–16 лет', action: 'Генератор и уплотнения форсунок', cost: '€480–820', ifIgnored: 'Разряд / плохой старт', damageCost: '€1 100+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 5.6, badges: { en: ['M32 Bearing Risk', '6th-Gear Whine Check'], de: ['M32-Lagerrisiko', 'Schalthebel prüfen'], ru: ['Риск подшипников M32', 'Слушать 5–6 передачу'] } },
          buildQualityRust: { score: 6.5, badges: { en: ['Facelift Seals', 'Check Lower Doors'], de: ['Facelift-Schutz', 'Türkanten prüfen'], ru: ['Защита рестайла', 'Проверить двери'] } },
          electronicsReliability: { score: 6.4, badges: { en: ['Watch Alternator', 'Sensor Wear'], de: ['LiMa prüfen', 'Sensoren'], ru: ['Генератор', 'Датчики'] } },
          rideNoiseComfort: { score: 6.6, badges: { en: ['6th-Gear Cruiser', 'Cold Diesel Clatter'], de: ['6. Gang auf Bahn', 'Kalt laut'], ru: ['6-я на трассе', 'Шумит холодным'] } },
          interiorQualityFeatures: { score: 6.7, badges: { en: ['Physical Dials', 'Facelift Trim'], de: ['Echte Drehregler', 'Facelift-Dekor'], ru: ['Физ. крутилки', 'Декор рестайла'] } },
          visibilityManeuverability: { score: 7.3, badges: { en: ['High Seating', '11.1m Turning'], de: ['Hohe Sitzposition', '11,1m Wendekreis'], ru: ['Высокая посадка', 'Разворот 11,1м'] } },
          safetyProtection: { score: 6.5, badges: { en: ['5★ NCAP (2005)', 'No Modern AEB'], de: ['5★ NCAP (2005)', 'Kein Notbrems'], ru: ['5★ NCAP (2005)', 'Без автоторм.'] } },
          passengerSpaceErgonomics: { score: 8.6, badges: { en: ['Standard 7 Seats', 'Sliding 2nd Row'], de: ['7 Sitze Serie', 'Verschiebbar'], ru: ['7 мест в базе', 'Сдвижной ряд'] } },
          interiorBootSpace: { score: 9.7, badges: { en: ['645L / 1,820L', 'Flex7 Flat Floor'], de: ['645L / 1.820L', 'Flex7 eben'], ru: ['645 / 1 820 л', 'Ровный пол'] } },
          payloadTowing: { score: 7.4, badges: { en: ['550 kg Payload', '1,300 kg Braked'], de: ['550 kg Zuladung', '1.300 kg Zuglast'], ru: ['550 кг нагрузка', 'Прицеп 1 300 кг'] } },
          accelerationOvertaking: { score: 3.7, badges: { en: ['13.4s 0–100 km/h', '180 km/h Top'], de: ['13,4s 0–100 km/h', '180 km/h Vmax'], ru: ['13,4с до 100', '180 км/ч макс.'] } },
          midRangeTorquePassing: { score: 6.6, badges: { en: ['260 Nm Peak', 'Narrow Band'], de: ['260 Nm Max.', 'Schmalbandig'], ru: ['260 Н·м пик', 'Узкая полка'] } },
          handlingAgility: { score: 6.1, badges: { en: ['Heavier Nose', 'Steady MPV Feel'], de: ['Schwerer vorn', 'Sicher'], ru: ['Тяжелее нос', 'Устойчивая'] } },
          brakingPerformance: { score: 6.8, badges: { en: ['4× Discs · ~37.5m'], de: ['4× Scheiben · ~37,5m'], ru: ['4× диски · ~37,5м'] } },
          efficiencyFuel: { score: 7.4, badges: { en: ['5.8–6.6 L/100km', '58L · ~935 km'], de: ['5,8–6,6 L/100km', '58L · ~935 km'], ru: ['5,8–6,6 л/100 км', '58л · ~935 км'] } },
          taxInsuranceNorm: { score: 7.2, badges: { en: ['Euro 5 Diesel', 'Moderate Tax'], de: ['Euro 5 Diesel', 'Mittlere Steuer'], ru: ['Euro 5 дизель', 'Средний налог'] } },
          maintenanceRepairCosts: {
            score: 6.7,
            badges: { en: ['Belt + DPF Care', 'M32 Risk'], de: ['Zahnriemen/DPF', 'M32-Risiko'], ru: ['Ремень и DPF', 'Риск M32'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '120,000–150,000 km / 10 yrs', de: '120.000–150.000 km / 10 Jahre', ru: '120–150 тыс. км / 10 лет' },
                  action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemen-Set inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и водяной помпы' },
                  cost: '€480–€680'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'M32 gearbox oil refresh & fuel filter', de: 'M32-Getriebeöl & Kraftstofffilter wechseln', ru: 'Замена масла МКПП M32 и топливного фильтра' },
                  cost: '€210–€290'
                }
              ],
              critical: [
                {
                  when: { en: '90,000–150,000 km', de: '90.000–150.000 km', ru: '90–150 тыс. км' },
                  action: { en: 'Fuel metering SCV valve & EGR clean', de: 'Zumesseinheit (SCV) & AGR reinigen/ersetzen', ru: 'Замена клапана SCV и чистка EGR' },
                  cost: '€220–€380',
                  risk: { en: 'Hunting idle or limp mode', de: 'Sägender Leerlauf / Notlauf', ru: 'Плавающие обороты / авария' },
                  damage: '€650–€950'
                },
                {
                  when: { en: '140,000–200,000 km', de: '140.000–200.000 km', ru: '140–200 тыс. км' },
                  action: { en: 'M32 shaft bearing overhaul / DPF service', de: 'M32-Lager überholen / DPF reinigen', ru: 'Переборка подшипников M32 / мойка DPF' },
                  cost: '€1,000–€1,600',
                  risk: { en: 'Gearbox seizure or backpressure failure', de: 'Getriebe- oder Turboschaden', ru: 'Поломка КПП или турбины' },
                  damage: '€2,200+'
                }
              ]
            }
          },
          depreciationResale: { score: 6.4, badges: { en: ['Eco Diesel Demand', 'Solid Value'], de: ['Sparsam gefragt', 'Preisstabil'], ru: ['Экономичный хит', 'Хороший спрос'] } }
        }
      },
      {
        id: '1.7-cdti-125',
        defaultGearboxId: 'm32-6mt',
        gearboxes: [{ id: 'm32-6mt', isDefault: true }],
        buyerFitGroup: 'diesel-17',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 125,
        drivetrain: 'FWD',
        engineBadge: '1.7L CDTI • 125 HP',
        engineSubLabel: {
          en: '1.7L Turbo Diesel (01/2008–12/2014) • 6-MT • 280 Nm',
          de: '1.7L Turbodiesel (01/2008–12/2014) • 6-Gang • 280 Nm',
          ru: '1.7L Турбодизель (01/2008–12/2014) • 6-МКПП • 280 Н·м'
        },
        originalMsrp: { en: '€26,850 New', de: '26.850 € Neu', ru: '€26 850 новый' },
        estUsedPrice: '€5,400',
        perkLabel: {
          en: 'Best Facelift Diesel • 280 Nm & Euro 5',
          de: 'Bester Facelift-Diesel • 280 Nm & Euro 5',
          ru: 'Лучший дизель рестайла • 280 Н·м и Euro 5'
        },
        remarkablePositives: {
          en: [
            'Best diesel sweet spot combining 280 Nm torque and low fuel',
            'Clean Euro 5 status with broad 2008–2014 facelift supply',
            '5.9–6.7 L/100km gives over 920 km practical tank range',
            'Strong 1,400 kg braked towing with relaxed 6th gear',
            'Full Flex7 7-seat versatility and 645 L boot space'
          ],
          de: [
            'Bester Diesel-Kompromiss aus 280 Nm Zugkraft und Sparsamkeit',
            'Sauberer Euro-5-Status mit großer Facelift-Auswahl',
            '5,9–6,7 L/100km ermöglichen über 920 km Reichweite',
            'Starke 1.400 kg Anhängelast mit entspanntem 6. Gang',
            'Volle Flex7-7-Sitzer-Variabilität und 645-L-Kofferraum'
          ],
          ru: [
            'Лучший баланс среди дизелей: 280 Н·м тяги и низкий расход',
            'Норма Euro 5 и широкий выбор рестайлинговых машин',
            'Расход 5,9–6,7 л/100 км даёт более 920 км запаса хода',
            'Уверенная буксировка 1 400 кг и длинная 6-я передача',
            'Полноценные 7 мест Flex7 и багажник 645 л'
          ]
        },
        notableNegatives: {
          en: [
            'M32 6-speed gearbox bearing whine risk on every example',
            'Short city trips quickly clog DPF and EGR valve',
            'SCV fuel pressure valve wear causes hunting idle',
            'Noticeable turbo lag below 1,800 rpm when loaded',
            'Cold diesel clatter louder than modern competitors'
          ],
          de: [
            'M32-6-Gang-Lagerrisiko betrifft sämtliche Baujahre',
            'Kurzstrecken setzen Partikelfilter und AGR schnell zu',
            'Zumesseinheit (SCV) verursacht öfter sägenden Leerlauf',
            'Spürbares Turboloch unterhalb von 1.800 U/min',
            'Kaltes Diesel-Nageln lauter als bei modernen Gegnern'
          ],
          ru: [
            'Риск износа подшипников МКПП M32 на всех версиях',
            'Короткие поездки быстро забивают DPF и клапан EGR',
            'Износ клапана SCV вызывает плавающие обороты',
            'Заметная турбояма до 1 800 об/мин под нагрузкой',
            'Более шумный дизель на холодную по сравнению с новыми'
          ]
        },
        specOverrides: {
          engineName: { en: '1.7L I4 CDTI (A17DTR)', de: '1.7L Reihenvierzylinder CDTI (A17DTR)', ru: '1.7L R4 CDTI (A17DTR)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,400 kg',
          sprint0100: '12.3 s',
          topSpeed: '189 km/h',
          peakTorque: '280 Nm @ 2,300 rpm',
          passingPunch: { en: 'Solid · Good Highway Pull', de: 'Ordentlich · Guter Zug', ru: 'Уверенная · Тянет хорошо' },
          realWorldFuel: '5.9–6.7 L/100km',
          tankRange: '58 L (~920 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierLowMod',
          timingDrive: '@belt',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: { en: ['Strong 1.7L Block', 'Watch DPF & SCV'], de: ['Robuster 1.7-Block', 'DPF/SCV prüfen'], ru: ['Крепкий блок 1.7', 'DPF и SCV'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.7L I4 16V CDTI (A17DTR)', de: '1.7L Reihenvierzylinder 16V CDTI (A17DTR)', ru: '1.7L R4 16V CDTI (A17DTR)' } },
                  { k: 'displacement', v: '1,686 cc' },
                  { k: 'output', v: { en: '92 kW (125 HP)', de: '92 kW (125 PS)', ru: '92 кВт (125 л.с.)' } }
                ],
                note: { en: 'Higher-output facelift 1.7 CDTI with 280 Nm — best Euro 5 diesel in the Zafira B.', de: 'Stärkster 1.7 CDTI im Zafira B mit 280 Nm — beste Euro-5-Dieselwahl.', ru: 'Старший рестайлинговый 1.7 CDTI на 280 Н·м — лучший дизель Euro 5 в линейке.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Top Facelift Euro 5 Diesel — Strong Range, Inspect M32, SCV & DPF',
                strengths: [
                  'Isuzu-derived engine block routinely runs 300,000+ km with clean oil and highway use.',
                  'Strong 280 Nm highway pull pairs effortlessly with 6-speed cruising efficiency.'
                ],
                watchouts: [
                  'M32 manual bearings remain the biggest single repair risk on high-mileage cars.',
                  'SCV metering valve causes uneven idle; DPF requires regular highway regeneration.'
                ],
                beforeYouBuy: [
                  'Test cold-to-warm acceleration in 5th and 6th gear for M32 whine or gearstick kickback.',
                  'Check warm idle steadiness (surging hints at a €200 SCV valve replacement).',
                  'Inspect oil dipstick for diesel dilution caused by short-trip aborted regens.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '15k km synthetic oil & fuel filter service', cost: '€190–€260', ifIgnored: 'Injector & pump wear', damageCost: '€1,100+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'EGR cleaning & SCV idle inspection', cost: '€200–€340', ifIgnored: 'Limp mode / surging idle', damageCost: '€550+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Timing belt kit + water pump replacement', cost: '€480–€680', ifIgnored: 'Catastrophic engine damage', damageCost: '€2,400–€3,200' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'M32 gearbox bearing check & DMF/clutch', cost: '€1,100–€1,850', ifIgnored: 'Gearbox failure', damageCost: '€2,500+' },
                  { tier: 'red', km: '175,000–215,000 km / 11–14 yrs', action: 'DPF professional clean & boost hose seals', cost: '€480–€880', ifIgnored: 'Backpressure turbo damage', damageCost: '€1,600–€2,400' },
                  { tier: 'orange', km: '215,000–250,000+ km / 13–16 yrs', action: 'Alternator & injector copper seal refresh', cost: '€480–€820', ifIgnored: 'Charging loss / hard start', damageCost: '€1,100+' }
                ]
              },
              de: {
                headline: 'Bester Facelift-Diesel (Euro 5) — M32, SCV & DPF prüfen',
                strengths: [
                  'Isuzu-Basisblock schafft bei guter Pflege regelmäßig über 300.000 km.',
                  'Kräftige 280 Nm ziehen souverän bei geringem Autobahnverbrauch.'
                ],
                watchouts: [
                  'M32-Getriebelager bleiben das größte einzelne Kostenrisiko.',
                  'Zumesseinheit (SCV) verursacht sägenden Leerlauf; DPF braucht Langstrecke.'
                ],
                beforeYouBuy: [
                  'Im 5. und 6. Gang unter Last auf M32-Heulen und wackelnden Schalthebel achten.',
                  'Warmen Leerlauf auf rhythmisches Sägen (SCV-Ventil) kontrollieren.',
                  'Ölpeilstab auf Diesel-Verdünnung durch Kurzstreckenbetrieb prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Öl- & Kraftstofffilter-Service alle 15 Tkm', cost: '190–260 €', ifIgnored: 'Düsen-/Pumpenverschleiß', damageCost: '1.100 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'AGR reinigen & SCV prüfen', cost: '200–340 €', ifIgnored: 'Sägender Leerlauf / Notlauf', damageCost: '550 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Zahnriemen-Set + Wasserpumpe', cost: '480–680 €', ifIgnored: 'Motorschaden bei Riss', damageCost: '2.400–3.200 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'M32-Lager prüfen & ZMS/Kupplung', cost: '1.100–1.850 €', ifIgnored: 'Getriebeschaden', damageCost: '2.500 €+' },
                  { tier: 'red', km: '175.000–215.000 km / 11–14 J.', action: 'DPF-Reinigung & Ladeluft-Dichtungen', cost: '480–880 €', ifIgnored: 'Turbo-Staudruckschaden', damageCost: '1.600–2.400 €' },
                  { tier: 'orange', km: '215.000–250.000+ km / 13–16 J.', action: 'Lichtmaschine & Injektor-Dichtungen', cost: '480–820 €', ifIgnored: 'Ladeausfall / Startprobleme', damageCost: '1.100 €+' }
                ]
              },
              ru: {
                headline: 'Лучший дизель Euro 5 — проверьте M32, клапан SCV и сажевый фильтр',
                strengths: [
                  'Блок на базе Isuzu уверенно ходит 300 000+ км при регулярном ТО.',
                  'Хорошая тяга 280 Н·м отлично сочетается с экономичной 6-й передачей.'
                ],
                watchouts: [
                  'Подшипники МКПП M32 остаются главным крупным риском.',
                  'Клапан SCV даёт плавающие обороты; DPF требует регулярной трассы.'
                ],
                beforeYouBuy: [
                  'Проверьте 5-ю и 6-ю передачи под нагрузкой на гул M32 и ход рычага.',
                  'Оцените ровность прогретого холостого хода (признак износа SCV).',
                  'Проверьте уровень масла на щупе на разжижение дизелем.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло и топливный фильтр каждые 15 тыс. км', cost: '€190–260', ifIgnored: 'Износ форсунок и ТНВД', damageCost: '€1 100+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Чистка EGR и проверка SCV', cost: '€200–340', ifIgnored: 'Аварийный режим', damageCost: '€550+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Комплект ремня ГРМ и помпа', cost: '€480–680', ifIgnored: 'Капремонт при обрыве', damageCost: '€2 400–3 200' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Ревизия M32 и сцепление/ДММ', cost: '€1 100–1 850', ifIgnored: 'Разрушение КПП', damageCost: '€2 500+' },
                  { tier: 'red', km: '175–215 тыс. км / 11–14 лет', action: 'Мойка DPF и уплотнения наддува', cost: '€480–880', ifIgnored: 'Перегрев турбины', damageCost: '€1 600–2 400' },
                  { tier: 'orange', km: '215–250+ тыс. км / 13–16 лет', action: 'Генератор и уплотнения форсунок', cost: '€480–820', ifIgnored: 'Разряд / плохой старт', damageCost: '€1 100+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 5.6, badges: { en: ['M32 Bearing Risk', '6th-Gear Whine Check'], de: ['M32-Lagerrisiko', 'Schalthebel prüfen'], ru: ['Риск подшипников M32', 'Слушать 5–6 передачу'] } },
          buildQualityRust: { score: 6.5, badges: { en: ['Facelift Seals', 'Check Lower Doors'], de: ['Facelift-Schutz', 'Türkanten prüfen'], ru: ['Защита рестайла', 'Проверить двери'] } },
          electronicsReliability: { score: 6.4, badges: { en: ['Watch Alternator', 'Sensor Wear'], de: ['LiMa prüfen', 'Sensoren'], ru: ['Генератор', 'Датчики'] } },
          rideNoiseComfort: { score: 6.7, badges: { en: ['6th-Gear Cruiser', 'Cold Diesel Clatter'], de: ['6. Gang auf Bahn', 'Kalt laut'], ru: ['6-я на трассе', 'Шумит холодным'] } },
          interiorQualityFeatures: { score: 6.7, badges: { en: ['Physical Dials', 'Facelift Trim'], de: ['Echte Drehregler', 'Facelift-Dekor'], ru: ['Физ. крутилки', 'Декор рестайла'] } },
          visibilityManeuverability: { score: 7.3, badges: { en: ['High Seating', '11.1m Turning'], de: ['Hohe Sitzposition', '11,1m Wendekreis'], ru: ['Высокая посадка', 'Разворот 11,1м'] } },
          safetyProtection: { score: 6.5, badges: { en: ['5★ NCAP (2005)', 'No Modern AEB'], de: ['5★ NCAP (2005)', 'Kein Notbrems'], ru: ['5★ NCAP (2005)', 'Без автоторм.'] } },
          passengerSpaceErgonomics: { score: 8.6, badges: { en: ['Standard 7 Seats', 'Sliding 2nd Row'], de: ['7 Sitze Serie', 'Verschiebbar'], ru: ['7 мест в базе', 'Сдвижной ряд'] } },
          interiorBootSpace: { score: 9.7, badges: { en: ['645L / 1,820L', 'Flex7 Flat Floor'], de: ['645L / 1.820L', 'Flex7 eben'], ru: ['645 / 1 820 л', 'Ровный пол'] } },
          payloadTowing: { score: 7.6, badges: { en: ['550 kg Payload', '1,400 kg Braked'], de: ['550 kg Zuladung', '1.400 kg Zuglast'], ru: ['550 кг нагрузка', 'Прицеп 1 400 кг'] } },
          accelerationOvertaking: { score: 4.6, badges: { en: ['12.3s 0–100 km/h', '189 km/h Top'], de: ['12,3s 0–100 km/h', '189 km/h Vmax'], ru: ['12,3с до 100', '189 км/ч макс.'] } },
          midRangeTorquePassing: { score: 6.9, badges: { en: ['280 Nm Peak', 'Strong Pull'], de: ['280 Nm Max.', 'Guter Zug'], ru: ['280 Н·м пик', 'Хорошая тяга'] } },
          handlingAgility: { score: 6.2, badges: { en: ['Heavier Nose', 'Steady MPV Feel'], de: ['Schwerer vorn', 'Sicher'], ru: ['Тяжелее нос', 'Устойчивая'] } },
          brakingPerformance: { score: 6.8, badges: { en: ['4× Discs · ~37.5m'], de: ['4× Scheiben · ~37,5m'], ru: ['4× диски · ~37,5м'] } },
          efficiencyFuel: { score: 7.3, badges: { en: ['5.9–6.7 L/100km', '58L · ~920 km'], de: ['5,9–6,7 L/100km', '58L · ~920 km'], ru: ['5,9–6,7 л/100 км', '58л · ~920 км'] } },
          taxInsuranceNorm: { score: 7.2, badges: { en: ['Euro 5 Diesel', 'Moderate Tax'], de: ['Euro 5 Diesel', 'Mittlere Steuer'], ru: ['Euro 5 дизель', 'Средний налог'] } },
          maintenanceRepairCosts: {
            score: 6.8,
            badges: { en: ['Belt + DPF Care', 'M32 Risk'], de: ['Zahnriemen/DPF', 'M32-Risiko'], ru: ['Ремень и DPF', 'Риск M32'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '120,000–150,000 km / 10 yrs', de: '120.000–150.000 km / 10 Jahre', ru: '120–150 тыс. км / 10 лет' },
                  action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemen-Set inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и водяной помпы' },
                  cost: '€480–€680'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'M32 gearbox oil refresh & fuel filter', de: 'M32-Getriebeöl & Kraftstofffilter wechseln', ru: 'Замена масла МКПП M32 и топливного фильтра' },
                  cost: '€210–€290'
                }
              ],
              critical: [
                {
                  when: { en: '90,000–150,000 km', de: '90.000–150.000 km', ru: '90–150 тыс. км' },
                  action: { en: 'Fuel metering SCV valve & EGR clean', de: 'Zumesseinheit (SCV) & AGR reinigen/ersetzen', ru: 'Замена клапана SCV и чистка EGR' },
                  cost: '€220–€380',
                  risk: { en: 'Hunting idle or limp mode', de: 'Sägender Leerlauf / Notlauf', ru: 'Плавающие обороты / авария' },
                  damage: '€650–€950'
                },
                {
                  when: { en: '140,000–200,000 km', de: '140.000–200.000 km', ru: '140–200 тыс. км' },
                  action: { en: 'M32 shaft bearing overhaul / DPF service', de: 'M32-Lager überholen / DPF reinigen', ru: 'Переборка подшипников M32 / мойка DPF' },
                  cost: '€1,000–€1,600',
                  risk: { en: 'Gearbox seizure or backpressure failure', de: 'Getriebe- oder Turboschaden', ru: 'Поломка КПП или турбины' },
                  damage: '€2,200+'
                }
              ]
            }
          },
          depreciationResale: { score: 6.4, badges: { en: ['Top Diesel Pick', 'Strong Resale'], de: ['Diesel-Favorit', 'Sehr gefragt'], ru: ['Хит продаж', 'Ликвидный'] } }
        }
      },
      {
        id: '1.9-cdti-120',
        defaultGearboxId: 'm32-6mt',
        gearboxes: [
          { id: 'm32-6mt', isDefault: true },
          {
            id: 'af40-6at',
            estUsedPrice: '€4,600',
            specOverrides: {
              sprint0100: '12.5 s',
              topSpeed: '183 km/h',
              realWorldFuel: '7.2–8.2 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 4.8,
                badges: { en: ['12.5s 0–100 km/h', '183 km/h Top'], de: ['12,5s 0–100 km/h', '183 km/h Vmax'], ru: ['12,5с до 100', '183 км/ч макс.'] }
              },
              efficiencyFuel: {
                score: 5.9,
                badges: { en: ['7.2–8.2 L/100km', '58L · ~755 km'], de: ['7,2–8,2 L/100km', '58L · ~755 km'], ru: ['7,2–8,2 л/100 км', '58л · ~755 км'] }
              }
            }
          }
        ],
        buyerFitGroup: 'diesel-19',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 120,
        drivetrain: 'FWD',
        engineBadge: '1.9L CDTI • 120 HP',
        engineSubLabel: {
          en: '1.9L 8V Turbo Diesel (07/2005–06/2010) • 6-MT / 6-AT • 280 Nm',
          de: '1.9L 8V Turbodiesel (07/2005–06/2010) • 6-Gang / 6-AT • 280 Nm',
          ru: '1.9L 8V Турбодизель (07/2005–06/2010) • 6-МКПП / 6-АКПП • 280 Н·м'
        },
        originalMsrp: { en: '€25,950 New', de: '25.950 € Neu', ru: '€25 950 новый' },
        estUsedPrice: '€4,100',
        perkLabel: {
          en: 'Durable 8V Workhorse • No Swirl Flaps',
          de: 'Robuster 8V-Diesel • Ohne Drallklappen',
          ru: 'Выносливый 8V • Без вихревых заслонок'
        },
        remarkablePositives: {
          en: [
            'Fiat-origin 8-valve block has zero swirl flaps to fail',
            'Optional Aisin AF40 6-speed auto bypasses M32 risk',
            'Strong 280 Nm torque and 1,450 kg braked towing rating',
            'Proven high-mileage diesel longevity when warmed regularly',
            'Full Flex7 7-seat versatility and 645 L boot space'
          ],
          de: [
            'Fiat-8V-Grundblock komplett ohne anfällige Drallklappen',
            'Optionale Aisin-AF40-Automatik umgeht das M32-Risiko',
            'Kräftige 280 Nm und 1.450 kg gebremste Anhängelast',
            'Bewährte Langstrecken-Haltbarkeit bei guter Pflege',
            'Volle Flex7-7-Sitzer-Variabilität und 645-L-Kofferraum'
          ],
          ru: [
            '8-клапанный блок Fiat полностью лишён вихревых заслонок',
            'Опциональный автомат Aisin AF40 избавляет от рисков M32',
            'Тяга 280 Н·м и буксировка прицепа до 1 450 кг',
            'Отличный ресурс на трассе при своевременном ТО',
            'Полноценные 7 мест Flex7 и багажник 645 л'
          ]
        },
        notableNegatives: {
          en: [
            'Euro 4 diesel status limits access in some city zones',
            'Frequent alternator and EGR valve failures reported',
            'Manual models carry the weak M32 6-speed bearings',
            'Short city commutes rapidly clog the particulate filter',
            'Thirstier than the newer facelift 1.7 CDTI units'
          ],
          de: [
            'Euro-4-Diesel schränkt in manchen Umweltzonen ein',
            'Lichtmaschinen und AGR-Ventile fallen überdurchschnittlich aus',
            'Handschalter tragen die anfälligen M32-Getriebelager',
            'Kurzstrecken setzen den Partikelfilter rasch zu',
            'Verbraucht etwas mehr als der neuere 1.7 CDTI'
          ],
          ru: [
            'Норма Euro 4 ограничивает въезд в отдельные эко-зоны',
            'Частые отказы генератора и клапана EGR',
            'Механика комплектуется проблемной коробкой M32',
            'Городская езда быстро забивает сажевый фильтр',
            'Чуть прожорливее рестайлингового 1.7 CDTI'
          ]
        },
        specOverrides: {
          engineName: { en: '1.9L I4 8V CDTI (Z19DT)', de: '1.9L Reihenvierzylinder 8V CDTI (Z19DT)', ru: '1.9L R4 8V CDTI (Z19DT)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,450 kg',
          sprint0100: '12.2 s',
          topSpeed: '186 km/h',
          peakTorque: '280 Nm @ 2,000 rpm',
          passingPunch: { en: 'Strong · Low-End Torque', de: 'Kräftig · Früh da', ru: 'Уверенная · Тяга рано' },
          realWorldFuel: '6.3–7.3 L/100km',
          tankRange: '58 L (~850 km)',
          euroNorm: 'Euro 4',
          taxInsurance: '@tierMod',
          timingDrive: '@belt',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['No Swirl Flaps', 'Proven 8V Block'], de: ['Ohne Drallklappen', 'Robuster 8V'], ru: ['Без заслонок', 'Крепкий 8V'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.9L I4 8V Multijet/CDTI (Z19DT)', de: '1.9L Reihenvierzylinder 8V CDTI (Z19DT)', ru: '1.9L R4 8V CDTI (Z19DT)' } },
                  { k: 'displacement', v: '1,910 cc' },
                  { k: 'output', v: { en: '88 kW (120 HP)', de: '88 kW (120 PS)', ru: '88 кВт (120 л.с.)' } }
                ],
                note: { en: 'Simple 8-valve Fiat JTD architecture — more durable than the 16V Z19DTH thanks to zero swirl flaps.', de: 'Schlichter 8-Ventiler auf Fiat-JTD-Basis — haltbarer als der 16V, da komplett ohne Drallklappen.', ru: 'Простой 8-клапанник Fiat JTD — надёжнее 16V за счёт отсутствия вихревых заслонок.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Toughest Zafira B Diesel Block — Zero Swirl Flaps, Pair With AF40 Auto',
                strengths: [
                  '8-valve Z19DT skips the intake swirl flaps that plague the 150 HP 16V engine.',
                  'Internals comfortably pass 350,000+ km; AF40 automatic makes it an ideal towing workhorse.'
                ],
                watchouts: [
                  'Denso alternators fail frequently on 1.9 CDTI models (€280–€450).',
                  'EGR valves soot up and stick open causing flat acceleration; DPF hates short city trips.'
                ],
                beforeYouBuy: [
                  'Verify alternator charging voltage under full load (lights + AC + rear defroster).',
                  'Check for flat throttle response below 2,500 rpm indicating a stuck EGR valve.',
                  'Prefer Aisin AF40 automatic history or inspect M32 manual carefully in 5th/6th gear.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '15k km oil & fuel filter service', cost: '€190–€260', ifIgnored: 'Injector wear', damageCost: '€1,100+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'EGR valve cleaning & thermostat check', cost: '€190–€320', ifIgnored: 'Poor warm-up & clogged DPF', damageCost: '€750+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Timing belt kit + water pump (strict interval)', cost: '€460–€650', ifIgnored: 'Valve-piston damage', damageCost: '€2,400–€3,400' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Alternator replacement & DMF/clutch (MT)', cost: '€420–€1,150', ifIgnored: 'Stranded dead battery', damageCost: '€1,300+' },
                  { tier: 'red', km: '175,000–215,000 km / 11–14 yrs', action: 'DPF cleaning & intercooler boost hoses', cost: '€480–€880', ifIgnored: 'Turbo backpressure failure', damageCost: '€1,600–€2,400' },
                  { tier: 'orange', km: '215,000–250,000+ km / 13–16 yrs', action: 'M32 bearing rebuild (if manual) or AF40 ATF', cost: '€280–€1,550', ifIgnored: 'Gearbox failure', damageCost: '€2,400+' }
                ]
              },
              de: {
                headline: 'Haltbarster Zafira-B-Diesel — ohne Drallklappen, ideal mit AF40-Automatik',
                strengths: [
                  'Der 8-Ventiler Z19DT verzichtet komplett auf die anfälligen Drallklappen des 150-PS-16V.',
                  'Motorblock schafft oft 350.000+ km; mit der Aisin-AF40-Automatik ein perfekter Dauerläufer.'
                ],
                watchouts: [
                  'Lichtmaschinen fallen beim 1.9 CDTI überdurchschnittlich oft aus (280–450 €).',
                  'AGR-Ventile verkoken bei Kurzstrecke; Partikelfilter benötigt regelmäßige Autobahnfahrten.'
                ],
                beforeYouBuy: [
                  'Ladespannung unter voller Last (Licht, Klima, Heckscheibenheizung) messen.',
                  'Auf Durchzugsschwäche unter 2.500 U/min achten (klemmendes AGR-Ventil).',
                  'AF40-Automatik bevorzugen oder M32-Handschalter genau im 5./6. Gang testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Öl & Kraftstofffilter alle 15 Tkm', cost: '190–260 €', ifIgnored: 'Injektor-Verschleiß', damageCost: '1.100 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'AGR reinigen & Thermostat prüfen', cost: '190–320 €', ifIgnored: 'Verstopfter DPF', damageCost: '750 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Zahnriemen-Set + Wasserpumpe', cost: '460–650 €', ifIgnored: 'Motorschaden bei Riss', damageCost: '2.400–3.400 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Lichtmaschine & Kupplung/ZMS (Schalter)', cost: '420–1.150 €', ifIgnored: 'Liegenbleiber', damageCost: '1.300 €+' },
                  { tier: 'red', km: '175.000–215.000 km / 11–14 J.', action: 'DPF reinigen & Ladeluftschläuche', cost: '480–880 €', ifIgnored: 'Turbo-Schaden', damageCost: '1.600–2.400 €' },
                  { tier: 'orange', km: '215.000–250.000+ km / 13–16 J.', action: 'M32-Lager (Schalter) oder AF40-ATF', cost: '280–1.550 €', ifIgnored: 'Getriebeausfall', damageCost: '2.400 €+' }
                ]
              },
              ru: {
                headline: 'Самый живучий дизель Zafira B — без заслонок, отлично с AF40',
                strengths: [
                  '8-клапанный Z19DT лишён проблемных вихревых заслонок старшего 16V.',
                  'Базовый мотор спокойно проходит 350 000+ км; с автоматом AF40 очень надёжен.'
                ],
                watchouts: [
                  'Генераторы на 1.9 CDTI часто выходят из строя (€280–450).',
                  'Клапан EGR закоксовывается в городе; DPF требует периодических выездов на трассу.'
                ],
                beforeYouBuy: [
                  'Замерьте напряжение зарядки под полной нагрузкой (фары + кондиционер + обогрев).',
                  'Проверьте тягу ниже 2 500 об/мин — провал указывает на заклинивший EGR.',
                  'Лучше брать с автоматом Aisin AF40 либо внимательно слушать МКПП M32.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло и топливный фильтр раз в 15 тыс. км', cost: '€190–260', ifIgnored: 'Износ форсунок', damageCost: '€1 100+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Чистка EGR и проверка термостата', cost: '€190–320', ifIgnored: 'Забитый DPF', damageCost: '€750+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Комплект ремня ГРМ + помпа', cost: '€460–650', ifIgnored: 'Капремонт при обрыве', damageCost: '€2 400–3 400' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Генератор и сцепление/ДММ (МКПП)', cost: '€420–1 150', ifIgnored: 'Разряд / остановка', damageCost: '€1 300+' },
                  { tier: 'red', km: '175–215 тыс. км / 11–14 лет', action: 'Мойка DPF и патрубки интеркулера', cost: '€480–880', ifIgnored: 'Перегрев турбины', damageCost: '€1 600–2 400' },
                  { tier: 'orange', km: '215–250+ тыс. км / 13–16 лет', action: 'M32 (МКПП) или замена масла AF40', cost: '€280–1 550', ifIgnored: 'Поломка КПП', damageCost: '€2 400+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 5.6, badges: { en: ['M32 Bearing Risk', 'AF40 Auto Opt.'], de: ['M32-Lagerrisiko', 'AF40 optional'], ru: ['Риск M32', 'Есть Aisin AF40'] } },
          buildQualityRust: { score: 6.2, badges: { en: ['Galvanized Shell', 'Check Lower Doors'], de: ['Verzinkter Aufbau', 'Türkanten prüfen'], ru: ['Оцинковка кузова', 'Проверить двери'] } },
          electronicsReliability: { score: 6.1, badges: { en: ['Alternator Risk', 'Watch CIM Module'], de: ['LiMa-Schwachstelle', 'CIM prüfen'], ru: ['Риск генератора', 'Проверить CIM'] } },
          rideNoiseComfort: { score: 6.6, badges: { en: ['6th-Gear Cruiser', 'Diesel Hum'], de: ['6. Gang auf Bahn', 'Diesel-Brummen'], ru: ['6-я на трассе', 'Гул дизеля'] } },
          interiorQualityFeatures: { score: 6.7, badges: { en: ['Physical Dials', 'Durable Cabin'], de: ['Echte Drehregler', 'Robustes Cockpit'], ru: ['Физ. крутилки', 'Практичный салон'] } },
          visibilityManeuverability: { score: 7.3, badges: { en: ['High Seating', '11.1m Turning'], de: ['Hohe Sitzposition', '11,1m Wendekreis'], ru: ['Высокая посадка', 'Разворот 11,1м'] } },
          safetyProtection: { score: 6.4, badges: { en: ['5★ NCAP (2005)', 'No Modern AEB'], de: ['5★ NCAP (2005)', 'Kein Notbrems'], ru: ['5★ NCAP (2005)', 'Без автоторм.'] } },
          passengerSpaceErgonomics: { score: 8.6, badges: { en: ['Standard 7 Seats', 'Sliding 2nd Row'], de: ['7 Sitze Serie', 'Verschiebbar'], ru: ['7 мест в базе', 'Сдвижной ряд'] } },
          interiorBootSpace: { score: 9.7, badges: { en: ['645L / 1,820L', 'Flex7 Flat Floor'], de: ['645L / 1.820L', 'Flex7 eben'], ru: ['645 / 1 820 л', 'Ровный пол'] } },
          payloadTowing: { score: 7.7, badges: { en: ['550 kg Payload', '1,450 kg Braked'], de: ['550 kg Zuladung', '1.450 kg Zuglast'], ru: ['550 кг нагрузка', 'Прицеп 1 450 кг'] } },
          accelerationOvertaking: { score: 4.6, badges: { en: ['12.2s 0–100 km/h', '186 km/h Top'], de: ['12,2s 0–100 km/h', '186 km/h Vmax'], ru: ['12,2с до 100', '186 км/ч макс.'] } },
          midRangeTorquePassing: { score: 7.2, badges: { en: ['280 Nm @ 2,000', 'Effortless Pull'], de: ['280 Nm ab 2.000', 'Guter Durchzug'], ru: ['280 Н·м с 2 000', 'Бодрая тяга'] } },
          handlingAgility: { score: 6.1, badges: { en: ['Heavier Nose', 'Steady MPV Feel'], de: ['Schwerer vorn', 'Sicher'], ru: ['Тяжелее нос', 'Устойчивая'] } },
          brakingPerformance: { score: 6.8, badges: { en: ['4× Discs · ~37.5m'], de: ['4× Scheiben · ~37,5m'], ru: ['4× диски · ~37,5м'] } },
          efficiencyFuel: { score: 6.8, badges: { en: ['6.3–7.3 L/100km', '58L · ~850 km'], de: ['6,3–7,3 L/100km', '58L · ~850 km'], ru: ['6,3–7,3 л/100 км', '58л · ~850 км'] } },
          taxInsuranceNorm: { score: 6.1, badges: { en: ['Euro 4 Diesel', 'Higher Tax'], de: ['Euro 4 Diesel', 'Höhere Steuer'], ru: ['Euro 4 дизель', 'Выше налог'] } },
          maintenanceRepairCosts: {
            score: 7.1,
            badges: { en: ['No Swirl Flaps', 'Belt + Alt. Care'], de: ['Ohne Drallkl.', 'Riemen/LiMa'], ru: ['Без заслонок', 'Ремень и ген.'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '120,000–150,000 km / 10 yrs', de: '120.000–150.000 km / 10 Jahre', ru: '120–150 тыс. км / 10 лет' },
                  action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemen-Set inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и водяной помпы' },
                  cost: '€460–€650'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'Gearbox oil (M32 or AF40) & fuel filter', de: 'Getriebeöl (M32/AF40) & Kraftstofffilter', ru: 'Масло КПП (M32/AF40) и топливный фильтр' },
                  cost: '€210–€390'
                }
              ],
              critical: [
                {
                  when: { en: '100,000–170,000 km', de: '100.000–170.000 km', ru: '100–170 тыс. км' },
                  action: { en: 'Alternator replacement (common failure)', de: 'Lichtmaschine ersetzen (typischer Defekt)', ru: 'Замена генератора (типичный отказ)' },
                  cost: '€280–€450',
                  risk: { en: 'Loss of power steering & battery', de: 'Ausfall von Servo & Batterie', ru: 'Отказ ЭГУР и разряд АКБ' },
                  damage: '€550–€850'
                },
                {
                  when: { en: '120,000–180,000 km', de: '120.000–180.000 km', ru: '120–180 тыс. км' },
                  action: { en: 'EGR valve cleaning/replacement & DPF service', de: 'AGR-Ventil & DPF-Reinigung', ru: 'Замена/чистка EGR и промывка DPF' },
                  cost: '€380–€820',
                  risk: { en: 'Limp mode or turbo backpressure', de: 'Notlauf oder Turboschaden', ru: 'Аварийный режим или турбина' },
                  damage: '€1,400–€2,100'
                }
              ]
            }
          },
          depreciationResale: { score: 6.4, badges: { en: ['Strong Workhorse', 'Euro 4 Ceiling'], de: ['Solider Zieher', 'Euro-4-Grenze'], ru: ['Рабочая лошадка', 'Потолок Euro 4'] } }
        }
      },
      {
        id: '1.9-cdti-150',
        defaultGearboxId: 'm32-6mt',
        gearboxes: [
          { id: 'm32-6mt', isDefault: true },
          {
            id: 'af40-6at',
            estUsedPrice: '€4,900',
            specOverrides: {
              sprint0100: '10.9 s',
              topSpeed: '197 km/h',
              realWorldFuel: '7.4–8.4 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 6.0,
                badges: { en: ['10.9s 0–100 km/h', '197 km/h Top'], de: ['10,9s 0–100 km/h', '197 km/h Vmax'], ru: ['10,9с до 100', '197 км/ч макс.'] }
              },
              efficiencyFuel: {
                score: 5.7,
                badges: { en: ['7.4–8.4 L/100km', '58L · ~735 km'], de: ['7,4–8,4 L/100km', '58L · ~735 km'], ru: ['7,4–8,4 л/100 км', '58л · ~735 км'] }
              }
            }
          }
        ],
        buyerFitGroup: 'diesel-19',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 150,
        drivetrain: 'FWD',
        engineBadge: '1.9L CDTI • 150 HP',
        engineSubLabel: {
          en: '1.9L 16V Turbo Diesel (07/2005–06/2010) • 6-MT / 6-AT • 320 Nm',
          de: '1.9L 16V Turbodiesel (07/2005–06/2010) • 6-Gang / 6-AT • 320 Nm',
          ru: '1.9L 16V Турбодизель (07/2005–06/2010) • 6-МКПП / 6-АКПП • 320 Н·м'
        },
        originalMsrp: { en: '€27,450 New', de: '27.450 € Neu', ru: '€27 450 новый' },
        estUsedPrice: '€4,400',
        perkLabel: {
          en: 'Strongest Towing Diesel • 320 Nm & AF40 Option',
          de: 'Zugstärkster Diesel • 320 Nm & AF40-Option',
          ru: 'Самый тяговитый дизель • 320 Н·м и AF40'
        },
        remarkablePositives: {
          en: [
            'Strong 320 Nm diesel torque excels for motorway & towing',
            'Brisk 10.4s sprint with 202 km/h autobahn cruising',
            'Optional Aisin AF40 6-speed auto removes M32 risk',
            'Full Flex7 7-seat versatility and 645 L boot space',
            'Up to 1,500 kg braked trailer capacity'
          ],
          de: [
            'Kräftige 320 Nm Drehmoment ideal für Autobahn & Anhänger',
            'Flotte 10,4 s auf 100 km/h und 202 km/h Spitze',
            'Optionale Aisin-AF40-Automatik umgeht das M32-Risiko',
            'Volle Flex7-7-Sitzer-Variabilität und 645-L-Kofferraum',
            'Bis zu 1.500 kg gebremste Anhängelast'
          ],
          ru: [
            'Мощные 320 Н·м тяги отлично подходят для трассы и прицепа',
            'Бодрый разгон 10,4 с и 202 км/ч максимальной скорости',
            'Опциональный автомат Aisin AF40 исключает проблемы M32',
            'Полноценные 7 мест Flex7 и багажник 645 л',
            'Буксировка прицепа с тормозами до 1 500 кг'
          ]
        },
        notableNegatives: {
          en: [
            'Intake manifold swirl flaps fail frequently (€480–€850)',
            'Alternator, EGR valve, and DPF issues hurt older cars',
            'Manual models put heavy 320 Nm through weak M32 bearings',
            'Euro 4 diesel status restricts some German city centers',
            'Higher servicing and repair bills than the 8V 1.9 CDTI'
          ],
          de: [
            'Drallklappen im Ansaugkrümmer schlagen oft aus (480–850 €)',
            'Lichtmaschine, AGR und DPF sorgen im Alter für Kosten',
            'Handschalter belasten die schwachen M32-Lager mit 320 Nm',
            'Euro-4-Diesel schränkt in manchen Umweltzonen ein',
            'Höhere Reparaturkosten als beim simpleren 8V-1.9-CDTI'
          ],
          ru: [
            'Вихревые заслонки коллектора часто ломаются (€480–850)',
            'Генератор, клапан EGR и DPF требуют затрат с возрастом',
            'Механика M32 сильно нагружена моментом 320 Н·м',
            'Норма Euro 4 ограничивает въезд в отдельные зоны',
            'Дороже в ремонте, чем более простой 8V 1.9 CDTI'
          ]
        },
        specOverrides: {
          engineName: { en: '1.9L I4 16V CDTI (Z19DTH)', de: '1.9L Reihenvierzylinder 16V CDTI (Z19DTH)', ru: '1.9L R4 16V CDTI (Z19DTH)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '10.4 s',
          topSpeed: '202 km/h',
          peakTorque: '320 Nm @ 2,000 rpm',
          passingPunch: { en: 'Strong · Effortless Passing', de: 'Sehr kräftig · Souverän', ru: 'Мощная · Лёгкие обгоны' },
          realWorldFuel: '6.5–7.5 L/100km',
          tankRange: '58 L (~825 km)',
          euroNorm: 'Euro 4',
          taxInsurance: '@tierMod',
          timingDrive: '@belt',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 6.4,
            badges: { en: ['Strong 320 Nm', 'Swirl Flap Risk'], de: ['Starke 320 Nm', 'Drallklappen'], ru: ['Тяга 320 Н·м', 'Вихр. заслонки'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.9L I4 16V Multijet/CDTI (Z19DTH)', de: '1.9L Reihenvierzylinder 16V CDTI (Z19DTH)', ru: '1.9L R4 16V CDTI (Z19DTH)' } },
                  { k: 'displacement', v: '1,910 cc' },
                  { k: 'output', v: { en: '110 kW (150 HP)', de: '110 kW (150 PS)', ru: '110 кВт (150 л.с.)' } }
                ],
                note: { en: 'Powerful 16-valve diesel; budget for updated intake swirl-flap manifold if still original.', de: 'Kräftiger 16-Ventiler; beim ersten Ansaugkrümmer unbedingt Drallklappen-Tausch einplanen.', ru: 'Мощный 16-клапанный дизель; заложите бюджет на обновление коллектора с вихревыми заслонками.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Punchy 150 HP Towing Diesel — Watch Swirl Flaps, Alternator & M32',
                strengths: [
                  'Effortless 320 Nm overtaking punch even loaded with seven passengers and trailer.',
                  'Optional Aisin AF40 6-speed torque auto handles the torque much better than the M32 manual.'
                ],
                watchouts: [
                  'Plastic linkage bar on intake swirl flaps pops off causing oil seepage and limp mode (€480–€850).',
                  'Alternators fail regularly and heavy torque accelerates M32 bearing and DMF wear.'
                ],
                beforeYouBuy: [
                  'Look on top of the intake manifold with a flashlight for oil mist or a detached swirl-flap rod.',
                  'Verify alternator charging voltage under full electrical load.',
                  'Strongly favor Aisin AF40 automatic cars or thoroughly test M32 5th/6th gear under torque.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '15k km oil & fuel filter service', cost: '€190–€260', ifIgnored: 'Injector & turbo wear', damageCost: '€1,200+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'EGR cleaning & swirl-flap rod inspection', cost: '€220–€360', ifIgnored: 'Limp mode / poor boost', damageCost: '€750+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Timing belt kit + water pump replacement', cost: '€480–€680', ifIgnored: 'Severe engine damage', damageCost: '€2,600–€3,600' },
                  { tier: 'red', km: '130,000–175,000 km / 8–12 yrs', action: 'Updated swirl-flap intake manifold & alternator', cost: '€760–€1,250', ifIgnored: 'Intake oil leaks / dead charging', damageCost: '€1,600+' },
                  { tier: 'red', km: '175,000–215,000 km / 11–14 yrs', action: 'M32 bearing rebuild / DMF or DPF clean', cost: '€1,100–€1,950', ifIgnored: 'Gearbox or turbo failure', damageCost: '€2,600+' },
                  { tier: 'orange', km: '215,000–250,000+ km / 13–16 yrs', action: 'Injector bench test & boost hose seals', cost: '€580–€1,050', ifIgnored: 'Smoking / piston damage', damageCost: '€2,800+' }
                ]
              },
              de: {
                headline: 'Zugstarker 150-PS-Diesel — Drallklappen, LiMa & M32 prüfen',
                strengths: [
                  'Souveräne 320 Nm machen Überholen selbst mit 7 Personen und Anhänger mühelos.',
                  'Optionale Aisin-AF40-Automatik verkraftet das Drehmoment deutlich besser als das M32.'
                ],
                watchouts: [
                  'Drallklappen-Gestänge am Ansaugkrümmer springt ab und ölt aus (480–850 €).',
                  'Lichtmaschinen fallen öfter aus; hohes Drehmoment stresst M32-Lager und ZMS.'
                ],
                beforeYouBuy: [
                  'Mit Taschenlampe oben auf den Ansaugkrümmer leuchten (Ölnebel oder loses Gestänge?).',
                  'Ladespannung der Lichtmaschine unter voller elektrischer Last prüfen.',
                  'Aisin-AF40-Automatik klar bevorzugen oder M32-Handschalter genau im 5./6. Gang prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Öl & Kraftstofffilter alle 15 Tkm', cost: '190–260 €', ifIgnored: 'Düsen-/Turboverschleiß', damageCost: '1.200 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'AGR reinigen & Drallklappen prüfen', cost: '220–360 €', ifIgnored: 'Notlauf / Leistungsverlust', damageCost: '750 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Zahnriemen-Set + Wasserpumpe', cost: '480–680 €', ifIgnored: 'Motorschaden bei Riss', damageCost: '2.600–3.600 €' },
                  { tier: 'red', km: '130.000–175.000 km / 8–12 J.', action: 'Drallklappen-Brücke & Lichtmaschine', cost: '760–1.250 €', ifIgnored: 'Ölverlust / Ladeausfall', damageCost: '1.600 €+' },
                  { tier: 'red', km: '175.000–215.000 km / 11–14 J.', action: 'M32-Lager / ZMS oder DPF-Reinigung', cost: '1.100–1.950 €', ifIgnored: 'Getriebe-/Turboschaden', damageCost: '2.600 €+' },
                  { tier: 'orange', km: '215.000–250.000+ km / 13–16 J.', action: 'Injektoren prüfen & Ladeluftschläuche', cost: '580–1.050 €', ifIgnored: 'Ruß / Kolbenschaden', damageCost: '2.800 €+' }
                ]
              },
              ru: {
                headline: 'Мощный дизель 150 л.с. — проверьте вихревые заслонки, генератор и M32',
                strengths: [
                  'Тяга 320 Н·м делает обгоны лёгкими даже с 7 пассажирами и прицепом.',
                  'Автомат Aisin AF40 переваривает момент намного надёжнее механики M32.'
                ],
                watchouts: [
                  'Тяга вихревых заслонок коллектора часто слетает с подтёками масла (€480–850).',
                  'Частые отказы генератора; высокий момент нагружает подшипники M32 и маховик.'
                ],
                beforeYouBuy: [
                  'Осмотрите с фонариком верх впускного коллектора (следы масла или слетевшая тяга).',
                  'Проверьте напряжение зарядки генератора под нагрузкой.',
                  'Лучше выбирать версию с автоматом AF40 или тщательно слушать МКПП M32.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло и топливный фильтр раз в 15 тыс. км', cost: '€190–260', ifIgnored: 'Износ форсунок и турбины', damageCost: '€1 200+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Чистка EGR и осмотр тяги заслонок', cost: '€220–360', ifIgnored: 'Потеря тяги / авария', damageCost: '€750+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Комплект ремня ГРМ + помпа', cost: '€480–680', ifIgnored: 'Капремонт при обрыве', damageCost: '€2 600–3 600' },
                  { tier: 'red', km: '130–175 тыс. км / 8–12 лет', action: 'Обновлённый коллектор с заслонками и генератор', cost: '€760–1 250', ifIgnored: 'Течи / разряд АКБ', damageCost: '€1 600+' },
                  { tier: 'red', km: '175–215 тыс. км / 11–14 лет', action: 'M32 / ДММ или мойка DPF', cost: '€1 100–1 950', ifIgnored: 'Поломка КПП / турбины', damageCost: '€2 600+' },
                  { tier: 'orange', km: '215–250+ тыс. км / 13–16 лет', action: 'Проверка форсунок и уплотнений впуска', cost: '€580–1 050', ifIgnored: 'Дым / прогар поршня', damageCost: '€2 800+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 5.4, badges: { en: ['M32 Bearing Risk', 'AF40 Auto Opt.'], de: ['M32-Lagerrisiko', 'AF40 optional'], ru: ['Риск M32', 'Есть Aisin AF40'] } },
          buildQualityRust: { score: 6.2, badges: { en: ['Galvanized Shell', 'Check Lower Doors'], de: ['Verzinkter Aufbau', 'Türkanten prüfen'], ru: ['Оцинковка кузова', 'Проверить двери'] } },
          electronicsReliability: { score: 6.0, badges: { en: ['Alternator Risk', 'Watch CIM Module'], de: ['LiMa-Schwachstelle', 'CIM prüfen'], ru: ['Риск генератора', 'Проверить CIM'] } },
          rideNoiseComfort: { score: 6.7, badges: { en: ['6th-Gear Cruiser', 'Diesel Hum'], de: ['6. Gang auf Bahn', 'Diesel-Brummen'], ru: ['6-я на трассе', 'Гул дизеля'] } },
          interiorQualityFeatures: { score: 6.7, badges: { en: ['Physical Dials', 'Durable Cabin'], de: ['Echte Drehregler', 'Robustes Cockpit'], ru: ['Физ. крутилки', 'Практичный салон'] } },
          visibilityManeuverability: { score: 7.3, badges: { en: ['High Seating', '11.1m Turning'], de: ['Hohe Sitzposition', '11,1m Wendekreis'], ru: ['Высокая посадка', 'Разворот 11,1м'] } },
          safetyProtection: { score: 6.4, badges: { en: ['5★ NCAP (2005)', 'Larger Brakes'], de: ['5★ NCAP (2005)', 'Große Bremsen'], ru: ['5★ NCAP (2005)', 'Крупные тормоза'] } },
          passengerSpaceErgonomics: { score: 8.6, badges: { en: ['Standard 7 Seats', 'Sliding 2nd Row'], de: ['7 Sitze Serie', 'Verschiebbar'], ru: ['7 мест в базе', 'Сдвижной ряд'] } },
          interiorBootSpace: { score: 9.7, badges: { en: ['645L / 1,820L', 'Flex7 Flat Floor'], de: ['645L / 1.820L', 'Flex7 eben'], ru: ['645 / 1 820 л', 'Ровный пол'] } },
          payloadTowing: { score: 7.9, badges: { en: ['550 kg Payload', '1,500 kg Braked'], de: ['550 kg Zuladung', '1.500 kg Zuglast'], ru: ['550 кг нагрузка', 'Прицеп 1 500 кг'] } },
          accelerationOvertaking: { score: 5.9, badges: { en: ['10.4s 0–100 km/h', '202 km/h Top'], de: ['10,4s 0–100 km/h', '202 km/h Vmax'], ru: ['10,4с до 100', '202 км/ч макс.'] } },
          midRangeTorquePassing: { score: 7.9, badges: { en: ['320 Nm @ 2,000', 'Effortless Passing'], de: ['320 Nm ab 2.000', 'Starker Durchzug'], ru: ['320 Н·м с 2 000', 'Лёгкие обгоны'] } },
          handlingAgility: { score: 6.2, badges: { en: ['Heavier Nose', 'Steady MPV Feel'], de: ['Schwerer vorn', 'Sicher'], ru: ['Тяжелее нос', 'Устойчивая'] } },
          brakingPerformance: { score: 6.8, badges: { en: ['Larger 4× Discs'], de: ['Größere Bremsen'], ru: ['Усиленные диски'] } },
          efficiencyFuel: { score: 6.6, badges: { en: ['6.5–7.5 L/100km', '58L · ~825 km'], de: ['6,5–7,5 L/100km', '58L · ~825 km'], ru: ['6,5–7,5 л/100 км', '58л · ~825 км'] } },
          taxInsuranceNorm: { score: 6.0, badges: { en: ['Euro 4 Diesel', 'Higher Tax'], de: ['Euro 4 Diesel', 'Höhere Steuer'], ru: ['Euro 4 дизель', 'Выше налог'] } },
          maintenanceRepairCosts: {
            score: 5.9,
            badges: { en: ['Swirl Flap Care', 'M32 & Alt. Risk'], de: ['Drallklappen', 'M32 & LiMa'], ru: ['Вихр. заслонки', 'M32 и ген.'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '120,000–150,000 km / 10 yrs', de: '120.000–150.000 km / 10 Jahre', ru: '120–150 тыс. км / 10 лет' },
                  action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemen-Set inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и водяной помпы' },
                  cost: '€480–€680'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'Gearbox oil (M32 or AF40) & fuel filter', de: 'Getriebeöl (M32/AF40) & Kraftstofffilter', ru: 'Масло КПП (M32/AF40) и топливный фильтр' },
                  cost: '€210–€390'
                }
              ],
              critical: [
                {
                  when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' },
                  action: { en: 'Intake manifold swirl-flap assembly replacement', de: 'Ansaugkrümmer mit Drallklappen ersetzen', ru: 'Замена впускного коллектора с вихревыми заслонками' },
                  cost: '€480–€850',
                  risk: { en: 'Oil leak, limp mode & boost loss', de: 'Ölverlust, Notlauf & Leistungsverlust', ru: 'Подтёки масла и потеря тяги' },
                  damage: '€1,100–€1,600'
                },
                {
                  when: { en: '100,000–170,000 km', de: '100.000–170.000 km', ru: '100–170 тыс. км' },
                  action: { en: 'Alternator replacement (common failure)', de: 'Lichtmaschine ersetzen (typischer Defekt)', ru: 'Замена генератора (типичный отказ)' },
                  cost: '€280–€450',
                  risk: { en: 'Loss of power steering & battery', de: 'Ausfall von Servo & Batterie', ru: 'Отказ ЭГУР и разряд АКБ' },
                  damage: '€550–€850'
                }
              ]
            }
          },
          depreciationResale: { score: 6.4, badges: { en: ['Strong Tow Spec', 'Euro 4 Ceiling'], de: ['Beliebter Zieher', 'Euro-4-Grenze'], ru: ['Сильный тягач', 'Потолок Euro 4'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Argonsilber Metallic', code: '176 / GAN', hex: '#c2c8ce', glow: 'rgba(194, 200, 206, 0.18)', isDefault: true },
    { name: 'Saphirschwarz Metallic', code: '20R / GBG', hex: '#181a1f', glow: 'rgba(55, 65, 81, 0.18)' },
    { name: 'Schneeweiß (Casablanca)', code: '474 / GAZ', hex: '#f2f4f7', glow: 'rgba(242, 244, 247, 0.16)' },
    { name: 'Karbongrau Metallic', code: '177 / GAR', hex: '#4f555b', glow: 'rgba(79, 85, 91, 0.18)' },
    { name: 'Metro Blau Metallic', code: '168 / G2T', hex: '#4e6073', glow: 'rgba(78, 96, 115, 0.2)' },
    { name: 'Ultrablau Metallic', code: '21B / G2U', hex: '#1d4d8f', glow: 'rgba(29, 77, 143, 0.2)' },
    { name: 'Powerrot (Magmarot)', code: '547 / G0C', hex: '#b8252c', glow: 'rgba(184, 37, 44, 0.2)' },
    { name: 'Muskatgrau Metallic', code: '40H / GUE', hex: '#6c665f', glow: 'rgba(108, 102, 95, 0.18)' }
  ],
  engineDates: {
    '1.6-105': '07/2005–12/2007',
    '1.6-115': '01/2008–12/2014',
    '1.8-140': '07/2005–12/2014',
    '2.2-direct-150': '07/2005–06/2010',
    '2.0-turbo-200': '07/2005–06/2010',
    '1.7-cdti-110': '01/2008–12/2014',
    '1.7-cdti-125': '01/2008–12/2014',
    '1.9-cdti-120': '07/2005–06/2010',
    '1.9-cdti-150': '07/2005–06/2010'
  },
  inDepth: {
    defaultEngineId: '1.8-140',
    defaultGroupKey: 'petrol-na',
    verdict: {
      en: 'The **Opel Zafira B** remains one of Europe’s smartest budget **7-seat family MPVs**. Its clever **Flex7 seating system** hides the third row flat into the floor in seconds while leaving a generous **645 L five-seat boot** inside a compact 4.47 m footprint. Mechanical parts are inexpensive, physical cabin controls are easy to use, and independent garages know the car inside out.\n\nBuy carefully by **powertrain and gearbox**: the **1.8 16V (140 HP) with the F17 5-speed manual** is the undisputed sweet spot because it avoids both the high-risk 2.2 Direct fuel pump and the **bearing-prone M32 6-speed manual**. Diesel buyers seeking motorway range should target the facelift **1.7 CDTI (125 HP)** or the durable **8-valve 1.9 CDTI (120 HP)** paired with the **Aisin AF40 automatic**, while inspecting lower door seams, rear springs, and CIM steering modules before purchase.',
      de: 'Der **Opel Zafira B** gehört bis heute zu den klügsten bezahlbaren **7-Sitzer-Familienvans** auf dem Markt. Sein geniales **Flex7-Sitzsystem** versenkt die dritte Reihe sekundenschnell im Boden und bietet bei 4,47 m Länge satte **645 L Kofferraum** als Fünfsitzer. Ersatzteile sind günstig, die physische Bedienung ist herrlich unkompliziert und jede freie Werkstatt kennt das Modell bestens.\n\nEntscheidend beim Kauf ist die **Motor-Getriebe-Wahl**: Der **1.8 16V (140 PS) mit dem F17-5-Gang-Getriebe** ist die klar beste Empfehlung, da er sowohl die teure 2.2-Direct-Hochdruckpumpe als auch das **lageranfällige M32-6-Gang-Getriebe** umgeht. Vielfahrer greifen zum Facelift-**1.7 CDTI (125 PS)** oder dem robusten **8V-1.9-CDTI (120 PS)** mit **Aisin-AF40-Automatik** und prüfen vor dem Kauf untere Türkanten, Hinterfedern sowie das CIM-Modul.',
      ru: ' **Opel Zafira B** остаётся одним из самых выгодных **семейных 7-местных минивэнов** на вторичном рынке. Удобная система **Flex7** за секунды убирает третий ряд в ровный пол, оставляя внушительный **багажник 645 л** при скромной длине 4,47 м. Запчасти стоят дёшево, физические кнопки удобны, а конструкцию знает любой сервис.\n\nГлавное при покупке — **выбор связки двигателя и КПП**: **1.8 16V (140 л.с.) с 5-ступенчатой МКПП F17** является безусловным фаворитом, поскольку лишён дорогого ТНВД версии 2.2 Direct и **проблемной 6-ст. механики M32**. Любителям трассы подойдут рестайлинговый **1.7 CDTI (125 л.с.)** или выносливый **8-клапанный 1.9 CDTI (120 л.с.) с автоматом Aisin AF40** при условии осмотра кромок дверей, задних пружин и модуля CIM.'
    },
    engineCosts: {
      '1.6-105': { group: 'petrol-na', avgFuelL100: 8.1, fuelPrice: 1.72, tax: 108, ins: 490, service: 230 },
      '1.6-115': { group: 'petrol-na', avgFuelL100: 8.0, fuelPrice: 1.72, tax: 112, ins: 500, service: 235 },
      '1.8-140': { group: 'petrol-na', avgFuelL100: 8.4, fuelPrice: 1.72, tax: 128, ins: 530, service: 245 },
      '2.2-direct-150': { group: 'petrol-direct', avgFuelL100: 9.2, fuelPrice: 1.78, tax: 156, ins: 580, service: 340 },
      '2.0-turbo-200': { group: 'petrol-turbo', avgFuelL100: 10.2, fuelPrice: 1.82, tax: 170, ins: 670, service: 360 },
      '1.7-cdti-110': { group: 'diesel-17', avgFuelL100: 6.2, fuelPrice: 1.62, tax: 205, ins: 560, service: 290 },
      '1.7-cdti-125': { group: 'diesel-17', avgFuelL100: 6.3, fuelPrice: 1.62, tax: 215, ins: 580, service: 295 },
      '1.9-cdti-120': { group: 'diesel-19', avgFuelL100: 6.8, fuelPrice: 1.62, tax: 293, ins: 590, service: 310 },
      '1.9-cdti-150': { group: 'diesel-19', avgFuelL100: 7.0, fuelPrice: 1.62, tax: 293, ins: 620, service: 335 }
    },
    groups: {
      'petrol-na': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Solid 1.6/1.8 Core', note: 'Main inspection defects are worn rear springs, brake lines, and minor oil leaks.' },
            { source: 'ADAC Pannenstatistik', value: 'Average Age-Adjusted', note: 'Ignition coil packs and aging batteries cause most roadside callouts.' },
            { source: 'Owner Survey', value: 'High Value Score', note: 'Praised for Flex7 space and low independent-garage repair costs.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solide Basis-Motoren', note: 'Häufigste Mängel betreffen hintere Federn, Bremsleitungen und leichten Ölverlust.' },
            { source: 'ADAC Pannenstatistik', value: 'Klassentypisches Niveau', note: 'Zündmodule und Batterien sind die häufigsten Pannenursachen im Alter.' },
            { source: 'Käufer-Feedback', value: 'Top Preis-Leistung', note: 'Viel Lob für Flex7-Raumkonzept und günstige freie Werkstattpreise.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкая база 1.6/1.8', note: 'Основные замечания: задние пружины, тормозные трубки и подтёки масла.' },
            { source: 'ADAC Pannenstatistik', value: 'Средний уровень', note: 'Чаще всего вызывают эвакуатор модуль зажигания и старый аккумулятор.' },
            { source: 'Опрос владельцев', value: 'Выгодное владение', note: 'Ценят за простор Flex7 и доступные цены на ремонт.' }
          ]
        },
        extendedChecks: {
          en: [
            'Check the cold coolant reservoir for oily film indicating hardened oil-cooler gaskets (XER engines).',
            'Confirm timing belt kit + water pump invoice within 10 years or 150,000 km.',
            'Test all rear power windows and speakers for broken wiring inside the door bellows.'
          ],
          de: [
            'Kalten Kühlmittelbehälter auf Ölfilm prüfen (typisch bei alten Ölkühler-Dichtungen der XER-Motoren).',
            'Zahnriemen-Rechnung inkl. Wasserpumpe (max. 10 Jahre / 150.000 km) zeigen lassen.',
            'Hintere Fensterheber und Lautsprecher auf Kabelbruch in den Gummitüllen testen.'
          ],
          ru: [
            'Проверьте бачок антифриза на холодную — масляная плёнка выдаёт прокладки маслоохладителя.',
            'Проверьте дату замены ремня ГРМ и помпы (не старше 10 лет / 150 тыс. км).',
            'Проверьте задние стеклоподъёмники и динамики на перелом проводов в гофре.'
          ]
        },
        savingsNote: {
          en: 'Choosing 1.6/1.8L with the F17 5-speed manual saves €1,000–€1,600 in M32 gearbox risk and avoids diesel DPF/DMF upkeep.',
          de: 'Der Griff zum 1.6/1.8L mit F17-5-Gang spart das M32-Lagerrisiko (1.000–1.600 €) sowie teure DPF- und ZMS-Kosten.',
          ru: 'Выбор 1.6/1.8 с механикой F17 страхует от ремонта КПП M32 (€1 000–1 600) и дорогих трат на DPF/ДММ.'
        },
        market: {
          supplyDemand: {
            en: 'Very broad supply across Germany and Central Europe; clean facelift 1.8L manuals sell quickly.',
            de: 'Sehr breites Angebot in Deutschland; gepflegte Facelift-1.8L-Handschalter sind schnell vergriffen.',
            ru: 'Очень широкий выбор в Европе; ухоженные рестайлинговые 1.8 на механике быстро находят покупателей.'
          },
          sweetSpot: {
            en: '2009–2013 1.8L (140 HP) Innovation / Cosmo manual under 150,000 km (€4,600–€6,200).',
            de: 'Baujahr 2009–2013 als 1.8 (140 PS) Innovation/Cosmo Handschalter unter 150 Tkm (4.600–6.200 €).',
            ru: '2009–2013 г.в., 1.8 (140 л.с.) Innovation/Cosmo на механике до 150 тыс. км (€4 600–6 200).'
          },
          outlook3to5yr: {
            en: 'Already near its depreciation floor; well-kept running 7-seaters retain €2,500–€4,000 steadily.',
            de: 'Weitgehend am Preisboden angekommen; gepflegte 7-Sitzer mit HU halten stabil 2.500–4.000 €.',
            ru: 'Цена уже близка к дну; живые 7-местные экземпляры стабильно держат €2 500–4 000.'
          }
        },
        watchoutExtra: {
          en: [
            'Avoid jerky Easytronic MTA-5 models unless the actuator has a recent rebuild invoice.',
            'Listen for brief metallic cam-phaser rattle on dead-cold starts (Z18XER/A18XER).'
          ],
          de: [
            'Easytronic-MTA-5 möglichst meiden, sofern kein aktueller Aktuator-Beleg vorliegt.',
            'Beim Kaltstart kurz auf metallisches Klackern der Nockenwellenversteller achten.'
          ],
          ru: [
            'Лучше избегать робота Easytronic, если нет свежих чеков на ремонт актуатора.',
            'При холодном запуске прислушайтесь к стуку шестерён фазовращателей.'
          ]
        }
      },
      'petrol-direct': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Higher Defect Risk', note: 'Emissions, leaks, and chassis wear push failure rates higher than 1.8L.' },
            { source: 'Owner Forums', value: 'HPFP & Chain Focus', note: 'High-pressure fuel pump and timing chains dominate unexpected repair bills.' },
            { source: 'Fuel Rule', value: 'E5 Petrol Only', note: 'Opel explicitly excludes the Z22YH engine from E10 petrol compatibility.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Höhere Mängelquote', note: 'Abgaswerte, Undichtigkeiten und Fahrwerk fallen häufiger auf als beim 1.8L.' },
            { source: 'Besitzer-Berichte', value: 'HDP & Kette im Fokus', note: 'Hochdruckpumpe und Steuerketten dominieren teure Reparaturen.' },
            { source: 'Kraftstoff-Hinweis', value: 'Nur Super E5', note: 'Der Z22YH hat als einziger Zafira B keine E10-Freigabe.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Повышенный риск', note: 'Чаще встречаются замечания по выхлопу, течам и подвеске.' },
            { source: 'Отзывы владельцев', value: 'ТНВД и цепи ГРМ', note: 'Главные статьи внеплановых трат — топливный насос и комплект цепей.' },
            { source: 'Топливо', value: 'Только E5', note: 'Двигатель Z22YH не допускает использование бензина E10.' }
          ]
        },
        extendedChecks: {
          en: [
            'Demand documented receipts for high-pressure fuel pump and timing/balance chain kit.',
            'Perform a full-throttle acceleration run past 4,000 rpm watching for limp mode.',
            'Inspect M32 6-speed gearbox in 5th and 6th gear for whine or lever jump.'
          ],
          de: [
            'Rechnungen für Hochdruckpumpe sowie Steuer- und Ausgleichswellenkette vorlegen lassen.',
            'Vollgas-Durchzug über 4.000 U/min testen (Ruckeln/Notlauf = Pumpenverdacht).',
            'M32-6-Gang-Getriebe im 5./6. Gang auf Heulen und Hebelbewegung prüfen.'
          ],
          ru: [
            'Попросите чеки на замену ТНВД и полного комплекта цепей ГРМ.',
            'Сделайте разгон в пол выше 4 000 об/мин — рывки выдают умирающий насос.',
            'Проверьте 5-ю и 6-ю передачи M32 на вой и ход рычага.'
          ]
        },
        savingsNote: {
          en: 'Lower purchase price rarely offsets potential €1,800–€2,900 combined HPFP and chain repairs.',
          de: 'Der günstigere Kaufpreis gleicht mögliche 1.800–2.900 € für Pumpe und Ketten selten aus.',
          ru: 'Низкая цена покупки редко перекрывает возможный ремонт ТНВД и цепей на €1 800–2 900.'
        },
        market: {
          supplyDemand: {
            en: 'Smaller buyer pool keeps prices low; clean examples with fresh chain/pump work are rare.',
            de: 'Geringe Nachfrage drückt Preise; sauber durchreparierte Exemplare sind selten.',
            ru: 'Небольшой спрос держит цены низко; ухоженные машины с новыми цепями встречаются редко.'
          },
          sweetSpot: {
            en: 'Only consider a verified Aisin AF22 automatic with recent HPFP and timing chain receipts.',
            de: 'Nur mit frischen Ketten-/Pumpen-Belegen und idealerweise Aisin-AF22-Automatik erwägen.',
            ru: 'Имеет смысл только с автоматом AF22 и свежими документами на цепи и ТНВД.'
          },
          outlook3to5yr: {
            en: 'Remains heavily discounted relative to 1.8L petrol models due to repair reputation.',
            de: 'Bleibt wegen des Reparaturrufs dauerhaft deutlich unter dem 1.8L-Preisniveau.',
            ru: 'Останется существенно дешевле версии 1.8 из-за репутации дорогого ремонта.'
          }
        },
        watchoutExtra: {
          en: [
            'Confirm prior owners consistently used E5 or Super Plus fuel.',
            'Budget for higher 8.6–9.8 L/100km petrol consumption compared with the 1.8L.'
          ],
          de: [
            'Prüfen, ob konsequent Super E5 oder Super Plus getankt wurde.',
            'Spürbar höheren Verbrauch von 8,6–9,8 L/100km einkalkulieren.'
          ],
          ru: [
            'Убедитесь, что машину заправляли качественным топливом без E10.',
            'Закладывайте более высокий расход 8,6–9,8 л/100 км.'
          ]
        }
      },
      'petrol-turbo': {
        stats: {
          en: [
            { source: 'Owner Forums', value: 'Tough Core Block', note: 'Cast-iron Z20LER internals tolerate high mileage when oil stays fresh.' },
            { source: 'Key Risk', value: 'M32 & Turbo Seals', note: 'Gearbox bearings and valve stem seals are the main aged-car expenses.' },
            { source: 'Rarity', value: 'Low EU Supply', note: 'Far scarcer than diesels or 1.8L models; unmodified cars hold value.' }
          ],
          de: [
            { source: 'Foren-Erfahrung', value: 'Robuster Block', note: 'Grauguss-Z20LER hält mechanisch viel aus, solange Ölwechsel stimmen.' },
            { source: 'Hauptrisiko', value: 'M32 & Schaftdichtung', note: 'Getriebelager und Ventilschaftdichtungen sind die typischen Kostentreiber.' },
            { source: 'Seltenheit', value: 'Knappes Angebot', note: 'Deutlich seltener als 1.8L oder Diesel; originale Autos sind wertstabil.' }
          ],
          ru: [
            { source: 'Отзывы владельцев', value: 'Крепкий блок', note: 'Чугунный блок Z20LER вынослив при частой замене масла.' },
            { source: 'Главный риск', value: 'M32 и колпачки', note: 'Подшипники КПП и маслосъёмные колпачки — основные вложения.' },
            { source: 'Редкость', value: 'Мало предложений', note: 'Встречается редко; ухоженные экземпляры без чипа держат цену.' }
          ]
        },
        extendedChecks: {
          en: [
            'Idle warm for 3 minutes and blip the throttle to detect blue smoke from worn valve stem seals.',
            'Inspect exhaust manifold / turbo housing around wastegate for heat cracks.',
            'Avoid poorly modified software tunes that overheat stock turbo and M32 bearings.'
          ],
          de: [
            'Warmen Motor 3 Minuten im Leerlauf lassen und beim Gasstoß auf blauen Rauch prüfen.',
            'Turbolader-Krümmer im Bereich des Wastegates auf Hitzerisse kontrollieren.',
            'Unbelegte Tuning-Software meiden, da sie Turbo und M32-Getriebe stark belastet.'
          ],
          ru: [
            'После 3 минут на холостых газаните и проверьте отсутствие сизого дыма.',
            'Осмотрите горячую часть турбины и коллектор на трещины.',
            'Избегайте машин с неизвестным чип-тюнингом — он убивает турбину и M32.'
          ]
        },
        savingsNote: {
          en: 'Lower purchase cost than a Zafira OPC while offering ~85% of the real-world motorway pace.',
          de: 'Deutlich günstiger als ein Zafira OPC, bietet im Alltag aber rund 85 % der Autobahn-Dynamik.',
          ru: 'Заметно дешевле версии OPC, но дарит около 85% её реальной динамики на трассе.'
        },
        market: {
          supplyDemand: {
            en: 'Limited supply across Europe; clean unmodified cars sell fast to enthusiast families.',
            de: 'Geringes Angebot; unverbastelte Exemplare sind bei sportlichen Familien sehr begehrt.',
            ru: 'Предложений мало; оригинальные машины быстро уходят к ценителям.'
          },
          sweetSpot: {
            en: 'Unmodified 2006–2008 Sport / Cosmo with documented belt + M32 bearing service (€5,000–€7,200).',
            de: 'Unverbastelter 2006–2008 Sport/Cosmo mit belegtem Zahnriemen & M32-Check (5.000–7.200 €).',
            ru: 'Стоковый 2006–2008 Sport/Cosmo со свежим ГРМ и проверенной M32 (€5 000–7 200).'
          },
          outlook3to5yr: {
            en: 'Collector-adjacent sleeper floor keeps clean stock examples steady around €4,500–€6,500.',
            de: 'Als seltener Sleeper bleiben saubere Serienfahrzeuge stabil um 4.500–6.500 €.',
            ru: 'Редкий характер удерживает цены живых машин на уровне €4 500–6 500.'
          }
        },
        watchoutExtra: {
          en: [
            'Check front tyre inner-edge wear and brake disc thickness from brisk driving.',
            'Verify premium fuel history and short 10k km oil intervals.'
          ],
          de: [
            'Reifeninnenkanten und Bremsscheiben auf sportlichen Verschleiß kontrollieren.',
            'Kurze 10-Tkm-Ölwechsel und Super-Plus-Pflege nachvollziehen.'
          ],
          ru: [
            'Проверьте износ шин и толщину тормозных дисков.',
            'Уточните интервалы замены масла и марку бензина.'
          ]
        }
      },
      'diesel-17': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Solid Facelift Core', note: 'Later 2008–2014 models show improved seals and rust protection.' },
            { source: 'ADAC Pannenstatistik', value: 'Watch SCV & EGR', note: 'Fuel metering valves and clogged EGRs cause most diesel callouts.' },
            { source: 'Fuel Economy', value: '5.8–6.7 L/100km', note: 'Strongest everyday efficiency across the entire Zafira B lineup.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solide Facelift-Basis', note: 'Späte Baujahre 2008–2014 zeigen besseren Schutz und weniger Kleinmängel.' },
            { source: 'ADAC Pannenstatistik', value: 'SCV & AGR beachten', note: 'Zumesseinheit und AGR-Ventil sind häufige Pannen- bzw. Notlaufursachen.' },
            { source: 'Verbrauch', value: '5,8–6,7 L/100km', note: 'Sparsamste Motorisierung der gesamten Zafira-B-Baureihe.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкий рестайлинг', note: 'Поздние машины 2008–2014 гг. лучше защищены и реже ломаются по мелочи.' },
            { source: 'ADAC Pannenstatistik', value: 'Следить за SCV и EGR', note: 'Клапан SCV и EGR — главные причины неровной работы и аварийного режима.' },
            { source: 'Расход топлива', value: '5,8–6,7 л/100 км', note: 'Самая экономичная версия во всей линейке Zafira B.' }
          ]
        },
        extendedChecks: {
          en: [
            'Listen for rhythmic warm-idle surging — classic worn SCV fuel pressure valve.',
            'Test 5th and 6th gears on the motorway for M32 bearing whine or lever movement.',
            'Inspect oil dipstick level to ensure no diesel dilution from aborted city DPF regens.'
          ],
          de: [
            'Warmen Leerlauf auf rhythmisches Sägen achten (Zumesseinheit/SCV).',
            'Im 5. und 6. Gang unter Last auf M32-Heulen und wackelnden Schalthebel testen.',
            'Ölpeilstab auf zu hohen Stand durch Diesel-Verdünnung kontrollieren.'
          ],
          ru: [
            'Проверьте стабильность холостого хода на прогретом моторе (клапан SCV).',
            'Послушайте 5-ю и 6-ю передачи M32 на отсутствие воя подшипников.',
            'Убедитесь, что уровень масла не завышен из-за попадания дизеля.'
          ]
        },
        savingsNote: {
          en: 'Euro 5 status and ~6.2 L/100km consumption make it the cheapest high-mileage Zafira B to run.',
          de: 'Euro 5 und rund 6,2 L/100km machen ihn zum günstigsten Zafira B für Vielfahrer.',
          ru: 'Норма Euro 5 и расход ~6,2 л/100 км делают его самым выгодным вариантом для больших пробегов.'
        },
        market: {
          supplyDemand: {
            en: 'Broad facelift supply in Germany; 125 HP Innovation / Family trims are most sought after.',
            de: 'Großes Facelift-Angebot; 125-PS-Innovation-/Family-Modelle sind am gefragtesten.',
            ru: 'Большой выбор рестайлинга; версия 125 л.с. пользуется максимальным спросом.'
          },
          sweetSpot: {
            en: '2011–2014 1.7 CDTI (125 HP) Innovation / Family under 165,000 km (€4,800–€6,600).',
            de: 'Baujahr 2011–2014 als 1.7 CDTI (125 PS) Innovation/Family unter 165 Tkm (4.800–6.600 €).',
            ru: '2011–2014 г.в., 1.7 CDTI (125 л.с.) Innovation/Family до 165 тыс. км (€4 800–6 600).'
          },
          outlook3to5yr: {
            en: 'Euro 5 keeps it viable longer than older 1.9 Euro 4 diesels, holding €2,800–€4,500.',
            de: 'Euro 5 sichert langfristig höhere Nachfrage als Euro-4-Diesel (ca. 2.800–4.500 €).',
            ru: 'Класс Euro 5 поддерживает цену лучше старых дизелей Euro 4 (€2 800–4 500).'
          }
        },
        watchoutExtra: {
          en: [
            'Do not buy a 1.7 CDTI solely for short urban commutes under 10 km.',
            'Verify timing belt replacement interval on older 2008–2010 models.'
          ],
          de: [
            'Keinen 1.7 CDTI für reine Kurzstrecken unter 10 km kaufen.',
            'Zahnriemen-Wechsel bei Baujahren 2008–2010 per Rechnung bestätigen.'
          ],
          ru: [
            'Не берите 1.7 CDTI исключительно для коротких поездок по городу.',
            'Проверьте замену ремня ГРМ на машинах 2008–2010 годов.'
          ]
        }
      },
      'diesel-19': {
        stats: {
          en: [
            { source: 'Owner Surveys', value: '8V Beats 16V', note: '120 HP 8-valve avoids intake swirl-flap repairs that hit 150 HP 16-valve models.' },
            { source: 'Driveline Tip', value: 'Aisin AF40 Auto', note: '6-speed torque auto completely bypasses M32 bearing and DMF bills.' },
            { source: 'Zone Status', value: 'Euro 4 Diesel', note: 'Check local German city diesel-ban rules before daily urban commuting.' }
          ],
          de: [
            { source: 'Käufer-Erfahrung', value: '8V vor 16V', note: 'Der 120-PS-8V vermeidet die anfälligen Drallklappen des 150-PS-16V.' },
            { source: 'Getriebe-Tipp', value: 'Aisin AF40 Automatik', note: 'Die 6-Stufen-Automatik umgeht M32-Lagerschäden und ZMS-Kosten komplett.' },
            { source: 'Umweltzone', value: 'Euro-4-Diesel', note: 'Vor dem Kauf regionale Diesel-Fahrverbote in Innenstädten prüfen.' }
          ],
          ru: [
            { source: 'Отзывы владельцев', value: '8V надёжнее 16V', note: '120-сильный 8V лишён вихревых заслонок, ломающихся на 150-сильном 16V.' },
            { source: 'Совет по КПП', value: 'Автомат Aisin AF40', note: '6-ст. автомат полностью избавляет от проблем с M32 и маховиком.' },
            { source: 'Эко-зоны', value: 'Дизель Euro 4', note: 'Проверьте ограничения для дизелей Euro 4 в вашем городе.' }
          ]
        },
        extendedChecks: {
          en: [
            'Check charging voltage under load (alternators fail regularly on 1.9 CDTI).',
            'On 150 HP 16V engines, inspect the swirl-flap linkage rod on top of the intake manifold.',
            'Warm up Aisin AF40 automatic for 15 minutes checking smooth 2–3 and D–R shifts.'
          ],
          de: [
            'Ladespannung unter Last messen (Lichtmaschinen fallen beim 1.9 CDTI öfter aus).',
            'Beim 150-PS-16V das Drallklappen-Gestänge oben auf dem Ansaugkrümmer kontrollieren.',
            'Aisin-AF40-Automatik warmfahren und weiche 2–3- sowie D–R-Schaltwechsel testen.'
          ],
          ru: [
            'Замерьте напряжение зарядки под нагрузкой (частая слабость 1.9 CDTI).',
            'На 150 л.с. осмотрите тягу вихревых заслонок сверху впускного коллектора.',
            'Прогрейте автомат AF40 и проверьте плавность переключений 2–3 и D–R.'
          ]
        },
        savingsNote: {
          en: 'Choosing 1.9 CDTI 120 HP with the Aisin AF40 automatic avoids swirl flaps, M32 bearings, and dual-mass flywheel bills.',
          de: 'Der 1.9 CDTI (120 PS) mit Aisin AF40 spart Drallklappen, M32-Lagerschäden und Zweimassenschwungrad-Kosten.',
          ru: 'Связка 1.9 CDTI (120 л.с.) + автомат AF40 экономит на заслонках, подшипниках M32 и маховике.'
        },
        market: {
          supplyDemand: {
            en: 'Affordable used towing bargains; AF40 automatic models attract strong rural buyer demand.',
            de: 'Günstige Zugfahrzeug-Schnäppchen; AF40-Automatikmodelle bleiben außerhalb von Städten gefragt.',
            ru: 'Выгодные тягачи на вторичке; версии с автоматом AF40 ценятся за пределами мегаполисов.'
          },
          sweetSpot: {
            en: '2006–2009 1.9 CDTI 8V (120 HP) with Aisin AF40 auto and documented timing belt (€3,500–€5,000).',
            de: 'Baujahr 2006–2009 als 1.9 CDTI (120 PS) mit AF40-Automatik und Zahnriemen-Beleg (3.500–5.000 €).',
            ru: '2006–2009 г.в., 1.9 CDTI (120 л.с.) с автоматом AF40 и свежим ГРМ (€3 500–5 000).'
          },
          outlook3to5yr: {
            en: 'Euro 4 caps upside in urban areas, yet clean towing automatics hold €2,200–€3,600.',
            de: 'Euro 4 begrenzt den Preis in Städten, gute Automatik-Zugwagen halten jedoch 2.200–3.600 €.',
            ru: 'Норма Euro 4 ограничивает цену в городах, но живые автоматы держат €2 200–3 600.'
          }
        },
        watchoutExtra: {
          en: [
            'Verify whether the DPF and EGR valve have been cleaned or replaced in recent invoices.',
            'Test thermostat warm-up speed — coolant must reach ~88–90°C steadily.'
          ],
          de: [
            'Belege für gereinigten oder ersetzten Partikelfilter und AGR-Ventil prüfen.',
            'Auf zügiges Erreichen von ca. 88–90 °C Kühlmitteltemperatur achten (Thermostat).'
          ],
          ru: [
            'Проверьте документы по чистке или замене DPF и клапана EGR.',
            'Убедитесь, что мотор быстро прогревается до 88–90 °C (исправность термостата).'
          ]
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: '2008 Facelift Upgrades', de: 'Facelift-Upgrades ab 2008', ru: 'Обновления рестайлинга 2008' },
      faceliftKicker: { en: 'Facelift', de: 'Facelift', ru: 'Рестайлинг' },
      trims: [
        {
          id: 'selection',
          tierClass: 'tier-2',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Selection', de: 'Selection', ru: 'Selection' },
          delta: { en: '-€500 – €900', de: '-500 – 900 €', ru: '-€500 – €900' },
          isSweetSpot: false,
          summary: {
            en: 'Flex7 7 seats, ESP Plus, 6 airbags, steel wheels, often manual AC or none on earliest cars.',
            de: 'Flex7-7-Sitzer, ESP Plus, 6 Airbags, Stahlfelgen, teils ohne Klimaautomatik.',
            ru: 'Flex7 (7 мест), ESP Plus, 6 подушек, стальные диски, простой салон.'
          },
          highlights: {
            en: ['Flex7 7 Seats', 'ESP Plus & 6 Airbags', 'Manual Front Windows Opt.'],
            de: ['Flex7-7-Sitzer', 'ESP Plus & 6 Airbags', 'Einfache Ausstattung'],
            ru: ['7 мест Flex7', 'ESP Plus и 6 подушек', 'Базовый комфорт']
          }
        },
        {
          id: 'edition',
          tierClass: 'tier-4',
          tier: { en: 'Mid-Spec', de: 'Mittelklasse', ru: 'Средняя' },
          name: { en: 'Edition / Family', de: 'Edition / Family', ru: 'Edition / Family' },
          delta: { en: '-€200 – €400', de: '-200 – 400 €', ru: '-€200 – €400' },
          isSweetSpot: false,
          summary: {
            en: 'Popular everyday spec adding air conditioning, CD 30 MP3 audio, roof rails, and body-colored trim.',
            de: 'Beliebter Alltagstrim mit Klimaanlage, CD 30 MP3, Dachreling und lackierten Griffen.',
            ru: 'Популярная версия с кондиционером, аудио CD 30 MP3 и рейлингами.'
          },
          highlights: {
            en: ['Manual AC', 'Silver Roof Rails', 'CD 30 MP3 Audio'],
            de: ['Klimaanlage', 'Dachreling', 'CD 30 MP3'],
            ru: ['Кондиционер', 'Рейлинги на крыше', 'Аудио CD 30 MP3']
          }
        },
        {
          id: 'innovation',
          tierClass: 'tier-6',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Innovation / Cosmo', de: 'Innovation / Cosmo', ru: 'Innovation / Cosmo' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: {
            en: 'Best used buy: automatic climate, chrome trim, 16"/17" alloys, cruise control & optional Bi-Xenon AFL.',
            de: 'Preis-Leistungs-Sieger: Klimaautomatik, Chrom-Leisten, 16"/17"-Alus, Tempomat & oft Bi-Xenon AFL.',
            ru: 'Лучший выбор: климат-контроль, хром-пакет, литые диски 16"/17" и круиз-контроль.'
          },
          highlights: {
            en: ['Automatic Climate', 'Chrome Window Trim', '16–17" Alloy Wheels'],
            de: ['Klimaautomatik', 'Chrom-Fensterleisten', 'Alufelgen 16–17"'],
            ru: ['Климат-контроль', 'Хром-отделка окон', 'Диски 16–17"']
          }
        },
        {
          id: 'sport',
          tierClass: 'tier-8',
          tier: { en: 'Sport', de: 'Sport', ru: 'Спорт' },
          name: { en: 'Sport', de: 'Sport', ru: 'Sport' },
          delta: { en: '+€300 – €700', de: '+300 – 700 €', ru: '+€300 – €700' },
          isSweetSpot: false,
          summary: {
            en: 'Firm lowered suspension, bolstered sport seats, leather steering wheel, and 17" alloy wheels.',
            de: 'Strafferes Sportfahrwerk, konturierte Sportsitze, Lederlenkrad und 17"-Alufelgen.',
            ru: 'Спортивная подвеска, сиденья с поддержкой, кожаный руль и диски 17".'
          },
          highlights: {
            en: ['Sport Seats', '17" Alloys', 'Sport Button / IDS+ Opt.'],
            de: ['Sportsitze', '17"-Alufelgen', 'Sport-Taste / IDS+ opt.'],
            ru: ['Спорткресла', 'Диски 17"', 'Кнопка Sport / IDS+']
          }
        }
      ],
      matrix: [
        { feature: { en: 'Flex7 7-Seat System', de: 'Flex7-7-Sitzsystem', ru: 'Система 7 мест Flex7' }, vals: ['std', 'std', 'std', 'std'] },
        { feature: { en: 'Air Conditioning / Climate', de: 'Klima / Klimaautomatik', ru: 'Кондиционер / Климат' }, vals: ['opt', 'std', 'std', 'std'] },
        { feature: { en: '16–17" Alloy Wheels', de: 'Alufelgen 16–17"', ru: 'Литые диски 16–17"' }, vals: ['no', 'opt', 'std', 'std'] },
        { feature: { en: 'Chrome Beltline & Grille', de: 'Chromleisten & Grill', ru: 'Хром-пакет кузова' }, vals: ['no', 'no', 'std', 'opt'] },
        { feature: { en: 'Cruise Control', de: 'Tempomat', ru: 'Круиз-контроль' }, vals: ['opt', 'opt', 'std', 'std'] },
        { feature: { en: 'Heated Front Seats', de: 'Sitzheizung vorn', ru: 'Подогрев сидений' }, vals: ['no', 'opt', 'std', 'opt'] },
        { feature: { en: 'Sport Seats & Suspension', de: 'Sportsitze & Sportfahrwerk', ru: 'Спорткресла и подвеска' }, vals: ['no', 'no', 'opt', 'std'] }
      ],
      interiorNotes: {
        en: [
          'Clear physical climate and radio controls with durable upholstery that resists family wear.',
          'Optional panorama roof with overhead storage bins adds airy light — check sunblind motors.'
        ],
        de: [
          'Klare physische Klima- und Radio-Bedienelemente mit robusten familientauglichen Bezügen.',
          'Optionales Panorama-Dach mit Ablagefächern sorgt für viel Licht — Sonnenrollo-Motoren testen.'
        ],
        ru: [
          'Понятные физические кнопки климата и магнитолы, износостойкая семейная обивка.',
          'Опциональная панорамная крыша с ящиками добавляет света — проверьте привод шторок.'
        ]
      },
      cabinByPowertrain: {
        petrol: {
          en: 'Quiet idle and smooth vibration-free cabin in town; shorter 5th gear on 1.6/1.8L raises motorway hum above 120 km/h.',
          de: 'Ruhiger Leerlauf in der Stadt; der kurze 5. Gang bei 1.6/1.8L erhöht den Autobahnpegel ab 120 km/h.',
          ru: 'Тихая работа в городе; короткая 5-я передача на 1.6/1.8 повышает шум на трассе свыше 120 км/ч.'
        },
        diesel: {
          en: 'Noticeable cold diesel clatter at idle, but 6th gear makes long motorway cruising relaxed and quieter than base petrols.',
          de: 'Kalt hörbares Diesel-Nageln, auf der Autobahn dank 6. Gang aber entspannter als die 5-Gang-Benziner.',
          ru: 'На холодную дизель заметно шумит, но на трассе 6-я передача делает поездку спокойнее базовых бензинов.'
        }
      },
      faceliftUpgrades: {
        en: [
          '2008 facelift added chrome grille bar, revised silver-ringed clear-lens taillights, and updated silver roof rails.',
          'Introduced Euro 5 1.6/1.8 XER petrols and Isuzu-based 1.7 CDTI diesels plus improved piano-black/silver console trim.'
        ],
        de: [
          'Das Facelift 2008 brachte Chrom-Grillspange, neue Klarglas-Rückleuchten mit Silberringen und überarbeitete Dachreling.',
          'Einführung der Euro-5-Benziner (1.6/1.8 XER), der 1.7-CDTI-Diesel sowie aufgewerteter Konsolenblenden.'
        ],
        ru: [
          'Рестайлинг 2008 года добавил хромированную решётку, светлые задние фонари и обновлённые рейлинги.',
          'Появились бензины Euro 5 (1.6/1.8 XER), дизели 1.7 CDTI и обновлённая отделка центральной консоли.'
        ]
      }
    }
  }
});
